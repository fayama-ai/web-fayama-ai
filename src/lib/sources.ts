// Sources cited on the website. Generated from the verified reference list of the
// FAYAMA.AI action plan (strategy-action-plan/source/refs.py), accessed 5 December 2026.
// Wolof uses the French headings until a native speaker reviews a translation.

import type { Lang } from "@/lib/content";

export interface SourceRef {
  cite: string;
  url: string;
}

export interface SourcesText {
  nav: string;
  tag: string;
  title: string;
  sub: string;
  groups: string[];
}

export const SOURCE_GROUPS: SourceRef[][] = [
  [
    { cite: "FAO, IFAD, UNICEF, WFP & WHO (2026). The State of Food Security and Nutrition in the World 2026. Rome: FAO.", url: "https://www.fao.org/newsroom/detail/un-report--global-hunger-levels-ease-for-third-consecutive-year-as-regional-disparities-persist/en" },
    { cite: "CILSS / AGRHYMET (2026). Cadre Harmonisé, fiche de communication, analyse de mars 2026, situation projetée juin à août 2026.", url: "https://agrhymet.cilss.int/wp-content/uploads/2026/07/CH-FICHE-COMMUNICATION-JUIN-2026_english.pdf" },
  ],
  [
    { cite: "European Space Agency (n.d.). Copernicus Sentinel-2 mission; data access through the Copernicus Data Space Ecosystem (dataspace.copernicus.eu).", url: "https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-2" },
    { cite: "Funk, C. et al. (2015). The climate hazards infrared precipitation with stations: a new environmental record for monitoring extremes. Scientific Data 2, 150066.", url: "https://www.chc.ucsb.edu/data/chirps" },
    { cite: "Hersbach, H. et al. (2020). The ERA5 global reanalysis. Quarterly Journal of the Royal Meteorological Society 146(730): 1999-2049.", url: "https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels" },
    { cite: "FAO (n.d.). WaPOR, remote sensing for water productivity (version 3).", url: "https://www.fao.org/in-action/remote-sensing-for-water-productivity/wapor-data/en" },
  ],
  [
    { cite: "Fabregas, R., Kremer, M. & Schilbach, F. (2019). Realizing the potential of digital development: The case of agricultural advice. Science 366(6471): eaay3038.", url: "https://doi.org/10.1126/science.aay3038" },
    { cite: "Jean, N., Burke, M., Xie, M., Davis, W.M., Lobell, D.B. & Ermon, S. (2016). Combining satellite imagery and machine learning to predict poverty. Science 353(6301): 790-794.", url: "https://doi.org/10.1126/science.aaf7894" },
    { cite: "Aiken, E., Bellue, S., Karlan, D., Udry, C. & Blumenstock, J.E. (2022). Machine learning and phone data can improve targeting of humanitarian aid. Nature 603: 864-870.", url: "https://doi.org/10.1038/s41586-022-04484-9" },
    { cite: "Burke, M. & Lobell, D.B. (2017). Satellite-based assessment of yield variation and its determinants in smallholder African systems. PNAS 114(9): 2189-2194.", url: "https://doi.org/10.1073/pnas.1616919114" },
  ],
  [
    { cite: "WFP (2020 onward). HungerMap LIVE.", url: "https://innovation.wfp.org/project/hungermap-live" },
    { cite: "GEOGLAM (n.d.). Crop Monitor (Crop Monitor for AMIS, Crop Monitor for Early Warning, Global Crop Monitor).", url: "https://www.cropmonitor.org/" },
  ],
];

const TEXT: Record<Lang, SourcesText> = {
  en: {
    nav: "Sources",
    tag: "Sources",
    title: "References",
    sub: "The figures, data and studies cited on this site. Online sources were accessed on 5 December 2026.",
    groups: ["Figures on hunger and food insecurity", "Open data we use", "Research cited", "Early-warning systems we complement"],
  },
  fr: {
    nav: "Sources",
    tag: "Sources",
    title: "Références",
    sub: "Les chiffres, données et études cités sur ce site. Les sources en ligne ont été consultées le 5 décembre 2026.",
    groups: ["Chiffres sur la faim et l'insécurité alimentaire", "Données ouvertes utilisées", "Études citées", "Systèmes d'alerte que nous complétons"],
  },
  wo: {
    nav: "Sources",
    tag: "Sources",
    title: "Références",
    sub: "Les chiffres, données et études cités sur ce site. Les sources en ligne ont été consultées le 5 décembre 2026.",
    groups: ["Chiffres sur la faim et l'insécurité alimentaire", "Données ouvertes utilisées", "Études citées", "Systèmes d'alerte que nous complétons"],
  },
  es: {
    nav: "Fuentes",
    tag: "Fuentes",
    title: "Referencias",
    sub: "Las cifras, los datos y los estudios citados en este sitio. Las fuentes en línea se consultaron el 5 de diciembre de 2026.",
    groups: ["Cifras sobre el hambre y la inseguridad alimentaria", "Datos abiertos que utilizamos", "Investigación citada", "Sistemas de alerta temprana que complementamos"],
  },
  pt: {
    nav: "Fontes",
    tag: "Fontes",
    title: "Referências",
    sub: "Os números, dados e estudos citados neste site. As fontes online foram consultadas a 5 de dezembro de 2026.",
    groups: ["Números sobre a fome e a insegurança alimentar", "Dados abertos que utilizamos", "Investigação citada", "Sistemas de alerta precoce que complementamos"],
  },
  sw: {
    nav: "Vyanzo",
    tag: "Vyanzo",
    title: "Marejeo",
    sub: "Takwimu, data na tafiti zilizonukuliwa kwenye tovuti hii. Vyanzo vya mtandaoni vilifikiwa tarehe 5 Desemba 2026.",
    groups: ["Takwimu kuhusu njaa na ukosefu wa usalama wa chakula", "Data huria tunazotumia", "Tafiti zilizonukuliwa", "Mifumo ya tahadhari ya mapema tunayoikamilisha"],
  },
};

export function getSourcesText(lang: Lang): SourcesText {
  return TEXT[lang] ?? TEXT.en;
}
