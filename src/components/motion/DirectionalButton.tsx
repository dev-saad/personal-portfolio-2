"use client";

import SlotText from "@/components/motion/SlotText";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface DirectionalButtonProps {
  label: string;
  href?: string;
  external?: boolean;
  download?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "contrast" | "outline" | "accent";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  className?: string;
  ariaLabel?: string;
}

export default function DirectionalButton({
  label,
  href,
  external = false,
  download,
  onClick,
  type = "button",
  disabled = false,
  variant = "contrast",
  size = "md",
  withArrow = true,
  className,
  ariaLabel,
}: DirectionalButtonProps) {
  const variantClasses = {
    contrast:
      "bg-surface-contrast text-ink-on-contrast hover:bg-accent-bright hover:text-accent-ink",
    outline:
      "border border-border bg-bg text-ink hover:border-surface-contrast hover:bg-surface-contrast hover:text-ink-on-contrast",
    accent:
      "bg-accent-bright text-accent-ink hover:bg-white hover:text-accent-ink",
  }[variant];

  const badgeClasses = {
    contrast:
      "bg-accent-bright text-accent-ink group-hover:bg-accent-ink group-hover:text-accent-bright",
    outline:
      "border border-border bg-surface text-ink group-hover:border-transparent group-hover:bg-accent-bright group-hover:text-accent-ink",
    accent: "bg-accent-ink text-accent-bright",
  }[variant];

  const sizeClasses = {
    sm: "min-h-10 px-4 py-2 text-xs sm:text-sm gap-2",
    md: "min-h-11 px-5 py-2.5 text-sm gap-2",
    lg: "min-h-12 px-6 py-3 text-sm gap-2.5",
  }[size];

  const sharedClasses = cn(
    "group relative inline-flex items-center justify-center rounded-full font-sans font-semibold transition-[background-color,color,border-color,transform] duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
    variantClasses,
    sizeClasses,
    className
  );

  const innerContent = (
    <>
      <SlotText>{label}</SlotText>
      {withArrow ? (
        <span
          aria-hidden="true"
          className={cn(
            "relative flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
            badgeClasses
          )}
        >
          <ArrowUpRight className="size-3.5 transition-transform duration-[320ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4 group-hover:translate-x-4 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
          <ArrowUpRight className="absolute size-3.5 -translate-x-4 translate-y-4 transition-transform duration-[320ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden" />
        </span>
      ) : null}
    </>
  );

  if (href && download) {
    return (
      <a
        href={href}
        download={download}
        aria-label={ariaLabel}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={sharedClasses}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={sharedClasses}
    >
      {innerContent}
    </button>
  );
}
