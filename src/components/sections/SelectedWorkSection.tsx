import DirectionalButton from "@/components/motion/DirectionalButton";
import MagneticButton from "@/components/motion/MagneticButton";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { getAllProjects, getFeaturedProjects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function SelectedWorkSection() {
  const featured = getFeaturedProjects();

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="scroll-mt-24 border-b border-border py-24 sm:py-32"
    >
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="min-w-0 max-w-2xl flex-1">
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

          <MagneticButton strength={0.16} className="shrink-0 self-start md:self-auto">
            <DirectionalButton
              href="/work"
              label={`View all ${getAllProjects().length} projects`}
              variant="outline"
              size="md"
              className="bg-surface"
            />
          </MagneticButton>
        </div>

        <div className="focus-grid mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              priority={index < 2}
              wide={index === 0 && featured.length % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
