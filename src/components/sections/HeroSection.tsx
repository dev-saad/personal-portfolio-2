"use client";

import SuitStage from "@/components/arc/SuitStage";
import Parallax from "@/components/motion/Parallax";
import HeroCharacter from "@/components/motion/HeroCharacter";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { DURATION, EASE } from "@/lib/motion";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  const handleScrollExplore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent("lenis-scroll-to", {
        detail: { target: "#services", offset: -16 },
      })
    );
  };

  return (
    <section
      aria-labelledby="hero-heading"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className="hud-spotlight relative isolate overflow-hidden border-b border-border pb-12 pt-24 sm:pb-20 sm:pt-32 lg:pt-36"
    >
      <div className="container-editorial grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <Parallax fromTop speed={-35} className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.ui, ease: EASE.editorial }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
              {PORTFOLIO_DATA.availability}
            </span>
          </motion.div>

          <SplitTextReveal
            as="h1"
            triggerOnMount
            delay={0.04}
            stagger={0.075}
            className="display-hero font-bold text-ink"
          >
            <span id="hero-heading" className="block py-1">
              {PORTFOLIO_DATA.headlineLead}{" "}
              <span className="relative inline-block border border-accent/65 bg-accent-bright/30 px-2.5 py-0.5 text-ink dark:bg-accent-bright/22">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 size-1.5 bg-accent"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 size-1.5 bg-accent"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 size-1.5 bg-accent"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 size-1.5 bg-accent"
                />
                {PORTFOLIO_DATA.headlineHighlight}
                <span
                  aria-hidden="true"
                  className="animate-caret ml-0.5 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] bg-accent align-baseline"
                />
              </span>{" "}
              {PORTFOLIO_DATA.headlineTail}
            </span>
          </SplitTextReveal>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.2,
              ease: EASE.editorial,
            }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {PORTFOLIO_DATA.positioning}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.3,
              ease: EASE.editorial,
            }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link href="/contact" className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent-bright px-7 font-semibold text-accent-ink sm:w-auto">
              Start a Project
            </Link>
            <a href={PORTFOLIO_DATA.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-border bg-surface px-7 font-semibold text-ink sm:w-auto">
              Chat on WhatsApp
            </a>
            <Link href="/work" className="link-underline inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
              See my work
            </Link>
            <a href={PORTFOLIO_DATA.cvPath} download="Saad-Karim-CV.pdf" className="link-underline inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
              Download CV
            </a>
          </motion.div>
        </Parallax>

        {/* Right Interactive Character Stage — 440px Card Width */}
        <motion.div
          initial={{ opacity: 0, scale: 1.035 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.65,
            delay: 0.14,
            ease: EASE.editorial,
          }}
          className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:ml-auto lg:mr-0"
        >
          <Parallax fromTop speed={55}>
          <SuitStage>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-surface via-bg to-accent/15">
            <HeroCharacter />

            {/* Minimal Nameplate Footer */}
            <div className="border-t border-border bg-bg/90 px-4 py-3 text-center">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink">
                {PORTFOLIO_DATA.name}
              </span>
            </div>
          </div>
          </SuitStage>
          </Parallax>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.42, ease: EASE.smooth }}
        className="container-editorial mt-12 hidden items-center justify-between border-t border-border pt-5 sm:flex"
      >
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
          {PORTFOLIO_DATA.role}
        </span>
        <a
          href="#services"
          onClick={handleScrollExplore}
          className="group link-underline inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-ink"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0.5" />
        </a>
      </motion.div>
    </section>
  );
}
