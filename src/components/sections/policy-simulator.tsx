"use client";

import { useEffect, useRef, useState } from "react";
import {
  BASE_YIELD, DEFAULTS, MAX_SEEDS, MAX_SUBSIDY, bestForBudget, cheapestForTarget, simulate, type Hypotheses,
} from "@/lib/policy-model";

const TEXT = {
  fr: {
    hypotheses: "Vos hypothèses",
    context: "Ce que vous subissez",
    actions: "Ce que vous décidez",
    rain: "Pluie en moins",
    fertChange: "Prix de l'engrais",
    subsidy: "Subvention sur l'engrais",
    seeds: "Surfaces en semences améliorées",
    units: "Surfaces et coûts unitaires",
    area: "Hectares de mil",
    fertPrice: "Engrais, FCFA le kg",
    seedCost: "Semences, FCFA par hectare",
    results: "Ce que cela donne",
    production: "La récolte de mil",
    cost: "Ce que paie l'État",
    extra: "Récolte en plus",
    perTon: "Chaque tonne en plus coûte",
    noGain: "sans objet",
    households: "Familles qui manqueront de céréales, sur 100",
    summaryNone: "Sans action de votre part, on attendrait",
    summaryA: "En dépensant",
    summaryB: "vous gagnez",
    summaryC: "de mil, et",
    summaryD: "familles de plus sur 100 auront assez à manger.",
    goal: "Partir d'un objectif",
    byBudget: "J'ai un budget",
    byTarget: "Je vise une production",
    budgetLabel: "Budget, en millions de FCFA",
    targetLabel: "Production visée, en tonnes",
    advice: "Le meilleur réglage trouvé",
    unreachable: "Objectif hors d'atteinte avec ces deux leviers. Au maximum :",
    apply: "Appliquer ces réglages",
    compare: "Comparer les scénarios",
    keep: "Garder ce scénario",
    noAction: "Sans action",
    current: "En cours",
    scenario: "Scénario",
    remove: "Retirer",
    how: "Comment c'est calculé",
    context2: "Zone d'exemple · campagne 2027 · mil",
    chart: "Ce que chaque budget permet de produire",
    chartHelp: "La courbe suit le meilleur réglage à chaque dépense. Cliquez dessus pour l'appliquer.",
    xAxis: "Dépense publique, millions de FCFA",
    yAxis: "Récolte, tonnes",
    you: "Votre réglage",
    source: "Source : données d'exemple, modèle simplifié. Ne pas utiliser pour décider.",
    find: "Trouver le réglage pour",
    aBudget: "un budget (M FCFA)",
    aTarget: "une récolte (t)",
    tooFar: "Hors d'atteinte. Maximum :",
    app: "Simulateur de politique agricole",
    sample: "données d'exemple",
    byScenario: "Production par scénario (t)",
    levers: "Effet de chaque levier sur la production (t)",
    level: "Niveau du levier (%)",
    dot: "Le point marque votre réglage.",
    howText:
      "Modèle volontairement simple : la pluie réduit le rendement ; une subvention fait monter l'usage de l'engrais, qui rapporte moins en année sèche ; les semences améliorées ajoutent un gain sur les surfaces couvertes. Les coefficients restent à estimer sur des données de terrain.",
    mio: "M FCFA",
    rows: ["Pluie en moins", "Prix de l'engrais", "Subvention engrais", "Semences améliorées", "Production", "Coût", "Familles à court de céréales"],
  },
  en: {
    hypotheses: "Your assumptions",
    context: "What you face",
    actions: "What you decide",
    rain: "Rainfall shortfall",
    fertChange: "Fertiliser price",
    subsidy: "Fertiliser subsidy",
    seeds: "Area under improved seed",
    units: "Area and unit costs",
    area: "Hectares of millet",
    fertPrice: "Fertiliser, FCFA per kg",
    seedCost: "Seed, FCFA per hectare",
    results: "What you get",
    production: "Millet production",
    cost: "Cost to government",
    extra: "Gained through action",
    perTon: "Cost per tonne gained",
    noGain: "n/a",
    households: "Families short of cereals, out of 100",
    summaryNone: "With no action, we would expect",
    summaryA: "By spending",
    summaryB: "you gain",
    summaryC: "of millet, and",
    summaryD: "more households out of 100 cover their needs.",
    goal: "Start from a goal",
    byBudget: "I have a budget",
    byTarget: "I want a production level",
    budgetLabel: "Budget, million FCFA",
    targetLabel: "Target production, tonnes",
    advice: "Best setting found",
    unreachable: "Out of reach with these two levers. At most:",
    apply: "Apply these settings",
    compare: "Compare scenarios",
    keep: "Keep this scenario",
    noAction: "No action",
    current: "Current",
    scenario: "Scenario",
    remove: "Remove",
    how: "How it is calculated",
    context2: "Sample area · 2027 season · millet",
    chart: "What each budget can produce",
    chartHelp: "The curve follows the best setting at each spending level. Click on it to apply.",
    xAxis: "Public spending, million FCFA",
    yAxis: "Harvest, tonnes",
    you: "Your setting",
    source: "Source: sample data, simplified model. Not for decision making.",
    find: "Find the setting for",
    aBudget: "a budget (M FCFA)",
    aTarget: "a harvest (t)",
    tooFar: "Out of reach. Maximum:",
    app: "Agricultural policy simulator",
    sample: "sample data",
    byScenario: "Production by scenario (t)",
    levers: "Effect of each lever on production (t)",
    level: "Lever level (%)",
    dot: "The dot marks your setting.",
    howText:
      "A deliberately simple model: rainfall lowers yield; a subsidy raises fertiliser use, which pays off less in a dry year; improved seed adds a gain on the area covered. Coefficients remain to be estimated from field data.",
    mio: "M FCFA",
    rows: ["Rainfall shortfall", "Fertiliser price", "Fertiliser subsidy", "Improved seed", "Production", "Cost", "Households in difficulty"],
  },
};

