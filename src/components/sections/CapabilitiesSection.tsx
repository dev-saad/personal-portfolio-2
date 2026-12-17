import MarqueeTicker from "@/components/motion/MarqueeTicker";
import SplitTextReveal from "@/components/motion/SplitTextReveal";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SplitTextReveal as="h2" className="display-h2 font-bold text-ink">
              <span id="capabilities-heading">
                Focused stack, clean engineering.
              </span>
            </SplitTextReveal>
          </div>
          <p className="self-end text-base leading-relaxed text-ink-muted lg:col-span-7 lg:text-lg">
            Every tool in my workflow earns its place through speed,
            maintainability, and reliable cross-browser behavior.
          </p>
        </div>

        <ol className="divide-y divide-border border-y border-border">
          {PORTFOLIO_DATA.capabilities.map((group) => (
            <li
              key={group.index}
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center md:gap-8"
            >
              <div className="flex items-baseline gap-4 md:col-span-4">
                <span className="font-mono text-xs font-medium tabular-nums text-accent">
                  {group.index}
                </span>
                <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  {group.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-ink-muted md:col-span-4">
                {group.summary}
              </p>

              <div className="flex flex-wrap gap-2 md:col-span-4 md:justify-end">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-14">
        <MarqueeTicker items={PORTFOLIO_DATA.stackTicker} />
      </div>
    </section>
  );
}
