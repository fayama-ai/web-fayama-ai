// FAYAMA.AI verifiable data agents, shown on the About page.
// Same content as the public GitHub profile (github.com/fayama-ai). Repository names stay untranslated.
// Wolof uses the French text until a native speaker reviews a translation, as elsewhere on the site.
// The Kiswahili text needs a review by a native speaker.

import type { Lang } from "@/lib/content";

export interface AgentsContent {
  tag: string;
  title: string;
  sub: string;
  principles: { title: string; desc: string }[];
  examplesTitle: string;
  examples: { repo: string; domain: string }[];
  /** Alt text of each screenshot, before the agent's domain. */
  shotLabel: string;
  shotsNote: string;
  note: string;
  /** Agents chosen for 2027, not built yet: no screenshot, no public repository. */
  upcomingTitle: string;
  upcoming: { title: string; desc: string }[];
  upcomingNote: string;
}

const REPOS = [
  "ensa-chad-data-assistant",
  "wfp-chad-data-assistant",
  "mdo-niger-assistant",
  "ituri-assistant",
] as const;

export const AGENT_REPO_URL = (repo: string) => `https://github.com/Abson-dev/${repo}`;
// One screenshot per agent, from the README of its repository (invented data, scripted reply), 1200 x 921, cropped to the answer column.
export const AGENT_SHOT = (repo: string) => `/images/agents/${repo}.webp`;

function examples(domains: [string, string, string, string]) {
  return REPOS.map((repo, i) => ({ repo, domain: domains[i] }));
}

const en: AgentsContent = {
  tag: "AI agents",
  title: "Verifiable data agents",
  sub: "Our team builds AI assistants that answer questions, in French or English, about food security and public health data. Every answer is traceable.",
  principles: [
    { title: "Read-only tools", desc: "The model reads aggregate data through tools that cannot change anything or run code." },
    { title: "Figures from the tools", desc: "Numbers come from the tools, and each answer lists the tool calls behind it." },
    { title: "Visible cautions", desc: "Known limits of the data are shown under every answer, whatever the model writes." },
    { title: "No individual data", desc: "No household or patient record is sent to the model." },
  ],
  examplesTitle: "Examples",
  examples: examples([
    "Food security surveys in Chad",
    "Resilience surveys in Chad",
    "Disease surveillance in Niger",
    "Disease surveillance in Ituri, DRC",
  ]),
  shotLabel: "Screenshot on invented data",
  shotsNote: "The screenshots use invented data: no figure in them is real.",
  note: "These are prototypes under evaluation. The repositories hold code and documentation, never the data.",
  upcomingTitle: "In preparation",
  upcoming: [
    { title: "Food security analysis", desc: "For national food security information services and their partners: survey indicators, comparisons between rounds of the same season, and tables for Cadre Harmonisé analysis. Phase classification stays with the national analysis teams." },
    { title: "Agro-climatic alerts", desc: "Explains alerts and yield forecasts by commune, always with their uncertainty, and drafts SMS bulletins that a person approves before anything is sent. It makes no weather forecasts: these come from national meteorological services." },
    { title: "Survey harmonisation", desc: "Proposes how the variables of a new survey round match earlier rounds and flags changes in definitions. A person reviews every proposal. It reads questionnaires and metadata only." },
  ],
  upcomingNote: "These three agents are being designed and none is in use yet. They follow the same principles as the examples above.",
};

const fr: AgentsContent = {
  tag: "Agents IA",
  title: "Agents de données vérifiables",
  sub: "Notre équipe développe des assistants IA qui répondent, en français ou en anglais, à des questions sur des données de sécurité alimentaire et de santé publique. Chaque réponse est traçable.",
  principles: [
    { title: "Outils en lecture seule", desc: "Le modèle lit des données agrégées par des outils qui ne peuvent rien modifier ni exécuter de code." },
    { title: "Chiffres issus des outils", desc: "Les chiffres viennent des outils, et chaque réponse liste les appels qui la fondent." },
    { title: "Mises en garde visibles", desc: "Les limites connues des données s'affichent sous chaque réponse, quoi que le modèle écrive." },
    { title: "Aucune donnée individuelle", desc: "Aucune donnée de ménage ou de patient n'est transmise au modèle." },
  ],
  examplesTitle: "Exemples",
  examples: examples([
    "Enquêtes de sécurité alimentaire au Tchad",
    "Enquêtes de résilience au Tchad",
    "Surveillance des maladies au Niger",
    "Surveillance épidémiologique en Ituri (RDC)",
  ]),
  shotLabel: "Capture d'écran sur des données inventées",
  shotsNote: "Les captures d'écran utilisent des données inventées : aucun chiffre n'y est réel.",
  note: "Ce sont des prototypes en cours d'évaluation. Les dépôts contiennent le code et la documentation, jamais les données.",
  upcomingTitle: "En préparation",
  upcoming: [
    { title: "Analyse de la sécurité alimentaire", desc: "Pour les services nationaux d'information sur la sécurité alimentaire et leurs partenaires : indicateurs d'enquêtes, comparaisons entre cycles de même saison et tableaux pour l'analyse du Cadre Harmonisé. La classification en phases reste aux cellules nationales d'analyse." },
    { title: "Alertes agro-climatiques", desc: "Explique les alertes et les prévisions de rendement par commune, toujours avec leur incertitude, et rédige des projets de bulletins SMS qu'une personne valide avant tout envoi. Il ne produit aucune prévision météorologique : elles viennent des services météorologiques nationaux." },
    { title: "Harmonisation d'enquêtes", desc: "Propose la correspondance entre les variables d'un nouveau cycle d'enquête et celles des cycles précédents, et signale les changements de définition. Une personne révise chaque proposition. Il ne lit que les questionnaires et les métadonnées." },
  ],
  upcomingNote: "Ces trois agents sont en conception et aucun n'est encore utilisé. Ils suivent les mêmes principes que les exemples ci-dessus.",
};

