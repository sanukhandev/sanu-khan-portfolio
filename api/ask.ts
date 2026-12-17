import { GoogleGenAI, Modality } from "@google/genai";
import { hybridRetrieve } from "./_generated/hybrid-retrieval.js";

const DEFAULT_MODEL = "gemini-4-live";
const LIVE_TIMEOUT_MS = 14_000;
const RATE_WINDOW_MS = 5 * 60 * 1000;
const RATE_MAX_REQUESTS = 20;
const rateBuckets = new Map<string, number[]>();

const CASUAL_GREETING_RE =
  /^((hi+|hey+|hello+|yo|hola|salam|salaam|assalam[\w\s]*|good\s*(morning|afternoon|evening)|how\s+are\s+you(\s+doing)?|what'?s\s+up|thanks|thank\s+you|ok|okay|there|مرحبا|أهلا|اهلا|السلام\s*عليكم|كيف\s*حالك|شكرا)[\s,!?.،؟]*){1,3}$/i;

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
          responseModalities: [Modality.AUDIO],
          outputAudioTranscription: {},
          systemInstruction,
          temperature: 0.4,
          maxOutputTokens: 360
        },
        callbacks: {
          onmessage: (message) => {
            const transcript = message.serverContent?.outputTranscription?.text;
            if (typeof transcript === "string" && transcript.length > 0) {
              chunks.push(transcript);
            }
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
          onclose: (event) => {
            if (!settled) {
              const text = chunks.join("").trim();
              if (text) finish();
              else finish(new Error(`Gemini Live closed (${event?.code ?? "unknown"}): ${event?.reason || "no response"}`));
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
  for (const [key, times] of rateBuckets) {
    if (times.every((ts) => now - ts >= RATE_WINDOW_MS)) rateBuckets.delete(key);
  }
  if (!rateBuckets.has(ip) && rateBuckets.size >= 10_000) return true;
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
  const isGreeting = CASUAL_GREETING_RE.test(question);
  const rawHits = isGreeting ? [] : hybridRetrieve(question, 5);
  const relevantHits = rawHits.filter((h) => h.lexicalScore >= 0.8 || h.semanticScore >= 0.14);
  const sources = Array.from(
    new Map(relevantHits.map((h) => [h.chunk.route, { title: h.chunk.title, route: h.chunk.route }])).values()
  ).slice(0, 3);

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    res.status(503).json({
      error:
        locale === "ar"
          ? "خدمة الذكاء الاصطناعي غير مهيأة حالياً (مفتاح GEMINI_API_KEY مفقود)."
          : "AI assistant is not configured yet (missing GEMINI_API_KEY)."
    });
    return;
  }

  // 2. Build compact grounded context for fast, natural Gemini response
  const contextBlock = relevantHits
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
    "You are 'Ask Sanu', a warm, articulate, technically sharp AI assistant on Sanu Khan's personal portfolio (Senior Solutions Architect, Tech Lead, and Creator of ZaakiyJS, based in Dubai, UAE).",
    "Rules:",
    "- Respond naturally like a helpful senior engineering colleague in 2 to 4 crisp, conversational sentences (unless the visitor asks for deeper technical detail).",
    "- For casual greetings or small talk (e.g. 'hello', 'how are you'), reply warmly and briefly offer to help explore Sanu's architecture work, ZaakiyJS, enterprise integrations, or AI/RAG projects.",
    "- Ground all factual claims about Sanu strictly in the provided Context. Never invent clients, salaries, unverified benchmarks, or unpublished npm releases.",
    "- If a specific fact is not in the Context, say so honestly and suggest reaching out via hello@sanukhan.dev or the Contact page.",
    "- Reply in Arabic if the user writes in Arabic; otherwise reply in English. Keep formatting clean without markdown noise."
  ].join("\n");

  const prompt = `${historyText ? `Recent conversation:\n${historyText}\n\n` : ""}${contextBlock ? `Portfolio Context:\n${contextBlock}\n\n` : ""}Visitor: ${question}`;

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
          temperature: 0.4,
          maxOutputTokens: 360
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
  } catch (err) {
    console.error("[api/ask] Gemini request failed:", err);
    res.status(502).json({
      error:
        locale === "ar"
          ? "تعذر الاتصال بـ Gemini حالياً. يرجى المحاولة مرة أخرى بعد لحظات."
          : "Unable to reach Gemini right now. Please try again in a moment."
    });
  }
}
