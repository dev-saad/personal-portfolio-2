"use client";

import { motion } from "motion/react";

interface SectionProps {
 children: React.ReactNode;
 title: string;
 rightColClass?: string;
 sectionClass?: string;
 containerClass?: string;
 contentWrapperClass?: string;
 useAmount?: number;
}

const Section: React.FC<SectionProps> = ({
 children,
 title,
 rightColClass,
 sectionClass,
 containerClass,
 contentWrapperClass,
 useAmount,
}) => {
 const leftColMotion = {
  initial: {
   x: -20,
   opacity: 0,
  },
  animate: {
   opacity: 1,
   x: 0,
   transition: {
    type: "spring",
    stiffness: 300,
    damping: 15,
    duration: 1,
   },
  },
 };
 const rightColMotion = {
  initial: {
   y: -20,
   opacity: 0,
  },
  animate: {
   opacity: 1,
   y: 0,
   transition: {
    type: "spring",
    stiffness: 300,
    damping: 15,
    duration: 1,
   },
  },
 };

 return (
  <motion.section
   className={`${sectionClass}`}
   initial="initial"
   whileInView="animate"
   viewport={{
    once: true,
    margin: useAmount ? "0px" : "0px 0px -400px 0px",
    amount: useAmount || 0,
   }}>
   <div className={`container container-padding relative ${containerClass}`}>
    <div
     className={`w-full max-w-7xl flex justify-between flex-col sm:flex-row gap-7 modeChangeTransition ${contentWrapperClass}`}>
     <motion.h2
      className="w-full sm:w-auto text-2xl md:text-3xl md:sticky md:top-30 h-fit mr-6 min-w-[6.25rem] modeChangeTransition"
      variants={leftColMotion}>
      {title}
     </motion.h2>
     <motion.div
      className={`flex-1 max-w-5xl ${rightColClass}`}
      variants={rightColMotion}>
      {children}
     </motion.div>
    </div>
   </div>
  </motion.section>
 );
};

export default Section;
