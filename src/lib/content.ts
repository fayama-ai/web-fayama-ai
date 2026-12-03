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
  field: "/images/insight_food_security.png",
  satellite: "/images/insight_poverty_targeting.png",
  phone: "/images/insight_crop_disease.png",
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
      tag: "Dakar, Senegal - International startup",
      titleLines: ["FAYAMA.AI", "Intelligence", "for a food-secure Africa"],
      sub: "AI-powered food security, precision agriculture and poverty-targeting systems, built in Africa, for Africa, scaling globally from Senegal.",
      cta1: "Explore solutions",
      cta2: "Request a demo",
      stats: [
        { num: "600M+", label: "Smallholder farmers" },
        { num: "282M", label: "Food insecure" },
        { num: "60%", label: "Arable land" },
        { num: "$1T+", label: "Market 2030" },
      ],
      globeCaption: "Live coverage · West Africa & beyond",
    },
    problem: {
      tag: "The challenge",
      title: "Africa feeds the world, yet goes hungry",
      body: "Africa holds 60% of the world's uncultivated arable land, yet 282 million people remain food insecure. The gap is not a shortage of land or people; it is a shortage of intelligent systems. That is the gap FAYAMA.AI closes.",
      cards: [
        {
          num: "282M",
          label:
            "People food insecure across Africa. One in five goes to bed hungry tonight.",
        },
        {
          num: "60%",
          label:
            "Of the world's uncultivated arable land sits in Africa, underutilized.",
        },
        {
          num: "4%",
          label:
            "Of African venture capital reaches agritech, despite farming being 30-40% of GDP.",
        },
        {
          num: "$4.7B",
          label:
            "Projected AI-agriculture market in Africa by 2028. FAYAMA.AI is built for it.",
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
          desc: "We harness AI to map, predict and address food insecurity across African communities, from real-time crop monitoring to early famine warnings that turn data into life-saving decisions.",
        },
        {
          char: "A",
          word: "Agriculture",
          full: "Agriculture transformation",
          desc: "We empower smallholder farmers with AI-driven agronomic advisory, climate-smart practices, precision inputs and market access, bridging traditional knowledge with cutting-edge science.",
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
          desc: "Using geospatial AI and satellite data we build high-resolution poverty maps, enabling governments, NGOs and investors to target interventions with surgical precision.",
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
      story: "Behind every number is a local reality. Our system translates data into tangible outcomes: a bag of fertilizer saved from unseasonal rain, a cooperative securing better financing, or a community anticipating a dry spell before it strikes.",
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
          desc: "Lives improved, yields gained, resources targeted",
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
          desc: "600M+ farmers receiving AI advisory, market access and climate-smart recommendations in their own language.",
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
      title: "Built in Senegal. Scaling Across Africa.",
      body: "Headquartered in Dakar, FAYAMA.AI designs solutions from the ground up for African realities (low connectivity, smallholder dominance, data scarcity) and is scaling continent-wide.",
      countries: [
        { flag: "SN", name: "Senegal" },
        { flag: "BF", name: "Burkina Faso" },
      ],
    },
    team: {
      tag: "The Team",
      title: "Built by Africa, for Africa",
      sub: "A multidisciplinary team combining deep African agricultural expertise with world-class AI and data-science capabilities.",
      members: [
        {
          initials: "CEO",
          name: "Founder & CEO",
          role: "Vision & Strategy",
          desc: "Visionary behind FAYAMA.AI, combining deep expertise in African food systems, AI strategy and development economics.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "CTO",
          name: "Chief Technology Officer",
          role: "AI & Engineering Lead",
          desc: "Leading FAYAMA's AI models, satellite pipelines and offline-first field tools for low-connectivity rural Africa.",
          gradient: "from-gold to-gold-400",
        },
        {
          initials: "DA",
          name: "Director of Agriculture",
          role: "Agronomy & Field Science",
          desc: "Ensuring recommendations are grounded in West African cropping systems, soil science and climate realities.",
          gradient: "from-[#6D4C41] to-[#8D6E63]",
        },
        {
          initials: "DP",
          name: "Director of Partnerships",
          role: "Government & NGO Relations",
          desc: "Building partnerships with African governments, UN agencies and development banks to deploy at scale.",
          gradient: "from-[#1565C0] to-[#1976D2]",
        },
        {
          initials: "DS",
          name: "Head of Data Science",
          role: "ML & Geospatial Intelligence",
          desc: "Building the poverty-targeting engine, vulnerability mapping and food-security forecasting systems.",
          gradient: "from-[#4A148C] to-[#6A1B9A]",
        },
        {
          initials: "FO",
          name: "Field Operations Lead",
          role: "Senegal & West Africa",
          desc: "Managing on-the-ground deployment, farmer onboarding and last-mile delivery of AI advisory.",
          gradient: "from-[#00695C] to-[#00897B]",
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
            img: "/images/insight_food_security.png",
          },
          {
            title: "Actions, Not Promises",
            desc: "We measure our success not by the volume of data processed, but by the number of fertilizer bags saved and lives improved.",
            img: "/images/insight_crop_disease.png",
          },
          {
            title: "By and For Locals",
            desc: "All our solutions are owned by the local ecosystem. We value national languages and traditional agricultural knowledge.",
            img: "/images/fayama_hero_experts.png",
          }
        ]
      },
      hq: {
        tag: "Our Headquarters",
        title: "Dakar, Sénégal 🇸🇳",
        body: "Based in the heart of West Africa, our Dakar headquarters is the nerve center of all FAYAMA.AI operations. We maintain regional stations in Kaolack, Saint-Louis, Tambacounda, and Ziguinchor for field-level deployment.",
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
      tag: "Dakar, Sénégal - Startup internationale",
      titleLines: ["FAYAMA.AI", "L'intelligence", "pour l'agriculture"],
      sub: "Nous concevons des modèles d'IA depuis Dakar pour l'agriculture et le ciblage de la pauvreté. Nos systèmes sont pensés d'abord pour les réalités du terrain africain.",
      cta1: "Découvrir nos solutions",
      cta2: "Demander une démo",
      stats: [
        { num: "600M+", label: "Petits agriculteurs" },
        { num: "282M", label: "Insécurité alimentaire" },
        { num: "60%", label: "Terres arables" },
        { num: "1 000 Md$", label: "Marché 2030" },
      ],
      globeCaption: "Couverture en temps réel · Afrique de l'Ouest et au-delà",
    },
    problem: {
      tag: "Le défi",
      title: "Anticiper pour mieux produire",
      body: "Le problème vient en grande partie du manque de données fiables au bon moment. Nous utilisons l'intelligence artificielle pour combler ce déficit d'information, anticiper les crises et aider les agriculteurs à mieux produire.",
      cards: [
        {
          num: "282M",
          label:
            "Personnes en insécurité alimentaire en Afrique. Une sur cinq se couche affamée ce soir.",
        },
        {
          num: "60%",
          label:
            "Des terres arables non cultivées du monde se trouvent en Afrique, sous-exploitées.",
        },
        {
          num: "4%",
          label:
            "Du capital-risque africain atteint l'agritech, alors que l'agriculture fait 30-40 % du PIB.",
        },
        {
          num: "4,7 Md$",
          label:
            "Marché de l'IA agricole projeté en Afrique d'ici 2028. FAYAMA.AI est né pour ce moment.",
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
          desc: "Nous mobilisons l'IA pour cartographier, prédire et combattre l'insécurité alimentaire, du suivi des cultures en temps réel aux alertes précoces qui transforment la donnée en décisions vitales.",
        },
        {
          char: "A",
          word: "Agriculture",
          full: "Transformation Agricole",
          desc: "Nous outillons les petits agriculteurs avec des conseils agronomiques pilotés par l'IA, des pratiques climato-intelligentes et un accès aux marchés, un pont entre savoirs traditionnels et science de pointe.",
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
          desc: "Grâce à l'IA géospatiale et aux données satellite, nous bâtissons des cartes de pauvreté à haute résolution pour cibler les interventions avec une précision chirurgicale.",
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
      story: "Nos données ne sont pas que des lignes de code. Elles se traduisent par un sac d'engrais sauvé de la pluie, une communauté qui anticipe une sécheresse, et des coopératives mieux financées.",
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
          desc: "Vies améliorées, rendements gagnés, ressources ciblées",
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
          desc: "600M+ d'agriculteurs recevant conseils par IA, accès aux marchés et recommandations climato-intelligentes dans leur langue.",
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
      title: "Conçu au Sénégal. Déployé en Afrique.",
      body: "Basé à Dakar, FAYAMA.AI conçoit ses solutions à partir des réalités africaines (faible connectivité, prédominance des petits exploitants, rareté des données) et se déploie à l'échelle du continent.",
      countries: [
        { flag: "SN", name: "Sénégal" },
        { flag: "BF", name: "Burkina Faso" },
      ],
    },
    team: {
      tag: "L'équipe",
      title: "Notre organisation clé",
      sub: "Une approche pluridisciplinaire alliant une expertise agricole africaine profonde à des compétences de classe mondiale en IA.",
      members: [
        {
          initials: "CEO",
          name: "Fondateur & CEO",
          role: "Vision & Stratégie",
          desc: "Visionnaire de FAYAMA.AI, alliant expertise des systèmes alimentaires africains, stratégie IA et économie du développement.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "CTO",
          name: "Direction Technique",
          role: "IA & Ingénierie",
          desc: "Pilote les modèles d'IA, les pipelines satellite et les outils offline-first de FAYAMA pour les zones rurales peu connectées.",
          gradient: "from-gold to-gold-400",
        },
        {
          initials: "AGR",
          name: "Direction Agricole",
          role: "Agronomie & Science de Terrain",
          desc: "Garantit que les recommandations s'enracinent dans les systèmes culturaux ouest-africains, la science des sols et le climat.",
          gradient: "from-[#6D4C41] to-[#8D6E63]",
        },
        {
          initials: "PRT",
          name: "Partenariats",
          role: "Relations Gouvernements & ONG",
          desc: "Construit des partenariats avec États africains, agences de l'ONU et banques de développement pour un déploiement à grande échelle.",
          gradient: "from-[#1565C0] to-[#1976D2]",
        },
        {
          initials: "DAT",
          name: "Data Science",
          role: "ML & Intelligence Géospatiale",
          desc: "Bâtit le moteur de ciblage de la pauvreté, la cartographie de vulnérabilité et les systèmes de prévision alimentaire.",
          gradient: "from-[#4A148C] to-[#6A1B9A]",
        },
        {
          initials: "OPS",
          name: "Opérations Terrain",
          role: "Sénégal & Afrique de l'Ouest",
          desc: "Gère le déploiement sur le terrain, l'intégration des agriculteurs et la livraison du dernier kilomètre du conseil par IA.",
          gradient: "from-[#00695C] to-[#00897B]",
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
            img: "/images/insight_food_security.png",
          },
          {
            title: "Des actes, pas des promesses",
            desc: "Nous mesurons notre succès non pas au volume de données traitées, mais au nombre de sacs d'engrais sauvés et de vies améliorées.",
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
        body: "Basé au cœur de l'Afrique de l'Ouest, notre siège à Dakar est le centre névralgique de toutes les opérations de FAYAMA.AI. Nous disposons de stations régionales à Kaolack, Saint-Louis, Tambacounda et Ziguinchor pour un déploiement au plus près du terrain.",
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
      tag: "Ndakaaru, Senegaal - Startup bu Àdduna yëp",
      titleLines: ["FAYAMA.AI", "Kàttan", "ngir dund gu wóor ci Afrik"],
      sub: "Sistem yi and ak IA ngir karangug dund, bay gu bees ak cibla ñak, ñu ko liggéey ci Afrik, ngir Afrik, di wër àdduna yëp jóge Senegaal.",
      cta1: "Gis Safara yi",
      cta2: "Sàaku Demo",
      stats: [
        { num: "600M+", label: "Baykat yu Ndaw yi" },
        { num: "282M", label: "Ñu Ñak Karangug Dund" },
        { num: "60%", label: "Suuf yu jafandu" },
        { num: "1 000 Md$", label: "Jafe-jafe 2030" },
      ],
      globeCaption: "Suivi ci jamono ji · Afrik bu Sowwu ak fu sori",
    },
    problem: {
      tag: "Jafe-jafe bi",
      title: "Afrik day dundal àdduna ji, te tey mungi xiif",
      body: "Afrik am na 60% ci suuf yu jafandu te bayuñu ko ci àdduna ji, te 282 miliyoŋi nit ñungi ci ñak karangug dund. Jafe-jafe bi du ñak suuf walla nit; ñak sistem yu am xel la. Loolu la FAYAMA.AI di safara.",
      cards: [
        {
          num: "282M",
          label:
            "Nit ñu ñak dund gu wóor ci Afrik. Benn ci juróom dafay tëdd ak xiif tey.",
        },
        {
          num: "60%",
          label:
            "Ci suuf yu jafandu te bayuñu ko ci àdduna ji mungi ci Afrik, underutilized.",
        },
        {
          num: "4%",
          label:
            "Ci alal yi ñuy jox agritech ci Afrik, fekk bay gi mungi def 30-40% ci PIB.",
        },
        {
          num: "4,7 Md$",
          label:
            "Jafe-jafe IA ci mbay gu ñu yaakar ci Afrik d'ici 2028. FAYAMA.AI juddu na ngir loolu.",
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
          desc: "Dañuy jëfandikoo IA ngir xam, wone ak xeex ñak karangug dund ci gox yi ci Afrik, du suivi des cultures en temps réel ba ci joxe xibaar laata xiif di jot.",
        },
        {
          char: "A",
          word: "Agriculture (Mbay)",
          full: "Sopp mbay mi",
          desc: "Dañuy dimbali baykat yu ndaw yi ak xibaar yi and ak IA ngir mbay gu and ak jawwu ji, alal gox yi ak jokkoo ak ja mi.",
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
          desc: "Ak satellite ak IA géospatiale, dañuy def nataalu ñak bu mucc ayub ngir nguur yi ak ONG yi mën a dimbali ñi ko gën a yelloo.",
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
          desc: "Dund yi bees, meññent yokk, cibla alal yi",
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
          desc: "600M+ baykat yu and ak ndigal IA, ja mi ak bay gu baax ci sen lammeñ.",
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
      title: "Liggéey Ndakaaru, Senegaal. Di wër Afrik.",
      body: "Headquartered in Dakar, FAYAMA.AI conçoit ses solutions à partir des réalités africaines (faible connectivité, prédominance des petits exploitants, rareté des données) et se déploie à l'échelle du continent.",
      countries: [
        { flag: "🇸🇳", name: "Senegaal" },
        { flag: "🇲🇱", name: "Mali" },
        { flag: "🇧🇫", name: "Burkina Faso" },
        { flag: "🇬🇳", name: "Guinée" },
        { flag: "🇬🇭", name: "Ghana" },
        { flag: "🇷🇼", name: "Rwanda" },
        { flag: "🇰🇪", name: "Kenya" },
        { flag: "🇳🇬", name: "Nigeria" },
        { flag: "🇪🇹", name: "Ethiopie" },
      ],
    },
    team: {
      tag: "Équipe bi",
      title: "Liggéey ci Afrik, ngir Afrik",
      sub: "Équipe pluridisciplinaire and ak agronomes yu Afrik ak data scientists yu am xel.",
      members: [
        {
          initials: "CEO",
          name: "Njiit & CEO",
          role: "Gis-gis ak Xalaat",
          desc: "Visionnaire bu FAYAMA.AI, and ak xam-xam dund, stratégie IA ak développement économique.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "CTO",
          name: "CTO",
          role: "IA & Engineering Lead",
          desc: "Jiitu modèles IA, satellite ak outils offline-first ngir rural yi ci Afrik.",
          gradient: "from-gold to-gold-400",
        },
        {
          initials: "DA",
          name: "Directeur de l'Agriculture",
          role: "Agronomie & Field Science",
          desc: "Diy def ndigal yi and ak mbay gu Afrik, suuf yi ak jawwu ji.",
          gradient: "from-[#6D4C41] to-[#8D6E63]",
        },
        {
          initials: "DP",
          name: "Directeur des Partenariats",
          role: "Government & NGO Relations",
          desc: "Diy liggéey ak nguur yi, UN ak banques de développement ngir yaatal.",
          gradient: "from-[#1565C0] to-[#1976D2]",
        },
        {
          initials: "DS",
          name: "Head of Data Science",
          role: "ML & Geospatial Intelligence",
          desc: "Diy liggéey engine cibla ñak, vulnérabilité mapping ak prévisions dund.",
          gradient: "from-[#4A148C] to-[#6A1B9A]",
        },
        {
          initials: "FO",
          name: "Field Operations Lead",
          role: "Senegal & West Africa",
          desc: "Gestionnaire deploy gox mi, baykat onboarding ak livraison dernier kilomètre.",
          gradient: "from-[#00695C] to-[#00897B]",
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
      tag: "Dakar, Senegal - Startup Internacional",
      titleLines: ["FAYAMA.AI", "Inteligencia", "para una África sin Hambre"],
      sub: "Sistemas de seguridad alimentaria, agricultura de precisión y focalización de la pobreza impulsados por IA, diseñados en África, para África, a escala global desde Senegal.",
      cta1: "Explorar Soluciones",
      cta2: "Solicitar Demo",
      stats: [
        { num: "600M+", label: "Pequeños Agricultores" },
        { num: "282M", label: "Inseguridad Alimentaria" },
        { num: "60%", label: "Tierra Arable" },
        { num: "$1T+", label: "Mercado 2030" },
      ],
      globeCaption: "Cobertura en vivo · África Occidental y más allá",
    },
    problem: {
      tag: "El Desafío",
      title: "África Alimenta al Mundo, Pero Aún Padece Hambre",
      body: "África posee el 60% de las tierras arables no cultivadas del mundo, sin embargo, 282 millones de personas sufren inseguridad alimentaria. La brecha no es la falta de tierra o de personas; es la falta de sistemas inteligentes. Esa es la brecha que FAYAMA.AI cierra.",
      cards: [
        {
          num: "282M",
          label:
            "Personas en inseguridad alimentaria en África. Una de cada cinco se acuesta con hambre esta noche.",
        },
        {
          num: "60%",
          label:
            "De las tierras arables no cultivadas del mundo están en África, subutilizadas.",
        },
        {
          num: "4%",
          label:
            "Del capital de riesgo africano llega a la agrotecnología, a pesar de que la agricultura representa el 30-40% del PIB.",
        },
        {
          num: "$4.7B",
          label:
            "Mercado proyectado de IA agrícola en África para 2028. FAYAMA.AI está diseñado para este momento.",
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
          desc: "Aprovechamos la IA para mapear, predecir y abordar la inseguridad alimentaria en las comunidades africanas, desde el monitoreo de cultivos en tiempo real hasta alertas tempranas de hambrunas.",
        },
        {
          char: "A",
          word: "Agriculture (Agricultura)",
          full: "Transformación Agrícola",
          desc: "Empoderamos a los pequeños agricultores con asesoramiento agronómico basado en IA, prácticas agrícolas climáticamente inteligentes, insumos de precisión y acceso al mercado.",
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
          desc: "Utilizando IA geoespacial y datos satelitales, construimos mapas de pobreza de alta resolución, permitiendo a gobiernos y ONG dirigir intervenciones con precisión quirúrgica.",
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
          desc: "Vidas mejoradas, rendimientos aumentados, recursos optimizados",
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
          desc: "Más de 600M de agricultores que reciben asesoramiento por IA, acceso al mercado y recomendaciones inteligentes en su propio idioma.",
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
      title: "Creado en Senegal. Escalando en África.",
      body: "Con sede en Dakar, FAYAMA.AI diseña soluciones desde el terreno para la realidad africana (baja conectividad, predominio de pequeños agricultores, escasez de datos) y se expande en todo el continente.",
      countries: [
        { flag: "🇸🇳", name: "Senegal" },
        { flag: "🇲🇱", name: "Malí" },
        { flag: "🇧🇫", name: "Burkina Faso" },
        { flag: "🇬🇳", name: "Guinea" },
        { flag: "🇬🇭", name: "Ghana" },
        { flag: "🇷🇼", name: "Ruanda" },
        { flag: "🇰🇪", name: "Kenia" },
        { flag: "🇳🇬", name: "Nigeria" },
        { flag: "🇪🇹", name: "Etiopía" },
      ],
    },
    team: {
      tag: "El Equipo",
      title: "Creado por África, para África",
      sub: "Un equipo multidisciplinario que combina una profunda experiencia agrícola africana con capacidades de IA y ciencia de datos de clase mundial.",
      members: [
        {
          initials: "AH",
          name: "Aboubacar HEMA",
          role: "Fundador y CEO",
          desc: "Visionario detrás de FAYAMA.AI, combinando experiencia en sistemas alimentarios de África, estrategia de IA y economía del desarrollo.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "CTO",
          name: "Director de Tecnología",
          role: "Líder de IA e Ingeniería",
          desc: "Lidera los modelos de IA, procesamiento satelital y herramientas offline-first para áreas rurales con baja conectividad.",
          gradient: "from-gold to-gold-400",
        },
        {
          initials: "DA",
          name: "Director de Agricultura",
          role: "Agronomía y Ciencia de Campo",
          desc: "Asegura que las recomendaciones se adapten a los cultivos de África Occidental, ciencia del suelo y el clima.",
          gradient: "from-[#6D4C41] to-[#8D6E63]",
        },
        {
          initials: "DP",
          name: "Director de Alianzas",
          role: "Relaciones Gubernamentales y ONG",
          desc: "Construye alianzas con gobiernos africanos, agencias de la ONU y bancos de desarrollo para implementar a escala.",
          gradient: "from-[#1565C0] to-[#1976D2]",
        },
        {
          initials: "DS",
          name: "Director de Ciencia de Datos",
          role: "IA y Análisis Geoespacial",
          desc: "Desarrolla el motor de focalización de pobreza, mapeo de vulnerabilidad y sistemas de previsión de seguridad alimentaria.",
          gradient: "from-[#4A148C] to-[#6A1B9A]",
        },
        {
          initials: "FO",
          name: "Líder de Operaciones de Campo",
          role: "Senegal y África Occidental",
          desc: "Gestiona la implementación en el terreno, registro de agricultores y entrega de asesoría de última milla.",
          gradient: "from-[#00695C] to-[#00897B]",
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
      tag: "Dakar, Senegal - Startup Internacional",
      titleLines: ["FAYAMA.AI", "Inteligência", "para uma África Sem Fome"],
      sub: "Sistemas de segurança alimentar, agricultura de precisão e direcionamento de pobreza baseados em IA, criados em África, para África, a nível global a partir do Senegal.",
      cta1: "Explorar Soluções",
      cta2: "Solicitar Demo",
      stats: [
        { num: "600M+", label: "Pequenos Agricultores" },
        { num: "282M", label: "Insegurança Alimentar" },
        { num: "60%", label: "Terra Arável" },
        { num: "$1T+", label: "Mercado 2030" },
      ],
      globeCaption: "Cobertura ao vivo · África Ocidental e além",
    },
    problem: {
      tag: "O Desafio",
      title: "África Alimenta o Mundo, Mas Ainda Padece de Fome",
      body: "África possui 60% das terras aráveis não cultivadas do mundo, mas 282 milhões de pessoas continuam em situação de insegurança alimentar. A lacuna não é falta de terra ou de pessoas; é a falta de sistemas inteligentes. Essa é la lacuna que a FAYAMA.AI preenche.",
      cards: [
        {
          num: "282M",
          label:
            "Pessoas em insegurança alimentar em África. Uma em cada cinco vai dormir com fome hoje à noite.",
        },
        {
          num: "60%",
          label:
            "Das terras aráveis não cultivadas do mundo estão em África, subaproveitadas.",
        },
        {
          num: "4%",
          label:
            "Do capital de risco africano chega à agrotecnologia, apesar de a agricultura representar 30-40% do PIB.",
        },
        {
          num: "$4.7B",
          label:
            "Mercado projetado de IA agrícola em África até 2028. A FAYAMA.AI foi criada para este momento.",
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
          desc: "Aproveitamos a IA para mapear, prever e combater a insegurança alimentar nas comunidades africanas, do monitoramento em tempo real a alertas precoces.",
        },
        {
          char: "A",
          word: "Agriculture (Agricultura)",
          full: "Transformação Agrícola",
          desc: "Capacitamos os pequenos agricultores com consultoria agronómica baseada em IA, práticas inteligentes para o clima, insumos de precisão e acesso ao mercado.",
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
          desc: "Usando IA geoespacial e dados de satélite, construímos mapas de pobreza de alta resolução para direcionar intervenções com precisão cirúrgica.",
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
          desc: "Vidas melhoradas, rendimentos aumentados, recursos optimizados",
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
          desc: "Mais de 600M de agricultores que recebem consultoria por IA, acesso ao mercado e recomendações climáticas inteligentes no seu próprio idioma.",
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
      title: "Criado no Senegal. Escalando em África.",
      body: "Com sede em Dakar, a FAYAMA.AI desenvolve soluções de raiz para as realidades africanas (baixa conectividade, predomínio de pequenos proprietários, escassez de dados) e está a expandir-se para todo o continente.",
      countries: [
        { flag: "🇸🇳", name: "Senegal" },
        { flag: "🇲🇱", name: "Mali" },
        { flag: "🇧🇫", name: "Burkina Faso" },
        { flag: "🇬🇳", name: "Guiné" },
        { flag: "🇬🇭", name: "Ghana" },
        { flag: "🇷🇼", name: "Ruanda" },
        { flag: "🇰🇪", name: "Quénia" },
        { flag: "🇳🇬", name: "Nigéria" },
        { flag: "🇪🇹", name: "Etiópia" },
      ],
    },
    team: {
      tag: "A Equipa",
      title: "Criado por África, para África",
      sub: "Uma equipa multidisciplinar que combina uma profunda experiência agrícola africana com capacidades de IA e ciência de dados de nível mundial.",
      members: [
        {
          initials: "AH",
          name: "Aboubacar HEMA",
          role: "Fundador e CEO",
          desc: "Visionário por trás da FAYAMA.AI, combinando profunda experiência em sistemas alimentares africanos, estratégia de IA e economia do desenvolvimento.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "CTO",
          name: "Diretor de Tecnologia",
          role: "Líder de IA e Engenharia",
          desc: "Lidera os modelos de IA, processamento satelital e ferramentas offline-first para áreas rurais com baixa conectividade.",
          gradient: "from-gold to-gold-400",
        },
        {
          initials: "DA",
          name: "Diretor de Agricultura",
          role: "Agronomia e Ciências de Campo",
          desc: "Garante que as recomendações sejam adaptadas aos sistemas agrícolas da África Ocidental, ciência do solo e clima.",
          gradient: "from-[#6D4C41] to-[#8D6E63]",
        },
        {
          initials: "DP",
          name: "Diretor de Parcerias",
          role: "Relações Governamentais e ONG",
          desc: "Desenvolve parcerias com governos africanos, agências da ONU e bancos de desenvolvimento para implementar à escala.",
          gradient: "from-[#1565C0] to-[#1976D2]",
        },
        {
          initials: "DS",
          name: "Líder de Ciência de Dados",
          role: "IA e Análise Geoespacial",
          desc: "Desenvolve o motor de direcionamento da pobreza, mapeamento de vulnerabilidade e sistemas de previsão de segurança alimentar.",
          gradient: "from-[#4A148C] to-[#6A1B9A]",
        },
        {
          initials: "FO",
          name: "Líder de Operações de Campo",
          role: "Senegal e África Ocidental",
          desc: "Gere a implementação no terreno, registo de agricultores e entrega de consultoria de última milha.",
          gradient: "from-[#00695C] to-[#00897B]",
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
      tag: "Dakar, Senegal - Kampuni ya Kimataifa",
      titleLines: ["FAYAMA.AI", "Ujasusi", "kwa Afrika Isiyo na Njaa"],
      sub: "Mifumo ya usalama wa chakula, kilimo cha usahihi na kulenga umaskini inayoendeshwa na AI, iliyojengwa Afrika, kwa ajili ya Afrika, ikikua ulimwenguni kote kutoka Senegal.",
      cta1: "Gundua Suluhisho",
      cta2: "Omba Onyesho",
      stats: [
        { num: "600M+", label: "Wakulima Wadogo" },
        { num: "282M", label: "Uhaba wa Chakula" },
        { num: "60%", label: "Ardhi ya Kilimo" },
        { num: "$1T+", label: "Soko la 2030" },
      ],
      globeCaption: "Matangazo ya moja kwa moja · Afrika Magharibi na kwingineko",
    },
    problem: {
      tag: "Changamoto",
      title: "Afrika Inalisha Ulimwengu, Lakini Bado Inakabiliwa na Njaa",
      body: "Afrika inamiliki 60% ya ardhi ya kilimo ambayo haijalimwa duniani, lakini watu milioni 282 bado hawana usalama wa chakula. Tofauti si uhaba wa ardhi au watu; ni uhaba wa mifumo ya ujasusi. Hilo ndilo pengo ambalo FAYAMA.AI inaziba.",
      cards: [
        {
          num: "282M",
          label:
            "Watu wasio na usalama wa chakula kote Afrika. Mmoja kati ya watano analala njaa usiku wa leo.",
        },
        {
          num: "60%",
          label:
            "Ya ardhi ya kilimo ambayo haijalimwa duniani ipo Afrika, ikiwa haitumiki ipasavyo.",
        },
        {
          num: "4%",
          label:
            "Ya mtaji wa uwekezaji wa Afrika hufikia agritech, ingawa kilimo huchangia 30-40% ya Pato la Taifa.",
        },
        {
          num: "$4.7B",
          label:
            "Soko linalotarajiwa la AI katika kilimo Afrika ifikapo 2028. FAYAMA.AI imejengwa kwa ajili ya wakati huu.",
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
          desc: "Tunatumia AI kupanga, kutabiri na kushughulikia uhaba wa chakula katika jamii za Afrika, kuanzia ufuatiliaji wa mazao hadi tahadhari za njaa.",
        },
        {
          char: "A",
          word: "Agriculture (Kilimo)",
          full: "Ubadilishaji wa Kilimo",
          desc: "Tunawawezesha wakulima wadogo kwa ushauri wa kilimo unaoendeshwa na AI, kilimo kinachostahimili tabianchi, pembejeo za usahihi na masoko.",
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
          desc: "Kutumia AI ya kijiografia na data ya satelaiti, tunatengeneza ramani za umaskini za azimio la juu ili kulenga hatua kwa usahihi.",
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
          desc: "Maisha yaliyoboreshwa, mavuno yaliyoongezeka, rasilimali zilizoboreshwa",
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
          desc: "Wakulima 600M+ wanaopokea ushauri wa AI, ufikiaji wa soko na mapendekezo ya kilimo bora kwa lugha yao.",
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
      title: "Imejengwa Senegal. Inapanuka Kote Afrika.",
      body: "Tukiwa na makao makuu Dakar, FAYAMA.AI inabuni suluhisho kuanzia chini kwa ajili ya mazingira halisi ya Afrika (muunganisho mdogo, wakulima wadogo wengi, uhaba wa data) na inapanuka barani kote.",
      countries: [
        { flag: "🇸🇳", name: "Senegal" },
        { flag: "🇲🇱", name: "Mali" },
        { flag: "🇧🇫", name: "Burkina Faso" },
        { flag: "🇬🇳", name: "Guinea" },
        { flag: "🇬🇭", name: "Ghana" },
        { flag: "🇷🇼", name: "Rwanda" },
        { flag: "🇰🇪", name: "Kenya" },
        { flag: "🇳🇬", name: "Nigeria" },
        { flag: "🇪🇹", name: "Ethiopia" },
      ],
    },
    team: {
      tag: "Timu Yetu",
      title: "Imejengwa na Afrika, kwa ajili ya Afrika",
      sub: "Timu ya fani mbalimbali inayounganisha ujuzi wa kina wa kilimo wa Afrika na uwezo wa kiwango cha juu wa AI na sayansi ya data.",
      members: [
        {
          initials: "AH",
          name: "Aboubacar HEMA",
          role: "Mwanzilishi na CEO",
          desc: "Kiongozi wa FAYAMA.AI, akichanganya ujuzi wa mifumo ya chakula ya Afrika, mkakati wa AI na uchumi wa maendeleo.",
          gradient: "from-brand to-brand-500",
        },
        {
          initials: "CTO",
          name: "Mkurugenzi wa Teknolojia",
          role: "Kiongozi wa AI na Uhandisi",
          desc: "Akiongoza mifano ya AI ya FAYAMA, mifumo ya satelaiti na zana za nyanjani kwa maeneo yenye muunganisho mdogo.",
          gradient: "from-gold to-gold-400",
        },
        {
          initials: "DA",
          name: "Mkurugenzi wa Kilimo",
          role: "Sayansi ya Kilimo na Nyanjani",
          desc: "Kuhakikisha mapendekezo yanalingana na mifumo ya kilimo ya Afrika Magharibi, sayansi ya udongo na tabianchi.",
          gradient: "from-[#6D4C41] to-[#8D6E63]",
        },
        {
          initials: "DP",
          name: "Mkurugenzi wa Ushirikiano",
          role: "Uhusiano wa Serikali na ONG",
          desc: "Kujenga ushirikiano na serikali za Afrika, mashirika ya UN na benki za maendeleo ili kuenea kwa kiwango kikubwa.",
          gradient: "from-[#1565C0] to-[#1976D2]",
        },
        {
          initials: "DS",
          name: "Mkuu of Sayansi ya Data",
          role: "ML na Ujasusi wa Kijiografia",
          desc: "Kujenga injini ya kulenga umaskini, ramani ya udhaifu na mifumo ya utabiri wa usalama wa chakula.",
          gradient: "from-[#4A148C] to-[#6A1B9A]",
        },
        {
          initials: "FO",
          name: "Kiongozi wa Uendeshaji Nyanjani",
          role: "Senegal na Afrika Magharibi",
          desc: "Kusimamia upelekaji nyanjani, uandikishaji wa wakulima na uwasilishaji wa ushauri wa AI wa mwisho.",
          gradient: "from-[#00695C] to-[#00897B]",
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
