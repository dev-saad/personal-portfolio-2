import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${PORTFOLIO_DATA.siteUrl}/sitemap.xml`,
  };
}
