"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Lang } from "@/lib/content";

const LANG_LABELS: Record<Lang, { label: string; flag: string; native: string }> = {
  en: { label: "EN", flag: "🇬🇧", native: "English" },
  fr: { label: "FR", flag: "🇫🇷", native: "Français" },
  wo: { label: "WO", flag: "🇸🇳", native: "Wolof" },
  es: { label: "ES", flag: "🇪🇸", native: "Español" },
  pt: { label: "PT", flag: "🇵🇹", native: "Português" },
  sw: { label: "SW", flag: "🇰🇪", native: "Kiswahili" },
};

export function Navbar() {
  const { c, lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const links = [
    { href: "#acronym", label: c.nav.vision },
    { href: "#solutions", label: c.nav.solutions },
    { href: "#tech", label: c.nav.tech },
    { href: "#serve", label: c.nav.serve },
    { href: "#insights", label: c.nav.insights },
    { href: "#contact", label: c.nav.contact },
  ];

  const current = LANG_LABELS[lang];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || mobileMenuOpen
          ? "border-b border-border bg-white/85 py-2.5 backdrop-blur-md shadow-[0_2px_20px_rgba(17,24,39,.05)]"
          : "border-b border-transparent bg-white/30 py-4 backdrop-blur-sm",
      )}
    >
      <nav className="section-shell flex items-center justify-between gap-4">
        <a href="#hero" className="flex items-center">
          <Image
            src="/logo.png"
            alt="FAYAMA AI Logo"
            width={120}
            height={80}
            priority
            className="h-auto w-auto"
            style={{ maxHeight: "60px" }}
          />
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[0.8rem] font-medium uppercase tracking-[0.05em] text-muted-foreground transition-colors hover:text-brand"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Language dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                scrolled || mobileMenuOpen
                  ? "border-border bg-white/80 text-foreground hover:bg-brand-50 hover:border-brand/30"
                  : "border-white/30 bg-white/20 text-white hover:bg-white/30",
              )}
              aria-haspopup="listbox"
              aria-expanded={open}
            >
              <Globe className="size-3 opacity-70" />
              <span>{current.flag} {current.label}</span>
              <ChevronDown className={cn("size-3 transition-transform", open && "rotate-180")} />
            </button>

            {open && (
              <div
                role="listbox"
                className="absolute right-0 top-full mt-1.5 w-44 overflow-hidden rounded-xl border border-border bg-white shadow-lg"
              >
                {(Object.entries(LANG_LABELS) as [Lang, typeof LANG_LABELS[Lang]][]).map(
                  ([key, meta]) => (
                    <button
                      key={key}
                      role="option"
                      aria-selected={lang === key}
                      onClick={() => { setLang(key); setOpen(false); }}
                      className={cn(
                        "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors",
                        lang === key
                          ? "bg-brand-50 font-semibold text-brand"
                          : "text-foreground hover:bg-muted",
                      )}
                    >
                      <span className="text-base leading-none">{meta.flag}</span>
                      <span className="flex flex-col">
                        <span className="font-semibold">{meta.label}</span>
                        <span className="text-[0.68rem] text-muted-foreground">{meta.native}</span>
                      </span>
                    </button>
                  ),
                )}
              </div>
            )}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-brand px-4 py-2 text-[0.8rem] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-600 sm:inline-block"
          >
            {c.nav.cta}
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className={cn(
              "flex size-9 items-center justify-center rounded-full border transition-colors lg:hidden",
              scrolled || mobileMenuOpen
                ? "border-border bg-white/80 text-foreground hover:bg-brand-50 hover:border-brand/30"
                : "border-white/30 bg-white/20 text-white hover:bg-white/30",
            )}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="size-4" />
            ) : (
              <Menu className="size-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {mobileMenuOpen && (
        <div className="animate-in fade-in slide-in-from-top-4 border-t border-border bg-white/95 shadow-xl backdrop-blur-md lg:hidden">
          <ul className="flex flex-col py-4 px-6 gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-semibold uppercase tracking-wider text-muted-foreground hover:text-brand py-1.5 transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2 border-t border-border pt-4">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-brand px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-600"
              >
                {c.nav.cta}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
