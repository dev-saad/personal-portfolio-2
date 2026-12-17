import { PortfolioProfileSchema, type PortfolioProfile } from "./schema";

const rawPortfolio: PortfolioProfile = {
  name: "Saad Karim",
  monogram: "SK",
  role: "Front-End Developer & Creative Engineer",
  headlineLead: "Engineering fast,",
  headlineHighlight: "tactile",
  headlineTail: "web interfaces.",
  positioning:
    "Freelance front-end developer with 5+ years of experience building clean, responsive, and high-performance websites, web apps, and interactive experiences with React, Next.js, and modern motion systems.",
  availability: "Available for freelance & select builds",
  email: "hi@alsaadkarim.com",
  whatsappNumber: "+8801784188687",
  whatsappUrl: "https://wa.me/8801784188687",
  siteUrl: "https://alsaadkarim.com",
  handle: "@alsaadkarim",
  locationLabel: "Bangladesh · Remote Worldwide",
  timezone: "Asia/Dhaka",
  portraitSrc: "/images/saad-profile.png",
  ogImageSrc: "/images/saad-social-profile.png",
  web3formsAccessKey: "935e1125-bde7-4655-853d-b6d2d5629bf3",
  aboutParagraphs: [
    "I am Saad Karim, a freelance front-end developer with 5+ years of experience turning Figma and Adobe XD designs into fast, clean, and responsive websites.",
    "I have helped brands including Mahindra Accelo and 360.one ship multi-page production sites, alongside React and Next.js landing pages, e-commerce starters, and interactive web applications.",
    "My focus stays consistent across every project: clean semantic architecture, smooth GPU-friendly motion, cross-browser reliability, and Core Web Vitals optimization—whether building from scratch or elevating an existing site.",
  ],
  coreProofPoints: [
    "5+ years of experience in front-end web development",
    "Proficient in HTML, CSS, JavaScript, and TypeScript",
    "Production experience with React, Next.js, Vue.js, and Tailwind CSS",
    "Responsive architecture and cross-browser precision",
    "RESTful API integration, state management, and Git workflows",
    "Technical SEO foundations and performance tuning",
  ],
  stats: [
    { label: "Experience", value: "5+ Years" },
    { label: "Case Studies", value: "7 Shipped" },
    { label: "Largest Build", value: "9 Pages" },
  ],
  process: [
    {
      step: "01",
      title: "Discovery & Scope",
      subtitle: "Clarifying goals & constraints",
      description:
        "Reviewing brand direction, design files (Figma or Adobe XD), content hierarchy, and technical requirements before writing a single line of code.",
      deliverables: ["Technical Audit", "Page Architecture", "Milestone Plan"],
    },
    {
      step: "02",
      title: "UX & Structure",
      subtitle: "Semantic layout & flows",
      description:
        "Mapping responsive grids, navigation paths, and accessible landmark structure so every screen reads clearly from 390px mobile to wide desktop.",
      deliverables: ["Grid System", "Route Structure", "A11y Landmarks"],
    },
    {
      step: "03",
      title: "UI & Motion Systems",
      subtitle: "Design tokens & choreography",
      description:
        "Establishing OKLCH color tokens, fluid typography scales, and purposeful motion curves using Motion and GSAP without sacrificing clarity.",
      deliverables: ["Design Tokens", "Motion Timing", "Interactive States"],
    },
    {
      step: "04",
      title: "Engineering & 3D",
      subtitle: "React, Next.js & WebGL",
      description:
        "Building modular Server and Client components in TypeScript, integrating REST APIs, forms, and GPU-safe Three.js / GLSL details with graceful fallbacks.",
      deliverables: ["Next.js App Router", "Typed Components", "WebGL Layer"],
    },
    {
      step: "05",
      title: "Performance & SEO",
      subtitle: "Speed, metadata & QA",
      description:
        "Tuning bundle splitting, image formats, structured JSON-LD metadata, keyboard navigation, and cross-browser checks across viewports.",
      deliverables: ["Core Web Vitals", "Metadata & Schema", "Playwright QA"],
    },
    {
      step: "06",
      title: "Launch & Care",
      subtitle: "Deployment & iteration",
      description:
        "Shipping cleanly to Vercel or your preferred host with analytics active, zero console errors, and clean maintainable code ready to scale.",
      deliverables: ["Production Deploy", "Clean Handoff", "Post-Launch Polish"],
    },
  ],
  capabilities: [
    {
      index: "01",
      title: "Frontend Engineering",
      summary: "Production web apps and multi-page sites built with strict TypeScript and clean component boundaries.",
      items: ["Next.js", "React", "Vue.js", "TypeScript", "JavaScript", "HTML5"],
    },
    {
      index: "02",
      title: "Styling & Design Systems",
      summary: "Pixel-accurate implementation from Figma and Adobe XD into scalable CSS architectures.",
      items: ["Tailwind CSS", "SCSS / SASS", "CSS3", "Shadcn UI", "MUI", "BEM"],
    },
    {
      index: "03",
      title: "Motion & Creative WebGL",
      summary: "Smooth scroll choreography, physics micro-interactions, and GPU-safe shader surfaces.",
      items: ["Motion", "GSAP & ScrollTrigger", "Lenis", "Three.js & R3F", "Custom GLSL"],
    },
    {
      index: "04",
      title: "State, Data & Workflow",
      summary: "Predictable client state, validated forms, typed schemas, and reliable shipping workflows.",
      items: ["Zustand", "Redux", "React Query", "Zod", "Supabase", "Drizzle", "Git"],
    },
  ],
  stackTicker: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "GSAP",
    "Motion",
    "Three.js",
    "Vue.js",
    "Zustand",
    "Zod",
    "Supabase",
    "Drizzle",
    "Neon",
    "Amazon AWS",
    "Cloudflare",
    "Figma",
  ],
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Vue.js",
    "Tailwind CSS",
    "SASS",
    "Shadcn",
    "MUI",
    "BEM",
    "Redux",
    "React Query",
    "React Router",
    "Zustand",
    "Motion",
    "GSAP",
    "Three.js",
    "Supabase",
    "Drizzle",
    "WordPress",
    "Git",
  ],
  tools: ["VS Code", "Figma", "GitHub", "Postman", "Slack", "Brave"],
  testimonials: [
    {
      id: "karan-shah",
      name: "Karan Shah",
      context: "React & Next.js Front-End Collaboration",
      quote:
        "I had the pleasure of working with Saad on a complex front-end project using React and Next.js. He quickly understood our requirements and translated them into clean, efficient code. His attention to detail, timely communication, and proactive attitude made the collaboration seamless. Saad consistently delivered high-quality work ahead of deadlines and brought valuable suggestions to the table. I highly recommend him for any modern web development project.",
    },
    {
      id: "creffio-philip",
      name: "Creffio Philip",
      context: "Client Engagement",
      quote:
        "Saad is great to work with! Amazing talent and quick turnaround! HIGHLY RECOMMENDED!",
    },
  ],
  socials: [
    { name: "GitHub", href: "https://github.com/dev-saad", handle: "@dev-saad" },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/alsaadkarim/",
      handle: "in/alsaadkarim",
    },
    { name: "X", href: "https://x.com/alsaadkarim", handle: "@alsaadkarim" },
    {
      name: "Behance",
      href: "https://www.behance.net/alsaadkarim",
      handle: "behance/alsaadkarim",
    },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

export const PORTFOLIO_DATA = PortfolioProfileSchema.parse(rawPortfolio);
