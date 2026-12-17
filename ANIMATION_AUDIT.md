# Animation Forensics & Baseline Audit

> **Scope:** Phase 1 codebase audit of `personal-portfolio` (`Next.js 16.5.2`, `React 19.3.1`, `Tailwind CSS v4`, `motion@15.0.3`, `gsap@3.15.1`, `lenis@1.3.31`, `three@0.187.0`) paired with Phase 2 live Playwright technical forensics on `https://atlasuiuxdesign.com/en/` at desktop (`1440×900`) and mobile (`390×844`).

---

## 1. Atlas Technical Architecture & Engine Forensics (Measured in Playwright)

### 1.1 Detected Stack & Motion Engines
- **Framework:** Next.js App Router (`/_next/static/chunks/app/[locale]/...`).
- **Smooth Scroll:** **Lenis `1.3.27`** (`window.lenisVersion`, `window.lenis`, `html.lenis`).
- **UI Transitions:** **Motion / Framer Motion** (`window.MotionIsMounted`, used sparingly for shared indicator pill and lightweight mount transitions).
- **3D / WebGL:** Lazy-loaded **Three.js** chunk (`chunks/b536a0f1...js`, ~368 KB) driving the founder lanyard `.fd-canvas` (`pointer-events: none`) with an SVG fallback ring (`.fd-fb`).
- **GSAP:** **None detected** (zero `gsap`, `ScrollTrigger`, or `SplitText` strings in loaded chunks).
- **Primary Motion Engine:** Pure **CSS transitions + `@keyframes`** (47 `@keyframes`, 145 transition rules) triggered by `IntersectionObserver` state attributes (`data-wait`, `data-on`, `data-lit`, `data-open`, `data-active`, `data-in-footer`), `requestAnimationFrame` pointer math updating CSS custom properties (`--mx`, `--my`, `--rx`, `--ry`, `--d`, `--i`, `--k`, `--x`, `--y`, `--r`), and **CSS Scroll-Driven Animations** (`.scroll-progress` uses `animation-timeline: scroll(root)` with `@keyframes progress-grow`).

### 1.2 Measured `:root` Timing & Easing Tokens
- `--ease-out`: `cubic-bezier(0.16, 1, 0.3, 1)` (exponential deceleration — primary curve across UI, cards, and reveals)
- `--ease-in-out`: `cubic-bezier(0.65, 0, 0.35, 1)` (splash columns & SVG path draws)
- `--dur-micro`: `0.24s` (`240ms`)
- `--dur-ui`: `0.4s` (`400ms`)
- `--dur-reveal`: `0.8s` (`800ms`)
- Secondary spring-like overshoot curve on testimonial tabs (`.tm-tab` scale): `cubic-bezier(0.34, 1.56, 0.64, 1)` (`450ms`).

### 1.3 Smooth Scroll & Sticky Architecture
- Desktop `mouse.wheel(0, 300)` measured `scrollY` progression: `0px -> 114px (50ms) -> 273px (300ms) -> 300px (900ms)`.
- Lenis operates directly on native document scroll (no `transform` wrapper on `main` or `body`), preserving native `position: sticky` on:
  - FAQ heading (`top: 124px`)
  - Testimonials grow container (`.tg[data-grow]` `170vh` track with `100svh` sticky stage)
  - Contact CTA container (`.bc[data-grow]` `160vh` track with `100svh` sticky stage)

### 1.4 Mobile (`390×844`) & Reduced-Motion Degradation
- Injects `html.mobile-lite` on `(max-width: 1023px), (hover: none) and (pointer: coarse)`.
- Disables Lenis completely (`hasLenis: false`), removes sticky grow stages (`stickyCount: 0`), disables `.reveal` animations, strips `backdrop-filter` and grain overlays, and switches the mobile menu to a `.fade-up` card popover (`393px` height).
- **Anti-pattern observed (will NOT copy):** Under desktop `@media (prefers-reduced-motion: reduce)`, Atlas applies `*, ::after, ::before { transition-duration: 0.01ms !important; animation: none !important; }`. Per **Modern Web Guidance**, global `0.01ms` overrides can cause jarring flashes and break `transitionend` listeners; our system will instead gate spatial transforms/parallax cleanly while keeping subtle color/focus feedback intact.

