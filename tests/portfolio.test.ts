import { describe, expect, it } from "vitest";
import { generateRobotsTxt, generateSitemaps } from "@zaakiyjs/seo";
import { ALL_BLOG_ARTICLES, getBlogArticleBySlug } from "../src/data/blog-posts";
import { CASE_STUDIES, getCaseStudyBySlug } from "../src/data/case-studies";
import { DEV_ARTICLES, GITHUB_REPOS } from "../src/data/content-feeds";
import { EXPERIENCE } from "../src/data/experience";
import { PERSON, SITE_URL } from "../src/data/site";
import {
  calculateSloBudget,
  decodeBase64Utf8,
  decodeJwtClientSide,
  encodeBase64Utf8,
  formatJsonInput,
  jsonToTypeScript,
  parseCurlToJson
} from "../src/data/tools";
import { buildPath, parseRoute, switchLocalePath } from "../src/router/routes";
import { loadRouteMetadata } from "../src/seo/browser-metadata";
import { getRouteSeoData } from "../src/seo/head";
import { getMasterSeoInventory, PERSON_ENTITY_ID, resolveSeoEntry } from "../src/seo/registry";
import { buildGroundedFallbackReply, hybridRetrieve } from "../src/lib/hybrid-retrieval";
import { extractMarkdownBlocks, normalizeDevApiItem } from "../src/services/devto";
import { parseInlineTokens, parseMarkdown, tokenizeCodeLine } from "../src/utils/markdown";

describe("Routing, bilingual localization & legacy URL preservation", () => {
  it("parses English, Arabic, legacy, positioning, service, industry, knowledge, blog and tool routes", () => {
    expect(parseRoute("/")).toEqual({ locale: "en", kind: "home", pathname: "/" });
    expect(parseRoute("/ar/work/zaakiyverse")).toEqual({
      locale: "ar",
      kind: "case-study",
      slug: "zaakiyverse",
      pathname: "/ar/work/zaakiyverse"
    });
    expect(parseRoute("/projects/airline-retailing-aggregation").kind).toBe("project-detail");
    expect(parseRoute("/projects/automotive-omnichannel-platform").kind).toBe("project-detail");
    expect(parseRoute("/api-integration-services").kind).toBe("authority");
    expect(parseRoute("/solutions-architect-dubai").kind).toBe("authority");
    expect(parseRoute("/open-source/zaakiyjs").kind).toBe("authority");
    expect(parseRoute("/industries/aviation").kind).toBe("authority");
    expect(parseRoute("/knowledge/javascript").kind).toBe("authority");
    expect(parseRoute("/tools/json-formatter-online").kind).toBe("tool-detail");
    expect(parseRoute("/faq").hubKind).toBe("faq");
    expect(parseRoute("/resume").hubKind).toBe("resume");
    expect(
      parseRoute("/blog/unmasking-javascript-proxies-the-secret-agents-of-your-objects-4eac").kind
    ).toBe("blog-article");
  });

  it("preserves current route and case study slug when switching languages", () => {
    const enCase = parseRoute("/work/enterprise-retail-integration");
    expect(switchLocalePath(enCase, "ar")).toBe("/ar/work/enterprise-retail-integration");
    expect(switchLocalePath(parseRoute("/ar/writing"), "en")).toBe("/writing");
    expect(buildPath("ar", "home")).toBe("/ar");
  });
});

