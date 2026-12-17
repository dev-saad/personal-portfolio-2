---
trigger: model_decision
description: "Build, typecheck, lint, Playwright multi-viewport verification, console-zero, and visual screenshot QA gates before completing changes."
---

# Verification & Quality Gates

Before reporting any implementation or UI change complete:

1. **Static Verification:**
   - Run `npx.cmd tsc --noEmit` — zero TypeScript errors.
   - Run `npm.cmd run lint` — zero ESLint errors (fix hook dependency and a11y warnings).
   - Run `npm.cmd run build` — clean Next.js production build with zero missing assets or broken dynamic routes.
   - Confirm zero `"framer-motion"` imports remain (`rg "framer-motion" src/` returns empty).
2. **Automated Browser & Visual QA (Playwright):**
   - Run `npx.cmd playwright test` (`tests/e2e/portfolio.spec.ts`) against the production server (`npm.cmd run start`) or clean dev server.
   - Verify across `1920x1080`, `1440x900`, `1024x768`, `768x1024`, and `390x844`:
     - Zero `console.error`, zero `pageerror`, zero React hydration mismatch warnings.
     - Zero failed network requests (`status >= 400`) and zero broken images (`naturalWidth === 0`).
     - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
     - Core flows work: light/dark theme toggle persistence, mobile menu open/close, project filters, `/work/[slug]` case study rendering + Next Project link, contact form Zod validation, keyboard skip-link, and `prefers-reduced-motion: reduce`.
3. **Visual Critique:**
   - Inspect captured desktop, mobile, dark/light, and case-study screenshots directly for contrast over WebGL, typography alignment, card symmetry, and zero AI slop.
4. **Cleanup:**
   - Remove temporary verification artifacts (`.tmp-verify/`, `/tmp/ref-portfolio-effects` equivalent) while keeping `tests/e2e/portfolio.spec.ts` intact.
