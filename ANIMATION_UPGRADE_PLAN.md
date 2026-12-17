# Animation & Visual Polish Upgrade Plan (`ANIMATION_UPGRADE_PLAN.md`)

> **Goal:** Elevate Saad Karim's portfolio to cohesive, award-grade tactile motion & editorial polish while preserving 100% of real content, routes, Web3Forms integration, Verlet `CrewPassCard`, `HeroCharacter`, and Three.js / R3F architecture—with **zero new npm dependencies**.

---

## 1. Package & Stack Decision

- **No new packages needed.** Everything will be engineered cleanly on top of the existing installed stack:
  - `motion@15.0.3` (`motion/react`)
  - `gsap@3.15.1` + `@gsap/react@2.1.2` (`ScrollTrigger`, `SplitText`, `useGSAP`)
  - `lenis@1.3.31`
  - `zustand@5.1.0`
  - `lucide-react@1.93.0` + Tailwind CSS v4

---

## 2. A. Unified Motion Tokens & Physics System

### `src/lib/motion.ts` (Upgrade)
Centralize the full choreography hierarchy in one typed module:
- **Easing Curves (`EASE`):**
  - `editorial`: `[0.16, 1, 0.3, 1]` (snappy exponential deceleration for hovers, clip wipes, and headlines)
  - `smooth`: `[0.22, 1, 0.36, 1]` (silky entrance settle)
  - `inOut`: `[0.65, 0, 0.35, 1]` (symmetric mask/curtain transitions)
  - `snap`: `[0.2, 0.8, 0.2, 1]` (micro feedback)
- **Durations (`DURATION`, in seconds):**
  - `micro: 0.18` (taps, icon swaps, focus rings, arrow nudges)
  - `hover: 0.32` (button wipes, text rolls, link underlines, card accents)
  - `ui: 0.4` (tabs, modal/drawer transitions, filter shifts)
  - `reveal: 0.7` (headlines, clip-path image shutters, hairline draws)
  - `dramatic: 0.85` (hero cascade & large editorial entrances)
- **Staggers (`STAGGER`):** `tight: 0.045`, `default: 0.075`, `editorial: 0.1`
- **Springs (`SPRING`):**
  - `magnetic`: `{ type: "spring", stiffness: 320, damping: 24, mass: 0.6 }`
  - `magneticInner`: `{ type: "spring", stiffness: 360, damping: 22, mass: 0.45 }`
  - `tilt`: `{ type: "spring", stiffness: 260, damping: 26, mass: 0.7 }`
  - `cursor`: `{ type: "spring", stiffness: 460, damping: 32, mass: 0.35 }`
  - `pill`: `{ type: "spring", stiffness: 380, damping: 30 }`
  - `scroll`: `{ stiffness: 220, damping: 30, restDelta: 0.001 }`
- **Parallax & Tilt Bounds:**
  - `PARALLAX`: `{ subtle: 18, card: 24, hero: 36, wordmark: 48 }`
  - `TILT_MAX_DEG = 4.5`
- **Helpers & Backward-Compatible Aliases:**
  - Keep `EASE_EDITORIAL`, `SPRING_MAGNETIC`, `SPRING_CURSOR`, `SPRING_PILL`, and `VIEWPORT_ONCE` exported so existing callers stay valid.
  - Export `isFinePointer()` and `prefersReducedMotion()` utilities.

### `src/app/globals.css` (Upgrade)
- Add CSS motion custom properties (`--ease-editorial`, `--ease-smooth`, `--dur-micro`, `--dur-hover`, `--dur-ui`, `--dur-reveal`).
- Add `.link-underline` directional hairline utility (`::after` draws `scaleX(0 -> 1)` from left on hover and retracts cleanly toward right on leave).
- Add `.bg-editorial-grid` subtle radial-masked `80px` architectural grid pattern for `--band` surfaces.
- Add pure-CSS sibling-focus dimming classes (`.focus-grid`, `.focus-list`) scoped inside `@media (hover: hover) and (pointer: fine)` using `:has(> *:hover) > *:not(:hover)` so zero React state re-renders occur on hover.

---

## 3. B. New & Upgraded Motion Primitives

### New Primitives to Create
1. **`src/components/motion/ParallaxTiltCard.tsx`**
   - Zero-re-render 3D tilt (`perspective(1000px)` with restrained `±4.5deg` `rotateX`/`rotateY` via `useMotionValue` + `useSpring`).
   - Writes normalized pointer offsets (`--px`, `--py`, `--mx`, `--my`) directly to DOM style properties so nested layers (background media, floating badges/index, title/CTA) translate at calibrated parallax depths.
   - Pointer-tracked radial specular sheen tuned cleanly for both light and dark modes (no neon glow slop).
   - Subtle `:active` press scale (`0.985`), strictly gated behind `(hover: hover) and (pointer: fine)` and `prefers-reduced-motion: reduce`.