const es: AgentsContent = {
  tag: "Agentes de IA",
  title: "Agentes de datos verificables",
  sub: "Nuestro equipo desarrolla asistentes de IA que responden, en francés o en inglés, a preguntas sobre datos de seguridad alimentaria y salud pública. Cada respuesta es trazable.",
  principles: [
    { title: "Herramientas de solo lectura", desc: "El modelo lee datos agregados mediante herramientas que no pueden modificar nada ni ejecutar código." },
    { title: "Cifras de las herramientas", desc: "Las cifras provienen de las herramientas, y cada respuesta enumera las llamadas en las que se basa." },
    { title: "Advertencias visibles", desc: "Los límites conocidos de los datos se muestran bajo cada respuesta, escriba lo que escriba el modelo." },
    { title: "Ningún dato individual", desc: "No se envía al modelo ningún registro de hogar o de paciente." },
  ],
  examplesTitle: "Ejemplos",
  examples: examples([
    "Encuestas de seguridad alimentaria en Chad",
    "Encuestas de resiliencia en Chad",
    "Vigilancia de enfermedades en Níger",
    "Vigilancia epidemiológica en Ituri (RDC)",
  ]),
  shotLabel: "Captura de pantalla con datos inventados",
  shotsNote: "Las capturas de pantalla usan datos inventados: ninguna cifra es real.",
  note: "Son prototipos en evaluación. Los repositorios contienen el código y la documentación, nunca los datos.",
  upcomingTitle: "En preparación",
  upcoming: [
    { title: "Análisis de la seguridad alimentaria", desc: "Para los servicios nacionales de información sobre seguridad alimentaria y sus socios: indicadores de encuestas, comparaciones entre rondas de la misma temporada y cuadros para el análisis del Cadre Harmonisé. La clasificación por fases sigue a cargo de los equipos nacionales de análisis." },
    { title: "Alertas agroclimáticas", desc: "Explica las alertas y las previsiones de rendimiento por municipio, siempre con su incertidumbre, y redacta boletines SMS que una persona aprueba antes de cualquier envío. No produce previsiones meteorológicas: provienen de los servicios meteorológicos nacionales." },
    { title: "Armonización de encuestas", desc: "Propone la correspondencia entre las variables de una nueva ronda de encuesta y las de rondas anteriores, y señala los cambios de definición. Una persona revisa cada propuesta. Solo lee cuestionarios y metadatos." },
  ],
  upcomingNote: "Estos tres agentes están en diseño y ninguno se usa todavía. Siguen los mismos principios que los ejemplos anteriores.",
};

