"use client";

import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

export const EASE = {
  /** Snappy exponential deceleration — hovers, clip-path wipes, slot text, headlines */
  editorial: [0.16, 1, 0.3, 1] as const,
  /** Silky entrance settle — card reveals, route fades, modal entries */
  smooth: [0.22, 1, 0.36, 1] as const,
  /** Symmetric curve — mask curtains and reversible transitions */
  inOut: [0.65, 0, 0.35, 1] as const,
  /** Crisp micro feedback — icon swaps, arrow nudges, active taps */
  snap: [0.2, 0.8, 0.2, 1] as const,
} as const;

export const DURATION = {
  /** Taps, ticks, focus rings, icon swaps */
  micro: 0.18,
  /** Hover wipes, text rolls, link underlines, card accents */
  hover: 0.32,
  /** Tabs, drawers, filter pills, command palette */
  ui: 0.4,
  /** Headlines, clip-path image shutters, hairline draws */
  reveal: 0.7,
  /** Hero cascade & large editorial entrances */
  dramatic: 0.85,
} as const;

export const STAGGER = {
  tight: 0.045,
  default: 0.075,
  editorial: 0.1,
} as const;

export const SPRING = {
  magnetic: {
    type: "spring" as const,
    stiffness: 320,
    damping: 24,
    mass: 0.6,
  },
  magneticInner: {
    type: "spring" as const,
    stiffness: 360,
    damping: 22,
    mass: 0.45,
  },
  tilt: {
    type: "spring" as const,
    stiffness: 260,
    damping: 26,
    mass: 0.7,
  },
  cursor: {
    type: "spring" as const,
    stiffness: 460,
    damping: 32,
    mass: 0.35,
  },
  pill: {
    type: "spring" as const,
    stiffness: 380,
    damping: 30,
  },
  scroll: {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  },
} as const;

export const PARALLAX = {
  subtle: 18,
  card: 24,
  hero: 36,
  wordmark: 48,
} as const;

export const TILT_MAX_DEG = 4.5;

/* Backward-compatible aliases */
export const EASE_EDITORIAL = EASE.editorial;
export const SPRING_MAGNETIC = SPRING.magnetic;
export const SPRING_CURSOR = SPRING.cursor;
export const SPRING_PILL = SPRING.pill;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

const emptySubscribe = () => () => {};

/**
 * SSR-safe reduced-motion hook: returns `false` on SSR and initial hydration pass
 * to guarantee zero hydration mismatch, then mirrors `prefers-reduced-motion` post-mount.
 */
export function useSafeReducedMotion(): boolean {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const reduceMotion = useReducedMotion();
  return Boolean(mounted && reduceMotion);
}

export function isFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
