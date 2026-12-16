import { normalizeCanonical, serializeJsonLd, type StructuredData } from "@zaakiyjs/seo";
import { getCaseStudyBySlug } from "../data/case-studies";
import { PERSON, SITE_URL, SOCIAL_LINKS } from "../data/site";
import type { ParsedRoute } from "../data/types";
import { buildPath } from "../router/routes";

export interface RouteSeoData {
  title: string;
  description: string;
  canonical: string;
  enUrl: string;
  arUrl: string;
  ogType: "website" | "article";
  jsonLd: StructuredData[];
}

export function getRouteSeoData(route: ParsedRoute): RouteSeoData {
  const isAr = route.locale === "ar";
  const enPath = buildPath("en", route.kind, route.slug);
  const arPath = buildPath("ar", route.kind, route.slug);
  const enUrl = normalizeCanonical(enPath, { siteURL: SITE_URL });
  const arUrl = normalizeCanonical(arPath, { siteURL: SITE_URL });
  const canonical = isAr ? arUrl : enUrl;

  const personLd: StructuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sanu Khan",
    alternateName: "سانو خان",
    url: SITE_URL,
    email: `mailto:${PERSON.email}`,
    telephone: "+971563860850",
    jobTitle: "Tech Lead & Solution Architect",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE"
    },
    sameAs: SOCIAL_LINKS.map((s) => s.url)
  };

  const websiteLd: StructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: isAr ? "سانو خان — مهندس حلول وقائد تقني" : "Sanu Khan",
    url: SITE_URL,
    inLanguage: isAr ? "ar" : "en"
  };

  if (route.kind === "case-study" && route.slug) {
    const cs = getCaseStudyBySlug(route.slug);
    if (cs) {
      const title = isAr ? cs.seo.title.ar : cs.seo.title.en;
      const description = isAr ? cs.seo.description.ar : cs.seo.description.en;
      const breadcrumbLd: StructuredData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: isAr ? arUrl.replace(`/work/${cs.slug}`, "") : SITE_URL },
          { "@type": "ListItem", position: 2, name: isAr ? "أعمالي" : "Work", item: `${SITE_URL}${buildPath(route.locale, "work")}` },
          { "@type": "ListItem", position: 3, name: isAr ? cs.title.ar : cs.title.en, item: canonical }
        ]
      };
      const articleLd: StructuredData = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: isAr ? `${cs.title.ar} — ${cs.subtitle.ar}` : `${cs.title.en} — ${cs.subtitle.en}`,
        description,
        datePublished: cs.publishedAt,
        dateModified: cs.lastModified,
        inLanguage: isAr ? "ar" : "en",
        author: { "@type": "Person", name: "Sanu Khan", url: SITE_URL },
        mainEntityOfPage: canonical
      };
      return {
        title,
        description,
        canonical,
        enUrl,
        arUrl,
        ogType: "article",
        jsonLd: [breadcrumbLd, articleLd]
      };
    }
  }

  const pageMeta: Record<Exclude<ParsedRoute["kind"], "case-study">, { title: { en: string; ar: string }; description: { en: string; ar: string } }> = {
    home: {
      title: {
        en: "Sanu Khan — Solution Architect, Tech Lead & Open-Source Creator in Dubai",
        ar: "سانو خان — مهندس حلول وقائد تقني ومبتكر ZaakiyJS في دبي"
      },
      description: {
        en: "Explore the work of Sanu Khan, a Dubai-based technology lead and solution architect building enterprise platforms, intelligent automation, distributed systems and ZaakiyJS.",
        ar: "استكشف أعمال سانو خان، قائد تقني ومهندس حلول في دبي يبني المنصات المؤسسية والأتمتة الذكية والأنظمة الموزعة وإطار العمل ZaakiyJS."
      }
    },
    about: {
      title: {
        en: "About Sanu Khan — Experience, Philosophy & Technical Expertise",
        ar: "نبذة عن سانو خان — الخبرة المهنية والفلسفة الهندسية والمهارات"
      },
      description: {
        en: "13+ years building enterprise integrations, cloud-native platforms, SaaS products and open-source technology from Dubai, UAE.",
        ar: "أكثر من 13 عاماً في بناء تكاملات المؤسسات والمنصات السحابية ومنتجات SaaS والمصادر المفتوحة من دبي."
      }
    },
    work: {
      title: {
        en: "Work & Case Studies — Sanu Khan",
        ar: "أعمالي ودراسات الحالة — سانو خان"
      },
      description: {
        en: "Eight in-depth engineering case studies and a categorized archive spanning ZaakiyJS, ZaakiyVerse, Real Estate ERP, Hybrid RAG, Airport Commerce and Enterprise Retail.",
        ar: "ثماني دراسات حالة هندسية معمّقة وأرشيف مشاريع في ZaakiyJS و ZaakiyVerse وأنظمة ERP والذكاء الاصطناعي وتجارة التجزئة."
      }
    },
    writing: {
      title: {
        en: "Technical Writing — Notes from the Field | Sanu Khan",
        ar: "مقالاتي التقنية — ملاحظات من الميدان | سانو خان"
      },
      description: {
        en: "Technical articles by Sanu Khan on software architecture, system design, RAG, operational intelligence, DuckDB and JavaScript.",
        ar: "مقالات تقنية بقلم سانو خان حول معمارية البرمجيات وتصميم الأنظمة والذكاء التشغيلي و JavaScript."
      }
    },
    contact: {
      title: {
        en: "Contact Sanu Khan — Dubai, UAE",
        ar: "تواصل مع سانو خان — دبي، الإمارات"
      },
      description: {
        en: "Get in touch with Sanu Khan to discuss solution architecture, enterprise integrations, AI systems or open-source collaboration.",
        ar: "تواصل مع سانو خان لمناقشة هندسة الحلول وتكامل الأنظمة والذكاء الاصطناعي أو التعاون في المصادر المفتوحة."
      }
    }
  };

  const selected = pageMeta[route.kind === "case-study" ? "work" : route.kind];
  const breadcrumbLd: StructuredData | null =
    route.kind === "home"
      ? null
      : {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: isAr ? `${SITE_URL}/ar` : SITE_URL },
            { "@type": "ListItem", position: 2, name: isAr ? selected.title.ar : selected.title.en, item: canonical }
          ]
        };

  return {
    title: isAr ? selected.title.ar : selected.title.en,
    description: isAr ? selected.description.ar : selected.description.en,
    canonical,
    enUrl,
    arUrl,
    ogType: "website",
    jsonLd: breadcrumbLd ? [personLd, websiteLd, breadcrumbLd] : [personLd, websiteLd]
  };
}

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function syncDocumentHead(route: ParsedRoute): void {
  if (typeof document === "undefined") return;
  const seo = getRouteSeoData(route);

  document.documentElement.lang = route.locale;
  document.documentElement.dir = route.locale === "ar" ? "rtl" : "ltr";
  document.title = seo.title;

  upsertMeta("name", "description", seo.description);
  upsertMeta("property", "og:type", seo.ogType);
  upsertMeta("property", "og:url", seo.canonical);
  upsertMeta("property", "og:title", seo.title);
  upsertMeta("property", "og:description", seo.description);
  upsertMeta("property", "og:locale", route.locale === "ar" ? "ar_AE" : "en_US");
  upsertMeta("name", "twitter:title", seo.title);
  upsertMeta("name", "twitter:description", seo.description);

  upsertLink("canonical", seo.canonical);
  upsertLink("alternate", seo.enUrl, "en");
  upsertLink("alternate", seo.arUrl, "ar");
  upsertLink("alternate", seo.enUrl, "x-default");

  const existingLd = document.head.querySelectorAll('script[data-zaakiy-ld="true"]');
  existingLd.forEach((node) => node.remove());

  for (const block of seo.jsonLd) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-zaakiy-ld", "true");
    script.textContent = serializeJsonLd(block);
    document.head.appendChild(script);
  }
}
