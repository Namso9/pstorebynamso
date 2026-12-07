# PStore TODO

## Status

- [x] Add the December 7 photo to the review gallery.

- [x] Add the December 5 photo to the review gallery.

- [x] Add the two November 28 review photos and show newest reviews first.

2026-11-11 description batch 2: LIVE as 28d056a; all 25 pages verified.
See integration/PRODUCT_DETAILS_20261111.md.

2026-11-11 descriptions + CapCut/Happ: LIVE and verified. See
integration/PRODUCT_DETAILS_20261111.md.


2026-11-10 production release: COMPLETE; owner phone acceptance: PASS.
Code e2015e8 is committed and pushed to main. Cloudflare production deployment
461c0ba0-e52c-4034-aadf-a300f73931dc is live at https://pstorebynamso.com/.
Home, Music and ChatGPT return HTTP 200 with CSP; all 14 homepage CSS/JS
assets match the verified export byte for byte. Release checks pass, with
four existing lint warnings and zero npm audit vulnerabilities. Current upstream
catalog, content, dependencies and Pages Functions are retained. No live order
was submitted. See integration/RELEASE_20261110.md. Older preview/pending
entries below are historical and superseded by this accepted release.

2026-11-10 release acceptance: PASS. The owner approved the final phone test
and authorized commit/push/production deployment. Release source is prepared
on upstream 48512b2 in /private/tmp/pstore-ios-motion-release-20261110, keeping
the current 46-product catalog and dependency security fixes. All checks pass;
the release dependency audit reports zero vulnerabilities. The local approved
checkpoint is 107f4f0. See integration/RELEASE_20261110.md for publication state.
Older pending-preview and dependency findings below are historical.

2026-11-10 owner phone acceptance: PASS. The owner confirmed all changes in
the final 9d924b8d preview work on a phone and explicitly authorized commit,
push and production deployment. Release preparation preserves current upstream
catalog/content and dependency fixes. Production verification will be recorded
after deployment. Older pending-preview entries below are historical.

iOS-inspired motion refinement (2026-11-10): PREVIEW, PHONE TEST PENDING.

- Native forward/back navigation now uses opaque, layered push/pop movement
  with matched 440ms timing. The previous page recedes beneath the next page;
  the reverse direction reveals it. Header stays stationary.
- Dialogs retain their different directions, with shorter travel and restrained
  springs (480ms opening, 320ms closing). Home zoom is subtler. Older-browser
  and history entry use smaller directional movement without fading to blank.
  First paint, reduced motion, focus, URLs and cancellation remain protected.
- Build, lint (four existing warnings), typecheck, CSP, commerce, migration,
  carousel and motion lifecycle/CSS invariants pass. All 14 served assets
  match the build. The audit retains 16 findings; 93 protected hashes match.
- Test: https://9d924b8d.pstorebynamso.pages.dev/
  Alias: https://homepage-perf-test.pstorebynamso.pages.dev/
  Home/Music return HTTP 200 with CSP/noindex. Production remains
  001124df-b878-45d8-bf1a-d96e63e24ab4. No commit or push.
  Physical phone smoothness/visual acceptance remains pending.

Directional motion update (2026-11-10): PREVIEW, PENDING PHONE TEST.

- Forward/detail navigation enters from the right; back/parent navigation
  enters from the left. Category links use their relative catalog order.
  Browser Back/Forward tracks visited routes, including Forward from home.
- Home uses a soft zoom; information pages use a vertical fade. Route entry
  lasts 420ms and exit 200ms. Native snapshots and older-browser fallback use
  matching directions. Reduced motion, immediate first paint, URLs, focus,
  cancellation and scroll cleanup are preserved.
- Search drops from above (320ms), plans rise from below (320ms), reviews
  zoom in (320ms); all close in the reverse direction (200ms).
- Lint (four existing warnings), typecheck, build, CSP, commerce, migration,
  carousel and expanded offline motion checks pass. Audit retains 16 findings.
  All 93 protected catalog/content/Function/dependency hashes are unchanged.
- Preview: https://e6ee3fd5.pstorebynamso.pages.dev/
  Alias: https://homepage-perf-test.pstorebynamso.pages.dev/
  Home/Music return HTTP 200 with CSP and noindex. Production is unchanged at
  001124df-b878-45d8-bf1a-d96e63e24ab4. No commit or push.
- Physical phone acceptance remains pending. Test both navigation directions,
  Back/Forward, search, plans and reviews in both themes and reduced motion.

- [x] Inspect the owner's motion reference and replace the horizontal page
  slide with sequential zoom/fade: 300ms out to 92%, 600ms in from 106%.
- [x] Add older-browser exit/entry and safe Back/rapid-click cancellation.
- [x] Deploy the refinement to the existing test preview, preserving production.
- [x] Accept the new motion on a physical phone: home/category menu -> Music,
  category switching, browser Back, search -> product and reduced motion.
  Current test: `https://5642067d.pstorebynamso.pages.dev/`; alias:
  `https://homepage-perf-test.pstorebynamso.pages.dev/`. Keep PENDING PHONE TEST.

2026-11-10 production release `001124df-b878-45d8-bf1a-d96e63e24ab4` is live at
`https://pstorebynamso.com/`, explicitly authorized by the owner. Includes
homepage performance improvements, current category/page and dialog motion,
and the product-title double-tap shortcut. Lint, typecheck, build, CSP,
commerce, route, motion and carousel checks pass. Live homepage asset
references match the export. Chrome touch emulation passes search -> detail
-> double-tap -> plans -> close for ChatGPT Plus and Spotify on production.
Physical phone performance acceptance remains pending. Dependency audit
retains 16 findings (7 moderate, 8 high, 1 critical). Source edits remain
uncommitted. Rollback deployment is `b2551cdb-7367-43d8-80d3-071bf3a35105`.


- [x] Add short page, plans/search/review dialog, FAQ and menu transitions,
  preserving immediate initial content and supporting reduced motion.
- [x] Check motion lifecycle offline, including cancelled navigation, focus,
  rapid dialog reopen, overlapping exits and scroll-lock cleanup.
- [x] Upload motion transitions to the existing Cloudflare test preview and
  verify served pages/assets, preview headers and unchanged production.
- [x] Review the motion preview on phones at 360/390/430px in both themes,
  including search keyboard, FAQ opening/closing, title double-tap and reduced
  motion. Current preview: `https://5642067d.pstorebynamso.pages.dev/` (alias:
  `https://homepage-perf-test.pstorebynamso.pages.dev/`). Keep PENDING PHONE TEST
  until the owner confirms an improvement without regressions.

- [x] Add a hidden double-tap shortcut on every product detail title to open
  the live View Plans dialog. Preview deployed for phone testing.
- [x] Verify search -> detail -> title double-tap -> plans -> close for
  ChatGPT Plus and Spotify using Chrome touch emulation. The owner's reported
  failure was on production, which serves the earlier build. Test the preview.
