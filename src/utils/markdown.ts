function isSafeHttpOrRelativeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  if (trimmed.startsWith("https://")) return true;
  return false;
}

export type MarkdownBlock =
  | { kind: "heading"; level: 2 | 3 | 4; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "blockquote"; text: string }
  | { kind: "list"; ordered: boolean; items: string[] }
  | { kind: "code"; language: string; code: string }
  | { kind: "image"; alt: string; src: string }
  | { kind: "table"; headers: string[]; rows: string[][] }
  | { kind: "hr" };

export type InlineToken =
  | { kind: "text"; text: string }
  | { kind: "bold"; text: string }
  | { kind: "italic"; text: string }
  | { kind: "code"; text: string }
  | { kind: "link"; text: string; href: string };

export type CodeTokenKind = "plain" | "comment" | "string" | "keyword" | "number" | "fn" | "type";

export interface CodeToken {
  kind: CodeTokenKind;
  text: string;
}

export function parseMarkdown(markdown: string): MarkdownBlock[] {
  // Strip optional YAML frontmatter and Liquid tags like {% embed ... %}
  const cleaned = markdown
    .replace(/^---[\s\S]*?---\s*/, "")
    .replace(/\{%[\s\S]*?%\}/g, "")
    .trim();

  const lines = cleaned.split(/\r?\n/);
  const blocks: MarkdownBlock[] = [];

  let i = 0;
  while (i < lines.length) {
    const rawLine = lines[i] ?? "";
    const trimmed = rawLine.trim();

    if (trimmed === "") {
      i += 1;
      continue;
    }

    // Fenced code block
    const fenceMatch = trimmed.match(/^```([a-zA-Z0-9_+#.-]*)\s*$/);
    if (fenceMatch) {
      const language = (fenceMatch[1] || "text").toLowerCase();
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !(lines[i] ?? "").trim().startsWith("```")) {
        codeLines.push(lines[i] ?? "");
        i += 1;
      }
      if (i < lines.length) i += 1; // skip closing ```
      blocks.push({ kind: "code", language, code: codeLines.join("\n") });
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ kind: "hr" });
      i += 1;
      continue;
    }

    // Heading (# .. ####)
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const hashes = headingMatch[1]!.length;
      const level: 2 | 3 | 4 = hashes <= 2 ? 2 : hashes === 3 ? 3 : 4;
      blocks.push({ kind: "heading", level, text: headingMatch[2]!.trim() });
      i += 1;
      continue;
    }

    // Standalone Markdown image
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)$/);
    if (imgMatch && isSafeHttpOrRelativeUrl(imgMatch[2]!)) {
      blocks.push({ kind: "image", alt: imgMatch[1] ?? "", src: imgMatch[2]! });
      i += 1;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith(">")) {
        quoteLines.push((lines[i] ?? "").trim().replace(/^>\s?/, ""));
        i += 1;
      }
      blocks.push({ kind: "blockquote", text: quoteLines.join(" ") });
      continue;
    }

    // Pipe Table
    if (
      trimmed.includes("|") &&
      i + 1 < lines.length &&
      /^\|?[\s:-]+\|[\s|:-]+$/.test((lines[i + 1] ?? "").trim())
    ) {
      const splitRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());
      const headers = splitRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && (lines[i] ?? "").trim().includes("|")) {
        rows.push(splitRow(lines[i] ?? ""));
        i += 1;
      }
      blocks.push({ kind: "table", headers, rows });
      continue;
    }

    // Unordered or ordered list
    const ulMatch = trimmed.match(/^[-*+]\s+(.+)$/);
    const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (ulMatch || olMatch) {
      const ordered = Boolean(olMatch);
      const items: string[] = [];
      while (i < lines.length) {
        const cur = (lines[i] ?? "").trim();
        const m = ordered ? cur.match(/^\d+\.\s+(.+)$/) : cur.match(/^[-*+]\s+(.+)$/);
        if (!m) break;
        items.push(m[1]!.trim());
        i += 1;
      }
      blocks.push({ kind: "list", ordered, items });
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = (lines[i] ?? "").trim();
      if (
        cur === "" ||
        cur.startsWith("```") ||
        cur.startsWith("#") ||
        cur.startsWith(">") ||
        /^[-*+]\s+/.test(cur) ||
        /^\d+\.\s+/.test(cur) ||
        /^(-{3,}|\*{3,}|_{3,})$/.test(cur)
      ) {
        break;
      }
      paraLines.push(cur);
      i += 1;
    }
    if (paraLines.length > 0) {
      blocks.push({ kind: "paragraph", text: paraLines.join(" ") });
    } else {
      i += 1;
    }
  }

  return blocks;
}