describe("Content & blog integrity", () => {
  it("contains all 8 featured case studies with EN/AR content and architecture flows", () => {
    expect(CASE_STUDIES).toHaveLength(8);
    for (const cs of CASE_STUDIES) {
      expect(cs.title.en.length).toBeGreaterThan(0);
      expect(cs.title.ar.length).toBeGreaterThan(0);
      expect(cs.architectureFlow.length).toBeGreaterThanOrEqual(4);
      expect(getCaseStudyBySlug(cs.slug)?.id).toBe(cs.id);
    }
  });

  it("preserves high-impression JavaScript Proxy article with enhanced technical depth", () => {
    const proxyArticle = getBlogArticleBySlug(
      "unmasking-javascript-proxies-the-secret-agents-of-your-objects-4eac"
    );
    expect(proxyArticle).toBeDefined();
    expect(proxyArticle?.sections.length).toBeGreaterThanOrEqual(3);
    expect(ALL_BLOG_ARTICLES.length).toBeGreaterThanOrEqual(30);
  });

  it("preserves exact contact details, parallel consultant activity, DEV and GitHub feeds", () => {
    expect(PERSON.email).toBe("hello@sanukhan.dev");
    expect(PERSON.phoneDisplay).toBe("+971 563 860 850");
    expect(EXPERIENCE.some((e) => e.isParallel)).toBe(true);
    expect(DEV_ARTICLES.length).toBeGreaterThan(0);
    expect(GITHUB_REPOS.some((r) => r.name === "zaakiyjs")).toBe(true);
  });
});

describe("Client-side developer tools", () => {
  it("formats and minifies JSON accurately", () => {
    const formatted = formatJsonInput('{"a":1,"b":true}');
    expect(formatted.ok).toBe(true);
    if (formatted.ok) expect(formatted.output).toContain('\n  "a": 1');
    const bad = formatJsonInput("{bad}");
    expect(bad.ok).toBe(false);
  });

  it("parses cURL commands into structured JSON", () => {
    const res = parseCurlToJson('curl -X POST "https://api.example.com/v1/orders" -H "Content-Type: application/json" -d \'{"id":1}\'');
    expect(res.ok).toBe(true);
    if (res.ok) {
      const parsed = JSON.parse(res.output);
      expect(parsed.method).toBe("POST");
      expect(parsed.url).toBe("https://api.example.com/v1/orders");
      expect(parsed.body).toEqual({ id: 1 });
    }
  });

  it("generates TypeScript interfaces, decodes JWT, encodes/decodes Base64, and calculates SLO budgets", () => {
    const ts = jsonToTypeScript('{"id":1,"name":"ZaakiyJS"}');
    expect(ts.ok).toBe(true);
    if (ts.ok) expect(ts.output).toContain("export interface RootPayload");

    const jwt = decodeJwtClientSide("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMifQ.sig");
    expect(jwt.ok).toBe(true);
    if (jwt.ok) expect(JSON.parse(jwt.output).payload.sub).toBe("123");

    const b64 = encodeBase64Utf8("Sanu Khan — Dubai");
    const decoded = decodeBase64Utf8(b64);
    expect(decoded.ok && decoded.output).toBe("Sanu Khan — Dubai");

    const slo = calculateSloBudget("99.9");
    expect(slo.ok).toBe(true);
    if (slo.ok) expect(JSON.parse(slo.output).errorBudgetPercent).toBe(0.1);
  });
});

