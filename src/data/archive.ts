import type { ArchiveCategory } from "./types";

export const PROJECT_ARCHIVE: ArchiveCategory[] = [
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
