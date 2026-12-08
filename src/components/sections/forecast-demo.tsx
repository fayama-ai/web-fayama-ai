"use client";

import { useState } from "react";
import {
  COLORS, Dashboard, Kpi, Story, Families, Legend, LineChart, Panel, Segmented,
} from "@/components/ui/dashboard-kit";

// Démonstration : tous les chiffres viennent de formules illustratives, pas de mesures.

export const FORECAST_TEXT = {
  fr: {
    title: "Décider avant la récolte",
    body: "Que se passe-t-il si les pluies manquent ? Combien coûte une subvention, et que rapporte-t-elle ? Réglez vos hypothèses, comparez les scénarios, ou partez de votre budget.",
    note: "Démonstration sur données simulées.",
    date: "Date dans la saison",
    app: "Suivi de saison du mil",
    sample: "données d'exemple",
    week: "Semaine",
    rain: "Pluie de la saison",
    normal: "Normale",
    fert: "Engrais 30 % plus cher",
    vegetation: "Végétation vue par satellite",
    thisYear: "Cette saison",
    usual: "Année moyenne",
    projected: "Projection",
    yield: "Rendement estimé du mil",
    margin: "Marge d'erreur",
    harvest: "Récolte attendue sur 156 ha",
    households: "Familles à court de céréales",
    short: "familles sur 100 n'auraient pas assez de céréales (en orange)",
    months: ["Juin", "Juil.", "Août", "Sept.", "Oct."],
    under: "sous une année moyenne",
    level: "au niveau d'une année moyenne",
    verdict: "La récolte de mil s'annonce",
  },
  en: {
    title: "Decide before the harvest",
    body: "What if the rains fail? What does a subsidy cost, and what does it bring? Set your assumptions, compare scenarios, or start from your budget.",
    note: "Demonstration on simulated data.",
    date: "Date in the season",
    app: "Millet season monitor",
    sample: "sample data",
    week: "Week",
    rain: "Season rainfall",
    normal: "Normal",
    fert: "Fertiliser 30% dearer",
    vegetation: "Vegetation seen by satellite",
    thisYear: "This season",
    usual: "Average year",
    projected: "Projection",
    yield: "Estimated millet yield",
    margin: "Margin of error",
    harvest: "Expected harvest on 156 ha",
    households: "Microsimulation of 100 households",
    short: "households out of 100 would not cover their cereal needs",
    months: ["Jun", "Jul", "Aug", "Sep", "Oct"],
    under: "below an average year",
    level: "level with an average year",
    verdict: "The millet harvest looks",
  },
};

const WEEKS = 21;
const BASE_YIELD = 800; // kg/ha en année moyenne
const AREA = 156; // hectares de mil de la carte de démonstration

const greenness = (week: number, deficit: number) =>
  0.15 + 0.55 * (1 - 1.1 * deficit) * Math.exp(-(((week - 13 - deficit * 3) / 5.5) ** 2));

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

// Chaque ménage a sa propre marge par rapport à ses besoins (répartition fixe).
const HOUSEHOLDS = Array.from({ length: 100 }, (_, i) => 0.75 + (((i * 37) % 100) / 100) * 0.9);
const USUAL_SHORT = HOUSEHOLDS.filter((h) => h < 1).length;

