"use client";

import MagneticButton from "@/components/motion/MagneticButton";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Footer() {
  const [localTime, setLocalTime] = useState<string>("");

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[oklch(0.13_0.01_160)] text-white">
      <div className="container-editorial pb-10 pt-16 sm:pt-20">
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
                    className="inline-flex min-h-8 items-center text-white/85 transition-colors hover:text-accent-bright"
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
                    className="inline-flex min-h-8 items-center gap-1.5 text-white/85 transition-colors hover:text-accent-bright"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="size-3.5 opacity-70" />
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
                  className="inline-flex min-h-8 items-center font-mono text-white/90 underline decoration-accent-bright/60 underline-offset-4 transition-colors hover:text-accent-bright"
                >
                  {PORTFOLIO_DATA.email}
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="mt-2 inline-flex min-h-10 items-center gap-2 rounded-full bg-accent-bright px-4 py-2 text-xs font-semibold text-accent-ink transition-transform hover:brightness-95"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-xs text-white/55">
          <p>© {new Date().getFullYear()} {PORTFOLIO_DATA.name}. Built with Next.js & Three.js.</p>
          <MagneticButton strength={0.22}>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white/85 transition-colors hover:border-accent-bright hover:text-accent-bright"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3.5" />
            </button>
          </MagneticButton>
        </div>
      </div>

      {/* Subtle Oversized Editorial Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden border-t border-white/6 pt-2"
      >
        <p className="container-editorial text-center font-display text-[clamp(3.2rem,14vw,11.5rem)] font-extrabold leading-[0.82] tracking-[-0.05em] text-white/[0.04]">
          SAAD KARIM
        </p>
      </div>
    </footer>
  );
}
