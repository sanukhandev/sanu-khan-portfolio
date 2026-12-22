import { normalizeCanonical, type StructuredData } from "@zaakiyjs/seo";
import { ALL_BLOG_ARTICLES, getBlogArticleBySlug } from "../data/blog-posts";
import { CASE_STUDIES, getCaseStudyBySlug } from "../data/case-studies";
import { getProjectByAnySlug, LEGACY_PROJECT_SLUG_MAP } from "../data/legacy-projects";
import { AUTHORITY_PAGES, getAuthorityPageBySlug } from "../data/seo-pages";
import { PERSON, SITE_URL, SOCIAL_LINKS } from "../data/site";
import { DEVELOPER_TOOLS, getToolBySlug } from "../data/tools";
import type { Locale, ParsedRoute } from "../data/types";
import { buildPath } from "../router/build-path";

export interface SeoRegistryEntry {
  route: string;
  locale: Locale;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType: "website" | "article";
  socialImage: string;
  pageType: "WebPage" | "ProfilePage" | "AboutPage" | "ContactPage" | "Article" | "BlogPosting" | "Service" | "WebApplication" | "SoftwareApplication";
  primaryTopic: string;
  searchIntent: string;
  audience: string;
  priority: number;
  publishedAt: string;
  updatedAt: string;
  indexable: boolean;
  enUrl?: string;
  arUrl?: string;
  structuredData: StructuredData[];
  initialContent?: {
    heading: string;
    intro: string;
    sections: { heading: string; text?: string; bullets?: readonly string[]; code?: string; steps?: readonly string[] }[];
    links: readonly { label: string; href: string }[];
  };
}

export const PERSON_ENTITY_ID = `${SITE_URL}/#person`;
export const WEBSITE_ENTITY_ID = `${SITE_URL}/#website`;
export const PROFILE_ENTITY_ID = `${SITE_URL}/about#profile`;

export function buildPersonEntity(): StructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ENTITY_ID,
    name: "Sanu Khan",
    alternateName: "سانو خان",
    url: SITE_URL,
    email: `mailto:${PERSON.email}`,
    telephone: "+971563860850",
    jobTitle: "Senior Solutions Architect & Technical Lead",
    knowsAbout: [
      "Solution Architecture",
      "Enterprise Application Integration",
      "Distributed Systems",
      "Event-Driven Architecture",
      "Node.js",
      "TypeScript",
      "Microsoft Azure",
      "Retrieval-Augmented Generation (RAG)",
      "ZaakiyJS"
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE"
    },
    sameAs: SOCIAL_LINKS.map((s) => s.url)
  };
}

export function buildWebsiteEntity(locale: Locale = "en"): StructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ENTITY_ID,
    name: locale === "ar" ? "سانو خان — مهندس حلول وقائد تقني" : "Sanu Khan",
    url: SITE_URL,
    inLanguage: locale,
    publisher: { "@id": PERSON_ENTITY_ID }
  };
}

function makeBreadcrumb(items: { name: string; url: string }[]): StructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}