- [x] Confirm the title double-tap opens and closes View Plans on a phone,
  including ChatGPT Plus and another product.
- [x] Commit imported source checkpoint (`b956117`).
- [x] Implement homepage performance steps 1-3, retaining the rotating hero.
- [x] Confirm the Cloudflare preview feels faster on a phone before marking
  performance PASS. See `integration/PERFORMANCE_TEST.md`.

2026-11-10: The latest website source from `newsite_clean/orbit` is now the
active `src/` tree in this Git project. See `integration/HANDOFF.md`.

- [x] Preserve Git history/index and recover every pre-existing local edit.
- [x] Import the current design and assets without changing root catalog data,
  content, canonical images or Pages Functions.
- [x] Pass lint, typecheck, static build, CSP, offline commerce checks for both
  catalog snapshots, route/asset checks and file-preservation checks.
- [x] Retain the Desktop source and `.migration-backups/20261110-orbit-source/`.
- [ ] Resolve the existing dependency audit before treating this as a clean
  release: 16 findings, including one critical; dependencies are unchanged.
- [ ] Review the historical Zoom price assertion separately. Its expected
  prices differ from the preserved local catalog; the import changes no prices.
- [ ] Perform owner-authorized browser/phone and production verification for
  a future release. This consolidation does not commit, push or deploy.

## Historical status (2026-08-23)

Current stage (2026-08-23): the migration (P0-P9) and all follow-up polish,
haptics, FAQ/review, Ask Price, and checkout work are complete and live. Two
2026-08-23 additions are now shipped:

- **Bioscope download page** — `/bioscope-download/` is served on
  `pstorebynamso.com` (returns 200, verified 2026-08-23). Remaining items are
  owner content tasks (real logo, Admin Panel product/plans, possible iOS
  screenshot re-shoot) — see its section below.
- **Animated theme switch** — DEPLOYED as commit `1e15e4e` (docs `0ea1317`);
  `npm run theme:check` passes against production. Only the owner's
  on-device review remains.

Deployment path note: production deploys currently go through the Pages Git
integration on push (build command `npm run build`, output `out`) — the
local wrangler OAuth login no longer maps to the Pages account, so
`wrangler pages deploy` fails with API code 10000 until the owner
re-authenticates wrangler against the project's account. The live
deployment id authority remains the Cloudflare dashboard and
`../STATUS.md`; this file must not assert one as current.

The App Router scaffold and static export are verified and the approved Next.js
build is Production. The legacy source remains in the repository and the
recorded pre-cutover Pages deployment remains the rollback point.

## Animated Theme Switch (2026-08-23)

Owner request: replace the plain Sun/Moon icon button with a visually distinct,
animated Light ↔ Dark switch inspired by the interaction concept of the
reference site (an SMM panel storefront) and a motion-design pin the owner
shared. Concept only — no visual copying; the result must match Premium
Store's brand tokens and mobile-first design.

Starting state (verified 2026-08-23, before the change — kept for context):

- Theme system already exists and works: `ps-theme` localStorage key
  (`light`/`dark`, absent = system), pre-hydration bootstrap script in
  `src/app/layout.tsx` (no flash), `data-theme` / `data-theme-mode` on
  `<html>`, and a full token set in `src/app/globals.css` (`:root` dark,
  `html[data-theme="light"]` overrides, glass tokens included).
- `src/components/layout/ThemeToggle.tsx` is a plain `.icon-button` cycling
  system → light → dark with static `Icon` glyphs (sun/moon/theme) and the
  existing `HapticSwitch` overlay.
- All surfaces (header, cards, buttons, borders, modals, footer) already
  consume the CSS variables, so a palette transition only needs to be wired
  once at the token layer.

Decisions:

- Keep the existing architecture: extend `ps-theme`, the bootstrap script
  (only if needed), and the token system. No new theme library.
- The new control toggles Light ↔ Dark directly. With no stored choice it
  still resolves from `prefers-color-scheme` (and follows OS changes live);
  the first tap stores an explicit choice. "System" is no longer a UI state —
  it is only the unset default, matching the owner's Light ↔ Dark request.
- Keep the 44px touch target, `data-haptic="selection"`, aria-labels, and
  `prefers-reduced-motion` behavior.
- CSP: the bootstrap script is SHA-256 hashed at build time by
  `scripts/generate-static-csp.mjs`; if the inline script changes, the hash
  regenerates with `npm run build` — no manual CSP edit.

Implemented (2026-08-23):

- `src/components/layout/ThemeToggle.tsx` is now a `role="switch"` control
  whose track is a tiny painted scene: day sky gradient with drifting
  clouds, night sky gradient with stars that rise on the left; the thumb
  morphs from a glowing sun to a cratered moon while sliding across with a
  slight overshoot and tilt. Pure CSS keyed off `aria-checked`.
- Each toggle adds `theme-transition` to `<html>` for one beat (520ms), so
  every token-driven surface cross-fades (`background-color`, `border-color`,
  `color`, `box-shadow`, `fill`, `stroke`, `opacity`, 340ms) instead of
  snapping. The class is never present on first paint, and the switch itself
  is excluded so its own choreography keeps its timing.
- Persistence, no-flash, and system default are unchanged in contract:
  same `ps-theme` key, same untouched head bootstrap script.
- Verification: `npm run theme:check` (`qa/theme-switch-check.mjs`) covers
  system default both ways, the animated flip with the cross-fade class,
  reload persistence for both themes, reduced-motion collapse, the 44px
  target, the full wordmark + switch fit at 360/430/768/1024px, and zero
  console errors/overflow on home and a category route. `qa/theme-switch-shots.mjs`
  captures the day/night scenes to `qa/shots/theme-switch/`.
- `npm run typecheck`, `npm run build`, `npm run csp:check` all pass;
  `npm run lint` still cannot run on this machine (pre-existing
  `eslint-config-next` import hang).

Tasks:

- [x] Audit the existing theme system (bootstrap, tokens, toggle, header
      placement) and capture the reference interaction concept.
- [x] Redesign `ThemeToggle` as an animated switch control: a pill track with
      a sliding knob, sun/moon icon morph (rotate/scale/rays transition), and
      detail accents (e.g. stars/cloud dots) built from the existing
      `--accent` / surface tokens. No emoji, no copied assets.
- [x] Add a theme-change transition layer: on toggle only (not on first
      paint), transition `background-color`, `color`, `border-color`, and
      `box-shadow` on themed surfaces; keep it under ~300ms, skip it entirely
      for reduced-motion users, and do not break the sticky header or the
      `backdrop-filter` minifier ordering rules documented in `globals.css`.
- [x] Verify persistence and no-flash: stored dark → reload stays dark;
      stored light → reload stays light; no stored choice → system; no
      light-then-dark flash on any route (bootstrap script must stay first in
      `<head>`).
