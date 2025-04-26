"use client";

import useScrollStore from "@/stores/useScrollStore";
import { useMediaQuery } from "@react-hook/media-query";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FC, useEffect, useRef, useState } from "react";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

const Header: FC = () => {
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
 const isMd = useMediaQuery("(width >= 48rem)");
 const [activeLinkPosition, setActiveLinkPosition] = useState<
  number | undefined
 >();
 const [hoverLinkPosition, setHoverLinkPosition] = useState<
  number | undefined
 >();
 const [hoverLinkWidth, setHoverLinkWidth] = useState<number | undefined>();
 const [activeLinkWidth, setActiveLinkWidth] = useState<number | undefined>();
 const [showHeader, setShowHeader] = useState(false);
 const linkRef = useRef<(HTMLAnchorElement | null)[]>([]);
 const pathname = usePathname();

 const isSticky = useScrollStore((s) => s.isHeaderSticky);
 const direction = useScrollStore((s) => s.scrollDirection);

 // useEffect(() => {
 //  linkRef.current = linkRef.current.slice(0, navLinks.length);
 //  console.log(linkRef.current);
 // }, [navLinks]);

 useEffect(() => {
  linkRef.current?.forEach((link) => {
   if (link?.pathname === `/${pathname.split("/")[1]}`) {
    setActiveLinkPosition(link.offsetLeft);
    setActiveLinkWidth(link.offsetWidth);
    link.classList.add("text-noChangeSecondary", "delay-[0s]");
   } else {
    link?.classList.remove("text-noChangeSecondary", "delay-[0s]");
   }
  });
 }, [pathname]);

 const headerMotion = {
  animate: {
   height: isSticky ? 80 : isMd ? 142 : 100,
  },
 };

 return (
  <motion.header
   className={`fixed w-full z-10 top-0 max-w-dvw`}
   initial={{
    opacity: 0,
    backgroundColor: isSticky
     ? "hsl(from var(--switchColor) h s l / 0.5)"
     : "transparent",
    backdropFilter: isSticky ? "blur(16px)" : "blur(0px)",
   }}
   animate={{
    opacity: showHeader ? 1 : direction === "down" ? 0 : 1,
    backgroundColor: isSticky
     ? "hsl(from var(--switchColor) h s l / 0.5)"
     : "transparent",
    backdropFilter: isSticky ? "blur(16px)" : "blur(0px)",
   }}>
   <motion.div
    className={`flex justify-between items-center container ${
     isSticky && "[h-80px]"
    }`}
    transition={{
     type: "spring",
     stiffness: 300,
     damping: 15,
    }}
    variants={headerMotion}
    animate="animate">
    <Link href="/">
     <h1 className="text-3xl">SK</h1>
    </Link>
    <nav className="p-[6px] rounded-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex">
     <ul className="flex relative isolate group">
      <AnimatePresence>
       {activeLinkPosition != undefined ? (
        <motion.div
         className={
          "absolute left-0 top-1/2 -translate-y-1/2 h-10 -z-10 bg-secondary will-change-transform rounded-sm"
         }
         initial={{
          x: activeLinkPosition,
          width: activeLinkWidth! - 5,
         }}
         animate={{
          x: activeLinkPosition,
          width: activeLinkWidth! - 5,
          transition: {
           type: "spring",
           stiffness: 200,
           damping: 20,
          },
         }}
         exit={{}}
        />
       ) : (
        ""
       )}
      </AnimatePresence>
      <AnimatePresence>
       {hoverLinkPosition != undefined ? (
        <motion.div
         className={
          "absolute left-0 top-1/2 -translate-y-1/2 h-10 -z-10 bg-primary/10 will-change-transform rounded-sm"
         }
         initial={{
          x: hoverLinkPosition,
          width: hoverLinkWidth! - 5,
          opacity: 0,
         }}
         animate={{
          x: hoverLinkPosition,
          width: hoverLinkWidth! - 5,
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
         className={`text-lg flex items-center px-4 py-4 justify-center font-medium duration-100 delay-100`}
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
     <MobileMenu setShowHeader={setShowHeader} />
     <div className="w-11 h-11 flex justify-center items-center">
      <ThemeToggle />
     </div>
    </div>
   </motion.div>
  </motion.header>
 );
};

export default Header;
