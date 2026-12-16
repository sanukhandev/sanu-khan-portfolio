/**
 * Vercel Serverless Function — Contact Form Endpoint
 * Performs server-side validation, simple per-IP rate limiting, and delivers email
 * when RESEND_API_KEY is configured. Returns 501 when no email provider is configured
 * so the frontend falls back to a real mailto: action instead of a fake success message.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

interface VercelRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (payload: unknown) => void;
}

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    res.status(429).json({ error: "Too many messages sent. Please wait a few minutes and try again." });
    return;
  }

  const body = (typeof req.body === "object" && req.body !== null ? req.body : {}) as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 120) {
    res.status(400).json({ error: "Please provide a valid name." });
    return;
  }
  if (!EMAIL_REGEX.test(email) || email.length > 180) {
    res.status(400).json({ error: "Please provide a valid email address." });
    return;
  }
  if (!message || message.length < 5 || message.length > 4000) {
    res.status(400).json({ error: "Please provide a message between 5 and 4000 characters." });
    return;
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    res.status(501).json({ error: "Email delivery provider is not configured." });
    return;
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || "hello@sanukhan.dev";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio <noreply@sanukhan.dev>";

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
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(none)"}\n\n${message}`
    })
  });

  if (!mailRes.ok) {
    res.status(502).json({ error: "Failed to deliver email. Please email hello@sanukhan.dev directly." });
    return;
  }

  res.status(200).json({ ok: true });
}
