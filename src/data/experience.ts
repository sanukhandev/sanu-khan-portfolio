import type { ExperienceEntry } from "./types";

export const EXPERIENCE: ExperienceEntry[] = [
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