export function resolveSeoEntry(route: ParsedRoute): SeoRegistryEntry {
  const isAr = route.locale === "ar";
  const socialImage = `${SITE_URL}/og-image.svg`;
  const personEntity = buildPersonEntity();
  const websiteEntity = buildWebsiteEntity(route.locale);

  // 1. Bilingual Core & Case Studies
  if (route.kind === "case-study" && route.slug) {
    const cs = getCaseStudyBySlug(route.slug) ?? CASE_STUDIES[0]!;
    const enUrl = normalizeCanonical(`/work/${cs.slug}`, { siteURL: SITE_URL });
    const arUrl = normalizeCanonical(`/ar/work/${cs.slug}`, { siteURL: SITE_URL });
    const canonical = isAr ? arUrl : enUrl;
    const title = isAr ? cs.seo.title.ar : cs.seo.title.en;
    const description = isAr ? cs.seo.description.ar : cs.seo.description.en;
    return {
      route: route.pathname,
      locale: route.locale,
      title,
      description,
      canonical,
      robots: "index, follow",
      ogType: "article",
      socialImage,
      pageType: "Article",
      primaryTopic: cs.title.en,
      searchIntent: "Case study / technical authority",
      audience: "Engineering leaders & enterprise stakeholders",
      priority: 0.9,
      publishedAt: cs.publishedAt,
      updatedAt: cs.lastModified,
      indexable: true,
      enUrl,
      arUrl,
      structuredData: [
        personEntity,
        makeBreadcrumb([
          { name: isAr ? "الرئيسية" : "Home", url: isAr ? `${SITE_URL}/ar` : `${SITE_URL}/` },
          { name: isAr ? "أعمالي" : "Work", url: `${SITE_URL}${buildPath(route.locale, "work")}` },
          { name: isAr ? cs.title.ar : cs.title.en, url: canonical }
        ]),
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: isAr ? `${cs.title.ar} — ${cs.subtitle.ar}` : `${cs.title.en} — ${cs.subtitle.en}`,
          description,
          datePublished: cs.publishedAt,
          dateModified: cs.lastModified,
          inLanguage: route.locale,
          author: { "@id": PERSON_ENTITY_ID },
          mainEntityOfPage: canonical
        }
      ]
    };
  }

  // 2. Preserved Legacy /projects/:slug
  if (route.kind === "project-detail" && route.slug) {
    const cs = getProjectByAnySlug(route.slug) ?? CASE_STUDIES[0]!;
    const canonical = normalizeCanonical(`/projects/${route.slug}`, { siteURL: SITE_URL });
    return {
      route: route.pathname,
      locale: "en",
      title: cs.seo.title.en,
      description: cs.seo.description.en,
      canonical,
      robots: "index, follow",
      ogType: "article",
      socialImage,
      pageType: "Article",
      primaryTopic: cs.title.en,
      searchIntent: "Preserved legacy case study",
      ...(route.slug === "automotive-omnichannel-platform" ? {
        initialContent: {
          heading: cs.title.en,
          intro: cs.overview.en,
          sections: [
            { heading: "Customer and showroom problem", text: cs.businessProblem.en },
            { heading: "Platform architecture", text: cs.architectureSummary.en, steps: cs.architectureFlow.map((step) => [step.label.en, step.detail?.en].filter(Boolean).join(": ")) },
            { heading: "Integration trade-off", bullets: cs.challengesAndTradeoffs.en },
            { heading: "Outcomes", bullets: cs.outcomes.en }
          ],
          links: [{ label: "More automotive engineering work", href: "/industries/automotive" }]
        }
      } : {}),
      audience: "Enterprise stakeholders & technical evaluators",
      priority: 0.88,
      publishedAt: cs.publishedAt,
      updatedAt: cs.lastModified,
      indexable: true,
      structuredData: [
        personEntity,
        makeBreadcrumb([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Projects", url: `${SITE_URL}/projects` },
          { name: cs.title.en, url: canonical }
        ]),
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${cs.title.en} — ${cs.subtitle.en}`,
          description: cs.seo.description.en,
          datePublished: cs.publishedAt,
          dateModified: cs.lastModified,
          author: { "@id": PERSON_ENTITY_ID },
          mainEntityOfPage: canonical
        }
      ]
    };
  }

  // 3. Blog Article (/blog/:slug)
  if (route.kind === "blog-article" && route.slug) {
    const post = getBlogArticleBySlug(route.slug) ?? ALL_BLOG_ARTICLES[0]!;
    const canonical = normalizeCanonical(`/blog/${post.slug}`, { siteURL: SITE_URL });
    return {
      route: route.pathname,
      locale: "en",
      title: post.seoTitle,
      description: post.description,
      canonical,
      robots: "index, follow",
      ogType: "article",
      socialImage,
      pageType: "BlogPosting",
      primaryTopic: post.title,
      initialContent: {
        heading: post.title,
        intro: post.description,
        sections: [
          ...(post.keyTakeaways.length ? [{ heading: "Key takeaways", bullets: post.keyTakeaways }] : []),
          ...post.sections.map((section) => ({ heading: section.heading, text: section.body.join("\n\n"), code: section.code }))
        ],
        links: post.canonicalExternalUrl
          ? [...post.relatedLinks, { label: "Read and discuss on DEV Community", href: post.canonicalExternalUrl }]
          : post.relatedLinks
      },
      searchIntent: "Informational / Technical writing",
      audience: "Software engineers & architects",
      priority: 0.85,
      publishedAt: post.publishedAt,
      updatedAt: post.updatedAt,
      indexable: true,
      structuredData: [
        personEntity,
        makeBreadcrumb([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: post.title, url: canonical }
        ]),
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          author: { "@id": PERSON_ENTITY_ID },
          publisher: { "@id": PERSON_ENTITY_ID },
          mainEntityOfPage: canonical
        }
      ]
    };
  }

  // 4. Developer Tools (/tools/:slug)
  if (route.kind === "tool-detail" && route.slug) {
    const tool = getToolBySlug(route.slug) ?? DEVELOPER_TOOLS[0]!;
    const canonical = normalizeCanonical(`/tools/${tool.slug}`, { siteURL: SITE_URL });
    return {
      route: route.pathname,
      locale: "en",
      title: tool.seoTitle,
      description: tool.seoDescription,
      canonical,
      robots: "index, follow",
      ogType: "website",
      socialImage,
      pageType: "WebApplication",
      primaryTopic: tool.name,
      searchIntent: "Utility / Developer tool acquisition",
      audience: "Developers & API engineers",
      priority: 0.9,
      publishedAt: "2026-10-22",
      updatedAt: "2026-12-16",
      indexable: true,
      structuredData: [
        personEntity,
        makeBreadcrumb([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Developer Tools", url: `${SITE_URL}/tools` },
          { name: tool.name, url: canonical }
        ]),
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: tool.name,
          description: tool.seoDescription,
          url: canonical,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          author: { "@id": PERSON_ENTITY_ID }
        }
      ]
    };
  }

  // 5. Authority Pages (Positioning, Services, Industries, Knowledge, ZaakiyJS)
  if (route.kind === "authority" && route.slug) {
    const page = getAuthorityPageBySlug(route.slug) ?? AUTHORITY_PAGES[0]!;
    const canonical = normalizeCanonical(page.slug, { siteURL: SITE_URL });
    const isService = page.section === "service";
    const isZaakiy = page.slug === "/open-source/zaakiyjs";
    const extraLd: StructuredData = isZaakiy
      ? {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "ZaakiyJS",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          description: page.seoDescription,
          url: canonical,
          codeRepository: "https://github.com/sanukhandev/zaakiyjs",
          license: "https://opensource.org/licenses/MIT",
          author: { "@id": PERSON_ENTITY_ID }
        }
      : isService
        ? {
            "@context": "https://schema.org",
            "@type": "Service",
            name: page.title,
            description: page.seoDescription,
            url: canonical,
            areaServed: ["Dubai", "United Arab Emirates", "GCC", "Worldwide"],
            provider: { "@id": PERSON_ENTITY_ID }
          }
        : {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: page.title,
            description: page.seoDescription,
            url: canonical,
            author: { "@id": PERSON_ENTITY_ID }
          };

    return {
      route: page.slug,
      locale: "en",
      title: page.seoTitle,
      description: page.seoDescription,
      canonical,
      robots: "index, follow",
      ogType: "website",
      socialImage,
      pageType: isZaakiy ? "SoftwareApplication" : isService ? "Service" : "WebPage",
      ...(["/api-integration-services", "/services/spfx-development"].includes(page.slug) ? {
        initialContent: {
          heading: page.title,
          intro: page.summary,
          sections: [
            { heading: page.problemHeading, text: page.problemBody },
            { heading: page.approachHeading, bullets: page.approachPoints },
            { heading: page.architectureHeading, bullets: page.architecturePoints },
            { heading: page.deliverablesHeading, bullets: page.deliverables }
          ],
          links: [...page.evidenceLinks, { label: "Discuss an engagement", href: "/contact" }]
        }
      } : {}),
      primaryTopic: page.primaryTopic,
      searchIntent: page.searchIntent,
      audience: page.audience,
      priority: page.priority === "P0" ? 0.92 : 0.85,
      publishedAt: page.publishedAt,
      updatedAt: page.updatedAt,
      indexable: true,
      structuredData: [
        personEntity,
        makeBreadcrumb([
          { name: "Home", url: `${SITE_URL}/` },
          { name: page.title, url: canonical }
        ]),
        extraLd
      ]
    };
  }

  // 6. Index Hubs (/services, /industries, /knowledge, /open-source, /faq, /resume, /projects, /blog, /tools)
  const hubMeta: Record<string, { title: string; description: string; topic: string; priority: number }> = {
    "/projects": {
      title: "Engineering Projects & Case Studies | Sanu Khan",
      description: "Architecture case studies across enterprise retail, airline NDC retailing, automotive omnichannel, real estate ERP, healthcare, and ZaakiyJS.",
      topic: "Engineering projects",
      priority: 0.92
    },
    "/blog": {
      title: "Engineering Blog — System Design, AI & JavaScript | Sanu Khan",
      description: "Technical writing by Sanu Khan on JavaScript Proxies, DuckDB, production RAG, API gateways, system design, and compiler-first frameworks.",
      topic: "Engineering blog",
      priority: 0.9
    },
    "/tools": {
      title: "Free Privacy-First Developer Tools — JSON, API, cURL, JWT & SLO | Sanu Khan",
      description: "Client-side developer utilities for JSON formatting, REST API testing, cURL-to-JSON conversion, JSON-to-TypeScript, JWT decoding, and SLO error budgets.",
      topic: "Developer tools",
      priority: 0.92
    },
    "/services": {
      title: "Enterprise Architecture, Integration & AI Engineering Services | Sanu Khan",
      description: "Capability-led consulting in enterprise software architecture, SAP/PIM/commerce integration, cloud engineering, multi-tenant SaaS, and production AI.",
      topic: "Engineering services",
      priority: 0.9
    },
    "/industries": {
      title: "Industry Expertise — Retail, Aviation, Automotive, Real Estate & Healthcare | Sanu Khan",
      description: "Domain-grounded software architecture across five core industries backed by 13+ years of production systems.",
      topic: "Industry expertise",
      priority: 0.85
    },
    "/knowledge": {
      title: "Technical Knowledge Hub — System Design, Integration, JS & AI | Sanu Khan",
      description: "Curated technical hubs organizing guides, patterns, case studies, and developer tools by engineering discipline.",
      topic: "Technical knowledge hub",
      priority: 0.88
    },
    "/open-source": {
      title: "Open Source & ZaakiyJS | Sanu Khan",
      description: "Open-source software and framework engineering by Sanu Khan, creator of ZaakiyJS.",
      topic: "Open source",
      priority: 0.88
    },
    "/faq": {
      title: "Frequently Asked Questions — Architecture & Consulting | Sanu Khan",
      description: "Direct answers about Sanu Khan's solution architecture practice, enterprise integration patterns, AI governance, ZaakiyJS, and UAE availability.",
      topic: "FAQ",
      priority: 0.82
    },
    "/resume": {
      title: "Resume & Career History — Sanu Khan (Senior Solutions Architect, Dubai)",
      description: "Full 13+ year engineering career timeline, education, and technical expertise of Sanu Khan, plus PDF resume download.",
      topic: "Sanu Khan resume",
      priority: 0.85
    }
  };

  if (hubMeta[route.pathname]) {
    const meta = hubMeta[route.pathname]!;
    const canonical = normalizeCanonical(route.pathname, { siteURL: SITE_URL });
    return {
      route: route.pathname,
      locale: "en",
      title: meta.title,
      description: meta.description,
      canonical,
      robots: "index, follow",
      ogType: "website",
      socialImage,
      pageType: "WebPage",
      primaryTopic: meta.topic,
      searchIntent: "Hub navigation / discovery",
      audience: "Engineers, leaders, recruiters",
      priority: meta.priority,
      publishedAt: "2026-10-22",
      updatedAt: "2026-12-16",
      indexable: true,
      structuredData: [
        personEntity,
        websiteEntity,
        makeBreadcrumb([
          { name: "Home", url: `${SITE_URL}/` },
          { name: meta.topic, url: canonical }
        ])
      ]
    };
  }

  // 7. Core Bilingual Pages (/, /about, /work, /writing, /contact and /ar/*)
  const enPath = buildPath("en", route.kind, route.slug);
  const arPath = buildPath("ar", route.kind, route.slug);
  const enUrl = normalizeCanonical(enPath, { siteURL: SITE_URL });
  const arUrl = normalizeCanonical(arPath, { siteURL: SITE_URL });
  const canonical = isAr ? arUrl : enUrl;

  const coreMeta: Record<string, { titleEn: string; titleAr: string; descEn: string; descAr: string; pageType: SeoRegistryEntry["pageType"] }> = {
    home: {
      titleEn: "Sanu Khan — Senior Solutions Architect, Tech Lead & Creator of ZaakiyJS in Dubai",
      titleAr: "سانو خان — مهندس حلول وقائد تقني ومبتكر ZaakiyJS في دبي",
      descEn: "Explore the work of Sanu Khan, a Dubai-based Senior Solutions Architect and Tech Lead building enterprise integrations, distributed systems, production AI, and ZaakiyJS.",
      descAr: "استكشف أعمال سانو خان، قائد تقني ومهندس حلول في دبي يبني المنصات المؤسسية والأتمتة الذكية والأنظمة الموزعة وإطار العمل ZaakiyJS.",
      pageType: "WebPage"
    },
    about: {
      titleEn: "About Sanu Khan — 13+ Years in Enterprise Architecture & Engineering",
      titleAr: "نبذة عن سانو خان — الخبرة المهنية والفلسفة الهندسية والمهارات",
      descEn: "13+ years building enterprise integrations, cloud-native platforms, SaaS products, and open-source technology from Dubai, UAE.",
      descAr: "أكثر من 13 عاماً في بناء تكاملات المؤسسات والمنصات السحابية ومنتجات SaaS والمصادر المفتوحة من دبي.",
      pageType: "ProfilePage"
    },
    work: {
      titleEn: "Work & Engineering Case Studies — Sanu Khan",
      titleAr: "أعمالي ودراسات الحالة — سانو خان",
      descEn: "Eight in-depth engineering case studies and a categorized archive spanning ZaakiyJS, ZaakiyVerse, Real Estate ERP, Hybrid RAG, Airport Commerce, and Enterprise Retail.",
      descAr: "ثماني دراسات حالة هندسية معمّقة وأرشيف مشاريع في ZaakiyJS و ZaakiyVerse وأنظمة ERP والذكاء الاصطناعي وتجارة التجزئة.",
      pageType: "WebPage"
    },
    writing: {
      titleEn: "Technical Writing — Notes from the Field | Sanu Khan",
      titleAr: "مقالاتي التقنية — ملاحظات من الميدان | سانو خان",
      descEn: "Technical articles by Sanu Khan on software architecture, system design, RAG, operational intelligence, DuckDB, and JavaScript.",
      descAr: "مقالات تقنية بقلم سانو خان حول معمارية البرمجيات وتصميم الأنظمة والذكاء التشغيلي و JavaScript.",
      pageType: "WebPage"
    },
    contact: {
      titleEn: "Contact Sanu Khan — Solutions Architect in Dubai, UAE",
      titleAr: "تواصل مع سانو خان — دبي، الإمارات",
      descEn: "Get in touch with Sanu Khan to discuss solution architecture, enterprise integrations, AI systems, or open-source collaboration.",
      descAr: "تواصل مع سانو خان لمناقشة هندسة الحلول وتكامل الأنظمة والذكاء الاصطناعي أو التعاون في المصادر المفتوحة.",
      pageType: "ContactPage"
    }
  };

  const selected = coreMeta[route.kind] ?? coreMeta.home!;
  const extraEntity: StructuredData | null =
    route.kind === "about"
      ? {
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": PROFILE_ENTITY_ID,
          url: canonical,
          mainEntity: { "@id": PERSON_ENTITY_ID }
        }
      : route.kind === "contact"
        ? {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: canonical,
            mainEntity: { "@id": PERSON_ENTITY_ID }
          }
        : null;

  return {
    route: route.pathname,
    locale: route.locale,
    title: isAr ? selected.titleAr : selected.titleEn,
    description: isAr ? selected.descAr : selected.descEn,
    canonical,
    robots: "index, follow",
    ogType: "website",
    socialImage,
    pageType: selected.pageType,
    primaryTopic: route.kind,
    searchIntent: "Core brand & navigation",
    audience: "All visitors",
    priority: route.kind === "home" ? 1.0 : 0.9,
    publishedAt: "2026-10-22",
    updatedAt: "2026-12-16",
    indexable: true,
    enUrl,
    arUrl,
    structuredData: extraEntity
      ? [personEntity, websiteEntity, extraEntity]
      : [personEntity, websiteEntity]
  };
}

/**
 * Master indexable route inventory for automated sitemap, RSS, prerendering, and CI validation.
 */
export function getMasterSeoInventory(): SeoRegistryEntry[] {
  const paths: ParsedRoute[] = [
    // Core bilingual
    { locale: "en", kind: "home", pathname: "/" },
    { locale: "ar", kind: "home", pathname: "/ar" },
    { locale: "en", kind: "about", pathname: "/about" },
    { locale: "ar", kind: "about", pathname: "/ar/about" },
    { locale: "en", kind: "work", pathname: "/work" },
    { locale: "ar", kind: "work", pathname: "/ar/work" },
    { locale: "en", kind: "writing", pathname: "/writing" },
    { locale: "ar", kind: "writing", pathname: "/ar/writing" },
    { locale: "en", kind: "contact", pathname: "/contact" },
    { locale: "ar", kind: "contact", pathname: "/ar/contact" },
    // Bilingual case studies
    ...CASE_STUDIES.flatMap((cs): ParsedRoute[] => [
      { locale: "en", kind: "case-study", slug: cs.slug, pathname: `/work/${cs.slug}` },
      { locale: "ar", kind: "case-study", slug: cs.slug, pathname: `/ar/work/${cs.slug}` }
    ]),
    // Preserved legacy & hub routes
    { locale: "en", kind: "projects", pathname: "/projects" },
    ...Object.keys(LEGACY_PROJECT_SLUG_MAP).map(
      (slug): ParsedRoute => ({ locale: "en", kind: "project-detail", slug, pathname: `/projects/${slug}` })
    ),
    { locale: "en", kind: "blog", pathname: "/blog" },
    ...ALL_BLOG_ARTICLES.map(
      (post): ParsedRoute => ({ locale: "en", kind: "blog-article", slug: post.slug, pathname: `/blog/${post.slug}` })
    ),
    { locale: "en", kind: "tools", pathname: "/tools" },
    ...DEVELOPER_TOOLS.map(
      (tool): ParsedRoute => ({ locale: "en", kind: "tool-detail", slug: tool.slug, pathname: `/tools/${tool.slug}` })
    ),
    { locale: "en", kind: "hub", hubKind: "services", pathname: "/services" },
    { locale: "en", kind: "hub", hubKind: "industries", pathname: "/industries" },
    { locale: "en", kind: "hub", hubKind: "knowledge", pathname: "/knowledge" },
    { locale: "en", kind: "hub", hubKind: "open-source", pathname: "/open-source" },
    { locale: "en", kind: "hub", hubKind: "faq", pathname: "/faq" },
    { locale: "en", kind: "hub", hubKind: "resume", pathname: "/resume" },
    // P0/P1 Authority Pages
    ...AUTHORITY_PAGES.map(
      (page): ParsedRoute => ({ locale: "en", kind: "authority", slug: page.slug, pathname: page.slug })
    )
  ];

  return paths.map((r) => resolveSeoEntry(r));
}
