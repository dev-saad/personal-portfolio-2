import { z } from "zod";

export const ProjectCategorySchema = z.enum([
  "SaaS & Performance",
  "Next.js & React",
  "Enterprise & Brand",
  "Landing Pages",
]);

export const ProjectMetricSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

export const ProjectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  summary: z.string().min(1),
  client: z.string().min(1),
  role: z.string().min(1),
  year: z.string().min(4),
  publishedAt: z.string().min(1).optional(),
  category: ProjectCategorySchema,
  builtWith: z.array(z.string().min(1)).min(1),
  image: z.string().startsWith("/"),
  liveUrl: z.string().url().optional(),
  challenge: z.string().min(1),
  solution: z.string().min(1),
  outcomes: z.array(z.string().min(1)).min(1),
  metrics: z.array(ProjectMetricSchema).min(1),
  featured: z.boolean(),
  /** Optional walkthrough screens. Drop files in /public/projects/story and list them here. */
  gallery: z
    .array(z.object({ src: z.string().startsWith("/"), title: z.string().min(1), caption: z.string().min(1) }))
    .optional(),
  /** Screens from inside the app (1280x720), with a note on what data they show. */
  inside: z
    .object({
      note: z.string().min(1),
      shots: z.array(z.object({ src: z.string().startsWith("/"), title: z.string().min(1), caption: z.string().min(1) })).min(1),
    })
    .optional(),
  /** What was built, in client terms. */
  features: z.array(z.object({ title: z.string().min(1), text: z.string().min(1) })).optional(),
  /** Phone screenshot of the live site. */
  mobileShot: z.string().startsWith("/").optional(),
  /** What this project means for someone thinking of hiring. */
  forYou: z.string().optional(),
  accentOklch: z.string().min(1),
});

export const ProcessStepSchema = z.object({
  step: z.string().min(2),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  description: z.string().min(1),
  deliverables: z.array(z.string().min(1)).min(1),
});

export const CapabilityGroupSchema = z.object({
  index: z.string().min(2),
  title: z.string().min(1),
  summary: z.string().min(1),
  items: z.array(z.string().min(1)).min(1),
});

export const TestimonialSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  context: z.string().min(1),
  quote: z.string().min(1),
});

export const SocialLinkSchema = z.object({
  name: z.string().min(1),
  href: z.string().url(),
  handle: z.string().min(1),
});

export const PortfolioProfileSchema = z.object({
  name: z.string().min(1),
  monogram: z.string().min(1),
  role: z.string().min(1),
  headlineLead: z.string().min(1),
  headlineHighlight: z.string().min(1),
  headlineTail: z.string().min(1),
  positioning: z.string().min(1),
  availability: z.string().min(1),
  email: z.string().email(),
  whatsappNumber: z.string().min(1),
  whatsappUrl: z.string().url(),
  siteUrl: z.string().url(),
  cvPath: z.string().startsWith("/"),
  handle: z.string().min(1),
  locationLabel: z.string().min(1),
  timezone: z.string().min(1),
  portraitSrc: z.string().startsWith("/"),
  ogImageSrc: z.string().startsWith("/"),
  web3formsAccessKey: z.string().min(1),
  aboutParagraphs: z.array(z.string().min(1)).min(1),
  coreProofPoints: z.array(z.string().min(1)).min(1),
  stats: z.array(ProjectMetricSchema).min(1),
  process: z.array(ProcessStepSchema).length(6),
  capabilities: z.array(CapabilityGroupSchema).min(1),
  stackTicker: z.array(z.string().min(1)).min(1),
  skills: z.array(z.string().min(1)).min(1),
  tools: z.array(z.string().min(1)).min(1),
  testimonials: z.array(TestimonialSchema).min(1),
  socials: z.array(SocialLinkSchema).min(1),
  navLinks: z.array(
    z.object({
      label: z.string().min(1),
      href: z.string().startsWith("/"),
    })
  ),
});

export type Project = z.infer<typeof ProjectSchema>;
export type ProjectCategory = z.infer<typeof ProjectCategorySchema>;
export type ProcessStep = z.infer<typeof ProcessStepSchema>;
export type CapabilityGroup = z.infer<typeof CapabilityGroupSchema>;
export type Testimonial = z.infer<typeof TestimonialSchema>;
export type PortfolioProfile = z.infer<typeof PortfolioProfileSchema>;
