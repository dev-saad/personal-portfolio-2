"use client";

import RevealFrame from "@/components/motion/RevealFrame";
import type { Project } from "@/data/schema";
import { cn } from "@/lib/utils";
import { useSceneStore } from "@/store/use-scene-store";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  project: Project;
  index: number;
  priority?: boolean;
}

export default function ProjectCard({
  project,
  index,
  priority = false,
}: ProjectCardProps) {
  const numLabel = String(index + 1).padStart(2, "0");

  return (
    <RevealFrame delay={(index % 2) * 0.08}>
      <article
        onPointerEnter={() => {
          useSceneStore.getState().setCursor("View", "pill");
          useSceneStore.getState().setActiveProjectAccent(project.accentOklch);
        }}
        onPointerLeave={() => {
          useSceneStore.getState().setCursor(null, "default");
          useSceneStore.getState().setActiveProjectAccent(null);
        }}
        className="group relative flex flex-col"
      >
        <Link
          href={`/work/${project.slug}`}
          className="block overflow-hidden rounded-2xl border border-border bg-surface focus-visible:outline-2"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={project.image}
              alt={`${project.title} — ${project.subtitle}`}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        </Link>

        <div className="mt-4 flex items-start justify-between gap-4 border-b border-border pb-5">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              <span className="tabular-nums text-accent">{numLabel}</span>
              <span>·</span>
              <span>{project.category}</span>
              <span>·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <Link href={`/work/${project.slug}`} className="mt-1.5 block">
              <h3 className="font-display text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent">
                {project.title}
              </h3>
            </Link>
            <p className="mt-1.5 line-clamp-2 max-w-lg text-sm leading-relaxed text-ink-muted">
              {project.summary}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.builtWith.map((tech) => (
                <span
                  key={tech}
                  className={cn(
                    "rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                  )}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 pt-1">
            <Link
              href={`/work/${project.slug}`}
              aria-label={`Read ${project.title} case study`}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-ink hover:bg-surface-contrast hover:text-ink-on-contrast"
            >
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </article>
    </RevealFrame>
  );
}
