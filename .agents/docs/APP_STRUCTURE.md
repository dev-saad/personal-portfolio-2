# Application Structure & Data Flow

## 1. Routes (`src/app/`)

| Route | Rendering | Purpose |
|---|---|---|
| `/` | RSC + Client Leaf Islands | Editorial Landing: Hero + WebGL Sculpture, About & Verlet Crew Pass ID Card, Selected Work (`01`–`04` featured), Numbered Process (`01`–`06`), Capabilities & Stack, Client Testimonials, Contact CTA & Footer |
| `/work` | RSC + Client Filter Grid | Full Projects Archive (all 7 case studies) with `motion/react` `layoutId` category filters (`All`, `Next.js & React`, `Marketing & Brand`, `E-Commerce`) and Grid/Index view toggle |
| `/work/[slug]` | SSG (`generateStaticParams`) | Full Editorial Case Study: hero banner, client/role/year/stack strip, Challenge / Architecture / Solution / Outcome sections, live & repo actions, and magnetic Next Project footer |
| `/about` | RSC + Client Islands | Dedicated Deep-Dive Profile: interactive Verlet Lanyard ID Card, Dual-Layer Hero Lens Portrait, 5+ years career narrative, full stack & tools matrix, and client testimonials |
| `/contact` | RSC + Client Form | Direct Inquiry Experience: Zod-validated Web3Forms contact form, copy-email micro-interaction with Sonner toast, availability & response-time card |
| `/projects` & `/projects/[slug]` | Redirects | Permanent `308` redirects to `/work` and `/work/[slug]` to preserve legacy URLs |
| `/not-found` | Client Animated 404 | Bespoke animated 404 screen matching the portfolio design system |
| `sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx` | Next.js Metadata API | Dynamic SEO sitemap, crawler rules, PWA manifest, and dynamic OG card |

## 2. Folder Tree (`src/`)

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── opengraph-image.tsx
│   ├── robots.ts
│   ├── sitemap.ts
│   ├── manifest.ts
│   ├── template.tsx                  # Subtle non-blocking route cross-fade transition
│   ├── page.tsx
│   ├── work/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   └── projects/
│       ├── page.tsx
│       └── [slug]/page.tsx
├── components/
│   ├── canvas/
│   │   ├── HeroCanvasLoader.tsx      # next/dynamic(..., { ssr: false }) + ErrorBoundary + fallback
│   │   ├── SceneCanvas.tsx           # R3F <Canvas> wrapper (dpr, PerformanceMonitor, visibility pause)
│   │   ├── HeroSculpture.tsx         # Custom GLSL morphing sculptural surface
│   │   └── AmbientField.tsx          # Subtle low-draw-call ambient spatial particles
│   ├── motion/
│   │   ├── SplitTextReveal.tsx
│   │   ├── ParallaxTiltCard.tsx      # 3D tilt, multi-layer --px/--py parallax & specular sheen
│   │   ├── DirectionalButton.tsx     # Entry-edge fill wipe button with SlotText & arrow swap
│   │   ├── SlotText.tsx              # Dual-line vertical text roll
│   │   ├── HairlineRule.tsx          # 1px scaleX viewport hairline draw
│   │   ├── ScrollHighlightText.tsx   # Scroll-scrubbed word-by-word contrast fill
│   │   ├── MagneticButton.tsx        # Dual-layer magnetic pull
│   │   ├── CustomCursor.tsx          # Spring cursor with pill & thumbnail preview modes
│   │   ├── RevealFrame.tsx
│   │   ├── ParallaxMedia.tsx
│   │   ├── MarqueeTicker.tsx
│   │   ├── ScrollProgressBar.tsx
│   │   ├── CrewPassCard.tsx          # Verlet rope physics lanyard ID card (from zzfahh/portfolio-effects)
│   │   ├── HeroCharacter.tsx         # Interactive 3D-tilting character portrait v3 with reactions & speech bubble
│   │   └── PortraitLens.tsx          # Dual-layer radial focus lens portrait (from zzfahh/portfolio-effects)
│   ├── providers/
│   │   ├── AppProviders.tsx          # ThemeProvider + LazyMotion + MotionConfig + SmoothScroll + Toaster
│   │   └── SmoothScrollProvider.tsx  # Lenis + GSAP ticker + Zustand sync
│   ├── sections/
│   │   ├── Navbar.tsx                # Floating segmented pill header + mobile full-screen drawer + Cmd+K trigger
│   │   ├── CommandPalette.tsx        # Keyboard-first Cmd+K quick navigator (cmdk)
│   │   ├── HeroSection.tsx
│   │   ├── AboutManifestoSection.tsx
│   │   ├── SelectedWorkSection.tsx
│   │   ├── ProcessSection.tsx        # Numbered 01–06 interactive stage showcase
│   │   ├── CapabilitiesSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── ContactCtaSection.tsx
│   │   ├── ContactForm.tsx           # Preserved Web3Forms + Zod + Sonner toast
│   │   └── Footer.tsx
│   └── ui/                           # Accessible UI primitives (button, input, textarea, StackBrandIcon)
├── config/
│   └── character.config.ts           # Character v3 config (image, reactions, followMouse, followStrength, glow, size)
├── data/
│   ├── schema.ts                     # Zod schemas + inferred TypeScript types
│   ├── portfolio.ts                  # Profile, hero, stats, process, capabilities, testimonials, socials
│   └── projects.ts                   # Typed project & case study registry (synced with content/projects)
├── shaders/
│   └── heroShader.ts                 # GLSL vertex & fragment shaders for HeroSculpture
├── store/
│   └── use-scene-store.ts            # Zustand store bridging DOM scroll/pointer/theme to R3F & header
└── lib/
    ├── utils.ts                      # cn(), formatDate(), copyToClipboard()
    ├── motion.ts                     # Shared easing curves, spring configs, viewport defaults
    └── seo.ts                        # JSON-LD Person / WebSite / CreativeWork builders
```

## 3. Server vs. Client Boundary Policy

- **Server Components:** All `page.tsx` routes, `layout.tsx`, `seo.ts`, static case study markdown/metadata rendering, and data selectors.
- **Client Components:** Only interactive leaves (`Navbar`, `CommandPalette`, `SmoothScrollProvider`, `motion/*`, `canvas/*`, `ContactForm`, `TestimonialsSection` switcher, `WorkArchiveClient` filter).
- **Dynamic Code-Splitting:** `HeroCanvasLoader` dynamically imports `SceneCanvas` with `{ ssr: false }`, keeping `three` and `@react-three/fiber` completely out of the initial SSR bundle.
