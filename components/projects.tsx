"use client";

import Image from "next/image";
import Link from "next/link";

import { ProjectMetadata } from "@/lib/projects";
import { motion } from "motion/react";
import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";

export default function Projects({
 projects,
}: {
 projects: ProjectMetadata[];
}) {
 return (
  <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2">
   {projects.map((project) => (
    <motion.li
     key={project.slug}
     className="group"
     whileHover={{
      y: -6,
     }}
     transition={{
      type: "tween",
      duration: 0.3,
     }}>
     <Link
      href={`/projects/${project.slug}`}
      className="aspect-video w-full py-0 border-0 ring-2 ring-noChangePrimary/60 group-hover:ring-secondary !bg-secondary overflow-x-hidden relative block">
      {project.image && (
       <div className="h-full w-full overflow-hidden group-hover:scale-95 duration-500">
        <Image
         src={project.image}
         alt={project.title || ""}
         fill
         className="object-cover object-top"
        />
       </div>
      )}
      <div className="absolute inset-[0px] bg-noChangePrimary/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute left-0 top-0 h-full w-1/2 bg-noChangeSecondary/80 backdrop-blur-lg p-6 flex flex-col gap-2 -translate-x-full group-hover:translate-x-0 duration-500 ease-in-out">
       <h3 className="text-lg text-noChangePrimary line-clamp-2">
        {project.title}
       </h3>
       <p className="text-sm text-noChangePrimary/70 line-clamp-2">
        {project.summary}
       </p>
       <div className="flex flex-col gap-1">
        <span className="whitespace-nowrap text-sm font-medium">
         Built With:{" "}
        </span>
        <span className="flex gap-1 flex-wrap">
         {project.builtWith?.map((skill) => (
          <Badge variant={"secondary"} key={skill} className="text">
           {skill}
          </Badge>
         ))}
        </span>
       </div>
       <div className="mt-auto flex gap-2">
        <Link
         href="/"
         className={buttonVariants({ variant: "outline", size: "sm" })}>
         Visit
        </Link>
        <Link
         href={`/projects/${project.slug}`}
         className={buttonVariants({ variant: "secondary", size: "sm" })}>
         Case Study
        </Link>
       </div>
      </div>
     </Link>
    </motion.li>
   ))}
  </ul>
 );
}
