import { signal } from "@zaakiyjs/signals";
import { bindSafeHref } from "../components/SafeLink";
import {
  calculateSloBudget,
  decodeBase64Utf8,
  decodeJwtClientSide,
  DEVELOPER_TOOLS,
  encodeBase64Utf8,
  formatJsonInput,
  getToolBySlug,
  jsonToTypeScript,
  parseCurlToJson,
  type ToolSlug
} from "../data/tools";
import { trackEvent } from "../utils/analytics";

export interface ToolsIndexPageProps {
  readonly onNavigate: (path: string) => void;
}

export function ToolsIndexPage(props: ToolsIndexPageProps) {
  const { onNavigate } = props;
  const go = (event: MouseEvent, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section class="sk-section" aria-labelledby="tools-index-heading">
      <div class="sk-container">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBlockEnd: "2.5rem" }}>
          <span class="sk-badge" style={{ alignSelf: "flex-start" }}>Privacy-First · 100% Client-Side</span>
          <h1 id="tools-index-heading" class="sk-display sk-display-bold">
            Developer Tools
          </h1>
          <p class="sk-lead">
            Fast, zero-signup utilities built for API engineering, TypeScript, JSON, security inspection, and SRE reliability math. All processing runs locally in your browser.
          </p>
        </div>

        <div class="sk-cards-grid-2">
          {DEVELOPER_TOOLS.map((tool) => (
            <article key={tool.slug} class="sk-card">
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                <span class="sk-tag" style={{ alignSelf: "flex-start" }}>{tool.category}</span>
                <h2 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "700" }}>{tool.name}</h2>
                <p>{tool.shortDescription}</p>
              </div>
              <div>
                <a
                  href="/tools"
                  ref={bindSafeHref(`/tools/${tool.slug}`)}
                  class="sk-btn sk-btn-primary sk-btn-sm"
                  onClick={(e) => go(e, `/tools/${tool.slug}`)}
                >
                  Open Tool →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export interface ToolWorkbenchPageProps {
  readonly slug: ToolSlug;
  readonly onNavigate: (path: string) => void;
}

export function ToolWorkbenchPage(props: ToolWorkbenchPageProps) {
  const { slug, onNavigate } = props;
  const tool = getToolBySlug(slug) ?? DEVELOPER_TOOLS[0]!;

  const inputText = signal(tool.sampleInput);
  const outputText = signal("");
  const errorText = signal("");
  const copied = signal(false);

  // Extra state for API Client tool
  const httpMethod = signal("GET");
  const httpHeaders = signal('{"Accept": "application/json"}');
  const httpBody = signal("");
  const isFetching = signal(false);

  const go = (event: MouseEvent, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  const runAction = async (mode: "primary" | "secondary") => {
    copied.value = false;
    errorText.value = "";
    trackEvent("developer_tool_use", { tool: tool.slug, mode });

    if (tool.slug === "json-formatter-online") {
      const res = formatJsonInput(inputText.value, mode === "secondary");
      if (res.ok) outputText.value = res.output;
      else errorText.value = res.error;
      return;
    }

    if (tool.slug === "curl-to-json-converter") {
      const res = parseCurlToJson(inputText.value);
      if (res.ok) outputText.value = res.output;
      else errorText.value = res.error;
      return;
    }

    if (tool.slug === "json-to-typescript") {
      const res = jsonToTypeScript(inputText.value);
      if (res.ok) outputText.value = res.output;
      else errorText.value = res.error;
      return;
    }

    if (tool.slug === "jwt-decoder") {
      const res = decodeJwtClientSide(inputText.value);
      if (res.ok) outputText.value = res.output;
      else errorText.value = res.error;
      return;
    }

    if (tool.slug === "base64-encoder-decoder") {
      if (mode === "primary") {
        outputText.value = encodeBase64Utf8(inputText.value);
      } else {
        const res = decodeBase64Utf8(inputText.value);
        if (res.ok) outputText.value = res.output;
        else errorText.value = res.error;
      }
      return;
    }

    if (tool.slug === "url-encoder-decoder") {
      try {
        outputText.value =
          mode === "primary"
            ? encodeURIComponent(inputText.value)
            : decodeURIComponent(inputText.value);
      } catch {
        errorText.value = "Malformed URI sequence for decoding.";
      }
      return;
    }

    if (tool.slug === "slo-error-budget-calculator") {
      const res = calculateSloBudget(inputText.value);
      if (res.ok) outputText.value = res.output;
      else errorText.value = res.error;
      return;
    }

    if (tool.slug === "api-client-tool") {
      const targetUrl = inputText.value.trim();
      if (!targetUrl.startsWith("https://") && !targetUrl.startsWith("http://")) {
        errorText.value = "Enter a valid http:// or https:// URL.";
        return;
      }
      let parsedHeaders: Record<string, string> = {};
      if (httpHeaders.value.trim().length > 0) {
        try {
          parsedHeaders = JSON.parse(httpHeaders.value) as Record<string, string>;
        } catch {
          errorText.value = "Headers must be a valid JSON object.";
          return;
        }
      }
      isFetching.value = true;
      const started = performance.now();
      try {
        const init: RequestInit = {
          method: httpMethod.value,
          headers: parsedHeaders
        };
        if (httpMethod.value !== "GET" && httpMethod.value !== "HEAD" && httpBody.value.trim()) {
          init.body = httpBody.value;
        }
        const res = await fetch(targetUrl, init);
        const elapsedMs = Math.round(performance.now() - started);
        const text = await res.text();
        let parsedBody: unknown = text;
        try {
          parsedBody = JSON.parse(text);
        } catch {
          parsedBody = text;
        }
        outputText.value = JSON.stringify(
          {
            status: res.status,
            statusText: res.statusText,
            latencyMs: elapsedMs,
            body: parsedBody
          },
          null,
          2
        );
      } catch (err) {
        errorText.value =
          err instanceof Error
            ? `Request failed (check CORS or network): ${err.message}`
            : "Request failed.";
      } finally {
        isFetching.value = false;
      }
    }
  };

  const copyOutput = async () => {
    if (!outputText.value || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(outputText.value);
    copied.value = true;
  };

  const downloadOutput = () => {
    if (!outputText.value || typeof document === "undefined") return;
    const ext = tool.slug === "json-to-typescript" ? "ts" : "txt";
    const blob = new Blob([outputText.value], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tool.slug}-output.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const primaryLabel =
    tool.slug === "json-formatter-online"
      ? "Format & Validate"
      : tool.slug === "api-client-tool"
        ? "Send Request"
        : tool.slug === "base64-encoder-decoder" || tool.slug === "url-encoder-decoder"
          ? "Encode"
          : tool.slug === "slo-error-budget-calculator"
            ? "Calculate Budget"
            : "Run";

  const hasSecondary =
    tool.slug === "json-formatter-online" ||
    tool.slug === "base64-encoder-decoder" ||
    tool.slug === "url-encoder-decoder";

  const secondaryLabel =
    tool.slug === "json-formatter-online" ? "Minify" : "Decode";

  const isApiClient = tool.slug === "api-client-tool";

  return (
    <section class="sk-section" aria-labelledby="tool-heading">
      <div class="sk-container" style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
        <div>
          <a
            href="/tools"
            class="sk-btn sk-btn-outline sk-btn-sm"
            onClick={(e) => go(e, "/tools")}
          >
            ← All Developer Tools
          </a>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
          <span class="sk-tag" style={{ alignSelf: "flex-start" }}>{tool.category}</span>
          <h1 id="tool-heading" class="sk-display sk-display-bold">{tool.name}</h1>
          <p class="sk-lead">{tool.shortDescription}</p>
          <p style={{ margin: "0", fontSize: "0.85rem", color: "var(--sk-muted)" }}>
            Privacy: {tool.privacyNote}
          </p>
        </div>

        <div class="sk-tool-panel">
          <div class={isApiClient ? "sk-meta-row" : "sk-hidden"} style={{ marginBlockEnd: "1rem" }}>
            <label class="sk-label" htmlFor="tool-http-method">Method</label>
            <select
              id="tool-http-method"
              class="sk-input"
              style={{ width: "auto", padding: "0.5rem 0.9rem" }}
              value={httpMethod.value}
              onChange={(e) => {
                httpMethod.value = (e.currentTarget as HTMLSelectElement).value;
              }}
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="PATCH">PATCH</option>
              <option value="DELETE">DELETE</option>
            </select>
          </div>

          <div class="sk-field">
            <label class="sk-label" htmlFor="tool-input">
              {isApiClient ? "Endpoint URL" : "Input"}
            </label>
            <textarea
              id="tool-input"
              class="sk-textarea sk-mono"
              value={inputText.value}
              onInput={(e) => {
                inputText.value = (e.currentTarget as HTMLTextAreaElement).value;
              }}
            />
          </div>

          <div class={isApiClient ? "sk-cards-grid-2" : "sk-hidden"} style={{ marginBlockStart: "1rem" }}>
            <div class="sk-field">
              <label class="sk-label" htmlFor="tool-headers">Headers (JSON)</label>
              <textarea
                id="tool-headers"
                class="sk-textarea sk-mono"
                style={{ minHeight: "96px" }}
                value={httpHeaders.value}
                onInput={(e) => {
                  httpHeaders.value = (e.currentTarget as HTMLTextAreaElement).value;
                }}
              />
            </div>
            <div class="sk-field">
              <label class="sk-label" htmlFor="tool-body">Body (optional)</label>
              <textarea
                id="tool-body"
                class="sk-textarea sk-mono"
                style={{ minHeight: "96px" }}
                value={httpBody.value}
                onInput={(e) => {
                  httpBody.value = (e.currentTarget as HTMLTextAreaElement).value;
                }}
              />
            </div>
          </div>

          <div class="sk-meta-row" style={{ marginBlockStart: "1.25rem" }}>
            <button
              type="button"
              class="sk-btn sk-btn-primary sk-btn-sm"
              disabled={isFetching.value}
              onClick={() => {
                void runAction("primary");
              }}
            >
              {isFetching.value ? "Sending..." : primaryLabel}
            </button>
            <button
              type="button"
              class={hasSecondary ? "sk-btn sk-btn-outline sk-btn-sm" : "sk-hidden"}
              onClick={() => {
                void runAction("secondary");
              }}
            >
              {secondaryLabel}
            </button>
            <button
              type="button"
              class="sk-btn sk-btn-outline sk-btn-sm"
              onClick={() => {
                inputText.value = tool.sampleInput;
                errorText.value = "";
              }}
            >
              Load Sample
            </button>
            <button
              type="button"
              class="sk-btn sk-btn-outline sk-btn-sm"
              onClick={() => {
                void copyOutput();
              }}
            >
              {copied.value ? "Copied" : "Copy Output"}
            </button>
            <button
              type="button"
              class="sk-btn sk-btn-outline sk-btn-sm"
              onClick={downloadOutput}
            >
              Download
            </button>
          </div>

          <div
            role="alert"
            class={errorText.value ? "sk-form-status sk-form-status-error" : "sk-hidden"}
            style={{ marginBlockStart: "1rem" }}
          >
            {errorText.value}
          </div>

          <div class="sk-field" style={{ marginBlockStart: "1.25rem" }}>
            <label class="sk-label" htmlFor="tool-output">Output</label>
            <textarea
              id="tool-output"
              class="sk-textarea sk-mono"
              style={{ minHeight: "220px" }}
              readOnly
              value={outputText.value}
            />
          </div>
        </div>

        <div style={{ marginBlockStart: "1rem" }}>
          <h2 style={{ margin: "0 0 0.85rem", fontSize: "1.15rem", fontWeight: "700" }}>
            Related Engineering Resources
          </h2>
          <div class="sk-meta-row">
            {tool.relatedLinks.map((link) => (
              <a
                key={link.href}
                href="/tools"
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
  );
}
