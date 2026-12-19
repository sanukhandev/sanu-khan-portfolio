import { serializeJsonLd, type StructuredData } from "@zaakiyjs/seo";
import type { ParsedRoute } from "../data/types";
import { loadRouteMetadata, type BrowserMetadata } from "./browser-metadata";

export interface RouteSeoData {
  title: string;
  description: string;
  canonical: string;
  enUrl: string;
  arUrl: string;
  ogType: "website" | "article";
  jsonLd: StructuredData[];
}

export async function getRouteSeoData(route: ParsedRoute): Promise<RouteSeoData> {
  const entry = await loadRouteMetadata(route);
  return {
    title: entry.title,
    description: entry.description,
    canonical: entry.canonical,
    enUrl: entry.enUrl ?? entry.canonical,
    arUrl: entry.arUrl ?? entry.canonical,
    ogType: entry.ogType,
    jsonLd: entry.structuredData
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

export function robotsForHost(hostname: string, robots: string): string {
  return hostname === "www.sanukhan.dev" || hostname === "sanukhan.dev"
    ? robots
    : "noindex, nofollow";
}

export function syncDocumentHead(route: ParsedRoute, entry: BrowserMetadata): void {
  if (typeof document === "undefined") return;

  document.documentElement.lang = route.locale;
  document.documentElement.dir = route.locale === "ar" ? "rtl" : "ltr";
  document.title = entry.title;

  upsertMeta("name", "description", entry.description);
  upsertMeta("name", "robots", robotsForHost(window.location.hostname, entry.robots));
  upsertMeta("property", "og:type", entry.ogType);
  upsertMeta("property", "og:url", entry.canonical);
  upsertMeta("property", "og:title", entry.title);
  upsertMeta("property", "og:description", entry.description);
  upsertMeta("property", "og:locale", route.locale === "ar" ? "ar_AE" : "en_US");
  upsertMeta("name", "twitter:title", entry.title);
  upsertMeta("name", "twitter:description", entry.description);

  upsertLink("canonical", entry.canonical);
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
  if (entry.enUrl && entry.arUrl) {
    upsertLink("alternate", entry.enUrl, "en");
    upsertLink("alternate", entry.arUrl, "ar");
    upsertLink("alternate", entry.enUrl, "x-default");
  }

  const existingLd = document.head.querySelectorAll('script[data-zaakiy-ld="true"]');
  existingLd.forEach((node) => node.remove());

  for (const block of entry.structuredData) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-zaakiy-ld", "true");
    script.textContent = serializeJsonLd(block);
    document.head.appendChild(script);
  }
}
