import CaseStudyStory from "@/components/arc/CaseStudyStory";
import DirectionalButton from "@/components/motion/DirectionalButton";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import HairlineRule from "@/components/motion/HairlineRule";
import MagneticButton from "@/components/motion/MagneticButton";
import ParallaxMedia from "@/components/motion/ParallaxMedia";
import ParallaxTiltCard from "@/components/motion/ParallaxTiltCard";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import ContactCtaSection from "@/components/sections/ContactCtaSection";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { getAllProjects, getNextProject, getProjectBySlug } from "@/data/projects";
import { PARALLAX } from "@/lib/motion";
import { buildProjectJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title}: ${project.subtitle}`,
    description: project.summary,
    alternates: {
      canonical: `${PORTFOLIO_DATA.siteUrl}/work/${project.slug}`,
    },
    openGraph: {
      type: "article",
      url: `${PORTFOLIO_DATA.siteUrl}/work/${project.slug}`,
      siteName: PORTFOLIO_DATA.name,
      title: `${project.title} — ${PORTFOLIO_DATA.name}`,
      description: project.summary,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(slug);
  const projectJsonLd = buildProjectJsonLd(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />

      <article className="pb-16 pt-28 sm:pt-36">
        <div className="container-editorial">
          {/* Back Navigation */}
          <Link
            href="/work"
            className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink transition-colors duration-200 hover:border-ink"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-0.5" />
            <span>All Projects</span>
          </Link>

          {/* Header */}
          <header className="mt-8 grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] text-accent">
                <span>{project.category}</span>
                <span>·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>
              <SplitTextReveal
                as="h1"
                triggerOnMount
                className="mt-3 display-hero font-bold text-ink"
              >
                <span>{project.title}</span>
              </SplitTextReveal>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              {project.liveUrl ? (
                <MagneticButton strength={0.2}>
                  <DirectionalButton
                    href={project.liveUrl}
                    external
                    label="Visit Live Website"
                    variant="contrast"
                    size="lg"
                  />
                </MagneticButton>
              ) : null}
            </div>
          </header>

          {/* Results first */}
          <section aria-label="Results" className="mb-8">
            <RevealGroup className="grid grid-cols-3 gap-2 sm:gap-3">
              {project.metrics.map((m) => (
                <RevealItem key={m.label} className="flex flex-col-reverse justify-end rounded-2xl border border-border bg-surface p-3 sm:p-5">
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted sm:text-[11px]">{m.label}</p>
                  <p className="font-display text-base font-bold leading-tight text-accent-bright-text sm:text-3xl">{m.value}</p>
                </RevealItem>
              ))}
            </RevealGroup>
            <p className="mt-4 max-w-3xl text-base font-medium text-ink sm:text-lg">{project.outcomes[0]}</p>
          </section>

          <HairlineRule />

          {/* Metadata Strip */}
          <dl className="grid grid-cols-2 border-b border-border sm:grid-cols-4">
            <div className="py-5 pr-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Client
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                {project.client}
              </dd>
            </div>
            <div className="border-l border-border py-5 pl-4 pr-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Role
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                {project.role}
              </dd>
            </div>
            <div className="border-t border-border py-5 pr-4 sm:border-l sm:border-t-0 sm:pl-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                {project.publishedAt ? "Shipped" : "Timeline"}
              </dt>
              <dd className="mt-1 text-sm font-medium tabular-nums text-ink">
                {project.publishedAt ? formatDate(project.publishedAt) : project.year}
              </dd>
            </div>
            <div className="border-l border-t border-border py-5 pl-4 sm:border-t-0">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Stack
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                {project.builtWith.join(", ")}
              </dd>
            </div>
          </dl>

          {/* Hero Banner */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-surface">
            <ParallaxMedia
              offset={PARALLAX.subtle}
              scale={1.08}
              className="aspect-video w-full"
            >
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1300px"
                className="object-cover object-top"
              />
            </ParallaxMedia>
          </div>

          <CaseStudyStory project={project} />

          {/* Next Project Magnetic Link */}
          <div className="mt-20">
            <HairlineRule />
            <p className="pt-14 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              Next Case Study
            </p>
            <ParallaxTiltCard maxTilt={3.5} className="mt-4 rounded-3xl">
              <Link
                href={`/work/${nextProject.slug}`}
                className="group flex flex-col justify-between gap-6 rounded-3xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent sm:flex-row sm:items-center sm:p-10"
              >
                <div
                  style={{
                    transform:
                      "translate3d(calc(var(--px, 0) * 4px), calc(var(--py, 0) * 3px), 0)",
                  }}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
                    {nextProject.category} · {nextProject.year}
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 group-hover:text-accent sm:text-4xl">
                    {nextProject.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm text-ink-muted">
                    {nextProject.subtitle}
                  </p>
                </div>
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-contrast text-ink-on-contrast transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:bg-accent-bright group-hover:text-accent-ink">
                  <ArrowRight className="size-5" />
                </span>
              </Link>
            </ParallaxTiltCard>
          </div>
        </div>
      </article>

      <ContactCtaSection />
    </>
  );
}
