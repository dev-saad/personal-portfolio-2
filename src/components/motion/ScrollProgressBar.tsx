"use client";

import { SPRING, useSafeReducedMotion } from "@/lib/motion";
import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollProgressBar() {
  const reduceMotion = useSafeReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, SPRING.scroll);
  const scaleX = reduceMotion ? scrollYProgress : smoothScaleX;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2.5px] origin-left bg-gradient-to-r from-accent via-accent to-accent-bright"
    />
  );
}
