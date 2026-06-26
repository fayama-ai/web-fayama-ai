"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CONTENT, type Lang, type SiteContent } from "@/lib/content";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  c: SiteContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "fayama_lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Restore saved choice or detect the browser language on mount.
  useEffect(() => {
    let initial: Lang | null = null;
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && CONTENT[saved]) initial = saved;
    } catch {
      /* ignore */
    }
    if (!initial) {
      const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
      if (nav in CONTENT) initial = nav as Lang;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (initial) setLangState(initial);
  }, []);

  // Keep <html lang> and storage in sync.
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    if (CONTENT[l]) setLangState(l);
  }, []);

  const toggle = useCallback(() => {
    const langs: Lang[] = ["en", "fr", "wo", "es", "pt", "sw"];
    setLangState((prev) => {
      const idx = langs.indexOf(prev);
      const nextIdx = (idx + 1) % langs.length;
      return langs[nextIdx];
    });
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, toggle, c: CONTENT[lang] }),
    [lang, setLang, toggle],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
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
