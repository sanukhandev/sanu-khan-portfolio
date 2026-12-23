export interface AuthorityPageData {
  slug: string;
  section: "positioning" | "service" | "industry" | "knowledge" | "open-source";
  priority: "P0" | "P1";
  badge: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  primaryTopic: string;
  searchIntent: string;
  audience: string;
  publishedAt: string;
  updatedAt: string;
  summary: string;
  problemHeading: string;
  problemBody: string;
  approachHeading: string;
  approachPoints: string[];
  architectureHeading: string;
  architecturePoints: string[];
  deliverablesHeading: string;
  deliverables: string[];
  evidenceLinks: { label: string; href: string }[];
  relatedLinks: { label: string; href: string }[];
  faqs: { q: string; a: string }[];
}

export const FAQ_ITEMS: { q: string; a: string }[] = [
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

export const AUTHORITY_PAGES: AuthorityPageData[] = [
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

export function getAuthorityPageBySlug(pathname: string): AuthorityPageData | undefined {
  return AUTHORITY_PAGES.find((p) => p.slug === pathname);
}

export function getAuthorityPagesBySection(section: AuthorityPageData["section"]): AuthorityPageData[] {
  return AUTHORITY_PAGES.filter((p) => p.section === section);
}
