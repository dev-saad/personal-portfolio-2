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

  // Add more skills here as needed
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
 return (
  <>
   <section>
    <div className="container container-padding grid place-items-center relative">
     <div className="w-full max-w-5xl flex gap-8">
      <div className="flex-1 max-w-[35.3%] border-r-2 pr-12 border-primary/30 h-fit sticky top-40">
       <Image
        src={SaadImage}
        alt="Saad Karim Profile"
        className="dark:grayscale-100 grayscale-0 modeChangeTransition"
       />
      </div>
      <div className="flex-1">
       <p className="text-3xl modeChangeTransition">Hi,</p>
       <br />
       <p className="text-lg modeChangeTransition">
        I am Saad Karim.
        <br />
        <br />
        A freelance front-end developer with 5+ years of experience.
        <br />
        <br />
        I’ve helped companies like Mahindra Group and 360.one build fast, clean,
        and responsive websites.
        <br />
        <br />
        I work with HTML, CSS, JavaScript, React, Next.js, and Vue.js.
        <br />
        <br />
        Over the years, I’ve worked on landing pages, dashboards, web apps, and
        high-performance marketing sites.
        <br />
        <br />I focus on writing clean code, optimizing performance, and making
        sure everything looks and feels smooth across devices.
        <br />
        <br />
        Whether it&apos;s building from scratch or improving an existing
        product—I like solving real problems with solid front-end work.
       </p>
      </div>
     </div>
    </div>
   </section>
   <section className="relative">
    <div className="container container-padding relative">
     <div className="w-full max-w-7xl flex gap-3 justify-between">
      <h2 className="section-title modeChangeTransition">Skills</h2>
      <div className="w-full max-w-5xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 ">
       {skills.map(({ name, Icon }, index) => (
        <div
         key={index}
         className="flex flex-col gap-2 items-center justify-center bg-noChangeSecondary w-40 aspect-square shadow-lg shadow-noChangePrimary/5 group hover:bg-noChangePrimary duration-300 ease-in-out">
         <Icon
          size={82}
          className="fill-noChangePrimary group-hover:fill-noChangeSecondary duration-300 ease-in-out"
         />
         <p className="uppercase text-lg text-noChangePrimary group-hover:text-noChangeSecondary duration-300 ease-in-out">
          {name}
         </p>
        </div>
       ))}
      </div>
     </div>
    </div>
   </section>
   <section className="">
    <div className="container container-padding">
     <div className="w-full max-w-7xl flex gap-3 justify-between">
      <h2 className="section-title modeChangeTransition">Tells</h2>
      <div className="w-full max-w-5xl grid grid-cols-2 gap-5 ">
       {testimonials.map(({ name, tell }, index) => (
        <div
         key={index}
         className="min-h-52 flex flex-col gap-2 bg-noChangeSecondary shadow-lg shadow-noChangePrimary/5 group hover:bg-noChangePrimary duration-300 ease-in-out px-9 py-7">
         <p className="text-2xl text-noChangePrimary group-hover:text-noChangeSecondary duration-300 ease-in-out">
          {name}
         </p>
         <p className="text-lg text-noChangePrimary/70 group-hover:text-noChangeSecondary/70 duration-300 ease-in-out">
          {tell}
         </p>
        </div>
       ))}
      </div>
     </div>
    </div>
   </section>
   <section>
    <div className="container flex justify-center items-center gap-5 pb-24">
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
   </section>
  </>
 );
};

export default About;
