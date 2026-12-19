// Build-only: this entry is bundled before the browser build.
import { ALL_BLOG_ARTICLES } from "./blog-posts";
import { CASE_STUDIES } from "./case-studies";
import { DEV_ARTICLES } from "./content-feeds";
import { getProjectByAnySlug, LEGACY_EXTRA_CASE_STUDIES, LEGACY_PROJECT_SLUG_MAP } from "./legacy-projects";
import { AUTHORITY_PAGES } from "./seo-pages";
import { DEVELOPER_TOOLS } from "./tools";
import { metadataGroup } from "../seo/metadata-group";
import { getMasterSeoInventory, resolveSeoEntry, type SeoRegistryEntry } from "../seo/registry";

const projectSlugs = [...new Set([
  ...Object.keys(LEGACY_PROJECT_SLUG_MAP),
  ...CASE_STUDIES.map(({ slug }) => slug),
  ...LEGACY_EXTRA_CASE_STUDIES.map(({ slug }) => slug)
])].filter((slug) => getProjectByAnySlug(slug));

export const routeIndex = {
  caseStudies: CASE_STUDIES.map(({ slug, lastModified }) => ({ slug, lastModified })),
  projectSlugs,
  blogSlugs: ALL_BLOG_ARTICLES.map(({ slug }) => slug),
  authorityPaths: AUTHORITY_PAGES.map(({ slug }) => slug),
  toolSlugs: DEVELOPER_TOOLS.map(({ slug }) => slug)
};

export const homeCards = {
  caseStudies: CASE_STUDIES.slice(0, 4).map(({
    id, number, diagramKey, status, category, title, subtitle, shortDescription, slug
  }) => ({ id, number, diagramKey, status, category, title, subtitle, shortDescription, slug })),
  articles: DEV_ARTICLES.slice(0, 3).map(({
    id, title, description, url, publishedAt, readingTimeMinutes, tags
  }) => ({ id, title, description, url, publishedAt, readingTimeMinutes, tags: tags.slice(0, 3) }))
};

type BrowserMetadata = Pick<SeoRegistryEntry, "title" | "description" | "canonical" | "robots" |
  "ogType" | "enUrl" | "arUrl" | "structuredData">;
const sections: Record<"home" | ReturnType<typeof metadataGroup>, Record<string, BrowserMetadata>> = {
  home: {}, core: {}, articles: {}, projects: {}
};
function projectMetadata({ route, title, description, canonical, robots, ogType, enUrl, arUrl, structuredData }: SeoRegistryEntry) {
  const group = route === "/" || route === "/ar" ? "home" : metadataGroup(route);
  sections[group][route] = { title, description, canonical, robots, ogType, enUrl, arUrl, structuredData };
}

for (const entry of getMasterSeoInventory()) projectMetadata(entry);
// Also preserve valid legacy aliases that intentionally are not added to the sitemap.
for (const slug of projectSlugs) projectMetadata(resolveSeoEntry({
  kind: "project-detail", locale: "en", slug, pathname: `/projects/${slug}`
}));
export const clientMetadata = sections;
