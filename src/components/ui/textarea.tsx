import { cn } from "@/lib/utils";
import * as React from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function Textarea({ className, hasError, ...props }: TextareaProps) {
  return (
    <textarea
      aria-invalid={hasError || undefined}
      className={cn(
        "min-h-36 w-full resize-none rounded-xl border border-border bg-surface px-4 py-3 font-sans text-base text-ink placeholder:text-ink-muted/75 transition-colors focus-visible:border-accent focus-visible:outline-none",
        hasError && "border-danger focus-visible:border-danger",
        className
      )}
      {...props}
    />
  );
}
