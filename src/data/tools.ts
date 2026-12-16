export type ToolSlug =
  | "json-formatter-online"
  | "api-client-tool"
  | "curl-to-json-converter"
  | "json-to-typescript"
  | "jwt-decoder"
  | "base64-encoder-decoder"
  | "url-encoder-decoder"
  | "slo-error-budget-calculator";

export interface DeveloperToolMeta {
  slug: ToolSlug;
  name: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  priority: "P0" | "P1";
  sampleInput: string;
  privacyNote: string;
  relatedLinks: { label: string; href: string }[];
}

export const DEVELOPER_TOOLS: DeveloperToolMeta[] = [
  {
    slug: "json-formatter-online",
    name: "JSON Formatter & Validator",
    shortDescription: "Format, validate, and minify JSON payloads locally in your browser with zero server transmission.",
    seoTitle: "JSON Formatter & Validator Online — Private Client-Side Tool | Sanu Khan",
    seoDescription: "Free privacy-first JSON formatter, validator, and minifier. Runs 100% in your browser with copy, download, and instant syntax diagnostics.",
    category: "JSON & Data",
    priority: "P0",
    sampleInput: `{"service":"retail-sync","event":"inventory.updated","sku":"SKU-4821","stock":142,"channels":["shopify","kibo"],"idempotencyKey":"evt_90218a"}`,
    privacyNote: "Runs 100% locally in your browser. Your JSON payload is never uploaded or logged.",
    relatedLinks: [
      { label: "JSON to TypeScript Generator", href: "/tools/json-to-typescript" },
      { label: "REST API Client Tool", href: "/tools/api-client-tool" },
      { label: "Node.js API Best Practices", href: "/blog/nodejs-api-best-practices" }
    ]
  },
  {
    slug: "api-client-tool",
    name: "REST API Client Tool",
    shortDescription: "Send HTTP GET, POST, PUT, PATCH, and DELETE requests with custom headers and JSON bodies directly from your browser.",
    seoTitle: "REST API Client Online — Lightweight Browser HTTP Tester | Sanu Khan",
    seoDescription: "Test REST and JSON APIs directly from your browser with custom headers, request bodies, status codes, and response latency measurement.",
    category: "API Engineering",
    priority: "P0",
    sampleInput: "https://dev.to/api/articles?username=sanukhandev&per_page=3",
    privacyNote: "Requests are sent directly from your browser to the target endpoint (subject to target CORS policy). No proxy server stores your requests.",
    relatedLinks: [
      { label: "cURL to JSON Converter", href: "/tools/curl-to-json-converter" },
      { label: "API Integration Services", href: "/api-integration-services" },
      { label: "Enterprise API Integration Guide", href: "/blog/enterprise-api-integration-architecture" }
    ]
  },
  {
    slug: "curl-to-json-converter",
    name: "cURL to JSON Converter",
    shortDescription: "Parse cURL commands into structured JSON request specifications (method, URL, headers, and body).",
    seoTitle: "cURL to JSON Converter Online — Parse HTTP Commands | Sanu Khan",
    seoDescription: "Convert cURL commands into clean JSON request configurations with extracted HTTP method, URL, headers, and parsed JSON body.",
    category: "API Engineering",
    priority: "P0",
    sampleInput: `curl -X POST "https://api.example.com/v1/orders" -H "Content-Type: application/json" -H "X-Idempotency-Key: ord_12345" -d '{"orderId":"ORD-991","currency":"AED","total":450}'`,
    privacyNote: "Parsed 100% locally in your browser. Do not paste live production secrets into any shared workstation.",
    relatedLinks: [
      { label: "REST API Client Tool", href: "/tools/api-client-tool" },
      { label: "JSON Formatter Online", href: "/tools/json-formatter-online" },
      { label: "Enterprise Integration Hub", href: "/knowledge/enterprise-integration" }
    ]
  },
  {
    slug: "json-to-typescript",
    name: "JSON to TypeScript Interface Generator",
    shortDescription: "Infer clean, strict TypeScript interfaces from any JSON API response payload.",
    seoTitle: "JSON to TypeScript Interface Generator Online | Sanu Khan",
    seoDescription: "Generate strict TypeScript interfaces from nested JSON objects and arrays instantly in your browser.",
    category: "TypeScript & JSON",
    priority: "P1",
    sampleInput: `{"id":101,"name":"ZaakiyJS","stable":false,"tags":["compiler","signals","dom"],"meta":{"author":"Sanu Khan","location":"Dubai"}}`,
    privacyNote: "Processed 100% locally in your browser. Nothing leaves your machine.",
    relatedLinks: [
      { label: "JSON Formatter Online", href: "/tools/json-formatter-online" },
      { label: "JavaScript & TypeScript Hub", href: "/knowledge/javascript" },
      { label: "ZaakiyJS Framework", href: "/open-source/zaakiyjs" }
    ]
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder (Client-Side)",
    shortDescription: "Decode JSON Web Token headers, claims, and expiration timestamps locally without sending tokens over the network.",
    seoTitle: "JWT Decoder Online — Private Client-Side Token Inspector | Sanu Khan",
    seoDescription: "Inspect JWT headers, payload claims, and expiration status 100% locally in your browser. Never transmits tokens to any server.",
    category: "Security & Auth",
    priority: "P1",
    sampleInput: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzEyMyIsIm5hbWUiOiJTYW51IEtoYW4iLCJyb2xlIjoiYXJjaGl0ZWN0IiwiaWF0IjoxNzYxMDAwMDAwLCJleHAiOjE5MDAwMDAwMDB9.signature_placeholder",
    privacyNote: "Decoded 100% locally in memory. Signature verification requires your server secret/public key and is intentionally not performed here.",
    relatedLinks: [
      { label: "Base64 Encoder / Decoder", href: "/tools/base64-encoder-decoder" },
      { label: "Backend Engineering Hub", href: "/knowledge/backend-engineering" }
    ]
  },
  {
    slug: "base64-encoder-decoder",
    name: "Base64 Encoder & Decoder",
    shortDescription: "Encode UTF-8 text to Base64 or decode Base64 strings back to readable UTF-8 locally.",
    seoTitle: "Base64 Encoder & Decoder Online — UTF-8 Safe | Sanu Khan",
    seoDescription: "Fast, UTF-8 safe Base64 encoder and decoder running completely client-side in your browser.",
    category: "Encoding",
    priority: "P1",
    sampleInput: "Build for change. Design for people. Keep the system understandable.",
    privacyNote: "Processed 100% locally in your browser.",
    relatedLinks: [
      { label: "URL Encoder & Decoder", href: "/tools/url-encoder-decoder" },
      { label: "JWT Decoder", href: "/tools/jwt-decoder" }
    ]
  },
  {
    slug: "url-encoder-decoder",
    name: "URL Encoder & Decoder",
    shortDescription: "Safely percent-encode query parameters and URLs or decode encoded URI strings.",
    seoTitle: "URL Encoder & Decoder Online — Percent Encoding Tool | Sanu Khan",
    seoDescription: "Encode and decode URLs and query string components locally in your browser with instant validation.",
    category: "Encoding",
    priority: "P1",
    sampleInput: "https://www.sanukhan.dev/search?q=enterprise api integration&city=Dubai, UAE",
    privacyNote: "Processed 100% locally in your browser.",
    relatedLinks: [
      { label: "Base64 Encoder / Decoder", href: "/tools/base64-encoder-decoder" },
      { label: "REST API Client Tool", href: "/tools/api-client-tool" }
    ]
  },
  {
    slug: "slo-error-budget-calculator",
    name: "SLO & Error Budget Calculator",
    shortDescription: "Calculate allowed downtime and error budgets across daily, weekly, monthly, quarterly, and annual windows for any availability SLO.",
    seoTitle: "SLO & Error Budget Calculator — Availability Downtime Tool | Sanu Khan",
    seoDescription: "Calculate exact allowed downtime per day, week, month, quarter, and year for 99%, 99.9%, 99.95%, or 99.99% availability SLOs.",
    category: "SRE & Architecture",
    priority: "P1",
    sampleInput: "99.9",
    privacyNote: "Pure client-side reliability math. Zero tracking of your inputs.",
    relatedLinks: [
      { label: "System Design Knowledge Hub", href: "/knowledge/system-design" },
      { label: "Cloud Architecture Services", href: "/services/cloud-architecture" },
      { label: "System Design Consulting", href: "/services/system-design-consulting" }
    ]
  }
];