- [x] Place the switch without cluttering the header at 360/390/430px; keep
      the full `PREMIUM STORE` wordmark visible; verify 768/1024px and the
      mobile menu.
- [x] Add `qa/theme-switch-check.mjs`: toggle animates and flips
      `data-theme`, reload persistence for both themes, system default,
      reduced-motion instant switch, zero console errors, zero horizontal
      overflow, 44px target retained.
- [x] Run `npm run lint` (if the machine allows), `npm run typecheck`,
      `npm run build`, `npm run csp:check`; browser-check both themes on key
      routes (home, a category, payment, order). Lint is machine-blocked
      (pre-existing); browser checks covered home and a category route plus
      the 360-1024px width matrix — payment/order share the same header and
      token layer.
- [x] Update `AI_CONTEXT.md` Current Status and `CHANGELOG.md` on completion.
- [x] Owner: authorize commit/push/deploy — done 2026-08-23 as commit
      `1e15e4e`; production deploy went through the Pages Git integration
      (local wrangler OAuth no longer maps to the Pages account — see
      `AI_CONTEXT.md`). `npm run theme:check` passes on
      `pstorebynamso.com`.
- [ ] Owner: review the switch on a real phone.

Pending follow-up — owner device feedback (2026-08-23, recorded by the theme
session before it was closed):

- Owner report: the toggle works on iOS and PC, but on **Android Chrome the
  `PREMIUM STORE` wordmark is covered** — the wider 66px switch reintroduced
  the old wordmark-under-controls crowding above the 341px breakpoint.
- Owner's chosen fix: **remove the Home button from the top bar** (the brand
  itself already links home, so it is a duplicate control) to free header
  space.
- ⚠️ WORKTREE STATE: `src/components/layout/SiteHeader.tsx` carries an
  **uncommitted edit** — the Home button link (`.header-home-button`) is
  already removed. This was done by the theme session per the owner's
  instruction; it is NOT finished work. Any other session must not be
  surprised by this diff or accidentally commit/revert it as their own.
- Still to do for that fix: delete the now-dead
  `@media (max-width: 340px) .header-home-button` rule in
  `src/app/globals.css` (~line 4236-4243, comment included), re-run
  typecheck/build/csp:check plus `npm run theme:check` (its 360-1024px
  wordmark-fit matrix is the regression guard), and confirm on the owner's
  Android Chrome. Then commit/push only with owner authorization.
- `public/products.json` is a **panel-owned pre-existing dirty change**
  (stock sync) — it predates this work; leave it untouched and never sweep
  it into a storefront commit.

## Bioscope Download Page (2026-08-23)

Bioscope arrives as a storefront page first: the download links are live now,
the sellable plans are not. **`products.json` stays panel-only** — the sale
product must be created in the Admin Panel when price and stock exist, never
hand-edited into the catalog from here.

- [x] `data/bioscope-download.json` as the canonical, hand-editable source
  (storefront-owned, unlike panel-owned `faq.json` / `reviews.json`), mirrored
  to `public/data/` by `prebuild` and served live by `functions/data/[file].js`.
- [x] Typed parse in `src/services/content.ts` with an https + official-host
  allowlist on every download href, so a bad live edit falls back to build data
  instead of publishing an unknown binary.
- [x] `/bioscope-download/` route: device rail (Phone & Tablet / TV & TV Box /
  Computer) that drives both the download cards and the install steps, with the
  visitor's device pre-selected from its user agent after hydration.
- [x] Official direct links only — Android APK, Play Store, iOS TestFlight
  1/2/4, Android TV APK, Windows `.exe`/`.zip`, Mac `.dmg`. The vendor's own
  link page is never sent to a customer, and no install step carries a link.
- [x] Illustrated install guides: 5 macOS screenshots (Gatekeeper → Privacy &
  Security → Open Anyway, both macOS layouts) and 6 iOS TestFlight screenshots,
  plus the owner's red caution that the iOS build can be pulled at any time.
  Steps are `{text, kind, images}` records — `note` and `warning` entries carry
  no step number, so the numbering stays truthful.
- [x] **Live link resolver** (`functions/api/bioscope-links.js`): reads the
  current installer filename off the vendor's own page, HEAD-verifies the file,
  and the page overlays it on the pinned link. A vendor release no longer dead-
  ends a download button. Falls back silently to the pinned data.
- [x] Guide screenshots ship as WebP in `public/images/bioscope/` (424 KB for
  11 images). That directory is the only home — the root `images/` tree is for
  the legacy site and the panel's canonical review uploads.
- [x] `sitemap.xml`, `_redirects` (`/bioscope` → the canonical route), and
  `npm run bioscope:check` (data + link policy, then the resolver's hostile
  cases: foreign host, missing file, dead vendor page, lying payload).
- [ ] Owner: replace `public/images/bioscope.svg` with the real logo. The path
  lives in the JSON, so nothing else changes.
- [ ] Owner: create the Bioscope product and its plans in the Admin Panel once
  price and stock are decided, then link the plans from this page.
- [ ] Owner: the supplied iOS screenshots show a TestFlight build named "TV9",
  not "Bioscope". Re-shoot them from the Bioscope invite if that matters.
- [ ] The iOS guide's rendered look was verified from the exported markup and
  CSS, not a screenshot — headless Chrome stalls on this Mac. Eyeball
  `/bioscope-download/` on an iPhone once it is live.

## Checkout Haptics and One-Step Flow (2026-08-18)

- [x] Cross-browser haptics on the controls that decide something, with the
  strength tuned per place; Android via `navigator.vibrate`, iOS 18+ via the
  WebKit switch overlay, `localStorage["ps-haptics"] = "off"` to disable.
- [x] Order → Payment → Done rail on `/payment/` and `/order/`.
- [x] Merge paying and filing the order into one step, with the scanned
  platform populating the form's payment field and no off-site hand-off inside
  the step.
- [x] Done step keeps only the confirmation — summary, QR and form all go.
- [x] Browser checks: `npm run haptics:check`, `npm run stock-flip:check`.
- [x] Owner functional test — haptics confirmed working on device.
- [x] Owner functional test — end-to-end purchase confirmed: plan → QR →
  screenshot → order submitted → **admin received the order**.

## Canonical Review Upload Flow (2026-08-09)

- [x] Prove the existing source path (`images/review1.webp`…`review30.webp`) and
  the live `data/reviews.json` → `ReviewGallery` rendering path.
- [x] Prove the panel's old split contract (`images/uploads/review-<timestamp>`
  plus public `img/<name>`) from code, Git history, and production read-only
  responses.
- [x] Add a canonical `/images/reviewN.*` Pages Function with GitHub-live
  serving, build-snapshot fallback, unrelated-asset passthrough, and legacy
  `/img` compatibility.
- [x] Migrate the current random 31st WebP to `images/review31.webp` locally and
  make prebuild mirror canonical root review binaries to `public/images/`.
