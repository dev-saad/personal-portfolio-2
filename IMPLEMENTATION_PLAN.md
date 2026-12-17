# IMPLEMENTATION_PLAN.md — Saad Karim Portfolio Restructure

> **Status:** Ready for User Review & Approval (Phase 4 Gate).  
> **Scope:** Full architectural migration to `src/`, Next.js 16.5.2 + React 19.3.1 + Tailwind CSS v4.3.5 (OKLCH) + Motion 15.0.3 + GSAP 3.15.1 + Lenis 1.3.31 + Three.js 0.187.0 / React Three Fiber 9.8.2, preserving 100% of Saad Karim's real portfolio data, project assets, Web3Forms integration, and Vercel telemetry.

### Baseline Audit Notes (Pre-Restructure Codebase)
- `next lint` is removed in Next.js 16.5 (`next lint` resolves `lint` as a directory path); Phase 5 will update `package.json` `"lint"` to `"eslint ."` with `eslint-config-next@16.5.2`.
- Pre-existing `tsc --noEmit` issues in legacy files (`app/layout.tsx` non-Next export `screenSm`, untyped `type: "spring" | "tween"` literals in `MotionCard.tsx`, `ProjectCard.tsx`, `Menu.tsx`, `TextReveal.tsx`, `button.tsx`, `Footer.tsx`, `Header.tsx`) and data typos (`content/projects/bansl-ecommerce.mdx` copy-paste summary, `spinach.mdx` missing `https://` in frontmatter) will all be cleanly resolved in `src/` during Phase 5.

---

## 1. Brand Direction & Visual Concept