export function parseInlineTokens(text: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|__[^_]+__|\[[^\]]+\]\([^)]+\)|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: "text", text: text.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith("`") && raw.endsWith("`")) {
      tokens.push({ kind: "code", text: raw.slice(1, -1) });
    } else if ((raw.startsWith("**") && raw.endsWith("**")) || (raw.startsWith("__") && raw.endsWith("__"))) {
      tokens.push({ kind: "bold", text: raw.slice(2, -2) });
    } else if (raw.startsWith("*") && raw.endsWith("*")) {
      tokens.push({ kind: "italic", text: raw.slice(1, -1) });
    } else if (raw.startsWith("[")) {
      const m = raw.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m && isSafeHttpOrRelativeUrl(m[2]!)) {
        tokens.push({ kind: "link", text: m[1]!, href: m[2]! });
      } else {
        tokens.push({ kind: "text", text: raw });
      }
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push({ kind: "text", text: text.slice(lastIndex) });
  }
  return tokens;
}

const KEYWORDS = new Set([
  "const", "let", "var", "function", "return", "if", "else", "for", "while", "switch",
  "case", "break", "continue", "import", "export", "from", "default", "async", "await",
  "try", "catch", "finally", "throw", "new", "class", "extends", "interface", "type",
  "readonly", "public", "private", "protected", "static", "true", "false", "null",
  "undefined", "void", "typeof", "in", "of", "as", "def", "None", "True", "False",
  "SELECT", "FROM", "WHERE", "JOIN", "ORDER", "BY", "GROUP", "LIMIT", "INSERT", "UPDATE"
]);

export function tokenizeCodeLine(line: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  const regex = /(\/\/.*$|#.*$|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Z][A-Za-z0-9_]*\b|\b[a-zA-Z_$][a-zA-Z0-9_$]*(?=\s*\()|\b[a-zA-Z_$][a-zA-Z0-9_$]*\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: "plain", text: line.slice(lastIndex, match.index) });
    }
    const word = match[0];
    let kind: CodeTokenKind = "plain";
    if (word.startsWith("//") || word.startsWith("#")) {
      kind = "comment";
    } else if (word.startsWith('"') || word.startsWith("'") || word.startsWith("`")) {
      kind = "string";
    } else if (/^\d/.test(word)) {
      kind = "number";
    } else if (KEYWORDS.has(word)) {
      kind = "keyword";
    } else if (/^[A-Z]/.test(word)) {
      kind = "type";
    } else if (line[regex.lastIndex] === "(") {
      kind = "fn";
    }
    tokens.push({ kind, text: word });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ kind: "plain", text: line.slice(lastIndex) });
  }
  return tokens;
}