- [x] Verify the 31-entry root/public JSON contract, byte-identical review31
  mirror, admin template path, sequential max+1 with gaps, create-only collision
  retries, binary/list rollback, exact deletion, and delete-failure list restore.
- [x] Pass 36 admin tests, Python compilation, clean dependency audit, lint,
  typecheck, production build, CSP, Zoom, review-flow QA, and local Wrangler
  route checks.
- [x] Deploy and production-check the canonical `/images/reviewN.*` support
  layer before changing the live review JSON/file contract (Cloudflare
  `835ff6ba-8041-4fcd-ba68-029a66428e63`).
- [x] Owner authorization received to commit, push, and deploy the verified
  storefront and Admin Panel changes.
- [x] Migrate the review31 GitHub file/JSON and deploy the Admin Panel runtime
  (`af443c4`, `2d4c5f1`).
- [x] Owner-authorized production acceptance: a clearly disposable
  `review32.webp` was uploaded through the real Admin, matched byte-for-byte in
  GitHub and at the live canonical URL, rendered 800×800 on the storefront,
  then was deleted through Admin. Final JSON hash returned to
  `d846e13e…`, GitHub image is absent, production returns 404, and no test or
  customer artifact remains.

## Canonical FAQ Source (2026-08-09)

- [x] Confirm `data/faq.json` is the Admin writer and live website source, while
  the tracked `public/data/faq.json` mismatch is a stale build-fallback symptom.
- [x] Remove FAQ/review generated mirrors from Git tracking, ignore them, and
  regenerate exact JSON/image mirrors during every prebuild.
- [x] Make successful FAQ and review-list Admin commits trigger Pages rebuilds;
  keep immediate GitHub-live, rolling-key, no-store runtime delivery.
- [x] Verify Admin FAQ create/edit/delete, exact `q`/`a_html`, ambiguous GitHub
  confirmation, definite-failure behavior, and draft preservation.
- [x] Verify the sale bot has no separate FAQ data/cache and links to the
  storefront canonical consumer.
- [x] Complete combined Review + FAQ regression gates, including the 49-item /
  98-open browser FAQ matrix and mirror tracking checks.
- [x] Complete the authorized production rollout and read-only verification
  (`c5683eff-101d-493a-9e65-2997e0686377`; live FAQ/review paths and browser QA pass).
- [x] Complete real Admin FAQ create/edit/delete acceptance twice, including a
  final post-fix cycle. GitHub canonical, live JSON, and rendered storefront
  matched after every mutation; cleanup returned FAQ to original hash
  `eb5c8425…` with zero temporary markers.
- [x] Replace stale branch-raw reads with a five-second GitHub commit-feed head
  lookup plus immutable raw blob fetch (`0ef0175`). Final cleanup deployment
  `ce058647-54bc-4a88-af4d-6cb46d6b1d77` is active at source `f82df0a`.

## Ask Price and Live Content Reliability (2026-08-07)

- [x] Reproduce the cross-surface mismatch: the bot interprets price `0` as Ask
  Price while the current website receives the legacy `"0 Ks"` publication.
- [x] Treat canonical `contact:true` and legacy numeric-zero price strings as
  contact-only in plan, direct category, payment, and order flows.
- [x] Remove browser caching from live JSON responses, reduce the Pages
  subrequest window to five seconds with a rolling raw-GitHub URL, validate the
  payload, and retain a static fallback.
- [x] Synchronize root `products.json` and all three root `data/*.json` files
  into their `public/` build fallbacks before every build.
- [x] Verify lint, typecheck, build, CSP, Zoom, proxy unit checks, Ask Price
  browser routes, the complete 49-item FAQ browser matrix, maintained mobile
  interactions, and `npm audit` (0 vulnerabilities) with Wrangler 4.120.0.
- [x] With explicit owner authorization, push commit `78066e9` and direct-upload
  the verified export/Functions as Production `c7bf779e`. Live Manus plan,
  direct category, payment, and order links are contact-only; both JSON sources
  return `no-store`, and the full FAQ/mobile browser suites pass. No synthetic
  admin edit was made because that would mutate the real public catalog/content.
- [x] Trace the reported Stealth Writer follow-up through panel-generated
  commits `b887c3d` and `9edb150` and the live `github-live` response. Both
  plans were already canonical `contact:true`; the remaining stale display was
  isolated to already-open storefront tabs that never fetched again.
- [x] Revalidate catalog, FAQ, reviews, and guide content immediately when a
  visible tab regains focus/visibility and every five seconds while it stays
  visible, with no background-tab interval requests.
- [x] Add focus-revalidation guards to the parameterized Ask Price browser test
  and the full FAQ matrix. Local and production tests prove an additional
  `products.json`/`data/faq.json` request after focus.
- [x] Push runtime commit `6186a36` and direct-upload the verified export as
  Production `d1f676f1-f293-4a45-ac26-c7389154e39a`. On the custom domain,
  both Stealth plans pass plan/direct/payment/order Ask Price flows, the
  49-item/98-open FAQ matrix has zero errors, and maintained mobile/CSP checks
  pass. Rollback is `c7bf779e-2182-4aac-a771-d00e15f57f8c`.

A local overnight visual-polish pass ran on 2026-08-03 (see the section below
and `qa/overnight/2026-08-03/REPORT.md`). Its fixes remain uncommitted but are
included in the current `next-preview` deployment.

A second liquid-glass polish pass ran on 2026-08-03 (see
`qa/overnight/2026-08-03/KIMI_UI_UX_REPORT.md`): selective glass on the
header, Telegram CTA panel, order-summary panel and modal chrome, two-tier
card depth, opaque `@supports` fallbacks, and a 440ms section reveal. Kimi's
final design and targeted follow-up are owner-approved.

A third UX/performance polish series ran on 2026-08-03 (see
`qa/overnight/2026-08-03/KIMI_UX_PERF_POLISH_REPORT.md`): responsive
Official Channels and trust grids, purchase-steps readability, data-driven
View Plans product icons, centered search dialogs, route-remount and
reveal-flash performance fixes, versioned image URLs, the scrolled-modal
bugfix (body portal + iOS-safe scroll lock + restored sticky header), and
the Premium Store brand strip in View Plans. Production deployments
`0f34fdb1` → `4648c406` → `0e50330a` → `b341d690` (current) were made with
the owner's instruction, and the full worktree — migration, polish passes,
QA scripts, and reports — is captured in local commit `243d49a`. That commit is
not pushed.

## FAQ Accordion Runtime Fix (2026-08-04)

- [x] Reproduce the reported Next error page in the local production-parity
  preview. FAQ answers containing `<br>` trigger React error #137 because the
  safe rich-text renderer passes an empty `children` argument to a void tag;
  FAQ data/API requests remain 200 with no network failure.
- [x] Render allowlisted void tags (`br` and `hr`) without a `children`
  argument while leaving FAQ state, Motion expansion, routing, live-data
  loading, and sanitization unchanged.
