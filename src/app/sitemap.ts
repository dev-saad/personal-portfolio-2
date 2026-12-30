import { PORTFOLIO_DATA } from "@/data/portfolio";
import { getAllProjects } from "@/data/projects";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = PORTFOLIO_DATA.siteUrl;
  const staticRoutes = ["", "/work", "/products", "/about", "/contact"].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.85,
  }));

  const projectRoutes = getAllProjects().map((project) => ({
    url: `${base}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...projectRoutes];
}
