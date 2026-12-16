import { GoogleGenAI, Modality } from "@google/genai";
import { buildGroundedFallbackReply, hybridRetrieve } from "../src/lib/hybrid-retrieval";

const DEFAULT_MODEL = "gemini-4-live";
const LIVE_TIMEOUT_MS = 12_000;
const RATE_WINDOW_MS = 5 * 60 * 1000;
const RATE_MAX_REQUESTS = 20;
const rateBuckets = new Map<string, number[]>();

async function generateWithLiveSession(
  apiKey: string,
  model: string,
  systemInstruction: string,
  prompt: string
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey, httpOptions: { apiVersion: "v1beta" } });

  return new Promise<string>((resolve, reject) => {
    let settled = false;
    let sessionRef: { close: () => void } | null = null;
    const chunks: string[] = [];

    const finish = (err?: Error): void => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        sessionRef?.close();
      } catch {
        // Ignore socket close errors after turn completion
      }
      if (err) {
        reject(err);
      } else {
        resolve(chunks.join("").trim());
      }
    };

    const timer = setTimeout(() => {
      const partial = chunks.join("").trim();
      if (partial) {
        finish();
      } else {
        finish(new Error("Gemini Live session timed out"));
      }
    }, LIVE_TIMEOUT_MS);

    ai.live
      .connect({
        model,
        config: {
          responseModalities: [Modality.TEXT],
          systemInstruction,
          temperature: 0.35,
          maxOutputTokens: 320
        },
        callbacks: {
          onmessage: (message) => {
            const parts = message.serverContent?.modelTurn?.parts;
            if (Array.isArray(parts)) {
              for (const part of parts) {
                if (typeof part.text === "string" && part.text.length > 0) {
                  chunks.push(part.text);
                }
              }
            }
            if (message.serverContent?.turnComplete) {
              finish();
            }
          },
          onerror: (event) => {
            finish(new Error(event?.message || "Gemini Live WebSocket error"));
          },
          onclose: () => {
            if (!settled) {
              const text = chunks.join("").trim();
              if (text) finish();
              else finish(new Error("Gemini Live session closed before response"));
            }
          }
        }
      })
      .then((session) => {
        if (settled) {
          session.close();
          return;
        }
        sessionRef = session;
        session.sendClientContent({
          turns: [{ role: "user", parts: [{ text: prompt }] }],
          turnComplete: true
        });
      })
      .catch((err) => {
        finish(err instanceof Error ? err : new Error("Failed to open Gemini Live session"));
      });
  });
}

interface VercelRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (payload: unknown) => void;
}

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    res.status(429).json({ error: "Too many questions in a short time. Please wait a moment and try again." });
    return;
  }

  const body = (typeof req.body === "object" && req.body !== null ? req.body : {}) as Record<string, unknown>;
  const question = typeof body.question === "string" ? body.question.trim() : "";
  const locale = body.locale === "ar" ? "ar" : "en";
  const rawHistory = Array.isArray(body.history) ? body.history.slice(-4) : [];

  if (!question || question.length < 2 || question.length > 600) {
    res.status(400).json({ error: "Please enter a question between 2 and 600 characters." });
    return;
  }

  // 1. Fast in-memory Hybrid Retrieval (BM25 + Semantic Trigram/Concept RRF)
  const hits = hybridRetrieve(question, 5);
  const sources = Array.from(
    new Map(hits.map((h) => [h.chunk.route, { title: h.chunk.title, route: h.chunk.route }])).values()
  ).slice(0, 3);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(200).json({
      answer: buildGroundedFallbackReply(question, hits, locale),
      sources,
      mode: "retrieval-only"
    });
    return;
  }

  // 2. Build compact grounded context for fast, natural Gemini 2.5 Flash response
  const contextBlock = hits
    .map((h, i) => `[${i + 1}] ${h.chunk.title} (${h.chunk.route}): ${h.chunk.text}`)
    .join("\n\n");

  const historyText = rawHistory
    .map((turn) => {
      if (typeof turn !== "object" || turn === null) return "";
      const role = (turn as { role?: string }).role === "assistant" ? "Assistant" : "User";
      const text = typeof (turn as { text?: string }).text === "string" ? (turn as { text: string }).text.slice(0, 280) : "";
      return text ? `${role}: ${text}` : "";
    })
    .filter(Boolean)
    .join("\n");

  const systemInstruction = [
    "You are 'Ask Sanu', a concise, warm, technically sharp assistant representing Sanu Khan (Senior Solutions Architect, Tech Lead & Creator of ZaakiyJS in Dubai, UAE).",
    "Rules:",
    "- Answer naturally in plain, clean prose (2 to 4 concise sentences unless the user explicitly asks for a deep breakdown). Avoid markdown bullet walls, hype words, or robotic phrasing.",
    "- Ground every fact strictly in the provided Context. Never invent clients, salaries, unverified benchmarks, or unpublished npm releases.",
    "- If the answer is not in the Context, say so honestly and suggest emailing hello@sanukhan.dev.",
    "- Reply in Arabic if the user writes in Arabic; otherwise reply in English."
  ].join("\n");

  const prompt = `${historyText ? `Recent conversation:\n${historyText}\n\n` : ""}Context:\n${contextBlock || "(No matching portfolio context found)"}\n\nQuestion: ${question}`;

  try {
    const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
    let answer: string | undefined;

    if (model.toLowerCase().includes("live")) {
      answer = await generateWithLiveSession(apiKey, model, systemInstruction, prompt);
    } else {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.35,
          maxOutputTokens: 320
        }
      });
      answer = response.text?.trim();
    }

    if (!answer) {
      throw new Error("Empty model response");
    }

    res.status(200).json({
      answer,
      sources,
      mode: model.toLowerCase().includes("live") ? "gemini-live-hybrid" : "gemini-hybrid"
    });
  } catch {
    // Graceful degradation to grounded hybrid retrieval response
    res.status(200).json({
      answer: buildGroundedFallbackReply(question, hits, locale),
      sources,
      mode: "retrieval-fallback"
    });
  }
}
