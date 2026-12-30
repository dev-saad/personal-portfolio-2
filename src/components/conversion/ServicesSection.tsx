import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const SERVICES = [
  { title: "Business websites and landing pages", text: "Fast, responsive pages that explain what you sell and make it easy to get in touch.", proof: "Good Lawyer", href: "/work/good-lawyer" },
  { title: "Figma or Adobe XD to code", text: "Your design built accurately for phone, tablet and desktop, including carousels and motion.", proof: "Mahindra Accelo", href: "/work/mahindra-accelo" },
  { title: "Web apps and dashboards", text: "React and Next.js products with accounts, roles, data and reporting.", proof: "Haulta", href: "/work/haulta" },
  { title: "Store speed and WordPress servers", text: "VPS management and tuning so your store stays up when traffic climbs.", proof: "Need2Buy", href: "/work/need2buy" },
];

export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 border-b border-border py-16 sm:py-24">
      <div className="container-editorial">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">What I do</p>
        <h2 id="services-heading" className="mt-2 display-h2 font-bold text-ink">What I can build for you</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <li key={s.title} className="flex flex-col rounded-2xl border border-border bg-surface p-5 sm:p-7">
              <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted sm:text-base">{s.text}</p>
              <Link href={s.href} className="mt-3 inline-flex min-h-11 items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.12em] text-accent-bright-text">
                See {s.proof} <ArrowRight className="size-3.5" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent-bright px-7 font-semibold text-accent-ink">Start a Project</Link>
          <a href={PORTFOLIO_DATA.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-7 font-semibold text-ink">Ask me on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
