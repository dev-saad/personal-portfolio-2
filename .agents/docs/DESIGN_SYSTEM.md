# Design System — Saad Karim Portfolio

> **Visual Thesis:** *Tactile Editorial Precision.* Warm alabaster studio paper (`oklch(0.98 0.004 95)`) paired with deep obsidian ink (`oklch(0.16 0.01 160)`), razor-sharp `1px` architectural grid rules, studio sage-emerald accents (`oklch(0.54 0.095 160)` / `#6d9886` lineage), and a dark charcoal-emerald contrast band (`oklch(0.13 0.008 160)`).

## 1. Color Tokens (OKLCH, Tailwind CSS v4 `@theme inline`)

Defined in `src/app/globals.css` under `:root` (Light — default) and `.dark` (Dark):

| Token | Light Value (OKLCH) | Dark Value (OKLCH) | Role |
|---|---|---|---|
| `--bg` | `oklch(0.98 0.004 95)` | `oklch(0.13 0.008 160)` | Primary page canvas |
| `--surface` | `oklch(0.955 0.006 95)` | `oklch(0.175 0.01 160)` | Elevated section / panel surface |
| `--surface-contrast` | `oklch(0.15 0.012 160)` | `oklch(0.95 0.005 95)` | High-contrast buttons & pills |
| `--band` | `oklch(0.14 0.012 160)` | `oklch(0.17 0.012 160)` | Dedicated deep obsidian studio band (Process, Testimonials, Footer) |
| `--band-ink` | `oklch(0.97 0.004 95)` | `oklch(0.96 0.004 95)` | Primary text on `--band` ensuring >10:1 contrast with `--accent-bright` |
| `--ink` | `oklch(0.16 0.012 160)` | `oklch(0.96 0.004 95)` | Primary text & active strokes |
| `--ink-muted` | `oklch(0.45 0.01 160)` | `oklch(0.68 0.01 155)` | Secondary descriptions & metadata |
| `--ink-on-contrast` | `oklch(0.97 0.004 95)` | `oklch(0.14 0.01 160)` | Text on `--surface-contrast` |
| `--accent` | `oklch(0.54 0.095 160)` | `oklch(0.74 0.12 155)` | Studio sage-emerald highlight (from `#6d9886`) |
| `--accent-bright` | `oklch(0.84 0.16 128)` | `oklch(0.86 0.16 128)` | Kinetic highlight / active badge / carets |
| `--accent-ink` | `oklch(0.16 0.012 160)` | `oklch(0.13 0.008 160)` | Text on `--accent-bright` |
| `--border` | `oklch(0.87 0.006 110)` | `oklch(0.25 0.01 160)` | Hairline structural rules (`1px`) |
| `--danger` | `oklch(0.58 0.2 25)` | `oklch(0.68 0.19 25)` | Form validation & error states |

## 2. Typography (`next/font/google`)

| Role | Font Family | CSS Var | Weights | Tracking / Leading |
|---|---|---|---|---|
| **Display** | `Syne` | `--font-display` | `600, 700, 800` | `-0.04em` / `0.94–1.02` |
| **Body / UI** | `Geist` | `--font-sans` | `400, 500, 600` | `-0.01em` / `1.5–1.6` |
| **Technical Mono** | `Geist_Mono` | `--font-mono` | `400, 500` | `+0.08em` uppercase micro-labels; `tabular-nums` on numbers |

### Fluid `clamp()` Type Scale

- `display-hero`: `clamp(2.65rem, 5.8vw, 5.25rem)` (Display, `-0.04em`, line-height `0.98`)
- `display-h2`: `clamp(1.85rem, 3.8vw, 3.25rem)` (Display 600, `-0.03em`, line-height `1.05`)
- `display-h3`: `clamp(1.2rem, 1.8vw, 1.65rem)` (Sans 500, `-0.02em`, line-height `1.22`)
- `text-body-lg`: `clamp(1.0625rem, 1.2vw, 1.25rem)`
- `text-body`: `1rem` (`16px` minimum body size)
- `text-meta`: `0.75rem` (`12px` Mono uppercase)

## 3. Grid, Spacing & Surface Rules

- **Container:** Max width `1360px` (`max-w-[85rem]`), horizontal gutter `clamp(1rem, 4vw, 3rem)`.
- **12-Column Asymmetric Editorial Grid:** Left 4 cols for sticky section indices/titles (`01 — Selected Work`), right 8 cols for content/lists; full-bleed bands reserved for Process stage and Footer lockup.
- **Section Cadence & Radii:** Consistent `py-24 sm:py-32` vertical rhythm on major sections; `rounded-2xl` for media frames/inspector cards, `rounded-3xl` for dark feature bands & portrait stages, and `rounded-full` for pills/buttons.
- **Zero Cards-Inside-Cards:** Use `HairlineRule` `1px` dividers (`border-border`), subtle radial-masked `80px` `.bg-editorial-grid` depth on `--band` dark surfaces, `.link-underline` directional hairlines, and `.focus-grid`/`.focus-list` sibling dimming instead of nested bordered boxes.
- **Signature Typographic Selection Box:** Inspired by Atlas's Figma-frame caret accent—the hero keyword (`tactile`) sits inside a crisp `--accent-bright/30` clip-path swept selection box with hairline corner handles and blinking editorial caret.

## 4. Imagery & Iconography

- All real project banners live in `public/projects/` and portrait assets in `public/images/`.
- Icons via `lucide-react` (UI affordances only, never 3-column icon-feature slop grids) and existing `@icons-pack/react-simple-icons` / SVG marks for verified tools.
