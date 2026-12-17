"use client";

import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { DURATION, EASE, SPRING_PILL } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = PORTFOLIO_DATA.testimonials;
  const active = items[activeIndex];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-24 py-24 sm:py-32"
    >
      <div className="container-editorial">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-band px-6 py-12 text-band-ink sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="bg-editorial-grid pointer-events-none absolute inset-0"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 border-b border-white/12 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-bright">
                Client Feedback
              </p>
              <SplitTextReveal
                as="h2"
                className="mt-2 display-h2 font-bold text-band-ink"
              >
                <span id="testimonials-heading">Words from collaborators.</span>
              </SplitTextReveal>
            </div>

            <div
              role="tablist"
              aria-label="Select client testimonial"
              className="flex flex-wrap gap-2"
            >
              {items.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`testimonial-panel-${item.id}`}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "relative z-10 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 active:scale-[0.98]",
                      selected
                        ? "border-transparent text-accent-ink"
                        : "border-white/15 bg-white/5 text-band-ink/80 hover:border-white/35 hover:text-band-ink"
                    )}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="testimonial-active-tab"
                        transition={SPRING_PILL}
                        className="absolute inset-0 -z-10 rounded-full bg-accent-bright"
                      />
                    ) : null}
                    <span className="font-mono text-xs tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id={`testimonial-panel-${active.id}`}
            role="tabpanel"
            className="relative z-10 pt-10"
          >
            <AnimatePresence mode="wait">
              <motion.figure
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: DURATION.hover, ease: EASE.editorial }}
              >
                <blockquote className="max-w-4xl font-sans text-xl leading-relaxed text-band-ink sm:text-2xl md:text-[1.7rem]">
                  “{active.quote}”
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-band-ink/65">
                  <span className="text-accent-bright">{active.name}</span>
                  <span>·</span>
                  <span>{active.context}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
