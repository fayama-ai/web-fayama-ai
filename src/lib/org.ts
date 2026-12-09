// Organisation de FAYAMA.AI, d'après le document de présentation (tableau « Notre organisation »).
// Le wolof reprend le français, les autres langues l'anglais en attendant une relecture.
export type OrgId = "dg" | "tech" | "ag" | "inf" | "dsg" | "ops" | "jur" | "exp";
export type OrgNode = { name: string; role: string; desc: string; tasks: string[] };
export type Org = { sub: string; nodes: Record<OrgId, OrgNode> };

export const ORG: { fr: Org; en: Org } = {
  fr: {
    sub: "Une direction générale, une direction technique qui coordonne trois sous-directions, et une direction agricole indépendante qui valide les conseils.",
    nodes: {
      exp: { name: "Experts et consultants", role: "Conseil technique et agricole", desc: "Appuient à la fois la Direction technique et la Direction agricole, sans faire partie de la chaîne de direction :", tasks: [
        "Donner un avis scientifique et méthodologique sur les modèles et les données",
        "Apporter une expertise d'agronomie, d'élevage et de terrain",
        "Relire les résultats avant leur diffusion aux producteurs et aux partenaires",
      ] },
      jur: { name: "Conseil juridique", role: "Conseil externe", desc: "Éclaire la direction générale sur le cadre légal, sans faire partie de la chaîne de direction :", tasks: [
        "Veiller au respect de la protection des données personnelles et du consentement",
        "Relire les contrats, les conventions et les accords de partenariat",
        "Conseiller sur les autorisations et la réglementation locale (drones, données, finance)",
      ] },
      dg: { name: "Fondateur et direction générale", role: "Vision et stratégie", desc: "Fixe le cap de FAYAMA.AI et porte sa relation avec les institutions et les financeurs :", tasks: [
        "Définir la stratégie et les priorités de développement",
        "Nouer les partenariats institutionnels avec les ministères, les collectivités et les organisations de producteurs",
        "Rechercher les financements et négocier les contrats",
        "Représenter FAYAMA.AI auprès des partenaires et du public",
      ] },
      tech: { name: "Direction technique", role: "Coordination technique", desc: "Fait le pont entre l'informatique, la data science et le terrain. Elle coordonne trois sous-directions et garantit la cohérence de l'ensemble :", tasks: [
        "Fixer les priorités techniques et le calendrier des nouvelles versions",
        "Veiller à ce que les modèles passent du prototype à l'usage réel",
        "Garantir la qualité, la fiabilité et la sécurité des outils",
        "Conduire les partenariats techniques : météo nationale, registres publics, banques et assureurs",
        "Coordonner les sous-directions Informatique et développement, Data science et géoanalyse, et Opérations terrain",
      ] },
      ag: { name: "Direction agricole", role: "Agronomie, élevage et irrigation", desc: "Garantit que les conseils diffusés sont justes sur le plan agronomique. Elle travaille de façon indépendante des équipes qui construisent les outils :", tasks: [
        "Valider les conseils agronomiques, les calendriers de culture et les doses d'intrants",
        "Apporter l'expertise en zootechnie et en pastoralisme",
        "Apporter l'expertise en irrigation et en hydraulique agricole",
        "Répondre aux demandes de conseil à distance des producteurs",
        "Recueillir et vérifier les savoirs agricoles locaux avec les communautés",
      ] },
      inf: { name: "Informatique et développement", role: "", desc: "Construit et fait fonctionner les outils que les utilisateurs ont entre les mains :", tasks: [
        "Développer les applications mobiles hors ligne, la plateforme web et les tableaux de bord",
        "Mettre en place l'envoi de SMS et le serveur vocal",
        "Gérer les serveurs, les bases de données et les sauvegardes",
        "Assurer la sécurité informatique et la protection des données personnelles, avec un responsable dédié",
        "Développer les interfaces qui relient FAYAMA.AI aux systèmes des partenaires",
      ] },
      dsg: { name: "Data science, IA et géoanalyse", role: "", desc: "Transforme les données en prévisions, en scores et en cartes fiables :", tasks: [
        "Analyser les données avec les data scientists et data analystes",
        "Traiter les images satellites et de drone et produire les cartes",
        "Construire, entraîner et mettre en service les modèles d'IA : prévision des rendements, alerte et ciblage",
        "Concevoir les scores de crédit et les indices d'assurance, avec un appui actuariel",
        "Développer le traitement de la parole et des langues nationales",
        "Mesurer les erreurs des modèles et garantir la rigueur statistique",
      ] },
      ops: { name: "Opérations terrain", role: "", desc: "Fait le lien entre les outils et les producteurs, au plus près du terrain :", tasks: [
        "Enregistrer les producteurs et leurs parcelles, avec leur consentement",
        "Vérifier sur place les estimations satellite et les alertes",
        "Former les producteurs, les coopératives et les agents à l'usage des outils",
        "Faire remonter les besoins et les problèmes rencontrés sur le terrain",
        "Organiser les vols de drone avec des pilotes agréés",
      ] },
    },
  },
  en: {
    sub: "General management, a technical management that coordinates three sub-departments, and an independent agricultural management that validates our advice.",
    nodes: {
      exp: { name: "Experts and consultants", role: "Technical and agricultural advice", desc: "Support both Technical management and Agricultural management, outside the chain of command:", tasks: [
        "Give scientific and methodological advice on models and data",
        "Provide agronomy, livestock and field expertise",
        "Review results before they are shared with farmers and partners",
      ] },
      jur: { name: "Legal counsel", role: "External advisor", desc: "Advises management on the legal framework, outside the chain of command:", tasks: [
        "Ensure personal data protection and consent are respected",
        "Review contracts, agreements and partnership deals",
        "Advise on local permits and regulation (drones, data, finance)",
      ] },
      dg: { name: "Founder and general management", role: "Vision and strategy", desc: "Sets FAYAMA.AI's direction and leads its relationships with institutions and funders:", tasks: [
        "Define the strategy and development priorities",
        "Build institutional partnerships with ministries, local authorities and farmer organizations",
        "Raise funding and negotiate contracts",
        "Represent FAYAMA.AI to partners and the public",
      ] },
      tech: { name: "Technical management", role: "Technical coordination", desc: "Bridges IT, data science and field work. It coordinates three sub-departments and keeps the whole system consistent:", tasks: [
        "Set technical priorities and the release schedule",
        "Make sure models move from prototype to real-world use",
        "Guarantee the quality, reliability and security of the tools",
        "Lead technical partnerships: national weather services, public registries, banks and insurers",
        "Coordinate the IT and development, Data science and geoanalytics, and Field operations sub-departments",
      ] },
      ag: { name: "Agricultural management", role: "Agronomy, livestock and irrigation", desc: "Ensures that the advice we share is agronomically sound. It works independently of the teams that build the tools:", tasks: [
        "Validate agronomic advice, crop calendars and input doses",
        "Provide expertise in animal science and pastoralism",
        "Provide expertise in irrigation and agricultural water management",
        "Answer farmers' remote advice requests",
        "Collect and verify local farming knowledge with communities",
      ] },
      inf: { name: "IT and development", role: "", desc: "Builds and runs the tools that users have in their hands:", tasks: [
        "Develop the offline mobile apps, the web platform and the dashboards",
        "Set up SMS delivery and the voice server",
        "Manage servers, databases and backups",
        "Ensure IT security and personal data protection, with a dedicated data protection officer",
        "Build the interfaces that connect FAYAMA.AI to partners' systems",
      ] },
      dsg: { name: "Data science, AI and geoanalytics", role: "", desc: "Turns data into reliable forecasts, scores and maps:", tasks: [
        "Analyse data with data scientists and data analysts",
        "Process satellite and drone imagery and produce the maps",
        "Build, train and deploy the AI models: yield forecasting, early warning and targeting",
        "Design credit scores and insurance indices, with actuarial support",
        "Develop speech and national-language processing",
        "Measure model errors and ensure statistical rigor",
      ] },
      ops: { name: "Field operations", role: "", desc: "Connects the tools with farmers, as close to the field as possible:", tasks: [
        "Register farmers and their plots, with their consent",
        "Check satellite estimates and alerts on site",
        "Train farmers, cooperatives and field agents to use the tools",
        "Report needs and problems encountered in the field",
        "Organize drone flights with licensed pilots",
      ] },
    },
  },
};
