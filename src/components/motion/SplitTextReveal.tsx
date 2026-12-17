"use client";

import { cn } from "@/lib/utils";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP);

interface SplitTextRevealProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  delay?: number;
  stagger?: number;
  triggerOnMount?: boolean;
}

export default function SplitTextReveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  stagger = 0.08,
  triggerOnMount = false,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduceMotion) return;

      let splitInstance: SplitText | null = null;
      let cancelled = false;

      document.fonts.ready.then(() => {
        if (cancelled || !containerRef.current) return;

        splitInstance = SplitText.create(containerRef.current, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          aria: "auto",
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              opacity: 0,
              duration: 0.78,
              stagger,
              delay,
              ease: "power3.out",
              clearProps: "transform",
              ...(triggerOnMount
                ? {}
                : {
                    scrollTrigger: {
                      trigger: containerRef.current,
                      start: "top 88%",
                      once: true,
                    },
                  }),
            });
          },
        });
      });

      return () => {
        cancelled = true;
        splitInstance?.revert();
      };
    },
    { scope: containerRef, dependencies: [delay, stagger, triggerOnMount] }
  );

  return (
    <Tag ref={containerRef as never} className={cn(className)}>
      {children}
    </Tag>
  );
}
