"use client";

import { DURATION, EASE } from "@/lib/motion";
import { motion } from "motion/react";
import { useEffect, type ReactNode } from "react";

let hasCompletedInitialPaint = false;

/**
 * Subtle non-blocking editorial transition on client-side route switches.
 * Skips initial SSR/first-paint entrance so LCP renders at opacity 1 immediately.
 */
export default function Template({ children }: { children: ReactNode }) {
  const shouldAnimate = hasCompletedInitialPaint;

  useEffect(() => {
    hasCompletedInitialPaint = true;
  }, []);

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATION.hover, ease: EASE.smooth }}
    >
      {children}
    </motion.div>
  );
}
