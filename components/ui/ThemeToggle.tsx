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
    size="sm"
    variant="ghost"
    onClick={() => {
     setTheme(resolvedTheme === "dark" ? "light" : "dark");
    }}
    className="cursor-pointer w-10 h-10 rounded-full bg-primary/5">
    {resolvedTheme === "dark" ? (
     <SunIcon className="h-4 w-4" />
    ) : (
     <MoonIcon className="h-4 w-4" />
    )}

    <span className="sr-only">Toggle theme</span>
   </Button>
  </div>
 );
};

export default ThemeToggle;
