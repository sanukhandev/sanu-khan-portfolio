/**
 * Vercel Serverless Function — Hardened Contact Form Endpoint
 * Protections:
 * - Origin/Referer CSRF verification
 * - Honeypot trap (`website`)
 * - Minimum human fill-time check (`startedAt`)
 * - Per-IP sliding-window rate limit + burst cooldown
 * - Duplicate submission fingerprinting
 * - Header-injection, control-char, XSS/script, and link-spam filtering
 * - Delivers plain-text email via Resend when RESEND_API_KEY is configured
 */

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const HEADER_INJECTION_RE = /[\r\n]/;
const MALICIOUS_PAYLOAD_RE =
  /<\s*(script|iframe|object|embed|svg|style|form|meta|link)\b|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html|on(error|load|click|mouseover|focus)\s*=/i;
const URL_COUNT_RE = /(https?:\/\/|www\.)/gi;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const BURST_COOLDOWN_MS = 10_000;
const MIN_FILL_TIME_MS = 2_000;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;
const DEDUPE_WINDOW_MS = 10 * 60 * 1000;

const rateBuckets = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

interface VercelRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (payload: unknown) => void;
}

function getHeader(req: VercelRequest, name: string): string {
  const val = req.headers[name.toLowerCase()];
  if (typeof val === "string") return val;
  if (Array.isArray(val) && typeof val[0] === "string") return val[0];
  return "";
}

function getClientIp(req: VercelRequest): string {
  const forwarded = getHeader(req, "x-forwarded-for");
  if (forwarded.length > 0) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }
  const realIp = getHeader(req, "x-real-ip");
  return realIp || "unknown";
}

function isAllowedOrigin(req: VercelRequest): boolean {
  const origin = getHeader(req, "origin") || getHeader(req, "referer");
  if (!origin) return true; // Some privacy proxies strip Origin/Referer on same-origin
  try {
    const parsed = new URL(origin);
    const host = parsed.hostname.toLowerCase();
    return (
      host === "sanukhan.dev" ||
      host === "www.sanukhan.dev" ||
      host.endsWith(".vercel.app") ||
      host === "localhost" ||
      host === "127.0.0.1"
    );
  } catch {
    return false;
  }
}

function checkRateLimit(ip: string): "ok" | "burst" | "window" {
  const now = Date.now();
  for (const [key, times] of rateBuckets) {
    if (times.every((ts) => now - ts >= RATE_WINDOW_MS)) rateBuckets.delete(key);
  }
  if (!rateBuckets.has(ip) && rateBuckets.size >= 10_000) return "window";
  const timestamps = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  const last = timestamps[timestamps.length - 1];

  if (last && now - last < BURST_COOLDOWN_MS) {
    rateBuckets.set(ip, timestamps);
    return "burst";
  }
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return "window";
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return "ok";
}

function isDuplicateSubmission(ip: string, email: string, message: string): boolean {
  const now = Date.now();
  for (const [k, ts] of recentFingerprints.entries()) {
    if (now - ts > DEDUPE_WINDOW_MS) {
      recentFingerprints.delete(k);
    }
  }
  const key = `${ip}|${email.toLowerCase()}|${message.toLowerCase().replace(/\s+/g, " ").slice(0, 200)}`;
  if (recentFingerprints.has(key)) {
    return true;
  }
  recentFingerprints.set(key, now);
  return false;
}

