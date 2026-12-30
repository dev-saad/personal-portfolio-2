import Image from "next/image";
import Link from "next/link";

const PREVIEW = ["yuzqdf", "ydtkyt", "eolub"];

/** Slim doorway from the home page to the products page. */
export default function ShopBand() {
  return (
    <section aria-labelledby="shop-band-heading" className="border-b border-border bg-surface py-12 sm:py-14">
      <div className="container-editorial flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">Products</p>
          <h2 id="shop-band-heading" className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
            Prefer to do it yourself? Use my tools.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Video kits, freelance tools and source code I built. Some are free.
          </p>
          <Link href="/products" className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent-bright px-7 font-semibold text-accent-ink sm:w-auto">
            Browse products
          </Link>
        </div>
        <Link href="/products#video" aria-label="See the video kits" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:w-[30rem]">
          {PREVIEW.map((id, i) => (
            <Image key={id} src={`/shop/${id}.webp`} alt="" width={600} height={600} sizes={i === 0 ? "(max-width: 640px) 92vw, (max-width: 1024px) 30vw, 160px" : "(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 160px"} className={`h-auto w-full rounded-xl border border-border ${i === 0 ? "col-span-2 sm:col-span-1" : ""}`} />
          ))}
        </Link>
      </div>
    </section>
  );
}
