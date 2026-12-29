"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LayoutGroup, MotionConfig, motion } from "framer-motion";
import { ArrowRight, Layers, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PILLAR_SDGS, SDG_COLORS, SDG_LABEL } from "@/lib/sdg";
import { ICONS } from "@/components/icon-map";

const SOLUTION_ACCENT = [
  "bg-brand", "bg-gold", "bg-terracotta", "bg-brand-500",
  "bg-blue-600", "bg-green-600", "bg-amber-600",
];

// Images keyed by the pillar's icon, so the order of the list can change freely.
// Pillars without an image show their icon instead.
const PILLAR_IMAGES: Record<string, string> = {
  calendarDays: "/images/vignettes/calendarDays.webp",
  mic: "/images/vignettes/mic.webp",
  droplets: "/images/vignettes/droplets.webp",
  pawPrint: "/images/vignettes/pawPrint.webp",
  landmark: "/images/vignettes/landmark.webp",
  shieldCheck: "/images/vignettes/shieldCheck.webp",
  packageCheck: "/images/vignettes/packageCheck.webp",
  warehouse: "/images/vignettes/warehouse.webp",
  activity: "/images/thumbs/action.webp",
  network: "/images/thumbs/insight_food_security.webp",
  microscope: "/images/lettres/f-3.webp",
  userCheck: "/images/public-agriculteurs.webp",
  stethoscope: "/images/lettres/action-1.webp",
  satellite: "/images/thumbs/mapping.webp",
  aperture: "/images/thumbs/fayama_hero_plant.webp",
  sprout: "/images/thumbs/agriculture.webp",
  mapPinned: "/images/insight_poverty_targeting.webp",
  bot: "/images/fayama_hero_experts.webp",
  lineChart: "/images/thumbs/access.webp",
  waves: "/images/insight_flood_mapping.webp",
  leaf: "/images/insight_carbon_credits.webp",
  bookOpen: "/images/insight_indigenous_knowledge.webp",
};

// Familles de solutions : chaque solution est rattachée par son icône, valable dans toutes les langues.
const GROUPS = [
  {
    id: "conseil",
    image: "/images/insight_crop_disease.webp",
    icons: ["stethoscope", "calendarDays", "mic", "bot", "bookOpen"],
    fr: { name: "Conseiller le producteur", line: "Au champ et dans sa langue" },
    en: { name: "Advising farmers", line: "In the field, in their language" },
  },
  {
    id: "terres",
    image: "/images/hero-satellite.webp",
    icons: ["satellite", "aperture", "droplets", "pawPrint"],
    fr: { name: "Observer terres, eau et troupeaux", line: "Du satellite au pâturage" },
    en: { name: "Watching land, water and herds", line: "From satellite to pasture" },
  },
  {
    id: "risques",
    image: "/images/insight_flood_mapping.webp",
    icons: ["sprout", "waves", "mapPinned"],
    fr: { name: "Anticiper les crises", line: "Alimentation, climat, vulnérabilité" },
    en: { name: "Anticipating crises", line: "Food, climate, vulnerability" },
  },
  {
    id: "politiques",
    image: "/images/action.webp",
    icons: ["activity", "network", "microscope"],
    fr: { name: "Évaluer les politiques", line: "Mesurer et simuler avant de décider" },
    en: { name: "Assessing policies", line: "Measure and simulate before deciding" },
  },
  {
    id: "finance",
    image: "/images/public-assureurs.webp",
    icons: ["userCheck", "landmark", "shieldCheck", "leaf"],
    fr: { name: "Financer et assurer", line: "Identité, crédit, assurance, carbone" },
    en: { name: "Financing and insuring", line: "Identity, credit, insurance, carbon" },
  },
  {
    id: "marche",
    image: "/images/food_new.webp",
    icons: ["lineChart", "packageCheck", "warehouse"],
    fr: { name: "Vendre et conserver", line: "Marchés, traçabilité, stockage" },
    en: { name: "Selling and storing", line: "Markets, traceability, storage" },
  },
];

