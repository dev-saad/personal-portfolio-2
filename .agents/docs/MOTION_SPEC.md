# Motion Choreography Specification

## 1. Timing & Physics Constants (`src/lib/motion.ts`)

- **Easing Curves (`EASE`):**
  - `EASE.editorial`: `[0.16, 1, 0.3, 1]` — primary exponential deceleration for hovers, clip-path wipes, slot text, and headlines.
  - `EASE.smooth`: `[0.22, 1, 0.36, 1]` — entrance settle, card reveals, route transitions.
  - `EASE.inOut`: `[0.65, 0, 0.35, 1]` — symmetric mask/curtain transitions.
  - `EASE.snap`: `[0.2, 0.8, 0.2, 1]` — micro feedback & icon swaps.
- **Durations (`DURATION`):** `micro: 0.18s`, `hover: 0.32s`, `ui: 0.4s`, `reveal: 0.7s`, `dramatic: 0.85s`.
- **Staggers (`STAGGER`):** `tight: 0.045s`, `default: 0.075s`, `editorial: 0.1s`.
- **Springs (`SPRING`):**
  - `SPRING.magnetic`: `{ stiffness: 320, damping: 24, mass: 0.6 }` (outer pull) + `SPRING.magneticInner` (`0.32x` inner depth lead).
  - `SPRING.tilt`: `{ stiffness: 260, damping: 26, mass: 0.7 }` (3D tilt capped at `TILT_MAX_DEG = 4.5°`).
  - `SPRING.cursor`: `{ stiffness: 460, damping: 32, mass: 0.35 }`.
  - `SPRING.pill`: `{ stiffness: 380, damping: 30 }` (`layoutId` on Navbar, Work filters/view toggle, Process dot, Testimonial tabs).
  - `SPRING.scroll`: `{ stiffness: 220, damping: 30, restDelta: 0.001 }`.

## 2. Section Choreography Matrix

| Section / Element | Engine | Trigger | Animated Properties | Mobile / Reduced Motion Fallback |
|---|---|---|---|---|
| **Route Transitions** | Motion 15 (`template.tsx`) | Client route switch (skips initial SSR paint) | `opacity: 0 -> 1`, `y: 8 -> 0` (`0.32s`, `EASE.smooth`) | Instant render |
| **Navbar** | Motion 15 + Zustand | `isHeaderSticky`, `scrollDirection`, `isInFooter` | Morphing pill padding/shadow/border, hide on deep scroll-down / footer (`focus-within` overrides), `SlotText` roll, `layoutId` active pill, animated `ThemeToggle` | Static top bar + staggered drawer links |
| **Hero Entrance** | GSAP `SplitText` + Motion 15 | Mount (`<= 0.85s`, non-blocking) | Availability badge -> `SplitText` H1 (`yPercent: 105 -> 0`) + highlight `clip-path` sweep -> copy -> `DirectionalButton` magnetic CTAs -> `HeroCharacter` `scale(1.035 -> 1)` | Instant visible text |
| **About & Crew Pass** | Verlet Physics + Motion `useScroll` | Mount + pointer drag + scroll | 12-segment Verlet strap + rigid card `matrix()`, `ScrollHighlightText` word-by-word contrast fill, `HairlineRule` `scaleX(0 -> 1)` | Reduced-motion sets `lift = 0`, `sway = 0`, full contrast |
| **Selected Work & Archive** | Motion 15 + CSS `:has()` | Hover / Viewport (`once: true`) | `ParallaxTiltCard` (`±4.5°` tilt + `--px`/`--py` multi-layer parallax + pointer sheen), pre-scaled `ParallaxMedia`, CSS `.focus-grid` / `.focus-list` sibling dimming, `layoutId` filter & view pills, `CustomCursor` thumbnail preview on Index rows | Fine-pointer gated; static crisp cards + `:active` press feedback on touch |
| **Process (`01`–`06`)** | GSAP `ScrollTrigger` + Motion 15 | Scroll + Click step | `ScrollTrigger` active step tracking, vertical progress rail `scaleY`, `layoutId` active dot, stage card crossfade, row title nudge | Stacked accessible step list |
| **Capabilities & Marquee** | Motion 15 + RAF + CSS `:has()` | Viewport + Lenis velocity | `HairlineRule` dividers, `.focus-list` sibling dimming, `MarqueeTicker` edge fade mask + hover pause + velocity skew (`±2°`) + WCAG 2.2.2 Pause/Play control | Static rows; Pause/Play button |
| **Testimonials** | Motion 15 `AnimatePresence` | Client tab click | `layoutId` spring active tab pill, directional quote `opacity` + `y: 14 -> 0` crossfade (`mode="wait"`) | Instant swap |
| **Contact CTA & Palette** | Motion 15 + CSS Vars | Hover / Shortcut (`Ctrl+K`) | Pointer-tracked CTA sheen, `DirectionalButton` fill wipe, animated Copy/Check morph, `AnimatePresence` modal spring in `CommandPalette` | Static accessible surface |
| **Footer & Scroll Progress** | Motion `useScroll` + Lenis | Window scroll / Click | `2.5px` spring `scaleX` top bar, `.link-underline` L→R draw/retract, Lenis `scrollToTop()`, `SAAD KARIM` wordmark scroll parallax | Instant scroll / static wordmark |

## 3. Lenis + GSAP Sync Contract

```ts
// Inside SmoothScrollProvider (disabled if prefers-reduced-motion)
const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
lenis.on("scroll", ({ scroll, limit, velocity, direction }) => {
  ScrollTrigger.update();
  useSceneStore.getState().setScroll({
    scrollY: scroll,
    scrollProgress: limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0,
    scrollVelocity: velocity,
    scrollDirection: direction >= 0 && scroll > 64 ? "down" : "up",
    isHeaderSticky: scroll > 32,
  });
});
const tick = (time: number) => lenis.raf(time * 1000);
gsap.ticker.add(tick);
gsap.ticker.lagSmoothing(0);
```
