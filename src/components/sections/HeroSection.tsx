"use client";

import HeroCharacter from "@/components/motion/HeroCharacter";
import MagneticButton from "@/components/motion/MagneticButton";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pt-40"
    >
      <div className="container-editorial grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
              {PORTFOLIO_DATA.availability}
            </span>
          </div>

          <SplitTextReveal
            as="h1"
            triggerOnMount
            className="display-hero font-bold text-ink"
          >
            <span id="hero-heading" className="block py-1">
              {PORTFOLIO_DATA.headlineLead}{" "}
              <span className="relative inline-block border border-accent/65 bg-accent-bright/30 px-2.5 py-0.5 text-ink">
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

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {PORTFOLIO_DATA.positioning}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton strength={0.22}>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-surface-contrast px-6 py-3 font-sans text-sm font-semibold text-ink-on-contrast transition-transform hover:opacity-92 active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <span className="flex size-5 items-center justify-center rounded-full bg-accent-bright text-accent-ink">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
            </MagneticButton>

            <MagneticButton strength={0.18}>
              <Link
                href="/work"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-bg px-6 py-3 font-sans text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="size-4" />
              </Link>
            </MagneticButton>
          </div>
        </div>

        {/* Right Interactive Character Stage — 440px Card Width */}
        <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:ml-auto lg:mr-0">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-surface via-bg to-accent/15">
            <HeroCharacter />

            {/* Minimal Nameplate Footer */}
            <div className="border-t border-border bg-bg/90 px-4 py-3 text-center">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink">
                {PORTFOLIO_DATA.name}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="container-editorial mt-12 hidden items-center justify-between border-t border-border pt-5 sm:flex">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
          {PORTFOLIO_DATA.role}
        </span>
        <a
          href="#about-section"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-ink"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="size-3.5" />
        </a>
      </div>
    </section>
  );
}
