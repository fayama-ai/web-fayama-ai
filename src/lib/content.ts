// ────────────────────────────────────────────────────────────────────────────
// FAYAMA.AI: structured, fully-typed multilingual content (EN / FR / WO / ES / PT / SW).
// The shape is identical across languages so components stay language-agnostic.
// ────────────────────────────────────────────────────────────────────────────

export type Lang = "en" | "fr" | "wo" | "es" | "pt" | "sw";

export interface Stat {
  num: string;
  label: string;
}
export interface IconCard {
  icon: string; // lucide icon key; see ICONS registry in components
  title: string;
  desc: string;
  example?: string; // exemple d'usage type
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
  url?: string;
}

export interface AboutContent {
  hero: { back: string; tag: string; title1: string; title2: string; body: string };
  story: { title: string; body: string };
  values: { tag: string; title: string; items: { title: string; desc: string; img: string; gradient?: string }[] };
  hq: { tag: string; title: string; body: string; explore: string };
  cta: { title: string; body: string };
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
  };
  problem: { tag: string; title: string; body: string; cards: Stat[] };
  acronym: { tag: string; title: string; sub: string; letters: Letter[] };
  solutions: { tag: string; title: string; sub: string; exampleLabel?: string; pillars: IconCard[] };
  impact: {
    tag: string;
    title: string;
    sub: string;
    story?: string;
    counters: { num: string; label: string; icon: string }[];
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
  insights: { tag: string; title: string; sub: string; read?: string; posts: Post[] };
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
  about?: AboutContent;
}

