"use client";

import { useMediaQuery } from "@react-hook/media-query";
import Autoplay from "embla-carousel-autoplay";
import { LinkIcon } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Loading from "./loading";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
 Carousel,
 CarouselApi,
 CarouselContent,
 CarouselItem,
} from "./ui/carousel";

const ProjectsCarousel = () => {
 const isScreenSm = useMediaQuery("(width >= 40rem)");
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
 return (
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
       initial={{
        scale: current === index ? 1 : 0.9,
        rotate: current === index ? 0 : index % 2 === 0 ? 5 : -5, // Alternate rotation based on index
       }}
       animate={{
        scale: current === index ? 1 : 0.9,
        rotate: current === index ? 0 : index % 2 === 0 ? 5 : -5,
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
 );
};

export default ProjectsCarousel;
