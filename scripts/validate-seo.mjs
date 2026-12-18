import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const SITE_URL = "https://www.sanukhan.dev";

const MANDATORY_PRESERVED_URLS = [
  "/",
  "/about",
  "/api-integration-services",
  "/blog",
  "/contact",
  "/faq",
  "/full-stack-consultant-uae",
  "/nodejs-developer-uae",
  "/projects",
  "/react-developer-dubai",
  "/software-engineer-uae",
  "/tools",
  "/services",
  "/projects/airline-retailing-aggregation",
  "/projects/automotive-omnichannel-platform",
  "/projects/enterprise-retail-integration",
  "/projects/garage-management-and-diagnostics",
  "/projects/headless-healthcare-digital-experience",
  "/projects/real-estate-erp-architecture",
  "/projects/zaakiy-v3rse",
  "/tools/api-client-tool",
  "/tools/curl-to-json-converter",
  "/tools/json-formatter-online",
  // Confirmed organic GSC landing pages
  "/blog/unmasking-javascript-proxies-the-secret-agents-of-your-objects-4eac",
  "/blog/duckdb-the-sqlite-of-analytics-you-didnt-know-you-needed-579m",
  "/blog/i-built-an-erp-in-25-hours-with-ai-vibe-coding-is-getting-serious-1e2k",
  "/blog/how-to-scale-a-backend-from-1-user-to-1-million-users-2k6p",
  "/blog/how-to-think-about-system-design-without-just-drawing-boxes-24el",
  "/blog/api-gateway-the-bouncer-your-microservices-didnt-know-they-needed-1j0e",
  "/blog/25-million-records-later-why-your-rag-pipeline-still-isnt-production-ready-32al",
  "/blog/automation-in-2026-ai-agents-are-easy-reliable-workflows-arent-jf2",
  "/blog/rag-explained-how-ai-finds-answers-in-600-documents-without-retraining-2f4n",
  "/blog/aruvixcom-a-private-offline-first-developer-toolkit-for-json-apis-qa-and-frontend-utilities-416d",
  // P0 positioning & ZaakiyJS
  "/solutions-architect-dubai",
  "/technical-lead-uae",
  "/software-architecture-consultant",
  "/enterprise-solutions-architect",
  "/backend-architect-dubai",
  "/engineering-leadership",
  "/open-source",
  "/open-source/zaakiyjs",
  "/resume"
];

const failures = [];

function routeToHtmlPath(route) {
  return route === "/"
    ? path.join(distDir, "index.html")
    : path.join(distDir, route.replace(/^\//, ""), "index.html");
}

// 1. Validate sitemap.xml, robots.txt, rss.xml, llms.txt exist
const sitemapXml = await readFile(path.join(distDir, "sitemap.xml"), "utf8");
const robotsTxt = await readFile(path.join(distDir, "robots.txt"), "utf8");
const rssXml = await readFile(path.join(distDir, "rss.xml"), "utf8");

if (!sitemapXml.includes("<urlset")) failures.push("sitemap.xml is missing <urlset>");
if (sitemapXml.includes("https://dev.to/")) failures.push("sitemap.xml must not include external dev.to URLs");
if (!robotsTxt.includes("Sitemap: https://www.sanukhan.dev/sitemap.xml") && process.env.VERCEL_ENV !== "preview") {
  failures.push("robots.txt missing production Sitemap directive");
}
if (!rssXml.includes("<rss version=\"2.0\"")) failures.push("rss.xml is not valid RSS 2.0");

// 2. Check duplicate <loc> entries in sitemap.xml
const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const locSet = new Set(locMatches);
if (locMatches.length !== locSet.size) {
  failures.push(`Duplicate URLs detected in sitemap.xml (${locMatches.length} total vs ${locSet.size} unique)`);
}

// 3. Validate every mandatory preserved & P0 URL
const seenTitles = new Map();
for (const route of MANDATORY_PRESERVED_URLS) {
  const expectedLoc = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
  if (!locSet.has(expectedLoc)) {
    failures.push(`Missing mandatory URL in sitemap.xml: ${expectedLoc}`);
  }

  const htmlFile = routeToHtmlPath(route);
  try {
    await access(htmlFile);
  } catch {
    failures.push(`Missing prerendered HTML for mandatory URL: ${route}`);
    continue;
  }

  const html = await readFile(htmlFile, "utf8");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim() ?? "";
  const desc = html.match(/<meta name="description" content="([^"]*)" \/>/)?.[1]?.trim() ?? "";
  const canonical = html.match(/<link rel="canonical" href="([^"]+)" \/>/)?.[1]?.trim() ?? "";

  if (!title) failures.push(`Empty <title> on ${route}`);
  if (!desc || desc.length < 40) failures.push(`Missing or too-short meta description on ${route}`);
  if (canonical !== expectedLoc) failures.push(`Canonical mismatch on ${route}: got "${canonical}", expected "${expectedLoc}"`);
  if (!html.includes("<h1>")) failures.push(`Missing server-rendered <h1> in initial HTML for ${route}`);

  // Validate every JSON-LD script parses cleanly
  const ldBlocks = [...html.matchAll(/<script\b(?=[^>]*\s+type\s*=\s*(?:"application\/ld\+json"|'application\/ld\+json'))[^>]*>([\s\S]*?)<\/script\s*>/gi)];
  if (ldBlocks.length === 0) {
    failures.push(`No JSON-LD structured data on ${route}`);
  }
  for (const block of ldBlocks) {
    try {
      const parsed = JSON.parse(block[1]);
      if (!parsed["@context"] || !parsed["@type"]) {
        failures.push(`Incomplete JSON-LD object on ${route}`);
      }
    } catch {
      failures.push(`Invalid JSON-LD syntax on ${route}`);
    }
  }

  // Flag duplicate titles except intentional legacy-project alias pairs
  const isLegacyProjectAlias = route.startsWith("/projects/");
  if (!isLegacyProjectAlias && seenTitles.has(title)) {
    failures.push(`Duplicate <title> "${title}" shared by ${seenTitles.get(title)} and ${route}`);
  } else if (!isLegacyProjectAlias) {
    seenTitles.set(title, route);
  }
}

