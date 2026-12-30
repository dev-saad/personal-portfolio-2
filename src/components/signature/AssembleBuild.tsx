"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

type Block = [x: number, y: number, w: number, h: number, tone: "gold" | "red" | "line" | "panel"];

const BUILDS = [
  {
    id: "site", label: "Business website", url: "yourbusiness.com",
    gets: ["A page that says what you sell in one screen", "Fast on phones, set up for search", "Contact form and WhatsApp button"],
    blocks: [[4, 5, 18, 5, "gold"], [66, 5, 30, 5, "line"], [4, 18, 52, 10, "panel"], [4, 31, 40, 10, "panel"], [4, 46, 20, 8, "gold"], [62, 17, 34, 40, "red"], [4, 66, 29, 28, "line"], [35.5, 66, 29, 28, "line"], [67, 66, 29, 28, "line"]] as Block[],
  },
  {
    id: "store", label: "Online store", url: "yourstore.com",
    gets: ["Product grid and product pages", "Cart and checkout flow", "Built to stay quick as traffic grows"],
    blocks: [[4, 5, 18, 5, "gold"], [84, 5, 12, 5, "red"], [4, 16, 92, 22, "red"], [4, 43, 21.5, 28, "panel"], [27.5, 43, 21.5, 28, "panel"], [51, 43, 21.5, 28, "panel"], [74.5, 43, 21.5, 28, "panel"], [4, 75, 21.5, 7, "gold"], [27.5, 75, 21.5, 7, "gold"]] as Block[],
  },
  {
    id: "app", label: "Web app", url: "app.yourproduct.com",
    gets: ["Sign-in, accounts and team roles", "Dashboards and reports on your data", "React and Next.js, built to extend"],
    blocks: [[3, 5, 18, 90, "panel"], [6, 9, 12, 5, "gold"], [24, 5, 23, 20, "line"], [49.5, 5, 23, 20, "line"], [75, 5, 22, 20, "red"], [24, 30, 48.5, 40, "panel"], [75, 30, 22, 65, "line"], [24, 75, 48.5, 20, "panel"], [28, 56, 40, 4, "gold"]] as Block[],
  },
  {
    id: "speed", label: "Speed fix", url: "yoursite.com (slow today)",
    gets: ["Find what is slowing the site down", "Images, scripts and server tuning", "WordPress VPS work, proven at 40K-50K daily visitors"],
    blocks: [[4, 8, 92, 7, "gold"], [4, 20, 70, 7, "gold"], [4, 32, 84, 7, "red"], [4, 44, 46, 7, "panel"], [4, 56, 34, 7, "panel"], [4, 68, 22, 7, "line"], [4, 80, 12, 7, "line"], [66, 60, 30, 12, "panel"], [66, 76, 30, 18, "gold"]] as Block[],
  },
];

const TONE = { gold: "bg-accent-bright", red: "bg-accent/80", line: "border border-accent-bright/60", panel: "bg-white/12" };

/** Visitors pick what they need, watch it assemble, and send that choice straight to WhatsApp. */
export default function AssembleBuild({ links }: { links: Record<string, string> }) {
  const [index, setIndex] = useState(0);
  const build = BUILDS[index];

  return (
    <section id="assemble" aria-labelledby="assemble-heading" className="border-b border-border py-16 sm:py-24">
      <div className="container-editorial">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">Assemble your build</p>
        <h2 id="assemble-heading" className="mt-2 display-h2 font-bold text-ink">What do you need? Watch it take shape.</h2>
        <div role="group" aria-label="Project type" className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {BUILDS.map((b, i) => (
            <button key={b.id} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={`min-h-12 cursor-pointer rounded-full border px-5 text-sm font-semibold transition-colors ${i === index ? "border-accent-bright bg-accent-bright text-accent-ink" : "border-border bg-surface text-ink hover:border-accent-bright"}`}>
              {b.label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
          <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-border bg-[oklch(0.13_0.025_25)] lg:col-span-7">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
              <span className="size-2 rounded-full bg-accent" />
              <span className="size-2 rounded-full bg-accent-bright" />
              <span className="size-2 rounded-full bg-white/25" />
              <span className="ml-3 truncate font-mono text-[11px] text-white/55">{build.url}</span>
            </div>
            <motion.div className="relative aspect-[4/3] sm:aspect-[16/10]" initial="apart" whileInView="built" viewport={{ once: true, amount: 0.4 }}>
              <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(var(--accent-bright)_1px,transparent_1px),linear-gradient(90deg,var(--accent-bright)_1px,transparent_1px)] [background-size:32px_32px]" />
              {build.blocks.map(([x, y, w, h, tone], i) => (
                <motion.div
                  key={i}
                  className={`absolute rounded-md transition-colors duration-500 ${TONE[tone]}`}
                  variants={{
                    apart: { left: `${(i * 37) % 80}%`, top: `${(i * 53) % 80}%`, width: "8%", height: "8%", opacity: 0, rotate: i % 2 ? 40 : -40 },
                    built: { left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, opacity: 1, rotate: 0 },
                  }}
                  transition={{ type: "spring", stiffness: 110, damping: 17, delay: i * 0.05 }}
                />
              ))}
            </motion.div>
          </div>
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.ul key={build.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }} className="space-y-3">
                {build.gets.map((g) => (
                  <li key={g} className="border-l-2 border-accent-bright pl-4 text-base text-ink sm:text-lg">{g}</li>
                ))}
              </motion.ul>
            </AnimatePresence>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={links[build.id]} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent-bright px-7 font-semibold text-accent-ink">Send this on WhatsApp</a>
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-7 font-semibold text-ink">Use the contact form</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
