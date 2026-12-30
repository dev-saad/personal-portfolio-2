/** Tri Core, the personal mark. Ring takes the text colour, core stays cream. */
export const LOGO_RING = "M139.00 6.35L238.85 64.00L238.85 179.30L188.62 150.30L188.62 93.00L139.00 64.35ZM227.85 198.35L128.00 256.00L28.15 198.35L78.38 169.35L128.00 198.00L177.62 169.35ZM17.15 179.30L17.15 64.00L117.00 6.35L117.00 64.35L67.38 93.00L67.38 150.30Z";
export const LOGO_CORE = "M128.00 90.00L160.91 109.00L160.91 147.00L128.00 166.00L95.09 147.00L95.09 109.00Z";

export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" focusable="false" className={className}>
      <path d={LOGO_RING} fill="currentColor" />
      <path d={LOGO_CORE} fill="#F6F1E6" />
    </svg>
  );
}
