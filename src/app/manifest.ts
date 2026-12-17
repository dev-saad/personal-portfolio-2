import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PORTFOLIO_DATA.name} — Portfolio`,
    short_name: PORTFOLIO_DATA.name,
    description: PORTFOLIO_DATA.positioning,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f6f2",
    theme_color: "#1b241f",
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
