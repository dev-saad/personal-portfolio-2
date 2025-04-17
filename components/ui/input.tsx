import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

import { HTMLMotionProps } from "framer-motion";

interface InputProps extends HTMLMotionProps<"input"> {
 hasError?: boolean; // Add the hasError prop
 type?: string; // Add the type prop
 className?: string; // Add the className prop
}

function Input({ className, type, hasError, ...props }: InputProps) {
 return (
  <motion.input
   type={type}
   data-slot="input"
   whileTap={{ scale: 0.99 }}
   animate={{
    x: hasError ? [10, 0] : 0,
    transition: {
     type: "spring",
     stiffness: 600,
     damping: 5,
     delay: 0.3,
    },
   }}
   transition={{
    type: "spring",
    stiffness: 600,
    damping: 5,
   }}
   className={cn(
    "file:text-foreground placeholder:text-muted-foreground selection:bg-secondary selection:text-primary-foreground dark:bg-input/30 border-primary flex h-10 md:h-12 w-full min-w-0 border bg-transparent px-4 md:px-6 py-1 text-sm shadow-xs transition-[color,box-shadow, transform] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm will-change-transform",
    "focus-visible:border-ring focus-visible:ring-secondary focus-visible:ring-2",
    "aria-invalid:border-red-400 aria-invalid:ring-red-400/20",
    className
   )}
   {...props}
  />
 );
}

export { Input };