export function getToolBySlug(slug: string): DeveloperToolMeta | undefined {
  return DEVELOPER_TOOLS.find((t) => t.slug === slug);
}

// =========================================================================
// Pure, unit-testable tool logic functions
// =========================================================================

export function formatJsonInput(raw: string, minify = false): { ok: true; output: string } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw);
    return { ok: true, output: minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Invalid JSON syntax." };
  }
}

export function parseCurlToJson(raw: string): { ok: true; output: string } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed.toLowerCase().startsWith("curl")) {
    return { ok: false, error: "Command must start with `curl`." };
  }

  const tokens: string[] = [];
  const regex = /'([^']*)'|"((?:\\.|[^"\\])*)"|(\S+)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(trimmed)) !== null) {
    if (match[1] !== undefined) tokens.push(match[1]);
    else if (match[2] !== undefined) tokens.push(match[2].replace(/\\"/g, '"'));
    else if (match[3] !== undefined) tokens.push(match[3]);
  }

  let method = "GET";
  let url = "";
  const headers: Record<string, string> = {};
  let bodyRaw: string | null = null;

  for (let i = 1; i < tokens.length; i += 1) {
    const t = tokens[i] ?? "";
    if (t === "-X" || t === "--request") {
      method = (tokens[++i] ?? "GET").toUpperCase();
    } else if (t === "-H" || t === "--header") {
      const hdr = tokens[++i] ?? "";
      const sep = hdr.indexOf(":");
      if (sep > 0) {
        headers[hdr.slice(0, sep).trim()] = hdr.slice(sep + 1).trim();
      }
    } else if (t === "-d" || t === "--data" || t === "--data-raw" || t === "--data-binary") {
      bodyRaw = tokens[++i] ?? "";
      if (method === "GET") method = "POST";
    } else if (t.startsWith("http://") || t.startsWith("https://")) {
      url = t;
    }
  }

  if (!url) {
    return { ok: false, error: "Could not detect an http:// or https:// URL in the cURL command." };
  }

  let body: unknown = bodyRaw;
  if (typeof bodyRaw === "string") {
    try {
      body = JSON.parse(bodyRaw);
    } catch {
      body = bodyRaw;
    }
  }

  return {
    ok: true,
    output: JSON.stringify({ method, url, headers, ...(bodyRaw !== null ? { body } : {}) }, null, 2)
  };
}

