"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { CONTENT, type Lang, type SiteContent } from "@/lib/content";
import { PREFIXED_LANGS, isLang, localePath, stripLocale } from "@/lib/locale";

interface LanguageContextValue {
  lang: Lang;
  /** Go to the same page in another language and remember the choice. */
  setLang: (l: Lang) => void;
  c: SiteContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "fayama_lang";

/** The language comes from the URL (set by the root layout), not from storage. */
export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback(
    (l: Lang) => {
      if (!CONTENT[l] || l === lang) return;
      try {
        localStorage.setItem(STORAGE_KEY, l);
      } catch {
        /* storage unavailable: the choice is simply not remembered */
      }
      const { pathname, hash } = window.location;
      window.location.assign(localePath(l, stripLocale(pathname)) + hash);
    },
    [lang],
  );

  const value = useMemo<LanguageContextValue>(() => ({ lang, setLang, c: CONTENT[lang] }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

/** Convenience hook returning the active-language content object. */
export function useContent(): SiteContent {
  return useLanguage().c;
}

/** Returns a function that turns "/solutions" into the link for the current language. */
export function useLocalePath(): (path: string) => string {
  const { lang } = useLanguage();
  return useCallback((path: string) => localePath(lang, path), [lang]);
}

/**
 * On the English home page only: send a first-time visitor whose browser is set to
 * another supported language, or a returning visitor who chose one, to that version.
 * A visitor who picked English in the menu stays on English.
 */
export function useLanguageRedirect(): void {
  useEffect(() => {
    let preferred: string | null = null;
    try {
      preferred = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    if (!preferred) preferred = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (isLang(preferred) && PREFIXED_LANGS.includes(preferred)) {
      window.location.replace(localePath(preferred, "/") + window.location.hash);
    }
  }, []);
}
