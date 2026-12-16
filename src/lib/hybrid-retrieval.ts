import { PROJECT_ARCHIVE } from "../data/archive";
import { ALL_BLOG_ARTICLES } from "../data/blog-posts";
import { CASE_STUDIES } from "../data/case-studies";
import { EXPERIENCE } from "../data/experience";
import { LEGACY_EXTRA_CASE_STUDIES } from "../data/legacy-projects";
import { AUTHORITY_PAGES, FAQ_ITEMS } from "../data/seo-pages";
import { COLLABORATION_AREAS, PERSON } from "../data/site";
import { EXPERTISE_PILLARS, SKILL_GROUPS } from "../data/skills";
import { DEVELOPER_TOOLS } from "../data/tools";

export interface KnowledgeChunk {
  id: string;
  title: string;
  route: string;
  category: string;
  text: string;
  keywords: string[];
}

export interface RetrievalHit {
  chunk: KnowledgeChunk;
  score: number;
  bm25Score: number;
  semanticScore: number;
}

const STOPWORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "to", "of", "in",
  "for", "on", "with", "at", "by", "from", "as", "it", "this", "that", "and", "or",
  "but", "not", "you", "your", "i", "me", "my", "we", "our", "can", "do", "does",
  "did", "how", "what", "who", "where", "when", "why", "about", "tell", "me"
]);

/**
 * Domain concept expansions to bridge natural user queries with exact portfolio terminology.
 */
const CONCEPT_EXPANSIONS: Record<string, string[]> = {
  hire: ["consulting", "contact", "availability", "dubai", "services", "architect"],
  contact: ["email", "hello@sanukhan.dev", "phone", "whatsapp", "dubai", "consulting"],
  framework: ["zaakiyjs", "compiler", "signals", "dom", "typescript", "opensource"],
  zaakiy: ["zaakiyjs", "zaakiyverse", "framework", "compiler", "signals", "son"],
  ai: ["rag", "agentic", "pgvector", "n8n", "zaakiyverse", "operational", "intelligence"],
  rag: ["retrieval", "pgvector", "postgresql", "hybrid", "embeddings", "llm"],
  retail: ["sap", "pim", "shopify", "kibo", "azure", "kafka", "marks", "spencer", "commerce"],
  aviation: ["airline", "ndc", "tpconnects", "airport", "lounge", "shuttle"],
  property: ["real", "estate", "erp", "units", "tenant", "owner", "laravel", "angular"],
  car: ["automotive", "used", "garage", "roadside", "mean", "vehicle"],
  sharepoint: ["spfx", "microsoft", "365", "intranet", "zoho", "power", "automate"],
  blog: ["writing", "articles", "dev.to", "proxy", "duckdb", "system", "design"],
  tools: ["json", "curl", "api", "jwt", "base64", "slo", "typescript"],
  experience: ["career", "techcarrot", "tpconnects", "candour", "light", "bulbs", "years", "resume"]
};

function tokenize(text: string): string[] {
  const raw = text
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff+#.-]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
  return raw;
}

function expandQueryTokens(tokens: string[]): string[] {
  const expanded = new Set(tokens);
  for (const t of tokens) {
    const synonyms = CONCEPT_EXPANSIONS[t];
    if (synonyms) {
      for (const s of synonyms) expanded.add(s);
    }
  }
  return [...expanded];
}

function toTrigrams(text: string): Map<string, number> {
  const normalized = ` ${text.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g, " ").trim()} `;
  const map = new Map<string, number>();
  for (let i = 0; i < normalized.length - 2; i += 1) {
    const tri = normalized.slice(i, i + 3);
    map.set(tri, (map.get(tri) ?? 0) + 1);
  }
  return map;
}

