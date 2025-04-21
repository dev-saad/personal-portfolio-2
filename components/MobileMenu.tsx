"use client";

import { useMediaQuery } from "@react-hook/media-query";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
 Dispatch,
 SetStateAction,
 useCallback,
 useEffect,
 useRef,
 useState,
} from "react";
import { Button } from "./ui/button";

const MobileMenu = ({
 setShowHeader,
}: {
 setShowHeader: Dispatch<SetStateAction<boolean>>;
}) => {
 const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
 const pathname = usePathname();

 const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
 ];
 const maxDrag = 200;
 const x = useMotionValue(0);
 const opacity = useTransform(x, [-maxDrag, 0, maxDrag], [1, 0, 0]);
 const translateY = useTransform(x, [-maxDrag, 0, maxDrag], [0, 200, 200]);
 const startXRef = useRef<number | null>(null);
 const isMd = useMediaQuery("(width >= 48rem)");

 const resetMenu = () => {
  setIsMenuOpen(false);
  x.set(0);
 };

 useEffect(() => {
  resetMenu();
 }, [isMd]);

 const handleTouchStart = useCallback((e: TouchEvent) => {
  const touchX = e.touches[0].clientX;
  const touchTarget = e.target as HTMLElement;

  // Cancel if started inside a carousel
  if (touchTarget.closest('[data-slot="carousel"]')) return;
  startXRef.current = touchX;
 }, []);

 const handleTouchMove = useCallback(
  (e: TouchEvent) => {
   const touchTarget = e.target as HTMLElement;
   if (touchTarget.closest('[data-slot="carousel"]')) return;
   if (startXRef.current !== null) {
    const deltaX = e.touches[0].clientX - startXRef.current;
    if (!isMenuOpen && deltaX < 0) {
     x.set(Math.max(deltaX, -maxDrag));
     setIsMenuOpen(true);
     setShowHeader(true);
    }
    if (deltaX > 0) {
     x.set(Math.max(deltaX, maxDrag));
     setIsMenuOpen(false);
     setShowHeader(false);
    }
    //  if (!isMenuOpen && deltaX < 0) x.set(Math.max(deltaX, -150));
    //  if (isMenuOpen && deltaX > 0) x.set(Math.min(deltaX, 150));
    // if (x.get() < -(maxDrag / 2)) {
    //  setIsMenuOpen(true);
    // } else {
    //  setIsMenuOpen(false);
    // }
   }
  },
  [x]
 );

 const handleTouchEnd = useCallback(() => {
  if (x.get() < maxDrag / 2) {
   x.set(-maxDrag);
  }
 }, [x]);

 useEffect(() => {
  window.addEventListener("touchstart", handleTouchStart);
  window.addEventListener("touchmove", handleTouchMove);
  window.addEventListener("touchend", handleTouchEnd);
  if (isMenuOpen) {
   document.body.style.overflowY = "hidden";
  } else {
   document.body.style.overflowY = "auto";
  }
  return () => {
   window.removeEventListener("touchstart", handleTouchStart);
   window.removeEventListener("touchmove", handleTouchMove);
   window.removeEventListener("touchend", handleTouchEnd);
  };
 }, [handleTouchStart, handleTouchMove, handleTouchEnd, isMenuOpen]);

 const toggleMenu = () => {
  setIsMenuOpen(!isMenuOpen);
  if (isMenuOpen) {
   x.set(maxDrag);
  } else {
   x.set(-maxDrag);
  }
 };

 return (
  <div className="md:hidden isolate">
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

   <motion.div
    className={`absolute w-full h-screen top-full bg-noChangePrimary/80 left-0 -z-20 duration-300 ${
     isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
    }`}
    style={{
     opacity: opacity,
    }}
    onClick={() => resetMenu()}
   />
   <motion.div
    style={{
     opacity: opacity,
     x: translateY,
    }}
    className={`absolute top-0 right-0 w-full max-w-52 h-screen bg-radial-(--radial-background) pb-5 pt-[100px] transition-all duration-300 -z-10 border-l ${
     isMenuOpen
      ? "pointer-events-auto border-l-primary/20"
      : "pointer-events-none border-l-primary/0"
    }`}>
    <ul className="border-t">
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
    </ul>
   </motion.div>
  </div>
 );
};

export default MobileMenu;
