---
trigger: glob
globs: ["src/components/canvas/**", "src/shaders/**", "src/store/**"]
---

# WebGL & React Three Fiber Rules

- **React 19 Compatibility:** Use `@react-three/fiber` v9, `@react-three/drei` v10, `@react-three/postprocessing` v3, and `three` r187+. Never install R3F v8 or v10 alpha.
- **Client-Only Dynamic Loading:** Every R3F `<Canvas>` wrapper MUST be loaded with `next/dynamic(..., { ssr: false })` inside a client boundary, paired with a React ErrorBoundary and static CSS/SVG fallback so SSR never imports WebGL and failures never blank the page.
- **Zero React Re-Renders in `useFrame`:** Read pointer, scroll progress, velocity, and theme inside `useFrame` via `useSceneStore.getState()` and mutate refs/uniforms directly with `THREE.MathUtils.damp` / `maath/easing`. Never call `setState` inside `useFrame`.
- **Delta Clamping & Pause Behavior:** Clamp `delta = Math.min(rawDelta, 0.05)` to prevent frame spikes after tab switches. Pause `frameloop` (or switch to `"demand"`) when the canvas is scrolled out of view (`IntersectionObserver`) or `document.hidden` is true.
- **Pixel Ratio & Draw Call Budget:**
  - Set `dpr={[1, 2]}` on `<Canvas>`.
  - Keep hero scene under 10 draw calls and < 40k triangles total.
  - Handle `webglcontextlost` and `webglcontextrestored` events on the WebGL canvas cleanly.
- **GPU Resource Disposal:** Dispose every manually created `BufferGeometry`, `ShaderMaterial`, `Texture`, and `RenderTarget` inside `useEffect` cleanup (`resource.dispose()`).
- **Shader Discipline:** Store GLSL shaders as typed TypeScript template-literal modules in `src/shaders/` (avoids Turbopack raw loader fragility). Normalize colors to linear space and react to dark/light theme changes smoothly via interpolated uniforms.
- **Degradation Ladder:** Disable heavy WebGL/post-processing on `prefers-reduced-motion: reduce`, missing WebGL2 support, or `PerformanceMonitor` `onDecline` triggers.
