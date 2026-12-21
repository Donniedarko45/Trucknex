# UI and Accessibility Audit

Post-remediation browser audit of the single-page TRUCKNEX site, replacing the October 2026 `/motion-study` audit.

- **Audited build**: Clean Vite production build (`npm run build`: `tsc -b` 0 errors, `vite build` 5.83 s, `dist/` 1.1 MB) on top of commit `f4f5237` with all audit findings fixed, served locally via `vite preview`.
- **Date**: 2026-12-20.
- **Tooling**: Headless Chromium (`playwright-core` 1.60.0) and `axe-core` 4.13.0 (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice`).
- **Viewports**: `1440×900` desktop plus touch-emulated `768×1024`, `390×844`, and `360×740`. Mobile runs emulate touch/coarse pointer input and are not physical-device measurements.
- **Scope note**: The October 2026 `/motion-study` route, `DispatchAnimation`, booking-to-contact prefill, and `TNX12345` shipment tracking pages were removed in commit `c6578cb` (2026-12-17). Motion and scroll-pacing measurements are documented in [REPORT.md](REPORT.md).

## Summary

| Area | Status | Result |
| --- | --- | --- |
| Build & runtime | PASS | `tsc -b` 0 errors; 0 console errors, 0 uncaught page errors, 0 failed same-origin requests across all 4 viewports |
| Layout & touch targets | PASS | 0 px horizontal overflow at 1440 / 768 / 390 / 360 px; 0 targets `< 24×24 px`; 0 targets `< 44 px` height on touch viewports |
| Automated accessibility (`axe-core`) | PASS | **0 violations** across all 4 viewports; `aria-prohibited-attr` resolved (`#commitment` is now `<section>`) |
| Legacy routes & hash deep links | PASS | `/about`, `/solutions`, `/network`, `/contact`, `/track`, and direct `/#<id>` loads all land cleanly below the header |
| Keyboard navigation & focus | PASS | Skip link, visible focus rings, 0 of 75 settled Tab stops obscured, tablist arrows, mobile focus trap, and Command Palette combobox Tab/focus handoff all pass |
| Interactive features | PASS | Service filters, expandable specs, India corridor map, Fleet Enquiry Builder (`wa.me` sync), mobile drawer, and floating chrome all pass |
| Reduced motion & forced colors | PASS | Hero renders immediately (`opacity: 1`, 0 CSS animations), map draws statically without traffic dots, header stays fixed on scroll; primary/glass buttons and icons remain legible in `forced-colors: active` |
| Scroll rAF pacing | PASS | **0 frames > 25 ms** during desktop smooth scroll (`0/239` dual-direction, `0/150` across 3 baseline runs; see [REPORT.md](REPORT.md)) |
| Asset weight & resilience | PASS | Transfer cut from 2.68 MB to **803 KB desktop / 697 KB mobile**; `dist/` cut from 4.9 MB to **1.1 MB**; `<noscript>` renders 378 chars of contact/service info |

## Remediations Verified (Baseline `f4f5237` → Current)

1. **Invalid `<dl>` nesting (`axe-core` WCAG 2.0 A / 1.3.1 — fixed)**: Changed `.proof-stat-head` in `src/pages/HomePage.tsx` from `<div>` wrapping `<dt>` to `<dt className="proof-stat-head">` directly inside `div.proof-stat-card`, and reordered `.hero-trust-item` to `<dt>` before `<dd>` with `flex-direction: column-reverse`. Both `definition-list` (1) and `dlitem` (3) serious violations dropped to **0** at all four viewports.
2. **Prohibited `aria-labelledby` on generic `<div>` (fixed)**: Changed `#commitment` in `src/pages/HomePage.tsx` from `<div>` to `<section>`, clearing the `aria-prohibited-attr` incomplete item.
3. **Legacy route redirects & direct `#hash` scrolling (fixed)**: Added a `location.hash` scroll effect in `src/App.tsx` on `[pathname, hash, key]`:
   - `/network` → `/#progress` (`top: 96 px`, `scrollY: 784`)
   - `/solutions` → `/#services` (`top: 96 px`, `scrollY: 1766`)
   - `/track` → `/#gps-tracking` (`top: 196 px`, `scrollY: 2570`)
   - `/about` → `/#about` (`top: 96 px`, `scrollY: 4813`)
   - `/contact` → `/#contact` (`top: 96 px`, `scrollY: 6810`)
   - `/does-not-exist` → `/` (`scrollY: 0`)
   - Direct loads `/#contact` (`top: 96 px`), `/#gps-tracking` (`top: 196 px`), and `/#about` (`top: 96 px`) all land cleanly on target.
4. **Command Palette keyboard ergonomics & focus handoff (fixed)**:
   - Added `tabIndex={-1}` to `<button role="option" className="cmdk-item">` and excluded `[tabindex="-1"]` from `FOCUSABLE_SELECTOR` in `src/components/CommandPalette.tsx`. Tab now cycles strictly between `.cmdk-input` and `.cmdk-close-btn` (plus `.cmdk-clear-btn` when populated).
   - `scrollToSection` now moves programmatic focus to the jumped-to card/section (`activeElement` after choosing `GPS Tracking` is `ARTICLE.service-card` `#gps-tracking`, not `BODY`).
   - Added `.cmdk-header:has(.cmdk-input:focus-visible)` bottom accent indicator in `src/styles/chrome.css`.
5. **Scroll rAF pacing (fixed)**: Replaced per-frame `backdrop-filter` blurs on continuously scrolling/fixed surfaces (`chrome.css`, `sections.css`, `tokens.css`) with high-opacity dark glass surfaces and scoped modal blurs strictly to `[data-open="true"]` (when page scroll is locked). Smooth-scroll frames > 25 ms dropped from `15/224` (dual-direction) and `3/147, 2/147, 3/146` (3-run baseline) to **`0/239`** and **`0/150, 0/149, 0/149`**.
6. **Payload, fonts, unused assets/dependencies, `<noscript>`, `forced-colors`, and tiny text (fixed)**:
   - Switched `src/main.tsx` to `@fontsource/geist/latin-*.css` and `@fontsource/geist-mono/latin-*.css`, removing 71.2 KB of base64-inlined Cyrillic/Vietnamese font subsets (`index-*.css`: `151.6 KB` / `65.3 KB gzip` → **`70.6 KB` / `11.9 KB gzip`**).
   - Converted active images to sized WebP assets with responsive `srcSet` and explicit `width`/`height` (`public/images/` `3.86 MB` → `272 KB`; image transfer `1,987 KB` → **`187 KB` desktop / `81 KB` mobile**).
   - Removed 6 unreferenced legacy files from `public/` (`fleet.jpg`, `hero-truck.jpg`, `truck.jpg`, `warehouse.jpg`, `trucknex-logo-light.png`, `favicon.svg`) and pruned 4 unused dependencies (`@base-ui/react`, `@fontsource-variable/archivo`, `@fontsource/inter`, `@fontsource/lexend`; 12 packages total removed from `node_modules`).
   - Added a `<noscript>` fallback in `index.html` (378 characters with services, phone, WhatsApp, and email links).
   - Added `@media (forced-colors: active)` rules in `src/styles/tokens.css` so primary/glass buttons and SVG icons remain crisp in high-contrast mode.
   - Raised all HTML `0.6875rem` (11 px) metadata labels to `var(--text-xs)` (`0.75rem` / 12 px). Only the 6 SVG map hub labels remain at 10 px inside the fixed `440×460` SVG `viewBox`.

## Verified Checks

- **Contrast (manual token check)**: `axe-core` marks 73–120 `color-contrast` nodes incomplete because they sit over background photos or gradients. Core palette tokens in `src/styles/tokens.css` meet WCAG AA: `--text-3` (`#8896ae`) on `#141b2b` = **5.75:1**, on `#0d121d` = **6.26:1**, on `#05070b` = **6.74:1**; `--text-2` (`#b4c0d4`) on `#141b2b` = **9.36:1**; `--bg-void` (`#05070b`) on `--brand-solar` (`#ff9526`) = **9.20:1**; `--brand-cyan-ui` (`#38bdf8`) on `#05070b` = **9.41:1**.
- **Keyboard & focus**: First `Tab` brings `.skip-link` on screen (`top: 12 px`, `bottom: 56 px` after its 160 ms transition) and `Enter` moves focus to `#main-content`. All 40 checked initial stops show visible focus rings, and 0 of 75 settled Tab stops are offscreen or obscured by the floating header (WCAG 2.4.11).
- **Links**: All in-page `#anchor` links resolve; all `target="_blank"` links carry `rel="noopener"`.
- **Service grid, India map, Command Palette, Enquiry Builder, Mobile drawer**: All keyboard and pointer interactions pass (`All Services` 8 cards, `Cut Running Costs` 4 cards, `View specs` `aria-expanded`, corridor `NH48` telemetry + SVG `<title>` + single corridor dot, Command Palette 24 items + `"gps"` first + empty fallback + `#gps-tracking` focus/highlight, `wa.me` link matching preview text, mobile drawer 10-Tab focus trap + `Escape` focus restore, bottom bar non-overlap over `.builder-submit`).
- **Reduced motion (390 px)**: Hero `.reveal` starts at `opacity: 1` with 0 running CSS animations and `scroll-behavior: auto`; `#progress` map renders statically (`data-drawn="true"`, 0 moving dots); `.site-header` stays fixed (`transform: none`) on scroll.

## Production Preview Metrics

Measured against the local `vite preview` server of the post-fix production build in headless Chromium (not a physical-device or throttled-network benchmark):

| Viewport | Load ms | LCP ms (element) | CLS | Main-thread long tasks ms | Transfer (images) | Horizontal overflow | Targets `< 44 px` |
| --- | ---: | ---: | ---: | --- | --- | ---: | ---: |
| `1440×900` | 903 | 492 (`IMG`) | 0.0058 | `[76, 152]` | 803 KB (187 KB) | 0 px | 42 (desktop) |
| `768×1024` | 784 | 332 (`IMG`) | 0.0000 | `[57, 79]` | 803 KB (187 KB) | 0 px | 0 |
| `390×844` | 764 | 276 (`IMG`) | 0.0000 | `[56, 75]` | 697 KB (81 KB) | 0 px | 0 |
| `360×740` | 766 | 280 (`IMG`) | 0.0000 | `[54, 79]` | 697 KB (81 KB) | 0 px | 0 |

For scroll rAF scheduling details and the historical October 2026 `/motion-study` frame comparison, see [REPORT.md](REPORT.md).
