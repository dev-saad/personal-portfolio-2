"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
 "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive rounded-sm",
 {
  variants: {
   variant: {
    default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
    destructive:
     "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
    outline:
     "border border-secondary text-secondary bg-background shadow-xs hover:bg-secondary hover:text-noChangeSecondary dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
    secondary:
     "bg-secondary shadow-xs hover:bg-secondary/80 text-noChangeSecondary [&>svg]:stroke-noChangeSecondary",
    ghost:
     "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
    link:
     "cursor-pointer hover:text-noChangeSecondary hover:delay-300 delay-100 py-2",
   },
   size: {
    default: "h-9 px-4 py-2",
    sm: "h-8 px-3 text-xs",
    lg: "h-8 px-3 text-base md:text-lg",
    switch: "w-10 h-10 rounded-full",
    icon: "size-9",
   },
  },
  defaultVariants: {
   variant: "default",
   size: "default",
  },
 }
);

function Button({
 className,
 variant,
 size,
 asChild = false,
 ...props
}: React.ComponentProps<"button"> &
 VariantProps<typeof buttonVariants> & {
  asChild?: boolean;
 }) {
 const Comp = asChild ? Slot : "button";
 const buttonMotion = {
  initial: {
   height: 4,
   width: "calc(100% - 20px)",
   scaleX: [1, 1.1, 1],
   rotate: 0.02,
   transition: {
    type: "tween",
    width: {
     delay: 0.3,
    },
    scaleX: {
     delay: 0.6,
     duration: 2,
     ease: "easeInOut",
     times: [0, 0.5, 1],
     repeat: Infinity,
     repeatDelay: 0,
    },
   },
  },
  animate: {
   height: "100%",
   width: "100%",
   y: 0,
   scaleX: 1,
   transition: {
    type: "tween",
    height: {
     delay: 0.3,
    },
   },
  },
 };

 return (
  <motion.div
   className="relative isolate"
   initial
   whileHover="animate"
   //  whileTap="animate"
   animate="initial">
   <Comp
    data-slot="button"
    className={cn(buttonVariants({ variant, size, className }))}
    {...props}
   />
   {variant === "link" && (
    <motion.div
     className="absolute w-full bg-secondary bottom-0 left-1/2 -translate-x-1/2 -z-10 will-change-transform rounded-sm"
     variants={buttonMotion}
    />
   )}
  </motion.div>
 );
}

export { Button, buttonVariants };
