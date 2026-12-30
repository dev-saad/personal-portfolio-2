import { z } from "zod";
import { ProjectSchema, type Project, type ProjectCategory } from "./schema";

const rawProjects: Project[] = [
  {
    slug: "haulta",
    title: "Haulta",
    subtitle: "Multi-organisation SaaS for online store operations",
    summary:
      "Created Haulta, a SaaS platform that runs orders, stock, shipping, customers and profit reporting for Shopify and WooCommerce stores.",
    client: "Own product",
    role: "Creator & Developer",
    year: "Ongoing",
    category: "SaaS & Performance",
    builtWith: ["Next.js", "Shopify", "WooCommerce"],
    image: "/projects/haulta-banner.png",
    liveUrl: "https://haulta.com",
    challenge:
      "Busy online stores often run on a store admin, a stock spreadsheet and a separate site for each courier, so the same order gets typed more than once and the numbers stop matching.",
    solution:
      "Built one multi-organisation workspace for orders, warehouse stock, supplier purchasing, courier booking and reporting, with two-factor sign-in, custom team roles, audit logs, and subscription plans with usage quotas.",
    outcomes: [
      "Shopify, WooCommerce, CartFlows, Elementor and manual orders in one queue",
      "Stock reserved per order across warehouses, with transfers and low-stock alerts",
      "Courier booking with Pathao, Steadfast, RedX and CarryBee, plus cash-on-delivery reconciliation",
      "Abandoned-cart recovery, Meta, Google and TikTok Ads analytics, and 36 built-in reports",
    ],
    metrics: [
      { label: "Model", value: "Multi-Org SaaS" },
      { label: "Reports", value: "36 Built-in" },
      { label: "Couriers", value: "4 Integrated" },
    ],
    gallery: [
      { src: "/projects/story/haulta-1.jpg", title: "One place to run a store", caption: "Orders, stock and shipping in one workspace. Shopify and WooCommerce orders come in and stock is reserved across warehouses." },
      { src: "/projects/story/haulta-2.jpg", title: "What a team can run", caption: "Six areas on one set of records, starting with a single list for every order." },
      { src: "/projects/story/haulta-3.jpg", title: "Plans by monthly orders", caption: "Three subscription tiers with limits and add-on packs." },
    ],
    featured: true,
    accentOklch: "oklch(0.55 0.11 165)",
  },
  {
    slug: "need2buy",
    title: "Need2Buy",
    subtitle: "WordPress VPS operations and performance tuning",
    summary:
      "Handled the WordPress VPS for Need2Buy, an online retail store, and optimised it to handle 40,000 to 50,000 daily visitors.",
    client: "Need2Buy",
    role: "WordPress VPS & Performance Engineer",
    year: "1 Year",
    category: "SaaS & Performance",
    builtWith: ["WordPress", "VPS"],
    image: "/projects/need2buy-banner.png",
    challenge:
      "An online retail store on WordPress needed its server to hold up under tens of thousands of visitors a day.",
    solution:
      "Managed the store's 8-core VPS for one year and optimised it for heavy daily traffic.",
    outcomes: [
      "Server optimised to handle 40,000 to 50,000 daily visitors",
      "One year of hands-on WordPress VPS management on an 8-core server",
    ],
    metrics: [
      { label: "Daily Visitors", value: "40K-50K" },
      { label: "Server", value: "8-Core VPS" },
      { label: "Duration", value: "1 Year" },
    ],
    featured: true,
    accentOklch: "oklch(0.55 0.12 60)",
  },
  {
    slug: "bansl-ecommerce",
    title: "Bansl E-commerce",
    subtitle: "Modern Next.js & TypeScript storefront foundation",
    summary:
      "Built a lightweight, extendable Next.js e-commerce starter template featuring a responsive product grid, modals, and smooth Motion transitions.",
    client: "Bansl Starter Template",
    role: "Front-End Architect & UI Developer",
    year: "2025",
    publishedAt: "05-06-2025",
    category: "Next.js & React",
    builtWith: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI", "Motion"],
    image: "/projects/bansl-ecommerce.png",
    liveUrl: "https://bansl-ecommerce-store.vercel.app",
    challenge:
      "When launching online stores or MVPs, teams often lose days setting up layout responsiveness, routing, accessible modals, and transition polish before implementing domain features.",
    solution:
      "Engineered a clean, modular Next.js App Router storefront foundation in TypeScript using Shadcn UI primitives, Tailwind CSS styling, and restrained Motion page transitions designed to plug cleanly into any backend or CMS.",
    outcomes: [
      "Responsive product grid and accessible modal primitives via Shadcn UI",
      "Smooth Motion layout transitions with zero unnecessary runtime bloat",
      "Strict TypeScript folder structure ready for API or headless CMS wiring",
    ],
    metrics: [
      { label: "Stack", value: "Next.js + TS" },
      { label: "UI System", value: "Shadcn + TW" },
      { label: "Status", value: "Live Demo" },
    ],
    gallery: [
      { src: "/projects/story/bansl-ecommerce-1.jpg", title: "Storefront home", caption: "A clean hero with category navigation, search, account and cart." },
      { src: "/projects/story/bansl-ecommerce-3.jpg", title: "Blog", caption: "Posts laid out in a card grid, with a recent posts section." },
    ],
    featured: true,
    accentOklch: "oklch(0.56 0.11 160)",
  },
  {
    slug: "good-lawyer",
    title: "Good Lawyer",
    subtitle: "Lightweight Next.js legal brand site & motion landing",
    summary:
      "Built a fast, responsive landing page and supporting pages for Good Lawyer using Next.js, Tailwind CSS, and Motion.",
    client: "Good Lawyer",
    role: "Front-End Developer",
    year: "2024",
    publishedAt: "12-09-2024",
    category: "Next.js & React",
    builtWith: ["Next.js", "Tailwind CSS", "Motion"],
    image: "/projects/good-lawyer-banner.png",
    liveUrl: "https://good-lawyers.vercel.app/",
    challenge:
      "Good Lawyer needed a trustworthy, modern landing page and supporting subpages that loaded fast, felt refined, and remained simple to maintain.",
    solution:
      "Developed the site in Next.js and Tailwind CSS with subtle Motion entrance transitions that elevate readability without distracting visitors from key legal service CTAs.",
    outcomes: [
      "Fast-loading landing page plus consistent supporting pages",
      "Subtle GPU-friendly Motion choreography tuned for clarity",
      "SEO-structured markup and responsive layouts across devices",
    ],
    metrics: [
      { label: "Framework", value: "Next.js" },
      { label: "Motion", value: "Motion" },
      { label: "Focus", value: "Speed & SEO" },
    ],
    gallery: [
      { src: "/projects/story/good-lawyer-1.jpg", title: "Hero", caption: "A bold dark opening with an animated headline." },
      { src: "/projects/story/good-lawyer-2.jpg", title: "Services", caption: "Card sections for finding a lawyer and popular services." },
      { src: "/projects/story/good-lawyer-3.jpg", title: "About", caption: "Large editorial type that explains who the network is." },
    ],
    featured: true,
    accentOklch: "oklch(0.54 0.095 215)",
  },
  {
    slug: "mahindra-accelo",
    title: "Mahindra Accelo",
    subtitle: "9-page pixel-perfect enterprise web build",
    summary:
      "Developed a 9-page, pixel-perfect website for Mahindra Accelo from Figma designs with custom carousels, parallax effects, and an interactive factory map.",
    client: "Mahindra Accelo (Mahindra Group)",
    role: "Front-End Developer",
    year: "2023",
    publishedAt: "05-06-2023",
    category: "Enterprise & Brand",
    builtWith: ["HTML", "CSS", "JavaScript"],
    image: "/projects/mahindra-accelo-banner.png",
    liveUrl: "https://www.mahindraaccelo.com/home",
    challenge:
      "Mahindra Accelo required translating detailed multi-page Figma specifications into a 9-page production website featuring rich carousels, layered parallax, and an interactive factory location map without sacrificing load performance.",
    solution:
      "Crafted each of the 9 pages from scratch with clean HTML, CSS, and vanilla JavaScript, building tailored multi-variant carousels, lightweight scroll parallax, and an interactive map highlighting factory locations.",
    outcomes: [
      "9 fully responsive, pixel-accurate pages matching Figma specs",
      "Multiple custom carousels engineered for diverse content sections",
      "Interactive factory location map with smooth responsive controls",
    ],
    metrics: [
      { label: "Scope", value: "9 Pages" },
      { label: "Source", value: "Figma Spec" },
      { label: "Feature", value: "Location Map" },
    ],
    featured: true,
    accentOklch: "oklch(0.55 0.14 25)",
  },
  {
    slug: "360-one",
    title: "360.one",
    subtitle: "6-page wealth & enterprise brand experience",
    summary:
      "Built a 6-page, pixel-perfect website for 360.one from Adobe XD designs with custom carousels, parallax depth, and responsive precision.",
    client: "360.one",
    role: "Front-End Developer",
    year: "2023",
    publishedAt: "28-03-2023",
    category: "Enterprise & Brand",
    builtWith: ["HTML", "CSS", "JavaScript"],
    image: "/projects/360one-banner.png",
    liveUrl: "https://360.one/",
    challenge:
      "360.one needed a high-craft 6-page web presence built directly from intricate Adobe XD layouts, combining dynamic carousel storytelling with subtle parallax while keeping pages crisp and fast.",
    solution:
      "Built all 6 pages cleanly from scratch using HTML, CSS, and JavaScript, pairing custom modular carousels with performance-conscious parallax interactions across desktop, tablet, and mobile.",
    outcomes: [
      "6 responsive, pixel-accurate pages aligned to Adobe XD specs",
      "Multiple bespoke carousel systems tailored per content block",
      "Smooth parallax layers with fast initial load performance",
    ],
    metrics: [
      { label: "Scope", value: "6 Pages" },
      { label: "Source", value: "Adobe XD" },
      { label: "Delivery", value: "Production" },
    ],
    featured: true,
    accentOklch: "oklch(0.52 0.08 175)",
  },
  {
    slug: "airzones",
    title: "Airzones",
    subtitle: "Animated React & SCSS product landing site",
    summary:
      "Built a lightweight React and SCSS landing experience with subtle parallax effects, plus Contact and Coming Soon pages for Airzones.",
    client: "Airzones",
    role: "Front-End Developer",
    year: "2024",
    publishedAt: "28-05-2024",
    category: "Next.js & React",
    builtWith: ["React", "SCSS"],
    image: "/projects/airzones-banner.png",
    liveUrl: "https://airzones-3.vercel.app/",
    challenge:
      "Airzones wanted a fresh, interactive React landing page and supporting routes that felt animated and alive without adding heavy visual clutter.",
    solution:
      "Implemented the experience using React and modular SCSS, pairing subtle scroll parallax and micro-animations with dedicated Contact and Coming Soon pages for future expansion.",
    outcomes: [
      "Clean animated React landing page with modular SCSS architecture",
      "Dedicated Contact and Coming Soon routes ready for scale",
      "Consistent responsive flow across mobile, tablet, and desktop",
    ],
    metrics: [
      { label: "Stack", value: "React + SCSS" },
      { label: "Routes", value: "Multi-Page" },
      { label: "Motion", value: "Parallax" },
    ],
    gallery: [
      { src: "/projects/story/airzones-1.jpg", title: "Landing hero", caption: "Headline, product mockup and call to action." },
      { src: "/projects/story/airzones-2.jpg", title: "Ratings", caption: "Cards showing air quality ratings for different spaces." },
      { src: "/projects/story/airzones-3.jpg", title: "Platform", caption: "The monitoring platform presented beside its key points." },
    ],
    featured: false,
    accentOklch: "oklch(0.58 0.11 230)",
  },
  {
    slug: "spinach",
    title: "Spinach",
    subtitle: "Minimal GSAP-choreographed brand landing page",
    summary:
      "Built a clean, minimal, fast-loading landing page for Spinach using HTML, CSS, JavaScript, and GSAP.",
    client: "Spinach",
    role: "Front-End Developer",
    year: "2023",
    publishedAt: "05-02-2023",
    category: "Landing Pages",
    builtWith: ["HTML", "CSS", "JavaScript", "GSAP"],
    image: "/projects/spinach-banner.png",
    liveUrl: "https://project-334-spinach.vercel.app/home.html",
    challenge:
      "Spinach needed an uncluttered, minimal brand landing page that loaded instantaneously and communicated clearly across screen sizes.",
    solution:
      "Constructed a lightweight single-page build with HTML, CSS, JavaScript, and GSAP choreography, keeping markup lean and transitions crisp.",
    outcomes: [
      "Minimal, fast-loading single-page architecture",
      "GSAP motion polish without heavy framework overhead",
      "Clean responsive structure easy to extend or maintain",
    ],
    metrics: [
      { label: "Engine", value: "GSAP" },
      { label: "Footprint", value: "Lightweight" },
      { label: "Layout", value: "Single Page" },
    ],
    gallery: [
      { src: "/projects/story/spinach-1.jpg", title: "Opening screen", caption: "A full-width visual with minimal navigation." },
      { src: "/projects/story/spinach-2.jpg", title: "Story", caption: "Large centred type carries the message." },
      { src: "/projects/story/spinach-3.jpg", title: "Principles", caption: "Dark tiles introduce the design ideas." },
    ],
    featured: false,
    accentOklch: "oklch(0.56 0.12 145)",
  },
  {
    slug: "export-planets",
    title: "Export Planets",
    subtitle: "12-section conversion-focused landing site",
    summary:
      "Built a structured, mobile-first 12-section landing page for Export Planets using HTML, CSS, and JavaScript.",
    client: "Export Planets",
    role: "Front-End Developer",
    year: "2022",
    publishedAt: "02-04-2022",
    category: "Landing Pages",
    builtWith: ["HTML", "CSS", "JavaScript"],
    image: "/projects/export-planets-banner.png",
    liveUrl: "https://export-planets-d1efe.web.app/aboutUs.html",
    challenge:
      "Export Planets needed a clear, conversion-oriented landing page organizing 12 distinct content sections into a responsive, lightweight flow.",
    solution:
      "Developed the 12-section page mobile-first with semantic HTML, disciplined CSS spacing cadence, and purposeful JavaScript interactions for speed and clarity.",
    outcomes: [
      "12 structured responsive sections with consistent vertical rhythm",
      "Lightweight zero-framework footprint for rapid first paint",
      "Mobile-first layout verified across breakpoints",
    ],
    metrics: [
      { label: "Sections", value: "12 Blocks" },
      { label: "Approach", value: "Mobile-First" },
      { label: "Stack", value: "HTML/CSS/JS" },
    ],
    gallery: [
      { src: "/projects/story/export-planets-2.jpg", title: "Who they are", caption: "The four factors and a three-card introduction." },
      { src: "/projects/story/export-planets-3.jpg", title: "What they do", caption: "An icon grid of services above a full-width banner." },
    ],
    featured: false,
    accentOklch: "oklch(0.55 0.09 200)",
  },
];

export const PROJECTS: Project[] = z.array(ProjectSchema).parse(rawProjects);

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "SaaS & Performance",
  "Next.js & React",
  "Enterprise & Brand",
  "Landing Pages",
];

export function getAllProjects(): Project[] {
  return PROJECTS;
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): Project {
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
