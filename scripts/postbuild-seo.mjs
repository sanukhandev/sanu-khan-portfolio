import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { escapeXml, generateRobotsTxt, generateSitemaps, serializeJsonLd } from "@zaakiyjs/seo";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const publicDir = path.join(rootDir, "public");
const cacheEntry = path.join(rootDir, ".seo-cache", "registry.js");
const SITE_URL = "https://www.sanukhan.dev";
const isPreviewEnv = process.env.VERCEL_ENV === "preview";

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderInitialContent(entry) {
  const content = entry.initialContent;
  if (!content) return `<h1>${escapeAttr(entry.title)}</h1><p>${escapeAttr(entry.description)}</p>`;
  const sections = content.sections.map(({ heading, text, bullets, code, steps }) =>
    `<section><h2>${escapeAttr(heading)}</h2>${text ? `<p>${escapeAttr(text)}</p>` : ""}${bullets?.length ? `<ul>${bullets.map((item) => `<li>${escapeAttr(item)}</li>`).join("")}</ul>` : ""}${steps?.length ? `<ol>${steps.map((item) => `<li>${escapeAttr(item)}</li>`).join("")}</ol>` : ""}${code ? `<pre><code>${escapeAttr(code)}</code></pre>` : ""}</section>`
  ).join("");
  const links = content.links.filter(({ href }) =>
    /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(href) ||
    (entry.pageType === "BlogPosting" && /^https:\/\/dev\.to\/sanukhandev\/[a-z0-9-]+$/.test(href))
  );
  const evidence = links.length
    ? `<section><h2>Related work</h2><ul>${links.map(({ label, href }) => `<li><a href="${escapeAttr(href)}">${escapeAttr(label)}</a></li>`).join("")}</ul></section>`
    : "";
  return `<article><h1>${escapeAttr(content.heading)}</h1><p>${escapeAttr(content.intro)}</p>${sections}${evidence}</article>`;
}

