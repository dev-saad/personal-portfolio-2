"use client";

import { motion } from "motion/react";

interface BaseProps {
 children: React.ReactNode;
 rightColClass?: string;
 sectionClass?: string;
 containerClass?: string;
 contentWrapperClass?: string;
 useAmount?: number;
}

type SectionProps =
 | (BaseProps & { title: string; Button?: never }) // If `title` is provided, `Button` must not be
 | (BaseProps & { Button: React.ReactNode; title?: never }); // If `Button` is provided, `title` must not be

const Section: React.FC<SectionProps> = ({
 children,
 title,
 rightColClass,
 sectionClass,
 containerClass,
 contentWrapperClass,
 useAmount,
 Button,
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
    margin: useAmount ? "0px" : "0px 0px -300px 0px",
    amount: useAmount || 0,
   }}>
   <div className={`container container-padding relative ${containerClass}`}>
    <div
     className={`w-full max-w-7xl flex justify-between flex-col sm:flex-row gap-7 modeChangeTransition ${contentWrapperClass}`}>
     {Button ? (
      <div className="w-full sm:w-auto text-2xl md:text-3xl md:sticky md:top-30 h-fit mr-6 min-w-[6.25rem] modeChangeTransition">
       {Button}
      </div>
     ) : (
      <motion.h2
       className="w-full sm:w-auto text-2xl md:text-3xl md:sticky md:top-30 h-fit mr-6 min-w-[6.25rem] modeChangeTransition"
       variants={leftColMotion}>
       {title}
      </motion.h2>
     )}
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