2. **`src/components/motion/SlotText.tsx`**
   - Dual-line vertical slot text-roll inside `overflow-hidden`: resting text slides up `-100%` while an `aria-hidden` clone enters from `+100%` over `320ms` (`EASE.editorial`). Respects `prefers-reduced-motion`.
3. **`src/components/motion/DirectionalButton.tsx`**
   - Pill/outline button & link wrapper that sweeps a fill curtain from the pointer's entry edge (or smooth bottom-up curtain on keyboard focus) with crisp text-contrast inversion, integrated `SlotText`, and diagonal arrow exchange (`↗`).
4. **`src/components/motion/HairlineRule.tsx`**
   - `1px` architectural divider drawing smoothly via `scaleX(0 -> 1)` on viewport entry (`VIEWPORT_ONCE`), defaulting to `scaleX(1)` under reduced motion.
5. **`src/components/motion/ScrollHighlightText.tsx`**
   - Scroll-scrubbed word-by-word contrast fill using Motion `useScroll` + `useTransform` on editorial manifesto copy (zero React `setState` per scroll frame; full contrast immediately when `prefers-reduced-motion: reduce`).
6. **`src/app/template.tsx`**
   - Fast, non-blocking `280ms` editorial page enter (`opacity: 0 -> 1`, `y: 10 -> 0`) on route navigation without breaking browser back/forward or delaying LCP.

### Existing Primitives & Store to Upgrade / Fix
7. **`src/components/motion/MagneticButton.tsx`** — Upgrade to dual-layer magnetic pull (outer container pull + subtle inner counter-shift) and cache fine-pointer / reduced-motion checks cleanly.
8. **`src/components/motion/ParallaxMedia.tsx`** — Auto-scale inner media (`scale-[1.12]`) so vertical parallax travel never exposes container gaps; smooth damped `y` transform; disable travel under `prefers-reduced-motion`.
9. **`src/components/motion/CustomCursor.tsx`** — Add optional floating thumbnail preview (`cursorPreviewSrc`) for `/work` index rows and reactive media-query listeners.
10. **`src/components/motion/MarqueeTicker.tsx`** — Add smooth horizontal edge `mask-image` fade, hover deceleration-to-pause, gentle velocity skew (`±2.5deg` clamped), and an accessible WCAG 2.2.2 Pause/Play toggle button.
11. **`src/components/motion/PortraitLens.tsx`** — Fix layout-property animation in RAF (`left/top/width/height`) to pure compositor `transform: translate3d(...) scale(...)` with `origin-center`.
12. **`src/components/motion/HeroCharacter.tsx`** — Gate `pointermove` tilt strictly to `e.pointerType === "mouse"` and `(hover: hover) and (pointer: fine)` while preserving click-to-cycle and `window.setReaction` / `window.setBubble`.
13. **`src/store/use-scene-store.ts` & `src/components/providers/SmoothScrollProvider.tsx`** — Add `cursorPreviewSrc`, `isInFooter` tracking, and a `scrollToTop()` event/bridge so Footer's Back-to-Top uses Lenis smoothly instead of fighting it.

---

## 4. C. Section & Route Upgrade Map

| File | Planned Motion & Polish Upgrades |
|---|---|
| `src/components/sections/Navbar.tsx` & `ThemeToggle.tsx` | Consume `isHeaderSticky` + `scrollDirection` for scroll-morphing pill (tighter padding/border/shadow on scroll, hide on deep downward scroll, instant reveal on scroll-up or `:focus-within`), `SlotText` nav links, `DirectionalButton` CTA, spring Sun/Moon icon transition, staggered mobile drawer links |
| `src/components/sections/HeroSection.tsx` | Choreographed `<= 0.85s` mount cascade (availability badge -> `SplitText` H1 + clip-path highlight sweep -> positioning copy -> `DirectionalButton` magnetic CTAs -> `HeroCharacter` frame settle `1.04 -> 1` -> hairline scroll cue) |
| `src/components/sections/AboutManifestoSection.tsx` | Preserve Verlet `CrewPassCard`; add `ScrollHighlightText` on lead manifesto copy, `HairlineRule` stat dividers, staggered proof points, and `.link-underline` CTA |
| `src/components/sections/SelectedWorkSection.tsx` & `ProjectCard.tsx` | Pure-CSS `.focus-grid` sibling dimming; `ParallaxTiltCard` with layered media/meta/title parallax + light/dark specular sheen + `ParallaxMedia` inner crop depth + animated circular arrow inversion |
| `src/components/sections/WorkArchiveClient.tsx` | Shared `layoutId` on Grid/Index view toggle, `AnimatePresence` category transitions, `.focus-list` sibling dimming + `10px` title nudge + `HairlineRule` rows + `CustomCursor` floating preview thumbnail on Index rows |
| `src/components/sections/ProcessSection.tsx` | Subtle `.bg-editorial-grid` background; GSAP `ScrollTrigger` active stage tracking synced with click override, animated vertical progress rail (`scaleY`), shared `layoutId` indicator, and stage row hover nudge |
| `src/components/sections/CapabilitiesSection.tsx` | `HairlineRule` row borders, `.focus-list` sibling dimming + title nudge, interactive tech chip micro-lift |
| `src/components/sections/TestimonialsSection.tsx` | `.bg-editorial-grid` card depth, shared `layoutId` spring active tab pill, directional editorial quote transition |
| `src/components/sections/ContactCtaSection.tsx` | Subtle pointer-tracked surface sheen on CTA container, `DirectionalButton` CTA, and animated Copy/Check morph |
| `src/components/sections/ContactForm.tsx` | `DirectionalButton` / magnetic submit polish and smooth `AnimatePresence` validation error reveal |
| `src/components/sections/CommandPalette.tsx` | Wrap backdrop and modal panel in `AnimatePresence` with crisp spring scale/fade entry and exit |
| `src/components/sections/Footer.tsx` | `.link-underline` directional link underlines, diagonal `↗` & upward `↑` arrow drift, Lenis-synced `scrollToTop()`, and subtle scroll-linked parallax rise on oversized `SAAD KARIM` wordmark |
| `src/app/work/[slug]/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx` | Consistent `HairlineRule` dividers, `DirectionalButton` & `.link-underline` navigation, pre-scaled `ParallaxMedia` hero banner, and magnetic Next Case Study card depth |
| `.agents/docs/MOTION_SPEC.md`, `DESIGN_SYSTEM.md`, `FUNCTIONS_AND_API.md` | Sync living documentation with all new motion tokens, primitives, and behaviors after Phase 4 implementation |

