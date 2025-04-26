"use client";

import { ProjectMetadata } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function Projects({
 projects,
}: {
 projects: ProjectMetadata[];
}) {
 return (
  <ul className="grid grid-cols-1 gap-4 xl:gap-8 lg:grid-cols-2">
   {projects.map((project, index) => (
    <ProjectCard project={project} key={index} />
   ))}
  </ul>
 );
}
