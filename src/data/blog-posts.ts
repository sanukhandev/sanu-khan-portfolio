import { DEV_ARTICLES } from "./content-feeds";

export interface BlogArticleRecord {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  tags: string[];
  canonicalExternalUrl: string | null;
  source: "original" | "dev";
  keyTakeaways: string[];
  sections: { heading: string; body: string[]; code?: string }[];
  relatedLinks: { label: string; href: string }[];
}

function extractDevSlug(url: string): string {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? "";
}

/**
 * Rich editorial enhancements for high-impression legacy landing pages and original P1 authority guides.
 * Preserves exact legacy slugs while elevating CTR, technical depth, and internal linking.
 */
const ENHANCED_ARTICLES: Record<string, Partial<BlogArticleRecord>> = {
  "unmasking-javascript-proxies-the-secret-agents-of-your-objects-4eac": {
    title: "JavaScript Proxy: Practical Examples for Validation and Logging",
    seoTitle: "JavaScript Proxy: Practical Examples for Validation and Logging | Sanu Khan",
    description:
      "Learn JavaScript Proxy with a runnable get/set example. Validate writes, log property reads, and see why Reflect preserves normal getter behavior.",
    updatedAt: "2026-12-16",
    keyTakeaways: [
      "A JavaScript Proxy wraps a target object and intercepts fundamental operations (property reads, writes, `in` checks, function calls) via handler traps.",
      "Use `Reflect` when forwarding Proxy traps (`Reflect.get`, `Reflect.set`) to preserve `this` receiver semantics and prototype inheritance.",
      "Proxy-based reactivity (e.g., Vue 3) tracks deep property reads at runtime, whereas compiler-first signals (like ZaakiyJS) track explicit `.value` reads with lower indirection."
    ],
    sections: [
      {
        heading: "What is a JavaScript Proxy?",
        body: [
          "A JavaScript Proxy intercepts operations on an object or function. Try the example below in Node.js or your browser console: the get trap logs reads, the set trap rejects an invalid timeout, and Reflect forwards ordinary reads and writes.",
          "Unlike `Object.defineProperty`, which must be attached to each known key ahead of time, a Proxy intercepts dynamically added properties, array index writes, and `delete` operations automatically."
        ],
        code: `const config = { timeoutMs: 3000, retries: 2 };

const validatedConfig = new Proxy(config, {
  get(target, prop, receiver) {
    console.log("Read:", String(prop));
    return Reflect.get(target, prop, receiver);
  },
  set(target, prop, value, receiver) {
    if (prop === "timeoutMs" && (!Number.isFinite(value) || value <= 0)) {
      throw new TypeError("timeoutMs must be a positive number");
    }
    return Reflect.set(target, prop, value, receiver);
  }
});

validatedConfig.timeoutMs = 5000;
console.log(validatedConfig.timeoutMs); // Read: timeoutMs, then 5000
try {
  validatedConfig.timeoutMs = -1;
} catch (error) {
  console.log(error.message); // timeoutMs must be a positive number
}
console.log(config.timeoutMs); // 5000: the invalid write never reached the target
`
      },
      {
        heading: "Why Reflect matters inside Proxy traps",
        body: [
          "A common production bug is writing `target[prop]` directly inside a `get` trap. If the target has a getter that reads `this.otherProp`, bypassing `Reflect.get(target, prop, receiver)` causes `this` to bind to the raw `target` instead of the Proxy — silently skipping reactivity or validation on nested reads."
        ]
      },
      {
        heading: "Proxy reactivity vs fine-grained signals",
        body: [
          "Proxies power automatic deep reactivity in frameworks like Vue 3, letting developers mutate plain-looking objects. The trade-off is runtime proxy identity overhead (`proxy !== rawTarget`), subtle issues with private class fields (`#field`) and built-ins (`Map`/`Date`), and harder static analysis.",
          "When designing ZaakiyJS, I chose explicit fine-grained signals (`signal()` / `computed()`) paired with a compiler IR so dependencies are statically inspectable and plain snapshot objects stay free of proxy traps during SSR hydration."
        ]
      }
    ],
    relatedLinks: [
      { label: "JavaScript Knowledge Hub", href: "/knowledge/javascript" },
      { label: "ZaakiyJS Compiler Architecture", href: "/open-source/zaakiyjs/architecture" },
      { label: "Building a JavaScript Framework From Scratch", href: "/blog/building-a-javascript-framework-from-scratch" }
    ]
  },
  "duckdb-the-sqlite-of-analytics-you-didnt-know-you-needed-579m": {
    seoTitle: "DuckDB vs SQLite: When to Use In-Process Columnar Analytics | Sanu Khan",
    description:
      "Practical comparison of DuckDB vs SQLite: columnar OLAP vs row-oriented OLTP, querying Parquet/CSV directly in-process, and when DuckDB eliminates heavy warehouse pipelines.",
    updatedAt: "2026-12-16",
    keyTakeaways: [
      "SQLite excels at row-oriented OLTP (point lookups, transactional writes), while DuckDB is purpose-built for columnar OLAP aggregations and scans.",
      "DuckDB queries Parquet, CSV, and JSON files directly without an ETL server or separate database daemon."
    ],
    relatedLinks: [
      { label: "Backend Engineering Knowledge Hub", href: "/knowledge/backend-engineering" },
      { label: "System Design Knowledge Hub", href: "/knowledge/system-design" }
    ]
  }
};

