"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";
import ArcReactor from "./ArcReactor";

const READOUTS = [
  ["Experience", "6+ yrs"],
  ["Peak traffic", "40K-50K / day"],
  ["Product", "Haulta SaaS"],
] as const;

/** Hero stage: HUD frame around the portrait, with experience readouts below. */
export default function SuitStage({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const spin = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 200]);

  return (
    <div className="relative">
      <motion.div style={{ rotate: spin }} className="pointer-events-none absolute -right-20 -top-20 -z-10 w-72 opacity-70">
        <ArcReactor />
      </motion.div>

      <div className="hud-frame">
        <div className="relative">
          {children}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <dl className="grid flex-1 grid-cols-3 gap-2">
          {READOUTS.map(([label, value]) => (
            <div key={label} className="border-l-2 border-accent-bright pl-2">
              <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">{label}</dt>
              <dd className="font-mono text-xs text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
