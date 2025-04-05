"use client";

import { ThemeProvider } from "next-themes";
import React from "react";

const Providers = ({ children }: { children: React.ReactNode }) => {
 return (
  <div className="min-h-screen flex flex-col">
   <ThemeProvider
    enableSystem
    attribute="class"
    defaultTheme="system"
    disableTransitionOnChange>
    {children}
   </ThemeProvider>
  </div>
 );
};

export default Providers;
