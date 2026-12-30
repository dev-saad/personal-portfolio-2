"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useSceneStore } from "@/store/use-scene-store";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { motion, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Hire-me actions that stay reachable after the first screen. Full-width bar on phones, corner pill on desktop. */
export default function StickyCta() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const [scrolled, setShown] = useState(false);
  // on desktop the footer has its own CTA and the particle name, so step aside there
  const inFooter = useSceneStore((s) => s.isInFooter);

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  if (pathname === "/contact") return null;
  const shown = scrolled;

  return (
    <div
      inert={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-border bg-bg/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-[translate,opacity] duration-300 motion-reduce:transition-none",
        "md:inset-x-auto md:bottom-5 md:left-5 notch-bar md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none",
        shown ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
        inFooter && "md:invisible md:opacity-0"
      )}
    >
      {/* phone version of the reactor: the bar charges as you read */}
      <motion.span aria-hidden="true" style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 -top-px h-[3px] origin-left [background:repeating-linear-gradient(90deg,var(--accent-bright)_0_9vw,transparent_9vw_10vw)] md:hidden" />
      <Link href="/contact" className="inline-flex min-h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-accent-bright px-5 text-sm font-semibold text-accent-ink md:min-h-11">
        Start a Project
      </Link>
      <a
        href={PORTFOLIO_DATA.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-semibold text-ink md:min-h-11"
      >
        <SiWhatsapp size={16} color="default" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}
