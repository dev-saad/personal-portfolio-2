import DirectionalButton from "@/components/motion/DirectionalButton";
import HairlineRule from "@/components/motion/HairlineRule";
import MagneticButton from "@/components/motion/MagneticButton";
import PortraitLens from "@/components/motion/PortraitLens";
import ScrollHighlightText from "@/components/motion/ScrollHighlightText";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import ContactCtaSection from "@/components/sections/ContactCtaSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About: Front-End Developer with 6+ Years",
  description: `About ${PORTFOLIO_DATA.name}, a front-end developer with 6+ years of experience in React, Next.js and TypeScript, and the creator of Haulta.`,
  alternates: {
    canonical: `${PORTFOLIO_DATA.siteUrl}/about`,
  },
  openGraph: {
    type: "website",
    url: `${PORTFOLIO_DATA.siteUrl}/about`,
    siteName: PORTFOLIO_DATA.name,
    title: `About | ${PORTFOLIO_DATA.name}`,
    images: ["/opengraph-image"],
  },
};

export default function AboutPage() {
  const [leadParagraph, ...restParagraphs] = PORTFOLIO_DATA.aboutParagraphs;

  return (
    <>
      <section
        aria-labelledby="about-page-heading"
        className="border-b border-border pb-24 pt-32 sm:pb-32 sm:pt-40"
      >
        <div className="container-editorial grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <PortraitLens />
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              About {PORTFOLIO_DATA.name}
            </p>
            <SplitTextReveal
              as="h1"
              triggerOnMount
              className="mt-3 display-hero font-bold text-ink"
            >
              <span id="about-page-heading">
                Front-end precision with interactive craft.
              </span>
            </SplitTextReveal>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              {leadParagraph ? (
                <ScrollHighlightText
                  text={leadParagraph}
                  className="font-medium text-ink"
                />
              ) : null}
              {restParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8">
              <HairlineRule />
              <ul className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-2">
                {PORTFOLIO_DATA.coreProofPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <HairlineRule delay={0.1} />
            </div>

            {/* Skills & Tools Matrix */}
            <div className="mt-10 space-y-8">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                  Core Technologies &amp; Frameworks
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-xs text-ink transition-colors duration-200 hover:border-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                  Design &amp; Daily Tooling
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-border bg-bg px-3.5 py-1.5 font-mono text-xs text-ink-muted transition-colors duration-200 hover:border-accent hover:text-ink"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton strength={0.18}>
              <DirectionalButton
                href={PORTFOLIO_DATA.cvPath}
                download="Saad-Karim-CV.pdf"
                label="Download CV"
                variant="accent"
                size="lg"
              />
            </MagneticButton>
              <MagneticButton strength={0.2}>
                <DirectionalButton
                  href="/work"
                  label="Browse Case Studies"
                  variant="contrast"
                  size="lg"
                />
              </MagneticButton>
              <MagneticButton strength={0.16}>
                <DirectionalButton
                  href="/contact"
                  label="Get in Touch"
                  variant="outline"
                  size="lg"
                  withArrow={false}
                />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <ContactCtaSection />
    </>
  );
}
