# Three.js / WebGL Architecture

## 1. Scene Concept: *Kinetic Architectural Ribbon / Topographic Surface*

Instead of noisy floating spheres or cyberpunk orbs, the Hero 3D centerpiece renders a refined, **procedural organic topographic ribbon / sculpted torus-knot surface** (`HeroSculpture`) with a custom GLSL shader (`src/shaders/heroShader.ts`) accompanied by a subtle ultra-light spatial reference field (`AmbientField`).

- **In Light Mode:** Sculpted warm alabaster-to-sage matte ceramic/fresnel sheen (`oklch` linear equivalents of warm paper & `#6d9886` studio sage) casting clean tonal depth without competing with the dark `<h1>` typography.
- **In Dark Mode:** Deep obsidian sculptural relief with subtle sage-emerald Fresnel rim highlights along surface ridges.

## 2. Scene Graph & Uniforms

- **Camera:** `PerspectiveCamera`, `fov: 38`, `position: [0, 0, 5.1]`, `near: 0.1`, `far: 40`.
- **Objects:**
  1. `HeroSculpture` — Single `<mesh>` (`TorusKnotGeometry(1.12, 0.34, 176, 36, 2, 3)`) with custom `<shaderMaterial>`:
     - `uTime`: clamped elapsed time
     - `uPointer`: damped normalized cursor `(x, y)`
     - `uScroll`: normalized scroll progress `0..1`
     - `uVelocity`: smoothed Lenis velocity
     - `uThemeMix`: `0.0` (light) -> `1.0` (dark), smoothly damped in `useFrame`
     - `uColorBase`, `uColorRidge`, `uColorRim`: theme-calibrated linear `THREE.Color` uniforms
  2. `AmbientField` — Single `<points>` mesh (`180` vertices) rotating gently with scroll depth, faded smoothly near viewport edges.

## 3. Performance Budget & Safety Ladder

- **Draw Calls:** `<= 2` total draw calls for the entire hero scene.
- **Triangles:** `~12,672` triangles (`TorusKnotGeometry` `176x36`).
- **DPR Cap:** `dpr={[1, 2]}` on `<Canvas>`.
- **Zero React Re-Renders:** `useSceneStore.getState()` read directly inside `useFrame` with `THREE.MathUtils.damp(..., 6, Math.min(delta, 0.05))`.
- **Visibility & Tab Pause:** `IntersectionObserver` pauses `frameloop="never"` when hero leaves viewport; `visibilitychange` pauses when tab is hidden.
- **Fallback Ladder:**
  1. `prefers-reduced-motion: reduce` -> static architectural CSS/SVG contour backdrop (no `Canvas` mounted).
  2. WebGL2 unavailable or `WebGLErrorBoundary` catch -> static architectural CSS/SVG contour backdrop.
  3. `PerformanceMonitor` `onDecline` -> drops DPR to `1` and disables `AmbientField`.
  4. `webglcontextlost` -> `e.preventDefault()`, shows clean fallback until `webglcontextrestored`.
- **Disposal:** `geometry.dispose()` and `material.dispose()` inside `useEffect` cleanup.
