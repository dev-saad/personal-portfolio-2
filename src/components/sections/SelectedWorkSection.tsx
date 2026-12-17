import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { getFeaturedProjects } from "@/data/projects";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProjectCard from "./ProjectCard";

export default function SelectedWorkSection() {
  const featured = getFeaturedProjects();

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="scroll-mt-24 border-b border-border py-20 sm:py-28"
    >
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SplitTextReveal as="h2" className="display-h2 font-bold text-ink">
              <span id="selected-work-heading">
                Real products built for real clients.
              </span>
            </SplitTextReveal>
            <p className="mt-3 text-base text-ink-muted sm:text-lg">
              Selected enterprise builds, React &amp; Next.js applications, and
              brand websites. Open any project for the full technical breakdown.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 font-sans text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-surface-contrast hover:text-ink-on-contrast"
          >
            <span>View all 7 projects</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              priority={index < 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
