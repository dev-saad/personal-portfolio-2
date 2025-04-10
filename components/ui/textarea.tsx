import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
 return (
  <textarea
   data-slot="textarea"
   className={cn(
    "border-primary placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-secondary/50 aria-invalid:ring-red-400/20 aria-invalid:border-red-400 dark:bg-input/30 flex field-sizing-content min-h-16 w-full border bg-transparent px-6 py-4 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
    className
   )}
   {...props}
  />
 );
}

export { Textarea };
