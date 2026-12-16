import type { ExpertisePillar, SkillGroup } from "./types";

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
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

export const SKILL_GROUPS: SkillGroup[] = [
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