**Art Direction Thesis:** *Tactile Editorial Precision.*  
Rather than mimicking generic dark-mode neon developer templates, the portfolio adopts the authoritative clarity of a high-craft digital studio (**Atlas UI/UX Design**) fused with tactile, physics-driven interactive craft (**`zzfahh/portfolio-effects`**) and elevated by a restrained, sculptural **3D WebGL GLSL centerpiece**. The default experience opens on warm alabaster editorial paper (`oklch(0.98 0.004 95)`) with deep obsidian typography (`oklch(0.16 0.012 160)`) and refined studio sage-emerald accents (`oklch(0.54 0.095 160)` — evolved directly from Saad's original `#6d9886` accent), punctuated by high-contrast charcoal-obsidian bands (`oklch(0.13 0.008 160)`) for the engineering process, testimonials, and footer lockup. Seamless theme switching flips polarity cleanly without FOUC (`next-themes`).

- **Mood Keywords:** Architectural, Kinetic, Tactile, Uncluttered, Editorial, Engineered.
- **Readability & Contrast Strategy:** Every section maintains >= 4.5:1 body contrast and >= 3:1 display contrast across both themes. Where hero typography sits near the 3D WebGL canvas, an asymmetric layout + tonal contrast calibration ensures razor-sharp legibility at all viewport sizes.

---

## 2. Design Tokens Preview

### Color Tokens (OKLCH in `src/app/globals.css` -> `@theme inline`)
| Token | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| `--bg` | `oklch(0.98 0.004 95)` | `oklch(0.13 0.008 160)` | Primary canvas |
| `--surface` | `oklch(0.955 0.006 95)` | `oklch(0.17 0.01 160)` | Subtle tonal bands & inputs |
| `--surface-contrast` | `oklch(0.16 0.012 160)` | `oklch(0.96 0.004 95)` | Process & CTA contrast bands |
| `--ink` | `oklch(0.16 0.012 160)` | `oklch(0.96 0.004 95)` | Headings & primary copy |
| `--ink-muted` | `oklch(0.45 0.01 160)` | `oklch(0.68 0.01 155)` | Metadata & secondary copy |
| `--accent` | `oklch(0.54 0.095 160)` | `oklch(0.74 0.12 155)` | Studio sage-emerald accent |
| `--accent-bright` | `oklch(0.84 0.16 128)` | `oklch(0.86 0.16 128)` | Active pills, Figma selection caret, CTA highlights |
| `--border` | `oklch(0.87 0.006 110)` | `oklch(0.25 0.01 160)` | `1px` hairline structural grid dividers |

### Typography (`next/font/google`)
- **Display:** `Syne` (`--font-display`, weights `600, 700, 800`, `-0.04em` tracking, `0.95` line-height)
- **Body / UI:** `Geist` (`--font-sans`, weights `400, 500, 600`, `-0.01em` tracking, `1.55` line-height)
- **Technical Mono:** `Geist_Mono` (`--font-mono`, weights `400, 500`, `+0.08em` uppercase indices & stack tags, `tabular-nums`)

### Fluid Type Scale & Grid
- `text-hero`: `clamp(2.85rem, 7.2vw, 6.25rem)`
- `text-h2`: `clamp(2rem, 4.2vw, 3.6rem)`
- `text-h3`: `clamp(1.25rem, 1.8vw, 1.75rem)`
- `text-body`: `1rem` (`16px`), `text-meta`: `0.75rem` (`12px`)
- **Grid:** `max-w-[85rem]` (`1360px`), 12-column asymmetric editorial layout with `1px` structural hairline borders and generous vertical cadence (`clamp(5rem, 10vw, 9rem)` section padding).

---

## 3. Complete Route & Section Map

### `/` (Home)
1. **Top Progress & Segmented Pill Navbar (`Navbar.tsx`):**
   - Floating segmented pill bar (`SK` monogram mark + `Home / Work / About / Contact` with `motion/react` `layoutId` active pill + `Cmd+K` quick palette button + `ThemeToggle` + magnetic `Start a Project` CTA).
   - Responsive full-screen drawer on mobile (`< 768px`) with accessible `aria-expanded` & Escape close.
2. **Hero Section (`HeroSection.tsx`):**
   - Editorial `<h1>` (`SplitText` line-mask reveal) with a Figma-style kinetic selection highlight box on the key phrase, concise positioning copy (*"Front-End Developer & Creative Engineer — 5+ years crafting fast, tactile React, Next.js & interactive web experiences."*), `MagneticButton` CTAs (`Start a Project` + `Selected Work ->`), and animated scroll cue.
   - Paired alongside/behind with **`HeroCanvasLoader` -> `HeroSculpture`**: procedural GLSL morphing topographic ribbon responding smoothly to pointer velocity, scroll progress, and active theme, with automatic static SVG/CSS contour fallback.
3. **About & Crew Pass Section (`AboutManifestoSection.tsx`):**
   - Left column: Interactive **`CrewPassCard`** adapted from `zzfahh/portfolio-effects` (`01-id-card`) — draggable rigid pass hanging from a 12-segment Verlet physics lanyard with SVG `<textPath>` strap, velocity-driven 3D tilt, holographic sheen, and Saad's real photo (`/images/saad-profile.png`).
   - Right column: Authentic founder bio (extracted from `AboutSection.tsx` — 5+ years experience, Mahindra Group, 360.one, React/Next.js/Vue.js/TypeScript), clean architectural stats strip (`5+ Years`, `7+ Shipped Products`, `9-Page Enterprise Builds`), and link to `/about`.
4. **Selected Work Showcase (`SelectedWorkSection.tsx`):**
   - Features 4 flagship case studies (`Bansl E-commerce`, `Mahindra Accelo`, `360.one`, `Good Lawyer`) in an asymmetric editorial 2-column grid with `clip-path` reveals, `1.03` image zoom-in-frame hover, stack tags, and contextual `View` cursor. Every card opens `/work/[slug]`, plus a header CTA to `/work`.
5. **Numbered Engineering Process (`01` -> `06`) (`ProcessSection.tsx`):**
   - High-contrast `--surface-contrast` band modeled on Atlas's clarity: `01 Discovery & Scope` -> `02 UX & Architecture` -> `03 UI & Motion Systems` -> `04 Frontend & 3D Engineering` -> `05 Performance & SEO` -> `06 Launch & Iteration`, with an interactive sticky stage summary & animated rail.
6. **Capabilities & Stack Marquee (`CapabilitiesSection.tsx`):**
   - Clean, non-cliche editorial index rows (`Frontend Systems`, `Motion & WebGL`, `UI & Styling`, `Data & Tooling`) paired with a velocity-reactive `MarqueeTicker` showing Saad's verified stack (`Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `GSAP`, `Motion`, `Three.js`, `Vue.js`, `Zustand`, `Supabase`, `Drizzle`, `Figma`).
7. **Client Testimonials (`TestimonialsSection.tsx`):**
   - Dedicated editorial switcher (`AnimatePresence mode="wait"`) showcasing Saad's verified client quotes (**Karan Shah** and **Creffio Philip**) with clean `01 / 02` tab controls.
8. **Kinetic Contact CTA & Footer (`ContactCtaSection.tsx` + `Footer.tsx`):**
   - High-impact display lockup (`Saad / Karim`), `MagneticButton` CTA to `/contact` + one-click copy-email (`hi@alsaadkarim.com`) with Sonner toast feedback, 4-column structured footer (`Navigation`, `Connect` — X, LinkedIn, Behance, GitHub, `Contact`, `Availability`), `Back to top ↑` button, and giant subtle wordmark.

### `/work` (Projects Archive)
- All **7 real projects** (`Bansl E-commerce`, `Good Lawyer`, `Airzones`, `Mahindra Accelo`, `360.one`, `Spinach`, `Export Planets`) with `motion/react` `layoutId` category filters (`All`, `Next.js & React`, `Enterprise & Brand`, `Landing Pages`) and Grid/Index list toggle.

### `/work/[slug]` (Full Editorial Case Study)
- Statically generated via `generateStaticParams()`.
- Includes hero media frame, metadata strip (`Client`, `Role`, `Year`, `Stack`, `Live Site ↗`), structured editorial narrative (`The Challenge`, `Architecture & Solution`, `Key Outcomes`), deliverables list, and magnetic **Next Project** preview card.

### `/about` (Deep-Dive Profile)
- Expanded interactive **`CrewPassCard`** + **`HeroReveal`** interactive portrait lens option, career highlights, full verified skills/tools index, and testimonials.

### `/contact` (Inquiry Experience)
- Validated **Zod + React Hook Form** contact form wired to Saad's existing **Web3Forms** endpoint (`access_key` preserved, never invented) with loading spinner, error states, Sonner toast notifications, and direct copy-email fallback.

### Supporting Routes & SEO
- `/projects` & `/projects/[slug]` -> permanent redirects to `/work` & `/work/[slug]`
- `/not-found.tsx` -> custom animated 404
- `src/app/opengraph-image.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`

---

## 4. Motion & 3D Choreography Table

| Element | Engine | Properties Animated | Trigger & Curve | Mobile / Reduced-Motion |
|---|---|---|---|---|
| **Smooth Scroll** | Lenis + GSAP Ticker | Window scroll + `useSceneStore` progress/velocity | Continuous wheel/touch (`lagSmoothing(0)`) | Disabled on `reduced-motion` |
| **Navbar Pill** | Motion 15 | `layoutId` pill `x`/`width`, header backdrop blur | Route change & `scrollY > 48` (`SPRING_PILL`) | Static top bar |
| **Hero Headline** | GSAP `SplitText` | Line-mask `yPercent: 105 -> 0`, `opacity` | Mount after `document.fonts.ready` (`EASE_EDITORIAL`) | Instant visible |
| **Hero 3D Sculpture** | R3F v9 `useFrame` + GLSL | `uTime`, `uPointer`, `uScroll`, `uVelocity`, `uThemeMix`, mesh rotation | Frame loop reading `useSceneStore.getState()`, `THREE.MathUtils.damp` | Static architectural SVG/CSS contour |
| **Crew Pass ID Card** | Verlet Physics + RAF | 12-node rope SVG `<textPath>`, card `matrix()`, `rotateX`/`rotateY`, `--gx`/`--gy` | Drop on enter + pointer drag (`SPRING` damping `0.982`) | Drops at rest (`lift = 0`) |
| **Work Cards** | Motion 15 + CSS | `clip-path` inset reveal, inner image `scale(1.03)` | `viewport={{ once: true, amount: 0.15 }}` / Hover | Immediate visible, tap-safe |
| **Process Stages** | Motion 15 / GSAP | Active index highlight, rail `scaleY`, panel crossfade | Scroll / Step click (`EASE_EDITORIAL`) | Stacked accessible list |
| **Testimonials** | Motion 15 `AnimatePresence` | `opacity`, `y: 12 -> 0` | Tab selection (`mode="wait"`) | Instant swap |
| **Magnetic Buttons & Cursor** | Motion 15 Springs | `x`, `y` spring offset, contextual label | `pointermove` (`fine` pointer only) | Disabled on touch & `reduced-motion` |

---

## 5. Exact Component Tree & Data Flow

- **Data Truth (`src/data/`):** `schema.ts` -> `portfolio.ts` & `projects.ts` -> consumed directly by Server Components (`page.tsx`, `work/page.tsx`, `work/[slug]/page.tsx`, `about/page.tsx`).
- **Transient State (`src/store/use-scene-store.ts`):** Zustand store receives high-frequency scroll/pointer/theme updates and exposes `.getState()` to `HeroSculpture`, `AmbientField`, and `CustomCursor` with zero React re-renders.
- **Dynamic WebGL Boundary:** `HeroSection` (Server/Client) renders `<HeroCanvasLoader />`, which uses `next/dynamic(() => import("./SceneCanvas"), { ssr: false })` wrapped in `WebGLErrorBoundary` + `IntersectionObserver` visibility pause.
- **Clean Cleanup:** Legacy `app/`, `components/`, `lib/`, `stores/` moved cleanly into `src/` (configured via `tsconfig.json` `@/* -> ./src/*`) so there are no split legacy roots.

---

## 6. Performance & Accessibility Budgets

- **Core Web Vitals Targets:** LCP `< 2.0s` (non-blocking entrance, `next/font` swap, hero text never hidden waiting on WebGL), CLS `≈ 0` (fixed aspect frames on all media), INP `< 100ms`.
- **Bundle Discipline:** `three` + `@react-three/fiber` + `@react-three/drei` isolated strictly in async client chunk loaded on desktop/WebGL2-capable viewports.
- **WebGL Guardrails:** `dpr={[1, 2]}`, `<= 3` draw calls, `< 35k` triangles, explicit `.dispose()` on unmount, `PerformanceMonitor` adaptive downscaling, `webglcontextlost` recovery.
- **Accessibility:** Skip-to-content link, single `<h1>` per route, `aria: "auto"` on `SplitText`, `>= 44x44px` touch targets, `:focus-visible` rings, full keyboard navigation (`Tab`, `Escape`, `Cmd+K`), and `prefers-reduced-motion` parity.

---

## 7. Execution Task Breakdown (After Your Approval)

1. **Milestone 1 — Core Foundation & Data Migration:** Configure `tsconfig.json` (`src/`), `next.config.ts`, `src/app/globals.css` (OKLCH + Tailwind v4 `@theme inline`), `src/data/schema.ts`, `src/data/portfolio.ts`, `src/data/projects.ts`, `src/lib/*`, and `src/store/use-scene-store.ts`.
2. **Milestone 2 — Motion & Scroll Architecture:** Build `AppProviders.tsx`, `SmoothScrollProvider.tsx` (Lenis + GSAP ticker), and all `src/components/motion/*` primitives including `CrewPassCard.tsx`.
3. **Milestone 3 — 3D WebGL & Shader Pipeline:** Implement `src/shaders/heroShader.ts`, `HeroCanvasLoader.tsx`, `SceneCanvas.tsx`, `HeroSculpture.tsx`, and `AmbientField.tsx` with full disposal & fallback ladder.
4. **Milestone 4 — Pages, Sections & SEO:** Build `Navbar`, `CommandPalette`, `Footer`, all Home sections, `/work`, `/work/[slug]`, `/about`, `/contact`, `/projects` redirects, `/not-found`, `sitemap.ts`, `robots.ts`, `manifest.ts`, and `opengraph-image.tsx`.
5. **Milestone 5 — Docs Sync & Phase 6 Verification:** Remove stale pre-restructure root directories once migrated to `src/`, sync `.agents/docs/*`, run `tsc --noEmit`, `lint`, `build`, and execute `tests/e2e/portfolio.spec.ts` across all 5 viewports + visual screenshot audit + cleanup of `.tmp-verify/` and `C:\tmp\ref-portfolio-effects`.
