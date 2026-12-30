import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import Link from "next/link";

/** Verbatim excerpts of the full testimonials, shown right under the hero. */
const EXCERPTS: Record<string, string> = {
  "karan-shah": "Saad consistently delivered high-quality work ahead of deadlines and brought valuable suggestions to the table.",
  "creffio-philip": "Saad is great to work with! Amazing talent and quick turnaround! HIGHLY RECOMMENDED!",
};

const NUMBERS = [
  { value: "6+", label: "Years in front-end", href: "/about" },
  { value: "40K-50K", label: "Daily visitors handled, Need2Buy", href: "/work/need2buy" },
  { value: "36", label: "Reports built into Haulta", href: "/work/haulta" },
  { value: "9", label: "Pages for Mahindra Accelo", href: "/work/mahindra-accelo" },
];

export default function ProofStrip() {
  return (
    <section aria-label="Results and client feedback" className="border-b border-border py-12 sm:py-16">
      <div className="container-editorial">
        <RevealGroup as="ul" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {NUMBERS.map((n) => (
            <RevealItem as="li" key={n.label}>
              <Link href={n.href} className="block h-full rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-accent-bright sm:p-5">
                <span className="block whitespace-nowrap font-display text-2xl font-bold tabular-nums text-accent-bright-text sm:text-4xl">{n.value}</span>
                <span className="mt-1 block text-xs leading-snug text-ink-muted sm:text-sm">{n.label}</span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
        <RevealGroup className="mt-3 grid gap-3 md:grid-cols-2">
          {PORTFOLIO_DATA.testimonials.map((t) => (
            <RevealItem as="figure" key={t.id} className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <blockquote className="text-base leading-relaxed text-ink sm:text-lg">“{EXCERPTS[t.id] ?? t.quote}”</blockquote>
              <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                <span className="text-accent-bright-text">{t.name}</span> · {t.context}
              </figcaption>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