const UI = {
  fr: { open: "Cliquez pour découvrir", families: "familles", solutions: "solutions", restack: "Rempiler les cartes", pick: "Choisissez une famille pour voir ses solutions.", close: "Fermer" },
  en: { open: "Click to explore", families: "families", solutions: "solutions", restack: "Stack the cards again", pick: "Pick a family to see its solutions.", close: "Close" },
};

const SPRING = { type: "spring", stiffness: 210, damping: 26 } as const;

export function SolutionsSection() {
  const { lang, c } = useLanguage();
  const l = (lang === "fr" || lang === "wo") ? "fr" : "en";
  const ui = UI[l];
  const [spread, setSpread] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const pillars = c.solutions.pillars;
  const groups = GROUPS.map((g) => ({
    ...g,
    ...g[l],
    items: g.icons.flatMap((icon) => pillars.filter((p) => p.icon === icon)),
  }));
  const open = groups.find((g) => g.id === openId);

  // Un lien comme /solutions#finance ouvre directement la famille visée.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (GROUPS.some((g) => g.id === id)) {
      // Le lien visé n'est connu que dans le navigateur, après le rendu statique.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSpread(true);
      setOpenId(id);
    }
  }, []);

  useEffect(() => {
    if (openId) panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [openId]);

  return (
    <section className="overflow-x-clip bg-white pt-32 pb-14">
      <div className="section-shell">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div>
            <span className="eyebrow">{c.solutions.tag}</span>
            <h1 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
              {c.solutions.title}
            </h1>
            <div className="mt-5 h-[3px] w-11 rounded bg-brand" />
          </div>
          <p className="text-muted-foreground">{c.solutions.sub}</p>
        </div>

        <MotionConfig reducedMotion="user">
          <LayoutGroup>
            {!spread ? (
              <motion.button
                type="button"
                onClick={() => setSpread(true)}
                initial="rest"
                animate="rest"
                whileHover="fan"
                whileFocus="fan"
                className="relative mx-auto mt-12 block h-[400px] w-full max-w-[640px] cursor-pointer"
              >
                {groups.map((g, i) => {
                  const k = i - (groups.length - 1) / 2;
                  const top = i === groups.length - 1;
                  return (
                    <motion.span
                      key={g.id}
                      layoutId={`famille-${g.id}`}
                      transition={SPRING}
                      className="absolute left-1/2 top-8 -ml-[130px] block h-[320px] w-[260px]"
                      style={{ zIndex: i }}
                    >
                      <motion.span
                        variants={{
                          rest: { x: k * 12, y: Math.abs(k) * 3, rotate: k * 3 },
                          fan: { x: `${k * 22}%`, y: Math.abs(k) * 10, rotate: k * 7 },
                        }}
                        transition={SPRING}
                        className="relative block size-full origin-bottom overflow-hidden rounded-2xl border-4 border-white bg-brand shadow-xl"
                      >
                        <Image src={g.image} alt="" fill sizes="260px" loading="eager" className="object-cover" />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        {top && (
                          <span className="absolute inset-x-0 bottom-0 block p-5 text-left text-white">
                            <Layers className="mb-2 size-6 text-gold" aria-hidden />
                            <span className="block font-heading text-2xl font-bold leading-tight">
                              {pillars.length} {ui.solutions}
                            </span>
                            <span className="block text-sm text-white/80">
                              {groups.length} {ui.families}
                            </span>
                            <span className="mt-3 flex items-center gap-2 text-sm font-semibold">
                              {ui.open} <ArrowRight className="size-4" aria-hidden />
                            </span>
                          </span>
                        )}
                      </motion.span>
                    </motion.span>
                  );
                })}
              </motion.button>
            ) : (
              <>
                <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-muted-foreground">{ui.pick}</p>
                  <button
                    type="button"
                    onClick={() => { setOpenId(null); setSpread(false); }}
                    className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand/5"
                  >
                    <Layers className="size-4" aria-hidden /> {ui.restack}
                  </button>
                </div>

                <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {groups.map((g) => {
                    const active = g.id === openId;
                    return (
                      <motion.button
                        key={g.id}
                        type="button"
                        layoutId={`famille-${g.id}`}
                        transition={SPRING}
                        onClick={() => setOpenId(active ? null : g.id)}
                        aria-expanded={active}
                        className="group relative h-56 cursor-pointer text-left"
                      >
                        {/* Deux cartes dessous pour signaler qu'il y a une pile à ouvrir */}
                        <span aria-hidden className="absolute inset-0 rotate-[3deg] rounded-2xl bg-brand/20 transition-transform group-hover:rotate-[6deg]" />
                        <span aria-hidden className="absolute inset-0 -rotate-2 rounded-2xl bg-gold/40 transition-transform group-hover:-rotate-[4deg]" />
                        <span
                          className={`relative block size-full overflow-hidden rounded-2xl bg-brand shadow-md transition group- ${active ? "ring-4 ring-brand" : openId ? "opacity-60" : ""}`}
                        >
                          <Image src={g.image} alt="" fill sizes="(max-width: 640px) 100vw, 360px" className="object-cover" />
                          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                          <span className="absolute right-3 top-3 rounded-lg bg-white px-3 py-1 text-xs font-bold text-brand">
                            {g.items.length} {ui.solutions}
                          </span>
                          <span className="absolute inset-x-0 bottom-0 block p-5 text-white">
                            <span className="block font-heading text-xl font-bold leading-tight">{g.name}</span>
                            <span className="mt-1 block text-sm text-white/80">{g.line}</span>
                          </span>
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </>
            )}
          </LayoutGroup>

          {open && (
            <div ref={panelRef} key={open.id} className="mt-12 scroll-mt-24 border-t border-border pt-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-heading text-2xl font-bold text-earth">{open.name}</h2>
                <button
                  type="button"
                  onClick={() => setOpenId(null)}
                  aria-label={ui.close}
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-brand hover:bg-brand/5"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {open.items.map((p, i) => {
                  const accent = SOLUTION_ACCENT[i % SOLUTION_ACCENT.length];
                  const img = PILLAR_IMAGES[p.icon];
                  const Icon = ICONS[p.icon] ?? ICONS.sprout;
                  return (
                    <motion.article
                      key={p.icon}
                      initial={{ opacity: 0, y: -50, rotate: i % 2 ? 4 : -4 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      transition={{ ...SPRING, delay: i * 0.09 }}
                      className="relative overflow-hidden rounded-2xl border border-border bg-sand p-7"
                    >
                      <span className={`absolute inset-x-0 top-0 h-[3px] ${accent}`} />
                      <div className="relative mb-5 flex size-24 items-center justify-center overflow-hidden rounded-full border-2 border-brand/20 bg-brand/10">
                        {img ? (
                          <Image src={img} alt="" fill sizes="96px" className="object-cover" />
                        ) : (
                          <Icon className="size-6 text-brand" aria-hidden />
                        )}
                      </div>
                      <h3 className="font-heading text-lg font-bold text-earth">{p.title}</h3>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {(PILLAR_SDGS[p.icon] ?? []).map((n) => (
                          <li key={n} className="inline-flex items-center gap-1.5 rounded-md border border-border bg-white px-2 py-0.5 text-xs font-semibold text-earth">
                            <span aria-hidden className="size-2.5 rounded-[3px]" style={{ backgroundColor: SDG_COLORS[n] }} />
                            {SDG_LABEL[lang]} {n}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                      {p.example && (
                        <p className="mt-4 rounded-xl bg-brand/5 px-4 py-3 text-sm leading-relaxed text-earth/80">
                          <span className="font-semibold text-brand">
                            {c.solutions.exampleLabel ?? "Example:"}{" "}
                          </span>
                          <span>{p.example}</span>
                        </p>
                      )}
                    </motion.article>
                  );
                })}
              </div>
            </div>
          )}
        </MotionConfig>
      </div>
    </section>
  );
}
