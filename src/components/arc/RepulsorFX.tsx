"use client";

import { useEffect, useRef } from "react";

type Blast = { x: number; y: number; from?: { x: number; y: number }; t: number };

/**
 * Canvas overlay for repulsor effects. Every click on a link or button gets a shockwave;
 * clicks inside [data-repulsor-source] also fire a beam from the core. Idle = no rAF.
 */
export default function RepulsorFX() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let blasts: Blast[] = [];
    let raf = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      blasts = blasts.filter((b) => now - b.t < 520);
      for (const b of blasts) {
        const p = Math.max(0, (now - b.t) / 520);
        ctx.globalCompositeOperation = "lighter";
        if (b.from) {
          ctx.lineCap = "round";
          for (const [w, c] of [[22, "rgba(90,200,255,.22)"], [9, "rgba(130,225,255,.6)"], [3, "#fff"]] as const) {
            ctx.strokeStyle = c;
            ctx.lineWidth = w * (1 - p);
            ctx.beginPath();
            ctx.moveTo(b.from.x, b.from.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.strokeStyle = `rgba(150,228,255,${1 - p})`;
        ctx.lineWidth = 3 * (1 - p) + 0.5;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 6 + p * 56, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255,196,70,${1 - p})`;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + b.t;
          const r = 12 + p * 46;
          ctx.beginPath();
          ctx.moveTo(b.x + Math.cos(a) * r, b.y + Math.sin(a) * r);
          ctx.lineTo(b.x + Math.cos(a) * (r + 12 * (1 - p)), b.y + Math.sin(a) * (r + 12 * (1 - p)));
          ctx.stroke();
        }
      }
      raf = blasts.length ? requestAnimationFrame(draw) : 0;
    };

    const onDown = (e: PointerEvent) => {
      const target = e.target as Element;
      const source = target.closest("[data-repulsor-source]");
      if (!source && !target.closest("a, button")) return;
      const rect = source?.getBoundingClientRect();
      blasts.push({
        x: e.clientX,
        y: e.clientY,
        t: performance.now(),
        from: rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.82 } : undefined,
      });
      if (!raf) raf = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95] h-full w-full" />;
}