const HOUSEHOLDS = Array.from({ length: 100 }, (_, i) => 0.75 + (((i * 37) % 100) / 100) * 0.9);
const shortOf = (yieldHa: number) => HOUSEHOLDS.filter((h) => (h * yieldHa) / BASE_YIELD < 1).length;
const LETTERS = ["A", "B", "C"];

function Field({ label, value, min, max, step, unit, onChange }: {
  label: string; value: number; min: number; max: number; step: number; unit: string; onChange: (v: number) => void;
}) {
  return (
    <label className="block border-b border-black/10 py-2.5">
      <span className="flex items-baseline justify-between gap-3 text-sm text-black">
        {label}
        <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums text-black">{value} {unit}</span>
      </span>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full accent-brand"
      />
    </label>
  );
}

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="flex items-center justify-between gap-3 py-1 text-sm text-black/65">
      {label}
      <input
        type="number" min={0} inputMode="numeric" value={value || ""}
        onChange={(e) => onChange(Math.max(0, Number(e.target.value)))}
        className="w-24 rounded border border-black/25 px-2 py-1 text-right text-sm tabular-nums text-black focus:border-brand focus:outline-none"
      />
    </label>
  );
}

/* ---------- Le graphique : récolte atteignable selon la dépense ---------- */

type Point = { name: string; cost: number; production: number; current?: boolean };

