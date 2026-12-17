"use client";

import { SPRING_MAGNETIC } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
}

export default function MagneticButton({
  children,
  className,
  strength = 0.14,
  maxOffset = 6,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_MAGNETIC);
  const y = useSpring(rawY, SPRING_MAGNETIC);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const nx = Math.max(
      -1,
      Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2))
    );
    const ny = Math.max(
      -1,
      Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2))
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
      <motion.div style={{ x, y }} className="inline-flex">
        {children}
      </motion.div>
    </div>
  );
}
