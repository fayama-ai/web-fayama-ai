const fs = require('fs');
const contentPath = 'src/lib/content.ts';
let contentStr = fs.readFileSync(contentPath, 'utf8');

const aboutEn = `
    about: {
      hero: {
        back: "Back to Home",
        tag: "Who We Are",
        title1: "Intelligence for",
        title2: "a food-secure Africa",
        body: "FAYAMA.AI is an international startup based in Dakar, Senegal. We build artificial intelligence systems that fight food insecurity, transform agriculture, and target poverty across Africa."
      },
      mission: {
        title: "Our Mission",
        body: "Create accessible and effective AI systems that empower governments, development organizations, and African farmers to fight hunger, reduce poverty, and transform agriculture for a prosperous, food-secure Africa."
      },
      vision: {
        title: "Our Vision",
        body: "An Africa where artificial intelligence, data science, and technology serve food security, agricultural sustainability, and economic equity for all."
      },
      values: {
        tag: "Our Values",
        title: "What Drives Us",
        items: [
          {
            title: "Africa First",
            desc: "Every system, every model, every interface is designed from the ground up for African realities: low connectivity, smallholder dominance, data scarcity, and linguistic diversity.",
            gradient: "from-brand to-brand-600",
          },
          {
            title: "Local Ownership",
            desc: "Data, models, and solutions are the intellectual property of FAYAMA.AI — governed, controlled, and operated from Dakar, Senegal. No extraction, full sovereignty.",
            gradient: "from-gold to-gold-400",
          },
          {
            title: "Impact-Driven",
            desc: "Every system is built with clear impact metrics: lives improved, yields increased, resources targeted. We measure what matters and iterate relentlessly.",
            gradient: "from-[#1565C0] to-[#1976D2]",
          },
          {
            title: "Inclusive by Design",
            desc: "We prioritize women farmers, youth, and the most vulnerable communities. Our solutions speak local languages and work offline in the most remote areas.",
            gradient: "from-[#4A148C] to-[#6A1B9A]",
          },
          {
            title: "Open Innovation",
            desc: "We collaborate with governments, universities, international agencies and farmer cooperatives — building an open ecosystem where innovation flows in every direction.",
            gradient: "from-[#00695C] to-[#00897B]",
          },
          {
            title: "Science-Led",
            desc: "Our models are grounded in peer-reviewed research, trained on African agricultural data, and validated through field trials — not lab experiments.",
            gradient: "from-[#6D4C41] to-[#8D6E63]",
          }
        ]
      },
      journey: {
        tag: "Our Journey",
        title: "From Idea to Continental Impact",
        items: [
          { year: "2024", title: "Idea Born", desc: "FAYAMA.AI concept crystallizes in Dakar — a vision to weaponize AI against hunger in Africa." },
          { year: "2025", title: "Foundation", desc: "Legal incorporation, first team hires, early prototypes for food-security forecasting and poverty mapping." },
          { year: "2026", title: "Launch", desc: "Public launch. Field pilots in Senegal. First partnerships with government agencies and NGOs." },
          { year: "2027", title: "Scale", desc: "Expansion to 5+ West African countries. 100K+ farmers reached. Series A funding round." },
          { year: "2030", title: "Vision 2030", desc: "1M+ farmers, 15+ countries, $500M resources targeted. The intelligence layer for African food systems." }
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
        body: "Whether you're a government, NGO, investor, or researcher — join the FAYAMA.AI ecosystem."
      }
    },`;

