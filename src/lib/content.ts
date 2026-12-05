// ────────────────────────────────────────────────────────────────────────────
// FAYAMA.AI — structured, fully-typed multilingual content (EN / FR / WO / ES / PT / SW).
// The shape is identical across languages so components stay language-agnostic.
// ────────────────────────────────────────────────────────────────────────────

export type Lang = "en" | "fr" | "wo" | "es" | "pt" | "sw";

export interface Stat {
  num: string;
  label: string;
}
export interface IconCard {
  icon: string; // lucide icon key — see ICONS registry in components
  title: string;
  desc: string;
}
export interface Letter {
  char: string;
  word: string;
  full: string;
  desc: string;
}
export interface PipeStep {
  n: string;
  name: string;
  desc: string;
}
export interface Member {
  initials: string;
  name: string;
  role: string;
  desc: string;
  gradient: string;
}
export interface Country {
  flag: string;
  name: string;
}
export interface Post {
  cat: string;
  title: string;
  desc: string;
  date: string;
  img: string;
  featured?: boolean;
}

export interface SiteContent {
  nav: {
    challenge: string;
    solutions: string;
    tech: string;
    impact: string;
    ecosystem: string;
    insights: string;
    about: string;
    contact: string;
    cta: string;
  };
  hero: {
    tag: string;
    titleLines: string[];
    sub: string;
    cta1: string;
    cta2: string;
    stats: Stat[];
    globeCaption: string;
  };
  problem: { tag: string; title: string; body: string; cards: Stat[] };
  acronym: { tag: string; title: string; sub: string; letters: Letter[] };
  solutions: { tag: string; title: string; sub: string; pillars: IconCard[] };
  impact: {
    tag: string;
    title: string;
    sub: string;
    story?: string;
    counters: { num: string; label: string; icon: string }[];
  };
  showcase: {
    titleA: string;
    titleB: string;
    hint: string;
    date: string;
    heading: string;
    body: string;
  };
  tech: {
    tag: string;
    title: string;
    sub: string;
    features: string[];
    pipelineLabel: string;
    pipeline: PipeStep[];
  };
  serve: { tag: string; title: string; sub: string; cards: IconCard[] };
  coverage: { tag: string; title: string; body: string; countries: Country[] };
  team: { tag: string; title: string; sub: string; members: Member[] };
  partners: { label: string; list: string[] };
  insights: { tag: string; title: string; sub: string; posts: Post[] };
  contact: {
    tag: string;
    title: string;
    body: string;
    info: { label: string; value: string }[];
    fname: string;
    lname: string;
    email: string;
    org: string;
    role: string;
    roles: string[];
    message: string;
    send: string;
    success: string;
  };
  footer: { tagline: string; rights: string; location: string };
  about?: any;
}

const IMG = {
  field: "/images/insight_food_security.webp",
  satellite: "/images/insight_poverty_targeting.webp",
  phone: "/images/insight_crop_disease.webp",
};

