"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";

const MobileMenu = () => {
 const [isMenuOpen, setIsMenuOpen] = useState(false);
 const [isDragging, setIsDragging] = useState(false);
 const pathname = usePathname();

 const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
 ];

 const x = useMotionValue(0);
 const opacity = useTransform(x, [-150, 0, 150], [1, 0, 0]);
 const translateY = useTransform(x, [-150, 0, 150], [0, 80, 80]);
 const startXRef = useRef<number | null>(null);

 const resetDrag = useCallback(() => {
  animate(x, 0, { duration: 0.2 });
  setTimeout(() => setIsDragging(false), 100);
 }, [x]);

 const handleTouchStart = useCallback((e: TouchEvent) => {
  const screenWidth = window.innerWidth;
  const touchX = e.touches[0].clientX;
  const touchTarget = e.target as HTMLElement;

  // Cancel if started inside a carousel
  if (touchTarget.closest('[data-slot="carousel"]')) return;
  startXRef.current = touchX;

  // if (!isMenuOpen) {
  //  startXRef.current = null;
  // } else {
  //  startXRef.current = touchX;
  // }

  // if (!isMenuOpen && touchX < 50) {
  //  console.log("Swipe started from LEFT edge");
  //  startXRef.current = touchX;
  // }
  // if (!isMenuOpen && touchX > screenWidth - 50) {
  //  console.log("Swipe started from RIGHT edge");
  //  startXRef.current = touchX;
  // }
  // const touchX = e.touches[0].clientX;

  // // Only trigger if swipe starts near screen edge (left or right 20px)
  // if (!isMenuOpen && touchX < 20) {
  //  startXRef.current = touchX;
  // }

  // if (isMenuOpen && touchX > window.innerWidth - 20) {
  //  startXRef.current = touchX;
  // }
 }, []);

 const handleTouchMove = useCallback(
  (e: TouchEvent) => {
   setIsDragging(true);
   if (startXRef.current !== null) {
    const deltaX = e.touches[0].clientX - startXRef.current;
    if (!isMenuOpen && deltaX < 0) x.set(Math.max(deltaX, -150));
    if (isMenuOpen && deltaX > 0) x.set(Math.min(deltaX, 150));
   }
  },
  [isMenuOpen, x]
 );

 const handleTouchEnd = useCallback(() => {
  const deltaX = x.get();
  if (!isMenuOpen && deltaX < -80) return setIsMenuOpen(true);
  if (isMenuOpen && deltaX > 80) return setIsMenuOpen(false);
  resetDrag();
 }, [isMenuOpen, x, resetDrag]);

 useEffect(() => {
  window.addEventListener("touchstart", handleTouchStart);
  window.addEventListener("touchmove", handleTouchMove);
  window.addEventListener("touchend", handleTouchEnd);
  return () => {
   window.removeEventListener("touchstart", handleTouchStart);
   window.removeEventListener("touchmove", handleTouchMove);
   window.removeEventListener("touchend", handleTouchEnd);
  };
 }, [handleTouchStart, handleTouchMove, handleTouchEnd]);

 useEffect(() => {
  animate(x, 0, { duration: 0.2 });
 }, [isMenuOpen]);

 const toggleMenu = () => {
  setIsMenuOpen((prev) => !prev);
  setIsDragging(false);
  x.set(0);
 };

 return (
  <div className="md:hidden">
   <Button
    variant="ghost"
    size="sm"
    className="flex flex-col items-center justify-center w-11 h-8 cursor-pointer px-2.5"
    onClick={toggleMenu}>
    <div
     className={`w-full h-0.5 bg-primary origin-center duration-300 ${
      isMenuOpen && "translate-y-2 rotate-45"
     }`}
    />
    <div
     className={`w-full h-0.5 bg-primary duration-300 ${
      isMenuOpen && "opacity-0 scale-0"
     }`}
    />
    <div
     className={`w-full h-0.5 bg-primary origin-center duration-300 ${
      isMenuOpen && "-translate-y-2 -rotate-45"
     }`}
    />
   </Button>

   <motion.ul
    style={{
     opacity: isDragging
      ? opacity.get() >= 0.5 && isMenuOpen
        ? 1
        : opacity
      : isMenuOpen
      ? 1
      : 0,
     y: isDragging
      ? translateY.get() <= 40 && isMenuOpen
        ? 0
        : translateY
      : isMenuOpen
      ? 0
      : 80,
    }}
    className={`absolute top-full left-0 w-full h-screen bg-radial-(--radial-background) shadow-xl py-5 border-t transition-all duration-300 z-50 ${
     isMenuOpen
      ? "pointer-events-auto border-primary/20"
      : "pointer-events-none border-transparent"
    }`}>
    {navLinks.map((link, index) => {
     const isActive =
      pathname === link.href ||
      (pathname.startsWith(link.href) && link.href !== "/");

     return (
      <li
       key={index}
       className="text-center w-full h-14"
       onClick={() => {
        setTimeout(() => {
         setIsMenuOpen(false);
         x.set(0);
        }, 300);
       }}>
       <Link
        className={`relative flex items-center justify-start hover:text-primary duration-300 h-full w-full px-6 group before:content-[''] before:absolute before:w-full before:h-full before:bg-primary/10 before:left-0 before:scale-x-0 before:origin-left before:duration-300 before:ease-in-out hover:before:scale-x-100 border-secondary ${
         isActive ? "border-l-4 text-primary" : "text-primary/50 border-l-0"
        }`}
        href={link.href}>
        {link.name}
       </Link>
      </li>
     );
    })}
   </motion.ul>
  </div>
 );
};

export default MobileMenu;