function cosineSimilarity(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (const v of a.values()) magA += v * v;
  for (const v of b.values()) magB += v * v;
  if (magA === 0 || magB === 0) return 0;
  for (const [k, v] of a.entries()) {
    const bv = b.get(k);
    if (bv) dot += v * bv;
  }
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function buildKnowledgeCorpus(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [];

  // 1. Personal profile, bio, philosophy & contact
  chunks.push({
    id: "profile-overview",
    title: "About Sanu Khan",
    route: "/about",
    category: "Profile",
    text: `Sanu Khan is a Senior Solutions Architect, Technical Lead, and Open-Source Creator based in ${PERSON.location.en} with 13+ years of experience and 100+ software solutions delivered. Engineering philosophy: "${PERSON.philosophy.en}". Education: ${PERSON.education.degree.en}, ${PERSON.education.institution.en}. Creator of ZaakiyJS and ZaakiyVerse.`,
    keywords: ["sanu", "khan", "dubai", "uae", "architect", "tech", "lead", "philosophy", "education", "kerala"]
  });

  chunks.push({
    id: "contact-collaboration",
    title: "Contact & Collaboration",
    route: "/contact",
    category: "Contact",
    text: `Contact Sanu Khan via email at ${PERSON.email}, phone/WhatsApp at ${PERSON.phoneDisplay} (${PERSON.whatsappUrl}), GitHub (github.com/sanukhandev), LinkedIn (linkedin.com/in/sanu-khan-dev), or DEV Community (dev.to/sanukhandev). Collaboration areas: ${COLLABORATION_AREAS.map((c) => c.en).join("; ")}.`,
    keywords: ["contact", "email", "phone", "whatsapp", "hire", "consulting", "dubai", "hello@sanukhan.dev"]
  });

  // 2. Expertise & Skills
  chunks.push({
    id: "skills-overview",
    title: "Technical Expertise & Stack",
    route: "/about",
    category: "Skills",
    text: `${EXPERTISE_PILLARS.map((p) => `${p.title.en}: ${p.description.en}`).join(" ")} Technologies: ${SKILL_GROUPS.map((g) => `${g.title.en} (${g.items.join(", ")})`).join("; ")}.`,
    keywords: SKILL_GROUPS.flatMap((g) => g.items.map((i) => i.toLowerCase()))
  });

  // 3. Experience timeline
  for (const exp of EXPERIENCE) {
    chunks.push({
      id: `exp-${exp.id}`,
      title: `${exp.role.en} — ${exp.company}`,
      route: "/about",
      category: "Experience",
      text: `${exp.role.en} at ${exp.company} (${exp.location.en}, ${exp.period.en}). ${exp.summary.en} Highlights: ${exp.highlights.en.join(" ")}`,
      keywords: [exp.company.toLowerCase(), ...tokenize(exp.role.en)]
    });
  }

  // 4. Case studies (8 featured + 4 preserved legacy)
  for (const cs of [...CASE_STUDIES, ...LEGACY_EXTRA_CASE_STUDIES]) {
    const route = cs.featured ? `/work/${cs.slug}` : `/projects/${cs.slug}`;
    chunks.push({
      id: `cs-${cs.slug}`,
      title: `${cs.title.en} — ${cs.subtitle.en}`,
      route,
      category: "Case Study",
      text: `${cs.title.en} (${cs.status}): ${cs.overview.en} Problem: ${cs.businessProblem.en} Architecture: ${cs.architectureSummary.en} Stack: ${cs.techStack.join(", ")}. Status: ${cs.statusNote.en}${cs.personalNote ? ` Note: ${cs.personalNote.en}` : ""}`,
      keywords: [cs.slug, ...cs.techStack.map((t) => t.toLowerCase())]
    });
  }

  // 5. Project Archive
  for (const cat of PROJECT_ARCHIVE) {
    chunks.push({
      id: `arch-${cat.id}`,
      title: `Projects: ${cat.title.en}`,
      route: "/work",
      category: "Project Archive",
      text: `${cat.title.en}: ${cat.description.en} Projects include ${cat.items.map((i) => `${i.name.en} (${i.status}) — ${i.description.en}`).join(" ")}`,
      keywords: tokenize(cat.title.en)
    });
  }

  // 6. Services, Industries, Knowledge & ZaakiyJS Authority Pages
  for (const page of AUTHORITY_PAGES) {
    chunks.push({
      id: `auth-${page.slug}`,
      title: page.title,
      route: page.slug,
      category: page.section,
      text: `${page.title}: ${page.subtitle} ${page.summary} Approach: ${page.approachPoints.join(" ")}`,
      keywords: tokenize(`${page.title} ${page.primaryTopic}`)
    });
  }

  // 7. FAQs
  for (let i = 0; i < FAQ_ITEMS.length; i += 1) {
    const item = FAQ_ITEMS[i]!;
    chunks.push({
      id: `faq-${i}`,
      title: item.q,
      route: "/faq",
      category: "FAQ",
      text: `Q: ${item.q} A: ${item.a}`,
      keywords: tokenize(item.q)
    });
  }

  // 8. Blog Articles
  for (const post of ALL_BLOG_ARTICLES) {
    chunks.push({
      id: `blog-${post.slug}`,
      title: post.title,
      route: `/blog/${post.slug}`,
      category: "Blog",
      text: `Article "${post.title}": ${post.description} Key takeaways: ${post.keyTakeaways.join(" ")}`,
      keywords: post.tags.map((t) => t.toLowerCase())
    });
  }

  // 9. Developer Tools
  chunks.push({
    id: "dev-tools-index",
    title: "Free Privacy-First Developer Tools",
    route: "/tools",
    category: "Tools",
    text: `Sanu Khan provides free 100% client-side developer tools: ${DEVELOPER_TOOLS.map((t) => `${t.name} (/tools/${t.slug}) — ${t.shortDescription}`).join(" ")}`,
    keywords: ["tools", "json", "curl", "api", "jwt", "base64", "typescript", "slo"]
  });

  return chunks;
}

interface IndexedChunk {
  chunk: KnowledgeChunk;
  tokens: string[];
  titleTokens: Set<string>;
  tf: Map<string, number>;
  trigrams: Map<string, number>;
}

let cachedIndex: {
  docs: IndexedChunk[];
  idf: Map<string, number>;
  avgDocLen: number;
} | null = null;

function getIndex() {
  if (cachedIndex) return cachedIndex;

  const chunks = buildKnowledgeCorpus();
  const docs: IndexedChunk[] = chunks.map((chunk) => {
    const tokens = tokenize(`${chunk.title} ${chunk.text} ${chunk.keywords.join(" ")}`);
    const titleTokens = new Set(tokenize(`${chunk.title} ${chunk.keywords.join(" ")}`));
    const tf = new Map<string, number>();
    for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
    const trigrams = toTrigrams(`${chunk.title} ${chunk.text.slice(0, 320)}`);
    return { chunk, tokens, titleTokens, tf, trigrams };
  });

  const df = new Map<string, number>();
  let totalLen = 0;
  for (const doc of docs) {
    totalLen += doc.tokens.length;
    for (const term of doc.tf.keys()) {
      df.set(term, (df.get(term) ?? 0) + 1);
    }
  }

  const N = docs.length;
  const idf = new Map<string, number>();
  for (const [term, count] of df.entries()) {
    idf.set(term, Math.log((N - count + 0.5) / (count + 0.5) + 1));
  }

  cachedIndex = { docs, idf, avgDocLen: totalLen / Math.max(1, N) };
  return cachedIndex;
}

/**
 * Hybrid retrieval combining BM25 lexical scoring + trigram/concept cosine similarity
 * fused via Reciprocal Rank Fusion (RRF). Runs in <5ms completely in-memory.
 */
export function hybridRetrieve(query: string, topK = 5): RetrievalHit[] {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const { docs, idf, avgDocLen } = getIndex();
  const baseTokens = tokenize(trimmed);
  const expandedTokens = expandQueryTokens(baseTokens);
  const queryTrigrams = toTrigrams(`${trimmed} ${expandedTokens.join(" ")}`);

  const k1 = 1.5;
  const b = 0.75;

  const scored = docs.map((doc) => {
    // 1. BM25 lexical score (with 1.8x boost for title/keyword matches)
    let bm25 = 0;
    const dl = doc.tokens.length || 1;
    for (const term of expandedTokens) {
      const freq = doc.tf.get(term) ?? 0;
      if (freq === 0) continue;
      const termIdf = idf.get(term) ?? 0.5;
      const weight = baseTokens.includes(term) ? 1.0 : 0.45;
      const titleBoost = doc.titleTokens.has(term) ? 1.8 : 1.0;
      const num = freq * (k1 + 1);
      const den = freq + k1 * (1 - b + b * (dl / avgDocLen));
      bm25 += weight * titleBoost * termIdf * (num / den);
    }

    // 2. Semantic / character n-gram + concept cosine similarity
    const semantic = cosineSimilarity(queryTrigrams, doc.trigrams);

    return { chunk: doc.chunk, bm25, semantic };
  });

  // Reciprocal Rank Fusion (RRF, k = 60)
  const byBm25 = [...scored].sort((a, b) => b.bm25 - a.bm25);
  const bySemantic = [...scored].sort((a, b) => b.semantic - a.semantic);

  const bm25Rank = new Map<string, number>();
  byBm25.forEach((item, idx) => bm25Rank.set(item.chunk.id, idx + 1));

  const semRank = new Map<string, number>();
  bySemantic.forEach((item, idx) => semRank.set(item.chunk.id, idx + 1));

  const RRF_K = 60;
  const fused: RetrievalHit[] = scored
    .map((item) => {
      const rBm25 = bm25Rank.get(item.chunk.id) ?? 999;
      const rSem = semRank.get(item.chunk.id) ?? 999;
      const rrf =
        (item.bm25 > 0 ? 1 / (RRF_K + rBm25) : 0) * 1.2 +
        (item.semantic > 0.04 ? 1 / (RRF_K + rSem) : 0);
      return {
        chunk: item.chunk,
        score: rrf,
        bm25Score: item.bm25,
        semanticScore: item.semantic
      };
    })
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score);

  return fused.slice(0, topK);
}

