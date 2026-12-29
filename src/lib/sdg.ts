import type { Lang } from "@/lib/content";

// Objectifs de développement durable : couleurs officielles et sigle dans chaque langue.
export const SDG_COLORS: Record<number, string> = {
  1: "#E5243B", 2: "#DDA63A", 6: "#26BDE2", 8: "#A21942", 9: "#FD6925",
  10: "#DD1367", 12: "#BF8B2E", 13: "#3F7E44", 15: "#56C02B", 17: "#19486A",
};

// ODD servis par chaque solution, rattachés par l'icône de la solution.
export const PILLAR_SDGS: Record<string, number[]> = {
  userCheck: [1, 8, 10], stethoscope: [2], calendarDays: [2, 13], satellite: [2, 13],
  aperture: [2, 9], mic: [2, 10], droplets: [6, 2], pawPrint: [2, 1], bookOpen: [2, 10],
  activity: [1, 17], network: [1, 8], microscope: [1, 10], sprout: [2], mapPinned: [1, 10],
  waves: [13, 1], landmark: [8, 1], shieldCheck: [1, 13], leaf: [13, 15],
  lineChart: [2, 8], packageCheck: [12, 2], warehouse: [12, 2],
};

export const SDG_LABEL: Record<Lang, string> = { fr: "ODD", wo: "ODD", en: "SDG", es: "ODS", pt: "ODS", sw: "SDG" };

/** Le wolof reprend le français. */
export const sdgLang = (lang: Lang): Exclude<Lang, "wo"> => (lang === "wo" ? "fr" : lang);
