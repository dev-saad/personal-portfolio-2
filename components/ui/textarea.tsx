import { cn } from "@/lib/utils";
import { HTMLMotionProps, motion } from "framer-motion";

interface InputProps extends HTMLMotionProps<"textarea"> {
 hasError?: boolean; // Add the hasError prop
 className?: string; // Add the className prop
}

function Textarea({ className, hasError, ...props }: InputProps) {
 return (
  <motion.textarea
   animate={{
    x: hasError ? [10, 0] : 0, // Use hasError to trigger animation
    transition: {
     type: "spring",
     stiffness: 600,
     damping: 5,
     delay: 0.3,
    },
   }}
   whileTap={{ scale: 0.99 }}
   transition={{
    type: "spring",
    stiffness: 600,
    damping: 5,
   }}
   data-slot="textarea"
   className={cn(
    "border-primary placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-secondary aria-invalid:ring-red-400/20 aria-invalid:border-red-400 dark:bg-input/30 flex field-sizing-content min-h-16 w-full border bg-transparent px-4 md:px-6 py-3 md:py-4 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm will-change-transform",
    className
   )}
   {...props}
  />
 );
}

export { Textarea };