const IMG = {
  field: "/images/recherche-telephone.webp",
  satellite: "/images/insight_flood_mapping.webp",
  phone: "/images/recherche-parcelles.webp",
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
      titleLines: ["FAYAMA.AI", "Intelligence", "serving the SDGs"],
      sub: "We turn satellite images, weather data and field data into advice, alerts and decisions for African agriculture.",
      cta1: "Explore solutions",
      cta2: "Request a demo",
      stats: [
        { num: "309M", label: "Facing hunger in Africa, 2025 (SOFI 2026)" },
        { num: "20%", label: "Of Africa's population, 2025 (SOFI 2026)" },
        { num: "54.8M", label: "In Crisis or worse, Sahel and West Africa, lean season 2026" },
        { num: "2030", label: "Target date of SDG 2, Zero Hunger" },
      ],
    },
    problem: {
      tag: "The challenge",
      title: "Anticipating food crises",
      body: "The gap is not only a shortage of resources: it is a shortage of timely, local information. FAYAMA.AI works to turn satellite, climate and survey data into early risk signals that organisations can act on before a crisis peaks.",
      cards: [
        { num: "309M", label: "People facing hunger in Africa in 2025 (FAO et al., SOFI 2026)." },
        { num: "20%", label: "Share of Africa's population facing hunger in 2025 (SOFI 2026)." },
        { num: "54.8M", label: "People in Crisis phase or worse in the Sahel, West Africa and Cameroon, June to August 2026 (Cadre Harmonisé). No valid analysis was available for Burkina Faso." },
        { num: "2030", label: "Target date of Sustainable Development Goal 2. Our pilot focuses on commune-level risk signals to support anticipatory action in Senegal." },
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
      sub: "FAYAMA.AI covers the whole chain, from the plot to public and financial decisions. Each solution comes with a typical use case, not a completed project.",
      exampleLabel: "Example:",
      pillars: [
        {
          icon: "userCheck",
          title: "Digital farmer identity",
          desc: "Most smallholder farmers in Africa have no digital footprint. They remain invisible to banks, public programs and aid organizations. With their consent, FAYAMA.AI builds a verified profile for each farmer: GPS-mapped plots, crops and practices, cooperative, history of planted areas and harvests, preferred language. This registry can make access to credit easier, while demand for financing from smallholder farmers far exceeds supply. It complements public registries, such as the digital producer registration launched by ANCAR and the FSRP.",
          example: "A groundnut farmer in Kaffrine has her two plots registered by her cooperative's field agent. Three seasons later, she can show her credit union a record of her planted areas and harvests instead of starting from scratch.",
        },
        {
          icon: "stethoscope",
          title: "Remote agronomic advice",
          desc: "When a farmer notices a problem with their crops, the nearest agronomist may be dozens of kilometers away. With FAYAMA.AI, they send a photo or a voice message. An agronomist reviews the request and replies in the farmer's language; if needed, a technician visits the farm. Photo-based diagnostic tools are being studied, but their accuracy drops outside the laboratory: they will not replace the agronomist.",
          example: "A vegetable grower in the Niayes sees his tomato leaves turning yellow and curling. He sends a photo and a voice message in Wolof; an agronomist replies in Wolof with the treatment and the dose to apply, and a technician visits if the symptoms spread.",
        },
        {
          icon: "calendarDays",
          title: "Seasonal calendars and advice",
          desc: "Before and during the season, FAYAMA.AI sends each farmer advice suited to their area: sowing date based on the actual onset of the rains, choice of varieties, fertilizer doses based on the soil map, weeding and harvest periods.",
          example: "In Kaya, Burkina Faso, the rains arrive three weeks late. Sorghum farmers are advised to wait for a sufficient rainfall before sowing and to choose a short-cycle variety, so they can harvest before the season ends.",
        },
        {
          icon: "satellite",
          title: "Satellite monitoring",
          desc: "We analyze satellite images of farming areas, including Sentinel-2 data, which is free and refreshed about every five days, and CHIRPS rainfall estimates. Our models detect anomalies (water stress, disease, delayed growth), often before they can be seen from the ground. Each area receives a yield estimate before harvest and a risk level. On small plots, these estimates remain imperfect: we validate them in the field before sharing them.",
          example: "In late August, the images show that vegetation in a group of millet fields near Mbacké is growing more slowly than in previous years. The cooperative is alerted, a field agent checks on site, and the yield estimate is only published after this check.",
        },
        {
          icon: "aperture",
          title: "Aerial drone inspection",
          desc: "Satellites give the big picture; the drone, fitted with multispectral cameras, adds detail down to a few centimeters: precise plot maps, patches of poor emergence or poor irrigation, on-site verification and calibration of our models.",
          example: "On a rice scheme in the Senegal River valley, a drone flight spots the plots where water is poorly distributed and those where weeds are spreading. The scheme manager knows where to send the teams.",
        },
        {
          icon: "mic",
          title: "Voice assistant in national languages",
          desc: "Many farmers read neither French nor English. The FAYAMA.AI voice assistant answers by phone in Wolof, Pulaar, Mooré or Dioula: rainfall forecast, market prices, reminders of seasonal advice. Questions it cannot handle are passed on to an agronomist.",
          example: "A maize farmer in Koudougou calls a short number and asks in Mooré whether he should apply his fertilizer this week. The assistant tells him that heavy rain is forecast in two days and advises him to wait, so the fertilizer is not washed away.",
        },
        {
          icon: "droplets",
          title: "Water and irrigation",
          desc: "Satellite images make it possible to estimate the water actually used by crops, plot by plot. FAYAMA.AI uses them to recommend irrigation schedules and spot plots that receive too much or too little water.",
          example: "On an irrigation scheme in the Senegal River valley, the water-use map shows that plots at the end of the canal are short of water while others are flooded. The manager reorganizes the irrigation rotation, and farmers spend less fuel on pumping.",
        },
        {
          icon: "pawPrint",
          title: "Livestock and pastoralism",
          desc: "Livestock supports a large share of families in the Sahel. FAYAMA.AI monitors rangelands and ponds by satellite and tells herders, by voice message, where grass and water are still available.",
          example: "At the end of the dry season, a herder in the Ferlo receives the list of rangelands that still have grass within 50 km. He avoids taking his herd to an area already grazed out, and keeps away from fields still under crops.",
        },
        {
          icon: "bookOpen",
          title: "AI and traditional knowledge",
          desc: "For generations, farmers have watched signs that data does not always capture: the flowering of certain trees, insect behavior, soil color. We collect this knowledge with communities, compare it with measurements and build the signals that hold up into our advice.",
          example: "In the Kolda region, experienced farmers predict the start of the rains from the flowering of certain trees. We compare these observations with several years of rainfall records; if the signal holds up, it is added to the sowing calendars for the area.",
        },
        {
          icon: "activity",
          title: "Impact evaluations",
          desc: "Measure the real effect of an agricultural or food program by comparing its beneficiaries with a comparison group, to learn what works and where to redirect resources.",
          example: "An improved-seed program wants to know whether yields really increased. Over two seasons, we compare participating farmers with similar farmers who did not receive the seeds.",
        },
        {
          icon: "network",
          title: "Macro-simulations",
          desc: "Test country or regional scenarios, such as lower rainfall or higher input prices, to anticipate their effects on production and prices.",
          example: "If seasonal rainfall in the groundnut basin is 20% below normal, how many tonnes of groundnuts and millet would be missing, and which districts would be hit first?",
        },
        {
          icon: "microscope",
          title: "Micro-simulations",
          desc: "Identify, at household and cooperative level, those most affected by a given scenario, to target aid and credit.",
          example: "If fertilizer prices rise by 30%, which households in a municipality would cut their use to the point of losing part of their harvest? Those are the households an input support program should target first.",
        },
        {
          icon: "sprout",
          title: "Food security watch",
          desc: "Continuously track crop conditions, rainfall and staple food prices, and produce 90-day outlooks by region, with their margin of uncertainty.",
          example: "In September, late rains and rising millet prices in local markets signal that a province is heading for a difficult lean season, months before the next field survey.",
        },
        {
          icon: "mapPinned",
          title: "Poverty targeting",
          desc: "Build vulnerability indices from recent surveys and satellite images, to help identify beneficiaries of social protection programs, with a final human decision.",
          example: "For a cash transfer program, the vulnerability map shows which villages to visit first; beneficiary lists are then checked with local committees.",
        },
        {
          icon: "waves",
          title: "Climate alerts",
          desc: "Detect floods by satellite, map at-risk areas and relay alerts from national meteorological services (ANACIM, ANAM) to the people concerned.",
          example: "After heavy rain around Ouagadougou, satellite images outline the flooded fields; the national weather service's official alert is relayed by SMS and voice message to farmers in nearby areas.",
        },
        {
          icon: "landmark",
          title: "Agricultural credit scoring",
          desc: "Estimate the repayment capacity of a farmer or a group from their plots, past harvests and the risks in their area. The score informs the lender; the decision remains theirs.",
          example: "A microfinance institution in Thiès is unsure about financing inputs for a women's vegetable group with no land title. The score, based on three seasons of plot monitoring, helps it set the loan amount and a repayment date after harvest.",
        },
        {
          icon: "shieldCheck",
          title: "Indices for crop insurance",
          desc: "Calculate rainfall, vegetation or yield indices, area by area, that trigger crop insurance payouts without field-by-field assessment.",
          example: "The policy pays out if July rainfall in the municipality falls below a set threshold. The index records the shortfall and the insurer compensates every insured farmer in the municipality.",
        },
        {
          icon: "lineChart",
          title: "Market intelligence",
          desc: "Forecast price trends in local markets, analyze value chains and connect buyers and sellers.",
          example: "An onion growers' group in the Niayes learns that prices usually recover a few weeks after the harvest peak. It spreads its sales instead of selling everything at the lowest price.",
        },
        {
          icon: "packageCheck",
          title: "Batch traceability",
          desc: "Link each batch sold to the geolocated plots it comes from and to the declared practices, to meet buyer and certification requirements.",
          example: "A sesame cooperative in Burkina Faso gives its buyer a file showing, batch by batch, the plots of origin and the absence of recent land clearing visible on satellite images.",
        },
        {
          icon: "warehouse",
          title: "Harvest and storage",
          desc: "Use yield forecasts to plan collection, transport and storage, and reduce post-harvest losses.",
          example: "Six weeks before the maize harvest around Bobo-Dioulasso, a cooperative knows the expected volume in each village. It books the trucks and hermetic storage bags it needs in good time.",
        },
        {
          icon: "leaf",
          title: "Carbon credits",
          desc: "Measure, using recognized methods, the carbon stored in farm trees and soils, to prepare carbon projects that an independent body can verify.",
          example: "In the groundnut basin, farmers protect the young kadd trees (Faidherbia albida) regrowing in their fields. Our images measure the growth of tree cover, the basis for a future carbon project and extra income.",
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
    tech: {
      tag: "Technology",
      title: "How FAYAMA.AI Works",
      sub: "Cutting-edge AI at the intersection of food security, poverty reduction and agricultural transformation, locally owned, Africa-first.",
      features: [
        "Open satellite and climate data (Sentinel-2, CHIRPS, ERA5, WaPOR) combined with field surveys",
        "Poverty-targeting models trained on African household surveys, with human review",
        "Forecasts validated against field measurements before they are shared",
        "90-day food-security outlooks published with their margin of uncertainty",
        "Offline-first design for low-connectivity rural areas",
        "SMS and voice advice in local languages",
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
          desc: "Indicators set from the start, active users, comparison groups",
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
        body: "We believe a mathematical model only has value if it allows a family to anticipate a drought or a cooperative to sell its harvest better. FAYAMA.AI is about putting data directly in the service of communities, without jargon, with results that can be checked on the ground."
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
            desc: "We build our solutions with local partners, in national languages, and we value traditional agricultural knowledge.",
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
      tag: "Research",
      title: "What the research shows",
      sub: "Published studies that guide our work, with their limits. These are findings from other teams, not FAYAMA.AI results.",
      read: "Read the study",
      posts: [
        {
          cat: "Digital advisory",
          title: "Advice by phone: real but modest effects",
          desc: "Across six studies, agricultural information sent by phone raised yields by about 4% on average and made the adoption of recommended inputs more likely, at very low cost.",
          date: "Fabregas, Kremer and Schilbach, Science, 2019",
          img: IMG.field,
          url: "https://doi.org/10.1126/science.aay3038",
          featured: true,
        },
        {
          cat: "Poverty mapping",
          title: "Mapping poverty from space, with care",
          desc: "Satellite imagery and machine learning explain up to 75% of the variation in local wealth in five African countries. In Togo, machine-learning targeting reduced exclusion errors compared with geographic targeting, but remained less accurate than a full social registry.",
          date: "Jean et al., Science, 2016; Aiken et al., Nature, 2022",
          img: IMG.satellite,
          url: "https://doi.org/10.1126/science.aaf7894",
        },
        {
          cat: "Yield estimates",
          title: "Small plots need field validation",
          desc: "On smallholder maize plots in Kenya, satellite yield estimates matched field measurements with an R² of 0.4 at best, and only when plot areas were measured accurately.",
          date: "Burke and Lobell, PNAS, 2017",
          img: IMG.phone,
          url: "https://doi.org/10.1073/pnas.1616919114",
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
      titleLines: ["FAYAMA.AI", "L'intelligence", "au service des ODD"],
      sub: "Nous transformons les images satellites, la météo et les données de terrain en conseils, alertes et décisions pour l'agriculture africaine.",
      cta1: "Découvrir nos solutions",
      cta2: "Demander une démo",
      stats: [
        { num: "309 M", label: "Personnes souffrant de la faim en Afrique, 2025 (SOFI 2026)" },
        { num: "20 %", label: "De la population africaine, 2025 (SOFI 2026)" },
        { num: "54,8 M", label: "En phase Crise ou pire, Sahel et Afrique de l'Ouest, soudure 2026" },
        { num: "2030", label: "Échéance de l'ODD 2, Faim zéro" },
      ],
    },
    problem: {
      tag: "Le défi",
      title: "Anticiper les crises alimentaires",
      body: "Le problème n'est pas seulement un manque de ressources : c'est un manque d'information locale et disponible au bon moment. FAYAMA.AI travaille à transformer les données satellite, climatiques et d'enquêtes en signaux de risque précoces, sur lesquels les organisations peuvent agir avant le pic d'une crise.",
      cards: [
        { num: "309 M", label: "Personnes souffrant de la faim en Afrique en 2025 (FAO et al., SOFI 2026)." },
        { num: "20 %", label: "Part de la population africaine souffrant de la faim en 2025 (SOFI 2026)." },
        { num: "54,8 M", label: "Personnes en phase Crise ou pire au Sahel, en Afrique de l'Ouest et au Cameroun, de juin à août 2026 (Cadre Harmonisé). Aucune analyse valide n'était disponible pour le Burkina Faso." },
        { num: "2030", label: "Échéance de l'Objectif de développement durable 2. Notre pilote porte sur des signaux de risque à l'échelle de la commune, pour appuyer l'action anticipatoire au Sénégal." },
      ],
    },
    acronym: {
      tag: "Notre nom, notre mission",
      title: "Chaque lettre est un engagement",
      sub: "Chaque lettre de FAYAMA correspond à une partie de notre travail et à un engagement envers les communautés que nous servons en Afrique.",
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
          desc: "Des modèles prédictifs et l'imagerie satellite maximisent les rendements avec des recommandations à l'échelle de la parcelle, pour produire plus avec moins malgré l'incertitude climatique.",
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
      sub: "FAYAMA.AI couvre toute la chaîne, de la parcelle aux décisions publiques et financières. Chaque solution est illustrée par un exemple d'usage type, pas par un projet déjà réalisé.",
      exampleLabel: "Exemple :",
      pillars: [
        {
          icon: "userCheck",
          title: "Identité numérique agricole",
          desc: "La plupart des petits agriculteurs africains n'ont aucune existence numérique. Ils restent invisibles pour les banques, les programmes publics et les organisations d'aide. Avec son consentement, FAYAMA.AI construit pour chaque agriculteur un profil vérifié : parcelles délimitées par GPS, cultures et pratiques, coopérative, historique des surfaces et des récoltes, langue préférée. Ce registre peut faciliter l'accès au crédit, alors que la demande de financement des petits exploitants dépasse largement l'offre. Il complète les registres publics, comme l'enregistrement numérique des producteurs engagé par l'ANCAR et le FSRP.",
          example: "Une productrice d'arachide de Kaffrine fait enregistrer ses deux parcelles par l'agent de sa coopérative. Trois saisons plus tard, elle peut montrer à sa caisse de crédit l'historique de ses surfaces et de ses récoltes, au lieu de partir de zéro.",
        },
        {
          icon: "stethoscope",
          title: "Conseil agronomique à distance",
          desc: "Quand un agriculteur remarque un problème sur ses cultures, l'agronome le plus proche peut être à des dizaines de kilomètres. Avec FAYAMA.AI, il envoie une photo ou un message vocal. Un agronome examine la demande et répond dans la langue de l'agriculteur ; si besoin, un technicien se déplace. Des outils de diagnostic sur photo sont à l'étude, mais leur précision chute hors du laboratoire : ils ne remplaceront pas l'agronome.",
          example: "Un maraîcher des Niayes voit les feuilles de ses tomates jaunir et s'enrouler. Il envoie une photo et un message vocal en wolof ; un agronome lui répond en wolof avec le traitement à appliquer et la dose, et un technicien passe si les symptômes s'étendent.",
        },
        {
          icon: "calendarDays",
          title: "Calendriers et conseils de saison",
          desc: "Avant et pendant la saison, FAYAMA.AI envoie à chaque producteur des conseils adaptés à sa zone : date de semis selon l'installation réelle des pluies, choix des variétés, doses d'engrais selon la carte des sols, périodes de désherbage et de récolte.",
          example: "À Kaya, au Burkina Faso, les pluies s'installent avec trois semaines de retard. Les producteurs de sorgho reçoivent le conseil d'attendre une pluie suffisante avant de semer et de choisir une variété à cycle court, pour récolter avant la fin de la saison.",
        },
        {
          icon: "satellite",
          title: "Surveillance satellite",
          desc: "Nous analysons les images satellites des zones agricoles, dont celles de Sentinel-2, gratuites et renouvelées environ tous les cinq jours, et les estimations de pluie CHIRPS. Nos modèles repèrent les anomalies (stress hydrique, maladies, retards de croissance), souvent avant qu'elles soient visibles depuis le sol. Chaque zone reçoit une estimation des rendements avant la récolte et un niveau de risque. Sur de petites parcelles, ces estimations restent imparfaites : nous les validons sur le terrain avant de les diffuser.",
          example: "Fin août, les images montrent que la végétation d'un ensemble de champs de mil près de Mbacké progresse moins vite que les années précédentes. La coopérative est prévenue, un agent vérifie sur place, et l'estimation de rendement n'est publiée qu'après cette vérification.",
        },
        {
          icon: "aperture",
          title: "Inspection aérienne par drone",
          desc: "Le satellite donne une vue d'ensemble ; le drone, équipé de caméras multispectrales, apporte le détail à quelques centimètres près : cartes précises des parcelles, zones mal levées ou mal irriguées, vérification sur place et calibrage de nos modèles.",
          example: "Sur un périmètre rizicole de la vallée du fleuve Sénégal, un vol de drone repère les parcelles où l'eau se répartit mal et celles où les mauvaises herbes gagnent du terrain. Le gestionnaire sait où envoyer ses équipes.",
        },
        {
          icon: "mic",
          title: "Assistant vocal en langues nationales",
          desc: "Beaucoup de producteurs ne lisent ni le français ni l'anglais. L'assistant vocal de FAYAMA.AI répond par téléphone en wolof, pulaar, mooré ou dioula : prévision de pluie, prix du marché, rappel des conseils de saison. Les questions qu'il ne sait pas traiter sont transmises à un agronome.",
          example: "Un producteur de maïs de Koudougou appelle un numéro court et demande en mooré s'il doit épandre son engrais cette semaine. L'assistant lui répond que de fortes pluies sont annoncées pour le surlendemain et lui conseille d'attendre, pour que l'engrais ne soit pas emporté.",
        },
        {
          icon: "droplets",
          title: "Eau et irrigation",
          desc: "Les images satellites permettent d'estimer l'eau réellement consommée par les cultures, parcelle par parcelle. FAYAMA.AI s'en sert pour conseiller les calendriers d'irrigation et repérer les parcelles qui reçoivent trop ou trop peu d'eau.",
          example: "Sur un périmètre irrigué de la vallée du fleuve Sénégal, la carte de consommation d'eau montre que les parcelles en bout de canal en manquent, pendant que d'autres sont noyées. Le gestionnaire réorganise les tours d'irrigation et les producteurs dépensent moins de carburant pour le pompage.",
        },
        {
          icon: "pawPrint",
          title: "Élevage et pastoralisme",
          desc: "L'élevage fait vivre une grande partie des familles du Sahel. FAYAMA.AI suit par satellite l'état des pâturages et des mares, et indique aux éleveurs, par message vocal, les zones où l'herbe et l'eau sont encore disponibles.",
          example: "En fin de saison sèche, un éleveur du Ferlo reçoit la liste des pâturages encore fournis dans un rayon de 50 km. Il évite de conduire son troupeau vers une zone déjà épuisée, et limite les passages près des champs encore en culture.",
        },
        {
          icon: "bookOpen",
          title: "IA et savoirs traditionnels",
          desc: "Les producteurs observent depuis des générations des signes que les données ne captent pas toujours : floraison de certains arbres, comportement des insectes, couleur des sols. Nous recueillons ces savoirs avec les communautés, nous les comparons aux mesures et nous intégrons à nos conseils ceux qui se confirment.",
          example: "Dans la région de Kolda, des producteurs expérimentés annoncent le début des pluies à partir de la floraison de certains arbres. Nous comparons ces observations aux relevés de pluie de plusieurs années ; si le signal se confirme, il complète les calendriers de semis de la zone.",
        },
        {
          icon: "activity",
          title: "Évaluations d'impact",
          desc: "Mesurer l'effet réel d'un programme agricole ou alimentaire, en comparant ses bénéficiaires à un groupe de comparaison, pour savoir ce qui fonctionne et où réorienter les moyens.",
          example: "Un programme de semences améliorées veut savoir si les rendements ont vraiment augmenté. Nous comparons, sur deux saisons, les producteurs bénéficiaires à des producteurs semblables qui n'en ont pas reçu.",
        },
        {
          icon: "network",
          title: "Macro-simulations",
          desc: "Tester des scénarios à l'échelle d'un pays ou d'une région, comme une baisse des pluies ou une hausse du prix des intrants, pour anticiper leurs effets sur la production et les prix.",
          example: "Si les pluies de la saison sont inférieures de 20 % à la normale dans le bassin arachidier, combien de tonnes d'arachide et de mil manqueraient, et quels départements seraient touchés en premier ?",
        },
        {
          icon: "microscope",
          title: "Micro-simulations",
          desc: "Identifier, au niveau des ménages et des coopératives, ceux qui seraient les plus touchés par un scénario donné, afin de cibler l'aide et le crédit.",
          example: "Si le prix de l'engrais augmente de 30 %, quels ménages d'une commune réduiraient leurs apports au point de perdre une partie de leur récolte ? Ce sont eux qu'un programme d'aide aux intrants devrait viser en priorité.",
        },
        {
          icon: "sprout",
          title: "Veille de sécurité alimentaire",
          desc: "Suivre en continu l'état des cultures, la pluie et les prix des denrées de base, et produire des perspectives à 90 jours par région, avec leur marge d'incertitude.",
          example: "En septembre, un retard des pluies et une hausse du prix du mil sur les marchés signalent qu'une province risque une soudure difficile, plusieurs mois avant la prochaine enquête de terrain.",
        },
        {
          icon: "mapPinned",
          title: "Ciblage de la pauvreté",
          desc: "Construire des indices de vulnérabilité à partir d'enquêtes récentes et d'images satellites, pour aider à identifier les bénéficiaires des programmes de protection sociale, avec une décision finale humaine.",
          example: "Pour un programme de transferts monétaires, la carte de vulnérabilité indique les villages à visiter en priorité ; les listes de bénéficiaires sont ensuite vérifiées avec les comités locaux.",
        },
        {
          icon: "waves",
          title: "Alertes climatiques",
          desc: "Détecter les inondations par satellite, cartographier les zones à risque et relayer les alertes des services météorologiques nationaux (ANACIM, ANAM) auprès des populations concernées.",
          example: "Après de fortes pluies autour de Ouagadougou, les images satellites délimitent les champs inondés ; l'alerte officielle de la météo nationale est relayée par SMS et message vocal aux producteurs des zones voisines.",
        },
        {
          icon: "landmark",
          title: "Score de crédit agricole",
          desc: "Estimer la capacité de remboursement d'un producteur ou d'un groupement à partir de ses parcelles, de ses récoltes passées et des risques de sa zone. Le score éclaire le prêteur ; la décision reste la sienne.",
          example: "Une institution de microfinance de Thiès hésite à financer les intrants d'un groupement de maraîchères sans titre foncier. Le score, fondé sur trois saisons de suivi de leurs parcelles, l'aide à fixer le montant du prêt et une échéance après la récolte.",
        },
        {
          icon: "shieldCheck",
          title: "Indices pour l'assurance agricole",
          desc: "Calculer, zone par zone, des indices de pluie, de végétation ou de rendement qui déclenchent l'indemnisation d'une assurance agricole, sans expertise champ par champ.",
          example: "Le contrat prévoit un paiement si le cumul de pluie de juillet passe sous un seuil dans la commune. L'indice constate le déficit et l'assureur indemnise tous les producteurs assurés de la commune.",
        },
        {
          icon: "lineChart",
          title: "Intelligence de marché",
          desc: "Prévoir l'évolution des prix sur les marchés locaux, analyser les chaînes de valeur et mettre en relation acheteurs et vendeurs.",
          example: "Un groupement de producteurs d'oignons des Niayes apprend que les prix remontent en général quelques semaines après le pic de récolte. Il étale ses ventes au lieu de tout vendre au plus bas.",
        },
        {
          icon: "packageCheck",
          title: "Traçabilité des lots",
          desc: "Relier chaque lot vendu aux parcelles géolocalisées dont il provient et aux pratiques déclarées, pour répondre aux exigences des acheteurs et des certifications.",
          example: "Une coopérative de sésame du Burkina Faso remet à son acheteur un dossier qui montre, lot par lot, les parcelles d'origine et l'absence de défrichement récent visible sur les images satellites.",
        },
        {
          icon: "warehouse",
          title: "Récolte et stockage",
          desc: "Utiliser les prévisions de rendement pour planifier la collecte, le transport et le stockage, et réduire les pertes après récolte.",
          example: "Six semaines avant la récolte du maïs autour de Bobo-Dioulasso, une coopérative connaît le volume attendu dans chaque village. Elle réserve à temps les camions et les sacs de stockage hermétiques nécessaires.",
        },
        {
          icon: "leaf",
          title: "Crédits carbone",
          desc: "Mesurer, selon des méthodes reconnues, le carbone stocké par les arbres et les sols des exploitations, pour préparer des projets carbone vérifiables par un organisme indépendant.",
          example: "Dans le bassin arachidier, des producteurs protègent les jeunes kadds (Faidherbia albida) qui repoussent dans leurs champs. Nos images mesurent la progression du couvert arboré, base d'un futur projet carbone et d'un revenu complémentaire.",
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
    tech: {
      tag: "Technologie",
      title: "Comment fonctionne FAYAMA.AI",
      sub: "De l'IA appliquée à la sécurité alimentaire, à la réduction de la pauvreté et à la transformation de l'agriculture, détenue localement et pensée d'abord pour l'Afrique.",
      features: [
        "Données satellitaires et climatiques ouvertes (Sentinel-2, CHIRPS, ERA5, WaPOR) combinées aux enquêtes de terrain",
        "Modèles de ciblage de la pauvreté entraînés sur des enquêtes africaines auprès des ménages, avec revue humaine",
        "Prévisions validées par des mesures de terrain avant d'être diffusées",
        "Perspectives de sécurité alimentaire à 90 jours publiées avec leur marge d'incertitude",
        "Conception hors ligne d'abord pour les zones rurales mal connectées",
        "Conseils par SMS et message vocal en langues locales",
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
          desc: "Indicateurs fixés dès le départ, utilisateurs actifs, groupes de comparaison",
        },
      ],
    },
    serve: {
      tag: "Parties prenantes",
      title: "Qui servons-nous",
      sub: "FAYAMA.AI s'adresse à tous ceux qui travaillent pour une Afrique sans faim.",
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
        body: "Nous croyons qu'un modèle mathématique n'a de valeur que s'il permet à une famille d'anticiper une sécheresse ou à une coopérative de mieux vendre ses récoltes. Nous voulons mettre la donnée au service direct des communautés, sans jargon, avec des résultats vérifiables sur le terrain."
      },
      values: {
        tag: "Nos valeurs",
        title: "Ce qui nous guide",
        items: [
          {
            title: "La réalité du terrain d'abord",
            desc: "Nous concevons nos outils pour qu'ils fonctionnent là où la connexion est faible, avec des fonctions qui servent sur le terrain.",
            gradient: "from-brand to-brand-600",
            img: "/images/insight_food_security.webp",
          },
          {
            title: "Des actes, pas des promesses",
            desc: "Nous visons à mesurer notre succès par des résultats vérifiables sur le terrain, et non par le volume de données traitées.",
            gradient: "from-[#1565C0] to-[#1976D2]",
            img: "/images/insight_crop_disease.webp",
          },
          {
            title: "Pour et par les locaux",
            desc: "Nous construisons nos solutions avec des partenaires locaux, dans les langues nationales, et nous valorisons les savoirs agricoles traditionnels.",
            gradient: "from-gold to-gold-400",
            img: "/images/fayama_hero_experts.webp",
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
      tag: "Recherche",
      title: "Ce que dit la recherche",
      sub: "Des études publiées qui guident notre travail, avec leurs limites. Ce sont les résultats d'autres équipes, pas ceux de FAYAMA.AI.",
      read: "Lire l'étude",
      posts: [
        {
          cat: "Conseil numérique",
          title: "Le conseil par téléphone : des effets réels mais modestes",
          desc: "Sur six études, l'information agricole envoyée par téléphone a augmenté les rendements d'environ 4 % en moyenne et rendu plus probable l'adoption des intrants recommandés, pour un coût très faible.",
          date: "Fabregas, Kremer et Schilbach, Science, 2019",
          img: IMG.field,
          url: "https://doi.org/10.1126/science.aay3038",
          featured: true,
        },
        {
          cat: "Cartographie de la pauvreté",
          title: "Cartographier la pauvreté depuis l'espace, avec prudence",
          desc: "Les images satellites et l'apprentissage automatique expliquent jusqu'à 75 % des variations de la richesse locale dans cinq pays africains. Au Togo, le ciblage par apprentissage automatique a réduit les erreurs d'exclusion par rapport au ciblage géographique, mais reste moins précis qu'un registre social complet.",
          date: "Jean et al., Science, 2016 ; Aiken et al., Nature, 2022",
          img: IMG.satellite,
          url: "https://doi.org/10.1126/science.aaf7894",
        },
        {
          cat: "Estimation des rendements",
          title: "Les petites parcelles exigent une validation sur le terrain",
          desc: "Sur des parcelles de maïs de petits producteurs au Kenya, les rendements estimés par satellite correspondaient aux mesures de terrain avec un R² de 0,4 au mieux, et seulement lorsque la surface des parcelles était mesurée avec précision.",
          date: "Burke et Lobell, PNAS, 2017",
          img: IMG.phone,
          url: "https://doi.org/10.1073/pnas.1616919114",
        },
      ],
    },
    contact: {
      tag: "Contactez-nous",
      title: "Devenez partenaire de FAYAMA.AI",
      body: "Que vous soyez un gouvernement, une organisation de développement, un investisseur, une coopérative ou un chercheur, écrivez-nous : nous voulons travailler avec vous contre la faim en Afrique.",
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
      sub: "Nous transformons les images satellites, la météo et les données de terrain en conseils, alertes et décisions pour l'agriculture africaine.",
      cta1: "Gis Safara yi",
      cta2: "Sàaku Demo",
      stats: [
        { num: "309 M", label: "Personnes souffrant de la faim en Afrique, 2025 (SOFI 2026)" },
        { num: "20 %", label: "De la population africaine, 2025 (SOFI 2026)" },
        { num: "54,8 M", label: "En phase Crise ou pire, Sahel et Afrique de l'Ouest, soudure 2026" },
        { num: "2030", label: "Échéance de l'ODD 2, Faim zéro" },
      ],
    },
    problem: {
      tag: "Jafe-jafe bi",
      title: "Xaar ngir jàll jafe-jafe lekk",
      body: "Jafe-jafe bi du rekk ñàkk ressources : xibaar yu baax ci waxtu bi la ñàkk. FAYAMA.AI di liggéey ngir tekki données satellite, climat ak enquêtes ci signaux risque yu jëkk, ngir organisations yi mën a jëf laata crise bi di yokku.",
      cards: [
        { num: "309 M", label: "Personnes souffrant de la faim en Afrique en 2025 (FAO et al., SOFI 2026)." },
        { num: "20 %", label: "Part de la population africaine souffrant de la faim en 2025 (SOFI 2026)." },
        { num: "54,8 M", label: "Personnes en phase Crise ou pire au Sahel, en Afrique de l'Ouest et au Cameroun, de juin à août 2026 (Cadre Harmonisé). Aucune analyse valide n'était disponible pour le Burkina Faso." },
        { num: "2030", label: "Échéance de l'Objectif de développement durable 2. Notre pilote porte sur des signaux de risque à l'échelle de la commune, pour appuyer l'action anticipatoire au Sénégal." },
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
      tag: "Ce que nous construisons",
      title: "Nos Solutions",
      sub: "FAYAMA.AI couvre toute la chaîne, de la parcelle aux décisions publiques et financières. Chaque solution est illustrée par un exemple d'usage type, pas par un projet déjà réalisé.",
      exampleLabel: "Exemple :",
      pillars: [
        {
          icon: "userCheck",
          title: "Identité numérique agricole",
          desc: "La plupart des petits agriculteurs africains n'ont aucune existence numérique. Ils restent invisibles pour les banques, les programmes publics et les organisations d'aide. Avec son consentement, FAYAMA.AI construit pour chaque agriculteur un profil vérifié : parcelles délimitées par GPS, cultures et pratiques, coopérative, historique des surfaces et des récoltes, langue préférée. Ce registre peut faciliter l'accès au crédit, alors que la demande de financement des petits exploitants dépasse largement l'offre. Il complète les registres publics, comme l'enregistrement numérique des producteurs engagé par l'ANCAR et le FSRP.",
          example: "Une productrice d'arachide de Kaffrine fait enregistrer ses deux parcelles par l'agent de sa coopérative. Trois saisons plus tard, elle peut montrer à sa caisse de crédit l'historique de ses surfaces et de ses récoltes, au lieu de partir de zéro.",
        },
        {
          icon: "stethoscope",
          title: "Conseil agronomique à distance",
          desc: "Quand un agriculteur remarque un problème sur ses cultures, l'agronome le plus proche peut être à des dizaines de kilomètres. Avec FAYAMA.AI, il envoie une photo ou un message vocal. Un agronome examine la demande et répond dans la langue de l'agriculteur ; si besoin, un technicien se déplace. Des outils de diagnostic sur photo sont à l'étude, mais leur précision chute hors du laboratoire : ils ne remplaceront pas l'agronome.",
          example: "Un maraîcher des Niayes voit les feuilles de ses tomates jaunir et s'enrouler. Il envoie une photo et un message vocal en wolof ; un agronome lui répond en wolof avec le traitement à appliquer et la dose, et un technicien passe si les symptômes s'étendent.",
        },
        {
          icon: "calendarDays",
          title: "Calendriers et conseils de saison",
          desc: "Avant et pendant la saison, FAYAMA.AI envoie à chaque producteur des conseils adaptés à sa zone : date de semis selon l'installation réelle des pluies, choix des variétés, doses d'engrais selon la carte des sols, périodes de désherbage et de récolte.",
          example: "À Kaya, au Burkina Faso, les pluies s'installent avec trois semaines de retard. Les producteurs de sorgho reçoivent le conseil d'attendre une pluie suffisante avant de semer et de choisir une variété à cycle court, pour récolter avant la fin de la saison.",
        },
        {
          icon: "satellite",
          title: "Surveillance satellite",
          desc: "Nous analysons les images satellites des zones agricoles, dont celles de Sentinel-2, gratuites et renouvelées environ tous les cinq jours, et les estimations de pluie CHIRPS. Nos modèles repèrent les anomalies (stress hydrique, maladies, retards de croissance), souvent avant qu'elles soient visibles depuis le sol. Chaque zone reçoit une estimation des rendements avant la récolte et un niveau de risque. Sur de petites parcelles, ces estimations restent imparfaites : nous les validons sur le terrain avant de les diffuser.",
          example: "Fin août, les images montrent que la végétation d'un ensemble de champs de mil près de Mbacké progresse moins vite que les années précédentes. La coopérative est prévenue, un agent vérifie sur place, et l'estimation de rendement n'est publiée qu'après cette vérification.",
        },
        {
          icon: "aperture",
          title: "Inspection aérienne par drone",
          desc: "Le satellite donne une vue d'ensemble ; le drone, équipé de caméras multispectrales, apporte le détail à quelques centimètres près : cartes précises des parcelles, zones mal levées ou mal irriguées, vérification sur place et calibrage de nos modèles.",
          example: "Sur un périmètre rizicole de la vallée du fleuve Sénégal, un vol de drone repère les parcelles où l'eau se répartit mal et celles où les mauvaises herbes gagnent du terrain. Le gestionnaire sait où envoyer ses équipes.",
        },
        {
          icon: "mic",
          title: "Assistant vocal en langues nationales",
          desc: "Beaucoup de producteurs ne lisent ni le français ni l'anglais. L'assistant vocal de FAYAMA.AI répond par téléphone en wolof, pulaar, mooré ou dioula : prévision de pluie, prix du marché, rappel des conseils de saison. Les questions qu'il ne sait pas traiter sont transmises à un agronome.",
          example: "Un producteur de maïs de Koudougou appelle un numéro court et demande en mooré s'il doit épandre son engrais cette semaine. L'assistant lui répond que de fortes pluies sont annoncées pour le surlendemain et lui conseille d'attendre, pour que l'engrais ne soit pas emporté.",
        },
        {
          icon: "droplets",
          title: "Eau et irrigation",
          desc: "Les images satellites permettent d'estimer l'eau réellement consommée par les cultures, parcelle par parcelle. FAYAMA.AI s'en sert pour conseiller les calendriers d'irrigation et repérer les parcelles qui reçoivent trop ou trop peu d'eau.",
          example: "Sur un périmètre irrigué de la vallée du fleuve Sénégal, la carte de consommation d'eau montre que les parcelles en bout de canal en manquent, pendant que d'autres sont noyées. Le gestionnaire réorganise les tours d'irrigation et les producteurs dépensent moins de carburant pour le pompage.",
        },
        {
          icon: "pawPrint",
          title: "Élevage et pastoralisme",
          desc: "L'élevage fait vivre une grande partie des familles du Sahel. FAYAMA.AI suit par satellite l'état des pâturages et des mares, et indique aux éleveurs, par message vocal, les zones où l'herbe et l'eau sont encore disponibles.",
          example: "En fin de saison sèche, un éleveur du Ferlo reçoit la liste des pâturages encore fournis dans un rayon de 50 km. Il évite de conduire son troupeau vers une zone déjà épuisée, et limite les passages près des champs encore en culture.",
        },
        {
          icon: "bookOpen",
          title: "IA et savoirs traditionnels",
          desc: "Les producteurs observent depuis des générations des signes que les données ne captent pas toujours : floraison de certains arbres, comportement des insectes, couleur des sols. Nous recueillons ces savoirs avec les communautés, nous les comparons aux mesures et nous intégrons à nos conseils ceux qui se confirment.",
          example: "Dans la région de Kolda, des producteurs expérimentés annoncent le début des pluies à partir de la floraison de certains arbres. Nous comparons ces observations aux relevés de pluie de plusieurs années ; si le signal se confirme, il complète les calendriers de semis de la zone.",
        },
        {
          icon: "activity",
          title: "Évaluations d'impact",
          desc: "Mesurer l'effet réel d'un programme agricole ou alimentaire, en comparant ses bénéficiaires à un groupe de comparaison, pour savoir ce qui fonctionne et où réorienter les moyens.",
          example: "Un programme de semences améliorées veut savoir si les rendements ont vraiment augmenté. Nous comparons, sur deux saisons, les producteurs bénéficiaires à des producteurs semblables qui n'en ont pas reçu.",
        },
        {
          icon: "network",
          title: "Macro-simulations",
          desc: "Tester des scénarios à l'échelle d'un pays ou d'une région, comme une baisse des pluies ou une hausse du prix des intrants, pour anticiper leurs effets sur la production et les prix.",
          example: "Si les pluies de la saison sont inférieures de 20 % à la normale dans le bassin arachidier, combien de tonnes d'arachide et de mil manqueraient, et quels départements seraient touchés en premier ?",
        },
        {
          icon: "microscope",
          title: "Micro-simulations",
          desc: "Identifier, au niveau des ménages et des coopératives, ceux qui seraient les plus touchés par un scénario donné, afin de cibler l'aide et le crédit.",
          example: "Si le prix de l'engrais augmente de 30 %, quels ménages d'une commune réduiraient leurs apports au point de perdre une partie de leur récolte ? Ce sont eux qu'un programme d'aide aux intrants devrait viser en priorité.",
        },
        {
          icon: "sprout",
          title: "Veille de sécurité alimentaire",
          desc: "Suivre en continu l'état des cultures, la pluie et les prix des denrées de base, et produire des perspectives à 90 jours par région, avec leur marge d'incertitude.",
          example: "En septembre, un retard des pluies et une hausse du prix du mil sur les marchés signalent qu'une province risque une soudure difficile, plusieurs mois avant la prochaine enquête de terrain.",
        },
        {
          icon: "mapPinned",
          title: "Ciblage de la pauvreté",
          desc: "Construire des indices de vulnérabilité à partir d'enquêtes récentes et d'images satellites, pour aider à identifier les bénéficiaires des programmes de protection sociale, avec une décision finale humaine.",
          example: "Pour un programme de transferts monétaires, la carte de vulnérabilité indique les villages à visiter en priorité ; les listes de bénéficiaires sont ensuite vérifiées avec les comités locaux.",
        },
        {
          icon: "waves",
          title: "Alertes climatiques",
          desc: "Détecter les inondations par satellite, cartographier les zones à risque et relayer les alertes des services météorologiques nationaux (ANACIM, ANAM) auprès des populations concernées.",
          example: "Après de fortes pluies autour de Ouagadougou, les images satellites délimitent les champs inondés ; l'alerte officielle de la météo nationale est relayée par SMS et message vocal aux producteurs des zones voisines.",
        },
        {
          icon: "landmark",
          title: "Score de crédit agricole",
          desc: "Estimer la capacité de remboursement d'un producteur ou d'un groupement à partir de ses parcelles, de ses récoltes passées et des risques de sa zone. Le score éclaire le prêteur ; la décision reste la sienne.",
          example: "Une institution de microfinance de Thiès hésite à financer les intrants d'un groupement de maraîchères sans titre foncier. Le score, fondé sur trois saisons de suivi de leurs parcelles, l'aide à fixer le montant du prêt et une échéance après la récolte.",
        },
        {
          icon: "shieldCheck",
          title: "Indices pour l'assurance agricole",
          desc: "Calculer, zone par zone, des indices de pluie, de végétation ou de rendement qui déclenchent l'indemnisation d'une assurance agricole, sans expertise champ par champ.",
          example: "Le contrat prévoit un paiement si le cumul de pluie de juillet passe sous un seuil dans la commune. L'indice constate le déficit et l'assureur indemnise tous les producteurs assurés de la commune.",
        },
        {
          icon: "lineChart",
          title: "Intelligence de marché",
          desc: "Prévoir l'évolution des prix sur les marchés locaux, analyser les chaînes de valeur et mettre en relation acheteurs et vendeurs.",
          example: "Un groupement de producteurs d'oignons des Niayes apprend que les prix remontent en général quelques semaines après le pic de récolte. Il étale ses ventes au lieu de tout vendre au plus bas.",
        },
        {
          icon: "packageCheck",
          title: "Traçabilité des lots",
          desc: "Relier chaque lot vendu aux parcelles géolocalisées dont il provient et aux pratiques déclarées, pour répondre aux exigences des acheteurs et des certifications.",
          example: "Une coopérative de sésame du Burkina Faso remet à son acheteur un dossier qui montre, lot par lot, les parcelles d'origine et l'absence de défrichement récent visible sur les images satellites.",
        },
        {
          icon: "warehouse",
          title: "Récolte et stockage",
          desc: "Utiliser les prévisions de rendement pour planifier la collecte, le transport et le stockage, et réduire les pertes après récolte.",
          example: "Six semaines avant la récolte du maïs autour de Bobo-Dioulasso, une coopérative connaît le volume attendu dans chaque village. Elle réserve à temps les camions et les sacs de stockage hermétiques nécessaires.",
        },
        {
          icon: "leaf",
          title: "Crédits carbone",
          desc: "Mesurer, selon des méthodes reconnues, le carbone stocké par les arbres et les sols des exploitations, pour préparer des projets carbone vérifiables par un organisme indépendant.",
          example: "Dans le bassin arachidier, des producteurs protègent les jeunes kadds (Faidherbia albida) qui repoussent dans leurs champs. Nos images mesurent la progression du couvert arboré, base d'un futur projet carbone et d'un revenu complémentaire.",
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
    tech: {
      tag: "Xarala",
      title: "Naka la FAYAMA.AI di liggéeyé",
      sub: "IA bu bees ci karangug dund, yokk alal ak sopp mbay mi, sunu alal, Afrik dafay jiitu.",
      features: [
        "Données satellitaires et climatiques ouvertes (Sentinel-2, CHIRPS, ERA5, WaPOR) combinées aux enquêtes de terrain",
        "Modèles de ciblage de la pauvreté entraînés sur des enquêtes africaines auprès des ménages, avec revue humaine",
        "Prévisions validées par des mesures de terrain avant d'être diffusées",
        "Perspectives de sécurité alimentaire à 90 jours publiées avec leur marge d'incertitude",
        "Conception hors ligne d'abord pour les zones rurales mal connectées",
        "Conseils par SMS et message vocal en langues locales",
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
          desc: "Indicateurs fixés dès le départ, utilisateurs actifs, groupes de comparaison",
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
      tag: "Recherche",
      title: "Ce que dit la recherche",
      sub: "Des études publiées qui guident notre travail, avec leurs limites. Ce sont les résultats d'autres équipes, pas ceux de FAYAMA.AI.",
      read: "Lire l'étude",
      posts: [
        {
          cat: "Conseil numérique",
          title: "Le conseil par téléphone : des effets réels mais modestes",
          desc: "Sur six études, l'information agricole envoyée par téléphone a augmenté les rendements d'environ 4 % en moyenne et rendu plus probable l'adoption des intrants recommandés, pour un coût très faible.",
          date: "Fabregas, Kremer et Schilbach, Science, 2019",
          img: IMG.field,
          url: "https://doi.org/10.1126/science.aay3038",
          featured: true,
        },
        {
          cat: "Cartographie de la pauvreté",
          title: "Cartographier la pauvreté depuis l'espace, avec prudence",
          desc: "Les images satellites et l'apprentissage automatique expliquent jusqu'à 75 % des variations de la richesse locale dans cinq pays africains. Au Togo, le ciblage par apprentissage automatique a réduit les erreurs d'exclusion par rapport au ciblage géographique, mais reste moins précis qu'un registre social complet.",
          date: "Jean et al., Science, 2016 ; Aiken et al., Nature, 2022",
          img: IMG.satellite,
          url: "https://doi.org/10.1126/science.aaf7894",
        },
        {
          cat: "Estimation des rendements",
          title: "Les petites parcelles exigent une validation sur le terrain",
          desc: "Sur des parcelles de maïs de petits producteurs au Kenya, les rendements estimés par satellite correspondaient aux mesures de terrain avec un R² de 0,4 au mieux, et seulement lorsque la surface des parcelles était mesurée avec précision.",
          date: "Burke et Lobell, PNAS, 2017",
          img: IMG.phone,
          url: "https://doi.org/10.1073/pnas.1616919114",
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
      titleLines: ["FAYAMA.AI", "Inteligencia", "al servicio de los ODS"],
      sub: "Transformamos imágenes de satélite, datos del clima y datos de campo en consejos, alertas y decisiones para la agricultura africana.",
      cta1: "Explorar Soluciones",
      cta2: "Solicitar Demo",
      stats: [
        { num: "309 M", label: "Personas con hambre en África, 2025 (SOFI 2026)" },
        { num: "20 %", label: "De la población de África, 2025 (SOFI 2026)" },
        { num: "54,8 M", label: "En Crisis o peor, Sahel y África Occidental, período de escasez 2026" },
        { num: "2030", label: "Fecha meta del ODS 2, Hambre Cero" },
      ],
    },
    problem: {
      tag: "El Desafío",
      title: "Anticipar las crisis alimentarias",
      body: "La brecha no es solo una falta de recursos: es una falta de información local y oportuna. FAYAMA.AI trabaja para convertir datos satelitales, climáticos y de encuestas en señales tempranas de riesgo sobre las que las organizaciones puedan actuar antes de que una crisis alcance su punto máximo.",
      cards: [
        { num: "309 M", label: "Personas que padecían hambre en África en 2025 (FAO et al., SOFI 2026)." },
        { num: "20 %", label: "Proporción de la población de África que padecía hambre en 2025 (SOFI 2026)." },
        { num: "54,8 M", label: "Personas en fase de Crisis o peor en el Sahel, África Occidental y Camerún, de junio a agosto de 2026 (Cadre Harmonisé). No se disponía de un análisis válido para Burkina Faso." },
        { num: "2030", label: "Fecha meta del Objetivo de Desarrollo Sostenible 2. Nuestro piloto se centra en señales de riesgo a nivel de comuna para apoyar la acción anticipatoria en Senegal." },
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
      tag: "Soluciones",
      title: "21 herramientas, del campo al ministerio",
      sub: "FAYAMA.AI cubre toda la cadena, desde la parcela hasta las decisiones públicas y financieras. Cada solución se ilustra con un ejemplo de uso típico, no con un proyecto ya realizado.",
      exampleLabel: "Ejemplo:",
      pillars: [
        { icon: "userCheck", title: "Identidad digital agrícola", desc: "La mayoría de los pequeños agricultores africanos no existen en ningún registro digital, y por eso los bancos, los programas públicos y las organizaciones de ayuda no los ven. Con su consentimiento, FAYAMA.AI crea para cada uno un perfil verificado: parcelas delimitadas por GPS, cultivos, cooperativa, historial de superficies y cosechas, idioma preferido. Este registro complementa los registros públicos.", example: "Una productora de cacahuete de Kaffrine registra sus dos parcelas con el agente de su cooperativa. Tres temporadas después puede mostrar a su caja de crédito el historial de sus superficies y cosechas, en lugar de partir de cero." },
        { icon: "stethoscope", title: "Consejo agronómico a distancia", desc: "Cuando un agricultor nota un problema en sus cultivos, el agrónomo más cercano puede estar a decenas de kilómetros. Con FAYAMA.AI envía una foto o un mensaje de voz. Un agrónomo lo examina y responde en su idioma; si hace falta, un técnico se desplaza. El diagnóstico automático por foto está en estudio, pero su precisión baja fuera del laboratorio: no sustituirá al agrónomo.", example: "Un horticultor de los Niayes ve que las hojas de sus tomates amarillean y se enrollan. Envía una foto y un mensaje de voz en wolof; un agrónomo le responde en wolof con el tratamiento y la dosis." },
        { icon: "calendarDays", title: "Calendarios y consejos de temporada", desc: "Antes y durante la temporada, FAYAMA.AI envía a cada productor consejos adaptados a su zona: fecha de siembra según la llegada real de las lluvias, variedades, dosis de abono según el mapa de suelos, momentos de deshierbe y de cosecha.", example: "En Kaya, Burkina Faso, las lluvias llegan con tres semanas de retraso. Los productores de sorgo reciben el consejo de esperar una lluvia suficiente antes de sembrar y de elegir una variedad de ciclo corto." },
        { icon: "satellite", title: "Vigilancia por satélite", desc: "Analizamos las imágenes de Sentinel-2, gratuitas y renovadas cada cinco días aproximadamente, y las estimaciones de lluvia CHIRPS. Nuestros modelos detectan anomalías como la falta de agua o el retraso del crecimiento, y estiman el rendimiento antes de la cosecha. En parcelas pequeñas estas estimaciones son imperfectas: las validamos en el terreno antes de difundirlas.", example: "A finales de agosto, las imágenes muestran que varios campos de mijo cerca de Mbacké crecen menos que otros años. Se avisa a la cooperativa, un agente lo comprueba y la estimación solo se publica después." },
        { icon: "aperture", title: "Inspección aérea con dron", desc: "El satélite da la vista de conjunto. El dron, con cámaras multiespectrales, aporta el detalle a pocos centímetros: mapas precisos de las parcelas, zonas mal brotadas o mal regadas, y calibración de nuestros modelos.", example: "En un perímetro de arroz del valle del río Senegal, un vuelo de dron localiza las parcelas donde el agua se reparte mal. El gestor sabe adónde enviar a sus equipos." },
        { icon: "mic", title: "Asistente de voz en lenguas nacionales", desc: "Muchos productores no leen francés ni inglés. El asistente de voz de FAYAMA.AI responde por teléfono en wolof, pulaar, mooré o dioula: previsión de lluvia, precios, consejos de temporada. Las preguntas que no sabe tratar pasan a un agrónomo.", example: "Un productor de maíz de Koudougou llama y pregunta en mooré si debe abonar esta semana. El asistente le dice que se anuncian lluvias fuertes y le aconseja esperar, para que el abono no se pierda." },
        { icon: "droplets", title: "Agua y riego", desc: "Las imágenes de satélite permiten estimar el agua que consumen realmente los cultivos, parcela por parcela. FAYAMA.AI las usa para aconsejar los turnos de riego y detectar las parcelas que reciben demasiada agua o demasiado poca.", example: "En un perímetro del valle del río Senegal, el mapa muestra que las parcelas del final del canal no reciben suficiente agua mientras otras están inundadas. El gestor reorganiza los turnos." },
        { icon: "pawPrint", title: "Ganadería y pastoreo", desc: "La ganadería da de vivir a gran parte de las familias del Sahel. FAYAMA.AI sigue por satélite el estado de los pastos y las charcas, e indica a los ganaderos, por mensaje de voz, dónde quedan hierba y agua.", example: "Al final de la estación seca, un ganadero del Ferlo recibe la lista de los pastos aún disponibles en un radio de 50 km. Evita llevar su rebaño a una zona ya agotada." },
        { icon: "bookOpen", title: "IA y saberes tradicionales", desc: "Los productores observan desde hace generaciones señales que los datos no siempre captan: la floración de ciertos árboles, el comportamiento de los insectos, el color del suelo. Recogemos esos saberes con las comunidades, los comparamos con las mediciones e integramos los que se confirman.", example: "En la región de Kolda, productores con experiencia anuncian las lluvias por la floración de ciertos árboles. Comparamos esas observaciones con varios años de registros de lluvia." },
        { icon: "activity", title: "Evaluaciones de impacto", desc: "Medir el efecto real de un programa agrícola o alimentario, comparando a sus beneficiarios con un grupo de comparación, para saber qué funciona y adónde dirigir los medios.", example: "Un programa de semillas mejoradas quiere saber si los rendimientos subieron de verdad. Comparamos durante dos temporadas a los beneficiarios con productores similares que no las recibieron." },
        { icon: "network", title: "Macrosimulaciones", desc: "Probar escenarios a escala de un país o una región, como menos lluvia o insumos más caros, para anticipar sus efectos en la producción y los precios.", example: "Si llueve un 20 % menos de lo normal en la cuenca del cacahuete, ¿cuántas toneladas faltarían y qué departamentos se verían afectados primero?" },
        { icon: "microscope", title: "Microsimulaciones", desc: "Identificar, entre los hogares y las cooperativas, a los que más sufrirían en un escenario dado, para orientar la ayuda y el crédito.", example: "Si el precio del abono sube un 30 %, ¿qué hogares de un municipio reducirían la dosis hasta perder parte de la cosecha? Un programa de ayuda debería llegar primero a ellos." },
        { icon: "sprout", title: "Vigilancia de la seguridad alimentaria", desc: "Seguir de forma continua los cultivos, la lluvia y los precios de los alimentos básicos, y elaborar previsiones a 90 días por región, con su margen de incertidumbre.", example: "En septiembre, el retraso de las lluvias y la subida del precio del mijo indican que una provincia puede tener meses difíciles, mucho antes de la próxima encuesta." },
        { icon: "mapPinned", title: "Focalización de la pobreza", desc: "Construir índices de vulnerabilidad a partir de encuestas recientes e imágenes de satélite, para ayudar a identificar a los beneficiarios de los programas de protección social. La decisión final es humana.", example: "Para un programa de transferencias monetarias, el mapa indica qué pueblos visitar primero; las listas se verifican después con los comités locales." },
        { icon: "waves", title: "Alertas climáticas", desc: "Detectar inundaciones por satélite, cartografiar las zonas de riesgo y transmitir las alertas de los servicios meteorológicos nacionales (ANACIM, ANAM) a la población afectada.", example: "Tras fuertes lluvias cerca de Uagadugú, las imágenes delimitan los campos inundados; la alerta oficial llega por SMS y mensaje de voz a los productores vecinos." },
        { icon: "landmark", title: "Puntuación de crédito agrícola", desc: "Estimar la capacidad de pago de un productor o de un grupo a partir de sus parcelas, sus cosechas pasadas y los riesgos de su zona. La puntuación orienta al prestamista; la decisión sigue siendo suya.", example: "Una entidad de microfinanzas de Thiès duda en financiar a un grupo de horticultoras sin título de propiedad. La puntuación, basada en tres temporadas de seguimiento, le ayuda a fijar el importe y el plazo." },
        { icon: "shieldCheck", title: "Índices para el seguro agrícola", desc: "Calcular, zona por zona, índices de lluvia, vegetación o rendimiento que activan la indemnización de un seguro, sin peritar cada campo.", example: "El contrato prevé un pago si la lluvia de julio baja de un umbral en el municipio. El índice constata el déficit y la aseguradora indemniza a todos los productores asegurados." },
        { icon: "lineChart", title: "Inteligencia de mercado", desc: "Prever la evolución de los precios en los mercados locales, analizar las cadenas de valor y poner en contacto a compradores y vendedores.", example: "Un grupo de productores de cebolla de los Niayes sabe que los precios suelen subir unas semanas después del pico de cosecha. Reparte sus ventas en lugar de vender todo al precio más bajo." },
        { icon: "packageCheck", title: "Trazabilidad de los lotes", desc: "Vincular cada lote vendido con las parcelas geolocalizadas de las que procede y con las prácticas declaradas, para responder a compradores y certificadoras.", example: "Una cooperativa de sésamo de Burkina Faso entrega a su comprador un expediente con las parcelas de origen de cada lote y la ausencia de desmonte reciente en las imágenes." },
        { icon: "warehouse", title: "Cosecha y almacenamiento", desc: "Usar las previsiones de rendimiento para planificar la recogida, el transporte y el almacenamiento, y reducir las pérdidas después de la cosecha.", example: "Seis semanas antes de la cosecha de maíz cerca de Bobo-Dioulasso, una cooperativa conoce el volumen esperado en cada pueblo y reserva a tiempo camiones y sacos herméticos." },
        { icon: "leaf", title: "Créditos de carbono", desc: "Medir, con métodos reconocidos, el carbono almacenado por los árboles y los suelos de las explotaciones, para preparar proyectos que un organismo independiente pueda verificar.", example: "En la cuenca del cacahuete, los productores protegen los brotes de kadd (Faidherbia albida). Nuestras imágenes miden el avance de los árboles, base de un futuro proyecto de carbono." },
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
    tech: {
      tag: "Tecnología",
      title: "Cómo Funciona FAYAMA.AI",
      sub: "IA de vanguardia en la intersección de seguridad alimentaria, reducción de pobreza y transformación agrícola, propiedad local, África primero.",
      features: [
        "Datos satelitales y climáticos abiertos (Sentinel-2, CHIRPS, ERA5, WaPOR) combinados con encuestas de campo",
        "Modelos de focalización de la pobreza entrenados con encuestas de hogares africanas, con revisión humana",
        "Previsiones validadas con mediciones de campo antes de compartirse",
        "Perspectivas de seguridad alimentaria a 90 días publicadas con su margen de incertidumbre",
        "Diseño que funciona primero sin conexión, para zonas rurales con baja conectividad",
        "Asesoría por SMS y mensajes de voz en idiomas locales",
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
          desc: "Indicadores definidos desde el inicio, usuarios activos, grupos de comparación",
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
    about: {
      hero: {
        back: "Volver al inicio",
        tag: "Quiénes somos",
        title1: "Inteligencia",
        title2: "centrada en las personas",
        body: "FAYAMA.AI nació en Dakar de una constatación sencilla: la tecnología no salvará la agricultura si no entiende al agricultor. Creamos herramientas para quienes alimentan África.",
      },
      story: {
        title: "Nuestra historia",
        body: "Creemos que un modelo matemático solo tiene valor si permite a una familia anticipar una sequía o a una cooperativa vender mejor su cosecha. FAYAMA.AI quiere poner los datos al servicio directo de las comunidades, sin jerga, con resultados que se puedan comprobar sobre el terreno.",
      },
      values: {
        tag: "Nuestros valores",
        title: "Lo que nos guía",
        items: [
          {
            title: "La realidad del terreno primero",
            desc: "Diseñamos nuestras herramientas para que funcionen donde la conectividad es baja y los retos son enormes. Nada de artilugios: soluciones concretas.",
            img: "/images/insight_food_security.webp",
          },
          {
            title: "Hechos, no promesas",
            desc: "Queremos medir nuestro éxito por resultados verificables sobre el terreno, no por el volumen de datos procesados.",
            img: "/images/insight_crop_disease.webp",
          },
          {
            title: "Por y para la gente local",
            desc: "Construimos nuestras soluciones con socios locales, en las lenguas nacionales, y valoramos los conocimientos agrícolas tradicionales.",
            img: "/images/fayama_hero_experts.webp",
          },
        ],
      },
      hq: {
        tag: "Nuestra sede",
        title: "Dakar, Senegal 🇸🇳",
        body: "Con sede en Dakar, Senegal, FAYAMA.AI está en fase piloto. Nuestra zona de interés es el Sahel.",
        explore: "Explorar nuestras operaciones de campo",
      },
      cta: {
        title: "¿Listo para construir con nosotros?",
        body: "Gobierno, ONG, inversor o investigador: únase al ecosistema FAYAMA.AI.",
      },
    },
    insights: {
      tag: "Investigación",
      title: "Lo que muestra la investigación",
      sub: "Estudios publicados que orientan nuestro trabajo, con sus limitaciones. Son resultados de otros equipos, no resultados de FAYAMA.AI.",
      read: "Leer el estudio",
      posts: [
        {
          cat: "Asesoría digital",
          title: "Asesoría por teléfono: efectos reales pero modestos",
          desc: "En seis estudios, la información agrícola enviada por teléfono aumentó los rendimientos en alrededor de un 4 % en promedio e hizo más probable la adopción de los insumos recomendados, a un costo muy bajo.",
          date: "Fabregas, Kremer y Schilbach, Science, 2019",
          img: IMG.field,
          url: "https://doi.org/10.1126/science.aay3038",
          featured: true,
        },
        {
          cat: "Mapeo de la pobreza",
          title: "Mapear la pobreza desde el espacio, con cautela",
          desc: "Las imágenes satelitales y el aprendizaje automático explican hasta el 75 % de la variación de la riqueza local en cinco países africanos. En Togo, la focalización mediante aprendizaje automático redujo los errores de exclusión en comparación con la focalización geográfica, pero siguió siendo menos precisa que un registro social completo.",
          date: "Jean et al., Science, 2016; Aiken et al., Nature, 2022",
          img: IMG.satellite,
          url: "https://doi.org/10.1126/science.aaf7894",
        },
        {
          cat: "Estimaciones de rendimiento",
          title: "Las parcelas pequeñas requieren validación en campo",
          desc: "En parcelas de maíz de pequeños productores en Kenia, las estimaciones satelitales de rendimiento coincidieron con las mediciones de campo con un R² de 0,4 en el mejor de los casos, y solo cuando la superficie de las parcelas se midió con precisión.",
          date: "Burke y Lobell, PNAS, 2017",
          img: IMG.phone,
          url: "https://doi.org/10.1073/pnas.1616919114",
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
      titleLines: ["FAYAMA.AI", "Inteligência", "ao serviço dos ODS"],
      sub: "Transformamos imagens de satélite, dados do clima e dados de campo em conselhos, alertas e decisões para a agricultura africana.",
      cta1: "Explorar Soluções",
      cta2: "Solicitar Demo",
      stats: [
        { num: "309 M", label: "Enfrentam a fome em África, 2025 (SOFI 2026)" },
        { num: "20 %", label: "Da população de África, 2025 (SOFI 2026)" },
        { num: "54,8 M", label: "Em Crise ou pior, Sahel e África Ocidental, período de escassez 2026" },
        { num: "2030", label: "Data-alvo do ODS 2, Fome Zero" },
      ],
    },
    problem: {
      tag: "O Desafio",
      title: "Antecipar as crises alimentares",
      body: "A lacuna não é apenas falta de recursos: é falta de informação local e oportuna. A FAYAMA.AI trabalha para transformar dados de satélite, clima e inquéritos em sinais precoces de risco, sobre os quais as organizações possam agir antes de uma crise atingir o pico.",
      cards: [
        { num: "309 M", label: "Pessoas que enfrentam a fome em África em 2025 (FAO et al., SOFI 2026)." },
        { num: "20 %", label: "Proporção da população de África que enfrenta a fome em 2025 (SOFI 2026)." },
        { num: "54,8 M", label: "Pessoas em fase de Crise ou pior no Sahel, na África Ocidental e nos Camarões, de junho a agosto de 2026 (Cadre Harmonisé). Não estava disponível nenhuma análise válida para o Burkina Faso." },
        { num: "2030", label: "Data-alvo do Objetivo de Desenvolvimento Sustentável 2. O nosso projeto-piloto centra-se em sinais de risco ao nível da comuna para apoiar a ação antecipatória no Senegal." },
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
      tag: "Soluções",
      title: "21 ferramentas, do campo ao ministério",
      sub: "A FAYAMA.AI cobre toda a cadeia, da parcela às decisões públicas e financeiras. Cada solução é ilustrada por um exemplo de uso típico, não por um projeto já realizado.",
      exampleLabel: "Exemplo:",
      pillars: [
        { icon: "userCheck", title: "Identidade digital agrícola", desc: "A maioria dos pequenos agricultores africanos não existe em nenhum registo digital, e por isso os bancos, os programas públicos e as organizações de ajuda não os veem. Com o seu consentimento, a FAYAMA.AI cria para cada um um perfil verificado: parcelas delimitadas por GPS, culturas, cooperativa, historial de áreas e colheitas, língua preferida. Este registo completa os registos públicos.", example: "Uma produtora de amendoim de Kaffrine regista as suas duas parcelas com o agente da cooperativa. Três épocas depois, pode mostrar à caixa de crédito o historial das suas áreas e colheitas, em vez de partir do zero." },
        { icon: "stethoscope", title: "Conselho agronómico à distância", desc: "Quando um agricultor nota um problema nas culturas, o agrónomo mais próximo pode estar a dezenas de quilómetros. Com a FAYAMA.AI, envia uma fotografia ou uma mensagem de voz. Um agrónomo examina o pedido e responde na sua língua; se for preciso, um técnico desloca-se. O diagnóstico automático por fotografia está em estudo, mas a sua precisão cai fora do laboratório: não substituirá o agrónomo.", example: "Um horticultor dos Niayes vê as folhas dos tomates amarelecer e enrolar. Envia uma fotografia e uma mensagem de voz em wolof; um agrónomo responde em wolof com o tratamento e a dose." },
        { icon: "calendarDays", title: "Calendários e conselhos de época", desc: "Antes e durante a época, a FAYAMA.AI envia a cada produtor conselhos adaptados à sua zona: data de sementeira segundo a chegada real das chuvas, variedades, doses de adubo segundo o mapa dos solos, momentos de monda e de colheita.", example: "Em Kaya, no Burkina Faso, as chuvas chegam com três semanas de atraso. Os produtores de sorgo recebem o conselho de esperar por chuva suficiente antes de semear e de escolher uma variedade de ciclo curto." },
        { icon: "satellite", title: "Vigilância por satélite", desc: "Analisamos as imagens do Sentinel-2, gratuitas e renovadas cerca de cinco em cinco dias, e as estimativas de chuva CHIRPS. Os nossos modelos detetam anomalias, como a falta de água ou o atraso do crescimento, e estimam o rendimento antes da colheita. Em parcelas pequenas estas estimativas são imperfeitas: validamo-las no terreno antes de as divulgar.", example: "No fim de agosto, as imagens mostram que vários campos de milho-miúdo perto de Mbacké crescem menos do que nos outros anos. A cooperativa é avisada, um agente verifica, e só depois a estimativa é publicada." },
        { icon: "aperture", title: "Inspeção aérea por drone", desc: "O satélite dá a vista de conjunto. O drone, com câmaras multiespectrais, dá o pormenor a poucos centímetros: mapas precisos das parcelas, zonas mal nascidas ou mal regadas, e calibração dos nossos modelos.", example: "Num perímetro de arroz do vale do rio Senegal, um voo de drone localiza as parcelas onde a água se distribui mal. O gestor sabe para onde enviar as equipas." },
        { icon: "mic", title: "Assistente de voz em línguas nacionais", desc: "Muitos produtores não leem francês nem inglês. O assistente de voz da FAYAMA.AI responde por telefone em wolof, pulaar, mooré ou dioula: previsão de chuva, preços, conselhos de época. As perguntas que não sabe tratar passam para um agrónomo.", example: "Um produtor de milho de Koudougou telefona e pergunta em mooré se deve adubar esta semana. O assistente diz-lhe que se anunciam chuvas fortes e aconselha-o a esperar, para o adubo não se perder." },
        { icon: "droplets", title: "Água e rega", desc: "As imagens de satélite permitem estimar a água realmente consumida pelas culturas, parcela a parcela. A FAYAMA.AI usa-as para aconselhar os turnos de rega e detetar as parcelas que recebem água a mais ou a menos.", example: "Num perímetro do vale do rio Senegal, o mapa mostra que falta água às parcelas do fim do canal, enquanto outras estão alagadas. O gestor reorganiza os turnos." },
        { icon: "pawPrint", title: "Pecuária e pastorícia", desc: "A pecuária sustenta grande parte das famílias do Sahel. A FAYAMA.AI segue por satélite o estado das pastagens e dos charcos, e indica aos criadores, por mensagem de voz, onde ainda há erva e água.", example: "No fim da estação seca, um criador do Ferlo recebe a lista das pastagens ainda disponíveis num raio de 50 km. Evita levar o rebanho para uma zona já esgotada." },
        { icon: "bookOpen", title: "IA e saberes tradicionais", desc: "Os produtores observam há gerações sinais que os dados nem sempre captam: a floração de certas árvores, o comportamento dos insetos, a cor do solo. Recolhemos esses saberes com as comunidades, comparamo-los com as medições e integramos os que se confirmam.", example: "Na região de Kolda, produtores experientes anunciam as chuvas pela floração de certas árvores. Comparamos essas observações com vários anos de registos de chuva." },
        { icon: "activity", title: "Avaliações de impacto", desc: "Medir o efeito real de um programa agrícola ou alimentar, comparando os beneficiários com um grupo de comparação, para saber o que funciona e para onde dirigir os meios.", example: "Um programa de sementes melhoradas quer saber se os rendimentos aumentaram mesmo. Comparamos, durante duas épocas, os beneficiários com produtores semelhantes que não as receberam." },
        { icon: "network", title: "Macrossimulações", desc: "Testar cenários à escala de um país ou de uma região, como menos chuva ou fatores de produção mais caros, para antecipar os efeitos na produção e nos preços.", example: "Se chover 20 % menos do que o normal na bacia do amendoim, quantas toneladas faltariam e que departamentos seriam atingidos primeiro?" },
        { icon: "microscope", title: "Microssimulações", desc: "Identificar, entre as famílias e as cooperativas, as que mais sofreriam num dado cenário, para orientar a ajuda e o crédito.", example: "Se o preço do adubo subir 30 %, que famílias de um município reduziriam a dose até perder parte da colheita? É a elas que um programa de ajuda deveria chegar primeiro." },
        { icon: "sprout", title: "Vigilância da segurança alimentar", desc: "Seguir de forma contínua as culturas, a chuva e os preços dos alimentos básicos, e produzir previsões a 90 dias por região, com a sua margem de incerteza.", example: "Em setembro, o atraso das chuvas e a subida do preço do milho-miúdo indicam que uma província pode ter meses difíceis, muito antes do próximo inquérito." },
        { icon: "mapPinned", title: "Identificação da pobreza", desc: "Construir índices de vulnerabilidade a partir de inquéritos recentes e imagens de satélite, para ajudar a identificar os beneficiários dos programas de proteção social. A decisão final é humana.", example: "Para um programa de transferências monetárias, o mapa indica que aldeias visitar primeiro; as listas são depois verificadas com os comités locais." },
        { icon: "waves", title: "Alertas climáticos", desc: "Detetar inundações por satélite, cartografar as zonas de risco e transmitir os alertas dos serviços meteorológicos nacionais (ANACIM, ANAM) às populações afetadas.", example: "Depois de chuvas fortes perto de Ouagadougou, as imagens delimitam os campos inundados; o alerta oficial chega por SMS e mensagem de voz aos produtores vizinhos." },
        { icon: "landmark", title: "Pontuação de crédito agrícola", desc: "Estimar a capacidade de reembolso de um produtor ou de um grupo a partir das parcelas, das colheitas passadas e dos riscos da zona. A pontuação orienta quem empresta; a decisão continua a ser sua.", example: "Uma instituição de microfinanças de Thiès hesita em financiar um grupo de horticultoras sem título de propriedade. A pontuação, baseada em três épocas de acompanhamento, ajuda-a a fixar o montante e o prazo." },
        { icon: "shieldCheck", title: "Índices para o seguro agrícola", desc: "Calcular, zona a zona, índices de chuva, vegetação ou rendimento que acionam a indemnização de um seguro, sem peritagem campo a campo.", example: "O contrato prevê um pagamento se a chuva de julho ficar abaixo de um limiar no município. O índice constata o défice e a seguradora indemniza todos os produtores segurados." },
        { icon: "lineChart", title: "Informação de mercado", desc: "Prever a evolução dos preços nos mercados locais, analisar as cadeias de valor e pôr em contacto compradores e vendedores.", example: "Um grupo de produtores de cebola dos Niayes sabe que os preços costumam subir algumas semanas depois do pico da colheita. Reparte as vendas em vez de vender tudo ao preço mais baixo." },
        { icon: "packageCheck", title: "Rastreabilidade dos lotes", desc: "Ligar cada lote vendido às parcelas geolocalizadas de onde vem e às práticas declaradas, para responder a compradores e certificadoras.", example: "Uma cooperativa de sésamo do Burkina Faso entrega ao comprador um processo com as parcelas de origem de cada lote e a ausência de desmatação recente nas imagens." },
        { icon: "warehouse", title: "Colheita e armazenamento", desc: "Usar as previsões de rendimento para planear a recolha, o transporte e o armazenamento, e reduzir as perdas depois da colheita.", example: "Seis semanas antes da colheita do milho perto de Bobo-Dioulasso, uma cooperativa conhece o volume esperado em cada aldeia e reserva a tempo camiões e sacos herméticos." },
        { icon: "leaf", title: "Créditos de carbono", desc: "Medir, com métodos reconhecidos, o carbono armazenado pelas árvores e pelos solos das explorações, para preparar projetos que um organismo independente possa verificar.", example: "Na bacia do amendoim, os produtores protegem os rebentos de kadd (Faidherbia albida). As nossas imagens medem o avanço das árvores, base de um futuro projeto de carbono." },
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
    tech: {
      tag: "Tecnologia",
      title: "Como Funciona a FAYAMA.AI",
      sub: "IA de ponta na interseção entre segurança alimentar, redução da pobreza e transformação agrícola, propriedade local, África primeiro.",
      features: [
        "Dados abertos de satélite e climáticos (Sentinel-2, CHIRPS, ERA5, WaPOR) combinados com inquéritos de terreno",
        "Modelos de focalização da pobreza treinados com inquéritos a agregados familiares africanos, com revisão humana",
        "Previsões validadas com medições de terreno antes de serem partilhadas",
        "Perspetivas de segurança alimentar a 90 dias publicadas com a respetiva margem de incerteza",
        "Conceção prioritariamente offline para zonas rurais com fraca conectividade",
        "Aconselhamento por SMS e por voz em línguas locais",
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
          desc: "Indicadores definidos desde o início, utilizadores ativos, grupos de comparação",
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
    about: {
      hero: {
        back: "Voltar ao início",
        tag: "Quem somos",
        title1: "Inteligência",
        title2: "centrada nas pessoas",
        body: "A FAYAMA.AI nasceu em Dakar de uma constatação simples: a tecnologia não salvará a agricultura se não compreender o agricultor. Criamos ferramentas para quem alimenta África.",
      },
      story: {
        title: "A nossa história",
        body: "Acreditamos que um modelo matemático só tem valor se permitir a uma família antecipar uma seca ou a uma cooperativa vender melhor a sua colheita. A FAYAMA.AI quer pôr os dados ao serviço direto das comunidades, sem jargão, com resultados que se possam verificar no terreno.",
      },
      values: {
        tag: "Os nossos valores",
        title: "O que nos orienta",
        items: [
          {
            title: "A realidade do terreno primeiro",
            desc: "Concebemos as nossas ferramentas para funcionarem onde a conectividade é fraca e os desafios são enormes. Nada de engenhocas: soluções concretas.",
            img: "/images/insight_food_security.webp",
          },
          {
            title: "Atos, não promessas",
            desc: "Queremos medir o nosso sucesso por resultados verificáveis no terreno, e não pelo volume de dados tratados.",
            img: "/images/insight_crop_disease.webp",
          },
          {
            title: "Por e para as pessoas locais",
            desc: "Construímos as nossas soluções com parceiros locais, nas línguas nacionais, e valorizamos os saberes agrícolas tradicionais.",
            img: "/images/fayama_hero_experts.webp",
          },
        ],
      },
      hq: {
        tag: "A nossa sede",
        title: "Dakar, Senegal 🇸🇳",
        body: "Sediada em Dakar, no Senegal, a FAYAMA.AI está em fase piloto. A nossa zona de interesse é o Sahel.",
        explore: "Explorar as nossas operações no terreno",
      },
      cta: {
        title: "Pronto para construir connosco?",
        body: "Governo, ONG, investidor ou investigador: junte-se ao ecossistema FAYAMA.AI.",
      },
    },
    insights: {
      tag: "Investigação",
      title: "O que a investigação mostra",
      sub: "Estudos publicados que orientam o nosso trabalho, com os seus limites. Trata-se de resultados de outras equipas, não de resultados da FAYAMA.AI.",
      read: "Ler o estudo",
      posts: [
        {
          cat: "Aconselhamento digital",
          title: "Aconselhamento por telefone: efeitos reais mas modestos",
          desc: "Em seis estudos, a informação agrícola enviada por telefone aumentou os rendimentos das culturas em cerca de 4 % em média e tornou mais provável a adoção dos insumos recomendados, a um custo muito baixo.",
          date: "Fabregas, Kremer e Schilbach, Science, 2019",
          img: IMG.field,
          url: "https://doi.org/10.1126/science.aay3038",
          featured: true,
        },
        {
          cat: "Mapeamento da pobreza",
          title: "Mapear a pobreza a partir do espaço, com cautela",
          desc: "As imagens de satélite e a aprendizagem automática explicam até 75 % da variação da riqueza local em cinco países africanos. No Togo, a focalização por aprendizagem automática reduziu os erros de exclusão em comparação com a focalização geográfica, mas continuou a ser menos precisa do que um registo social completo.",
          date: "Jean et al., Science, 2016; Aiken et al., Nature, 2022",
          img: IMG.satellite,
          url: "https://doi.org/10.1126/science.aaf7894",
        },
        {
          cat: "Estimativas de rendimento",
          title: "Parcelas pequenas exigem validação no terreno",
          desc: "Em parcelas de milho de pequenos agricultores no Quénia, as estimativas de rendimento por satélite corresponderam às medições de terreno com um R² de 0,4, no máximo, e apenas quando as áreas das parcelas foram medidas com precisão.",
          date: "Burke e Lobell, PNAS, 2017",
          img: IMG.phone,
          url: "https://doi.org/10.1073/pnas.1616919114",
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
      titleLines: ["FAYAMA.AI", "Akili mnemba", "kwa ajili ya SDG"],
      sub: "Tunageuza picha za setilaiti, taarifa za hali ya hewa na data za mashambani kuwa ushauri, tahadhari na maamuzi kwa kilimo cha Afrika.",
      cta1: "Gundua Suluhisho",
      cta2: "Omba Onyesho",
      stats: [
        { num: "309M", label: "Wanakabiliwa na njaa Afrika, 2025 (SOFI 2026)" },
        { num: "20%", label: "Ya wakazi wa Afrika, 2025 (SOFI 2026)" },
        { num: "54.8M", label: "Katika Mgogoro au hali mbaya zaidi, Sahel na Afrika Magharibi, msimu wa uhaba 2026" },
        { num: "2030", label: "Mwaka lengwa wa SDG 2, Kutokomeza Njaa" },
      ],
    },
    problem: {
      tag: "Changamoto",
      title: "Kutarajia migogoro ya chakula",
      body: "Pengo si ukosefu wa rasilimali pekee: ni ukosefu wa taarifa za wakati na za eneo husika. FAYAMA.AI inafanya kazi kugeuza data za setilaiti, hali ya hewa na tafiti kuwa ishara za mapema za hatari ambazo mashirika yanaweza kuzitumia kabla mgogoro haujafikia kilele.",
      cards: [
        { num: "309M", label: "Watu wanaokabiliwa na njaa Afrika mwaka 2025 (FAO et al., SOFI 2026)." },
        { num: "20%", label: "Sehemu ya wakazi wa Afrika wanaokabiliwa na njaa mwaka 2025 (SOFI 2026)." },
        { num: "54.8M", label: "Watu walio katika awamu ya Mgogoro au hali mbaya zaidi katika Sahel, Afrika Magharibi na Kamerun, Juni hadi Agosti 2026 (Cadre Harmonisé). Hakukuwa na uchambuzi halali uliopatikana kwa Burkina Faso." },
        { num: "2030", label: "Mwaka lengwa wa Lengo la Maendeleo Endelevu namba 2. Mradi wetu wa majaribio unalenga ishara za hatari katika ngazi ya kata (commune) ili kusaidia hatua za kutarajia (anticipatory action) nchini Senegal." },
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
          full: "Akili kwa Usalama wa Chakula",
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
          full: "Maarifa Yanayoweza Kutekelezwa",
          desc: "Data bila hatua haina maana. FAYAMA.AI inabadilisha matokeo magumu kuwa dashibodi wazi, muhtasari wa sera na zana za nyanjani.",
        },
      ],
    },
    solutions: {
      tag: "Suluhisho",
      title: "Zana 21, kutoka shambani hadi wizarani",
      sub: "FAYAMA.AI inahudumia mnyororo wote, kutoka shamba hadi maamuzi ya serikali na ya fedha. Kila suluhisho lina mfano wa matumizi ya kawaida, si mradi uliokwisha kufanyika.",
      exampleLabel: "Mfano:",
      pillars: [
        { icon: "userCheck", title: "Utambulisho wa kidijitali wa mkulima", desc: "Wakulima wadogo wengi Afrika hawamo katika daftari lolote la kidijitali, kwa hiyo benki, programu za serikali na mashirika ya misaada hawawaoni. Kwa idhini yake, FAYAMA.AI humtengenezea kila mkulima wasifu uliothibitishwa: mipaka ya mashamba kwa GPS, mazao, ushirika, kumbukumbu za maeneo na mavuno, na lugha anayopendelea. Daftari hili linakamilisha madaftari ya serikali.", example: "Mkulima wa karanga wa Kaffrine anasajili mashamba yake mawili kupitia afisa wa ushirika. Baada ya misimu mitatu anaweza kuonyesha kumbukumbu zake kwa taasisi ya mikopo, badala ya kuanza upya." },
        { icon: "stethoscope", title: "Ushauri wa kilimo kwa mbali", desc: "Mkulima anapoona tatizo kwenye mazao, mtaalamu wa karibu anaweza kuwa umbali wa makumi ya kilomita. Kwa FAYAMA.AI, anatuma picha au ujumbe wa sauti. Mtaalamu anaukagua na kujibu kwa lugha ya mkulima; ikihitajika, fundi anakwenda. Utambuzi wa kiotomatiki kwa picha bado unachunguzwa, lakini usahihi wake hupungua nje ya maabara: hautachukua nafasi ya mtaalamu.", example: "Mkulima wa mboga wa Niayes anaona majani ya nyanya yakigeuka manjano na kujikunja. Anatuma picha na ujumbe wa sauti kwa Kiwolofu; mtaalamu anamjibu kwa Kiwolofu akimweleza dawa na kipimo." },
        { icon: "calendarDays", title: "Kalenda na ushauri wa msimu", desc: "Kabla na wakati wa msimu, FAYAMA.AI hutuma kwa kila mkulima ushauri unaofaa eneo lake: tarehe ya kupanda kulingana na kuanza halisi kwa mvua, aina za mbegu, kiasi cha mbolea kulingana na ramani ya udongo, na wakati wa kupalilia na kuvuna.", example: "Kaya, Burkina Faso, mvua zinachelewa kwa wiki tatu. Wakulima wa mtama wanashauriwa kusubiri mvua ya kutosha kabla ya kupanda na kuchagua mbegu ya muda mfupi." },
        { icon: "satellite", title: "Ufuatiliaji kwa setilaiti", desc: "Tunachambua picha za Sentinel-2, zinazopatikana bure na kusasishwa takriban kila siku tano, pamoja na makadirio ya mvua ya CHIRPS. Miundo yetu hutambua matatizo kama ukosefu wa maji au ukuaji uliochelewa, na hukadiria mavuno kabla ya kuvuna. Kwa mashamba madogo makadirio haya si kamili: tunayahakiki shambani kabla ya kuyatoa.", example: "Mwishoni mwa Agosti, picha zinaonyesha kuwa mashamba kadhaa ya uwele karibu na Mbacké yanakua polepole kuliko miaka mingine. Ushirika unaarifiwa, afisa anahakiki, na makadirio hutolewa baadaye." },
        { icon: "aperture", title: "Ukaguzi wa angani kwa droni", desc: "Setilaiti inaonyesha picha ya jumla. Droni yenye kamera maalumu inaonyesha undani wa sentimita chache: ramani sahihi za mashamba, sehemu zisizoota vizuri au zisizomwagiliwa vizuri, na urekebishaji wa miundo yetu.", example: "Katika mashamba ya mpunga ya bonde la mto Senegal, droni inaonyesha mahali maji yasipogawanyika vizuri. Msimamizi anajua mahali pa kupeleka timu zake." },
        { icon: "mic", title: "Msaidizi wa sauti kwa lugha za kitaifa", desc: "Wakulima wengi hawasomi Kifaransa wala Kiingereza. Msaidizi wa sauti wa FAYAMA.AI hujibu kwa simu kwa Kiwolofu, Kipulaar, Kimooré au Kidioula: utabiri wa mvua, bei za soko, ushauri wa msimu. Maswali asiyoyaweza hupelekwa kwa mtaalamu.", example: "Mkulima wa mahindi wa Koudougou anapiga simu na kuuliza kwa Kimooré kama aweke mbolea wiki hii. Msaidizi anamwambia mvua kubwa inatarajiwa na kumshauri asubiri, ili mbolea isisombwe." },
        { icon: "droplets", title: "Maji na umwagiliaji", desc: "Picha za setilaiti husaidia kukadiria maji yanayotumiwa na mazao, shamba kwa shamba. FAYAMA.AI huzitumia kushauri ratiba za umwagiliaji na kutambua mashamba yanayopata maji mengi au machache mno.", example: "Katika eneo la umwagiliaji la bonde la mto Senegal, ramani inaonyesha mashamba ya mwisho wa mfereji yanakosa maji huku mengine yamefurika. Msimamizi anapanga upya zamu." },
        { icon: "pawPrint", title: "Ufugaji na malisho", desc: "Ufugaji unategemewa na familia nyingi za Sahel. FAYAMA.AI hufuatilia malisho na mabwawa kwa setilaiti, na huwaambia wafugaji kwa ujumbe wa sauti mahali ambapo nyasi na maji bado vinapatikana.", example: "Mwishoni mwa kiangazi, mfugaji wa Ferlo hupokea orodha ya malisho yaliyobaki ndani ya kilomita 50. Anaepuka kupeleka mifugo mahali palipokwisha malisho." },
        { icon: "bookOpen", title: "Akili mnemba na maarifa ya jadi", desc: "Kwa vizazi vingi wakulima wameangalia ishara ambazo data haizioni kila mara: maua ya miti fulani, tabia za wadudu, rangi ya udongo. Tunakusanya maarifa hayo pamoja na jamii, tunayalinganisha na vipimo, na kutumia yale yanayothibitika.", example: "Katika eneo la Kolda, wakulima wenye uzoefu hutabiri mvua kwa maua ya miti fulani. Tunalinganisha uchunguzi huo na rekodi za mvua za miaka kadhaa." },
        { icon: "activity", title: "Tathmini za matokeo", desc: "Kupima matokeo halisi ya programu ya kilimo au chakula kwa kulinganisha wanufaika na kundi la ulinganisho, ili kujua kinachofanya kazi na mahali pa kuelekeza rasilimali.", example: "Programu ya mbegu bora inataka kujua kama mavuno yameongezeka kweli. Kwa misimu miwili tunalinganisha wanufaika na wakulima wanaofanana nao ambao hawakuzipata." },
        { icon: "network", title: "Uigaji wa ngazi ya nchi", desc: "Kujaribu hali mbalimbali katika nchi au eneo, kama mvua kupungua au pembejeo kupanda bei, ili kuona mapema athari zake kwa uzalishaji na bei.", example: "Mvua ikipungua kwa 20% katika eneo la karanga, tani ngapi zingekosekana, na wilaya zipi zingeathirika kwanza?" },
        { icon: "microscope", title: "Uigaji wa ngazi ya kaya", desc: "Kutambua kaya na vyama vya ushirika ambavyo vingeathirika zaidi katika hali fulani, ili kuelekeza misaada na mikopo.", example: "Bei ya mbolea ikipanda kwa 30%, kaya zipi zingepunguza mbolea hadi kupoteza sehemu ya mavuno? Hizo ndizo programu ya msaada inapaswa kuzifikia kwanza." },
        { icon: "sprout", title: "Ufuatiliaji wa usalama wa chakula", desc: "Kufuatilia mazao, mvua na bei za vyakula vya msingi kila wakati, na kutoa utabiri wa siku 90 kwa kila eneo, pamoja na kiwango cha kutokuwa na uhakika.", example: "Mwezi Septemba, kuchelewa kwa mvua na kupanda kwa bei ya uwele kunaonyesha kuwa mkoa fulani unaweza kupata miezi migumu, muda mrefu kabla ya utafiti unaofuata." },
        { icon: "mapPinned", title: "Kulenga umaskini", desc: "Kutengeneza viashiria vya hatari kutokana na tafiti za karibuni na picha za setilaiti, ili kusaidia kuwatambua wanufaika wa programu za hifadhi ya jamii. Uamuzi wa mwisho hufanywa na binadamu.", example: "Kwa programu ya kutoa fedha, ramani inaonyesha vijiji vya kutembelea kwanza; orodha huhakikiwa baadaye na kamati za wenyeji." },
        { icon: "waves", title: "Tahadhari za hali ya hewa", desc: "Kugundua mafuriko kwa setilaiti, kuchora ramani za maeneo ya hatari na kufikisha tahadhari za mamlaka za hali ya hewa za kitaifa (ANACIM, ANAM) kwa watu wanaohusika.", example: "Baada ya mvua kubwa karibu na Ouagadougou, picha zinaonyesha mashamba yaliyofurika; tahadhari rasmi hutumwa kwa SMS na ujumbe wa sauti kwa wakulima wa jirani." },
        { icon: "landmark", title: "Alama ya mkopo wa kilimo", desc: "Kukadiria uwezo wa mkulima au kikundi kulipa mkopo kutokana na mashamba, mavuno yaliyopita na hatari za eneo. Alama humsaidia mkopeshaji; uamuzi unabaki kuwa wake.", example: "Taasisi ya mikopo midogo ya Thiès inasita kukopesha kikundi cha wanawake wakulima wa mboga wasio na hati ya ardhi. Alama, iliyotokana na misimu mitatu ya ufuatiliaji, inasaidia kuamua kiasi na muda." },
        { icon: "shieldCheck", title: "Viashiria vya bima ya kilimo", desc: "Kukokotoa kwa kila eneo viashiria vya mvua, uoto au mavuno vinavyowezesha malipo ya bima, bila kukagua kila shamba.", example: "Mkataba unasema malipo yatolewe mvua ya Julai ikiwa chini ya kiwango fulani. Kiashiria kinaonyesha upungufu na kampuni ya bima huwalipa wakulima wote waliokata bima." },
        { icon: "lineChart", title: "Taarifa za soko", desc: "Kutabiri mwenendo wa bei katika masoko ya karibu, kuchambua minyororo ya thamani na kuwaunganisha wanunuzi na wauzaji.", example: "Kikundi cha wakulima wa vitunguu wa Niayes kinajua kuwa bei hupanda wiki chache baada ya kilele cha mavuno. Kinauza kidogo kidogo badala ya kuuza yote kwa bei ya chini." },
        { icon: "packageCheck", title: "Ufuatiliaji wa asili ya mazao", desc: "Kuunganisha kila shehena iliyouzwa na mashamba ilikotoka na mbinu zilizotumika, ili kujibu mahitaji ya wanunuzi na vyeti.", example: "Ushirika wa ufuta wa Burkina Faso humpa mnunuzi faili linaloonyesha mashamba ya kila shehena na kwamba hakuna ukataji miti wa karibuni unaoonekana kwenye picha." },
        { icon: "warehouse", title: "Mavuno na uhifadhi", desc: "Kutumia makadirio ya mavuno kupanga ukusanyaji, usafirishaji na uhifadhi, na kupunguza upotevu baada ya mavuno.", example: "Wiki sita kabla ya mavuno ya mahindi karibu na Bobo-Dioulasso, ushirika unajua kiasi kinachotarajiwa katika kila kijiji na unaagiza mapema malori na magunia yasiyopitisha hewa." },
        { icon: "leaf", title: "Mikopo ya kaboni", desc: "Kupima, kwa mbinu zinazotambulika, kaboni iliyohifadhiwa na miti na udongo wa mashamba, ili kuandaa miradi inayoweza kuthibitishwa na chombo huru.", example: "Katika eneo la karanga, wakulima hulinda miche ya kadd (Faidherbia albida). Picha zetu hupima ongezeko la miti, msingi wa mradi wa kaboni wa baadaye." },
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
    tech: {
      tag: "Teknolojia",
      title: "Jinsi FAYAMA.AI Inavyofanya Kazi",
      sub: "AI ya kisasa katika makutano ya usalama wa chakula, kupunguza umaskini na ubadilishaji wa kilimo, inayomilikiwa ndani, Afrika kwanza.",
      features: [
        "Data huria za satelaiti na tabianchi (Sentinel-2, CHIRPS, ERA5, WaPOR) zikiunganishwa na tafiti za nyanjani",
        "Mifano ya ulengaji wa umaskini iliyofunzwa kwa tafiti za kaya za Afrika, ikikaguliwa na binadamu",
        "Utabiri unaothibitishwa dhidi ya vipimo vya shambani kabla ya kushirikiwa",
        "Mitazamo ya usalama wa chakula ya siku 90 inayochapishwa pamoja na kiwango chake cha kutokuwa na uhakika",
        "Muundo unaotanguliza matumizi bila intaneti (offline-first) kwa maeneo ya vijijini yenye mtandao hafifu",
        "Ushauri kwa SMS na sauti kwa lugha za wenyeji",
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
          name: "Safu ya Maarifa",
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
          desc: "Viashiria vilivyowekwa tangu mwanzo, watumiaji hai, vikundi linganishi",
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
    about: {
      hero: {
        back: "Rudi Mwanzo",
        tag: "Sisi ni Nani",
        title1: "Akili",
        title2: "inayomweka binadamu mbele",
        body: "FAYAMA.AI ilianzishwa Dakar kutokana na ukweli rahisi: teknolojia haitaokoa kilimo ikiwa haimwelewi mkulima. Tunatengeneza zana kwa ajili ya wale wanaolisha Afrika.",
      },
      story: {
        title: "Historia Yetu",
        body: "Tunaamini kwamba mfano wa kihisabati una thamani tu ikiwa unaiwezesha familia kutarajia ukame au chama cha ushirika kuuza mavuno yake kwa bei bora. FAYAMA.AI inalenga kuweka data moja kwa moja katika huduma ya jamii, bila lugha ngumu, na matokeo yanayoweza kuthibitishwa shambani.",
      },
      values: {
        tag: "Maadili Yetu",
        title: "Kinachotuongoza",
        items: [
          {
            title: "Hali Halisi ya Shambani Kwanza",
            desc: "Tunabuni zana zetu zifanye kazi mahali ambapo mtandao ni dhaifu na changamoto ni kubwa. Hakuna mapambo, ni suluhisho halisi tu.",
            img: "/images/insight_food_security.webp",
          },
          {
            title: "Vitendo, Si Ahadi",
            desc: "Tunalenga kupima mafanikio yetu kwa matokeo yanayoweza kuthibitishwa shambani, si kwa wingi wa data tunayochakata.",
            img: "/images/insight_crop_disease.webp",
          },
          {
            title: "Na Wenyeji, kwa Wenyeji",
            desc: "Tunajenga suluhisho zetu pamoja na washirika wa ndani, kwa lugha za kitaifa, na tunathamini maarifa ya jadi ya kilimo.",
            img: "/images/fayama_hero_experts.webp",
          },
        ],
      },
      hq: {
        tag: "Makao Makuu Yetu",
        title: "Dakar, Senegali 🇸🇳",
        body: "Ikiwa na makao yake Dakar, Senegali, FAYAMA.AI iko katika awamu ya majaribio. Eneo letu la kipaumbele ni Sahel.",
        explore: "Gundua shughuli zetu za nyanjani",
      },
      cta: {
        title: "Uko Tayari Kujenga Pamoja Nasi?",
        body: "Iwe wewe ni serikali, NGO, mwekezaji au mtafiti: jiunge na mfumo wa FAYAMA.AI.",
      },
    },
    insights: {
      tag: "Utafiti",
      title: "Utafiti unaonyesha nini",
      sub: "Tafiti zilizochapishwa zinazoongoza kazi yetu, pamoja na mipaka yake. Haya ni matokeo ya timu nyingine, si matokeo ya FAYAMA.AI.",
      read: "Soma utafiti",
      posts: [
        {
          cat: "Ushauri wa kidijitali",
          title: "Ushauri kwa simu: athari halisi lakini za wastani",
          desc: "Katika tafiti sita, taarifa za kilimo zilizotumwa kwa simu ziliongeza mavuno kwa takriban 4% kwa wastani na kuongeza uwezekano wa kutumia pembejeo zilizopendekezwa, kwa gharama ndogo sana.",
          date: "Fabregas, Kremer na Schilbach, Science, 2019",
          img: IMG.field,
          url: "https://doi.org/10.1126/science.aay3038",
          featured: true,
        },
        {
          cat: "Ramani za umaskini",
          title: "Kuchora ramani ya umaskini kutoka angani, kwa uangalifu",
          desc: "Picha za satelaiti na ujifunzaji wa mashine (machine learning) zinaeleza hadi 75% ya tofauti za utajiri wa maeneo katika nchi tano za Afrika. Nchini Togo, ulengaji kwa ujifunzaji wa mashine ulipunguza makosa ya kuwaacha nje wanaostahili ikilinganishwa na ulengaji wa kijiografia, lakini ulibaki kuwa na usahihi mdogo kuliko sajili kamili ya kijamii.",
          date: "Jean et al., Science, 2016; Aiken et al., Nature, 2022",
          img: IMG.satellite,
          url: "https://doi.org/10.1126/science.aaf7894",
        },
        {
          cat: "Makadirio ya mavuno",
          title: "Mashamba madogo yanahitaji uthibitisho wa shambani",
          desc: "Katika mashamba madogo ya mahindi nchini Kenya, makadirio ya mavuno kwa satelaiti yalilingana na vipimo vya shambani kwa R² ya 0.4 kwa kiwango cha juu kabisa, na hilo pale tu ukubwa wa mashamba ulipopimwa kwa usahihi.",
          date: "Burke na Lobell, PNAS, 2017",
          img: IMG.phone,
          url: "https://doi.org/10.1073/pnas.1616919114",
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
      tagline: "Akili kwa Afrika Isiyo na Njaa",
      rights: "© 2026 FAYAMA.AI",
      location: "🇸🇳 Dakar, Senegal",
    },
  },
};
