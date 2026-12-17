---
description: Run multi-viewport Playwright DOM, console, overflow, and screenshot checks against the built portfolio.
---

# Workflow: Visual & Responsive Audit

1. Build the production app: `npm.cmd run build`.
2. Run the Playwright E2E and visual suite: `npx.cmd playwright test`.
3. Inspect screenshots in `.tmp-verify/` across:
   - Desktop (`1440x900` light & dark)
   - Wide (`1920x1080`)
   - Tablet (`768x1024`)
   - Mobile (`390x844`)
   - Case Study (`/work/[slug]`)
4. Audit every screenshot against `.agents/rules/02-design-anti-slop.md`:
   - Crisp text contrast over WebGL canvas
   - Zero horizontal overflow (`scrollWidth <= innerWidth`)
   - Zero clipped headings or broken cards
   - Minimum `44x44px` mobile touch targets
5. Remove `.tmp-verify/` before final delivery.