export const CONTENT: Record<Lang, SiteContent> = {
  // ─────────────────────────────── ENGLISH ──────────────────────────────────
  en: {
    nav: {
      challenge: "Home",
      solutions: "Solutions",
      tech: "Technology",
      impact: "Who We Serve",
      ecosystem: "Who We Serve",
      insights: "Insights",
      about: "About",
      contact: "Contact",
      cta: "Partner with us",
    },
    hero: {
      tag: "Dakar, Senegal · Pilot phase",
      titleLines: ["FAYAMA.AI", "Intelligence", "for a food-secure Africa"],
      sub: "Commune-level risk signals for anticipatory action: satellite, climate and survey data turned into clear alerts for NGOs, UN agencies and donors working on food security in West Africa.",
      cta1: "Explore solutions",
      cta2: "Request a demo",
      stats: [
        { num: "307M", label: "Undernourished in Africa, 2024 (SOFI 2025)" },
        { num: "20.2%", label: "Of Africa's population, 2024 (SOFI 2025)" },
        { num: "2.3B", label: "In moderate or severe food insecurity worldwide, 2024" },
        { num: "2030", label: "Target date of SDG 2, Zero Hunger" },
      ],
      globeCaption: "Live coverage · West Africa & beyond",
    },
    problem: {
      tag: "The challenge",
      title: "Anticipating food crises",
      body: "The gap is not only a shortage of resources: it is a shortage of timely, local information. FAYAMA.AI works to turn satellite, climate and survey data into early risk signals that organisations can act on before a crisis peaks.",
      cards: [
        {
          num: "307M",
          label: "People undernourished in Africa in 2024 (FAO et al., SOFI 2025).",
        },
        {
          num: "20.2%",
          label: "Share of Africa's population that is undernourished, 2024 (SOFI 2025).",
        },
        {
          num: "2.3B",
          label: "People worldwide in moderate or severe food insecurity in 2024, or 28% of the global population (SOFI 2025).",
        },
        {
          num: "2030",
          label: "Target date of Sustainable Development Goal 2. Our pilot focuses on commune-level risk signals to support anticipatory action in Senegal.",
        },
      ],
    },
    acronym: {
      tag: "Our name, our purpose",
      title: "Every letter is a commitment",
      sub: "FAYAMA is not just a name. Each letter represents a core pillar of our work and a promise to the communities we serve across Africa.",
      letters: [
        {
          char: "F",
          word: "Food",
          full: "Food security intelligence",
          desc: "We use AI to map, predict and address food insecurity, from satellite crop monitoring to early-warning signals that help turn data into timely decisions.",
        },
        {
          char: "A",
          word: "Agriculture",
          full: "Agriculture transformation",
          desc: "We are developing AI-driven agronomic advisory, climate-smart practices and market-access tools for smallholder farmers, bridging traditional knowledge with science.",
        },
        {
          char: "Y",
          word: "Yield",
          full: "Yield optimization & analytics",
          desc: "Predictive models and satellite imagery maximize yields with field-level recommendations that help farmers produce more with less under climate uncertainty.",
        },
        {
          char: "A",
          word: "Access",
          full: "Access & equity",
          desc: "True food security demands equitable access to resources, markets and finance. We design inclusive solutions prioritizing women farmers, youth and rural communities.",
        },
        {
          char: "M",
          word: "Mapping",
          full: "Mapping poverty & vulnerability",
          desc: "Using geospatial AI and satellite data, we are building high-resolution poverty and vulnerability maps to help governments, NGOs and investors target interventions more precisely.",
        },
        {
          char: "A",
          word: "Action",
          full: "Actionable intelligence",
          desc: "Data without action is meaningless. FAYAMA.AI converts complex outputs into clear dashboards, policy briefs and field tools for African decision-makers.",
        },
      ],
    },
    solutions: {
      tag: "What We Build",
      title: "Our Solutions",
      sub: "FAYAMA.AI operates across interconnected domains, each reinforcing the other to create a comprehensive, data-driven ecosystem for African food and agricultural systems.",
      pillars: [
        {
          icon: "activity",
          title: "Food Security & Agriculture Impact Assessments",
          desc: "We measure the real-world effect of agricultural programs and food security interventions — before and after — giving governments, NGOs and funders rigorous evidence of what works, what does not and where to redirect resources.",
        },
        {
          icon: "network",
          title: "Macro-Simulations",
          desc: "What happens to national food production if rainfall drops 20%? If fertilizer prices spike? FAYAMA models large-scale scenarios at country or regional level, enabling policymakers to anticipate shocks and design resilient strategies before they occur.",
        },
        {
          icon: "microscope",
          title: "Micro-Simulations",
          desc: "At the household and cooperative level, our models identify which farmers are most at risk under a given scenario — enabling precision targeting of aid, credit and advisory resources where they will have the greatest impact.",
        },
        {
          icon: "userCheck",
          title: "Agricultural Digital Identity",
          desc: "Most smallholder farmers in Africa have no digital footprint — no profile, no history, no path to credit. FAYAMA builds a verified digital record for each farmer: GPS-mapped parcels, crop practices, cooperative membership, season history and preferred language — making FAYAMA the reference agricultural database for the region.",
        },
        {
          icon: "stethoscope",
          title: "Remote Agronomic Advisory",
          desc: "When a farmer spots a problem on their crops, the nearest agronomist may be 50 km away. The farmer photographs the issue; our AI delivers a first diagnosis; a human agronomist validates; the response arrives in the farmer's own language. A field technician is dispatched when needed.",
        },
        {
          icon: "userCheck",
          title: "Agricultural Digital Identity",
          desc: "Most smallholder farmers in Africa have no digital footprint. FAYAMA builds a verified record for each farmer: GPS-mapped parcels, crop practices, cooperative membership, season history and preferred language. This registry unlocks credit access, enables precise NGO targeting and gives governments an accurate map of real production capacity.",
        },
        {
          icon: "stethoscope",
          title: "Remote Agronomic Advisory",
          desc: "When a farmer spots a problem on their crops, the nearest agronomist may be 50 km away. The farmer photographs the issue; our AI delivers a first diagnosis; a human agronomist validates and refines; the response arrives in the farmer's own language. A field technician is dispatched when needed.",
        },
        {
          icon: "satellite",
          title: "Intelligent Satellite Monitoring",
          desc: "FAYAMA continuously analyzes satellite data to give agricultural stakeholders a clear picture of what is happening across their production zones — early anomaly detection, pre-harvest yield projections and risk scoring by area.",
        },
        {
          icon: "aperture",
          title: "Aerial Drone Inspection",
          desc: "Where satellites give the overview, drones deliver field-level precision. FAYAMA deploys AI-equipped drones to produce high-resolution maps, detect problem zones and generate actionable reports — without costly ground missions.",
        },
        {
          icon: "sprout",
          title: "Food Security Intelligence",
          desc: "AI early-warning systems, food-basket analytics, nutrition mapping and national food-balance intelligence for governments and humanitarian agencies.",
        },
        {
          icon: "mapPinned",
          title: "Poverty Targeting Engine",
          desc: "Dynamic vulnerability indices, ML proxy-means testing and real-time beneficiary identification for social-protection programs across the continent.",
        },
        {
          icon: "bot",
          title: "Agricultural AI Advisory",
          desc: "Crop-disease detection via smartphone, weather-adaptive cropping calendars, digital soil mapping and input recommendations in local languages.",
        },
        {
          icon: "lineChart",
          title: "Market Intelligence Platform",
          desc: "Price forecasting, value-chain analytics, buyer-seller matching and export-opportunity discovery connecting farmers to premium markets.",
        },
        {
          icon: "waves",
          title: "Flood & Climate Risk Mapping",
          desc: "Real-time satellite flood detection, inundation zone mapping and 72-hour early-warning alerts for governments and humanitarian agencies across West Africa.",
        },
        {
          icon: "leaf",
          title: "Carbon Credits for Farmers",
          desc: "AI-powered carbon accounting for smallholder farmers — measuring sequestration, generating verified credits and connecting cooperatives to international climate finance.",
        },
        {
          icon: "bookOpen",
          title: "AI + Traditional African Knowledge",
          desc: "We digitize centuries of indigenous farming wisdom — soil reading, intercropping, seasonal signals — and integrate it into our models to build AI that truly understands African land.",
        },
      ],
    },
    impact: {
      tag: "Impact",
      title: "Our 5-year goals",
      sub: "We are starting in Senegal. By 2030, we plan to reach these milestones across West Africa.",
      story: "Behind every number is a local reality. Our goal is to translate data into tangible outcomes: a cooperative better financed, or a community anticipating a dry spell before it strikes.",
      counters: [
        { num: "150,000", label: "Farmers supported", icon: "users" },
        { num: "800,000 ha", label: "Hectares monitored", icon: "mapPinned" },
        { num: "25,000 t", label: "Crop losses prevented", icon: "sprout" },
        { num: "500+", label: "Partner cooperatives", icon: "handshake" },
      ],
    },
    showcase: {
      titleA: "Africa",
      titleB: "in Focus",
      hint: "Scroll to expand",
      date: "Satellite-grade monitoring",
      heading: "From orbit to the field, in one intelligence layer",
      body: "FAYAMA.AI fuses satellite imagery, ground surveys and market signals into a single living map of African food systems, refreshed continuously, readable by a minister or a cooperative leader alike, online or offline.",
    },
    tech: {
      tag: "Technology",
      title: "How FAYAMA.AI Works",
      sub: "Cutting-edge AI at the intersection of food security, poverty reduction and agricultural transformation, locally owned, Africa-first.",
      features: [
        "Satellite imagery and geospatial AI for real-time field monitoring",
        "Machine-learning poverty-targeting models trained on African household data",
        "Smartphone computer vision for crop-disease diagnosis in the field",
        "90-day rolling food-security outlooks powered by predictive forecasting",
        "Offline-first architecture for low-connectivity rural environments",
        "SMS and voice advisory in local languages",
      ],
      pipelineLabel: "FAYAMA.AI Data Pipeline",
      pipeline: [
        {
          n: "01",
          name: "Data Ingestion",
          desc: "Satellite, surveys, weather, market prices, census",
        },
        {
          n: "02",
          name: "AI Processing",
          desc: "ML models, computer vision, NLP, geospatial analytics",
        },
        {
          n: "03",
          name: "Intelligence Layer",
          desc: "Vulnerability scores, yield forecasts, market signals",
        },
        {
          n: "04",
          name: "Actionable Output",
          desc: "Dashboards, policy briefs, SMS advisory, field tools",
        },
        {
          n: "05",
          name: "Impact Measurement",
          desc: "Verified indicators, yields gained, resources targeted",
        },
      ],
    },
    serve: {
      tag: "Stakeholders",
      title: "Who We Serve",
      sub: "FAYAMA.AI is designed for a broad ecosystem united by one goal: a food-secure, prosperous Africa.",
      cards: [
        {
          icon: "sprout",
          title: "Smallholder Farmers",
          desc: "Smallholder farmers are the end beneficiaries: our tools are designed to bring advisory, market access and climate-smart recommendations in their own language.",
        },
        {
          icon: "landmark",
          title: "Governments & Ministries",
          desc: "National governments building evidence-based food-security and social-protection policy backed by real data.",
        },
        {
          icon: "globe",
          title: "Development Organizations",
          desc: "International NGOs and UN agencies targeting interventions to the most vulnerable with precision.",
        },
        {
          icon: "trendingUp",
          title: "Impact Investors",
          desc: "Mission-driven investors seeking data-backed market intelligence and validated opportunities in Africa.",
        },
        {
          icon: "graduationCap",
          title: "Research Institutions",
          desc: "Universities and research bodies advancing African agricultural science and food-systems knowledge.",
        },
        {
          icon: "users",
          title: "Cooperatives & Agribusiness",
          desc: "Cooperatives and agribusinesses seeking supply-chain intelligence, quality data and market connectivity.",
        },
      ],
    },
    coverage: {
      tag: "Geographic Focus",
      title: "Based in Senegal. Area of interest: the Sahel.",
      body: "Headquartered in Dakar, FAYAMA.AI designs solutions from the ground up for African realities (low connectivity, smallholder dominance, data scarcity). Our current area of interest is the Sahel.",
      countries: [{ flag: "SN", name: "Senegal" }],
    },
    team: {
      tag: "The Team",
      title: "Founding team",
      sub: "A small founding team in the pilot phase. Open roles will be listed here as they are filled.",
      members: [
        {
          initials: "AH",
          name: "Aboubacar HEMA",
          role: "Founder · Vision & Strategy",
          desc: "Leads the product vision and partnerships of FAYAMA.AI during its pilot phase.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "+",
          name: "We are recruiting",
          role: "Open positions",
          desc: "Roles in engineering, agronomy, data science and partnerships are open to collaboration. Contact us to take part.",
          gradient: "from-gold to-gold-400",
        },
      ],
    },
    partners: {
      label: "Potential Ecosystem Partners",
      list: [
        "MEST Africa",
        "Mercy Corps Ventures",
        "World Food Prize",
        "FAO Senegal",
        "AgFunder",
        "UCAD Dakar",
        "CGIAR",
        "Omdena",
      ],
    },

    about: {
      hero: {
        back: "Back to Home",
        tag: "Who We Are",
        title1: "Human-centered",
        title2: "intelligence",
        body: "FAYAMA.AI was born in Dakar from a simple realization: technology won't save agriculture if it doesn't understand the farmer. We build tools for those who feed Africa."
      },
      story: {
        title: "Our Story",
        body: "We believe a mathematical model only has value if it allows a family to anticipate a drought or a cooperative to sell its harvest better. FAYAMA.AI is about putting data directly in the service of communities, without jargon, with immediate impact on the ground."
      },
      values: {
        tag: "Our Values",
        title: "What Drives Us",
        items: [
          {
            title: "Field Reality First",
            desc: "We design our tools to work where connectivity is low and challenges are immense. No gadgets, just concrete solutions.",
            img: "/images/insight_food_security.webp",
          },
          {
            title: "Actions, Not Promises",
            desc: "We aim to measure our success by outcomes that can be verified in the field, not by the volume of data processed.",
            img: "/images/insight_crop_disease.webp",
          },
          {
            title: "By and For Locals",
            desc: "All our solutions are owned by the local ecosystem. We value national languages and traditional agricultural knowledge.",
            img: "/images/fayama_hero_experts.webp",
          }
        ]
      },
      hq: {
        tag: "Our Headquarters",
        title: "Dakar, Sénégal 🇸🇳",
        body: "Based in Dakar, Senegal, FAYAMA.AI is in its pilot phase. Our area of interest is the Sahel.",
        explore: "Explore our field operations"
      },
      cta: {
        title: "Ready to Build With Us?",
        body: "Whether you're a government, NGO, investor, or researcher: join the FAYAMA.AI ecosystem."
      }
    },
    insights: {
      tag: "Insights & Research",
      title: "From the FAYAMA.AI Lab",
      sub: "Thought leadership, field reports and AI research at the intersection of agriculture and food security in Africa.",
      posts: [
        {
          cat: "Food Security",
          title:
            "AI-Powered Early Warning: Predicting Food Crises 90 Days Before They Hit",
          desc: "Our forecasting engine combines climate data, crop models and market simulations to give governments a crucial window to act.",
          date: "May 2026 · 8 min read",
          img: IMG.field,
          featured: true,
        },
        {
          cat: "Poverty Targeting",
          title:
            "Beyond Proxy Means Testing: Machine Learning for Social Protection",
          desc: "How ensemble ML models trained on household survey data outperform traditional targeting by 40%.",
          date: "April 2026 · 6 min read",
          img: IMG.satellite,
        },
        {
          cat: "Agri AI",
          title: "Crop Disease Detection with a Smartphone: Field Results",
          desc: "Computer vision reaching 87% accuracy on maize-disease diagnosis under field conditions in southern Senegal.",
          date: "March 2026 · 5 min read",
          img: IMG.phone,
        },
      ],
    },
    contact: {
      tag: "Get In Touch",
      title: "Partner with FAYAMA.AI",
      body: "Whether you are a government, development organization, investor, cooperative or researcher, we want to hear from you. Let us build a food-secure Africa together.",
      info: [
        { label: "HQ", value: "Dakar, Senegal" },
        { label: "Email", value: "contact@fayama.ai" },
      ],
      fname: "First Name",
      lname: "Last Name",
      email: "Email",
      org: "Organization",
      role: "I am a",
      roles: [
        "Government / Ministry",
        "Development Organization / NGO",
        "Impact Investor",
        "Research Institution",
        "Farmer Cooperative",
        "Press / Media",
        "Other",
      ],
      message: "Message",
      send: "Send Message",
      success: "Opening your email app to send. Thank you. We will be in touch.",
    },
    footer: {
      tagline: "Intelligence for a Food-Secure Africa",
      rights: "© 2026 FAYAMA.AI",
      location: "🇸🇳 Dakar, Senegal",
    },
  },

  // ─────────────────────────────── FRANÇAIS ─────────────────────────────────
  fr: {
    nav: {
      challenge: "Accueil",
      solutions: "Solutions",
      tech: "Technologie",
      impact: "Qui servons-nous",
      ecosystem: "Qui servons-nous",
      insights: "Actualités",
      about: "À propos",
      contact: "Contact",
      cta: "Nous contacter",
    },
    hero: {
      tag: "Dakar, Sénégal · Phase pilote",
      titleLines: ["FAYAMA.AI", "L'intelligence", "pour l'agriculture"],
      sub: "Des signaux de risque à l'échelle communale pour l'action anticipatoire : données satellite, climatiques et d'enquêtes transformées en alertes claires pour les ONG, agences de l'ONU et bailleurs engagés pour la sécurité alimentaire en Afrique de l'Ouest.",
      cta1: "Découvrir nos solutions",
      cta2: "Demander une démo",
      stats: [
        { num: "307 M", label: "Personnes sous-alimentées en Afrique, 2024 (SOFI 2025)" },
        { num: "20,2 %", label: "De la population africaine, 2024 (SOFI 2025)" },
        { num: "2,3 Md", label: "En insécurité alimentaire modérée ou grave dans le monde, 2024" },
        { num: "2030", label: "Échéance de l'ODD 2, Faim zéro" },
      ],
      globeCaption: "Couverture en temps réel · Afrique de l'Ouest et au-delà",
    },
    problem: {
      tag: "Le défi",
      title: "Anticiper les crises alimentaires",
      body: "Le problème n'est pas seulement un manque de ressources : c'est un manque d'information locale et disponible au bon moment. FAYAMA.AI travaille à transformer les données satellite, climatiques et d'enquêtes en signaux de risque précoces, sur lesquels les organisations peuvent agir avant le pic d'une crise.",
      cards: [
        {
          num: "307 M",
          label: "Personnes sous-alimentées en Afrique en 2024 (FAO et al., SOFI 2025).",
        },
        {
          num: "20,2 %",
          label: "Part de la population africaine sous-alimentée, 2024 (SOFI 2025).",
        },
        {
          num: "2,3 Md",
          label: "Personnes en insécurité alimentaire modérée ou grave dans le monde en 2024, soit 28 % de la population mondiale (SOFI 2025).",
        },
        {
          num: "2030",
          label: "Échéance de l'Objectif de développement durable 2. Notre pilote porte sur des signaux de risque à l'échelle communale pour appuyer l'action anticipatoire au Sénégal.",
        },
      ],
    },
    acronym: {
      tag: "Notre nom, notre mission",
      title: "Chaque lettre est un engagement",
      sub: "FAYAMA n'est pas qu'un nom. Chaque lettre incarne un pilier de notre travail et une promesse envers les communautés que nous servons en Afrique.",
      letters: [
        {
          char: "F",
          word: "Food (Nourriture)",
          full: "Intelligence de la Sécurité Alimentaire",
          desc: "Nous mobilisons l'IA pour cartographier, prédire et traiter l'insécurité alimentaire, du suivi satellite des cultures aux signaux d'alerte précoce qui aident à transformer la donnée en décisions opportunes.",
        },
        {
          char: "A",
          word: "Agriculture",
          full: "Transformation Agricole",
          desc: "Nous développons des outils de conseil agronomique par IA, de pratiques climato-intelligentes et d'accès aux marchés pour les petits exploitants, en reliant savoirs traditionnels et science.",
        },
        {
          char: "Y",
          word: "Yield (Rendement)",
          full: "Optimisation des Rendements & Analytique",
          desc: "Des modèles prédictifs et l'imagerie satellite maximisent les rendements avec des recommandations à l'échelle de la parcelle, produire plus avec moins, malgré l'incertitude climatique.",
        },
        {
          char: "A",
          word: "Access (Accès)",
          full: "Accès & Équité",
          desc: "La vraie sécurité alimentaire exige un accès équitable aux ressources, aux marchés et à la finance. Nous concevons des solutions inclusives priorisant femmes, jeunes et communautés rurales.",
        },
        {
          char: "M",
          word: "Mapping (Cartographie)",
          full: "Cartographie de la Pauvreté & Vulnérabilité",
          desc: "Grâce à l'IA géospatiale et aux données satellite, nous construisons des cartes de pauvreté et de vulnérabilité à haute résolution pour aider les gouvernements, ONG et investisseurs à mieux cibler leurs interventions.",
        },
        {
          char: "A",
          word: "Action",
          full: "Intelligence Actionnable",
          desc: "La donnée sans action ne sert à rien. FAYAMA.AI convertit des sorties complexes en tableaux de bord clairs, notes de politique et outils de terrain pour les décideurs africains.",
        },
      ],
    },
    solutions: {
      tag: "Ce que nous construisons",
      title: "Nos Solutions",
      sub: "FAYAMA.AI opère sur des domaines interconnectés qui se renforcent mutuellement pour créer un écosystème complet, fondé sur la donnée, pour les systèmes alimentaires africains.",
      pillars: [
        {
          icon: "activity",
          title: "Évaluations d'Impact Sécurité Alimentaire & Agriculture",
          desc: "Nous mesurons l'effet réel des programmes agricoles et des interventions de sécurité alimentaire, avant et après leur mise en oeuvre, pour donner aux gouvernements, ONG et bailleurs une preuve rigoureuse de ce qui fonctionne et où rediriger les ressources.",
        },
        {
          icon: "network",
          title: "Macro-Simulations",
          desc: "Que se passe-t-il pour la production nationale si les pluies chutent de 20% ? Si les prix des intrants explosent ? FAYAMA modélise des scénarios à grande échelle pour permettre aux décideurs d'anticiper les chocs et de concevoir des stratégies résilientes avant qu'ils ne surviennent.",
        },
        {
          icon: "microscope",
          title: "Micro-Simulations",
          desc: "Au niveau du ménage et de la coopérative, nos modèles identifient quels agriculteurs sont les plus exposés sous un scénario donné, permettant un ciblage précis de l'aide, du crédit et des ressources d'accompagnement là où l'impact sera le plus fort.",
        },
        {
          icon: "userCheck",
          title: "Identité Numérique Agricole",
          desc: "La majorité des petits agriculteurs africains n'ont aucune empreinte numérique. FAYAMA construit un registre vérifié pour chaque agriculteur : parcelles géolocalisées, pratiques culturales, appartenance coopérative, historique des saisons et langue de communication. Ce registre ouvre l'accès au crédit, cible les programmes ONG et donne aux gouvernements une carte réelle de leur production.",
        },
        {
          icon: "stethoscope",
          title: "Conseil Agronomique à Distance",
          desc: "Quand un agriculteur détecte un problème sur ses cultures, l'agronome le plus proche peut être à 50 km. L'agriculteur photographie le problème ; notre IA formule un premier diagnostic ; un agronome humain valide et affine ; la réponse arrive dans la langue de l'agriculteur. Un technicien est envoyé si nécessaire.",
        },
        {
          icon: "satellite",
          title: "Surveillance Satellite Intelligente",
          desc: "FAYAMA analyse en continu les données satellitaires pour donner aux acteurs agricoles une vision claire de l'état de leurs zones de production : détection précoce d'anomalies, projection de rendements avant récolte et score de risque par zone.",
        },
        {
          icon: "aperture",
          title: "Inspection Aérienne par Drone",
          desc: "Là où le satellite donne une vue d'ensemble, le drone descend au niveau du détail. FAYAMA déploie des drones équipés de capteurs IA pour produire des cartes précises, identifier les zones à problèmes et générer des rapports actionnables — sans missions terrain coûteuses.",
        },
        {
          icon: "sprout",
          title: "Sécurité Alimentaire",
          desc: "Systèmes d'alerte précoce par IA, analyse du panier alimentaire, cartographie nutritionnelle et bilans alimentaires nationaux pour gouvernements et agences humanitaires.",
        },
        {
          icon: "mapPinned",
          title: "Moteur de Ciblage de la Pauvreté",
          desc: "Indices de vulnérabilité dynamiques, tests de moyens par ML et identification en temps réel des bénéficiaires pour les programmes de protection sociale.",
        },
        {
          icon: "bot",
          title: "Conseil Agricole par IA",
          desc: "Détection des maladies par smartphone, calendriers culturaux adaptés au climat, cartographie des sols et recommandations d'intrants en langues locales.",
        },
        {
          icon: "lineChart",
          title: "Plateforme d'Intelligence de Marché",
          desc: "Prévision des prix, analyse des chaînes de valeur, mise en relation acheteurs-vendeurs et détection d'opportunités d'export vers des marchés premium.",
        },
        {
          icon: "waves",
          title: "Cartographie des Inondations et Risques Climatiques",
          desc: "Détection satellite des inondations en temps réel, cartographie des zones à risque et alertes précoces 72h pour gouvernements et agences humanitaires en Afrique de l'Ouest.",
        },
        {
          icon: "leaf",
          title: "Crédits Carbone pour Agriculteurs",
          desc: "Comptabilité carbone par IA pour petits exploitants : mesure de la séquestration, génération de crédits vérifiés et accès au financement climatique international pour les coopératives.",
        },
        {
          icon: "bookOpen",
          title: "IA + Savoirs Traditionnels Africains",
          desc: "Nous numérisons des siècles de sagesse agricole ancestrale — lecture des sols, associations culturales, signaux saisonniers — et les intégrons dans nos modèles pour une IA qui comprend vraiment la terre africaine.",
        },
      ],
    },
    impact: {
      tag: "Impact",
      title: "Nos objectifs à 5 ans",
      sub: "Nous démarrons au Sénégal. D'ici 2030, nous prévoyons d'atteindre ces résultats en Afrique de l'Ouest.",
      story: "Derrière chaque chiffre, il y a une réalité locale. Notre objectif est de traduire la donnée en résultats concrets : une coopérative mieux financée, une communauté qui anticipe une sécheresse avant qu'elle ne frappe.",
      counters: [
        { num: "150 000", label: "Agriculteurs accompagnés", icon: "users" },
        { num: "800 000 ha", label: "Hectares suivis", icon: "mapPinned" },
        { num: "25 000 t", label: "Pertes agricoles évitées", icon: "sprout" },
        { num: "500+", label: "Coopératives partenaires", icon: "handshake" },
      ],
    },
    showcase: {
      titleA: "L'Afrique",
      titleB: "en focus",
      hint: "Défilez pour agrandir",
      date: "Surveillance de niveau satellite",
      heading: "De l'orbite au champ, dans une seule couche d'intelligence",
      body: "FAYAMA.AI fusionne imagerie satellite, enquêtes de terrain et signaux de marché en une carte vivante des systèmes alimentaires africains, actualisée en continu, lisible par un ministre comme par un chef de coopérative, en ligne ou hors ligne.",
    },
    tech: {
      tag: "Technologie",
      title: "Comment fonctionne FAYAMA.AI",
      sub: "Une IA de pointe au carrefour de la sécurité alimentaire, de la réduction de la pauvreté et de la transformation agricole, possédée localement, Afrique d'abord.",
      features: [
        "Imagerie satellite et IA géospatiale pour le suivi des parcelles en temps réel",
        "Modèles de ciblage de la pauvreté entraînés sur des données de ménages africains",
        "Vision par ordinateur sur smartphone pour le diagnostic des maladies au champ",
        "Perspectives de sécurité alimentaire glissantes à 90 jours par prévision prédictive",
        "Architecture offline-first pour les environnements ruraux à faible connectivité",
        "Conseil par SMS et voix en langues locales",
      ],
      pipelineLabel: "Pipeline de données FAYAMA.AI",
      pipeline: [
        {
          n: "01",
          name: "Ingestion des Données",
          desc: "Satellite, enquêtes, météo, prix de marché, recensement",
        },
        {
          n: "02",
          name: "Traitement par IA",
          desc: "Modèles ML, vision, NLP, analytique géospatiale",
        },
        {
          n: "03",
          name: "Couche d'Intelligence",
          desc: "Scores de vulnérabilité, prévisions de rendement, signaux de marché",
        },
        {
          n: "04",
          name: "Sorties Actionnables",
          desc: "Tableaux de bord, notes de politique, conseil SMS, outils de terrain",
        },
        {
          n: "05",
          name: "Mesure d'Impact",
          desc: "Indicateurs vérifiés, rendements obtenus, ressources ciblées",
        },
      ],
    },
    serve: {
      tag: "Parties prenantes",
      title: "Qui servons-nous",
      sub: "FAYAMA.AI est conçu pour un large écosystème uni par un seul but : une Afrique prospère et sans faim.",
      cards: [
        {
          icon: "sprout",
          title: "Petits Agriculteurs",
          desc: "Les petits agriculteurs sont les bénéficiaires finaux : nos outils sont conçus pour leur apporter conseil, accès aux marchés et recommandations climato-intelligentes dans leur langue.",
        },
        {
          icon: "landmark",
          title: "Gouvernements & Ministères",
          desc: "Des États bâtissant des politiques de sécurité alimentaire et de protection sociale fondées sur des données réelles.",
        },
        {
          icon: "globe",
          title: "Organisations de Développement",
          desc: "ONG internationales et agences de l'ONU ciblant les plus vulnérables avec précision.",
        },
        {
          icon: "trendingUp",
          title: "Investisseurs à Impact",
          desc: "Investisseurs engagés recherchant une intelligence de marché fondée sur la donnée et des opportunités validées.",
        },
        {
          icon: "graduationCap",
          title: "Institutions de Recherche",
          desc: "Universités et centres faisant progresser la science agricole et la connaissance des systèmes alimentaires.",
        },
        {
          icon: "users",
          title: "Coopératives & Agro-industrie",
          desc: "Coopératives et agro-industries cherchant intelligence des chaînes, données de qualité et connectivité de marché.",
        },
      ],
    },
    coverage: {
      tag: "Ancrage géographique",
      title: "Basée au Sénégal. Zone d'intérêt : le Sahel.",
      body: "Basée à Dakar, FAYAMA.AI conçoit ses solutions à partir des réalités africaines (faible connectivité, prédominance des petits exploitants, rareté des données). Notre zone d'intérêt actuelle est le Sahel.",
      countries: [{ flag: "SN", name: "Sénégal" }],
    },
    team: {
      tag: "L'équipe",
      title: "Équipe fondatrice",
      sub: "Une petite équipe fondatrice en phase pilote. Les postes ouverts seront indiqués ici au fur et à mesure.",
      members: [
        {
          initials: "AH",
          name: "Aboubacar HEMA",
          role: "Fondateur · Vision & Stratégie",
          desc: "Porte la vision produit et les partenariats de FAYAMA.AI pendant sa phase pilote.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "+",
          name: "Nous recrutons",
          role: "Postes à pourvoir",
          desc: "Des profils en ingénierie, agronomie, science des données et partenariats sont les bienvenus. Contactez-nous pour participer.",
          gradient: "from-gold to-gold-400",
        },
      ],
    },
    partners: {
      label: "Potentiels Partenaires de l'écosystème",
      list: [
        "MEST Africa",
        "Mercy Corps Ventures",
        "World Food Prize",
        "FAO Sénégal",
        "AgFunder",
        "UCAD Dakar",
        "CGIAR",
        "Omdena",
      ],
    },

    about: {
      hero: {
        back: "Retour à l'accueil",
        tag: "Qui sommes-nous",
        title1: "L'humain au cœur",
        title2: "de la donnée",
        body: "FAYAMA.AI est née à Dakar d'un constat simple : la technologie ne sauvera pas l'agriculture si elle ne comprend pas l'agriculteur. Nous construisons des outils pour ceux qui nourrissent l'Afrique."
      },
      story: {
        title: "Notre histoire",
        body: "Nous croyons qu'un modèle mathématique n'a de valeur que s'il permet à une famille d'anticiper une sécheresse ou à une coopérative de mieux vendre ses récoltes. FAYAMA.AI, c'est la volonté de mettre la donnée au service direct des communautés, sans jargon, avec un impact immédiat sur le terrain."
      },
      values: {
        tag: "Nos valeurs",
        title: "Ce qui nous guide",
        items: [
          {
            title: "La réalité du terrain d'abord",
            desc: "Nous concevons nos outils pour qu'ils fonctionnent là où la connexion est faible et où les défis sont immenses. Pas de gadgets, que du concret.",
            gradient: "from-brand to-brand-600",
            img: "/images/insight_food_security.webp",
          },
          {
            title: "Des actes, pas des promesses",
            desc: "Nous visons à mesurer notre succès par des résultats vérifiables sur le terrain, et non par le volume de données traitées.",
            gradient: "from-[#1565C0] to-[#1976D2]",
          },
          {
            title: "Pour et par les locaux",
            desc: "Toutes nos solutions sont la propriété de l'écosystème local. Nous valorisons les langues nationales et les savoirs traditionnels agricoles.",
            gradient: "from-gold to-gold-400",
          }
        ]
      },
      hq: {
        tag: "Notre siège",
        title: "Dakar, Sénégal 🇸🇳",
        body: "Basée à Dakar, au Sénégal, FAYAMA.AI est en phase pilote. Notre zone d'intérêt est le Sahel.",
        explore: "Explorer nos opérations terrain"
      },
      cta: {
        title: "Prêt à bâtir avec nous ?",
        body: "Que vous soyez gouvernement, ONG, investisseur ou chercheur : rejoignez l'écosystème FAYAMA.AI."
      }
    },
    insights: {
      tag: "Analyses & recherche",
      title: "Depuis le lab FAYAMA.AI",
      sub: "Réflexions de fond, rapports de terrain et recherche en IA au carrefour de l'agriculture et de la sécurité alimentaire en Afrique.",
      posts: [
        {
          cat: "Sécurité Alimentaire",
          title:
            "Alerte Précoce par IA : Prédire les Crises Alimentaires 90 Jours à l'Avance",
          desc: "Notre moteur de prévision combine données climatiques, modèles de cultures et simulations de marché pour offrir aux États une fenêtre cruciale pour agir.",
          date: "Mai 2026 · 8 min de lecture",
          img: IMG.field,
          featured: true,
        },
        {
          cat: "Ciblage de la Pauvreté",
          title:
            "Au-delà du Test de Moyens : le Machine Learning pour la Protection Sociale",
          desc: "Comment des modèles ML d'ensemble entraînés sur des enquêtes ménages surpassent de 40 % le ciblage traditionnel.",
          date: "Avril 2026 · 6 min de lecture",
          img: IMG.satellite,
        },
        {
          cat: "IA Agricole",
          title:
            "Détection des Maladies par Smartphone : Résultats de Terrain",
          desc: "Une vision par ordinateur atteignant 87 % de précision sur le diagnostic des maladies du maïs au sud du Sénégal.",
          date: "Mars 2026 · 5 min de lecture",
          img: IMG.phone,
        },
      ],
    },
    contact: {
      tag: "Contactez-nous",
      title: "Devenez partenaire de FAYAMA.AI",
      body: "Que vous soyez un gouvernement, une organisation de développement, un investisseur, une coopérative ou un chercheur, nous voulons vous entendre. Bâtissons ensemble une Afrique sans faim.",
      info: [
        { label: "Siège", value: "Dakar, Sénégal" },
        { label: "Email", value: "contact@fayama.ai" },
      ],
      fname: "Prénom",
      lname: "Nom",
      email: "Email",
      org: "Organisation",
      role: "Je suis",
      roles: [
        "Gouvernement / Ministère",
        "Organisation de Développement / ONG",
        "Investisseur à Impact",
        "Institution de Recherche",
        "Coopérative Agricole",
        "Presse / Média",
        "Autre",
      ],
      message: "Message",
      send: "Envoyer le Message",
      success:
        "Ouverture de votre messagerie. Merci. Nous reviendrons vers vous.",
    },
    footer: {
      tagline: "L'Intelligence pour une Afrique sans Faim",
      rights: "© 2026 FAYAMA.AI",
      location: "🇸🇳 Dakar, Sénégal",
    },
  },

  // ─────────────────────────────── WOLOF ────────────────────────────────────
  wo: {
    nav: {
      challenge: "Dalal jamm",
      solutions: "Safara",
      tech: "Xarala",
      impact: "Ngërëm & Topp",
      ecosystem: "Àttelu Liggéey",
      insights: "Xibaar",
      about: "Wone Sunu",
      contact: "Jokkoo",
      cta: "Ànd Liggéey ak Nun",
    },
    hero: {
      tag: "Dakar, Senegaal · Phase pilote",
      titleLines: ["FAYAMA.AI", "Kàttan", "ngir dund gu wóor ci Afrik"],
      sub: "Signaux risque ci niveau commune ngir action anticipatoire : données satellite, climat ak enquêtes yu ñuy def alertes yu leer ngir ONG yi, agences ONU yi ak bailleurs yi ci Afrik bu Sowwu.",
      cta1: "Gis Safara yi",
      cta2: "Sàaku Demo",
      stats: [
        { num: "307 M", label: "Nit ñu dul lekk bu baax ci Afrik, 2024 (SOFI 2025)" },
        { num: "20,2 %", label: "Ci nit ñi ci Afrik, 2024 (SOFI 2025)" },
        { num: "2,3 Md", label: "Ñu am insécurité alimentaire ci àdduna, 2024" },
        { num: "2030", label: "Bés bi ODD 2 (Faim zéro) war a am" },
      ],
      globeCaption: "Suivi ci jamono ji · Afrik bu Sowwu ak fu sori",
    },
    problem: {
      tag: "Jafe-jafe bi",
      title: "Xaar ngir jàll jafe-jafe lekk",
      body: "Jafe-jafe bi du rekk ñàkk ressources : xibaar yu baax ci waxtu bi la ñàkk. FAYAMA.AI di liggéey ngir tekki données satellite, climat ak enquêtes ci signaux risque yu jëkk, ngir organisations yi mën a jëf laata crise bi di yokku.",
      cards: [
        {
          num: "307 M",
          label: "Nit ñu dul lekk bu baax ci Afrik ci 2024 (FAO et al., SOFI 2025).",
        },
        {
          num: "20,2 %",
          label: "Ci nit ñi ci Afrik ñu dul lekk bu baax, 2024 (SOFI 2025).",
        },
        {
          num: "2,3 Md",
          label: "Nit ñi ci àdduna ñu am insécurité alimentaire ci 2024, ñu ngi tollu ci 28 % ci nit ñi (SOFI 2025).",
        },
        {
          num: "2030",
          label: "Bés bi ODD 2 war a am. Sunu pilote di xool signaux risque ci niveau commune ngir action anticipatoire ci Senegaal.",
        },
      ],
    },
    acronym: {
      tag: "Sunu Tur, Sunu Liggéey",
      title: "Benn bej lañu andal",
      sub: "FAYAMA du tur rekk. Benn bej bu ci nekk, mungi wone lu am solo ci sunu liggéey ak dige ngir nit ñi ci Afrik.",
      letters: [
        {
          char: "F",
          word: "Food (Ñàmbi)",
          full: "Karangug Dund gu and ak IA",
          desc: "Danuy jëfandikoo IA ngir tëral, xam-xam ak jëfe ak insécurité alimentaire, dale ko ci xool satellite ci mbay mi ba ci signaux alerte yu jëkk, ngir données yi dem ci décisions yu ñu tax a jëf ci waxtu.",
        },
        {
          char: "A",
          word: "Agriculture (Mbay)",
          full: "Sopp mbay mi",
          desc: "Danuy yëgël ndigal agronomique ak IA, pratiques climato-intelligentes ak jumtukaay accès marché ngir baykat yu ndaw yi, ci jokkoo xam-xam gu njëkk ak science.",
        },
        {
          char: "Y",
          word: "Yield (Dëkkal)",
          full: "Yokk meññent yi",
          desc: "Sistem yi and ak satellite dañuy yokk meññent yi ak joxe ndigal ngir baykat yi bay bu baax te jëfandikoo néewi alal ci jawwu yu soppiku.",
        },
        {
          char: "A",
          word: "Access (Jooy)",
          full: "Jokkoo ak Yamoo",
          desc: "Karangug dund gu wóor dafay sàaku yamoo alal yi ak ja mi. Dañuy def safara yu and ak jigéen ñi, ndaw yi ak gox yu sori yi.",
        },
        {
          char: "M",
          word: "Mapping (Carte)",
          full: "Wone ñak ak jafe-jafe",
          desc: "Ak IA géospatiale ak données satellite, danuy defar cartes pauvreté ak vulnérabilité yu leer lool, ngir gouvernement yi, ONG yi ak investisseurs yi mën a xam fan lañu war a jëf.",
        },
        {
          char: "A",
          word: "Action (Jëf)",
          full: "Xibaar yu and ak jëf",
          desc: "Xibaar bu andul ak jëf amul solo. FAYAMA.AI dafay soppi xibaar yi ngir def ko nataalu liggéey ak ndigal ngir décideurs yi ci Afrik.",
        },
      ],
    },
    solutions: {
      tag: "Li Ñuy Liggéey",
      title: "Juróom-benn pexte yu am solo",
      sub: "FAYAMA.AI mungi liggéey ci juróom-benn gox yu and ngir am liggéey bu rëy ci dund ak mbay mi ci Afrik.",
      pillars: [
        {
          icon: "sprout",
          title: "Karangug Dund",
          desc: "Sistem xibaar laata jafe-jafe di jot ak nataalu dund ngir nguur yi ak ONG yi.",
        },
        {
          icon: "mapPinned",
          title: "Cibla Ñak bi",
          desc: "Sistem cibla ñi gën a yelloo dimbali ci jamono ji ngir porogaraam protection sociale.",
        },
        {
          icon: "bot",
          title: "Ndigal Mbay ak IA",
          desc: "Détection woppi mbay ak téléphone, almana bay gu and ak jawwu ji ci lammeñu gox yi.",
        },
        {
          icon: "lineChart",
          title: "Plateforme Ja mi",
          desc: "Wone njaaxum alal yi, jokkoo baykat yi ak jëndkat yi ngir ja gu baax.",
        },
        {
          icon: "waves",
          title: "Nataalu Ndaw ak Jafe Jawwu",
          desc: "Détection satellite ndaw mi ci jamono ji, nataalu gox yu jafandoo ak alarme 72h ngir nguur yi ak ONG yi ci Afrik bu Sowwu.",
        },
        {
          icon: "leaf",
          title: "Crédit Carbone ngir Baykat",
          desc: "Comptabilité carbone ak IA ngir baykat yu ndaw yi, meññent carbone séquestrée, crédit vérifiée ak jokkoo ak financement climatique international.",
        },
        {
          icon: "bookOpen",
          title: "IA ak Xam-Xam Tradisiyoneel Afrik",
          desc: "Dañuy digitaliseer xam-xam mbay mi bu yëgëleel si dëkk bi — leer suuf, andal cultures, wactaaney — ak intégrer ci sunu modèle yi ngir IA bi xam tay yoon suuf Afrik.",
        },
      ],
    },
    impact: {
      tag: "Sunu Yaakar",
      title: "Liggéey bu Rëy bi Ñuy Def ngir Soppi",
      sub: "Sunu target 5 at d'ici 2030, ancré au Sénégal di wër Afrik bu Sowwu ak continent bi yëp.",
      counters: [
        { num: "150,000", label: "Baykat yu ñu jappale", icon: "users" },
        { num: "800,000 ha", label: "Hectare yu ñuy top", icon: "mapPinned" },
        { num: "25,000 t", label: "Pertes yu ñu dindi", icon: "sprout" },
        { num: "500+", label: "Kureel yu ñu andal", icon: "handshake" },
      ],
    },
    showcase: {
      titleA: "Afrik",
      titleB: "ci Focus",
      hint: "Suxël ngir yaatal",
      date: "Wone and ak satellite",
      heading: "Jóge satellite ba ci gox mi, ci benn liggéey",
      body: "FAYAMA.AI dafay andal nataalu satellite, enquêtes gox mi ak ja mi ci benn nataalu dund ci Afrik, refreshed continuously, readable by a minister or cooperative leader.",
    },
    tech: {
      tag: "Xarala",
      title: "Naka la FAYAMA.AI di liggéeyé",
      sub: "IA bu bees ci karangug dund, yokk alal ak sopp mbay mi, sunu alal, Afrik dafay jiitu.",
      features: [
        "Satellite ak IA ngir wone mbay mi ci jamono ji",
        "Sistem cibla ñak and ak alal gox yu Afrik",
        "Vision ordinateur ci téléphone ngir woppi mbay mi ci gox mi",
        "Xibaar dund ci 90 fan yu and ak wone jafe-jafe",
        "Sistem offline-first ngir rural yi amul réseau bu baax",
        "Conseil SMS ak baat ci lammeñu gox yi",
      ],
      pipelineLabel: "Liggéey Xibaar FAYAMA.AI",
      pipeline: [
        {
          n: "01",
          name: "Jël Xibaar yi",
          desc: "Satellite, enquêtes, météo, ja mi, recensement",
        },
        {
          n: "02",
          name: "Liggéey ak IA",
          desc: "Modèles ML, vision, NLP, géospatiale",
        },
        {
          n: "03",
          name: "Xibaar yu Am Solo",
          desc: "Scores de vulnérabilité, meññent yi, ja mi",
        },
        {
          n: "04",
          name: "Jëf yi bees",
          desc: "Nataalu liggéey, SMS advisory, outils terrain",
        },
        {
          n: "05",
          name: "Rëy Liggéey bi",
          desc: "Indicateurs yu ñu seetlu, rendement yu am, ressources yu ñu jublu",
        },
      ],
    },
    serve: {
      tag: "Acteurs yi",
      title: "Qui Servons-Nous",
      sub: "FAYAMA.AI dañu ko def ngir liggéeyal ñëp ngir Afrik bu am dund te am alal.",
      cards: [
        {
          icon: "sprout",
          title: "Baykat yu Ndaw yi",
          desc: "Baykat yu ndaw yi ñooy ñi ñu def liggéey bi ngir ñoom : sunu jumtukaay yi ñu ngi ko defar ngir indi ndigal, accès marché ak recommandations ci seen làkk.",
        },
        {
          icon: "landmark",
          title: "Nguur yi ak Ministères yi",
          desc: "Nguur yi di def politiques dund ak protection sociale and ak xibaar yu wóor.",
        },
        {
          icon: "globe",
          title: "ONG yi",
          desc: "ONG yi ak UN di dimbali ñi gën a yelloo and ak précision.",
        },
        {
          icon: "trendingUp",
          title: "Investors yu Impact",
          desc: "Investors yi and ak yaakar di sàaku xibaar ja mi ak opportunités ci Afrik.",
        },
        {
          icon: "graduationCap",
          title: "Recherche yi",
          desc: "Universités yi di def science agricole ak dund ci Afrik.",
        },
        {
          icon: "users",
          title: "Cooperatives yi",
          desc: "Cooperatives yi di sàaku xibaar, data gu baax ak jokkoo ja mi.",
        },
      ],
    },
    coverage: {
      tag: "Fañu Liggéey",
      title: "Ci Senegaal la nu toll. Zone d'intérêt : Sahel.",
      body: "Ci Dakar la FAYAMA.AI toll, te mu di defar ay solution ci dëgg-dëgg Afrik (connexion bu néew, baykat yu ndaw yi di bari, données yu néew). Sunu zone d'intérêt jazzu mooy Sahel.",
      countries: [{ flag: "SN", name: "Senegaal" }],
    },
    team: {
      tag: "Équipe bi",
      title: "Équipe fondatrice",
      sub: "Équipe fondatrice bu ndaw ci phase pilote. Postes yu ubbi dinañu leen bind fii.",
      members: [
        {
          initials: "AH",
          name: "Aboubacar HEMA",
          role: "Fondateur · Vision ak Stratégie",
          desc: "Mooy jiite vision produit ak partenariats FAYAMA.AI ci phase pilote bi.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "+",
          name: "Danuy wër ñu bees",
          role: "Postes yu ubbi",
          desc: "Ñi xam ingénierie, agronomie, science des données walla partenariats man nañu bokk. Jokkool ak nun.",
          gradient: "from-gold to-gold-400",
        },
      ],
    },
    partners: {
      label: "Partenaires yi ak Références yi",
      list: [
        "MEST Africa",
        "Mercy Corps Ventures",
        "World Food Prize",
        "FAO Senegaal",
        "AgFunder",
        "UCAD Dakar",
        "CGIAR",
        "Omdena",
      ],
    },
    insights: {
      tag: "Recherche & Analyses",
      title: "Jóge Lab bu FAYAMA.AI",
      sub: "Recherche en IA ak rapports gox mi ci mbay mi ak karangug dund ci Afrik.",
      posts: [
        {
          cat: "Karangug Dund",
          title:
            "Alerte Précoce and ak IA: Wone Jafe-jafe Dund 90 Fan laata mu jot",
          desc: "Sunu engine di wone mbay mi, jawwu ji ak ja mi ngir nguur yi mën a jëf.",
          date: "May 2026 · 8 min read",
          img: IMG.field,
          featured: true,
        },
        {
          cat: "Cibla Ñak bi",
          title: "Au-delà de PMT: Machine Learning ngir Protection Sociale",
          desc: "Naka la modèles ML di surpasser cibla traditionnel ci 40% ci surveys yi.",
          date: "April 2026 · 6 min read",
          img: IMG.satellite,
        },
        {
          cat: "IA Agricole",
          title: "Smartphone wone woppi mbay: Liggéey gox mi",
          desc: "Computer vision and ak 87% précision ci maize-disease gox bu sud bu Senegaal.",
          date: "March 2026 · 5 min read",
          img: IMG.phone,
        },
      ],
    },
    contact: {
      tag: "Jokkoo ak Nun",
      title: "Ànd Liggéey ak FAYAMA.AI",
      body: "Nguur, ONG, investors, cooperatives walla chercheurs, dañu bëggë jokkoo ak yeen. Ànd nanu dundal Afrik.",
      info: [
        { label: "HQ", value: "Dakar, Senegaal" },
        { label: "Email", value: "contact@fayama.ai" },
      ],
      fname: "Prénom",
      lname: "Nom",
      email: "Email",
      org: "Organisation",
      role: "Mën na la wax",
      roles: [
        "Gouvernement / Ministère",
        "ONG / Org de Développement",
        "Impact Investor",
        "Institution de Recherche",
        "Cooperative Agricole",
        "Presse / Media",
        "Autre",
      ],
      message: "Message",
      send: "Envoyer Message",
      success:
        "Ubbil sa messagerie ngir envoyer. Jërëjëf. Dinanu jokkoo ak yaw.",
    },
    footer: {
      tagline: "Kàttan ngir dund gu wóor ci Afrik",
      rights: "© 2026 FAYAMA.AI",
      location: "🇸🇳 Ndakaaru, Senegaal",
    },
  },

  // ─────────────────────────────── ESPAÑOL ──────────────────────────────────
  es: {
    nav: {
      challenge: "Inicio",
      solutions: "Soluciones",
      tech: "Tecnología",
      impact: "Impacto & Terreno",
      ecosystem: "Ecosistema",
      insights: "Perspectivas",
      about: "Acerca de",
      contact: "Contacto",
      cta: "Socio con Nosotros",
    },
    hero: {
      tag: "Dakar, Senegal · Fase piloto",
      titleLines: ["FAYAMA.AI", "Inteligencia", "para una África sin Hambre"],
      sub: "Señales de riesgo a escala comunal para la acción anticipatoria: datos satelitales, climáticos y de encuestas convertidos en alertas claras para ONG, agencias de la ONU y donantes que trabajan en seguridad alimentaria en África Occidental.",
      cta1: "Explorar Soluciones",
      cta2: "Solicitar Demo",
      stats: [
        { num: "307 M", label: "Personas subalimentadas en África, 2024 (SOFI 2025)" },
        { num: "20,2 %", label: "De la población de África, 2024 (SOFI 2025)" },
        { num: "2.300 M", label: "En inseguridad alimentaria moderada o grave en el mundo, 2024" },
        { num: "2030", label: "Fecha límite del ODS 2, Hambre cero" },
      ],
      globeCaption: "Cobertura en vivo · África Occidental y más allá",
    },
    problem: {
      tag: "El Desafío",
      title: "Anticipar las crisis alimentarias",
      body: "La brecha no es solo una falta de recursos: es una falta de información local y oportuna. FAYAMA.AI trabaja para convertir datos satelitales, climáticos y de encuestas en señales tempranas de riesgo sobre las que las organizaciones puedan actuar antes de que una crisis alcance su punto máximo.",
      cards: [
        {
          num: "307 M",
          label: "Personas subalimentadas en África en 2024 (FAO et al., SOFI 2025).",
        },
        {
          num: "20,2 %",
          label: "Proporción de la población africana subalimentada, 2024 (SOFI 2025).",
        },
        {
          num: "2.300 M",
          label: "Personas en inseguridad alimentaria moderada o grave en el mundo en 2024, el 28 % de la población mundial (SOFI 2025).",
        },
        {
          num: "2030",
          label: "Fecha límite del Objetivo de Desarrollo Sostenible 2. Nuestro piloto se centra en señales de riesgo a escala comunal para apoyar la acción anticipatoria en Senegal.",
        },
      ],
    },
    acronym: {
      tag: "Nuestro Nombre, Nuestro Propósito",
      title: "Cada Letra es un Compromiso",
      sub: "FAYAMA no es solo un nombre. Cada letra representa un pilar central de nuestro trabajo y una promesa a las comunidades que servimos en África.",
      letters: [
        {
          char: "F",
          word: "Food (Alimentación)",
          full: "Inteligencia de Seguridad Alimentaria",
          desc: "Usamos la IA para mapear, predecir y abordar la inseguridad alimentaria, desde el monitoreo satelital de cultivos hasta señales de alerta temprana que ayudan a convertir los datos en decisiones oportunas.",
        },
        {
          char: "A",
          word: "Agriculture (Agricultura)",
          full: "Transformación Agrícola",
          desc: "Estamos desarrollando herramientas de asesoría agronómica con IA, prácticas climáticamente inteligentes y acceso a mercados para pequeños agricultores, uniendo el conocimiento tradicional con la ciencia.",
        },
        {
          char: "Y",
          word: "Yield (Rendimiento)",
          full: "Optimización de Rendimiento y Analítica",
          desc: "Modelos predictivos e imágenes satelitales maximizan los rendimientos con recomendaciones a nivel de parcela, produciendo más con menos bajo incertidumbre climática.",
        },
        {
          char: "A",
          word: "Access (Acceso)",
          full: "Acceso y Equidad",
          desc: "La verdadera seguridad alimentaria exige un acceso equitativo a recursos, mercados y finanzas. Diseñamos soluciones inclusivas priorizando a mujeres, jóvenes y zonas rurales.",
        },
        {
          char: "M",
          word: "Mapping (Mapeo)",
          full: "Mapeo de Pobreza y Vulnerabilidad",
          desc: "Con IA geoespacial y datos satelitales, construimos mapas de pobreza y vulnerabilidad de alta resolución para ayudar a gobiernos, ONG e inversores a focalizar mejor sus intervenciones.",
        },
        {
          char: "A",
          word: "Action (Acción)",
          full: "Inteligencia Acciónable",
          desc: "Los datos sin acción no tienen sentido. FAYAMA.AI convierte resultados complejos en paneles claros, resúmenes de políticas y herramientas de campo.",
        },
      ],
    },
    solutions: {
      tag: "Lo Que Construimos",
      title: "Cuatro Pilares de Soluciones Core",
      sub: "FAYAMA.AI opera en cuatro dominios interconectados que se refuerzan mutuamente para crear un ecosistema integral para los sistemas agrícolas y alimentarios de África.",
      pillars: [
        {
          icon: "sprout",
          title: "Inteligencia de Seguridad Alimentaria",
          desc: "Sistemas de alerta temprana de IA, análisis de la canasta alimentaria, mapeo de nutrición y balances alimentarios nacionales para gobiernos y agencias.",
        },
        {
          icon: "mapPinned",
          title: "Motor de Focalización de la Pobreza",
          desc: "Índices de vulnerabilidad dinámicos, pruebas de medios indirectos mediante ML e identificación en tiempo real de beneficiarios para programas de protección social.",
        },
        {
          icon: "bot",
          title: "Asesoramiento Agrícola por IA",
          desc: "Detección de enfermedades de cultivos por smartphone, calendarios de siembra adaptados al clima, mapeo digital de suelos y recomendaciones en idiomas locales.",
        },
        {
          icon: "lineChart",
          title: "Plataforma de Inteligencia de Mercado",
          desc: "Pronóstico de precios, análisis de cadenas de valor, emparejamiento de compradores-vendedores y descubrimiento de oportunidades de exportación.",
        },
        {
          icon: "waves",
          title: "Cartografía de Inundaciones y Riesgos Climáticos",
          desc: "Detección satelital de inundaciones en tiempo real, mapeo de zonas de riesgo y alertas tempranas de 72h para gobiernos y agencias humanitarias en África Occidental.",
        },
        {
          icon: "leaf",
          title: "Créditos de Carbono para Agricultores",
          desc: "Contabilidad de carbono por IA para pequeños agricultores: medición de la secuestración, generación de créditos verificados y acceso al financiamiento climático internacional.",
        },
        {
          icon: "bookOpen",
          title: "IA + Saberes Tradicionales Africanos",
          desc: "Digitalizamos siglos de sabiduría agrícola ancestral — lectura de suelos, asociaciones de cultivos, señales estacionales — e integramos en nuestros modelos para una IA que comprende de verdad la tierra africana.",
        },
      ],
    },
    impact: {
      tag: "Nuestra Ambición",
      title: "La Escala de Impacto que Estamos Construyendo",
      sub: "Nuestras metas de 5 años para 2030, ancladas en Senegal y escalando en África Occidental y todo el continente.",
      counters: [
        { num: "150,000", label: "Agricultores apoyados", icon: "users" },
        { num: "800,000 ha", label: "Hectáreas monitoreadas", icon: "mapPinned" },
        { num: "25,000 t", label: "Pérdidas de cultivos evitadas", icon: "sprout" },
        { num: "500+", label: "Cooperativas asociadas", icon: "handshake" },
      ],
    },
    showcase: {
      titleA: "África",
      titleB: "en Foco",
      hint: "Desplazar para expandir",
      date: "Monitoreo de grado satelital",
      heading: "Desde la órbita hasta el campo, en una sola capa de inteligencia",
      body: "FAYAMA.AI fusiona imágenes satelitales, encuestas de campo y señales de mercado en un solo mapa vivo de los sistemas alimentarios africanos, actualizado continuamente.",
    },
    tech: {
      tag: "Tecnología",
      title: "Cómo Funciona FAYAMA.AI",
      sub: "IA de vanguardia en la intersección de seguridad alimentaria, reducción de pobreza y transformación agrícola, propiedad local, África primero.",
      features: [
        "Imágenes satelitales e IA geoespacial para monitoreo de parcelas en tiempo real",
        "Modelos de focalización de pobreza mediante ML entrenados con datos de hogares africanos",
        "Visión por computadora en smartphone para diagnóstico de enfermedades de cultivos en el campo",
        "Perspectivas de seguridad alimentaria a 90 días mediante modelos predictivos",
        "Arquitectura offline-first para entornos rurales con baja conectividad",
        "Asesoramiento por SMS y voz en idiomas locales",
      ],
      pipelineLabel: "Pipeline de Datos de FAYAMA.AI",
      pipeline: [
        {
          n: "01",
          name: "Ingestión de Datos",
          desc: "Satélite, encuestas, clima, precios de mercado, censos",
        },
        {
          n: "02",
          name: "Procesamiento por IA",
          desc: "Modelos ML, visión artificial, NLP, análisis geoespacial",
        },
        {
          n: "03",
          name: "Capa de Inteligencia",
          desc: "Puntajes de vulnerabilidad, pronósticos de rendimiento, señales de mercado",
        },
        {
          n: "04",
          name: "Salida Acciónable",
          desc: "Paneles, resúmenes de políticas, asesoramiento SMS, herramientas de campo",
        },
        {
          n: "05",
          name: "Medición de Impacto",
          desc: "Indicadores verificados, rendimientos logrados, recursos focalizados",
        },
      ],
    },
    serve: {
      tag: "Partes Interesadas",
      title: "A Quiénes Servimos",
      sub: "FAYAMA.AI está diseñado para un amplio ecosistema unido por una meta: una África próspera y con seguridad alimentaria.",
      cards: [
        {
          icon: "sprout",
          title: "Pequeños Agricultores",
          desc: "Los pequeños agricultores son los beneficiarios finales: nuestras herramientas están diseñadas para ofrecerles asesoría, acceso al mercado y recomendaciones climáticamente inteligentes en su propio idioma.",
        },
        {
          icon: "landmark",
          title: "Gobiernos y Ministerios",
          desc: "Gobiernos nacionales que diseñan políticas de seguridad alimentaria y protección social basadas en datos reales.",
        },
        {
          icon: "globe",
          title: "Organizaciones de Desarrollo",
          desc: "ONG internacionales y agencias de la ONU que dirigen intervenciones a los más vulnerables con precisión.",
        },
        {
          icon: "trendingUp",
          title: "Inversores de Impacto",
          desc: "Inversores con un propósito que buscan inteligencia de mercado basada en datos y oportunidades validadas en África.",
        },
        {
          icon: "graduationCap",
          title: "Instituciones de Investigación",
          desc: "Universidades y centros de investigación que avanzan en la ciencia agrícola y los sistemas alimentarios africanos.",
        },
        {
          icon: "users",
          title: "Cooperativas y Agronegocios",
          desc: "Cooperativas y agronegocios que buscan inteligencia en cadena de suministro, datos de calidad y conectividad de mercado.",
        },
      ],
    },
    coverage: {
      tag: "Enfoque Geográfico",
      title: "Con sede en Senegal. Zona de interés: el Sahel.",
      body: "Con sede en Dakar, FAYAMA.AI diseña soluciones desde las realidades africanas (baja conectividad, predominio de pequeños agricultores, escasez de datos). Nuestra zona de interés actual es el Sahel.",
      countries: [{ flag: "SN", name: "Senegal" }],
    },
    team: {
      tag: "El Equipo",
      title: "Equipo fundador",
      sub: "Un pequeño equipo fundador en fase piloto. Los puestos abiertos se indicarán aquí a medida que se cubran.",
      members: [
        {
          initials: "AH",
          name: "Aboubacar HEMA",
          role: "Fundador · Visión y Estrategia",
          desc: "Lidera la visión de producto y las alianzas de FAYAMA.AI durante su fase piloto.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "+",
          name: "Estamos reclutando",
          role: "Puestos abiertos",
          desc: "Perfiles en ingeniería, agronomía, ciencia de datos y alianzas son bienvenidos. Contáctenos para participar.",
          gradient: "from-gold to-gold-400",
        },
      ],
    },
    partners: {
      label: "Socios del Ecosistema y Referencias",
      list: [
        "MEST Africa",
        "Mercy Corps Ventures",
        "World Food Prize",
        "FAO Senegal",
        "AgFunder",
        "UCAD Dakar",
        "CGIAR",
        "Omdena",
      ],
    },
    insights: {
      tag: "Investigación y Perspectivas",
      title: "Desde el Laboratorio FAYAMA.AI",
      sub: "Liderazgo de opinión, informes de campo e investigación en IA en la intersección de agricultura y seguridad alimentaria en África.",
      posts: [
        {
          cat: "Seguridad Alimentaria",
          title:
            "Alerta Temprana por IA: Predicción de Crisis Alimentarias 90 Días Antes de que Ocurran",
          desc: "Nuestro motor predictivo combina datos climáticos, modelos de cultivos y simulaciones de mercado para dar a los gobiernos una ventana crítica para actuar.",
          date: "Mayo 2026 · 8 min de lectura",
          img: IMG.field,
          featured: true,
        },
        {
          cat: "Focalización de Pobreza",
          title:
            "Más Allá de las Pruebas Indirectas de Medios: ML para la Protección Social",
          desc: "Cómo los modelos ML entrenados con encuestas de hogares superan a los métodos de focalización tradicionales en un 40%.",
          date: "Abril 2026 · 6 min de lectura",
          img: IMG.satellite,
        },
        {
          cat: "IA Agrícola",
          title: "Detección de Enfermedades de Cultivos con Smartphone: Resultados de Campo",
          desc: "Visión artificial que alcanza el 87% de precisión en el diagnóstico de enfermedades del maíz en el sur de Senegal.",
          date: "Marzo 2026 · 5 min de lectura",
          img: IMG.phone,
        },
      ],
    },
    contact: {
      tag: "Póngase en Contacto",
      title: "Socio con FAYAMA.AI",
      body: "Si es un gobierno, organización de desarrollo, inversor, cooperativa o investigador, queremos saber de usted. Construyamos juntos una África con seguridad alimentaria.",
      info: [
        { label: "Sede", value: "Dakar, Senegal" },
        { label: "Email", value: "contact@fayama.ai" },
      ],
      fname: "Nombre",
      lname: "Apellido",
      email: "Correo Electrónico",
      org: "Organización",
      role: "Soy un",
      roles: [
        "Gobierno / Ministerio",
        "Organización de Desarrollo / ONG",
        "Inversor de Impacto",
        "Institución de Investigación",
        "Cooperativa Agrícola",
        "Prensa / Medios",
        "Otro",
      ],
      message: "Mensaje",
      send: "Enviar Mensaje",
      success:
        "Abriendo su aplicación de correo para enviar. Gracias. Nos pondremos en contacto.",
    },
    footer: {
      tagline: "Inteligencia para una África con Seguridad Alimentaria",
      rights: "© 2026 FAYAMA.AI",
      location: "🇸🇳 Dakar, Senegal",
    },
  },

  // ─────────────────────────────── PORTUGUÊS ────────────────────────────────
  pt: {
    nav: {
      challenge: "Início",
      solutions: "Soluções",
      tech: "Tecnologia",
      impact: "Impacto & Terreno",
      ecosystem: "Ecossistema",
      insights: "Perspetivas",
      about: "Sobre Nós",
      contact: "Contacto",
      cta: "Seja nosso Parceiro",
    },
    hero: {
      tag: "Dakar, Senegal · Fase piloto",
      titleLines: ["FAYAMA.AI", "Inteligência", "para uma África Sem Fome"],
      sub: "Sinais de risco à escala comunal para a ação antecipatória: dados de satélite, clima e inquéritos transformados em alertas claros para ONG, agências da ONU e doadores que trabalham em segurança alimentar na África Ocidental.",
      cta1: "Explorar Soluções",
      cta2: "Solicitar Demo",
      stats: [
        { num: "307 M", label: "Pessoas subalimentadas em África, 2024 (SOFI 2025)" },
        { num: "20,2 %", label: "Da população de África, 2024 (SOFI 2025)" },
        { num: "2,3 mil M", label: "Em insegurança alimentar moderada ou grave no mundo, 2024" },
        { num: "2030", label: "Prazo do ODS 2, Fome zero" },
      ],
      globeCaption: "Cobertura ao vivo · África Ocidental e além",
    },
    problem: {
      tag: "O Desafio",
      title: "Antecipar as crises alimentares",
      body: "A lacuna não é apenas falta de recursos: é falta de informação local e oportuna. A FAYAMA.AI trabalha para transformar dados de satélite, clima e inquéritos em sinais precoces de risco, sobre os quais as organizações possam agir antes de uma crise atingir o pico.",
      cards: [
        {
          num: "307 M",
          label: "Pessoas subalimentadas em África em 2024 (FAO et al., SOFI 2025).",
        },
        {
          num: "20,2 %",
          label: "Proporção da população africana subalimentada, 2024 (SOFI 2025).",
        },
        {
          num: "2,3 mil M",
          label: "Pessoas em insegurança alimentar moderada ou grave no mundo em 2024, ou 28 % da população mundial (SOFI 2025).",
        },
        {
          num: "2030",
          label: "Prazo do Objetivo de Desenvolvimento Sustentável 2. O nosso piloto centra-se em sinais de risco à escala comunal para apoiar a ação antecipatória no Senegal.",
        },
      ],
    },
    acronym: {
      tag: "Nosso Nome, Nosso Propósito",
      title: "Cada Letra é um Compromisso",
      sub: "FAYAMA não é apenas um nome. Cada letra representa um pilar central do nosso trabalho e uma promessa às comunidades que servimos em África.",
      letters: [
        {
          char: "F",
          word: "Food (Alimentação)",
          full: "Inteligência de Segurança Alimentar",
          desc: "Usamos a IA para mapear, prever e tratar a insegurança alimentar, desde a monitorização de culturas por satélite até sinais de alerta precoce que ajudam a transformar dados em decisões oportunas.",
        },
        {
          char: "A",
          word: "Agriculture (Agricultura)",
          full: "Transformação Agrícola",
          desc: "Estamos a desenvolver ferramentas de consultoria agronómica com IA, práticas climaticamente inteligentes e acesso a mercados para pequenos agricultores, unindo o conhecimento tradicional à ciência.",
        },
        {
          char: "Y",
          word: "Yield (Rendimento)",
          full: "Otimização de Rendimento e Analítica",
          desc: "Modelos preditivos e imagens de satélite maximizam a produtividade com recomendações ao nível da parcela, produzindo mais com menos.",
        },
        {
          char: "A",
          word: "Access (Acesso)",
          full: "Acesso e Equidade",
          desc: "A verdadeira segurança alimentar exige acesso equitativo a recursos, mercados e finanças. Desenvolvemos soluções inclusivas focadas em mulheres, jovens e zonas rurais.",
        },
        {
          char: "M",
          word: "Mapping (Mapeamento)",
          full: "Mapeamento da Pobreza e Vulnerabilidade",
          desc: "Com IA geoespacial e dados de satélite, construímos mapas de pobreza e vulnerabilidade de alta resolução para ajudar governos, ONG e investidores a direcionar melhor as suas intervenções.",
        },
        {
          char: "A",
          word: "Action (Ação)",
          full: "Inteligência Prática",
          desc: "Dados sem ação são insignificantes. A FAYAMA.AI converte dados complexos em painéis claros, relatórios de políticas e ferramentas de campo.",
        },
      ],
    },
    solutions: {
      tag: "O Que Construímos",
      title: "Quatro Pilares de Soluções Core",
      sub: "A FAYAMA.AI opera em quatro áreas interligadas que se reforçam mutuamente para criar um ecossistema completo para os sistemas agrícolas e alimentares de África.",
      pillars: [
        {
          icon: "sprout",
          title: "Inteligência de Segurança Alimentar",
          desc: "Sistemas de alerta precoce baseados em IA, análises da cesta básica, mapeamento nutricional e balanço alimentar para governos e agencias.",
        },
        {
          icon: "mapPinned",
          title: "Motor de Direcionamento da Pobreza",
          desc: "Índices de vulnerabilidade dinâmicos, testes de meios indiretos com ML e identificação de beneficiários em tempo real para programas sociais.",
        },
        {
          icon: "bot",
          title: "Consultoria Agrícola por IA",
          desc: "Detecção de doenças agrícolas por smartphone, calendários agrícolas adaptados ao clima, mapeamento digital do solo e conselhos em línguas locais.",
        },
        {
          icon: "lineChart",
          title: "Plataforma de Inteligência de Mercado",
          desc: "Previsão de preços, análise da cadeia de valor, correspondência de compradores-vendedores e descoberta de oportunidades de exportação.",
        },
        {
          icon: "waves",
          title: "Mapeamento de Cheias e Riscos Climáticos",
          desc: "Deteção por satélite de cheias em tempo real, mapeamento de zonas de risco e alertas precoces de 72h para governos e agências humanitárias na África Ocidental.",
        },
        {
          icon: "leaf",
          title: "Créditos de Carbono para Agricultores",
          desc: "Contabilidade de carbono por IA para pequenos agricultores: medição da sequestração, geração de créditos verificados e acesso ao financiamento climático internacional.",
        },
        {
          icon: "bookOpen",
          title: "IA + Saberes Tradicionais Africanos",
          desc: "Digitalizamos séculos de sabedoria agrícola ancestral — leitura de solos, consociações de culturas, sinais sazonais — e integramos nos nossos modelos para uma IA que verdadeiramente compreende a terra africana.",
        },
      ],
    },
    impact: {
      tag: "Nossa Ambição",
      title: "A Escala de Impacto que Estamos a Construir",
      sub: "Nossas metas de 5 anos até 2030, baseadas no Senegal e escalando na África Ocidental e em todo o continente.",
      counters: [
        { num: "150.000", label: "Agricultores apoiados", icon: "users" },
        { num: "800.000 ha", label: "Hectares monitorizados", icon: "mapPinned" },
        { num: "25.000 t", label: "Perdas de colheitas evitadas", icon: "sprout" },
        { num: "500+", label: "Cooperativas parceiras", icon: "handshake" },
      ],
    },
    showcase: {
      titleA: "África",
      titleB: "em Foco",
      hint: "Deslize para expandir",
      date: "Monitoramento de nível satelital",
      heading: "Da órbita ao campo, numa única camada de inteligência",
      body: "A FAYAMA.AI funde imagens de satélite, dados de campo e sinais de mercado num único mapa vivo dos sistemas alimentares de África, atualizado continuamente.",
    },
    tech: {
      tag: "Tecnologia",
      title: "Como Funciona a FAYAMA.AI",
      sub: "IA de ponta na interseção entre segurança alimentar, redução da pobreza e transformação agrícola, propriedade local, África primeiro.",
      features: [
        "Imagens de satélite e IA geoespacial para monitoramento de parcelas em tempo real",
        "Modelos de direcionamento de pobreza baseados em ML com dados de famílias africanas",
        "Visão computacional em smartphone para diagnóstico de doenças de culturas no campo",
        "Perspetivas de segurança alimentar a 90 dias através de modelos preditivos",
        "Arquitetura offline-first para ambientes rurais com baixa conectividade",
        "Consultoria por SMS e voz em línguas locais",
      ],
      pipelineLabel: "Fluxo de Dados da FAYAMA.AI",
      pipeline: [
        {
          n: "01",
          name: "Ingestão de Dados",
          desc: "Satélite, inquéritos, clima, preços de mercado, censos",
        },
        {
          n: "02",
          name: "Processamento por IA",
          desc: "Modelos ML, visão computacional, NLP, análise geoespacial",
        },
        {
          n: "03",
          name: "Camada de Inteligência",
          desc: "Pontuações de vulnerabilidade, previsões de rendimento, sinais de mercado",
        },
        {
          n: "04",
          name: "Saída Prática",
          desc: "Painéis, resumos de políticas, avisos por SMS, ferramentas de campo",
        },
        {
          n: "05",
          name: "Medição de Impacto",
          desc: "Indicadores verificados, rendimentos obtidos, recursos direcionados",
        },
      ],
    },
    serve: {
      tag: "Partes Interessadas",
      title: "Quem Servimos",
      sub: "A FAYAMA.AI foi concebida para um vasto ecossistema unido por um objetivo: uma África próspera e com segurança alimentar.",
      cards: [
        {
          icon: "sprout",
          title: "Pequenos Agricultores",
          desc: "Os pequenos agricultores são os beneficiários finais: as nossas ferramentas foram concebidas para lhes levar aconselhamento, acesso ao mercado e recomendações climaticamente inteligentes na sua própria língua.",
        },
        {
          icon: "landmark",
          title: "Governos e Ministérios",
          desc: "Governos nacionais a criar políticas de segurança alimentar e proteção social baseadas em dados reais.",
        },
        {
          icon: "globe",
          title: "Organizações de Desenvolvimento",
          desc: "ONG internacionais e agências da ONU a direcionar intervenções com precisão cirúrgica.",
        },
        {
          icon: "trendingUp",
          title: "Investidores de Impacto",
          desc: "Investidores focados em impacto que buscam inteligência de mercado baseada em dados e oportunidades em África.",
        },
        {
          icon: "graduationCap",
          title: "Instituições de Investigação",
          desc: "Universidades e centros de investigação que avançam na ciência agrícola e sistemas alimentares africanos.",
        },
        {
          icon: "users",
          title: "Cooperativas e Agronegocios",
          desc: "Cooperativas e agronegócios que buscam inteligência na cadeia de suprimentos, dados de qualidade e conectividade.",
        },
      ],
    },
    coverage: {
      tag: "Foco Geográfico",
      title: "Sediada no Senegal. Zona de interesse: o Sahel.",
      body: "Sediada em Dakar, a FAYAMA.AI concebe soluções a partir das realidades africanas (baixa conectividade, predominância de pequenos agricultores, escassez de dados). A nossa zona de interesse atual é o Sahel.",
      countries: [{ flag: "SN", name: "Senegal" }],
    },
    team: {
      tag: "A Equipa",
      title: "Equipa fundadora",
      sub: "Uma pequena equipa fundadora em fase piloto. As vagas abertas serão indicadas aqui à medida que forem preenchidas.",
      members: [
        {
          initials: "AH",
          name: "Aboubacar HEMA",
          role: "Fundador · Visão e Estratégia",
          desc: "Lidera a visão de produto e as parcerias da FAYAMA.AI durante a sua fase piloto.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "+",
          name: "Estamos a recrutar",
          role: "Vagas abertas",
          desc: "Perfis em engenharia, agronomia, ciência de dados e parcerias são bem-vindos. Contacte-nos para participar.",
          gradient: "from-gold to-gold-400",
        },
      ],
    },
    partners: {
      label: "Parceiros do Ecossistema e Referências",
      list: [
        "MEST Africa",
        "Mercy Corps Ventures",
        "World Food Prize",
        "FAO Senegal",
        "AgFunder",
        "UCAD Dakar",
        "CGIAR",
        "Omdena",
      ],
    },
    insights: {
      tag: "Investigação e Perspetivas",
      title: "Do Laboratório FAYAMA.AI",
      sub: "Liderança de opinião, relatórios de campo e investigação em IA na interseção entre agricultura e segurança alimentar em África.",
      posts: [
        {
          cat: "Segurança Alimentar",
          title:
            "Alerta Precoce por IA: Prever Crises Alimentares 90 Dias Antes de Acontecerem",
          desc: "Nosso motor de previsão combina dados climáticos, modelos de culturas e simulações de mercado para dar aos governos uma janela crítica para agir.",
          date: "Maio 2026 · 8 min de leitura",
          img: IMG.field,
          featured: true,
        },
        {
          cat: "Direcionamento da Pobreza",
          title: "Além dos Testes Indiretos de Meios: ML para Proteção Social",
          desc: "Como modelos ML treinados com inquéritos familiares superam o direcionamento tradicional em 40%.",
          date: "Abril 2026 · 6 min de leitura",
          img: IMG.satellite,
        },
        {
          cat: "IA Agrícola",
          title: "Detecção de Doenças em Culturas por Smartphone: Resultados de Campo",
          desc: "Visão computacional atingindo 87% de precisão no diagnóstico de doenças do milho no sul do Senegal.",
          date: "Março 2026 · 5 min de leitura",
          img: IMG.phone,
        },
      ],
    },
    contact: {
      tag: "Entre em Contacto",
      title: "Seja Parceiro da FAYAMA.AI",
      body: "Seja um governo, organização de desenvolvimento, investidor, cooperativa ou investigador, queremos ouvi-lo. Vamos construir uma África com segurança alimentar juntos.",
      info: [
        { label: "Sede", value: "Dakar, Senegal" },
        { label: "Email", value: "contact@fayama.ai" },
      ],
      fname: "Nome",
      lname: "Apelido",
      email: "Email",
      org: "Organização",
      role: "Soy un",
      roles: [
        "Governo / Ministério",
        "Organização de Desenvolvimento / ONG",
        "Investidor de Impacto",
        "Instituição de Investigação",
        "Cooperativa Agrícola",
        "Imprensa / Mídia",
        "Outro",
      ],
      message: "Mensaje",
      send: "Enviar Mensaje",
      success:
        "A abrir a sua aplicação de email para enviar. Obrigado. Entraremos em contacto.",
    },
    footer: {
      tagline: "Inteligência para uma África com Segurança Alimentar",
      rights: "© 2026 FAYAMA.AI",
      location: "🇸🇳 Dakar, Senegal",
    },
  },

  // ─────────────────────────────── KISWAHILI ────────────────────────────────
  sw: {
    nav: {
      challenge: "Mwanzo",
      solutions: "Suluhisho",
      tech: "Teknolojia",
      impact: "Athari & Uwanja",
      ecosystem: "Mfumo-Ikolojia",
      insights: "Maarifa",
      about: "Kuhusu Sisi",
      contact: "Mawasiliano",
      cta: "Shirikiana Nasi",
    },
    hero: {
      tag: "Dakar, Senegal · Awamu ya majaribio",
      titleLines: ["FAYAMA.AI", "Ujasusi", "kwa Afrika Isiyo na Njaa"],
      sub: "Ishara za hatari kwa ngazi ya jumuiya kwa hatua za mapema: data za setilaiti, hali ya hewa na tafiti zinazogeuzwa kuwa tahadhari wazi kwa NGO, mashirika ya UN na wafadhili wanaofanya kazi ya usalama wa chakula Afrika Magharibi.",
      cta1: "Gundua Suluhisho",
      cta2: "Omba Onyesho",
      stats: [
        { num: "307M", label: "Watu wenye utapiamlo Afrika, 2024 (SOFI 2025)" },
        { num: "20.2%", label: "Ya idadi ya watu wa Afrika, 2024 (SOFI 2025)" },
        { num: "2.3B", label: "Wenye ukosefu wa wastani au mkubwa wa chakula duniani, 2024" },
        { num: "2030", label: "Mwaka lengwa wa SDG 2, Njaa Sifuri" },
      ],
      globeCaption: "Matangazo ya moja kwa moja · Afrika Magharibi na kwingineko",
    },
    problem: {
      tag: "Changamoto",
      title: "Kutarajia migogoro ya chakula",
      body: "Pengo si ukosefu wa rasilimali pekee: ni ukosefu wa taarifa za wakati na za eneo husika. FAYAMA.AI inafanya kazi kugeuza data za setilaiti, hali ya hewa na tafiti kuwa ishara za mapema za hatari ambazo mashirika yanaweza kuzitumia kabla mgogoro haujafikia kilele.",
      cards: [
        {
          num: "307M",
          label: "Watu wenye utapiamlo Afrika mwaka 2024 (FAO na wengine, SOFI 2025).",
        },
        {
          num: "20.2%",
          label: "Sehemu ya idadi ya watu wa Afrika yenye utapiamlo, 2024 (SOFI 2025).",
        },
        {
          num: "2.3B",
          label: "Watu duniani wenye ukosefu wa wastani au mkubwa wa usalama wa chakula mwaka 2024, au 28% ya watu wote duniani (SOFI 2025).",
        },
        {
          num: "2030",
          label: "Mwaka lengwa wa Lengo la Maendeleo Endelevu 2. Majaribio yetu yanalenga ishara za hatari kwa ngazi ya jumuiya ili kusaidia hatua za mapema nchini Senegal.",
        },
      ],
    },
    acronym: {
      tag: "Jina Letu, Lengo Letu",
      title: "Kila Barua ni Ahadi",
      sub: "FAYAMA si jina tu. Kila herufi inawakilisha nguzo kuu ya kazi yetu na ahadi kwa jamii tunazohudumia Afrika.",
      letters: [
        {
          char: "F",
          word: "Food (Chakula)",
          full: "Ujasusi wa Usalama wa Chakula",
          desc: "Tunatumia AI kupanga ramani, kutabiri na kushughulikia ukosefu wa usalama wa chakula, kuanzia ufuatiliaji wa mazao kwa setilaiti hadi ishara za tahadhari za mapema zinazosaidia kugeuza data kuwa maamuzi ya wakati.",
        },
        {
          char: "A",
          word: "Agriculture (Kilimo)",
          full: "Ubadilishaji wa Kilimo",
          desc: "Tunaendeleza zana za ushauri wa kilimo kwa AI, mbinu rafiki kwa hali ya hewa na upatikanaji wa masoko kwa wakulima wadogo, tukiunganisha maarifa ya jadi na sayansi.",
        },
        {
          char: "Y",
          word: "Yield (Mavuno)",
          full: "Uboreshaji wa Mavuno na Uchambuzi",
          desc: "Mifano ya utabiri na picha za satelaiti huongeza mavuno kwa mapendekezo ya kiwango cha shamba, kuzalisha zaidi kwa kutumia kidogo.",
        },
        {
          char: "A",
          word: "Access (Ufikiaji)",
          full: "Upatikanaji na Usawa",
          desc: "Usalama wa kweli wa chakula unahitaji upatikanaji sawa wa rasilimali, masoko na fedha. Tunabuni suluhisho jumuishi kwa wanawake na vijana.",
        },
        {
          char: "M",
          word: "Mapping (Ramani)",
          full: "Ramani ya Umaskini na Umasikini",
          desc: "Kwa AI ya kijiografia na data za setilaiti, tunajenga ramani za umaskini na udhaifu zenye azimio la juu ili kusaidia serikali, NGO na wawekezaji kulenga hatua zao vizuri zaidi.",
        },
        {
          char: "A",
          word: "Action (Hatua)",
          full: "Ujasusi Unaoweza Kufanyiwa Kazi",
          desc: "Data bila hatua haina maana. FAYAMA.AI inabadilisha matokeo magumu kuwa dashibodi wazi, muhtasari wa sera na zana za nyanjani.",
        },
      ],
    },
    solutions: {
      tag: "Tunachojenga",
      title: "Nguzo Nne za Suluhisho",
      sub: "FAYAMA.AI inafanya kazi katika nyanja nne zilizounganishwa ambazo huimarishana ili kuunda mfumo kamili wa chakula na kilimo Afrika.",
      pillars: [
        {
          icon: "sprout",
          title: "Ujasusi wa Usalama wa Chakula",
          desc: "Mifumo ya tahadhari ya mapema ya AI, uchambuzi wa kikapu cha chakula, ramani ya lishe na urari wa chakula wa kitaifa.",
        },
        {
          icon: "mapPinned",
          title: "Injini ya Kulenga Umaskini",
          desc: "Fahirisi za udhaifu, vipimo vya ML na utambuzi wa walengwa katika wakati halisi kwa programu za hifadhi ya jamii.",
        },
        {
          icon: "bot",
          title: "Ushauri wa Kilimo wa AI",
          desc: "Utambuzi wa magonjwa ya mazao kwa smartphone, kalenda za kilimo zinazoendana na hali ya hewa, na ramani ya kidijitali ya udongo kwa lugha za asili.",
        },
        {
          icon: "lineChart",
          title: "Jukwaa la Maarifa ya Soko",
          desc: "Utabiri wa bei, uchambuzi wa mnyororo wa thamani, ulinganishaji wa wanunuzi na wauzaji na ugunduzi wa fursa za kuuza nje.",
        },
        {
          icon: "waves",
          title: "Kuainisha Mafuriko na Hatari za Tabianchi",
          desc: "Ugunduzi wa mafuriko kwa satelaiti katika wakati halisi, ramani za maeneo hatarishi na tahadhari za masaa 72 kwa serikali na mashirika ya kibinadamu Afrika Magharibi.",
        },
        {
          icon: "leaf",
          title: "Mikopo ya Kaboni kwa Wakulima",
          desc: "Uhasibu wa kaboni kwa AI kwa wakulima wadogo: kupima usekwestraji, kuzalisha mikopo iliyothibitishwa na kuunganisha vyama vya ushirika na fedha za hali ya hewa.",
        },
        {
          icon: "bookOpen",
          title: "AI + Maarifa ya Jadi ya Afrika",
          desc: "Tunabadilisha kwa kidijitali karne nyingi za hekima ya kilimo cha jadi ya wahenga, na kuzijumuisha katika mifano yetu ili kujenga AI inayoelewa ardhi ya Afrika kweli kweli.",
        },
      ],
    },
    impact: {
      tag: "Malengo Yetu",
      title: "Kiwango cha Athari Tunachojenga",
      sub: "Malengo yetu ya miaka 5 ifikapo 2030, yakiwa Senegal na kuenea Afrika Magharibi na bara zima.",
      counters: [
        { num: "150,000", label: "Wakulima wanaoungwa mkono", icon: "users" },
        { num: "800,000 ha", label: "Hekta zinazofuatiliwa", icon: "mapPinned" },
        { num: "25,000 t", label: "Hasara za mazao zilizozuiwa", icon: "sprout" },
        { num: "500+", label: "Vyama vya ushirika mbia", icon: "handshake" },
      ],
    },
    showcase: {
      titleA: "Afrika",
      titleB: "Kwenye Lengo",
      hint: "Sogeza ili kupanua",
      date: "Ufuatiliaji wa kiwango cha satelaiti",
      heading: "Kutoka angani hadi shambani, katika safu moja ya ujasusi",
      body: "FAYAMA.AI inaunganisha picha za satelaiti, tafiti za nyanjani na ishara za soko kuwa ramani moja hai ya mifumo ya chakula Afrika, inayosasishwa mara kwa mara.",
    },
    tech: {
      tag: "Teknolojia",
      title: "Jinsi FAYAMA.AI Inavyofanya Kazi",
      sub: "AI ya kisasa katika makutano ya usalama wa chakula, kupunguza umaskini na ubadilishaji wa kilimo, inayomilikiwa ndani, Afrika kwanza.",
      features: [
        "Picha za satelaiti na AI ya kijiografia kwa ufuatiliaji wa wakati halisi wa mashamba",
        "Mifano ya kulenga umaskini ya ML iliyofundishwa kwa data ya kaya za Afrika",
        "Maono ya kompyuta kwenye smartphone kwa utambuzi wa magonjwa ya mazao shambani",
        "Mitazamo ya usalama wa chakula ya siku 90 inayotegemea utabiri",
        "Muundo wa kwanza wa offline kwa mazingira ya vijijini yenye muunganisho mdogo",
        "Ushauri wa SMS na sauti kwa lugha za kienyeji",
      ],
      pipelineLabel: "Mchakato wa Data wa FAYAMA.AI",
      pipeline: [
        {
          n: "01",
          name: "Kuingiza Data",
          desc: "Satelaiti, tafiti, hali ya hewa, bei za soko, sensa",
        },
        {
          n: "02",
          name: "Uchambuzi wa AI",
          desc: "Mifano ya ML, maono ya kompyuta, NLP, uchambuzi wa kijiografia",
        },
        {
          n: "03",
          name: "Safu ya Ujasusi",
          desc: "Alama za udhaifu, utabiri wa mavuno, ishara za soko",
        },
        {
          n: "04",
          name: "Matokeo Yanayoweza Kufanyiwa Kazi",
          desc: "Dashibodi, muhtasari wa sera, ushauri wa SMS, zana za nyanjani",
        },
        {
          n: "05",
          name: "Kupima Athari",
          desc: "Viashiria vilivyothibitishwa, mavuno yaliyopatikana, rasilimali zilizolengwa",
        },
      ],
    },
    serve: {
      tag: "Wadau",
      title: "Ambao Tunawahudumia",
      sub: "FAYAMA.AI imeundwa kwa ajili ya mfumo mpana uliounganishwa na lengo moja: Afrika yenye usalama wa chakula na ufanisi.",
      cards: [
        {
          icon: "sprout",
          title: "Wakulima Wadogo",
          desc: "Wakulima wadogo ndio walengwa wa mwisho: zana zetu zimeundwa kuwapa ushauri, upatikanaji wa soko na mapendekezo rafiki kwa hali ya hewa kwa lugha yao.",
        },
        {
          icon: "landmark",
          title: "Serikali na Wizara",
          desc: "Serikali za kitaifa zinazounda sera za usalama wa chakula na hifadhi ya jamii kulingana na data halisi.",
        },
        {
          icon: "globe",
          title: "Mashirika ya Maendeleo",
          desc: "Mashirika ya kimataifa na mashirika ya UN yakilenga hatua kwa walio hatarini zaidi kwa usahihi.",
        },
        {
          icon: "trendingUp",
          title: "Wawekezaji wa Athari",
          desc: "Wawekezaji wanaolenga athari wanaotafuta maarifa ya soko yanayotegemea data na fursa nchini Afrika.",
        },
        {
          icon: "graduationCap",
          title: "Taasisi za Utafiti",
          desc: "Vyuo vikuu na taasisi za utafiti zinazoendeleza sayansi ya kilimo na mifumo ya chakula Afrika.",
        },
        {
          icon: "users",
          title: "Ushirika na Biashara ya Kilimo",
          desc: "Ushirika na biashara za kilimo zinazotafuta maarifa ya ugavi, data bora na muunganisho wa soko.",
        },
      ],
    },
    coverage: {
      tag: "Lengo la Kijiografia",
      title: "Tuko Senegal. Eneo la maslahi: Sahel.",
      body: "Tukiwa Dakar, FAYAMA.AI inabuni suluhisho kutoka hali halisi za Afrika (mtandao hafifu, wakulima wadogo kuwa wengi, uhaba wa data). Eneo letu la maslahi kwa sasa ni Sahel.",
      countries: [{ flag: "SN", name: "Senegal" }],
    },
    team: {
      tag: "Timu Yetu",
      title: "Timu ya waanzilishi",
      sub: "Timu ndogo ya waanzilishi katika awamu ya majaribio. Nafasi wazi zitaorodheshwa hapa kadri zinavyojazwa.",
      members: [
        {
          initials: "AH",
          name: "Aboubacar HEMA",
          role: "Mwanzilishi · Maono na Mkakati",
          desc: "Anaongoza maono ya bidhaa na ushirikiano wa FAYAMA.AI katika awamu yake ya majaribio.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "+",
          name: "Tunaajiri",
          role: "Nafasi wazi",
          desc: "Wataalamu wa uhandisi, kilimo, sayansi ya data na ushirikiano wanakaribishwa. Wasiliana nasi kushiriki.",
          gradient: "from-gold to-gold-400",
        },
      ],
    },
    partners: {
      label: "Washirika wa Mfumo na Marejeleo",
      list: [
        "MEST Africa",
        "Mercy Corps Ventures",
        "World Food Prize",
        "FAO Senegal",
        "AgFunder",
        "UCAD Dakar",
        "CGIAR",
        "Omdena",
      ],
    },
    insights: {
      tag: "Utafiti na Maarifa",
      title: "Kutoka Maabara ya FAYAMA.AI",
      sub: "Uongozi wa mawazo, ripoti za nyanjani na utafiti wa AI katika makutano ya kilimo na usalama wa chakula barani Afrika.",
      posts: [
        {
          cat: "Usalama wa Chakula",
          title:
            "Utabiri wa Mapema wa AI: Kutabiri Migogoro ya Chakula Siku 90 Kabla ya Kutokea",
          desc: "Injini yetu ya utabiri inachanganya data ya tabianchi, mifano ya mazao na uigizaji wa soko ili kuzipa serikali nafasi muhimu ya kuchukua hatua.",
          date: "Mei 2026 · Dakika 8 kusoma",
          img: IMG.field,
          featured: true,
        },
        {
          cat: "Kulenga Umaskini",
          title: "Zaidi ya Vipimo vya Njia za Kati: ML kwa Hifadhi ya Jamii",
          desc: "Jinsi mifano ya ML iliyofundishwa kwa tafiti za kaya inavyofanya vizuri kuliko njia za jadi kwa 40%.",
          date: "Aprili 2026 · Dakika 6 kusoma",
          img: IMG.satellite,
        },
        {
          cat: "Msaada wa AI",
          title: "Utambuzi wa Magonjwa ya Mazao kwa Smartphone: Matokeo Nyanjani",
          desc: "Uwezo wa kompyuta kuona unafikia usahihi wa 87% katika utambuzi wa magonjwa ya mahindi kusini mwa Senegal.",
          date: "Machi 2026 · Dakika 5 kusoma",
          img: IMG.phone,
        },
      ],
    },
    contact: {
      tag: "Wasiliana Nasi",
      title: "Shirikiana na FAYAMA.AI",
      body: "Ikiwa wewe ni serikali, shirika la maendeleo, mwekezaji, ushirika au mtafiti, tungependa kusikia kutoka kwako. Tusaidiane kujenga Afrika isiyo na njaa.",
      info: [
        { label: "Makao Makuu", value: "Dakar, Senegal" },
        { label: "Barua Pepe", value: "contact@fayama.ai" },
        { label: "Tovuti", value: "fayama.ai" },
      ],
      fname: "Jina la Kwanza",
      lname: "Jina la Mwisho",
      email: "Barua Pepe",
      org: "Shirika",
      role: "Mimi ni",
      roles: [
        "Serikali / Wizara",
        "Shirika la Maendeleo / ONG",
        "Mwekezaji wa Athari",
        "Taasisi ya Utafiti",
        "Ushirika wa Wakulima",
        "Waandishi wa Habari",
        "Mengineyo",
      ],
      message: "Ujumbe",
      send: "Tuma Ujumbe",
      success:
        "Kufungua barua pepe yako ili kutuma. Asante. Tutawasiliana nawe.",
    },
    footer: {
      tagline: "Ujasusi kwa Afrika Isiyo na Njaa",
      rights: "© 2026 FAYAMA.AI",
      location: "🇸🇳 Dakar, Senegal",
    },
  },
};
