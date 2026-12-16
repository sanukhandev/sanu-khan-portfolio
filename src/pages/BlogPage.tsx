import { onMount } from "@zaakiyjs/core";
import { computed, signal } from "@zaakiyjs/signals";
import { ExternalIcon } from "../components/Icons";
import { bindSafeHref, bindSafeImgSrc } from "../components/SafeLink";
import { formatLocalizedDate } from "../data/content-feeds";
import { UI_COPY } from "../data/i18n";
import type { Locale } from "../data/types";
import {
  fetchDevToArticles,
  getCachedFallbackArticles,
  type LiveDevArticle
} from "../services/devto";

export interface BlogPageProps {
  readonly locale: Locale;
  readonly onNavigate?: (path: string) => void;
}

const PAGE_SIZE = 9;

export function BlogPage(props: BlogPageProps) {
  const { locale, onNavigate } = props;
  const copy = UI_COPY[locale];

  const initialArticles = getCachedFallbackArticles();
  const liveArticles = signal<LiveDevArticle[]>(initialArticles);
  const syncStatus = signal<"syncing" | "live" | "cache">("syncing");
  const searchQuery = signal("");
  const selectedTag = signal("all");
  const visibleLimit = signal(PAGE_SIZE);

  // Build stable top tags from initial set so filter chips stay compiler-safe
  const tagCounts = new Map<string, number>();
  for (const article of initialArticles) {
    for (const tag of article.tags) {
      const key = tag.toLowerCase();
      tagCounts.set(key, (tagCounts.get(key) ?? 0) + 1);
    }
  }
  const topTags = [...tagCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([id]) => ({ id, label: `#${id}` }));

  // Live refresh from DEV.to public API on mount (with clean AbortController disposal)
  onMount(() => {
    const controller = new AbortController();
    void fetchDevToArticles(controller.signal).then(({ articles, source }) => {
      if (controller.signal.aborted) return;
      liveArticles.value = articles;
      syncStatus.value = source;
    });
    return () => {
      controller.abort();
    };
  });

  const handleRefresh = () => {
    syncStatus.value = "syncing";
    void fetchDevToArticles(undefined, true).then(({ articles, source }) => {
      liveArticles.value = articles;
      syncStatus.value = source;
    });
  };

  // Reaction counts map updated when live API responds (plain record for zero-call JSX access)
  const reactionsById = computed(() => {
    const map: Record<number, number> = {};
    for (const item of liveArticles.value) {
      map[item.id] = item.reactionsCount;
    }
    return map;
  });

  const filterState = computed(() => {
    const tag = selectedTag.value;
    const q = searchQuery.value.trim().toLowerCase();
    const matchedIds: number[] = [];

    for (const article of liveArticles.value) {
      const tagOk = tag === "all" || article.tags.some((t) => t.toLowerCase() === tag);
      const queryOk =
        q.length === 0 ||
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));
      if (tagOk && queryOk) {
        matchedIds.push(article.id);
      }
    }

    return {
      total: matchedIds.length,
      shown: Math.min(visibleLimit.value, matchedIds.length),
      ids: new Set(matchedIds.slice(0, visibleLimit.value))
    };
  });

  const shownCount = computed(() => filterState.value.shown);
  const totalMatches = computed(() => filterState.value.total);
  const hasMore = computed(() => filterState.value.shown < filterState.value.total);
  const isEmpty = computed(() => filterState.value.total === 0);

  const statusText = computed(() => {
    if (syncStatus.value === "syncing") {
      return locale === "ar" ? "جارٍ التحديث من DEV.to API..." : "Syncing live from DEV.to API...";
    }
    if (syncStatus.value === "live") {
      return locale === "ar"
        ? `متزامن مباشرةً من DEV.to API (${liveArticles.value.length} مقالاً)`
        : `Synced live from DEV.to API (${liveArticles.value.length} articles)`;
    }
    return locale === "ar"
      ? `عرض النسخة المخبّأة (${liveArticles.value.length} مقالاً)`
      : `Showing cached snapshot (${liveArticles.value.length} articles)`;
  });

  const go = (event: MouseEvent, path: string) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };

  // Precomputed card models for zero-call ZaakiyJS JSX rendering
  const cardItems = initialArticles.map((article) => ({
    id: String(article.id),
    numId: article.id,
    title: article.title,
    description: article.description,
    url: article.url,
    internalHref: article.slug ? `/blog/${article.slug}` : "/blog",
    hasCover: Boolean(article.coverImage),
    coverSrc: article.coverImage ?? "/og-image.svg",
    dateText: formatLocalizedDate(article.publishedAt, locale),
    readTime: `${article.readingTimeMinutes} ${copy.sections.minRead}`,
    tags: article.tags.slice(0, 4).map((t) => ({ id: `${article.id}-${t}`, label: `#${t}` }))
  }));

  return (
    <section class="sk-section" aria-labelledby="blogs-page-heading">
      <div class="sk-container">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginBlockEnd: "2rem" }}>
          <div class="sk-meta-row" style={{ justifyContent: "space-between" }}>
            <span class="sk-badge">{statusText.value}</span>
            <div class="sk-meta-row">
              <button
                type="button"
                class="sk-btn sk-btn-outline sk-btn-sm"
                onClick={handleRefresh}
              >
                {locale === "ar" ? "تحديث من DEV.to" : "Refresh DEV.to"}
              </button>
              <a
                href="https://dev.to/sanukhandev"
                target="_blank"
                rel="noopener noreferrer"
                class="sk-btn sk-btn-primary sk-btn-sm"
              >
                <span>DEV.to Profile</span>
                <ExternalIcon />
              </a>
            </div>
          </div>

          <h1 id="blogs-page-heading" class="sk-display sk-display-bold">
            {locale === "ar" ? "المدونة والمقالات التقنية" : "Engineering Blog"}
          </h1>
          <p class="sk-lead">{copy.writingPage.intro}</p>
        </div>

        {/* Search + Tag Filter Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBlockEnd: "1.75rem" }}>
          <div class="sk-field" style={{ maxWidth: "480px" }}>
            <label class="sk-label" htmlFor="blog-search-input">
              {locale === "ar" ? "ابحث في المقالات" : "Search articles"}
            </label>
            <input
              id="blog-search-input"
              type="search"
              class="sk-input"
              placeholder={
                locale === "ar"
                  ? "ابحث بالعنوان أو الموضوع (مثل RAG، Proxy، DuckDB)..."
                  : "Search by title, topic or tag (e.g. RAG, Proxy, DuckDB)..."
              }
              value={searchQuery.value}
              onInput={(e) => {
                searchQuery.value = (e.currentTarget as HTMLInputElement).value;
                visibleLimit.value = PAGE_SIZE;
              }}
            />
          </div>

          <div class="sk-filter-bar" role="group" aria-label={copy.writingPage.filterByTag} style={{ marginBlockEnd: "0" }}>
            <button
              type="button"
              class={selectedTag.value === "all" ? "sk-filter-chip sk-filter-chip-active" : "sk-filter-chip"}
              onClick={() => {
                selectedTag.value = "all";
                visibleLimit.value = PAGE_SIZE;
              }}
            >
              {copy.sections.allTags} ({initialArticles.length})
            </button>
            {topTags.map((tag) => (
              <button
                key={tag.id}
                type="button"
                class={selectedTag.value === tag.id ? "sk-filter-chip sk-filter-chip-active" : "sk-filter-chip"}
                onClick={() => {
                  selectedTag.value = tag.id;
                  visibleLimit.value = PAGE_SIZE;
                }}
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        <p style={{ margin: "0 0 1.5rem", fontSize: "0.9rem", color: "var(--sk-muted)" }}>
          {copy.writingPage.showing} {shownCount.value} {copy.writingPage.of} {totalMatches.value} {copy.writingPage.articles}
        </p>

        <div class={isEmpty.value ? "sk-card" : "sk-hidden"} style={{ marginBlockEnd: "1.5rem" }}>
          <p style={{ margin: "0" }}>{copy.writingPage.empty}</p>
        </div>

        <div class="sk-cards-grid-3">
          {cardItems.map((article) => (
            <article
              key={article.id}
              class={filterState.value.ids.has(article.numId) ? "sk-card" : "sk-card sk-hidden"}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                <img
                  src="/og-image.svg"
                  ref={bindSafeImgSrc(article.coverSrc)}
                  alt=""
                  loading="lazy"
                  class={article.hasCover ? "sk-article-cover" : "sk-hidden"}
                />
                <div class="sk-meta-row" style={{ fontSize: "0.8rem", color: "var(--sk-muted)" }}>
                  <span>{article.dateText}</span>
                  <span>·</span>
                  <span>{article.readTime}</span>
                  <span
                    class={(reactionsById.value[article.numId] ?? 0) > 0 ? "" : "sk-hidden"}
                  >
                    · ♥ {reactionsById.value[article.numId] ?? 0}
                  </span>
                </div>
                <span
                  class={locale === "ar" ? "sk-badge" : "sk-hidden"}
                  style={{ alignSelf: "flex-start" }}
                >
                  {copy.sections.articleLangBadge}
                </span>
                <h2 dir="ltr" style={{ margin: "0", fontSize: "1.08rem", fontWeight: "700", lineHeight: "1.35", textAlign: "start" }}>
                  {article.title}
                </h2>
                <p dir="ltr" style={{ textAlign: "start" }}>{article.description}</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                <div class="sk-meta-row">
                  {article.tags.map((tag) => (
                    <span key={tag.id} class="sk-tag">{tag.label}</span>
                  ))}
                </div>
                <div class="sk-meta-row">
                  <a
                    href="/blog"
                    ref={bindSafeHref(article.internalHref)}
                    class="sk-btn sk-btn-primary sk-btn-sm"
                    onClick={(e) => go(e, article.internalHref)}
                  >
                    {locale === "ar" ? "اقرأ المقال" : "Read Article"}
                  </a>
                  <a
                    href="https://dev.to/sanukhandev"
                    ref={bindSafeHref(article.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="sk-btn sk-btn-outline sk-btn-sm"
                  >
                    <span>DEV.to</span>
                    <ExternalIcon />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div
          class={hasMore.value ? "" : "sk-hidden"}
          style={{ display: "flex", justifyContent: "center", marginBlockStart: "2.5rem" }}
        >
          <button
            type="button"
            class="sk-btn sk-btn-primary"
            onClick={() => {
              visibleLimit.value += PAGE_SIZE;
            }}
          >
            {copy.writingPage.loadMore}
          </button>
        </div>
      </div>
    </section>
  );
}