function appendInlineContent(parent: HTMLElement, text: string): void {
  const tokens = parseInlineTokens(text);
  for (const tok of tokens) {
    if (tok.kind === "text") {
      parent.appendChild(document.createTextNode(tok.text));
    } else if (tok.kind === "bold") {
      const strong = document.createElement("strong");
      strong.textContent = tok.text;
      parent.appendChild(strong);
    } else if (tok.kind === "italic") {
      const em = document.createElement("em");
      em.textContent = tok.text;
      parent.appendChild(em);
    } else if (tok.kind === "code") {
      const code = document.createElement("code");
      code.className = "sk-md-inline-code";
      code.textContent = tok.text;
      parent.appendChild(code);
    } else if (tok.kind === "link") {
      const a = document.createElement("a");
      a.href = tok.href;
      a.className = "sk-md-link";
      a.textContent = tok.text;
      if (tok.href.startsWith("https://")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      parent.appendChild(a);
    }
  }
}

/**
 * Builds a macOS VS Code GitHub Dark themed code window with traffic-light dots,
 * language label, Copy button, line numbers, and safe token-level syntax highlighting.
 */
export function renderMacCodeBlock(code: string, language = "typescript"): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "sk-vscode";
  wrapper.dir = "ltr";

  const bar = document.createElement("div");
  bar.className = "sk-vscode-bar";

  const left = document.createElement("div");
  left.className = "sk-vscode-bar-left";

  const dots = document.createElement("span");
  dots.className = "sk-vscode-dots";
  dots.setAttribute("aria-hidden", "true");

  const dotRed = document.createElement("span");
  dotRed.className = "sk-vscode-dot sk-vscode-dot-red";
  const dotYellow = document.createElement("span");
  dotYellow.className = "sk-vscode-dot sk-vscode-dot-yellow";
  const dotGreen = document.createElement("span");
  dotGreen.className = "sk-vscode-dot sk-vscode-dot-green";
  dots.append(dotRed, dotYellow, dotGreen);

  const langLabel = document.createElement("span");
  langLabel.className = "sk-vscode-lang";
  langLabel.textContent = language || "code";

  left.append(dots, langLabel);

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "sk-vscode-copy";
  copyBtn.textContent = "Copy";
  copyBtn.addEventListener("click", () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(code).then(() => {
        copyBtn.textContent = "Copied";
        window.setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1600);
      });
    }
  });

  bar.append(left, copyBtn);

  const pre = document.createElement("pre");
  pre.className = "sk-vscode-body";
  const codeEl = document.createElement("code");

  const lines = code.replace(/\n$/, "").split("\n");
  lines.forEach((line, idx) => {
    const row = document.createElement("span");
    row.className = "sk-vscode-line";

    const ln = document.createElement("span");
    ln.className = "sk-vscode-ln";
    ln.textContent = String(idx + 1);
    ln.setAttribute("aria-hidden", "true");

    const content = document.createElement("span");
    content.className = "sk-vscode-code";
    const tokens = tokenizeCodeLine(line);
    if (tokens.length === 0) {
      content.appendChild(document.createTextNode(" "));
    } else {
      for (const tok of tokens) {
        if (tok.kind === "plain") {
          content.appendChild(document.createTextNode(tok.text));
        } else {
          const span = document.createElement("span");
          span.className = `sk-tok-${tok.kind}`;
          span.textContent = tok.text;
          content.appendChild(span);
        }
      }
    }

    row.append(ln, content);
    codeEl.appendChild(row);
  });

  pre.appendChild(codeEl);
  wrapper.append(bar, pre);
  return wrapper;
}

export function renderMarkdownToElement(container: HTMLElement, markdown: string): void {
  container.textContent = "";
  const blocks = parseMarkdown(markdown);

  for (const blk of blocks) {
    if (blk.kind === "heading") {
      const h = document.createElement(`h${blk.level}`);
      appendInlineContent(h, blk.text);
      container.appendChild(h);
    } else if (blk.kind === "paragraph") {
      const p = document.createElement("p");
      appendInlineContent(p, blk.text);
      container.appendChild(p);
    } else if (blk.kind === "blockquote") {
      const bq = document.createElement("blockquote");
      bq.className = "sk-md-quote";
      appendInlineContent(bq, blk.text);
      container.appendChild(bq);
    } else if (blk.kind === "list") {
      const list = document.createElement(blk.ordered ? "ol" : "ul");
      list.className = "sk-md-list";
      for (const item of blk.items) {
        const li = document.createElement("li");
        appendInlineContent(li, item);
        list.appendChild(li);
      }
      container.appendChild(list);
    } else if (blk.kind === "code") {
      container.appendChild(renderMacCodeBlock(blk.code, blk.language));
    } else if (blk.kind === "image") {
      const fig = document.createElement("figure");
      fig.className = "sk-md-figure";
      const img = document.createElement("img");
      img.src = blk.src;
      img.alt = blk.alt;
      img.loading = "lazy";
      fig.appendChild(img);
      if (blk.alt) {
        const cap = document.createElement("figcaption");
        cap.textContent = blk.alt;
        fig.appendChild(cap);
      }
      container.appendChild(fig);
    } else if (blk.kind === "table") {
      const wrap = document.createElement("div");
      wrap.className = "sk-md-table-wrap";
      const table = document.createElement("table");
      table.className = "sk-md-table";
      const thead = document.createElement("thead");
      const htr = document.createElement("tr");
      for (const h of blk.headers) {
        const th = document.createElement("th");
        appendInlineContent(th, h);
        htr.appendChild(th);
      }
      thead.appendChild(htr);
      table.appendChild(thead);

      const tbody = document.createElement("tbody");
      for (const r of blk.rows) {
        const tr = document.createElement("tr");
        for (const cell of r) {
          const td = document.createElement("td");
          appendInlineContent(td, cell);
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      wrap.appendChild(table);
      container.appendChild(wrap);
    } else if (blk.kind === "hr") {
      const hr = document.createElement("hr");
      hr.className = "sk-md-hr";
      container.appendChild(hr);
    }
  }
}
