"use client";

import { HTMLMotionProps, motion } from "framer-motion";

interface SpinnerProps extends HTMLMotionProps<"div"> {
 className?: string;
}

const Spinner = ({ className }: SpinnerProps) => {
 return (
  <motion.div className="flex justify-center items-center rounded-lg">
   <motion.div
    className={`aspect-square rounded-[50%] border-noChangeSecondary border-t-noChangePrimary will-change-transform ${className}`}
    animate={{ rotate: 360 }}
    transition={{
     duration: 1.5,
     repeat: Infinity,
     ease: "linear",
    }}
   />
  </motion.div>
 );
};

export default Spinner;