function Frontier({ h, points, num, t, onPick }: {
  h: Hypotheses; points: Point[]; num: (v: number) => string; t: (typeof TEXT)["fr"]; onPick: (budget: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const [hover, setHover] = useState<number | null>(null);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new ResizeObserver(([e]) => setWidth(Math.max(260, e.contentRect.width)));
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const height = 300;
  const L = 56, R = 16, T = 24, B = 40;
  const most = simulate({ ...h, subsidy: MAX_SUBSIDY, seeds: MAX_SEEDS }).cost / 1e6;
  const xStep = [25, 50, 100, 200, 500, 1000, 2000, 5000].find((v) => most / v <= 6) ?? 10000;
  const xMax = Math.ceil(Math.max(most, ...points.map((p) => p.cost / 1e6)) / xStep) * xStep || xStep;
  const curve = Array.from({ length: 81 }, (_, i) => {
    const budget = (xMax * i) / 80;
    return { budget, mix: bestForBudget(h, budget * 1e6) };
  });
  const values = [...curve.map((c) => c.mix.production), ...points.map((p) => p.production)];
  const low = Math.min(...values), high = Math.max(...values);
  const yStep = [100, 250, 500, 1000, 2500, 5000, 10000].find((v) => (high - low) / v <= 4) ?? 25000;
  const lo = Math.floor(low / yStep) * yStep;
  const hi = Math.ceil(high / yStep) * yStep || lo + yStep;
  const x = (v: number) => L + (v / xMax) * (width - L - R);
  const y = (v: number) => T + (1 - (v - lo) / (hi - lo || 1)) * (height - T - B);
  const at = (clientX: number, box: DOMRect) =>
    Math.min(80, Math.max(0, Math.round(((clientX - box.left - L) / (width - L - R)) * 80)));
  const shown = hover === null ? null : curve[hover];

  return (
    <div ref={ref} className="relative w-full">
      <svg
        width={width} height={height} role="img" aria-label={t.chart} className="block max-w-full cursor-crosshair touch-pan-y"
        onPointerMove={(e) => setHover(at(e.clientX, e.currentTarget.getBoundingClientRect()))}
        onPointerLeave={() => setHover(null)}
        onClick={(e) => onPick(curve[at(e.clientX, e.currentTarget.getBoundingClientRect())].budget)}
      >
        <text x={0} y={11} fontSize="11" fill="#6f5241">{t.yAxis}</text>
        {Array.from({ length: Math.round((hi - lo) / yStep) + 1 }, (_, i) => lo + i * yStep).map((v) => (
          <g key={v}>
            <line x1={L} x2={width - R} y1={y(v)} y2={y(v)} stroke="#e7dcc8" />
            <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#6f5241">{num(v)}</text>
          </g>
        ))}
        {Array.from({ length: Math.round(xMax / xStep) + 1 }, (_, i) => i * xStep).map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={height - B} y2={height - B + 4} stroke="#a58e7d" />
            <text x={x(v)} y={height - B + 17} textAnchor="middle" fontSize="11" fill="#6f5241">{num(v)}</text>
          </g>
        ))}
        <line x1={L} x2={width - R} y1={height - B} y2={height - B} stroke="#a58e7d" />
        <text x={width - R} y={height - 4} textAnchor="end" fontSize="11" fill="#6f5241">{t.xAxis}</text>
        <path
          d={curve.map((c, i) => `${i ? "L" : "M"}${x(c.budget)},${y(c.mix.production)}`).join(" ")}
          fill="none" stroke="#4a7d39" strokeWidth="2"
        />
        {points.map((p) => (
          <g key={p.name}>
            <circle cx={x(p.cost / 1e6)} cy={y(p.production)} r={p.current ? 6 : 5} fill={p.current ? "#2a1d14" : "white"} stroke="#2a1d14" strokeWidth="2" />
            <text
              x={x(p.cost / 1e6) + (p.cost / 1e6 > xMax * 0.8 ? -10 : 10)} y={y(p.production) + (p.current ? 18 : -10)}
              textAnchor={p.cost / 1e6 > xMax * 0.8 ? "end" : "start"} fontSize="12" fontWeight="600" fill="#2a1d14"
            >
              {p.name}
            </text>
          </g>
        ))}
        {shown && (
          <g>
            <line x1={x(shown.budget)} x2={x(shown.budget)} y1={T} y2={height - B} stroke="#a58e7d" strokeDasharray="3 3" />
            <circle cx={x(shown.budget)} cy={y(shown.mix.production)} r="4" fill="#4a7d39" />
          </g>
        )}
      </svg>
      {shown && (
        <div
          className="pointer-events-none absolute top-6 z-10 whitespace-nowrap rounded border border-black/25 bg-white px-3 py-2 text-xs text-black shadow-sm"
          style={x(shown.budget) > width / 2 ? { right: width - x(shown.budget) + 10 } : { left: x(shown.budget) + 10 }}
        >
          <p className="font-semibold text-black">{num(shown.budget)} {t.mio} : {num(shown.mix.production)} t</p>
          <p>{t.subsidy} : {shown.mix.subsidy} %</p>
          <p>{t.seeds} : {shown.mix.seeds} %</p>
        </div>
      )}
    </div>
  );
}

