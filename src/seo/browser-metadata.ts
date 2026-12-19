import home from "../data/.client-generated/seo-home.json";
import type { ParsedRoute } from "../data/types";
import type { SeoRegistryEntry } from "./registry";
import { metadataGroup } from "./metadata-group";

export type BrowserMetadata = Pick<SeoRegistryEntry, "title" | "description" | "canonical" | "robots" |
  "ogType" | "enUrl" | "arUrl" | "structuredData">;

const homeEntries = home as Record<string, BrowserMetadata>;
const loaders = {
  core: () => import("../data/.client-generated/seo-core.json"),
  articles: () => import("../data/.client-generated/seo-articles.json"),
  projects: () => import("../data/.client-generated/seo-projects.json")
};

export async function loadRouteMetadata(route: ParsedRoute): Promise<BrowserMetadata> {
  if (route.kind === "home") return homeEntries[route.locale === "ar" ? "/ar" : "/"]!;
  const { default: data } = await loaders[metadataGroup(route.pathname)]();
  const entry = (data as Record<string, BrowserMetadata>)[route.pathname];
  if (!Object.hasOwn(data, route.pathname) || !entry) {
    throw new Error(`Missing browser metadata for ${route.pathname}`);
  }
  return entry;
}
