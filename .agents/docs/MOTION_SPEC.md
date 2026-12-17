# Motion Choreography Specification

## 1. Timing & Physics Constants

- **Editorial Ease (`EASE_EDITORIAL`):** `cubic-bezier(0.22, 1, 0.36, 1)` (`[0.22, 1, 0.36, 1]`) for reveals, clip masks, and route wipes.
- **Tactile Magnetic Spring (`SPRING_MAGNETIC`):** `{ stiffness: 320, damping: 24, mass: 0.6 }`.
- **Cursor Follower Spring (`SPRING_CURSOR`):** `{ stiffness: 450, damping: 32, mass: 0.4 }`.
- **Layout Pill Spring (`SPRING_PILL`):** `{ type: "spring", stiffness: 380, damping: 30 }` (used on Navbar `layoutId` and Work filter tabs).

## 2. Section Choreography Matrix

| Section / Element | Engine | Trigger | Animated Properties | Mobile / Reduced Motion Fallback |
|---|---|---|---|---|
| **Entrance** | Motion 15 / CSS | Mount (`<= 0.9s`, non-blocking) | Hero headline & canvas fade/mask cleanly; zero blocking full-screen curtain | Immediate render |
| **Navbar** | Motion 15 + Zustand | Scroll direction & Y > 48px | Segmented pill width/backdrop opacity + `layoutId` active route pill | Static top bar |
| **Hero Headline** | GSAP `SplitText` | Mount after `document.fonts.ready` | Line-masked `yPercent: 105 -> 0`, `opacity: 0 -> 1`, `stagger: 0.08` | Instant visible text |
| **Hero 3D Sculpture** | R3F `useFrame` + GLSL | Pointer + Lenis scroll progress | Vertex displacement `uTime`, `uPointer`, `uVelocity`, `uScroll`, mesh `rotation` damped via `THREE.MathUtils.damp` | Static CSS/SVG architectural field |
| **About Crew Pass Card** | Verlet Physics + RAF | Mount drop + pointer drag | 12-point Verlet strap + 4-corner rigid card `matrix()`, velocity `rotateX`/`rotateY` tilt, `--gx`/`--gy` sheen | Reduced-motion sets `lift = 0`, `sway = 0` (immediate resting position) |
| **Selected Work Cards** | Motion 15 + CSS | Hover / Viewport (`once: true`) | `clip-path` image reveal, subtle `scale(1.03)` image zoom inside frame, cursor label `View` | Static crisp card, immediate visible |
| **Process (`01`–`06`)** | GSAP ScrollTrigger / Motion | Scroll / Click step | Numbered step highlight, vertical progress rail `scaleY`, active stage description crossfade | Stacked accessible step list |
| **Testimonials** | Motion 15 `AnimatePresence` | Client tab click | Quote `opacity` + `y: 12 -> 0` crossfade (`mode="wait"`) | Instant swap |
| **Scroll Progress** | Motion `useScroll` | Window scroll | Top hairline `scaleX(0 -> 1)` | Hidden or static |

## 3. Lenis + GSAP Sync Contract

```ts
// Inside SmoothScrollProvider (disabled if prefers-reduced-motion)
const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
lenis.on("scroll", ({ scroll, limit, velocity, direction }) => {
  ScrollTrigger.update();
  useSceneStore.getState().setScroll({
    scrollY: scroll,
    scrollProgress: limit > 0 ? scroll / limit : 0,
    scrollVelocity: velocity,
    scrollDirection: direction >= 0 ? "down" : "up",
  });
});
const tick = (time: number) => lenis.raf(time * 1000);
gsap.ticker.add(tick);
gsap.ticker.lagSmoothing(0);
```
