# AGENTS.md — Saad Karim Portfolio Constitution

## 1. Identity & Creative Direction
- **Owner:** Saad Karim (`hi@alsaadkarim.com`, `https://alsaadkarim.com`) — Front-End Developer & Creative Engineer (5+ years experience).
- **Aesthetic Thesis:** *Tactile Editorial Precision.* Synthesizes the editorial product-studio clarity of Atlas UI/UX Design with the physics-driven micro-interactions of `zzfahh/portfolio-effects` and a custom Three.js / R3F WebGL shader centerpiece. Zero AI slop, zero generic SaaS templates, zero uncalibrated raw hex in JSX.

## 2. Stack & Pinned Major Versions
- **Framework:** Next.js 16.5+ (App Router, Turbopack), React 19, TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (`@theme inline` + OKLCH semantic tokens, `next-themes`)
- **Motion & Scroll:** Motion 15 (`motion/react`), GSAP 3.15 (`useGSAP`, `SplitText`, `ScrollTrigger`), Lenis
- **3D / WebGL:** Three.js, `@react-three/fiber` v9, `@react-three/drei` v10, `@react-three/postprocessing` v3, `maath`
- **State & Validation:** Zustand (non-rerender scroll/cursor/theme bridge), Zod + React Hook Form, Sonner, Cmdk
- **Verification:** Playwright (`@playwright/test`), ESLint, Prettier, Vitest

## 3. Canonical Commands
- Dev server: `npm.cmd run dev`
- Production build: `npm.cmd run build`
- Production server: `npm.cmd run start`
- Typecheck: `npx.cmd tsc --noEmit`
- Lint: `npm.cmd run lint`
- Format check: `npx.cmd prettier --check src`
- E2E & visual QA: `npx.cmd playwright test`

*(On Windows PowerShell with script execution disabled, always invoke `npm.cmd` and `npx.cmd`.)*

## 4. Architecture & Docs Map
- Rules (`.agents/rules/`): `01-architecture.md`, `02-design-anti-slop.md`, `03-motion-choreography.md`, `04-webgl-threejs.md`, `05-accessibility-seo.md`, `06-verification-protocol.md`
- Living Docs (`.agents/docs/`):
  - [Design System](.agents/docs/DESIGN_SYSTEM.md)
  - [App Structure](.agents/docs/APP_STRUCTURE.md)
  - [Functions & API](.agents/docs/FUNCTIONS_AND_API.md)
  - [Motion Spec](.agents/docs/MOTION_SPEC.md)
  - [Three.js Architecture](.agents/docs/THREEJS_ARCHITECTURE.md)
  - [Content Schema](.agents/docs/CONTENT_SCHEMA.md)
  - [Reference Synthesis](.agents/docs/REFERENCE_SYNTHESIS.md)
- Workflows (`.agents/workflows/`): `add-case-study.md`, `visual-audit.md`, `perf-and-webgl-check.md`

## 5. Non-Negotiable Invariants
1. **RSC by default:** `"use client"` strictly at interactive leaf boundaries.
2. **Typed data truth:** All personal copy and case studies live in `src/data/` validated by Zod; never invent fake metrics or testimonials.
3. **Motion hygiene:** Import from `"motion/react"` (never `"framer-motion"`). Single Lenis instance synced to `gsap.ticker`. Cleanup GSAP via `useGSAP()`. GPU-only animations (`transform`, `opacity`, `clip-path`).
4. **WebGL safety:** Dynamic-import `<Canvas>` with `ssr: false` + ErrorBoundary + static CSS fallback. Read Zustand via `.getState()` inside `useFrame`, clamp `delta`, cap `dpr={[1, 2]}`, and `.dispose()` geometries/materials on unmount.
5. **Accessibility & QA:** Support `prefers-reduced-motion: reduce`, maintain WCAG AA contrast in light & dark modes, and verify zero console/hydration errors in Playwright before finishing.
6. **Docs stay synced:** Whenever routes, shared hooks, shaders, or data schemas change, update `AGENTS.md` and `.agents/docs/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
