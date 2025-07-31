"use client";

import AboutSection from "@/components/about/AboutSection";
import MotionCard from "@/components/about/MotionCard";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
 IconType,
 SiBem,
 SiBrave,
 SiCss3,
 SiDrizzle,
 SiFigma,
 SiFramer,
 SiGit,
 SiGithub,
 SiHtml5,
 SiJavascript,
 SiMui,
 SiNextdotjs,
 SiPostman,
 SiReact,
 SiReactquery,
 SiReactrouter,
 SiRedux,
 SiSass,
 SiShadcnui,
 SiSlack,
 SiSupabase,
 SiTailwindcss,
 SiTypescript,
 SiVuedotjs,
 SiWordpress,
} from "@icons-pack/react-simple-icons";
import Image from "next/image";
import Link from "next/link";

const About = () => {
 const testimonials: { name: string; tell: string }[] = [
  {
   name: "Karan Shah",
   tell:
    "I had the pleasure of working with Saad on a complex front-end project using React and Next.js. He quickly understood our requirements and translated them into clean, efficient code. His attention to detail, timely communication, and proactive attitude made the collaboration seamless. Saad consistently delivered high-quality work ahead of deadlines and brought valuable suggestions to the table. I highly recommend him for any modern web development project.",
  },
  {
   name: "Creffio Philip",
   tell:
    "Saad is great to work with! Amazing talent and quick turnaround! HIGHLY RECOMMENDED!",
  },
 ];

 const SiZustand = "/brand-icons/zustand.svg";

 const skills: { name: string; Icon: IconType | string; color?: string }[] = [
  { name: "Wordpress", Icon: SiWordpress },
  { name: "HTML", Icon: SiHtml5 },
  { name: "CSS", Icon: SiCss3 },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Vue.js", Icon: SiVuedotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Redux", Icon: SiRedux },
  { name: "React Query", Icon: SiReactquery },
  { name: "React Router", Icon: SiReactrouter },
  { name: "Zustand", Icon: SiZustand },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "SASS", Icon: SiSass },
  { name: "Shadcn", Icon: SiShadcnui },
  { name: "MUI", Icon: SiMui },
  { name: "BEM", Icon: SiBem },
  { name: "Framer", Icon: SiFramer },
  { name: "Supabase", Icon: SiSupabase },
  { name: "Git", Icon: SiGit },
  { name: "Drizzle", Icon: SiDrizzle },
 ];

 const tools: { name: string; Icon: IconType | string }[] = [
  {
   name: "Vs Code",
   Icon: "/brand-icons/vscode.svg",
  },
  {
   name: "Figma",
   Icon: SiFigma,
  },
  {
   name: "Brave",
   Icon: SiBrave,
  },
  {
   name: "Slack",
   Icon: SiSlack,
  },
  {
   name: "Github",
   Icon: SiGithub,
  },
  {
   name: "Postman",
   Icon: SiPostman,
  },
 ];
 return (
  <>
   <AboutSection />
   <Section
    title="Skills"
    rightColClass="grid grid-cols-2 2sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5 md:gap-8">
    {skills.map(({ name, Icon, color }, index) => (
     <MotionCard
      key={index}
      index={index}
      className="items-center justify-center w-full aspect-square">
      {typeof Icon === "string" ? (
       <div className="relative size-16 md:size-20 fill-(--motionContentColor)">
        <Image
         src={Icon}
         alt="Saad Karim Profile"
         fill
         objectFit="cover"
         objectPosition="center"
         className={`grayscale-0 modeChangeTransition`}
         priority
        />
       </div>
      ) : (
       <Icon
        className={cn(
         `size-16 md:size-20`,
         !color && "fill-(--motionContentColor)"
        )}
        color={color}
       />
      )}
      <p className="text-base md:text-lg text-(--motionContentColor)">{name}</p>
     </MotionCard>
    ))}
   </Section>
   <Section
    title="Tools"
    rightColClass="grid grid-cols-2 2sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5 md:gap-8">
    {tools.map(({ name, Icon }, index) => (
     <MotionCard
      key={index}
      index={index}
      className="items-center justify-center w-full aspect-square">
      {typeof Icon === "string" ? (
       <div className="relative size-16 md:size-20 fill-(--motionContentColor)">
        <Image
         src={Icon}
         alt="Saad Karim Profile"
         fill
         objectFit="cover"
         objectPosition="center"
         className={`grayscale-0 modeChangeTransition`}
         priority
        />
       </div>
      ) : (
       <Icon className={`size-16 md:size-20 fill-(--motionContentColor)`} />
      )}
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
      <p
       className="text-base md:text-lg text-(--motionContentColor)/70 line-clamp-4"
       title={tell}>
       {tell}
      </p>
     </MotionCard>
    ))}
   </Section>
   <Section title="" containerClass="!pt-0 !pb-16" useAmount={0.5}>
    <div className="flex justify-center items-center flex-col 2sm:flex-row gap-5">
     <Link href="/contact">
      <Button variant="link" size="lg">
       Contact Me
      </Button>
     </Link>
     <span className="text-base">or</span>
     <Link href="/projects">
      <Button variant="link" size="lg">
       Check My Projects
      </Button>
     </Link>
    </div>
   </Section>
  </>
 );
};

export default About;