describe("Master SEO registry, entity graph & @zaakiyjs/seo sitemap", () => {
  it("produces unique canonicals and coherent #person entity graph", async () => {
    const inventory = getMasterSeoInventory();
    const canonicals = new Set(inventory.map((e) => e.canonical));
    expect(inventory.length).toBeGreaterThanOrEqual(80);
    expect(canonicals.size).toBe(inventory.length);

    const homeSeo = await getRouteSeoData(parseRoute("/"));
    expect(homeSeo.jsonLd.some((b) => b["@id"] === PERSON_ENTITY_ID)).toBe(true);
  });

  it("generates valid sitemap.xml and robots.txt with no external DEV URLs", async () => {
    const inventory = getMasterSeoInventory();
    const entries = inventory.map((e) => ({
      loc: e.canonical,
      lastmod: e.updatedAt,
      priority: e.priority
    }));
    const build = await generateSitemaps(entries, { siteURL: SITE_URL });
    const xml = build.files[0]?.xml ?? "";
    expect(xml).toContain(`${SITE_URL}/api-integration-services`);
    expect(xml).toContain(`${SITE_URL}/solutions-architect-dubai`);
    expect(xml).toContain(`${SITE_URL}/open-source/zaakiyjs`);
    expect(xml).not.toContain("https://dev.to/");

    const robots = generateRobotsTxt({
      siteURL: SITE_URL,
      groups: [{ agents: ["*"], allow: ["/"] }],
      sitemaps: [`${SITE_URL}/sitemap.xml`]
    });
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});

describe("DEV.to API service", () => {
  it("normalizes DEV.to API payloads and safely parses markdown blocks", () => {
    const normalized = normalizeDevApiItem({
      id: 42,
      title: "Test Post",
      description: "Summary text",
      url: "https://dev.to/sanukhandev/test-post-123",
      cover_image: "https://media.dev.to/cover.png",
      published_at: "2026-10-28T00:00:00Z",
      reading_time_minutes: 5,
      tag_list: ["ai", "rag"],
      public_reactions_count: 14,
      comments_count: 3
    });
    expect(normalized.slug).toBe("test-post-123");
    expect(normalized.reactionsCount).toBe(14);
    expect(normalized.tags).toEqual(["ai", "rag"]);

    const blocks = extractMarkdownBlocks("# Heading\n\nParagraph text.\n\n```ts\nconst x = 1;\n```");
    expect(blocks.map((b) => b.kind)).toEqual(["heading", "paragraph", "code"]);
    expect(blocks[2]?.text).toBe("const x = 1;");

    const rich = parseMarkdown("## Title\n\n> Quoted insight\n\n- Item A\n- Item B\n\n```ts\nconst ok = true;\n```");
    expect(rich.map((b) => b.kind)).toEqual(["heading", "blockquote", "list", "code"]);
    const inlines = parseInlineTokens("Use `Reflect.get` with **Proxy** on [DEV](https://dev.to)");
    expect(inlines.map((t) => t.kind)).toContain("code");
    expect(inlines.map((t) => t.kind)).toContain("bold");
    expect(inlines.map((t) => t.kind)).toContain("link");

    const codeTokens = tokenizeCodeLine('const count = 42; // test');
    expect(codeTokens.some((t) => t.kind === "keyword" && t.text === "const")).toBe(true);
    expect(codeTokens.some((t) => t.kind === "number" && t.text === "42")).toBe(true);
    expect(codeTokens.some((t) => t.kind === "comment")).toBe(true);
  });
});

describe("Ask Sanu hybrid retrieval engine", () => {
  it("ranks ZaakiyJS and Enterprise Retail chunks accurately via BM25 + semantic RRF", () => {
    const zaakiyHits = hybridRetrieve("Tell me about ZaakiyJS framework compiler", 5);
    expect(zaakiyHits.length).toBeGreaterThan(0);
    expect(zaakiyHits.some((h) => h.chunk.route.includes("zaakiyjs"))).toBe(true);

    const retailHits = hybridRetrieve("SAP PIM Shopify retail integration", 5);
    expect(retailHits.length).toBeGreaterThan(0);
    expect(retailHits.some((h) => h.chunk.route.includes("enterprise-retail-integration"))).toBe(true);

    const fallback = buildGroundedFallbackReply("ZaakiyJS", zaakiyHits, "en");
    expect(fallback.length).toBeGreaterThan(20);
  });
});

describe("Generated browser metadata", () => {
  it("preserves client metadata and route identity for the full prerender inventory and legacy aliases", async () => {
    const inventory = getMasterSeoInventory().map(({ route }) => route);
    for (const path of new Set([...inventory, "/projects/zaakiyverse", "/projects/enterprise-retail-integration"])) {
      const route = parseRoute(path);
      expect(route.pathname).toBe(path);
      const { title, description, canonical, robots, ogType, enUrl, arUrl, structuredData } = resolveSeoEntry(route);
      expect(await loadRouteMetadata(route)).toEqual({ title, description, canonical, robots, ogType, enUrl, arUrl, structuredData });
    }
  });
});
