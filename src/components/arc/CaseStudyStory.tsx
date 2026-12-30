"use client";

import LogoMark from "@/components/ui/LogoMark";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { Project } from "@/data/schema";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Shot = NonNullable<Project["gallery"]>[number];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-12% 0px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

function Chapter({ id, index, title, children }: { id: string; index: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-border py-16 sm:py-24">
      <motion.div {...reveal}>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-bright-text">Stage {index}</p>
        <h2 id={`${id}-title`} className="display-h2 mt-2 font-bold text-ink">{title}</h2>
      </motion.div>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Frame({ shot, priority = false }: { shot: Shot; priority?: boolean }) {
  return (
    <div className="hud-frame">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface">
        <Image src={shot.src} alt={shot.title} fill priority={priority} sizes="(max-width: 1024px) 100vw, 780px" className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Screens from inside the app. Wide cards lead (and close an odd row); each opens full size. */
function Inside({ title, inside }: { title: string; inside: NonNullable<Project["inside"]> }) {
  const last = inside.shots.length - 1;
  return (
    <section aria-labelledby="inside-title" className="border-t border-border py-16 sm:py-24">
      <h2 id="inside-title" className="display-h2 font-bold text-ink">Inside the app</h2>
      <p className="mt-3 max-w-2xl text-ink-muted">{inside.note}</p>
      <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {inside.shots.map((shot, i) => {
          const wide = i === 0 || (i === last && last % 2 === 1);
          return (
            <motion.li key={shot.src} {...reveal} className={wide ? "min-w-0 md:col-span-2" : "min-w-0"}>
              <figure>
                <a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${shot.title} screen full size`} className="core-glow block">
                  <div className="core-panel">
                    <div className="core-panel-body">
                      <div aria-hidden="true" className="flex items-center gap-2.5 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        <span className="core-lamp"><LogoMark className="size-4" /></span>
                        <span className="min-w-0 flex-1 truncate">{shot.title}</span>
                        <span className="shrink-0 md:hidden">Swipe · tap</span>
                        <span className="hidden shrink-0 md:inline">Full size</span>
                      </div>
                      {/* on a phone the screen stays large enough to read and pans sideways */}
                      <div className="overflow-x-auto">
                        <Image src={shot.src} alt={`${title}: ${shot.title}`} width={1280} height={720} sizes={wide ? "(max-width: 768px) 760px, 1100px" : "(max-width: 768px) 760px, 550px"} className="h-auto w-[760px] max-w-none md:w-full" />
                      </div>
                    </div>
                  </div>
                </a>
                <figcaption className="mt-3 text-sm leading-relaxed text-ink-muted">{shot.caption}</figcaption>
              </figure>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

/** Screens pinned on the right while the notes scroll past and drive which one is shown. */
function Walkthrough({ shots }: { shots: Shot[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-48% 0px -48% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [shots]);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ol className="lg:col-span-4">
        {shots.map((shot, i) => (
          <li
            key={shot.src}
            data-i={i}
            ref={(el) => { refs.current[i] = el; }}
            className="flex flex-col justify-center gap-4 pb-12 lg:min-h-[62vh] lg:pb-0"
          >
            <div className={`border-l-2 pl-5 transition-opacity duration-300 ${active === i ? "border-accent-bright" : "border-border lg:opacity-40"}`}>
              <span className="font-mono text-xs text-reactor tabular-nums">{String(i + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}</span>
              <h3 className="display-h3 mt-1 font-semibold text-ink">{shot.title}</h3>
              <p className="mt-2 text-ink-muted">{shot.caption}</p>
            </div>
            <div className="lg:hidden"><Frame shot={shot} /></div>
          </li>
        ))}
      </ol>
      <div className="hidden lg:col-span-8 lg:block">
        <div className="sticky top-[18vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={shots[active].src}
              initial={{ opacity: 0, scale: 0.97, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <Frame shot={shots[active]} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudyStory({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 30%", "end 70%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const shots = project.gallery ?? [];
  const [stage, setStage] = useState("problem");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => { for (const e of entries) if (e.isIntersecting) setStage(e.target.id); },
      { rootMargin: "-30% 0px -65% 0px" }
    );
    ref.current?.querySelectorAll("section[id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const chapters = [
    ["problem", "Problem"],
    ["approach", "Approach"],
    ["build", "Build"],
    ["results", "Results"],
  ] as const;

  return (
    <div ref={ref} className="mt-12">
      <nav aria-label="Case study stages" className="sticky top-20 z-30 rounded-full border border-border bg-bg/85 px-2 py-1.5 backdrop-blur">
        <ul className="flex justify-between gap-1 sm:justify-start sm:gap-3">
          {chapters.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={stage === id ? "step" : undefined} className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink aria-[current=step]:bg-accent-bright aria-[current=step]:text-accent-ink sm:px-3">
                <span className="hidden opacity-70 sm:inline">0{i + 1}</span>{label}
              </a>
            </li>
          ))}
        </ul>
        <motion.span aria-hidden="true" style={{ scaleX }} className="absolute inset-x-6 bottom-0 h-0.5 origin-left bg-reactor" />
      </nav>

      <Chapter id="problem" index="01" title="The problem">
        <motion.p {...reveal} className="max-w-3xl text-xl leading-relaxed text-ink sm:text-2xl">{project.challenge}</motion.p>
      </Chapter>

      <Chapter id="approach" index="02" title="The approach">
        <div className="grid gap-10 lg:grid-cols-12">
          <motion.p {...reveal} className="text-lg leading-relaxed text-ink-muted lg:col-span-7">{project.solution}</motion.p>
          <motion.ul {...reveal} className="flex flex-wrap content-start gap-2 lg:col-span-5">
            {project.builtWith.map((tech) => (
              <li key={tech} className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-xs text-ink">{tech}</li>
            ))}
          </motion.ul>
        </div>
      </Chapter>

      {project.features ? (
        <section aria-labelledby="built-title" className="border-t border-border py-16 sm:py-24">
          <h2 id="built-title" className="display-h2 font-bold text-ink">What was built</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            <ol className={`grid content-start gap-3 sm:grid-cols-2 ${project.mobileShot ? "lg:col-span-8" : "lg:col-span-12"}`}>
              {project.features.map((f, i) => (
                <motion.li key={f.title} {...reveal} transition={{ ...reveal.transition, delay: (i % 2) * 0.08 }} className="rounded-2xl border border-border bg-surface p-5">
                  <span className="font-mono text-xs text-accent-bright-text">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 font-display text-lg font-bold text-ink">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{f.text}</p>
                </motion.li>
              ))}
            </ol>
            {project.mobileShot ? (
              <motion.figure {...reveal} className="mx-auto w-full max-w-[260px] lg:col-span-4">
                <div className="rounded-3xl border border-accent-bright/40 bg-surface p-2.5">
                  <Image src={project.mobileShot} alt={`${project.title} on a phone`} width={585} height={1266} sizes="260px" className="h-auto w-full rounded-2xl" />
                </div>
                <figcaption className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">Live site on a phone</figcaption>
              </motion.figure>
            ) : null}
          </div>
        </section>
      ) : null}

      {project.inside ? <Inside title={project.title} inside={project.inside} /> : null}

      <Chapter id="build" index="03" title={shots.length ? "Walk through the build" : "Build highlights"}>
        {shots.length ? (
          <Walkthrough shots={shots} />
        ) : (
          <ol className="relative space-y-8 border-l border-border pl-8">
            {project.outcomes.map((item, i) => (
              <motion.li key={item} {...reveal} className="relative text-lg text-ink">
                <span aria-hidden="true" className="absolute -left-[37px] top-2 size-2.5 rounded-full bg-reactor shadow-[0_0_10px_2px_var(--reactor)]" />
                <span className="mr-3 font-mono text-xs text-accent-bright-text">0{i + 1}</span>{item}
              </motion.li>
            ))}
          </ol>
        )}
      </Chapter>

      <Chapter id="results" index="04" title="Results">
        <ul className="grid gap-4 md:grid-cols-2">
          {project.outcomes.map((outcome) => (
            <motion.li key={outcome} {...reveal} className="flex items-start gap-3 text-ink">
              <Check className="mt-1 size-4 shrink-0 text-reactor" />
              <span>{outcome}</span>
            </motion.li>
          ))}
        </ul>
        {project.forYou ? (
          <motion.div {...reveal} className="mt-12 rounded-3xl border border-accent-bright/50 bg-surface p-6 sm:p-10">
            <p className="max-w-3xl font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">{project.forYou}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent-bright px-7 font-semibold text-accent-ink">Start a Project</Link>
              <a href={PORTFOLIO_DATA.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-bg px-7 font-semibold text-ink">Chat on WhatsApp</a>
            </div>
          </motion.div>
        ) : null}
      </Chapter>
    </div>
  );
}