export const ORIGINAL_ARTICLES: BlogArticleRecord[] = [
  {
    slug: "javascript-algorithms",
    title: "JavaScript Algorithms for Production Engineering",
    seoTitle: "JavaScript Algorithms & Big O Patterns for Production | Sanu Khan",
    description:
      "Practical algorithmic patterns in JavaScript: sliding window, custom merge sort for nested objects, Big O trade-offs, and eliminating hidden O(n²) bottlenecks.",
    publishedAt: "2025-06-18",
    updatedAt: "2026-12-16",
    readingTimeMinutes: 6,
    tags: ["javascript", "algorithms", "dsa", "performance"],
    canonicalExternalUrl: null,
    source: "original",
    keyTakeaways: [
      "Most frontend and API latency spikes come from accidental O(n²) loops (`Array.find` inside `.map` or repeated `.includes` scans).",
      "Indexing lookup tables with `Map`/`Set` and using sliding-window scans turns quadratic bottlenecks into predictable linear O(n) passes."
    ],
    sections: [
      {
        heading: "Eliminating hidden O(n²) scans with Map/Set",
        body: [
          "In enterprise UIs and Node.js integration pipelines, joining two arrays of 10,000 SKUs with nested `.find()` performs up to 100 million comparisons. Pre-indexing the secondary list into a `Map` reduces the join to O(n + m)."
        ],
        code: `function attachPricing(products, priceRows) {
  const priceBySku = new Map(priceRows.map((p) => [p.sku, p.amount]));
  return products.map((item) => ({
    ...item,
    price: priceBySku.get(item.sku) ?? null
  }));
}`
      },
      {
        heading: "Sliding window for rate limits & rolling metrics",
        body: [
          "Sliding-window algorithms let you compute rolling sums, moving averages, or per-IP API rate limits in O(n) time without re-scanning every element in the window."
        ]
      }
    ],
    relatedLinks: [
      { label: "JavaScript Knowledge Hub", href: "/knowledge/javascript" },
      { label: "Unmasking JavaScript Proxies", href: "/blog/unmasking-javascript-proxies-the-secret-agents-of-your-objects-4eac" }
    ]
  },
  {
    slug: "nodejs-api-best-practices",
    title: "Node.js API Best Practices for Enterprise Systems",
    seoTitle: "Node.js API Best Practices — Contracts, Idempotency & Observability | Sanu Khan",
    description:
      "Production Node.js & TypeScript API architecture: contract-first validation, idempotency keys, structured errors, timeouts, and observability.",
    publishedAt: "2025-07-01",
    updatedAt: "2026-12-16",
    readingTimeMinutes: 7,
    tags: ["nodejs", "typescript", "api", "architecture"],
    canonicalExternalUrl: null,
    source: "original",
    keyTakeaways: [
      "Validate every external payload at the API boundary and reject malformed requests fast with consistent error envelopes.",
      "Protect non-idempotent writes (orders, leads, payments) with explicit idempotency keys and never blindly retry after an ambiguous upstream timeout.",
      "Attach correlation IDs to every request and propagate AbortSignals to downstream HTTP/DB calls."
    ],
    sections: [
      {
        heading: "Contract-first boundaries & strict validation",
        body: [
          "TypeScript types disappear at runtime. Every public endpoint should validate incoming bodies, query params, and headers against an explicit schema before business logic executes."
        ]
      },
      {
        heading: "Idempotency & safe failure recovery",
        body: [
          "When a downstream CRM or commerce API times out, the request may have already succeeded on the remote server. Store an idempotency key and transaction state before calling the external service, and verify remote state before retrying."
        ]
      }
    ],
    relatedLinks: [
      { label: "Node.js Developer UAE", href: "/nodejs-developer-uae" },
      { label: "REST API Client Tool", href: "/tools/api-client-tool" },
      { label: "Backend Engineering Hub", href: "/knowledge/backend-engineering" }
    ]
  },
  {
    slug: "enterprise-api-integration-architecture",
    title: "Enterprise API Integration Architecture: SAP, PIM, Commerce & Events",
    seoTitle: "Enterprise API Integration Architecture Guide — Events & Canonical Contracts | Sanu Khan",
    description:
      "How to architect resilient enterprise integrations across SAP, PIM, Shopify, Kibo, and OMS using canonical schemas, Event Hubs/Kafka, and idempotent consumers.",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    readingTimeMinutes: 8,
    tags: ["architecture", "api", "integration", "systemdesign"],
    canonicalExternalUrl: null,
    source: "original",
    keyTakeaways: [
      "Replace N×M point-to-point scripts with canonical domain events (ProductUpdated, PriceChanged, InventoryAdjusted, OrderPlaced).",
      "Decouple upstream ERP/PIM writes from downstream storefront rate limits using Azure Event Hubs, Kafka, or RabbitMQ.",
      "Persist sync state and correlation IDs so operations teams can reconcile drift without guesswork."
    ],
    sections: [
      {
        heading: "Why canonical contracts prevent integration sprawl",
        body: [
          "When every storefront adapter parses raw SAP IDocs or vendor-specific PIM schemas directly, a single upstream field change breaks every channel simultaneously. Introducing a small, versioned canonical event contract isolates upstream changes to one translator."
        ]
      },
      {
        heading: "Handling out-of-order events and rate limits",
        body: [
          "Storefront APIs enforce strict burst quotas. Consumers should batch or throttle channel writes, compare event timestamps/versions before overwriting newer state, and route poison payloads to dead-letter queues with alerting."
        ]
      }
    ],
    relatedLinks: [
      { label: "API Integration Services", href: "/api-integration-services" },
      { label: "Enterprise Retail Integration Case Study", href: "/projects/enterprise-retail-integration" },
      { label: "Enterprise Integration Knowledge Hub", href: "/knowledge/enterprise-integration" }
    ]
  },
  {
    slug: "production-ready-rag-architecture",
    title: "Production-Ready RAG Architecture: Hybrid Retrieval, Permissions & Governance",
    seoTitle: "Production-Ready RAG Architecture — Hybrid Search & Multi-Tenant Safety | Sanu Khan",
    description:
      "Architecting production RAG systems with PostgreSQL + pgvector hybrid search, metadata filtering, tenant isolation, source grounding, and policy-gated actions.",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    readingTimeMinutes: 8,
    tags: ["rag", "ai", "architecture", "database"],
    canonicalExternalUrl: null,
    source: "original",
    keyTakeaways: [
      "Combine dense vector search with keyword/BM25 and metadata filters so exact policy IDs and SKU codes are never missed.",
      "Enforce tenant and RBAC filtering inside the database query before chunks ever reach the LLM prompt.",
      "Keep retrieval (read-only Q&A) strictly separated from workflow execution (schema-validated, human-approved actions)."
    ],
    sections: [
      {
        heading: "Keeping permissions and vectors in one boundary",
        body: [
          "Storing tenant metadata and document ACLs alongside pgvector embeddings in PostgreSQL prevents permission drift between your application database and an external vector store."
        ]
      },
      {
        heading: "Grounded answers vs controlled actions",
        body: [
          "When an assistant needs to create a ticket or update a CRM record, the LLM should emit a structured intent proposal. Deterministic server code validates business rules, requests human approval, and invokes an audited n8n or API workflow."
        ]
      }
    ],
    relatedLinks: [
      { label: "RAG Development Service", href: "/services/rag-development" },
      { label: "Hybrid RAG Platform Case Study", href: "/work/hybrid-rag-agentic-platform" },
      { label: "AI Knowledge Hub", href: "/knowledge/artificial-intelligence" }
    ]
  },
  {
    slug: "building-a-javascript-framework-from-scratch",
    title: "Building a Compiler-First JavaScript Framework From Scratch (ZaakiyJS)",
    seoTitle: "Building a JavaScript Framework From Scratch — Compiler, Signals & DOM | Sanu Khan",
    description:
      "Engineering lessons from building ZaakiyJS: TSX AST analysis, versioned IR, fine-grained signals, synchronous ownership, compile-time URL safety, and SSR.",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    readingTimeMinutes: 9,
    tags: ["javascript", "typescript", "compiler", "opensource"],
    canonicalExternalUrl: null,
    source: "original",
    keyTakeaways: [
      "A compiler-first framework moves template/binding analysis to build time so the browser only executes minimal, targeted DOM mutations.",
      "Explicit synchronous ownership (`createOwner`, `onCleanup`) solves effect leaks far more reliably than implicit garbage collection.",
      "Dogfooding the framework on real production websites (like sanukhan.dev and zaakiyJs-home) exposes ergonomic and compiler edge cases immediately."
    ],
    sections: [
      {
        heading: "Why build a framework in 2026?",
        body: [
          "Building ZaakiyJS was never about chasing hype. It was about understanding every link in the chain — AST parsing, IR lowering, reactive graph scheduling, CSS token compilation, SSR hydration envelopes, and compile-time security diagnostics."
        ]
      },
      {
        heading: "Real lessons from dogfooding on sanukhan.dev",
        body: [
          "Compiling this portfolio with ZaakiyJS validated strict compile-time rules like ZC1005 (safe static URL verification), keyed list accessors, and `@zaakiyjs/seo` sitemap/JSON-LD generation in a real multi-route bilingual site."
        ]
      }
    ],
    relatedLinks: [
      { label: "ZaakiyJS Open-Source Hub", href: "/open-source/zaakiyjs" },
      { label: "ZaakiyJS Compiler Architecture", href: "/open-source/zaakiyjs/architecture" },
      { label: "ZaakiyJS Case Study", href: "/work/zaakiyjs" }
    ]
  }
];

