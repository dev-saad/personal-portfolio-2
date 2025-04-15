import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
 return (
  <input
   type={type}
   data-slot="input"
   className={cn(
    "file:text-foreground placeholder:text-muted-foreground selection:bg-secondary selection:text-primary-foreground dark:bg-input/30 border-primary flex h-10 md:h-12 w-full min-w-0 border bg-transparent px-4 md:px-6 py-1 text-sm shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
    "focus-visible:border-ring focus-visible:ring-secondary focus-visible:ring-2",
    "aria-invalid:border-red-400 aria-invalid:ring-red-400/20",
    className
   )}
   {...props}
  />
 );
}

export { Input };
