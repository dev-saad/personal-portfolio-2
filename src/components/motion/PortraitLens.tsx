"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const RING_BASE_DIAMETER = 200;

/**
 * Interactive focus-lens portrait reveal adapted from zzfahh/portfolio-effects `02-hero-reveal`.
 * Bottom layer renders monochrome editorial portrait; moving pointer reveals full-color portrait inside radial lens.
 * Uses compositor-only transform (translate3d + scale) on the lens ring for zero layout thrashing.
 */
export default function PortraitLens({ className }: { className?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const colorLayerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);

  const stateRef = useRef({
    tx: 0.5,
    ty: 0.45,
    x: 0.5,
    y: 0.45,
    r: 0,
    tr: 0,
    raf: 0,
  });

  useEffect(() => {
    const state = stateRef.current;
    return () => {
      if (state.raf) window.cancelAnimationFrame(state.raf);
    };
  }, []);

  const kick = () => {
    const state = stateRef.current;
    if (state.raf) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const tick = () => {
      const frame = frameRef.current;
      const layer = colorLayerRef.current;
      const ring = ringRef.current;
      if (!frame || !layer || !ring) {
        state.raf = 0;
        return;
      }

      const k = reduceMotion ? 1 : 0.18;
      state.x += (state.tx - state.x) * k;
      state.y += (state.ty - state.y) * k;
      state.r += (state.tr - state.r) * (reduceMotion ? 1 : 0.14);

      const w = frame.clientWidth;
      const h = frame.clientHeight;
      const px = state.x * w;
      const py = state.y * h;

      layer.style.setProperty("--mx", `${px.toFixed(2)}px`);
      layer.style.setProperty("--my", `${py.toFixed(2)}px`);
      layer.style.setProperty("--r", `${state.r.toFixed(2)}px`);

      const scale = Math.max(0.01, (state.r * 2) / RING_BASE_DIAMETER);
      ring.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(4)})`;

      const moving =
        Math.abs(state.r - state.tr) > 0.3 ||
        Math.abs(state.x - state.tx) > 0.001 ||
        Math.abs(state.y - state.ty) > 0.001;

      state.raf = moving ? window.requestAnimationFrame(tick) : 0;
    };

    state.raf = window.requestAnimationFrame(tick);
  };

  const setPos = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    stateRef.current.tx = (e.clientX - rect.left) / rect.width;
    stateRef.current.ty = (e.clientY - rect.top) / rect.height;
  };

  return (
    <div className={cn("w-full", className)}>
      <div
        ref={frameRef}
        onPointerEnter={(e) => {
          setPos(e);
          const s = stateRef.current;
          if (s.r < 1) {
            s.x = s.tx;
            s.y = s.ty;
          }
          s.tr = (frameRef.current?.clientWidth || 360) * 0.24;
          setActive(true);
          kick();
        }}
        onPointerMove={(e) => {
          setPos(e);
          const w = frameRef.current?.clientWidth || 360;
          if (stateRef.current.tr < w * 0.24) stateRef.current.tr = w * 0.24;
          kick();
        }}
        onPointerLeave={() => {
          stateRef.current.tr = 0;
          setActive(false);
          kick();
        }}
        onPointerDown={(e) => {
          setPos(e);
          stateRef.current.tr = (frameRef.current?.clientWidth || 360) * 0.36;
          setActive(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          kick();
        }}
        onPointerUp={(e) => {
          const w = frameRef.current?.clientWidth || 360;
          stateRef.current.tr = e.pointerType === "mouse" ? w * 0.24 : 0;
          if (stateRef.current.tr === 0) setActive(false);
          kick();
        }}
        onPointerCancel={() => {
          stateRef.current.tr = 0;
          setActive(false);
          kick();
        }}
        className="relative aspect-[4/5] w-full touch-pan-y overflow-hidden rounded-2xl border border-border bg-surface select-none"
      >
        <Image
          src={PORTFOLIO_DATA.portraitSrc}
          alt={PORTFOLIO_DATA.name}
          fill
          sizes="(max-width: 768px) 90vw, 420px"
          className="pointer-events-none object-cover object-top grayscale contrast-110"
          priority
        />
        <div
          ref={colorLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            WebkitMaskImage:
              "radial-gradient(circle at var(--mx, 50%) var(--my, 50%), #000 calc(var(--r, 0px) - 2px), transparent var(--r, 0px))",
            maskImage:
              "radial-gradient(circle at var(--mx, 50%) var(--my, 50%), #000 calc(var(--r, 0px) - 2px), transparent var(--r, 0px))",
          }}
        >
          <Image
            src={PORTFOLIO_DATA.portraitSrc}
            alt=""
            fill
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-cover object-top saturate-110"
          />
        </div>
        <span
          ref={ringRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-0 top-0 size-[200px] rounded-full border-2 border-accent-bright transition-opacity duration-200 will-change-transform",
            active ? "opacity-100" : "opacity-0"
          )}
        />
      </div>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
        Hover or press portrait to focus lens
      </p>
    </div>
  );
}
