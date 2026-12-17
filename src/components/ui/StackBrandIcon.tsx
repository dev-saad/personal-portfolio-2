"use client";

import { cn } from "@/lib/utils";
import {
  SiAmazonwebservices,
  SiCloudflare,
  SiDrizzle,
  SiFigma,
  SiGreensock,
  SiNextdotjs,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVuedotjs,
  SiZod,
} from "@icons-pack/react-simple-icons";
import Image from "next/image";

const SIMPLE_ICON_MAP = {
  "Next.js": SiNextdotjs,
  React: SiReact,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  GSAP: SiGreensock,
  "Three.js": SiThreedotjs,
  "Vue.js": SiVuedotjs,
  Zod: SiZod,
  Supabase: SiSupabase,
  Drizzle: SiDrizzle,
  "Amazon AWS": SiAmazonwebservices,
  Cloudflare: SiCloudflare,
  Figma: SiFigma,
} as const;

interface StackBrandIconProps {
  name: string;
  className?: string;
}

export default function StackBrandIcon({
  name,
  className,
}: StackBrandIconProps) {
  if (name === "Motion") {
    return (
      <svg
        viewBox="0 0 1103 386"
        fill="currentColor"
        aria-hidden="true"
        className={cn("h-6 w-auto shrink-0 sm:h-7", className)}
      >
        <path d="M416.473 0 198.54 385.66H0L170.17 84.522C196.549 37.842 262.377 0 317.203 0Zm486.875 96.415c0-53.249 44.444-96.415 99.27-96.415 54.826 0 99.27 43.166 99.27 96.415 0 53.248-44.444 96.415-99.27 96.415-54.826 0-99.27-43.167-99.27-96.415ZM453.699 0h198.54L434.306 385.66h-198.54Zm234.492 0h198.542L716.56 301.138c-26.378 46.68-92.207 84.522-147.032 84.522h-99.27Z" />
      </svg>
    );
  }

  if (name === "Neon") {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="currentColor"
        aria-hidden="true"
        className={cn("size-7 shrink-0 sm:size-8", className)}
      >
        <path d="M63 0.0177909V63.5526L38.4178 42.2501V63.5526H0V0L63 0.0177909ZM7.72251 55.8389H30.6953V25.3238L55.2779 47.0476V7.72922L7.72251 7.71559V55.8389Z" />
      </svg>
    );
  }

  if (name === "Zustand") {
    return (
      <Image
        src="/brand-icons/zustand.svg"
        alt=""
        width={34}
        height={34}
        aria-hidden="true"
        className={cn(
          "size-8 shrink-0 object-contain sm:size-9 dark:drop-shadow-[0_0_1px_rgba(255,255,255,0.45)]",
          className
        )}
      />
    );
  }

  const Icon = SIMPLE_ICON_MAP[name as keyof typeof SIMPLE_ICON_MAP];
  if (!Icon) {
    return (
      <span className={cn("font-display text-base font-semibold", className)}>
        {name}
      </span>
    );
  }

  return (
    <Icon
      size={28}
      color="currentColor"
      aria-hidden="true"
      className={cn("size-7 shrink-0 sm:size-8", className)}
    />
  );
}
