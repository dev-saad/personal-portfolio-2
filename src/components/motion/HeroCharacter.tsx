"use client";

import {
  CHARACTER_REACTIONS,
  characterConfig,
  type CharacterReaction,
} from "@/config/character.config";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useSceneStore } from "@/store/use-scene-store";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

declare global {
  interface Window {
    setReaction?: (reaction: CharacterReaction) => void;
    setBubble?: (text: string) => void;
  }
}

const VALID_REACTIONS = new Set<CharacterReaction>(
  CHARACTER_REACTIONS.map((r) => r.id)
);

const UNIQUE_PORTRAITS: ReadonlyArray<{ src: string; key: string }> = Array.from(
  new Map(
    CHARACTER_REACTIONS.map((r) => {
      const src = characterConfig.reactionImages[r.id];
      return [src, { key: r.id, src }] as const;
    })
  ).values()
);

const SUIT_SRC = "/images/suit.webp";
const LENS_SHARE = 0.3; // hover lens radius as a share of the portrait width

// Two complementary circles: the suit shows inside, the person only outside.
const CIRCLE = "circle at var(--lens-x, 50%) var(--lens-y, 40%)";
const EDGE = "calc(var(--lens-r, 0px) - 1px), ";
const inside = `radial-gradient(${CIRCLE}, #000 ${EDGE}transparent var(--lens-r, 0px))`;
const outside = `radial-gradient(${CIRCLE}, transparent ${EDGE}#000 var(--lens-r, 0px))`;
const mask = (image: string): CSSProperties => ({ maskImage: image, WebkitMaskImage: image });

/**
 * Armor reveal: a lens follows the mouse over the portrait and shows the suit
 * underneath; tap or keyboard opens it over the whole figure.
 */
function useSuitReveal() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [suited, setSuited] = useState(false);
  const suitedRef = useRef(false);
  const lens = useRef({ x: 0.5, y: 0.4, r: 0, tx: 0.5, ty: 0.4, hover: false, raf: 0 });

  const run = () => {
    const l = lens.current;
    if (l.raf) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = () => {
      l.raf = 0;
      const el = stageRef.current;
      if (!el) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      const target = suitedRef.current ? Math.hypot(w, h) * 1.05 : l.hover ? w * LENS_SHARE : 0;
      l.x += (l.tx - l.x) * (instant ? 1 : 0.2);
      l.y += (l.ty - l.y) * (instant ? 1 : 0.2);
      l.r += (target - l.r) * (instant ? 1 : 0.11);
      if (Math.abs(target - l.r) < 0.5) l.r = target;
      el.style.setProperty("--lens-x", `${(l.x * w).toFixed(1)}px`);
      el.style.setProperty("--lens-y", `${(l.y * h).toFixed(1)}px`);
      el.style.setProperty("--lens-r", `${l.r.toFixed(1)}px`);
      el.style.setProperty("--lens-ring", !suitedRef.current && l.r > 3 ? "1" : "0");
      if (l.r !== target || Math.abs(l.tx - l.x) > 0.001 || Math.abs(l.ty - l.y) > 0.001) {
        l.raf = window.requestAnimationFrame(step);
      }
    };
    l.raf = window.requestAnimationFrame(step);
  };

  const aim = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    lens.current.tx = (clientX - rect.left) / rect.width;
    lens.current.ty = (clientY - rect.top) / rect.height;
  };

  useEffect(() => {
    const l = lens.current;
    return () => window.cancelAnimationFrame(l.raf);
  }, []);

  return {
    stageRef,
    suited,
    hover(e: React.PointerEvent) {
      if (e.pointerType === "touch") return;
      const l = lens.current;
      aim(e.clientX, e.clientY);
      if (l.r < 1) { l.x = l.tx; l.y = l.ty; }
      l.hover = true;
      run();
    },
    leave(e: React.PointerEvent) {
      if (e.pointerType === "touch") return;
      lens.current.hover = false;
      run();
    },
    toggle(e: React.MouseEvent) {
      const l = lens.current;
      // keyboard clicks have no pointer position: open from the chest core
      if (e.detail === 0) { l.tx = 0.5; l.ty = 0.82; } else aim(e.clientX, e.clientY);
      if (l.r < 1) { l.x = l.tx; l.y = l.ty; }
      suitedRef.current = !suitedRef.current;
      setSuited(suitedRef.current);
      run();
    },
  };
}

