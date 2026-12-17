"use client";

import { EASE_EDITORIAL, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import type { ReactNode } from "react";

interface RevealFrameProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function RevealFrame({
  children,
  className,
  delay = 0,
}: RevealFrameProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, clipPath: "inset(6% 0% 0% 0% round 12px)" }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0% 0% 0% round 12px)",
      }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
