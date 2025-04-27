import { ProjectMetadata } from "@/lib/projects";
import { Suspense } from "react";
import ProjectCard from "./ProjectCard";

export default function Projects({
 projects,
}: {
 projects: ProjectMetadata[];
}) {
 return (
  <ul className="grid grid-cols-1 gap-4 xl:gap-8 lg:grid-cols-2">
   {projects.map((project, index) => (
    <Suspense key={index} fallback={<p>Loading feed...</p>}>
     <ProjectCard project={project} />
    </Suspense>
   ))}
  </ul>
 );
}
