"use client";

import { useMediaQuery } from "@react-hook/media-query";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

export default function TextReveal({
 text,
 className = "",
 lineClassName = "",
}: {
 text: string;
 className?: string;
 lineClassName?: string;
}) {
 const ref = useRef(null);
 const isInView = useInView(ref, {
  once: true,
  margin: "0px 0px -50px 0px",
  amount: 0.3,
 });
 const lines = text.split("\n");
 const isMd = useMediaQuery("(width >= 48rem)");
 const containerVariants = {
  hidden: {},
  show: {
   transition: {
    delayChildren: isMd ? 1 : 0,
    staggerChildren: isMd ? 0.4 : 0.2,
   },
  },
 };

 const lineVariants = {
  hidden: {
   x: -10,
   opacity: 0,
  },
  show: {
   x: 0,
   opacity: 1,
   transition: {
    duration: 0.5,
    type: "tween",
   },
  },
 };

 return (
  <motion.span
   ref={ref}
   variants={containerVariants}
   initial="hidden"
   animate={isInView ? "show" : "hidden"}
   className={`inline-block ${className}`}>
   {lines.map((line, i) => (
    <motion.span
     key={i}
     variants={lineVariants}
     className={`block opacity-0 ${lineClassName} will-change-transform`}>
     {line}
    </motion.span>
   ))}
  </motion.span>
 );
}
