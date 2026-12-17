"use client";

import { cn } from "@/lib/utils";
import { useSceneStore } from "@/store/use-scene-store";
import { useEffect, useRef } from "react";

interface MarqueeTickerProps {
  items: string[];
  className?: string;
  baseSpeed?: number;
}

export default function MarqueeTicker({
  items,
  className,
  baseSpeed = 0.48,
}: MarqueeTickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    let offset = 0;
    let rafId = 0;
    let isVisible = true;
    let smoothedVel = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const step = () => {
      rafId = window.requestAnimationFrame(step);
      if (!isVisible || document.hidden) return;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth <= 0) return;

      const rawVel = useSceneStore.getState().scrollVelocity;
      smoothedVel += (Math.min(Math.abs(rawVel) * 0.08, 2.4) - smoothedVel) * 0.08;

      offset -= baseSpeed + smoothedVel;
      if (Math.abs(offset) >= halfWidth) {
        offset += halfWidth;
      }

      track.style.transform = `translate3d(${offset}px, 0, 0)`;
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [baseSpeed]);

  const doubled = [...items, ...items];

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full overflow-hidden border-y border-border py-5", className)}
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {doubled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            aria-hidden={idx >= items.length}
            className="flex items-center gap-8"
          >
            <span className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-accent"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
