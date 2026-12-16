import { onMount } from "@zaakiyjs/core";
import { animateElement } from "@zaakiyjs/motion";
import { signal } from "@zaakiyjs/signals";
import type { Locale } from "../data/types";

export interface AskSanuWidgetProps {
  readonly locale: Locale;
  readonly onNavigate: (path: string) => void;
}

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  sources?: { title: string; route: string }[];
  isError?: boolean;
}

const STARTERS_EN = [
  "What is ZaakiyJS and why did Sanu build it?",
  "Tell me about your enterprise retail integrations",
  "How do you design production RAG & AI workflows?",
  "How can we work together?"
];

const STARTERS_AR = [
  "ما هو إطار العمل ZaakiyJS ولماذا بناه سانو؟",
  "أخبرني عن خبرتك في تكامل التجزئة والمؤسسات",
  "كيف تصمم أنظمة RAG وسير عمل الذكاء الاصطناعي؟",
  "كيف يمكننا العمل معاً؟"
];

export function AskSanuWidget(props: AskSanuWidgetProps) {
  const { locale, onNavigate } = props;
  const isAr = locale === "ar";

  const isOpen = signal(false);
  const input = signal("");
  const loading = signal(false);
  const hasMessages = signal(false);
  const history: ChatMessage[] = [];

  const starters = (isAr ? STARTERS_AR : STARTERS_EN).map((text, idx) => ({
    id: `st-${idx}`,
    text
  }));

  const scrollThreadToBottom = () => {
    const thread = document.getElementById("sk-ask-thread");
    if (thread) {
      thread.scrollTop = thread.scrollHeight;
    }
  };

  const appendMessageBubble = (msg: ChatMessage) => {
    const list = document.getElementById("sk-ask-messages");
    if (!list) return;

    const row = document.createElement("div");
    row.className = msg.role === "user" ? "sk-ask-row sk-ask-row-user" : "sk-ask-row sk-ask-row-bot";

    if (msg.role === "assistant") {
      const badge = document.createElement("span");
      badge.className = "sk-ask-bot-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = "S";
      row.appendChild(badge);
    }

    const body = document.createElement("div");
    body.className =
      msg.role === "user"
        ? "sk-ask-bubble sk-ask-bubble-user"
        : msg.isError
          ? "sk-ask-bubble sk-ask-bubble-error"
          : "sk-ask-bubble sk-ask-bubble-bot";

    const paragraphs = msg.text
      .split(/\n{2,}/)
      .map((part) => part.trim())
      .filter(Boolean);

    if (paragraphs.length === 0) {
      const p = document.createElement("p");
      p.className = "sk-ask-msg-text";
      p.textContent = msg.text;
      body.appendChild(p);
    } else {
      for (const part of paragraphs) {
        const p = document.createElement("p");
        p.className = "sk-ask-msg-text";
        p.textContent = part;
        body.appendChild(p);
      }
    }

    if (msg.sources && msg.sources.length > 0) {
      const srcWrap = document.createElement("div");
      srcWrap.className = "sk-ask-sources";
      for (const src of msg.sources) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sk-ask-source-chip";
        btn.textContent = src.title;
        btn.addEventListener("click", () => {
          isOpen.value = false;
          onNavigate(src.route);
        });
        srcWrap.appendChild(btn);
      }
      body.appendChild(srcWrap);
    }

    row.appendChild(body);
    list.appendChild(row);
    scrollThreadToBottom();
  };

  const resetChat = () => {
    if (loading.value) return;
    history.length = 0;
    hasMessages.value = false;
    const list = document.getElementById("sk-ask-messages");
    if (list) list.textContent = "";
    const inputEl = document.getElementById("sk-ask-input");
    if (inputEl instanceof HTMLInputElement) inputEl.focus();
  };

  const askQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading.value) return;

    input.value = "";
    hasMessages.value = true;

    const userMsg: ChatMessage = { role: "user", text: question };
    history.push(userMsg);
    appendMessageBubble(userMsg);

    loading.value = true;
    scrollThreadToBottom();

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          locale,
          history: history.slice(-6).map((m) => ({ role: m.role, text: m.text }))
        })
      });

      const data = (await res.json().catch(() => ({}))) as {
        answer?: string;
        error?: string;
        sources?: { title: string; route: string }[];
      };

      if (res.ok && data.answer) {
        const botMsg: ChatMessage = {
          role: "assistant",
          text: data.answer,
          sources: Array.isArray(data.sources) ? data.sources : []
        };
        history.push(botMsg);
        appendMessageBubble(botMsg);
        return;
      }

      const errMsg: ChatMessage = {
        role: "assistant",
        text:
          data.error ||
          (isAr
            ? "تعذر الاتصال بالمساعد الذكي حالياً. يرجى المحاولة مرة أخرى."
            : "Couldn't reach the AI assistant right now. Please try again in a moment."),
        isError: true
      };
      appendMessageBubble(errMsg);
    } catch {
      const errMsg: ChatMessage = {
        role: "assistant",
        text: isAr
          ? "حدث خطأ في الاتصال. تأكد من اتصالك بالإنترنت وحاول مرة أخرى."
          : "Network error — please check your connection and try again.",
        isError: true
      };
      appendMessageBubble(errMsg);
    } finally {
      loading.value = false;
      scrollThreadToBottom();
    }
  };

  const toggleOpen = () => {
    const next = !isOpen.value;
    isOpen.value = next;
    if (next && typeof document !== "undefined") {
      const panel = document.getElementById("sk-ask-panel");
      if (panel) {
        animateElement(panel, {
          keyframes: [
            { opacity: 0, transform: "translateY(14px) scale(0.97)" },
            { opacity: 1, transform: "translateY(0px) scale(1)" }
          ],
          duration: 210,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          reducedMotion: "respect"
        });
      }
      window.setTimeout(() => {
        const inputEl = document.getElementById("sk-ask-input");
        if (inputEl instanceof HTMLInputElement) inputEl.focus();
      }, 50);
    }
  };

  const handleSubmit = (event: Event) => {
    event.preventDefault();
    void askQuestion(input.value);
  };

  onMount(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen.value) {
        isOpen.value = false;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  return (
    <div class="sk-ask-root">
      <div
        id="sk-ask-panel"
        role="dialog"
        aria-label={isAr ? "اسأل سانو" : "Ask Sanu"}
        class={isOpen.value ? "sk-ask-panel" : "sk-hidden"}
      >
        <div class="sk-ask-header">
          <div class="sk-ask-identity">
            <span class="sk-ask-avatar" aria-hidden="true">
              SK
              <span class="sk-ask-status-dot" />
            </span>
            <div class="sk-ask-title-wrap">
              <div class="sk-ask-title">{isAr ? "اسأل سانو" : "Ask Sanu"}</div>
              <div class="sk-ask-subtitle">
                {isAr ? "مساعد ذكي لأعمال سانو خان" : "AI assistant for Sanu Khan's work"}
              </div>
            </div>
          </div>

          <div class="sk-ask-header-actions">
            <button
              type="button"
              class={hasMessages.value ? "sk-ask-icon-btn" : "sk-hidden"}
              aria-label={isAr ? "محادثة جديدة" : "New conversation"}
              title={isAr ? "محادثة جديدة" : "New conversation"}
              onClick={resetChat}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
            <button
              type="button"
              class="sk-ask-icon-btn"
              aria-label={isAr ? "إغلاق المحادثة" : "Close chat"}
              onClick={toggleOpen}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div id="sk-ask-thread" class="sk-ask-thread">
          <div class={hasMessages.value ? "sk-hidden" : "sk-ask-empty"}>
            <div class="sk-ask-empty-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
              </svg>
            </div>
            <h3 class="sk-ask-empty-title">
              {isAr ? "كيف يمكنني مساعدتك اليوم؟" : "How can I help you today?"}
            </h3>
            <p class="sk-ask-empty-desc">
              {isAr
                ? "اسأل عن الخبرة المعمارية، أو ZaakiyJS، أو تكامل المؤسسات، أو مشاريع الذكاء الاصطناعي."
                : "Ask about architecture, ZaakiyJS, enterprise integrations, AI/RAG systems, or consulting."}
            </p>
            <div class="sk-ask-starters">
              {starters.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  class="sk-ask-starter"
                  onClick={() => {
                    void askQuestion(s.text);
                  }}
                >
                  <span class="sk-ask-starter-text">{s.text}</span>
                  <span class="sk-ask-starter-arrow" aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          </div>

          <div id="sk-ask-messages" class="sk-ask-messages" />

          <div class={loading.value ? "sk-ask-row sk-ask-row-bot" : "sk-hidden"} aria-live="polite">
            <span class="sk-ask-bot-badge" aria-hidden="true">S</span>
            <div class="sk-ask-typing-dots" aria-label={isAr ? "جارٍ الكتابة" : "Thinking"}>
              <span class="sk-ask-dot" />
              <span class="sk-ask-dot" />
              <span class="sk-ask-dot" />
            </div>
          </div>
        </div>

        <div class="sk-ask-composer-wrap">
          <form class="sk-ask-form" onSubmit={handleSubmit}>
            <input
              id="sk-ask-input"
              type="text"
              class="sk-ask-input"
              placeholder={isAr ? "اكتب سؤالك هنا..." : "Ask anything about Sanu..."}
              aria-label={isAr ? "سؤالك" : "Your question"}
              value={input.value}
              onInput={(e) => {
                input.value = (e.currentTarget as HTMLInputElement).value;
              }}
            />
            <button
              type="submit"
              class="sk-ask-send"
              disabled={loading.value}
              aria-label={isAr ? "إرسال" : "Send message"}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m5 12 7-7 7 7" />
                <path d="M12 19V5" />
              </svg>
            </button>
          </form>

          <div class="sk-ask-footer">
            <span>{isAr ? "مدعوم بواسطة " : "Powered by "}</span>
            <span class="sk-anta-brand" dir="ltr">ZaakiyV3RSE</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        class={isOpen.value ? "sk-ask-fab sk-ask-fab-open" : "sk-ask-fab"}
        aria-expanded={isOpen.value ? "true" : "false"}
        aria-controls="sk-ask-panel"
        aria-label={isOpen.value ? (isAr ? "إغلاق المحادثة" : "Close Ask Sanu") : (isAr ? "اسأل سانو" : "Ask Sanu")}
        onClick={toggleOpen}
      >
        <svg
          class={isOpen.value ? "sk-hidden" : "sk-ask-fab-icon"}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
        </svg>
        <svg
          class={isOpen.value ? "sk-ask-fab-icon" : "sk-hidden"}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
        <span class={isOpen.value ? "sk-hidden" : ""}>{isAr ? "اسأل سانو" : "Ask Sanu"}</span>
      </button>
    </div>
  );
}
