import { onMount } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";
import { ExternalIcon } from "../components/Icons";
import { bindSafeHref } from "../components/SafeLink";
import { ALL_BLOG_ARTICLES, getBlogArticleBySlug, getDevDiscussionId } from "../data/blog-posts";
import { formatLocalizedDate } from "../data/content-feeds";
import { fetchDevToArticleDetail } from "../services/devto";
import { renderMacCodeBlock, renderMarkdownToElement } from "../utils/markdown";
import { jumpToBlogSection, mountBlogDiscussion, updateBlogContents } from "../utils/blog-discussion";

export interface BlogArticlePageProps {
  readonly slug: string;
  readonly onNavigate: (path: string) => void;
}

export function BlogArticlePage(props: BlogArticlePageProps) {
  const { slug, onNavigate } = props;
  const article = getBlogArticleBySlug(slug) ?? ALL_BLOG_ARTICLES[0]!;
  const takeaways = article.keyTakeaways.map((text, i) => ({ id: `tk-${i}`, text }));
  const sections = article.sections.map((sec, i) => ({
    id: `sec-${i}`,
    heading: sec.heading,
    paragraphs: sec.body.map((p, j) => ({ id: `sec-${i}-p-${j}`, text: p })),
    hasCode: Boolean(sec.code),
    code: sec.code ?? ""
  }));
  const tags = article.tags.map((t) => ({ id: `tg-${t}`, label: `#${t}` }));
  const dateText = formatLocalizedDate(article.publishedAt, "en");
  const updatedText = formatLocalizedDate(article.updatedAt, "en");
  const hasExternal = Boolean(article.canonicalExternalUrl);
  const externalUrl = article.canonicalExternalUrl ?? "https://dev.to/sanukhandev";

  const liveLoaded = signal(false);
  const liveReactions = signal(0);
  const liveComments = signal(0);

  onMount(() => {
    // Render macOS VS Code GitHub Dark code blocks for static/enhanced sections
    sections.forEach((sec) => {
      if (!sec.hasCode) return;
      const slot = document.getElementById(`sk-code-slot-${sec.id}`);
      if (!slot) return;
      slot.textContent = "";
      slot.appendChild(renderMacCodeBlock(sec.code, "typescript"));
    });

    const toc = document.getElementById("sk-blog-toc");
    const staticBody = document.getElementById("sk-blog-static-body");
    if (toc && staticBody) updateBlogContents(toc, staticBody);
    const discussion = document.getElementById("sk-blog-discussion");
    const discussionId = getDevDiscussionId(article);
    const disposeDiscussion = discussion && discussionId
      ? mountBlogDiscussion(discussion, discussionId, (count) => { liveComments.value = count; })
      : undefined;
    if (!hasExternal) return disposeDiscussion;
    const controller = new AbortController();
    void fetchDevToArticleDetail(article.slug, controller.signal).then((detail) => {
      if (controller.signal.aborted || !detail) return;
      const container = document.getElementById("sk-live-dev-body");
      if (!container) return;
      renderMarkdownToElement(container, detail.bodyMarkdown);
      // Remove duplicate anchor IDs from the hidden source before projecting the live article.
      staticBody?.querySelectorAll(".sk-blog-anchor").forEach((heading) => heading.removeAttribute("id"));
      if (toc) updateBlogContents(toc, container);
      liveReactions.value = detail.reactionsCount;
      liveLoaded.value = true;
    });
    return () => {
      controller.abort();
      disposeDiscussion?.();
    };
  });

  const go = (event: MouseEvent, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <article>
      <header class="sk-cs-hero sk-dark">
        <div class="sk-container" style={{ maxWidth: "900px", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div>
            <a
              href="/blog"
              class="sk-btn sk-btn-outline-inverse sk-btn-sm"
              onClick={(e) => go(e, "/blog")}
            >
              ← Back to Engineering Blog
            </a>
          </div>
          <div class="sk-meta-row">
            <span class="sk-badge sk-badge-solid">By Sanu Khan</span>
            <span class="sk-badge">Published {dateText}</span>
            <span class="sk-badge">Updated {updatedText}</span>
            <span class="sk-badge">{article.readingTimeMinutes} min read</span>
            <span class={liveReactions.value > 0 ? "sk-badge" : "sk-hidden"}>
              ♥ {liveReactions.value}
            </span>
            <a href="#sk-blog-discussion" onClick={(event) => jumpToBlogSection(event, "sk-blog-discussion")} class={liveComments.value > 0 ? "sk-badge" : "sk-hidden"} aria-label="Jump to the community discussion">
              Comments: {liveComments.value}
            </a>
          </div>
          <h1 class="sk-display sk-display-bold" style={{ color: "#ffffff" }}>{article.title}</h1>
          <p style={{ margin: "0", fontSize: "1.1rem", color: "#d4d4d8", maxWidth: "66ch" }}>
            {article.description}
          </p>
          <div class="sk-meta-row">
            {tags.map((t) => (
              <span key={t.id} class="sk-tag">{t.label}</span>
            ))}
          </div>
          <div class={hasExternal ? "sk-meta-row" : "sk-hidden"}>
            <a href="#sk-blog-discussion" onClick={(event) => jumpToBlogSection(event, "sk-blog-discussion")} class="sk-btn sk-btn-outline-inverse sk-btn-sm">Jump to discussion</a>
            <a href="https://dev.to/sanukhandev" ref={bindSafeHref(externalUrl)} target="_blank" rel="noopener noreferrer" class="sk-btn sk-btn-outline-inverse sk-btn-sm">Original on DEV</a>
          </div>
        </div>
      </header>

      <section class="sk-section">
        <div class="sk-container sk-blog-layout">
          <aside class="sk-blog-sidebar">
            <nav class="sk-blog-toc" aria-label="Article contents">
              <h2>In this article</h2>
              <div id="sk-blog-toc" />
              <a href="#sk-blog-discussion" onClick={(event) => jumpToBlogSection(event, "sk-blog-discussion")} class={hasExternal ? "sk-blog-toc-discussion" : "sk-hidden"}>Community discussion</a>
            </nav>
          </aside>
          <div class="sk-blog-main">
          <div class="sk-cs-sidecard">
            <h3>Key Engineering Takeaways</h3>
            <ul style={{ margin: "0", paddingInlineStart: "1.2rem", display: "flex", flexDirection: "column", gap: "0.5rem", color: "var(--sk-neutral)" }}>
              {takeaways.map((item) => (
                <li key={item.id}>{item.text}</li>
              ))}
            </ul>
          </div>

          {/* Static / enhanced sections (shown for original articles or while DEV.to markdown loads) */}
          <div id="sk-blog-static-body" class={liveLoaded.value && article.source === "dev" ? "sk-hidden" : "sk-md-article"}>
            {sections.map((sec) => (
              <div key={sec.id} class="sk-cs-block">
                <h2>{sec.heading}</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  {sec.paragraphs.map((p) => (
                    <p key={p.id}>{p.text}</p>
                  ))}
                </div>
                <div id={`sk-code-slot-${sec.id}`} class={sec.hasCode ? "" : "sk-hidden"} />
              </div>
            ))}
          </div>

          {/* Full DEV.to Markdown article body with DEV.to typography & macOS VS Code GitHub Dark code blocks */}
          <div
            id="sk-live-dev-body"
            class={liveLoaded.value ? "sk-md-article" : "sk-hidden"}
          />

          <section id="sk-blog-discussion" class={hasExternal ? "sk-blog-discussion sk-blog-anchor" : "sk-hidden"} aria-labelledby="sk-discussion-heading">
            <div class="sk-blog-discussion-header">
              <div>
                <h2 id="sk-discussion-heading">Community discussion</h2>
                <p>Read the discussion here. All replies and reactions happen on DEV Community.</p>
              </div>
              <button type="button" data-discussion-refresh class="sk-btn sk-btn-outline sk-btn-sm">Refresh</button>
            </div>
            <p data-discussion-status role="status" class="sk-comment-status">Connecting to DEV Community…</p>
            <div data-discussion-list class="sk-comment-list" aria-busy="false" />
            <a href="https://dev.to/sanukhandev" ref={bindSafeHref(externalUrl + "#comments")} target="_blank" rel="noopener noreferrer" class="sk-btn sk-btn-primary sk-btn-sm">
              Join the discussion on DEV <ExternalIcon />
            </a>
          </section>

          <div class={hasExternal ? "sk-cs-sidecard" : "sk-hidden"}>
            <h3>Canonical DEV Community Publication</h3>
            <p style={{ margin: "0 0 1rem", color: "var(--sk-muted)" }}>
              Originally published on DEV Community. Join the discussion, leave a reaction, or bookmark the original post:
            </p>
            <a
              href="https://dev.to/sanukhandev"
              ref={bindSafeHref(externalUrl)}
              target="_blank"
              rel="noopener noreferrer"
              class="sk-btn sk-btn-primary sk-btn-sm"
            >
              <span>View on DEV Community</span>
              <ExternalIcon />
            </a>
          </div>

          <div>
            <h2 style={{ margin: "0 0 0.85rem", fontSize: "1.2rem", fontWeight: "700" }}>Continue Exploring</h2>
            <div class="sk-meta-row">
              {article.relatedLinks.map((link) => (
                <a
                  key={link.href}
                  href="/"
                  ref={bindSafeHref(link.href)}
                  class="sk-btn sk-btn-outline sk-btn-sm"
                  onClick={(e) => go(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>
    </article>
  );
}
