---
trigger: model_decision
description: "Accessibility, semantic HTML, keyboard navigation, ARIA SplitText, metadata, JSON-LD, and Core Web Vitals rules when creating or auditing UI pages and components."
---

# Accessibility, SEO & Core Web Vitals

- **Semantic Landmarks:** Include a visible-on-focus skip-to-content link (`<a href="#main-content">`), single `<header>`, `<nav aria-label="Main">`, `<main id="main-content">`, `<section aria-labelledby="...">`, and `<footer>`. Maintain strict `h1 -> h2 -> h3` heading order (one `<h1>` per page).
- **Contrast & Touch Targets:** Maintain >= 4.5:1 contrast for body copy and >= 3:1 for large display/UI text across both light and dark themes (including text layered over WebGL scenes). All interactive buttons/links must meet >= 44x44px hit targets on mobile.
- **Keyboard & Focus Visibility:** Every interactive control (menu drawer, theme switch, project filter pills, case study links, modal/command palette, contact form) must be keyboard-reachable with visible `:focus-visible` outlines and proper `aria-expanded` / `aria-current` / `aria-pressed` states.
- **SplitText & Motion A11y:** Screen readers must read full words, not individual split character `<span>` fragments—use GSAP `SplitText` `aria: "auto"` or `aria-label` on the heading with `aria-hidden="true"` on animated visual children.
- **SEO & Structured Data:**
  - Export dynamic `Metadata` per route (`/`, `/work`, `/work/[slug]`, `/about`, `/contact`) with canonical URLs, OpenGraph, and Twitter cards.
  - Include JSON-LD `Person` + `WebSite` structured data on `/` and `CreativeWork` on `/work/[slug]`.
  - Provide `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`, and `src/app/opengraph-image.tsx`.
- **Core Web Vitals:** Never block LCP with a full-screen blocking preloader > 1.2s; reserve explicit aspect ratios (`aspect-video`, `aspect-[4/5]`) on media to keep CLS near 0; code-split Three.js out of the initial critical route payload.
