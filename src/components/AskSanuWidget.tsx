import { onMount } from "@zaakiyjs/core";
import { animateElement } from "@zaakiyjs/motion";
import { signal } from "@zaakiyjs/signals";
import type { Locale } from "../data/types";
import { buildGroundedFallbackReply, hybridRetrieve } from "../lib/hybrid-retrieval";

export interface AskSanuWidgetProps {
  readonly locale: Locale;
  readonly onNavigate: (path: string) => void;
}

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  sources?: { title: string; route: string }[];
}

const STARTERS_EN = [
  "What is ZaakiyJS?",
  "Tell me about your enterprise retail work",
  "What is your AI & RAG experience?",
  "How can we work together?"
];

const STARTERS_AR = [
  "ما هو إطار العمل ZaakiyJS؟",
  "أخبرني عن خبرتك في تكامل التجزئة",
  "ما هي خبرتك في الذكاء الاصطناعي و RAG؟",
  "كيف يمكننا العمل معاً؟"
];

export function AskSanuWidget(props: AskSanuWidgetProps) {
  const { locale, onNavigate } = props;
  const isAr = locale === "ar";

  const isOpen = signal(false);
  const input = signal("");
  const loading = signal(false);
  const history: ChatMessage[] = [];

  const starters = (isAr ? STARTERS_AR : STARTERS_EN).map((text, idx) => ({
    id: `st-${idx}`,
    text
  }));

  const appendMessageBubble = (msg: ChatMessage) => {
    const list = document.getElementById("sk-ask-messages");
    if (!list) return;

    const item = document.createElement("div");
    item.className = msg.role === "user" ? "sk-ask-msg sk-ask-msg-user" : "sk-ask-msg sk-ask-msg-bot";

    const p = document.createElement("p");
    p.className = "sk-ask-msg-text";
    p.textContent = msg.text;
    item.appendChild(p);

    if (msg.sources && msg.sources.length > 0) {
      const srcWrap = document.createElement("div");
      srcWrap.className = "sk-ask-sources";
      for (const src of msg.sources) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sk-ask-source-chip";
        btn.textContent = `→ ${src.title}`;
        btn.addEventListener("click", () => {
          isOpen.value = false;
          onNavigate(src.route);
        });
        srcWrap.appendChild(btn);
      }
      item.appendChild(srcWrap);
    }

    list.appendChild(item);
    list.scrollTop = list.scrollHeight;
  };

  const askQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading.value) return;

    input.value = "";
    const userMsg: ChatMessage = { role: "user", text: question };
    history.push(userMsg);
    appendMessageBubble(userMsg);

    loading.value = true;
    const typingEl = document.getElementById("sk-ask-typing");
    if (typingEl) typingEl.className = "sk-ask-typing";

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          locale,
          history: history.slice(-4).map((m) => ({ role: m.role, text: m.text }))
        })
      });

      if (res.ok) {
        const data = (await res.json()) as {
          answer?: string;
          sources?: { title: string; route: string }[];
        };
        if (data.answer) {
          const botMsg: ChatMessage = {
            role: "assistant",
            text: data.answer,
            sources: Array.isArray(data.sources) ? data.sources : []
          };
          history.push(botMsg);
          appendMessageBubble(botMsg);
          return;
        }
      }

      // Graceful local hybrid-retrieval fallback (e.g. static vite preview without serverless runtime)
      const hits = hybridRetrieve(question, 4);
      const sources = Array.from(
        new Map(hits.map((h) => [h.chunk.route, { title: h.chunk.title, route: h.chunk.route }])).values()
      ).slice(0, 3);
      const fallbackMsg: ChatMessage = {
        role: "assistant",
        text: buildGroundedFallbackReply(question, hits, locale),
        sources
      };
      history.push(fallbackMsg);
      appendMessageBubble(fallbackMsg);
    } catch {
      const hits = hybridRetrieve(question, 4);
      const sources = Array.from(
        new Map(hits.map((h) => [h.chunk.route, { title: h.chunk.title, route: h.chunk.route }])).values()
      ).slice(0, 3);
      const fallbackMsg: ChatMessage = {
        role: "assistant",
        text: buildGroundedFallbackReply(question, hits, locale),
        sources
      };
      history.push(fallbackMsg);
      appendMessageBubble(fallbackMsg);
    } finally {
      loading.value = false;
      if (typingEl) typingEl.className = "sk-hidden";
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
            { opacity: 0, transform: "translateY(12px) scale(0.97)" },
            { opacity: 1, transform: "translateY(0px) scale(1)" }
          ],
          duration: 200,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          reducedMotion: "respect"
        });
      }
      window.setTimeout(() => {
        const inputEl = document.getElementById("sk-ask-input");
        if (inputEl instanceof HTMLInputElement) inputEl.focus();
      }, 40);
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
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span class="sk-ask-avatar" aria-hidden="true">SK</span>
            <div>
              <div style={{ fontWeight: "700", fontSize: "0.95rem", lineHeight: "1.2" }}>
                {isAr ? "اسأل سانو" : "Ask Sanu"}
              </div>
            </div>
          </div>
          <button
            type="button"
            class="sk-ask-close"
            aria-label={isAr ? "إغلاق المحادثة" : "Close chat"}
            onClick={toggleOpen}
          >
            ✕
          </button>
        </div>

        <div id="sk-ask-messages" class="sk-ask-messages">
          <div class="sk-ask-msg sk-ask-msg-bot">
            <p class="sk-ask-msg-text">
              {isAr
                ? "مرحباً! اسألني أي شيء عن خبرة سانو خان، أو ZaakiyJS، أو مشاريع التكامل والذكاء الاصطناعي، أو طرق التعاون."
                : "Hi — ask me anything about Sanu's experience, ZaakiyJS, enterprise integrations, AI/RAG work, or consulting."}
            </p>
          </div>
        </div>

        <div id="sk-ask-typing" class="sk-hidden" aria-live="polite">
          {isAr ? "جارٍ التفكير..." : "Thinking..."}
        </div>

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
              {s.text}
            </button>
          ))}
        </div>

        <form class="sk-ask-form" onSubmit={handleSubmit}>
          <input
            id="sk-ask-input"
            type="text"
            class="sk-ask-input"
            placeholder={isAr ? "اكتب سؤالك هنا..." : "Ask a question..."}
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
          >
            {isAr ? "إرسال" : "Send"}
          </button>
        </form>

        <div class="sk-ask-footer">
          <span>{isAr ? "مدعوم بواسطة " : "Powered by "}</span>
          <span class="sk-anta-brand" dir="ltr">ZaakiyV3RSE</span>
        </div>
      </div>

      <button
        type="button"
        class="sk-ask-fab"
        aria-expanded={isOpen.value ? "true" : "false"}
        aria-controls="sk-ask-panel"
        onClick={toggleOpen}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <span>{isAr ? "اسأل سانو" : "Ask Sanu"}</span>
      </button>
    </div>
  );
}
