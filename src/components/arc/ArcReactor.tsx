import { cn } from "@/lib/utils";

/** Original arc-core graphic: concentric rings, coil segments and a glowing centre. */
export default function ArcReactor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={cn("arc-reactor", className)}>
      <defs>
        <radialGradient id="arc-core">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="45%" stopColor="var(--reactor)" />
          <stop offset="100%" stopColor="var(--reactor)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="var(--accent-bright)" strokeOpacity=".35" strokeWidth=".6" />
      <circle className="arc-spin" cx="100" cy="100" r="88" fill="none" stroke="var(--accent-bright)" strokeWidth="1.5" strokeDasharray="2 9" />
      <circle className="arc-spin-rev" cx="100" cy="100" r="74" fill="none" stroke="var(--accent)" strokeWidth="5" strokeDasharray="70 24 12 24" />
      <g className="arc-spin">
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x="92" y="40" width="16" height="17" rx="2" transform={`rotate(${i * 36} 100 100)`} fill="var(--reactor)" fillOpacity=".22" stroke="var(--reactor)" strokeWidth="1" />
        ))}
      </g>
      <circle cx="100" cy="100" r="38" fill="none" stroke="var(--reactor)" strokeWidth="2.5" />
      <circle className="arc-pulse" cx="100" cy="100" r="34" fill="url(#arc-core)" />
      <polygon points="100,80 117.3,110 82.7,110" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="1.6" />
    </svg>
  );
}
