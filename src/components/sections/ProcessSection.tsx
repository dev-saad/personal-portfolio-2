"use client";

import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { DURATION, EASE, SPRING, SPRING_PILL, useSafeReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import { useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useSafeReducedMotion();

  const steps = PORTFOLIO_DATA.process;
  const active = steps[activeIndex];

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 65%", "end 55%"],
  });
  const railScaleY = useSpring(scrollYProgress, SPRING.scroll);

  useGSAP(
    () => {
      if (reduceMotion) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-process-step]");
      items.forEach((item, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 58%",
          end: "bottom 58%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    },
    { scope: sectionRef, dependencies: [reduceMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="relative scroll-mt-24 overflow-x-clip border-y border-border bg-band py-24 text-band-ink sm:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0"
      />

      <div className="container-editorial relative z-10">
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
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-xs">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: DURATION.hover, ease: EASE.editorial }}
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

          {/* Right Numbered 01–06 Step Selector Rows + Vertical Progress Rail */}
          <div className="relative lg:col-span-7">
            {/* Desktop Scroll Progress Rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-0 top-6 hidden w-px bg-white/12 sm:block"
            >
              <motion.div
                style={{ scaleY: reduceMotion ? 1 : railScaleY }}
                className="h-full w-full origin-top bg-accent-bright"
              />
            </div>

            <ol
              ref={listRef}
              className="divide-y divide-white/12 border-y border-white/12 sm:pl-8"
            >
              {steps.map((step, index) => {
                const isSelected = index === activeIndex;
                return (
                  <li key={step.step} data-process-step={step.step}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isSelected}
                      className={cn(
                        "group flex w-full cursor-pointer items-start gap-5 py-6 text-left transition-colors duration-300 sm:items-center sm:gap-8 sm:py-7",
                        isSelected
                          ? "text-band-ink"
                          : "text-band-ink/55 hover:text-band-ink"
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-sm font-medium tabular-nums transition-colors duration-300",
                          isSelected
                            ? "text-accent-bright"
                            : "text-band-ink/45 group-hover:text-accent-bright"
                        )}
                      >
                        {step.step}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span
                            className={cn(
                              "font-display text-xl font-bold tracking-tight transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-2xl",
                              isSelected
                                ? "translate-x-1.5"
                                : "group-hover:translate-x-2"
                            )}
                          >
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

                      <span className="relative mt-1 flex size-3 shrink-0 items-center justify-center">
                        <span
                          aria-hidden="true"
                          className="size-2 rounded-full bg-white/25 transition-colors group-hover:bg-accent-bright/60"
                        />
                        {isSelected ? (
                          <motion.span
                            layoutId="process-active-dot"
                            transition={SPRING_PILL}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-accent-bright shadow-[0_0_0_4px_oklch(0.85_0.16_128/0.22)]"
                          />
                        ) : null}
                      </span>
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
