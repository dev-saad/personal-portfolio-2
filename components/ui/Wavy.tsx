"use client";

import { animate, stagger } from "motion";
import { ReactNode, useEffect, useRef } from "react";

export default function WavyText({
 children,
 className,
}: {
 children: ReactNode;
 className?: string;
}) {
 const containerRef = useRef<HTMLDivElement>(null);
 const isFirefoxDesktop =
  typeof navigator !== "undefined" &&
  /firefox/i.test(navigator.userAgent) &&
  !/android|mobile|tablet/i.test(navigator.userAgent);

 useEffect(() => {
  const isFirefoxDesktop =
   typeof navigator !== "undefined" &&
   /firefox/i.test(navigator.userAgent) &&
   !/android|mobile|tablet/i.test(navigator.userAgent);

  document.fonts.ready.then(() => {
   if (!containerRef.current) return;

   const wavyElement = containerRef.current.querySelector(".wavy");
   if (!wavyElement) return;

   const text = wavyElement.textContent || "";
   wavyElement.textContent = "";

   const chars: HTMLElement[] = [];
   const frag = document.createDocumentFragment();

   for (const char of text) {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char;
    span.classList.add("inline-flex", "will-change-transform");
    span.style.textRendering = "optimizeSpeed";
    span.style.transform = `translateY(0px) translateZ(0)`;
    frag.appendChild(span);
    chars.push(span);
   }

   wavyElement.appendChild(frag);
   containerRef.current.classList.add("opacity-100");

   if (isFirefoxDesktop) return;

   const staggerDelay = 0.15;

   animate(
    chars,
    { y: [-3, 3], rotate: 0.02 },
    {
     repeat: Infinity,
     repeatType: "mirror",
     ease: "easeInOut",
     duration: 2,
     delay: stagger(staggerDelay, { startDelay: -staggerDelay * chars.length }),
    }
   );
  });
 }, []);

 return (
  <div className={`opacity-0 ${className || ""}`} ref={containerRef}>
   {children}
  </div>
 );
}
