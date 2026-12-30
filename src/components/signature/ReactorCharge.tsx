"use client";

import { useSceneStore } from "@/store/use-scene-store";
import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useMotionValueEvent } from "motion/react";

const SEGMENTS = 10;

/** Desktop: a core that charges as you read, and turns into the hire button when full. */
export default function ReactorCharge() {
  const pathname = usePathname();
  const inFooter = useSceneStore((s) => s.isInFooter);
  const { scrollYProgress } = useScroll();
  const [level, setLevel] = useState(0);
  const glow = useTransform(scrollYProgress, [0, 0.9], [0.2, 1]);
  useMotionValueEvent(scrollYProgress, "change", (p) => setLevel(Math.min(SEGMENTS, Math.round((p / 0.85) * SEGMENTS))));
  const full = level === SEGMENTS;

  if (pathname === "/contact" || inFooter) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 md:flex">
      {full ? (
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}>
          <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full bg-accent-bright px-5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-accent-ink shadow-lg">
            Fully charged. Start a project
          </Link>
        </motion.div>
      ) : null}
      <div aria-hidden="true" className="relative size-16 rounded-full bg-[oklch(0.13_0.025_25/0.92)]">
        <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
          {Array.from({ length: SEGMENTS }, (_, i) => (
            <circle key={i} cx="32" cy="32" r="27" fill="none" strokeWidth="5" pathLength="100" strokeDasharray="7 93" strokeDashoffset={-i * 10} stroke={i < level ? "var(--accent-bright)" : "#ffffff22"} />
          ))}
        </svg>
        <motion.span style={{ opacity: glow }} className="absolute inset-4 rounded-full bg-[radial-gradient(closest-side,#eafaff,#7fdcff_55%,transparent)]" />
      </div>
    </div>
  );
}
