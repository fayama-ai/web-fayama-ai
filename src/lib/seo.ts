// Page titles, descriptions and language alternates, built from the site content
// so that every language version has its own metadata.
import type { Metadata, Viewport } from "next";
import { CONTENT, type Lang } from "@/lib/content";
import { getRoadmap } from "@/lib/roadmap";
import { getSourcesText } from "@/lib/sources";
import { LANGS, OG_LOCALE, localePath } from "@/lib/locale";
import { SITE_URL } from "@/lib/site";

export const PAGES = ["/", "/solutions", "/tech", "/impact", "/roadmap", "/about", "/contact", "/sources"] as const;
export type PagePath = (typeof PAGES)[number];

export const VIEWPORT: Viewport = { themeColor: "#3E6B2F" };

// Share image for social networks and messaging apps (1200 x 630).
const SHARE_IMAGE = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: "FAYAMA.AI - Intelligence for a Food-Secure Africa",
};

function siteTitle(lang: Lang): string {
  return `FAYAMA.AI - ${CONTENT[lang].footer.tagline}`;
}

function pageText(lang: Lang, path: PagePath): { title: string; description: string } {
  const c = CONTENT[lang];
  // Wolof has no About text yet and shows the French one.
  const about = c.about ?? (lang === "wo" ? CONTENT.fr.about : CONTENT.en.about);
  switch (path) {
    case "/":
      return { title: siteTitle(lang), description: c.hero.sub };
    case "/solutions":
      return { title: c.nav.solutions, description: c.solutions.sub };
    case "/tech":
      return { title: c.nav.tech, description: c.tech.sub };
    case "/impact":
      return { title: c.nav.impact, description: c.serve.sub };
    case "/roadmap":
      return { title: getRoadmap(lang).title, description: getRoadmap(lang).sub };
    case "/about":
      return { title: c.nav.about, description: about?.hero.body ?? c.hero.sub };
    case "/contact":
      return { title: c.nav.contact, description: c.contact.body };
    case "/sources":
      return { title: getSourcesText(lang).title, description: getSourcesText(lang).sub };
  }
}

/** Language alternates of a page, for <link rel="alternate" hreflang> and the sitemap. */
export function languageAlternates(path: PagePath): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[l] = localePath(l, path);
  languages["x-default"] = localePath("en", path);
  return languages;
}

/** Metadata shared by every page of a language (set in the root layouts). */
export function siteMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: siteTitle(lang), template: "%s · FAYAMA.AI" },
    description: CONTENT[lang].hero.sub,
    authors: [{ name: "Aboubacar HEMA" }],
    twitter: { card: "summary_large_image" },
  };
}

/** Metadata of one page in one language: title, description, canonical URL and alternates. */
export function pageMetadata(lang: Lang, path: PagePath): Metadata {
  const { title, description } = pageText(lang, path);
  const url = localePath(lang, path);
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: "FAYAMA.AI",
      title: path === "/" ? title : `${title} · FAYAMA.AI`,
      description,
      url,
      locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE.url] },
  };
}