const aboutFr = `
    about: {
      hero: {
        back: "Retour à l'accueil",
        tag: "Qui sommes-nous",
        title1: "L'intelligence au service",
        title2: "d'une Afrique sans faim",
        body: "FAYAMA.AI est une startup internationale basée à Dakar, au Sénégal. Nous construisons des systèmes d'intelligence artificielle qui combattent l'insécurité alimentaire, transforment l'agriculture et ciblent la pauvreté à travers l'Afrique."
      },
      mission: {
        title: "Notre Mission",
        body: "Créer des systèmes d'IA accessibles et efficaces qui permettent aux gouvernements, aux organisations de développement et aux agriculteurs africains de combattre la faim, réduire la pauvreté et transformer l'agriculture pour une Afrique prospère et sans faim."
      },
      vision: {
        title: "Notre Vision",
        body: "Une Afrique où l'intelligence artificielle, la science des données et la technologie sont au service de la sécurité alimentaire, de la durabilité agricole et de l'équité économique pour tous."
      },
      values: {
        tag: "Nos valeurs",
        title: "Ce qui nous guide",
        items: [
          {
            title: "Afrique d'abord",
            desc: "Chaque système, chaque modèle, chaque interface est conçu dès l'origine pour les réalités africaines : faible connectivité, prédominance des petits exploitants, rareté des données et diversité linguistique.",
            gradient: "from-brand to-brand-600",
          },
          {
            title: "Propriété Locale",
            desc: "Les données, modèles et solutions sont la propriété intellectuelle de FAYAMA.AI — gouvernés, contrôlés et opérés depuis Dakar, Sénégal. Aucune extraction, pleine souveraineté.",
            gradient: "from-gold to-gold-400",
          },
          {
            title: "Impact Mesuré",
            desc: "Chaque système est construit avec des métriques d'impact claires : vies améliorées, rendements augmentés, ressources ciblées. Nous mesurons ce qui compte et itérons sans relâche.",
            gradient: "from-[#1565C0] to-[#1976D2]",
          },
          {
            title: "Inclusif par Nature",
            desc: "Nous priorisons les femmes agricultrices, les jeunes et les communautés les plus vulnérables. Nos solutions parlent les langues locales et fonctionnent hors ligne dans les zones les plus reculées.",
            gradient: "from-[#4A148C] to-[#6A1B9A]",
          },
          {
            title: "Innovation Ouverte",
            desc: "Nous collaborons avec les gouvernements, universités, agences internationales et coopératives agricoles — construisant un écosystème ouvert où l'innovation circule dans toutes les directions.",
            gradient: "from-[#00695C] to-[#00897B]",
          },
          {
            title: "Guidé par la Science",
            desc: "Nos modèles sont fondés sur la recherche scientifique, entraînés sur des données agricoles africaines et validés par des essais de terrain — pas des expériences de laboratoire.",
            gradient: "from-[#6D4C41] to-[#8D6E63]",
          }
        ]
      },
      journey: {
        tag: "Notre parcours",
        title: "De l'idée à l'impact continental",
        items: [
          { year: "2024", title: "L'idée naît", desc: "Le concept FAYAMA.AI cristallise à Dakar — la vision d'armer l'IA contre la faim en Afrique." },
          { year: "2025", title: "Fondation", desc: "Création juridique, premiers recrutements, prototypes de prévision alimentaire et cartographie de la pauvreté." },
          { year: "2026", title: "Lancement", desc: "Lancement public. Pilotes de terrain au Sénégal. Premiers partenariats avec agences gouvernementales et ONG." },
          { year: "2027", title: "Passage à l'échelle", desc: "Expansion à 5+ pays d'Afrique de l'Ouest. 100K+ agriculteurs touchés. Levée de fonds Série A." },
          { year: "2030", title: "Vision 2030", desc: "1M+ agriculteurs, 15+ pays, 500M$ ciblés. La couche d'intelligence des systèmes alimentaires africains." }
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
        body: "Que vous soyez gouvernement, ONG, investisseur ou chercheur — rejoignez l'écosystème FAYAMA.AI."
      }
    }`;

// We inject right before insights: {
// English is the first insights, French is the second, Spanish is the third, Wolof is the fourth.

let parts = contentStr.split('    insights: {');

if (parts.length >= 3) {
  // First match (en)
  parts[0] = parts[0] + aboutEn + '\n';
  
  // Second match (fr)
  parts[1] = parts[1] + aboutFr + '\n';
  
  // We don't have es/wo translations for about yet, so we won't inject there.
  
  fs.writeFileSync(contentPath, parts.join('    insights: {'));
  console.log('Successfully patched content.ts');
} else {
  console.log('Failed to patch content.ts: Could not find insights: {');
}
