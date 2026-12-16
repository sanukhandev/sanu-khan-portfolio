import { computed, signal } from "@zaakiyjs/signals";
import { ExternalIcon } from "../components/Icons";
import { bindSafeHref, bindSafeImgSrc } from "../components/SafeLink";
import { DEV_ARTICLES, formatLocalizedDate, getTopArticleTags } from "../data/content-feeds";
import { UI_COPY } from "../data/i18n";
import type { Locale } from "../data/types";

export interface WritingPageProps {
  readonly locale: Locale;
  readonly onNavigate?: (path: string) => void;
}

const PAGE_SIZE = 9;

export function WritingPage(props: WritingPageProps) {
  const { locale, onNavigate } = props;
  const copy = UI_COPY[locale];
  const topTags = getTopArticleTags(10).map((tag) => ({ id: tag, label: `#${tag}` }));
  const totalArticleCount = DEV_ARTICLES.length;

  const go = (event: MouseEvent, path: string) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };

  const selectedTag = signal<string>("all");
  const visibleLimit = signal<number>(PAGE_SIZE);

  const visibleIdSet = computed(() => {
    const tag = selectedTag.value;
    const matched: number[] = [];
    for (const article of DEV_ARTICLES) {
      if (tag === "all" || article.tags.some((t) => t.toLowerCase() === tag)) {
        matched.push(article.id);
      }
    }
    return {
      total: matched.length,
      shown: Math.min(visibleLimit.value, matched.length),
      ids: new Set(matched.slice(0, visibleLimit.value))
    };
  });

  const shownCount = computed(() => visibleIdSet.value.shown);
  const totalMatches = computed(() => visibleIdSet.value.total);
  const hasMore = computed(() => visibleIdSet.value.shown < visibleIdSet.value.total);

  const articleList = DEV_ARTICLES.map((article) => {
    const slug = article.url.split("/").filter(Boolean).pop() ?? "";
    return {
      id: String(article.id),
      numId: article.id,
      title: article.title,
      description: article.description,
      url: article.url,
      internalHref: slug ? `/blog/${slug}` : "/blog",
      hasCover: Boolean(article.coverImage),
      coverSrc: article.coverImage ?? "/og-image.svg",
      dateText: formatLocalizedDate(article.publishedAt, locale),
      readTime: `${article.readingTimeMinutes} ${copy.sections.minRead}`,
      displayTags: article.tags.slice(0, 4).map((tag) => ({ id: `${article.id}-t-${tag}`, label: `#${tag}` }))
    };
  });

  return (
    <section class="sk-section" aria-labelledby="writing-page-heading">
      <div class="sk-container">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBlockEnd: "2rem" }}>
          <h1 id="writing-page-heading" class="sk-display sk-display-bold">
            {copy.writingPage.title}
          </h1>
          <p style={{ margin: "0", fontSize: "1.2rem", fontWeight: "700" }}>
            {copy.writingPage.subtitle}
          </p>
          <p class="sk-lead">{copy.writingPage.intro}</p>
        </div>

        <div class="sk-filter-bar" role="group" aria-label={copy.writingPage.filterByTag}>
          <button
            type="button"
            class={selectedTag.value === "all" ? "sk-filter-chip sk-filter-chip-active" : "sk-filter-chip"}
            onClick={() => {
              selectedTag.value = "all";
              visibleLimit.value = PAGE_SIZE;
            }}
          >
            {copy.sections.allTags} ({totalArticleCount})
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

        <p style={{ margin: "0 0 1.5rem", fontSize: "0.9rem", color: "var(--sk-muted)" }}>
          {copy.writingPage.showing} {shownCount.value} {copy.writingPage.of} {totalMatches.value} {copy.writingPage.articles}
        </p>

        <div class="sk-cards-grid-3">
          {articleList.map((article) => (
            <article
              key={article.id}
              class={visibleIdSet.value.ids.has(article.numId) ? "sk-card" : "sk-card sk-hidden"}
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
                  {article.displayTags.map((tag) => (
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
                    {locale === "ar" ? "اقرأ الملخص" : "Read Guide"}
                  </a>
                  <a
                    href="https://dev.to/sanukhandev"
                    ref={bindSafeHref(article.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="sk-btn sk-btn-outline sk-btn-sm"
                  >
                    <span>{copy.sections.readOnDev}</span>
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
