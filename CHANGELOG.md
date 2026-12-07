# Changelog

## Unreleased

- Added the December 7 customer review photo.
- Added the December 5 customer review photo.
- Added two customer review photos and ordered the gallery newest first.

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

### Sequential page zoom (2026-11-10, test preview)

- Match the owner's selected motion style: shrink/fade the outgoing page over
  300ms, then settle/fade the incoming page from 106% over 600ms. Keep the
  header still and initial content immediate. Search result navigation uses
  the same transition. Older browsers receive a Web Animations fallback;
  reduced motion and interrupted navigation remain supported.
- Upload to the existing Cloudflare test preview. Production is unchanged by
  this follow-up. Physical phone acceptance remains pending.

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


### Motion transitions (2026-11-10, test preview)

- Add quick transitions to page navigation, plans/search/review dialogs, FAQs
  and the category menu. Keep initial content immediate and disable the new
  motion for reduced-motion preferences.
- Keep dialog focus and scroll locking active through exit, restore focus on
  closure or rapid reopen, and use client navigation for homepage category and
  trending links without prefetching. Replace search-field width animation
  with a short fade/translation. Uploaded to the existing Cloudflare test
  preview with owner authorization; pages and assets are verified. Production
  is unchanged. Phone visual acceptance remains pending.

### Product detail shortcut (2026-11-10)

- Double-tapping any product title on its detail page opens the existing View
  Plans dialog. Normal title appearance and inline plan selection remain.
  Uploaded to the Cloudflare test preview for phone acceptance.

### Homepage performance preview (2026-11-10)

- Show hero copy and sections immediately and stop offscreen carousel autoplay.
  Retain the rotating hero. Preview testing is pending phone acceptance.

### Website source consolidation (2026-11-10)

- Imported the current website from `newsite_clean/orbit` into the existing Git
  project, including its homepage, category/product pages, order design, local
  fonts and public assets. Kept the Desktop source and a recoverable snapshot
  of the retired frontend and local edits.
- Retained catalog/content/image ownership, exact Pages Functions, Git history
  and index, and dependency lockfile. Added current route/asset, offline commerce
  and preservation checks. Allowed the new self-hosted fonts in strict CSP.
- Adjusted internal footer links, device detection and curated static slugs to
  satisfy this project's lint rules and retain redirect targets with both
  catalog snapshots. No production deployment occurred.

### Added

- A search-first homepage redesign. The hero is now a full-bleed solid
  plum-indigo band with a left-aligned Burmese headline and a wide white
  search field (with a ⌘K hint on keyboard devices) instead of the centered
  poster-style hero; the field opens the same hardened search dialog the
  header has always used, which now also answers Burmese-script and
  misspelled queries ("နက်ဖလစ်", "chat gpt", "netflex") through a
  storefront-owned alias map. The category grid leads the page ahead of the
  measured "most viewed this week" row, every category card is one shared
  layout differentiated only by its color family (rose Streaming, periwinkle
  AI, deep-navy VPN in both themes, mint Mobile Data, cream Music, sky
  Creative & Work), and each card states plainly in Burmese what the category
  holds. The popular row scrolls edge-to-edge on phones, settles into a 4-up
  grid from 720px, carries a proper rank chip, and names the category beside
  the cheapest price. The trust row goes monochrome so the grid keeps the
  color stage, and the owner's real Atom, Mytel and Bioscope app icons now
  fill their tiles edge to edge instead of sitting inset like the flat brand
  marks. Palette tokens and the design rules are documented in `README.md`.
- An animated light/dark theme switch in the header, replacing the plain
  Sun/Moon icon button. The pill track is a small painted scene — a day sky
  with drifting clouds that cross-fades into a night sky with rising stars —
  while the knob morphs from a glowing sun into a cratered moon as it slides
  across. Every toggle also cross-fades the whole page's backgrounds, text,
  borders, and shadows instead of snapping, and reduced-motion users get an
  instant swap. The switch flips Light ↔ Dark directly, keeps the existing
  `ps-theme` persistence and system default, and reloads stay flash-free.
- A Bioscope download page at `/bioscope-download/`. One device rail — Phone &
  Tablet, TV & TV Box, Computer — drives both the download list and the install
  steps beneath it, and the visitor's own device is selected for them from the
  user agent. Every action is an official direct link (Android and Android TV
  APKs, Play Store, the three iOS TestFlight slots, Windows installer and zip,
  Mac disk image); the walkthroughs are written here and link nowhere. The
  macOS and iOS guides are illustrated with eleven screenshots and carry the
  caution that the iOS build can be withdrawn at any time. Links, copy, steps
  and screenshots come from `data/bioscope-download.json`, which is served live
  like the FAQ and review data and re-validated on arrival against an
  https-only official-host allowlist.
