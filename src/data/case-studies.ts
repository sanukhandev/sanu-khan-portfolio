import type { CaseStudy } from "./types";

export const CASE_STUDIES: CaseStudy[] = [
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

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
