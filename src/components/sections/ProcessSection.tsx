"use client";

import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const steps = PORTFOLIO_DATA.process;
  const active = steps[activeIndex];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-24 border-y border-border bg-band py-20 text-band-ink sm:py-28"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header + Active Detail Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SplitTextReveal
              as="h2"
              className="display-h2 font-bold text-band-ink"
            >
              <span id="process-heading">
                From idea to launch, step by step.
              </span>
            </SplitTextReveal>
            <p className="mt-4 max-w-md text-base leading-relaxed text-band-ink/70">
              One consistent engineering workflow from design handoff to
              production polish—clear milestones, zero guesswork.
            </p>

            {/* Active Stage Inspector Card */}
            <div className="mt-8 rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                >
                  <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-accent-bright">
                    <span className="tabular-nums">Stage {active.step}</span>
                    <span>{active.subtitle}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-band-ink">
                    {active.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-band-ink/75">
                    {active.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {active.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-band-ink/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Numbered 01–06 Step Selector Rows */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-white/12 border-y border-white/12">
              {steps.map((step, index) => {
                const isSelected = index === activeIndex;
                return (
                  <li key={step.step}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isSelected}
                      className={cn(
                        "group flex w-full items-start gap-5 py-6 text-left transition-colors sm:items-center sm:gap-8 sm:py-7",
                        isSelected
                          ? "text-band-ink"
                          : "text-band-ink/60 hover:text-band-ink"
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-sm font-medium tabular-nums transition-colors",
                          isSelected
                            ? "text-accent-bright"
                            : "text-band-ink/45 group-hover:text-accent-bright"
                        )}
                      >
                        {step.step}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                            {step.title}
                          </span>
                          <span className="font-mono text-xs text-band-ink/55">
                            {step.subtitle}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-band-ink/70 lg:hidden">
                          {step.description}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-1 size-2.5 shrink-0 rounded-full transition-transform",
                          isSelected
                            ? "scale-110 bg-accent-bright"
                            : "bg-white/25 group-hover:bg-accent-bright/60"
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
