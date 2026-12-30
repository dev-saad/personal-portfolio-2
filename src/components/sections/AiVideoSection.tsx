"use client";

import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SKILL_URL } from "@/data/shop";
import { Play } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

const VIDEOS = [
  { file: "haulta-vertical-ad", vertical: true, tag: "30s vertical ad", title: "Stock blind", text: "A hook-first ad for Reels, Shorts and TikTok." },
  { file: "haulta-promo-en", vertical: false, tag: "56s launch promo · English", title: "Product launch video", text: "A typed-on hook, product UI scenes and a clear end card." },
  { file: "haulta-telesales-bn", vertical: false, tag: "55s walkthrough · Bangla", title: "Telesales walkthrough", text: "A feature explained in the customer's own language." },
];

function Clip({ v }: { v: (typeof VIDEOS)[number] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const play = () => {
    setStarted(true);
    void ref.current?.play();
    ref.current?.focus();
  };
  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      <div className={`relative bg-black ${v.vertical ? "aspect-[9/16]" : "aspect-video"}`}>
        <video
          ref={ref}
          className="absolute inset-0 size-full object-contain"
          src={`/video/${v.file}.mp4`}
          poster={`/video/${v.file}.webp`}
          preload="none"
          playsInline
          controls={started}
          aria-label={`${v.title}, Haulta video`}
          onPlay={(e) => {
            setStarted(true);
            document.querySelectorAll<HTMLVideoElement>("#ai-video video").forEach((o) => o !== e.currentTarget && o.pause());
          }}
        />
        {!started && (
          <button type="button" onClick={play} aria-label={`Play ${v.title}`} className="group absolute inset-0 flex items-end justify-start p-4">
            <span className="flex size-14 items-center justify-center rounded-full bg-accent-bright text-accent-ink transition-transform group-hover:scale-110">
              <Play className="size-6 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="p-5">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent-bright-text">{v.tag}</p>
        <h3 className="mt-2 font-display text-xl font-bold text-ink">{v.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-muted">{v.text}</p>
      </figcaption>
    </figure>
  );
}

export default function AiVideoSection() {
  const [vertical, ...wide] = VIDEOS;
  return (
    <section id="ai-video" aria-labelledby="ai-video-heading" className="relative scroll-mt-24 border-b border-border py-16 sm:py-24">
      <div className="container-editorial">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">AI video production</p>
        <h2 id="ai-video-heading" className="mt-2 display-h2 font-bold text-ink">Videos that sell your product.</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
          Product videos, launch ads and telesales walkthroughs, in your language. I make them end to end with AI tooling I built and use: the hook, the product screens and the captions. These three are for Haulta, my own product.
        </p>
        <RevealGroup className="mt-10 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <RevealItem className="mx-auto w-full max-w-sm lg:max-w-none">
            <Clip v={vertical} />
          </RevealItem>
          <RevealItem className="grid gap-4">
            {wide.map((v) => (
              <Clip key={v.file} v={v} />
            ))}
          </RevealItem>
        </RevealGroup>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent-bright px-7 font-semibold text-accent-ink">Start a Project</Link>
          <a href={PORTFOLIO_DATA.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-7 font-semibold text-ink">Ask for a video on WhatsApp</a>
          <a href={SKILL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border border-accent-bright-text px-7 font-semibold text-accent-bright-text">Get the skill · $19</a>
        </div>
        <p className="mt-4 text-sm text-ink-muted">
          Want to make your own? <Link href="/products#video" className="font-semibold text-accent-bright-text underline underline-offset-4">See all video kits, including a free starter</Link>.
        </p>
      </div>
    </section>
  );
}