- Download links that follow Bioscope's releases. Bioscope publishes every
  update under a new filename, so a Pages Function reads the current filename
  off their own page, verifies the file answers, and the page overlays it on the
  pinned link — with the pinned link kept whenever that lookup fails.
- A "New" spotlight card above the home category grid, driven by
  `src/data/home-highlights.ts` — which now also supplies the ExpressVPN guide
  tile that used to be written by hand inside `HomeCatalog`.

- A mobile-first Next.js App Router shell with persistent light, dark, and
  system themes, accessible navigation, reusable status states, and
  Motion-based modals.
- A typed live catalog that starts with indexable static content and revalidates
  `/products.json` without requiring a frontend rebuild.
- The migrated home page and eight statically exported category routes.
- Product search, product hash links, plan selection, fresh checkout stock
  checks, Telegram bot deep links, and website-payment query forwarding.
- Live FAQ accordions, the customer-review gallery and lightbox, the ExpressVPN
  location guide, both terms pages, official-channel panels, and a branded
  not-found page.
- Migrated payment selection for KBZPay, WavePay, and AyaPay with the current QR
  assets, instructions, payment warnings, and order-query forwarding.
- A mobile-first order form that preserves catalog prefill, conditional account
  fields, stock warnings, native screenshot upload, API response guidance, and
  the existing multipart submission contract.
- Lightweight Motion entrances, viewport reveals, staggered cards, modal and
  lightbox transitions, FAQ expansion, and short route transitions with a
  no-animation path for reduced-motion users.
- Preserved route metadata and home structured data, aligned the sitemap with
  canonical trailing-slash URLs, and added permanent redirects from every
  legacy content `.html` URL to its clean route.
- Production-versus-Next mobile comparison screenshots for the home and
  Creative Apps pages at 360px, 390px, and 430px.
- Physical-button tap feedback on the controls that decide something —
  plan rows, checkout links, payment platform pickers, the order submit and its
  success/failure outcome, dialog and navigation toggles, FAQ rows and review
  cards — with the strength tuned per place. Android (Chrome, Firefox, Samsung
  Internet, DuckDuckGo, Edge) uses `navigator.vibrate` on press-down; iOS and
  iPadOS, where no browser implements that API, get the WebKit switch haptic
  through an invisible `<input type="checkbox" switch>` laid over each button.
  `localStorage["ps-haptics"] = "off"` disables the lot.
- An Order → Payment → Done progress rail across the payment and order pages,
  with the order outcome scrolled into view when it lands.

### Changed

- Paying and filing the order are one step. The order form now renders under
  the QR panel on `/payment/`, so a customer never leaves the page between
  transferring and attaching the screenshot, and the platform they scanned
  fills the form's payment field. The Telegram and Messenger hand-offs that sat
  between those two halves are gone — contact is offered on the success panel,
  after the order exists, together with what the admin will do next. The
  Telegram bot top-up route stays. A single `CheckoutFlow` owns one live
  catalog subscription for the whole step, so its payment and order guards can
  no longer disagree, and a plan that sells out mid-session drops the QR
  without ever unmounting a form the customer has already started.

### Fixed

- Owner follow-up pass on the 2026-08-24 redesign. The theme toggle no longer
  stutters or dims: the cross-fade now animates only surfaces
  (`background-color`, `border-color`, `fill`, `stroke`), because walking every
  label's `color` through a mid-grey was the visible dimming and animating
  `box-shadow` on every element was the jank. A drag on the theme switch that
  buzzed without switching now activates it — the haptic overlay's committed
  toggle fires `change` without a click, so the host is activated from there.
  The header's search icon is gone from the home page only (the hero field is
  the same dialog's other door), category card blurbs wrap in full at a
  slightly smaller size instead of truncating mid-word, the plan dialog's
  close button is a bare cross without the circle, and the hero search hint is
  just "App သို့မဟုတ် service အမည်နဲ့ ရှာပါ". A swipe that starts on a View
  Plans button scrolls the page again instead of opening the plans dialog —
  the draggable WebKit switch overlay is off that button for good, and
  `touch:check` now asserts the swipe scrolls. The five-second live poll no
  longer re-renders unchanged FAQ/review/download sections (same-reference
  compare, as the catalog hook already did), which was the refresh-like hitch
  when a poll landed mid-scroll. Meitu's tile uses the owner's real pink app
  icon (`meitu.webp`, full-bleed like Atom/Mytel/Bioscope); the panel should
  keep `images/meitu.webp` as the image path when it next republishes
  `products.json`.
- Refresh catalog, FAQ, reviews, and guide data in already-open visible tabs
  every five seconds and immediately when the tab regains focus or visibility,
  so panel edits appear without a manual page reload.
- Treat admin price `0` as Ask Price across plan, direct category, payment, and
  order URLs so a legacy `"0 Ks"` publication cannot open a free checkout.
