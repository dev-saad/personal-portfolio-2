"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";

interface Project {
 slug: string;
 image?: string;
 title?: string;
 summary?: string;
 builtWith?: string[];
 link?: string;
}

const ProjectCard = ({ project }: { project: Project }) => {
 const [showDetails, setShowDetails] = useState(false);
 const layerMotion = {
  initial: {
   x: "-120%",
   transition: {
    type: "tween",
    duration: 0.3,
    ease: "easeIn",
   },
  },
  animate: {
   x: 0,
   transition: {
    type: "tween",
    duration: 0.3,
    ease: "easeOut",
   },
  },
 };
 const imageMotion = {
  initial: {
   scale: 1,
   transition: {
    type: "tween",
    duration: 0.3,
    ease: "easeIn",
   },
  },
  animate: {
   scale: 0.95,
   transition: {
    type: "tween",
    duration: 0.3,
    ease: "easeOut",
   },
  },
 };
 return (
  <motion.li
   key={project.slug}
   className=" group aspect-video w-full py-0 border-0 ring-2 ring-primary/60 hover:ring-secondary !bg-secondary overflow-x-hidden relative block rounded-sm duration-300 transition-colors"
   initial="initial"
   animate={showDetails ? "animate" : "initial"}
   onMouseOver={() => setShowDetails(true)}
   onMouseOut={() => setShowDetails(false)}>
   {project.image && (
    <motion.div
     className="h-full w-full overflow-hidden rounded-sm"
     variants={imageMotion}>
     <Image
      src={project.image}
      alt={project.title || ""}
      fill
      className="object-cover object-center"
     />
    </motion.div>
   )}
   <motion.div
    className="absolute inset-[0px] bg-noChangePrimary/60"
    variants={{
     initial: {
      opacity: 0,
     },
     animate: {
      opacity: 1,
     },
    }}
   />
   <motion.div
    className="absolute left-0 top-0 h-full w-3/5 2sm:w-4/5 max-w-72 bg-noChangeSecondary backdrop-blur-lg p-3 sm:p-6 flex flex-col gap-2 rounded-sm"
    variants={layerMotion}>
    <h3 className="text-base md:text-lg text-noChangePrimary line-clamp-1 2sm:line-clamp-2">
     {project.title}
    </h3>
    <p className="text-xs md:text-sm text-noChangePrimary/70 line-clamp-2 lg:line-clamp-1 xl:line-clamp-2">
     {project.summary}
    </p>
    <div className="flex flex-col gap-1">
     <span className="whitespace-nowrap text-xs md:text-sm font-medium text-noChangePrimary hidden 2sm:block">
      Built With:{" "}
     </span>
     <span className="flex gap-1 flex-wrap">
      {project.builtWith?.map((skill) => (
       <Badge
        variant={"secondary"}
        key={skill}
        className="text-[8px] 2sm:text-[10px] lg:text-xs">
        {skill}
       </Badge>
      ))}
     </span>
    </div>
    <div className="mt-auto flex gap-2">
     <Link
      href={project.link ?? ""}
      className={cn(
       buttonVariants({ variant: "outline", size: "sm" }),
       "text-[10px] 2sm:text-xs px-2 2sm:px-3 bg-transparent"
      )}
      target="_blank">
      Visit
     </Link>
     <Link
      href={`/projects/${project.slug}`}
      className={cn(
       buttonVariants({ variant: "secondary", size: "sm" }),
       "text-[10px] 2sm:text-xs px-2 2sm:px-3"
      )}>
      Case Study
     </Link>
    </div>
   </motion.div>
  </motion.li>
 );
};

export default ProjectCard;
