import devArticlesJson from "./generated/dev-articles.json";
import githubReposJson from "./generated/github-repos.json";
import type { DevArticle, GithubRepo, Locale } from "./types";

export const DEV_ARTICLES: DevArticle[] = devArticlesJson.articles as DevArticle[];
export const GITHUB_REPOS: GithubRepo[] = githubReposJson.repos as GithubRepo[];

export function formatLocalizedDate(isoDate: string, locale: Locale): string {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(date);
}

export function getRelatedArticles(tags: string[], limit = 3): DevArticle[] {
  const lower = new Set(tags.map((t) => t.toLowerCase()));
  const scored = DEV_ARTICLES.map((article) => {
    const overlap = article.tags.reduce(
      (acc, tag) => acc + (lower.has(tag.toLowerCase()) ? 1 : 0),
      0
    );
    return { article, overlap };
  })
    .filter((entry) => entry.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap);

  return scored.slice(0, limit).map((e) => e.article);
}

export function getTopArticleTags(limit = 10): string[] {
  const counts = new Map<string, number>();
  for (const article of DEV_ARTICLES) {
    for (const tag of article.tags) {
      const normalized = tag.toLowerCase();
      counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([tag]) => tag);
}
