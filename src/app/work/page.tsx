import SplitTextReveal from "@/components/motion/SplitTextReveal";
import ContactCtaSection from "@/components/sections/ContactCtaSection";
import WorkArchiveClient from "@/components/sections/WorkArchiveClient";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { getAllProjects } from "@/data/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work: React, Next.js & SaaS Case Studies",
  description: `Case studies by ${PORTFOLIO_DATA.name}: the Haulta SaaS platform, WordPress performance work for Need2Buy, and sites for Mahindra Accelo and 360.one.`,
  alternates: {
    canonical: `${PORTFOLIO_DATA.siteUrl}/work`,
  },
  openGraph: {
    type: "website",
    url: `${PORTFOLIO_DATA.siteUrl}/work`,
    siteName: PORTFOLIO_DATA.name,
    title: `Work | ${PORTFOLIO_DATA.name}`,
    images: ["/opengraph-image"],
  },
};

export default function WorkPage() {
  const projects = getAllProjects();

  return (
    <>
      <section
        aria-labelledby="work-archive-heading"
        className="pb-20 pt-32 sm:pb-24 sm:pt-40"
      >
        <div className="container-editorial">
          <div className="max-w-3xl pb-12">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              Projects Archive
            </p>
            <SplitTextReveal
              as="h1"
              triggerOnMount
              className="mt-3 display-hero font-bold text-ink"
            >
              <span id="work-archive-heading">
                Shipped websites &amp; front-end systems.
              </span>
            </SplitTextReveal>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Every card opens a full breakdown of the challenge, front-end
              architecture, and technical outcomes across React, Next.js, GSAP,
              and semantic CSS builds.
            </p>
          </div>

          <WorkArchiveClient projects={projects} />
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
