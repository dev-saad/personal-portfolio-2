---
description: Add a new portfolio project and verify its case study page, metadata, and visual rendering.
---

# Workflow: Add a New Case Study

1. Place high-resolution `16:9` project media in `public/projects/<slug>-banner.png`.
2. Add the project object to `src/data/projects.ts` matching `ProjectSchema` in `src/data/schema.ts` (include `slug`, `title`, `summary`, `client`, `role`, `year`, `publishedAt`, `category`, `builtWith`, `image`, `liveUrl`, `challenge`, `solution`, `outcomes`, `metrics`, `featured`).
3. Verify schema & static route generation:
   - Run `npx.cmd tsc --noEmit`
   - Run `npm.cmd run build`
4. Verify visually in Playwright at `1440x900` and `390x844` on `/work` and `/work/<slug>`, checking zero broken images (`naturalWidth > 0`) and zero console errors.
5. Update `.agents/docs/CONTENT_SCHEMA.md` if any schema fields changed.
