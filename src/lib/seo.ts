import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { Project } from "@/data/schema";

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PORTFOLIO_DATA.name,
    url: PORTFOLIO_DATA.siteUrl,
    email: PORTFOLIO_DATA.email,
    jobTitle: PORTFOLIO_DATA.role,
    sameAs: PORTFOLIO_DATA.socials.map((s) => s.href),
    knowsAbout: PORTFOLIO_DATA.skills,
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${PORTFOLIO_DATA.name} — Portfolio`,
    url: PORTFOLIO_DATA.siteUrl,
    author: {
      "@type": "Person",
      name: PORTFOLIO_DATA.name,
    },
  };
}

export function buildProjectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${PORTFOLIO_DATA.siteUrl}/work/${project.slug}`,
    ...(project.publishedAt ? { datePublished: project.year } : {}),
    author: {
      "@type": "Person",
      name: PORTFOLIO_DATA.name,
    },
    keywords: project.builtWith.join(", "),
  };
}
