export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export type ProjectStatus =
  | "Delivered"
  | "In development"
  | "Research & Development"
  | "Open source"
  | "Architecture concept"
  | "Technical experiment";

export interface SocialLink {
  id: "github" | "linkedin" | "dev" | "instagram";
  label: string;
  url: string;
}

export interface ExperienceEntry {
  id: string;
  role: LocalizedText;
  company: string;
  location: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  highlights: { en: string[]; ar: string[] };
  isParallel?: boolean;
  iconKey: "techcarrot" | "lightbulbs" | "tpconnects" | "candour" | "softonic" | "prowins" | "consultant";
}

export interface ExpertisePillar {
  id: string;
  iconKey: "architecture" | "ai" | "integration" | "cloud" | "fullstack" | "opensource";
  title: LocalizedText;
  description: LocalizedText;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}

export interface ArchitectureFlowStep {
  label: LocalizedText;
  detail?: LocalizedText;
}

export interface CaseStudyLink {
  label: LocalizedText;
  url: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  slug: string;
  featured: boolean;
  publishedAt: string;
  lastModified: string;
  status: ProjectStatus;
  category: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  shortDescription: LocalizedText;
  overview: LocalizedText;
  businessProblem: LocalizedText;
  roleAndContribution: LocalizedText;
  requirements: { en: string[]; ar: string[] };
  architectureSummary: LocalizedText;
  architectureFlow: ArchitectureFlowStep[];
  technicalApproach: { en: string[]; ar: string[] };
  keyDecisions: { en: string[]; ar: string[] };
  challengesAndTradeoffs: { en: string[]; ar: string[] };
  techStack: string[];
  outcomes: { en: string[]; ar: string[] };
  statusNote: LocalizedText;
  personalNote?: LocalizedText;
  publicLinks: CaseStudyLink[];
  relatedArticleTags: string[];
  diagramKey:
    | "zaakiyjs"
    | "zaakiyverse"
    | "realestate"
    | "rag"
    | "airport"
    | "retail"
    | "assistant"
    | "workplace";
  seo: {
    title: LocalizedText;
    description: LocalizedText;
  };
}

export interface ArchiveItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  status: ProjectStatus;
  stack: string[];
  caseStudySlug?: string;
  publicUrl?: string;
}

export interface ArchiveCategory {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  items: ArchiveItem[];
}

export interface DevArticle {
  id: number;
  title: string;
  description: string;
  url: string;
  coverImage: string | null;
  publishedAt: string;
  readingTimeMinutes: number;
  tags: string[];
}

export interface GithubRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  updatedAt: string;
  url: string;
  docsUrl: string | null;
}

export type RouteKind =
  | "home"
  | "about"
  | "work"
  | "case-study"
  | "writing"
  | "contact"
  | "projects"
  | "project-detail"
  | "blog"
  | "blog-article"
  | "tools"
  | "tool-detail"
  | "authority"
  | "hub";

export interface ParsedRoute {
  locale: Locale;
  kind: RouteKind;
  slug?: string;
  hubKind?: "services" | "industries" | "knowledge" | "open-source" | "faq" | "resume";
  pathname: string;
}
