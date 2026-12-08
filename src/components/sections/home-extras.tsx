"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Play, X } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { useLanguage, useLocalePath } from "@/lib/i18n";
import { DemoPanel } from "@/components/sections/concrete-demo";

// Textes en français et en anglais ; les autres langues du site retombent sur l'anglais.
const TEXT = {
  fr: {
    who: "Vous êtes",
    demo: "Voir la démo",
    close: "Fermer la démo",
    audiences: [
      {
        title: "Agriculteur ou coopérative",
        body: "Conseils de saison, alertes de pluie, prix du marché et suivi des parcelles.",
        cta: "Voir les solutions",
      },
      {
        title: "Gouvernement ou ONG",
        body: "Veille de sécurité alimentaire, alertes climatiques et ciblage de la pauvreté.",
        cta: "Voir les solutions",
      },
      {
        title: "Assureur ou banque",
        body: "Indices d'assurance agricole et scores de crédit fondés sur des données vérifiées.",
        cta: "Voir les solutions",
      },
    ],
  },
  en: {
    who: "You are",
    demo: "See the demo",
    close: "Close the demo",
    audiences: [
      {
        title: "A farmer or cooperative",
        body: "Seasonal advice, rain alerts, market prices and plot monitoring.",
        cta: "See the solutions",
      },
      {
        title: "A government or NGO",
        body: "Food security monitoring, climate alerts and poverty targeting.",
        cta: "See the solutions",
      },
      {
        title: "An insurer or bank",
        body: "Crop insurance indices and credit scores built on verified data.",
        cta: "See the solutions",
      },
    ],
  },
};

const AUDIENCE_META = [
  { image: "/images/public-agriculteurs.webp", href: "/solutions#conseil" },
  { image: "/images/public-gouvernements.webp", href: "/solutions#risques" },
  { image: "/images/public-assureurs.webp", href: "/solutions#finance" },
];

function useText() {
  const { lang } = useLanguage();
  return (lang === "fr" || lang === "wo") ? TEXT.fr : TEXT.en;
}

export function Audiences() {
  const t = useText();
  const lp = useLocalePath();
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => {
    const next = open === i ? null : i;
    setOpen(next);
    // La démo s'ouvre sous les cartes : on l'amène à l'écran.
    if (next !== null) {
      setTimeout(() => document.getElementById("demonstration")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }
  };

  return (
    <section className="bg-white pt-20 md:pt-24">
      <div className="section-shell">
        <h2 className="font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold text-earth">
          {t.who}
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {t.audiences.map((a, i) => {
            const { image, href } = AUDIENCE_META[i];
            const active = open === i;
            return (
              <Reveal key={a.title} delay={i * 0.08}>
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-xl border transition hover:shadow-md ${
                    active ? "border-brand ring-2 ring-brand" : "border-border hover:border-brand-500"
                  }`}
                >
                  <div className="aspect-[3/2] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-xl font-bold text-earth">{a.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-clay">{a.body}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggle(i)}
                        aria-expanded={active}
                        className="flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                      >
                        {active ? <X className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
                        {active ? t.close : t.demo}
                      </button>
                      <Link href={lp(href)} className="flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
                        {a.cta}
                        <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {open === null ? (
        <div className="h-20 md:h-24" />
      ) : (
        <div id="demonstration" className="mt-12 scroll-mt-20 bg-brand-50 py-12">
          <div className="section-shell">
            <DemoPanel key={open} audience={open} />
          </div>
        </div>
      )}
    </section>
  );
}
