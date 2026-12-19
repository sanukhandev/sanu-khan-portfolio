export function metadataGroup(pathname: string): "articles" | "projects" | "core" {
  if (pathname.startsWith("/blog/")) return "articles";
  if (/^\/(?:ar\/)?work\//.test(pathname) || pathname.startsWith("/projects/")) return "projects";
  return "core";
}
