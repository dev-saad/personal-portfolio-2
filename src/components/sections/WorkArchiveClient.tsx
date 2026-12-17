"use client";

import { PROJECT_CATEGORIES } from "@/data/projects";
import type { Project, ProjectCategory } from "@/data/schema";
import { SPRING_PILL } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ProjectCard from "./ProjectCard";

export default function WorkArchiveClient({
  projects,
}: {
  projects: Project[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Filter & View Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "relative min-h-10 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                  active ? "text-accent-ink" : "text-ink-muted hover:text-ink"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={SPRING_PILL}
                    className="absolute inset-0 -z-10 rounded-full bg-accent-bright"
                  />
                ) : null}
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tabular-nums text-ink-muted">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </span>

          <div
            role="group"
            aria-label="Toggle layout view"
            className="inline-flex rounded-full border border-border bg-surface p-1"
          >
            <button
              type="button"
              aria-pressed={viewMode === "grid"}
              aria-label="Grid view"
              onClick={() => setViewMode("grid")}
              className={cn(
                "inline-flex size-8 items-center justify-center rounded-full transition-colors",
                viewMode === "grid"
                  ? "bg-surface-contrast text-ink-on-contrast"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              <LayoutGrid className="size-4" />
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "index"}
              aria-label="Index list view"
              onClick={() => setViewMode("index")}
              className={cn(
                "inline-flex size-8 items-center justify-center rounded-full transition-colors",
                viewMode === "index"
                  ? "bg-surface-contrast text-ink-on-contrast"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              <List className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {viewMode === "grid" ? (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              priority={idx < 2}
            />
          ))}
        </div>
      ) : (
        <ol className="mt-6 divide-y divide-border border-b border-border">
          {filtered.map((project, idx) => (
            <li key={project.slug}>
              <Link
                href={`/work/${project.slug}`}
                className="group grid grid-cols-1 gap-3 py-6 transition-colors hover:bg-surface/60 sm:grid-cols-12 sm:items-center sm:px-3"
              >
                <span className="font-mono text-xs tabular-nums text-accent sm:col-span-1">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="sm:col-span-4">
                  <h2 className="font-display text-xl font-bold text-ink group-hover:text-accent">
                    {project.title}
                  </h2>
                  <p className="text-xs text-ink-muted">{project.subtitle}</p>
                </div>
                <span className="font-mono text-xs text-ink-muted sm:col-span-3">
                  {project.builtWith.slice(0, 3).join(" · ")}
                </span>
                <span className="font-mono text-xs text-ink-muted sm:col-span-2">
                  {project.category}
                </span>
                <div className="flex items-center justify-between sm:col-span-2 sm:justify-end sm:gap-4">
                  <span className="font-mono text-xs tabular-nums text-ink-muted">
                    {project.year}
                  </span>
                  <ArrowUpRight className="size-4 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
