"use client";

import StackBrandIcon from "@/components/ui/StackBrandIcon";
import { cn } from "@/lib/utils";
import { useSceneStore } from "@/store/use-scene-store";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface MarqueeTickerProps {
  items: string[];
  className?: string;
  baseSpeed?: number;
}

export default function MarqueeTicker({
  items,
  className,
  baseSpeed = 0.52,
}: MarqueeTickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const hoverPausedRef = useRef(false);
  const userPausedRef = useRef(false);

  useEffect(() => {
    userPausedRef.current = userPaused;
  }, [userPaused]);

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
    let speedMultiplier = 1;
    let smoothedSkew = 0;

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

      const targetMult =
        hoverPausedRef.current || userPausedRef.current ? 0 : 1;
      speedMultiplier += (targetMult - speedMultiplier) * 0.1;

      const rawVel = useSceneStore.getState().scrollVelocity;
      smoothedVel +=
        (Math.min(Math.abs(rawVel) * 0.08, 2.2) - smoothedVel) * 0.08;

      const targetSkew =
        speedMultiplier > 0.05
          ? Math.max(-2, Math.min(2, -rawVel * 0.08))
          : 0;
      smoothedSkew += (targetSkew - smoothedSkew) * 0.08;

      offset -= (baseSpeed + smoothedVel) * speedMultiplier;
      if (Math.abs(offset) >= halfWidth) {
        offset += halfWidth;
      }

      track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0) skewX(${smoothedSkew.toFixed(3)}deg)`;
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
      onMouseEnter={() => {
        hoverPausedRef.current = true;
      }}
      onMouseLeave={() => {
        hoverPausedRef.current = false;
      }}
      onFocusCapture={() => {
        hoverPausedRef.current = true;
      }}
      onBlurCapture={() => {
        hoverPausedRef.current = false;
      }}
      className={cn(
        "relative flex w-full items-center border-y border-border py-5 sm:py-6",
        className
      )}
    >
      <div
        className="flex-1 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)",
        }}
      >
        <div
          ref={trackRef}
          className="flex w-max items-center gap-12 whitespace-nowrap will-change-transform sm:gap-16"
        >
          {doubled.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              aria-hidden={idx >= items.length}
              title={item}
              aria-label={idx < items.length ? item : undefined}
              className="group flex items-center gap-12 sm:gap-16"
            >
              <span className="inline-flex items-center justify-center text-ink/75 transition-[color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:text-ink">
                <StackBrandIcon name={item} />
              </span>
              <span
                aria-hidden="true"
                className="size-1 rounded-full bg-border"
              />
            </div>
          ))}
        </div>
      </div>

      {/* WCAG 2.2.2 Pause/Play control for continuous auto-scrolling content */}
      <div className="shrink-0 pr-4 sm:pr-8">
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? "Play stack marquee" : "Pause stack marquee"}
          title={userPaused ? "Play marquee" : "Pause marquee"}
          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink-muted transition-colors hover:border-ink hover:text-ink"
        >
          {userPaused ? (
            <Play className="size-3.5" />
          ) : (
            <Pause className="size-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}
