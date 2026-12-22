/** Public DEV comments, fetched per article rather than copied into the portfolio bundle. */
export interface DevDiscussionComment {
  id: string;
  author: string;
  username: string;
  createdAt: string;
  bodyHtml: string;
  depth: number;
  parentAuthor: string | null;
  url: string;
}

export function normalizeDevDiscussion(raw: unknown): DevDiscussionComment[] {
  if (!Array.isArray(raw)) throw new Error("Invalid DEV discussion");
  const comments: DevDiscussionComment[] = [];
  const seen = new Set<string>();
  const pending = raw.slice().reverse().map((item) => ({ item, depth: 0, parentAuthor: null as string | null }));
  while (pending.length) {
    const { item, depth, parentAuthor } = pending.pop()!;
    if (!item || typeof item !== "object") continue;
    const id = typeof item.id_code === "string" ? item.id_code : "";
    const username = typeof item.user?.username === "string" ? item.user.username : "";
    // The source's identifiers are untrusted. Only construct DEV permalink paths from valid segments.
    const valid = /^[a-z0-9]+$/i.test(id) && /^[a-z0-9_-]+$/i.test(username) &&
      typeof item.body_html === "string" && !seen.has(id);
    const author = typeof item.user?.name === "string" && item.user.name.trim() ? item.user.name : username;
    if (valid) {
      seen.add(id);
      comments.push({
        id, username, author, bodyHtml: item.body_html,
        createdAt: typeof item.created_at === "string" ? item.created_at : "",
        depth, parentAuthor,
        url: `https://dev.to/${username}/comment/${id}`
      });
    }
    if (Array.isArray(item.children)) {
      for (let i = item.children.length - 1; i >= 0; i--) {
        pending.push({ item: item.children[i], depth: valid ? depth + 1 : depth, parentAuthor: valid ? author : parentAuthor });
      }
    }
  }
  return comments;
}

export async function fetchDevDiscussion(articleId: number, signal: AbortSignal): Promise<DevDiscussionComment[]> {
  if (!Number.isSafeInteger(articleId) || articleId <= 0) throw new Error("Invalid DEV article");
  const response = await fetch(`https://dev.to/api/comments?a_id=${articleId}`, {
    signal, cache: "no-store", credentials: "omit",
    headers: { Accept: "application/vnd.forem.api-v1+json" }
  });
  if (!response.ok) throw new Error(`DEV discussion HTTP ${response.status}`);
  return normalizeDevDiscussion(await response.json());
}
