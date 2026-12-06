// Language routing: English lives at the root (/solutions), the other languages
// under a prefix (/fr/solutions). Used by pages, links, metadata and the sitemap.
import type { Lang } from "@/lib/content";

export const LANGS: Lang[] = ["en", "fr", "wo", "es", "pt", "sw"];
export const DEFAULT_LANG: Lang = "en";
export const PREFIXED_LANGS: Lang[] = LANGS.filter((l) => l !== DEFAULT_LANG);

// Open Graph locale for each language.
export const OG_LOCALE: Record<Lang, string> = {
  en: "en_US",
  fr: "fr_FR",
  wo: "wo_SN",
  es: "es_ES",
  pt: "pt_PT",
  sw: "sw_KE",
};

export function isLang(value: string): value is Lang {
  return (LANGS as string[]).includes(value);
}

/** "/solutions" in a given language: "/solutions" in English, "/fr/solutions" in French. */
export function localePath(lang: Lang, path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (lang === DEFAULT_LANG) return p;
  return p === "/" ? `/${lang}` : `/${lang}${p}`;
}

/** Language of a URL path: "/fr/tech" gives "fr", "/tech" gives "en". */
export function langFromPath(pathname: string): Lang {
  const seg = pathname.split("/")[1] ?? "";
  return isLang(seg) && seg !== DEFAULT_LANG ? seg : DEFAULT_LANG;
}

/** Path without its language prefix: "/fr/tech" gives "/tech", "/fr" gives "/". */
export function stripLocale(pathname: string): string {
  const lang = langFromPath(pathname);
  if (lang === DEFAULT_LANG) return pathname.replace(/\/$/, "") || "/";
  const rest = pathname.slice(lang.length + 1).replace(/\/$/, "");
  return rest || "/";
}
