---
trigger: glob
globs: ["src/components/motion/**", "src/components/sections/**", "src/lib/motion*"]
---

# Motion Choreography & Smooth Scroll Rules

- **Single Scroll Owner:** One `Lenis` instance in `SmoothScrollProvider` synced to GSAP's ticker:
  - `lenis.on("scroll", ScrollTrigger.update)`
  - `gsap.ticker.add((time) => lenis.raf(time * 1000))`
  - `gsap.ticker.lagSmoothing(0)`
  - `ScrollTrigger.config({ ignoreMobileResize: true })`
  - Never run a second smooth-scroll library or `ScrollControls` in parallel.
- **Zero-Rerender Scroll Sync:** Write `scrollY`, `scrollProgress`, `scrollVelocity`, and `scrollDirection` into `useSceneStore.getState().setScroll(...)` from Lenis callbacks. Never call React `setState` on every scroll frame.
- **GSAP Lifecycle:** Always wrap GSAP + ScrollTrigger + SplitText animations inside `useGSAP(() => { ... }, { scope: containerRef })` from `@gsap/react` so React 19 StrictMode double-invocation and unmount revert cleanly.
- **SplitText Rules:** Wait for `document.fonts.ready` before running `SplitText.create(...)` with `autoSplit: true` and `aria: "auto"`. Always guard against null refs and revert on cleanup.
- **GPU-Only Properties:** Animate only `transform` (`x`, `y`, `scale`, `rotate`), `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, `left`, `margin`, or `padding` on scroll/hover loops.
- **Entrance Discipline:** Above-the-fold hero elements animate on mount without waiting for scroll; below-the-fold reveals use `viewport={{ once: true, amount: 0.15 }}` (never leaving elements permanently invisible on fast scroll or tall viewports).
- **Reduced Motion:** Wrap app in `<MotionConfig reducedMotion="user">`, skip Lenis inertia when `(prefers-reduced-motion: reduce)` matches, disable cursor/magnetic springs on `(pointer: coarse)` touch devices, and provide instant visible fallback states.
