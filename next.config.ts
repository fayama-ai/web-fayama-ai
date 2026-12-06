import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  experimental: {
    // One 404 page for every language (the site has one root layout per language).
    globalNotFound: true,
  },
};

export default nextConfig;
