"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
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
 return (
  <header className="">
   <nav className="container flex justify-center sm:justify-between items-center h-[142px] mx-auto relative">
    <div></div>
    <ul className="flex gap-2 md:gap-7">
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
    <div className="w-11 h-11 flex justify-center items-center absolute -right-4 top-3 sm:static">
     <ThemeToggle />
    </div>
   </nav>
  </header>
 );
};

export default Header;
