import { CASE_STUDIES } from "./case-studies";
import type { CaseStudy } from "./types";

/**
 * Preserved legacy `/projects/:slug` case studies that complement the 8 featured `/work/:slug` case studies.
 * Ensures every legacy indexed project URL renders a rich, authentic architectural case study (no 404s, no thin redirects).
 */
export const LEGACY_EXTRA_CASE_STUDIES: CaseStudy[] = [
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

/** Maps legacy `/projects/:slug` paths to their corresponding CaseStudy record. */
export const LEGACY_PROJECT_SLUG_MAP: Record<string, string> = {
  "enterprise-retail-integration": "enterprise-retail-integration",
  "real-estate-erp-architecture": "ai-ops-real-estate-erp",
  "zaakiy-v3rse": "zaakiyverse",
  "airline-retailing-aggregation": "airline-retailing-aggregation",
  "automotive-omnichannel-platform": "automotive-omnichannel-platform",
  "garage-management-and-diagnostics": "garage-management-and-diagnostics",
  "headless-healthcare-digital-experience": "headless-healthcare-digital-experience"
};

export function getProjectByAnySlug(slug: string): CaseStudy | undefined {
  const mappedSlug = LEGACY_PROJECT_SLUG_MAP[slug] ?? slug;
  return (
    CASE_STUDIES.find((c) => c.slug === mappedSlug) ??
    LEGACY_EXTRA_CASE_STUDIES.find((c) => c.slug === mappedSlug)
  );
}
