# Storefront Instructions

- Git root: this directory. Read `AI_CONTEXT.md`, the relevant `TODO.md` section,
  and `../AGENTS.md` before work.
- Preserve the legacy site, root `functions/`, asset/JSON paths, route behavior,
  product/plan IDs, checkout parameters, and exact multipart `POST /api/order`
  contract unless the milestone explicitly changes them.
- The approved architecture is Next.js App Router static export to `out/` with
  trailing slashes, unoptimized images, Tailwind, Motion, and generated CSP
  hashes. Do not introduce dynamic runtime adapters or weaken CSP casually.
- Keep Telegram/Cloudflare/panel secrets server-only. Never expose them through
  `NEXT_PUBLIC_*`, client code, build output, logs, or screenshots.
- Standard validation: `npm run lint`, `npm run typecheck`, `npm run build`,
  `npm run csp:check`, and `npm audit`; add targeted browser/Wrangler checks when
  behavior changes.
- Preserve the pre-existing dirty worktree. Cloudflare settings, deployments,
  production replacement, commit, and push require explicit authorization.

## Catalog plan IDs

Before creating, editing, linking or publishing a plan, compare the product ID,
plan ID, display name, duration text, duration in months, price and fulfillment
against the approved offer. Check the shared database and both customer menus.
A duration in an ID must match the offer. For example, never sell a 7-month
plan under whole_acc_6_months. For a changed term or fulfillment, create a new
unique mapping and retire the previous one. Keep historical order references.
Test both the new checkout link and rejection of the retired link. Never
publish a mismatched ID, even when inherited from a previous catalog.
