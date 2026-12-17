import { cn } from "@/lib/utils";
import * as React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function Input({ className, hasError, ...props }: InputProps) {
  return (
    <input
      aria-invalid={hasError || undefined}
      className={cn(
        "min-h-12 w-full rounded-xl border border-border bg-surface px-4 py-3 font-sans text-base text-ink placeholder:text-ink-muted/75 transition-colors focus-visible:border-accent focus-visible:outline-none",
        hasError && "border-danger focus-visible:border-danger",
        className
      )}
      {...props}
    />
  );
}
