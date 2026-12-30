import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PORTFOLIO_DATA.name} — Portfolio`,
    short_name: PORTFOLIO_DATA.name,
    description: PORTFOLIO_DATA.positioning,
    start_url: "/",
    display: "standalone",
    background_color: "#0f0a0a",
    theme_color: "#8f1d1a",
    icons: [
      {
        src: "/images/favicon-light.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/favicon-dark.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
