"use client";

import Link from "next/link";
import { useLanguage, useLocalePath } from "@/lib/i18n";
import type { Lang } from "@/lib/content";

const TEXT: Record<Lang, { title: string; body: string; home: string; sources: string }> = {
  en: {
    title: "Page not found",
    body: "This page does not exist or has moved.",
    home: "Back to the home page",
    sources: "See our sources",
  },
  fr: {
    title: "Page introuvable",
    body: "Cette page n'existe pas ou a été déplacée.",
    home: "Retour à l'accueil",
    sources: "Voir nos sources",
  },
  // Wolof uses the French text until a native speaker reviews a translation.
  wo: {
    title: "Page introuvable",
    body: "Cette page n'existe pas ou a été déplacée.",
    home: "Retour à l'accueil",
    sources: "Voir nos sources",
  },
  es: {
    title: "Página no encontrada",
    body: "Esta página no existe o ha cambiado de dirección.",
    home: "Volver a la página de inicio",
    sources: "Ver nuestras fuentes",
  },
  pt: {
    title: "Página não encontrada",
    body: "Esta página não existe ou mudou de endereço.",
    home: "Voltar à página inicial",
    sources: "Ver as nossas fontes",
  },
  sw: {
    title: "Ukurasa haupatikani",
    body: "Ukurasa huu haupo au umehamishwa.",
    home: "Rudi kwenye ukurasa wa mwanzo",
    sources: "Angalia vyanzo vyetu",
  },
};

export function NotFoundSection() {
  const { lang } = useLanguage();
  const lp = useLocalePath();
  const t = TEXT[lang] ?? TEXT.en;

  return (
    <section className="bg-slate-50 pt-40 pb-32">
      <div className="section-shell mx-auto max-w-xl text-center">
        <span className="eyebrow">404</span>
        <h1 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
          {t.title}
        </h1>
        <div className="mx-auto my-5 h-[3px] w-11 rounded bg-gold" />
        <p className="text-muted-foreground">{t.body}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href={lp("/")}
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            {t.home}
          </Link>
          <Link
            href={lp("/sources")}
            className="rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-earth transition hover:border-brand"
          >
            {t.sources}
          </Link>
        </div>
      </div>
    </section>
  );
}
