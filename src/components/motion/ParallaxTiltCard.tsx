"use client";

import { SPRING, TILT_MAX_DEG } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";

const emptySubscribe = () => () => {};

function getTiltEnabled(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

interface ParallaxTiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  sheen?: boolean;
}

export default function ParallaxTiltCard({
  children,
  className,
  maxTilt = TILT_MAX_DEG,
  sheen = true,
}: ParallaxTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(
    emptySubscribe,
    getTiltEnabled,
    () => false
  );

  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rawPx = useMotionValue(0);
  const rawPy = useMotionValue(0);

  const rotateX = useSpring(rawRx, SPRING.tilt);
  const rotateY = useSpring(rawRy, SPRING.tilt);
  const smoothPx = useSpring(rawPx, SPRING.tilt);
  const smoothPy = useSpring(rawPy, SPRING.tilt);

  useEffect(() => {
    if (!enabled) return;
    const node = cardRef.current;
    if (!node) return;

    const unsubX = smoothPx.on("change", (val) => {
      node.style.setProperty("--px", val.toFixed(4));
    });
    const unsubY = smoothPy.on("change", (val) => {
      node.style.setProperty("--py", val.toFixed(4));
    });

    return () => {
      unsubX();
      unsubY();
    };
  }, [enabled, smoothPx, smoothPy]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== "mouse") return;
    const node = cardRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));

    rawRx.set(-ny * maxTilt);
    rawRy.set(nx * maxTilt);
    rawPx.set(nx);
    rawPy.set(ny);

    if (sheenRef.current) {
      const mx = ((e.clientX - rect.left) / rect.width) * 100;
      const my = ((e.clientY - rect.top) / rect.height) * 100;
      sheenRef.current.style.setProperty("--mx", `${mx.toFixed(1)}%`);
      sheenRef.current.style.setProperty("--my", `${my.toFixed(1)}%`);
      sheenRef.current.style.opacity = "1";
    }
  };

  const handlePointerLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    rawPx.set(0);
    rawPy.set(0);
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        enabled
          ? {
              transformPerspective: 1000,
              rotateX,
              rotateY,
            }
          : undefined
      }
      className={cn(
        "relative transition-transform duration-200 active:scale-[0.988]",
        enabled && "will-change-transform",
        className
      )}
    >
      {children}

      {sheen && enabled ? (
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklch, var(--accent-bright) 14%, white 12%), transparent 55%)",
            mixBlendMode: "soft-light",
          }}
        />
      ) : null}
    </motion.div>
  );
}
