---
trigger: glob
globs: ["src/**/*.tsx", "src/**/*.css"]
---

# Design Tokens & Anti-AI-Slop Rules

- **Semantic OKLCH Tokens Only:** Define all surfaces, ink, accent, border, and status colors as OKLCH custom properties in `src/app/globals.css` (`:root` and `.dark`) mapped into Tailwind v4 `@theme inline`. Never scatter raw hex, `rgb()`, or `hsl()` literals inside JSX or component CSS.
- **Color Polarity & Accent Discipline:**
  - Light surface (`--bg`): warm alabaster editorial paper (`oklch(0.98 0.004 95)`), primary ink deep obsidian (`oklch(0.18 0.012 160)`).
  - Dark surface (`--bg`): deep charcoal-obsidian (`oklch(0.13 0.008 160)`), primary ink warm off-white (`oklch(0.96 0.005 95)`).
  - Signature Accent (`--accent`): refined studio sage/emerald (`oklch(0.56 0.095 160)` in light, `oklch(0.74 0.13 150)` in dark) preserving Saad's original `#6d9886` lineage with verified WCAG contrast.
- **Typography Pairing (`next/font/google`):**
  - Display: `Syne` or `Geist` (`--font-display`, tight negative tracking `-0.035em` on hero/headings, `line-height` 0.95–1.05).
  - Body/UI: `Geist` (`--font-sans`, crisp grotesque legibility, `tabular-nums` for numbers/dates/indices).
  - Technical Meta: `Geist_Mono` (`--font-mono`, uppercase micro-labels, `01`–`06` indices, code tags).
- **Hard Anti-AI-Slop Bans:**
  - NO generic purple-cyan-indigo neon gradients, glowing blurs, or SaaS dark-mode card templates.
  - NO glassmorphism cards nested inside bordered cards (`cards-inside-cards`).
  - NO repetitive 3-column Lucide-icon feature grids or filler buzzwords ("Seamless", "Cutting-edge", "Passionate developer").
  - NO carousel/slider clutter on core work grids when editorial rows/asymmetrical cards read sharper.
  - NO layout overflow (`scrollWidth > innerWidth`) at any breakpoint (`390px` to `1920px+`).
- **Editorial Discipline:** Use generous negative space, crisp `1px` structural hairline borders (`border-border`), consistent container padding, and sharp contrast between text and any WebGL backdrop behind it.
