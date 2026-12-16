import { describe, expect, it } from "vitest";
import { generateRobotsTxt, generateSitemaps } from "@zaakiyjs/seo";
import { CASE_STUDIES, getCaseStudyBySlug } from "../src/data/case-studies";
import { DEV_ARTICLES, GITHUB_REPOS } from "../src/data/content-feeds";
import { EXPERIENCE } from "../src/data/experience";
import { PERSON, SITE_URL } from "../src/data/site";
import { buildPath, getAllIndexableRoutes, parseRoute, switchLocalePath } from "../src/router/routes";
import { getRouteSeoData } from "../src/seo/head";

describe("Routing and bilingual localization", () => {
  it("parses English and Arabic routes accurately", () => {
    expect(parseRoute("/")).toEqual({ locale: "en", kind: "home", pathname: "/" });
    expect(parseRoute("/about")).toEqual({ locale: "en", kind: "about", pathname: "/about" });
    expect(parseRoute("/work/zaakiyjs")).toEqual({
      locale: "en",
      kind: "case-study",
      slug: "zaakiyjs",
      pathname: "/work/zaakiyjs"
    });
    expect(parseRoute("/ar")).toEqual({ locale: "ar", kind: "home", pathname: "/ar" });
    expect(parseRoute("/ar/work/zaakiyverse")).toEqual({
      locale: "ar",
      kind: "case-study",
      slug: "zaakiyverse",
      pathname: "/ar/work/zaakiyverse"
    });
  });

  it("preserves current route and case study slug when switching languages", () => {
    const enCase = parseRoute("/work/enterprise-retail-integration");
    expect(switchLocalePath(enCase, "ar")).toBe("/ar/work/enterprise-retail-integration");

    const arWriting = parseRoute("/ar/writing");
    expect(switchLocalePath(arWriting, "en")).toBe("/writing");
    expect(buildPath("ar", "home")).toBe("/ar");
  });

  it("falls back safely for unknown case study slugs", () => {
    const unknown = parseRoute("/work/non-existent-slug");
    expect(unknown.kind).toBe("work");
    expect(unknown.pathname).toBe("/work");
  });
});

describe("Content integrity", () => {
  it("contains all 8 featured case studies with EN/AR content and architecture flows", () => {
    expect(CASE_STUDIES).toHaveLength(8);
    const slugs = new Set(CASE_STUDIES.map((c) => c.slug));
    expect(slugs.size).toBe(8);

    for (const cs of CASE_STUDIES) {
      expect(cs.title.en.length).toBeGreaterThan(0);
      expect(cs.title.ar.length).toBeGreaterThan(0);
      expect(cs.architectureFlow.length).toBeGreaterThanOrEqual(4);
      expect(cs.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(getCaseStudyBySlug(cs.slug)?.id).toBe(cs.id);
    }
  });

  it("preserves exact contact details and parallel consultant activity", () => {
    expect(PERSON.email).toBe("hello@sanukhan.dev");
    expect(PERSON.phoneDisplay).toBe("+971 563 860 850");
    expect(PERSON.whatsappUrl).toBe("https://wa.me/971563860850");
    expect(EXPERIENCE.some((e) => e.isParallel)).toBe(true);
  });

  it("has synced DEV.to articles and allowlisted GitHub repositories", () => {
    expect(DEV_ARTICLES.length).toBeGreaterThan(0);
    expect(DEV_ARTICLES[0]?.url.startsWith("https://dev.to/")).toBe(true);
    expect(GITHUB_REPOS.length).toBeGreaterThan(0);
    expect(GITHUB_REPOS.some((r) => r.name === "zaakiyjs")).toBe(true);
  });
});

describe("SEO metadata and @zaakiyjs/seo sitemap generation", () => {
  it("generates unique canonicals, hreflang alternates and structured data per route", () => {
    const homeEn = getRouteSeoData(parseRoute("/"));
    const homeAr = getRouteSeoData(parseRoute("/ar"));
    const csAr = getRouteSeoData(parseRoute("/ar/work/zaakiyjs"));

    expect(homeEn.canonical).toBe(`${SITE_URL}/`);
    expect(homeAr.canonical).toBe(`${SITE_URL}/ar`);
    expect(homeEn.arUrl).toBe(`${SITE_URL}/ar`);
    expect(csAr.ogType).toBe("article");
    expect(csAr.canonical).toBe(`${SITE_URL}/ar/work/zaakiyjs`);
    expect(csAr.enUrl).toBe(`${SITE_URL}/work/zaakiyjs`);
    expect(csAr.jsonLd.some((b) => b["@type"] === "Article")).toBe(true);
    expect(csAr.jsonLd.some((b) => b["@type"] === "BreadcrumbList")).toBe(true);
  });

  it("generates valid sitemap.xml and robots.txt with no external DEV URLs", async () => {
    const routes = getAllIndexableRoutes();
    const entries = routes.flatMap((r) => [
      { loc: `${SITE_URL}${r.enPath}`, lastmod: r.lastModified, priority: r.priority },
      { loc: `${SITE_URL}${r.arPath}`, lastmod: r.lastModified, priority: r.priority }
    ]);
    const build = await generateSitemaps(entries, { siteURL: SITE_URL });
    const xml = build.files[0]?.xml ?? "";
    expect(xml).toContain("<urlset");
    expect(xml).toContain(`${SITE_URL}/work/zaakiyjs`);
    expect(xml).toContain(`${SITE_URL}/ar/work/zaakiyjs`);
    expect(xml).not.toContain("dev.to");

    const robots = generateRobotsTxt({
      siteURL: SITE_URL,
      groups: [{ agents: ["*"], allow: ["/"] }],
      sitemaps: [`${SITE_URL}/sitemap.xml`]
    });
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});
