# Content Schema & Authoring Guide

## 1. Real Portfolio Data Source (`src/data/`)

All content is strictly typed and validated at module load via **Zod** (`src/data/schema.ts`):

- **`src/data/portfolio.ts`**:
  - `profile`: Name (`Saad Karim`), role (`Front-End Developer & Creative Engineer`), experience (`5+ years`), email (`hi@alsaadkarim.com`), website (`https://alsaadkarim.com`), handle (`@alsaadkarim`), portraits (`/images/saad-profile.png`, `/images/saad-social-profile.png`), availability status, and authentic bio paragraphs.
  - `testimonials`: Verified quotes from **Karan Shah** and **Creffio Philip** (never fabricated).
  - `process`: 6-stage numbered engineering workflow (`01 Discovery` -> `06 Launch & Care`).
  - `capabilities` & `skills`: Verified languages, frameworks, state/motion tools, and software (`React`, `Next.js`, `TypeScript`, `Vue.js`, `Tailwind CSS`, `GSAP`, `Motion`, `Three.js`, `Zustand`, `Supabase`, `Drizzle`, `Figma`, `Git`).
  - `socials`: `X`, `LinkedIn`, `Behance`, `GitHub` (`https://github.com/dev-saad`).

- **`src/data/projects.ts`**:
  - Contains all 7 real case studies migrated cleanly from `content/projects/*.mdx`:
    1. `bansl-ecommerce` (Bansl E-commerce — Next.js, TypeScript, Tailwind CSS, Shadcn, Motion)
    2. `good-lawyer` (Good Lawyer — Next.js, Tailwind CSS, Motion)
    3. `airzones` (Airzones — React, SCSS)
    4. `mahindra-accelo` (Mahindra Accelo — 9-page site with custom carousels, parallax & factory map)
    5. `360-one` (360.one — 6-page pixel-perfect site from Adobe XD with custom carousels & parallax)
    6. `spinach` (Spinach — Minimal GSAP-animated landing page)
    7. `export-planets` (Export Planets — 12-section responsive landing page)

## 2. How to Add or Edit a Case Study

1. Add the banner image to `public/projects/<slug>-banner.png` (recommended `1600x900` / `16:9`).
2. Append a validated entry in `src/data/projects.ts` satisfying `ProjectSchema`.
3. Run `npx.cmd tsc --noEmit` and `npm.cmd run build` so Zod validation and SSG `generateStaticParams()` verify the new `/work/[slug]` route.
