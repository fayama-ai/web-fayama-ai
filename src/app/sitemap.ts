import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://fayama-ai.netlify.app";
const PAGES = ["", "/solutions", "/tech", "/impact", "/about", "/roadmap", "/sources", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${BASE}${path}` }));
}
