import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/projects",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/projects/:slug([a-z0-9-]+)",
        destination: "/work/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
