"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
 const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
 ];
 const pathname = usePathname();
 return (
  <header className="">
   <nav className="container flex justify-between items-center h-[142px] mx-auto">
    <div></div>
    <ul className="flex gap-7">
     {navLinks.map((link, index) => {
      const isActive =
       pathname === link.href ||
       (pathname.startsWith(link.href) && link.href !== "/");
      return (
       <li key={index} className="">
        <Link
         className={`px-2 py-1 text-lg text-primary opacity-50 relative before:content-[''] before:absolute before:w-(--navLineW) before:h-[2px] before:bg-secondary before:-bottom-1 before:left-1/2 before:pointer-events-none before:-translate-x-1/2 before:opacity-0 hover:opacity-100 ${
          isActive && "before:opacity-100 opacity-100"
         } before:duration-300 before:ease-in-out`}
         href={link.href}>
         {link.name}
        </Link>
       </li>
      );
     })}
    </ul>
    <div>
     <ThemeToggle />
    </div>
   </nav>
  </header>
 );
};

export default Header;
