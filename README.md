# Sanu Khan — Engineering Portfolio

A bilingual engineering portfolio for Sanu Khan, Solution Architect, Tech Lead and creator of ZaakiyJS. The application combines a compiler-first TypeScript frontend, static SEO output, technical case studies, developer utilities and a retrieval-augmented AI assistant.

**Production:** https://www.sanukhan.dev/ · **Repository:** https://github.com/sanukhandev/sanu-khan-portfolio · **Framework:** https://github.com/sanukhandev/zaakiyjs

## Contents

- [Architecture](#architecture)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Repository structure](#repository-structure)
- [Routing and localization](#routing-and-localization)
- [Content management](#content-management)
- [Serverless APIs](#serverless-apis)
- [SEO and build pipeline](#seo-and-build-pipeline)
- [Styling and accessibility](#styling-and-accessibility)
- [Testing and deployment](#testing-and-deployment)
- [Known limitations and roadmap](#known-limitations-and-roadmap)

## Architecture

The site uses Vite to compile ZaakiyJS TSX into a browser application. A postbuild process generates static HTML for indexable routes. The browser replaces the initial semantic content with the interactive application; this is static prerendering followed by client mounting, not DOM hydration. Vercel serves the static output and two serverless API handlers.

```mermaid
flowchart TD
  U[Visitor] --> V[Vercel]
  V --> H[Static route HTML and assets]
  H --> A[ZaakiyJS application]
  A --> R[Client router and signals]
  R --> P[Page components]
  A --> Q[Ask Sanu widget]
  Q --> X[POST /api/ask]
  X --> K[Local hybrid retrieval]
  K --> G[Gemini API]
  P --> C[POST /api/contact]
  C --> E[Resend API]
  D[Typed portfolio content] --> K
  D --> P
  D --> S[SEO registry and postbuild]
  S --> H
```

### Runtime lifecycle

1. The browser receives route-specific HTML and metadata.
2. `src/main.tsx` clears the `#app` fallback and mounts `App` using `@zaakiyjs/dom`.
3. `src/App.tsx` stores the parsed route in a signal and uses an effect to synchronize metadata and mount the route view.
4. Navigation uses the History API; `popstate` handles browser back and forward navigation. The home view is eager and other route views load on demand. While a route chunk downloads, the existing shell stays usable; superseded loads cannot replace the newer view.
5. Route changes dispose the previous mount and scroll-progress handler, recreate the shell and attach transitions and the AI widget.

The shell is recreated when a new route commits. Build-time projections supply route slugs and homepage cards without pulling in rich datasets. Non-home metadata loads by route family, while the full registry still generates prerendered HTML and sitemaps. The development and build scripts regenerate these projections automatically; restart the dev server after editing source route or metadata data.

## Technology stack

| Layer | Technology |
|---|---|
| UI | ZaakiyJS 0.1.0-beta.0, TSX, native DOM |
| Reactivity | `@zaakiyjs/signals` |
| Build | Vite 6.4.5, ZaakiyJS Vite plugin and compiler |
| Language | TypeScript 5.9.3, strict mode, ES2022 |
| Styles | ZaakiyJS styles, CSS theme, logical properties |
| Motion | `@zaakiyjs/motion`, application transitions |
| SEO | `@zaakiyjs/seo`, typed registry, static HTML |
| AI | `@google/genai` ^3.10.0, local retrieval |
| Email | Resend HTTP API |
| Tests | Vitest 3.2.4 |
| Hosting | Vercel static output and serverless functions |
| Package manager | pnpm |

ZaakiyJS dependencies are pinned to local `.zaakiy-packages/*.tgz` archives through `file:` dependencies and pnpm overrides. Preserve these archives and the lockfile when installing. Do not replace them with registry versions without validating compatibility. The archives in this repository are built from [ZaakiyJS `ab221cd31600`](https://github.com/sanukhandev/zaakiyjs/commit/ab221cd316008e885c2f37847a056c4a7d5a7856); see [their provenance and checksums](.zaakiy-packages/provenance.json). Their workspace version is `0.1.0-beta.0`, but these are local builds, not a new npm release.

## Getting started

Use a modern Node.js LTS release compatible with the installed dependencies and pnpm. Node 22 is a recommended starting point, not a verified repository engine requirement. Git is required.

```bash
git clone https://github.com/sanukhandev/sanu-khan-portfolio.git
cd sanu-khan-portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. Copy `.env.example` to `.env.local` if you need to test the AI or contact endpoints. On PowerShell use `Copy-Item .env.example .env.local`; on POSIX shells use `cp .env.example .env.local`.

### Environment variables

| Variable | Purpose | Default / requirement |
|---|---|---|
| `GEMINI_API_KEY` | Server-side Gemini credential | Required for AI answers |
| `GEMINI_MODEL` | Gemini model identifier | `gemini-4-live` in source; verify provider availability |
| `RESEND_API_KEY` | Email delivery credential | Required for server-side email |
| `CONTACT_TO_EMAIL` | Contact recipient | `hello@sanukhan.dev` |
| `CONTACT_FROM_EMAIL` | Verified sender | `Portfolio <noreply@sanukhan.dev>` |
| `GITHUB_TOKEN` | Optional authentication for content sync | Unset by default |
| `VERCEL_ENV` | Hosting environment, used by SEO generation | Set by Vercel |

Keep secrets server-side. Never use a `VITE_` prefix for credentials or commit populated environment files. Use a verified Resend sender domain. The local Vite middleware forwards the five AI/email configuration variables to server handlers; the sync script reads `GITHUB_TOKEN` from its process environment.

### Commands

| Command | Purpose |
|---|---|
| `pnpm dev` | Local Vite server with API middleware |
| `pnpm sync:data` | Refresh public DEV.to and GitHub data caches |
| `pnpm typecheck` | Strict TypeScript validation |
| `pnpm test` | Run Vitest once |
| `pnpm build:ask-retrieval` | Bundle server-side retrieval module |
| `pnpm build:seo-registry` | Bundle SEO registry for Node execution |
| `pnpm build` | Full production build and SEO generation |
| `pnpm validate:seo` | Validate generated SEO artifacts |
| `pnpm preview` | Serve built static output on port 4173 |
| `pnpm check` | Typecheck, tests, build and SEO validation |

`pnpm preview` is a static preview, not a full Vercel serverless emulator. Use `pnpm dev` for local API middleware or a Vercel preview for hosted integration checks. No dedicated lint script is currently defined.

## Repository structure

Selected paths verified from source imports and configuration; this is not an exhaustive tree.

```text
.
├── AGENTS.md                    # Engineering rules
├── README.md
├── .env.example
├── .zaakiy-packages/             # Pinned framework archives
├── api/
│   ├── ask.ts                   # AI assistant endpoint
│   ├── contact.ts               # Contact endpoint
│   └── _generated/              # Build-generated retrieval bundle
├── public/                      # Static assets and generated SEO files
├── scripts/
│   ├── sync-data.mjs
│   ├── postbuild-seo.mjs
│   └── validate-seo.mjs
├── src/
│   ├── main.tsx                 # Browser entry point
│   ├── App.tsx                  # Routing and mount lifecycle
│   ├── components/              # Navbar, footer, AI widget
│   ├── data/                    # Typed portfolio content
│   │   └── generated/           # External content caches
│   ├── lib/hybrid-retrieval.ts
│   ├── motion/transitions.ts
│   ├── pages/                   # Route views
│   ├── router/routes.ts
│   ├── seo/                     # Registry and document head
│   └── styles/theme.css
├── tests/                       # Test sources (tsconfig include)
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── zaakiy.config.ts
└── vercel.json
```

## Routing and localization

| Route | Purpose | Locale support |
|---|---|---|
| `/`, `/about`, `/contact` | Profile and contact | EN + `/ar` equivalents |
| `/work`, `/work/:slug` | Work and featured case studies | EN + AR |
| `/writing` | Writing index | EN + AR |
| `/projects`, `/projects/:slug` | Preserved project URLs | EN |
| `/blog`, `/blog/:slug` | Blog and articles | EN |
| `/tools`, `/tools/:slug` | Developer utilities | EN |
| `/services`, `/industries`, `/knowledge` | Topic hubs | EN |
| `/open-source`, `/open-source/zaakiyjs` | Open-source showcase | EN |
| `/faq`, `/resume` | FAQ and resume | EN |
| `/solutions-architect-dubai`, `/technical-lead-uae` and other authority paths | Search-oriented landing pages | EN |

`parseRoute()` normalizes trailing slashes and strips query/hash portions. `buildPath()` and `switchLocalePath()` generate navigation targets. Locale preference is stored in localStorage when available. English-only routes intentionally map to an appropriate bilingual destination or home when switching locale. Do not imply that every English route has an Arabic translation.

Unknown client routes currently fall back to home or the relevant index. Hosting provides a distinct static 404; explicit client-side not-found handling is a recommended improvement. Preserve existing public URLs and permanent redirects.

## Content management

| Source | Content |
|---|---|
| `src/data/site.ts` | Profile and collaboration details |
| `src/data/experience.ts` | Career timeline |
| `src/data/skills.ts` | Expertise and technologies |
| `src/data/case-studies.ts` | Featured engineering case studies |
| `src/data/legacy-projects.ts` | Preserved project entries |
| `src/data/archive.ts` | Categorized project archive |
| `src/data/blog-posts.ts` | Blog inventory and article content |
| `src/data/seo-pages.ts` | Authority pages and FAQs |
| `src/data/tools.ts` | Developer tool definitions |
| `src/data/generated/` | DEV.to and GitHub metadata caches |

### Adding or updating content

1. Edit the appropriate typed content module; preserve stable slugs and existing public claims.
2. Provide English and Arabic fields where the content type is bilingual.
3. For new route types, update route parsing, path generation, page rendering and the SEO registry together.
4. Verify internal links, metadata, structured data, sitemap membership and the AI retrieval corpus.
5. Run `pnpm check` and inspect the generated route HTML.

### External content synchronization

DEV article detail pages also load their public discussion at view time using the cached article ID. The discussion is read-only: nested replies link directly to the original DEV comment, with a refresh action and a link to the original post if the API is unavailable. No comment submission, authentication, or comment-body storage is added to the portfolio. Original-only articles have no DEV discussion.

`pnpm sync:data` fetches up to three pages of DEV.to articles (100 per page) and public GitHub repository metadata. GitHub entries are filtered by an explicit allowlist. If a remote request fails, an existing cache is retained; without a cache, the script fails. The command is separate from `pnpm build`, so refreshing external content is not guaranteed on every build. Review generated JSON diffs before committing. The GitHub allowlist still references the former portfolio repository; review that entry before the next refresh.

## Serverless APIs

### POST /api/ask

The Ask Sanu assistant uses a local corpus derived from portfolio content. Retrieval combines BM25 lexical scoring, domain concept expansion, character trigram cosine similarity and reciprocal rank fusion. This is not an embedding-based vector database or external vector search service.

```mermaid
flowchart LR
  Q[Question] --> V[Validation and rate limit]
  V --> R[Hybrid retrieval]
  R --> F[Filter relevant hits]
  F --> P[Grounded prompt]
  P --> G[Gemini]
  G --> A[Answer and source routes]
```

Request example:

```json
{"question":"What is ZaakiyJS?","locale":"en","history":[]}
```

- `question`: 2–600 characters after trimming.
- `locale`: `ar` selects Arabic error messages; otherwise English.
- `history`: optional recent turns; the last four are used, each text truncated to 280 characters. Model response language is instructed by the user's language.
- Retrieves up to five hits, filters by relevance and returns up to three distinct source routes.
- Casual greetings bypass retrieval. Gemini still generates the response.
- The model is selected through `GEMINI_MODEL`. Live models use audio transcription and a 14-second session deadline; other models use `generateContent`.

Success response shape:

```json
{"answer":"...","sources":[{"title":"...","route":"/open-source/zaakiyjs"}],"mode":"gemini-hybrid"}
```

The mode is `gemini-live-hybrid` for Live models. Errors use an `error` string and HTTP 400, 405, 429, 502 or 503 as appropriate. Current throttling is 20 requests per five minutes per IP within a single process, not a distributed quota. Model output and source relevance should be treated as advisory, not verified facts.

### POST /api/contact

Accepts JSON with `name`, `email`, `subject`, `message`, optional honeypot `website` and `startedAt` (epoch milliseconds). Validates origin, fields, message length, header injection, suspicious content and link count before sending a plain-text email through Resend.

| Field | Validation |
|---|---|
| `name` | 2–120 characters |
| `email` | Validated format, max 180 characters |
| `subject` | Optional, max 160 characters |
| `message` | 10–4000 characters, at most three detected links |
| `startedAt` | If valid and positive, 2 seconds to 24 hours old |
| `website` | Nonempty honeypot silently returns success without sending |

Successful delivery returns `{"ok":true}`. Errors include 400, 403, 405, 415, 429, 501 and 502. Without a configured provider, the endpoint returns 501; the existing README describes a client mailto fallback. Verify that behavior in the browser before relying on it.

Current process-local controls include five requests per ten minutes per IP, a ten-second burst cooldown and a ten-minute duplicate window. Origin and timing checks are not authentication or comprehensive bot protection. Contact details and IP are included in the delivery email; review privacy and retention requirements before changing this behavior.

### Local API development

`vite.config.ts` installs POST middleware for both endpoints, loads server-side environment variables and uses Vite SSR module loading. Local request bodies are capped at 32 KiB. Production request-size enforcement is a separate concern. Do not assume local middleware exactly reproduces Vercel behavior.

## SEO and build pipeline

```mermaid
flowchart TD
  A[pnpm build] --> B[Bundle retrieval into api/_generated]
  B --> C[TypeScript check]
  C --> D[Vite browser build into dist]
  D --> E[Bundle SEO registry into .seo-cache]
  E --> F[Postbuild SEO generator]
  F --> G[Route HTML, sitemap, robots, RSS, llms.txt]
  G --> H[Remove .seo-cache]
  H --> I[pnpm validate:seo]
```

`src/seo/registry.ts` provides the master inventory. `scripts/postbuild-seo.mjs` produces route-specific titles, descriptions, canonicals, hreflang where applicable, Open Graph and Twitter metadata, JSON-LD and semantic initial content. The generator writes sitemap.xml, robots.txt, rss.xml and llms.txt to both `dist/` and `public/`. The latter is a current build side effect, not a recommendation.

`src/seo/head.ts` synchronizes metadata during client navigation. Preview builds use noindex/nofollow and a restrictive robots.txt when `VERCEL_ENV=preview`. A robots disallow directive alone is not a guarantee against indexing; verify actual preview response headers.

The SEO validator checks mandatory preserved URLs, canonical consistency, titles, descriptions, H1, JSON-LD syntax, duplicate sitemap entries, priority-page evidence, legacy redirect configuration and the static 404. It does not constitute a complete crawl or search-engine ranking guarantee.

When adding a route, verify the direct URL, generated HTML, canonical, internal navigation, locale alternates, sitemap and correct HTTP status. Never silently remove an indexed URL. Use a permanent redirect when an approved migration requires it.

## Styling and accessibility

`zaakiy.config.ts` defines brand colors, spacing, typography, breakpoints, motion tokens and appearance values. `src/styles/theme.css` defines custom semantic `sk-` classes. The Vite logger suppresses the framework's unknown-utility warning for that prefix; other warnings remain visible.

The design uses Sora, IBM Plex Sans Arabic, JetBrains Mono and Anta. Preserve monochrome branding, logical CSS properties and EN/AR directionality. Validate keyboard navigation, focus indicators, accessible names, contrast, zoom, mobile layouts and reduced-motion preferences. For architecture diagrams verify connectivity, label readability, narrow viewports and RTL. Mermaid is the planned graph renderer and must not enter the initial bundle; this document does not claim a completed Mermaid migration.

## Testing and deployment

### Required quality gates

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm build
pnpm validate:seo
pnpm validate:bundle
```

Run lint when configured. Do not report a lint pass when the script is absent. Inspect generated files and `git status` after building. Record exact command results, failures and unverified checks in the PR. Never weaken tests to obtain a passing result.

Recommended browser regression coverage: direct navigation and refresh, history navigation, locale switching, invalid URLs, case-study diagrams, developer tools, AI errors, contact errors, mobile and RTL rendering, and reduced motion. Test real API delivery only with approved credentials and controlled requests.

### Branching

- `main` is production; merging requires explicit approval.
- Use `YYYY/MM/dev` (for example `2026/12/dev`) or an explicitly approved hotfix branch.
- Read `AGENTS.md` before changes. Check branch divergence and preserve existing work; never force-reset a shared development branch without approval.
- Open a reviewable PR with scope, test evidence, SEO impact, bundle impact and a verified preview URL when available.

### Vercel

`vercel.json` specifies `pnpm build`, output `dist`, asset caching, security headers, canonical-host redirects and API routing. Current main configuration explicitly enables main, `2026/12/dev`, `2026/12/hotfix-portfolio-hardening`, `2026/12/hotfix-organic-seo` and `2026/12/dev-blog-discussion`; the ignore command also restricts branches. Update both policies deliberately when enabling new preview branches. Existing dev configuration was observed to differ from main; synchronize safely before relying on previews.

Production uses `www.sanukhan.dev`; the apex host redirects to it. Verify the deployment URL and status before reporting a preview as available. Never deploy production without approval.

### Troubleshooting

| Symptom | Investigation |
|---|---|
| Local framework package missing | Check `.zaakiy-packages` archives and frozen lockfile |
| Retrieval module not found | Run `pnpm build:ask-retrieval` |
| AI returns 503 | Check server-side Gemini key |
| AI returns 502 | Check provider model availability, quota and server logs |
| Contact returns 501 | Configure Resend credential |
| Contact returns 502 | Check verified sender, provider status and server logs |
| Preview skipped | Check branch allowlist and Vercel ignore command |
| SEO validation fails | Inspect registry, generated HTML and preserved URL list |
| External sync fails | Check network/API limits and existing cache |

## Known limitations and roadmap

The following are static-review findings, not completed fixes or measured production incidents.

| Priority | Finding | Proposed direction |
|---|---|---|
| P0 | Process-local API rate limits and duplicate state | Shared rate limiter and durable deduplication where needed |
| P0 | Permissive contact origin rules and optional timing check | Environment-specific allowlist and server-side abuse controls |
| P0 | No explicit deadline on standard Gemini and Resend calls | Bounded requests, cancellation and error handling |
| P1 | Eager page imports and full shell remount | Route-level splitting and persistent shell |
| P1 | Static content replaced on startup | Evaluate compatible hydration or improved progressive mounting |
| P1 | Global hero preloads and font requests | Route-specific loading and measured asset optimization |
| P1 | Broad public cache policy and inline script CSP | API no-store and tested CSP hardening |
| P2 | English fallback navigation on Arabic pages | Localized prerender output |
| P2 | Regex-based metadata generation | Structured transformation and full inventory validation |
| P2 | Unknown client routes fall back to index/home | Explicit not-found behavior |
| P2 | Generated SEO files written into public | Separate source and deployment outputs |
| P3 | Missing lint script and fixed preview branch allowlist | Automated lint, bundle budgets and maintained deployment policy |

Measure baseline and post-change JS/CSS sizes (raw and gzip), LCP, INP and CLS before claiming improvements. Suggested goals: initial JS ≤ 50 KiB gzip, initial CSS ≤ 20 KiB gzip, LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. These are proposed targets, not measured current results or enforced budgets.

## Ownership and contributions

Maintained by Sanu Khan. Contact: [hello@sanukhan.dev](mailto:hello@sanukhan.dev). Follow `AGENTS.md` and preserve the integrity of public project descriptions, branding and URLs. The package is marked private in `package.json`; this does not establish a source-code license. Do not assume the portfolio inherits ZaakiyJS's license; confirm the repository's licensing terms before redistribution.

---

Documentation baseline: static inspection of `main`, 18 December 2026. Build, lint, runtime tests and deployment verification were not executed for this documentation draft. No application code was changed.