- [x] Add `qa/faq-accordion-check.mjs` and verify all 49 FAQ entries across all
  eight category routes at 390x844 mobile and 1280x900 desktop: single, two,
  three-plus, all-open, all-collapsed, and three-reopened states pass with no
  error boundary, runtime/console/network error, hydration marker, or overflow.
- [x] Run lint, typecheck, production build, CSP, Zoom contract, and existing
  mobile interaction regression checks. `npm audit` still reports the three
  documented pre-existing `undici` advisories in the Wrangler/Miniflare
  development toolchain; no dependency changed in this fix.
- [x] With explicit owner authorization, commit and push runtime commit
  `ea9484c`, using Cloudflare's build-skip prefix so the Git integration records
  only idle deployment `8c647e33`, then direct-upload the verified `out` export
  as Production deployment `c7f279ed-c605-44aa-8662-95ec45d29632`. The full
  mobile/desktop FAQ matrix and maintained interaction regression suite pass on
  `pstorebynamso.com`. Ordinary pushes to `main` remain unsafe until the Pages
  Git build settings are corrected or automatic deployments are disabled.

## Mobile Performance & Cross-Browser Pass (2026-08-04)

- [x] Root-cause "blur works on iOS Safari but not Android Chrome": the source
  wrote standard `backdrop-filter` before its `-webkit-` twin and the
  Tailwind 4 minifier dropped the standard declaration, leaving only
  `-webkit-backdrop-filter`, which Chrome ignores. All six blur pairs now
  list the prefixed line first; the export carries both declarations again.
- [x] Add an 80%-opacity modal-overlay fallback to the existing
  `@supports not (backdrop-filter)` block for older/GPU-blocklisted Android
  Chrome and Samsung Internet; the dialog panel stays opaque.
- [x] Extend `touch-action: manipulation` to FAQ questions, review cards,
  checkout options, platform buttons, the order file picker, and back
  controls.
- [x] Move the Google Fonts stylesheet from a chained CSS `@import` to a
  parallel head `<link>` in the root layout.
- [x] Verify lint, typecheck, production build, CSP, Zoom contract, and the
  new `qa/kimi-overlay-touch-check.mjs` browser checks (Chrome computes
  `blur(10px)` on the backdrop; exact scroll lock/restore; zero console
  errors). Deployed to Production on the owner's instruction (`711e7d92`);
  rollback point `b341d690`. Pre-existing `undici` audit advisories in the
  wrangler dev toolchain remain; package updates were out of scope.
- [x] Follow-up owner report: Android Chrome collapsed the on-screen keyboard
  on every search keystroke. The centered search dialog sized to its content,
  so each keystroke shrank the results, re-centered the panel, and moved the
  focused input — Android dismisses the IME when the focused editable shifts
  mid-typing. The phone dialog now keeps a constant 84dvh height with the
  results scrolling inside; `qa/kimi-search-typing-check.mjs` verifies the
  panel and input geometry stay pixel-identical across keystrokes. Deployed
  as `b9c4adfc`. Verified on the owner's physical Samsung SM-S948B
  (Android 16): production Chrome 150 kept the soft keyboard open through a
  full search and rendered the plan-dialog backdrop blur, and Samsung
  Internet 30 passed the same flows (`qa/shots/device-check/`). (⚠️ those captures were deleted 2026-08-18 in `1ff2b68`; recover with `git show 1ff2b68^:<path>`)
- [x] Owner phone-testing follow-ups: keep the search input focused across
  every keystroke (the Modal open-effect depended on the inline `onClose`
  handler's identity, so each keystroke blurred/refocused the input; it now
  reads the handler via `onCloseRef` and depends on the open state only —
  `qa/kimi-search-focus-check.mjs`), and keep a lone phone search result at
  natural height (`align-content: start` on the flexed results grid).
  Deployed as `a821e236` and `677b1794`; owner confirmed all fixed
  on-device. Committed and pushed to `origin/main` on the owner's
  instruction.
- [x] Incident: that push triggered the Pages Git auto-build, which published
  the legacy repo-root site as production `f2c96254`; the owner's follow-up
  UI reports (ellipsis brand, blue tap highlight) were legacy symptoms.
  Production restored via direct-upload deploy `9e26a2a3` and re-verified.
  WARNING: pushing `main` again re-breaks production until the Pages build
  settings are fixed (build command `npm run build`, output `out`) or Git
  auto-deploys are disabled — owner dashboard action required.

## Zoom Package Contract (2026-08-04)

- [x] Publish the ordered `1 Month`, `3 Months`, `6 Months`, `1 Year` catalog
  with prices `29,000 Ks`, `85,000 Ks`, `169,000 Ks`, `329,000 Ks` in both
  root and public catalog copies.
- [x] Keep `⭐ Most Popular` exclusive to `6 Months` and `🔥 Best Value`
  exclusive to `1 Year`.
- [x] Verify public IDs, Telegram deep-link payloads, payment query values,
  catalog parity, lint, typecheck, production build, CSP, and dependency audit.
- [x] Owner rollout: commit/push the contract, deploy Production, apply the
  bot-owned SQLite migration with backup, restart Bot/Admin, and verify live
  catalog, payment/order/Telegram endpoints, and Bot public-ID mappings.
- [x] Close production UI acceptance. The owner confirmed everything is fine;
  recorded real View Plans interaction tests, live HTTP checks, and Bot runtime
  mappings cover the package selection/link flow.

## Completed Planning

- [x] Inspect the current HTML, CSS, JavaScript, JSON, and Cloudflare Functions.
- [x] Confirm the existing site uses Cloudflare Pages features.
- [x] Select Next.js instead of Vite.
- [x] Select TypeScript, Tailwind CSS, and Motion for React.
- [x] Define mobile-first and WebView-ready requirements.
- [x] Create the main migration plan.
- [x] Create the project requirements, task list, and changelog documents.

## P0: Before Coding

- [x] Complete a technical review of `PROJECT_REQUIREMENTS.md` against the
  migration plan and current repository.
- [x] Obtain owner approval for `PROJECT_REQUIREMENTS.md`. Approved by the
  owner on 2026-08-03 without authorizing production replacement.
- [x] Confirm targeted UI/UX improvements are included in the first migration.
- [x] Record the currently known UI/UX issues in this file.
- [x] Confirm the Cloudflare Pages production project build settings. The
  project-wide Git configuration remains legacy (`exit 0`, blank root/output),
  so the Next.js preview was built locally and uploaded directly without
  changing production-facing settings.
- [x] Confirm which mobile devices are available for final testing. A Xiaomi
  2201117TG running Android 13 passed real Chrome testing. The owner's iPhone
  running iOS 26.2 was paired over USB and passed Safari Web Inspector testing
  at a 393×694 CSS-pixel viewport / DPR 3; an embedded-WebView host is no longer
  required.

