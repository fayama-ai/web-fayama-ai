// Métiers de FAYAMA.AI, d'après le rapport de présentation (démographes et développeurs ajoutés, certains métiers regroupés).
// Le wolof reprend le français, les autres langues l'anglais en attendant une relecture.
export type Trade = { id: string; name: string; desc: string };
export type Trades = { title: string; sub: string; prev: string; next: string; swap: string; list: Trade[] };

export const TRADES: { fr: Trades; en: Trades } = {
  fr: {
    title: "Les métiers au cœur de FAYAMA.AI",
    sub: "Chaque projet réunit des profils complémentaires, de l'analyse des données à la connaissance du terrain.",
    prev: "Métier précédent",
    next: "Métier suivant",
    swap: "Changer de photo",
    list: [
      { id: "statdemo", name: "Statisticiens et démographes", desc: "Ils garantissent la qualité des enquêtes et la fiabilité des indicateurs, et étudient la population : combien de personnes sont concernées, où elles vivent et comment elles se déplacent." },
      { id: "datageo", name: "Data analysts et géomaticiens", desc: "Ils analysent les données et les images satellites et de drones, entraînent les modèles de prévision et produisent les cartes des parcelles et des zones à risque." },
      { id: "devit", name: "Développeurs et informaticiens", desc: "Ils construisent les applications, la plateforme web et les services par SMS, font fonctionner les serveurs et protègent les données personnelles." },
      { id: "actu", name: "Actuaires", desc: "Ils mesurent les risques et construisent les scores de crédit et les indices d'assurance agricole, avec des calculs justes et explicables." },
      { id: "agro", name: "Agronomes, zootechniciens et pastoralistes", desc: "Ils traduisent les analyses en conseils pour les cultures et l'élevage, adaptés aux sols, aux troupeaux et aux pâturages." },
      { id: "eco", name: "Économistes de l'environnement et du développement", desc: "Ils évaluent l'impact économique et environnemental des pratiques agricoles, des politiques publiques et des projets carbone." },
      { id: "socio", name: "Sociologues et anthropologues", desc: "Ils étudient les savoirs locaux, accompagnent l'adoption des outils et veillent à n'oublier ni les femmes, ni les éleveurs, ni les ménages vulnérables." },
    ],
  },
  en: {
    title: "The professions at the heart of FAYAMA.AI",
    sub: "Each project brings together complementary profiles, from data analysis to field knowledge.",
    prev: "Previous profession",
    next: "Next profession",
    swap: "Switch photo",
    list: [
      { id: "statdemo", name: "Statisticians and demographers", desc: "They ensure good surveys and reliable indicators, and study population: how many people are concerned, where they live and how they move." },
      { id: "datageo", name: "Data analysts and geomatics specialists", desc: "They analyse data, satellite and drone imagery, train forecasting models and map plots and areas at risk." },
      { id: "devit", name: "Developers and IT engineers", desc: "They build the apps, the web platform and SMS services, run the servers and protect personal data." },
      { id: "actu", name: "Actuaries", desc: "They measure risk and build credit scores and agricultural insurance indices, with fair and explainable calculations." },
      { id: "agro", name: "Agronomists, livestock and pastoral specialists", desc: "They turn analyses into advice for crops and livestock, suited to soils, herds and rangelands." },
      { id: "eco", name: "Environmental and development economists", desc: "They assess the economic and environmental impact of farming practices, public policies and carbon projects." },
      { id: "socio", name: "Sociologists and anthropologists", desc: "They study local knowledge, support adoption and make sure women, herders and vulnerable households are not left out." },
    ],
  },
};
