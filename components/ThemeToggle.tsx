"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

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
  <Button
   size="switch"
   variant="ghost"
   onClick={() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
   }}
   className="cursor-pointer relative bg-primary/5 hover:bg-primary/10 overflow-hidden">
   <SunIcon className="h-4 w-4 absolute transform translate-y-8 dark:translate-y-0 transition-all duration-300 ease-in-out" />
   <MoonIcon className="h-4 w-4 absolute transform translate-0 dark:-translate-y-8 transition-all duration-300 ease-in-out" />
   <span className="sr-only">Toggle theme</span>
  </Button>
 );
};

export default ThemeToggle;
