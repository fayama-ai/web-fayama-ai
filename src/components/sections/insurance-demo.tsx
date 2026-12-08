"use client";

import { useState } from "react";
import {
  COLORS, ColumnChart, Dashboard, Kpi, Story, Legend, Panel,
} from "@/components/ui/dashboard-kit";

// Assurance indexée sur la pluie : tout est illustratif (pluies, capital, prime, portefeuille).
const SEASONS = [412, 365, 238, 447, 301, 188, 389, 276, 421, 334]; // mm sur la période clé, saisons 1 à 10
const EXIT_MM = 150; // en dessous : tout le capital est versé

const TEXT = {
  fr: {
    title: "Quand la pluie manque, l'argent part",
    body: "Pour un assureur ou une banque : l'indemnité se déclenche sur la pluie mesurée, sans expert à envoyer dans chaque champ. Réglez le contrat et voyez ce qu'il aurait coûté.",
    note: "Démonstration sur données simulées.",
    contract: "Le contrat",
    app: "Assurance indexée sur la pluie",
    sample: "données d'exemple",
    flows: "Indemnités par saison (M FCFA)",
    flowsSub: "La ligne marque les primes encaissées chaque année.",
    enough: "Pluie suffisante",
    low: "Sous le seuil",
    premiumLine: "Primes",
    trigger: "Seuil de déclenchement",
    capital: "Capital assuré par hectare",
    premium: "Prime payée, en % du capital",
    hectares: "Hectares assurés",
    chart: "Pluie de la période clé, sur dix saisons",
    hint: "Touchez une saison pour la lire.",
    season: "Saison",
    paid: (n: number, mm: number, pct: number) => `Saison ${n} : ${mm} mm. Le contrat verse ${pct} % du capital.`,
    unpaid: (n: number, mm: number) => `Saison ${n} : ${mm} mm. La pluie suffit, rien n'est versé.`,
    payout: "Indemnités versées",
    premiums: "Primes encaissées",
    balance: "Solde pour l'assureur",
    long: "Sur les dix saisons",
    count: (n: number) => `Le contrat se déclenche ${n} fois sur 10.`,
    fair: "Prime qui couvre juste les indemnités",
    ok: "La prime choisie couvre les indemnités en moyenne, hors frais de gestion.",
    ko: "La prime choisie est trop basse : le contrat perd de l'argent en moyenne.",
  },
  en: {
    title: "When the rain fails, the money moves",
    body: "For an insurer or a bank: the payout is triggered by measured rainfall, with no assessor sent to each field. Set the contract and see what it would have cost.",
    note: "Demonstration on simulated data.",
    contract: "The contract",
    app: "Rainfall index insurance",
    sample: "sample data",
    flows: "Payouts by season (M FCFA)",
    flowsSub: "The line marks the premiums collected each year.",
    enough: "Enough rain",
    low: "Below threshold",
    premiumLine: "Premiums",
    trigger: "Trigger threshold",
    capital: "Sum insured per hectare",
    premium: "Premium, % of sum insured",
    hectares: "Insured hectares",
    chart: "Rainfall in the key period, ten seasons",
    hint: "Tap a season to read it.",
    season: "Season",
    paid: (n: number, mm: number, pct: number) => `Season ${n}: ${mm} mm. The contract pays ${pct} % of the sum insured.`,
    unpaid: (n: number, mm: number) => `Season ${n}: ${mm} mm. Rain is sufficient, nothing is paid.`,
    payout: "Payouts",
    premiums: "Premiums collected",
    balance: "Insurer balance",
    long: "Over the ten seasons",
    count: (n: number) => `The contract triggers ${n} times out of 10.`,
    fair: "Premium that just covers payouts",
    ok: "The chosen premium covers payouts on average, before running costs.",
    ko: "The chosen premium is too low: the contract loses money on average.",
  },
};

