import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SHOP_GROUPS, STORE_URL } from "@/data/shop";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products: Video Kits, Freelance Tools & Source Code",
  description: `Video kits, freelance tools and source code by ${PORTFOLIO_DATA.name}. Some are free. Checkout on Gumroad.`,
  alternates: { canonical: `${PORTFOLIO_DATA.siteUrl}/products` },
  openGraph: {
    type: "website",
    url: `${PORTFOLIO_DATA.siteUrl}/products`,
    siteName: PORTFOLIO_DATA.name,
    title: `Products | ${PORTFOLIO_DATA.name}`,
    images: ["/opengraph-image"],
  },
};

export default function ProductsPage() {
  return (
    <>
      <section aria-labelledby="products-heading" className="pb-10 pt-32 sm:pt-40">
        <div className="container-editorial">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">Products</p>
          <h1 id="products-heading" className="mt-3 max-w-3xl display-h2 font-bold text-ink">
            Tools I built, ready for you to use.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            Checkout and download happen on Gumroad. Prices are in US dollars, and any running discount shows at checkout.
          </p>
          <nav aria-label="Product groups" className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {SHOP_GROUPS.map((group) => (
              <a key={group.id} href={`#${group.id}`} className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-3 py-2 text-center text-sm leading-snug sm:px-5 font-semibold text-ink hover:border-accent-bright">
                {group.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {SHOP_GROUPS.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-24 border-t border-border py-12 sm:py-16">
          <div className="container-editorial">
            <h2 id={`${group.id}-heading`} className="font-display text-2xl font-bold text-ink sm:text-3xl">{group.title}</h2>
            <p className="mt-2 max-w-2xl text-ink-muted">{group.blurb}</p>
            <ul className="mt-8 grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {group.items.map((item) => (
                <li key={item.url}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent-bright">
                    <Image src={item.image} alt="" width={600} height={600} sizes="(max-width: 520px) 92vw, (max-width: 1024px) 50vw, 25vw" className="h-auto w-full border-b border-border" />
                    <span className="flex min-w-0 flex-1 flex-col p-5">
                      <h3 className="font-display text-lg font-bold text-ink">{item.name}</h3>
                      <span className="mt-1 flex-1 text-sm leading-relaxed text-ink-muted">{item.text}</span>
                      <span className="mt-4 flex items-center justify-between gap-3">
                        <span className="font-mono text-base font-bold text-ink">{item.price}</span>
                        <span data-frame className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent-bright px-5 text-sm font-semibold text-accent-ink">
                          {item.price === "Free" ? "Get it free" : "Get it"}
                          <ArrowUpRight aria-hidden="true" className="size-4" />
                        </span>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section aria-labelledby="custom-heading" className="border-t border-border py-16">
        <div className="container-editorial">
          <h2 id="custom-heading" className="font-display text-2xl font-bold text-ink sm:text-3xl">Want it built for you instead?</h2>
          <p className="mt-2 max-w-2xl text-ink-muted">I build websites, stores, web apps and product videos.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent-bright px-7 font-semibold text-accent-ink">Start a Project</Link>
            <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-7 font-semibold text-ink">Visit the Gumroad store</a>
          </div>
        </div>
      </section>
    </>
  );
}
