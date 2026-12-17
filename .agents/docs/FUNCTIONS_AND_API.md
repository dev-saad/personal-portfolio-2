# Functions, Hooks, Schemas & API Reference

> Living inventory of every exported schema, store, hook, motion primitive, WebGL component, and utility. Must be updated during Phase 5 to match final signatures.

## 1. Data & Validation (`src/data/`)

| Symbol | File | Signature / Purpose |
|---|---|---|
| `ProjectSchema`, `Project` | `src/data/schema.ts` | Zod schema validating `slug`, `title`, `summary`, `client`, `role`, `year`, `publishedAt`, `category`, `builtWith`, `image`, `liveUrl`, `challenge`, `solution`, `outcomes[]`, `metrics[]`, `featured`, `accentOklch`. |
| `PortfolioProfileSchema` | `src/data/schema.ts` | Zod schema for personal profile, availability badge, location, email, bio paragraphs, stats, process steps (`01`–`06`), capabilities, testimonials, and social links. |
| `PORTFOLIO_DATA` | `src/data/portfolio.ts` | Validated singleton holding Saad Karim's real profile, bio, testimonials (`Karan Shah`, `Creffio Philip`), process steps, and socials. |
| `PROJECTS`, `getAllProjects()`, `getFeaturedProjects()`, `getProjectBySlug(slug)`, `getNextProject(slug)` | `src/data/projects.ts` | Typed case study query helpers returning validated project objects and deterministic next-project circular links. |

## 2. State Store (`src/store/use-scene-store.ts`)

| Export | Type / Purpose |
|---|---|
| `useSceneStore` | Zustand store holding `{ scrollY, scrollProgress, scrollVelocity, scrollDirection, isHeaderSticky, pointer: { x, y, clientX, clientY }, cursorLabel, cursorVariant, activeProjectAccent, webglReady }` + non-rerendering mutators `setScroll`, `setPointer`, `setCursor`, `setActiveProjectAccent`, `setWebglReady`. |

## 3. Motion & Scroll (`src/components/providers/`, `src/components/motion/`, `src/lib/motion.ts`)

| Symbol | File | Props / Purpose |
|---|---|---|
| `EASE_EDITORIAL`, `SPRING_MAGNETIC`, `SPRING_CURSOR`, `SPRING_PILL`, `VIEWPORT_ONCE` | `src/lib/motion.ts` | Shared cubic-bezier, spring physics constants, and viewport reveal defaults. |
| `SmoothScrollProvider` | `src/components/providers/SmoothScrollProvider.tsx` | Initializes single `Lenis` instance, binds `ScrollTrigger.update` and `gsap.ticker`, updates `useSceneStore` without React re-renders, respects `prefers-reduced-motion`. |
| `SplitTextReveal` | `src/components/motion/SplitTextReveal.tsx` | `{ children, as?, className?, delay?, triggerOnMount?, stagger? }` — GSAP `SplitText` line-mask reveal gated on `document.fonts.ready` with `useGSAP()` revert cleanup and `aria: "auto"`. |
| `MagneticButton` | `src/components/motion/MagneticButton.tsx` | `{ children, strength?, maxOffset?, className? }` — Normalized, offset-clamped (`maxOffset = 6px`) pointer-reactive spring attraction (disabled on touch pointers & reduced motion). |
| `CustomCursor` | `src/components/motion/CustomCursor.tsx` | Pointer-fine contextual spring cursor reading `cursorLabel` (`View`, `Grab`), synced cleanly via `useSyncExternalStore`. |
| `RevealFrame` | `src/components/motion/RevealFrame.tsx` | `{ children, delay?, className? }` — `clip-path` + `opacity` scroll reveal (`viewport={{ once: true, amount: 0.15 }}`). |
| `ParallaxMedia` | `src/components/motion/ParallaxMedia.tsx` | `{ children, offset?, className? }` — GPU-only `y` parallax inside `overflow-hidden`. |
| `MarqueeTicker` | `src/components/motion/MarqueeTicker.tsx` | `{ items, baseSpeed?, className? }` — Velocity-reactive horizontal strip responding to Lenis scroll velocity (`IntersectionObserver` paused). |
| `ScrollProgressBar` | `src/components/motion/ScrollProgressBar.tsx` | Fixed hairline top scroll indicator driven by Motion `useScroll` + `useSpring`. |
| `CrewPassCard` | `src/components/motion/CrewPassCard.tsx` | Interactive draggable ID pass with 12-segment Verlet rope lanyard SVG `<textPath>`, velocity-driven 3D tilt, and holographic sheen (adapted from `zzfahh/portfolio-effects`). |
| `HeroCharacter` | `src/components/motion/HeroCharacter.tsx` | Interactive 3D-tilting transparent character portrait (`portfolio-character-final`) with 6 motion reactions, preloaded `reactionImages` (`happy`, `wink`, `surprised`, `thinking`, `sleepy`), speech bubble, mouse follow, click-to-cycle, and `window.setReaction` / `window.setBubble`. |
| `PortraitLens` | `src/components/motion/PortraitLens.tsx` | Interactive radial focal lens portrait reveal (`02-hero-reveal`) used on `/about`. |

## 4. 3D / WebGL (`src/components/canvas/`, `src/shaders/`)

| Symbol | File | Purpose |
|---|---|---|
| `HeroCanvasLoader` | `src/components/canvas/HeroCanvasLoader.tsx` | Client wrapper with `next/dynamic(..., { ssr: false })`, `WebGLErrorBoundary`, `prefers-reduced-motion` guard, and static atmospheric fallback. |
| `SceneCanvas` | `src/components/canvas/SceneCanvas.tsx` | R3F `<Canvas dpr={[1, 2]}>`, `PerformanceMonitor`, `IntersectionObserver` visibility pause, and `webglcontextlost` recovery. |
| `HeroSculpture` | `src/components/canvas/HeroSculpture.tsx` | Procedural high-resolution toroidal ribbon mesh with `<shaderMaterial>` reading `useSceneStore.getState()` in `useFrame`. |
| `AmbientField` | `src/components/canvas/AmbientField.tsx` | Single `Points` buffer geometry (`180` vertices) providing subtle parallax depth. |
| `heroVertexShader`, `heroFragmentShader` | `src/shaders/heroShader.ts` | Custom GLSL Simplex noise vertex displacement + theme-aware Fresnel/iridescent studio sage shading. |

## 5. Utilities & SEO (`src/lib/`)

| Symbol | File | Purpose |
|---|---|---|
| `cn(...inputs)` | `src/lib/utils.ts` | Tailwind class merge (`clsx` + `tailwind-merge`). |
| `formatDate(dateStr)` | `src/lib/utils.ts` | Formats `DD-MM-YYYY` or ISO dates safely into `MMMM YYYY` / readable labels. |
| `copyToClipboard(text)` | `src/lib/utils.ts` | Safely copies text via Clipboard API with boolean status. |
| `buildPersonJsonLd()`, `buildWebsiteJsonLd()`, `buildProjectJsonLd(project)` | `src/lib/seo.ts` | Generates valid Schema.org JSON-LD payloads. |