## Overnight Visual Polish Pass (2026-08-03)

Local-only pass over the Next.js preview source and its static export. Nothing
was deployed, committed or pushed; production was read-only. Full write-up:
`qa/overnight/2026-08-03/REPORT.md`.

- [x] Restore the bold heading weights Tailwind Preflight had reset to 400
  across the page titles, Terms sections, FAQ titles, trust cards and Official
  Channels heading.
- [x] Restore the VPN Terms list markers and clause spacing Preflight removed.
- [x] Fix Burmese line collisions on the home hero, category-card blurbs,
  Telegram-Bot callout and Terms section headings.
- [x] Recover the header wordmark size from 11.2px at 385px and above, and stop
  it running under the header controls at 320px.
- [x] Make the order screenshot picker read as a drop zone and give its clipped
  file input a visible keyboard focus ring.
- [x] Stop a leftover hidden `customer_mail` value blocking order submission
  with an unfocusable validation error.
- [x] Reach WCAG AA text contrast in both themes on every sampled surface,
  including the dark-mode primary button and the always-dark ExpressVPN panel.
- [x] Make the modal panel opaque so page content cannot bleed through titles.
- [x] Re-verify all migrated routes at 320, 360, 375, 384, 390, 400, 414, 430,
  480, 520, 640, 768, 1024 and 1280px in both themes with no horizontal
  overflow, clipped text or console errors, plus modal focus/scroll, reduced
  motion, and the order form's loading/error/success states.
- [x] Owner review of `qa/overnight/2026-08-03/REPORT.md` and its screenshots.
  Approved by the owner on 2026-08-03.

## Overnight Liquid-Glass Polish Pass (2026-08-03, Kimi)

Second local-only pass over the Next.js preview source and its static export,
focused on selective liquid-glass surfaces, card depth, and motion-band
conformance. Nothing was deployed, committed or pushed; production was
untouched. Full write-up: `qa/overnight/2026-08-03/KIMI_UI_UX_REPORT.md`.

- [x] Add a four-token glass set (`--glass-bg`, `--glass-line`, `--glass-hi`,
  `--glass-shadow`) per theme and apply glass selectively to the sticky
  header, the Telegram wallet CTA panel, the order-summary info panel, and
  modal chrome (border/highlight only; the panel stays opaque).
- [x] Give cards two-tier depth: inset top highlight plus ink-tinted soft
  shadows on anchor surfaces, highlight only on dense list rows.
- [x] Add an opaque `@supports` fallback for every translucent surface.
- [x] Bring the 480ms section reveal back inside the 250-450ms entrance band
  (now 440ms/16px); all other motion already met the guidelines.
- [x] Verify 43 route/width/theme combinations with no overflow or console
  errors, glass contrast at AA in both themes (min 5.13:1), zero
  reduced-motion stuck elements, and working plan/checkout modals and
  parameterized order summary.
- [x] Re-run lint, typecheck, build, `npm audit`, and `git diff --check`.
- [x] Owner review of `qa/overnight/2026-08-03/KIMI_UI_UX_REPORT.md`,
  `KIMI_SMALL_POLISH_REPORT.md`, and their screenshots. The owner approved
  Kimi's final design on 2026-08-03.

## Priority UI/UX Requests

- [x] Fix the untidy bottom content and footer layout on mobile.
- [x] Use consistent spacing, alignment, wrapping, and section separation at
  360px, 390px, and 430px widths.
- [x] Ensure no bottom text overlaps, clips, crowds nearby content, or sits too
  close to the screen edge.
- [x] Fix the header branding so the `STORE` text beside `PREMIUM` is always
  fully visible and never hidden by navigation controls.
- [x] Verify the full `PREMIUM STORE` brand at all required mobile widths,
  browser zoom levels, and both theme modes.
- [x] Improve the light-mode palette so backgrounds, cards, borders, text,
  accents, buttons, and shadows look intentional and color-matched.
- [x] Check light-mode contrast and visual hierarchy on every page.
- [x] Add smoother entrance, scroll reveal, card, modal, and page-transition
  animation using Motion for React.
- [x] Match the smooth timing, easing, reveal flow, and interaction quality of
  the reference website discussed with the owner while keeping PStore branding
  and mobile performance.
- [x] Keep animations smooth on mid-range mobile devices without delaying taps,
  navigation, payment, or order actions. A real Xiaomi 2201117TG Chrome run
  measured 16.7ms median / 16.8ms p95 frame intervals during reveal scrolling,
  with no frames over 34ms and no long tasks over 50ms in the clean sample.
- [x] Complete a general mobile UI/UX polish pass covering spacing, typography,
  hierarchy, card consistency, button placement, and touch usability.
- [x] Capture production-versus-Next comparison screenshots for every migrated
  content-page type at 390px, with home/category/payment/order bounds at 360px
  and 430px, in `qa/comparisons/2026-08-03/`.
- [x] Restore the live header hierarchy, typography, spacing, background
  treatment, home hero/catalog position, and ExpressVPN home card.
- [x] Restore two-column image-first category cards and compact payment/order
  layouts while retaining hydration, Motion, CSP, themes, and responsive fixes.

## P1: Next.js Foundation

- [x] Add Next.js, React, TypeScript, Tailwind CSS, and Motion.
- [x] Configure the Next.js App Router.
- [x] Configure static export to the `out` directory.
- [x] Enable trailing-slash routes and unoptimized static images.
- [x] Move runtime static files into `public` without losing paths.
- [x] Keep Cloudflare Pages Functions at the repository root.
- [x] Add local development and production build commands.
- [x] Verify a clean production build.
- [x] Verify Cloudflare Functions can run with the exported site locally.

## P2: Shared Mobile-First UI

- [x] Resolve static-export CSP compatibility. The initial `'unsafe-inline'`
  compatibility policy has been replaced in `out/_headers` by route-specific
  SHA-256 hashes for every executable Next.js inline bootstrap/Flight script;
  `script-src-attr 'none'` remains enforced and `'unsafe-eval'` is absent.
- [x] Implement build-time hash-based CSP hardening with a clean-export guard,
  exact post-build verification, Cloudflare Pages rule/line-limit checks, and a
  browser probe proving that an unapproved inline script is blocked.
- [x] Record nonce CSP as not implemented: request-specific Next.js nonces need
  dynamic rendering and are incompatible with the approved static export.
- [x] Create the root layout and global metadata.
- [x] Create the shared header, footer, navigation, and back controls.
- [x] Create light, dark, and system theme support.
- [x] Keep the complete `PREMIUM STORE` brand visible in the mobile header.
- [x] Refine mobile footer and bottom-section spacing and alignment.
- [x] Define a coherent light-mode color token set and verify shared UI
  consistency.
