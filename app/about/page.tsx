"use client";

import Section from "@/components/Section";
import TextReveal from "@/components/TextReveal";
import { Button } from "@/components/ui/button";
import SaadImage from "@/public/saad-profile.png";
import {
 IconType,
 SiBem,
 SiCss3,
 SiFramer,
 SiGit,
 SiHtml5,
 SiJavascript,
 SiMui,
 SiNextdotjs,
 SiReact,
 SiSass,
 SiShadcnui,
 SiTailwindcss,
 SiTypescript,
 SiVuedotjs,
} from "@icons-pack/react-simple-icons";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const About = () => {
 const skills: { name: string; Icon: IconType }[] = [
  { name: "HTML", Icon: SiHtml5 },
  { name: "CSS", Icon: SiCss3 },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Vue.js", Icon: SiVuedotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "SASS", Icon: SiSass },
  { name: "Shadcn", Icon: SiShadcnui },
  { name: "MUI", Icon: SiMui },
  { name: "BEM", Icon: SiBem },
  { name: "Framer", Icon: SiFramer },
  { name: "Git", Icon: SiGit },
 ];
 const testimonials: { name: string; tell: string }[] = [
  {
   name: "Karan Shah",
   tell:
    "Expert in frontend technologies like nextJS , ReactJS. Highly recommended.",
  },
  {
   name: "Creffio Philip",
   tell:
    "Saad is great to work with! Amazing talent and quick turnaround! HIGHLY RECOMMENDED!",
  },
 ];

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
  <>
   <section>
    <div className="container container-padding grid place-items-center relative">
     <div className="w-full sm:max-w-5xl flex flex-col sm:flex-row gap-6 md:gap-8">
      <motion.div
       className={`flex-1 sm:max-w-[35.3%] pb-5 sm:pb-0 border-primary/20 h-fit static sm:sticky top-40 flex flex-col sm:flex-row aspect-[0.83/1] gap-6 md:gap-10 `}>
       <motion.div
        className="relative w-full h-full max-w-3/4 sm:max-w-full will-change-transform"
        initial={{
         opacity: 0,
         y: 20,
        }}
        whileInView={{
         opacity: 1,
         y: 0,
        }}
        viewport={{ once: true }}
        transition={{
         type: "tween",
         duration: 0.5,
        }}>
        <Image
         src={SaadImage}
         alt="Saad Karim Profile"
         fill
         objectFit="cover"
         objectPosition="center"
         className={`dark:grayscale-100 grayscale-0 modeChangeTransition`}
        />
       </motion.div>
       <motion.div
        className="origin-top will-change-transform w-full h-0.5 sm:h-full sm:w-0.5 bg-primary/10"
        initial={{ scaleY: 0 }}
        whileInView={{
         scaleY: 1,
        }}
        viewport={{ once: true }}
        transition={{
         type: "tween",
         duration: 0.5,
         delay: 0.5,
        }}
       />
      </motion.div>
      <div className="flex-1">
       <motion.p
        className="text-2xl md:text-3xl origin-left"
        initial={{
         scale: 0,
        }}
        animate={{
         scale: 1,
        }}
        transition={{
         type: "spring",
         stiffness: 300,
         damping: 15,
         delay: 0.9,
        }}>
        Hi,
        <motion.span
         className=" inline-block origin-bottom-left will-change-transform"
         animate={{
          rotate: [0, -10, 6, -10, 6, 0],
          transition: {
           type: "tween",
           delay: 0.6,
           duration: 2,
           ease: "linear",
           repeat: Infinity,
           repeatDelay: 0,
          },
         }}>
         <span className="rotate-y-180 block">👋</span>
        </motion.span>
       </motion.p>
       <br />
       <p className="">
        <TextReveal
         className="[&>span]:mb-5 [&>span]:last:mb-0 text-base md:text-lg max-w-xl"
         text={`I am Saad Karim.
          A freelance front-end developer with 5+ years of experience.
        I’ve helped companies like Mahindra Group and 360.one build fast, clean, and responsive websites.
        I work with HTML, CSS, JavaScript, React, Next.js, and Vue.js.
        Over the years, I’ve worked on landing pages, dashboards, web apps, and high-performance marketing sites.
        I focus on writing clean code, optimizing performance, and making sure everything looks and feels smooth across devices.
        Whether it's building from scratch or improving an existing Website — I am always up for it.`}></TextReveal>
       </p>
      </div>
     </div>
    </div>
   </section>
   <Section
    title="Skills"
    rightColClass="grid grid-cols-2 2sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5">
    {skills.map(({ name, Icon }, index) => (
     <motion.div
      key={index}
      className="flex flex-col gap-2 items-center justify-center bg-noChangeSecondary w-full 2sm:w-32 md:w-40 aspect-square shadow-lg shadow-noChangePrimary/5 group"
      initial
      whileHover="animate"
      animate="initial"
      whileTap="animate"
      transition={cardMotion.transition}
      variants={{
       initial: cardMotion.initial,
       animate: {
        ...cardMotion.animate,
        rotate: index % 2 === 0 ? 5 : -5, // Alternate rotation based on index
       },
      }}>
      <Icon className={`size-16 md:size-20 fill-(--motionContentColor)`} />
      <motion.p className="text-base md:text-lg text-(--motionContentColor)">
       {name}
      </motion.p>
     </motion.div>
    ))}
   </Section>
   <Section
    title="Tells"
    rightColClass="grid grid-cols-1 2sm:grid-cols-2 gap-5">
    {testimonials.map(({ name, tell }, index) => (
     <motion.div
      key={index}
      className="min-h-40 2sm:min-h-52 flex flex-col gap-2 shadow-lg shadow-noChangePrimary/5 group px-7 md:px-9 py-5 md:py-7"
      initial="initial"
      whileHover="animate"
      animate="initial"
      whileTap="animate"
      transition={cardMotion.transition}
      variants={{
       initial: cardMotion.initial,
       animate: {
        ...cardMotion.animate,
        rotate: index % 2 === 0 ? 2 : -2, // Alternate rotation based on index
       },
      }}>
      <p className="text-xl md:text-2xl text-(--motionContentColor)">{name}</p>
      <p className="text-base md:text-lg text-(--motionContentColor)/70">
       {tell}
      </p>
     </motion.div>
    ))}
   </Section>
   <Section title="" containerClass="!pt-0 !pb-16">
    <div className="flex justify-center items-center flex-col 2sm:flex-row gap-5">
     <Link href="/contact">
      <Button variant="link" size="sm">
       Contact Me
      </Button>
     </Link>
     <span className="text-base">or</span>
     <Link href="/projects">
      <Button variant="link" size="sm">
       Check My Projects
      </Button>
     </Link>
    </div>
   </Section>
  </>
 );
};

export default About;
