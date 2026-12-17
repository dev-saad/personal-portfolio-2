# Functions, Hooks, Schemas & API Reference

> Living inventory of every exported schema, store, hook, motion primitive, WebGL component, and utility.

## 1. Data & Validation (`src/data/`)

| Symbol | File | Signature / Purpose |
|---|---|---|
| `ProjectSchema`, `Project` | `src/data/schema.ts` | Zod schema validating `slug`, `title`, `summary`, `client`, `role`, `year`, `publishedAt`, `category`, `builtWith`, `image`, `liveUrl`, `challenge`, `solution`, `outcomes[]`, `metrics[]`, `featured`, `accentOklch`. |
| `PortfolioProfileSchema` | `src/data/schema.ts` | Zod schema for personal profile, availability badge, location, email, bio paragraphs, stats, process steps (`01`–`06`), capabilities, testimonials, and social links. |
| `PORTFOLIO_DATA` | `src/data/portfolio.ts` | Validated singleton holding Saad Karim's real profile, bio, WhatsApp (`whatsappNumber`, `whatsappUrl`), testimonials (`Karan Shah`, `Creffio Philip`), process steps, and socials. |
| `PROJECTS`, `getAllProjects()`, `getFeaturedProjects()`, `getProjectBySlug(slug)`, `getNextProject(slug)` | `src/data/projects.ts` | Typed case study query helpers returning validated project objects and deterministic next-project circular links. |

## 2. State Store (`src/store/use-scene-store.ts`)

| Export | Type / Purpose |
|---|---|
| `useSceneStore` | Zustand store holding `{ scrollY, scrollProgress, scrollVelocity, scrollDirection, isHeaderSticky, isInFooter, pointer: { x, y, clientX, clientY }, cursorLabel, cursorVariant, cursorPreviewSrc, cursorPreviewAlt, activeProjectAccent, webglReady, characterReaction, followMouse, characterBubble }` + non-rerendering mutators `setScroll`, `setIsInFooter`, `setPointer`, `setCursor`, `setActiveProjectAccent`, `setWebglReady`, `setCharacterReaction`, `setFollowMouse`, `setCharacterBubble`. |

## 3. Motion & Scroll (`src/components/providers/`, `src/components/motion/`, `src/lib/motion.ts`)

| Symbol | File | Props / Purpose |
|---|---|---|
| `EASE`, `DURATION`, `STAGGER`, `SPRING`, `PARALLAX`, `TILT_MAX_DEG`, `VIEWPORT_ONCE`, `useSafeReducedMotion()`, `isFinePointer()`, `prefersReducedMotion()` | `src/lib/motion.ts` | Unified timing hierarchy, easing curves, spring physics constants, SSR-safe reduced-motion hook, parallax/tilt bounds, and backward-compatible aliases (`EASE_EDITORIAL`, `SPRING_MAGNETIC`, `SPRING_CURSOR`, `SPRING_PILL`). |
| `SmoothScrollProvider` | `src/components/providers/SmoothScrollProvider.tsx` | Initializes single `Lenis` instance, binds `ScrollTrigger.update` and `gsap.ticker`, tracks `isInFooter`, handles `"lenis-scroll-top"` event, updates `useSceneStore`, respects `prefers-reduced-motion`. |
| `Template` | `src/app/template.tsx` | Non-blocking `0.32s` editorial fade/rise on client route navigation (skips initial SSR paint for instant LCP). |
| `SplitTextReveal` | `src/components/motion/SplitTextReveal.tsx` | `{ children, as?, className?, delay?, triggerOnMount?, stagger? }` — GSAP `SplitText` line-mask reveal gated on `document.fonts.ready` with `useGSAP()` revert cleanup and `aria: "auto"`. |
| `ParallaxTiltCard` | `src/components/motion/ParallaxTiltCard.tsx` | `{ children, className?, maxTilt?, sheen? }` — Fine-pointer 3D tilt (`±4.5°`), spring-damped `--px`/`--py` CSS vars for multi-layer depth, and light/dark calibrated pointer specular sheen. |
| `DirectionalButton` | `src/components/motion/DirectionalButton.tsx` | `{ label, href?, external?, onClick?, type?, disabled?, variant?, size?, withArrow?, className?, ariaLabel? }` — Entry-edge directional fill wipe with `SlotText` roll and diagonal arrow exchange. |
| `SlotText` | `src/components/motion/SlotText.tsx` | `{ children, className?, cloneClassName? }` — Dual-line vertical text-roll inside `overflow-hidden`. |
| `HairlineRule` | `src/components/motion/HairlineRule.tsx` | `{ className?, delay? }` — `1px` architectural divider drawing via `scaleX(0 -> 1)`. |
| `ScrollHighlightText` | `src/components/motion/ScrollHighlightText.tsx` | `{ text, as?, className? }` — Scroll-scrubbed word-by-word contrast fill with `prefers-reduced-motion` static fallback. |
| `MagneticButton` | `src/components/motion/MagneticButton.tsx` | `{ children, strength?, maxOffset?, className? }` — Dual-layer pointer-reactive spring attraction (outer container pull + `0.32x` inner depth lead), gated to fine pointers and non-reduced motion. |
| `CustomCursor` | `src/components/motion/CustomCursor.tsx` | Pointer-fine contextual spring cursor supporting `default` dot, `pill` (`View`, `Grab`, `React`), and `preview` (`172×108` project thumbnail on `/work` index rows). |
| `RevealFrame` | `src/components/motion/RevealFrame.tsx` | `{ children, delay?, className? }` — `clip-path` + `opacity` scroll reveal (`viewport={{ once: true, amount: 0.15 }}`). |
| `ParallaxMedia` | `src/components/motion/ParallaxMedia.tsx` | `{ children, offset?, scale?, className? }` — Pre-scaled (`1.1`) GPU-only `y` parallax inside `overflow-hidden` with `prefers-reduced-motion` fallback. |
| `MarqueeTicker` | `src/components/motion/MarqueeTicker.tsx` | `{ items, baseSpeed?, className? }` — Velocity-reactive horizontal strip with edge fade mask, hover pause, clamped skew, and WCAG 2.2.2 Pause/Play control. |
| `ScrollProgressBar` | `src/components/motion/ScrollProgressBar.tsx` | Fixed `2.5px` top scroll indicator driven by Motion `useScroll` + `useSpring`. |
| `CrewPassCard` | `src/components/motion/CrewPassCard.tsx` | Interactive draggable ID pass with 12-segment Verlet rope lanyard SVG `<textPath>`, velocity-driven 3D tilt, and holographic sheen. |
| `HeroCharacter` | `src/components/motion/HeroCharacter.tsx` | Interactive 3D-tilting transparent character portrait with 6 motion reactions, preloaded `reactionImages`, speech bubble, fine-pointer mouse follow, click-to-cycle, and `window.setReaction` / `window.setBubble`. |
| `PortraitLens` | `src/components/motion/PortraitLens.tsx` | Interactive radial focal lens portrait reveal used on `/about` using compositor-only `transform: translate3d(...) scale(...)`. |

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
