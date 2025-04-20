"use client";

import useScrollStore from "@/stores/useScrollStore";
import { useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollListener() {
 const { scrollY } = useScroll();
 const pathname = usePathname();

 const setScrollDirection = useScrollStore((s) => s.setScrollDirection);
 const setIsHeaderSticky = useScrollStore((s) => s.setIsHeaderSticky);
 const setIsFooterSticky = useScrollStore((s) => s.setIsFooterSticky);
 const setIsPageScrollable = useScrollStore((s) => s.setIsPageScrollable);

 useMotionValueEvent(scrollY, "change", (current) => {
  const prev = scrollY.getPrevious() ?? 0;
  const diff = current - prev;

  const isScrollingDown = diff > 0 && current > 100;
  const scrollBottom =
   window.innerHeight + current >= document.documentElement.scrollHeight - 50;
  console.log(
   window.innerHeight + current,
   document.documentElement.scrollHeight
  );
  const isScrollable =
   document.documentElement.scrollHeight > window.innerHeight;

  setScrollDirection(isScrollingDown ? "down" : "up");
  setIsHeaderSticky(current > 0);
  setIsFooterSticky(!scrollBottom);
  setIsPageScrollable(isScrollable);
 });

 // Check scrollable again on route change
 useEffect(() => {
  setTimeout(() => {
   const isScrollable =
    document.documentElement.scrollHeight > window.innerHeight;
   setIsPageScrollable(isScrollable);
  }, 50);
 }, [pathname]);

 return null;
}
