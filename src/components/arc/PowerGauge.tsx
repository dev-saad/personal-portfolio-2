"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

/** Scroll progress shown as a core charging up. */
export default function PowerGauge() {
  const { scrollYProgress } = useScroll();
  const [pct, setPct] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setPct(Math.round(v * 100)));

  return (
    <div aria-hidden="true" className={`pointer-events-none fixed bottom-5 left-5 z-40 hidden items-center gap-2.5 transition-opacity duration-300 md:flex ${pct > 4 && pct < 92 ? "opacity-100" : "opacity-0"}`}>
      <svg viewBox="0 0 40 40" className="size-11 -rotate-90">
        <circle cx="20" cy="20" r="16" fill="var(--bg)" stroke="var(--border)" strokeWidth="3" />
        <motion.circle cx="20" cy="20" r="16" fill="none" stroke="var(--reactor)" strokeWidth="3" style={{ pathLength: scrollYProgress }} />
        <circle cx="20" cy="20" r="6" fill="var(--reactor)" opacity={0.3 + pct / 140} />
      </svg>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted tabular-nums">Power {pct}%</span>
    </div>
  );
}
