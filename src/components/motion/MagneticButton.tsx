import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
}

/** Buttons stay put. This only keeps the wrapper layout the call sites expect. */
export default function MagneticButton({ children, className }: MagneticButtonProps) {
  return <div className={cn("inline-flex", className)}>{children}</div>;
}
