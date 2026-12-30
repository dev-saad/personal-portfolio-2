"use client";

import LogoMark from "@/components/ui/LogoMark";
import type { Project } from "@/data/schema";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * A project screenshot in a HUD panel. The image never drifts or tilts.
 * Pointer: hovering powers the panel up and moving across it flips through the project's screens.
 * Touch: the panel powers up in the middle of the screen and steps through the screens by itself.
 */
export default function ProjectScreen({
  project,
  sizes,
  priority = false,
  className,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const shots = [
    { src: project.image, title: "Overview" },
    ...(project.gallery ?? []).slice(0, 4),
  ];
  const [active, setActive] = useState(0);
  const [armed, setArmed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const count = shots.length;

  useEffect(() => {
    const node = ref.current;
    if (!node || !window.matchMedia("(hover: none)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: number | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        node.toggleAttribute("data-on", entry.isIntersecting);
        window.clearInterval(timer);
        setActive(0);
        if (!entry.isIntersecting || still || count < 2) return;
        setArmed(true);
        timer = window.setInterval(() => setActive((i) => (i + 1) % count), 2200);
      },
      { rootMargin: "-38% 0px -38% 0px" }
    );
    io.observe(node);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [count]);

  const host = project.liveUrl
    ? new URL(project.liveUrl).hostname.replace(/^www\./, "")
    : project.client;

  return (
    <div
      ref={ref}
      className={cn("core-panel", className)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const i = Math.floor(((e.clientX - r.left) / r.width) * shots.length);
        setArmed(true);
        setActive(Math.max(0, Math.min(shots.length - 1, i)));
      }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setActive(0); }}
    >
      <div className="core-panel-body">
        <div aria-hidden="true" className="flex items-center gap-2.5 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
          <span className="core-lamp"><LogoMark className="size-4" /></span>
          <span className="min-w-0 flex-1 truncate normal-case tracking-[0.06em]">{host}</span>
          <span className="shrink-0 tabular-nums">{shots[active].title}</span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-surface">
          {shots.map((shot, i) =>
            i === 0 || armed ? (
              <Image
                key={shot.src}
                src={shot.src}
                alt={i === 0 ? `${project.title}: ${project.subtitle}` : ""}
                fill
                sizes={sizes}
                priority={priority && i === 0}
                loading={priority && i === 0 ? undefined : i === 0 ? "lazy" : "eager"}
                className={cn(
                  "object-cover transition-opacity duration-300 motion-reduce:transition-none",
                  i === 0 ? "object-center" : "object-top",
                  // keep the first screen underneath so a still-loading one never flashes empty
                  i === 0 || i === active ? "opacity-100" : "opacity-0"
                )}
              />
            ) : null
          )}
        </div>
        <div aria-hidden="true" className="flex gap-1 px-4 py-2.5">
          {shots.map((shot, i) => (
            <span key={shot.src} className={cn("h-[3px] flex-1 transition-colors duration-200", i === active ? "bg-accent-bright" : "bg-border")} />
          ))}
        </div>
      </div>
    </div>
  );
}
