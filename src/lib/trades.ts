// Métiers de FAYAMA.AI, d'après le rapport de présentation (démographes et développeurs ajoutés, certains métiers regroupés).
// Le wolof reprend le français, les autres langues l'anglais en attendant une relecture.
export type Trade = { id: string; name: string; desc: string };
export type Trades = { title: string; sub: string; prev: string; next: string; swap: string; list: Trade[] };

export const TRADES: { fr: Trades; en: Trades } = {
  fr: {
    title: "Nos profils à FAYAMA.AI",
    sub: "Chaque projet réunit des profils complémentaires, de l'analyse des données à la connaissance du terrain.",
    prev: "Métier précédent",
    next: "Métier suivant",
    swap: "Changer de photo",
    list: [
      { id: "statdemo", name: "Statisticiens, data analystes et démographes", desc: "Ils conçoivent les enquêtes, vérifient la qualité des données et calculent les indicateurs, puis les présentent en tableaux de bord clairs. Ils étudient aussi la population : combien de personnes sont concernées, où elles vivent et comment elles se déplacent." },
      { id: "datasci", name: "Data scientists et ingénieurs IA", desc: "Ils construisent, entraînent et mettent en service les modèles d'intelligence artificielle : prévisions de rendement, détection d'anomalies, ciblage de la vulnérabilité et assistant vocal en langues nationales." },
      { id: "carto", name: "Cartographes et géomaticiens", desc: "Ils traitent les images satellites et les données de drones, et dessinent les cartes qui localisent les parcelles et les zones à risque." },
      { id: "devit", name: "Développeurs et informaticiens", desc: "Ils construisent les applications, la plateforme web et les services par SMS, font fonctionner les serveurs et protègent les données personnelles." },
      { id: "actu", name: "Actuaires", desc: "Ils mesurent les risques et construisent les scores de crédit et les indices d'assurance agricole, avec des calculs justes et explicables." },
      { id: "agro", name: "Agronomes, zootechniciens et pastoralistes", desc: "Ils traduisent les analyses en conseils pour les cultures et l'élevage, adaptés aux sols, aux troupeaux et aux pâturages." },
      { id: "eco", name: "Économistes de l'environnement et du développement", desc: "Ils évaluent l'impact économique et environnemental des pratiques agricoles, des politiques publiques et des projets carbone." },
      { id: "socio", name: "Sociologues et anthropologues", desc: "Ils étudient les savoirs locaux, accompagnent l'adoption des outils et veillent à n'oublier ni les femmes, ni les éleveurs, ni les ménages vulnérables." },
    ],
  },
  en: {
    title: "Our profiles at FAYAMA.AI",
    sub: "Each project brings together complementary profiles, from data analysis to field knowledge.",
    prev: "Previous profession",
    next: "Next profession",
    swap: "Switch photo",
    list: [
      { id: "statdemo", name: "Statisticians, data analysts and demographers", desc: "They design surveys, check data quality and calculate indicators, then present them in clear dashboards. They also study the population: how many people are concerned, where they live and how they move." },
      { id: "datasci", name: "Data scientists and AI engineers", desc: "They build, train and deploy the artificial intelligence models: yield forecasts, anomaly detection, vulnerability targeting and a voice assistant in national languages." },
      { id: "carto", name: "Cartographers and geomatics specialists", desc: "They process satellite and drone data and draw the maps that locate plots and areas at risk." },
      { id: "devit", name: "Developers and IT engineers", desc: "They build the apps, the web platform and SMS services, run the servers and protect personal data." },
      { id: "actu", name: "Actuaries", desc: "They measure risk and build credit scores and agricultural insurance indices, with fair and explainable calculations." },
      { id: "agro", name: "Agronomists, livestock and pastoral specialists", desc: "They turn analyses into advice for crops and livestock, suited to soils, herds and rangelands." },
      { id: "eco", name: "Environmental and development economists", desc: "They assess the economic and environmental impact of farming practices, public policies and carbon projects." },
      { id: "socio", name: "Sociologists and anthropologists", desc: "They study local knowledge, support adoption and make sure women, herders and vulnerable households are not left out." },
    ],
  },
};
