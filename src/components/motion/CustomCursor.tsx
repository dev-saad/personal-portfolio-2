"use client";

import { SPRING_CURSOR } from "@/lib/motion";
import { useSceneStore } from "@/store/use-scene-store";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

function getCursorEnabled(): boolean {
  if (typeof window === "undefined") return false;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return fine && !reduce;
}

export default function CustomCursor() {
  const enabled = useSyncExternalStore(
    emptySubscribe,
    getCursorEnabled,
    () => false
  );
  const [visible, setVisible] = useState(false);
  const cursorLabel = useSceneStore((s) => s.cursorLabel);
  const cursorVariant = useSceneStore((s) => s.cursorVariant);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, SPRING_CURSOR);
  const y = useSpring(rawY, SPRING_CURSOR);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible || cursorVariant === "hidden") return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 select-none"
    >
      <AnimatePresence mode="wait">
        {cursorLabel ? (
          <motion.div
            key="pill"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="flex items-center gap-1.5 rounded-full bg-accent-bright px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent-ink shadow-md"
          >
            <span>{cursorLabel}</span>
            <span aria-hidden="true">↗</span>
          </motion.div>
        ) : (
          <motion.div
            key="dot"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.75 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="size-2.5 rounded-full bg-accent ring-1 ring-bg/60"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
