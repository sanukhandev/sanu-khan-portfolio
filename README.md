# Sanu Khan — Personal Portfolio

Built from scratch with **ZaakiyJS** (`0.1.0-beta.0`), TypeScript, semantic HTML, modern CSS with logical properties (LTR + RTL), and automated SEO/sitemap generation via `@zaakiyjs/seo`.

## Features

- **Bilingual English (LTR) & Arabic (RTL)** with locale-preserving navigation across all routes (`/`, `/about`, `/work`, `/work/:slug`, `/writing`, `/contact` and `/ar/*`).
- **8 In-Depth Engineering Case Studies** with monochrome SVG architecture diagrams, technical decisions, trade-offs, status transparency, and related articles.
- **Categorized Project Archive** filterable by domain with accurate project statuses.
- **Dynamic DEV.to & GitHub Integration** via build-time cached sync (`scripts/sync-data.mjs`) with graceful fallback to committed cache.
- **Automated SEO & Prerendered Routes** (`scripts/postbuild-seo.mjs`) generating `sitemap.xml`, `robots.txt`, canonicals, `hreflang` alternates, Open Graph/Twitter cards, and JSON-LD (`Person`, `WebSite`, `BreadcrumbList`, `Article`) using `@zaakiyjs/seo`.
- **Contact Form** with client + server validation (`api/contact.ts`), rate limiting, optional Resend delivery (`RESEND_API_KEY`), and an honest `mailto:hello@sanukhan.dev` fallback when no provider is configured.

## Commands

```bash
pnpm install        # Install dependencies (includes local .zaakiy-packages tarballs)
pnpm dev            # Start Vite + ZaakiyJS dev server
pnpm sync:data      # Refresh cached DEV.to articles and allowlisted GitHub repos
pnpm typecheck      # Strict TypeScript check
pnpm test           # Run Vitest unit tests
pnpm build          # Typecheck + ZaakiyJS production build + SEO sitemap & prerender
pnpm check          # Run typecheck, tests, and full production build
```

## Adding a New Case Study or Project

1. Add a new entry to `src/data/case-studies.ts` (or `src/data/archive.ts` for archive items).
2. Run `pnpm build` — the new case study automatically appears in `/work`, `/ar/work`, `/work/:slug`, `/ar/work/:slug`, `sitemap.xml`, and prerendered HTML routes.

## Deployment (Vercel)

Configured via `vercel.json` with permanent 301 redirects for legacy routes, immutable asset caching, SPA/static fallback rewrites, and serverless `/api/contact`.

Optional environment variables for server-side contact email delivery:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL` (defaults to `hello@sanukhan.dev`)
- `CONTACT_FROM_EMAIL`
