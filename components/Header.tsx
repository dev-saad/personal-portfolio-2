"use client";

import { useMediaQuery } from "@react-hook/media-query";
import {
 AnimatePresence,
 motion,
 useMotionValueEvent,
 useScroll,
} from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FC, useEffect, useRef, useState } from "react";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

const Header: FC = () => {
 const { scrollY } = useScroll();
 const [isHeaderSticky, setIsHeaderSticky] = useState(false);
 const isMd = useMediaQuery("(width >= 768px)");

 const [navLinks] = useState<{ name: string; link: string }[]>([
  {
   name: "Home",
   link: "/",
  },
  {
   name: "About",
   link: "/about",
  },
  {
   name: "Projects",
   link: "/projects",
  },
  {
   name: "Contact",
   link: "/contact",
  },
 ]);
 const [activeLinkPosition, setActiveLinkPosition] = useState<
  number | undefined
 >();
 const [hoverLinkPosition, setHoverLinkPosition] = useState<
  number | undefined
 >();
 const [hoverLinkWidth, setHoverLinkWidth] = useState<number | undefined>();
 const [activeLinkWidth, setActiveLinkWidth] = useState<number | undefined>();
 const linkRef = useRef<(HTMLAnchorElement | null)[]>([]);
 const pathname = usePathname();
 useEffect(() => {
  linkRef.current = linkRef.current.slice(0, navLinks.length);
 }, [navLinks]);

 useEffect(() => {
  linkRef.current?.forEach((link) => {
   if (link && link.classList.contains("active")) {
    setActiveLinkPosition(link.offsetLeft);
    setActiveLinkWidth(link.offsetWidth);
   }
  });
 }, [pathname]);

 useMotionValueEvent(scrollY, "change", (current) => {
  setIsHeaderSticky(current > 60);
 });

 return (
  <header
   className={`fixed w-full z-10 top-0 ${
    isHeaderSticky &&
    "bg-noChangeSecondary/50 dark:bg-noChangePrimary/50 backdrop-blur-lg"
   }`}>
   <motion.div
    className="flex justify-between items-center h-[145px] container"
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    initial={false}
    animate={{
     height: isHeaderSticky ? "80px" : isMd ? "142px" : "100px",
    }}>
    <h1 className="text-3xl">SAAD</h1>
    <nav className="p-[6px] rounded-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex">
     <ul className="flex relative isolate group">
      <AnimatePresence>
       {activeLinkPosition != undefined ? (
        <motion.div
         className={
          "absolute left-0 top-1/2 -translate-y-1/2 h-10 -z-10 bg-secondary will-change-transform"
         }
         initial={{
          opacity: 0,
          x: activeLinkPosition,
          width: activeLinkWidth,
         }}
         animate={{
          x: activeLinkPosition,
          width: activeLinkWidth,
          opacity: 1,
          transition: {
           type: "spring",
           stiffness: 200,
           damping: 20,
          },
         }}
         exit={{
          opacity: 0,
         }}
        />
       ) : (
        ""
       )}
      </AnimatePresence>
      <AnimatePresence>
       {hoverLinkPosition != undefined ? (
        <motion.div
         className={
          "absolute left-0 top-1/2 -translate-y-1/2 h-10 -z-10 bg-primary/10 will-change-transform"
         }
         initial={{
          x: hoverLinkPosition,
          width: hoverLinkWidth,
          opacity: 0,
         }}
         animate={{
          x: hoverLinkPosition,
          width: hoverLinkWidth,
          opacity: 1,
          transition: {
           type: "tween",
          },
         }}
         exit={{
          opacity: 0,
         }}
        />
       ) : (
        ""
       )}
      </AnimatePresence>
      {navLinks.map(({ name, link }, index) => (
       <li key={index} className="rounded-full overflow-hidden">
        <Link
         href={link}
         className={`text-lg flex items-center px-4 py-4 justify-center font-medium duration-100 ${
          pathname === link && "text-noChangeSecondary active"
         }`}
         ref={(el) => {
          linkRef.current[index] = el;
         }}
         onMouseOver={(e: React.MouseEvent<HTMLAnchorElement>) => {
          setHoverLinkPosition((e.target as HTMLAnchorElement).offsetLeft);
          setHoverLinkWidth((e.target as HTMLAnchorElement).offsetWidth);
         }}
         onMouseLeave={() => setHoverLinkPosition(undefined)}>
         {name}
        </Link>
       </li>
      ))}
     </ul>
    </nav>
    <div className="flex gap-2 items-center">
     <MobileMenu />
     <div className="w-11 h-11 flex justify-center items-center">
      <ThemeToggle />
     </div>
    </div>
   </motion.div>
  </header>
 );
};

export default Header;