export function PolicySimulator({ lang }: { lang: "fr" | "en" }) {
  const t = TEXT[lang];
  const [h, setH] = useState<Hypotheses>(DEFAULTS);
  const [saved, setSaved] = useState<{ id: number; h: Hypotheses }[]>([]);
  const [mode, setMode] = useState<"budget" | "target">("budget");
  const [budget, setBudget] = useState(100);
  const [target, setTarget] = useState(7500);

  const set = (key: keyof Hypotheses) => (v: number) => setH((c) => ({ ...c, [key]: v }));
  const num = (v: number) => Math.round(v).toLocaleString(lang === "fr" ? "fr-FR" : "en-GB");
  const signed = (v: number) => `${v > 0 ? "+" : ""}${v} %`;
  const apply = (mix: { subsidy: number; seeds: number }) => setH((c) => ({ ...c, subsidy: mix.subsidy, seeds: mix.seeds }));

  const solution =
    mode === "budget"
      ? { reached: true, mix: bestForBudget(h, budget * 1e6) }
      : cheapestForTarget(h, target);

  const columns = [
    { key: "none", name: t.noAction, h: { ...h, subsidy: 0, seeds: 0 }, id: 0 },
    ...saved.map((s, i) => ({ key: String(s.id), name: `${t.scenario} ${LETTERS[i]}`, h: s.h, id: s.id })),
    { key: "current", name: t.you, h, id: 0 },
  ];
  const points: Point[] = columns.slice(1).map((c, i) => {
    const r = simulate(c.h);
    const current = c.key === "current";
    return { name: current ? t.you : LETTERS[i], cost: r.cost, production: r.production, current };
  });
  const base = simulate(columns[0].h);

  const rows: [string, (c: Hypotheses) => string, boolean?][] = [
    [t.rain, (c) => `${c.rain} %`],
    [t.fertChange, (c) => signed(c.fertChange)],
    [t.subsidy, (c) => `${c.subsidy} %`],
    [t.seeds, (c) => `${c.seeds} %`],
    [`${t.production} (t)`, (c) => num(simulate(c).production), true],
    [`${t.cost} (${t.mio})`, (c) => num(simulate(c).cost / 1e6)],
    [`${t.perTon} (FCFA)`, (c) => {
      const r = simulate(c);
      const gain = r.production - base.production;
      return gain >= 1 ? num(Math.round(r.cost / gain / 1000) * 1000) : t.noGain;
    }],
    [t.households, (c) => String(shortOf(simulate(c).yieldHa))],
  ];

  const tab = (m: "budget" | "target", label: string) => (
    <button
      type="button" onClick={() => setMode(m)} aria-pressed={mode === m}
      className={`border-b-2 pb-0.5 ${mode === m ? "border-brand font-semibold text-black" : "border-transparent text-black/65"}`}
    >
      {label}
    </button>
  );

  return (
    <div className="rounded-md border border-black/25 bg-white text-left">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-black/25 px-5 py-3">
        <p className="font-heading text-base font-semibold text-black">{t.app}</p>
        <p className="text-sm text-black/65">{t.context2} · {num(h.area)} ha</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
        <aside className="border-black/10 px-5 py-3 lg:border-r">
          <p className="pt-2 text-sm font-bold text-black">{t.context}</p>
          <Field label={t.rain} value={h.rain} min={0} max={30} step={5} unit="%" onChange={set("rain")} />
          <Field label={t.fertChange} value={h.fertChange} min={-20} max={60} step={5} unit="%" onChange={set("fertChange")} />
          <p className="pt-5 text-sm font-bold text-black">{t.actions}</p>
          <Field label={t.subsidy} value={h.subsidy} min={0} max={MAX_SUBSIDY} step={5} unit="%" onChange={set("subsidy")} />
          <Field label={t.seeds} value={h.seeds} min={0} max={MAX_SEEDS} step={5} unit="%" onChange={set("seeds")} />
          <details className="py-3">
            <summary className="cursor-pointer text-sm text-black/65">{t.units}</summary>
            <div className="mt-2">
              <NumberField label={t.area} value={h.area} onChange={set("area")} />
              <NumberField label={t.fertPrice} value={h.fertPrice} onChange={set("fertPrice")} />
              <NumberField label={t.seedCost} value={h.seedCost} onChange={set("seedCost")} />
            </div>
          </details>
        </aside>

        <div className="min-w-0 px-5 py-4">
          <p className="text-sm font-bold text-black">{t.chart}</p>
          <p className="mb-3 text-xs text-black/65">{t.chartHelp}</p>
          <Frontier h={h} points={points} num={num} t={t} onPick={(b) => apply(bestForBudget(h, b * 1e6))} />

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-black/10 py-3 text-sm">
            <span className="text-black">{t.find}</span>
            {tab("budget", t.aBudget)}
            {tab("target", t.aTarget)}
            <input
              type="number" min={0} inputMode="numeric" aria-label={mode === "budget" ? t.aBudget : t.aTarget}
              value={(mode === "budget" ? budget : target) || ""}
              onChange={(e) => (mode === "budget" ? setBudget : setTarget)(Math.max(0, Number(e.target.value)))}
              className="w-24 rounded border border-black/25 px-2 py-1 text-right tabular-nums focus:border-brand focus:outline-none"
            />
            <button type="button" onClick={() => apply(solution.mix)} className="rounded bg-brand px-3 py-1.5 font-semibold text-white hover:opacity-90">
              {t.apply}
            </button>
            <p className="w-full text-black/65" aria-live="polite">
              {solution.reached ? "" : `${t.tooFar} `}
              {t.subsidy} {solution.mix.subsidy} %, {t.seeds.toLowerCase()} {solution.mix.seeds} % : {num(solution.mix.production)} t, {num(solution.mix.cost / 1e6)} {t.mio}.
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-black">{t.compare}</p>
            <button
              type="button" disabled={saved.length >= 3}
              onClick={() => setSaved((s) => [...s, { id: Date.now(), h }])}
              className="rounded border border-black/25 px-3 py-1 text-sm text-black hover:border-brand disabled:opacity-40"
            >
              {t.keep}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="mt-2 w-full min-w-[460px] text-sm tabular-nums text-black">
              <thead>
                <tr className="border-b border-black">
                  <th />
                  {columns.map((c) => (
                    <th key={c.key} className="px-2 py-1.5 text-right font-semibold">
                      {c.name}
                      {c.id !== 0 && (
                        <button type="button" aria-label={`${t.remove} ${c.name}`} onClick={() => setSaved((s) => s.filter((x) => x.id !== c.id))} className="ml-1.5 text-black/65 hover:text-black">
                          ×
                        </button>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, cell, strong], i) => (
                  <tr key={label} className={`border-b ${i === 3 ? "border-black/25" : "border-black/10"} ${strong ? "font-semibold" : ""}`}>
                    <th scope="row" className="py-1.5 pr-2 text-left font-normal text-black/65">{label}</th>
                    {columns.map((c) => (
                      <td key={c.key} className={`px-2 py-1.5 text-right ${c.key === "current" ? "bg-emerald-50/50" : ""}`}>{cell(c.h)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs text-black/65">{t.source}</p>
          <details className="mt-1">
            <summary className="cursor-pointer text-xs text-black/65 underline">{t.how}</summary>
            <p className="mt-2 max-w-3xl text-sm text-black/65">{t.howText}</p>
          </details>
        </div>
      </div>
    </div>
  );
}
