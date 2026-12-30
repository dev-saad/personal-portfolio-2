"use client";

import { DURATION, EASE, SPRING } from "@/lib/motion";
import { useSceneStore } from "@/store/use-scene-store";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorLabel = useSceneStore((s) => s.cursorLabel);
  const cursorVariant = useSceneStore((s) => s.cursorVariant);
  const cursorPreviewSrc = useSceneStore((s) => s.cursorPreviewSrc);
  const cursorPreviewAlt = useSceneStore((s) => s.cursorPreviewAlt);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, SPRING.cursor);
  const y = useSpring(rawY, SPRING.cursor);

  useEffect(() => {
    const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(fineMq.matches && !reduceMq.matches);
    };
    update();

    fineMq.addEventListener("change", update);
    reduceMq.addEventListener("change", update);
    return () => {
      fineMq.removeEventListener("change", update);
      reduceMq.removeEventListener("change", update);
    };
  }, []);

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
        {cursorVariant === "preview" && cursorPreviewSrc ? (
          <motion.div
            key={`preview-${cursorPreviewSrc}`}
            initial={{ scale: 0.78, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.78, opacity: 0 }}
            transition={{ duration: DURATION.micro, ease: EASE.editorial }}
            className="relative -translate-y-14 overflow-hidden rounded-xl border border-border bg-bg p-1 shadow-2xl"
          >
            <div className="relative h-[108px] w-[172px] overflow-hidden rounded-lg bg-surface">
              <Image
                src={cursorPreviewSrc}
                alt={cursorPreviewAlt || ""}
                fill
                sizes="172px"
                className="object-cover object-top"
              />
            </div>
            {cursorLabel ? (
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-accent-bright px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-accent-ink shadow">
                <span>{cursorLabel}</span>
                <span>↗</span>
              </span>
            ) : null}
          </motion.div>
        ) : cursorLabel ? (
          <motion.div
            key={`pill-${cursorLabel}`}
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.72, opacity: 0 }}
            transition={{ duration: DURATION.micro, ease: EASE.editorial }}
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
            transition={{ duration: DURATION.micro }}
            className="flex size-8 items-center justify-center rounded-full border border-dashed border-reactor"
          >
            <span className="size-1.5 rounded-full bg-reactor shadow-[0_0_10px_2px_var(--reactor)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
