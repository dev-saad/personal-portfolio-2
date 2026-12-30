"use client";

import DirectionalButton from "@/components/motion/DirectionalButton";
import MagneticButton from "@/components/motion/MagneticButton";
import RevealFrame from "@/components/motion/RevealFrame";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { DURATION, EASE } from "@/lib/motion";
import { copyToClipboard } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { toast } from "sonner";

const emptySubscribe = () => () => {};

function getSheenEnabled(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function ContactCtaSection() {
  const [copied, setCopied] = useState(false);
  const sheenRef = useRef<HTMLDivElement>(null);
  const sheenEnabled = useSyncExternalStore(
    emptySubscribe,
    getSheenEnabled,
    () => false
  );

  const handleCopy = async () => {
    const ok = await copyToClipboard(PORTFOLIO_DATA.email);
    if (ok) {
      setCopied(true);
      toast.success(`Copied ${PORTFOLIO_DATA.email} to clipboard`);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!sheenEnabled || e.pointerType !== "mouse" || !sheenRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    sheenRef.current.style.setProperty("--mx", `${mx.toFixed(1)}%`);
    sheenRef.current.style.setProperty("--my", `${my.toFixed(1)}%`);
    sheenRef.current.style.opacity = "1";
  };

  const handlePointerLeave = () => {
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  return (
    <section
      aria-labelledby="cta-heading"
      className="border-t border-border py-24 sm:py-32"
    >
      <RevealFrame className="container-editorial">
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative flex flex-col items-start justify-between gap-10 overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12 lg:flex-row lg:items-end"
        >
          {sheenEnabled ? (
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              style={{
                background:
                  "radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklch, var(--accent-bright) 10%, transparent), transparent 60%)",
              }}
            />
          ) : null}

          <div className="relative z-10 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              {PORTFOLIO_DATA.availability}
            </p>
            <SplitTextReveal
              as="h2"
              className="mt-3 display-hero font-bold text-ink"
            >
              <span id="cta-heading">Have a project? Let&apos;s ship it.</span>
            </SplitTextReveal>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Whether launching from a Figma system or upgrading an existing
              Next.js application, I reply directly to every inquiry.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <MagneticButton strength={0.22}>
              <DirectionalButton
                href="/contact"
                label="Start a Project"
                variant="contrast"
                size="lg"
              />
            </MagneticButton>

            <a href={PORTFOLIO_DATA.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-accent-bright px-6 text-sm font-semibold text-accent-ink">
              Chat on WhatsApp
            </a>

            <MagneticButton strength={0.18}>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-border bg-bg px-5 py-3 font-mono text-xs text-ink transition-colors duration-200 hover:border-ink active:scale-[0.98]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="check"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ duration: DURATION.micro, ease: EASE.snap }}
                      className="inline-flex"
                    >
                      <Check className="size-4 text-accent" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ duration: DURATION.micro, ease: EASE.snap }}
                      className="inline-flex"
                    >
                      <Copy className="size-4 text-ink-muted" />
                    </motion.span>
                  )}
                </AnimatePresence>
                <span>{copied ? "Copied Email" : PORTFOLIO_DATA.email}</span>
              </button>
            </MagneticButton>
          </div>
        </div>
      </RevealFrame>
    </section>
  );
}
