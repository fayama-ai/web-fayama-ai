import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { LANGS, localePath } from "@/lib/locale";
import { PAGES, languageAlternates } from "@/lib/seo";

export const dynamic = "force-static";

// Every page in every language, each listing its translations.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([l, p]) => [l, `${SITE_URL}${p}`]),
    );
    return LANGS.map((lang) => ({
      url: `${SITE_URL}${localePath(lang, path)}`,
      alternates: { languages },
    }));
  });
}
