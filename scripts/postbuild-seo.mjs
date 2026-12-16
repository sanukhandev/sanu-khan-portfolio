import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generateRobotsTxt, generateSitemaps, serializeJsonLd } from "@zaakiyjs/seo";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const publicDir = path.join(rootDir, "public");
const SITE_URL = "https://www.sanukhan.dev";

/**
 * Extracts case-study slugs, dates, and SEO metadata directly from src/data/case-studies.ts
 * so adding a new case study automatically updates sitemap.xml and prerendered HTML routes.
 */
async function readCaseStudyRegistry() {
  const src = await readFile(path.join(rootDir, "src", "data", "case-studies.ts"), "utf8");
  const blocks = src.split(/\n  \{\s*\n    id: "cs-/g).slice(1);
  return blocks.map((block) => {
    const slug = block.match(/slug:\s*"([^"]+)"/)?.[1] ?? "";
    const publishedAt = block.match(/publishedAt:\s*"([^"]+)"/)?.[1] ?? "2026-12-16";
    const lastModified = block.match(/lastModified:\s*"([^"]+)"/)?.[1] ?? "2026-12-16";
    const seoBlock = block.split("seo:")[1] ?? "";
    const titleEn = seoBlock.match(/title:\s*\{\s*en:\s*"([^"]+)"/)?.[1] ?? slug;
    const titleAr = seoBlock.match(/title:\s*\{[\s\S]*?ar:\s*"([^"]+)"/)?.[1] ?? titleEn;
    const descEn = seoBlock.match(/description:\s*\{\s*en:\s*"([^"]+)"/)?.[1] ?? "";
    const descAr = seoBlock.match(/description:\s*\{[\s\S]*?ar:\s*"([^"]+)"/)?.[1] ?? descEn;
    return { slug, publishedAt, lastModified, titleEn, titleAr, descEn, descAr };
  }).filter((item) => item.slug.length > 0);
}

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function buildRouteHtml(baseHtml, routeMeta) {
  const { locale, url, enUrl, arUrl, title, description, ogType, jsonLd } = routeMeta;
  const dir = locale === "ar" ? "rtl" : "ltr";
  const ogLocale = locale === "ar" ? "ar_AE" : "en_US";
  const ldScripts = jsonLd
    .map((item) => `<script type="application/ld+json">${serializeJsonLd(item)}</script>`)
    .join("\n    ");

  return baseHtml
    .replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${locale}" dir="${dir}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${escapeAttr(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${escapeAttr(url)}" />`)
    .replace(/<link rel="alternate" hreflang="en" href="[^"]*" \/>/, `<link rel="alternate" hreflang="en" href="${escapeAttr(enUrl)}" />`)
    .replace(/<link rel="alternate" hreflang="ar" href="[^"]*" \/>/, `<link rel="alternate" hreflang="ar" href="${escapeAttr(arUrl)}" />`)
    .replace(/<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/, `<link rel="alternate" hreflang="x-default" href="${escapeAttr(enUrl)}" />`)
    .replace(/<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${ogType}" />`)
    .replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${ogLocale}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${escapeAttr(url)}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeAttr(title)}" />`)
    .replace(/<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${escapeAttr(description)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapeAttr(title)}" />`)
    .replace(/<meta\s+name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${escapeAttr(description)}" />`)
    .replace("<!-- STRUCTURED_DATA_PLACEHOLDER -->", ldScripts);
}

const caseStudies = await readCaseStudyRegistry();

const staticPages = [
  {
    enPath: "/",
    arPath: "/ar",
    lastModified: "2026-12-16",
    priority: 1.0,
    titleEn: "Sanu Khan — Solution Architect, Tech Lead & Open-Source Creator in Dubai",
    titleAr: "سانو خان — مهندس حلول وقائد تقني ومبتكر ZaakiyJS في دبي",
    descEn: "Explore the work of Sanu Khan, a Dubai-based technology lead and solution architect building enterprise platforms, intelligent automation, distributed systems and ZaakiyJS.",
    descAr: "استكشف أعمال سانو خان، قائد تقني ومهندس حلول في دبي يبني المنصات المؤسسية والأتمتة الذكية والأنظمة الموزعة وإطار العمل ZaakiyJS."
  },
  {
    enPath: "/about",
    arPath: "/ar/about",
    lastModified: "2026-12-16",
    priority: 0.9,
    titleEn: "About Sanu Khan — Experience, Philosophy & Technical Expertise",
    titleAr: "نبذة عن سانو خان — الخبرة المهنية والفلسفة الهندسية والمهارات",
    descEn: "13+ years building enterprise integrations, cloud-native platforms, SaaS products and open-source technology from Dubai, UAE.",
    descAr: "أكثر من 13 عاماً في بناء تكاملات المؤسسات والمنصات السحابية ومنتجات SaaS والمصادر المفتوحة من دبي."
  },
  {
    enPath: "/work",
    arPath: "/ar/work",
    lastModified: "2026-12-16",
    priority: 0.95,
    titleEn: "Work & Case Studies — Sanu Khan",
    titleAr: "أعمالي ودراسات الحالة — سانو خان",
    descEn: "Eight in-depth engineering case studies and a categorized archive spanning ZaakiyJS, ZaakiyVerse, Real Estate ERP, Hybrid RAG, Airport Commerce and Enterprise Retail.",
    descAr: "ثماني دراسات حالة هندسية معمّقة وأرشيف مشاريع في ZaakiyJS و ZaakiyVerse وأنظمة ERP والذكاء الاصطناعي وتجارة التجزئة."
  },
  {
    enPath: "/writing",
    arPath: "/ar/writing",
    lastModified: "2026-12-16",
    priority: 0.85,
    titleEn: "Technical Writing — Notes from the Field | Sanu Khan",
    titleAr: "مقالاتي التقنية — ملاحظات من الميدان | سانو خان",
    descEn: "Technical articles by Sanu Khan on software architecture, system design, RAG, operational intelligence, DuckDB and JavaScript.",
    descAr: "مقالات تقنية بقلم سانو خان حول معمارية البرمجيات وتصميم الأنظمة والذكاء التشغيلي و JavaScript."
  },
  {
    enPath: "/contact",
    arPath: "/ar/contact",
    lastModified: "2026-12-16",
    priority: 0.8,
    titleEn: "Contact Sanu Khan — Dubai, UAE",
    titleAr: "تواصل مع سانو خان — دبي، الإمارات",
    descEn: "Get in touch with Sanu Khan to discuss solution architecture, enterprise integrations, AI systems or open-source collaboration.",
    descAr: "تواصل مع سانو خان لمناقشة هندسة الحلول وتكامل الأنظمة والذكاء الاصطناعي أو التعاون في المصادر المفتوحة."
  }
];

const allPairs = [
  ...staticPages.map((p) => ({ ...p, ogType: "website", publishedAt: p.lastModified })),
  ...caseStudies.map((cs) => ({
    enPath: `/work/${cs.slug}`,
    arPath: `/ar/work/${cs.slug}`,
    lastModified: cs.lastModified,
    publishedAt: cs.publishedAt,
    priority: 0.9,
    titleEn: cs.titleEn,
    titleAr: cs.titleAr,
    descEn: cs.descEn,
    descAr: cs.descAr,
    ogType: "article"
  }))
];

// 1. Generate sitemap.xml using @zaakiyjs/seo
const sitemapEntries = allPairs.flatMap((pair) => {
  const enUrl = `${SITE_URL}${pair.enPath}`;
  const arUrl = `${SITE_URL}${pair.arPath}`;
  const alternates = {
    en: enUrl,
    ar: arUrl,
    "x-default": enUrl
  };
  return [
    { loc: enUrl, lastmod: pair.lastModified, priority: pair.priority, alternates },
    { loc: arUrl, lastmod: pair.lastModified, priority: pair.priority, alternates }
  ];
});

const sitemapBuild = await generateSitemaps(sitemapEntries, { siteURL: SITE_URL });
const primarySitemapXml = sitemapBuild.files[0]?.xml;
if (!primarySitemapXml) {
  throw new Error("Failed to generate sitemap.xml via @zaakiyjs/seo");
}

const robotsTxt = generateRobotsTxt({
  siteURL: SITE_URL,
  groups: [{ agents: ["*"], allow: ["/"] }],
  sitemaps: [`${SITE_URL}/sitemap.xml`]
});

await writeFile(path.join(distDir, "sitemap.xml"), `${primarySitemapXml}\n`, "utf8");
await writeFile(path.join(publicDir, "sitemap.xml"), `${primarySitemapXml}\n`, "utf8");
await writeFile(path.join(distDir, "robots.txt"), `${robotsTxt}\n`, "utf8");
await writeFile(path.join(publicDir, "robots.txt"), `${robotsTxt}\n`, "utf8");

// 2. Prerender route-specific HTML metadata & JSON-LD into dist/
const baseHtml = await readFile(path.join(distDir, "index.html"), "utf8");
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sanu Khan",
  alternateName: "سانو خان",
  url: SITE_URL,
  email: "mailto:hello@sanukhan.dev",
  telephone: "+971563860850",
  jobTitle: "Tech Lead & Solution Architect",
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
  sameAs: [
    "https://github.com/sanukhandev",
    "https://www.linkedin.com/in/sanu-khan-dev/",
    "https://dev.to/sanukhandev",
    "https://www.instagram.com/t_r_i_x_t_r/"
  ]
};

let prerenderedCount = 0;
for (const pair of allPairs) {
  const enUrl = `${SITE_URL}${pair.enPath}`;
  const arUrl = `${SITE_URL}${pair.arPath}`;

  for (const locale of ["en", "ar"]) {
    const isAr = locale === "ar";
    const routePath = isAr ? pair.arPath : pair.enPath;
    const url = isAr ? arUrl : enUrl;
    const title = isAr ? pair.titleAr : pair.titleEn;
    const description = isAr ? pair.descAr : pair.descEn;

    const jsonLd =
      pair.ogType === "article"
        ? [
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: title,
              description,
              datePublished: pair.publishedAt,
              dateModified: pair.lastModified,
              inLanguage: locale,
              author: { "@type": "Person", name: "Sanu Khan", url: SITE_URL },
              mainEntityOfPage: url
            }
          ]
        : [
            personLd,
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: isAr ? "سانو خان" : "Sanu Khan",
              url: SITE_URL,
              inLanguage: locale
            }
          ];

    const html = buildRouteHtml(baseHtml, {
      locale,
      url,
      enUrl,
      arUrl,
      title,
      description,
      ogType: pair.ogType,
      jsonLd
    });

    if (routePath === "/") {
      await writeFile(path.join(distDir, "index.html"), html, "utf8");
    } else {
      const targetDir = path.join(distDir, routePath.replace(/^\//, ""));
      await mkdir(targetDir, { recursive: true });
      await writeFile(path.join(targetDir, "index.html"), html, "utf8");
    }
    prerenderedCount += 1;
  }
}

console.log(
  `[postbuild-seo] Generated sitemap.xml (${sitemapEntries.length} URLs), robots.txt, and ${prerenderedCount} prerendered route HTML files.`
);
