"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useState, type ReactNode } from "react";
import ArcReactor from "./ArcReactor";

const READOUTS = [
  ["Experience", "6+ yrs"],
  ["Peak traffic", "40K-50K / day"],
  ["Product", "Haulta SaaS"],
] as const;

/** Hero stage: HUD frame around the portrait, with an original two-part visor that closes over it. */
export default function SuitStage({ children }: { children: ReactNode }) {
  const [suited, setSuited] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const spin = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 200]);
  const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 190, damping: 20 };

  return (
    <div data-repulsor-source className="relative">
      <motion.div style={{ rotate: spin }} className="pointer-events-none absolute -right-20 -top-20 -z-10 w-72 opacity-70">
        <ArcReactor />
      </motion.div>

      <div className="hud-frame">
        <div className="relative">
          {children}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            <motion.svg viewBox="0 0 100 116" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
              {/* brow plate and single-band visor drop from above */}
              <motion.g initial={false} animate={{ y: suited ? 0 : -90, opacity: suited ? 1 : 0 }} transition={spring}>
                <path d="M28 36 L34 24 L50 19 L66 24 L72 36 L72 41 H28 Z" fill="#3a1110" stroke="#f2b33d" strokeWidth=".7" />
                <path d="M39 27 H61 M43 32 H57" stroke="#f2b33d" strokeWidth=".6" />
                <path className="visor-glow" d="M29 41.5 H71 L68 49 H54 L50 46.5 L46 49 H32 Z" fill="#7fdcff" fillOpacity=".82" stroke="#e9fbff" strokeWidth=".6" />
              </motion.g>
              {/* segmented respirator rises from below, with a mini core */}
              <motion.g initial={false} animate={{ y: suited ? 0 : 80, opacity: suited ? 1 : 0 }} transition={spring}>
                <path d="M30 56 L40 60 H60 L70 56 L66 76 L58 85 H42 L34 76 Z" fill="#171214" stroke="#d63a2c" strokeWidth="1" />
                <path d="M36 65 L44 68 M37 71 L44 74 M64 65 L56 68 M63 71 L56 74" stroke="#f2b33d" strokeWidth="1" />
                <circle className="visor-glow" cx="50" cy="73" r="3.6" fill="#dff8ff" stroke="#f2b33d" strokeWidth="1" />
              </motion.g>
            </motion.svg>
          </div>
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
        <button
          type="button"
          aria-pressed={suited}
          onClick={() => setSuited((v) => !v)}
          className="min-h-11 cursor-pointer rounded-full border border-accent-bright px-4 font-mono text-xs uppercase tracking-[0.14em] text-accent-bright-text transition-colors hover:bg-accent-bright hover:text-accent-ink"
        >
          {suited ? "Open visor" : "Suit up"}
        </button>
      </div>
    </div>
  );
}
