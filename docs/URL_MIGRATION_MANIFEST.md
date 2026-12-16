# URL Migration & Preservation Manifest — `sanukhan.dev`

Canonical hostname: `https://www.sanukhan.dev` (permanent 301 redirect from apex `sanukhan.dev/*` → `https://www.sanukhan.dev/$1` in `vercel.json`).

## 1. Preserved Legacy URLs (HTTP 200 — Exact Preservation, Zero Redirects)

| Legacy URL | Status | Destination / Handler | Notes |
|---|---|---|---|
| `/` | Preserved (200) | `HomePage` | Bilingual EN default, `/ar` alternate |
| `/about` | Preserved (200) | `AboutPage` | `ProfilePage` + `#person` entity graph |
| `/api-integration-services` | Preserved (200) | `AuthorityPage` (Service) | Primary canonical URL for API integration intent |
| `/blog` | Preserved (200) | `WritingPage` | All 34 articles + internal `/blog/:slug` links |
| `/blog/:slug` (34 URLs) | Preserved (200) | `BlogArticlePage` | Preserves all 29 DEV.to slugs + 2 legacy + 3 new guides |
| `/contact` | Preserved (200) | `ContactPage` | `ContactPage` JSON-LD + validated contact form |
| `/faq` | Preserved (200) | `HubIndexPage` (`faq`) | Direct architectural & consulting Q&A |
| `/full-stack-consultant-uae` | Preserved (200) | `AuthorityPage` (Service) | Preserved UAE consulting landing page |
| `/nodejs-developer-uae` | Preserved (200) | `AuthorityPage` (Service) | Preserved Node.js UAE landing page |
| `/projects` | Preserved (200) | `WorkPage` | Preserved project showcase & archive |
| `/projects/airline-retailing-aggregation` | Preserved (200) | `CaseStudyPage` | Dedicated aviation NDC case study |
| `/projects/automotive-omnichannel-platform` | Preserved (200) | `CaseStudyPage` | Dedicated used-car omnichannel case study |
| `/projects/enterprise-retail-integration` | Preserved (200) | `CaseStudyPage` | Dedicated SAP/PIM/Shopify/Kibo case study |
| `/projects/garage-management-and-diagnostics` | Preserved (200) | `CaseStudyPage` | Dedicated workshop & OBC API case study |
| `/projects/headless-healthcare-digital-experience` | Preserved (200) | `CaseStudyPage` | Dedicated healthcare headless & lab SaaS case study |
| `/projects/real-estate-erp-architecture` | Preserved (200) | `CaseStudyPage` | Dedicated multi-branch Real Estate ERP case study |
| `/projects/zaakiy-v3rse` | Preserved (200) | `CaseStudyPage` | Dedicated ZaakiyVerse R&D case study |
| `/react-developer-dubai` | Preserved (200) | `AuthorityPage` (Service) | Preserved React Dubai landing page |
| `/services` | Preserved (200) | `HubIndexPage` (`services`) | Enterprise service directory |
| `/software-engineer-uae` | Preserved (200) | `AuthorityPage` (Positioning) | Preserved UAE software engineer page |
| `/tools` | Preserved (200) | `ToolsIndexPage` | Client-side developer tools hub |
| `/tools/api-client-tool` | Preserved (200) | `ToolWorkbenchPage` | Interactive browser REST client |
| `/tools/curl-to-json-converter` | Preserved (200) | `ToolWorkbenchPage` | Client-side cURL parser |
| `/tools/json-formatter-online` | Preserved (200) | `ToolWorkbenchPage` | Client-side JSON formatter/validator/minifier |

## 2. New Authority URLs Added (P0 + P1)

- **P0 Positioning & Open Source (10 URLs):** `/solutions-architect-dubai`, `/technical-lead-uae`, `/software-architecture-consultant`, `/enterprise-solutions-architect`, `/backend-architect-dubai`, `/engineering-leadership`, `/open-source`, `/open-source/zaakiyjs`, `/open-source/zaakiyjs/architecture`, `/open-source/zaakiyjs/design-decisions`, `/resume`.
- **P1 Verified Services (12 URLs):** `/services/enterprise-software-architecture`, `/services/system-design-consulting`, `/services/enterprise-application-integration`, `/services/headless-commerce-development`, `/services/microservices-architecture`, `/services/custom-erp-development`, `/services/saas-architecture`, `/services/cloud-architecture`, `/services/ai-agent-development`, `/services/rag-development`, `/services/workflow-automation`, `/services/spfx-development`.
- **P1 Industry Clusters (6 URLs):** `/industries`, `/industries/retail`, `/industries/aviation`, `/industries/automotive`, `/industries/real-estate`, `/industries/healthcare`.
- **P1 Knowledge Hubs (7 URLs):** `/knowledge`, `/knowledge/system-design`, `/knowledge/software-architecture`, `/knowledge/enterprise-integration`, `/knowledge/javascript`, `/knowledge/artificial-intelligence`, `/knowledge/backend-engineering`.
- **P1 Developer Tools (5 new URLs):** `/tools/json-to-typescript`, `/tools/jwt-decoder`, `/tools/base64-encoder-decoder`, `/tools/url-encoder-decoder`, `/tools/slo-error-budget-calculator`.
- **P1 Original Authority Articles (3 new URLs):** `/blog/enterprise-api-integration-architecture`, `/blog/production-ready-rag-architecture`, `/blog/building-a-javascript-framework-from-scratch`.
- **Bilingual EN/AR Portfolio Routes (26 URLs):** `/`, `/about`, `/work`, `/work/:slug` (8), `/writing`, `/contact` + `/ar/*` equivalents.
