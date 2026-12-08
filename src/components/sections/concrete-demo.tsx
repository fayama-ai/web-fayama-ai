"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "framer-motion";
import { Mic, UserCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { Dashboard, Kpi, Segmented } from "@/components/ui/dashboard-kit";
import { FORECAST_TEXT, ForecastDemo } from "@/components/sections/forecast-demo";
import { PolicySimulator } from "@/components/sections/policy-simulator";
import { INSURANCE_TEXT, InsuranceDemo } from "@/components/sections/insurance-demo";

// Textes en français et en anglais ; les autres langues du site retombent sur l'anglais.
const TEXT = {
  fr: {
    tabs: ["Cultures et sols", "Prévisions"],
    farmer: {
      title: "Une photo suffit",
      body: "Un maraîcher voit ses tomates dépérir. Il envoie une photo et un message vocal dans sa langue. L'IA propose une piste, un agronome la vérifie et répond.",
      note: "Exemple d'usage type, pas un projet déjà réalisé.",
      place: "Les Niayes, Sénégal",
      voice: "Message vocal en wolof · 0:12",
      question: "Mes feuilles brunissent et se recroquevillent.",
      ai: "Cela ressemble au mildiou. Un agronome vérifie votre photo.",
      expertName: "Agronome",
      expert: "Je confirme. Retirez et détruisez les feuilles atteintes, et arrosez au pied sans mouiller le feuillage.",
      credit: "Photo : Scot Nelson, CC BY-SA 2.0",
    },
    decider: {
      title: "La bonne culture au bon endroit",
      body: "Pour un ministère ou une ONG : savoir ce qui est cultivé, sur quelle surface, et si le sol et la pluie le permettent. Puis agir, avant les semis suivants.",
      note: "Démonstration sur données simulées.",
      steps: ["Cultures", "Surfaces", "Sol et pluie", "Décalage", "Décision"],
      crops: { m: "Mil", a: "Arachide", x: "Maïs" },
      areas: "Surfaces estimées",
      soil: "Zone hachurée : sols sableux et pluies faibles ces dernières saisons.",
      gap: "de maïs sur des terres peu adaptées.",
      decision: "Orienter les prochaines semences de cette zone vers le mil ou le sorgho, après vérification au champ.",
      decisionLabel: "Action proposée",
      replay: "Rejouer",
      credit: "Sentinel-2 cloudless (s2maps.eu) par EOX, données Copernicus Sentinel modifiées 2016",
      mapLabel: "Carte de démonstration des cultures",
      app: "Observatoire des cultures",
      sample: "données d'exemple",
      mapped: "Surface cartographiée",
      plots: "Blocs de parcelles",
      risk: "Maïs sur terres peu adaptées",
    },
  },
  en: {
    tabs: ["Crops and soils", "Forecasts"],
    farmer: {
      title: "One photo is enough",
      body: "A market gardener sees the tomatoes failing, and sends a photo with a voice message. The AI suggests a lead, an agronomist checks it and replies.",
      note: "Typical use case, not a completed project.",
      place: "Niayes, Senegal",
      voice: "Voice message in Wolof · 0:12",
      question: "My leaves are turning brown and curling up.",
      ai: "This looks like late blight. An agronomist is checking your photo.",
      expertName: "Agronomist",
      expert: "Confirmed. Remove and destroy the affected leaves, and water at the base without wetting the foliage.",
      credit: "Photo: Scot Nelson, CC BY-SA 2.0",
    },
    decider: {
      title: "The right crop in the right place",
      body: "For a ministry or an NGO: know what is grown, on how many hectares, and whether soil and rainfall allow it. Then act before the next sowing.",
      note: "Demonstration on simulated data.",
      steps: ["Crops", "Areas", "Soil and rain", "Mismatch", "Decision"],
      crops: { m: "Millet", a: "Groundnut", x: "Maize" },
      areas: "Estimated areas",
      soil: "Hatched zone: sandy soils and low rainfall in recent seasons.",
      gap: "of maize on poorly suited land.",
      decision: "Steer the next seed supply in this zone towards millet or sorghum, after field checks.",
      decisionLabel: "Suggested action",
      replay: "Replay",
      credit: "Sentinel-2 cloudless (s2maps.eu) by EOX, modified Copernicus Sentinel data 2016",
      mapLabel: "Demonstration crop map",
      app: "Crop observatory",
      sample: "sample data",
      mapped: "Mapped area",
      plots: "Plot blocks",
      risk: "Maize on poorly suited land",
    },
  },
};

type Content = (typeof TEXT)["fr"];
type Crop = "m" | "a" | "x";

/* ---------- Carte de démonstration ---------- */

const CROP_COLOR: Record<Crop, string> = { m: "#ffd54f", a: "#ab47bc", x: "#5e9446" };

// Une lettre par bloc de parcelles : m = mil, a = arachide, x = maïs, . = hors culture.
const LAYOUT = ["maamm.m", "am.axxa", "mxamaxm", "axxmama"];
const COLS = 7;
const ROWS = LAYOUT.length;
// Blocs situés dans la zone peu favorable : [colonne, ligne].
const DRY = new Set(["4,0", "5,0", "6,0", "4,1", "5,1", "6,1", "4,2", "5,2"]);

// Sommets légèrement décalés, arrondis pour un rendu identique serveur et navigateur.
const vertex = (c: number, r: number): [number, number] => [
  Math.round(34 + (c * 732) / COLS + Math.sin(c * 2.3 + r * 4.1) * 16),
  Math.round(34 + (r * 432) / ROWS + Math.cos(c * 3.7 + r * 1.9) * 14),
];

const PLOTS = LAYOUT.flatMap((row, r) =>
  [...row].flatMap((code, c) => {
    if (code === ".") return [];
    const pts = [vertex(c, r), vertex(c + 1, r), vertex(c + 1, r + 1), vertex(c, r + 1)];
    const cx = pts.reduce((s, p) => s + p[0], 0) / 4;
    const cy = pts.reduce((s, p) => s + p[1], 0) / 4;
    const inner = pts.map(([x, y]) => [Math.round(cx + (x - cx) * 0.9), Math.round(cy + (y - cy) * 0.9)]);
    // Aire (formule du lacet) ; l'image couvre environ 3,2 km x 2 km, soit 0,00167 ha par unité.
    const area = Math.abs(
      inner.reduce((s, [x, y], i) => {
        const [nx, ny] = inner[(i + 1) % 4];
        return s + x * ny - nx * y;
      }, 0),
    ) / 2;
    const crop = code as Crop;
    return [{
      id: `${c},${r}`,
      crop,
      points: inner.map((p) => p.join(",")).join(" "),
      ha: area * 0.00167,
      mismatch: crop === "x" && DRY.has(`${c},${r}`),
      delay: (c + r) * 0.05,
    }];
  }),
);

const hectares = (list: typeof PLOTS) => Math.round(list.reduce((s, p) => s + p.ha, 0));
const TOTALS = (["m", "a", "x"] as Crop[]).map((crop) => ({
  crop,
  ha: hectares(PLOTS.filter((p) => p.crop === crop)),
}));
const GAP_HA = hectares(PLOTS.filter((p) => p.mismatch));
const MAX_HA = Math.max(...TOTALS.map((t) => t.ha));

function CropMap({ t }: { t: Content["decider"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(1);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || !inView || step >= 5) return;
    const id = setTimeout(() => setStep((s) => s + 1), reduce ? 0 : 2600);
    return () => clearTimeout(id);
  }, [auto, inView, step, reduce]);

  const choose = (n: number) => {
    setAuto(false);
    setStep(n);
  };

  const appear = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 } };

  return (
    <div ref={ref}>
    <Dashboard title={t.app} badge={t.sample}>
      <div className="grid grid-cols-2 gap-3 px-4 pt-4 md:grid-cols-4">
        <Kpi hero label={t.mapped} value={String(TOTALS.reduce((s, c) => s + c.ha, 0))} unit="ha" />
        <Kpi label={t.plots} value={String(PLOTS.length)} />
        <Kpi label={t.crops.x} value={String(TOTALS[2].ha)} unit="ha" />
        <Kpi label={t.risk} value={String(GAP_HA)} unit="ha" delta={`${Math.round((GAP_HA / TOTALS[2].ha) * 100)} %`} good={false} />
      </div>
      <div className="flex flex-wrap items-center gap-3 p-4">
        <Segmented options={t.steps.map((label, i) => [i + 1, `${i + 1}. ${label}`] as [number, string])} value={step} onChange={choose} />
        <button type="button" onClick={() => { setStep(1); setAuto(true); }} className="ml-auto text-xs font-semibold text-brand underline underline-offset-4">
          {t.replay}
        </button>
      </div>

      <div className="grid lg:grid-cols-[1fr_300px]">
        <div className="relative">
          <svg viewBox="0 0 800 500" role="img" aria-label={t.mapLabel} className="block w-full">
            <defs>
              <pattern id="hachures" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="4" height="14" fill="#ffffff" opacity="0.4" />
              </pattern>
            </defs>
            <image href="/images/demo/champs.webp" width="800" height="500" />
            {/* Voile sombre pour que les couleurs des cultures ressortent du sable */}
            <rect width="800" height="500" fill="#0c130e" opacity="0.42" />

            {PLOTS.map((p) => (
              <motion.polygon
                key={p.id}
                points={p.points}
                fill={CROP_COLOR[p.crop]}
                stroke="white"
                strokeWidth="2"
                initial={{ opacity: 0 }}
                animate={{ opacity: !inView ? 0 : step >= 4 && !p.mismatch ? 0.28 : 0.85 }}
                transition={{ duration: 0.5, delay: step === 1 ? p.delay : 0 }}
              />
            ))}

            {step >= 3 && (
              <motion.path
                d="M440 30 L772 30 L772 262 L670 345 L560 330 L520 240 L436 205 Z"
                fill="url(#hachures)"
                stroke="#ffffff"
                strokeWidth="3"
                strokeDasharray="10 8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
            )}

            {step >= 4 &&
              PLOTS.filter((p) => p.mismatch).map((p) => (
                <motion.polygon
                  key={`alerte-${p.id}`}
                  points={p.points}
                  fill="#e53935"
                  stroke="#fff"
                  strokeWidth="5"
                  initial={{ opacity: 0 }}
                  animate={reduce ? { opacity: 0.95 } : { opacity: [0.95, 0.45, 0.95] }}
                  transition={reduce ? undefined : { duration: 1.4, repeat: Infinity }}
                />
              ))}
          </svg>
          <p className="bg-black px-3 py-1.5 text-[0.65rem] text-white/75">{t.credit}</p>
        </div>

        <div className="space-y-4 border-black/10 bg-white p-4 lg:border-l" aria-live="polite">
          <ul className="space-y-3">
            {TOTALS.map(({ crop, ha }) => (
              <li key={crop}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-semibold text-black">
                    <span className="size-3 rounded-sm" style={{ background: CROP_COLOR[crop] }} aria-hidden />
                    {t.crops[crop]}
                  </span>
                  {step >= 2 && (
                    <motion.span {...appear} className="font-heading font-semibold text-xl text-black">
                      {ha} ha <span className="text-xs font-normal text-black/65">± {Math.round(ha * 0.12)}</span>
                    </motion.span>
                  )}
                </div>
                {step >= 2 && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(ha / MAX_HA) * 100}%` }}
                    className="mt-1 h-1"
                    style={{ background: CROP_COLOR[crop] }}
                  />
                )}
              </li>
            ))}
          </ul>
          {step >= 2 && <p className="text-xs text-black/65">{t.areas}</p>}

          <AnimatePresence>
            {step >= 3 && (
              <motion.p key="sol" {...appear} className="border-t border-black/20 pt-3 text-sm text-black/75">
                {t.soil}
              </motion.p>
            )}
            {step >= 4 && (
              <motion.p key="ecart" {...appear} className="border-t border-black/20 pt-3 text-sm text-black">
                <strong className="font-heading font-semibold text-3xl text-black">{GAP_HA} ha</strong> {t.gap}
              </motion.p>
            )}
            {step >= 5 && (
              <motion.div key="action" {...appear} className="border-l-[3px] border-[#3e6b2f] pl-4">
                <p className="text-sm font-bold text-[#3e6b2f]">
                  {t.decisionLabel}
                </p>
                <p className="mt-1 font-heading font-semibold text-lg leading-snug text-black">{t.decision}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Dashboard>
    </div>
  );
}

/* ---------- Téléphone de l'agriculteur ---------- */

function Phone({ t }: { t: Content["farmer"] }) {
  const bubble = (delay: number) => ({
    initial: { opacity: 0, y: 18, scale: 0.95 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true },
    transition: { delay, type: "spring" as const, stiffness: 220, damping: 22 },
  });

  return (
    <div className="mx-auto w-full max-w-[340px]">
      <div className="overflow-hidden rounded-[2.6rem] border-[10px] border-black bg-white shadow-xl">
        <div className="bg-brand px-5 py-4 text-white">
          <p className="font-heading text-lg font-bold">FAYAMA.AI</p>
          <p className="text-xs text-white/75">{t.place}</p>
        </div>
        <div className="space-y-3 px-3 py-5">
          <motion.div {...bubble(0.2)} className="ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-emerald-50/50 p-2">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
              <Image src="/images/demo/feuille.webp" alt={t.question} fill sizes="280px" className="object-cover" />
            </div>
            <p className="px-1 pt-2 text-sm text-black">{t.question}</p>
            <p className="flex items-center gap-1.5 px-1 py-1 text-[0.7rem] text-black/65">
              <Mic className="size-3" aria-hidden /> {t.voice}
            </p>
          </motion.div>
          <motion.div {...bubble(1.4)} className="max-w-[90%] rounded-2xl rounded-bl-sm bg-brand-600 p-3 text-sm text-white">
            {t.ai}
          </motion.div>
          <motion.div {...bubble(2.8)} className="max-w-[90%] rounded-2xl rounded-bl-sm border border-brand/30 bg-brand-50 p-3">
            <p className="flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-brand">
              <UserCheck className="size-3" aria-hidden /> {t.expertName}
            </p>
            <p className="mt-1 text-sm text-black">{t.expert}</p>
          </motion.div>
        </div>
      </div>
      <p className="mt-3 text-center text-[0.65rem] text-black/65">{t.credit}</p>
    </div>
  );
}

/* ---------- Prévisions : simuler une politique ou suivre la saison ---------- */

function Forecasts({ lang }: { lang: "fr" | "en" }) {
  const [view, setView] = useState(0);
  const labels = lang === "fr" ? ["Tester une politique", "Suivre la saison"] : ["Test a policy", "Follow the season"];
  return (
    <div>
      <div className="mb-4 inline-flex flex-wrap gap-1 rounded-xl bg-white p-1 shadow-sm">
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setView(i)}
            aria-pressed={view === i}
            className={`rounded-lg px-5 py-2 text-sm font-semibold ${view === i ? "bg-[#dcedd9] text-[#3e6b2f]" : "text-black/65 hover:bg-emerald-50"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {view === 0 ? <PolicySimulator lang={lang} /> : <ForecastDemo lang={lang} />}
    </div>
  );
}

/* ---------- Démo d'un profil : 0 agriculteur, 1 gouvernement ou ONG, 2 assureur ou banque ---------- */

function Heading({ title, body, note }: { title: string; body: string; note: string }) {
  return (
    <div className="max-w-2xl">
      <h3 className="font-heading font-semibold text-3xl text-black">{title}</h3>
      <p className="mt-3 max-w-xl leading-relaxed text-black/75">{body}</p>
      <p className="mt-3 text-sm text-black/65">{note}</p>
    </div>
  );
}

function Decider({ t, lang }: { t: Content; lang: "fr" | "en" }) {
  const [tab, setTab] = useState(0);
  const view = [t.decider, FORECAST_TEXT[lang]][tab];

  return (
    <div>
      <div className="flex flex-wrap gap-x-9 gap-y-2 border-b border-black/20">
        {t.tabs.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setTab(i)}
            aria-pressed={tab === i}
            className={`border-b-[3px] pb-3 font-heading font-semibold text-xl ${tab === i ? "border-black text-black" : "border-transparent text-black/50 hover:text-black"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-8 space-y-8">
        <Heading title={view.title} body={view.body} note={view.note} />
        {tab === 0 ? <CropMap t={t.decider} /> : <Forecasts lang={lang} />}
      </div>
    </div>
  );
}

export function DemoPanel({ audience }: { audience: number }) {
  const { lang } = useLanguage();
  const code = (lang === "fr" || lang === "wo") ? "fr" : "en";
  const t = TEXT[code];

  return (
    <MotionConfig reducedMotion="user">
      {audience === 0 && (
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <Heading title={t.farmer.title} body={t.farmer.body} note={t.farmer.note} />
          <Phone t={t.farmer} />
        </div>
      )}
      {audience === 1 && <Decider t={t} lang={code} />}
      {audience === 2 && (
        <div className="space-y-8">
          <Heading title={INSURANCE_TEXT[code].title} body={INSURANCE_TEXT[code].body} note={INSURANCE_TEXT[code].note} />
          <InsuranceDemo lang={code} />
        </div>
      )}
    </MotionConfig>
  );
}
