const PROJECT_ARCHIVE = [
  {
    id: "enterprise-commerce",
    title: { en: "Enterprise & Commerce", ar: "المؤسسات والتجارة الإلكترونية" },
    description: {
      en: "High-volume retail integrations, loyalty platforms, omnichannel fulfilment and headless marketplaces.",
      ar: "تكاملات التجزئة عالية الحجم، ومنصات الولاء، وتنفيذ الطلبات متعدد القنوات، والأسواق اللامركزية."
    },
    items: [
      {
        id: "blue-rewards-b2b",
        name: { en: "Blue Rewards B2B Platform", ar: "منصة Blue Rewards B2B" },
        description: {
          en: "Complex B2B partner onboarding and validation modules built on the MERN stack.",
          ar: "وحدات متقدمة لانضمام الشركاء والتحقق من البيانات ضمن منصة Blue Rewards."
        },
        status: "Delivered",
        stack: ["MongoDB", "Express", "React", "Node.js"]
      },
      {
        id: "enterprise-oms",
        name: { en: "Enterprise Order Management & Fulfilment", ar: "إدارة وتنفيذ الطلبات المؤسسية" },
        description: {
          en: "Post-sales order routing and fulfilment orchestration across retail channels.",
          ar: "توجيه وتنفيذ طلبات ما بعد البيع عبر قنوات التجزئة المتعددة."
        },
        status: "Delivered",
        stack: ["Node.js", "Azure Functions", "Event Hubs"],
        caseStudySlug: "enterprise-retail-integration"
      },
      {
        id: "sap-pim-commerce",
        name: { en: "SAP–PIM, PIM–Shopify & PIM–Kibo Integrations", ar: "تكاملات SAP–PIM و PIM–Shopify و PIM–Kibo" },
        description: {
          en: "Event-driven product, pricing and inventory synchronisation microservices.",
          ar: "خدمات مصغرة موجهة بالأحداث لمزامنة المنتجات والأسعار والمخزون."
        },
        status: "Delivered",
        stack: ["SAP", "PIM", "Shopify", "Kibo", "Kafka", "Cosmos DB"],
        caseStudySlug: "enterprise-retail-integration"
      },
      {
        id: "airport-commerce",
        name: { en: "Airport Commerce Platform", ar: "منصة تجارة المطارات" },
        description: {
          en: "Headless multi-vendor commerce unifying airport retail pickup with lounges, shuttles and fleet bookings.",
          ar: "منصة تجارة متعددة البائعين توحّد تسوق المطارات مع حجز الصالات والنقل."
        },
        status: "In development",
        stack: ["Next.js", "WordPress", "WooCommerce", "Angular", "REST APIs"],
        caseStudySlug: "airport-commerce-platform"
      },
      {
        id: "agentic-woo",
        name: { en: "Agentic WooCommerce Shopping Experience", ar: "تجربة تسوق WooCommerce وكيلة بالذكاء الاصطناعي" },
        description: {
          en: "Conversational shopping assistant exploring guided product discovery and checkout flows over WooCommerce.",
          ar: "مساعد تسوق تفاعلي يستكشف البحث الموجّه عن المنتجات وتدفقات الشراء فوق WooCommerce."
        },
        status: "Technical experiment",
        stack: ["TypeScript", "WooCommerce", "AI Agents"]
      },
      {
        id: "shopify-pwa-trading",
        name: { en: "Shopify/PWA Commerce, Multi-Vendor, Trading & Food Delivery", ar: "متاجر Shopify/PWA وأنظمة التجارة والتوصيل" },
        description: {
          en: "Delivered commerce storefronts, trading & retail management systems (Spring Boot) and food delivery platforms.",
          ar: "متاجر إلكترونية متعددة القنوات وأنظمة إدارة تجزئة وتجارة وتطبيقات توصيل."
        },
        status: "Delivered",
        stack: ["Shopify", "PWA", "Spring Boot", "WooCommerce", "Node.js"]
      }
    ]
  },
  {
    id: "ai-automation-research",
    title: { en: "AI, Automation & Research", ar: "الذكاء الاصطناعي والأتمتة والبحث" },
    description: {
      en: "Operational intelligence research, hybrid retrieval, agentic workflows and controlled business automation.",
      ar: "أبحاث الذكاء التشغيلي، والاسترجاع الهجين، وتدفقات العمل الوكيلة، والأتمتة المؤسسية المنضبطة."
    },
    items: [
      {
        id: "zaakiyverse-archive",
        name: { en: "ZaakiyVerse (Zaakiy V3RSE)", ar: "ZaakiyVerse (Zaakiy V3RSE)" },
        description: {
          en: "R&D initiative exploring agentic operational intelligence, event correlation and human-in-the-loop decisions.",
          ar: "مبادرة بحث وتطوير لاستكشاف الذكاء التشغيلي الوكيل وربط أحداث الأعمال."
        },
        status: "Research & Development",
        stack: ["Operational Intelligence", "Agentic AI", "Event Correlation"],
        caseStudySlug: "zaakiyverse"
      },
      {
        id: "hybrid-rag-archive",
        name: { en: "Hybrid RAG & Agentic Workflow Platform", ar: "منصة RAG الهجين وتدفقات العمل الوكيلة" },
        description: {
          en: "Multi-tenant grounded retrieval paired with policy-checked n8n workflow execution.",
          ar: "استرجاع معرفي متعدد المستأجرين مقترن بتنفيذ تدفقات n8n محكومة بالسياسات."
        },
        status: "In development",
        stack: ["Node.js", "PostgreSQL", "pgvector", "Redis", "n8n"],
        caseStudySlug: "hybrid-rag-agentic-platform"
      },
      {
        id: "agentic-service-assistant-archive",
        name: { en: "Agentic Business Service Assistant", ar: "مساعد خدمات الأعمال الوكيل" },
        description: {
          en: "Conversational enquiry and CRM transaction assistant with explicit approval gates and idempotency.",
          ar: "مساعد محادثة لجمع المتطلبات وتنفيذ معاملات CRM بضوابط موافقة واضحة."
        },
        status: "In development",
        stack: ["TypeScript", "Fastify", "PostgreSQL", "Redis", "CRM APIs"],
        caseStudySlug: "agentic-business-service-assistant",
        publicUrl: "https://github.com/sanukhandev/ai-service-agent"
      },
      {
        id: "python-automation-chatbots",
        name: { en: "AI Chatbot Platforms & Python Process Automation", ar: "منصات المحادثة الذكية وأتمتة العمليات ببايثون" },
        description: {
          en: "Custom operational scripts, analytics helpers and automated business workflows built for SMEs and teams.",
          ar: "برامج أتمتة تشغيلية وأدوات تحليل وتدفقات عمل ذكية للشركات والفرق."
        },
        status: "Delivered",
        stack: ["Python", "n8n", "Node.js", "APIs"]
      }
    ]
  },
  {
    id: "aviation-automotive",
    title: { en: "Aviation & Automotive", ar: "الطيران والسيارات" },
    description: {
      en: "Airline NDC retailing, B2B ticketing marketplaces, used-car omnichannel systems and workshop management.",
      ar: "تجزئة الطيران NDC وأسواق التذاكر B2B ومنصات السيارات المستعملة وإدارة الورش."
    },
    items: [
      {
        id: "airline-ndc-marketplace",
        name: { en: "Airline Ticketing B2B Marketplace, NDC & Aggregator", ar: "سوق تذاكر الطيران B2B وإدارة محتوى NDC" },
        description: {
          en: "Airline distribution, B2B/B2C ticketing and NDC content management built with Node.js, React, Angular and Java microservices.",
          ar: "منصات توزيع وتجزئة الطيران وإدارة محتوى NDC باستخدام Node.js و React و Angular و Java."
        },
        status: "Delivered",
        stack: ["Node.js", "React", "Angular", "Java Spring Boot"]
      },
      {
        id: "amadeus-experiments",
        name: { en: "Amadeus API & Load-Testing Experiments", ar: "تجارب واجهة Amadeus واختبارات التحمل" },
        description: {
          en: "API integration prototypes and k6 load testing scripts for airline search and booking flows.",
          ar: "نماذج تكامل برمجي واختبارات تحمل بـ k6 لتدفقات البحث وحجز الطيران."
        },
        status: "Technical experiment",
        stack: ["JavaScript", "k6", "Amadeus API"],
        publicUrl: "https://github.com/sanukhandev/amadeus-loadtest-k6"
      },
      {
        id: "used-car-platform",
        name: { en: "Used-Car Centralisation Platform", ar: "منصة توحيد السيارات المستعملة" },
        description: {
          en: "Omnichannel used-car inventory and customer platform built on the MEAN stack.",
          ar: "منصة موحدة لإدارة وعرض مخزون السيارات المستعملة عبر قنوات متعددة."
        },
        status: "Delivered",
        stack: ["MongoDB", "Express", "Angular", "Node.js"]
      },
      {
        id: "garage-roadside-obc",
        name: { en: "Garage Management, Roadside Assistance & Vehicle OBC APIs", ar: "إدارة الورش والمساعدة على الطريق وواجهات المركبات" },
        description: {
          en: "Workshop operations (Angular/Spring), roadside assistance, spare-parts commerce, vehicle make/model utilities and onboard-system connector micro-APIs.",
          ar: "أنظمة إدارة الورش والمساعدة على الطريق وتجارة قطع الغيار وأدوات بيانات المركبات وواجهات ربط أنظمة السيارة."
        },
        status: "Delivered",
        stack: ["Angular", "Spring Boot", "Python", "WooCommerce", "Node.js"]
      }
    ]
  },
  {
    id: "erp-saas",
    title: { en: "ERP & SaaS", ar: "أنظمة تخطيط الموارد و SaaS" },
    description: {
      en: "Multi-tenant business platforms across real estate, HR, interior design, healthcare laboratories and operations.",
      ar: "منصات أعمال متعددة المستأجرين في العقارات والموارد البشرية والتصميم الداخلي والمختبرات الطبية."
    },
    items: [
      {
        id: "real-estate-erp-archive",
        name: { en: "AI-Ops Real Estate ERP", ar: "نظام ERP عقاري مدعوم بالعمليات الذكية" },
        description: {
          en: "Multi-branch property, unit, owner, tenant, agreement, accounting and maintenance ERP with evolving AI-Ops copilot.",
          ar: "نظام إدارة عقارات متعدد الفروع للعقود والمحاسبة والصيانة مع مساعد تشغيلي ذكي."
        },
        status: "In development",
        stack: ["Laravel 12", "Angular 21", "PostgreSQL/MySQL", "AI-Ops"],
        caseStudySlug: "ai-ops-real-estate-erp",
        publicUrl: "https://github.com/sanukhandev/bm-main"
      },
      {
        id: "multi-tenant-hra",
        name: { en: "Multi-Tenant HRA Management SaaS", ar: "منصة إدارة الموارد البشرية متعددة المستأجرين" },
        description: {
          en: "Configurable, tenant-isolated HR management platform built with MERN microservices.",
          ar: "منصة موارد بشرية قابلة للتخصيص ومعزولة لكل مستأجر باستخدام خدمات MERN المصغرة."
        },
        status: "Delivered",
        stack: ["MongoDB", "Node.js", "React", "NestJS", "Microservices"]
      },
      {
        id: "interior-design-erp",
        name: { en: "Interior Design ERP & Gantt Workflows", ar: "نظام ERP للتصميم الداخلي ومخططات Gantt" },
        description: {
          en: "Project scheduling, budget calculation and workforce operational intelligence for design agencies.",
          ar: "جدولة المشاريع وحساب الميزانيات والذكاء التشغيلي للقوى العاملة لمكاتب التصميم."
        },
        status: "Delivered",
        stack: ["TypeScript", "React", "Gantt Workflows"]
      },
      {
        id: "vertical-saas-suite",
        name: { en: "Medical Lab SaaS, LMS, Marble ERP, Accounting & Asset Management", ar: "أنظمة المختبرات الطبية والتعليم والمحاسبة والأصول" },
        description: {
          en: "Vertical software products delivered across healthcare labs, learning management, marble import/export ERP, Node.js invoicing and Android/React asset tracking.",
          ar: "حلول متخصصة للمختبرات الطبية وإدارة التعلّم واستيراد الرخام والمحاسبة وتتبع الأصول."
        },
        status: "Delivered",
        stack: ["Node.js", "React", "PHP", "MSSQL", "Android Java", "Python"]
      }
    ]
  },
  {
    id: "enterprise-productivity",
    title: { en: "Enterprise Productivity & Microsoft 365", ar: "إنتاجية المؤسسات و Microsoft 365" },
    description: {
      en: "SharePoint Framework intranets, recruitment synchronisation, approval automation and reporting.",
      ar: "بوابات SharePoint الداخلية ومزامنة التوظيف وأتمتة الموافقات والتقارير الموحدة."
    },
    items: [
      {
        id: "sharepoint-m365-archive",
        name: { en: "SharePoint Intranet, Zoho Recruit Sync & M365 Automation", ar: "بوابة SharePoint ومزامنة Zoho Recruit وأتمتة M365" },
        description: {
          en: "Custom SPFx web parts, delta-synced recruitment listings, Power Automate approvals and planned permission-aware document discovery.",
          ar: "مكونات SPFx مخصصة ومزامنة التوظيف وأتمتة الموافقات عبر Power Automate."
        },
        status: "Delivered",
        stack: ["SPFx", "SharePoint", "Microsoft Graph", "Power Automate", "TypeScript"],
        caseStudySlug: "digital-workplace-microsoft-365"
      },
      {
        id: "spfx-apps",
        name: { en: "Employee Referral Workflows, Snap & Share SPFx & Reporting", ar: "تدفقات الإحالة الوظيفية وتطبيقات SPFx والتقارير" },
        description: {
          en: "Internal workplace extensions, consolidated business reporting and SharePoint My Space discovery concepts.",
          ar: "إضافات بيئة العمل الداخلية والتقارير الموحدة ومفهوم استكشاف المستندات."
        },
        status: "Architecture concept",
        stack: ["SPFx", "React", "Microsoft 365", "Power Platform"]
      }
    ]
  },
  {
    id: "open-source-devtools",
    title: { en: "Open Source, Developer Tools & Experiments", ar: "المصادر المفتوحة وأدوات المطورين والتجارب" },
    description: {
      en: "Original framework engineering, developer plugins, deterministic context tools and public technical experiments.",
      ar: "هندسة أطر العمل وإضافات المطورين وأدوات السياق البرمجي والتجارب التقنية المفتوحة."
    },
    items: [
      {
        id: "zaakiyjs-archive",
        name: { en: "ZaakiyJS Framework, Docs & Antigravity Plugin", ar: "إطار العمل ZaakiyJS والتوثيق وإضافة Antigravity" },
        description: {
          en: "Compiler-first TypeScript/TSX framework with fine-grained signals, native DOM rendering, Vite plugin and AI-assisted design/dev tooling.",
          ar: "إطار عمل TypeScript/TSX يعتمد على المترجم والإشارات الدقيقة وتصيير DOM الأصلي."
        },
        status: "Open source",
        stack: ["TypeScript", "Compiler", "Signals", "Native DOM", "Vite"],
        caseStudySlug: "zaakiyjs",
        publicUrl: "https://github.com/sanukhandev/zaakiyjs"
      },
      {
        id: "plotcheck-archive",
        name: { en: "PlotCheck", ar: "PlotCheck" },
        description: {
          en: "Evidence-backed local repository analyzer that generates validated AGENTS.md and project context files for coding agents.",
          ar: "أداة تحليل مستودعات محلية تولّد ملفات سياق و AGENTS.md موثّقة بالأدلة لوكلاء البرمجة."
        },
        status: "In development",
        stack: ["TypeScript", "Node-API", "CLI"]
      },
      {
        id: "frame-theory-archive",
        name: { en: "Frame Theory Studio AI", ar: "Frame Theory Studio AI" },
        description: {
          en: "Offline-first desktop creative studio exploration for video, photo and color grading with structured, reversible AI edit plans.",
          ar: "استوديو إبداعي مكتبي يعمل دون اتصال لتحرير الفيديو والصور وتصحيح الألوان بخطط ذكاء اصطناعي قابلة للتراجع."
        },
        status: "In development",
        stack: ["C# / .NET", "Avalonia UI", "FFmpeg", "Gemini API"]
      },
      {
        id: "emirates-connect-bm-mobile",
        name: { en: "Emirates Connect & BM Mobile", ar: "Emirates Connect و BM Mobile" },
        description: {
          en: "Public multi-tier web/API experiments (TypeScript/PHP) and companion Dart/Flutter mobile client for property operations.",
          ar: "تجارب تطبيقات متعددة الطبقات وتطبيق هاتف مرافق لعمليات إدارة العقارات."
        },
        status: "Technical experiment",
        stack: ["TypeScript", "PHP", "Dart"],
        publicUrl: "https://github.com/sanukhandev/bm-mobile"
      },
      {
        id: "devtools-utilities",
        name: { en: "Azure Functions Plugin, Gantt Utilities, Cypress E2E & GraphQL", ar: "أدوات Azure Functions و Gantt و Cypress و GraphQL" },
        description: {
          en: "Public developer utilities, testing harnesses, data visualisation prototypes and engineering experiments.",
          ar: "أدوات مطورين واختبارات شاملة ونماذج تصور بيانات وتجارب برمجية مفتوحة."
        },
        status: "Technical experiment",
        stack: ["Kotlin", "TypeScript", "Cypress", "GraphQL", "Python"],
        publicUrl: "https://github.com/sanukhandev/cypress-e2e-testing"
      }
    ]
  }
];
const articles = /* @__PURE__ */ JSON.parse(`[{"id":5355230,"title":"Exactly-Once Data Ingestion: Why Durable Checkpoints Matter More Than Retries","description":"A practical design for replay-safe ingestion using atomic checkpoints, stable event identities, idempotent writes and crash recovery.","url":"https://dev.to/sanukhandev/exactly-once-data-ingestion-why-durable-checkpoints-matter-more-than-retries-8nj","coverImage":null,"publishedAt":"2026-12-24T06:03:21Z","readingTimeMinutes":6,"tags":["architecture","backend","database","systemdesign"]},{"id":5335131,"title":"AI Security Agents: Why Detection and Remediation Need Separate Trust Boundaries","description":"Design an AI-assisted incident response pipeline with independent evidence, scoped approvals, short-lived execution rights and safe recovery.","url":"https://dev.to/sanukhandev/ai-security-agents-why-detection-and-remediation-need-separate-trust-boundaries-3m9c","coverImage":null,"publishedAt":"2026-12-22T05:58:40Z","readingTimeMinutes":6,"tags":["agents","ai","cybersecurity","security"]},{"id":5319067,"title":"How to Benchmark a Coding Agent on Your Own Codebase","description":"A practical scorecard for testing coding agents on real changes, from browser acceptance to reviewer time and cost per accepted patch.","url":"https://dev.to/sanukhandev/how-to-benchmark-a-coding-agent-on-your-own-codebase-124c","coverImage":null,"publishedAt":"2026-12-20T12:12:14Z","readingTimeMinutes":4,"tags":["agents","ai","softwareengineering","testing"]},{"id":5282423,"title":"Introducing ZaakiyJS: A Compiler-First, Signal-Driven TypeScript Framework","description":"Why I built ZaakiyJS, how its compiler and native DOM reactivity work, and what its modular architecture, SSR, SEO, and developer tooling offer.","url":"https://dev.to/sanukhandev/introducing-zaakiyjs-a-compiler-first-signal-driven-typescript-framework-1oli","coverImage":null,"publishedAt":"2026-12-16T11:20:48Z","readingTimeMinutes":7,"tags":["frontend","javascript","showdev","typescript"]},{"id":4936397,"title":"Gemini 4 Carbon: AI Can Find, Exploit and Patch Vulnerabilities. Are We Ready?","description":"Google's Gemini 4 Carbon pushes agentic AI toward autonomous security engineering. Here's what architects should verify before giving agents production access.","url":"https://dev.to/sanukhandev/gemini-4-carbon-ai-can-find-exploit-and-patch-vulnerabilities-are-we-ready-28bi","coverImage":null,"publishedAt":"2026-10-28T18:46:27Z","readingTimeMinutes":3,"tags":["agents","ai","cybersecurity","google"]},{"id":4932261,"title":"25 Million Records Later: Why Your RAG Pipeline Still Isn't Production-Ready","description":"A practical architecture review of AWS's Ray-based RAG ingestion pipeline—and the reliability, security, and retrieval gates needed to operate RAG in production.","url":"https://dev.to/sanukhandev/25-million-records-later-why-your-rag-pipeline-still-isnt-production-ready-32al","coverImage":null,"publishedAt":"2026-10-28T05:39:33Z","readingTimeMinutes":6,"tags":["architecture","database","llm","rag"]},{"id":4921686,"title":"Automation in 2026: AI Agents Are Easy. Reliable Workflows Aren't.","description":"A workflow that runs is not the same thing as a system you can trust.   Imagine this.  A visitor...","url":"https://dev.to/sanukhandev/automation-in-2026-ai-agents-are-easy-reliable-workflows-arent-jf2","coverImage":null,"publishedAt":"2026-10-26T12:22:18Z","readingTimeMinutes":8,"tags":["agents","ai","automation","systemdesign"]},{"id":4896555,"title":"PHP2Shell: Your PHP App Can Be Hacked Before Your Code Runs","description":"Two critical PHP engine flaws (CVE-2026-109618 and CVE-2026-109619) enable unauthenticated RCE. See affected versions, how they work, and an emergency patch guide.","url":"https://dev.to/sanukhandev/php2shell-your-php-app-can-be-hacked-before-your-code-runs-50d","coverImage":null,"publishedAt":"2026-10-22T11:56:07Z","readingTimeMinutes":11,"tags":[]},{"id":4894304,"title":"Your Code Has a Pyramid Problem. Here's How to Fix It.","description":"Refactor nested JavaScript and TypeScript conditions with guard clauses, early returns, and a flatter happy path—without changing behavior.","url":"https://dev.to/sanukhandev/your-code-has-a-pyramid-problem-heres-how-to-fix-it-553g","coverImage":null,"publishedAt":"2026-10-22T06:19:52Z","readingTimeMinutes":3,"tags":["coding","programming","tutorial","typescript"]},{"id":4887214,"title":"RAG Explained: How AI Finds Answers in 600 Documents Without Retraining","description":"Understand retrieval-augmented generation from document chunking and embeddings to vector search, grounded prompts, citations, and production security.","url":"https://dev.to/sanukhandev/rag-explained-how-ai-finds-answers-in-600-documents-without-retraining-2f4n","coverImage":null,"publishedAt":"2026-10-21T05:58:00Z","readingTimeMinutes":5,"tags":["ai","llm","rag"]},{"id":4876476,"title":"Your Code Isn't Clean If Someone Has to Decode It","description":"Clean code isn't about clever syntax. Learn how intention-revealing names, readable TypeScript, and better code reviews reduce cognitive load and maintenance costs.","url":"https://dev.to/sanukhandev/your-code-isnt-clean-if-someone-has-to-decode-it-4dc8","coverImage":null,"publishedAt":"2026-10-19T08:23:16Z","readingTimeMinutes":4,"tags":["coding","javascript","programming","softwareengineering"]},{"id":4799481,"title":"52 Possibilities. 5 Cards. No Guessing. Here’s the Algorithm.","description":"I recently came across a card trick that initially looked like ordinary magic.  Five cards are...","url":"https://dev.to/sanukhandev/52-possibilities-5-cards-no-guessing-heres-the-algorithm-89c","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Frol6hncwh4g5n3j2o44b.png","publishedAt":"2026-10-05T05:45:00Z","readingTimeMinutes":8,"tags":["softwaredevelopment","algorithms","systemdesign","machinelearning"]},{"id":4761635,"title":"I Built an ERP in 25 Hours With AI — Vibe Coding Is Getting Serious","description":"TL;DR: In roughly 25 hours, I went from requirements and architecture to a working full-stack ERP...","url":"https://dev.to/sanukhandev/i-built-an-erp-in-25-hours-with-ai-vibe-coding-is-getting-serious-1e2k","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fbbs7k2iya13prvvcxinx.png","publishedAt":"2026-09-28T08:28:25Z","readingTimeMinutes":5,"tags":["ai","programming","webdev","productivity"]},{"id":4744658,"title":"Codex CLI 0.157.0 Broke on Windows — Here’s How I Got Back to Work [DO NOT UPDATE CODEX !! ]","description":"I updated Codex CLI expecting the usual experience:    codex        Enter fullscreen mode           ...","url":"https://dev.to/sanukhandev/codex-cli-01570-broke-on-windows-heres-how-i-got-back-to-work-do-not-update-codex--19gh","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fn7hxskcs8rhrg1tp7qj4.png","publishedAt":"2026-09-25T18:59:36Z","readingTimeMinutes":7,"tags":["ai","agents","cli","programming"]},{"id":4603080,"title":"Stop Scaling Out: Your Server Might Just Need More RAM","description":"Horizontal scaling sounds architectural. Vertical scaling sounds temporary.  So when an application...","url":"https://dev.to/sanukhandev/stop-scaling-out-your-server-might-just-need-more-ram-5781","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2F95ejge5xvlalq76p77r0.png","publishedAt":"2026-09-08T05:25:04Z","readingTimeMinutes":2,"tags":["systemdesign","backend","architecture","distributedsystems"]},{"id":4592978,"title":"Round Robin Is Lying to You: Equal Traffic Equal Load","description":"&gt; Your load balancer can distribute traffic perfectly and still overload a server. Here's the part...","url":"https://dev.to/sanukhandev/round-robin-is-lying-to-you-equal-traffic-equal-load-6io","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2F63277vjxdnqzg9687gz0.png","publishedAt":"2026-09-07T06:56:02Z","readingTimeMinutes":3,"tags":["devops","backend","ai","programming"]},{"id":4481876,"title":"How to Choose Between SQL, NoSQL, and Everything in Between","description":"System Design from Developer to Architect — Part 2   In Part 1, we took a backend from:    User →...","url":"https://dev.to/sanukhandev/how-to-choose-between-sql-nosql-and-everything-in-between-5gl4","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2F2dyrrvj4kbtrmar23lrq.png","publishedAt":"2026-08-25T06:57:45Z","readingTimeMinutes":8,"tags":["systemdesign","database","backend","architecture"]},{"id":4425503,"title":"How to Scale a Backend From 1 User to 1 Million Users","description":"System Design from Developer to Architect --- Part 1  In Part 0, we started with a simple rule:...","url":"https://dev.to/sanukhandev/how-to-scale-a-backend-from-1-user-to-1-million-users-2k6p","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Flk9qreo3o5kd4o27kgks.png","publishedAt":"2026-08-18T10:40:01Z","readingTimeMinutes":8,"tags":["systemdesign","architecture","backend","database"]},{"id":4394272,"title":"How to Think About System Design Without Just Drawing Boxes","description":"System design isn't about drawing more boxes. It's about knowing when the next box becomes...","url":"https://dev.to/sanukhandev/how-to-think-about-system-design-without-just-drawing-boxes-24el","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fuz3t3yn4bqmx7b0av77a.png","publishedAt":"2026-08-14T11:03:14Z","readingTimeMinutes":9,"tags":["systemdesign","architecture","ai","programming"]},{"id":3702339,"title":"Operational Intelligence: The Missing Nervous System of Modern Business Operations","description":"Why Operational Intelligence (OpsInt) is becoming the foundation of AI-native enterprise systems,...","url":"https://dev.to/sanukhandev/operational-intelligence-the-missing-nervous-system-of-modern-business-operations-4bf","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fkx14c8hxnttrrra4o3ay.png","publishedAt":"2026-05-19T16:22:34Z","readingTimeMinutes":5,"tags":["ai","architecture","aiops","productivity"]},{"id":3649278,"title":"How Claude Code Improved My LinkedIn Profile Visibility !!","description":"A practical 4-minute case study on using Claude Code to review, restructure, and optimise a LinkedIn...","url":"https://dev.to/sanukhandev/how-claude-code-improved-my-linkedin-profile-visibility--390b","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Flz5hqlcqsm4i6z5ngj1e.png","publishedAt":"2026-05-11T11:08:41Z","readingTimeMinutes":2,"tags":["claude","ai","linkedin","branding"]},{"id":3631116,"title":"Aruvix.com A Private, Offline-First Developer Toolkit for JSON, APIs, QA, and Frontend Utilities","description":"An independent review of Aruvix.com, a browser-local toolkit that combines JSON formatting, API...","url":"https://dev.to/sanukhandev/aruvixcom-a-private-offline-first-developer-toolkit-for-json-apis-qa-and-frontend-utilities-416d","coverImage":null,"publishedAt":"2026-05-08T06:33:08Z","readingTimeMinutes":11,"tags":["webdev","tooling","productivity","json"]},{"id":3124344,"title":"API Gateway: The Bouncer Your Microservices Didn’t Know They Needed","description":"API Gateway: The Bouncer at the Club Called “Your Backend”   If your system is a party,...","url":"https://dev.to/sanukhandev/api-gateway-the-bouncer-your-microservices-didnt-know-they-needed-1j0e","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fk4nin860cldm14xw8mew.png","publishedAt":"2025-12-24T07:45:34Z","readingTimeMinutes":4,"tags":["apigateway","webdev","programming","devops"]},{"id":2784590,"title":"🦆 DuckDB: The SQLite of Analytics You Didn’t Know You Needed","description":"🦆 DuckDB: The SQLite of Analytics You Didn’t Know You Needed            🔥 Why This...","url":"https://dev.to/sanukhandev/duckdb-the-sqlite-of-analytics-you-didnt-know-you-needed-579m","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Frpj3ru1b1hpza0g7itsc.png","publishedAt":"2025-08-20T06:25:47Z","readingTimeMinutes":3,"tags":["duckdb","sql","dataengineering","datascience"]},{"id":2663785,"title":"JavaScript Proxy Explained: Powerful Tips for Dynamic Object Handling","description":"Learn how to use JavaScript's Proxy object to intercept and control object behaviour. Includes...","url":"https://dev.to/sanukhandev/unmasking-javascript-proxies-the-secret-agents-of-your-objects-4eac","coverImage":null,"publishedAt":"2025-07-07T12:42:29Z","readingTimeMinutes":3,"tags":["javascript","webdev","frontend","programming"]},{"id":2601912,"title":"Creating a Merge Sort Array Prototype for Nested Objects, Strings, and Numbers in JavaScript","description":"Learn how to extend JavaScript's Array prototype with a powerful and flexible merge sort function...","url":"https://dev.to/sanukhandev/creating-a-merge-sort-array-prototype-for-nested-objects-strings-and-numbers-in-javascript-4l3j","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fv6db8noteetgdw2lsrcr.png","publishedAt":"2025-06-18T07:01:41Z","readingTimeMinutes":3,"tags":["webdev","programming","javascript","tutorial"]},{"id":2599055,"title":"Why Project Euler Might Be the Most Powerful DSA Trainer You're Not Using Yet","description":"“Most coders know LeetCode. Fewer know Project Euler. But those who do? They think deeper, optimise...","url":"https://dev.to/sanukhandev/why-project-euler-might-be-the-most-powerful-dsa-trainer-youre-not-using-yet-293c","coverImage":null,"publishedAt":"2025-06-17T07:41:04Z","readingTimeMinutes":3,"tags":["dsa","python","projecteuler","programming"]},{"id":2468187,"title":"How Warp Terminal Saved Me from a Git Disaster (With Just One Prompt)","description":"When Git rebasing goes wrong, Warp Terminal can be your smartest ally. Here's how it helped me reset...","url":"https://dev.to/sanukhandev/how-warp-terminal-saved-me-from-a-git-disaster-with-just-one-prompt-3fge","coverImage":null,"publishedAt":"2025-05-08T08:50:06Z","readingTimeMinutes":2,"tags":["git","terminal","productivity","devtools"]},{"id":2423933,"title":"Building a Cost-Effective Full-Stack SaaS Platform: A Practical Guide for Small to Mid-Size IT Startups","description":"\\"It’s not the tools you have faith in – tools are just tools – they work, or they don’t. It’s the...","url":"https://dev.to/sanukhandev/building-a-cost-effective-full-stack-saas-platform-a-practical-guide-for-small-to-mid-size-it-2d44","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2F9k876fhcccsyyqihcwiq.png","publishedAt":"2025-04-22T09:00:21Z","readingTimeMinutes":5,"tags":["programming","startup","agile","fullstack"]},{"id":1894365,"title":"Unravelling P vs NP: How This Unsolved Problem Influences the Future of AI with Quantum Computing","description":"In the world of artificial intelligence, the P vs NP problem looms large as one of the most profound...","url":"https://dev.to/sanukhandev/unravelling-p-vs-np-how-this-unsolved-problem-influences-the-future-of-ai-with-quantum-computing-37c3","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2F1ciz1olbs4xhf8feb5hd.jpg","publishedAt":"2024-06-20T05:49:27Z","readingTimeMinutes":4,"tags":["ai","computerscience","computing","programming"]},{"id":1893416,"title":"P vs NP Problem: The Ultimate Computer / Math Puzzle","description":"This is a submission for DEV Computer Science Challenge v24.06.12: One Byte Explainer.          ...","url":"https://dev.to/sanukhandev/p-vs-np-problem-the-ultimate-computer-math-puzzle-5hj0","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fmemusv4mip7kpnx3prhk.png","publishedAt":"2024-06-19T09:26:34Z","readingTimeMinutes":1,"tags":["devchallenge","cschallenge","computerscience","beginners"]},{"id":1893326,"title":"A Comprehensive Guide to Big O Notation and Efficient Coding Practices with Examples","description":"In the world of software development, algorithms play a crucial role in solving complex problems...","url":"https://dev.to/sanukhandev/a-comprehensive-guide-to-big-o-notation-and-efficient-coding-practices-with-examples-44n2","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fzf23dnd12tgif9ogq6qg.png","publishedAt":"2024-06-19T09:08:15Z","readingTimeMinutes":5,"tags":["webdev","javascript","beginners","programming"]},{"id":1432466,"title":"The Sliding Window Technique: A Powerful Algorithm for JavaScript Developers","description":"As a JavaScript developer, you are constantly dealing with algorithms and data structures. One of the...","url":"https://dev.to/sanukhandev/the-sliding-window-technique-a-powerful-algorithm-for-javascript-developers-3nfm","coverImage":"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fcru7nkaadf64ddm90hcj.jpg","publishedAt":"2023-04-11T10:15:58Z","readingTimeMinutes":4,"tags":["javascript","webdev","node","api"]}]`);
const devArticlesJson = {
  articles
};
const DEV_ARTICLES = devArticlesJson.articles;
function extractDevSlug(url) {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? "";
}
const ENHANCED_ARTICLES = {
  "unmasking-javascript-proxies-the-secret-agents-of-your-objects-4eac": {
    title: "JavaScript Proxy: Practical Examples for Validation and Logging",
    seoTitle: "JavaScript Proxy: Practical Examples for Validation and Logging | Sanu Khan",
    description: "Learn JavaScript Proxy with a runnable get/set example. Validate writes, log property reads, and see why Reflect preserves normal getter behavior.",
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
    description: "Practical comparison of DuckDB vs SQLite: columnar OLAP vs row-oriented OLTP, querying Parquet/CSV directly in-process, and when DuckDB eliminates heavy warehouse pipelines.",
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
const ORIGINAL_ARTICLES = [
  {
    slug: "javascript-algorithms",
    title: "JavaScript Algorithms for Production Engineering",
    seoTitle: "JavaScript Algorithms & Big O Patterns for Production | Sanu Khan",
    description: "Practical algorithmic patterns in JavaScript: sliding window, custom merge sort for nested objects, Big O trade-offs, and eliminating hidden O(n²) bottlenecks.",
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
    description: "Production Node.js & TypeScript API architecture: contract-first validation, idempotency keys, structured errors, timeouts, and observability.",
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
    description: "How to architect resilient enterprise integrations across SAP, PIM, Shopify, Kibo, and OMS using canonical schemas, Event Hubs/Kafka, and idempotent consumers.",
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
    description: "Architecting production RAG systems with PostgreSQL + pgvector hybrid search, metadata filtering, tenant isolation, source grounding, and policy-gated actions.",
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
    description: "Engineering lessons from building ZaakiyJS: TSX AST analysis, versioned IR, fine-grained signals, synchronous ownership, compile-time URL safety, and SSR.",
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
const ALL_BLOG_ARTICLES = [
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
      source: "dev",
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
const CASE_STUDIES = [
  {
    id: "cs-01",
    number: "01",
    slug: "zaakiyjs",
    featured: true,
    publishedAt: "2026-11-26",
    lastModified: "2026-12-16",
    status: "Open source",
    category: {
      en: "Open Source / Framework Engineering / Developer Tooling",
      ar: "المصادر المفتوحة / هندسة أطر العمل / أدوات المطورين"
    },
    title: {
      en: "ZaakiyJS",
      ar: "ZaakiyJS"
    },
    subtitle: {
      en: "Building a JavaScript framework from the ground up",
      ar: "بناء إطار عمل JavaScript من الصفر"
    },
    shortDescription: {
      en: "A compiler-first TypeScript/TSX frontend framework combining fine-grained signals, direct native DOM mutations, hierarchical ownership, brand-driven CSS and hybrid SSR/hydration.",
      ar: "إطار عمل واجهات أمامية يعتمد على المترجم أولاً باستخدام TypeScript/TSX، ويجمع بين الإشارات الدقيقة وتحديثات DOM المباشرة والملكية الهرمية و SSR."
    },
    overview: {
      en: "ZaakiyJS is my exploration into how modern web applications can be built using fine-grained reactivity, compiler-assisted rendering and a transparent runtime architecture. Rather than treating framework abstractions as black boxes, I built the compiler, reactive graph, DOM runtime, styles engine, Vite integration, CLI, SEO contract and SSR/hydration slices from first principles.",
      ar: "يمثل ZaakiyJS مشروعي الاستكشافي لبناء تطبيقات الويب الحديثة عبر التفاعلية الدقيقة والتصيير المدعوم بالمترجم ومعمارية تشغيل شفافة. بدلاً من التعامل مع أطر العمل كصناديق سوداء، بنيت المترجم ونظام الإشارات ومحرك DOM ونظام الأنماط وإضافة Vite وواجهة CLI وطبقة SEO و SSR من المبادئ الأساسية."
    },
    businessProblem: {
      en: "Modern frontend stacks often accumulate overlapping layers — runtime virtual DOM diffing, separate state libraries, external CSS compilers and loosely typed routing — making it harder to reason about exact DOM updates, memory cleanup and bundle cost.",
      ar: "غالباً ما تتراكم في الواجهات الحديثة طبقات منفصلة — مثل مطابقة Virtual DOM أثناء التشغيل ومكتبات حالة مستقلة ومترجمات CSS خارجية — مما يصعّب تتبع التحديثات الفعلية في DOM والتخلص من الموارد وتكلفة الحزمة."
    },
    roleAndContribution: {
      en: "Creator and principal architect — designed and implemented the monorepo architecture, compiler IR pipeline, signal scheduler, owner-scoped lifecycle model, Vite plugin, documentation site and the companion ZaakiyJS Antigravity design/development plugin.",
      ar: "المبتكر والمعماري الرئيسي — تصميم وبناء المستودع الموحّد، وخط أنابيب المترجم والتمثيل الوسيط IR، ومجدول الإشارات، ونموذج الملكية الهرمية، وإضافة Vite، وموقع التوثيق، وإضافة Antigravity المرافقة."
    },
    requirements: {
      en: [
        "Zero dependency on React, Vue, Angular or Zone.js at runtime.",
        "Deterministic fine-grained updates that touch only the affected DOM nodes.",
        "Explicit synchronous ownership (App → Route → Feature → Component) for leak-free cleanup.",
        "Strict TypeScript/TSX ergonomics with brand-driven static utility CSS and Vite integration.",
        "Verified SSR/hydration contract with safe snapshot envelopes and cross-browser validation."
      ],
      ar: [
        "استقلالية كاملة عن React و Vue و Angular و Zone.js وقت التشغيل.",
        "تحديثات دقيقة وحتمية تمس العقد المتأثرة فقط في DOM.",
        "ملكية متزامنة صريحة (تطبيق ← مسار ← ميزة ← مكوّن) لتنظيف الموارد دون تسريب.",
        "دعم صارم لـ TypeScript/TSX مع نظام أنماط ساكن متكامل مع Vite.",
        "عقد SSR وترطيب موثّق مع التحقق عبر المتصفحات."
      ]
    },
    architectureSummary: {
      en: "ZaakiyJS compiles declarative TSX through an explicit pipeline (TSX → AST → Semantic Analysis → Versioned IR → Targeted Native DOM / SSR JS + Static Utility CSS) backed by a small synchronous signal graph. Unlike virtual DOM frameworks that re-execute component trees and diff virtual node snapshots on every state change, ZaakiyJS hoists static DOM structure and binds reactive expressions directly to fine-grained signal subscriptions. This shifts work from runtime diffing to compile-time analysis, trading some dynamic JSX flexibility for predictable, localized DOM updates.",
      ar: "يترجم ZaakiyJS شيفرة TSX التصريحية عبر خط أنابيب واضح (TSX ← AST ← التحليل الدلالي ← تمثيل وسيط IR ← شيفرة DOM أصلية و CSS ساكن) مدعوم برسم بياني خفيف للإشارات. بخلاف أطر Virtual DOM التي تعيد تنفيذ شجرة المكونات وتقارن اللقطات عند كل تغيير، يرفع ZaakiyJS البنية الثابتة ويربط التعبيرات التفاعلية مباشرة بعقد DOM المتأثرة."
    },
    architectureFlow: [
      { label: { en: "TSX Source", ar: "شيفرة TSX" }, detail: { en: "Typed views & signals", ar: "واجهات وإشارات" } },
      { label: { en: "AST & Semantic IR", ar: "التحليل والتمثيل IR" }, detail: { en: "Static/dynamic split", ar: "فصل الثابت والمتغير" } },
      { label: { en: "Native DOM & CSS", ar: "DOM أصلي و CSS" }, detail: { en: "Targeted mutations", ar: "تحديثات موضعية" } },
      { label: { en: "Signals & Owners", ar: "الإشارات والملكية" }, detail: { en: "Deterministic cleanup", ar: "تنظيف حتمي" } },
      { label: { en: "SSR / Hydration", ar: "التصيير والترطيب" }, detail: { en: "Compact-v3 / fallback", ar: "ترطيب مدمج وآمن" } }
    ],
    technicalApproach: {
      en: [
        "Signals package (`@zaakiyjs/signals`) providing `signal`, `computed`, `effect`, `batch`, `untrack` and `flushSync`.",
        "Core ownership runtime (`@zaakiyjs/core`) managing hierarchical `createOwner`, `onMount`, `onCleanup`, context and control flow.",
        "Compiler & Vite plugin (`@zaakiyjs/compiler`, `@zaakiyjs/vite-plugin`) transforming TSX into direct DOM instructions and compiling brand-configured utility CSS (`@zaakiyjs/styles`).",
        "Dedicated ecosystem packages for routing, forms, async resources, HTTP/server proxy, SSR/hydration, SEO metadata/sitemaps, motion, UI primitives and image handling.",
        "CLI tooling (`@zaakiyjs/cli`) with scaffolding, generators, `doctor` diagnostics and bundle analysis, plus release automation and cross-browser CI validation."
      ],
      ar: [
        "حزمة الإشارات (`@zaakiyjs/signals`) لتوفير `signal` و `computed` و `effect` و `batch`.",
        "نواة الملكية (`@zaakiyjs/core`) لإدارة دورة الحياة الهرمية وتنظيف الموارد والسياق.",
        "المترجم وإضافة Vite لتحويل TSX إلى عمليات DOM مباشرة وتوليد أنماط CSS الساكنة من إعدادات العلامة التجارية.",
        "حزم متكاملة للتوجيه والنماذج والموارد غير المتزامنة و SSR و SEO والحركة ومكونات الواجهة.",
        "أداة CLI للإنشاء والتحليل والتشخيص مع اختبارات متصفحات متعددة وأتمتة الإصدارات."
      ]
    },
    keyDecisions: {
      en: [
        "Chose compiler-assisted native DOM updates over a virtual DOM reconciler to keep runtime overhead small and mutation behavior inspectable.",
        "Kept ownership explicit and synchronous rather than implicit across async boundaries to prevent subtle effect leaks.",
        "Designed AI assistance (via the ZaakiyJS Antigravity plugin) strictly as an offline/developer-time collaborator — never bundled into browser runtimes."
      ],
      ar: [
        "اختيار التحديثات المباشرة لـ DOM بمساعدة المترجم بدلاً من Virtual DOM لتقليل العبء وقت التشغيل وإبقاء السلوك قابلاً للتتبع.",
        "جعل الملكية صريحة ومتزامنة بدلاً من تتبعها ضمنياً عبر العمليات غير المتزامنة لمنع تسرب التأثيرات.",
        "إبقاء أدوات الذكاء الاصطناعي في مرحلة التطوير فقط عبر إضافة Antigravity دون إدخالها في حزمة المتصفح."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "Compiler-first TSX imposes stricter grammar boundaries than a runtime JSX interpreter (for example, certain arbitrary dynamic spreads and prebuilt JSX values are restricted).",
        "Maintaining parity between server-rendered compact-v3 hydration markers and client runtime capabilities requires strict build-time manifest verification.",
        "This portfolio itself is built with ZaakiyJS (`0.1.0-beta.0` packed internal packages) as a real-world proof of what the supported subset delivers."
      ],
      ar: [
        "يفرض المترجم قيوداً نحوية أدق مقارنة بمفسّر JSX وقت التشغيل، مما يتطلب توازناً بين المرونة وقابلية التحقق.",
        "الحفاظ على التطابق بين مخرجات التصيير على الخادم والترطيب على العميل يتطلب تحققاً صارماً وقت البناء.",
        "تم بناء هذا الموقع الشخصي نفسه باستخدام ZaakiyJS كاختبار عملي حقيقي لقدرات الإطار."
      ]
    },
    techStack: [
      "TypeScript",
      "Compiler / AST / IR",
      "Fine-Grained Signals",
      "Native DOM",
      "Vite Plugin",
      "SSR & Hydration",
      "CLI Tooling",
      "Vitest",
      "Playwright"
    ],
    outcomes: {
      en: [
        "Runtime tree frozen on `main` for UAT with 29 passing pre-merge CI workflows.",
        "24 internal packages verified through packed-consumer validation.",
        "Powers both the ZaakiyJS documentation site (`zaakiyJs-home`) and this personal portfolio."
      ],
      ar: [
        "تجميد شجرة التشغيل الرئيسية لاختبارات القبول مع اجتياز 29 مسار تحقق آلي.",
        "التحقق من 24 حزمة داخلية عبر اختبارات الاستهلاك المحزّم.",
        "يشغّل كلاً من موقع التوثيق الرسمي لـ ZaakiyJS وهذا الموقع الشخصي."
      ]
    },
    statusNote: {
      en: "Open-source runtime frozen on `main` for UAT. Internal packages are validated as local tarballs (`0.1.0-beta.0`); public npm registry publication has not been finalized yet.",
      ar: "مفتوح المصدر في مرحلة اختبارات القبول (UAT). الحزم الداخلية موثّقة محلياً ولم يُعتمد النشر العام على npm بعد."
    },
    personalNote: {
      en: "ZaakiyJS is named after my son, Zaakiy — a reminder to build technology with care, curiosity and longevity.",
      ar: "استلهمت اسم ZaakiyJS من اسم ابني زكي — كتذكير دائم ببناء التقنية بعناية وفضول واستدامة."
    },
    publicLinks: [
      { label: { en: "GitHub Repository", ar: "مستودع GitHub" }, url: "https://github.com/sanukhandev/zaakiyjs" },
      { label: { en: "Documentation Site", ar: "موقع التوثيق" }, url: "https://zaakiy-js-home.vercel.app" },
      { label: { en: "Docs Source Repo", ar: "مستودع موقع التوثيق" }, url: "https://github.com/sanukhandev/zaakiyJs-home" }
    ],
    relatedArticleTags: ["javascript", "typescript", "frontend", "architecture"],
    diagramKey: "zaakiyjs",
    seo: {
      title: {
        en: "ZaakiyJS Case Study — Building a Compiler-First JS Framework | Sanu Khan",
        ar: "دراسة حالة ZaakiyJS — بناء إطار عمل JavaScript من الصفر | سانو خان"
      },
      description: {
        en: "How Sanu Khan architected ZaakiyJS: compiler-first TSX, fine-grained signals, native DOM rendering, ownership, SSR/hydration and developer tooling.",
        ar: "كيف صمّم سانو خان إطار العمل ZaakiyJS بالمترجم والإشارات الدقيقة وتصيير DOM الأصلي."
      }
    }
  },
  {
    id: "cs-02",
    number: "02",
    slug: "zaakiyverse",
    featured: true,
    publishedAt: "2026-10-22",
    lastModified: "2026-12-16",
    status: "Research & Development",
    category: {
      en: "Agentic AI / Operational Intelligence / Research & Development",
      ar: "الذكاء الاصطناعي الوكيل / الذكاء التشغيلي / بحث وتطوير"
    },
    title: {
      en: "ZaakiyVerse",
      ar: "ZaakiyVerse"
    },
    subtitle: {
      en: "Exploring the next generation of intelligent business operations",
      ar: "استكشاف الجيل القادم من العمليات التجارية الذكية"
    },
    shortDescription: {
      en: "An R&D initiative exploring how business systems, operational events, domain knowledge and human-in-the-loop AI agents can turn raw enterprise telemetry into timely, controlled decisions.",
      ar: "مبادرة بحث وتطوير تستكشف كيفية توحيد أنظمة الأعمال وأحداث التشغيل والمعرفة المؤسسية ووكلاء الذكاء الاصطناعي بإشراف بشري لاتخاذ قرارات أدق."
    },
    overview: {
      en: "ZaakiyVerse (also referred to as Zaakiy V3RSE) is my ongoing research and development initiative investigating a gap I repeatedly see in enterprise operations: business applications record vast amounts of data, yet interpreting cross-system events and deciding what to do next remains almost entirely manual.",
      ar: "يمثل ZaakiyVerse (المعروف أيضاً بـ Zaakiy V3RSE) مبادرتي البحثية المستمرة لمعالجة فجوة متكررة في المؤسسات: الأنظمة التقليدية تسجّل كميات هائلة من البيانات، لكن ربط الأحداث وتفسيرها واتخاذ الإجراء المناسب يبقى عبئاً يدوياً بالكامل."
    },
    businessProblem: {
      en: "Operational teams jump between ERP, CRM, commerce, ticketing and reporting tools to piece together why an order stalled, why inventory drifted or which renewal is at risk. Dashboards show historical charts after the fact rather than correlating live context and proposing safe next steps.",
      ar: "تتنقل فرق التشغيل بين أنظمة ERP و CRM والتجارة والتقارير لتجميع الصورة الكاملة خلف تأخر طلب أو خلل مخزون، بينما تكتفي لوحات البيانات بعرض الماضي دون ربط السياق أو اقتراح إجراءات آمنة."
    },
    roleAndContribution: {
      en: "Founder and researcher — defining the conceptual architecture, event-correlation models, human-in-the-loop governance patterns and experimental prototypes across ERP and service domains.",
      ar: "المؤسس والباحث — وضع المعمارية المفاهيمية ونماذج ربط الأحداث وضوابط الإشراف البشري وبناء نماذج تجريبية عبر قطاعات ERP والخدمات."
    },
    requirements: {
      en: [
        "Correlate operational events across heterogeneous enterprise systems without replacing existing systems of record.",
        "Ground reasoning in explicit business context, policies and domain knowledge.",
        "Support anomaly detection, AI-assisted diagnosis and predictive operational insights.",
        "Enforce human-in-the-loop approval and audit trails before executing consequential actions."
      ],
      ar: [
        "ربط الأحداث التشغيلية عبر الأنظمة المؤسسية المتباينة دون استبدال أنظمة السجلات القائمة.",
        "تأسيس الاستنتاج على سياق الأعمال والسياسات والمعرفة الموثّقة.",
        "دعم كشف الشذوذ والتشخيص المدعوم بالذكاء الاصطناعي والرؤى التنبؤية.",
        "فرض الموافقة البشرية وسجلات التدقيق قبل تنفيذ أي إجراء مؤثر."
      ]
    },
    architectureSummary: {
      en: "The conceptual ZaakiyVerse pipeline treats operational intelligence as a closed, governed loop: existing systems emit events, a context layer enriches them with domain knowledge, an intelligence layer diagnoses anomalies and drafts proposals, and controlled workflows execute only after policy checks and human approval.",
      ar: "يعامل خط ZaakiyVerse المفاهيمي الذكاء التشغيلي كحلقة مغلقة ومحكومة: تُصدر الأنظمة أحداثها، وتُثريها طبقة السياق والمعرفة، ثم تحللها طبقة الذكاء لتقترح إجراءات لا تُنفّذ إلا بعد التحقق من السياسات والموافقة البشرية."
    },
    architectureFlow: [
      { label: { en: "Business Systems", ar: "أنظمة الأعمال" } },
      { label: { en: "Operational Events", ar: "الأحداث التشغيلية" } },
      { label: { en: "Context & Knowledge", ar: "السياق والمعرفة" } },
      { label: { en: "Intelligence Layer", ar: "طبقة الذكاء" } },
      { label: { en: "Agentic Workflows", ar: "التدفقات الوكيلة" } },
      { label: { en: "Human Approval", ar: "الموافقة البشرية" } },
      { label: { en: "Business Outcomes", ar: "النتائج التشغيلية" } }
    ],
    technicalApproach: {
      en: [
        "Event-first observation layer designed to ingest structured business events from ERP, commerce and CRM systems.",
        "Separation of read-only analytical reasoning from write-capable workflow orchestration.",
        "Structured action proposals with clear rationale, affected records and reversible execution boundaries.",
        "Validating individual building blocks in real prototypes — such as the ERP copilot in Baithul Madeena and the Hybrid RAG workflow platform."
      ],
      ar: [
        "طبقة رصد موجهة بالأحداث لاستيعاب الأحداث المهيكلة من أنظمة ERP والتجارة و CRM.",
        "فصل التحليل للقراءة فقط عن تنسيق التدفقات القادرة على التعديل.",
        "مقترحات إجراءات منظمة توضّح السبب والسجلات المتأثرة وحدود التنفيذ.",
        "اختبار اللبنات الأساسية في نماذج فعلية مثل المساعد التشغيلي في نظام ERP العقاري ومنصة RAG الهجين."
      ]
    },
    keyDecisions: {
      en: [
        "Positioned human approval as a first-class architectural gate rather than an optional UI toggle.",
        "Avoided building a monolithic replacement ERP; instead designed ZaakiyVerse as an intelligence and orchestration layer over existing enterprise tools."
      ],
      ar: [
        "جعل الموافقة البشرية بوابة معمارية أساسية وليست خياراً ثانوياً في الواجهة.",
        "تجنّب بناء نظام ERP بديل ضخم، والتركيز على طبقة ذكاء وتنسيق تعمل فوق الأنظمة القائمة."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "Clearly separating long-term R&D vision (cross-enterprise predictive operational graphs) from currently validated prototypes (domain-scoped copilots, RAG retrieval and gated workflow execution).",
        "Enterprise data quality and inconsistent event schemas remain the hardest prerequisite for reliable operational intelligence."
      ],
      ar: [
        "الفصل الواضح بين الرؤية البحثية طويلة المدى والقدرات المجرّبة فعلياً في النماذج الأولية.",
        "تبقى جودة البيانات المؤسسية وتباين هياكل الأحداث التحدي الأكبر أمام الذكاء التشغيلي الموثوق."
      ]
    },
    techStack: [
      "Event-Driven Architecture",
      "Agentic AI",
      "Operational Intelligence",
      "Hybrid RAG",
      "Workflow Orchestration",
      "TypeScript",
      "Python",
      "PostgreSQL"
    ],
    outcomes: {
      en: [
        "Published foundational writing on operational intelligence as the nervous system of modern operations.",
        "Directly informed working prototypes in Real Estate ERP reporting/copilot and controlled agentic workflow platforms."
      ],
      ar: [
        "نشر مقالات تأسيسية حول الذكاء التشغيلي كجهاز عصبي للعمليات الحديثة.",
        "توجيه تصميم نماذج عملية في تقارير ERP العقاري ومنصات التدفقات الوكيلة."
      ]
    },
    statusNote: {
      en: "Active Research & Development initiative. Core concepts are being validated incrementally through domain prototypes; the full cross-enterprise platform is an evolving research vision, not a finished commercial suite.",
      ar: "مبادرة بحث وتطوير نشطة. يتم اختبار مكوناتها تدريجياً عبر نماذج عملية، بينما تمثل المنصة الشاملة رؤية بحثية متطورة."
    },
    publicLinks: [
      {
        label: { en: "Article: Operational Intelligence", ar: "مقال: الذكاء التشغيلي" },
        url: "https://dev.to/sanukhandev/operational-intelligence-the-missing-nervous-system-of-modern-business-operations-4bf"
      }
    ],
    relatedArticleTags: ["ai", "agents", "automation", "systemdesign"],
    diagramKey: "zaakiyverse",
    seo: {
      title: {
        en: "ZaakiyVerse Case Study — Agentic Operational Intelligence R&D | Sanu Khan",
        ar: "دراسة حالة ZaakiyVerse — أبحاث الذكاء التشغيلي الوكيل | سانو خان"
      },
      description: {
        en: "Inside ZaakiyVerse: Sanu Khan's R&D exploration into business event correlation, context-aware monitoring, agentic workflows and human-in-the-loop operations.",
        ar: "نظرة على مبادرة ZaakiyVerse البحثية لربط الأحداث التشغيلية والذكاء الاصطناعي بإشراف بشري."
      }
    }
  },
  {
    id: "cs-03",
    number: "03",
    slug: "ai-ops-real-estate-erp",
    featured: true,
    publishedAt: "2026-10-22",
    lastModified: "2026-12-16",
    status: "In development",
    category: {
      en: "ERP / Real Estate / AI-Ops / Business Automation",
      ar: "أنظمة ERP / العقارات / العمليات الذكية / أتمتة الأعمال"
    },
    title: {
      en: "AI-Ops Real Estate ERP",
      ar: "نظام ERP عقاري مدعوم بالعمليات الذكية"
    },
    subtitle: {
      en: "Connecting property management with intelligent operations",
      ar: "ربط إدارة العقارات بالعمليات التشغيلية الذكية"
    },
    shortDescription: {
      en: "A unified multi-branch property management platform where Property & Unit master data cleanly drives owners, tenants, agreements, accounting, maintenance and an evolving AI-Ops copilot.",
      ar: "منصة موحدة لإدارة العقارات متعددة الفروع، تعمل فيها بيانات العقار والوحدات كمرجع أساسي يقود الملاك والمستأجرين والعقود والمحاسبة والصيانة ومساعد العمليات الذكي."
    },
    overview: {
      en: "Real estate agencies often split property listings, owner agreements, tenant leases, cheque schedules and maintenance tickets across spreadsheets and disconnected tools. This ERP brings those domains into a unified multi-branch system (backed by the public Baithul Madeena repository using Laravel 12 and Angular 21, plus a mobile companion) with a structured AI-Ops layer evolving alongside core operations.",
      ar: "تُدير كثير من الشركات العقارية بيانات العقارات وعقود الملاك والمستأجرين والشيكات وطلبات الصيانة عبر ملفات متفرقة. يوحّد هذا النظام تلك المجالات في منصة متعددة الفروع (بُنيت بـ Laravel 12 و Angular 21 مع تطبيق هاتف مرافق) مع طبقة عمليات ذكية تتطور تدريجياً."
    },
    businessProblem: {
      en: "When a property's status, unit availability or ownership changes, downstream agreements, installment schedules and maintenance teams quickly fall out of sync — causing double-bookings, missed renewals and manual reconciliation errors.",
      ar: "عند تغيّر حالة عقار أو توفر وحدة أو ملكية، تفقد العقود والدفعات وفرق الصيانة تزامنها بسرعة، مما يؤدي إلى أخطاء في التجديد والحجوزات والتسويات المالية."
    },
    roleAndContribution: {
      en: "Solution architect and lead developer — designed the master-data domain model, module boundaries, role- and branch-scoped permissions, REST API contracts and the permission-scoped Zaakiy ERP copilot and intelligent reporting layer.",
      ar: "مهندس الحلول والمطور الرئيسي — تصميم نموذج البيانات المرجعية وحدود الوحدات وصلاحيات الفروع وعقود REST API وطبقة المساعد التشغيلي والتقارير الذكية."
    },
    requirements: {
      en: [
        "Property as the master entity containing one or more rentable/manageable units.",
        "Independent modules for Owners, Tenants, Owner Agreements, Tenant Agreements, Accounting and Maintenance.",
        "Predictable propagation of master-data changes without tightly coupling business workflows.",
        "Branch-scoped RBAC, audit logs, installment/cheque tracking and PDF operational reports.",
        "Permission-scoped AI copilot with human confirmation before any action."
      ],
      ar: [
        "اعتبار العقار الكيان المرجعي الرئيسي الذي يضم وحدة واحدة أو أكثر.",
        "وحدات مستقلة للملاك والمستأجرين وعقودهم والمحاسبة والصيانة.",
        "انتقال منضبط لتغييرات البيانات المرجعية دون ربط صلب بين العمليات.",
        "صلاحيات على مستوى الفروع وسجلات تدقيق وجداول دفعات وتقارير PDF.",
        "مساعد ذكاء اصطناعي محكوم بالصلاحيات مع تأكيد بشري قبل أي إجراء."
      ]
    },
    architectureSummary: {
      en: "The Property & Unit module acts as the authoritative master record. Dependent modules — Owner Agreements, Tenant Leases, Accounts and Maintenance — reference immutable identifiers and subscribe to domain state transitions rather than mutating shared tables directly. This keeps each business module testable and independently evolvable.",
      ar: "تعمل وحدة العقارات والوحدات كمرجع بيانات موثوق، بينما تشير الوحدات التابعة (العقود والمحاسبة والصيانة) إلى معرفات ثابتة وتستجيب لتحولات الحالة المنضبطة بدلاً من تعديل الجداول المشتركة مباشرة."
    },
    architectureFlow: [
      { label: { en: "Property & Units", ar: "العقارات والوحدات" }, detail: { en: "Master data", ar: "البيانات المرجعية" } },
      { label: { en: "Owners & Tenants", ar: "الملاك والمستأجرون" }, detail: { en: "Branch-scoped", ar: "حسب الفرع" } },
      { label: { en: "Agreements & Leases", ar: "العقود والإيجارات" }, detail: { en: "Lifecycle & cheques", ar: "دورة العقد والدفعات" } },
      { label: { en: "Accounts & Maintenance", ar: "المحاسبة والصيانة" }, detail: { en: "Work orders & ledger", ar: "أوامر العمل والقيود" } },
      { label: { en: "AI-Ops Copilot", ar: "مساعد العمليات الذكي" }, detail: { en: "Insights & proposals", ar: "تحليلات ومقترحات" } }
    ],
    technicalApproach: {
      en: [
        "Laravel 12 REST API backend with branch-scoped RBAC, agreement lifecycle state machines, inward/outward accounting, petty cash and audit logging.",
        "Angular 21 web application and companion Dart/Flutter mobile exploration (`bm-mobile`) for field and management visibility.",
        "Implemented Zaakiy ERP copilot with persistent threads, permission-scoped read tools, PDF intelligent reports and human-confirmed action proposals.",
        "Architecture direction for expanded AI-Ops: automated renewal reminders, workflow prioritisation, anomaly alerts, document understanding and proactive business event monitoring."
      ],
      ar: [
        "خادم Laravel 12 REST API بصلاحيات الفروع ودورة حياة العقود والمحاسبة وسجلات التدقيق.",
        "تطبيق ويب بـ Angular 21 وتجربة تطبيق هاتف مرافقة (`bm-mobile`) لمتابعة العمليات.",
        "تنفيذ مساعد Zaakiy ERP بمحادثات محفوظة وأدوات بيانات محكومة بالصلاحيات وتقارير PDF ذكية ومقترحات مؤكّدة بشرياً.",
        "توجّه معماري لتوسيع العمليات الذكية نحو تذكيرات التجديد وترتيب الأولويات وفهم المستندات ورصد الشذوذ."
      ]
    },
    keyDecisions: {
      en: [
        "Enforced Property-as-Master boundaries so unit availability and agreement validity remain consistent across branches.",
        "Kept the AI copilot strictly bound to the logged-in user's existing RBAC permissions and read-before-propose confirmation flow."
      ],
      ar: [
        "فرض حدود البيانات المرجعية للعقار لضمان اتساق توفر الوحدات وصلاحية العقود عبر الفروع.",
        "تقييد المساعد الذكي بصلاحيات المستخدم الفعلية وآلية التأكيد البشري قبل التنفيذ."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "Distinguishing implemented capabilities (core ERP modules, accounting, maintenance, RBAC, copilot threads and intelligent PDF reports) from future AI-Ops direction (autonomous document extraction and predictive renewal alerts).",
        "Supporting multi-branch isolation while still allowing consolidated executive reporting."
      ],
      ar: [
        "الفصل الدقيق بين القدرات المنفّذة حالياً والتوجه المعماري المستقبلي للعمليات الذكية.",
        "تحقيق عزل البيانات بين الفروع مع الحفاظ على إمكانية التقارير التنفيذية الموحدة."
      ]
    },
    techStack: ["Laravel 12", "PHP 8.2+", "Angular 21", "TypeScript", "REST API", "Dart / Flutter", "AI-Ops Copilot", "PDF Reporting"],
    outcomes: {
      en: [
        "Working multi-branch ERP covering properties, units, customers, owner/tenant agreements, accounting, maintenance and audit logs.",
        "Operational Zaakiy ERP copilot with permission-scoped tools and human-confirmed proposals."
      ],
      ar: [
        "نظام ERP عامل متعدد الفروع يغطي العقارات والوحدات والعقود والمحاسبة والصيانة وسجلات التدقيق.",
        "مساعد تشغيلي عامل بأدوات محكومة بالصلاحيات ومقترحات إجراءات مؤكّدة."
      ]
    },
    statusNote: {
      en: "In active development. Core ERP modules, reporting and permission-scoped copilot are implemented in the repository; broader autonomous AI-Ops capabilities represent the evolving architecture direction.",
      ar: "قيد التطوير النشط. الوحدات الأساسية والتقارير والمساعد الذكي منفّذة في المستودع، بينما تمثل قدرات AI-Ops الأوسع التوجه المعماري القادم."
    },
    publicLinks: [
      { label: { en: "GitHub: bm-main", ar: "مستودع bm-main" }, url: "https://github.com/sanukhandev/bm-main" },
      { label: { en: "GitHub: bm-mobile", ar: "مستودع bm-mobile" }, url: "https://github.com/sanukhandev/bm-mobile" }
    ],
    relatedArticleTags: ["ai", "architecture", "database"],
    diagramKey: "realestate",
    seo: {
      title: {
        en: "AI-Ops Real Estate ERP Case Study | Sanu Khan",
        ar: "دراسة حالة نظام ERP العقاري الذكي | سانو خان"
      },
      description: {
        en: "Architecture of a multi-branch Real Estate ERP with Property master data, decoupled agreement/accounting modules and an evolving AI-Ops copilot.",
        ar: "معمارية نظام ERP عقاري متعدد الفروع مع بيانات مرجعية للعقار ووحدات مستقلة ومساعد عمليات ذكي."
      }
    }
  },
  {
    id: "cs-04",
    number: "04",
    slug: "hybrid-rag-agentic-platform",
    featured: true,
    publishedAt: "2026-10-28",
    lastModified: "2026-12-16",
    status: "In development",
    category: {
      en: "Generative AI / RAG / Agentic Systems / n8n",
      ar: "الذكاء الاصطناعي التوليدي / RAG / الأنظمة الوكيلة / n8n"
    },
    title: {
      en: "Hybrid RAG & Agentic Workflow Platform",
      ar: "منصة RAG الهجين وتدفقات العمل الوكيلة"
    },
    subtitle: {
      en: "Building grounded AI assistants that can interact with business systems",
      ar: "بناء مساعدين ذكيين موثوقين يتفاعلون بأمان مع أنظمة الأعمال"
    },
    shortDescription: {
      en: "A multi-tenant conversational AI platform combining hybrid semantic + keyword retrieval, privacy-scoped document access and policy-validated n8n workflow execution.",
      ar: "منصة ذكاء اصطناعي متعددة المستأجرين تجمع بين الاسترجاع الدلالي والنصي الهجين، وعزل المعرفة حسب الصلاحيات، وتنفيذ تدفقات n8n المحكومة بالسياسات."
    },
    overview: {
      en: "Answering a question from a PDF is very different from executing a real business operation. This evolving platform separates knowledge retrieval from controlled action execution so organisations can deploy grounded assistants without exposing cross-tenant data or risking unverified, hallucinated API calls.",
      ar: "الإجابة عن سؤال من مستند تختلف جذرياً عن تنفيذ عملية تجارية حقيقية. تفصل هذه المنصة المتطورة بين استرجاع المعرفة وتنفيذ الإجراءات المنضبطة لحماية بيانات المستأجرين ومنع أي استدعاءات غير مصرح بها."
    },
    businessProblem: {
      en: "Naive RAG prototypes fail in production: vector-only search misses exact codes and policy clauses, cross-tenant leakage creates compliance risk, and giving an LLM unrestricted tool execution invites silent failures or fabricated state changes.",
      ar: "تفشل نماذج RAG البسيطة في الإنتاج عندما يغفل البحث الدلالي الأكواد الدقيقة، أو تتسرب بيانات بين المستأجرين، أو يُمنح النموذج صلاحية تنفيذ غير مقيدة."
    },
    roleAndContribution: {
      en: "Platform architect and engineer — designing the multi-tenant authority boundary, document ingestion and PostgreSQL/pgvector hybrid indexing strategy, policy validation layer and server-authorized n8n workflow integration.",
      ar: "مهندس المنصة — تصميم حدود الصلاحيات متعددة المستأجرين، واستراتيجية الفهرسة الهجينة بـ PostgreSQL/pgvector، وطبقة التحقق من السياسات وتكامل n8n."
    },
    requirements: {
      en: [
        "Hybrid retrieval combining vector similarity (pgvector) with keyword/metadata filtering.",
        "Strict multi-tenant knowledge isolation and privacy-aware document access.",
        "Source-grounded responses with clear provenance and refusal when evidence is absent.",
        "Policy-validated orchestration through n8n with explicit human approval and audit logs."
      ],
      ar: [
        "استرجاع هجين يجمع البحث المتجهي (pgvector) مع التصفية النصية والبيانات الوصفية.",
        "عزل صارم للمعرفة بين المستأجرين وضبط الوصول للمستندات حسب الصلاحيات.",
        "إجابات مستندة إلى مصادر موثقة مع الامتناع عند غياب الدليل.",
        "تنسيق تدفقات عبر n8n بعد التحقق من السياسات والموافقة البشرية وتسجيل التدقيق."
      ]
    },
    architectureSummary: {
      en: "Every request passes through a strict application authority boundary (Node.js) before touching retrieval or workflows. Retrieval is read-only and tenant-scoped; any state-changing intent must pass schema and policy validation before invoking an n8n workflow or external API.",
      ar: "يمر كل طلب عبر بوابة صلاحيات تطبيقية صارمة (Node.js) قبل الوصول للاسترجاع أو التدفقات. الاسترجاع للقراءة فقط ومعزول لكل مستأجر، وأي إجراء تعديلي يخضع للتحقق من السياسات قبل تشغيل n8n."
    },
    architectureFlow: [
      { label: { en: "User Request", ar: "طلب المستخدم" } },
      { label: { en: "Intent & Context", ar: "القصد والسياق" } },
      { label: { en: "Hybrid Retrieval", ar: "الاسترجاع الهجين" } },
      { label: { en: "Grounded Reasoning", ar: "استنتاج موثّق" } },
      { label: { en: "Policy Validation", ar: "التحقق من السياسات" } },
      { label: { en: "Workflow Orchestration", ar: "تنسيق التدفقات" } },
      { label: { en: "Verified Response", ar: "استجابة موثّقة" } }
    ],
    technicalApproach: {
      en: [
        "Node.js API authority owning tenant identity, permissions, conversation state and audit logs.",
        "PostgreSQL + pgvector document indexing with metadata filters and hybrid semantic/keyword scoring.",
        "Redis for ephemeral conversational context and event coordination.",
        "n8n workflow orchestration invoked only for server-authorized actions, with structured failure handling and retry boundaries."
      ],
      ar: [
        "واجهة Node.js تملك الهوية والصلاحيات وحالة المحادثة وسجل التدقيق.",
        "فهرسة مستندات عبر PostgreSQL و pgvector مع تصفية البيانات الوصفية والبحث الهجين.",
        "استخدام Redis للسياق المؤقت وتنسيق الأحداث.",
        "استدعاء تدفقات n8n للإجراءات المصرح بها فقط مع معالجة منظمة للأخطاء."
      ]
    },
    keyDecisions: {
      en: [
        "Separated retrieval answers from workflow actions: the model proposes structured intents, while deterministic server code authorizes and executes them.",
        "Chose PostgreSQL + pgvector to keep relational tenant permissions and vector embeddings inside one transactional boundary."
      ],
      ar: [
        "فصل الإجابات المعرفية عن الإجراءات التنفيذية: يقترح النموذج القصد، وتتحقق الشيفرة الحتمية على الخادم وتنفّذه.",
        "اختيار PostgreSQL و pgvector لإبقاء صلاحيات المستأجرين والمتجهات ضمن حدود معاملات واحدة."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "Balancing retrieval latency against hybrid re-ranking quality as document corpora scale.",
        "Keeping the evolving target architecture aligned with the existing Node, Python model gateway, PostgreSQL/pgvector, Redis and n8n codebase under active audit."
      ],
      ar: [
        "الموازنة بين زمن الاسترجاع ودقة إعادة الترتيب الهجين مع نمو حجم المستندات.",
        "مواءمة المعمارية المستهدفة المتطورة مع المكونات القائمة قيد المراجعة والتطوير."
      ]
    },
    techStack: ["Node.js", "TypeScript", "PostgreSQL", "pgvector", "Redis", "n8n", "Python", "Hybrid RAG"],
    outcomes: {
      en: [
        "Established clear architectural separation between grounded Q&A and policy-gated action execution.",
        "Published deep-dive technical articles on production RAG pitfalls and reliable agentic workflows."
      ],
      ar: [
        "تأسيس فصل معماري واضح بين الأسئلة الموثّقة وتنفيذ الإجراءات المحكومة بالسياسات.",
        "نشر مقالات تقنية معمّقة حول تحديات RAG في الإنتاج وموثوقية التدفقات الوكيلة."
      ]
    },
    statusNote: {
      en: "Evolving engineering project. Contains an existing Node API, Python model gateway, PostgreSQL/pgvector, Redis and n8n implementation being audited and aligned to the target architecture.",
      ar: "مشروع هندسي متطور. يحتوي على تطبيق قائم بـ Node و Python و PostgreSQL/pgvector و Redis و n8n يجري تطويره ومواءمته مع المعمارية المستهدفة."
    },
    publicLinks: [
      {
        label: { en: "Article: Why Your RAG Pipeline Still Isn't Production-Ready", ar: "مقال: تحديات جاهزية RAG للإنتاج" },
        url: "https://dev.to/sanukhandev/25-million-records-later-why-your-rag-pipeline-still-isnt-production-ready-32al"
      },
      {
        label: { en: "Article: AI Agents Are Easy. Reliable Workflows Aren't.", ar: "مقال: موثوقية التدفقات الوكيلة" },
        url: "https://dev.to/sanukhandev/automation-in-2026-ai-agents-are-easy-reliable-workflows-arent-jf2"
      }
    ],
    relatedArticleTags: ["rag", "llm", "agents", "automation"],
    diagramKey: "rag",
    seo: {
      title: {
        en: "Hybrid RAG & Agentic Workflow Platform Case Study | Sanu Khan",
        ar: "دراسة حالة منصة RAG الهجين وتدفقات العمل الوكيلة | سانو خان"
      },
      description: {
        en: "Designing multi-tenant hybrid RAG with PostgreSQL/pgvector, strict authority boundaries and policy-validated n8n workflow execution.",
        ar: "تصميم منصة RAG هجينة متعددة المستأجرين مع PostgreSQL/pgvector وتنفيذ تدفقات n8n محكومة بالسياسات."
      }
    }
  },
  {
    id: "cs-05",
    number: "05",
    slug: "airport-commerce-platform",
    featured: true,
    publishedAt: "2026-10-22",
    lastModified: "2026-12-16",
    status: "In development",
    category: {
      en: "Headless Commerce / Aviation / Marketplace Architecture",
      ar: "التجارة اللامركزية / الطيران / معمارية الأسواق متعددة البائعين"
    },
    title: {
      en: "Airport Commerce Platform",
      ar: "منصة تجارة المطارات متعددة البائعين"
    },
    subtitle: {
      en: "Unifying airport retail, reservations and multi-vendor operations",
      ar: "توحيد تجزئة المطارات وحجوزات الخدمات وعمليات البائعين"
    },
    shortDescription: {
      en: "A headless multi-vendor commerce architecture uniting physical airport retail pickup with time-based lounge, shuttle, fixed-route and limousine reservations.",
      ar: "معمارية تجارة متعددة البائعين توحّد تسوق منتجات المطار للاستلام مع حجوزات الصالات والنقل الترددي والليموزين ضمن تجربة دفع موحدة."
    },
    overview: {
      en: "Airports operate two very different commercial worlds side by side: physical retail goods (picked up at terminals) and time-constrained passenger services (lounges, shuttles, fixed routes and limousine transfers). This platform architecture unifies both under a single headless storefront, centralised checkout and vendor-specific fulfilment workflow.",
      ar: "تجمع المطارات بين عالمين تجاريين مختلفين: المنتجات المادية التي تُستلم في المطار، والخدمات المرتبطة بالوقت والسعة مثل الصالات والنقل الترددي والليموزين. توحّد هذه المعمارية العالمين في واجهة واحدة وسلة دفع موحدة وتنفيذ مستقل لكل مزوّد."
    },
    businessProblem: {
      en: "Standard e-commerce engines model physical stock quantities well, but struggle when combined in one cart with capacity-bound reservations, flight-schedule pickup windows, multi-vendor routing and vendor settlement rules.",
      ar: "تدعم منصات التجارة التقليدية المخزون المادي جيداً، لكنها تواجه صعوبة عند دمجه في سلة واحدة مع حجوزات مرتبطة بالوقت والسعة ومواعيد الرحلات وتوزيع الطلبات على عدة مزوّدين."
    },
    roleAndContribution: {
      en: "Solution architect and full-stack lead — designed the headless storefront integration, modular WordPress/WooCommerce backend plugin architecture, transport/reservation domain plugins and Angular operations portal contracts.",
      ar: "مهندس الحلول وقائد التطوير — تصميم تكامل الواجهة اللامركزية ومعمارية إضافات WordPress/WooCommerce المعيارية وبوابة العمليات بـ Angular."
    },
    requirements: {
      en: [
        "Unified shopping and booking across retail pickup goods, lounges, shuttles, fixed routes and limousine services.",
        "Service capacity, slot availability and schedule validation at checkout.",
        "Vendor onboarding, vendor-owned inventory/catalogues and split fulfilment notifications.",
        "Centralised checkout with vendor-specific fulfilment routing and settlement workflows.",
        "Dedicated operations and administration portal separated from the public passenger storefront."
      ],
      ar: [
        "تسوق وحجز موحد لمنتجات المطار والصالات والنقل الترددي والليموزين.",
        "التحقق من السعة والأوقات المتاحة والجداول الزمنية عند إتمام الطلب.",
        "انضمام المزوّدين وإدارة مخزونهم وإشعارات التنفيذ الموزّعة.",
        "دفع مركزي مع توجيه التنفيذ لكل مزوّد وتدفقات التسوية المالية.",
        "بوابة عمليات وإدارة مستقلة عن واجهة المسافرين."
      ]
    },
    architectureSummary: {
      en: "A decoupled headless architecture: a React/Next.js passenger storefront and an Angular operations portal communicate via REST APIs with a modular WordPress + WooCommerce backend backed by MySQL/MariaDB. Domain capabilities (transport fleets, lounges, vendor splits, settlements) are isolated as custom backend plugins so each vertical can evolve without patching core WooCommerce.",
      ar: "معمارية مفصولة: واجهة مسافرين بـ React/Next.js وبوابة عمليات بـ Angular تتواصل عبر REST APIs مع خادم WordPress و WooCommerce معياري، حيث تُعزل قدرات النقل والصالات وتوزيع البائعين في إضافات مستقلة."
    },
    architectureFlow: [
      { label: { en: "Next.js Storefront", ar: "واجهة Next.js" }, detail: { en: "Retail + bookings", ar: "تجزئة وحجوزات" } },
      { label: { en: "REST API Layer", ar: "طبقة REST API" }, detail: { en: "Auth & orchestration", ar: "التحقق والتنسيق" } },
      { label: { en: "Modular WP Plugins", ar: "إضافات معيارية" }, detail: { en: "Fleet, lounge, vendors", ar: "الأسطول والصالات" } },
      { label: { en: "WooCommerce Core", ar: "نواة WooCommerce" }, detail: { en: "Centralised checkout", ar: "دفع مركزي" } },
      { label: { en: "Angular Ops Portal", ar: "بوابة Angular" }, detail: { en: "Fulfilment & admin", ar: "التنفيذ والإدارة" } }
    ],
    technicalApproach: {
      en: [
        "Selected a modular WordPress/WooCommerce plugin backend to leverage battle-tested cart, tax, order and payment hooks while encapsulating aviation-specific scheduling and vendor rules in clean domain plugins.",
        "Built custom REST contracts bridging Next.js passenger flows and Angular operations dashboards.",
        "Designed order decomposition so a single passenger checkout can dispatch independent fulfilment requests to retail and transport vendors."
      ],
      ar: [
        "اختيار خادم WordPress/WooCommerce معياري للاستفادة من منظومة الدفع والطلبات الجاهزة مع عزل منطق الحجوزات والمزوّدين في إضافات مستقلة.",
        "تصميم عقود REST API لربط تجربة المسافر بـ Next.js ولوحة العمليات بـ Angular.",
        "تفكيك الطلب الموحد لتوجيه طلبات تنفيذ مستقلة لكل بائع تجزئة أو مزوّد نقل."
      ]
    },
    keyDecisions: {
      en: [
        "Modular plugin-based backend over bespoke payment/cart reinvention — accelerating commerce foundations while isolating domain complexity.",
        "Separate passenger storefront (Next.js) and internal operations portal (Angular) so operational workflows never bloat customer-facing bundles."
      ],
      ar: [
        "اعتماد الإضافات المعيارية لتسريع أسس التجارة الإلكترونية مع عزل تعقيد حجوزات المطار.",
        "فصل واجهة المسافرين عن بوابة العمليات الداخلية للحفاظ على خفة الأداء."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "Combining stock-based physical products and capacity/time-based reservations in a single cart requires strict pre-checkout availability locking and clear cancellation rules.",
        "Platform modules are being delivered in phases; core storefront, transport plugin architecture and vendor workflows are progressing while full settlement and live rollout remain phased."
      ],
      ar: [
        "دمج المنتجات المادية مع الحجوزات الزمنية في سلة واحدة يتطلب تحققاً دقيقاً من التوفر وقواعد إلغاء واضحة.",
        "يتم تسليم وحدات المنصة على مراحل، مع التمييز بين الوحدات المنفّذة والمراحل المخطط لها."
      ]
    },
    techStack: ["React", "Next.js", "WordPress", "WooCommerce", "Custom PHP Plugins", "Angular", "REST APIs", "MySQL / MariaDB"],
    outcomes: {
      en: [
        "Established a clean modular architecture supporting both physical airport retail pickup and time-based passenger services.",
        "Validated custom transport/fleet plugin patterns and headless API integration."
      ],
      ar: [
        "تأسيس معمارية معيارية موحدة تدعم تسوق المطار والخدمات المرتبطة بالوقت معاً.",
        "التحقق من نمط إضافات النقل والأسطول وتكامل الواجهات اللامركزية."
      ]
    },
    statusNote: {
      en: "In development (phased delivery). Core architecture, storefront integration and custom transport plugin modules are implemented/in progress; complete platform rollout and settlement phases are not yet live. Confidential client details are omitted.",
      ar: "قيد التطوير على مراحل. المعمارية الأساسية وتكامل الواجهة وإضافات النقل قيد التنفيذ؛ الإطلاق الكامل ليس حياً بعد مع الحفاظ على سرية بيانات العميل."
    },
    publicLinks: [],
    relatedArticleTags: ["architecture", "api", "systemdesign"],
    diagramKey: "airport",
    seo: {
      title: {
        en: "Airport Commerce Platform Case Study | Sanu Khan",
        ar: "دراسة حالة منصة تجارة المطارات | سانو خان"
      },
      description: {
        en: "Headless multi-vendor airport commerce architecture unifying retail pickup, lounges, shuttles and fleet bookings with Next.js, WooCommerce and Angular.",
        ar: "معمارية منصة تجارة مطارات متعددة البائعين توحّد التجزئة والصالات والنقل."
      }
    }
  },
  {
    id: "cs-06",
    number: "06",
    slug: "enterprise-retail-integration",
    featured: true,
    publishedAt: "2026-10-22",
    lastModified: "2026-12-16",
    status: "Delivered",
    category: {
      en: "Enterprise Integration / Retail / Distributed Systems",
      ar: "تكامل الأنظمة المؤسسية / التجزئة / الأنظمة الموزعة"
    },
    title: {
      en: "Enterprise Retail Integration Platform",
      ar: "منصة تكامل أنظمة التجزئة المؤسسية"
    },
    subtitle: {
      en: "Connecting complex commerce ecosystems through events and APIs",
      ar: "ربط منظومات التجارة المعقدة عبر الأحداث وواجهات البرمجة"
    },
    shortDescription: {
      en: "Event-driven integration services synchronising large product catalogues, pricing, inventory and post-sales order fulfilment across SAP, PIM, Shopify and Kibo.",
      ar: "خدمات تكامل موجهة بالأحداث لمزامنة كتالوجات المنتجات الضخمة والأسعار والمخزون وتنفيذ الطلبات بين SAP و PIM و Shopify و Kibo."
    },
    overview: {
      en: "Large multi-brand retail organisations run specialised enterprise systems for ERP (SAP), product enrichment (PIM) and digital storefronts (Shopify, Kibo). As Tech Lead, I designed and delivered event-driven integration microservices and Azure serverless pipelines that keep product, pricing, inventory and order flows consistent across channels — supporting retail brands including Marks & Spencer, B&Q, ACE and Watsons.",
      ar: "تعتمد مؤسسات التجزئة متعددة العلامات على أنظمة متخصصة لـ ERP (SAP) وإدارة المنتجات (PIM) والمتاجر الرقمية (Shopify و Kibo). بصفتي قائداً تقنياً، صممت وسلّمت خدمات تكامل موجهة بالأحداث وخطوط Azure serverless للحفاظ على اتساق المنتجات والأسعار والمخزون والطلبات لعلامات تشمل Marks & Spencer و B&Q و ACE و Watsons."
    },
    businessProblem: {
      en: "Batch-only point-to-point scripts break under large retail catalogues and flash-sale inventory updates: storefronts display stale prices or out-of-stock SKUs, while post-sales order routing stalls whenever a downstream endpoint experiences transient outages.",
      ar: "تفشل سكربتات الدُفعات التقليدية أمام الكتالوجات الضخمة وتحديثات المخزون السريعة، فتظهر أسعار غير محدّثة أو منتجات نفدت، وتتوقف مسارات ما بعد البيع عند أي انقطاع عابر."
    },
    roleAndContribution: {
      en: "Tech Lead — architected and led delivery of SAP–PIM, PIM–Shopify and PIM–Kibo integration services, Azure Functions serverless pipelines, event-driven price/inventory sync and post-sales order routing.",
      ar: "قائد تقني — تصميم وقيادة تسليم تكاملات SAP–PIM و PIM–Shopify و PIM–Kibo وخطوط Azure Functions ومزامنة الأسعار والمخزون وتوجيه الطلبات."
    },
    requirements: {
      en: [
        "Reliable synchronisation of large multi-brand product catalogues, pricing and real-time inventory.",
        "Decoupled event ingestion and replayable delivery across Azure Event Hubs, Kafka and RabbitMQ.",
        "Post-sales order routing and fulfilment integration minimising processing delays.",
        "High availability, observability, dead-letter handling and resilient retry semantics."
      ],
      ar: [
        "مزامنة موثوقة لكتالوجات المنتجات والأسعار والمخزون اللحظي لعدة علامات تجارية.",
        "استقبال أحداث مفصول وقابل لإعادة المعالجة عبر Azure Event Hubs و Kafka و RabbitMQ.",
        "تكامل توجيه وتنفيذ طلبات ما بعد البيع لتقليل التأخير التشغيلي.",
        "توافر عالٍ وقابلية رصد ومعالجة رسائل الفشل وإعادة المحاولة الآمنة."
      ]
    },
    architectureSummary: {
      en: "Upstream ERP and PIM changes publish normalised domain events into message brokers (Azure Event Hubs, Kafka, RabbitMQ). Serverless Azure Functions and Node.js microservices consume, transform, persist operational state in Cosmos DB, and fan out idempotent updates to Shopify, Kibo and fulfilment platforms.",
      ar: "تنشر أنظمة ERP و PIM التغييرات كأحداث موحّدة إلى وسطاء الرسائل (Azure Event Hubs و Kafka و RabbitMQ)، ثم تعالجها وظائف Azure Functions وخدمات Node.js المصغرة مع حفظ الحالة في Cosmos DB وتوزيع التحديثات بأمان إلى Shopify و Kibo وأنظمة التنفيذ."
    },
    architectureFlow: [
      { label: { en: "SAP & PIM", ar: "SAP و PIM" }, detail: { en: "Master catalogue & stock", ar: "الكتالوج والمخزون" } },
      { label: { en: "Event Brokers", ar: "وسطاء الأحداث" }, detail: { en: "Event Hubs / Kafka / RMQ", ar: "قنوات غير متزامنة" } },
      { label: { en: "Node.js & Azure Fx", ar: "Node.js و Azure Fx" }, detail: { en: "Transform & route", ar: "تحويل وتوجيه" } },
      { label: { en: "Cosmos DB", ar: "Cosmos DB" }, detail: { en: "Sync state & audit", ar: "حالة المزامنة" } },
      { label: { en: "Shopify / Kibo / OMS", ar: "Shopify و Kibo و OMS" }, detail: { en: "Multi-channel retail", ar: "قنوات التجزئة" } }
    ],
    technicalApproach: {
      en: [
        "Event-driven decoupling via Azure Event Hubs, Kafka and RabbitMQ to absorb traffic bursts without overwhelming storefront APIs.",
        "Serverless Azure Functions and containerised Node.js microservices deployed on Azure Cloud with Docker and Kubernetes.",
        "Cosmos DB persistence for sync state tracking, reconciliation and operational observability.",
        "Structured retry policies, dead-letter queues and correlation IDs for rapid incident triage."
      ],
      ar: [
        "فصل المكونات عبر الأحداث باستخدام Azure Event Hubs و Kafka و RabbitMQ لامتصاص الذروات دون إرهاق واجهات المتاجر.",
        "وظائف Azure Functions وخدمات Node.js المصغرة على سحابة Azure باستخدام Docker و Kubernetes.",
        "حفظ حالة المزامنة والتدقيق في Cosmos DB لتسهيل الرصد والمطابقة.",
        "سياسات إعادة محاولة منظمة وقوائم رسائل فاشلة ومعرفات تتبع لتشخيص الأعطال بسرعة."
      ]
    },
    keyDecisions: {
      en: [
        "Adopted event-driven messaging over synchronous chained HTTP calls so a slow storefront API never blocks ERP updates.",
        "Standardised canonical product, price and inventory payloads between SAP/PIM and channel adapters to avoid N×M point-to-point mappings."
      ],
      ar: [
        "اعتماد الرسائل الموجهة بالأحداث بدلاً من استدعاءات HTTP المتسلسلة حتى لا يوقف بطء قناة واحدة تحديثات ERP.",
        "توحيد هياكل بيانات المنتج والسعر والمخزون لتجنب تعقيد الربط الثنائي المتشابك."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "Handling out-of-order inventory events and API rate limits across third-party commerce platforms requires idempotent consumers and careful throttling.",
        "Eventual consistency demands clear operational dashboards and reconciliation tooling for business teams."
      ],
      ar: [
        "التعامل مع الأحداث غير المرتبة وحدود معدل الاستدعاء في منصات التجارة يتطلب مستهلكين غير مكررين للتأثير وضبطاً لمعدل التدفق.",
        "يتطلب الاتساق النهائي أدوات مطابقة ورصد واضحة لفرق التشغيل."
      ]
    },
    techStack: ["Node.js", "TypeScript", "Azure Functions", "Azure Event Hubs", "Kafka", "RabbitMQ", "Cosmos DB", "Docker", "Kubernetes", "SAP", "PIM", "Shopify", "Kibo"],
    outcomes: {
      en: [
        "Delivered unified product, pricing and inventory synchronisation across multiple retail channels and brands.",
        "Optimised post-sales order routing and fulfilment integration flows to reduce processing delays."
      ],
      ar: [
        "تسليم مزامنة موحّدة للمنتجات والأسعار والمخزون عبر عدة قنوات وعلامات تجارية.",
        "تحسين تدفقات توجيه وتنفيذ طلبات ما بعد البيع وتقليل تأخير المعالجة."
      ]
    },
    statusNote: {
      en: "Delivered in enterprise production environments. Presented at a high architectural level without disclosing internal topologies or confidential operational data.",
      ar: "تم التسليم في بيئات إنتاج مؤسسية. تُعرض المعمارية على مستوى عام دون كشف أي تفاصيل داخلية أو بيانات سرية."
    },
    publicLinks: [],
    relatedArticleTags: ["systemdesign", "architecture", "api", "database"],
    diagramKey: "retail",
    seo: {
      title: {
        en: "Enterprise Retail Integration Case Study — SAP, PIM, Shopify, Kibo | Sanu Khan",
        ar: "دراسة حالة تكامل أنظمة التجزئة المؤسسية | سانو خان"
      },
      description: {
        en: "Event-driven retail integration platform connecting SAP, PIM, Shopify and Kibo with Azure Functions, Event Hubs, Kafka, RabbitMQ, Node.js and Cosmos DB.",
        ar: "منصة تكامل تجزئة موجهة بالأحداث تربط SAP و PIM و Shopify و Kibo على سحابة Azure."
      }
    }
  },
  {
    id: "cs-07",
    number: "07",
    slug: "agentic-business-service-assistant",
    featured: true,
    publishedAt: "2026-11-13",
    lastModified: "2026-12-16",
    status: "In development",
    category: {
      en: "Enterprise AI / CRM Integration / Workflow Automation",
      ar: "الذكاء الاصطناعي المؤسسي / تكامل CRM / أتمتة سير العمل"
    },
    title: {
      en: "Agentic Business Service Assistant",
      ar: "مساعد خدمات الأعمال الوكيل"
    },
    subtitle: {
      en: "Turning conversations into controlled business transactions",
      ar: "تحويل المحادثات إلى معاملات مؤسسية منضبطة وآمنة"
    },
    shortDescription: {
      en: "An anonymised engineering case study of a conversational business assistant that collects structured service requirements, validates rules, and executes idempotent CRM transactions with explicit approval.",
      ar: "دراسة حالة هندسية لمساعد محادثة ذكي يجمع متطلبات الخدمة بشكل منظم ويتحقق من القواعد وينفّذ معاملات CRM غير مكررة بعد موافقة صريحة."
    },
    overview: {
      en: "Service businesses frequently handle multi-step enquiries — gathering eligibility details, preparing quotations, submitting applications, generating documents and tracking renewals. This anonymised case study examines how to pair natural conversation with strict transactional engineering so an AI assistant can safely drive real CRM workflows.",
      ar: "تتعامل شركات الخدمات مع استفسارات متعددة الخطوات تشمل جمع المتطلبات وإعداد عروض الأسعار وتقديم الطلبات وإصدار المستندات والتجديدات. تستعرض هذه الدراسة كيف يُدمج الحوار الطبيعي مع هندسة معاملات صارمة لتنفيذ تدفقات CRM بأمان."
    },
    businessProblem: {
      en: "Free-form chatbots often drop required fields, create duplicate CRM leads when an API times out, or trigger irreversible business actions before the customer has confirmed the exact terms.",
      ar: "كثيراً ما تسقط روبوتات المحادثة الحرة حقولاً إلزامية، أو تنشئ سجلات مكررة في CRM عند تأخر الاستجابة، أو تنفّذ إجراءات حساسة قبل تأكيد العميل."
    },
    roleAndContribution: {
      en: "Lead architect and developer — designed the separation of conversation state from transaction state, idempotency keys, CRM reconciliation safeguards and explicit approval gates.",
      ar: "المعماري والمطور الرئيسي — تصميم فصل حالة المحادثة عن حالة المعاملة، ومفاتيح عدم التكرار، وضوابط مطابقة CRM، وبوابات الموافقة الصريحة."
    },
    requirements: {
      en: [
        "Guided conversational requirement gathering mapped into typed schemas.",
        "Deterministic business-rule validation before any CRM write.",
        "Explicit user confirmation prior to consequential actions (leads, quotations, applications, renewals).",
        "Idempotency keys, duplicate detection and safe recovery when external CRM responses are uncertain."
      ],
      ar: [
        "جمع متطلبات الخدمة حوارياً وتحويلها إلى نماذج بيانات مهيكلة.",
        "تحقق حتمي من قواعد العمل قبل أي كتابة في نظام CRM.",
        "موافقة صريحة قبل تنفيذ الإجراءات المؤثرة كالعروض والطلبات والتجديدات.",
        "مفاتيح عدم التكرار ومنع السجلات المكررة والتعافي الآمن عند غموض استجابة الخادم."
      ]
    },
    architectureSummary: {
      en: "Conversation state (messages, clarifications, draft slots) is stored separately from authoritative transaction state (validated payloads, approval receipts, idempotency keys, external CRM record IDs). Before any write is retried after a timeout, the service queries external state to verify whether the first attempt already succeeded.",
      ar: "تُحفظ حالة المحادثة بشكل منفصل عن حالة المعاملة المعتمدة (البيانات المتحقّق منها وإيصال الموافقة ومفتاح عدم التكرار ومعرف سجل CRM). وعند غموض استجابة خارجية، يتحقق النظام من الحالة الفعلية قبل أي إعادة محاولة."
    },
    architectureFlow: [
      { label: { en: "Conversation", ar: "المحادثة" }, detail: { en: "Structured intake", ar: "جمع منظم" } },
      { label: { en: "Rule Validation", ar: "التحقق من القواعد" }, detail: { en: "Schema & checks", ar: "فحص حتمي" } },
      { label: { en: "Explicit Approval", ar: "موافقة صريحة" }, detail: { en: "Summary confirm", ar: "تأكيد الملخص" } },
      { label: { en: "Idempotent Executor", ar: "منفّذ غير مكرر" }, detail: { en: "Dedup & verify", ar: "منع التكرار" } },
      { label: { en: "CRM & Documents", ar: "CRM والمستندات" }, detail: { en: "Audited outcome", ar: "نتيجة موثّقة" } }
    ],
    technicalApproach: {
      en: [
        "Node.js/Fastify API owning authoritative ticket, turn queue and transaction tables in PostgreSQL.",
        "Redis for ephemeral session context and coordination.",
        "Deterministic pre-flight duplicate checks against CRM records before lead/quotation creation.",
        "Recovery workflow that reconciles uncertain HTTP timeouts by querying CRM state instead of blind retries."
      ],
      ar: [
        "واجهة Node.js/Fastify تدير جداول التذاكر وطابور الأدوار والمعاملات في PostgreSQL.",
        "استخدام Redis لسياق الجلسة المؤقت والتنسيق.",
        "فحص استباقي لمنع التكرار في CRM قبل إنشاء السجلات والعروض.",
        "آلية تعافٍ تتحقق من نتيجة المعاملة الفعلية في CRM بدلاً من إعادة المحاولة العشوائية."
      ]
    },
    keyDecisions: {
      en: [
        "Strict separation of conversational state and transactional state so prompt retries never corrupt business records.",
        "Never auto-retry a non-idempotent CRM mutation on an unknown timeout without verifying external state first."
      ],
      ar: [
        "فصل صارم بين حالة المحادثة وحالة المعاملة حتى لا تؤدي إعادة توليد النص إلى فساد السجلات.",
        "منع إعادة المحاولة التلقائية لأي عملية كتابة غير متكافئة قبل التحقق من الحالة الخارجية."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "Keeping the conversational flow natural while still enforcing complete, valid structured inputs for downstream CRM APIs.",
        "Presented strictly as an anonymised engineering case study — no customer data, identity documents, CRM endpoints or proprietary business rules are exposed."
      ],
      ar: [
        "الحفاظ على سلاسة المحادثة مع ضمان اكتمال وصحة البيانات المهيكلة المطلوبة لأنظمة CRM.",
        "تُعرض الحالة بشكل مجهول تماماً دون أي بيانات عملاء أو نقاط اتصال خاصة أو قواعد عمل سرية."
      ]
    },
    techStack: ["TypeScript", "Next.js", "Node.js", "Fastify", "PostgreSQL", "Redis", "n8n", "CRM APIs"],
    outcomes: {
      en: [
        "Reusable reference architecture (`ai-service-agent`) demonstrating durable turn queues, explicit approval gates and idempotent external execution."
      ],
      ar: [
        "معمارية مرجعية قابلة لإعادة الاستخدام (`ai-service-agent`) توضح طوابير المعالجة وبوابات الموافقة والتنفيذ غير المكرر."
      ]
    },
    statusNote: {
      en: "In development as an anonymised engineering reference architecture. No confidential client data, private endpoints or internal rules are published.",
      ar: "قيد التطوير كدراسة حالة ومعمارية مرجعية مجهولة الهوية دون نشر أي بيانات أو قواعد عمل خاصة."
    },
    publicLinks: [
      { label: { en: "GitHub: ai-service-agent", ar: "مستودع ai-service-agent" }, url: "https://github.com/sanukhandev/ai-service-agent" }
    ],
    relatedArticleTags: ["agents", "automation", "ai", "systemdesign"],
    diagramKey: "assistant",
    seo: {
      title: {
        en: "Agentic Business Service Assistant Case Study | Sanu Khan",
        ar: "دراسة حالة مساعد خدمات الأعمال الوكيل | سانو خان"
      },
      description: {
        en: "How to turn AI conversations into safe, idempotent CRM transactions with explicit approval gates and separated transaction state.",
        ar: "كيف نحول محادثات الذكاء الاصطناعي إلى معاملات CRM آمنة وغير مكررة بضوابط موافقة صريحة."
      }
    }
  },
  {
    id: "cs-08",
    number: "08",
    slug: "digital-workplace-microsoft-365",
    featured: true,
    publishedAt: "2026-10-22",
    lastModified: "2026-12-16",
    status: "Delivered",
    category: {
      en: "Microsoft 365 / SharePoint / Automation",
      ar: "Microsoft 365 / SharePoint / الأتمتة المؤسسية"
    },
    title: {
      en: "Digital Workplace & Microsoft 365",
      ar: "بيئة العمل الرقمية و Microsoft 365"
    },
    subtitle: {
      en: "Connecting people, information and enterprise workflows",
      ar: "ربط الموظفين بالمعلومات وتدفقات العمل المؤسسية"
    },
    shortDescription: {
      en: "Custom SharePoint Framework (SPFx) intranet, delta-synced Zoho Recruit job publishing, Power Automate approvals and planned permission-aware document discovery.",
      ar: "بوابة SharePoint داخلية مخصصة بـ SPFx، ومزامنة تفاضلية لوظائف Zoho Recruit، وموافقات Power Automate، مع خطط لاستكشاف المستندات حسب الصلاحيات."
    },
    overview: {
      en: "Enterprise intranets succeed when employees actually use them to find trusted information and complete everyday requests quickly. Built on SharePoint Framework (SPFx) and Microsoft 365, this solution combines custom responsive intranet web parts, automated recruitment synchronisation with Zoho Recruit and Power Automate approval workflows.",
      ar: "تنجح البوابات الداخلية عندما تساعد الموظفين فعلاً على الوصول للمعلومات وإنجاز طلباتهم اليومية بسلاسة. بُني هذا الحل فوق SharePoint Framework (SPFx) و Microsoft 365 ليجمع بين مكونات بوابة مخصصة ومزامنة التوظيف مع Zoho Recruit وتدفقات الموافقات عبر Power Automate."
    },
    businessProblem: {
      en: "Internal announcements, documents and open roles were scattered across email threads and external portals. Meanwhile, naive polling against third-party recruitment APIs wasted rate quotas and created stale internal listings.",
      ar: "كانت الإعلانات والمستندات والوظائف الداخلية مبعثرة بين البريد والمنصات الخارجية، بينما تسبّب السحب الكامل المتكرر من واجهات التوظيف في استهلاك الحصص وتكرار البيانات."
    },
    roleAndContribution: {
      en: "Lead SPFx and integration engineer — built custom SPFx web parts, designed the Zoho Recruit ↔ SharePoint delta synchronisation flow, configured Power Automate approvals and defined the roadmap for permission-aware document discovery.",
      ar: "مهندس SPFx والتكامل — بناء مكونات SPFx المخصصة، وتصميم المزامنة التفاضلية بين Zoho Recruit و SharePoint، وإعداد تدفقات Power Automate، ووضع خارطة استكشاف المستندات."
    },
    requirements: {
      en: [
        "Responsive enterprise intranet UI built natively on SharePoint Framework (SPFx).",
        "Automated Zoho Recruit to SharePoint synchronisation transferring only changed records.",
        "Automated internal job notifications and Power Automate request/approval workflows.",
        "Respect Microsoft 365 permission boundaries across documents and employee views."
      ],
      ar: [
        "واجهة بوابة مؤسسية متجاوبة مبنية على SharePoint Framework (SPFx).",
        "مزامنة آلية بين Zoho Recruit و SharePoint تنقل السجلات المتغيرة فقط.",
        "إشعارات وظائف آلية وتدفقات طلبات وموافقات عبر Power Automate.",
        "الالتزام الكامل بحدود صلاحيات Microsoft 365 للمستندات والصفحات."
      ]
    },
    architectureSummary: {
      en: "SPFx web parts render curated intranet views directly inside SharePoint Online using Microsoft Graph and SharePoint REST APIs. Background Power Automate / integration flows sync changed records from Zoho Recruit into managed SharePoint lists, eliminating redundant API calls per employee page load.",
      ar: "تُعرض مكونات SPFx مباشرة داخل SharePoint Online عبر Microsoft Graph و SharePoint REST، بينما تزامن تدفقات Power Automate السجلات المتغيرة فقط من Zoho Recruit إلى قوائم SharePoint لتقليل استدعاءات API غير الضرورية."
    },
    architectureFlow: [
      { label: { en: "Zoho Recruit", ar: "Zoho Recruit" }, detail: { en: "Delta records", ar: "السجلات المتغيرة" } },
      { label: { en: "Power Automate", ar: "Power Automate" }, detail: { en: "Sync & approvals", ar: "مزامنة وموافقات" } },
      { label: { en: "SharePoint Lists", ar: "قوائم SharePoint" }, detail: { en: "Cached published state", ar: "حالة منشورة مخبّأة" } },
      { label: { en: "Microsoft Graph", ar: "Microsoft Graph" }, detail: { en: "Permission-aware", ar: "حسب الصلاحيات" } },
      { label: { en: "SPFx Intranet UI", ar: "بوابة SPFx" }, detail: { en: "Employee workspace", ar: "مساحة الموظف" } }
    ],
    technicalApproach: {
      en: [
        "Delta-based synchronisation between Zoho Recruit and SharePoint lists so unchanged postings do not trigger redundant writes or API throttling.",
        "Decoupled reading (employees read fast SharePoint list items) from upstream API polling.",
        "Custom TypeScript/React SPFx web parts styled for consistent enterprise responsiveness.",
        "Power Automate flows for internal job alerts, structured requests and multi-level approvals."
      ],
      ar: [
        "مزامنة تفاضلية بين Zoho Recruit وقوائم SharePoint لتجنب الكتابة المتكررة واستهلاك حدود API.",
        "فصل قراءة الموظفين السريعة من قوائم SharePoint عن الاستعلام الدوري من الأنظمة الخارجية.",
        "مكونات SPFx مخصصة بـ TypeScript و React متجاوبة مع جميع الشاشات.",
        "تدفقات Power Automate للتنبيهات الوظيفية والطلبات والموافقات متعددة المستويات."
      ]
    },
    keyDecisions: {
      en: [
        "Published synchronised data into native SharePoint lists rather than calling Zoho Recruit live from the browser — cutting API load and keeping security credentials off the client.",
        "Used native Microsoft 365 permissions rather than duplicating an external access-control database."
      ],
      ar: [
        "نشر البيانات المتزامنة في قوائم SharePoint بدلاً من استدعاء Zoho Recruit مباشرة من المتصفح لتقليل الحمل وحماية بيانات الاعتماد.",
        "الاعتماد على صلاحيات Microsoft 365 الأصلية بدلاً من تكرار قاعدة صلاحيات منفصلة."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "Clearly distinguishing delivered capabilities (SPFx intranet, Zoho Recruit delta sync, automated job notifications and Power Automate approvals) from planned roadmap concepts (advanced permission-aware 'My Space' document discovery and employee self-service referral portals).",
        "Working cleanly within SharePoint Online throttling limits and tenant governance policies."
      ],
      ar: [
        "الفصل الواضح بين القدرات المسلّمة (بوابة SPFx ومزامنة Zoho Recruit والموافقات) وبين الميزات المخطط لها مستقبلاً (استكشاف المستندات المتقدم وبوابة الإحالات الذاتية).",
        "العمل بانضباط ضمن حدود معدل الطلبات وحوكمة SharePoint Online."
      ]
    },
    techStack: ["SharePoint Framework (SPFx)", "Microsoft 365", "Microsoft Graph", "Power Automate", "TypeScript", "React", "Zoho Recruit API"],
    outcomes: {
      en: [
        "Delivered an enterprise SPFx intranet streamlining internal operations, published updates and document workflows.",
        "Reduced unnecessary third-party recruitment API calls through delta-synced SharePoint list caching."
      ],
      ar: [
        "تسليم بوابة SPFx مؤسسية حسّنت العمليات الداخلية وتدفقات المستندات.",
        "تقليل استدعاءات واجهة التوظيف غير الضرورية عبر المزامنة التفاضلية والتخزين في قوائم SharePoint."
      ]
    },
    statusNote: {
      en: "Intranet portal, Zoho Recruit delta sync and Power Automate workflows are delivered. Advanced document discovery ('My Space') and self-service employee referral experiences are planned roadmap concepts.",
      ar: "تم تسليم البوابة الداخلية ومزامنة Zoho Recruit وتدفقات Power Automate، بينما تمثل ميزات استكشاف المستندات المتقدم وبوابة الإحالات الذاتية مفاهيم مخططة للمرحلة القادمة."
    },
    publicLinks: [],
    relatedArticleTags: ["automation", "api", "architecture"],
    diagramKey: "workplace",
    seo: {
      title: {
        en: "Digital Workplace & Microsoft 365 Case Study | Sanu Khan",
        ar: "دراسة حالة بيئة العمل الرقمية و Microsoft 365 | سانو خان"
      },
      description: {
        en: "Enterprise SharePoint Framework (SPFx) intranet, Zoho Recruit delta synchronisation and Power Automate workflows on Microsoft 365.",
        ar: "بوابة SharePoint داخلية بـ SPFx ومزامنة Zoho Recruit وأتمتة Microsoft 365."
      }
    }
  }
];
const EXPERIENCE = [
  {
    id: "techcarrot",
    role: { en: "Tech Lead", ar: "قائد تقني (Tech Lead)" },
    company: "techcarrot LLC",
    location: { en: "Dubai, UAE", ar: "دبي، الإمارات" },
    period: { en: "February 2022 – Present", ar: "فبراير 2022 – الحاضر" },
    summary: {
      en: "Leading enterprise architecture and platform engineering initiatives across Al-Futtaim EIT client engagements, spanning retail commerce integrations, serverless event-driven pipelines, B2B loyalty modules, automotive platforms, multi-tenant HR SaaS and Microsoft 365 intranets.",
      ar: "قيادة مبادرات معمارية المؤسسات وهندسة المنصات عبر مشاريع عميل Al-Futtaim EIT، وتشمل تكامل منصات التجزئة وخطوط الأحداث السحابية ووحدات الولاء B2B ومنصات السيارات ومنصات الموارد البشرية متعددة المستأجرين وحلول Microsoft 365."
    },
    highlights: {
      en: [
        "Enterprise retail integrations across SAP, PIM, Shopify and Kibo for brands including Marks & Spencer, B&Q, ACE and Watsons.",
        "Event-driven product, pricing and inventory synchronisation using Azure Functions, Azure Event Hubs, Kafka, RabbitMQ, Node.js and Cosmos DB.",
        "Post-sales order routing and fulfilment integrations, plus Blue Rewards B2B modules (25% faster partner onboarding, 15% higher validation accuracy).",
        "Used-car centralisation platform (MEAN stack), multi-tenant HR management SaaS (MERN microservices) and SPFx SharePoint intranet.",
        "Technical leadership, Python analytics support and mentoring a team of developers."
      ],
      ar: [
        "تكاملات تجزئة مؤسسية بين SAP و PIM و Shopify و Kibo لعلامات تجارية تشمل Marks & Spencer و B&Q و ACE و Watsons.",
        "مزامنة موجهة بالأحداث للمنتجات والأسعار والمخزون عبر Azure Functions و Azure Event Hubs و Kafka و RabbitMQ و Node.js و Cosmos DB.",
        "تكاملات توجيه وتنفيذ الطلبات بعد البيع، ووحدات Blue Rewards B2B (تحسين سرعة انضمام الشركاء بنسبة 25% ودقة التحقق بنسبة 15%).",
        "منصة توحيد السيارات المستعملة، ومنصة موارد بشرية SaaS متعددة المستأجرين، وبوابة SharePoint داخلية عبر SPFx.",
        "القيادة التقنية ودعم تحليلات البيانات ببايثون وتوجيه فريق من المطورين."
      ]
    },
    iconKey: "techcarrot"
  },
  {
    id: "28-light-bulbs",
    role: { en: "Frontend Developer (Contract)", ar: "مطور واجهات أمامية (عقد)" },
    company: "28 Light Bulbs",
    location: { en: "Dubai, UAE", ar: "دبي، الإمارات" },
    period: { en: "October 2021 – January 2022", ar: "أكتوبر 2021 – يناير 2022" },
    summary: {
      en: "Engineered frontend workflows for a SaaS ERP tailored to interior design consultants and agencies, covering Gantt-based project scheduling, budget calculation services and workforce operational intelligence.",
      ar: "تطوير واجهات وتدفقات عمل لنظام ERP سحابي مصمّم لاستشاريي ومكاتب التصميم الداخلي، بما في ذلك أتمتة الجداول الزمنية بمخططات Gantt وحساب الميزانيات والذكاء التشغيلي للقوى العاملة."
    },
    highlights: {
      en: [
        "Implemented Gantt chart workflow automation for multi-stage interior design project delivery.",
        "Built structured service workflows for budget calculation and cost tracking.",
        "Contributed operational intelligence views for workforce utilisation and management."
      ],
      ar: [
        "تنفيذ أتمتة تدفقات العمل بمخططات Gantt لإدارة مشاريع التصميم الداخلي.",
        "بناء تدفقات خدمة منظمة لحساب الميزانيات وتتبع التكاليف.",
        "المساهمة في واجهات الذكاء التشغيلي لإدارة وتخطيط القوى العاملة."
      ]
    },
    iconKey: "lightbulbs"
  },
  {
    id: "tpconnects",
    role: { en: "Full-Stack Developer", ar: "مطور برمجيات متكامل (Full-Stack)" },
    company: "TPConnects Technologies",
    location: { en: "Dubai, UAE", ar: "دبي، الإمارات" },
    period: { en: "March 2021 – October 2021", ar: "مارس 2021 – أكتوبر 2021" },
    summary: {
      en: "Developed aviation distribution and retailing platforms including B2B airline ticketing marketplaces, NDC airline content management and airline aggregator solutions.",
      ar: "تطوير منصات توزيع وتجزئة الطيران، بما في ذلك أسواق تذاكر الطيران B2B، وإدارة محتوى NDC لشركات الطيران، وحلول تجميع عروض الطيران."
    },
    highlights: {
      en: [
        "Airline ticketing B2B marketplace built with Node.js, React and Java microservices.",
        "B2C NDC airline content management platform using Node.js, React and Java Spring Boot.",
        "B2B airline aggregator solution built with Node.js, Angular and Java microservices."
      ],
      ar: [
        "سوق تذاكر الطيران B2B باستخدام Node.js و React وخدمات Java المصغرة.",
        "منصة إدارة محتوى NDC لشركات الطيران باستخدام Node.js و React و Java Spring Boot.",
        "حل تجميع عروض شركات الطيران B2B باستخدام Node.js و Angular وخدمات Java المصغرة."
      ]
    },
    iconKey: "tpconnects"
  },
  {
    id: "candour",
    role: { en: "Research and Development Engineer", ar: "مهندس بحث وتطوير (R&D)" },
    company: "Candour Automation Technik",
    location: { en: "Kerala, India", ar: "كيرالا، الهند" },
    period: { en: "September 2016 – December 2020", ar: "سبتمبر 2016 – ديسمبر 2020" },
    summary: {
      en: "Built end-to-end products across automotive, e-commerce, asset management, resource planning and enterprise software, shipping web, mobile and backend systems across multiple stacks.",
      ar: "تطوير منتجات متكاملة في قطاعات السيارات والتجارة الإلكترونية وإدارة الأصول وتخطيط الموارد والبرمجيات المؤسسية عبر تقنيات الويب والهاتف والخوادم."
    },
    highlights: {
      en: [
        "Garage Management System and Roadside Assistance Management (Angular, Java Spring Boot / Hibernate).",
        "Video conferencing career-guidance app (React, Python Django) and Request & Asset Management (Android Java, React).",
        "Marble Imports & Exports ERP (PHP, MSSQL), Trading & Retail Management (Spring Boot) and spare-parts WooCommerce platform.",
        "Released a standalone Accounting & Invoicing product (Node.js) alongside corporate websites."
      ],
      ar: [
        "نظام إدارة ورش السيارات ونظام المساعدة على الطريق (Angular و Java Spring Boot).",
        "تطبيق استشارات مهنية عبر الفيديو (React و Python Django) ونظام إدارة الطلبات والأصول (Android و React).",
        "نظام تخطيط موارد لاستيراد وتصدير الرخام (PHP و MSSQL) ونظام إدارة التجزئة والتجارة (Spring Boot) ومنصة قطع غيار.",
        "إطلاق منتج محاسبة وفوترة مستقل بـ Node.js إلى جانب مواقع شركات متعددة."
      ]
    },
    iconKey: "candour"
  },
  {
    id: "softonic",
    role: { en: "Junior Network Engineer", ar: "مهندس شبكات مبتدئ" },
    company: "Softonic Technologies",
    location: { en: "Kerala, India", ar: "كيرالا، الهند" },
    period: { en: "January 2016 – September 2016", ar: "يناير 2016 – سبتمبر 2016" },
    summary: {
      en: "Hands-on foundation in network design and implementation, routing protocols, security hardening, Windows Server administration and workstation provisioning.",
      ar: "تأسيس عملي في تصميم وتنفيذ الشبكات، وبروتوكولات التوجيه، وتطبيق الأمن الشبكي، وإدارة خوادم Windows، وتهيئة محطات العمل."
    },
    highlights: {
      en: [
        "Network implementation, routing protocols, security configuration and verification.",
        "Windows Server administration, user role definition and workstation setup."
      ],
      ar: [
        "تنفيذ الشبكات وإعداد بروتوكولات التوجيه والأمان واختبارها.",
        "إدارة خوادم Windows وتعريف صلاحيات المستخدمين وتهيئة الأجهزة."
      ]
    },
    iconKey: "softonic"
  },
  {
    id: "pro-wins",
    role: { en: "Systems Administrator", ar: "مسؤول أنظمة" },
    company: "Pro Wins Agri System",
    location: { en: "Kerala, India", ar: "كيرالا، الهند" },
    period: { en: "September 2015 – December 2015", ar: "سبتمبر 2015 – ديسمبر 2015" },
    summary: {
      en: "Managed local network operations, internal systems administration and day-to-day operational coordination.",
      ar: "إدارة الشبكة المحلية والأنظمة الداخلية والتنسيق التشغيلي اليومي."
    },
    highlights: {
      en: [
        "Local network and systems administration.",
        "Operational systems support and coordination."
      ],
      ar: [
        "إدارة الشبكات والأنظمة المحلية.",
        "دعم الأنظمة التشغيلية والتنسيق الإداري."
      ]
    },
    iconKey: "prowins"
  },
  {
    id: "independent-consultant",
    role: { en: "Independent Software Consultant", ar: "مستشار برمجيات مستقل" },
    company: "Independent Practice",
    location: { en: "Global / Dubai, UAE", ar: "دولي / دبي، الإمارات" },
    period: { en: "2010 – Present", ar: "2010 – الحاضر" },
    isParallel: true,
    summary: {
      en: "Parallel independent consulting, software engineering, technology research and digital transformation initiatives — delivering 100+ software solutions across real estate, healthcare, aviation, commerce and automation.",
      ar: "عمل استشاري وبحثي وتطويري مستقل بالتوازي مع المسار الوظيفي — تسليم أكثر من 100 حل برمجي في العقارات والرعاية الصحية والطيران والتجارة الإلكترونية والأتمتة."
    },
    highlights: {
      en: [
        "Real Estate ERP (Web + Mobile), Medical Laboratory SaaS, Learning Management Systems and Airline booking platforms.",
        "AI chatbot platforms, Python process automation, Shopify/PWA e-commerce and food delivery systems.",
        "Micro-APIs for vehicle onboard-system connectors and ongoing open-source research (ZaakiyJS, ZaakiyVerse)."
      ],
      ar: [
        "نظام ERP عقاري (ويب وموبايل)، ومنصات SaaS للمختبرات الطبية، وأنظمة إدارة التعلّم، ومنصات حجز الطيران.",
        "منصات محادثة بالذكاء الاصطناعي، وأتمتة العمليات ببايثون، ومتاجر Shopify/PWA وتطبيقات توصيل.",
        "واجهات برمجية مصغرة لربط أنظمة المركبات، وبحث مستمر في المصادر المفتوحة (ZaakiyJS و ZaakiyVerse)."
      ]
    },
    iconKey: "consultant"
  }
];
const LEGACY_EXTRA_CASE_STUDIES = [
  {
    id: "cs-legacy-airline",
    number: "09",
    slug: "airline-retailing-aggregation",
    featured: false,
    publishedAt: "2026-10-22",
    lastModified: "2026-12-16",
    status: "Delivered",
    category: {
      en: "Aviation / NDC Retailing / Distributed Microservices",
      ar: "الطيران / تجزئة NDC / الخدمات المصغرة"
    },
    title: {
      en: "Airline NDC Retailing & B2B Aggregation Platform",
      ar: "منصة تجزئة الطيران NDC وتجميع العروض B2B"
    },
    subtitle: {
      en: "Multi-supplier B2B airline ticketing marketplace, NDC content management, and aggregator architecture",
      ar: "سوق تذاكر الطيران B2B وإدارة محتوى NDC وحلول تجميع عروض شركات الطيران"
    },
    shortDescription: {
      en: "Full-stack aviation distribution engineering across B2B airline ticketing marketplaces, B2C NDC content management, and airline aggregators using Node.js, React, Angular, and Java Spring Boot microservices.",
      ar: "هندسة منصات توزيع وتجزئة الطيران وإدارة محتوى NDC باستخدام Node.js و React و Angular و Java Spring Boot."
    },
    overview: {
      en: "Modern airline retailing moves beyond legacy GDS fare filings toward IATA NDC (New Distribution Capability) offers and ancillaries. At TPConnects Technologies in Dubai, I worked across B2B ticketing marketplaces, B2C NDC content management, and B2B airline aggregator solutions connecting travel agencies with airline supply.",
      ar: "تنتقل تجزئة الطيران الحديثة نحو معيار IATA NDC للعروض والخدمات الإضافية. خلال عملي في TPConnects Technologies في دبي، ساهمت في تطوير أسواق تذاكر الطيران B2B وإدارة محتوى NDC ومنصات تجميع عروض الطيران."
    },
    businessProblem: {
      en: "Travel agencies and aggregators must query multiple airline and GDS sources concurrently, normalise disparate offer/seat/baggage schemas, and preserve booking accuracy under tight response-time budgets.",
      ar: "تحتاج وكالات السفر ومنصات التجميع إلى الاستعلام المتزامن من عدة شركات طيران وتوحيد هياكل العروض والأسعار مع الحفاظ على دقة الحجز وزمن استجابة منخفض."
    },
    roleAndContribution: {
      en: "Full-Stack Developer — built Node.js API layers, React and Angular web interfaces, and integrated with Java Spring Boot microservices across B2B marketplace, B2C NDC, and aggregator modules.",
      ar: "مطور متكامل — بناء طبقات Node.js وواجهات React و Angular والتكامل مع خدمات Java Spring Boot المصغرة."
    },
    requirements: {
      en: [
        "Unified flight search, offer comparison, and booking flows across multiple airline suppliers.",
        "Support for IATA NDC content management and ancillary merchandising.",
        "Responsive B2B agency portals and B2C booking interfaces backed by Java microservices."
      ],
      ar: [
        "بحث موحد ومقارنة عروض وتدفقات حجز عبر عدة مزوّدي طيران.",
        "دعم إدارة محتوى NDC والخدمات الإضافية.",
        "بوابات B2B وواجهات B2C متصلة بخدمات Java المصغرة."
      ]
    },
    architectureSummary: {
      en: "React and Angular client applications communicate with Node.js API aggregation layers backed by Java Spring Boot microservices responsible for supplier normalization, offer pricing, and booking orchestration.",
      ar: "تتواصل واجهات React و Angular مع طبقات Node.js المتصلة بخدمات Java Spring Boot المصغرة المسؤولة عن توحيد العروض والتسعير وإدارة الحجوزات."
    },
    architectureFlow: [
      { label: { en: "React / Angular UI", ar: "واجهات React / Angular" } },
      { label: { en: "Node.js BFF / API", ar: "طبقة Node.js API" } },
      { label: { en: "Java Spring Services", ar: "خدمات Java Spring" } },
      { label: { en: "NDC & Airline Supply", ar: "مزوّدو NDC والطيران" } }
    ],
    technicalApproach: {
      en: [
        "Built B2B marketplace workflows with Node.js, React, and Java microservices.",
        "Delivered B2C NDC content management features using Node.js, React, and Java Spring Boot.",
        "Contributed to B2B airline aggregator modules using Node.js, Angular, and Java microservices."
      ],
      ar: [
        "بناء تدفقات سوق تذاكر الطيران B2B بـ Node.js و React و Java.",
        "تطوير وحدات إدارة محتوى NDC بـ Node.js و React و Java Spring Boot.",
        "المساهمة في حلول تجميع عروض الطيران بـ Node.js و Angular و Java."
      ]
    },
    keyDecisions: {
      en: [
        "Separated Node.js frontend-facing orchestration from Java domain microservices to keep UI iteration fast while maintaining strict backend contracts."
      ],
      ar: [
        "فصل طبقة التنسيق الأمامية بـ Node.js عن خدمات النطاق الخلفية بـ Java للحفاظ على سرعة التطوير وانضباط العقود."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "Managing variable airline supplier latency and offer expiration windows requires explicit timeout budgets and re-pricing checks prior to ticketing."
      ],
      ar: [
        "إدارة تفاوت زمن استجابة مزوّدي الطيران وصلاحية العروض يتطلب مهلاً زمنية دقيقة وإعادة تحقق من السعر قبل إصدار التذكرة."
      ]
    },
    techStack: ["Node.js", "React", "Angular", "Java", "Spring Boot", "Microservices", "NDC"],
    outcomes: {
      en: [
        "Delivered production features across B2B ticketing marketplace, B2C NDC content management, and B2B airline aggregator platforms."
      ],
      ar: [
        "تسليم ميزات إنتاجية عبر سوق التذاكر B2B وإدارة محتوى NDC ومنصة تجميع عروض الطيران."
      ]
    },
    statusNote: {
      en: "Delivered during tenure at TPConnects Technologies (Dubai, UAE). Presented at a high architectural level without disclosing proprietary airline partner details.",
      ar: "تم التسليم خلال العمل في TPConnects Technologies في دبي، ويُعرض على مستوى معماري عام دون أي بيانات سرية."
    },
    publicLinks: [],
    relatedArticleTags: ["api", "architecture", "systemdesign"],
    diagramKey: "airport",
    seo: {
      title: {
        en: "Airline NDC Retailing & Aggregation Case Study | Sanu Khan",
        ar: "دراسة حالة منصة تجزئة الطيران NDC | سانو خان"
      },
      description: {
        en: "Architecture of B2B airline ticketing marketplaces, NDC content management, and airline aggregators built with Node.js, React, Angular, and Java Spring Boot.",
        ar: "معمارية أسواق تذاكر الطيران B2B وإدارة محتوى NDC باستخدام Node.js و React و Angular و Java."
      }
    }
  },
  {
    id: "cs-legacy-automotive",
    number: "10",
    slug: "automotive-omnichannel-platform",
    featured: false,
    publishedAt: "2026-10-22",
    lastModified: "2026-12-16",
    status: "Delivered",
    category: {
      en: "Automotive / Omnichannel Commerce / MEAN Stack",
      ar: "السيارات / التجارة متعددة القنوات / MEAN Stack"
    },
    title: {
      en: "Automotive Omnichannel & Used-Car Centralisation Platform",
      ar: "منصة توحيد السيارات المستعملة متعددة القنوات"
    },
    subtitle: {
      en: "Centralising multi-location used-car inventory and customer journeys into an omnichannel platform",
      ar: "توحيد مخزون السيارات المستعملة ورحلة العملاء عبر قنوات متعددة"
    },
    shortDescription: {
      en: "Built a Used-Car Centralisation Platform providing a unified omnichannel vehicle discovery and operational experience using the MEAN stack.",
      ar: "بناء منصة موحدة لإدارة وعرض مخزون السيارات المستعملة عبر قنوات متعددة باستخدام حزمة MEAN."
    },
    overview: {
      en: "Multi-branch automotive groups often manage used-car inventory, vehicle specifications, pricing, and customer enquiries across disconnected showroom systems. This Used-Car Centralisation Platform unifies vehicle inventory and customer-facing journeys on a cohesive MEAN stack architecture.",
      ar: "تدير مجموعات السيارات عادةً مخزون السيارات المستعملة ومواصفاتها وأسعارها عبر أنظمة فروع متفرقة. توحّد هذه المنصة المخزون وتجربة العميل ضمن معمارية MEAN متكاملة."
    },
    businessProblem: {
      en: "Fragmented showroom listings created inconsistent vehicle availability, duplicated manual data entry, and disjointed online-to-showroom customer handoffs.",
      ar: "أدى تفرق قوائم المعارض إلى عدم اتساق توفر السيارات وتكرار الإدخال اليدوي وانقطاع تجربة العميل بين الموقع والمعرض."
    },
    roleAndContribution: {
      en: "Tech Lead & Full-Stack Engineer — architected and delivered omnichannel inventory centralisation modules and Angular/Node.js workflows.",
      ar: "قائد تقني ومطور متكامل — تصميم وتسليم وحدات توحيد المخزون وتدفقات Angular و Node.js."
    },
    requirements: {
      en: [
        "Centralised used-car catalogue normalising make, model, trim, inspection state, and availability.",
        "Unified omnichannel experience bridging online vehicle browsing and showroom operations.",
        "Clean REST APIs backed by MongoDB and Node.js."
      ],
      ar: [
        "كتالوج موحد للسيارات المستعملة ينظّم الطراز والمواصفات والحالة والتوفر.",
        "تجربة متعددة القنوات تربط التصفح الرقمي بعمليات المعارض.",
        "واجهات REST API منظمة فوق MongoDB و Node.js."
      ]
    },
    architectureSummary: {
      en: "An Angular frontend connects to Node.js/Express APIs backed by MongoDB, centralising vehicle master attributes, availability state, and customer enquiry workflows across channels.",
      ar: "تتصل واجهة Angular بواجهات Node.js/Express فوق MongoDB لتوحيد بيانات المركبات وحالة التوفر واستفسارات العملاء."
    },
    architectureFlow: [
      { label: { en: "Showroom inventory", ar: "مخزون المعارض" }, detail: { en: "Vehicle attributes and availability from multiple locations.", ar: "مواصفات المركبات وتوفرها من عدة مواقع." } },
      { label: { en: "Node.js / Express API", ar: "واجهات Node.js" }, detail: { en: "Validate and normalise shared fields.", ar: "التحقق من الحقول المشتركة وتوحيدها." } },
      { label: { en: "MongoDB catalogue", ar: "كتالوج MongoDB" }, detail: { en: "Store common search fields and flexible trim details.", ar: "تخزين حقول البحث المشتركة والتفاصيل المتغيرة للفئات." } },
      { label: { en: "Angular customer experience", ar: "تجربة العملاء عبر Angular" }, detail: { en: "Browse vehicles and capture enquiries through the API.", ar: "تصفح المركبات وتسجيل الاستفسارات عبر الواجهة البرمجية." } }
    ],
    technicalApproach: {
      en: [
        "Built structured vehicle catalogue APIs and faceted search filters on MongoDB + Node.js.",
        "Delivered responsive Angular views supporting omnichannel vehicle discovery and enquiry capture."
      ],
      ar: [
        "بناء واجهات كتالوج السيارات والبحث المتقدم بـ MongoDB و Node.js.",
        "تطوير واجهات Angular متجاوبة لتصفح المركبات واستقبال الاستفسارات."
      ]
    },
    keyDecisions: {
      en: [
        "Used MongoDB document schemas to handle diverse vehicle attributes cleanly across makes and trim levels while keeping core indexing consistent."
      ],
      ar: [
        "اعتماد مستندات MongoDB لاستيعاب تنوع مواصفات المركبات مع الحفاظ على فهرسة موحّدة."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "The trade-off was flexible vehicle specifications versus consistent search across showrooms. We enforced validation and lookup rules for shared fields used in filters, while MongoDB documents retained trim-specific details. That kept unusual vehicles representable without making the catalogue filters depend on each showroom’s naming."
      ],
      ar: [
        "كان التحدي هو الحفاظ على مرونة مواصفات المركبات مع اتساق البحث عبر المعارض. طبقنا قواعد تحقق وقوائم مرجعية للحقول المشتركة المستخدمة في التصفية، بينما احتفظت مستندات MongoDB بتفاصيل كل فئة."
      ]
    },
    techStack: ["MongoDB", "Express", "Angular", "Node.js", "TypeScript", "REST API"],
    outcomes: {
      en: [
        "Delivered a centralised omnichannel used-car platform unifying vehicle inventory and customer discovery."
      ],
      ar: [
        "تسليم منصة موحدة متعددة القنوات لإدارة وعرض السيارات المستعملة."
      ]
    },
    statusNote: {
      en: "Delivered in enterprise production. Confidential internal details and client identifiers are omitted.",
      ar: "تم التسليم في بيئة إنتاج مؤسسية مع الحفاظ على سرية التفاصيل الداخلية."
    },
    publicLinks: [],
    relatedArticleTags: ["architecture", "api", "database"],
    diagramKey: "retail",
    seo: {
      title: {
        en: "Automotive Omnichannel Platform Case Study | Sanu Khan",
        ar: "دراسة حالة منصة السيارات متعددة القنوات | سانو خان"
      },
      description: {
        en: "How Sanu Khan built a Used-Car Centralisation Platform delivering an omnichannel automotive experience on the MEAN stack.",
        ar: "تصميم وبناء منصة توحيد السيارات المستعملة متعددة القنوات باستخدام MEAN Stack."
      }
    }
  },
  {
    id: "cs-legacy-garage",
    number: "11",
    slug: "garage-management-and-diagnostics",
    featured: false,
    publishedAt: "2026-10-22",
    lastModified: "2026-12-16",
    status: "Delivered",
    category: {
      en: "Automotive / Workshop Operations / Enterprise Java",
      ar: "السيارات / إدارة الورش / Java المؤسسية"
    },
    title: {
      en: "Garage Management, Roadside Assistance & Vehicle Diagnostics",
      ar: "نظام إدارة الورش والمساعدة على الطريق وربط المركبات"
    },
    subtitle: {
      en: "End-to-end automotive workshop workflows, roadside dispatch, spare-parts commerce, and vehicle connector micro-APIs",
      ar: "تدفقات عمل ورش الصيانة والمساعدة على الطريق وتجارة قطع الغيار وواجهات ربط المركبات"
    },
    shortDescription: {
      en: "Comprehensive automotive workshop and roadside assistance suite built with Angular, Java Spring Boot/Hibernate, WooCommerce spare-parts commerce, and vehicle onboard-system connector micro-APIs.",
      ar: "منظومة متكاملة لإدارة ورش السيارات والمساعدة على الطريق وقطع الغيار بـ Angular و Java Spring Boot."
    },
    overview: {
      en: "Automotive service centres manage job cards, technician assignments, spare parts, billing, and roadside assistance calls simultaneously. Across R&D engineering and consulting engagements, I built workshop management, roadside assistance, spare-parts e-commerce, and vehicle onboard-system connector micro-APIs.",
      ar: "تُدير مراكز صيانة السيارات بطاقات العمل والفنيين وقطع الغيار والفوترة وطلبات المساعدة على الطريق في آنٍ واحد. بنيت منظومة إدارة الورش والمساعدة على الطريق ومتجر قطع الغيار وواجهات ربط أنظمة المركبات."
    },
    businessProblem: {
      en: "Paper job cards and disconnected parts inventory caused repair delays, billing discrepancies, and poor visibility into technician workload and vehicle service history.",
      ar: "تسبّبت بطاقات العمل الورقية وتفرق مخزون قطع الغيار في تأخير الصيانة وأخطاء الفوترة وغياب سجل واضح للمركبة."
    },
    roleAndContribution: {
      en: "R&D Software Engineer — designed and implemented the Angular frontend, Java Spring Boot / Hibernate backend services, WooCommerce spare-parts portal, and vehicle connector micro-APIs.",
      ar: "مهندس بحث وتطوير — تصميم وتنفيذ واجهات Angular وخدمات Java Spring Boot/Hibernate ومنصة قطع الغيار."
    },
    requirements: {
      en: [
        "Digital job cards, vehicle service history, technician workflows, and invoicing.",
        "Roadside assistance request intake and dispatch tracking.",
        "Spare-parts and workshop equipment e-commerce integration.",
        "Micro-APIs bridging vehicle onboard connector data with SaaS workflows."
      ],
      ar: [
        "بطاقات عمل رقمية وسجل صيانة للمركبات والفوترة.",
        "استقبال وتوجيه طلبات المساعدة على الطريق.",
        "منصة إلكترونية لقطع الغيار ومعدات الورش.",
        "واجهات برمجية مصغرة لربط بيانات أنظمة المركبة بتطبيقات SaaS."
      ]
    },
    architectureSummary: {
      en: "Modular Angular web applications backed by Java Spring Boot / Hibernate REST services manage workshop and roadside lifecycles, complemented by a PHP/WooCommerce spare-parts storefront and lightweight vehicle connector micro-APIs.",
      ar: "تطبيقات Angular متصلة بخدمات Java Spring Boot و Hibernate لإدارة الورش والمساعدة على الطريق، إلى جانب متجر قطع غيار بـ WooCommerce وواجهات ربط المركبات."
    },
    architectureFlow: [
      { label: { en: "Vehicle & Intake", ar: "المركبة والاستقبال" } },
      { label: { en: "Spring Boot / Hibernate", ar: "خدمات Spring Boot" } },
      { label: { en: "Workshop & Roadside", ar: "الورشة والطريق" } },
      { label: { en: "Parts & Billing", ar: "القطع والفوترة" } }
    ],
    technicalApproach: {
      en: [
        "Built Garage Management and Roadside Assistance applications with Angular and Java Spring Boot / Hibernate.",
        "Delivered a spare-parts and workshop equipment e-commerce store on PHP / WooCommerce.",
        "Developed vehicle make/model utilities (Python) and vehicle onboard-connector micro-APIs."
      ],
      ar: [
        "بناء أنظمة إدارة الورش والمساعدة على الطريق بـ Angular و Java Spring Boot.",
        "تسليم متجر قطع غيار ومعدات ورش بـ PHP و WooCommerce.",
        "تطوير أدوات بيانات المركبات وواجهات ربط أنظمة السيارة."
      ]
    },
    keyDecisions: {
      en: [
        "Used Spring Boot / Hibernate for strongly typed relational integrity across job cards, parts allocation, and invoicing."
      ],
      ar: [
        "اعتماد Spring Boot و Hibernate لضمان تكامل علائقي صارم بين بطاقات العمل والقطع والفواتير."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "Supporting both real-time workshop bay updates and structured spare-parts cataloguing required clean separation between operational tables and storefront listings."
      ],
      ar: [
        "دعم تحديثات الورشة اللحظية مع كتالوج قطع الغيار تطلب فصلاً واضحاً بين جداول التشغيل والمتجر."
      ]
    },
    techStack: ["Angular", "Java", "Spring Boot", "Hibernate", "PHP", "WooCommerce", "Python", "REST APIs"],
    outcomes: {
      en: [
        "Delivered production Garage Management, Roadside Assistance, and spare-parts commerce systems."
      ],
      ar: [
        "تسليم أنظمة إدارة الورش والمساعدة على الطريق وتجارة قطع الغيار."
      ]
    },
    statusNote: {
      en: "Delivered across R&D engineering and independent consulting engagements.",
      ar: "تم التسليم عبر مشاريع البحث والتطوير والاستشارات المستقلة."
    },
    publicLinks: [],
    relatedArticleTags: ["architecture", "api", "database"],
    diagramKey: "realestate",
    seo: {
      title: {
        en: "Garage Management & Vehicle Diagnostics Case Study | Sanu Khan",
        ar: "دراسة حالة إدارة الورش وربط المركبات | سانو خان"
      },
      description: {
        en: "Garage Management, Roadside Assistance, spare-parts commerce, and vehicle onboard-connector micro-APIs built with Angular, Java Spring Boot, and Python.",
        ar: "منظومة إدارة ورش السيارات والمساعدة على الطريق وواجهات ربط المركبات."
      }
    }
  },
  {
    id: "cs-legacy-healthcare",
    number: "12",
    slug: "headless-healthcare-digital-experience",
    featured: false,
    publishedAt: "2026-10-22",
    lastModified: "2026-12-16",
    status: "Delivered",
    category: {
      en: "Healthcare / Headless Web / Laboratory SaaS",
      ar: "الرعاية الصحية / الواجهات اللامركزية / المختبرات"
    },
    title: {
      en: "Headless Healthcare Digital Experience & Lab SaaS",
      ar: "تجربة الرعاية الصحية الرقمية ومنصات المختبرات الطبية"
    },
    subtitle: {
      en: "Accessible patient-facing web architecture, appointment journeys, and medical laboratory SaaS systems",
      ar: "معمارية واجهات مرضى ميسّرة وتدفقات حجز المواعيد وأنظمة SaaS للمختبرات الطبية"
    },
    shortDescription: {
      en: "Healthcare digital architecture combining fast headless patient experiences with structured appointment workflows and medical laboratory SaaS capabilities.",
      ar: "معمارية رقمية للرعاية الصحية تجمع بين سرعة الواجهات اللامركزية وتدفقات المواعيد ومنصات المختبرات الطبية."
    },
    overview: {
      en: "Healthcare organisations need digital platforms that load quickly on mobile devices, support accessible bilingual patient journeys, and keep public informational content strictly isolated from sensitive clinical or laboratory operations.",
      ar: "تحتاج مؤسسات الرعاية الصحية إلى منصات رقمية سريعة وميسّرة بلغتين، مع فصل صارم بين المحتوى العام والعمليات الطبية أو المخبرية الحساسة."
    },
    businessProblem: {
      en: "Legacy clinic websites suffer from slow mobile rendering, poor accessibility, and fragile coupling between CMS pages and patient enquiry or laboratory workflows.",
      ar: "تعاني مواقع العيادات التقليدية من بطء التحميل على الهاتف وضعف إمكانية الوصول وارتباط هش بين إدارة المحتوى وتدفقات المرضى."
    },
    roleAndContribution: {
      en: "Solution Architect & Full-Stack Consultant — designed headless frontend/CMS separation, accessible patient flows, and medical laboratory SaaS modules.",
      ar: "مهندس حلول ومستشار متكامل — تصميم فصل الواجهة الأمامية عن نظام المحتوى وتطوير وحدات SaaS للمختبرات الطبية."
    },
    requirements: {
      en: [
        "Fast, accessible mobile-first patient experience with clear bilingual content support.",
        "Decoupled headless CMS publishing with zero exposure of internal operational records.",
        "Structured medical laboratory SaaS workflows with role-based access control."
      ],
      ar: [
        "تجربة مريض سريعة وميسّرة متوافقة مع الهواتف واللغتين.",
        "نشر محتوى لامركزي مع عزل كامل للسجلات التشغيلية الداخلية.",
        "تدفقات عمل منظمة للمختبرات الطبية بضوابط صلاحيات دقيقة."
      ]
    },
    architectureSummary: {
      en: "A decoupled headless frontend serves cached public healthcare content and accessible appointment enquiry forms, while separate authenticated APIs power internal laboratory and operational workflows.",
      ar: "تقدم الواجهة اللامركزية المحتوى الصحي العام ونماذج الحجز الميسّرة بسرعة عالية، بينما تدير واجهات API موثّقة منفصلة عمليات المختبر الداخلية."
    },
    architectureFlow: [
      { label: { en: "Headless CMS", ar: "نظام محتوى لامركزي" } },
      { label: { en: "Accessible Web UI", ar: "واجهة ويب ميسّرة" } },
      { label: { en: "Auth API Boundary", ar: "بوابة API موثّقة" } },
      { label: { en: "Lab & Ops Workflows", ar: "تدفقات المختبر" } }
    ],
    technicalApproach: {
      en: [
        "Separated public content delivery from authenticated clinical/laboratory endpoints.",
        "Prioritised WCAG accessibility, clean semantic HTML, and fast mobile Core Web Vitals."
      ],
      ar: [
        "فصل تقديم المحتوى العام عن نقاط الاتصال الموثّقة للمختبرات.",
        "التركيز على معايير إمكانية الوصول WCAG وسرعة الأداء على الهواتف."
      ]
    },
    keyDecisions: {
      en: [
        "Enforced strict boundary isolation between public CMS publishing and protected operational SaaS APIs to reduce attack surface."
      ],
      ar: [
        "فرض عزل صارم بين طبقة النشر العام وواجهات SaaS التشغيلية المحمية لتقليل سطح الهجوم."
      ]
    },
    challengesAndTradeoffs: {
      en: [
        "Balancing non-technical editorial publishing speed with strict performance and privacy guarantees."
      ],
      ar: [
        "الموازنة بين مرونة النشر التحريري ومعايير الأداء والخصوصية الصارمة."
      ]
    },
    techStack: ["TypeScript", "React", "Next.js", "Headless CMS", "Node.js", "REST APIs", "WCAG 2.2 AA"],
    outcomes: {
      en: [
        "Delivered accessible healthcare digital experiences and medical laboratory SaaS systems with clean security boundaries."
      ],
      ar: [
        "تسليم تجارب رعاية صحية رقمية ميسّرة وأنظمة SaaS للمختبرات الطبية بحدود أمان واضحة."
      ]
    },
    statusNote: {
      en: "Delivered across consulting engagements. Presented without confidential client or patient details.",
      ar: "تم التسليم ضمن أعمال استشارية، ويُعرض دون أي بيانات عملاء أو مرضى."
    },
    publicLinks: [],
    relatedArticleTags: ["architecture", "frontend", "webdev"],
    diagramKey: "workplace",
    seo: {
      title: {
        en: "Headless Healthcare Digital Experience Case Study | Sanu Khan",
        ar: "دراسة حالة تجربة الرعاية الصحية اللامركزية | سانو خان"
      },
      description: {
        en: "Headless healthcare digital architecture and medical laboratory SaaS engineering focused on accessibility, performance, and privacy boundaries.",
        ar: "معمارية الرعاية الصحية اللامركزية وأنظمة SaaS للمختبرات الطبية."
      }
    }
  }
];
const FAQ_ITEMS = [
  {
    q: "What kind of engineering and architecture engagements do you take on?",
    a: "I work on enterprise solution architecture, event-driven system integrations (SAP, PIM, Shopify, Kibo, Microsoft 365), cloud-native backend platforms (Azure, AWS, GCP), multi-tenant SaaS design, production RAG/agentic automation workflows, and architecture or performance reviews."
  },
  {
    q: "Where are you based and do you work with international teams?",
    a: "I am based in Dubai, United Arab Emirates, working across Dubai, Abu Dhabi, the broader GCC, and globally with distributed engineering teams."
  },
  {
    q: "What is your approach to enterprise system integration?",
    a: "I favour contract-first APIs, canonical domain payloads, asynchronous event fabrics (Azure Event Hubs, Kafka, RabbitMQ), idempotent consumers, and explicit dead-letter handling so slow or unavailable downstream channels never block upstream ERP or PIM operations."
  },
  {
    q: "How do you make AI and RAG systems safe for enterprise workflows?",
    a: "I separate read-only grounded retrieval from state-changing business actions. Retrieval is tenant-scoped and hybrid (vector + keyword/metadata), while any write action passes deterministic schema/policy validation, idempotency checks, and explicit human approval before executing."
  },
  {
    q: "Why did you build ZaakiyJS instead of using an existing framework?",
    a: "ZaakiyJS started as a first-principles engineering exploration into compiler-assisted native DOM updates, fine-grained signals, explicit synchronous ownership, and verifiable SSR/hydration. Building it deepened my understanding of runtime performance and powers this portfolio and its documentation site."
  },
  {
    q: "Can you review an existing architecture or codebase without a full rewrite?",
    a: "Yes. Most enterprise bottlenecks can be resolved through targeted boundary cleanup, query/index optimisation, event decoupling, caching strategy, and observability improvements rather than risky full rewrites."
  }
];
const AUTHORITY_PAGES = [
  // =========================================================================
  // P0 — PROFESSIONAL POSITIONING & LEGACY UAE LANDING PAGES
  // =========================================================================
  {
    slug: "/solutions-architect-dubai",
    section: "positioning",
    priority: "P0",
    badge: "Solutions Architecture · Dubai, UAE",
    title: "Senior Solutions Architect in Dubai",
    subtitle: "Designing scalable enterprise platforms, event-driven integrations, and cloud-native systems across retail, aviation, automotive, real estate, and SaaS.",
    seoTitle: "Senior Solutions Architect in Dubai, UAE | Sanu Khan",
    seoDescription: "Sanu Khan is a Dubai-based Senior Solutions Architect with 13+ years designing enterprise integrations (SAP, Kafka, Azure), distributed platforms, and AI systems.",
    primaryTopic: "Senior Solutions Architect Dubai",
    searchIntent: "Commercial / Hiring / Consulting",
    audience: "Engineering leaders, CTOs, enterprise stakeholders in UAE & GCC",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "With over 13 years of hands-on software engineering and architecture leadership, I help organisations in Dubai and the UAE translate complex business operations into resilient, maintainable software systems.",
    problemHeading: "Why enterprise architectures stall",
    problemBody: "Growing organisations often inherit tightly coupled integrations, brittle point-to-point scripts, and unclear service boundaries. Every new channel or partner integration multiplies operational risk and slows delivery.",
    approachHeading: "Architectural approach",
    approachPoints: [
      "Start from business capabilities, data ownership, and failure modes before selecting tools or cloud services.",
      "Design canonical integration contracts and event-driven pipelines using Azure Event Hubs, Kafka, RabbitMQ, and serverless compute.",
      "Balance pragmatic delivery speed with long-term operational observability, security boundaries, and team maintainability.",
      "Document key trade-offs clearly through lightweight Architecture Decision Records (ADRs) so engineering teams can evolve the system confidently."
    ],
    architectureHeading: "Verified experience across domains",
    architecturePoints: [
      "Enterprise retail ecosystems connecting SAP, PIM, Shopify, Kibo, and post-sales order fulfilment for major regional retail brands.",
      "Commercial aviation B2B/B2C ticketing marketplaces, NDC airline content management, and aggregator platforms.",
      "Multi-branch Real Estate ERP, multi-tenant HR SaaS, used-car centralisation, and SharePoint/Microsoft 365 intranets.",
      "Creator of ZaakiyJS (compiler-first TypeScript framework) and ZaakiyVerse (operational intelligence R&D)."
    ],
    deliverablesHeading: "Typical deliverables",
    deliverables: [
      "Target-state solution architecture & integration blueprints",
      "API contracts, event schemas & data-ownership boundaries",
      "Cloud infrastructure, security & reliability reviews",
      "Hands-on technical leadership & developer mentorship"
    ],
    evidenceLinks: [
      { label: "Enterprise Retail Integration Case Study", href: "/projects/enterprise-retail-integration" },
      { label: "Airline Retailing Aggregation Case Study", href: "/projects/airline-retailing-aggregation" },
      { label: "AI-Ops Real Estate ERP Case Study", href: "/work/ai-ops-real-estate-erp" }
    ],
    relatedLinks: [
      { label: "Technical Lead UAE", href: "/technical-lead-uae" },
      { label: "API Integration Services", href: "/api-integration-services" },
      { label: "Enterprise Software Architecture", href: "/services/enterprise-software-architecture" }
    ],
    faqs: [
      {
        q: "Do you stay hands-on with code as a Solutions Architect?",
        a: "Yes. I write production TypeScript, Node.js, Python, and cloud infrastructure code alongside architecture design so every blueprint is validated against real implementation constraints."
      },
      {
        q: "Which cloud platforms do you architect on?",
        a: "Microsoft Azure (Functions, Event Hubs, Cosmos DB, AKS, DevOps), AWS, and Google Cloud Platform, using Docker and Kubernetes where container orchestration is warranted."
      }
    ]
  },
  {
    slug: "/technical-lead-uae",
    section: "positioning",
    priority: "P0",
    badge: "Technical Leadership · UAE",
    title: "Technical Lead in the UAE",
    subtitle: "Leading cross-functional engineering delivery, architecture governance, code quality, and developer mentorship across enterprise initiatives.",
    seoTitle: "Technical Lead UAE — Engineering Leadership & Delivery | Sanu Khan",
    seoDescription: "Sanu Khan is a Dubai-based Technical Lead guiding enterprise software delivery, distributed architectures, code reviews, and developer mentorship across the UAE.",
    primaryTopic: "Technical Lead UAE",
    searchIntent: "Hiring / Leadership authority",
    audience: "VP Engineering, CTOs, technical recruiters",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "As a Tech Lead based in Dubai, I bridge business stakeholders and engineering teams — setting clear technical direction, removing architectural blockers, and mentoring developers to ship reliable production software.",
    problemHeading: "The gap between strategy and execution",
    problemBody: "High-level architecture decks fail when disconnected from daily engineering reality, while unguided feature delivery accumulates technical debt and fragile deployments.",
    approachHeading: "How I lead engineering teams",
    approachPoints: [
      "Establish clear service boundaries, strict TypeScript/API contracts, and automated CI/CD verification gates.",
      "Conduct constructive architecture and code reviews focused on readability, failure handling, and maintainability.",
      "Mentor engineers in distributed systems, cloud serverless patterns, automation, and analytical problem-solving.",
      "Translate business priorities into phased, low-risk technical milestones with transparent trade-offs."
    ],
    architectureHeading: "Production leadership track record",
    architecturePoints: [
      "Tech Lead at techcarrot LLC (Feb 2022 – Present) delivering Al-Futtaim EIT enterprise retail, loyalty, automotive, HR SaaS, and M365 initiatives.",
      "Delivered 100+ software solutions across 13+ years spanning enterprise roles and independent consulting.",
      "Built and maintained open-source framework tooling (ZaakiyJS) with strict CI workflows and automated quality gates."
    ],
    deliverablesHeading: "Leadership focus areas",
    deliverables: [
      "Technical roadmaps & phased delivery execution",
      "Code review standards & engineering governance",
      "Cross-system integration coordination",
      "Team mentorship & capability building"
    ],
    evidenceLinks: [
      { label: "Engineering Leadership Overview", href: "/engineering-leadership" },
      { label: "Enterprise Retail Integration", href: "/projects/enterprise-retail-integration" },
      { label: "View Resume & Career History", href: "/resume" }
    ],
    relatedLinks: [
      { label: "Solutions Architect Dubai", href: "/solutions-architect-dubai" },
      { label: "Software Architecture Consultant", href: "/software-architecture-consultant" },
      { label: "About Sanu Khan", href: "/about" }
    ],
    faqs: []
  },
  {
    slug: "/software-architecture-consultant",
    section: "positioning",
    priority: "P0",
    badge: "Advisory & Architecture",
    title: "Software Architecture Consultant",
    subtitle: "Independent architecture reviews, system design consulting, modernisation blueprints, and scalability guidance for growing products and enterprises.",
    seoTitle: "Software Architecture Consultant — System Design & Reviews | Sanu Khan",
    seoDescription: "Work with Sanu Khan for pragmatic software architecture consulting: distributed systems, SaaS multi-tenancy, enterprise integrations, and scalability reviews.",
    primaryTopic: "Software Architecture Consultant",
    searchIntent: "Commercial consulting",
    audience: "Founders, CTOs, enterprise IT leaders",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Good architecture makes a system easier to change, operate, and understand. I advise teams on designing new platforms, untangling legacy bottlenecks, and making sound technology trade-offs.",
    problemHeading: "When teams need architectural clarity",
    problemBody: "Whether scaling a SaaS product from early traction to multi-tenant enterprise workloads or integrating multiple ERP and commerce platforms, early architectural mistakes compound into expensive operational drag.",
    approachHeading: "Consulting methodology",
    approachPoints: [
      "Audit current system boundaries, data models, traffic profiles, and operational pain points.",
      "Identify high-leverage simplifications before recommending new infrastructure or distributed complexity.",
      "Produce concrete, actionable blueprints with explicit trade-offs, migration phases, and risk mitigations."
    ],
    architectureHeading: "Core architectural domains",
    architecturePoints: [
      "Event-driven enterprise integration & API gateway architecture.",
      "Multi-tenant SaaS & ERP domain modelling.",
      "Production-grade RAG and human-in-the-loop agentic workflow design.",
      "Frontend rendering architecture, performance engineering, and technical SEO."
    ],
    deliverablesHeading: "Engagement formats",
    deliverables: [
      "Architecture & scalability audit report",
      "System design & greenfield blueprint",
      "Integration & modernisation roadmap",
      "Ongoing fractional architecture advisory"
    ],
    evidenceLinks: [
      { label: "All Engineering Case Studies", href: "/projects" },
      { label: "System Design Knowledge Hub", href: "/knowledge/system-design" },
      { label: "Services Overview", href: "/services" }
    ],
    relatedLinks: [
      { label: "Enterprise Solutions Architect", href: "/enterprise-solutions-architect" },
      { label: "System Design Consulting", href: "/services/system-design-consulting" },
      { label: "Contact Sanu Khan", href: "/contact" }
    ],
    faqs: []
  },
  {
    slug: "/enterprise-solutions-architect",
    section: "positioning",
    priority: "P0",
    badge: "Enterprise Architecture",
    title: "Enterprise Solutions Architect",
    subtitle: "Connecting SAP, PIM, commerce, CRM, cloud platforms, and Microsoft 365 into cohesive, observable enterprise ecosystems.",
    seoTitle: "Enterprise Solutions Architect — SAP, Cloud & Distributed Systems | Sanu Khan",
    seoDescription: "Enterprise Solutions Architect specializing in SAP–PIM–Commerce integrations, Azure serverless, Kafka/Event Hubs, multi-tenant SaaS, and Microsoft 365.",
    primaryTopic: "Enterprise Solutions Architect",
    searchIntent: "Enterprise hiring & consulting",
    audience: "Enterprise IT directors, architecture boards, GCC conglomerates",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Enterprise environments rarely start from a blank slate. My focus is designing reliable integration fabrics and cloud platforms that respect existing systems of record while enabling modern digital channels.",
    problemHeading: "Enterprise complexity is an integration problem",
    problemBody: "Most enterprise friction lives between systems — ERP master data, product enrichment, storefront catalogues, loyalty platforms, CRM pipelines, and internal employee workplaces.",
    approachHeading: "Enterprise engineering principles",
    approachPoints: [
      "Decouple upstream systems of record (SAP, PIM) from downstream channels (Shopify, Kibo, mobile, portals) via durable event streams.",
      "Enforce strict authority boundaries, idempotency, and auditability on every consequential business transaction.",
      "Design for observability: correlation IDs, dead-letter queues, reconciliation tooling, and clear operational runbooks."
    ],
    architectureHeading: "Enterprise platforms & patterns",
    architecturePoints: [
      "SAP, PIM, Shopify, Kibo, WooCommerce, and post-sales OMS integration.",
      "Microsoft Azure (Functions, Event Hubs, Cosmos DB, AKS), Kafka, RabbitMQ, and Node.js microservices.",
      "SharePoint Framework (SPFx), Microsoft Graph, Power Automate, and Zoho Recruit delta sync."
    ],
    deliverablesHeading: "Enterprise outcomes",
    deliverables: [
      "Canonical event & API integration contracts",
      "Resilient cloud-native integration microservices",
      "Governance, security & permission boundary design",
      "Operational readiness & observability standards"
    ],
    evidenceLinks: [
      { label: "Enterprise Retail Integration", href: "/projects/enterprise-retail-integration" },
      { label: "Digital Workplace & Microsoft 365", href: "/work/digital-workplace-microsoft-365" },
      { label: "Enterprise Application Integration Service", href: "/services/enterprise-application-integration" }
    ],
    relatedLinks: [
      { label: "Solutions Architect Dubai", href: "/solutions-architect-dubai" },
      { label: "Retail Industry Expertise", href: "/industries/retail" },
      { label: "API Integration Services", href: "/api-integration-services" }
    ],
    faqs: []
  },
  {
    slug: "/backend-architect-dubai",
    section: "positioning",
    priority: "P0",
    badge: "Backend & Distributed Systems · Dubai",
    title: "Backend Architect in Dubai",
    subtitle: "High-throughput APIs, Node.js/TypeScript & Java microservices, event-driven messaging, and reliable database architecture.",
    seoTitle: "Backend Architect Dubai — Node.js, Event-Driven APIs & Cloud | Sanu Khan",
    seoDescription: "Dubai-based Backend Architect designing resilient Node.js, TypeScript, NestJS, Java Spring Boot, Kafka, Azure Event Hubs, and PostgreSQL/Cosmos DB systems.",
    primaryTopic: "Backend Architect Dubai",
    searchIntent: "Commercial / Technical hiring",
    audience: "CTOs, engineering managers, backend teams",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "I design backend architectures built to stay predictable under real production traffic — combining clean API contracts, pragmatic relational/NoSQL data modelling, asynchronous event processing, and strict failure recovery.",
    problemHeading: "Where backend systems break under load",
    problemBody: "Synchronous call chains, unindexed queries, missing idempotency keys, and unbounded retries turn minor downstream hiccups into cascading production outages.",
    approachHeading: "Backend engineering discipline",
    approachPoints: [
      "Contract-first REST and event schemas with strict runtime validation and clear error semantics.",
      "Right-sized persistence across PostgreSQL (including pgvector), Cosmos DB, MongoDB, MySQL, and Redis.",
      "Asynchronous decoupling with Kafka, Azure Event Hubs, and RabbitMQ for bursty workloads.",
      "Explicit idempotency, rate limiting, circuit breaking, and structured telemetry."
    ],
    architectureHeading: "Core backend stack",
    architecturePoints: [
      "Node.js, TypeScript, NestJS, Fastify, Java Spring Boot, Python/Django, and Laravel.",
      "PostgreSQL, Cosmos DB, MongoDB, MySQL, MS SQL Server, DynamoDB, and Redis.",
      "Azure Functions, Docker, Kubernetes, CI/CD, and k6 load testing."
    ],
    deliverablesHeading: "What I build & review",
    deliverables: [
      "High-throughput REST & event-driven APIs",
      "Microservices & modular monolith architectures",
      "Database schema, indexing & query optimization",
      "Load testing & production bottleneck triage"
    ],
    evidenceLinks: [
      { label: "Node.js API Best Practices Article", href: "/blog/nodejs-api-best-practices" },
      { label: "Enterprise Retail Integration", href: "/projects/enterprise-retail-integration" },
      { label: "Backend Engineering Knowledge Hub", href: "/knowledge/backend-engineering" }
    ],
    relatedLinks: [
      { label: "Node.js Developer UAE", href: "/nodejs-developer-uae" },
      { label: "Microservices Architecture", href: "/services/microservices-architecture" },
      { label: "API Client Developer Tool", href: "/tools/api-client-tool" }
    ],
    faqs: []
  },
  {
    slug: "/engineering-leadership",
    section: "positioning",
    priority: "P0",
    badge: "Leadership & Mentorship",
    title: "Engineering Leadership",
    subtitle: "Build for change. Design for people. Keep the system understandable.",
    seoTitle: "Engineering Leadership — Mentorship, Governance & Delivery | Sanu Khan",
    seoDescription: "How Sanu Khan approaches engineering leadership: architectural clarity, developer mentorship, technical governance, and sustainable delivery.",
    primaryTopic: "Engineering Leadership",
    searchIntent: "Executive & recruiter evaluation",
    audience: "Engineering leaders, hiring managers, peers",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Strong engineering leadership is measured by how clearly a team understands its systems, how safely it ships changes, and how effectively developers grow over time.",
    problemHeading: "Complexity erodes velocity",
    problemBody: "When systems become too opaque for new engineers to reason about safely, teams slow down, incident recovery stretches out, and quality depends on heroics instead of engineering discipline.",
    approachHeading: "Leadership pillars",
    approachPoints: [
      "Clarity over cleverness: write readable code, explicit contracts, and verifiable architecture boundaries.",
      "Hands-on mentorship: pair on hard debugging and design decisions rather than dictating from a distance.",
      "Automated verification: invest in strict types, unit/integration tests, and CI quality gates.",
      "Business alignment: connect every technical trade-off directly to operational risk and customer outcomes."
    ],
    architectureHeading: "Leadership in practice",
    architecturePoints: [
      "Mentoring developers across enterprise retail integrations, Python analytics, and cloud automation.",
      "Leading multi-system technical governance across SAP, PIM, commerce, automotive, and M365 programs.",
      "Publishing practical engineering writing on DEV Community to share field-tested lessons openly."
    ],
    deliverablesHeading: "Core practices",
    deliverables: [
      "Architecture Decision Records (ADRs)",
      "Constructive code & design review culture",
      "CI/CD & automated verification standards",
      "Cross-functional stakeholder communication"
    ],
    evidenceLinks: [
      { label: "About Sanu Khan", href: "/about" },
      { label: "Resume & Experience", href: "/resume" },
      { label: "Technical Writing", href: "/blog" }
    ],
    relatedLinks: [
      { label: "Technical Lead UAE", href: "/technical-lead-uae" },
      { label: "Solutions Architect Dubai", href: "/solutions-architect-dubai" },
      { label: "Contact", href: "/contact" }
    ],
    faqs: []
  },
  {
    slug: "/api-integration-services",
    section: "service",
    priority: "P0",
    badge: "Primary Service · Enterprise Integrations",
    title: "API Integration Services in Dubai",
    subtitle: "Connecting SAP, PIM, Shopify, Kibo, CRM, aviation, and Microsoft 365 platforms through contract-first APIs and event-driven architecture.",
    seoTitle: "API Integration Services in Dubai | Sanu Khan",
    seoDescription: "Connect SAP, commerce and CRM systems with reliable APIs and event-driven integration. See enterprise case studies and discuss your project in Dubai.",
    primaryTopic: "API integration services Dubai",
    searchIntent: "Commercial service (preserved primary canonical URL)",
    audience: "Enterprise IT leaders, retail/commerce/logistics teams in UAE & globally",
    publishedAt: "2026-10-22",
    updatedAt: "2026-12-23",
    summary: "I design and implement reliable API and event-driven integration layers that connect ERP, PIM, e-commerce, CRM, and operational systems without fragile point-to-point coupling.",
    problemHeading: "The hidden cost of brittle integrations",
    problemBody: "Point-to-point webhooks and nightly batch scripts fail silently during traffic spikes, causing stale prices, oversold inventory, duplicate CRM records, and manual reconciliation work.",
    approachHeading: "Contract-first, event-driven integration",
    approachPoints: [
      "Define canonical domain schemas (products, pricing, inventory, orders, leads) decoupled from vendor-specific payloads.",
      "Use durable message brokers (Azure Event Hubs, Kafka, RabbitMQ) with idempotent consumers and dead-letter queues.",
      "Implement delta synchronisation to minimise third-party API rate-limit pressure.",
      "Add correlation IDs, structured logging, and reconciliation hooks for operational visibility.",
      "Retail example: SAP and PIM changes were published as standardised product, price and inventory events. Azure Functions and Node.js services sent those updates to Shopify and Kibo, so a slow storefront API did not block upstream ERP updates."
    ],
    architectureHeading: "Verified integration stack",
    architecturePoints: [
      "ERP & Commerce: SAP, PIM, Shopify, Kibo, WooCommerce, post-sales OMS.",
      "Cloud & Messaging: Azure Functions, Azure Event Hubs, Kafka, RabbitMQ, Cosmos DB, Node.js microservices.",
      "Workplace & CRM: Microsoft Graph, SharePoint SPFx, Power Automate, Zoho Recruit, CRM APIs."
    ],
    deliverablesHeading: "What you get",
    deliverables: [
      "Integration architecture & canonical contract specification",
      "Production Node.js / Azure Functions integration microservices",
      "Idempotency, retry & dead-letter error handling",
      "Observability, runbooks & team handover"
    ],
    evidenceLinks: [
      { label: "Automotive Inventory Integration Case Study", href: "/projects/automotive-omnichannel-platform" },
      { label: "Enterprise Retail Integration Case Study", href: "/projects/enterprise-retail-integration" },
      { label: "Digital Workplace & M365 Case Study", href: "/work/digital-workplace-microsoft-365" },
      { label: "Agentic Service Assistant (CRM Idempotency)", href: "/work/agentic-business-service-assistant" }
    ],
    relatedLinks: [
      { label: "Enterprise Integration Knowledge Hub", href: "/knowledge/enterprise-integration" },
      { label: "REST API Client Tool", href: "/tools/api-client-tool" },
      { label: "cURL to JSON Converter", href: "/tools/curl-to-json-converter" }
    ],
    faqs: [
      {
        q: "Can you integrate legacy ERP systems with modern headless storefronts?",
        a: "Yes. I have delivered SAP–PIM, PIM–Shopify, and PIM–Kibo event-driven pipelines using Azure Functions, Event Hubs, Kafka, and Node.js microservices."
      },
      {
        q: "How do you prevent duplicate records when third-party APIs time out?",
        a: "Through deterministic idempotency keys, pre-flight duplicate checks, and state reconciliation queries before retrying any non-idempotent write."
      }
    ]
  },
  {
    slug: "/software-engineer-uae",
    section: "positioning",
    priority: "P0",
    badge: "Preserved Legacy URL · UAE",
    title: "Senior Software Engineer & Architect in the UAE",
    subtitle: "13+ years building production enterprise platforms, distributed backends, and modern web applications from Dubai, UAE.",
    seoTitle: "Software Engineer UAE — Senior Full-Stack & Architecture | Sanu Khan",
    seoDescription: "Sanu Khan is a Senior Software Engineer and Solutions Architect in Dubai, UAE with 13+ years across retail, aviation, automotive, real estate, and SaaS.",
    primaryTopic: "Software engineer UAE",
    searchIntent: "Hiring & consulting (preserved legacy URL)",
    audience: "UAE recruiters, hiring managers, founders",
    publishedAt: "2026-10-22",
    updatedAt: "2026-12-16",
    summary: "Based in Dubai, I combine deep full-stack software engineering with enterprise solution architecture — taking systems from clean domain design through production deployment and operational stability.",
    problemHeading: "Engineering beyond isolated tickets",
    problemBody: "Shipping features without understanding system boundaries, data consistency, and operational cost creates fragile software that slows teams down within months.",
    approachHeading: "How I engineer software",
    approachPoints: [
      "Strong TypeScript, JavaScript, Python, Java, and PHP foundations across frontend and backend.",
      "End-to-end ownership from database schema and API design to CI/CD, observability, and performance.",
      "Pragmatic focus on readability, automated testing, and maintainable architectures."
    ],
    architectureHeading: "Industry & platform breadth",
    architecturePoints: [
      "Enterprise retail integrations, airline NDC marketplaces, automotive platforms, real estate ERP, and healthcare digital experiences.",
      "Open-source framework engineering as the creator of ZaakiyJS."
    ],
    deliverablesHeading: "Core capabilities",
    deliverables: [
      "Full-stack web & API engineering",
      "Enterprise integration & cloud architecture",
      "Technical leadership & code quality governance",
      "Performance & SEO engineering"
    ],
    evidenceLinks: [
      { label: "View All Case Studies", href: "/projects" },
      { label: "About & Career Timeline", href: "/about" },
      { label: "Download Resume", href: "/resume" }
    ],
    relatedLinks: [
      { label: "Solutions Architect Dubai", href: "/solutions-architect-dubai" },
      { label: "Full-Stack Consultant UAE", href: "/full-stack-consultant-uae" },
      { label: "Contact", href: "/contact" }
    ],
    faqs: []
  },
  {
    slug: "/full-stack-consultant-uae",
    section: "service",
    priority: "P0",
    badge: "Preserved Legacy URL · Consulting",
    title: "Full-Stack Engineering Consultant in the UAE",
    subtitle: "End-to-end product architecture and delivery across TypeScript, Node.js, React, Next.js, Angular, ZaakiyJS, and cloud infrastructure.",
    seoTitle: "Full-Stack Consultant UAE — End-to-End Product Engineering | Sanu Khan",
    seoDescription: "Full-Stack Engineering Consultant in Dubai, UAE. Sanu Khan delivers scalable web applications, APIs, SaaS architectures, and cloud deployments.",
    primaryTopic: "Full-stack consultant UAE",
    searchIntent: "Commercial consulting (preserved legacy URL)",
    audience: "SMEs, startups, enterprise digital teams in UAE",
    publishedAt: "2026-10-22",
    updatedAt: "2026-12-16",
    summary: "I partner with product and technology teams in the UAE to design and deliver complete digital products — uniting responsive bilingual frontends, resilient APIs, and cloud-native deployment pipelines.",
    problemHeading: "Bridging frontend UX and backend reliability",
    problemBody: "Disconnected frontend and backend decisions lead to chatty APIs, slow Core Web Vitals, awkward state management, and fragile releases.",
    approachHeading: "Full-stack execution model",
    approachPoints: [
      "Shared TypeScript contracts between frontend UI and backend APIs.",
      "Clean bilingual LTR (English) and RTL (Arabic) design systems built with semantic HTML and logical CSS.",
      "Production-grade persistence, authentication boundaries, and automated CI/CD."
    ],
    architectureHeading: "Verified stack",
    architecturePoints: [
      "Frontend: ZaakiyJS, React, Next.js, Angular, modern CSS, WCAG 2.2 AA accessibility.",
      "Backend: Node.js, NestJS, Spring Boot, Laravel, Django, PostgreSQL, MongoDB, Cosmos DB.",
      "Cloud: Microsoft Azure, AWS, GCP, Docker, Kubernetes, Vercel, GitHub Actions."
    ],
    deliverablesHeading: "Consulting deliverables",
    deliverables: [
      "End-to-end MVP & enterprise product delivery",
      "Bilingual EN/AR web platforms",
      "API & database architecture",
      "Performance & maintainability audits"
    ],
    evidenceLinks: [
      { label: "Airport Commerce Platform", href: "/work/airport-commerce-platform" },
      { label: "AI-Ops Real Estate ERP", href: "/work/ai-ops-real-estate-erp" },
      { label: "ZaakiyJS Framework", href: "/open-source/zaakiyjs" }
    ],
    relatedLinks: [
      { label: "Node.js Developer UAE", href: "/nodejs-developer-uae" },
      { label: "React Developer Dubai", href: "/react-developer-dubai" },
      { label: "Services Overview", href: "/services" }
    ],
    faqs: []
  },
  {
    slug: "/nodejs-developer-uae",
    section: "service",
    priority: "P0",
    badge: "Preserved Legacy URL · Backend",
    title: "Senior Node.js & TypeScript Developer in the UAE",
    subtitle: "Event-driven microservices, high-throughput REST APIs, Azure Functions, and enterprise integration backends built with Node.js and TypeScript.",
    seoTitle: "Node.js Developer UAE — TypeScript APIs & Microservices | Sanu Khan",
    seoDescription: "Hire a Senior Node.js & TypeScript Developer in Dubai, UAE. 13+ years building event-driven microservices, NestJS/Fastify APIs, and Azure serverless backends.",
    primaryTopic: "Node.js developer UAE",
    searchIntent: "Commercial / Hiring (preserved legacy URL)",
    audience: "Engineering managers, CTOs, UAE enterprises",
    publishedAt: "2026-10-22",
    updatedAt: "2026-12-16",
    summary: "I build production Node.js and TypeScript backend systems designed for reliability under enterprise load — spanning microservices, serverless functions, messaging consumers, and AI workflow APIs.",
    problemHeading: "Production Node.js requires architectural discipline",
    problemBody: "Unstructured Express apps with untyped payloads, blocking event-loop work, and unmanaged async retries struggle as soon as traffic or integration complexity grows.",
    approachHeading: "Node.js engineering standards",
    approachPoints: [
      "Strict TypeScript with NestJS, Fastify, or modular Node.js services.",
      "Event-driven consumers over Kafka, Azure Event Hubs, and RabbitMQ.",
      "Structured logging, graceful shutdown, abortable requests, and idempotent write paths."
    ],
    architectureHeading: "Proven Node.js production work",
    architecturePoints: [
      "SAP–PIM–Shopify–Kibo integration microservices and Azure Functions pipelines.",
      "Multi-tenant HR management SaaS and Blue Rewards B2B platform modules.",
      "Airline ticketing B2B marketplace backends and AI service agent Fastify APIs."
    ],
    deliverablesHeading: "Node.js capabilities",
    deliverables: [
      "NestJS / Fastify / Express TypeScript APIs",
      "Azure Functions & AWS Lambda serverless services",
      "Kafka, Event Hubs & RabbitMQ event processors",
      "Performance profiling & memory leak diagnostics"
    ],
    evidenceLinks: [
      { label: "Node.js API Best Practices Guide", href: "/blog/nodejs-api-best-practices" },
      { label: "Enterprise Retail Integration", href: "/projects/enterprise-retail-integration" },
      { label: "Backend Architect Dubai", href: "/backend-architect-dubai" }
    ],
    relatedLinks: [
      { label: "API Integration Services", href: "/api-integration-services" },
      { label: "JSON to TypeScript Tool", href: "/tools/json-to-typescript" },
      { label: "Contact", href: "/contact" }
    ],
    faqs: []
  },
  {
    slug: "/react-developer-dubai",
    section: "service",
    priority: "P0",
    badge: "Preserved Legacy URL · Frontend",
    title: "Senior React & Frontend Architect in Dubai",
    subtitle: "High-performance React, Next.js, TypeScript, and bilingual EN/AR web applications engineered for Core Web Vitals and maintainability.",
    seoTitle: "React Developer Dubai — Next.js, TypeScript & Frontend Architecture | Sanu Khan",
    seoDescription: "Senior React & Frontend Developer in Dubai. Building fast, accessible React, Next.js, and TypeScript applications with bilingual LTR/RTL support.",
    primaryTopic: "React developer Dubai",
    searchIntent: "Commercial / Hiring (preserved legacy URL)",
    audience: "Product teams, agencies, UAE enterprises",
    publishedAt: "2026-10-22",
    updatedAt: "2026-12-16",
    summary: "I architect and build modern frontend applications in React, Next.js, Angular, and my own framework ZaakiyJS — prioritising clean component boundaries, Core Web Vitals, accessibility, and native Arabic RTL support.",
    problemHeading: "Fast UIs are an architectural choice",
    problemBody: "Bloated client bundles, unnecessary re-renders, layout shifts, and bolted-on RTL hacks hurt both user experience and organic search performance.",
    approachHeading: "Frontend engineering principles",
    approachPoints: [
      "Semantic HTML, strict TypeScript, and clean state boundaries.",
      "CSS logical properties for first-class English LTR and Arabic RTL layouts.",
      "Core Web Vitals discipline: minimal JS payloads, image optimisation, and zero CLS."
    ],
    architectureHeading: "Verified frontend delivery",
    architecturePoints: [
      "Headless Next.js airport commerce storefront and React/SPFx enterprise intranets.",
      "Airline B2B/B2C NDC retailing portals and SaaS interior-design Gantt ERP workflows.",
      "Deep internals expertise from building the ZaakiyJS compiler and reactive DOM runtime."
    ],
    deliverablesHeading: "Frontend deliverables",
    deliverables: [
      "React & Next.js production web applications",
      "Bilingual EN/AR design systems & component libraries",
      "Core Web Vitals & bundle optimization",
      "SharePoint Framework (SPFx) web parts"
    ],
    evidenceLinks: [
      { label: "Airport Commerce Platform", href: "/work/airport-commerce-platform" },
      { label: "ZaakiyJS Open-Source Framework", href: "/open-source/zaakiyjs" },
      { label: "JavaScript Knowledge Hub", href: "/knowledge/javascript" }
    ],
    relatedLinks: [
      { label: "Full-Stack Consultant UAE", href: "/full-stack-consultant-uae" },
      { label: "SPFx Development Service", href: "/services/spfx-development" },
      { label: "Contact", href: "/contact" }
    ],
    faqs: []
  },
  // =========================================================================
  // P0 — OPEN SOURCE & ZAAKIYJS AUTHORITY
  // =========================================================================
  {
    slug: "/open-source/zaakiyjs",
    section: "open-source",
    priority: "P0",
    badge: "Open-Source Framework · Creator",
    title: "ZaakiyJS — Compiler-First TypeScript Framework",
    subtitle: "The engineering journey, compiler architecture, fine-grained signals, and design decisions behind building an independent JavaScript framework.",
    seoTitle: "ZaakiyJS Open-Source Framework — Architecture & Journey | Sanu Khan",
    seoDescription: "Explore ZaakiyJS, an independent compiler-first TypeScript/TSX frontend framework created by Sanu Khan featuring fine-grained signals, native DOM updates, and SSR.",
    primaryTopic: "ZaakiyJS open-source JavaScript framework",
    searchIntent: "Informational / Authority / Open-source discovery",
    audience: "JavaScript/TypeScript engineers, framework enthusiasts, engineering leaders",
    publishedAt: "2026-11-26",
    updatedAt: "2026-12-16",
    summary: "ZaakiyJS is my independent, compiler-first TypeScript/TSX frontend framework — built to understand and verify every layer from TSX parsing and semantic IR to fine-grained signals, native DOM mutations, ownership, and SSR/hydration.",
    problemHeading: "Motivation behind ZaakiyJS",
    problemBody: "Rather than treating frontend frameworks as opaque black boxes, I wanted a verified runtime where the compiler explicitly tracks signal dependencies, hoists static DOM structure, enforces URL safety at compile time, and manages deterministic component cleanup.",
    approachHeading: "Core technical pillars",
    approachPoints: [
      "Compiler-first TSX pipeline: TSX → AST → Semantic Analysis → Versioned IR → Targeted Native DOM JS + Static CSS.",
      "Fine-grained signals (`signal`, `computed`, `effect`, `batch`) with zero React/Vue/Angular/Zone.js runtime dependency.",
      "Explicit synchronous ownership (`App → Route → Feature → Component`) preventing effect and listener leaks.",
      "Compile-time security rules (such as ZC1005 safe URL inspection) and built-in SEO primitives (`@zaakiyjs/seo`)."
    ],
    architectureHeading: "Current verified status",
    architecturePoints: [
      "Runtime frozen on `main` for UAT (2026-11-26) with 29 passing pre-merge CI workflows.",
      "24 internal packages validated via packed-consumer builds (`0.1.0-beta.0` local tarballs; public npm publication not yet finalized).",
      "Powers both the official documentation site (`zaakiyJs-home`) and this entire personal portfolio (`sanukhan.dev`).",
      "Named after my son, Zaakiy — built with care, curiosity, and longevity."
    ],
    deliverablesHeading: "Deep-dive sections",
    deliverables: [
      "Compiler & IR architecture deep dive",
      "Key design decisions & trade-offs vs Virtual DOM",
      "Full ZaakiyJS engineering case study",
      "Public GitHub repository & official documentation site"
    ],
    evidenceLinks: [
      { label: "ZaakiyJS Architecture Deep Dive", href: "/open-source/zaakiyjs/architecture" },
      { label: "ZaakiyJS Design Decisions", href: "/open-source/zaakiyjs/design-decisions" },
      { label: "Full ZaakiyJS Case Study", href: "/work/zaakiyjs" }
    ],
    relatedLinks: [
      { label: "Building a JS Framework From Scratch (Article)", href: "/blog/building-a-javascript-framework-from-scratch" },
      { label: "JavaScript Proxy Deep Dive", href: "/blog/unmasking-javascript-proxies-the-secret-agents-of-your-objects-4eac" },
      { label: "All Open-Source Projects", href: "/open-source" }
    ],
    faqs: [
      {
        q: "Is ZaakiyJS faster than React or Solid?",
        a: "I do not make universal 'faster than X' claims. ZaakiyJS eliminates virtual DOM tree diffing by compiling reactive bindings to direct DOM updates; real performance depends on workload shape and should always be measured on reproducible benchmarks."
      },
      {
        q: "Is ZaakiyJS published on npm yet?",
        a: "Not yet. The runtime is currently frozen on main for UAT with 24 packed-consumer-validated internal packages; public npm registry publication has not been finalized."
      }
    ]
  },
  {
    slug: "/open-source/zaakiyjs/architecture",
    section: "open-source",
    priority: "P1",
    badge: "ZaakiyJS · Architecture",
    title: "ZaakiyJS Compiler & Runtime Architecture",
    subtitle: "How TSX compiles through AST and versioned IR into fine-grained native DOM mutations, static CSS, and verifiable SSR hydration.",
    seoTitle: "ZaakiyJS Architecture — Compiler IR, Signals & Native DOM | Sanu Khan",
    seoDescription: "Inside the ZaakiyJS compiler and runtime architecture: AST semantic analysis, versioned IR, fine-grained signal scheduling, hierarchical owners, and SSR.",
    primaryTopic: "ZaakiyJS compiler architecture",
    searchIntent: "Deep technical informational",
    audience: "Frontend architects, compiler/framework developers",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "ZaakiyJS splits UI execution cleanly into compile-time structural analysis and a minimal synchronous reactive runtime.",
    problemHeading: "Why compile-time IR matters",
    problemBody: "Runtime-only frameworks must discover static vs dynamic UI structure repeatedly on every render pass. An explicit intermediate representation (IR) lets the compiler separate static markup once and emit minimal targeted update bindings.",
    approachHeading: "Compilation & execution pipeline",
    approachPoints: [
      "Parse TSX into an AST and run semantic validation (enforcing safe URLs, keyed loops, and supported reactive expressions).",
      "Lower validated views into a versioned IR separating static DOM templates from dynamic text/attribute/class/style slots.",
      "Emit direct native DOM creation & update code alongside brand-configured static utility CSS (`@zaakiyjs/styles`).",
      "Execute updates through `@zaakiyjs/signals` with lazy `computed` values, batched writes, and owner-scoped `onCleanup` disposal."
    ],
    architectureHeading: "SSR & hydration contract",
    architecturePoints: [
      "`compileRegionServer` emits matched server and client hydration bundles with explicit manifests.",
      "Supports `compact-v3` flat hydration for immutable plain snapshot rows while preserving generic fallback for complex views."
    ],
    deliverablesHeading: "Core packages",
    deliverables: [
      "@zaakiyjs/signals — reactive graph & scheduler",
      "@zaakiyjs/core — hierarchical ownership & lifecycle",
      "@zaakiyjs/compiler & @zaakiyjs/vite-plugin — TSX→IR→DOM pipeline",
      "@zaakiyjs/dom, @zaakiyjs/seo, @zaakiyjs/styles, @zaakiyjs/motion"
    ],
    evidenceLinks: [
      { label: "ZaakiyJS Overview", href: "/open-source/zaakiyjs" },
      { label: "ZaakiyJS Design Decisions", href: "/open-source/zaakiyjs/design-decisions" },
      { label: "Full ZaakiyJS Case Study", href: "/work/zaakiyjs" }
    ],
    relatedLinks: [
      { label: "Building a JS Framework From Scratch", href: "/blog/building-a-javascript-framework-from-scratch" },
      { label: "JavaScript Knowledge Hub", href: "/knowledge/javascript" }
    ],
    faqs: []
  },
  {
    slug: "/open-source/zaakiyjs/design-decisions",
    section: "open-source",
    priority: "P1",
    badge: "ZaakiyJS · Trade-offs",
    title: "ZaakiyJS Engineering Design Decisions",
    subtitle: "Explicit trade-offs behind choosing compiler-assisted native DOM, synchronous ownership, and compile-time security checks.",
    seoTitle: "ZaakiyJS Design Decisions & Architectural Trade-offs | Sanu Khan",
    seoDescription: "Why ZaakiyJS chose compiler-enforced TSX, explicit synchronous ownership, static URL verification, and offline-only AI tooling.",
    primaryTopic: "ZaakiyJS design decisions",
    searchIntent: "Technical evaluation",
    audience: "Senior engineers, architects",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Every framework choice is a trade-off. Here are the deliberate constraints built into ZaakiyJS and the reasons behind them.",
    problemHeading: "Unconstrained abstractions hide failure modes",
    problemBody: "Permissive runtime abstractions make prototyping fast but make static analysis, security auditing, and memory-leak detection significantly harder at scale.",
    approachHeading: "Key architectural decisions",
    approachPoints: [
      "Direct DOM updates over Virtual DOM: trades arbitrary runtime JSX manipulation for predictable, localized DOM mutations.",
      "Explicit synchronous ownership over implicit async context: prevents effects from silently outliving unmounted routes.",
      "Compile-time URL safety (`ZC1005`): blocks unverified `javascript:` or opaque URL schemes before code even bundles.",
      "Developer-time AI only: AI design/review helpers live in the Antigravity plugin, never inside browser bundles."
    ],
    architectureHeading: "Honest trade-offs",
    architecturePoints: [
      "Stricter TSX grammar requires precomputing complex array transformations and using explicit keyed `.map((item) => ...)` patterns.",
      "Data-driven external links require an explicit validated URL boundary instead of raw dynamic `href` interpolation."
    ],
    deliverablesHeading: "Related reading",
    deliverables: [
      "ZaakiyJS Compiler Architecture",
      "ZaakiyJS Case Study",
      "Building a JS Framework From Scratch"
    ],
    evidenceLinks: [
      { label: "ZaakiyJS Architecture", href: "/open-source/zaakiyjs/architecture" },
      { label: "ZaakiyJS Overview", href: "/open-source/zaakiyjs" },
      { label: "ZaakiyJS Case Study", href: "/work/zaakiyjs" }
    ],
    relatedLinks: [
      { label: "Software Architecture Knowledge Hub", href: "/knowledge/software-architecture" },
      { label: "Open Source Hub", href: "/open-source" }
    ],
    faqs: []
  },
  // =========================================================================
  // P1 — VERIFIED ENTERPRISE SERVICE LANDING PAGES
  // =========================================================================
  {
    slug: "/services/enterprise-software-architecture",
    section: "service",
    priority: "P1",
    badge: "Enterprise Service",
    title: "Enterprise Software Architecture",
    subtitle: "Designing resilient, modular enterprise platforms aligned with real operational workflows and long-term maintainability.",
    seoTitle: "Enterprise Software Architecture Services | Sanu Khan",
    seoDescription: "Enterprise software architecture design, domain boundaries, cloud-native blueprints, and governance by Dubai-based Solutions Architect Sanu Khan.",
    primaryTopic: "Enterprise software architecture",
    searchIntent: "Commercial enterprise service",
    audience: "CTOs, enterprise architects, IT directors",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "I help enterprises design software architectures that remain understandable and adaptable as products, channels, and integrations grow.",
    problemHeading: "The business problem",
    problemBody: "Organisations outgrow initial architectures when shared databases, undocumented integrations, and inconsistent service boundaries turn every new business initiative into a multi-month bottleneck.",
    approachHeading: "Engineering approach",
    approachPoints: [
      "Map domain ownership and bounded contexts before decomposing services.",
      "Design clear API and event contracts between ERP, commerce, CRM, and internal applications.",
      "Build security, RBAC, auditability, and observability into the foundation."
    ],
    architectureHeading: "Security, reliability & scale",
    architecturePoints: [
      "Tenant and branch isolation for multi-tenant SaaS and ERP platforms.",
      "Graceful degradation, idempotent writes, and clear failure recovery paths."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "Target architecture blueprint & ADR documentation",
      "Domain model & integration boundary specification",
      "Phased implementation & risk-mitigation plan"
    ],
    evidenceLinks: [
      { label: "Enterprise Retail Integration", href: "/projects/enterprise-retail-integration" },
      { label: "Real Estate ERP Architecture", href: "/projects/real-estate-erp-architecture" }
    ],
    relatedLinks: [
      { label: "System Design Consulting", href: "/services/system-design-consulting" },
      { label: "Enterprise Application Integration", href: "/services/enterprise-application-integration" },
      { label: "Solutions Architect Dubai", href: "/solutions-architect-dubai" }
    ],
    faqs: []
  },
  {
    slug: "/services/system-design-consulting",
    section: "service",
    priority: "P1",
    badge: "Advisory Service",
    title: "System Design Consulting",
    subtitle: "Pragmatic distributed system design, scalability reviews, and technical decision validation before expensive engineering commitments.",
    seoTitle: "System Design Consulting & Architecture Reviews | Sanu Khan",
    seoDescription: "System design consulting for high-scale APIs, data pipelines, caching, messaging, and multi-tenant platforms by Sanu Khan.",
    primaryTopic: "System design consulting",
    searchIntent: "Commercial consulting",
    audience: "Founders, engineering leads, platform teams",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Good system design is about understanding bottlenecks, failure modes, and real traffic patterns — not drawing boxes on a whiteboard.",
    problemHeading: "The business problem",
    problemBody: "Teams either over-engineer early with unnecessary distributed complexity or under-design critical data and messaging paths that fail under real production growth.",
    approachHeading: "Consulting approach",
    approachPoints: [
      "Evaluate throughput, latency, consistency, and cost requirements quantitatively.",
      "Compare modular monolith vs microservices and SQL vs NoSQL honestly against team size.",
      "Validate failure scenarios, retry storms, and observability gaps."
    ],
    architectureHeading: "Key technical focus",
    architecturePoints: [
      "Data modelling (PostgreSQL, Cosmos DB, MongoDB, Redis), caching, and API gateways.",
      "Event streaming (Kafka, Azure Event Hubs, RabbitMQ) and backpressure management."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "System design specification & sequence diagrams",
      "Bottleneck analysis & scaling roadmap",
      "Technology selection & trade-off matrix"
    ],
    evidenceLinks: [
      { label: "How to Think About System Design (Article)", href: "/blog/how-to-think-about-system-design-without-just-drawing-boxes-24el" },
      { label: "System Design Knowledge Hub", href: "/knowledge/system-design" }
    ],
    relatedLinks: [
      { label: "Software Architecture Consultant", href: "/software-architecture-consultant" },
      { label: "SLO Error Budget Calculator", href: "/tools/slo-error-budget-calculator" }
    ],
    faqs: []
  },
  {
    slug: "/services/enterprise-application-integration",
    section: "service",
    priority: "P1",
    badge: "Enterprise Integration",
    title: "Enterprise Application Integration (EAI)",
    subtitle: "Event-driven integration platforms connecting ERP, PIM, commerce, loyalty, and workplace systems reliably at scale.",
    seoTitle: "Enterprise Application Integration (EAI) Services UAE | Sanu Khan",
    seoDescription: "Enterprise application integration architecture in Dubai & UAE: SAP, PIM, Shopify, Kibo, Kafka, Azure Event Hubs, RabbitMQ, and Microsoft 365.",
    primaryTopic: "Enterprise application integration UAE",
    searchIntent: "Enterprise commercial service",
    audience: "Enterprise IT & retail/operations teams in UAE & GCC",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Enterprise application integration connects disparate business systems into a reliable operational flow using canonical data contracts and asynchronous event fabrics.",
    problemHeading: "The business problem",
    problemBody: "When SAP, PIM, e-commerce platforms, CRM, and order management systems drift out of sync, customers see inaccurate availability and operations teams spend hours manually reconciling orders.",
    approachHeading: "Integration engineering",
    approachPoints: [
      "Canonical product, pricing, inventory, and order event models.",
      "Durable event brokers (Azure Event Hubs, Kafka, RabbitMQ) with replay and dead-letter queues.",
      "Serverless Azure Functions and containerised Node.js integration adapters."
    ],
    architectureHeading: "Operational guarantees",
    architecturePoints: [
      "Idempotent message processing, rate-limit-aware fan-out, and Cosmos DB sync-state auditing."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "Enterprise integration topology & event contracts",
      "Production integration microservices & Azure Functions",
      "Monitoring, reconciliation & error-recovery workflows"
    ],
    evidenceLinks: [
      { label: "Enterprise Retail Integration Case Study", href: "/projects/enterprise-retail-integration" },
      { label: "Enterprise API Integration Architecture (Article)", href: "/blog/enterprise-api-integration-architecture" }
    ],
    relatedLinks: [
      { label: "API Integration Services (Primary Hub)", href: "/api-integration-services" },
      { label: "Retail Industry Expertise", href: "/industries/retail" }
    ],
    faqs: []
  },
  {
    slug: "/services/headless-commerce-development",
    section: "service",
    priority: "P1",
    badge: "Commerce Architecture",
    title: "Headless Commerce Development",
    subtitle: "Decoupled storefronts, multi-vendor marketplaces, and omnichannel commerce architectures combining speed with enterprise ERP integration.",
    seoTitle: "Headless Commerce Development & Architecture | Sanu Khan",
    seoDescription: "Headless commerce architecture and development with Next.js, Shopify, Kibo, WooCommerce, and event-driven ERP/PIM integrations by Sanu Khan.",
    primaryTopic: "Headless commerce development",
    searchIntent: "Commercial service",
    audience: "Retailers, aviation/travel operators, multi-vendor commerce teams",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "I design headless commerce platforms that separate fast, bilingual customer storefronts from modular commerce engines and enterprise catalogue/order backends.",
    problemHeading: "The business problem",
    problemBody: "Monolithic storefront templates struggle to combine complex business models — such as multi-vendor fulfilment, physical pickup alongside time-based bookings, and live ERP pricing.",
    approachHeading: "Commerce engineering approach",
    approachPoints: [
      "Fast React/Next.js or ZaakiyJS storefronts with strong technical SEO and EN/AR RTL support.",
      "Modular commerce backends (Shopify, Kibo, WooCommerce plugins) integrated via clean REST/event layers.",
      "Centralised checkout with vendor-specific fulfilment and inventory synchronisation."
    ],
    architectureHeading: "Verified commerce experience",
    architecturePoints: [
      "Airport Commerce Platform unifying retail pickup with lounge, shuttle, and limousine reservations.",
      "Enterprise retail channel automation for Marks & Spencer, B&Q, ACE, and Watsons integrations."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "Headless storefront & bilingual UX",
      "Modular backend & vendor-routing APIs",
      "ERP/PIM/OMS synchronisation pipelines"
    ],
    evidenceLinks: [
      { label: "Airport Commerce Platform Case Study", href: "/work/airport-commerce-platform" },
      { label: "Enterprise Retail Integration", href: "/projects/enterprise-retail-integration" }
    ],
    relatedLinks: [
      { label: "Retail Industry Expertise", href: "/industries/retail" },
      { label: "Aviation Industry Expertise", href: "/industries/aviation" }
    ],
    faqs: []
  },
  {
    slug: "/services/microservices-architecture",
    section: "service",
    priority: "P1",
    badge: "Distributed Systems",
    title: "Microservices & Event-Driven Architecture",
    subtitle: "Pragmatic service decomposition, API gateways, message brokers, and resilient distributed systems built for real operational teams.",
    seoTitle: "Microservices & Event-Driven Architecture Consulting | Sanu Khan",
    seoDescription: "Design and build maintainable microservices and event-driven architectures using Node.js, NestJS, Java Spring Boot, Kafka, RabbitMQ, and Azure.",
    primaryTopic: "Microservices architecture",
    searchIntent: "Commercial service",
    audience: "Platform teams, enterprise engineering leaders",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Microservices solve organisational and scaling boundaries when designed carefully — and create distributed monoliths when done hastily. I help teams choose the right granularity and messaging patterns.",
    problemHeading: "The business problem",
    problemBody: "Premature or poorly bounded microservices introduce network latency, distributed debugging pain, and fragile cross-service deployments.",
    approachHeading: "Pragmatic decomposition",
    approachPoints: [
      "Start with domain ownership and independent data stores; prefer modular monoliths where microservices aren't yet justified.",
      "Use API gateways for authentication, rate limiting, and routing.",
      "Communicate asynchronously via Kafka, Azure Event Hubs, or RabbitMQ for cross-domain workflows."
    ],
    architectureHeading: "Production patterns",
    architecturePoints: [
      "Node.js, NestJS, Java Spring Boot, Docker, Kubernetes, and Azure serverless.",
      "Idempotency, retries with backoff, dead-letter handling, and structured observability."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "Service boundary & event-flow architecture",
      "API gateway & inter-service contract standards",
      "Containerised microservice reference implementation"
    ],
    evidenceLinks: [
      { label: "API Gateway Deep Dive (Article)", href: "/blog/api-gateway-the-bouncer-your-microservices-didnt-know-they-needed-1j0e" },
      { label: "Enterprise Retail Integration", href: "/projects/enterprise-retail-integration" }
    ],
    relatedLinks: [
      { label: "Backend Architect Dubai", href: "/backend-architect-dubai" },
      { label: "Cloud Architecture", href: "/services/cloud-architecture" }
    ],
    faqs: []
  },
  {
    slug: "/services/custom-erp-development",
    section: "service",
    priority: "P1",
    badge: "Business Platforms",
    title: "Custom ERP Development & Architecture",
    subtitle: "Modular ERP platforms for real estate, HR, interior design, trading, and operations with clean master-data boundaries and AI-assisted reporting.",
    seoTitle: "Custom ERP Development & Architecture | Sanu Khan",
    seoDescription: "Custom ERP architecture and engineering for real estate, HR, trading, and operational businesses by Sanu Khan. Clean master data, RBAC, accounting, and AI-Ops.",
    primaryTopic: "Custom ERP development",
    searchIntent: "Commercial service",
    audience: "Real estate, trading, and operations-heavy businesses",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Off-the-shelf ERPs often force businesses into rigid workflows or expensive workarounds. I design modular custom ERP platforms anchored around clean master data, role-based access, and auditability.",
    problemHeading: "The business problem",
    problemBody: "Operational businesses juggle spreadsheets, disconnected accounting tools, and manual approval chains — leading to data drift across branches and slow management reporting.",
    approachHeading: "ERP architecture principles",
    approachPoints: [
      "Establish clear master-data ownership (e.g., Property & Units driving owners, tenants, agreements, accounting, and maintenance).",
      "Enforce branch-scoped RBAC, lifecycle state transitions, and immutable audit trails.",
      "Layer permission-scoped AI copilots and automated PDF operational reports cleanly over structured data."
    ],
    architectureHeading: "Verified ERP track record",
    architecturePoints: [
      "Multi-branch Real Estate ERP (Laravel 12, Angular 21, AI-Ops copilot).",
      "Multi-tenant HR management SaaS, Interior Design Gantt ERP, Marble Import/Export ERP, and Garage Management systems."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "Domain & master-data architecture",
      "Modular web/mobile ERP modules & accounting workflows",
      "Role/branch security, audit logs & reporting"
    ],
    evidenceLinks: [
      { label: "AI-Ops Real Estate ERP Case Study", href: "/work/ai-ops-real-estate-erp" },
      { label: "Real Estate Industry Expertise", href: "/industries/real-estate" }
    ],
    relatedLinks: [
      { label: "SaaS Architecture", href: "/services/saas-architecture" },
      { label: "AI Agent Development", href: "/services/ai-agent-development" }
    ],
    faqs: []
  },
  {
    slug: "/services/saas-architecture",
    section: "service",
    priority: "P1",
    badge: "Multi-Tenant Platforms",
    title: "Multi-Tenant SaaS Architecture",
    subtitle: "Designing secure, configurable, cost-effective SaaS platforms built to onboard enterprise tenants cleanly.",
    seoTitle: "Multi-Tenant SaaS Architecture Consulting | Sanu Khan",
    seoDescription: "Multi-tenant SaaS architecture consulting: tenant isolation, RBAC, configurable workflows, billing readiness, and cloud cost efficiency by Sanu Khan.",
    primaryTopic: "SaaS architecture",
    searchIntent: "Commercial service",
    audience: "SaaS founders, B2B product leaders",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Multi-tenant SaaS architecture requires getting tenant isolation, configuration boundaries, and infrastructure cost right early — without overbuilding before product-market fit.",
    problemHeading: "The business problem",
    problemBody: "Hardcoded single-tenant assumptions force painful rewrites when enterprise customers demand isolated data, custom roles, audit logs, and predictable SLAs.",
    approachHeading: "SaaS design methodology",
    approachPoints: [
      "Explicit tenant identity and authorization boundaries enforced at the API and database layers.",
      "Configurable tenant modules rather than per-customer code forks.",
      "Cost-aware cloud architecture scaling cleanly from early adopters to enterprise workloads."
    ],
    architectureHeading: "Verified SaaS delivery",
    architecturePoints: [
      "Multi-tenant HR management SaaS (MERN microservices), Interior Design SaaS ERP, Medical Laboratory SaaS, and Learning Management Systems."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "Tenant isolation & RBAC architecture",
      "Scalable API & database schema design",
      "CI/CD & multi-environment deployment blueprint"
    ],
    evidenceLinks: [
      { label: "Building a Cost-Effective SaaS Platform (Article)", href: "/blog/building-a-cost-effective-full-stack-saas-platform-a-practical-guide-for-small-to-mid-size-it-2d44" },
      { label: "Work & Project Archive", href: "/work" }
    ],
    relatedLinks: [
      { label: "Custom ERP Development", href: "/services/custom-erp-development" },
      { label: "Cloud Architecture", href: "/services/cloud-architecture" }
    ],
    faqs: []
  },
  {
    slug: "/services/cloud-architecture",
    section: "service",
    priority: "P1",
    badge: "Cloud & Platform",
    title: "Cloud-Native Architecture (Azure, AWS & GCP)",
    subtitle: "Serverless pipelines, containerised workloads, CI/CD automation, and cost-conscious cloud infrastructure.",
    seoTitle: "Cloud Architecture Services — Azure, AWS & Kubernetes | Sanu Khan",
    seoDescription: "Cloud-native architecture across Microsoft Azure, AWS, and GCP: serverless Azure Functions, Docker, Kubernetes, CI/CD, and observability by Sanu Khan.",
    primaryTopic: "Cloud architecture",
    searchIntent: "Commercial service",
    audience: "Engineering leaders, enterprise IT teams",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "I design pragmatic cloud architectures across Microsoft Azure, AWS, and GCP that balance high availability, deployment simplicity, security, and predictable cloud spend.",
    problemHeading: "The business problem",
    problemBody: "Over-provisioned clusters, manual deployments, and missing observability inflate cloud bills while leaving teams blind during production incidents.",
    approachHeading: "Cloud engineering approach",
    approachPoints: [
      "Match compute to workload: serverless Azure Functions for bursty event pipelines, Docker/Kubernetes for steady services.",
      "Automate build, test, and deployment pipelines with GitHub Actions and Azure DevOps.",
      "Design clear environment separation (development, preview, production) with zero committed secrets."
    ],
    architectureHeading: "Cloud technologies",
    architecturePoints: [
      "Microsoft Azure (Functions, Event Hubs, Cosmos DB, AKS, Azure DevOps), AWS, GCP, Docker, Kubernetes, Vercel."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "Cloud infrastructure & networking architecture",
      "Serverless & container deployment pipelines",
      "Reliability, cost & observability review"
    ],
    evidenceLinks: [
      { label: "Enterprise Retail Integration (Azure)", href: "/projects/enterprise-retail-integration" },
      { label: "SLO Error Budget Calculator", href: "/tools/slo-error-budget-calculator" }
    ],
    relatedLinks: [
      { label: "Microservices Architecture", href: "/services/microservices-architecture" },
      { label: "Backend Architect Dubai", href: "/backend-architect-dubai" }
    ],
    faqs: []
  },
  {
    slug: "/services/ai-agent-development",
    section: "service",
    priority: "P1",
    badge: "Enterprise AI",
    title: "AI Agent Development & Controlled Workflows",
    subtitle: "Building conversational and operational AI assistants that interact with CRM, ERP, and business APIs under strict approval and idempotency safeguards.",
    seoTitle: "AI Agent Development — Controlled Enterprise Workflows | Sanu Khan",
    seoDescription: "Enterprise AI agent architecture and development by Sanu Khan: structured intake, policy validation, human-in-the-loop approvals, idempotency, and CRM/n8n integration.",
    primaryTopic: "AI agent development",
    searchIntent: "Commercial AI engineering service",
    audience: "Operations leaders, product teams, enterprises adopting AI",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Demos of AI agents are easy; reliable business workflows are hard. I architect agentic systems where models gather context and propose actions, while deterministic server code validates policies, requires human approval, and executes idempotently.",
    problemHeading: "The business problem",
    problemBody: "Unconstrained AI agents hallucinate parameters, duplicate CRM records on API timeouts, and bypass business rules — creating operational risk instead of efficiency.",
    approachHeading: "Safe agentic engineering",
    approachPoints: [
      "Separate conversation state from authoritative transaction state.",
      "Validate every proposed tool call against strict schemas and user RBAC permissions.",
      "Require explicit human confirmation before consequential writes, with idempotency keys and audit trails."
    ],
    architectureHeading: "Verified AI engineering work",
    architecturePoints: [
      "Agentic Business Service Assistant (`ai-service-agent`) with durable turn queues and CRM reconciliation.",
      "ZaakiyVerse operational intelligence R&D and RBAC-scoped Real Estate ERP copilot."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "Agentic workflow & authority-boundary architecture",
      "Production Node.js / TypeScript / n8n orchestration layer",
      "Approval gates, idempotency & audit logging"
    ],
    evidenceLinks: [
      { label: "Agentic Business Service Assistant Case Study", href: "/work/agentic-business-service-assistant" },
      { label: "ZaakiyVerse Operational Intelligence", href: "/projects/zaakiy-v3rse" },
      { label: "AI Agents Are Easy. Reliable Workflows Aren't.", href: "/blog/automation-in-2026-ai-agents-are-easy-reliable-workflows-arent-jf2" }
    ],
    relatedLinks: [
      { label: "RAG Development Service", href: "/services/rag-development" },
      { label: "Workflow Automation Service", href: "/services/workflow-automation" },
      { label: "AI Knowledge Hub", href: "/knowledge/artificial-intelligence" }
    ],
    faqs: []
  },
  {
    slug: "/services/rag-development",
    section: "service",
    priority: "P1",
    badge: "Generative AI · Retrieval",
    title: "Production RAG Development",
    subtitle: "Multi-tenant hybrid semantic + keyword retrieval over PostgreSQL/pgvector with source grounding and privacy-aware document access.",
    seoTitle: "Production RAG Development — Hybrid Retrieval & pgvector | Sanu Khan",
    seoDescription: "Build production-ready Retrieval-Augmented Generation (RAG) systems with hybrid vector + keyword search, PostgreSQL/pgvector, and strict tenant isolation.",
    primaryTopic: "RAG development",
    searchIntent: "Commercial AI service",
    audience: "Enterprise IT, SaaS product teams, knowledge-intensive businesses",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "I design RAG pipelines built for real enterprise corpora — combining vector similarity with exact keyword/metadata filtering, tenant permission enforcement, and explicit source citations.",
    problemHeading: "Why prototype RAG fails in production",
    problemBody: "Vector-only search misses exact policy codes and identifiers, naive chunking loses context, and shared vector indexes risk leaking confidential documents across tenants.",
    approachHeading: "Hybrid RAG engineering",
    approachPoints: [
      "PostgreSQL + pgvector keeping relational tenant permissions and embeddings in one transactional boundary.",
      "Hybrid semantic + keyword retrieval with metadata filtering and relevance re-ranking.",
      "Source-grounded responses that cite exact documents and refuse to guess when evidence is missing."
    ],
    architectureHeading: "Architecture & stack",
    architecturePoints: [
      "Node.js authority API, PostgreSQL + pgvector, Redis context store, Python ingestion/model gateway, and n8n action orchestration."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "Document ingestion, chunking & hybrid indexing pipeline",
      "Tenant-isolated retrieval & citation API",
      "Evaluation harness & retrieval quality diagnostics"
    ],
    evidenceLinks: [
      { label: "Hybrid RAG & Agentic Platform Case Study", href: "/work/hybrid-rag-agentic-platform" },
      { label: "Production-Ready RAG Architecture (Article)", href: "/blog/production-ready-rag-architecture" },
      { label: "25 Million Records Later: Why RAG Isn't Ready", href: "/blog/25-million-records-later-why-your-rag-pipeline-still-isnt-production-ready-32al" }
    ],
    relatedLinks: [
      { label: "AI Agent Development", href: "/services/ai-agent-development" },
      { label: "AI Knowledge Hub", href: "/knowledge/artificial-intelligence" }
    ],
    faqs: []
  },
  {
    slug: "/services/workflow-automation",
    section: "service",
    priority: "P1",
    badge: "Operational Automation",
    title: "Workflow Automation (n8n, Power Automate & Python)",
    subtitle: "Reliable, observable business process automation connecting CRMs, ERPs, Microsoft 365, and internal operational pipelines.",
    seoTitle: "Workflow Automation Services — n8n, Power Automate & Python | Sanu Khan",
    seoDescription: "Enterprise workflow automation using n8n, Power Automate, Python, and custom APIs with proper error handling, retries, and auditability by Sanu Khan.",
    primaryTopic: "Workflow automation",
    searchIntent: "Commercial service",
    audience: "Operations managers, SMEs, enterprise IT",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "I design automated workflows that eliminate repetitive manual coordination across business tools while maintaining full visibility, failure recovery, and human approval where needed.",
    problemHeading: "The business problem",
    problemBody: "Ad-hoc no-code automations break silently when APIs change, rate limits trigger, or partial runs leave records half-updated.",
    approachHeading: "Engineering-grade automation",
    approachPoints: [
      "Delta-based sync patterns that only transfer changed records and respect API quotas.",
      "Explicit error handling, retry boundaries, notifications, and audit logs.",
      "Right tool for the job: n8n for server-authorized orchestration, Power Automate for M365, Python/Node.js for heavy data pipelines."
    ],
    architectureHeading: "Verified automation work",
    architecturePoints: [
      "Zoho Recruit ↔ SharePoint delta sync and Power Automate approval flows.",
      "n8n server-authorized agentic workflows and Python operational analytics scripts."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "Automated cross-system workflows (n8n / Power Automate / Python)",
      "Delta sync & webhook reliability hardening",
      "Failure alerting & operational documentation"
    ],
    evidenceLinks: [
      { label: "Digital Workplace & Microsoft 365", href: "/work/digital-workplace-microsoft-365" },
      { label: "Hybrid RAG & n8n Platform", href: "/work/hybrid-rag-agentic-platform" }
    ],
    relatedLinks: [
      { label: "AI Agent Development", href: "/services/ai-agent-development" },
      { label: "API Integration Services", href: "/api-integration-services" }
    ],
    faqs: []
  },
  {
    slug: "/services/spfx-development",
    section: "service",
    priority: "P1",
    badge: "Microsoft 365 · SharePoint",
    title: "SharePoint Framework (SPFx) & Microsoft 365 Development",
    subtitle: "Custom enterprise intranets, responsive SPFx web parts, Microsoft Graph integrations, and Power Automate workplace workflows.",
    seoTitle: "SharePoint SPFx Development in UAE | Sanu Khan",
    seoDescription: "Custom SharePoint intranets, SPFx web parts and Power Automate workflows for UAE teams. See how I integrated Microsoft 365 with Zoho Recruit.",
    primaryTopic: "SharePoint SPFx development UAE",
    searchIntent: "Commercial enterprise service",
    audience: "Enterprise IT, internal communications, HR & workplace teams",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "I build clean, responsive SharePoint Framework (SPFx) intranet experiences and Microsoft 365 integrations that respect native tenant permissions and minimise unnecessary API overhead.",
    problemHeading: "The business problem",
    problemBody: "Default SharePoint sites often struggle with adoption, while poorly designed web parts hit Graph/third-party throttling limits by polling external APIs on every page load.",
    approachHeading: "Microsoft 365 engineering",
    approachPoints: [
      "TypeScript/React SPFx web parts styled for modern responsive enterprise usability.",
      "Background delta sync into SharePoint lists via Power Automate so employee views stay fast and credentials stay server-side.",
      "Native Microsoft 365 permission enforcement via Microsoft Graph."
    ],
    architectureHeading: "Example: Zoho Recruit to SharePoint",
    architecturePoints: [
      "Problem: employees needed to see published job openings inside the company intranet, without making a Zoho API call on every visit.",
      "Implementation: Power Automate syncs published openings into a SharePoint list by Zoho record ID. An SPFx web part renders the listings and their formatted descriptions from that list.",
      "Outcome: employees can browse openings in SharePoint. Background sync handles updates without tying intranet page loads to Zoho availability."
    ],
    deliverablesHeading: "Deliverables",
    deliverables: [
      "Custom SPFx web parts & intranet UX",
      "Microsoft Graph & external system sync flows",
      "Power Automate request & approval workflows"
    ],
    evidenceLinks: [
      { label: "Digital Workplace & Microsoft 365 Case Study", href: "/work/digital-workplace-microsoft-365" }
    ],
    relatedLinks: [
      { label: "Workflow Automation", href: "/services/workflow-automation" },
      { label: "Enterprise Application Integration", href: "/services/enterprise-application-integration" }
    ],
    faqs: []
  },
  // =========================================================================
  // P1 — INDUSTRY EXPERTISE CLUSTERS
  // =========================================================================
  {
    slug: "/industries/retail",
    section: "industry",
    priority: "P1",
    badge: "Industry Expertise · Retail",
    title: "Retail & Omnichannel Commerce Engineering",
    subtitle: "Event-driven product, pricing, inventory, loyalty, and post-sales fulfilment architectures for multi-brand retail.",
    seoTitle: "Retail & Omnichannel Commerce Architecture | Sanu Khan",
    seoDescription: "Enterprise retail integration and omnichannel commerce engineering: SAP, PIM, Shopify, Kibo, loyalty B2B modules, and real-time inventory sync.",
    primaryTopic: "Retail enterprise integration architecture",
    searchIntent: "Industry authority & consulting",
    audience: "Retail CIOs, e-commerce engineering leads",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Modern multi-brand retail requires real-time consistency across ERP master data, product enrichment, digital storefronts, loyalty programmes, and post-sales order fulfilment.",
    problemHeading: "Retail operational complexity",
    problemBody: "Large catalogues, frequent promotional price changes, multi-warehouse stock movements, and channel-specific API rate limits break brittle batch synchronisations.",
    approachHeading: "Retail architecture patterns",
    approachPoints: [
      "Event-driven SAP–PIM–Shopify and PIM–Kibo synchronisation via Azure Event Hubs, Kafka, and RabbitMQ.",
      "Serverless Azure Functions and Node.js microservices with Cosmos DB state tracking.",
      "Post-sales order routing and B2B partner onboarding modules (including Blue Rewards B2B)."
    ],
    architectureHeading: "Operational & security considerations",
    architecturePoints: [
      "Idempotent stock/price updates, dead-letter recovery, and channel rate-limit throttling."
    ],
    deliverablesHeading: "Related retail work",
    deliverables: [
      "Multi-brand retail channel automation (Marks & Spencer, B&Q, ACE, Watsons integrations)",
      "Post-sales order management & fulfilment routing",
      "Blue Rewards B2B onboarding & validation modules"
    ],
    evidenceLinks: [
      { label: "Enterprise Retail Integration Case Study", href: "/projects/enterprise-retail-integration" },
      { label: "Airport Commerce Platform", href: "/work/airport-commerce-platform" }
    ],
    relatedLinks: [
      { label: "API Integration Services", href: "/api-integration-services" },
      { label: "Headless Commerce Development", href: "/services/headless-commerce-development" },
      { label: "All Industries", href: "/industries" }
    ],
    faqs: []
  },
  {
    slug: "/industries/aviation",
    section: "industry",
    priority: "P1",
    badge: "Industry Expertise · Aviation",
    title: "Aviation Retailing, NDC & Airport Commerce",
    subtitle: "Airline B2B ticketing marketplaces, NDC content aggregation, and multi-vendor airport commerce & service reservation platforms.",
    seoTitle: "Aviation Software Architecture — NDC Retailing & Airport Commerce | Sanu Khan",
    seoDescription: "Aviation technology architecture by Sanu Khan: B2B airline ticketing marketplaces, NDC content management, aggregators, and airport commerce platforms.",
    primaryTopic: "Aviation software architecture",
    searchIntent: "Industry authority",
    audience: "Aviation tech leaders, travel/airport commerce teams",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Aviation systems combine strict real-time availability constraints, multi-supplier fare aggregation, and time-bound passenger service orchestration.",
    problemHeading: "Aviation domain complexity",
    problemBody: "Airline NDC retailing and airport commerce must unify heterogeneous supplier APIs, volatile seat/lounge/fleet capacity, and multi-vendor settlement under low-latency user experiences.",
    approachHeading: "Aviation engineering patterns",
    approachPoints: [
      "High-concurrency B2B/B2C airline marketplaces and NDC aggregators using Node.js, React, Angular, and Java Spring Boot microservices.",
      "Headless airport commerce uniting physical pickup goods with lounge, shuttle, and limousine slot reservations.",
      "k6 load testing and API resilience around upstream supplier latency."
    ],
    architectureHeading: "Reliability considerations",
    architecturePoints: [
      "Pre-checkout capacity locking, timeout budgets, and isolated vendor fulfilment dispatch."
    ],
    deliverablesHeading: "Verified aviation experience",
    deliverables: [
      "B2B airline ticketing marketplace & NDC content management (TPConnects)",
      "Airport Commerce Platform (Next.js + modular WooCommerce + Angular Ops)",
      "Amadeus API & k6 load-testing experiments"
    ],
    evidenceLinks: [
      { label: "Airline Retailing Aggregation Case Study", href: "/projects/airline-retailing-aggregation" },
      { label: "Airport Commerce Platform Case Study", href: "/work/airport-commerce-platform" }
    ],
    relatedLinks: [
      { label: "Headless Commerce Development", href: "/services/headless-commerce-development" },
      { label: "All Industries", href: "/industries" }
    ],
    faqs: []
  },
  {
    slug: "/industries/automotive",
    section: "industry",
    priority: "P1",
    badge: "Industry Expertise · Automotive",
    title: "Automotive Digital & Workshop Platforms",
    subtitle: "Used-car omnichannel centralisation, garage management systems, roadside assistance, spare-parts commerce, and vehicle connector micro-APIs.",
    seoTitle: "Automotive Software Architecture — Omnichannel & Workshop Systems | Sanu Khan",
    seoDescription: "Automotive software engineering by Sanu Khan: used-car centralisation platforms, garage management, roadside assistance, and vehicle diagnostic connectors.",
    primaryTopic: "Automotive omnichannel platform",
    searchIntent: "Industry authority (GSC keyword match)",
    audience: "Automotive groups, mobility & fleet operators",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Automotive operations span vehicle inventory centralisation, omnichannel sales journeys, workshop job cards, roadside assistance, and onboard diagnostics integration.",
    problemHeading: "Automotive system fragmentation",
    problemBody: "Dealerships and service networks frequently split vehicle stock, lead management, workshop scheduling, and spare-parts catalogues across incompatible legacy tools.",
    approachHeading: "Automotive architecture patterns",
    approachPoints: [
      "Used-Car Centralisation Platform unifying vehicle inventory and omnichannel customer journeys (MEAN stack).",
      "Garage Management and Roadside Assistance platforms built on Angular and Java Spring Boot / Hibernate.",
      "Vehicle make/model data utilities, spare-parts commerce, and onboard-system connector micro-APIs."
    ],
    architectureHeading: "Operational reliability",
    architecturePoints: [
      "Clean vehicle VIN/master-data normalisation and decoupled workshop/inventory state transitions."
    ],
    deliverablesHeading: "Verified automotive work",
    deliverables: [
      "Used-Car Centralisation Omnichannel Platform",
      "Garage Management & Roadside Assistance Systems",
      "Automotive spare-parts commerce & OBC connector micro-APIs"
    ],
    evidenceLinks: [
      { label: "Automotive Omnichannel Platform Case Study", href: "/projects/automotive-omnichannel-platform" },
      { label: "Garage Management & Diagnostics Case Study", href: "/projects/garage-management-and-diagnostics" }
    ],
    relatedLinks: [
      { label: "Enterprise Application Integration", href: "/services/enterprise-application-integration" },
      { label: "All Industries", href: "/industries" }
    ],
    faqs: []
  },
  {
    slug: "/industries/real-estate",
    section: "industry",
    priority: "P1",
    badge: "Industry Expertise · Real Estate",
    title: "Real Estate ERP & Property Operations",
    subtitle: "Multi-branch property, unit, owner, tenant, lease, cheque/accounting, maintenance, and AI-assisted operational platforms.",
    seoTitle: "Real Estate ERP Architecture & Property Tech | Sanu Khan",
    seoDescription: "Multi-branch Real Estate ERP architecture by Sanu Khan: Property master data, owner/tenant agreements, accounting, maintenance, and AI-Ops reporting.",
    primaryTopic: "Real estate ERP architecture",
    searchIntent: "Industry authority",
    audience: "Property management companies, real estate operators",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Real estate management is a master-data and lifecycle problem: every unit's availability, owner agreement, tenant lease, cheque schedule, and maintenance ticket must stay consistent across branches.",
    problemHeading: "Why property agencies outgrow spreadsheets",
    problemBody: "Disconnected leasing, accounting, and maintenance tracking leads to missed renewals, reconciliation errors, and limited visibility for branch and executive leadership.",
    approachHeading: "Property-as-master architecture",
    approachPoints: [
      "Property & Unit module acting as the authoritative master record driving dependent agreement and maintenance modules.",
      "Branch-scoped RBAC, installment/cheque tracking, petty cash, and complete audit trails.",
      "Permission-scoped AI copilot and intelligent PDF operational reporting."
    ],
    architectureHeading: "Security & governance",
    architecturePoints: [
      "Strict branch/role isolation and human confirmation gates before any AI-proposed operational change."
    ],
    deliverablesHeading: "Verified real estate work",
    deliverables: [
      "Multi-branch Real Estate ERP (Laravel 12 + Angular 21)",
      "Companion mobile exploration (Dart/Flutter)",
      "Zaakiy ERP copilot & intelligent PDF reports"
    ],
    evidenceLinks: [
      { label: "AI-Ops Real Estate ERP Case Study", href: "/work/ai-ops-real-estate-erp" },
      { label: "Legacy Real Estate ERP Architecture", href: "/projects/real-estate-erp-architecture" }
    ],
    relatedLinks: [
      { label: "Custom ERP Development", href: "/services/custom-erp-development" },
      { label: "All Industries", href: "/industries" }
    ],
    faqs: []
  },
  {
    slug: "/industries/healthcare",
    section: "industry",
    priority: "P1",
    badge: "Industry Expertise · Healthcare",
    title: "Healthcare Digital Experiences & Lab SaaS",
    subtitle: "Headless patient-facing web experiences, appointment workflows, and medical laboratory SaaS systems engineered with privacy and reliability.",
    seoTitle: "Healthcare Software & Headless Digital Architecture | Sanu Khan",
    seoDescription: "Healthcare software architecture by Sanu Khan: headless patient portals, medical laboratory SaaS systems, and privacy-conscious digital workflows.",
    primaryTopic: "Healthcare headless digital experience",
    searchIntent: "Industry authority",
    audience: "Healthcare providers, clinic & lab technology teams",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Healthcare digital platforms demand clarity, accessibility, bilingual support, and strict separation between public informational content and sensitive operational workflows.",
    problemHeading: "Healthcare digital challenges",
    problemBody: "Slow monolithic clinic websites, poor mobile accessibility, and fragmented patient booking or lab reporting workflows erode patient trust and add administrative burden.",
    approachHeading: "Healthcare engineering approach",
    approachPoints: [
      "Headless CMS + fast responsive frontend architecture for accessible EN/AR patient journeys.",
      "Strict separation of public content delivery from protected operational/laboratory data.",
      "Accessible forms, clear error handling, and reliable appointment/reporting integrations."
    ],
    architectureHeading: "Privacy & reliability",
    architecturePoints: [
      "Least-privilege access control, minimal client-side data exposure, and WCAG 2.2 AA accessibility."
    ],
    deliverablesHeading: "Verified healthcare work",
    deliverables: [
      "Headless healthcare digital experience architecture",
      "Medical laboratory SaaS engineering",
      "Accessible bilingual patient interfaces"
    ],
    evidenceLinks: [
      { label: "Headless Healthcare Digital Experience", href: "/projects/headless-healthcare-digital-experience" }
    ],
    relatedLinks: [
      { label: "SaaS Architecture", href: "/services/saas-architecture" },
      { label: "All Industries", href: "/industries" }
    ],
    faqs: []
  },
  // =========================================================================
  // P1 — TECHNICAL KNOWLEDGE HUBS
  // =========================================================================
  {
    slug: "/knowledge/system-design",
    section: "knowledge",
    priority: "P1",
    badge: "Knowledge Hub · System Design",
    title: "System Design Knowledge Hub",
    subtitle: "Practical guides on scaling backends, choosing databases, load balancing, API gateways, and designing resilient distributed systems.",
    seoTitle: "System Design Knowledge Hub — Architecture Guides & Tools | Sanu Khan",
    seoDescription: "Curated system design guides by Sanu Khan: backend scaling, SQL vs NoSQL, load balancing, API gateways, and SLO error budget planning.",
    primaryTopic: "System design knowledge hub",
    searchIntent: "Informational / Educational authority",
    audience: "Software engineers, architects, tech leads",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "System design is the discipline of making explicit trade-offs under real constraints — traffic shape, latency budgets, failure domains, data consistency, and operational simplicity.",
    problemHeading: "Recommended reading sequence",
    problemBody: "Start with mental models for system design and vertical vs horizontal scaling before moving into data storage trade-offs, API gateways, and event-driven decoupling.",
    approachHeading: "Core system design principles",
    approachPoints: [
      "Measure before scaling out: vertical scaling and query optimisation often beat premature distributed complexity.",
      "Model failure modes explicitly: timeouts, retries, idempotency, and backpressure.",
      "Understand load distribution: naive round-robin fails when request costs vary widely.",
      "Choose storage by access pattern and transactional boundaries, not trends."
    ],
    architectureHeading: "Curated articles in this hub",
    architecturePoints: [
      "How to Think About System Design Without Just Drawing Boxes",
      "How to Scale a Backend From 1 User to 1 Million Users",
      "Stop Scaling Out: Your Server Might Just Need More RAM",
      "Round Robin Is Lying to You & SQL vs NoSQL Trade-offs"
    ],
    deliverablesHeading: "Hands-on tools for this topic",
    deliverables: [
      "SLO & Error Budget Calculator",
      "REST API Client Tool",
      "JSON Formatter & Validator"
    ],
    evidenceLinks: [
      { label: "How to Think About System Design", href: "/blog/how-to-think-about-system-design-without-just-drawing-boxes-24el" },
      { label: "Scale a Backend 1 → 1M Users", href: "/blog/how-to-scale-a-backend-from-1-user-to-1-million-users-2k6p" },
      { label: "API Gateway Deep Dive", href: "/blog/api-gateway-the-bouncer-your-microservices-didnt-know-they-needed-1j0e" }
    ],
    relatedLinks: [
      { label: "SLO Error Budget Calculator", href: "/tools/slo-error-budget-calculator" },
      { label: "System Design Consulting", href: "/services/system-design-consulting" },
      { label: "All Knowledge Hubs", href: "/knowledge" }
    ],
    faqs: []
  },
  {
    slug: "/knowledge/software-architecture",
    section: "knowledge",
    priority: "P1",
    badge: "Knowledge Hub · Architecture",
    title: "Software Architecture Knowledge Hub",
    subtitle: "Domain boundaries, modular design, master-data ownership, clean code readability, and architectural decision-making.",
    seoTitle: "Software Architecture Knowledge Hub — Patterns & Case Studies | Sanu Khan",
    seoDescription: "Explore software architecture patterns, case studies, and engineering guides by Sanu Khan covering ERP modularity, SaaS multi-tenancy, and framework design.",
    primaryTopic: "Software architecture knowledge hub",
    searchIntent: "Informational authority",
    audience: "Senior engineers, architects",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Software architecture is what stays expensive to change later: module boundaries, data ownership, authority layers, and integration contracts.",
    problemHeading: "Architecture as complexity management",
    problemBody: "Most architectural decay comes from blurred boundaries — business rules leaking into UI components, shared mutable database tables across modules, and undocumented coupling.",
    approachHeading: "Core architectural patterns",
    approachPoints: [
      "Master-data authority: one module owns canonical records while dependent modules react cleanly.",
      "Explicit authority boundaries: keep identity, permissions, and transaction state on the server.",
      "Readability as an architectural metric: code that requires decoding slows every future change."
    ],
    architectureHeading: "Real-world architecture case studies",
    architecturePoints: [
      "ZaakiyJS compiler-first framework architecture.",
      "AI-Ops Real Estate ERP property-as-master modular architecture.",
      "Airport Commerce decoupled headless storefront + modular plugin backend."
    ],
    deliverablesHeading: "Explore further",
    deliverables: [
      "8 Detailed Engineering Case Studies",
      "ZaakiyJS Design Decisions",
      "Enterprise Software Architecture Service"
    ],
    evidenceLinks: [
      { label: "Your Code Isn't Clean If Someone Has to Decode It", href: "/blog/your-code-isnt-clean-if-someone-has-to-decode-it-4dc8" },
      { label: "ZaakiyJS Architecture", href: "/open-source/zaakiyjs/architecture" },
      { label: "AI-Ops Real Estate ERP", href: "/work/ai-ops-real-estate-erp" }
    ],
    relatedLinks: [
      { label: "Software Architecture Consultant", href: "/software-architecture-consultant" },
      { label: "All Knowledge Hubs", href: "/knowledge" }
    ],
    faqs: []
  },
  {
    slug: "/knowledge/enterprise-integration",
    section: "knowledge",
    priority: "P1",
    badge: "Knowledge Hub · Integrations",
    title: "Enterprise Integration Knowledge Hub",
    subtitle: "Event-driven integration patterns, canonical payloads, delta synchronisation, idempotency, and connecting SAP, PIM, commerce, and M365.",
    seoTitle: "Enterprise Integration Knowledge Hub — Event-Driven APIs | Sanu Khan",
    seoDescription: "Learn enterprise integration patterns from real production systems: canonical contracts, Event Hubs/Kafka/RabbitMQ, delta sync, and idempotency.",
    primaryTopic: "Enterprise integration patterns",
    searchIntent: "Informational / Commercial bridge",
    audience: "Integration engineers, enterprise architects",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Connecting enterprise platforms reliably requires treating network failures, rate limits, duplicate deliveries, and schema drift as normal operating conditions rather than edge cases.",
    problemHeading: "Why point-to-point integrations fail",
    problemBody: "N×M direct integrations couple deployment schedules and amplify transient outages across every connected business system.",
    approachHeading: "Core integration patterns",
    approachPoints: [
      "Canonical domain events decoupling upstream ERPs (SAP/PIM) from downstream storefronts.",
      "Delta sync and list caching to protect third-party API quotas (e.g., Zoho Recruit → SharePoint).",
      "Idempotency keys and external-state verification before retrying uncertain CRM writes."
    ],
    architectureHeading: "Related guides & case studies",
    architecturePoints: [
      "Enterprise API Integration Architecture Guide",
      "Enterprise Retail Integration Platform Case Study",
      "Digital Workplace & Microsoft 365 Case Study"
    ],
    deliverablesHeading: "API engineering tools",
    deliverables: [
      "REST API Client Tool",
      "cURL to JSON Converter",
      "JSON Formatter & Validator"
    ],
    evidenceLinks: [
      { label: "Enterprise API Integration Architecture", href: "/blog/enterprise-api-integration-architecture" },
      { label: "Enterprise Retail Integration", href: "/projects/enterprise-retail-integration" },
      { label: "API Integration Services", href: "/api-integration-services" }
    ],
    relatedLinks: [
      { label: "REST API Client Tool", href: "/tools/api-client-tool" },
      { label: "All Knowledge Hubs", href: "/knowledge" }
    ],
    faqs: []
  },
  {
    slug: "/knowledge/javascript",
    section: "knowledge",
    priority: "P1",
    badge: "Knowledge Hub · JavaScript & TypeScript",
    title: "JavaScript & TypeScript Engineering Hub",
    subtitle: "Deep dives into JavaScript Proxies, fine-grained reactivity, algorithms, Big O complexity, and building a compiler-first framework.",
    seoTitle: "JavaScript & TypeScript Knowledge Hub — Proxies, Signals & DSA | Sanu Khan",
    seoDescription: "Deep JavaScript & TypeScript engineering resources by Sanu Khan: JavaScript Proxy internals, signals, algorithms, Big O, and ZaakiyJS.",
    primaryTopic: "JavaScript engineering knowledge hub",
    searchIntent: "Informational (supports high-impression JS Proxy cluster)",
    audience: "JavaScript & TypeScript developers",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Understanding JavaScript beneath framework abstractions — Proxies, property traps, closures, algorithmic complexity, and compiler-assisted rendering — makes you a dramatically stronger frontend and Node.js engineer.",
    problemHeading: "Going beyond framework syntax",
    problemBody: "Developers use reactivity and array utilities daily without seeing how Proxy traps, signal graphs, or hidden O(n²) loops behave in production.",
    approachHeading: "Core topics covered",
    approachPoints: [
      "JavaScript Proxy traps (`get`, `set`, `has`, `deleteProperty`) and reactive state primitives.",
      "Compiler-first signals vs Proxy-based reactivity vs Virtual DOM diffing.",
      "Practical algorithms: sliding window, custom merge sort, Big O notation, and Project Euler."
    ],
    architectureHeading: "Featured JS/TS reading",
    architecturePoints: [
      "Unmasking JavaScript Proxies (deep guide with traps, examples & reactivity comparison)",
      "Building a JavaScript Framework From Scratch (ZaakiyJS)",
      "JavaScript Algorithms & Big O Practical Guide"
    ],
    deliverablesHeading: "JavaScript developer tools",
    deliverables: [
      "JSON to TypeScript Interface Generator",
      "JSON Formatter Online",
      "JWT Decoder"
    ],
    evidenceLinks: [
      { label: "Unmasking JavaScript Proxies", href: "/blog/unmasking-javascript-proxies-the-secret-agents-of-your-objects-4eac" },
      { label: "Building a JavaScript Framework From Scratch", href: "/blog/building-a-javascript-framework-from-scratch" },
      { label: "JavaScript Algorithms Guide", href: "/blog/javascript-algorithms" }
    ],
    relatedLinks: [
      { label: "ZaakiyJS Open-Source Hub", href: "/open-source/zaakiyjs" },
      { label: "JSON to TypeScript Tool", href: "/tools/json-to-typescript" },
      { label: "All Knowledge Hubs", href: "/knowledge" }
    ],
    faqs: []
  },
  {
    slug: "/knowledge/artificial-intelligence",
    section: "knowledge",
    priority: "P1",
    badge: "Knowledge Hub · AI Engineering",
    title: "AI, RAG & Operational Intelligence Hub",
    subtitle: "Engineering grounded RAG pipelines, reliable agentic workflows, human-in-the-loop governance, and operational intelligence systems.",
    seoTitle: "AI Engineering, Production RAG & Agentic Workflows Hub | Sanu Khan",
    seoDescription: "Engineering-first resources on production RAG, hybrid retrieval with pgvector, reliable AI agent workflows, and operational intelligence by Sanu Khan.",
    primaryTopic: "AI engineering & production RAG",
    searchIntent: "Informational & commercial bridge",
    audience: "AI engineers, architects, CTOs",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Enterprise AI succeeds when treated as distributed systems engineering: grounded retrieval, strict tenant permissions, deterministic policy checks, and verifiable execution.",
    problemHeading: "Bridging AI demos and production reliability",
    problemBody: "Prompt engineering alone cannot fix stale embeddings, missing keyword recall, cross-tenant leakage, or unverified tool execution.",
    approachHeading: "Core AI engineering themes",
    approachPoints: [
      "Hybrid retrieval (pgvector + keyword/metadata) over naive vector-only search.",
      "Separating read-only grounded answers from policy-gated business transactions.",
      "Operational intelligence: correlating live business events into contextual, human-approved decisions."
    ],
    architectureHeading: "Featured AI articles & case studies",
    architecturePoints: [
      "Production-Ready RAG Architecture Guide",
      "25 Million Records Later: Why Your RAG Pipeline Still Isn't Production-Ready",
      "Automation in 2026: AI Agents Are Easy. Reliable Workflows Aren't.",
      "Operational Intelligence: The Missing Nervous System of Modern Business"
    ],
    deliverablesHeading: "Related services & projects",
    deliverables: [
      "ZaakiyVerse Operational Intelligence R&D",
      "Hybrid RAG & n8n Agentic Platform",
      "Agentic Business Service Assistant"
    ],
    evidenceLinks: [
      { label: "Production-Ready RAG Architecture", href: "/blog/production-ready-rag-architecture" },
      { label: "Hybrid RAG Platform Case Study", href: "/work/hybrid-rag-agentic-platform" },
      { label: "ZaakiyVerse Case Study", href: "/projects/zaakiy-v3rse" }
    ],
    relatedLinks: [
      { label: "RAG Development Service", href: "/services/rag-development" },
      { label: "AI Agent Development Service", href: "/services/ai-agent-development" },
      { label: "All Knowledge Hubs", href: "/knowledge" }
    ],
    faqs: []
  },
  {
    slug: "/knowledge/backend-engineering",
    section: "knowledge",
    priority: "P1",
    badge: "Knowledge Hub · Backend",
    title: "Backend Engineering Knowledge Hub",
    subtitle: "API design, database engineering (PostgreSQL, DuckDB, Cosmos DB), security, and production reliability.",
    seoTitle: "Backend Engineering Knowledge Hub — APIs, Databases & Reliability | Sanu Khan",
    seoDescription: "Backend engineering resources by Sanu Khan covering Node.js API best practices, DuckDB vs SQLite, SQL vs NoSQL, security, and scaling.",
    primaryTopic: "Backend engineering knowledge hub",
    searchIntent: "Informational authority",
    audience: "Backend developers, platform engineers",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    summary: "Backend engineering is where data integrity, API clarity, security boundaries, and predictable latency come together.",
    problemHeading: "Key backend trade-offs",
    problemBody: "Choosing the right database engine, structuring clean API contracts, and designing safe retry/idempotency semantics determine whether a backend ages gracefully.",
    approachHeading: "Topics in this hub",
    approachPoints: [
      "Contract-first Node.js/TypeScript API design, validation, and observability.",
      "Analytical vs transactional storage: DuckDB vs SQLite, SQL vs NoSQL.",
      "Security-first backend boundaries and input/URL validation."
    ],
    architectureHeading: "Featured backend reading",
    architecturePoints: [
      "Node.js API Best Practices",
      "DuckDB: The SQLite of Analytics You Didn't Know You Needed",
      "How to Choose Between SQL, NoSQL, and Everything in Between"
    ],
    deliverablesHeading: "Backend tools",
    deliverables: [
      "REST API Client Tool",
      "cURL to JSON Converter",
      "JWT Decoder & Base64 Encoder"
    ],
    evidenceLinks: [
      { label: "Node.js API Best Practices", href: "/blog/nodejs-api-best-practices" },
      { label: "DuckDB: The SQLite of Analytics", href: "/blog/duckdb-the-sqlite-of-analytics-you-didnt-know-you-needed-579m" },
      { label: "Backend Architect Dubai", href: "/backend-architect-dubai" }
    ],
    relatedLinks: [
      { label: "Node.js Developer UAE", href: "/nodejs-developer-uae" },
      { label: "All Knowledge Hubs", href: "/knowledge" }
    ],
    faqs: []
  }
];
const PERSON = {
  location: { en: "Dubai, United Arab Emirates" },
  email: "hello@sanukhan.dev",
  phoneDisplay: "+971 563 860 850",
  whatsappUrl: "https://wa.me/971563860850",
  philosophy: {
    en: "Build for change. Design for people. Keep the system understandable."
  },
  education: {
    degree: {
      en: "Bachelor of Technology — Computer Science and Engineering"
    },
    institution: {
      en: "Kerala University, India — 2015"
    }
  }
};
const COLLABORATION_AREAS = [
  { en: "Solution architecture and technical consulting", ar: "هندسة الحلول والاستشارات التقنية" },
  { en: "Enterprise integrations (SAP, PIM, commerce, M365)", ar: "تكامل الأنظمة المؤسسية (SAP و PIM والتجارة و Microsoft 365)" },
  { en: "SaaS product architecture and multi-tenant design", ar: "هندسة منتجات SaaS والأنظمة متعددة المستأجرين" },
  { en: "AI systems, hybrid RAG and intelligent automation", ar: "أنظمة الذكاء الاصطناعي والاسترجاع الهجين والأتمتة الذكية" },
  { en: "Cloud-native platform engineering (Azure, AWS, GCP)", ar: "هندسة المنصات السحابية (Azure و AWS و GCP)" },
  { en: "Digital transformation and modernisation", ar: "التحول الرقمي وتحديث الأنظمة" },
  { en: "Architecture and performance reviews", ar: "مراجعات المعمارية وتحسين الأداء" },
  { en: "Technical research and open-source collaboration", ar: "البحث التقني والتعاون في المصادر المفتوحة" }
];
const EXPERTISE_PILLARS = [
  {
    id: "solution-architecture",
    iconKey: "architecture",
    featured: true,
    title: { en: "Solution Architecture", ar: "هندسة الحلول" },
    description: {
      en: "I turn complex business requirements into software architectures that are scalable, maintainable and practical to operate.",
      ar: "أحوّل متطلبات الأعمال المعقدة إلى معماريات برمجية قابلة للتوسع وسهلة الصيانة وعملية في التشغيل."
    }
  },
  {
    id: "ai-operational-intelligence",
    iconKey: "ai",
    title: { en: "AI & Operational Intelligence", ar: "الذكاء الاصطناعي والذكاء التشغيلي" },
    description: {
      en: "I explore how AI agents, contextual data and workflow intelligence can help organisations understand and improve their operations.",
      ar: "أستكشف كيف يمكن لوكلاء الذكاء الاصطناعي والبيانات السياقية وذكاء سير العمل مساعدة المؤسسات على فهم عملياتها وتحسينها."
    }
  },
  {
    id: "enterprise-integrations",
    iconKey: "integration",
    title: { en: "Enterprise Integrations", ar: "تكامل الأنظمة المؤسسية" },
    description: {
      en: "I connect ERP, PIM, commerce, CRM and operational platforms through reliable APIs, events and integration services.",
      ar: "أربط أنظمة ERP و PIM والتجارة الإلكترونية و CRM والمنصات التشغيلية عبر واجهات API وأحداث موثوقة."
    }
  },
  {
    id: "cloud-platform-engineering",
    iconKey: "cloud",
    title: { en: "Cloud & Platform Engineering", ar: "هندسة السحابة والمنصات" },
    description: {
      en: "I design cloud-native systems using distributed architectures, containers, messaging and modern deployment pipelines.",
      ar: "أصمّم أنظمة سحابية أصلية باستخدام المعماريات الموزعة والحاويات والرسائل وخطوط النشر الحديثة."
    }
  },
  {
    id: "fullstack-product-engineering",
    iconKey: "fullstack",
    title: { en: "Full-Stack Product Engineering", ar: "هندسة المنتجات المتكاملة" },
    description: {
      en: "I build end-to-end digital products, from interfaces and APIs to infrastructure and production workflows.",
      ar: "أبني منتجات رقمية متكاملة، بدءاً من الواجهات وواجهات البرمجة وصولاً إلى البنية التحتية وتدفقات الإنتاج."
    }
  },
  {
    id: "open-source-research",
    iconKey: "opensource",
    title: { en: "Open Source & Research", ar: "المصادر المفتوحة والبحث" },
    description: {
      en: "I experiment with programming frameworks, developer tooling, AI systems and better approaches to software engineering.",
      ar: "أجري أبحاثاً وتجارب في أطر العمل وأدوات المطورين وأنظمة الذكاء الاصطناعي وأساليب هندسة برمجيات أفضل."
    }
  }
];
const SKILL_GROUPS = [
  {
    id: "languages",
    title: { en: "Languages", ar: "لغات البرمجة" },
    items: ["JavaScript", "TypeScript", "Python", "Java", "PHP"]
  },
  {
    id: "frontend",
    title: { en: "Frontend", ar: "الواجهات الأمامية" },
    items: ["ZaakiyJS", "React", "Next.js", "Angular", "HTML & CSS"]
  },
  {
    id: "backend",
    title: { en: "Backend", ar: "الخدمات الخلفية" },
    items: ["Node.js", "NestJS", "Spring Boot", "Django", "Laravel", "LoopBack", "API Engineering"]
  },
  {
    id: "cloud",
    title: { en: "Cloud", ar: "الحوسبة السحابية" },
    items: ["Microsoft Azure", "AWS", "Google Cloud", "Serverless", "Cloud-Native Architecture"]
  },
  {
    id: "architecture",
    title: { en: "Architecture", ar: "المعمارية" },
    items: ["Microservices", "Event-Driven Systems", "Distributed Systems", "Multi-Tenant SaaS", "API Gateways", "Enterprise Integrations"]
  },
  {
    id: "messaging",
    title: { en: "Messaging", ar: "أنظمة الرسائل والأحداث" },
    items: ["Kafka", "RabbitMQ", "Azure Event Hubs"]
  },
  {
    id: "databases",
    title: { en: "Databases", ar: "قواعد البيانات" },
    items: ["PostgreSQL", "MongoDB", "Cosmos DB", "MySQL", "Microsoft SQL Server", "DynamoDB"]
  },
  {
    id: "ai-automation",
    title: { en: "AI & Automation", ar: "الذكاء الاصطناعي والأتمتة" },
    items: ["Agentic AI", "RAG", "Hybrid Retrieval", "n8n", "Operational Intelligence", "Workflow Orchestration"]
  },
  {
    id: "devops",
    title: { en: "DevOps", ar: "التشغيل والنشر (DevOps)" },
    items: ["Docker", "Kubernetes", "GitHub Actions", "Azure DevOps", "CI/CD", "Observability"]
  },
  {
    id: "enterprise-platforms",
    title: { en: "Enterprise Platforms", ar: "المنصات المؤسسية" },
    items: ["SAP", "Shopify", "Kibo", "WordPress", "WooCommerce", "SharePoint", "SPFx", "Microsoft Graph", "Power Platform"]
  }
];
const DEVELOPER_TOOLS = [
  {
    slug: "json-formatter-online",
    name: "JSON Formatter & Validator",
    shortDescription: "Format, validate, and minify JSON payloads locally in your browser with zero server transmission.",
    seoTitle: "JSON Formatter & Validator Online — Private Client-Side Tool | Sanu Khan",
    seoDescription: "Free privacy-first JSON formatter, validator, and minifier. Runs 100% in your browser with copy, download, and instant syntax diagnostics.",
    category: "JSON & Data",
    priority: "P0",
    sampleInput: `{"service":"retail-sync","event":"inventory.updated","sku":"SKU-4821","stock":142,"channels":["shopify","kibo"],"idempotencyKey":"evt_90218a"}`,
    privacyNote: "Runs 100% locally in your browser. Your JSON payload is never uploaded or logged.",
    relatedLinks: [
      { label: "JSON to TypeScript Generator", href: "/tools/json-to-typescript" },
      { label: "REST API Client Tool", href: "/tools/api-client-tool" },
      { label: "Node.js API Best Practices", href: "/blog/nodejs-api-best-practices" }
    ]
  },
  {
    slug: "api-client-tool",
    name: "REST API Client Tool",
    shortDescription: "Send HTTP GET, POST, PUT, PATCH, and DELETE requests with custom headers and JSON bodies directly from your browser.",
    seoTitle: "REST API Client Online — Lightweight Browser HTTP Tester | Sanu Khan",
    seoDescription: "Test REST and JSON APIs directly from your browser with custom headers, request bodies, status codes, and response latency measurement.",
    category: "API Engineering",
    priority: "P0",
    sampleInput: "https://dev.to/api/articles?username=sanukhandev&per_page=3",
    privacyNote: "Requests are sent directly from your browser to the target endpoint (subject to target CORS policy). No proxy server stores your requests.",
    relatedLinks: [
      { label: "cURL to JSON Converter", href: "/tools/curl-to-json-converter" },
      { label: "API Integration Services", href: "/api-integration-services" },
      { label: "Enterprise API Integration Guide", href: "/blog/enterprise-api-integration-architecture" }
    ]
  },
  {
    slug: "curl-to-json-converter",
    name: "cURL to JSON Converter",
    shortDescription: "Parse cURL commands into structured JSON request specifications (method, URL, headers, and body).",
    seoTitle: "cURL to JSON Converter Online — Parse HTTP Commands | Sanu Khan",
    seoDescription: "Convert cURL commands into clean JSON request configurations with extracted HTTP method, URL, headers, and parsed JSON body.",
    category: "API Engineering",
    priority: "P0",
    sampleInput: `curl -X POST "https://api.example.com/v1/orders" -H "Content-Type: application/json" -H "X-Idempotency-Key: ord_12345" -d '{"orderId":"ORD-991","currency":"AED","total":450}'`,
    privacyNote: "Parsed 100% locally in your browser. Do not paste live production secrets into any shared workstation.",
    relatedLinks: [
      { label: "REST API Client Tool", href: "/tools/api-client-tool" },
      { label: "JSON Formatter Online", href: "/tools/json-formatter-online" },
      { label: "Enterprise Integration Hub", href: "/knowledge/enterprise-integration" }
    ]
  },
  {
    slug: "json-to-typescript",
    name: "JSON to TypeScript Interface Generator",
    shortDescription: "Infer clean, strict TypeScript interfaces from any JSON API response payload.",
    seoTitle: "JSON to TypeScript Interface Generator Online | Sanu Khan",
    seoDescription: "Generate strict TypeScript interfaces from nested JSON objects and arrays instantly in your browser.",
    category: "TypeScript & JSON",
    priority: "P1",
    sampleInput: `{"id":101,"name":"ZaakiyJS","stable":false,"tags":["compiler","signals","dom"],"meta":{"author":"Sanu Khan","location":"Dubai"}}`,
    privacyNote: "Processed 100% locally in your browser. Nothing leaves your machine.",
    relatedLinks: [
      { label: "JSON Formatter Online", href: "/tools/json-formatter-online" },
      { label: "JavaScript & TypeScript Hub", href: "/knowledge/javascript" },
      { label: "ZaakiyJS Framework", href: "/open-source/zaakiyjs" }
    ]
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder (Client-Side)",
    shortDescription: "Decode JSON Web Token headers, claims, and expiration timestamps locally without sending tokens over the network.",
    seoTitle: "JWT Decoder Online — Private Client-Side Token Inspector | Sanu Khan",
    seoDescription: "Inspect JWT headers, payload claims, and expiration status 100% locally in your browser. Never transmits tokens to any server.",
    category: "Security & Auth",
    priority: "P1",
    sampleInput: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzEyMyIsIm5hbWUiOiJTYW51IEtoYW4iLCJyb2xlIjoiYXJjaGl0ZWN0IiwiaWF0IjoxNzYxMDAwMDAwLCJleHAiOjE5MDAwMDAwMDB9.signature_placeholder",
    privacyNote: "Decoded 100% locally in memory. Signature verification requires your server secret/public key and is intentionally not performed here.",
    relatedLinks: [
      { label: "Base64 Encoder / Decoder", href: "/tools/base64-encoder-decoder" },
      { label: "Backend Engineering Hub", href: "/knowledge/backend-engineering" }
    ]
  },
  {
    slug: "base64-encoder-decoder",
    name: "Base64 Encoder & Decoder",
    shortDescription: "Encode UTF-8 text to Base64 or decode Base64 strings back to readable UTF-8 locally.",
    seoTitle: "Base64 Encoder & Decoder Online — UTF-8 Safe | Sanu Khan",
    seoDescription: "Fast, UTF-8 safe Base64 encoder and decoder running completely client-side in your browser.",
    category: "Encoding",
    priority: "P1",
    sampleInput: "Build for change. Design for people. Keep the system understandable.",
    privacyNote: "Processed 100% locally in your browser.",
    relatedLinks: [
      { label: "URL Encoder & Decoder", href: "/tools/url-encoder-decoder" },
      { label: "JWT Decoder", href: "/tools/jwt-decoder" }
    ]
  },
  {
    slug: "url-encoder-decoder",
    name: "URL Encoder & Decoder",
    shortDescription: "Safely percent-encode query parameters and URLs or decode encoded URI strings.",
    seoTitle: "URL Encoder & Decoder Online — Percent Encoding Tool | Sanu Khan",
    seoDescription: "Encode and decode URLs and query string components locally in your browser with instant validation.",
    category: "Encoding",
    priority: "P1",
    sampleInput: "https://www.sanukhan.dev/search?q=enterprise api integration&city=Dubai, UAE",
    privacyNote: "Processed 100% locally in your browser.",
    relatedLinks: [
      { label: "Base64 Encoder / Decoder", href: "/tools/base64-encoder-decoder" },
      { label: "REST API Client Tool", href: "/tools/api-client-tool" }
    ]
  },
  {
    slug: "slo-error-budget-calculator",
    name: "SLO & Error Budget Calculator",
    shortDescription: "Calculate allowed downtime and error budgets across daily, weekly, monthly, quarterly, and annual windows for any availability SLO.",
    seoTitle: "SLO & Error Budget Calculator — Availability Downtime Tool | Sanu Khan",
    seoDescription: "Calculate exact allowed downtime per day, week, month, quarter, and year for 99%, 99.9%, 99.95%, or 99.99% availability SLOs.",
    category: "SRE & Architecture",
    priority: "P1",
    sampleInput: "99.9",
    privacyNote: "Pure client-side reliability math. Zero tracking of your inputs.",
    relatedLinks: [
      { label: "System Design Knowledge Hub", href: "/knowledge/system-design" },
      { label: "Cloud Architecture Services", href: "/services/cloud-architecture" },
      { label: "System Design Consulting", href: "/services/system-design-consulting" }
    ]
  }
];
const STOPWORDS = /* @__PURE__ */ new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "to",
  "of",
  "in",
  "for",
  "on",
  "with",
  "at",
  "by",
  "from",
  "as",
  "it",
  "this",
  "that",
  "and",
  "or",
  "but",
  "not",
  "you",
  "your",
  "i",
  "me",
  "my",
  "we",
  "our",
  "can",
  "do",
  "does",
  "did",
  "how",
  "what",
  "who",
  "where",
  "when",
  "why",
  "about",
  "tell",
  "me"
]);
const CONCEPT_EXPANSIONS = {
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
function tokenize(text) {
  const raw = text.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff+#.-]+/g, " ").split(/\s+/).filter((w) => w.length > 1 && !STOPWORDS.has(w));
  return raw;
}
function expandQueryTokens(tokens) {
  const expanded = new Set(tokens);
  for (const t of tokens) {
    const synonyms = CONCEPT_EXPANSIONS[t];
    if (synonyms) {
      for (const s of synonyms) expanded.add(s);
    }
  }
  return [...expanded];
}
function toTrigrams(text) {
  const normalized = ` ${text.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g, " ").trim()} `;
  const map = /* @__PURE__ */ new Map();
  for (let i = 0; i < normalized.length - 2; i += 1) {
    const tri = normalized.slice(i, i + 3);
    map.set(tri, (map.get(tri) ?? 0) + 1);
  }
  return map;
}
function cosineSimilarity(a, b) {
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
function buildKnowledgeCorpus() {
  const chunks = [];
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
  chunks.push({
    id: "skills-overview",
    title: "Technical Expertise & Stack",
    route: "/about",
    category: "Skills",
    text: `${EXPERTISE_PILLARS.map((p) => `${p.title.en}: ${p.description.en}`).join(" ")} Technologies: ${SKILL_GROUPS.map((g) => `${g.title.en} (${g.items.join(", ")})`).join("; ")}.`,
    keywords: SKILL_GROUPS.flatMap((g) => g.items.map((i) => i.toLowerCase()))
  });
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
  for (let i = 0; i < FAQ_ITEMS.length; i += 1) {
    const item = FAQ_ITEMS[i];
    chunks.push({
      id: `faq-${i}`,
      title: item.q,
      route: "/faq",
      category: "FAQ",
      text: `Q: ${item.q} A: ${item.a}`,
      keywords: tokenize(item.q)
    });
  }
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
let cachedIndex = null;
function getIndex() {
  if (cachedIndex) return cachedIndex;
  const chunks = buildKnowledgeCorpus();
  const docs = chunks.map((chunk) => {
    const tokens = tokenize(`${chunk.title} ${chunk.text} ${chunk.keywords.join(" ")}`);
    const titleTokens = new Set(tokenize(`${chunk.title} ${chunk.keywords.join(" ")}`));
    const tf = /* @__PURE__ */ new Map();
    for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
    const trigrams = toTrigrams(`${chunk.title} ${chunk.text.slice(0, 320)}`);
    return { chunk, tokens, titleTokens, tf, trigrams };
  });
  const df = /* @__PURE__ */ new Map();
  let totalLen = 0;
  for (const doc of docs) {
    totalLen += doc.tokens.length;
    for (const term of doc.tf.keys()) {
      df.set(term, (df.get(term) ?? 0) + 1);
    }
  }
  const N = docs.length;
  const idf = /* @__PURE__ */ new Map();
  for (const [term, count] of df.entries()) {
    idf.set(term, Math.log((N - count + 0.5) / (count + 0.5) + 1));
  }
  cachedIndex = { docs, idf, avgDocLen: totalLen / Math.max(1, N) };
  return cachedIndex;
}
function hybridRetrieve(query, topK = 5) {
  const trimmed = query.trim();
  if (!trimmed) return [];
  const { docs, idf, avgDocLen } = getIndex();
  const baseTokens = tokenize(trimmed);
  const expandedTokens = expandQueryTokens(baseTokens);
  const queryTrigrams = toTrigrams(`${trimmed} ${expandedTokens.join(" ")}`);
  const k1 = 1.5;
  const b = 0.75;
  const scored = docs.map((doc) => {
    let bm25 = 0;
    const dl = doc.tokens.length || 1;
    for (const term of expandedTokens) {
      const freq = doc.tf.get(term) ?? 0;
      if (freq === 0) continue;
      const termIdf = idf.get(term) ?? 0.5;
      const weight = baseTokens.includes(term) ? 1 : 0.45;
      const titleBoost = doc.titleTokens.has(term) ? 1.8 : 1;
      const num = freq * (k1 + 1);
      const den = freq + k1 * (1 - b + b * (dl / avgDocLen));
      bm25 += weight * titleBoost * termIdf * (num / den);
    }
    const semantic = cosineSimilarity(queryTrigrams, doc.trigrams);
    return { chunk: doc.chunk, bm25, semantic };
  });
  const byBm25 = [...scored].sort((a, b2) => b2.bm25 - a.bm25);
  const bySemantic = [...scored].sort((a, b2) => b2.semantic - a.semantic);
  const bm25Rank = /* @__PURE__ */ new Map();
  byBm25.forEach((item, idx) => bm25Rank.set(item.chunk.id, idx + 1));
  const semRank = /* @__PURE__ */ new Map();
  bySemantic.forEach((item, idx) => semRank.set(item.chunk.id, idx + 1));
  const RRF_K = 60;
  const fused = scored.map((item) => {
    const rBm25 = bm25Rank.get(item.chunk.id) ?? 999;
    const rSem = semRank.get(item.chunk.id) ?? 999;
    const rrf = (item.bm25 > 0 ? 1 / (RRF_K + rBm25) : 0) * 1.2 + (item.semantic > 0.04 ? 1 / (RRF_K + rSem) : 0);
    return {
      chunk: item.chunk,
      score: rrf,
      bm25Score: item.bm25,
      semanticScore: item.semantic
    };
  }).filter((h) => h.score > 0).sort((a, b2) => b2.score - a.score);
  return fused.slice(0, topK);
}
function buildGroundedFallbackReply(query, hits, locale) {
  if (hits.length === 0) {
    return locale === "ar" ? "لا أملك تفاصيل موثّقة حول هذا الموضوع في الموقع حالياً. يمكنك سؤالي عن خبرة سانو خان، أو ZaakiyJS، أو تكاملات الأنظمة المؤسسية، أو التواصل مباشرة عبر hello@sanukhan.dev." : "I don't have verified details on that specific topic in the portfolio. Feel free to ask about Sanu's experience, ZaakiyJS, enterprise integrations, AI/RAG work, or reach out directly at hello@sanukhan.dev.";
  }
  const primary = hits[0].chunk;
  const secondary = hits[1]?.chunk;
  const excerpt = primary.text.length > 290 ? `${primary.text.slice(0, 287).trim()}...` : primary.text;
  if (locale === "ar") {
    return `${primary.title}: ${excerpt}${secondary ? ` كما يمكنك استكشاف "${secondary.title}" لمزيد من التفاصيل.` : ""}`;
  }
  return `${excerpt}${secondary && secondary.route !== primary.route ? ` You can also check out ${secondary.title} for more context.` : ""}`;
}
export {
  buildGroundedFallbackReply,
  hybridRetrieve
};
