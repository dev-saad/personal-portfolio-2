"use client";

import DirectionalButton from "@/components/motion/DirectionalButton";
import MagneticButton from "@/components/motion/MagneticButton";
import SlotText from "@/components/motion/SlotText";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { DURATION, EASE, SPRING_PILL, STAGGER } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useSceneStore } from "@/store/use-scene-store";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [focusPinned, setFocusPinned] = useState(false);

  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const hasMeasuredPillRef = useRef(false);

  const rawX = useMotionValue(0);
  const rawWidth = useMotionValue(0);
  const pillX = useSpring(rawX, SPRING_PILL);
  const pillWidth = useSpring(rawWidth, SPRING_PILL);
  const pillOpacity = useMotionValue(0);

  const isHeaderSticky = useSceneStore((s) => s.isHeaderSticky);
  const isHeaderHidden = useSceneStore((s) => s.isHeaderHidden);
  const isInFooter = useSceneStore((s) => s.isInFooter);

  const shouldHide = !mobileOpen && !focusPinned && (isInFooter || isHeaderHidden);

  const isActiveRoute = useCallback(
    (href: string) => {
      if (href === "/") return pathname === "/";
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname]
  );

  const syncActivePill = useCallback(() => {
    const activeItem = PORTFOLIO_DATA.navLinks.find((item) =>
      isActiveRoute(item.href)
    );

    if (!activeItem) {
      pillOpacity.set(0);
      return;
    }

    const el = linkRefs.current[activeItem.href];
    if (!el) return;

    if (!hasMeasuredPillRef.current) {
      rawX.jump(el.offsetLeft);
      rawWidth.jump(el.offsetWidth);
      pillX.jump(el.offsetLeft);
      pillWidth.jump(el.offsetWidth);
      hasMeasuredPillRef.current = true;
    } else {
      rawX.set(el.offsetLeft);
      rawWidth.set(el.offsetWidth);
    }
    pillOpacity.set(1);
  }, [isActiveRoute, pillOpacity, pillWidth, pillX, rawWidth, rawX]);

  useLayoutEffect(() => {
    syncActivePill();
  }, [syncActivePill]);

  useEffect(() => {
    const onResize = () => syncActivePill();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [syncActivePill]);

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

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          y: shouldHide ? -96 : 0,
          opacity: shouldHide ? 0 : 1,
        }}
        transition={{ duration: 0.44, ease: EASE.smooth }}
        onFocusCapture={() => setFocusPinned(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocusPinned(false);
          }
        }}
        style={{ pointerEvents: shouldHide ? "none" : undefined }}
        className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 will-change-transform"
      >
        <div
          className={cn(
            "pointer-events-auto flex items-center gap-2 rounded-full border p-1.5 text-white backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            isHeaderSticky
              ? "border-white/18 bg-[oklch(0.14_0.012_160/0.96)] shadow-[0_18px_46px_-14px_rgba(0,0,0,0.58)]"
              : "border-white/12 bg-[oklch(0.15_0.012_160/0.90)] shadow-[0_14px_40px_-14px_rgba(0,0,0,0.42)]"
          )}
        >
          {/* Monogram Home Mark */}
          <Link
            href="/"
            aria-label={`${PORTFOLIO_DATA.name} — Home`}
            className="flex size-10 items-center justify-center rounded-full bg-white/10 font-display text-sm font-bold tracking-tight text-white transition-colors duration-200 hover:bg-accent-bright hover:text-accent-ink active:scale-[0.96]"
          >
            {PORTFOLIO_DATA.monogram}
          </Link>

          {/* Desktop Navigation Pills (offsetLeft relative to <ul className="relative">) */}
          <nav aria-label="Main navigation" className="hidden items-center md:flex">
            <ul className="relative flex items-center gap-0.5 px-1">
              <motion.span
                aria-hidden="true"
                style={{ x: pillX, width: pillWidth, opacity: pillOpacity }}
                className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-white"
              />

              {PORTFOLIO_DATA.navLinks.map((item) => {
                const active = isActiveRoute(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      ref={(node) => {
                        linkRefs.current[item.href] = node;
                      }}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative z-10 inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200",
                        active
                          ? "text-accent-ink"
                          : "text-white/80 hover:bg-white/[0.06] hover:text-white"
                      )}
                    >
                      <SlotText>{item.label}</SlotText>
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
            className="hidden size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors duration-200 hover:bg-white/15 hover:text-white active:scale-[0.95] sm:inline-flex"
          >
            <Command className="size-4" />
          </button>

          {/* Theme Switcher */}
          <ThemeToggle />

          {/* CV Download */}
          <a
            href={PORTFOLIO_DATA.cvPath}
            download="Saad-Karim-CV.pdf"
            className="hidden min-h-10 items-center rounded-full border border-white/15 px-3.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/15 hover:text-white lg:inline-flex"
          >
            CV
          </a>

          {/* Primary CTA */}
          <div className="hidden sm:block">
            <MagneticButton strength={0.2}>
              <DirectionalButton
                href="/contact"
                label="Start a Project"
                variant="accent"
                size="sm"
              />
            </MagneticButton>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full bg-white/10 px-3.5 text-sm font-medium text-white transition-colors hover:bg-white/18 active:scale-[0.97] md:hidden"
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: DURATION.hover, ease: EASE.editorial }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pb-10 pt-24 md:hidden"
          >
            <nav aria-label="Mobile links">
              <ul className="divide-y divide-border border-y border-border">
                {PORTFOLIO_DATA.navLinks.map((item, idx) => {
                  const active = isActiveRoute(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: DURATION.ui,
                        delay: idx * STAGGER.tight,
                        ease: EASE.editorial,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex min-h-16 items-center justify-between py-4 font-display text-3xl font-bold tracking-tight transition-colors active:opacity-75",
                          active ? "text-accent" : "text-ink hover:text-accent"
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs tabular-nums text-ink-muted">
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: DURATION.ui,
                delay: PORTFOLIO_DATA.navLinks.length * STAGGER.tight + 0.04,
                ease: EASE.editorial,
              }}
              className="space-y-4"
            >
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent-bright px-6 py-3 font-sans text-base font-semibold text-accent-ink active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="size-4" />
              </Link>
              <a
                href={PORTFOLIO_DATA.cvPath}
                download="Saad-Karim-CV.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border px-6 py-3 font-sans text-base font-semibold text-ink active:scale-[0.98]"
              >
                Download CV
              </a>
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="font-mono underline underline-offset-4"
                >
                  {PORTFOLIO_DATA.email}
                </a>
                <span>{PORTFOLIO_DATA.locationLabel}</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