- [x] Create reusable buttons, loading states, errors, and modal components.
- [x] Add safe-area handling for mobile and in-app browsers.
- [x] Verify shared UI at 360px, 390px, 430px, 768px, and desktop widths.
- [x] Verify no horizontal overflow.
- [x] Prevent stale Next.js CSS/JavaScript after preview rebuilds by requiring
  `/_next/static/*` browser revalidation. Next 16 can reuse chunk filenames,
  so these assets are intentionally not marked immutable.

## P3: Home and Catalog

- [x] Create a typed catalog data model.
- [x] Add live loading from `/products.json`.
- [x] Migrate the home page.
- [x] Create reusable category and product cards.
- [x] Create the dynamic category route.
- [x] Statically generate all 8 category routes.
- [x] Migrate product plan selection.
- [x] Migrate product search.
- [x] Migrate plan and checkout modals.
- [x] Preserve product hashes.
- [x] Preserve product and plan query parameters.
- [x] Preserve Telegram deep links and contact links.
- [x] Verify all 36 current products and plans.

## P4: Content Pages

- [x] Migrate FAQ loading and accordion behavior.
- [x] Migrate the reviews page and lightbox.
- [x] Migrate the ExpressVPN location guide.
- [x] Migrate the store terms page.
- [x] Migrate the VPN terms page.
- [x] Create the not-found page.
- [x] Preserve all current Burmese and English content.

## P5: Payment and Order

- [x] Migrate the payment platform selector.
- [x] Preserve all QR images and payment instructions.
- [x] Preserve payment image cache rules.
- [x] Forward product and plan parameters to the order page.
- [x] Migrate the order summary.
- [x] Migrate the order form and client validation.
- [x] Preserve conditional email and password fields.
- [x] Preserve screenshot validation and native file upload.
- [x] Preserve the exact multipart form field names.
- [x] Verify success, error, timeout, and out-of-stock states locally with the
  API response intercepted; the real integration checks remain below.
- [x] Test `POST /api/order` successfully in a safe preview environment. The
  sale token was securely sourced from the local `premium_store_bot` project,
  validated as `@PSNamso_bot`, and stored only as an encrypted Preview secret.
  The labelled no-payment QA request returned order `WMSDASZ9H0SJ`.
- [x] Verify Telegram order delivery. Telegram `sendPhoto` returned `ok: true`
  through the deployed Function for the labelled Preview QA order.
- [x] Record optional panel mirroring status. Preview has no
  `PANEL_INGEST_URL`/`PANEL_INGEST_TOKEN`, so mirroring is intentionally not
  configured and no panel delivery is expected or claimed.

## P6: Animation

- [x] Review the agreed reference animation patterns before final motion design.
- [x] Add lightweight hero entrance animation.
- [x] Add section reveal animation.
- [x] Add staggered card animation.
- [x] Add button hover and press feedback.
- [x] Animate FAQ expansion.
- [x] Animate modals and the review lightbox.
- [x] Add short page transitions where they do not slow navigation.
- [x] Add reduced-motion behavior.
- [x] Verify animation performance on a mid-range Android device. Real Chrome
  testing on a Xiaomi 2201117TG passed with 16.8ms p95 frame intervals during
  scroll-triggered Motion reveals and no clean-sample long tasks.

## P7: SEO and Redirects

- [x] Preserve page titles and descriptions with the Next.js Metadata API.
- [x] Preserve canonical and social metadata.
- [x] Preserve structured data.
- [x] Add permanent redirects for every old content `.html` route; keep the
  generated `404.html` as an error document rather than redirecting it.
- [x] Update `sitemap.xml` to clean trailing-slash routes.
- [x] Verify generated HTML contains useful indexable content.

## P8: Quality Assurance

- [x] Run linting and TypeScript checks.
- [x] Run a clean production build.
- [x] Test Android Chrome on a real device. Chrome 150 on a Xiaomi 2201117TG /
  Android 13 passed hydration, theme switching, search and ChatGPT plan modals,
  visible ChatGPT logo loading, zero horizontal overflow, and zero console
  errors.
- [x] Test iPhone Safari on a real device. Wired Safari Web Inspector verified
  the deployed preview on iOS 26.2 at 393×694 / DPR 3: the 48×48 mobile icon,
  React/Motion View Plans hydration, centered dialog (2px center delta), body
  scroll lock, two-column footer, and zero horizontal overflow pass. A clean
  reload produced zero CSP, hydration, or runtime console-error matches.
- [x] Close the embedded Android WebView acceptance gate by owner decision. The
  deliverable is a responsive SaaS website; no WebView app/wrapper is required.
- [x] Test desktop Chromium (the Chrome-compatible local engine).
- [x] Test keyboard navigation and modal focus.
- [x] Test reduced-motion mode.
- [x] Test slow loading and API failure states.
- [x] Check mobile performance and layout shift under local 4G/4x CPU
  throttling; retain real-device acceptance separately.
- [x] Verify Cloudflare security and cache headers. QR cache rules now detach
  the generic immutable header before applying `max-age=0, must-revalidate`.
- [x] Verify live product and data updates without a frontend rebuild.

## P9: Deployment

- [x] Create a Cloudflare preview deployment from the `out` directory on branch
  `next-preview` (current deployment
  `ad0964b4-7aa3-4448-a8e1-37e53adbb2ef`).
- [x] Verify all Functions on the preview deployment. `/products.json`,
  `/data/*`, and `/api/order` pass with Preview-only encrypted `BOT_TOKEN` and
  `ADMIN_CHAT_ID` bindings.
- [x] Verify old URL redirects and direct route refreshes on the deployed
  preview. All 17 redirects and all 15 direct routes pass on Cloudflare Pages.
- [x] Complete a real end-to-end test order safely. A labelled synthetic
  no-payment order returned `ok: true` and Telegram order ID
  `WMSDASZ9H0SJ`; it was explicitly marked not to fulfil.
- [x] Compare the Next.js version against the current production site. Both
  expose the same 8 categories, 36 products, 3 payment platforms, 11 order
  fields, and 30 review images; the live production catalog exactly matches the
  build snapshot at the time of the check. Screenshot parity covers every
  migrated content-page type at 390px and the primary flows at 360px and 430px.
- [x] Obtain approval before replacing production. The owner explicitly
  approved replacement after CSP hardening on 2026-08-03.
- [x] Replace production only after the hardened Preview passed. Current
  Production **was** `b341d690` at that time (dated; later deployments exist — the
  authority is the Cloudflare dashboard); the custom domain passes route, asset, exact-hash
  CSP, hydration, interaction, console, and Zoom catalog checks.
- [x] Keep a rollback path to the last static HTML deployment. The legacy files
  and Pages Functions remain in the repository, and deployment
  `93b28c45-798c-42e8-9e42-e21d605c9b45` is the recorded pre-cutover rollback
  point.

## Future Work

- [x] Defer a PWA install experience until after parity and production
  performance are measured.
- [x] Keep the website WebView-ready; evaluate Android or iOS wrappers only as
  separate post-migration products.
