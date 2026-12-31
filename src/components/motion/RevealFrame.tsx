"use client";

import { DURATION, EASE, VIEWPORT_ONCE } from "@/lib/motion";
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
      initial={{ opacity: 0, y: 20, clipPath: "inset(6% -10% -10% -10%)" }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: "inset(-10% -10% -10% -10%)",
        transitionEnd: { clipPath: "none" },
      }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION.reveal, delay, ease: EASE.editorial }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
