# Motion Verification Report

## Current Site Verification (2026-12-20, post-remediation build)

> **Architecture change**: The `/motion-study` route, `DispatchAnimation`, and `src/motion.ts` from the October 2026 concept were removed in commit `c6578cb` (2026-12-17) when Trucknex was redesigned into a single-page dark-theme site. `scripts/verify_motion.py` and the 30 fps frame comparison against `reference/source.mp4` therefore no longer target any live route; their October 2026 results are preserved in the [historical archive](#historical-archive--dispatch-study-2026-10-10-commit-09a4b1d) below.

### Active motion surfaces

All Motion (`motion/react`) primitives are wrapped in `<MotionConfig reducedMotion="user">` in `src/App.tsx`:

- **Hero entrance stagger** (`src/pages/HomePage.tsx`, `src/styles/sections.css`): `@keyframes hero-reveal` (280 ms, `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`), played once per session (`heroIntroPlayed`), disabled under `prefers-reduced-motion: reduce`.
- **Shared-layout spring pills** (`motion.span` with `layoutId`):
  - Header active-section pill (`nav-active-pill`, `src/App.tsx`): spring, `bounce: 0`, `duration: 0.32`.
  - Service filter tab pill (`service-filter-pill`, `src/components/ServiceGrid.tsx`): spring, `bounce: 0`, `duration: 0.3` on pointer input; `duration: 0` on keyboard input.
  - Corridor filter tab pill (`corridor-active-pill`, `src/components/IndiaMap.tsx`): spring, `bounce: 0`, `duration: 0.3` on pointer input; `duration: 0` on keyboard input or reduced motion.
- **India Freight Network map** (`src/components/IndiaMap.tsx`, `src/data/networkData.ts`): `useInView(0.25)` one-shot draw-in plus SVG `<animateMotion>` traffic pulses — 6 staggered loops (`[11, 12, 7, 15, 13, 14]` s) in `All Routes`, or 1 corridor pulse scaled by distance (`km * 1.1 / 210`, minimum `5.5 s`) when a corridor is selected. Traffic pulses do not mount under `prefers-reduced-motion: reduce`.
- **Scroll-reactive chrome** (`src/App.tsx`): floating capsule header hides on scroll down past `120 px` (`data-hidden="true"`) and reveals on scroll up or focus; desktop WhatsApp FAB and mobile bottom bar toggle via `IntersectionObserver` on `.hero`, `#contact`, and `.site-footer`.

### Controls, responsive, and reduced-motion checks

Verified on 2026-12-20 against the post-remediation production build (`vite preview`, on top of `f4f5237`) in headless Chromium (`playwright-core` 1.60.0):

- **PASS** — Header hides on scroll down (`data-hidden="true"`) and returns on scroll up (`data-hidden="false"`).
- **PASS** — Desktop WhatsApp FAB (`1440 px`) and mobile bottom bar (`390 px`, `bottom: 12 px`, height `58 px`) show mid-page and hide over `.hero`, `#contact`, and `.site-footer` so `.builder-submit` is never covered.
- **PASS** — Service filter tabs switch cleanly via `ArrowRight` / `Home` / `End` (8 cards in `All Services`, 4 in `Cut Running Costs`); `View specs` toggles `aria-expanded` and reveals telemetry rows.
- **PASS** — Corridor tabs switch cleanly via `ArrowRight` (`All Routes` → `Delhi ⇄ Mumbai`, `NH48`), updating `<figcaption>` telemetry, SVG `<title>`, highlighted endpoint hubs, and traffic pulses (`6` → `1` dot).
- **PASS** — Command Palette (`Ctrl+K` / button) opens with frosted backdrop only while open (`data-open="true"`), keeps Tab traversal to input and close controls, filters 24 items, scrolls/highlights/focuses `#gps-tracking` (`data-targeted="true"`), and restores focus on `Escape`.
- **PASS** — Programmatic fragment scrolling for all legacy route redirects (`/about`, `/solutions`, `/network`, `/contact`, `/track`) and direct `/#<id>` loads lands cleanly below the header (`top: 96 px` for sections, `196 px` for `#gps-tracking`).
- **PASS** — Responsive layout: `0 px` horizontal overflow at `360`, `390`, `768`, and `1440 px`; `0` touch targets `< 44 px` height on `360`, `390`, and `768 px`.
- **PASS** — Reduced motion (`390 px`, `prefers-reduced-motion: reduce`): hero `.reveal` starts at `opacity: 1` with `0` running CSS animations and `scroll-behavior: auto`; India map renders statically (`data-drawn="true"`, `0` moving traffic dots); `.site-header` stays fixed (`transform: none`) on scroll.

### Browser performance and scroll rAF pacing

Measured in headless Chromium on Linux at `1440×900` against the production preview build, before and after replacing per-frame `backdrop-filter` blurs on scrolling surfaces with high-opacity dark glass surfaces (keeping modal blurs scoped to `[data-open="true"]`):

| Measurement | Baseline (`f4f5237`) | Post-remediation |
| --- | --- | --- |
| Dual-direction smooth scroll (4 s) | 224 samples; median 16.7 ms; p95 33.3 ms; max 33.4 ms; **15 > 25 ms** | 239 samples; median **16.7 ms**; p95 **16.8 ms**; max **16.8 ms**; **0 > 25 ms** |
| Full-page smooth scroll (3 runs, 2.5 s each) | `3/147`, `2/147`, `3/146` frames > 25 ms | **`0/150`, `0/149`, `0/149`** frames > 25 ms |
| Same test with `.india-traffic` hidden | `3/147`, `3/146`, `4/145` (SVG motion was not the cause) | `0/150`, `0/149`, `0/149` |
| Load-time main-thread long tasks (`1440 px`) | `[66, 127, 179]` ms | `[76, 152]` ms |
| Load-time main-thread long tasks (`768 / 390 / 360 px`) | `[55, 90]` / `[63, 98]` / `[52, 79]` ms | `[57, 79]` / `[56, 75]` / `[54, 79]` ms |

- **Limits**: Headless Chromium on this machine measures rAF scheduling and main-thread long tasks, not physical iOS/Android GPU compositing. Full UI, accessibility, and asset findings are in [UI_AUDIT.md](UI_AUDIT.md).

---

## Historical Archive — Dispatch Study (2026-10-10, commit `09a4b1d`)

The records below document the removed `/motion-study` SVG dispatch animation (`src/motion.ts`) and are retained as the index for the archived comparison images (`pair_*.png`, `live_*.png`, `responsive_*.png`, `reduced_motion.png`) and [metrics.json](metrics.json).

Reference: independent 30 fps browser recording of the public upstream HTML/CSS. `reference/capture.json` records provenance. The published GIF is separately retained; it is not falsely presented as the 30 fps primary capture.

### Matching timestamps and geometry

Each pair was captured from `/motion-study?capture=1&time=MS` at 880 × 440, device scale 1. Reference time is `(frame − 1) × 1000 / 30` ms. The capture route froze the shared live animation clock.

The verifier used existing independently captured PNG frames (falling back to FFmpeg extraction from `reference/source.mp4`). The origin of every used frame is recorded in [metrics.json](metrics.json).

| Frame | Time ms | Reference trailer x (CSS) | Live trailer x | Source error px | Painted edge error px | Pair |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | 0.00 | 680.000 | 680.000 | 0.000 | occluded/offscreen | [pair](pair_0001.png) |
| 37 | 1200.00 | 582.865 | 582.892 | 0.027 | -0.108 | [pair](pair_0037.png) |
| 46 | 1500.00 | 416.009 | 416.051 | 0.042 | 0.051 | [pair](pair_0046.png) |
| 61 | 2000.00 | 351.000 | 351.000 | 0.000 | 0.000 | [pair](pair_0061.png) |
| 76 | 2500.00 | 351.000 | 351.000 | 0.000 | -3.000 | [pair](pair_0076.png) |
| 106 | 3500.00 | 351.000 | 351.000 | 0.000 | 0.000 | [pair](pair_0106.png) |
| 151 | 5000.00 | 456.000 | 456.000 | 0.000 | 0.000 | [pair](pair_0151.png) |
| 181 | 6000.00 | 287.495 | 287.522 | 0.027 | -0.478 | [pair](pair_0181.png) |
| 211 | 7000.00 | 246.000 | 246.000 | 0.000 | 0.000 | [pair](pair_0211.png) |
| 226 | 7500.00 | 495.924 | 495.972 | 0.048 | -0.028 | [pair](pair_0226.png) |
| 245 | 8133.33 | 663.663 | 663.695 | 0.032 | occluded/offscreen | [pair](pair_0245.png) |
| 250 | 8300.00 | 675.515 | 675.501 | -0.014 | occluded/offscreen | [pair](pair_0250.png) |
| 255 | 8466.67 | 679.884 | 679.883 | -0.001 | occluded/offscreen | [pair](pair_0255.png) |
| 262 | 8700.00 | 680.000 | 680.000 | 0.000 | occluded/offscreen | [pair](pair_0262.png) |

Maximum continuous trailer anchor difference: **0.0480 px** against the verified upstream CSS timeline. Maximum visible painted-edge difference: **3.000 px**. Across the 14 poses, maximum parcel-anchor difference was `0.0139 px`, maximum door-hinge difference was `0.0480 px`, maximum door-angle difference was `0.0254°`, maximum opacity difference was `0.00007`, and normalized check reveal progress differed by at most `0.00021`.

### Archived visual corrections and controls (2026-10-10)

- Corrected SVG door transform origin from 50% to `(0, 0)`, hid the zero-length check round-cap dot before its start time, and redrew headlight beams to the frame-181 footprint (`MOTION.beam`: 33 units long, 5.6 units at lamp, flaring to ~23 units).
- Archived studio controls passed scrub (`x=351.000`), pause, End (`11000 ms`, completion opacity `1.000`), Home (`0 ms`), playback speeds `0.25×` / `0.5×` / `1×`, restart, offscreen IntersectionObserver suspend/resume, responsive aspect ratio `2.000` at 360 / 390 / 768 / 1440 px (`0 px` overflow), and reduced-motion static completion (`0.0000 px` spatial drift).
- Archived rAF run (headless Chromium): 541 intervals over `9016.3 ms`, median `16.70 ms`, p95 `16.70 ms`, `60.00 Hz`, `0` intervals > 25 ms, `0` main-thread long tasks. Full raw values remain in [metrics.json](metrics.json).
