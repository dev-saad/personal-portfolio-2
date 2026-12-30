"use client";

import ThemeToggle from "./ThemeToggle";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useSceneStore } from "@/store/use-scene-store";
import { AnimatePresence, motion } from "motion/react";
import { Command } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const CHAMFER = "[clip-path:polygon(10px_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%,0_10px)]";
const HEX = "[clip-path:polygon(25%_4%,75%_4%,100%_50%,75%_96%,25%_96%,0_50%)]";
const PLATE = "bg-[oklch(0.14_0.025_25/0.95)] backdrop-blur-md";

function Mark() {
  return (
    <span className={cn("flex size-11 items-center justify-center bg-accent-bright font-display text-sm font-bold text-accent-ink", HEX)}>
      {PORTFOLIO_DATA.monogram}
    </span>
  );
}

function Cta({ label, className }: { label: string; className?: string }) {
  return (
    <Link href="/contact" className={cn("inline-flex min-h-11 items-center whitespace-nowrap bg-accent-bright px-5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-accent-ink transition-[filter] hover:brightness-110 focus-visible:-outline-offset-4", CHAMFER, className)}>
      {label}
    </Link>
  );
}

/** Two header directions: "a" is a full-width command rail, "b" a notched centre console with corner controls. */
export default function HudHeader({ variant }: { variant: "a" | "b" }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const sticky = useSceneStore((s) => s.isHeaderSticky);
  const hiddenByScroll = useSceneStore((s) => s.isHeaderHidden);
  const inFooter = useSceneStore((s) => s.isInFooter);
  const hidden = !open && !focused && (hiddenByScroll || inFooter);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const menuButton = (
    <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="hud-menu" aria-label={open ? "Close menu" : "Open menu"} className="flex size-11 cursor-pointer flex-col items-end justify-center gap-[5px] border border-white/15 px-2.5 md:hidden">
      <span className={cn("h-0.5 bg-accent-bright transition-all", open ? "w-6 translate-y-[7px] rotate-45" : "w-6")} />
      <span className={cn("h-0.5 bg-white transition-all", open ? "w-0" : "w-4")} />
      <span className={cn("h-0.5 bg-accent-bright transition-all", open ? "w-6 -translate-y-[7px] -rotate-45" : "w-5")} />
    </button>
  );

  const tools = (
    <>
      <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))} aria-label="Open quick navigation (Ctrl+K)" className="hidden size-10 cursor-pointer items-center justify-center text-white/70 hover:text-accent-bright xl:flex">
        <Command className="size-4" />
      </button>
      <ThemeToggle className="hidden sm:inline-flex" />
      <a href={PORTFOLIO_DATA.cvPath} download="Saad-Karim-CV.pdf" className="hidden min-h-10 items-center px-2 font-mono text-xs uppercase tracking-[0.14em] text-white/70 hover:text-accent-bright lg:inline-flex">CV</a>
    </>
  );

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.4 }}
        onFocusCapture={(e) => setFocused(e.target.matches(":focus-visible"))}
        onBlurCapture={() => setFocused(false)}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white"
      >
        {variant === "a" ? (
          <div className={cn("pointer-events-auto border-b border-accent-bright/25", PLATE)}>
            <div className={cn("container-editorial flex items-center gap-3 transition-[height] duration-300", sticky ? "h-16" : "h-[4.5rem]")}>
              <Link href="/" aria-label={`${PORTFOLIO_DATA.name}, home`} className="flex items-center gap-3">
                <Mark />
                <span className="hidden min-[360px]:block">
                  <span className="block font-display text-sm font-bold uppercase tracking-[0.12em]">{PORTFOLIO_DATA.name}</span>
                  <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
                    <span className="size-1.5 rounded-full bg-accent" /> Available
                  </span>
                </span>
              </Link>
              <nav aria-label="Main navigation" className="ml-auto hidden md:block">
                <ul className="flex items-center gap-1 lg:gap-3">
                  {PORTFOLIO_DATA.navLinks.map((item, i) => (
                    <li key={item.href}>
                      <Link href={item.href} aria-current={active(item.href) ? "page" : undefined} className={cn("relative flex min-h-11 items-center gap-1.5 px-3 font-mono text-xs uppercase tracking-[0.14em] transition-colors", active(item.href) ? "text-white" : "text-white/60 hover:text-white")}>
                        <span className="text-[9px] text-accent-bright">0{i + 1}</span>
                        {item.label}
                        {active(item.href) ? (
                          <>
                            <span aria-hidden="true" className="absolute inset-y-2 left-0 w-1.5 border-y-2 border-l-2 border-accent-bright" />
                            <span aria-hidden="true" className="absolute inset-y-2 right-0 w-1.5 border-y-2 border-r-2 border-accent-bright" />
                          </>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="ml-auto flex items-center gap-2 md:ml-4">
                {tools}
                <Cta label="Start a Project" className="hidden sm:inline-flex" />
                <Cta label="Hire me" className="sm:hidden" />
                {menuButton}
              </div>
            </div>
            {/* ruler ticks along the lower edge */}
            <div aria-hidden="true" className="h-1.5 opacity-30 [background:repeating-linear-gradient(to_right,var(--accent-bright)_0_1px,transparent_1px_12px)]" />
          </div>
        ) : (
          <div className="relative flex items-start justify-between gap-2 px-3 sm:px-5">
            <Link href="/" aria-label={`${PORTFOLIO_DATA.name}, home`} className={cn("pointer-events-auto mt-3 flex items-center gap-3 p-1.5", PLATE, CHAMFER)}>
              <Mark />
              <span className={cn("pr-3 font-display text-sm font-bold uppercase tracking-[0.12em]", sticky ? "hidden" : "hidden xl:block")}>{PORTFOLIO_DATA.name}</span>
            </Link>
            <nav aria-label="Main navigation" className="pointer-events-auto absolute left-1/2 top-0 hidden -translate-x-1/2 md:block">
              <div className="bg-accent-bright/50 pb-px [clip-path:polygon(0_0,100%_0,calc(100%-28px)_100%,28px_100%)]">
                <ul className={cn("flex items-center px-9 transition-[height] duration-300 [clip-path:polygon(0_0,100%_0,calc(100%-28px)_100%,28px_100%)]", PLATE, sticky ? "h-12" : "h-14")}>
                  {PORTFOLIO_DATA.navLinks.map((item) => (
                    <li key={item.href} className="h-full">
                      <Link href={item.href} aria-current={active(item.href) ? "page" : undefined} className={cn("relative flex h-full items-center px-3 font-mono text-xs uppercase tracking-[0.18em] transition-colors lg:px-5", active(item.href) ? "text-accent-bright" : "text-white/65 hover:text-white")}>
                        {item.label}
                        {active(item.href) ? <motion.span layoutId="notch-mark" aria-hidden="true" className="absolute inset-x-3 bottom-0 h-[3px] bg-accent-bright lg:inset-x-5" /> : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
            <div className={cn("pointer-events-auto mt-3 flex items-center gap-2 p-1.5", PLATE, CHAMFER)}>
              {tools}
              <Cta label="Start a Project" className="hidden sm:inline-flex md:hidden lg:inline-flex" />
              <Cta label="Hire me" className="sm:hidden md:inline-flex lg:hidden" />
              {menuButton}
            </div>
          </div>
        )}
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div id="hud-menu" role="dialog" aria-modal="true" aria-label="Menu" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.35 }} className="fixed inset-0 z-[45] flex flex-col justify-between overflow-y-auto bg-[oklch(0.12_0.02_25)] px-6 pb-8 pt-28 text-white md:hidden">
            <ul className="space-y-2">
              {PORTFOLIO_DATA.navLinks.map((item, i) => (
                <motion.li key={item.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.05 }}>
                  <Link href={item.href} onClick={() => setOpen(false)} className={cn("flex min-h-16 items-center gap-4 border-l-2 pl-4 font-display text-4xl font-bold", active(item.href) ? "border-accent-bright text-accent-bright" : "border-white/15")}>
                    <span className="font-mono text-xs text-white/50">0{i + 1}</span>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 space-y-3">
              <Link href="/contact" onClick={() => setOpen(false)} className={cn("flex min-h-14 items-center justify-center bg-accent-bright font-mono text-sm font-bold uppercase tracking-[0.14em] text-accent-ink", CHAMFER)}>Start a Project</Link>
              <a href={PORTFOLIO_DATA.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center border border-white/20 font-mono text-xs uppercase tracking-[0.14em]">WhatsApp</a>
              <div className="flex items-center justify-between">
                <a href={PORTFOLIO_DATA.cvPath} download="Saad-Karim-CV.pdf" className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.14em] text-white/70">Download CV</a>
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