const pt: AgentsContent = {
  tag: "Agentes de IA",
  title: "Agentes de dados verificáveis",
  sub: "A nossa equipa desenvolve assistentes de IA que respondem, em francês ou em inglês, a perguntas sobre dados de segurança alimentar e saúde pública. Cada resposta é rastreável.",
  principles: [
    { title: "Ferramentas só de leitura", desc: "O modelo lê dados agregados através de ferramentas que não podem alterar nada nem executar código." },
    { title: "Números das ferramentas", desc: "Os números vêm das ferramentas, e cada resposta lista as chamadas em que se baseia." },
    { title: "Avisos visíveis", desc: "Os limites conhecidos dos dados aparecem sob cada resposta, independentemente do que o modelo escreva." },
    { title: "Nenhum dado individual", desc: "Nenhum registo de agregado familiar ou de doente é enviado ao modelo." },
  ],
  examplesTitle: "Exemplos",
  examples: examples([
    "Inquéritos de segurança alimentar no Chade",
    "Inquéritos de resiliência no Chade",
    "Vigilância de doenças no Níger",
    "Vigilância epidemiológica em Ituri (RDC)",
  ]),
  shotLabel: "Captura de ecrã com dados inventados",
  shotsNote: "As capturas de ecrã usam dados inventados: nenhum número é real.",
  note: "São protótipos em avaliação. Os repositórios contêm o código e a documentação, nunca os dados.",
  upcomingTitle: "Em preparação",
  upcoming: [
    { title: "Análise da segurança alimentar", desc: "Para os serviços nacionais de informação sobre segurança alimentar e os seus parceiros: indicadores de inquéritos, comparações entre rondas da mesma estação e quadros para a análise do Cadre Harmonisé. A classificação por fases continua a cargo das equipas nacionais de análise." },
    { title: "Alertas agroclimáticos", desc: "Explica os alertas e as previsões de rendimento por município, sempre com a sua incerteza, e redige boletins SMS que uma pessoa aprova antes de qualquer envio. Não produz previsões meteorológicas: estas vêm dos serviços meteorológicos nacionais." },
    { title: "Harmonização de inquéritos", desc: "Propõe a correspondência entre as variáveis de uma nova ronda de inquérito e as das rondas anteriores, e assinala as mudanças de definição. Uma pessoa revê cada proposta. Só lê questionários e metadados." },
  ],
  upcomingNote: "Estes três agentes estão em conceção e nenhum é ainda utilizado. Seguem os mesmos princípios que os exemplos acima.",
};

const sw: AgentsContent = {
  tag: "Mawakala wa AI",
  title: "Mawakala wa data wanaothibitishika",
  sub: "Timu yetu inatengeneza wasaidizi wa akili bandia wanaojibu maswali, kwa Kifaransa au Kiingereza, kuhusu data za usalama wa chakula na afya ya umma. Kila jibu linaweza kufuatiliwa.",
  principles: [
    { title: "Zana za kusoma tu", desc: "Modeli inasoma data za jumla kupitia zana zisizoweza kubadilisha chochote wala kuendesha msimbo." },
    { title: "Takwimu kutoka kwa zana", desc: "Takwimu zinatoka kwa zana, na kila jibu linaorodhesha miito ya zana iliyotumika." },
    { title: "Tahadhari zinaonekana", desc: "Mipaka inayojulikana ya data inaonyeshwa chini ya kila jibu, bila kujali modeli inaandika nini." },
    { title: "Hakuna data za mtu binafsi", desc: "Hakuna rekodi ya kaya au ya mgonjwa inayotumwa kwa modeli." },
  ],
  examplesTitle: "Mifano",
  examples: examples([
    "Tafiti za usalama wa chakula nchini Chad",
    "Tafiti za ustahimilivu nchini Chad",
    "Ufuatiliaji wa magonjwa nchini Niger",
    "Ufuatiliaji wa magonjwa Ituri (DRC)",
  ]),
  shotLabel: "Picha ya skrini yenye data za kubuni",
  shotsNote: "Picha za skrini zinatumia data za kubuni: hakuna takwimu halisi ndani yake.",
  note: "Hizi ni mifano ya awali inayoendelea kutathminiwa. Hazina zina msimbo na nyaraka tu, kamwe si data.",
  upcomingTitle: "Yanayoandaliwa",
  upcoming: [
    { title: "Uchambuzi wa usalama wa chakula", desc: "Kwa idara za kitaifa za taarifa za usalama wa chakula na washirika wao: viashiria vya tafiti, ulinganisho kati ya awamu za msimu mmoja, na majedwali kwa uchambuzi wa Cadre Harmonisé. Uainishaji wa awamu unabaki kwa timu za kitaifa za uchambuzi." },
    { title: "Tahadhari za kilimo na hali ya hewa", desc: "Hufafanua tahadhari na makadirio ya mavuno kwa kila wilaya, pamoja na kutokuwa na uhakika kwake, na huandaa rasimu za ujumbe mfupi ambazo mtu huidhinisha kabla ya kutumwa. Haitoi utabiri wa hali ya hewa: huo unatoka kwa idara za kitaifa za hali ya hewa." },
    { title: "Kuoanisha tafiti", desc: "Hupendekeza jinsi vigezo vya awamu mpya ya utafiti vinavyolingana na vya awamu zilizopita, na huonyesha mabadiliko ya ufafanuzi. Mtu hupitia kila pendekezo. Husoma hojaji na metadata tu." },
  ],
  upcomingNote: "Mawakala hawa watatu wanaandaliwa na hakuna anayetumika bado. Wanafuata kanuni zilezile za mifano iliyo hapo juu.",
};

export const AGENTS: Record<Lang, AgentsContent> = { en, fr, wo: fr, es, pt, sw };

export function getAgents(lang: Lang): AgentsContent {
  return AGENTS[lang] ?? AGENTS.en;
}