- Refresh GitHub-backed catalog, FAQ, reviews, and guide data through a
  five-second rolling cache key with browser `no-store`, while synchronizing and
  validating the build fallbacks for upstream failure.
- Prevented FAQ answers containing HTML line breaks from crashing the whole
  Next.js page. The allowlist rich-text renderer now creates void elements
  such as `<br>` and `<hr>` without an invalid React `children` argument.
- Aligned Zoom with the new ordered 1/3/6/12-month package contract, prices,
  public plan IDs, exclusive Most Popular/Best Value badges, Telegram deep
  links, and website payment query flow in both catalog copies.
- Completed the coordinated production rollout across the storefront, sale bot,
  and Admin Panel; the owner confirmed the resulting production UI is correct.
- Applied the owner-approved Kimi polish to the preview, including centered
  desktop search, cleaner purchase-guide spacing, order-page back controls,
  selective liquid-glass depth, and normalized requested product-logo tiles.
- Made the ChatGPT logo and other fresh visual updates reliable for returning
  browsers by requiring revalidation of Next.js CSS/JavaScript chunks whose
  filenames can be reused across static exports.
- Restored production-like header typography, spacing, backgrounds, home hero
  density, catalog position, and the ExpressVPN guide home card.
- Restored image-first two-column mobile category cards, compact payment/order
  layouts, square mobile review cards, two-column official links, and the
  detailed ExpressVPN protocol/connection presentation.
- Kept the migrated Motion, hydration, static-export CSP, theme switching, and
  responsive improvements while correcting visual hierarchy and route spacing.
- Kept all small-screen header controls at a 44px touch target.
- Increased the migrated home hero's line height so Burmese combining marks do
  not crowd adjacent title lines on narrow mobile screens.
- Removed the conflicting generic immutable directive from payment QR responses
  while preserving immutable caching for other static images.
- Added the Premium Store brand strip to the View Plans dialog so screenshots of
  any plan also carry the store identity, plus product icons beside plan names.
- Centered the search dialog on all viewports and kept it usable from any scroll
  position by closing the body lock cleanly.
- Fixed scrolling image flicker and refresh-like behavior with y-only viewport
  reveals, eager first-row catalog images, stable `?v=` image URLs, and no
  background-attachment parallax on mobile.
- Moved modals into a `document.body` portal with an iOS-safe fixed-body scroll
  lock that restores the exact scroll position, and removed the `overflow-x:
  clip` rule that broke the sticky header in Chrome.
- Added immediate touch feedback on buttons and cards while keeping
  reduced-motion support and avoiding expensive animated properties.
- Restored backdrop blur in every Chrome browser (Android and desktop): the
  source listed the standard `backdrop-filter` before its `-webkit-` twin and
  the Tailwind 4 minifier dropped the standard declaration, so the deployed
  CSS only carried `-webkit-backdrop-filter`, which Chrome ignores. The
  prefixed line now comes first in all six blur pairs.
- Darkened the modal overlay to 80% where `backdrop-filter` is unsupported
  (older/GPU-blocklisted Android Chrome, older Samsung Internet) so page copy
  no longer stays readable behind dialogs; the dialog panel stays opaque.
- Extended `touch-action: manipulation` to FAQ questions, review cards,
  checkout options, platform buttons, the order file picker, and back
  controls, removing double-tap-zoom delay on those tap targets.
- Moved the Google Fonts stylesheet from a chained CSS `@import` behind the
  globals bundle to a parallel `<link>` in the root layout head, so mobile
  text paint no longer waits for the full app CSS first.
- Stopped the Android Chrome on-screen keyboard from collapsing on every
  search keystroke: the centered search dialog sized to its content, so each
  keystroke shrank the result list, re-centered the panel, and moved the
  focused input — Android dismisses the IME when the focused editable shifts
  mid-typing. The phone dialog now keeps a constant height and the results
  scroll inside it, so the input's geometry never changes while typing.
- Kept the search input focused and the mobile keyboard open across every
  keystroke: the dialog's open effect depended on the `onClose` prop, and the
  search parent passes an inline handler whose identity changes per render, so
  each typed character tore the effect down (returning focus to the header
  button, collapsing the keyboard) and re-ran it (refocusing the input). The
  effect now reads the latest handler through a ref and is bound to the open
  state only, so the input is never blurred, remounted, or refocused while
  typing and the cursor stays put.
- Kept a lone search result at natural height on phones: the constant-height
  results area is a grid whose stretch default blew a single row up to fill
  the whole panel (one giant vertically-centred card). `align-content: start`
  pins rows to the top at their real height.

### Security

- Static-export CSP compatibility for Next.js bootstrap and Flight scripts via
  intentional `'unsafe-inline'`, while `script-src-attr 'none'` continues to
  block inline event handlers.