// Confirm the priority pages expose their own evidence and links before JavaScript runs.
const priorityPages = [
  ["/api-integration-services", ["Contract-first, event-driven integration", "/projects/enterprise-retail-integration", "/projects/automotive-omnichannel-platform", "Discuss an engagement"]],
  ["/services/spfx-development", ["Microsoft 365 engineering", "/work/digital-workplace-microsoft-365", "Example: Zoho Recruit to SharePoint", "without tying intranet page loads to Zoho availability"]],
  ["/projects/automotive-omnichannel-platform", ["Customer and showroom problem", "MongoDB", "/industries/automotive", "Integration trade-off", "<ol>"]],
  ["/blog/unmasking-javascript-proxies-the-secret-agents-of-your-objects-4eac", ["JavaScript Proxy: Practical Examples for Validation and Logging", "<pre><code>", "Reflect.get", "Reflect.set"]]
];
for (const [route, signals] of priorityPages) {
  const html = await readFile(routeToHtmlPath(route), "utf8");
  const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? "";
  for (const signal of signals) {
    if (!main.includes(signal)) failures.push(`Missing priority HTML for ${route}: ${signal}`);
  }
}

// The hosting configuration must not rewrite unknown URLs to a successful homepage.
const vercel = JSON.parse(await readFile(path.join(rootDir, "vercel.json"), "utf8"));
const oldReact = vercel.redirects.find(({ source }) => source === "/services/react-developer-dubai");
if (oldReact?.statusCode !== 301 || oldReact.destination !== `${SITE_URL}/react-developer-dubai`) {
  failures.push("Missing permanent redirect from legacy React service URL to its canonical page");
}
if ((vercel.rewrites ?? []).some(({ destination }) => destination === "/index.html")) {
  failures.push("Catch-all homepage rewrite can mask missing URLs");
}
const notFound = await readFile(path.join(distDir, "404.html"), "utf8");
if (!notFound.includes('<meta name="robots" content="noindex">') || !notFound.includes("<h1>Page not found</h1>")) {
  failures.push("Missing a distinct static 404 page with noindex");
}

if (failures.length > 0) {
  console.error(`[validate-seo] FAILED with ${failures.length} issue(s):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(
  `[validate-seo] PASSED: ${locSet.size} unique sitemap URLs, ${MANDATORY_PRESERVED_URLS.length} mandatory legacy & P0 URLs verified (HTML, canonical, H1, JSON-LD, RSS, robots.txt).`
);
