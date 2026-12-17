"use client";

import { useSafeReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

interface ScrollWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
}

function ScrollWord({
  word,
  index,
  total,
  progress,
  reduceMotion,
}: ScrollWordProps) {
  const start = index / total;
  const end = Math.min(1, start + 1 / Math.max(total * 0.55, 1));
  const opacity = useTransform(progress, [start, end], [0.55, 1]);

  return (
    <motion.span
      style={reduceMotion ? { opacity: 1 } : { opacity }}
      className="inline-block"
    >
      {word}
    </motion.span>
  );
}

interface ScrollHighlightTextProps {
  text: string;
  as?: "p" | "div" | "h2" | "h3";
  className?: string;
}

export default function ScrollHighlightText({
  text,
  as: Tag = "p",
  className,
}: ScrollHighlightTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.94", "end 0.62"],
  });

  const words = text.split(" ");

  return (
    <Tag
      ref={containerRef as never}
      aria-label={text}
      className={cn("flex flex-wrap gap-x-[0.28em]", className)}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} aria-hidden="true" className="inline-flex">
          <ScrollWord
            word={word}
            index={idx}
            total={words.length}
            progress={scrollYProgress}
            reduceMotion={reduceMotion}
          />
        </span>
      ))}
    </Tag>
  );
}
