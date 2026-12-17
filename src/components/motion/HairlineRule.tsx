"use client";

import { DURATION, EASE, useSafeReducedMotion, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface HairlineRuleProps {
  className?: string;
  delay?: number;
}

export default function HairlineRule({
  className,
  delay = 0,
}: HairlineRuleProps) {
  const reduceMotion = useSafeReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION.reveal, delay, ease: EASE.editorial }}
      className={cn("h-px w-full origin-left bg-border", className)}
    />
  );
}
