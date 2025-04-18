"use client";

import Loading from "@/components/loading";
import Section from "@/components/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
 Carousel,
 CarouselContent,
 CarouselItem,
 type CarouselApi,
} from "@/components/ui/carousel";
import { useMediaQuery } from "@react-hook/media-query";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { LinkIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Projects = () => {
 const [api, setApi] = useState<CarouselApi>();
 const [current, setCurrent] = useState(0);
 useEffect(() => {
  if (!api) {
   return;
  }

  api.on("select", () => {
   setCurrent(api.selectedScrollSnap());
  });
 }, [api]);

 const projects = [
  {
   title: "360 One",
   image: "/projects-pictures/360one-banner.png",
   techs: ["HTML", "CSS", "JavaScript", "Swiper JS"],
   siteLink: "https://360.one/",
  },
  {
   title: "Mahindra Accelo",
   image: "/projects-pictures/mahindra-accelo-banner.png",
   techs: ["HTML", "CSS", "JavaScript"],
   siteLink: "https://mahindraaccelo.com/",
  },
  {
   title: "Export Planets",
   image: "/projects-pictures/export-planets-banner.png",
   techs: ["HTML", "CSS", "JavaScript", "Swiper JS"],
   siteLink: "https://export-planets-d1efe.web.app/aboutUs.html",
  },
  {
   title: "Good Lawyer",
   image: "/projects-pictures/good-lawyer-banner.png",
   techs: ["Next.js", "Tailwind CSS", "TypeScript", "Headless UI"],
   siteLink: "https://good-lawyers.vercel.app/",
  },
 ];

 const isScreenSm = useMediaQuery("(width >= 40rem)");

 return (
  <Section
   title="Projects"
   sectionClass="my-auto"
   containerClass="!py-0"
   rightColClass="max-w-full"
   contentWrapperClass="max-w-full">
   <div className="w-full overflow-x-hidden flex flex-col">
    <Carousel
     opts={{
      align: "start",
      loop: true,
      active: true,
     }}
     plugins={[
      Autoplay({
       delay: 5000,
       stopOnInteraction: true,
      }),
     ]}
     className="2sm:w-[150%] md:w-[130%] xl:w-full"
     setApi={setApi}>
     <CarouselContent className="mx-1.5 sm:mx-2 py-2">
      {projects.map(({ image, title, techs, siteLink }, index) => (
       <CarouselItem key={index} className="2sm:basis-1/2 pl-0">
        <motion.div
         className={`w-full h-full relative duration-300 aspect-video`}
         transition={{
          type: "tween",
          duration: 0.3,
          ease: ["backIn", "backOut", "backInOut"],
         }}
         initial={{ scale: 0.95, rotate: Math.random() < 0.5 ? -3 : 3 }}
         animate={{
          scale: current === index ? 1 : 0.9,
          rotate: current === index ? 0 : Math.random() < 0.5 ? -3 : 3,
          boxShadow:
           current === index
            ? isScreenSm
              ? "0 0 0 0.5rem var(--primary)"
              : "0 0 0 0.3rem var(--primary)"
            : "none",
          transition: {
           boxShadow: {
            type: "tween",
            duration: 0.3,
            delay: 0.1,
            ease: ["circIn", "circOut", "circInOut"],
           },
          },
         }}
         whileTap={{
          scale: 0.95,
          transition: {
           type: "spring",
           stiffness: 500,
           damping: 50,
           duration: 0.1,
          },
         }}>
         <Image
          src={image}
          alt={title}
          fill
          objectFit="cover"
          objectPosition="top"
          className="select-none"
          loader={Loading}
         />
         <div className="absolute inset-0 flex flex-col gap-2 items-center justify-center bg-noChangePrimary/70 text-white p-4 opacity-0 scale-105 hover:scale-100 hover:opacity-100 transition duration-300 ease-in-out origin-center">
          <h4 className="text-lg text-noChangeSecondary">{title}</h4>
          <Link href={siteLink ? siteLink : ""} target="_blank">
           <Button
            variant="secondary"
            size="icon"
            className="cursor-pointer group hover:bg-noChangeSecondary hover:scale-110 ring-secondary hover:ring-2">
            <LinkIcon className="group-hover:stroke-noChangePrimary" />
           </Button>
          </Link>
          <div className="max-w-2xs flex justify-center flex-wrap">
           {techs?.map((tech, index) => (
            <Badge
             variant="secondary"
             key={index}
             className="mr-2 mt-2 ring ring-noChangeSecondary/50">
             {tech}
            </Badge>
           ))}
          </div>
         </div>
        </motion.div>
       </CarouselItem>
      ))}
     </CarouselContent>
    </Carousel>
    <div className="flex items-center mt-10">
     <p className="text-base md:text-lg">
      Want an awesome website for your business too?:
      <Link href="/contact" className="inline-block">
       <Button variant="link" size="sm">
        Yes
       </Button>
      </Link>
     </p>
    </div>
   </div>
  </Section>
 );
};

export default Projects;

// <section className="my-auto">
//  <div className="container flex items-center">
//   <div className="w-full max-w-7xl flex gap-3 justify-between">
//    <h2 className="section-title modeChangeTransition">Projects</h2>
//    <div className="flex-1 max-w-5xl">
//     <div className="w-[141%] overflow-x-hidden">
//      <Carousel
//       opts={{
//        align: "start",
//        loop: true,
//        active: true,
//       }}
//       plugins={[
//        Autoplay({
//         delay: 3000,
//         stopOnMouseEnter: true,
//         stopOnInteraction: false,
//        }),
//       ]}
//       className="w-[110%]"
//       setApi={setApi}>
//       <CarouselContent className="ml-1.5 py-4">
//        {projects.map(({ image, title, techs, siteLink }, index) => (
//         <CarouselItem key={index} className="basis-1/2 pl-0">
//          <AspectRatio
//           ratio={16 / 9}
//           className={`w-full h-full relative duration-300 ${
//            current === index
//             ? "scale-100 ring-5 ring-primary/90"
//             : "scale-x-95 scale-y-90"
//           }`}>
//           <Image
//            src={image}
//            alt={title}
//            fill
//            objectFit="cover"
//            objectPosition="top"
//            className="select-none"
//           />
//           <div className="absolute inset-0 flex flex-col gap-5 items-center justify-center bg-noChangePrimary/50 text-white p-4 opacity-0 hover:opacity-100 transition-opacity duration-300 ease-in-out">
//            <Link href={siteLink ? siteLink : ""} target="_blank">
//             <Button
//              variant="secondary"
//              size="icon"
//              className="cursor-pointer hover:bg-noChangePrimary hover:scale-110">
//              <LinkIcon />
//             </Button>
//            </Link>
//            <div className="max-w-2xs flex justify-center flex-wrap">
//             {techs?.map((tech, index) => (
//              <Badge variant="secondary" key={index} className="mr-2 mt-2">
//               {tech}
//              </Badge>
//             ))}
//            </div>
//           </div>
//          </AspectRatio>
//         </CarouselItem>
//        ))}
//       </CarouselContent>
//      </Carousel>
//     </div>
//    </div>
//   </div>
//  </div>
// </section>
