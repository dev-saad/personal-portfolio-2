"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import WavyText from "@/components/ui/Wavy";
import { motion } from "motion/react";
import Link from "next/link";

export default function Home() {
 const about: string[] = [
  "5 years of experience in web development.",
  "Proficient in HTML, CSS, and JavaScript.",
  "Experience with React, Next.js, and Tailwind CSS.",
  "Strong understanding of responsive design and cross-browser compatibility.",
  "Experience with version control systems like Git.",
  "Good understanding of SEO principles.",
  "Experience with RESTful APIs and AJAX.",
 ];
 return (
  <>
   <section className="flex">
    <div className="container py-6 flex flex-col items-center justify-center gap-12">
     <div className="w-full max-w-5xl flex flex-col">
      <motion.h2
       className=""
       initial={{
        opacity: 0,
        x: -20,
       }}
       animate={{
        opacity: 1,
        x: 0,
       }}
       transition={{
        type: "spring",
        stiffness: 300,
        damping: 15,
        duration: 1,
       }}>
       <span className="text-6xl md:text-7xl leading-20 md:leading-23 modeChangeTransition">
        Hi I&apos;m <br /> Saad
       </span>
       {/* <span className="text-sm md:text-lg inline-block modeChangeTransition">
        {" "}
        A Front-End <br /> Developer
       </span> */}
       <span className="inline-block">
        <WavyText>
         <span className="wavy text-sm md:text-lg">A Front-End</span>
        </WavyText>
        <WavyText>
         <span className="wavy text-sm md:text-lg">Developer</span>
        </WavyText>
       </span>
      </motion.h2>
      <Separator className="my-2 md:hidden" decorative />
      <motion.div
       className="flex flex-col items-end gap-4 mt-2"
       initial={{
        opacity: 0,
        x: 20,
       }}
       animate={{
        opacity: 1,
        x: 0,
       }}
       transition={{
        type: "spring",
        stiffness: 300,
        damping: 15,
        duration: 1,
       }}>
       {about.map((item, index) => (
        <p
         className="text-base md:text-lg text-right w-fit underline underline-offset-4 md:underline-offset-8 decoration-primary/20 decoration-2 modeChangeTransition"
         key={index}>
         {item}
        </p>
       ))}
      </motion.div>
     </div>
     <motion.div
      initial={{
       opacity: 0,
       y: 20,
      }}
      animate={{
       opacity: 1,
       y: 0,
      }}
      transition={{
       type: "spring",
       stiffness: 300,
       damping: 15,
       duration: 1,
      }}>
      <Link className="" href="/about">
       <Button variant="link" size="lg">
        Who am I?
       </Button>
      </Link>
     </motion.div>
    </div>
   </section>
  </>
 );
}
