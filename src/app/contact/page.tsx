import HairlineRule from "@/components/motion/HairlineRule";
import RevealFrame from "@/components/motion/RevealFrame";
import MagneticButton from "@/components/motion/MagneticButton";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import ContactForm from "@/components/sections/ContactForm";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { ArrowUpRight, Mail } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact: Hire a React & Next.js Developer",
  description: `Get in touch with ${PORTFOLIO_DATA.name}, ${PORTFOLIO_DATA.role}. Share your project idea or frontend engineering needs.`,
  alternates: {
    canonical: `${PORTFOLIO_DATA.siteUrl}/contact`,
  },
  openGraph: {
    type: "website",
    url: `${PORTFOLIO_DATA.siteUrl}/contact`,
    siteName: PORTFOLIO_DATA.name,
    title: `Contact | ${PORTFOLIO_DATA.name}`,
    images: ["/opengraph-image"],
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

          <div className="mt-10 space-y-6">
            <HairlineRule />
            <div className="pt-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Direct Email
              </p>
              <a
                href={`mailto:${PORTFOLIO_DATA.email}`}
                className="link-underline mt-1.5 inline-flex items-center gap-2 font-mono text-base font-medium text-ink transition-colors hover:text-accent"
              >
                <Mail className="size-4 text-accent" />
                <span>{PORTFOLIO_DATA.email}</span>
              </a>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                WhatsApp
              </p>
              <div className="mt-2.5">
                <MagneticButton strength={0.18}>
                  <a
                    href={PORTFOLIO_DATA.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chat on WhatsApp (${PORTFOLIO_DATA.whatsappNumber})`}
                    className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-border bg-surface px-5 py-2.5 font-sans text-sm font-semibold text-ink transition-[background-color,color,border-color,transform] duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-surface-contrast hover:bg-surface-contrast hover:text-ink-on-contrast active:scale-[0.98]"
                  >
                    <SiWhatsapp
                      size={16}
                      color="default"
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                    />
                    <span>Chat on WhatsApp</span>
                    <span className="font-mono text-xs font-normal tabular-nums opacity-75">
                      {PORTFOLIO_DATA.whatsappNumber}
                    </span>
                    <ArrowUpRight className="size-3.5 opacity-70 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </MagneticButton>
              </div>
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
                      className="group inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors duration-200 hover:border-ink"
                    >
                      <span>{social.name}</span>
                      <ArrowUpRight className="size-3.5 text-ink-muted transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <RevealFrame className="lg:col-span-7" delay={0.1}>
          <ContactForm />
        </RevealFrame>
      </div>
    </section>
  );
}
