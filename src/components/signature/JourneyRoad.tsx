"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type Stop = { when: string; title: string; text: string; big?: string; href?: string };

const STOPS: Stop[] = [
  { when: "April 2020", title: "First freelance work", text: "Started building for clients on Upwork and directly." },
  { when: "Enterprise build", title: "Mahindra Accelo", big: "9 pages", text: "Pixel-perfect from Figma, with an interactive factory map.", href: "/work/mahindra-accelo" },
  { when: "2023", title: "360.one", big: "6 pages", text: "Built from Adobe XD with custom carousels and parallax.", href: "/work/360-one" },
  { when: "2024 to 2025", title: "Radisson", text: "On-brand landing pages in React and CSS." },
  { when: "One year on the server", title: "Need2Buy", big: "40K-50K", text: "Daily visitors handled after tuning the store's WordPress server.", href: "/work/need2buy" },
  { when: "Now", title: "Haulta", big: "36 reports", text: "My own SaaS for online stores: orders, stock, couriers and profit.", href: "/work/haulta" },
];

/** A road through the work so far. It paves itself as you scroll and ends at the visitor's project. */
export default function JourneyRoad() {
  const trackRef = useRef<HTMLOListElement>(null);
  const roadRef = useRef<SVGPathElement>(null);
  const litRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const shipRef = useRef<SVGGElement>(null);
  const nodes = useRef<Array<HTMLSpanElement | null>>([]);
  const geo = useRef({ first: 0, last: 0, len: 0, ys: [] as number[] });
  const [d, setD] = useState("");
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 70%", "end 70%"] });

  const paint = useCallback(
    (p: number) => {
      const path = roadRef.current;
      const lit = litRef.current;
      const g = geo.current;
      if (!path || !lit || !g.len) return;
      const track = trackRef.current!;
      // keep the head of the road level with 70% of the viewport
      const y = reduce ? g.last : Math.min(g.last, Math.max(g.first, p * track.offsetHeight));
      let lo = 0;
      let hi = g.len;
      for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).y < y) lo = mid;
        else hi = mid;
      }
      for (const el of [lit, glowRef.current!]) {
        el.style.strokeDasharray = `${g.len}`;
        el.style.strokeDashoffset = `${g.len - lo}`;
      }
      const at = path.getPointAtLength(lo);
      shipRef.current!.setAttribute("transform", `translate(${at.x} ${at.y})`);
      shipRef.current!.style.opacity = reduce || y >= g.last || y <= g.first ? "0" : "1";
      nodes.current.forEach((node, i) => {
        node?.closest("li")?.setAttribute("data-lit", String(g.ys[i] <= y + 4));
      });
    },
    [reduce]
  );

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const box = track.getBoundingClientRect();
    const pts = nodes.current.filter(Boolean).map((n) => {
      // offset-based so reveal transforms do not skew the measurement
      const li = n!.closest("li")!;
      return { x: n!.getBoundingClientRect().left - box.left + n!.offsetWidth / 2, y: li.offsetTop + n!.offsetTop + n!.offsetHeight / 2 };
    });
    if (!pts.length) return;
    let next = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1];
      const b = pts[i];
      const mid = (a.y + b.y) / 2;
      next += ` C ${a.x} ${mid}, ${b.x} ${mid}, ${b.x} ${b.y}`;
    }
    geo.current = { first: pts[0].y, last: pts[pts.length - 1].y, len: 0, ys: pts.map((p) => p.y) };
    setD(next);
  }, []);

  useEffect(() => {
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    if (!roadRef.current || !d) return;
    geo.current.len = roadRef.current.getTotalLength();
    paint(scrollYProgress.get());
  }, [d, paint, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", paint);

  const all = [...STOPS, { when: "Next stop", title: "Your project", text: "Tell me what you need built. The road continues from here." } as Stop];

  return (
    <section id="journey" aria-labelledby="journey-heading" className="overflow-hidden border-b border-border py-16 sm:py-24">
      <div className="container-editorial">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">The road so far</p>
        <h2 id="journey-heading" className="mt-2 display-h2 font-bold text-ink">Six years, stop by stop.</h2>
        <ol ref={trackRef} className="relative mt-12">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            <path d={d} fill="none" stroke="var(--border)" strokeWidth="18" strokeLinecap="round" />
            <path ref={roadRef} d={d} fill="none" stroke="var(--ink-muted)" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="8 10" />
            <path ref={glowRef} d={d} fill="none" stroke="var(--accent-bright)" strokeOpacity="0.18" strokeWidth="14" strokeLinecap="round" />
            <path ref={litRef} d={d} fill="none" stroke="var(--accent-bright)" strokeWidth="3" strokeLinecap="round" />
            <g ref={shipRef} style={{ opacity: 0 }}>
              <circle r="22" fill="var(--reactor)" opacity="0.18" />
              <circle r="11" fill="var(--bg)" stroke="var(--reactor)" strokeWidth="2.5" />
              <circle r="4.5" fill="var(--reactor)" />
            </g>
          </svg>
          {all.map((stop, i) => {
            const left = i % 2 === 0;
            const final = i === all.length - 1;
            return (
              <li key={stop.title} className="group relative flex min-h-44 items-center pl-16 md:min-h-52 md:pl-0">
                <span
                  ref={(el) => { nodes.current[i] = el; }}
                  aria-hidden="true"
                  className={`absolute top-1/2 size-6 -translate-y-1/2 [clip-path:polygon(25%_4%,75%_4%,100%_50%,75%_96%,25%_96%,0_50%)] bg-border transition-colors duration-500 group-data-[lit=true]:bg-accent-bright ${left ? "left-1 md:left-[calc(44%-12px)]" : "left-6 md:left-[calc(56%-12px)]"}`}
                />
                <div className={`relative w-full rounded-2xl border border-border bg-surface p-5 opacity-50 transition-[opacity,translate,border-color] duration-500 group-data-[lit=true]:translate-x-0 group-data-[lit=true]:border-accent-bright/60 group-data-[lit=true]:opacity-100 motion-reduce:transition-none sm:p-6 md:w-[38%] ${left ? "-translate-x-4" : "translate-x-4 md:ml-auto"} ${final ? "border-dashed" : ""}`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-bright-text">{stop.when}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-ink">{stop.title}</h3>
                  {stop.big ? <p className="mt-2 whitespace-nowrap font-display text-3xl sm:text-4xl font-extrabold tabular-nums text-accent-bright-text">{stop.big}</p> : null}
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{stop.text}</p>
                  {stop.href ? <Link href={stop.href} className="mt-2 inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.12em] text-ink underline underline-offset-4">Case study</Link> : null}
                  {final ? <Link href="/contact" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-accent-bright px-7 font-semibold text-accent-ink">Start a Project</Link> : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
