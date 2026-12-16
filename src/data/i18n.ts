import type { Locale, ProjectStatus } from "./types";

export const STATUS_LABELS: Record<ProjectStatus, { en: string; ar: string }> = {
  Delivered: { en: "Delivered", ar: "تم التسليم" },
  "In development": { en: "In development", ar: "قيد التطوير" },
  "Research & Development": { en: "Research & Development", ar: "بحث وتطوير" },
  "Open source": { en: "Open source", ar: "مفتوح المصدر" },
  "Architecture concept": { en: "Architecture concept", ar: "مفهوم معماري" },
  "Technical experiment": { en: "Technical experiment", ar: "تجربة تقنية" }
};

export const UI_COPY = {
  en: {
    skipToContent: "Skip to main content",
    nav: {
      home: "Home",
      about: "About",
      work: "Work",
      writing: "Writing",
      contact: "Contact",
      resume: "Resume",
      switchLang: "العربية",
      switchLangAria: "Switch language to Arabic",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu"
    },
    hero: {
      greeting: "Hello, I'm",
      name: "Sanu Khan.",
      line1Bold: "I build systems.",
      line2Outlined: "That make sense.",
      role: "Tech Lead, Solution Architect and Open-Source Creator based in Dubai, UAE.",
      bio1: "I design scalable software, connect complex enterprise systems and explore how AI can make technology more useful, intelligent and human.",
      bio2: "From enterprise platforms to my own JavaScript framework, I enjoy building things that solve real problems.",
      primaryCta: "Explore my work",
      secondaryCta: "Let's talk",
      illustrationAlt: "Monochrome illustration of an engineer working at a laptop"
    },
    sections: {
      whatIDoRegular: "What I",
      whatIDoBold: "Do",
      experienceRegular: "My",
      experienceBold: "Experience",
      viewFullJourney: "View complete professional journey",
      aboutRegular: "About",
      aboutBold: "Me",
      readMoreAbout: "More about my story & skills",
      featuredRegular: "Featured",
      featuredBold: "Case Studies",
      viewAllWork: "Explore all 8 case studies & project archive",
      readCaseStudy: "Read case study",
      writingRegular: "Notes from",
      writingBold: "the field.",
      writingIntro:
        "I write about software architecture, system design, operational intelligence and the small engineering lessons that make a big difference over time.",
      viewAllWriting: "Read all articles",
      readOnDev: "Read on DEV",
      openSourceRegular: "Open",
      openSourceBold: "Source",
      openSourceIntro:
        "A curated selection of public repositories — from ZaakiyJS to operational AI experiments.",
      viewOnGithub: "View on GitHub",
      viewDocs: "Documentation",
      collabRegular: "Building something",
      collabBold: "interesting?",
      collabIntro:
        "I enjoy working with people who are solving meaningful problems, whether that involves designing a new platform, improving an existing system or exploring what emerging technology can do.",
      educationHeading: "Education",
      philosophyHeading: "Engineering Philosophy",
      skillsRegular: "Technical",
      skillsBold: "Expertise",
      archiveRegular: "Project",
      archiveBold: "Archive",
      archiveIntro:
        "A broader look across 13+ years of enterprise systems, aviation, automotive, ERP, digital workplace and independent engineering experiments.",
      allCategories: "All",
      allTags: "All topics",
      minRead: "min read",
      updatedLabel: "Updated",
      parallelActivity: "Parallel activity",
      articleLangBadge: "English · DEV Community"
    },
    aboutPage: {
      title: "About Me",
      subtitle: "Technology lead, solution architect, and builder of understandable systems.",
      paragraphs: [
        "I'm Sanu Khan, a technology lead and solution architect based in Dubai, UAE.",
        "I've spent more than a decade building software across different industries, from retail and aviation to real estate, automotive and enterprise operations.",
        "What interests me most is not just writing code, but understanding how things work, identifying where systems become unnecessarily complicated and finding better ways to solve those problems.",
        "My work brings together software architecture, cloud engineering, enterprise integrations, automation and artificial intelligence.",
        "Over the years, I've worked on event-driven commerce platforms, distributed microservices, multi-tenant SaaS products, enterprise integrations and business-critical applications.",
        "Outside my professional work, I spend time researching operational intelligence, experimenting with agentic AI systems, writing technical articles and developing open-source technology.",
        "That curiosity led me to create ZaakiyJS, a JavaScript framework focused on reactive applications and efficient rendering, and ZaakiyVerse, an exploration into intelligent business operations.",
        "I believe good engineering should make complicated things easier to understand, not harder.",
        "I'm always interested in conversations around technology, architecture, research and building something meaningful."
      ]
    },
    caseStudy: {
      backToWork: "Back to all work",
      overview: "Project Overview",
      problem: "Business Problem",
      role: "My Role & Contribution",
      requirements: "Core Requirements",
      architecture: "Solution Architecture",
      approach: "Technical Approach",
      decisions: "Key Engineering Decisions",
      challenges: "Challenges & Trade-offs",
      stack: "Technology Stack",
      outcomes: "Verified Outcomes",
      status: "Current Status",
      links: "Public Links",
      relatedArticles: "Related Technical Writing",
      nextCaseStudy: "Next case study",
      prevCaseStudy: "Previous case study",
      personalStory: "Behind the Name"
    },
    writingPage: {
      title: "Writing",
      subtitle: "Notes from the field.",
      intro:
        "Published on DEV Community and synced dynamically. Articles open on DEV Community so there is always a single canonical source.",
      filterByTag: "Filter by topic",
      showing: "Showing",
      of: "of",
      articles: "articles",
      loadMore: "Load more articles",
      empty: "No articles match that topic yet."
    },
    contact: {
      headingLine1Start: "Let's",
      headingLine1Outlined: "build",
      headingLine1End: "something",
      headingLine2: "meaningful.",
      intro:
        "Whether you want to discuss a project, explore an idea, collaborate on open source or simply talk about technology, I'd like to hear from you.",
      nameLabel: "Your name",
      emailLabel: "Email address",
      subjectLabel: "Subject",
      messageLabel: "How can I help? *",
      submitButton: "Send Message",
      sendingButton: "Sending...",
      directEmailButton: "Email directly",
      whatsappLabel: "Message on WhatsApp",
      validationRequired: "Please fill in your name, a valid email address, and your message.",
      validationEmail: "Please enter a valid email address.",
      sentSuccess: "Message received. Thank you for reaching out — I'll get back to you soon.",
      mailtoFallbackNote:
        "Direct email composer opened for hello@sanukhan.dev (server email delivery is not configured in this environment).",
      errorGeneric:
        "Could not reach the mail service right now. You can email hello@sanukhan.dev directly."
    },
    footer: {
      tagline: "Building software. Exploring ideas. Always learning.",
      builtWith: "Designed with care. Built with",
      copyrightPrefix: "Copyright ©"
    }
  },
  ar: {
    skipToContent: "انتقل إلى المحتوى الرئيسي",
    nav: {
      home: "الرئيسية",
      about: "نبذة عني",
      work: "أعمالي",
      writing: "مقالاتي",
      contact: "تواصل معي",
      resume: "السيرة الذاتية",
      switchLang: "EN",
      switchLangAria: "Switch language to English",
      menuOpen: "فتح قائمة التنقل",
      menuClose: "إغلاق قائمة التنقل"
    },
    hero: {
      greeting: "مرحباً، أنا",
      name: "سانو خان.",
      line1Bold: "أبني أنظمة تقنية",
      line2Outlined: "واضحة وعملية.",
      role: "قائد تقني ومهندس حلول ومبتكر برمجيات مفتوحة المصدر في دبي، الإمارات.",
      bio1: "أصمّم برمجيات قابلة للتوسع، وأربط الأنظمة المؤسسية المعقدة، وأبحث في كيفية توظيف الذكاء الاصطناعي لجعل التقنية أكثر فائدة ووضوحاً.",
      bio2: "من المنصات المؤسسية إلى إطار عمل JavaScript خاص بي، أستمتع ببناء حلول تعالج مشكلات حقيقية.",
      primaryCta: "استكشف أعمالي",
      secondaryCta: "لنتحدث",
      illustrationAlt: "رسم توضيحي أحادي اللون لمهندس برمجيات يعمل على حاسوبه"
    },
    sections: {
      whatIDoRegular: "مجالات",
      whatIDoBold: "الخبرة",
      experienceRegular: "مسيرتي",
      experienceBold: "المهنية",
      viewFullJourney: "استعرض المسيرة المهنية الكاملة",
      aboutRegular: "نبذة",
      aboutBold: "عني",
      readMoreAbout: "المزيد عن رحلتي ومهاراتي",
      featuredRegular: "دراسات حالة",
      featuredBold: "مختارة",
      viewAllWork: "استكشف دراسات الحالة الثماني وأرشيف المشاريع",
      readCaseStudy: "اقرأ دراسة الحالة",
      writingRegular: "ملاحظات",
      writingBold: "من الميدان.",
      writingIntro:
        "أكتب عن معمارية البرمجيات، وتصميم الأنظمة، والذكاء التشغيلي، والدروس الهندسية الدقيقة التي تصنع فرقاً كبيراً مع الوقت.",
      viewAllWriting: "تصفح جميع المقالات",
      readOnDev: "اقرأ على DEV",
      openSourceRegular: "المصادر",
      openSourceBold: "المفتوحة",
      openSourceIntro:
        "مختارات من المستودعات العامة — من إطار العمل ZaakiyJS إلى تجارب الذكاء التشغيلي.",
      viewOnGithub: "عرض على GitHub",
      viewDocs: "التوثيق",
      collabRegular: "تعمل على فكرة",
      collabBold: "مميزة؟",
      collabIntro:
        "أستمتع بالعمل مع أشخاص يسعون لحل مشكلات حقيقية، سواء بتصميم منصة جديدة أو تحسين نظام قائم أو استكشاف إمكانات التقنيات الناشئة.",
      educationHeading: "التعليم",
      philosophyHeading: "فلسفتي الهندسية",
      skillsRegular: "الخبرات",
      skillsBold: "التقنية",
      archiveRegular: "أرشيف",
      archiveBold: "المشاريع",
      archiveIntro:
        "نظرة أوسع على أكثر من 13 عاماً في الأنظمة المؤسسية والطيران والسيارات وأنظمة تخطيط الموارد وتجارب الهندسة المستقلة.",
      allCategories: "الكل",
      allTags: "جميع المواضيع",
      minRead: "دقائق قراءة",
      updatedLabel: "آخر تحديث",
      parallelActivity: "نشاط موازٍ",
      articleLangBadge: "مقال بالإنجليزية · DEV Community"
    },
    aboutPage: {
      title: "نبذة عني",
      subtitle: "قائد تقني ومهندس حلول ومبتكر أنظمة قابلة للفهم والتطور.",
      paragraphs: [
        "أنا سانو خان، قائد تقني ومهندس حلول مقيم في دبي، الإمارات العربية المتحدة.",
        "أمضيت أكثر من عقد في بناء البرمجيات عبر قطاعات متعددة، من التجزئة والطيران إلى العقارات والسيارات والعمليات المؤسسية.",
        "ما يثير اهتمامي ليس مجرد كتابة الشيفرة، بل فهم كيفية عمل الأنظمة، وتحديد مواضع التعقيد غير الضروري، وإيجاد طرق أوضح وأمتن لحل المشكلات.",
        "يجمع عملي بين معمارية البرمجيات وهندسة السحابة وتكامل الأنظمة المؤسسية والأتمتة والذكاء الاصطناعي.",
        "خلال سنوات عملي، ساهمت في بناء منصات تجارة إلكترونية موجهة بالأحداث، وخدمات مصغرة موزعة، ومنتجات SaaS متعددة المستأجرين، وتكاملات مؤسسية حساسة.",
        "وخارج العمل المؤسسي، أخصّص وقتي للبحث في الذكاء التشغيلي، وتجربة الأنظمة الوكيلة بالذكاء الاصطناعي، وكتابة المقالات التقنية، وتطوير تقنيات مفتوحة المصدر.",
        "قادني هذا الفضول إلى ابتكار ZaakiyJS، وهو إطار عمل JavaScript يركز على التفاعلية الدقيقة وكفاءة التصيير، وZaakiyVerse كمشروع بحثي للعمليات التجارية الذكية.",
        "أؤمن بأن الهندسة الجيدة تجعل الأشياء المعقدة أسهل للفهم، لا أكثر تعقيداً.",
        "أرحب دائماً بالحوارات حول التقنية والمعمارية والبحث وبناء منتجات ذات أثر حقيقي."
      ]
    },
    caseStudy: {
      backToWork: "العودة إلى جميع الأعمال",
      overview: "نظرة عامة على المشروع",
      problem: "التحدي التشغيلي",
      role: "دوري ومساهمتي",
      requirements: "المتطلبات الأساسية",
      architecture: "معمارية الحل",
      approach: "المنهجية التقنية",
      decisions: "أبرز القرارات الهندسية",
      challenges: "التحديات والموازنات",
      stack: "التقنيات المستخدمة",
      outcomes: "النتائج الموثّقة",
      status: "الحالة الحالية",
      links: "روابط عامة",
      relatedArticles: "مقالات تقنية ذات صلة",
      nextCaseStudy: "دراسة الحالة التالية",
      prevCaseStudy: "دراسة الحالة السابقة",
      personalStory: "قصة الاسم"
    },
    writingPage: {
      title: "مقالاتي",
      subtitle: "ملاحظات من الميدان.",
      intro:
        "منشورة على مجتمع DEV ومُزامنة تلقائياً. تفتح المقالات مباشرة على المصدر الأصلي للحفاظ على مرجع واحد موحّد.",
      filterByTag: "تصفية حسب الموضوع",
      showing: "عرض",
      of: "من",
      articles: "مقالات",
      loadMore: "عرض المزيد من المقالات",
      empty: "لا توجد مقالات مطابقة لهذا الموضوع حالياً."
    },
    contact: {
      headingLine1Start: "لنبني",
      headingLine1Outlined: "معاً",
      headingLine1End: "شيئاً",
      headingLine2: "ذا أثر حقيقي.",
      intro:
        "سواء كنت ترغب في مناقشة مشروع، أو استكشاف فكرة، أو التعاون في المصادر المفتوحة، أو تبادل الحديث حول التقنية، يسعدني التواصل معك.",
      nameLabel: "الاسم",
      emailLabel: "البريد الإلكتروني",
      subjectLabel: "الموضوع",
      messageLabel: "كيف يمكنني المساعدة؟ *",
      submitButton: "إرسال الرسالة",
      sendingButton: "جارٍ الإرسال...",
      directEmailButton: "مراسلة مباشرة بالبريد",
      whatsappLabel: "تواصل عبر واتساب",
      validationRequired: "يرجى إدخال الاسم، وبريد إلكتروني صحيح، ونص الرسالة.",
      validationEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح.",
      sentSuccess: "تم استلام رسالتك بنجاح. شكراً لتواصلك — سأرد عليك قريباً.",
      mailtoFallbackNote:
        "تم فتح تطبيق البريد لمراسلة hello@sanukhan.dev مباشرةً (خدمة إرسال البريد على الخادم غير مفعّلة في هذه البيئة).",
      errorGeneric:
        "تعذّر الوصول إلى خدمة البريد حالياً. يمكنك المراسلة مباشرة على hello@sanukhan.dev."
    },
    footer: {
      tagline: "بناء البرمجيات. استكشاف الأفكار. التعلّم المستمر.",
      builtWith: "صُمّم بعناية. بُني باستخدام",
      copyrightPrefix: "جميع الحقوق محفوظة ©"
    }
  }
} as const;

export function pickText(text: { en: string; ar: string }, locale: Locale): string {
  return locale === "ar" ? text.ar : text.en;
}