/**
 * Clean, natural grounded fallback answer when GEMINI_API_KEY is not configured in local dev.
 */
export function buildGroundedFallbackReply(query: string, hits: RetrievalHit[], locale: "en" | "ar"): string {
  if (hits.length === 0) {
    return locale === "ar"
      ? "لا أملك تفاصيل موثّقة حول هذا الموضوع في الموقع حالياً. يمكنك سؤالي عن خبرة سانو خان، أو ZaakiyJS، أو تكاملات الأنظمة المؤسسية، أو التواصل مباشرة عبر hello@sanukhan.dev."
      : "I don't have verified details on that specific topic in the portfolio. Feel free to ask about Sanu's experience, ZaakiyJS, enterprise integrations, AI/RAG work, or reach out directly at hello@sanukhan.dev.";
  }

  const primary = hits[0]!.chunk;
  const secondary = hits[1]?.chunk;
  const excerpt = primary.text.length > 290 ? `${primary.text.slice(0, 287).trim()}...` : primary.text;

  if (locale === "ar") {
    return `${primary.title}: ${excerpt}${secondary ? ` كما يمكنك استكشاف "${secondary.title}" لمزيد من التفاصيل.` : ""}`;
  }
  return `${excerpt}${secondary && secondary.route !== primary.route ? ` You can also check out ${secondary.title} for more context.` : ""}`;
}
