"use client";

import useScrollStore from "@/stores/useScrollStore";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollListener() {
 const { scrollY } = useScroll();
 const pathname = usePathname();

 const setScrollDirection = useScrollStore((s) => s.setScrollDirection);
 const setIsHeaderSticky = useScrollStore((s) => s.setIsHeaderSticky);
 const setIsFooterSticky = useScrollStore((s) => s.setIsFooterSticky);
 const setIsPageScrollable = useScrollStore((s) => s.setIsPageScrollable);

 const checkScrollable = () => {
  const isScrollable = document.body.scrollHeight > window.innerHeight;
  setIsPageScrollable(isScrollable);
 };

 useEffect(() => {
  checkScrollable(); // run on initial mount
  window.addEventListener("resize", checkScrollable);

  return () => {
   window.removeEventListener("resize", checkScrollable);
  };
 }, []);

 // 👇 re-check on route change
 useEffect(() => {
  setTimeout(checkScrollable, 50); // small delay ensures DOM is ready
 }, [pathname]);

 useMotionValueEvent(scrollY, "change", (current) => {
  const prev = scrollY.getPrevious() ?? 0;
  const diff = current - prev;

  const isScrollingDown = diff > 0 && current > 100;
  const scrollBottom =
   window.innerHeight + current >= document.body.scrollHeight;

  setScrollDirection(isScrollingDown ? "down" : "up");
  setIsHeaderSticky(current > 0);
  setIsFooterSticky(!scrollBottom);
 });

 return null;
}
