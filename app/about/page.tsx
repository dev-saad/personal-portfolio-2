"use client";

import AboutSection from "@/components/Contact/AboutSection";
import MotionCard from "@/components/Contact/MotionCard";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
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
import Link from "next/link";

const About = () => {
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
 return (
  <>
   <AboutSection />
   <Section
    title="Skills"
    rightColClass="grid grid-cols-2 2sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5">
    {skills.map(({ name, Icon }, index) => (
     <MotionCard
      key={index}
      index={index}
      className="items-center justify-center w-full 2sm:w-32 md:w-40 aspect-square">
      <Icon className={`size-16 md:size-20 fill-(--motionContentColor)`} />
      <p className="text-base md:text-lg text-(--motionContentColor)">{name}</p>
     </MotionCard>
    ))}
   </Section>
   <Section
    title="Tells"
    rightColClass="grid grid-cols-1 2sm:grid-cols-2 gap-5"
    useAmount={0.5}>
    {testimonials.map(({ name, tell }, index) => (
     <MotionCard
      key={index}
      index={index}
      className="min-h-40 2sm:min-h-52 px-7 md:px-9 py-5 md:py-7">
      <p className="text-xl md:text-2xl text-(--motionContentColor)">{name}</p>
      <p className="text-base md:text-lg text-(--motionContentColor)/70">
       {tell}
      </p>
     </MotionCard>
    ))}
   </Section>
   <Section title="" containerClass="!pt-0 !pb-16" useAmount={0.5}>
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