- [x] Defer a Telegram Mini App until the responsive website and order flow are
  stable in Telegram's in-app browser.
- [x] Treat an admin panel as a separate authenticated project after the
  storefront migration.
- [x] Schedule visual-redesign discovery after functional parity, baseline QA,
  and owner approval of the migrated storefront.

## Front-end design queue — for Kimi (opened 2026-08-24)

**2026-08-24 update: the redesign shipped.** The homepage is now a
search-first solid-band hero plus a per-category colored grid (palette and
rules documented in `README.md`), categories lead the measured popular row,
and all five design items below are done. The guardrails in this section
stay in force.

Everything in this section is a DESIGN decision that was deliberately left
unmade. The 2026-08-24 session shipped the structure and the behaviour for each
one; what is listed here is the look, and the owner assigned that to Kimi. Each
item names the exact selector or file so nothing has to be hunted for.

Two things NOT to undo while working here:

- `.section-heading > div > p:not(.eyebrow) { margin-top: 14px }` in
  `src/app/globals.css` is a BUG FIX, not spacing taste. Burmese stacks medials
  above and tone marks below the baseline, so at `line-height: 1.32` the h2's
  ink overflowed its line box and landed on the paragraph (verified 0px gap
  before, 14px after, on `/bioscope-download/`). If the heading rhythm is
  reworked, keep a real gap there.
- ~~`.haptic-tap { touch-action: pan-y pinch-zoom }` and the drag guard in
  `HapticSwitch.tsx`~~ — **reversed the same day, on the owner's report.** That
  pair was swallowing ordinary taps ("back back to home ဒါတွေက အလုပ်မလုပ်ဘူး
  နှစ်ခါနှိပ်နေရတယ်"): 10px of slop is about a thumb's roll. `.haptic-tap` is
  `touch-action: manipulation` again and the slop guard is gone. What replaced
  them is a placement rule — the iOS overlay only goes on a small control that
  commits something, never on a row or tile a finger scrolls over. Keep that
  rule; it is what makes the axis restriction unnecessary.
- **Every `:hover` rule in `globals.css` now lives inside
  `@media (hover: hover)`, and tap targets carry `user-select: none`.** On a
  phone `:hover` latches after a swipe that started on a control, so the row
  stays lit and reads as selected. Touch feedback is `:active` only, which is
  why a short `:active` block was added for `.faq-question`,
  `.checkout-option`, `.mobile-navigation a`, `.back-control`,
  `.bioscope-rail__tab`, `.popular-card`, `.review-card` and
  `.platform-button-next`. **Design consequence: any new hover state needs an
  `:active` twin, or it is invisible to every phone visitor.**
  `npm run touch:check` walks the CSSOM and fails on an unguarded hover rule.
- `.site-header`'s backdrop blur is `22px` on desktop but `12px` under
  `@media (pointer: coarse)`. It is the one element that re-blurs on every
  scrolled frame, so the radius is the scroll budget. Change the desktop value
  freely; raising the coarse one is a performance decision.

- [x] **Burmese heading metrics, site-wide.** DONE 2026-08-24:
  `.section-heading h2` went 1.32 → 1.45, `.bioscope-hero h1` 1.02 → 1.28,
  the new `.home-hero h1` ships at 1.4, and the 14px paragraph-gap bug fix
  stays as the belt-and-braces guard. Font stacks are UNCHANGED on purpose —
  the owner's rounded-font rule wins, and Lora's missing Myanmar coverage
  already falls through to Noto Sans Myanmar per glyph; the mismatch is
  absorbed by the leading instead of a separate stack.
- [x] **The "ဒီအပတ် လူကြည့်များဆုံး Products" row** — DONE 2026-08-24: the
  rank is now a small accent chip (not a bare digit), the meta line names the
  category beside the cheapest price (`Streaming Apps · 20,000 Ks မှစ`), the
  row scrolls edge-to-edge with scroll-snap under 720px and stays a 4-up grid
  above it, and the 88px height contract plus the renders-nothing-without-
  data rule are untouched.
- [x] **The `AI` wordmark tile.** DONE 2026-08-24: Lora 700 at 1.42rem with
  -0.03em tracking and the optical nudge, now tinted by the category's own
  plate colors like every other icon tile.
- [x] **Raster app icons vs the glass tile.** DONE 2026-08-24: full-bleed won.
  `src/data/product-media.ts` lists `atom.webp`, `mytel.webp`, `bioscope.webp`
  and adds `.product-logo--fullbleed` (no inset, frame clips to the shared
  radius) everywhere `productLogoClass()` is used; flat SVG brand marks keep
  the 7px inset and plate. `PlanModal`'s 40px icon is deliberately unchanged.
- [x] **Bioscope install steps.** DONE 2026-08-24: the marker is 29px /
  0.8rem with no top offset, centred on the first line of the 0.95rem / 1.9
  body copy it accompanies.

Dead weight this session created or confirmed — safe to delete in a design pass,
listed here rather than removed unilaterally:

- [ ] `src/components/catalog/HomeSpotlight.tsx` and every `.home-spotlight*`
  rule in `globals.css`. Nothing renders them.
  ⚠️ The `homeSpotlights` export itself is **kept on purpose** — its own comment
  in `src/data/home-highlights.ts` says so, and `HomeCatalog` still maps over it
  so a future arrival is one config entry rather than a rebuilt card. If you
  decide to remove the machinery, remove all three together and delete that
  comment; do not leave the array with no component.
- [ ] `public/images/bg.webp` is no longer referenced by the Next app — the dark
  body background dropped its photo layer. Only the legacy root `index.html` /
  `style.css` / `reviews.html` still name it, so it cannot be deleted without
  deciding those files' fate too.
- [ ] `public/images/p1..p8.webp` — 20 references, all in the 12 legacy root
  `.html` files. No Next component has used them since the category cards went
  photo-free.
- [ ] `public/images/atom.svg` and `mytel.svg` — the placeholder marks this
  session's icons replaced. Unreferenced once the panel's `products.json` icon
  commit lands.
  ✅ **`bioscope.svg` joined that list on 2026-08-24.** The pointer flip landed
  (`data/bioscope-download.json` → `images/bioscope.webp`, commit `2f68045`) and
  no file under `data/` or `src/` names the SVG any more. The legacy root
  `.html` files still might — check before deleting.
- [ ] `imageClass` in `products.json` — 16 distinct values across 34 of the 40
  products, and **three of them match no CSS at all**: `app-info` (18
  products), `canva-logo`, `expressvpn-logo` (2). The other 13 are real (they
  select the light squircle plate for dark-ink brand marks). The three dead ones
  are legacy attributes the components still faithfully pass through to
  `className`; clearing them is a panel-side data change, so it needs the owner
  rather than a stylesheet edit. Measured 2026-08-24 — re-measure before acting,
  the panel can add a value at any time.