export const ALL_BLOG_ARTICLES: BlogArticleRecord[] = [
  ...ORIGINAL_ARTICLES,
  ...DEV_ARTICLES.map((item) => {
    const slug = extractDevSlug(item.url);
    const enhancement = ENHANCED_ARTICLES[slug];
    return {
      slug,
      title: enhancement?.title ?? item.title,
      seoTitle: enhancement?.seoTitle ?? `${item.title} | Sanu Khan`,
      description: enhancement?.description ?? item.description,
      publishedAt: item.publishedAt.slice(0, 10) || "2026-10-22",
      updatedAt: enhancement?.updatedAt ?? (item.publishedAt.slice(0, 10) || "2026-10-22"),
      readingTimeMinutes: item.readingTimeMinutes,
      tags: item.tags,
      canonicalExternalUrl: item.url,
      source: "dev" as const,
      keyTakeaways: enhancement?.keyTakeaways ?? [
        item.description,
        "Originally published on DEV Community by Sanu Khan."
      ],
      sections: enhancement?.sections ?? [
        {
          heading: "Article Overview",
          body: [
            item.description,
            "This technical note was originally published on DEV Community. Read the complete article with full code listings and community discussion on DEV Community using the canonical link below."
          ]
        }
      ],
      relatedLinks: enhancement?.relatedLinks ?? [
        { label: "All Technical Writing", href: "/blog" },
        { label: "Knowledge Hubs", href: "/knowledge" },
        { label: "Engineering Case Studies", href: "/projects" }
      ]
    };
  })
];

export function getDevDiscussionId(article: BlogArticleRecord): number | undefined {
  return DEV_ARTICLES.find((item) => item.url === article.canonicalExternalUrl)?.id;
}

export function getBlogArticleBySlug(slug: string): BlogArticleRecord | undefined {
  return ALL_BLOG_ARTICLES.find((a) => a.slug === slug);
}
