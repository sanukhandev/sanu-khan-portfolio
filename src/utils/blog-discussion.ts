import { fetchDevDiscussion, type DevDiscussionComment } from "../services/dev-discussion";

/** Parse in an inert template and extract only text; never attach untrusted HTML to the page. */
export function commentText(html: string): string {
  const template = document.createElement("template");
  template.innerHTML = html;
  template.content.querySelectorAll("script,style,template,iframe,object,embed,svg,math,noscript,link").forEach((node) => node.remove());
  template.content.querySelectorAll("p,div,pre,blockquote,li,br,h1,h2,h3,h4,h5,h6").forEach((node) => {
    node.after(document.createTextNode("\n"));
  });
  return (template.content.textContent ?? "").replace(/\n{3,}/g, "\n\n").trim();
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function renderComment(comment: DevDiscussionComment): HTMLAnchorElement {
  const card = el("a", "sk-comment-card");
  card.href = comment.url;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.style.setProperty("--reply-depth", String(Math.min(comment.depth, 3)));
  const top = el("div", "sk-comment-top");
  const avatar = el("span", "sk-comment-avatar", comment.author.trim().slice(0, 1).toUpperCase() || "?");
  avatar.setAttribute("aria-hidden", "true");
  const identity = el("div", "sk-comment-identity");
  const name = el("span", "sk-comment-name", comment.author);
  if (comment.username === "sanukhandev") name.append(el("span", "sk-comment-author", "Author"));
  const date = new Date(comment.createdAt);
  const dateText = Number.isFinite(date.valueOf())
    ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(date)
    : "";
  identity.append(name, el("span", "sk-comment-meta", [`@${comment.username}`, dateText].filter(Boolean).join(" · ")));
  top.append(avatar, identity, el("span", "sk-comment-external", "DEV"));
  card.append(top);
  if (comment.parentAuthor) card.append(el("div", "sk-comment-meta", `Reply to ${comment.parentAuthor}`));
  card.append(el("p", "sk-comment-text", commentText(comment.bodyHtml)), el("span", "sk-comment-link", "View / reply on DEV"));
  return card;
}

/** Client-side, read-only sync. A refresh replaces the list so edited/deleted comments don't linger. */
export function mountBlogDiscussion(root: HTMLElement, articleId: number, onCount: (count: number) => void): () => void {
  const list = root.querySelector<HTMLElement>("[data-discussion-list]");
  const status = root.querySelector<HTMLElement>("[data-discussion-status]");
  const refresh = root.querySelector<HTMLButtonElement>("[data-discussion-refresh]");
  if (!list || !status || !refresh) return () => {};
  let active: AbortController | undefined;
  let disposed = false;

  async function load() {
    if (disposed) return;
    active?.abort();
    const controller = new AbortController();
    active = controller;
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    refresh!.disabled = true;
    list!.setAttribute("aria-busy", "true");
    status!.textContent = "Loading discussion from DEV…";
    onCount(0);
    // Remove outdated content before revalidating (including deleted source comments).
    list!.replaceChildren();
    try {
      const comments = await fetchDevDiscussion(articleId, controller.signal);
      if (disposed || active !== controller) return;
      if (controller.signal.aborted) throw new Error("DEV discussion timed out");
      const fragment = document.createDocumentFragment();
      for (const comment of comments) fragment.append(renderComment(comment));
      list!.append(fragment);
      onCount(comments.length);
      status!.textContent = comments.length ? `${comments.length} ${comments.length === 1 ? "comment" : "comments"} · synced from DEV` : "No comments yet. Start the conversation on DEV.";
    } catch {
      if (!disposed && active === controller) status!.textContent = "Discussion could not be loaded. Refresh or view it on DEV.";
    } finally {
      window.clearTimeout(timeout);
      if (!disposed && active === controller) {
        refresh!.disabled = false;
        list!.setAttribute("aria-busy", "false");
      }
    }
  }

  const reload = () => { void load(); };
  refresh.addEventListener("click", reload);
  reload();
  return () => {
    disposed = true;
    active?.abort();
    refresh.removeEventListener("click", reload);
  };
}

/** Scroll locally without invoking the SPA's path popstate handler on hash changes. */
export function jumpToBlogSection(event: MouseEvent, id: string): void {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const heading = document.getElementById(id);
  if (!heading) return;
  event.preventDefault();
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

/** Build a real keyboard-accessible table of contents from the visible article sections. */
export function updateBlogContents(nav: HTMLElement, body: HTMLElement): void {
  const fragment = document.createDocumentFragment();
  body.querySelectorAll<HTMLHeadingElement>("h2, h3").forEach((heading, i) => {
    const text = heading.textContent?.trim();
    if (!text) return;
    const id = `blog-section-${i + 1}`;
    heading.id = id;
    heading.classList.add("sk-blog-anchor");
    const link = el("a", heading.tagName === "H3" ? "sk-blog-toc-sub" : "", text);
    link.href = `#${id}`;
    link.addEventListener("click", (event) => jumpToBlogSection(event, id));
    fragment.append(link);
  });
  nav.replaceChildren(fragment);
}
