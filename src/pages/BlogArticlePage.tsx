import { onMount } from "@zaakiyjs/core";
import { signal } from "@zaakiyjs/signals";
import { ExternalIcon } from "../components/Icons";
import { bindSafeHref } from "../components/SafeLink";
import { ALL_BLOG_ARTICLES, getBlogArticleBySlug } from "../data/blog-posts";
import { formatLocalizedDate } from "../data/content-feeds";
import { extractMarkdownBlocks, fetchDevToArticleDetail } from "../services/devto";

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

  onMount(() => {
    if (!hasExternal) return;
    const controller = new AbortController();
    void fetchDevToArticleDetail(article.slug, controller.signal).then((detail) => {
      if (controller.signal.aborted || !detail) return;
      const container = document.getElementById("sk-live-dev-body");
      if (!container) return;
      const blocks = extractMarkdownBlocks(detail.bodyMarkdown);
      container.textContent = "";
      for (const blk of blocks) {
        if (blk.kind === "heading") {
          const h = document.createElement("h2");
          h.textContent = blk.text;
          container.appendChild(h);
        } else if (blk.kind === "code") {
          const pre = document.createElement("pre");
          pre.className = "sk-code-block";
          const code = document.createElement("code");
          code.textContent = blk.text;
          pre.appendChild(code);
          container.appendChild(pre);
        } else {
          const p = document.createElement("p");
          p.textContent = blk.text;
          container.appendChild(p);
        }
      }
      liveLoaded.value = true;
    });
    return () => {
      controller.abort();
    };
  });

  const go = (event: MouseEvent, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <article>
      <header class="sk-cs-hero sk-dark">
        <div class="sk-container" style={{ maxWidth: "960px", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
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
        </div>
      </header>

      <section class="sk-section">
        <div class="sk-container" style={{ maxWidth: "960px", display: "flex", flexDirection: "column", gap: "2.25rem" }}>
          <div class="sk-cs-sidecard">
            <h3>Key Engineering Takeaways</h3>
            <ul style={{ margin: "0", paddingInlineStart: "1.2rem", display: "flex", flexDirection: "column", gap: "0.5rem", color: "var(--sk-neutral)" }}>
              {takeaways.map((item) => (
                <li key={item.id}>{item.text}</li>
              ))}
            </ul>
          </div>

          {sections.map((sec) => (
            <div key={sec.id} class="sk-cs-block">
              <h2>{sec.heading}</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                {sec.paragraphs.map((p) => (
                  <p key={p.id}>{p.text}</p>
                ))}
              </div>
              <pre class={sec.hasCode ? "sk-code-block" : "sk-hidden"}>
                <code>{sec.code}</code>
              </pre>
            </div>
          ))}

          <div
            id="sk-live-dev-body"
            class={liveLoaded.value ? "sk-cs-block sk-prose" : "sk-hidden"}
          />

          <div class={hasExternal ? "sk-cs-sidecard" : "sk-hidden"}>
            <h3>Original Publication</h3>
            <p style={{ margin: "0 0 1rem", color: "var(--sk-muted)" }}>
              Originally published on DEV Community. Read the full post and join the discussion there:
            </p>
            <a
              href="https://dev.to/sanukhandev"
              ref={bindSafeHref(externalUrl)}
              target="_blank"
              rel="noopener noreferrer"
              class="sk-btn sk-btn-primary sk-btn-sm"
            >
              <span>Read Full Article on DEV Community</span>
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
      </section>
    </article>
  );
}
