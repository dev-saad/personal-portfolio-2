import { cn } from "@/lib/utils";

interface SlotTextProps {
  children: string;
  className?: string;
  cloneClassName?: string;
}

/**
 * Dual-line vertical text-roll inside an overflow-hidden mask.
 * Triggered via parent `.group:hover` or `.group:focus-visible`.
 */
export default function SlotText({
  children,
  className,
  cloneClassName,
}: SlotTextProps) {
  return (
    <span className={cn("relative inline-flex overflow-hidden align-top", className)}>
      <span className="inline-block transition-transform duration-[320ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0">
        {children}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-full inline-block transition-transform duration-[320ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:hidden",
          cloneClassName
        )}
      >
        {children}
      </span>
    </span>
  );
}
