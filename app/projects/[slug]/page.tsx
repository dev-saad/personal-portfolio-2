import Image from "next/image";
import Link from "next/link";

import MDXContent from "@/components/mdx-content";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { formatDate } from "@/lib/utils";
import { ArrowLeftIcon } from "lucide-react";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
 const projects = await getProjects();
 const slugs = projects.map((project) => ({ slug: project.slug }));

 return slugs;
}

type Params = Promise<{ slug: string }>;

export default async function Project({ params }: { params: Params }) {
 const { slug } = await params;
 const project = await getProjectBySlug(slug);

 if (!project) {
  notFound();
 }

 const { metadata, content } = project;
 const { title, image, author, publishedAt, link, builtWith } = metadata;

 return (
  <Section
   Button={
    <Link
     href="/projects"
     className=" inline-flex items-center gap-1 text-sm font-light text-muted-foreground transition-colors hover:text-foreground py-1.5 px-2 hover:bg-primary/5 rounded-sm duration-300 group">
     <ArrowLeftIcon className="h-5 w-5 duration-300 origin-right group-hover:scale-x-125" />
     <span>Back to projects</span>
    </Link>
   }>
   {image && (
    <div className="relative mb-6 w-full aspect-video overflow-hidden rounded-lg">
     <Image
      src={image}
      alt={title || ""}
      className="object-cover object-top"
      fill
     />
    </div>
   )}

   <header>
    <h1 className="title">{title}</h1>
    <p className="text-xs mt-1">
     Built with:{" "}
     {builtWith?.map((skill, index) => (
      <span key={skill} className="underline underline-offset-4">
       {skill}
       {index !== builtWith.length - 1 ? "," : ""}{" "}
      </span>
     ))}
    </p>
    <p className="mt-3 text-xs text-muted-foreground">
     {author} / {formatDate(publishedAt ?? "")}
    </p>
   </header>

   <main className="prose mt-16 dark:prose-invert">
    <MDXContent source={content} />
   </main>

   <footer className="flex justify-center items-center py-20">
    <Link className="" href={link ?? ""} target="_blank">
     <Button variant="link" size="lg">
      Visit
     </Button>
    </Link>
   </footer>
  </Section>
 );
}