function buildRouteHtml(baseHtml, entry) {
  const dir = entry.locale === "ar" ? "rtl" : "ltr";
  const ogLocale = entry.locale === "ar" ? "ar_AE" : "en_US";
  const robotsValue = isPreviewEnv ? "noindex, nofollow" : entry.robots;
  const ldScripts = entry.structuredData
    .map((item) => `<script type="application/ld+json" data-zaakiy-ld="true">${serializeJsonLd(item)}</script>`)
    .join("\n    ");

  const hreflangTags =
    entry.enUrl && entry.arUrl
      ? `<link rel="alternate" hreflang="en" href="${escapeAttr(entry.enUrl)}" />\n    <link rel="alternate" hreflang="ar" href="${escapeAttr(entry.arUrl)}" />\n    <link rel="alternate" hreflang="x-default" href="${escapeAttr(entry.enUrl)}" />`
      : "";

  // Keep semantic HTML outside the app mount so it survives startup failures.
  const ssrFallback = `<main id="sk-static-fallback" style="max-width:960px;margin:0 auto;padding:2rem 1rem;font-family:Sora,system-ui,sans-serif">${renderInitialContent(entry)}<nav aria-label="Primary links"><a href="/">Home</a> · <a href="/about">About</a> · <a href="/services">Services</a> · <a href="/projects">Projects</a> · <a href="/industries">Industries</a> · <a href="/knowledge">Knowledge</a> · <a href="/blog">Blog</a> · <a href="/tools">Tools</a> · <a href="/open-source/zaakiyjs">ZaakiyJS</a> · <a href="/contact">Contact</a></nav></main><div id="app"></div>`;

  let html = baseHtml
    .replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${entry.locale}" dir="${dir}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(entry.title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${escapeAttr(entry.description)}" />\n    <meta name="robots" content="${escapeAttr(robotsValue)}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${escapeAttr(entry.canonical)}" />`)
    .replace(
      /<link rel="alternate" hreflang="en" href="[^"]*" \/>\s*<link rel="alternate" hreflang="ar" href="[^"]*" \/>\s*<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
      hreflangTags
    )
    .replace(/<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${entry.ogType}" />`)
    .replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${ogLocale}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${escapeAttr(entry.canonical)}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeAttr(entry.title)}" />`)
    .replace(/<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${escapeAttr(entry.description)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapeAttr(entry.title)}" />`)
    .replace(/<meta\s+name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${escapeAttr(entry.description)}" />`)
    .replace("<!-- STRUCTURED_DATA_PLACEHOLDER -->", ldScripts)
    .replace('<div id="app"></div>', ssrFallback);

  return html;
}

const registryMod = await import(pathToFileURL(cacheEntry).href);
const inventory = registryMod.getMasterSeoInventory();

// 1. Generate sitemap.xml via @zaakiyjs/seo
const indexableEntries = inventory.filter((e) => e.indexable);
const sitemapEntries = indexableEntries.map((entry) => ({
  loc: entry.canonical,
  lastmod: entry.updatedAt,
  priority: entry.priority,
  ...(entry.enUrl && entry.arUrl
    ? { alternates: { en: entry.enUrl, ar: entry.arUrl, "x-default": entry.enUrl } }
    : {})
}));

const sitemapBuild = await generateSitemaps(sitemapEntries, { siteURL: SITE_URL });
const primarySitemapXml = sitemapBuild.files[0]?.xml;
if (!primarySitemapXml) {
  throw new Error("Failed to generate sitemap.xml via @zaakiyjs/seo");
}

// 2. Generate robots.txt via @zaakiyjs/seo (block indexing on preview deployments)
const robotsTxt = isPreviewEnv
  ? generateRobotsTxt({
      siteURL: SITE_URL,
      groups: [{ agents: ["*"], disallow: ["/"] }]
    })
  : generateRobotsTxt({
      siteURL: SITE_URL,
      groups: [{ agents: ["*"], allow: ["/"] }],
      sitemaps: [`${SITE_URL}/sitemap.xml`]
    });

// 3. Generate rss.xml from blog articles in inventory
const blogEntries = indexableEntries
  .filter((e) => e.route.startsWith("/blog/"))
  .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

const rssItems = blogEntries
  .map(
    (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(post.canonical)}</link>
      <guid isPermaLink="true">${escapeXml(post.canonical)}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`
  )
  .join("\n");

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sanu Khan — Engineering, Architecture &amp; AI Notes</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Technical articles on software architecture, enterprise integration, production RAG, JavaScript, and ZaakiyJS by Sanu Khan.</description>
    <language>en</language>
${rssItems}
  </channel>
</rss>
`;

// 4. Generate llms.txt discovery summary
const llmsTxt = `# Sanu Khan — Senior Solutions Architect, Tech Lead & Creator of ZaakiyJS (Dubai, UAE)

> Dubai-based Senior Solutions Architect and Technical Lead with 13+ years designing enterprise integrations (SAP, PIM, Shopify, Kibo, Kafka, Azure), distributed systems, multi-tenant SaaS, production RAG/agentic workflows, and the ZaakiyJS compiler-first TypeScript framework.

## Core & Professional Positioning
- [Home](${SITE_URL}/)
- [About Sanu Khan](${SITE_URL}/about)
- [Solutions Architect Dubai](${SITE_URL}/solutions-architect-dubai)
- [Technical Lead UAE](${SITE_URL}/technical-lead-uae)
- [Software Architecture Consultant](${SITE_URL}/software-architecture-consultant)
- [Enterprise Solutions Architect](${SITE_URL}/enterprise-solutions-architect)
- [Backend Architect Dubai](${SITE_URL}/backend-architect-dubai)
- [Engineering Leadership](${SITE_URL}/engineering-leadership)
- [Resume](${SITE_URL}/resume)
- [FAQ](${SITE_URL}/faq)
- [Contact](${SITE_URL}/contact)

## Services & Industries
- [Services Hub](${SITE_URL}/services)
- [API Integration Services](${SITE_URL}/api-integration-services)
- [Industries Hub](${SITE_URL}/industries): Retail, Aviation, Automotive, Real Estate, Healthcare

## Case Studies & Open Source
- [Engineering Case Studies](${SITE_URL}/projects)
- [ZaakiyJS Open-Source Framework](${SITE_URL}/open-source/zaakiyjs)

## Knowledge, Blog & Free Developer Tools
- [Knowledge Hub](${SITE_URL}/knowledge)
- [Engineering Blog](${SITE_URL}/blog)
- [Developer Tools](${SITE_URL}/tools)
- [RSS Feed](${SITE_URL}/rss.xml)
- [XML Sitemap](${SITE_URL}/sitemap.xml)
`;

await writeFile(path.join(distDir, "sitemap.xml"), `${primarySitemapXml}\n`, "utf8");
await writeFile(path.join(publicDir, "sitemap.xml"), `${primarySitemapXml}\n`, "utf8");
await writeFile(path.join(distDir, "robots.txt"), `${robotsTxt}\n`, "utf8");
await writeFile(path.join(publicDir, "robots.txt"), `${robotsTxt}\n`, "utf8");
await writeFile(path.join(distDir, "rss.xml"), rssXml, "utf8");
await writeFile(path.join(publicDir, "rss.xml"), rssXml, "utf8");
await writeFile(path.join(distDir, "llms.txt"), llmsTxt, "utf8");
await writeFile(path.join(publicDir, "llms.txt"), llmsTxt, "utf8");

// 5. Prerender every indexable route HTML into dist/
const baseHtml = await readFile(path.join(distDir, "index.html"), "utf8");
let prerenderedCount = 0;

for (const entry of indexableEntries) {
  const html = buildRouteHtml(baseHtml, entry);
  if (entry.route === "/") {
    await writeFile(path.join(distDir, "index.html"), html, "utf8");
  } else {
    const targetDir = path.join(distDir, entry.route.replace(/^\//, ""));
    await mkdir(targetDir, { recursive: true });
    await writeFile(path.join(targetDir, "index.html"), html, "utf8");
  }
  prerenderedCount += 1;
}

await rm(path.join(rootDir, ".seo-cache"), { recursive: true, force: true });

console.log(
  `[postbuild-seo] Generated sitemap.xml (${sitemapEntries.length} URLs), robots.txt, rss.xml (${blogEntries.length} items), llms.txt, and ${prerenderedCount} prerendered route HTML files.`
);
