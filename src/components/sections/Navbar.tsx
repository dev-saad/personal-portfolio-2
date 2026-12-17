"use client";

import MagneticButton from "@/components/motion/MagneticButton";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SPRING_PILL } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/12 bg-[oklch(0.15_0.012_160/0.92)] p-1.5 text-white shadow-[0_14px_40px_-14px_rgba(0,0,0,0.45)] backdrop-blur-md">
          {/* Monogram Home Mark */}
          <Link
            href="/"
            aria-label={`${PORTFOLIO_DATA.name} — Home`}
            className="flex size-10 items-center justify-center rounded-full bg-white/10 font-display text-sm font-bold tracking-tight text-white transition-colors hover:bg-accent-bright hover:text-accent-ink"
          >
            {PORTFOLIO_DATA.monogram}
          </Link>

          {/* Desktop Navigation Pills */}
          <nav aria-label="Main navigation" className="hidden items-center md:flex">
            <ul className="flex items-center gap-0.5 px-1">
              {PORTFOLIO_DATA.navLinks.map((item) => {
                const active = isActiveRoute(item.href);
                return (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative z-10 inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium transition-colors",
                        active
                          ? "text-accent-ink"
                          : "text-white/80 hover:text-white"
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={SPRING_PILL}
                          className="absolute inset-0 -z-10 rounded-full bg-white"
                        />
                      ) : null}
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open quick navigation (Ctrl+K)"
            title="Quick navigation (Ctrl+K)"
            className="hidden size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors hover:bg-white/15 hover:text-white sm:inline-flex"
          >
            <Command className="size-4" />
          </button>

          {/* Theme Switcher */}
          <ThemeToggle />

          {/* Primary CTA */}
          <div className="hidden sm:block">
            <MagneticButton strength={0.2}>
              <Link
                href="/contact"
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-accent-bright px-4 py-2 text-sm font-semibold text-accent-ink transition-transform hover:brightness-95 active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <span className="flex size-5 items-center justify-center rounded-full bg-accent-ink text-accent-bright">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
            </MagneticButton>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/10 px-3.5 text-sm font-medium text-white md:hidden"
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pb-10 pt-24 md:hidden"
          >
            <nav aria-label="Mobile links">
              <ul className="divide-y divide-border border-y border-border">
                {PORTFOLIO_DATA.navLinks.map((item, idx) => {
                  const active = isActiveRoute(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex min-h-16 items-center justify-between py-4 font-display text-3xl font-bold tracking-tight transition-colors",
                          active ? "text-accent" : "text-ink hover:text-accent"
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-ink-muted">
                          0{idx + 1}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-4">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent-bright px-6 py-3 font-sans text-base font-semibold text-accent-ink"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="size-4" />
              </Link>
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="font-mono underline underline-offset-4"
                >
                  {PORTFOLIO_DATA.email}
                </a>
                <span>{PORTFOLIO_DATA.locationLabel}</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
