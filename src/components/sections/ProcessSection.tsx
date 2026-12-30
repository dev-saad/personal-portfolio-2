"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/** The six steps in the words a client would use. Order matches PORTFOLIO_DATA.process. */
const PLAIN = [
  { name: "We talk", text: "You tell me what you need and what it has to do for your business.", gets: ["A clear plan", "Milestones"] },
  { name: "I map it", text: "We agree the pages and how a visitor moves through them, on phones first.", gets: ["Page layout", "Menu and flow"] },
  { name: "I design the look", text: "Colours, type and movement, so it feels like your brand.", gets: ["Colours and type", "Movement style"] },
  { name: "I build it", text: "The pages become working code, with your forms and data connected.", gets: ["Working pages", "Connected forms"] },
  { name: "I make it fast", text: "Speed, search basics, keyboard use and different screen sizes get checked.", gets: ["Faster loading", "Search basics"] },
  { name: "We launch", text: "It goes live, you get the code, and I polish what comes up.", gets: ["A live site", "Your code"] },
];

/**
 * "Flight path": on desktop the page holds still while the steps fly past sideways;
 * on phones each step card slides up and stacks on the one before.
 */
export default function ProcessSection() {
  const steps = PORTFOLIO_DATA.process;
  const ref = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const [travel, setTravel] = useState(0);
  const [wide, setWide] = useState(false);
  const [current, setCurrent] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0.04, 0.96], [0, -travel]);
  const ghostX = useTransform(smooth, [0, 1], ["8%", "-30%"]);
  const sideways = wide && !reduce;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const measure = () => {
      setWide(mq.matches);
      const rail = railRef.current;
      if (rail) setTravel(Math.max(0, rail.scrollWidth - rail.parentElement!.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (railRef.current) ro.observe(railRef.current);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
    };
  }, [sideways]);

  useMotionValueEvent(scrollYProgress, "change", (p) => setCurrent(Math.min(steps.length - 1, Math.floor(p * steps.length))));

  return (
    <section ref={ref} id="process" aria-labelledby="process-heading" className="relative border-b border-border" style={sideways ? { height: `${steps.length * 55}vh` } : undefined}>
      <div className={sideways ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16" : "py-16 sm:py-24"}>
        {sideways ? (
          <motion.p aria-hidden="true" style={{ x: ghostX }} className="pointer-events-none absolute bottom-2 left-0 whitespace-nowrap font-display text-[16vw] font-extrabold leading-none text-ink/[0.04]">
            IDEA TO LAUNCH
          </motion.p>
        ) : null}
        <div className="container-editorial relative">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">How we work</p>
          <h2 id="process-heading" className="mt-2 display-h2 font-bold text-ink">From idea to launch.</h2>

          {sideways ? (
            <div className="mt-8">
              <div aria-hidden="true" className="relative h-[3px] bg-border">
                <motion.span style={{ scaleX: smooth }} className="absolute inset-0 origin-left bg-accent-bright" />
              </div>
              <div aria-hidden="true" className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
                {PLAIN.map((s, i) => (
                  <span key={s.name} className={i <= current ? "text-accent-bright-text" : "text-ink-muted/60"}>{s.name}</span>
                ))}
              </div>
            </div>
          ) : null}

          <div className={sideways ? "mt-8" : "mt-10"}>
            <motion.ol ref={railRef} style={sideways ? { x } : undefined} className={sideways ? "flex w-max gap-6" : "space-y-6"}>
              {steps.map((step, i) => (
                <li
                  key={step.step}
                  className={sideways ? "w-[30rem] shrink-0" : "sticky"}
                  // each phone card pins a little lower, so the stack stays readable
                  style={sideways || reduce ? (reduce ? { position: "static" } : undefined) : { top: `${5.5 + i * 0.9}rem` }}
                >
                  <div className={`flex h-full min-h-72 flex-col rounded-3xl border bg-surface p-6 transition-[border-color,opacity,translate] duration-500 sm:p-8 ${sideways ? (i === current ? "-translate-y-2 border-accent-bright" : "border-border opacity-60") : "border-accent-bright/40"}`}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-6xl font-extrabold tabular-nums text-accent-bright-text">{step.step}</span>
                      <span className="text-right font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">{step.title}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">{PLAIN[i].name}</h3>
                    <p className="mt-2 flex-1 text-base leading-relaxed text-ink-muted">{PLAIN[i].text}</p>
                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">You get</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {PLAIN[i].gets.map((d) => (
                        <li key={d} className="rounded-full border border-border bg-bg px-3 py-1 font-mono text-xs text-ink">{d}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </motion.ol>
          </div>

          {sideways ? null : (
            <Link href="/contact" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-accent-bright px-7 font-semibold text-accent-ink">Start with step 01</Link>
          )}
        </div>
      </div>
    </section>
  );
}
