---
description: Verify Three.js WebGL performance, bundle chunking, disposal hygiene, and Core Web Vitals.
---

# Workflow: Performance & WebGL Audit

1. Run `npm.cmd run build` and inspect route chunk sizes so `three` / `@react-three/fiber` are isolated into dynamic client chunks (never in the initial SSR critical payload).
2. Confirm `HeroCanvasLoader` uses `next/dynamic(..., { ssr: false })`, `dpr={[1, 2]}`, and a `WebGLErrorBoundary` + static fallback.
3. Verify `useFrame` loops read `useSceneStore.getState()` without calling React `setState`, clamp `delta`, and dispose geometries/materials on unmount.
4. Test `prefers-reduced-motion: reduce` in Playwright (`emulateMedia({ reducedMotion: 'reduce' })`) to confirm WebGL/Lenis gracefully degrade and all content remains visible.
