"use client";

import { useMediaQuery } from "@react-hook/media-query";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
 const { scrollY } = useScroll();
 const [isHeaderSticky, setIsHeaderSticky] = useState(false);
 const isMd = useMediaQuery("(width >= 768px)");

 const navLinks: {
  name: string;
  href: string;
 }[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
 ];

 const pathname = usePathname();

 useMotionValueEvent(scrollY, "change", (current) => {
  setIsHeaderSticky(current > 60);
 });

 return (
  <header
   className={`fixed top-0 left-0 w-full z-50 duration-300 ease-in-out px-8 ${
    isHeaderSticky &&
    "bg-noChangeSecondary/50 dark:bg-noChangePrimary/50 backdrop-blur-lg"
   } `}>
   <motion.nav
    className={`container flex justify-between items-center mx-auto md:h-[142px]`}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    initial={false}
    animate={{
     height: isHeaderSticky ? "80px" : isMd ? "142px" : "100px",
    }}>
    <div></div>
    <ul className="hidden md:flex flex-wrap justify-center gap-2 md:gap-7">
     {navLinks.map((link, index) => {
      const isActive =
       pathname === link.href ||
       (pathname.startsWith(link.href) && link.href !== "/");
      return (
       <li key={index} className="">
        <Link
         className={`px-1 sm:px-2 py-1 text-sm sm:text-base md:text-lg text-primary opacity-50 relative before:content-[''] before:absolute before:w-(--navLineW) before:h-[2px] before:bg-secondary before:-bottom-1 before:left-1/2 before:pointer-events-none before:-translate-x-1/2 before:opacity-0 before:scale-50 hover:opacity-100 modeChangeTransition ${
          isActive && "before:opacity-100 before:scale-100 opacity-100"
         } before:duration-300 before:ease-in-out`}
         href={link.href}>
         {link.name}
        </Link>
       </li>
      );
     })}
    </ul>
    <div className="flex gap-2 items-center">
     <MobileMenu />
     <div className="w-11 h-11 flex justify-center items-center">
      <ThemeToggle />
     </div>
    </div>
   </motion.nav>
  </header>
 );
};

export default Header;