/**
 * Interactive 3D-tilting portrait character (Portfolio Character Final).
 * Swaps cleanly between preloaded transparent reaction expressions (`idle`,
 * `happy`, `wink`, `surprised`, `thinking`, and `sleepy`) with smooth pointer
 * perspective tilt, idle float, speech bubble, and click-to-cycle.
 */
export default function HeroCharacter({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { stageRef, suited, hover, leave, toggle } = useSuitReveal();
  const lastPointerRef = useRef("mouse");
  const clickImpulseRef = useRef(0);

  const reaction = useSceneStore((s) => s.characterReaction);
  const customBubble = useSceneStore((s) => s.characterBubble);

  const activeMeta =
    CHARACTER_REACTIONS.find((r) => r.id === reaction) ??
    CHARACTER_REACTIONS[0];
  const activeSrc = characterConfig.reactionImages[reaction] ?? characterConfig.image;
  const displayBubble = customBubble || activeMeta.bubbleText;

  // Expose live window API per character v3 README spec
  useEffect(() => {
    window.setReaction = (next: CharacterReaction) => {
      if (VALID_REACTIONS.has(next)) {
        useSceneStore.getState().setCharacterReaction(next);
      }
    };
    window.setBubble = (text: string) => {
      useSceneStore.getState().setCharacterBubble(text || "");
    };
    return () => {
      delete window.setReaction;
      delete window.setBubble;
    };
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let isVisible = true;
    let rafId = 0;
    const t0 = performance.now();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(wrap);

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const onMove = (e: PointerEvent) => {
      if (!finePointer || e.pointerType !== "mouse") return;
      const { followMouse } = useSceneStore.getState();
      if (!followMouse) {
        tx = 0;
        ty = 0;
        return;
      }
      const rect = wrap.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      tx = Math.max(
        -1,
        Math.min(1, (e.clientX - centerX) / (window.innerWidth / 2))
      );
      ty = Math.max(
        -1,
        Math.min(1, (e.clientY - centerY) / (window.innerHeight / 2))
      );
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    const frame = (now: number) => {
      rafId = window.requestAnimationFrame(frame);
      if (!isVisible || document.hidden) return;

      const { characterReaction, followMouse } = useSceneStore.getState();
      const targetX = followMouse ? tx : 0;
      const targetY = followMouse ? ty : 0;

      cx += (targetX - cx) * 0.08;
      cy += (targetY - cy) * 0.08;

      clickImpulseRef.current *= 0.88;
      if (clickImpulseRef.current < 0.005) clickImpulseRef.current = 0;

      const meta =
        CHARACTER_REACTIONS.find((r) => r.id === characterReaction) ??
        CHARACTER_REACTIONS[0];
      const R = meta.motion;

      const t = (now - t0) / 1000;
      const floatScale = characterConfig.float
        ? 1 + Math.sin(t * 1.4 * R.speed) * 0.008
        : 1;
      const clickScale = Math.sin(clickImpulseRef.current * Math.PI) * 0.025;

      const strength = characterConfig.followStrength * 0.7;
      const rotZ = R.rot * 0.25;
      // Keep bottom torso anchored flush to card bottom even during tilt/scale
      const anchorY = Math.abs(rotZ) * 2.5 + 2;

      stage.style.transformOrigin = "bottom center";
      stage.style.transform =
        `perspective(820px) rotateY(${cx * strength}deg) ` +
        `rotateX(${-cy * strength * 0.6}deg) rotateZ(${rotZ}deg) ` +
        `translate3d(${cx * 3}px, ${anchorY}px, 0) scale(${Math.max(1, R.scale) * floatScale + clickScale})`;
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, [stageRef]);

  const cycleReaction = () => {
    clickImpulseRef.current = 1;
    const current = useSceneStore.getState().characterReaction;
    const idx = CHARACTER_REACTIONS.findIndex((r) => r.id === current);
    const next = CHARACTER_REACTIONS[(idx + 1) % CHARACTER_REACTIONS.length];
    useSceneStore.getState().setCharacterReaction(next.id);
  };

  return (
    <div
      ref={wrapRef}
      className={cn(
        "relative flex w-full flex-col items-center justify-end overflow-hidden",
        className
      )}
    >
      {/* Ambient studio glow calibrated to app OKLCH accent tokens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-6 bottom-6 rounded-full opacity-45 blur-3xl"
        style={{
          background: `radial-gradient(circle, ${characterConfig.glow} 0%, transparent 70%)`,
        }}
      />

      {/* Floating Speech Bubble */}
      <div className="pointer-events-none absolute right-3 top-2 z-20 flex justify-end sm:right-3.5 sm:top-2.5">
        <AnimatePresence mode="wait">
          {displayBubble ? (
            <motion.div
              key={displayBubble}
              initial={{ opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              className="max-w-[175px] rounded-2xl rounded-bl-sm border border-border bg-bg/95 px-3 py-1.5 font-sans text-xs font-medium text-ink shadow-md backdrop-blur-sm"
            >
              {displayBubble}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Full-Width 3D Tilting Portrait Stage — Natural Aspect, Unclipped Shoulders & Hands */}
      <button
        type="button"
        onPointerDown={(e) => { lastPointerRef.current = e.pointerType; }}
        onClick={(e) => {
          // mouse click keeps cycling expressions; touch and keyboard suit up
          if (e.detail !== 0 && lastPointerRef.current === "mouse") cycleReaction();
          else toggle(e);
        }}
        onPointerEnter={hover}
        onPointerMove={hover}
        onPointerLeave={leave}
        aria-pressed={suited}
        aria-label="Portrait of Saad Karim. Hover, tap or press Enter to reveal the armor suit."
        className="group relative z-10 block w-full cursor-pointer focus-visible:outline-2"
      >
        <div
          ref={stageRef}
          className="relative aspect-[900/1043] w-full origin-bottom will-change-transform drop-shadow-[0_14px_24px_rgba(0,0,0,0.18)]"
        >
          <div className="absolute inset-0" style={mask(outside)}>
            {UNIQUE_PORTRAITS.filter((p) => p.key === "idle" || p.src === activeSrc).map((portrait) => {
              const isActive = activeSrc === portrait.src;
              return (
                <Image
                  key={portrait.key}
                  src={portrait.src}
                  alt={
                    portrait.key === "idle"
                      ? "Saad Karim illustrated 3D portrait"
                      : ""
                  }
                  aria-hidden={!isActive}
                  width={900}
                  height={1043}
                  unoptimized
                  priority={portrait.key === "idle"}
                  draggable={false}
                  className={cn(
                    "absolute inset-0 h-full w-full select-none object-contain object-bottom transition-opacity duration-150",
                    isActive ? "opacity-100" : "pointer-events-none opacity-0"
                  )}
                />
              );
            })}
          </div>
          <div aria-hidden="true" className="absolute inset-0" style={mask(inside)}>
            <Image
              src={SUIT_SRC}
              alt=""
              width={900}
              height={1043}
              unoptimized
              loading="eager"
              fetchPriority="low"
              draggable={false}
              className="absolute inset-0 h-full w-full select-none object-contain object-bottom"
            />
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-bright/80 transition-opacity duration-200"
            style={{ left: "var(--lens-x, 50%)", top: "var(--lens-y, 40%)", width: "calc(var(--lens-r, 0px) * 2)", opacity: "var(--lens-ring, 0)" }}
          />
        </div>
      </button>
      <p aria-hidden="true" className="pointer-events-none absolute bottom-2 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-bg/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted backdrop-blur-sm">
        <span className="pointer-coarse:hidden">Hover to reveal the suit</span>
        <span className="hidden pointer-coarse:inline">{suited ? "Tap to remove" : "Tap to suit up"}</span>
      </p>
    </div>
  );
}
