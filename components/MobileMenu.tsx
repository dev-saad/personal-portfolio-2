import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

const MobileMenu = () => {
 const [isMenuOpen, setIsMenuOpen] = useState(false);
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
 useEffect(() => {
  if (isMenuOpen) {
   document.body.style.overflow = "hidden";
  } else {
   document.body.style.overflow = "auto";
  }
 }, [isMenuOpen]);

 return (
  <div className="md:hidden">
   <Button
    variant="ghost"
    size="sm"
    className="flex flex-col items-center justify-center w-11 h-8 md:hidden cursor-pointer px-2.5"
    onClick={() => setIsMenuOpen(!isMenuOpen)}>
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
   <ul
    className={`absolute top-full left-0 w-full h-screen bg-radial-(--radial-background) shadow-xl duration-300 py-5 border-t ${
     isMenuOpen
      ? "opacity-100 translate-y-0 pointer-events-auto border-primary/20"
      : "opacity-0 translate-y-10 pointer-events-none border-primary/0"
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
  </div>
 );
};

export default MobileMenu;
