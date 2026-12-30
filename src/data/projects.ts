import { z } from "zod";
import { ProjectSchema, type Project, type ProjectCategory } from "./schema";

const rawProjects: Project[] = [
  {
    slug: "haulta",
    inside: {"note": "Real screens from Haulta, showing a store filled with test data. No customer information.", "shots": [{"src": "/projects/live/haulta-inside-1.webp", "title": "Dashboard", "caption": "Revenue, profit, delivery rate and cash on delivery at a glance."}, {"src": "/projects/live/haulta-inside-2.webp", "title": "Sales and order funnel", "caption": "Daily sales trend beside where orders drop off."}, {"src": "/projects/live/haulta-inside-3.webp", "title": "Orders", "caption": "Every order with its status, from approved to delivered."}, {"src": "/projects/live/haulta-inside-4.webp", "title": "Profit and loss", "caption": "From gross sales down to profit, line by line."}, {"src": "/projects/live/haulta-inside-5.webp", "title": "Reports", "caption": "A catalog of 39 reports on sales, couriers, stock and team."}, {"src": "/projects/live/haulta-inside-6.webp", "title": "Products", "caption": "Catalog, variants, prices and low-stock flags."}]},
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
    featured: true,
    gallery: [{"src": "/projects/live/haulta-0.webp", "title": "Home page", "caption": "The product explained in one screen, with a free trial button."}, {"src": "/projects/live/haulta-2.webp", "title": "Orders", "caption": "The order list shown with sample data."}, {"src": "/projects/live/haulta-f.webp", "title": "Features and reports", "caption": "Each module with the screen that goes with it."}, {"src": "/projects/live/haulta-p.webp", "title": "Ads profit", "caption": "A page for one problem: what each order really costs in ads."}, {"src": "/projects/live/haulta-3.webp", "title": "Abandoned carts", "caption": "How an unfinished checkout becomes an order."}],
    features: [{"title": "One order queue", "text": "Shopify, WooCommerce, CartFlows, Elementor and manual orders land in the same list."}, {"title": "Warehouse stock", "text": "Stock is reserved per order, with transfers, low-stock alerts and supplier purchasing."}, {"title": "Courier booking", "text": "Pathao, Steadfast, RedX and CarryBee, with cash-on-delivery reconciliation."}, {"title": "Profit and ads", "text": "Meta, Google and TikTok ads analytics next to 36 built-in reports."}, {"title": "Recovering lost sales", "text": "Abandoned checkouts are captured so a team can call them back."}, {"title": "Team and security", "text": "Two-factor sign-in, custom roles, audit logs and plans with usage limits."}],
    forYou: "Need a dashboard or SaaS with accounts, roles and reports? I have built one as my own product.",
    mobileShot: "/projects/live/haulta-m.webp",
    accentOklch: "oklch(0.55 0.11 165)",
  },
  {
    slug: "soldword",
    inside: {"note": "Real screens from the SoldWord app with made-up listings. The drafts shown are template samples.", "shots": [{"src": "/projects/live/soldword-inside-1.webp", "title": "Dashboard", "caption": "Recent listings, with a check on each draft's wording."}, {"src": "/projects/live/soldword-inside-2.webp", "title": "New listing", "caption": "Fill in the property and paste your walkthrough notes."}, {"src": "/projects/live/soldword-inside-3.webp", "title": "Drafts", "caption": "Listing description, social post and buyer email, each fair-housing checked."}, {"src": "/projects/live/soldword-inside-4.webp", "title": "Listings", "caption": "Every listing saved, newest first, with flagged wording marked."}]},
    title: "SoldWord",
    subtitle: "Listing drafts for real estate agents",
    summary:
      "Building SoldWord, a listing tool for real estate agents: walkthrough notes and photos go in, an MLS description, social post and buyer email come out, with a fair-housing wording check.",
    client: "Own product",
    role: "Creator & Developer",
    year: "2026",
    category: "SaaS & Performance",
    builtWith: ["Next.js", "Supabase", "Drizzle ORM"],
    image: "/projects/soldword-banner.png",
    liveUrl: "https://soldword.haulta.com",
    challenge:
      "After a showing, an agent still has to write the same home up three times, and a single phrase can raise a fair-housing problem.",
    solution:
      "Built a web app that takes the agent's notes and up to 4 photos, drafts all three texts around saved writing examples, and flags risky wording with a safer rewrite before anything is published.",
    outcomes: [
      "MLS description, social post and buyer email from one set of notes",
      "Fair-housing and agent-pay wording check on every draft",
      "Free listing check on the home page, with no sign-up",
      "Accounts with saved writing examples and listing history",
    ],
    metrics: [
      { label: "Model", value: "SaaS" },
      { label: "Drafts", value: "3 per Listing" },
      { label: "Photos", value: "Up to 4" },
    ],
    featured: true,
    gallery: [{"src": "/projects/live/soldword-0.webp", "title": "Home page", "caption": "What the tool does, with a free start."}, {"src": "/projects/live/soldword-1.webp", "title": "Free listing check", "caption": "Paste a listing and see which phrases to fix."}, {"src": "/projects/live/soldword-3.webp", "title": "How it works", "caption": "From notes to checked drafts."}],
    features: [{"title": "Three drafts", "text": "MLS description, social post and buyer email from the same notes."}, {"title": "Wording check", "text": "Flags fair-housing and agent-pay phrases and suggests a rewrite."}, {"title": "Saved voice", "text": "Past listings are saved as writing examples for new drafts."}, {"title": "Photos", "text": "Up to 4 photos can go in with the notes."}],
    forYou: "Have a SaaS idea that needs accounts, a focused workflow and a clear landing page? This is my own product, built that way.",
    mobileShot: "/projects/live/soldword-m.webp",
    accentOklch: "oklch(0.62 0.17 45)",
  },
  {
    slug: "need2buy",
    title: "Need2Buy",
    subtitle: "WordPress VPS operations and performance tuning",
    summary:
      "Handled the WordPress VPS for Need2Buy, an online retail store, and optimised it to handle 40,000 to 50,000 daily visitors.",
    client: "Need2Buy",
    role: "WordPress VPS & Performance Engineer",
    year: "2025",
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
    gallery: [{"src": "/projects/live/need2buy-0.webp", "title": "The store today", "caption": "A screen from the live store. My work was the server behind it, not the page design."}, {"src": "/projects/live/need2buy-1.webp", "title": "Product traffic", "caption": "Offer and product grids served by the store."}, {"src": "/projects/live/need2buy-s.webp", "title": "Shop catalogue", "caption": "The full catalogue page on the live store."}],
    features: [{"title": "Server management", "text": "Looked after the store's 8-core VPS."}, {"title": "Traffic tuning", "text": "Optimised the server to handle 40,000 to 50,000 daily visitors."}],
    forYou: "Store slowing down or falling over when traffic climbs? I have tuned a server for 40,000 to 50,000 daily visitors.",
    mobileShot: "/projects/live/need2buy-m.webp",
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
    features: [{"title": "Storefront pages", "text": "Home, products, blog and checkout pages."}, {"title": "Category navigation", "text": "Browse by furniture type, with search, account and cart."}, {"title": "Modals and grid", "text": "Responsive product grid and accessible dialogs with Shadcn UI."}, {"title": "Ready to connect", "text": "Typed structure that can plug into a backend or CMS."}],
    forYou: "Starting an online store? I can give you a clean storefront to build on.",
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
    featured: true,
    gallery: [{"src": "/projects/live/goodlawyer-0.webp", "title": "Hero", "caption": "A dark opening with an animated headline."}, {"src": "/projects/live/goodlawyer-1.webp", "title": "Services", "caption": "Cards for the problems people arrive with."}, {"src": "/projects/live/goodlawyer-2.webp", "title": "Who we are", "caption": "Large editorial type that explains the network."}, {"src": "/projects/live/goodlawyer-3.webp", "title": "Service list", "caption": "Expandable list of legal services."}],
    features: [{"title": "Search up front", "text": "The hero asks what kind of lawyer the visitor needs."}, {"title": "Practice area pages", "text": "Separate pages for business, immigration, injury and compensation work."}, {"title": "Clear explanation", "text": "Sections for services, how it works and why to choose them."}, {"title": "Contact form", "text": "Visitors send their details and pick a service category."}, {"title": "Motion with a purpose", "text": "An animated headline and entrance transitions."}],
    forYou: "Need a service business site that explains what you do and collects enquiries? This is that job.",
    mobileShot: "/projects/live/goodlawyer-m.webp",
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
    year: "2020 - 2022",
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
    gallery: [{"src": "/projects/live/mahindra-0.webp", "title": "Home", "caption": "The live home page, captured December 2026."}, {"src": "/projects/live/mahindra-r.webp", "title": "Interactive map", "caption": "Plant locations with a details panel."}, {"src": "/projects/live/mahindra-1.webp", "title": "Businesses", "caption": "Large image panels for each business."}, {"src": "/projects/live/mahindra-2.webp", "title": "Carousel", "caption": "A carousel section on the live site."}, {"src": "/projects/live/mahindra-w.webp", "title": "Who we are", "caption": "An inner page hero with key figures."}],
    features: [{"title": "9 pages from Figma", "text": "Built from scratch in HTML, CSS and JavaScript."}, {"title": "Custom carousels", "text": "Several variants for different kinds of content."}, {"title": "Factory map", "text": "An interactive map of plant locations with details on click."}, {"title": "Parallax", "text": "Layered scroll effects without a framework."}],
    forYou: "Have a detailed Figma design for a company site? I can build it page by page, including the hard interactive parts.",
    mobileShot: "/projects/live/mahindra-m.webp",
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
    gallery: [{"src": "/projects/live/one360-a.webp", "title": "About", "caption": "The live site in December 2026. It may have changed since delivery."}, {"src": "/projects/live/one360-h.webp", "title": "Home", "caption": "The live home page in December 2026."}],
    features: [{"title": "6 pages from Adobe XD", "text": "Built from scratch in HTML, CSS and JavaScript."}, {"title": "Carousel systems", "text": "Different carousels for different content blocks."}, {"title": "Parallax", "text": "Smooth layers that keep the first load fast."}, {"title": "Every screen size", "text": "Desktop, tablet and phone layouts."}],
    forYou: "Need a polished brand site from Adobe XD or Figma? I have built one for a wealth management firm.",
    mobileShot: "/projects/live/one360-m.webp",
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
    featured: false,
    gallery: [{"src": "/projects/live/airzones-0.webp", "title": "Hero", "caption": "Headline, product and call to action."}, {"src": "/projects/live/airzones-1.webp", "title": "Platform", "caption": "The monitoring platform beside its key points."}, {"src": "/projects/live/airzones-2.webp", "title": "Dashboard", "caption": "App screens with a short feature list."}, {"src": "/projects/live/airzones-3.webp", "title": "Reports", "caption": "The impact report presented simply."}],
    features: [{"title": "Product landing page", "text": "The app and its ratings explained with device mock-ups."}, {"title": "Extra pages", "text": "Contact and Coming Soon routes."}, {"title": "Parallax and micro-motion", "text": "Subtle movement that guides the eye."}, {"title": "Modular SCSS", "text": "Styles that are easy to extend."}],
    forYou: "Launching an app or product? I can build the landing page that shows it off.",
    mobileShot: "/projects/live/airzones-m.webp",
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
    featured: false,
    gallery: [{"src": "/projects/live/spinach-0.webp", "title": "Opening screen", "caption": "A full-width visual with minimal navigation."}, {"src": "/projects/live/spinach-1.webp", "title": "Principles", "caption": "Tiles that introduce the design ideas."}, {"src": "/projects/live/spinach-3.webp", "title": "Services", "caption": "A clean numbered list."}],
    features: [{"title": "GSAP motion", "text": "Scroll-timed animation."}, {"title": "Type-led design", "text": "Large statements carry the message."}, {"title": "Lightweight build", "text": "HTML, CSS and JavaScript."}, {"title": "Responsive", "text": "Works from phone to desktop."}],
    forYou: "Want a studio or brand page with real movement and no heavy framework? This is how I do it.",
    mobileShot: "/projects/live/spinach-m.webp",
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
    featured: false,
    gallery: [{"src": "/projects/live/exportplanets-1.webp", "title": "Who they are", "caption": "Four factors and a three-card introduction."}, {"src": "/projects/live/exportplanets-2.webp", "title": "Why choose them", "caption": "Reasons beside full-width imagery."}, {"src": "/projects/live/exportplanets-3.webp", "title": "Buyer benefits", "caption": "Benefit lists with supporting images."}],
    features: [{"title": "12 sections", "text": "One page that answers questions in order."}, {"title": "Two audiences", "text": "Separate benefits for sellers and buyers."}, {"title": "Mobile-first", "text": "Designed for phones, then widened."}, {"title": "No framework", "text": "HTML, CSS and JavaScript only."}],
    forYou: "Need a long landing page that walks buyers and sellers to sign up? I built one with 12 sections.",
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
