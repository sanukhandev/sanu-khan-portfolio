import { CASE_STUDIES } from "../data/case-studies";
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

  if (stripped === "/") {
    return { locale, kind: "home", pathname };
  }
  if (stripped === "/about") {
    return { locale, kind: "about", pathname };
  }
  if (stripped === "/work") {
    return { locale, kind: "work", pathname };
  }
  if (stripped.startsWith("/work/")) {
    const slug = stripped.slice("/work/".length);
    const exists = CASE_STUDIES.some((c) => c.slug === slug);
    if (exists) {
      return { locale, kind: "case-study", slug, pathname };
    }
    return { locale, kind: "work", pathname: buildPath(locale, "work") };
  }
  if (stripped === "/writing") {
    return { locale, kind: "writing", pathname };
  }
  if (stripped === "/contact") {
    return { locale, kind: "contact", pathname };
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
  }
}

export function switchLocalePath(current: ParsedRoute, targetLocale: Locale): string {
  return buildPath(targetLocale, current.kind, current.slug);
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
