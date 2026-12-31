"use client";

import RevealFrame from "@/components/motion/RevealFrame";
import type { Project } from "@/data/schema";
import { cn } from "@/lib/utils";
import { useSceneStore } from "@/store/use-scene-store";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ProjectScreen from "./ProjectScreen";

interface ProjectCardProps {
  project: Project;
  index: number;
  priority?: boolean;
  /** Full-row layout for the lead project. */
  wide?: boolean;
}

export default function ProjectCard({
  project,
  index,
  priority = false,
  wide = false,
}: ProjectCardProps) {
  const href = `/work/${project.slug}`;

  return (
    <RevealFrame delay={(index % 2) * 0.08} className={wide ? "md:col-span-2" : undefined}>
      <article
        onPointerEnter={() => {
          useSceneStore.getState().setActiveProjectAccent(project.accentOklch);
        }}
        onPointerLeave={() => {
          useSceneStore.getState().setActiveProjectAccent(null);
        }}
        className={cn("group flex h-full flex-col", wide && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10")}
      >
        <Link href={href} tabIndex={-1} aria-hidden="true" className={cn("core-glow block", wide && "lg:col-span-7")}>
          <ProjectScreen
            project={project}
            priority={priority}
            sizes={wide ? "(max-width: 1024px) 100vw, 760px" : "(max-width: 768px) 100vw, 640px"}
          />
        </Link>

        <div className={cn("mt-5 flex flex-1 flex-col border-b border-border pb-5", wide && "lg:col-span-5 lg:mt-0 lg:flex-none lg:border-b-0 lg:pb-0")}>
          <div className="flex flex-wrap items-center gap-x-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            <span className="tabular-nums text-accent">{String(index + 1).padStart(2, "0")}</span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
          <h3 className={cn("mt-2 font-display text-2xl font-bold tracking-tight text-ink transition-colors duration-200 group-hover:text-accent-bright-text", wide && "lg:text-4xl")}>
            <Link href={href}>{project.title}</Link>
          </h3>
          <p className={cn("mt-2 line-clamp-3 max-w-lg text-sm leading-relaxed text-ink-muted", wide && "lg:line-clamp-none lg:text-base")}>
            {project.summary}
          </p>
          <ul aria-label="Highlights" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {project.metrics.slice(0, wide ? 3 : 2).map((metric) => (
              <li key={metric.label} className="border-l-2 border-accent-bright pl-2.5">
                <span className="block font-display text-sm font-bold text-ink">{metric.value}</span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">{metric.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-mono text-[11px] text-ink-muted">{project.builtWith.join(" · ")}</p>
          <div className={cn("mt-auto flex flex-wrap items-center gap-x-6 pt-4", wide && "lg:mt-6 lg:pt-0")}>
            <Link href={href} data-cursor="study" aria-label={`Read ${project.title} case study`} className="cta-study inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-bright-text">
              Open case study
              <span aria-hidden="true" className="cta-bars"><i /><i /><i /></span>
            </Link>
            {project.liveUrl ? (
              <a href={project.liveUrl} data-cursor="live" target="_blank" rel="noopener noreferrer" className="cta-live inline-flex min-h-11 items-center gap-2 text-sm text-ink-muted hover:text-ink">
                <span aria-hidden="true" className="cta-dot" />
                Live site
                <ArrowUpRight aria-hidden="true" className="cta-launch size-4" />
                <span className="sr-only"> for {project.title}</span>
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </RevealFrame>
  );
}
