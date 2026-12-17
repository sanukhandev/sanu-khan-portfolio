# Portfolio engineering instructions

- Repository: sanukhandev/sanu-khan-portfolio. Production is main; work on year/month/dev or an explicitly requested hotfix branch.
- Preserve ZaakiyJS, bilingual EN/AR navigation, existing branding, published URLs and public content unless a change is explicitly approved.
- Never merge or deploy production without approval. Provide a verified preview link for non-production work when available.
- Run pnpm install --frozen-lockfile, pnpm typecheck, pnpm test, pnpm build and pnpm validate:seo. Run lint when configured; do not claim a lint pass if it is absent.
- Do not weaken tests, bypass quality gates, expose environment secrets or commit generated credentials.
- For diagram changes, verify edge connectivity, readable labels, narrow viewports, RTL and reduced motion. Mermaid is the planned graph renderer; keep it out of the initial browser bundle.
- Record remaining issues and any unverified checks in the PR.
