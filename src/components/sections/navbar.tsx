"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Lang } from "@/lib/content";

const LANG_LABELS: Record<Lang, { label: string; native: string }> = {
  en: { label: "EN", native: "English" },
  fr: { label: "FR", native: "Français" },
  wo: { label: "WO", native: "Wolof" },
  es: { label: "ES", native: "Español" },
  pt: { label: "PT", native: "Português" },
  sw: { label: "SW", native: "Kiswahili" },
};

import { usePathname } from "next/navigation";

export function Navbar() {
  const { c, lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const pathname = usePathname();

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
    { href: "/", label: c.nav.challenge, id: "/" },
    { href: "/solutions", label: c.nav.solutions, id: "/solutions" },
    { href: "/tech", label: c.nav.tech, id: "/tech" },
    { href: "/impact", label: c.nav.impact, id: "/impact" },
    { href: "/about", label: c.nav.about, id: "/about" },
    { href: "/contact", label: c.nav.contact, id: "/contact" },
  ];

  const current = LANG_LABELS[lang];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 backdrop-blur-xl",
        scrolled || mobileMenuOpen
          ? "border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 py-3 shadow-lg"
          : "border-b border-transparent bg-white/50 dark:bg-slate-950/30 py-4",
      )}
    >
      <nav className="section-shell flex items-center justify-between gap-8">
        {/* Logo */}
        <a href="#hero" className="flex-shrink-0 transition-transform hover:scale-105">
          <Image
            src="/images/logo.png"
            alt="FAYAMA AI"
            width={120}
            height={80}
            priority
            className="h-auto w-auto"
            style={{ maxHeight: "48px" }}
          />
        </a>

        {/* Nav Links - Desktop */}
        <ul className="hidden items-center gap-8 lg:flex flex-1 justify-center">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={cn(
                  "text-sm font-semibold uppercase tracking-wider relative group transition-all duration-200",
                  pathname === l.href
                    ? "text-brand"
                    : "text-slate-600 dark:text-slate-300 hover:text-brand"
                )}
              >
                {l.label}
                <span 
                  className={cn(
                    "absolute bottom-[-4px] left-0 h-[2px] bg-gradient-to-r from-brand to-gold transition-all duration-300",
                    pathname === l.href ? "w-full" : "w-0 group-hover:w-full"
                  )} 
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Section: Language + CTA */}
        <div className="flex items-center gap-4 ml-auto">
          {/* Language Dropdown - Premium */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all duration-200",
                scrolled || mobileMenuOpen
                  ? "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 hover:border-brand hover:bg-emerald-50 dark:hover:bg-slate-700"
                  : "border-white/30 dark:border-slate-700/50 bg-white/20 dark:bg-white/5 text-slate-900 dark:text-white hover:bg-white/30 dark:hover:bg-white/10",
              )}
              aria-haspopup="listbox"
              aria-expanded={open}
            >
              <Globe className="size-3 opacity-70" />
              <span>{current.label}</span>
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
                <Link
                  href={l.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block text-sm font-semibold uppercase tracking-wider py-1.5 transition-colors",
                    pathname === l.href ? "text-brand" : "text-muted-foreground hover:text-brand"
                  )}
                >
                  {l.label}
                </Link>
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
