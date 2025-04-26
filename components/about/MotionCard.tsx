import { motion } from "motion/react";
import React from "react";

interface MotionCardProps {
 children: React.ReactNode;
 className?: string;
 index?: number | undefined | null;
 animateRotate?: boolean;
}

const MotionCard: React.FC<MotionCardProps> = ({
 children,
 index,
 className,
 animateRotate,
 ...props
}) => {
 const cardMotion = {
  initial: {
   scale: 1,
   rotate: 0,
   backgroundColor: "var(--noChangeSecondary)",
   "--motionContentColor": "var(--noChangePrimary)",
  },
  animate: {
   scale: 1.05,
   backgroundColor: "var(--noChangePrimary)",
   "--motionContentColor": "var(--noChangeSecondary)",
  },
  transition: {
   backgroundColor: {
    type: "tween",
    ease: "anticipate",
    duration: 0.3,
   },
   color: {
    type: "tween",
    ease: ["easeIn", "easeOut", "easeInOut"],
    duration: 0.2,
   },
   scale: { type: "spring", stiffness: 200 },
  },
 };
 return (
  <motion.div
   className={`flex flex-col gap-2 shadow-lg shadow-noChangePrimary/5 ${
    className ?? ""
   }`}
   initial="initial"
   whileHover="animate"
   animate="initial"
   whileTap="animate"
   transition={cardMotion.transition}
   variants={{
    initial: cardMotion.initial,
    animate: {
     ...cardMotion.animate,
     rotate: !animateRotate ? 0 : index ? (index % 2 === 0 ? 2 : -2) : 2, // Alternate rotation based on index
    },
   }}
   {...props}>
   {children}
  </motion.div>
 );
};

export default MotionCard;
