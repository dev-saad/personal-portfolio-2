"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";

const QUERY = "(min-width: 1024px)";
const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

/**
 * Moves its content at a different speed from the page: positive `speed` lags
 * behind, negative runs ahead. Desktop only; still on phones and reduced motion.
 * `fromTop` is for content already on screen at load, so it starts in place.
 */
export default function Parallax({ children, className, speed, fromTop = false }: { children?: ReactNode; className?: string; speed: number; fromTop?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const { scrollYProgress } = useScroll({ target: ref, offset: fromTop ? ["start start", "end start"] : ["start end", "end start"] });
  const range = useTransform(scrollYProgress, [0, 1], fromTop ? [0, speed * 2] : [-speed, speed]);
  const y = useSpring(range, { stiffness: 140, damping: 30, mass: 0.4 });
  const active = desktop && !reduce;

  return (
    <div ref={ref} className={cn(className)}>
      <motion.div style={{ y: active ? y : 0 }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}
