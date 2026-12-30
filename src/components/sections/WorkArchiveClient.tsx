"use client";

import HairlineRule from "@/components/motion/HairlineRule";
import { PROJECT_CATEGORIES } from "@/data/projects";
import type { Project, ProjectCategory } from "@/data/schema";
import { DURATION, EASE, SPRING_PILL } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useSceneStore } from "@/store/use-scene-store";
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
          className="-mx-1 flex max-w-full items-center gap-1.5 overflow-x-auto px-1 [scrollbar-width:none] sm:flex-wrap"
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
                  "relative z-10 min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm",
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
                "relative z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors",
                viewMode === "grid"
                  ? "text-ink-on-contrast"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              {viewMode === "grid" ? (
                <motion.span
                  layoutId="work-view-pill"
                  transition={SPRING_PILL}
                  className="absolute inset-0 -z-10 rounded-full bg-surface-contrast"
                />
              ) : null}
              <LayoutGrid className="size-4" />
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "index"}
              aria-label="Index list view"
              onClick={() => setViewMode("index")}
              className={cn(
                "relative z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors",
                viewMode === "index"
                  ? "text-ink-on-contrast"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              {viewMode === "index" ? (
                <motion.span
                  layoutId="work-view-pill"
                  transition={SPRING_PILL}
                  className="absolute inset-0 -z-10 rounded-full bg-surface-contrast"
                />
              ) : null}
              <List className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {viewMode === "grid" ? (
        <motion.div
          key={`grid-${selectedCategory}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.hover, ease: EASE.editorial }}
          className="focus-grid mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2"
        >
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              priority={idx < 2}
              wide={idx === 0 && filtered.length % 2 === 1}
            />
          ))}
        </motion.div>
      ) : (
        <motion.ol
          key={`index-${selectedCategory}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.hover, ease: EASE.editorial }}
          className="focus-list mt-6 border-b border-border"
        >
          {filtered.map((project, idx) => (
            <li
              key={project.slug}
              onPointerEnter={() => {
                useSceneStore
                  .getState()
                  .setCursor("Read", "preview", project.image, project.title);
              }}
              onPointerLeave={() => {
                useSceneStore.getState().setCursor(null, "default");
              }}
            >
              {idx > 0 ? <HairlineRule delay={idx * 0.03} /> : null}
              <Link
                href={`/work/${project.slug}`}
                className="group grid grid-cols-1 gap-3 border-l-2 border-transparent py-6 pl-3 transition-colors hover:border-accent-bright hover:bg-surface/60 sm:grid-cols-12 sm:items-center sm:pr-3"
              >
                <span className="font-mono text-xs tabular-nums text-accent sm:col-span-1">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="sm:col-span-4">
                  <h2 className="font-display text-xl font-bold text-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2.5 group-hover:text-accent">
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
                  <span className="inline-flex size-9 items-center justify-center rounded-full border border-border text-ink transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-surface-contrast group-hover:bg-surface-contrast group-hover:text-ink-on-contrast">
                    <ArrowUpRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </motion.ol>
      )}
    </div>
  );
}