export function ForecastDemo({ lang }: { lang: "fr" | "en" }) {
  const t = FORECAST_TEXT[lang];
  const [week, setWeek] = useState(10);
  const [deficit, setDeficit] = useState(0);
  const [dear, setDear] = useState(false);

  const factor = (1 - 1.4 * deficit) * (dear ? 0.9 : 1);
  const estimate = BASE_YIELD * factor;
  // L'incertitude se resserre à mesure que la saison avance.
  const spread = (w: number) => 0.07 + 0.28 * (1 - w / WEEKS) ** 1.5;
  const margin = Math.round(estimate * spread(week));
  const short = HOUSEHOLDS.filter((h) => h * factor < 1).length;

  const all = range(0, WEEKS);
  // L'estimation part de la moyenne et converge vers la valeur de la saison.
  const path = (w: number) => BASE_YIELD + (estimate - BASE_YIELD) * Math.min(1, w / 14);
  const cone = range(week, WEEKS).map((w) => spread(week) * ((w - week) / (WEEKS - week || 1) + 0.35));

  const gap = Math.round((1 - factor) * 100);
  const labels = all.map((w) => `${t.week} ${w + 1}`);
  const tickEvery = (i: number) => (i % 5 === 0 ? t.months[i / 5] : "");
  const today = { at: week, text: `${t.week} ${week + 1}` };
  const locale = lang === "fr" ? "fr-FR" : "en-GB";
  const num = (v: number) => Math.round(v).toLocaleString(locale);
  const decimal = (v: number) => v.toLocaleString(locale, { maximumFractionDigits: 2 });

  return (
    <Dashboard title={t.app} badge={t.sample}>
      <div className="space-y-4 p-5">
        <div className="grid gap-4 rounded-2xl bg-white p-5 md:grid-cols-2 shadow-[0_1px_2px_rgba(15,61,26,0.06),0_8px_24px_-12px_rgba(15,61,26,0.18)] ring-1 ring-emerald-950/5">
          <label className="block">
            <span className="text-sm font-semibold text-black">{t.date}</span>
            <input type="range" min={3} max={WEEKS} value={week} onChange={(e) => setWeek(Number(e.target.value))} className="mt-2 w-full accent-brand" />
            <span className="flex justify-between text-xs text-black/65">
              {t.months.map((m) => <span key={m}>{m}</span>)}
            </span>
          </label>
          <div>
            <span className="text-sm font-semibold text-black">{t.rain}</span>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Segmented options={[[0, t.normal], [0.1, "− 10 %"], [0.2, "− 20 %"], [0.3, "− 30 %"]]} value={deficit} onChange={setDeficit} />
              <label className="flex cursor-pointer items-center gap-2 text-sm text-black">
                <input type="checkbox" checked={dear} onChange={() => setDear((v) => !v)} className="size-4 accent-brand" />
                {t.fert}
              </label>
            </div>
          </div>
        </div>

        <Story>
          {t.verdict} {gap > 0 ? <><b>{gap} %</b> {t.under}.</> : <b>{t.level}.</b>}
        </Story>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Kpi hero label={t.yield} value={num(estimate)} unit="kg/ha" detail={`± ${margin}`} spark={all.slice(0, week + 1).map(path)} />
          <Kpi label={t.harvest} value={num((estimate * AREA) / 1000)} unit="t" detail={`± ${num((margin * AREA) / 1000)} t`} />
          <Kpi label={t.usual} value={num(BASE_YIELD)} unit="kg/ha" delta={gap > 0 ? `− ${gap} %` : "="} good={gap <= 0} />
          <Kpi label={t.households} value={String(short)} unit="/ 100" delta={short > USUAL_SHORT ? `+ ${short - USUAL_SHORT}` : undefined} good={false} />
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Panel title={t.vegetation} sub="NDVI">
            <LineChart
              label={t.vegetation} labels={labels} tickEvery={tickEvery} format={decimal} domain={[0, 0.8]} marker={today}
              series={[
                { name: t.usual, color: COLORS.ref, values: all.map((w) => greenness(w, 0)) },
                { name: t.thisYear, color: COLORS.main, values: all.map((w) => greenness(w, deficit)), area: true, dashedFrom: week },
              ]}
            />
            <Legend items={[{ color: COLORS.ref, label: t.usual }, { color: COLORS.main, label: t.thisYear }, { color: COLORS.main, label: t.projected, dashed: true }]} />
          </Panel>
          <Panel title={t.yield} sub="kg/ha">
            <LineChart
              label={t.yield} labels={labels} tickEvery={tickEvery} format={num} domain={[0, 1200]} marker={today}
              band={{ from: week, low: cone.map((c) => estimate * (1 - c)), high: cone.map((c) => estimate * (1 + c)) }}
              series={[
                { name: t.usual, color: COLORS.ref, values: all.map(() => BASE_YIELD) },
                { name: t.thisYear, color: COLORS.main, values: all.map(path), dashedFrom: week },
              ]}
            />
            <Legend items={[{ color: COLORS.ref, label: t.usual }, { color: COLORS.main, label: t.thisYear }, { color: COLORS.soft, label: t.margin }]} />
          </Panel>
        </div>

        <Panel title={t.households} sub={`${short} ${t.short}`}>
          <Families short={short} label={t.households} />
        </Panel>
      </div>
    </Dashboard>
  );
}