---

## 2. Phase 1 Baseline Audit of Current Portfolio

1. **`src/lib/motion.ts`:** Defines only one easing tuple (`EASE_EDITORIAL = [0.22, 1, 0.36, 1]`), three springs (`SPRING_MAGNETIC`, `SPRING_CURSOR`, `SPRING_PILL`), and `VIEWPORT_ONCE`. Missing a centralized duration hierarchy (`micro`, `hover`, `ui`, `reveal`, `dramatic`), stagger tokens, parallax offsets, and tilt limits.
2. **`src/components/motion/PortraitLens.tsx` (lines 66–69):** Mutates layout geometry properties (`ring.style.left`, `ring.style.top`, `ring.style.width`, `ring.style.height`) inside `requestAnimationFrame` instead of compositor-only `transform: translate3d(...) scale(...)`.
3. **`src/components/motion/ParallaxMedia.tsx`:** Translates `y: [-offset, offset]` without pre-scaling the media frame (`scale-[1.12]`), risking top/bottom edge gaps during scroll, and does not short-circuit under `prefers-reduced-motion: reduce`.
4. **`src/components/motion/HeroCharacter.tsx`:** Attaches a global `pointermove` listener without checking `e.pointerType !== "mouse"` or `(hover: hover) and (pointer: fine)`, allowing touch drags on mobile to tilt the portrait.
5. **`src/components/sections/Footer.tsx`:** `scrollToTop` calls `window.scrollTo({ top: 0, behavior: "smooth" })`, fighting the active Lenis ticker instead of calling `lenis.scrollTo(0)`.
6. **`src/components/sections/Navbar.tsx`:** Does not consume `isHeaderSticky` or `scrollDirection` already tracked in `useSceneStore`; zero scroll-morphing, zero hide/reveal on deep scroll, and static link/CTA hover states.
7. **`src/components/motion/MagneticButton.tsx`:** Single-layer magnetic offset only (no inner label/icon counter-shift for tactile depth) and evaluates `window.matchMedia` inside every `pointermove` event.
8. **`src/components/sections/ProjectCard.tsx` & `src/components/sections/WorkArchiveClient.tsx`:** Flat 2D card hover (`group-hover:scale-[1.03]`); lacks 3D tilt, multi-layer parallax offsets, pointer specular sheen, sibling-focus dimming, `layoutId` on the Grid/Index view toggle, `AnimatePresence` filter transitions, and floating preview thumbnails on Index rows.
9. **`src/components/sections/ProcessSection.tsx` & `src/components/sections/CapabilitiesSection.tsx`:** Process relies solely on clicks (missing the scroll-linked stage tracking and animated progress rail specified in `.agents/docs/MOTION_SPEC.md`); Capabilities rows lack hairline draw reveals, sibling dimming, and interactive polish.
10. **`src/components/sections/CommandPalette.tsx` & Route Transitions:** `CommandPalette` returns `null` abruptly with no `AnimatePresence` entry/exit; no route transition wrapper (`template.tsx`) exists between `/`, `/work`, `/work/[slug]`, `/about`, and `/contact`.
11. **`src/components/motion/MarqueeTicker.tsx`:** Has Lenis velocity modulation, but lacks edge fade masking, hover deceleration/pause, subtle velocity skew, and a WCAG 2.2.2 Pause/Play control.

---

## 3. Element-by-Element Comparison Table

