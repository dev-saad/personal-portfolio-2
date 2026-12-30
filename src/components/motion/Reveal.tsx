"use client";

import { DURATION, EASE, STAGGER } from "@/lib/motion";
import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const group: Variants = { hidden: {}, shown: { transition: { staggerChildren: STAGGER.editorial, delayChildren: 0.05 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 44, scale: 0.96 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { duration: DURATION.dramatic, ease: EASE.editorial } },
};

type Tag = "div" | "ul" | "li" | "figure";
interface Props {
  children: ReactNode;
  className?: string;
  as?: Tag;
}

/** Staggers its RevealItem children the first time it scrolls into view. */
export function RevealGroup({ children, className, as = "div" }: Props) {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component className={className} variants={group} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      {children}
    </Component>
  );
}

export function RevealItem({ children, className, as = "div" }: Props) {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component className={className} variants={item}>
      {children}
    </Component>
  );
}
