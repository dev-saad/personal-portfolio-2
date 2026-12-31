import CrewPassCard from "@/components/motion/CrewPassCard";
import HairlineRule from "@/components/motion/HairlineRule";
import ScrollHighlightText from "@/components/motion/ScrollHighlightText";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export default function AboutManifestoSection() {
  const [leadParagraph, ...restParagraphs] = PORTFOLIO_DATA.aboutParagraphs;

  return (
    <section
      id="about-section"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-x-clip border-b border-border py-24 sm:py-32"
    >
      <div className="container-editorial grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Interactive Verlet ID Card */}
        <div className="relative z-20 lg:col-span-5">
          <CrewPassCard />
        </div>

        {/* Right Narrative & Verified Proof Points */}
        <div className="lg:col-span-7">
          <SplitTextReveal as="h2" className="display-h2 font-bold text-ink">
            <span id="about-heading">
              Craft-focused front-end engineering, from first wireframe to
              production launch.
            </span>
          </SplitTextReveal>

          <div className="mt-7 space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {leadParagraph ? (
              <ScrollHighlightText
                text={leadParagraph}
                className="font-medium text-ink"
              />
            ) : null}
            {restParagraphs.slice(0, 2).map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Architectural Hairline Stats */}
          <div className="mt-10">
            <HairlineRule />
            <dl className="grid grid-cols-3">
              {PORTFOLIO_DATA.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`py-5 ${idx > 0 ? "border-l border-border pl-4 sm:pl-6" : ""}`}
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    {stat.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-xl font-bold tabular-nums text-ink sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <HairlineRule delay={0.12} />
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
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

          <div className="mt-9">
            <Link
              href="/about"
              className="group link-underline inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              <span>Read full background &amp; full toolset</span>
              <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