export function jsonToTypeScript(raw: string, rootName = "RootPayload"): { ok: true; output: string } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Invalid JSON syntax." };
  }

  const interfaces: string[] = [];

  function inferType(value: unknown, nameHint: string): string {
    if (value === null) return "null";
    if (Array.isArray(value)) {
      if (value.length === 0) return "unknown[]";
      const memberTypes = [...new Set(value.map((item) => inferType(item, `${nameHint}Item`)))];
      return memberTypes.length === 1 ? `${memberTypes[0]}[]` : `(${memberTypes.join(" | ")})[]`;
    }
    if (typeof value === "object") {
      const ifaceName = nameHint.replace(/[^a-zA-Z0-9]/g, "") || "GeneratedType";
      const safeName = ifaceName.charAt(0).toUpperCase() + ifaceName.slice(1);
      const entries = Object.entries(value as Record<string, unknown>);
      const lines = entries.map(([k, v]) => {
        const keyStr = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
        return `  ${keyStr}: ${inferType(v, k)};`;
      });
      interfaces.push(`export interface ${safeName} {\n${lines.join("\n")}\n}`);
      return safeName;
    }
    return typeof value;
  }

  const rootType = inferType(parsed, rootName);
  if (interfaces.length === 0) {
    return { ok: true, output: `export type ${rootName} = ${rootType};` };
  }
  return { ok: true, output: interfaces.reverse().join("\n\n") };
}

function decodeBase64Url(segment: string): string {
  const padded = segment.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (segment.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function decodeJwtClientSide(token: string): { ok: true; output: string } | { ok: false; error: string } {
  const parts = token.trim().split(".");
  if (parts.length < 2 || parts.length > 3) {
    return { ok: false, error: "A JWT must have 2 or 3 dot-separated segments (header.payload.signature)." };
  }
  try {
    const header = JSON.parse(decodeBase64Url(parts[0]!));
    const payload = JSON.parse(decodeBase64Url(parts[1]!)) as Record<string, unknown>;
    const expSeconds = typeof payload.exp === "number" ? payload.exp : null;
    const iatSeconds = typeof payload.iat === "number" ? payload.iat : null;
    const timing = {
      issuedAt: iatSeconds ? new Date(iatSeconds * 1000).toISOString() : null,
      expiresAt: expSeconds ? new Date(expSeconds * 1000).toISOString() : null,
      isExpired: expSeconds ? Date.now() > expSeconds * 1000 : null
    };
    return {
      ok: true,
      output: JSON.stringify({ header, payload, timing, signaturePresent: Boolean(parts[2]) }, null, 2)
    };
  } catch {
    return { ok: false, error: "Could not Base64URL-decode JWT header or payload JSON." };
  }
}

export function encodeBase64Utf8(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

export function decodeBase64Utf8(input: string): { ok: true; output: string } | { ok: false; error: string } {
  try {
    const binary = atob(input.trim());
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return { ok: true, output: new TextDecoder().decode(bytes) };
  } catch {
    return { ok: false, error: "Invalid Base64 string." };
  }
}

function formatDurationSeconds(totalSeconds: number): string {
  if (totalSeconds < 1) return `${(totalSeconds * 1000).toFixed(0)} ms`;
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.round(totalSeconds % 60);
  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (mins > 0) parts.push(`${mins}m`);
  if (secs > 0 || parts.length === 0) parts.push(`${secs}s`);
  return parts.join(" ");
}

export function calculateSloBudget(rawPercent: string): { ok: true; output: string } | { ok: false; error: string } {
  const pct = Number(rawPercent.trim());
  if (!Number.isFinite(pct) || pct <= 0 || pct >= 100) {
    return { ok: false, error: "Enter an availability target strictly between 0 and 100 (e.g. 99.9 or 99.95)." };
  }
  const errorRatio = (100 - pct) / 100;
  const result = {
    sloTargetPercent: pct,
    errorBudgetPercent: Number((100 - pct).toFixed(6)),
    allowedDowntime: {
      daily: formatDurationSeconds(86400 * errorRatio),
      weekly: formatDurationSeconds(86400 * 7 * errorRatio),
      monthly30d: formatDurationSeconds(86400 * 30 * errorRatio),
      quarterly90d: formatDurationSeconds(86400 * 90 * errorRatio),
      yearly365d: formatDurationSeconds(86400 * 365 * errorRatio)
    }
  };
  return { ok: true, output: JSON.stringify(result, null, 2) };
}
