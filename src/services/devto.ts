import { DEV_ARTICLES } from "../data/content-feeds";
import type { DevArticle } from "../data/types";

export interface LiveDevArticle extends DevArticle {
  slug: string;
  reactionsCount: number;
  commentsCount: number;
}

const DEV_USERNAME = "sanukhandev";
const CACHE_TTL_MS = 5 * 60 * 1000;

let memoryCache: { fetchedAt: number; articles: LiveDevArticle[] } | null = null;

export function extractDevSlug(url: string): string {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? "";
}

export function normalizeDevApiItem(raw: Record<string, unknown>): LiveDevArticle {
  const url = String(raw.url ?? "");
  const tags = Array.isArray(raw.tag_list)
    ? raw.tag_list.map(String)
    : typeof raw.tags === "string"
      ? raw.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

  return {
    id: Number(raw.id ?? 0),
    slug: typeof raw.slug === "string" && raw.slug.length > 0 ? raw.slug : extractDevSlug(url),
    title: String(raw.title ?? ""),
    description: String(raw.description ?? ""),
    url,
    coverImage:
      typeof raw.cover_image === "string" && raw.cover_image.startsWith("https://")
        ? raw.cover_image
        : null,
    publishedAt: String(raw.published_at ?? ""),
    readingTimeMinutes: Number(raw.reading_time_minutes ?? 3),
    tags,
    reactionsCount: Number(raw.public_reactions_count ?? raw.positive_reactions_count ?? 0),
    commentsCount: Number(raw.comments_count ?? 0)
  };
}

export function getCachedFallbackArticles(): LiveDevArticle[] {
  return DEV_ARTICLES.map((item) => ({
    ...item,
    slug: extractDevSlug(item.url),
    reactionsCount: 0,
    commentsCount: 0
  }));
}

/**
 * Fetches published articles for `sanukhandev` directly from the DEV/Forem public API.
 * Uses in-memory TTL caching and falls back gracefully to build-time cached articles on network/rate-limit errors.
 */
export async function fetchDevToArticles(
  signal?: AbortSignal,
  forceRefresh = false
): Promise<{ articles: LiveDevArticle[]; source: "live" | "cache" }> {
  if (!forceRefresh && memoryCache && Date.now() - memoryCache.fetchedAt < CACHE_TTL_MS) {
    return { articles: memoryCache.articles, source: "live" };
  }

  try {
    const collected: LiveDevArticle[] = [];
    const bust = forceRefresh ? `&_=${Date.now()}` : "";
    for (let page = 1; page <= 3; page += 1) {
      const endpoint = `https://dev.to/api/articles?username=${encodeURIComponent(DEV_USERNAME)}&per_page=100&page=${page}${bust}`;
      const res = await fetch(endpoint, {
        signal,
        cache: forceRefresh ? "no-store" : "default",
        headers: {
          Accept: "application/vnd.forem.api-v1+json"
        }
      });
      if (!res.ok) {
        throw new Error(`DEV.to API HTTP ${res.status}`);
      }
      const batch = (await res.json()) as unknown;
      if (!Array.isArray(batch) || batch.length === 0) break;
      for (const item of batch) {
        if (typeof item === "object" && item !== null) {
          collected.push(normalizeDevApiItem(item as Record<string, unknown>));
        }
      }
      if (batch.length < 100) break;
    }

    if (collected.length > 0) {
      memoryCache = { fetchedAt: Date.now(), articles: collected };
      return { articles: collected, source: "live" };
    }
    return { articles: getCachedFallbackArticles(), source: "cache" };
  } catch {
    return { articles: getCachedFallbackArticles(), source: "cache" };
  }
}

export interface DevArticleDetail {
  title: string;
  bodyMarkdown: string;
  url: string;
  publishedAt: string;
  readingTimeMinutes: number;
  tags: string[];
  reactionsCount: number;
  commentsCount: number;
}

/**
 * Fetches full markdown body for a single DEV.to article by slug.
 * Returns null gracefully if the article is original-only or DEV.to API is unreachable.
 */
export async function fetchDevToArticleDetail(
  slug: string,
  signal?: AbortSignal
): Promise<DevArticleDetail | null> {
  if (!slug) return null;
  try {
    const endpoint = `https://dev.to/api/articles/${encodeURIComponent(DEV_USERNAME)}/${encodeURIComponent(slug)}`;
    const res = await fetch(endpoint, {
      signal,
      headers: { Accept: "application/vnd.forem.api-v1+json" }
    });
    if (!res.ok) return null;
    const raw = (await res.json()) as Record<string, unknown>;
    const bodyMarkdown = typeof raw.body_markdown === "string" ? raw.body_markdown : "";
    if (!bodyMarkdown) return null;
    const normalized = normalizeDevApiItem(raw);
    return {
      title: normalized.title,
      bodyMarkdown,
      url: normalized.url,
      publishedAt: normalized.publishedAt,
      readingTimeMinutes: normalized.readingTimeMinutes,
      tags: normalized.tags,
      reactionsCount: normalized.reactionsCount,
      commentsCount: normalized.commentsCount
    };
  } catch {
    return null;
  }
}

export function extractMarkdownBlocks(
  markdown: string
): { id: string; kind: "heading" | "code" | "paragraph"; text: string }[] {
  // Strip optional YAML frontmatter
  const cleaned = markdown.replace(/^---[\s\S]*?---\s*/, "").trim();
  const lines = cleaned.split(/\r?\n/);
  const blocks: { id: string; kind: "heading" | "code" | "paragraph"; text: string }[] = [];

  let inCode = false;
  let codeBuf: string[] = [];
  let paraBuf: string[] = [];

  const flushPara = () => {
    const text = paraBuf.join(" ").trim();
    if (text) {
      blocks.push({ id: `blk-${blocks.length}`, kind: "paragraph", text });
    }
    paraBuf = [];
  };

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      if (inCode) {
        blocks.push({ id: `blk-${blocks.length}`, kind: "code", text: codeBuf.join("\n") });
        codeBuf = [];
        inCode = false;
      } else {
        flushPara();
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      codeBuf.push(line);
      continue;
    }

    const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
    if (headingMatch) {
      flushPara();
      blocks.push({ id: `blk-${blocks.length}`, kind: "heading", text: headingMatch[1]!.trim() });
      continue;
    }

    if (line.trim() === "") {
      flushPara();
      continue;
    }

    paraBuf.push(line.trim());
  }

  flushPara();
  if (inCode && codeBuf.length > 0) {
    blocks.push({ id: `blk-${blocks.length}`, kind: "code", text: codeBuf.join("\n") });
  }

  return blocks.slice(0, 80);
}
