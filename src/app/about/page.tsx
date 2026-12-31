import DirectionalButton from "@/components/motion/DirectionalButton";
import HairlineRule from "@/components/motion/HairlineRule";
import MagneticButton from "@/components/motion/MagneticButton";
import PortraitLens from "@/components/motion/PortraitLens";
import ScrollHighlightText from "@/components/motion/ScrollHighlightText";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import ContactCtaSection from "@/components/sections/ContactCtaSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import JourneyRoad from "@/components/signature/JourneyRoad";
import { ABOUT_SERVICES, SKILL_GROUPS } from "@/data/about";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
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
                You need it shipped. I ship it.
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

      <section aria-labelledby="services-heading" className="border-b border-border py-16 sm:py-24">
        <div className="container-editorial">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">What I do now</p>
          <h2 id="services-heading" className="mt-2 display-h2 font-bold text-ink">What you can hire me for.</h2>
          <RevealGroup as="ul" className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_SERVICES.map((service) => (
              <RevealItem as="li" key={service.title} className="flex flex-col rounded-2xl border border-border bg-surface p-5 sm:p-7">
                <h3 className="font-display text-xl font-bold text-ink">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted sm:text-base">{service.text}</p>
                <Link href={service.href} className="mt-3 inline-flex min-h-11 items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.12em] text-accent-bright-text">
                  See {service.proof} <ArrowRight className="size-3.5" />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <JourneyRoad />

      <section aria-labelledby="skills-heading" className="border-b border-border py-16 sm:py-24">
        <div className="container-editorial">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">Skills and tools</p>
          <h2 id="skills-heading" className="mt-2 display-h2 font-bold text-ink">What I build it with.</h2>
          <dl className="mt-10 border-t border-border">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="grid gap-3 border-b border-border py-6 md:grid-cols-12 md:gap-8">
                <dt className="font-display text-lg font-bold text-ink md:col-span-4">{group.title}</dt>
                <dd className="flex flex-wrap gap-2 md:col-span-8">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-xs text-ink">{item}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">Languages: Bengali (native) · English (professional)</p>
        </div>
      </section>

      <TestimonialsSection />
      <ContactCtaSection />
    </>
  );
}
