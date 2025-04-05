"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "./button";

const ThemeToggle = () => {
 const { setTheme, resolvedTheme } = useTheme();
 const [mounted, setMounted] = useState(false);

 useEffect(() => {
  setMounted(true);
 }, []);

 if (!mounted) {
  return null;
 }

 return (
  <div>
   <Button
    size="switch"
    variant="ghost"
    onClick={() => {
     setTheme(resolvedTheme === "dark" ? "light" : "dark");
    }}
    className="cursor-pointer relative bg-primary/5 transition-transform duration-300 ease-in-out overflow-hidden">
    <SunIcon
     className={`h-4 w-4 absolute bottom-1/2 left-1/2 -translate-x-1/2 ${
      resolvedTheme === "dark" ? "translate-y-1/2" : "-translate-y-[30px]"
     } transition-transform duration-300 ease-in-out`}
    />
    <MoonIcon
     className={`h-4 w-4 absolute  top-1/2 left-1/2 -translate-x-1/2 ${
      resolvedTheme === "dark" ? "translate-y-[30px]" : "-translate-y-1/2"
     } transition-transform duration-300 ease-in-out`}
    />
    <span className="sr-only">Toggle theme</span>
   </Button>
  </div>
 );
};

export default ThemeToggle;
