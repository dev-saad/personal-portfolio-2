"use client";

import { animate, stagger } from "motion";
import { useEffect, useRef } from "react";

import { ReactNode } from "react";

export default function WavyText({
 children,
 className,
}: {
 children: ReactNode;
 className?: string;
}) {
 const containerRef = useRef<HTMLDivElement>(null);

 useEffect(() => {
  document.fonts.ready.then(() => {
   if (!containerRef.current) return;

   const wavyElement = containerRef.current.querySelector(".wavy");
   if (!wavyElement) return;

   const text = wavyElement.textContent || "";
   wavyElement.textContent = "";

   const chars: HTMLElement[] = [];

   for (const char of text) {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char; // non-breaking space
    span.classList.add("inline-block");
    wavyElement.appendChild(span);
    chars.push(span);
   }

   containerRef.current.classList.add("opacity-100");

   const staggerDelay = 0.15;

   animate(
    chars,
    { y: [-5, 5] },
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
  <div
   className={`opacity-0 [&>h1>span]:will-change-transform [&>p>span]:will-change-transform [&>span>span]:will-change-transform ${
    className || ""
   }`}
   ref={containerRef}>
   {/* <h1 className="h1">
    That&rsquo;s{" "}
    <span className="wavy [&>span]:will-change-transform">waaaavy</span>.
   </h1> */}
   {children}
  </div>
 );
}
