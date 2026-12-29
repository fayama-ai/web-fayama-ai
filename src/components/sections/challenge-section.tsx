"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage, useLocalePath } from "@/lib/i18n";
import { SDG_COLORS, SDG_LABEL, sdgLang } from "@/lib/sdg";
import { ProblemStats } from "@/components/sections/problem-stats";

// Chaque objectif renvoie à la famille de solutions qui y répond.
const GOALS = [
  { n: 2, href: "/solutions#conseil", fr: ["Faim zéro", "Conseils de semis, diagnostic à distance, assistant vocal"], en: ["Zero hunger", "Sowing advice, remote diagnosis, voice assistant"], es: ["Hambre cero", "Consejos de siembra, diagnóstico a distancia, asistente de voz"], pt: ["Fome zero", "Conselhos de sementeira, diagnóstico à distância, assistente de voz"], sw: ["Kutokomeza njaa", "Ushauri wa kupanda, utambuzi kwa mbali, msaidizi wa sauti"] },
  { n: 1, href: "/solutions#finance", fr: ["Pas de pauvreté", "Identité agricole, score de crédit, indices d'assurance"], en: ["No poverty", "Farmer identity, credit score, insurance indices"], es: ["Fin de la pobreza", "Identidad agrícola, puntuación de crédito, índices de seguro"], pt: ["Erradicar a pobreza", "Identidade agrícola, pontuação de crédito, índices de seguro"], sw: ["Kutokomeza umaskini", "Utambulisho wa mkulima, alama ya mkopo, viashiria vya bima"] },
  { n: 13, href: "/solutions#risques", fr: ["Lutte contre les changements climatiques", "Alertes d'inondation et prévisions à 90 jours"], en: ["Climate action", "Flood alerts and 90-day forecasts"], es: ["Acción por el clima", "Alertas de inundación y previsiones a 90 días"], pt: ["Ação climática", "Alertas de inundação e previsões a 90 dias"], sw: ["Hatua kwa tabianchi", "Tahadhari za mafuriko na utabiri wa siku 90"] },
  { n: 10, href: "/solutions#politiques", fr: ["Inégalités réduites", "Évaluation des programmes et simulation de leurs effets"], en: ["Reduced inequalities", "Program evaluation and simulation of their effects"], es: ["Reducción de las desigualdades", "Evaluación de programas y simulación de sus efectos"], pt: ["Reduzir as desigualdades", "Avaliação de programas e simulação dos seus efeitos"], sw: ["Kupunguza ukosefu wa usawa", "Tathmini ya programu na uigaji wa athari zake"] },
];

const TITLE = {
  fr: "Les objectifs de développement durable que nous servons",
  en: "The Sustainable Development Goals we serve",
  es: "Los Objetivos de Desarrollo Sostenible a los que contribuimos",
  pt: "Os Objetivos de Desenvolvimento Sustentável que servimos",
  sw: "Malengo ya Maendeleo Endelevu tunayoyahudumia",
};

export function ChallengeSection() {
  const { lang, c } = useLanguage();
  const lp = useLocalePath();
  const l = sdgLang(lang);

  return (
    <section id="challenge" className="bg-background py-24 md:py-36">
      <div className="section-shell space-y-12">
        <div className="relative overflow-hidden rounded-xl bg-white border border-border shadow-sm">
          <div className="relative grid items-center gap-8 p-8 md:grid-cols-2 md:p-12">
            <div>
              <span className="eyebrow">
                {c.problem.tag}
              </span>
              <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold leading-tight text-earth text-balance">
                {c.problem.title}
              </h2>
              <div className="my-6 h-1 w-12 rounded bg-brand" />
              <p className="max-w-md text-base leading-relaxed text-clay">
                {c.problem.body}
              </p>
            </div>

            <ProblemStats cards={c.problem.cards} />
          </div>
        </div>

        <div>
          <h2 className="max-w-2xl font-heading text-2xl font-semibold leading-tight text-earth md:text-3xl">{TITLE[l]}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {GOALS.map((g) => (
              <li key={g.n}>
                <Link
                  href={lp(g.href)}
                  className="group flex h-full items-center gap-5 rounded-xl border border-border bg-white p-5 transition-colors hover:border-brand"
                >
                  <span
                    className="grid size-14 shrink-0 place-items-center rounded-lg font-heading text-xl font-semibold text-white"
                    style={{ backgroundColor: SDG_COLORS[g.n] }}
                  >
                    {g.n}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-earth">
                      {SDG_LABEL[lang]} {g.n}, {g[l][0]}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">{g[l][1]}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-brand" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