---

## 5. D. Targeted Design & Layout Polish Tweaks

1. **Vertical Rhythm & Framing Consistency:** Standardize major section spacing (`py-24 sm:py-32`) and unify radii (`rounded-2xl` media frames, `rounded-3xl` dark feature bands, `rounded-full` pills) so editorial proportions read cleanly from `390px` to `1920px+`.
2. **Dark Band Architectural Texture:** Add subtle radial-masked `80px` architectural grid lines (`.bg-editorial-grid`) inside `--band` surfaces (Process, Testimonials, Footer) for tactile depth without noisy gradients or cards-inside-cards.
3. **Media Vignette & Light/Dark Parity:** Tune project card bottom scrims and specular sheen opacity separately for light and dark themes so typography and badges remain >= 4.5:1 contrast at rest and mid-hover.
4. **Focus & Touch Targets:** Keep >= 44×44px hit areas on mobile and ensure `:focus-visible` outlines sit on outer non-clipped wrappers so `overflow-hidden` / `clip-path` never clips keyboard focus rings.

---

## 6. E. Strict Performance, Touch & Accessibility Guardrails

- **Compositor-Only Motion:** Animate `transform`, `opacity`, `clip-path`, and CSS mask/gradient variables only—never `width`, `height`, `top`, `left`, `margin`, or `padding` in scroll or RAF loops.
- **Scoped `will-change`:** Applied sparingly only to actively transforming wrappers (`ParallaxTiltCard`, `ParallaxMedia`, `MarqueeTicker`, `CustomCursor`).
- **Fine-Pointer Gating:** All 3D tilt, magnetic pull, cursor preview, and sibling-dimming rules require `(hover: hover) and (pointer: fine)`; mobile (`390×844`) receives crisp `:active` scale feedback and clean scroll reveals with zero stuck hover states.
- **Reduced Motion & Pause Control:** Under `prefers-reduced-motion: reduce`, spatial transforms, parallax, tilt, and Lenis inertia collapse cleanly while keeping non-motion color/focus feedback smooth (avoiding Atlas's `0.01ms !important` global rule); `MarqueeTicker` includes a keyboard-accessible Pause/Play toggle (WCAG 2.2.2).
- **Cleanup & Hydration:** Every GSAP/ScrollTrigger hook uses `useGSAP`, listeners/RAFs/observers clean up on unmount, and media-query reads use SSR-safe defaults (`useSyncExternalStore` / effects).

---

## 7. F. Phase 5 Verification Plan

1. **Static Checks:** `npx.cmd tsc --noEmit`, `npm.cmd run lint`, `npm.cmd run build` — zero errors or warnings.
2. **Playwright Motion & Visual QA (`1920×1080`, `1440×900`, `768×1024`, `390×844`):**
   - Zero `console.error`, `pageerror`, hydration warnings, `>= 400` requests, or horizontal overflow.
   - Programmatically assert **computed `transform` changes** on scroll-linked `ParallaxMedia`, `ParallaxTiltCard` 3D hover tilt, `MagneticButton` pull, and Process active-step progression.
   - Verify `prefers-reduced-motion: reduce` leaves all sections visible (`opacity: 1`) and legible.
   - Verify mobile (`390×844`) disables fine-pointer cursor/tilt effects cleanly.
   - Visually inspect captured resting, mid-hover, scroll-step, dark/light, mobile, and `/work/[slug]` screenshots, fix any issues, rebuild, and re-verify before removing temporary screenshot artifacts.