| Element / Interaction | How Atlas Actually Does It (Measured Technique, Duration, Easing, Properties) | My Current Site's Gap | How We Will Beat It (Smoother, Richer, Cleaner) |
|---|---|---|---|
| **1. Top Scroll Progress Bar** | Native CSS Scroll-Driven Animation (`animation-timeline: scroll(root)`), `@keyframes progress-grow` `scaleX(0 -> 1)`, `3px` height | Motion `useScroll` + `useSpring` `scaleX` `2px` bar (`z-[80]`), solid `bg-accent` | Keep cross-browser spring-damped `scaleX` (`2px`–`3px` calibrated) with `accent` -> `accent-bright` hairline polish and instant linear progress under `prefers-reduced-motion` |
| **2. Sticky Floating Navbar** | Fixed `64px` segmented pill; `transition: translate 0.3s cubic-bezier(0.16,1,0.3,1), opacity 0.3s`; hides in footer (`html[data-in-footer]`); nav links transition `color, background-color` `300ms` | Fixed pill ignores `isHeaderSticky` and `scrollDirection` in `useSceneStore`; plain color hover on links; no animated ThemeToggle icon swap | Scroll-morphing pill (tighter padding + border/shadow refinement after `32px`, graceful hide on downward scroll & immediate reveal on scroll-up or `:focus-within`), dual-line `SlotText` roll on links, shared `layoutId` active pill, animated Sun/Moon swap, and staggered mobile drawer items |
| **3. Hero Entrance & Highlight** | `.hero-rise` `translateY(12px -> 0)` `600ms`; `.rw-hl` `clip-path: inset(0)` `600ms cubic-bezier(0.16,1,0.3,1)`; `rw-blink` `1s step-end`; fanned cards `hero-spread` `600ms` + `hero-settle` `scale(1.06 -> 1)` `700ms` | Only H1 animates via GSAP `SplitText`; availability badge, positioning copy, CTAs, `HeroCharacter` frame, and scroll cue appear statically | Cohesive `<= 0.85s` mount cascade (badge -> GSAP `SplitText` H1 + clip-path highlight box sweep -> copy -> directional magnetic CTAs -> `HeroCharacter` frame settle `1.04 -> 1` -> hairline scroll cue), preserving instant LCP |
| **4. Primary & Secondary CTAs** | `[data-magnetic]` transforms `none -> matrix(1,0,0,1, 2.6, -1.8)` `250ms cubic-bezier(0.16,1,0.3,1)` + `background-color` lighten; no text roll or fill wipe | Single-layer `MagneticButton` + `hover:opacity-92` or border color change | Dual-layer `MagneticButton` (outer pull + inner counter-shift), `DirectionalButton` bottom-up/entry-edge fill wipe with crisp contrast inversion, `SlotText` roll, and diagonal `↗` arrow swap |
| **5. Project / Case Study Cards** | `.fc-item` `opacity: 0, translateY(40px) -> 1, 0` `700ms` (`--d: 0/90ms`); hover fans 3 layered thumbnails (`±12deg -> ±18deg`, `500ms`), lifts `.fc-panel` `-4px`, rotates `.fc-btn` `-45deg`, `:active` `scale(0.98)` `180ms`; no 3D tilt or sibling dimming | Flat 2D `group-hover:scale-[1.03]` zoom + title color swap; zero tilt, zero multi-layer parallax, zero sheen, zero sibling focus | `ParallaxTiltCard` (`±4.5deg` spring 3D tilt + layered media/metadata/title parallax offsets + light/dark calibrated pointer specular sheen), pre-scaled `ParallaxMedia` scroll depth, CSS `:has()` sibling-focus dimming, clip-path shutter reveal, and animated arrow button flip |
| **6. Work Archive Filters & Index View** | `/work/` currently "Coming soon"; service list uses `.svc-list[data-hover]` sibling dimming (`opacity: 0.4`), `.svc-title` `translateX(12px)` `450ms`, `.svc-btn svg` `rotate(-45deg)`, and `48px` `.svc-cursor-dot` (`scale: 0 -> 1` `300ms`) | `layoutId` on category filter only; Grid/Index view toggle snaps; Index rows have only `bg-surface/60` hover | `layoutId` on both category filter and Grid/Index toggle, `AnimatePresence` filtered transitions, CSS `:has()` sibling dimming + `10px` title nudge + `HairlineRule` dividers on Index rows, plus spring-following **cursor preview thumbnail** on desktop |
| **7. About / Founder Section** | Three.js WebGL lanyard (`.fd-canvas`), pulsing status dot (`1.8s`), static narrative paragraphs | Interactive 12-segment Verlet `CrewPassCard` + static narrative, stats, proof points, and plain underline link | Preserve Verlet `CrewPassCard`; upgrade manifesto statement with `ScrollHighlightText` word-by-word contrast scrub, `HairlineRule` stat borders, staggered proof points, and `.link-underline` directional hairline |
| **8. Process (`01`–`06`) Section** | Deep emerald band with `80px` subtle grid, SVG spine + pulsing halo (`scale(1.12)` `2.4s`), `stroke-dashoffset` icon draw | Click-only step rows + simple `opacity/y` card swap; missing scroll progress & rail | Subtle radial-masked `80px` architectural grid on `--band`, GSAP `ScrollTrigger` scroll-tracking + click override, animated vertical progress rail (`scaleY`), shared `layoutId` active indicator, and row title nudge |
| **9. Capabilities & Stack Marquee** | `.svc-item::before` hairline `scaleX(0 -> 1)` `800ms`, content fade-up `600ms` `+120ms`, sibling dimming (`0.4`), title nudge `+12px`; `.marquee` CSS `40s linear` with edge `mask-image` + hover pause | Static capability rows; `MarqueeTicker` has velocity modulation but no edge fade mask, no hover pause, and no Pause/Play button | `HairlineRule` top dividers + CSS `:has()` sibling dimming + title nudge + chip hover polish; upgraded `MarqueeTicker` with edge fade mask, smooth hover pause, clamped velocity skew (`±2.5deg`), and WCAG 2.2.2 Pause/Play control |
| **10. Testimonials** | `170vh` sticky grow stage, dark card with radial-masked `80px` grid, `60ms` staggered reveals, tab scale `0.6 -> 1` `450ms cubic-bezier(0.34,1.56,0.64,1)` | Static tab border color swap + basic `12px` fade (`250ms`) | Radial-masked `80px` grid texture on `--band` card, shared `layoutId` spring active tab pill, directional editorial quote crossfade, and subtle quote-index indicator |
| **11. Contact CTA, Form & Command Palette** | `160vh` sticky `.bc` band with `clip-path` card expand + giant wordmark + spinning emblem | Static CTA card; `CommandPalette` pops open/closed with zero animation; static form submit | Subtle pointer-tracked surface sheen on CTA card, `DirectionalButton` CTA + animated Copy/Check morph, `AnimatePresence` spring modal + backdrop blur fade on `CommandPalette`, smooth error transitions on `ContactForm` |
| **12. Footer & Inline Links** | `.ft-link-text::after` directional hairline (`transform-origin: 100% -> 0%`, `scaleX(0 -> 1)` `400ms`), `.ft-arrow-up` lifts `-3px` + opacity `0.6 -> 1` `300ms` | Plain color swap on links; native `window.scrollTo` fighting Lenis; static `SAAD KARIM` wordmark | Reusable `.link-underline` directional draw/retract, diagonal `↗` & upward `↑` arrow drift, Lenis-synced `scrollToTop()`, and subtle scroll-linked parallax rise on oversized `SAAD KARIM` wordmark |
| **13. Route Transitions, Mobile & Reduced Motion** | No visible SPA transition curtain; disables Lenis/sticky below `1024px` (`mobile-lite`); nukes desktop reduced-motion with `0.01ms !important` | No route transition; `PortraitLens` mutates `left/top/width/height`; `HeroCharacter` lacks `pointerType === "mouse"` guard | Fast `280ms` non-blocking `template.tsx` cross-fade, strict `(hover: hover) and (pointer: fine)` gating on all tilt/magnetic/cursor effects, compositor-only `PortraitLens`, crisp mobile `:active` press feedback, and clean reduced-motion handling |
