"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; hx: number; hy: number; c: number };
const COLORS = ["#f2b33d", "#ffd27a", "#d63a2c"]; // gold, light gold, red

/**
 * The footer name drawn as particles. They assemble when scrolled into view,
 * then swirl away from the cursor (or finger) and spring back.
 */
export default function ParticleWordmark({ text }: { text: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, on: false };
    let parts: P[] = [];
    let w = 0;
    let h = 0;
    let size = 2;
    let raf = 0;
    let visible = false;
    let built = false;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = pointer.on ? 0.95 : 0.6;
      for (let c = 0; c < COLORS.length; c++) {
        ctx.fillStyle = COLORS[c];
        for (const p of parts) if (p.c === c) ctx.fillRect(p.x, p.y, size, size);
      }
    };

    const step = () => {
      raf = 0;
      const radius = Math.max(70, w * 0.09);
      let energy = 0;
      for (const p of parts) {
        if (pointer.on) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < radius) {
            const f = (1 - d / radius) * 2.6;
            // push outward with a sideways component, so they swirl
            p.vx += (dx / d) * f - (dy / d) * f * 0.8;
            p.vy += (dy / d) * f + (dx / d) * f * 0.8;
          }
        }
        p.vx = (p.vx + (p.hx - p.x) * 0.025) * 0.86;
        p.vy = (p.vy + (p.hy - p.y) * 0.025) * 0.86;
        p.x += p.vx;
        p.y += p.vy;
        energy = Math.max(energy, Math.abs(p.vx) + Math.abs(p.vy), Math.abs(p.hx - p.x));
      }
      draw();
      if (visible && (pointer.on || energy > 0.2)) raf = requestAnimationFrame(step);
    };

    const kick = () => {
      if (!raf && !reduce && visible) raf = requestAnimationFrame(step);
    };

    const build = () => {
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      const small = w < 700;
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o || !w || !h) return;
      const family = getComputedStyle(wrap).fontFamily;
      o.font = `800 100px ${family}`;
      const fit = Math.min((w * 0.94) / o.measureText(text).width, (h * 0.82) / 74) * 100;
      o.font = `800 ${fit}px ${family}`;
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillText(text, w / 2, h / 2);
      const data = o.getImageData(0, 0, w, h).data;

      const gap = small ? 3 : 5;
      size = small ? 1.6 : 2.2;
      parts = [];
      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          if (data[(y * w + x) * 4 + 3] < 128) continue;
          const roll = Math.random();
          const scatter = reduce || built ? 0 : 1;
          parts.push({
            x: x + scatter * (Math.random() - 0.5) * w * 0.5,
            y: y + scatter * (Math.random() - 0.5) * h * 2,
            vx: 0,
            vy: 0,
            hx: x,
            hy: y,
            c: roll < 0.62 ? 0 : roll < 0.8 ? 1 : 2,
          });
        }
      }
      draw();
      kick();
    };

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.on = true;
      kick();
    };
    const leave = () => {
      pointer.on = false;
      kick();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) return;
      if (!built) {
        document.fonts.ready.then(() => {
          build();
          built = true;
        });
      } else kick();
    });
    io.observe(wrap);

    let lastWidth = wrap.clientWidth;
    const ro = new ResizeObserver(() => {
      if (built && wrap.clientWidth !== lastWidth) {
        lastWidth = wrap.clientWidth;
        build();
      }
    });
    ro.observe(wrap);

    if (!reduce) {
      wrap.addEventListener("pointermove", move);
      wrap.addEventListener("pointerdown", move);
      wrap.addEventListener("pointerleave", leave);
      wrap.addEventListener("pointerup", (e) => e.pointerType !== "mouse" && leave());
      wrap.addEventListener("pointercancel", leave);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      wrap.removeEventListener("pointermove", move);
      wrap.removeEventListener("pointerdown", move);
      wrap.removeEventListener("pointerleave", leave);
      wrap.removeEventListener("pointercancel", leave);
    };
  }, [text]);

  return (
    <div ref={wrapRef} aria-hidden="true" className="h-[clamp(5rem,17vw,14rem)] w-full touch-pan-y select-none font-display">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