export function InsuranceDemo({ lang }: { lang: "fr" | "en" }) {
  const t = TEXT[lang];
  const [trigger, setTrigger] = useState(300);
  const [capital, setCapital] = useState(60000);
  const [rate, setRate] = useState(15);
  const [hectares, setHectares] = useState(3000);
  const [picked, setPicked] = useState(5);

  const share = (mm: number) => Math.min(1, Math.max(0, (trigger - mm) / (trigger - EXIT_MM)));
  const total = capital * hectares;
  const premiums = (total * rate) / 100;
  const payout = total * share(SEASONS[picked]);
  const triggered = SEASONS.filter((mm) => mm < trigger).length;
  const fairRate = (SEASONS.reduce((s, mm) => s + share(mm), 0) / SEASONS.length) * 100;

  const locale = lang === "fr" ? "fr-FR" : "en-GB";
  const num = (v: number, d = 0) => v.toLocaleString(locale, { maximumFractionDigits: d });

  const sliders: [string, number, (v: number) => void, number, number, number, string][] = [
    [t.trigger, trigger, setTrigger, 200, 400, 10, `${trigger} mm`],
    [t.capital, capital, setCapital, 20000, 150000, 5000, `${num(capital)} FCFA`],
    [t.premium, rate, setRate, 3, 25, 1, `${rate} %`],
    [t.hectares, hectares, setHectares, 500, 20000, 500, num(hectares)],
  ];

  const seasons = SEASONS.map((mm, i) => ({ mm, name: `S${i + 1}`, note: `${t.season} ${i + 1}` }));

  return (
    <Dashboard title={t.app} badge={t.sample}>
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr]">
        <aside className="space-y-4 border-black/10 bg-white p-6 lg:border-r">
          <p className="font-heading text-lg font-bold text-black">{t.contract}</p>
          {sliders.map(([label, value, set, min, max, step, display]) => (
            <label key={label} className="block">
              <span className="flex items-center justify-between gap-3 text-sm text-black">
                {label}
                <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-[#3e6b2f]">{display}</span>
              </span>
              <input
                type="range" min={min} max={max} step={step} value={value}
                onChange={(e) => set(Number(e.target.value))}
                className="mt-2 w-full accent-brand"
              />
            </label>
          ))}
        </aside>

        <div className="min-w-0 space-y-4 p-5">
          <Story>
            {share(SEASONS[picked]) > 0
              ? t.paid(picked + 1, SEASONS[picked], Math.round(share(SEASONS[picked]) * 100))
              : t.unpaid(picked + 1, SEASONS[picked])}
          </Story>

          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            <Kpi hero label={t.payout} value={num(payout / 1e6, 1)} unit="M FCFA" detail={`${t.season} ${picked + 1}`} />
            <Kpi label={t.premiums} value={num(premiums / 1e6, 1)} unit="M FCFA" />
            <Kpi label={t.balance} value={num((premiums - payout) / 1e6, 1)} unit="M FCFA" delta={premiums >= payout ? "▲" : "▼"} good={premiums >= payout} />
            <Kpi label={t.fair} value={num(fairRate, 1)} unit="%" delta={`${rate} %`} good={rate >= fairRate} />
          </div>

          <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
            <Panel title={`${t.chart} (mm)`} sub={t.hint}>
              <ColumnChart
                label={`${t.chart} (mm)`} format={(v) => num(v)} selected={picked} onSelect={setPicked}
                threshold={{ value: trigger, text: `${trigger} mm` }}
                data={seasons.map((d) => ({ key: d.name, name: d.name, note: d.note, value: d.mm, color: d.mm < trigger ? COLORS.alert : COLORS.ref }))}
              />
              <Legend items={[{ color: COLORS.ref, label: t.enough }, { color: COLORS.alert, label: t.low }]} />
            </Panel>
            <Panel title={t.flows} sub={t.flowsSub}>
              <ColumnChart
                label={t.flows} format={(v) => num(v)} selected={picked} onSelect={setPicked}
                threshold={{ value: premiums / 1e6, text: `${t.premiumLine} ${num(premiums / 1e6)}` }}
                data={seasons.map((d) => ({ key: d.name, name: d.name, note: d.note, value: (total * share(d.mm)) / 1e6, color: COLORS.alert }))}
              />
            </Panel>
          </div>

          <p className={`rounded-xl border bg-white px-4 py-3 text-sm text-black ${rate >= fairRate ? "border-emerald-200" : "border-black/40"}`}>
            <b>{t.long}.</b> {t.count(triggered)} {rate >= fairRate ? t.ok : t.ko}
          </p>
        </div>
      </div>
    </Dashboard>
  );
}

export const INSURANCE_TEXT = TEXT;
