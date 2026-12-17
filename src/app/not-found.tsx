"use client";

import MagneticButton from "@/components/motion/MagneticButton";
import { EASE_EDITORIAL } from "@/lib/motion";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[75dvh] items-center py-28">
      <div className="container-editorial text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="font-mono text-xs uppercase tracking-[0.18em] text-accent"
        >
          Error 404
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
          className="mt-4 font-display text-[clamp(4rem,14vw,10rem)] font-extrabold leading-[0.88] tracking-[-0.05em] text-ink"
        >
          Page not found.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: EASE_EDITORIAL }}
          className="mx-auto mt-6 max-w-md text-base text-ink-muted"
        >
          The route you requested does not exist or has moved to the new case
          study archive.
        </motion.p>

        <div className="mt-10 flex justify-center gap-4">
          <MagneticButton strength={0.2}>
            <Link
              href="/"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-surface-contrast px-6 py-3 text-sm font-semibold text-ink-on-contrast"
            >
              <ArrowLeft className="size-4" />
              <span>Return Home</span>
            </Link>
          </MagneticButton>
          <Link
            href="/work"
            className="inline-flex min-h-12 items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            View Selected Work
          </Link>
        </div>
      </div>
    </section>
  );
}
