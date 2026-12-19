import type { Locale, RouteKind } from "../data/types";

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
