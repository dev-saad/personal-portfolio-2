"use client";

import MagneticButton from "@/components/motion/MagneticButton";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/utils";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

export default function ContactCtaSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(PORTFOLIO_DATA.email);
    if (ok) {
      setCopied(true);
      toast.success(`Copied ${PORTFOLIO_DATA.email} to clipboard`);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      aria-labelledby="cta-heading"
      className="border-t border-border py-20 sm:py-28"
    >
      <div className="container-editorial">
        <div className="flex flex-col items-start justify-between gap-10 rounded-3xl border border-border bg-surface p-8 sm:p-12 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              {PORTFOLIO_DATA.availability}
            </p>
            <SplitTextReveal as="h2" className="mt-3 display-hero font-bold text-ink">
              <span id="cta-heading">Have a project? Let&apos;s ship it.</span>
            </SplitTextReveal>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Whether launching from a Figma system or upgrading an existing
              Next.js application, I reply directly to every inquiry.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton strength={0.22}>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-surface-contrast px-6 py-3 font-sans text-sm font-semibold text-ink-on-contrast transition-transform hover:opacity-92 active:scale-[0.98]"
              >
                <span>Open Contact Form</span>
                <span className="flex size-5 items-center justify-center rounded-full bg-accent-bright text-accent-ink">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
            </MagneticButton>

            <MagneticButton strength={0.18}>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-bg px-5 py-3 font-mono text-xs text-ink transition-colors hover:border-ink"
              >
                {copied ? (
                  <Check className="size-4 text-accent" />
                ) : (
                  <Copy className="size-4 text-ink-muted" />
                )}
                <span>{copied ? "Copied Email" : PORTFOLIO_DATA.email}</span>
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
