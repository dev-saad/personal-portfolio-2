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
import { useEffect, useRef } from "react";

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

/**
 * Interactive 3D-tilting portrait character (Portfolio Character Final).
 * Swaps cleanly between preloaded transparent reaction expressions (`idle`,
 * `happy`, `wink`, `surprised`, `thinking`, and `sleepy`) with smooth pointer
 * perspective tilt, idle float, speech bubble, and click-to-cycle.
 */
export default function HeroCharacter({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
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
  }, []);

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
        onClick={cycleReaction}
        onPointerEnter={() => useSceneStore.getState().setCursor("React", "pill")}
        onPointerLeave={() => useSceneStore.getState().setCursor(null, "default")}
        aria-label={`Interactive character portrait (${activeMeta.label}). Click to change reaction.`}
        className="group relative z-10 block w-full cursor-pointer focus-visible:outline-2"
      >
        <div
          ref={stageRef}
          className="relative aspect-[900/1043] w-full origin-bottom will-change-transform drop-shadow-[0_14px_24px_rgba(0,0,0,0.18)]"
        >
          {UNIQUE_PORTRAITS.map((portrait) => {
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
                priority
                draggable={false}
                className={cn(
                  "absolute inset-0 h-full w-full select-none object-contain object-bottom transition-opacity duration-150",
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                )}
              />
            );
          })}
        </div>
      </button>
    </div>
  );
}
