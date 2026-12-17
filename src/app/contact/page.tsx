import SplitTextReveal from "@/components/motion/SplitTextReveal";
import ContactForm from "@/components/sections/ContactForm";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowUpRight, Mail } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${PORTFOLIO_DATA.name}, ${PORTFOLIO_DATA.role}. Share your project idea or frontend engineering needs.`,
  alternates: {
    canonical: `${PORTFOLIO_DATA.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="pb-24 pt-32 sm:pt-40"
    >
      <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            {PORTFOLIO_DATA.availability}
          </p>
          <SplitTextReveal
            as="h1"
            triggerOnMount
            className="mt-3 display-hero font-bold text-ink"
          >
            <span id="contact-heading">Let&apos;s build something sharp.</span>
          </SplitTextReveal>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
            Share what you are building, your timeline, or an existing site that
            needs stronger engineering and motion craft.
          </p>

          <div className="mt-10 space-y-6 border-t border-border pt-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Direct Email
              </p>
              <a
                href={`mailto:${PORTFOLIO_DATA.email}`}
                className="mt-1.5 inline-flex items-center gap-2 font-mono text-base font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              >
                <Mail className="size-4 text-accent" />
                <span>{PORTFOLIO_DATA.email}</span>
              </a>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Profiles
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {PORTFOLIO_DATA.socials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
                    >
                      <span>{social.name}</span>
                      <ArrowUpRight className="size-3.5 text-ink-muted" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
