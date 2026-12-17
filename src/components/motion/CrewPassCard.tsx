"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useSceneStore } from "@/store/use-scene-store";
import { RotateCcw } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

interface VerletPoint {
  x: number;
  y: number;
  px: number;
  py: number;
  w: number;
}

interface VerletConstraint {
  a: number;
  b: number;
  len: number;
  stretchOnly?: boolean;
}

const SEGMENTS = 12;
const GRAVITY = 0.52;
const DAMPING = 0.982;
const MAX_SPEED = 16;
const CLIP_GAP = 14;
const CARD_W = 248;
const CARD_H = 348;

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Interactive hanging Crew Pass ID card with 12-segment Verlet rope lanyard,
 * pointer grab physics, velocity-driven 3D perspective tilt, and holographic sheen.
 * Adapted cleanly from zzfahh/portfolio-effects `01-id-card`.
 */
export default function CrewPassCard({ className }: { className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const holoRef = useRef<HTMLDivElement>(null);
  const strapPathRef = useRef<SVGPathElement>(null);

  const [ready, setReady] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const ptsRef = useRef<VerletPoint[]>([]);
  const consRef = useRef<VerletConstraint[]>([]);
  const anchorRef = useRef<{ x: number; y: number }>({ x: 0, y: -12 });
  const dragRef = useRef<{ u: number; v: number; x: number; y: number } | null>(
    null
  );
  const isVisibleRef = useRef(true);

  const buildSimulation = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const sw = stage.clientWidth || 340;
    const sh = stage.clientHeight || 480;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const restTop = Math.max(76, (sh - CARD_H) / 2 + 12);
    const ropeLen = Math.max(54, restTop - CLIP_GAP);
    const anchor = { x: sw * 0.5, y: -12 };
    anchorRef.current = anchor;
    const segLen = ropeLen / SEGMENTS;

    const pts: VerletPoint[] = [];
    const cons: VerletConstraint[] = [];

    const lift = reduceMotion ? 0 : ropeLen * 0.9;
    const sway = reduceMotion ? 0 : 48;

    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS;
      const x = anchor.x + sway * t;
      const y = anchor.y + i * segLen - lift * t;
      pts.push({ x, y, px: x, py: y, w: i === 0 ? 0 : 1 });
    }

    const clip = pts[SEGMENTS];
    const top = clip.y + CLIP_GAP;
    const cx = clip.x + (reduceMotion ? 0 : 18);

    [
      [cx - CARD_W / 2, top],
      [cx + CARD_W / 2, top],
      [cx + CARD_W / 2, top + CARD_H],
      [cx - CARD_W / 2, top + CARD_H],
    ].forEach(([x, y]) => pts.push({ x, y, px: x, py: y, w: 0.35 }));

    const [TL, TR, BR, BL] = [
      SEGMENTS + 1,
      SEGMENTS + 2,
      SEGMENTS + 3,
      SEGMENTS + 4,
    ];

    for (let i = 0; i < SEGMENTS; i++) {
      cons.push({ a: i, b: i + 1, len: segLen, stretchOnly: true });
    }

    const d = Math.hypot(CARD_W / 2, CLIP_GAP);
    const diag = Math.hypot(CARD_W, CARD_H);
    cons.push(
      { a: SEGMENTS, b: TL, len: d },
      { a: SEGMENTS, b: TR, len: d },
      { a: TL, b: TR, len: CARD_W },
      { a: TR, b: BR, len: CARD_H },
      { a: BR, b: BL, len: CARD_W },
      { a: BL, b: TL, len: CARD_H },
      { a: TL, b: BR, len: diag },
      { a: TR, b: BL, len: diag }
    );

    ptsRef.current = pts;
    consRef.current = cons;
    setReady(true);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    buildSimulation();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(stage);

    const getCorners = () =>
      ptsRef.current.slice(SEGMENTS + 1, SEGMENTS + 5);

    const bilinear = (u: number, v: number) => {
      const [a, b, c, d] = getCorners();
      return {
        x:
          (1 - u) * (1 - v) * a.x +
          u * (1 - v) * b.x +
          u * v * c.x +
          (1 - u) * v * d.x,
        y:
          (1 - u) * (1 - v) * a.y +
          u * (1 - v) * b.y +
          u * v * c.y +
          (1 - u) * v * d.y,
        w: [(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v],
      };
    };

    const solve = () => {
      const pts = ptsRef.current;
      const isGrabbed = Boolean(dragRef.current);
      for (const c of consRef.current) {
        const A = pts[c.a];
        const B = pts[c.b];
        const dx = B.x - A.x;
        const dy = B.y - A.y;
        const dist = Math.hypot(dx, dy) || 0.0001;
        if (c.stretchOnly && dist <= c.len) continue;
        // Allow elastic strap stretch while dragging across the whole section
        const stiffness = c.stretchOnly && isGrabbed ? 0.14 : 1;
        const diff = ((dist - c.len) / dist) * stiffness;
        const wsum = A.w + B.w;
        if (!wsum) continue;
        A.x += dx * diff * (A.w / wsum);
        A.y += dy * diff * (A.w / wsum);
        B.x -= dx * diff * (B.w / wsum);
        B.y -= dy * diff * (B.w / wsum);
      }
    };

    const step = () => {
      const pts = ptsRef.current;
      for (const p of pts) {
        if (!p.w) continue;
        const vx = clamp((p.x - p.px) * DAMPING, -MAX_SPEED, MAX_SPEED);
        const vy = clamp((p.y - p.py) * DAMPING, -MAX_SPEED, MAX_SPEED);
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + GRAVITY;
      }

      const drag = dragRef.current;
      if (drag) {
        const g = bilinear(drag.u, drag.v);
        const dx = drag.x - g.x;
        const dy = drag.y - g.y;
        getCorners().forEach((p, idx) => {
          const k = g.w[idx] * 1.6;
          p.x += dx * k;
          p.y += dy * k;
          p.px = lerp(p.px, p.x, 0.25);
          p.py = lerp(p.py, p.y, 0.25);
        });
      }

      for (let i = 0; i < 14; i++) solve();
    };

    const renderFrame = () => {
      const pts = ptsRef.current;
      const card = cardRef.current;
      const inner = innerRef.current;
      const holo = holoRef.current;
      const strap = strapPathRef.current;
      if (!pts.length || !card || !inner || !holo || !strap) return;

      const [TL, TR, , BL] = getCorners();
      const ax = (TR.x - TL.x) / CARD_W;
      const ay = (TR.y - TL.y) / CARD_W;
      const bx = (BL.x - TL.x) / CARD_H;
      const by = (BL.y - TL.y) / CARD_H;

      card.style.transform = `matrix(${ax},${ay},${bx},${by},${TL.x},${TL.y})`;

      const cxv = (TL.x - TL.px + TR.x - TR.px) / 2;
      const cyv = (TL.y - TL.py + BL.y - BL.py) / 2;
      const ry = clamp(cxv * 2.1, -34, 34);
      const rx = clamp(-cyv * 1.1, -22, 22);

      inner.style.transform = `perspective(900px) rotateY(${ry}deg) rotateX(${rx}deg)`;
      holo.style.setProperty(
        "--gx",
        `${50 + ry * 1.4 + Math.atan2(ay, ax) * 55}%`
      );
      holo.style.setProperty("--gy", `${50 + rx * 1.4}%`);

      let d = `M ${pts[0].x} ${pts[0].y - 32} L ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < SEGMENTS; i++) {
        d += ` Q ${pts[i].x} ${pts[i].y} ${(pts[i].x + pts[i + 1].x) / 2} ${(pts[i].y + pts[i + 1].y) / 2}`;
      }
      d += ` L ${pts[SEGMENTS].x} ${pts[SEGMENTS].y + 6}`;
      strap.setAttribute("d", d);
    };

    let rafId = 0;
    const loop = () => {
      rafId = window.requestAnimationFrame(loop);
      if (!isVisibleRef.current || document.hidden) return;
      step();
      renderFrame();
    };
    renderFrame();
    rafId = window.requestAnimationFrame(loop);

    const handleResize = () => {
      if (!stageRef.current || !ptsRef.current.length) return;
      const nx = stageRef.current.clientWidth * 0.5;
      const dx = nx - anchorRef.current.x;
      ptsRef.current.forEach((p) => {
        p.x += dx;
        p.px += dx;
      });
      anchorRef.current.x = nx;
      ptsRef.current[0].x = nx;
      ptsRef.current[0].px = nx;
    };

    window.addEventListener("resize", handleResize);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [buildSimulation]);

  const toLocal = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return { x: 0, y: 0 };
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const p = toLocal(e);
    const pts = ptsRef.current;
    if (pts.length < SEGMENTS + 5) return;
    const [TL, TR, , BL] = pts.slice(SEGMENTS + 1, SEGMENTS + 5);
    const ux = TR.x - TL.x;
    const uy = TR.y - TL.y;
    const vx = BL.x - TL.x;
    const vy = BL.y - TL.y;
    const rx = p.x - TL.x;
    const ry = p.y - TL.y;

    dragRef.current = {
      u: clamp((rx * ux + ry * uy) / (CARD_W * CARD_W), 0, 1),
      v: clamp((rx * vx + ry * vy) / (CARD_H * CARD_H), 0, 1),
      x: p.x,
      y: p.y,
    };
    setIsDragging(true);
    setHasDragged(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    useSceneStore.getState().setCursor("Grab", "pill");
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const loc = toLocal(e);
    dragRef.current.x = loc.x;
    dragRef.current.y = loc.y;
  };

  const handlePointerRelease = () => {
    dragRef.current = null;
    setIsDragging(false);
    ptsRef.current.forEach((p) => {
      p.px = lerp(p.px, p.x, 0.6);
      p.py = lerp(p.py, p.y, 0.6);
    });
    useSceneStore.getState().setCursor(null, "default");
  };

  return (
    <div
      ref={stageRef}
      className={cn(
        "relative h-[470px] w-full overflow-visible rounded-2xl border border-border bg-surface sm:h-[510px]",
        className
      )}
    >
      <svg
        className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <path
          ref={strapPathRef}
          id="crew-strap-path"
          d=""
          fill="none"
          stroke="var(--accent)"
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text className="fill-ink-on-contrast font-mono text-[9px] font-medium uppercase tracking-[0.22em]">
          <textPath href="#crew-strap-path">
            {"SAAD KARIM • CREATIVE ENGINEER • ".repeat(6)}
          </textPath>
        </text>
      </svg>

      <div
        ref={cardRef}
        role="img"
        aria-label="Interactive Saad Karim Crew Pass ID card. Drag to swing."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerRelease}
        onPointerCancel={handlePointerRelease}
        onPointerEnter={() => useSceneStore.getState().setCursor("Drag", "pill")}
        onPointerLeave={() => {
          if (!dragRef.current) {
            useSceneStore.getState().setCursor(null, "default");
          }
        }}
        style={{ width: CARD_W, height: CARD_H }}
        className={cn(
          "absolute left-0 top-0 z-30 origin-top-left select-none touch-none will-change-transform",
          ready ? "visible" : "invisible",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        <div
          ref={innerRef}
          className="relative flex h-full w-full flex-col overflow-hidden rounded-[20px] border border-border bg-bg p-4 pt-8 text-ink shadow-[0_24px_48px_-16px_rgba(0,0,0,0.28)]"
        >
          {/* Metal clip + slot */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-3 h-2 w-11 -translate-x-1/2 rounded-full bg-surface-contrast/20"
          />

          <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.14em] text-ink-muted">
            <span>STUDIO PASS</span>
            <span className="inline-flex items-center gap-1.5 text-accent">
              <span className="size-1.5 animate-pulse rounded-full bg-accent" />
              LIVE
            </span>
          </div>

          <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-border bg-surface">
            <Image
              src={PORTFOLIO_DATA.portraitSrc}
              alt={`${PORTFOLIO_DATA.name} portrait`}
              fill
              sizes="240px"
              draggable={false}
              className="pointer-events-none object-cover object-top"
            />
            <span
              aria-hidden="true"
              className="absolute left-2 top-2 size-2.5 border-l-2 border-t-2 border-ink/40"
            />
            <span
              aria-hidden="true"
              className="absolute right-2 top-2 size-2.5 border-r-2 border-t-2 border-ink/40"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-2 size-2.5 border-b-2 border-l-2 border-ink/40"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2 right-2 size-2.5 border-b-2 border-r-2 border-ink/40"
            />
          </div>

          <div className="mt-3 px-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              Front-End Engineer
            </p>
            <p className="mt-0.5 font-display text-2xl font-bold tracking-tight text-ink">
              {PORTFOLIO_DATA.name}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="mt-2.5 flex items-center justify-between px-1"
          >
            <span className="font-mono text-[9px] tracking-[0.1em] text-ink-muted">
              ID · SK · 05YRS
            </span>
            <span className="h-3.5 w-14 opacity-60 [background:repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_4px,currentColor_4px_5px,transparent_5px_8px)]" />
          </div>

          <div
            ref={holoRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-35 mix-blend-soft-light"
            style={{
              background:
                "linear-gradient(115deg, transparent 22%, oklch(0.84 0.16 128 / 0.35) 45%, oklch(0.74 0.12 155 / 0.3) 55%, transparent 72%)",
              backgroundSize: "240% 240%",
              backgroundPosition: "var(--gx, 50%) var(--gy, 50%)",
            }}
          />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
          {hasDragged ? "Physics active" : "Grab & drag pass"}
        </span>
        <button
          type="button"
          onClick={buildSimulation}
          aria-label="Drop ID pass again"
          className="pointer-events-auto inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-border bg-bg/90 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <RotateCcw className="size-3" />
          Replay
        </button>
      </div>
    </div>
  );
}
