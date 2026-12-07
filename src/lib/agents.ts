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
};

export const AGENTS: Record<Lang, AgentsContent> = { en, fr, wo: fr, es, pt, sw };

export function getAgents(lang: Lang): AgentsContent {
  return AGENTS[lang] ?? AGENTS.en;
}
