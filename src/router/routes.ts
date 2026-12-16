import { getBlogArticleBySlug } from "../data/blog-posts";
import { CASE_STUDIES } from "../data/case-studies";
import { getProjectByAnySlug } from "../data/legacy-projects";
import { getAuthorityPageBySlug } from "../data/seo-pages";
import { getToolBySlug } from "../data/tools";
import type { Locale, ParsedRoute, RouteKind } from "../data/types";

const LOCALE_STORAGE_KEY = "sanukhan.portfolio.locale";

export function normalizePathname(rawPath: string): string {
  const withoutQuery = rawPath.split("?")[0]?.split("#")[0] ?? "/";
  if (withoutQuery === "/" || withoutQuery === "") return "/";
  return withoutQuery.endsWith("/") ? withoutQuery.slice(0, -1) : withoutQuery;
}

export function parseRoute(rawPath: string): ParsedRoute {
  const pathname = normalizePathname(rawPath);
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const locale: Locale = isArabic ? "ar" : "en";
  const stripped = isArabic ? (pathname.slice(3) || "/") : pathname;

  if (stripped === "/") return { locale, kind: "home", pathname };
  if (stripped === "/about") return { locale, kind: "about", pathname };
  if (stripped === "/work") return { locale, kind: "work", pathname };
  if (stripped.startsWith("/work/")) {
    const slug = stripped.slice("/work/".length);
    if (CASE_STUDIES.some((c) => c.slug === slug)) {
      return { locale, kind: "case-study", slug, pathname };
    }
    return { locale, kind: "work", pathname: buildPath(locale, "work") };
  }
  if (stripped === "/writing") return { locale, kind: "writing", pathname };
  if (stripped === "/contact") return { locale, kind: "contact", pathname };

  // Preserved legacy & authority English routes
  if (stripped === "/projects") return { locale: "en", kind: "projects", pathname: "/projects" };
  if (stripped.startsWith("/projects/")) {
    const slug = stripped.slice("/projects/".length);
    if (getProjectByAnySlug(slug)) {
      return { locale: "en", kind: "project-detail", slug, pathname: `/projects/${slug}` };
    }
    return { locale: "en", kind: "projects", pathname: "/projects" };
  }

  if (stripped === "/blog") return { locale: "en", kind: "blog", pathname: "/blog" };
  if (stripped.startsWith("/blog/")) {
    const slug = stripped.slice("/blog/".length);
    if (getBlogArticleBySlug(slug)) {
      return { locale: "en", kind: "blog-article", slug, pathname: `/blog/${slug}` };
    }
    return { locale: "en", kind: "blog", pathname: "/blog" };
  }

  if (stripped === "/tools") return { locale: "en", kind: "tools", pathname: "/tools" };
  if (stripped.startsWith("/tools/")) {
    const slug = stripped.slice("/tools/".length);
    if (getToolBySlug(slug)) {
      return { locale: "en", kind: "tool-detail", slug, pathname: `/tools/${slug}` };
    }
    return { locale: "en", kind: "tools", pathname: "/tools" };
  }

  // Hub indexes
  if (stripped === "/services") return { locale: "en", kind: "hub", hubKind: "services", pathname: "/services" };
  if (stripped === "/industries") return { locale: "en", kind: "hub", hubKind: "industries", pathname: "/industries" };
  if (stripped === "/knowledge") return { locale: "en", kind: "hub", hubKind: "knowledge", pathname: "/knowledge" };
  if (stripped === "/open-source") return { locale: "en", kind: "hub", hubKind: "open-source", pathname: "/open-source" };
  if (stripped === "/faq") return { locale: "en", kind: "hub", hubKind: "faq", pathname: "/faq" };
  if (stripped === "/resume") return { locale: "en", kind: "hub", hubKind: "resume", pathname: "/resume" };

  // P0/P1 Positioning, Services, Industries, Knowledge, ZaakiyJS authority pages
  const authority = getAuthorityPageBySlug(stripped);
  if (authority) {
    return { locale: "en", kind: "authority", slug: authority.slug, pathname: authority.slug };
  }

  return { locale, kind: "home", pathname: buildPath(locale, "home") };
}

export function buildPath(locale: Locale, kind: RouteKind, slug?: string): string {
  const prefix = locale === "ar" ? "/ar" : "";
  switch (kind) {
    case "home":
      return locale === "ar" ? "/ar" : "/";
    case "about":
      return `${prefix}/about`;
    case "work":
      return `${prefix}/work`;
    case "case-study":
      return slug ? `${prefix}/work/${slug}` : `${prefix}/work`;
    case "writing":
      return `${prefix}/writing`;
    case "contact":
      return `${prefix}/contact`;
    case "projects":
      return "/projects";
    case "project-detail":
      return slug ? `/projects/${slug}` : "/projects";
    case "blog":
      return "/blog";
    case "blog-article":
      return slug ? `/blog/${slug}` : "/blog";
    case "tools":
      return "/tools";
    case "tool-detail":
      return slug ? `/tools/${slug}` : "/tools";
    case "authority":
      return slug ?? "/";
    case "hub":
      return slug ? `/${slug}` : "/";
  }
}

export function switchLocalePath(current: ParsedRoute, targetLocale: Locale): string {
  const bilingualKinds: RouteKind[] = ["home", "about", "work", "case-study", "writing", "contact"];
  if (bilingualKinds.includes(current.kind)) {
    return buildPath(targetLocale, current.kind, current.slug);
  }
  if (current.kind === "projects") return buildPath(targetLocale, "work");
  if (current.kind === "blog") return buildPath(targetLocale, "writing");
  return buildPath(targetLocale, "home");
}

export function saveLocalePreference(locale: Locale): void {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export function getAllIndexableRoutes(): {
  enPath: string;
  arPath: string;
  kind: RouteKind;
  slug?: string;
  lastModified: string;
  priority: number;
}[] {
  const staticRoutes: {
    enPath: string;
    arPath: string;
    kind: RouteKind;
    lastModified: string;
    priority: number;
  }[] = [
    { enPath: "/", arPath: "/ar", kind: "home", lastModified: "2026-12-16", priority: 1.0 },
    { enPath: "/about", arPath: "/ar/about", kind: "about", lastModified: "2026-12-16", priority: 0.9 },
    { enPath: "/work", arPath: "/ar/work", kind: "work", lastModified: "2026-12-16", priority: 0.95 },
    { enPath: "/writing", arPath: "/ar/writing", kind: "writing", lastModified: "2026-12-16", priority: 0.85 },
    { enPath: "/contact", arPath: "/ar/contact", kind: "contact", lastModified: "2026-12-16", priority: 0.8 }
  ];

  const caseStudyRoutes = CASE_STUDIES.map((cs) => ({
    enPath: `/work/${cs.slug}`,
    arPath: `/ar/work/${cs.slug}`,
    kind: "case-study" as const,
    slug: cs.slug,
    lastModified: cs.lastModified,
    priority: 0.9
  }));

  return [...staticRoutes, ...caseStudyRoutes];
}
