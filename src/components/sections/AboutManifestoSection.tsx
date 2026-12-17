import CrewPassCard from "@/components/motion/CrewPassCard";
import RevealFrame from "@/components/motion/RevealFrame";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export default function AboutManifestoSection() {
  return (
    <section
      id="about-section"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-b border-border py-20 sm:py-28"
    >
      <div className="container-editorial grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Interactive Verlet ID Card */}
        <div className="lg:col-span-5">
          <RevealFrame>
            <CrewPassCard />
          </RevealFrame>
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
            {PORTFOLIO_DATA.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Architectural Hairline Stats */}
          <dl className="mt-10 grid grid-cols-3 border-y border-border">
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
              className="inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              <span>Read full background & full toolset</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
