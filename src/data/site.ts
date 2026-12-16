import type { LocalizedText, SocialLink } from "./types";

export const SITE_URL = "https://www.sanukhan.dev";

export const PERSON = {
  name: { en: "Sanu Khan", ar: "سانو خان" } as LocalizedText,
  brandMark: "Sanu Khan",
  location: { en: "Dubai, United Arab Emirates", ar: "دبي، الإمارات العربية المتحدة" } as LocalizedText,
  email: "hello@sanukhan.dev",
  phoneDisplay: "+971 563 860 850",
  phoneHref: "tel:+971563860850",
  whatsappUrl: "https://wa.me/971563860850",
  resumePath: "/Sanu-Khan-Resume.pdf",
  philosophy: {
    en: "Build for change. Design for people. Keep the system understandable.",
    ar: "ابنِ للتغيير. صمّم للناس. وحافظ على النظام مفهوماً."
  } as LocalizedText,
  education: {
    degree: {
      en: "Bachelor of Technology — Computer Science and Engineering",
      ar: "بكالوريوس التكنولوجيا — علوم وهندسة الحاسوب"
    } as LocalizedText,
    institution: {
      en: "Kerala University, India — 2015",
      ar: "جامعة كيرالا، الهند — 2015"
    } as LocalizedText
  }
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "github", label: "GitHub", url: "https://github.com/sanukhandev" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/sanu-khan-dev/" },
  { id: "dev", label: "DEV Community", url: "https://dev.to/sanukhandev" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/t_r_i_x_t_r/" }
];

export const HIGHLIGHTS: { value: LocalizedText; label: LocalizedText }[] = [
  {
    value: { en: "13+", ar: "+13" },
    label: { en: "Years of experience", ar: "عاماً من الخبرة الهندسية" }
  },
  {
    value: { en: "100+", ar: "+100" },
    label: { en: "Software solutions delivered", ar: "حل برمجي تم تسليمه" }
  },
  {
    value: { en: "ZaakiyJS", ar: "ZaakiyJS" },
    label: { en: "Creator of ZaakiyJS & ZaakiyVerse", ar: "مبتكر ZaakiyJS و ZaakiyVerse" }
  },
  {
    value: { en: "Dubai, UAE", ar: "دبي، الإمارات" },
    label: { en: "Enterprise & open-source engineering", ar: "هندسة المؤسسات والمصادر المفتوحة" }
  }
];

export const COLLABORATION_AREAS: LocalizedText[] = [
  { en: "Solution architecture and technical consulting", ar: "هندسة الحلول والاستشارات التقنية" },
  { en: "Enterprise integrations (SAP, PIM, commerce, M365)", ar: "تكامل الأنظمة المؤسسية (SAP و PIM والتجارة و Microsoft 365)" },
  { en: "SaaS product architecture and multi-tenant design", ar: "هندسة منتجات SaaS والأنظمة متعددة المستأجرين" },
  { en: "AI systems, hybrid RAG and intelligent automation", ar: "أنظمة الذكاء الاصطناعي والاسترجاع الهجين والأتمتة الذكية" },
  { en: "Cloud-native platform engineering (Azure, AWS, GCP)", ar: "هندسة المنصات السحابية (Azure و AWS و GCP)" },
  { en: "Digital transformation and modernisation", ar: "التحول الرقمي وتحديث الأنظمة" },
  { en: "Architecture and performance reviews", ar: "مراجعات المعمارية وتحسين الأداء" },
  { en: "Technical research and open-source collaboration", ar: "البحث التقني والتعاون في المصادر المفتوحة" }
];