function sanitizeText(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.replace(CONTROL_CHARS_RE, "").trim();
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  if (!isAllowedOrigin(req)) {
    res.status(403).json({ error: "Forbidden request origin." });
    return;
  }

  const contentType = getHeader(req, "content-type").toLowerCase();
  if (contentType && !contentType.includes("application/json")) {
    res.status(415).json({ error: "Content-Type must be application/json." });
    return;
  }

  const body = (typeof req.body === "object" && req.body !== null ? req.body : {}) as Record<string, unknown>;

  // 1. Honeypot trap — bots fill hidden fields; return silent 200 without sending email
  const honeypot = sanitizeText(body.website);
  if (honeypot.length > 0) {
    res.status(200).json({ ok: true });
    return;
  }

  // 2. Minimum human fill-time check (blocks instant automated POSTs)
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : Number(body.startedAt);
  if (Number.isFinite(startedAt) && startedAt > 0) {
    const elapsed = Date.now() - startedAt;
    if (elapsed < MIN_FILL_TIME_MS) {
      res.status(400).json({ error: "Submission was too fast. Please review your message and try again." });
      return;
    }
    if (elapsed > MAX_FORM_AGE_MS) {
      res.status(400).json({ error: "Form session expired. Please refresh and try again." });
      return;
    }
  }

  // 3. Per-IP rate limit & burst cooldown
  const ip = getClientIp(req);
  const limitStatus = checkRateLimit(ip);
  if (limitStatus === "burst") {
    res.status(429).json({ error: "Please wait a few seconds before sending another message." });
    return;
  }
  if (limitStatus === "window") {
    res.status(429).json({ error: "Too many messages sent. Please wait a few minutes and try again." });
    return;
  }

  // 4. Field extraction & strict validation
  const name = sanitizeText(body.name);
  const email = sanitizeText(body.email);
  const subject = sanitizeText(body.subject);
  const message = sanitizeText(body.message);

  if (!name || name.length < 2 || name.length > 120 || HEADER_INJECTION_RE.test(name)) {
    res.status(400).json({ error: "Please provide a valid name." });
    return;
  }
  if (!EMAIL_REGEX.test(email) || email.length > 180 || HEADER_INJECTION_RE.test(email)) {
    res.status(400).json({ error: "Please provide a valid email address." });
    return;
  }
  if (subject.length > 160 || HEADER_INJECTION_RE.test(subject)) {
    res.status(400).json({ error: "Subject is too long or contains invalid characters." });
    return;
  }
  if (!message || message.length < 10 || message.length > 4000) {
    res.status(400).json({ error: "Please provide a message between 10 and 4000 characters." });
    return;
  }

  // 5. Malicious payload & link-spam detection
  const combined = `${name}\n${subject}\n${message}`;
  if (MALICIOUS_PAYLOAD_RE.test(combined)) {
    res.status(400).json({ error: "Message contains unsupported HTML or script content." });
    return;
  }

  const urlMatches = message.match(URL_COUNT_RE) ?? [];
  if (urlMatches.length > 3) {
    res.status(400).json({ error: "Too many links in message. Please keep your enquiry concise." });
    return;
  }

  // 6. Resend delivery
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    res.status(501).json({ error: "Email delivery provider is not configured." });
    return;
  }

  if (isDuplicateSubmission(ip, email, message)) {
    res.status(429).json({ error: "This message was already submitted recently." });
    return;
  }
  const fingerprint = `${ip}|${email.toLowerCase()}|${message.toLowerCase().replace(/\s+/g, " ").slice(0, 200)}`;
  let delivered = false;

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "hello@sanukhan.dev";
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio <noreply@sanukhan.dev>";

  try {
    const mailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: subject ? `[sanukhan.dev] ${subject}` : `[sanukhan.dev] Message from ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Subject: ${subject || "(none)"}`,
          `IP: ${ip}`,
          "",
          message
        ].join("\n")
      })
    });

    if (!mailRes.ok) {
      const errBody = await mailRes.text().catch(() => "");
      console.error("[api/contact] Resend error:", mailRes.status, errBody);
      res.status(502).json({ error: "Failed to deliver email. Please email hello@sanukhan.dev directly." });
      return;
    }

    delivered = true;
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error("[api/contact] Resend fetch failed:", err);
    res.status(502).json({ error: "Failed to deliver email. Please email hello@sanukhan.dev directly." });
  } finally {
    if (!delivered) recentFingerprints.delete(fingerprint);
  }
}
