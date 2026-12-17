"use client";

import { SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";

const emptySubscribe = () => () => {};

function getMagneticEnabled(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
}

export default function MagneticButton({
  children,
  className,
  strength = 0.16,
  maxOffset = 7,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(
    emptySubscribe,
    getMagneticEnabled,
    () => false
  );

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING.magnetic);
  const y = useSpring(rawY, SPRING.magnetic);

  // Subtle inner lead offset creates genuine 2-layer tactile parallax depth
  const innerX = useTransform(x, (v) => v * 0.32);
  const innerY = useTransform(y, (v) => v * 0.32);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== "mouse") return;
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const nx = Math.max(
      -1,
      Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1))
    );
    const ny = Math.max(
      -1,
      Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1))
    );

    const limit = Math.min(maxOffset, Math.max(3, strength * 28));
    rawX.set(nx * limit);
    rawY.set(ny * Math.min(limit, 5));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("inline-flex", className)}
    >
      <motion.div
        style={enabled ? { x, y } : undefined}
        className="inline-flex"
      >
        <motion.div
          style={enabled ? { x: innerX, y: innerY } : undefined}
          className="inline-flex"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
