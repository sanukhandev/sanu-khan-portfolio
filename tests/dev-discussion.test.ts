import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchDevDiscussion, normalizeDevDiscussion } from "../src/services/dev-discussion";
import { getBlogArticleBySlug, getDevDiscussionId } from "../src/data/blog-posts";

const comment = (id: string, username = "engineer", children: unknown[] = []) => ({
  id_code: id, body_html: "<p>A useful comment</p>", created_at: "2026-12-21T08:00:00Z",
  user: { name: username, username }, children
});

afterEach(() => vi.unstubAllGlobals());

describe("read-only DEV discussion", () => {
  it("preserves parent-first thread order and exact DEV reply permalinks", () => {
    const rows = normalizeDevDiscussion([comment("abc", "engineer", [
      comment("def", "sanukhandev", [comment("ghi", "engineer")])
    ]), comment("xyz", "other-user")]);
    expect(rows.map(({ id, depth, parentAuthor }) => [id, depth, parentAuthor])).toEqual([
      ["abc", 0, null], ["def", 1, "engineer"], ["ghi", 2, "sanukhandev"], ["xyz", 0, null]
    ]);
    expect(rows[1]?.url).toBe("https://dev.to/sanukhandev/comment/def");
  });

  it("ignores malformed, unsafe and duplicate identifiers without hiding valid replies", () => {
    const rows = normalizeDevDiscussion([
      comment("abc", "../evil", [comment("def")]),
      comment("bad/id"),
      comment("def"),
      comment("ok"),
      null,
      {}
    ]);
    expect(rows.map(c => c.id)).toEqual(["def", "ok"]);
    expect(() => normalizeDevDiscussion({ error: "rate limited" })).toThrow();
  });

  it("uses only the read-only public endpoint and distinguishes empty from failure", async () => {
    const mock = vi.fn().mockResolvedValueOnce({ ok: true, json: async () => [] })
      .mockResolvedValueOnce({ ok: false, status: 429 });
    vi.stubGlobal("fetch", mock);
    const signal = new AbortController().signal;
    await expect(fetchDevDiscussion(5319067, signal)).resolves.toEqual([]);
    expect(mock).toHaveBeenCalledWith("https://dev.to/api/comments?a_id=5319067", expect.objectContaining({
      signal, cache: "no-store", credentials: "omit"
    }));
    await expect(fetchDevDiscussion(5319067, signal)).rejects.toThrow("429");
    await expect(fetchDevDiscussion(0, signal)).rejects.toThrow("Invalid");
    expect(mock).toHaveBeenCalledTimes(2);
  });

  it("retains the correct DEV article ID while original-only pages have no DEV discussion", () => {
    expect(getDevDiscussionId(getBlogArticleBySlug("how-to-benchmark-a-coding-agent-on-your-own-codebase-124c")!)).toBe(5319067);
    expect(getDevDiscussionId(getBlogArticleBySlug("javascript-algorithms")!)).toBeUndefined();
  });
});
