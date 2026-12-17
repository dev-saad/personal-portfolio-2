"use client";

import DirectionalButton from "@/components/motion/DirectionalButton";
import MagneticButton from "@/components/motion/MagneticButton";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { PARALLAX, useSafeReducedMotion } from "@/lib/motion";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Footer() {
  const [localTime, setLocalTime] = useState<string>("");
  const footerRef = useRef<HTMLElement>(null);
  const reduceMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const wordmarkY = useTransform(
    scrollYProgress,
    [0, 1],
    [PARALLAX.wordmark, 0]
  );

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: PORTFOLIO_DATA.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime("");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const scrollToTop = () => {
    window.dispatchEvent(new CustomEvent("lenis-scroll-top"));
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[oklch(0.13_0.01_160)] text-white"
    >
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0"
      />

      <div className="container-editorial relative z-10 pb-10 pt-16 sm:pt-20">
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Identity */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-full bg-accent-bright font-display text-xs font-bold text-accent-ink">
                {PORTFOLIO_DATA.monogram}
              </span>
              <span className="font-display text-base font-semibold">
                {PORTFOLIO_DATA.name}
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/70">
              {PORTFOLIO_DATA.role} building clean, fast, tactile digital
              products.
            </p>
            <p className="font-mono text-xs text-white/55">
              {PORTFOLIO_DATA.locationLabel}
              {localTime ? ` · ${localTime}` : ""}
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-white/55">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PORTFOLIO_DATA.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline inline-flex min-h-8 items-center text-white/85 transition-colors hover:text-accent-bright"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-white/55">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PORTFOLIO_DATA.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group link-underline inline-flex min-h-8 items-center gap-1.5 text-white/85 transition-colors hover:text-accent-bright"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="size-3.5 opacity-70 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-white/55">
              Direct Contact
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="link-underline inline-flex min-h-8 items-center font-mono text-white/90 transition-colors hover:text-accent-bright"
                >
                  {PORTFOLIO_DATA.email}
                </a>
              </li>
              <li className="pt-1">
                <DirectionalButton
                  href="/contact"
                  label="Start a Project"
                  variant="accent"
                  size="sm"
                />
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.name}. Built with
            Next.js &amp; Three.js.
          </p>
          <MagneticButton strength={0.22}>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white/85 transition-colors duration-200 hover:border-accent-bright hover:text-accent-bright active:scale-[0.97]"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1" />
            </button>
          </MagneticButton>
        </div>
      </div>

      {/* Subtle Oversized Editorial Wordmark with gentle scroll parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden border-t border-white/6 pt-2"
      >
        <motion.p
          style={reduceMotion ? undefined : { y: wordmarkY }}
          className="container-editorial text-center font-display text-[clamp(3.2rem,14vw,11.5rem)] font-extrabold leading-[0.82] tracking-[-0.05em] text-white/[0.04]"
        >
          SAAD KARIM
        </motion.p>
      </div>
    </footer>
  );
}
