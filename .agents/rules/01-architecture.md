---
trigger: always_on
---

# Architecture & Codebase Invariants

- **Framework & Routing:** Next.js 16.5+ App Router (`src/app/`), React 19, TypeScript strict mode (`strict: true`).
- **RSC by Default:** Every route (`page.tsx`, `layout.tsx`) and static presentational component is a React Server Component unless it requires browser hooks, event handlers, or WebGL/motion client APIs. Push `"use client"` to leaf components only.
- **Single Source of Truth:** All portfolio identity, bio, experience, metrics, process steps, capabilities, testimonials, navigation, and case-study projects live in `src/data/schema.ts`, `src/data/portfolio.ts`, and `src/data/projects.ts` (validated by Zod). Never hardcode personal copy or project metadata inside UI JSX.
- **Canonical Directory Structure:**
  - `src/app/` — Routes (`/`, `/work`, `/work/[slug]`, `/about`, `/contact`, `/not-found`, `sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`)
  - `src/components/ui/` — Base accessible UI primitives
  - `src/components/motion/` — Reusable motion choreography primitives (`SplitTextReveal`, `MagneticButton`, `CustomCursor`, `RevealFrame`, `ParallaxMedia`, `MarqueeTicker`, `ScrollProgressBar`, `PageTransition`)
  - `src/components/canvas/` — Dynamically imported R3F WebGL scenes, error boundaries, and fallbacks
  - `src/components/sections/` — Editorial page sections composed on routes
  - `src/components/providers/` — `ThemeProvider`, `MotionConfig` + `LazyMotion`, `SmoothScrollProvider`, `Toaster`
  - `src/data/` — Zod schemas and typed portfolio/project data
  - `src/shaders/` — Pure GLSL vertex/fragment shader modules exported as typed TypeScript constants
  - `src/store/` — Zustand stores (`useSceneStore` for non-React-rerender scroll/cursor/theme sync)
  - `src/lib/` — Pure helpers (`cn`, `formatDate`, metadata builders, motion config constants)
- **Import Discipline:**
  - Use `import { ... } from "motion/react"` (never `"framer-motion"`).
  - Never create or import from barrel `index.ts` files for heavy component/icon modules; import directly for optimal tree-shaking.
  - Preserve existing user assets in `public/` and keep real integrations (Web3Forms contact endpoint, Vercel Analytics & Speed Insights).
- **Documentation Sync:** Whenever routes, shared hooks, shaders, or data schemas change, update `AGENTS.md` and `.agents/docs/` (`APP_STRUCTURE.md`, `FUNCTIONS_AND_API.md`, `DESIGN_SYSTEM.md`, `MOTION_SPEC.md`, `THREEJS_ARCHITECTURE.md`).
