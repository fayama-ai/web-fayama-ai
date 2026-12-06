// FAYAMA.AI training and capacity building, shown on the About page.
// Same programmes as the public GitHub profile (github.com/fayama-ai). Partner names are proper nouns and stay untranslated.
// Wolof uses the French text until a native speaker reviews a translation, as elsewhere on the site.
// The Kiswahili text needs a review by a native speaker.

import type { Lang } from "@/lib/content";

export interface TrainingProgramme {
  title: string;
  partners: string;
  audience: string;
}

export interface TrainingContent {
  tag: string;
  title: string;
  sub: string;
  partnersLabel: string;
  audienceLabel: string;
  programmes: TrainingProgramme[];
  resourcesTitle: string;
  resources: { label: string; url: string }[];
}

const PARTNERS = {
  pasec: "CRES, PASEC-CONFEMEN",
  senre: "SEN-RE (Sénégalaise de Réassurance)",
  ensae: "ENSAE Pierre Ndiaye, Dakar",
  academy: "Initiative 50x2030, Institut des Algorithmes du Sénégal, Development Gateway",
};

const URLS = {
  manual: "https://pasec2024-data-to-policy.github.io/manuel-r/",
  workshop: "https://pasec2024-data-to-policy.github.io/",
};

const en: TrainingContent = {
  tag: "Training",
  title: "Training and capacity building",
  sub: "Our team runs training in data science, artificial intelligence and spatial analysis with partner institutions in Senegal and West Africa.",
  partnersLabel: "Partners",
  audienceLabel: "Audience",
  programmes: [
    { title: "PASEC2024: from data to policy", partners: PARTNERS.pasec, audience: "Regional workshop: analysing PASEC2024 microdata with R and writing education policy briefs" },
    { title: "Data science and AI for reinsurance", partners: PARTNERS.senre, audience: "Executive training" },
    { title: "Exploratory spatial statistics", partners: PARTNERS.ensae, audience: "Statistics engineering students (ISEP3)" },
    { title: "Data-to-Policy Academy", partners: PARTNERS.academy, audience: "Data science and AI module" },
  ],
  resourcesTitle: "Public resources",
  resources: [
    { label: "Learning R to analyse PASEC data (in French)", url: URLS.manual },
    { label: "PASEC2024 workshop resources (in French)", url: URLS.workshop },
  ],
};

const fr: TrainingContent = {
  tag: "Formation",
  title: "Formation et renforcement de capacités",
  sub: "Notre équipe anime des formations en science des données, intelligence artificielle et analyse spatiale avec des institutions partenaires au Sénégal et en Afrique de l'Ouest.",
  partnersLabel: "Partenaires",
  audienceLabel: "Public",
  programmes: [
    { title: "PASEC2024 : des données aux politiques", partners: PARTNERS.pasec, audience: "Atelier régional : analyser les micro-données PASEC2024 avec R et rédiger des notes de politique éducative" },
    { title: "Data science et IA pour la réassurance", partners: PARTNERS.senre, audience: "Formation exécutive" },
    { title: "Statistique exploratoire spatiale", partners: PARTNERS.ensae, audience: "Élèves ingénieurs statisticiens (ISEP3)" },
    { title: "Académie Data-to-Policy", partners: PARTNERS.academy, audience: "Module Data Science et IA" },
  ],
  resourcesTitle: "Ressources publiques",
  resources: [
    { label: "Apprendre R pour analyser les données PASEC", url: URLS.manual },
    { label: "Ressources de l'atelier PASEC2024", url: URLS.workshop },
  ],
};

const es: TrainingContent = {
  tag: "Formación",
  title: "Formación y fortalecimiento de capacidades",
  sub: "Nuestro equipo imparte formaciones en ciencia de datos, inteligencia artificial y análisis espacial con instituciones asociadas en Senegal y África Occidental.",
  partnersLabel: "Socios",
  audienceLabel: "Público",
  programmes: [
    { title: "PASEC2024: de los datos a las políticas", partners: PARTNERS.pasec, audience: "Taller regional: analizar los microdatos de PASEC2024 con R y redactar notas de política educativa" },
    { title: "Ciencia de datos e IA para el reaseguro", partners: PARTNERS.senre, audience: "Formación ejecutiva" },
    { title: "Estadística exploratoria espacial", partners: PARTNERS.ensae, audience: "Estudiantes de ingeniería estadística (ISEP3)" },
    { title: "Academia Data-to-Policy", partners: PARTNERS.academy, audience: "Módulo de ciencia de datos e IA" },
  ],
  resourcesTitle: "Recursos públicos",
  resources: [
    { label: "Aprender R para analizar los datos PASEC (en francés)", url: URLS.manual },
    { label: "Recursos del taller PASEC2024 (en francés)", url: URLS.workshop },
  ],
};

const pt: TrainingContent = {
  tag: "Formação",
  title: "Formação e reforço de capacidades",
  sub: "A nossa equipa ministra formações em ciência de dados, inteligência artificial e análise espacial com instituições parceiras no Senegal e na África Ocidental.",
  partnersLabel: "Parceiros",
  audienceLabel: "Público",
  programmes: [
    { title: "PASEC2024: dos dados às políticas", partners: PARTNERS.pasec, audience: "Oficina regional: analisar os microdados do PASEC2024 com R e redigir notas de política educativa" },
    { title: "Ciência de dados e IA para o resseguro", partners: PARTNERS.senre, audience: "Formação executiva" },
    { title: "Estatística exploratória espacial", partners: PARTNERS.ensae, audience: "Estudantes de engenharia estatística (ISEP3)" },
    { title: "Academia Data-to-Policy", partners: PARTNERS.academy, audience: "Módulo de ciência de dados e IA" },
  ],
  resourcesTitle: "Recursos públicos",
  resources: [
    { label: "Aprender R para analisar os dados PASEC (em francês)", url: URLS.manual },
    { label: "Recursos da oficina PASEC2024 (em francês)", url: URLS.workshop },
  ],
};

const sw: TrainingContent = {
  tag: "Mafunzo",
  title: "Mafunzo na kujenga uwezo",
  sub: "Timu yetu inaendesha mafunzo ya sayansi ya data, akili bandia na uchambuzi wa kijiografia pamoja na taasisi washirika nchini Senegal na Afrika Magharibi.",
  partnersLabel: "Washirika",
  audienceLabel: "Walengwa",
  programmes: [
    { title: "PASEC2024: kutoka data hadi sera", partners: PARTNERS.pasec, audience: "Warsha ya kikanda: kuchambua data ndogo za PASEC2024 kwa R na kuandika muhtasari wa sera za elimu" },
    { title: "Sayansi ya data na akili bandia kwa bima mtawanyo", partners: PARTNERS.senre, audience: "Mafunzo kwa watendaji" },
    { title: "Takwimu za uchunguzi wa kijiografia", partners: PARTNERS.ensae, audience: "Wanafunzi wa uhandisi wa takwimu (ISEP3)" },
    { title: "Akademia ya Data-to-Policy", partners: PARTNERS.academy, audience: "Moduli ya sayansi ya data na akili bandia" },
  ],
  resourcesTitle: "Rasilimali za umma",
  resources: [
    { label: "Kujifunza R kuchambua data za PASEC (kwa Kifaransa)", url: URLS.manual },
    { label: "Rasilimali za warsha ya PASEC2024 (kwa Kifaransa)", url: URLS.workshop },
  ],
};

export const TRAINING: Record<Lang, TrainingContent> = { en, fr, wo: fr, es, pt, sw };

export function getTraining(lang: Lang): TrainingContent {
  return TRAINING[lang] ?? TRAINING.en;
}
