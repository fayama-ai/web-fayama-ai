// FAYAMA.AI roadmap 2027-2028: public summary of the internal action plan.
// Wolof uses the French text until a native speaker reviews a translation, as elsewhere on the site.
// The Kiswahili text needs a review by a native speaker.

import type { Lang } from "@/lib/content";

export interface RoadmapContent {
  nav: string;
  tag: string;
  title: string;
  sub: string;
  focus: { title: string; desc: string }[];
  timelineTitle: string;
  timeline: { period: string; title: string; desc: string }[];
  principlesTitle: string;
  principles: { title: string; desc: string }[];
  ctaTitle: string;
  ctaBody: string;
  cta: string;
}

const en: RoadmapContent = {
  nav: "Roadmap",
  tag: "Roadmap 2027-2028",
  title: "Our focus for 2027-2028",
  sub: "Over the next two years we are concentrating on one service, tested with farmers and built into the systems that already serve them.",
  focus: [
    { title: "One flagship service", desc: "Agro-climatic alerts and yield forecasts at municipality and cooperative level, delivered by SMS and voice message in local languages." },
    { title: "Open data", desc: "Sentinel-2 imagery, CHIRPS rainfall, ERA5 reanalysis and WaPOR indicators, combined with field surveys." },
    { title: "Validated in the field", desc: "Pilots with cooperatives in Senegal and Burkina Faso during the 2027 rainy season, measuring forecast errors before any scale-up." },
    { title: "Built into existing systems", desc: "Open interfaces to work with national meteorological, statistical and agricultural advisory services, connecting to existing public tools rather than adding one more app. Outputs documented against official statistics quality assurance frameworks and reported in the public indicators of national strategies and the CAADP biennial review." },
  ],
  timelineTitle: "Key steps",
  timeline: [
    { period: "Early 2027", title: "Partnerships and data", desc: "Data-sharing agreements with national institutions and cooperatives, and an automated open-data pipeline." },
    { period: "Rainy season 2027", title: "Field pilots", desc: "Pilots with cooperatives in Senegal and Burkina Faso, with alerts in local languages." },
    { period: "End of 2027", title: "Validation", desc: "Forecasts compared with official statistics and field measurements; results shared with partners, including what did not work." },
    { period: "2028", title: "Scale-up", desc: "Wider roll-out with public partners and preparation of deployment in other African countries." },
  ],
  principlesTitle: "How we work",
  principles: [
    { title: "Offline first", desc: "SMS, USSD and voice messages so that farmers without a smartphone or a good connection are not left out." },
    { title: "Data protection", desc: "Farmers' consent, and every data processing activity declared to or authorised by national authorities before it starts." },
    { title: "Honest about uncertainty", desc: "Forecasts are shown with their margin of error, tested for bias, and reviewed by people for high-stakes decisions." },
    { title: "Data sovereignty", desc: "Tools designed so they can run on our institutional partners' own infrastructure, so microdata never leave the institution." },
  ],
  ctaTitle: "Work with us",
  ctaBody: "Institutions, cooperatives, researchers and funders interested in these pilots: we are looking for partners.",
  cta: "Become a partner",
};

const fr: RoadmapContent = {
  nav: "Feuille de route",
  tag: "Feuille de route 2027-2028",
  title: "Nos orientations 2027-2028",
  sub: "Pendant deux ans, nous concentrons nos efforts sur un seul service, testé avec les producteurs et intégré aux systèmes qui les accompagnent déjà.",
  focus: [
    { title: "Un service phare", desc: "Des alertes agro-climatiques et des prévisions de rendement à l'échelle de la commune et de la coopérative, diffusées par SMS et message vocal en langues locales." },
    { title: "Des données ouvertes", desc: "Images Sentinel-2, pluviométrie CHIRPS, réanalyse ERA5 et indicateurs WaPOR, combinées aux enquêtes de terrain." },
    { title: "Validé sur le terrain", desc: "Des pilotes avec des coopératives au Sénégal et au Burkina Faso pendant la saison des pluies 2027, avec une mesure des erreurs de prévision avant toute mise à l'échelle." },
    { title: "Intégré aux systèmes existants", desc: "Des interfaces ouvertes pour travailler avec les services nationaux de météorologie, de statistique et de conseil agricole, en nous branchant sur les outils publics existants plutôt qu'en ajoutant une application de plus. Des résultats documentés selon les cadres d'assurance qualité de la statistique officielle et exprimés dans les indicateurs publics des stratégies nationales et de la revue biennale du PDDAA." },
  ],
  timelineTitle: "Les grandes étapes",
  timeline: [
    { period: "Début 2027", title: "Partenariats et données", desc: "Conventions de partage de données avec les institutions nationales et les coopératives, et chaîne automatisée de données ouvertes." },
    { period: "Saison des pluies 2027", title: "Pilotes de terrain", desc: "Pilotes avec des coopératives au Sénégal et au Burkina Faso, avec des alertes en langues locales." },
    { period: "Fin 2027", title: "Validation", desc: "Prévisions comparées aux statistiques officielles et aux mesures de terrain ; résultats partagés avec les partenaires, y compris ce qui n'a pas fonctionné." },
    { period: "2028", title: "Passage à l'échelle", desc: "Déploiement élargi avec des partenaires publics et préparation d'un déploiement dans d'autres pays africains." },
  ],
  principlesTitle: "Notre façon de travailler",
  principles: [
    { title: "Hors ligne d'abord", desc: "SMS, USSD et messages vocaux, pour que les producteurs sans smartphone ni bonne connexion ne soient pas laissés de côté." },
    { title: "Protection des données", desc: "Consentement des producteurs, et chaque traitement de données déclaré ou autorisé auprès des autorités nationales avant son lancement." },
    { title: "Transparence sur l'incertitude", desc: "Des prévisions présentées avec leur marge d'erreur, testées pour détecter les biais, et revues par des personnes pour les décisions importantes." },
    { title: "Souveraineté des données", desc: "Des outils conçus pour pouvoir être installés chez nos partenaires institutionnels, afin que les microdonnées ne quittent pas l'institution." },
  ],
  ctaTitle: "Travailler avec nous",
  ctaBody: "Institutions, coopératives, chercheurs et bailleurs intéressés par ces pilotes : nous cherchons des partenaires.",
  cta: "Devenir partenaire",
};

const es: RoadmapContent = {
  nav: "Hoja de ruta",
  tag: "Hoja de ruta 2027-2028",
  title: "Nuestras prioridades para 2027-2028",
  sub: "Durante los próximos dos años concentramos nuestro trabajo en un solo servicio, probado con los agricultores e integrado en los sistemas que ya los acompañan.",
  focus: [
    { title: "Un servicio principal", desc: "Alertas agroclimáticas y previsiones de rendimiento a nivel de municipio y cooperativa, enviadas por SMS y mensaje de voz en lenguas locales." },
    { title: "Datos abiertos", desc: "Imágenes Sentinel-2, lluvias CHIRPS, reanálisis ERA5 e indicadores WaPOR, combinados con encuestas de campo." },
    { title: "Validado en el terreno", desc: "Pilotos con cooperativas en Senegal y Burkina Faso durante la temporada de lluvias de 2027, midiendo los errores de previsión antes de cualquier ampliación." },
    { title: "Integrado en los sistemas existentes", desc: "Interfaces abiertas para trabajar con los servicios nacionales de meteorología, estadística y extensión agrícola, conectándonos a las herramientas públicas existentes en lugar de añadir una aplicación más. Resultados documentados según los marcos de aseguramiento de la calidad de la estadística oficial y expresados en los indicadores públicos de las estrategias nacionales y de la revisión bienal del CAADP." },
  ],
  timelineTitle: "Etapas clave",
  timeline: [
    { period: "Inicios de 2027", title: "Alianzas y datos", desc: "Acuerdos de intercambio de datos con instituciones nacionales y cooperativas, y una cadena automatizada de datos abiertos." },
    { period: "Temporada de lluvias 2027", title: "Pilotos de campo", desc: "Pilotos con cooperativas en Senegal y Burkina Faso, con alertas en lenguas locales." },
    { period: "Finales de 2027", title: "Validación", desc: "Previsiones comparadas con estadísticas oficiales y mediciones de campo; resultados compartidos con los socios, incluido lo que no funcionó." },
    { period: "2028", title: "Ampliación", desc: "Despliegue más amplio con socios públicos y preparación del despliegue en otros países africanos." },
  ],
  principlesTitle: "Cómo trabajamos",
  principles: [
    { title: "Primero sin conexión", desc: "SMS, USSD y mensajes de voz, para no dejar fuera a los agricultores sin smartphone ni buena conexión." },
    { title: "Protección de datos", desc: "Consentimiento de los agricultores, y cada tratamiento de datos declarado o autorizado por las autoridades nacionales antes de empezar." },
    { title: "Transparencia sobre la incertidumbre", desc: "Previsiones presentadas con su margen de error, evaluadas para detectar sesgos y revisadas por personas en las decisiones importantes." },
    { title: "Soberanía de los datos", desc: "Herramientas diseñadas para poder instalarse en la infraestructura de nuestros socios institucionales, de modo que los microdatos no salgan de la institución." },
  ],
  ctaTitle: "Trabaje con nosotros",
  ctaBody: "Instituciones, cooperativas, investigadores y financiadores interesados en estos pilotos: buscamos socios.",
  cta: "Ser socio",
};

const pt: RoadmapContent = {
  nav: "Roteiro",
  tag: "Roteiro 2027-2028",
  title: "As nossas prioridades para 2027-2028",
  sub: "Nos próximos dois anos concentramos o nosso trabalho num único serviço, testado com os agricultores e integrado nos sistemas que já os acompanham.",
  focus: [
    { title: "Um serviço principal", desc: "Alertas agroclimáticos e previsões de rendimento ao nível do município e da cooperativa, enviados por SMS e mensagem de voz em línguas locais." },
    { title: "Dados abertos", desc: "Imagens Sentinel-2, precipitação CHIRPS, reanálise ERA5 e indicadores WaPOR, combinados com inquéritos de campo." },
    { title: "Validado no terreno", desc: "Pilotos com cooperativas no Senegal e no Burkina Faso durante a estação das chuvas de 2027, medindo os erros de previsão antes de qualquer expansão." },
    { title: "Integrado nos sistemas existentes", desc: "Interfaces abertas para trabalhar com os serviços nacionais de meteorologia, estatística e extensão agrícola, ligando-nos às ferramentas públicas existentes em vez de acrescentar mais uma aplicação. Resultados documentados segundo os quadros de garantia da qualidade da estatística oficial e expressos nos indicadores públicos das estratégias nacionais e da revisão bienal do CAADP." },
  ],
  timelineTitle: "Etapas principais",
  timeline: [
    { period: "Início de 2027", title: "Parcerias e dados", desc: "Acordos de partilha de dados com instituições nacionais e cooperativas, e uma cadeia automatizada de dados abertos." },
    { period: "Estação das chuvas 2027", title: "Pilotos de campo", desc: "Pilotos com cooperativas no Senegal e no Burkina Faso, com alertas em línguas locais." },
    { period: "Final de 2027", title: "Validação", desc: "Previsões comparadas com estatísticas oficiais e medições de campo; resultados partilhados com os parceiros, incluindo o que não funcionou." },
    { period: "2028", title: "Expansão", desc: "Implementação mais ampla com parceiros públicos e preparação da implementação noutros países africanos." },
  ],
  principlesTitle: "Como trabalhamos",
  principles: [
    { title: "Primeiro sem ligação", desc: "SMS, USSD e mensagens de voz, para não deixar de fora os agricultores sem smartphone ou boa ligação." },
    { title: "Proteção de dados", desc: "Consentimento dos agricultores, e cada tratamento de dados declarado ou autorizado pelas autoridades nacionais antes de começar." },
    { title: "Transparência sobre a incerteza", desc: "Previsões apresentadas com a sua margem de erro, testadas para detetar enviesamentos e revistas por pessoas nas decisões importantes." },
    { title: "Soberania dos dados", desc: "Ferramentas concebidas para poderem ser instaladas na infraestrutura dos nossos parceiros institucionais, para que os microdados não saiam da instituição." },
  ],
  ctaTitle: "Trabalhe connosco",
  ctaBody: "Instituições, cooperativas, investigadores e financiadores interessados nestes pilotos: procuramos parceiros.",
  cta: "Tornar-se parceiro",
};

const sw: RoadmapContent = {
  nav: "Mpango",
  tag: "Mpango wa 2027-2028",
  title: "Vipaumbele vyetu kwa 2027-2028",
  sub: "Katika miaka miwili ijayo tunaelekeza nguvu zetu kwenye huduma moja, inayojaribiwa pamoja na wakulima na kuunganishwa na mifumo ambayo tayari inawahudumia.",
  focus: [
    { title: "Huduma moja kuu", desc: "Tahadhari za kilimo na hali ya hewa na utabiri wa mavuno katika ngazi ya manispaa na chama cha ushirika, zinazotumwa kwa SMS na ujumbe wa sauti kwa lugha za wenyeji." },
    { title: "Data huria", desc: "Picha za Sentinel-2, mvua kutoka CHIRPS, uchambuzi upya wa ERA5 na viashiria vya WaPOR, vikiunganishwa na tafiti za uwandani." },
    { title: "Imethibitishwa uwandani", desc: "Majaribio na vyama vya ushirika nchini Senegal na Burkina Faso wakati wa msimu wa mvua wa 2027, yakipima makosa ya utabiri kabla ya upanuzi wowote." },
    { title: "Imeunganishwa na mifumo iliyopo", desc: "Violesura huria vya kufanya kazi na huduma za kitaifa za hali ya hewa, takwimu na ushauri wa kilimo, kwa kuunganisha na zana za umma zilizopo badala ya kuongeza programu nyingine. Matokeo yaliyoandikwa kulingana na mifumo ya uhakikisho wa ubora wa takwimu rasmi na kuripotiwa kwa viashiria vya umma vya mikakati ya kitaifa na mapitio ya kila miaka miwili ya CAADP." },
  ],
  timelineTitle: "Hatua muhimu",
  timeline: [
    { period: "Mwanzoni mwa 2027", title: "Ushirikiano na data", desc: "Makubaliano ya kubadilishana data na taasisi za kitaifa na vyama vya ushirika, pamoja na mfumo wa kiotomatiki wa data huria." },
    { period: "Msimu wa mvua 2027", title: "Majaribio ya uwandani", desc: "Majaribio na vyama vya ushirika nchini Senegal na Burkina Faso, yenye tahadhari kwa lugha za wenyeji." },
    { period: "Mwishoni mwa 2027", title: "Uthibitishaji", desc: "Utabiri unalinganishwa na takwimu rasmi na vipimo vya uwandani; matokeo yanashirikiwa na washirika, ikiwemo yale ambayo hayakufanikiwa." },
    { period: "2028", title: "Upanuzi", desc: "Utekelezaji mpana zaidi pamoja na washirika wa umma, na maandalizi ya kupeleka huduma katika nchi nyingine za Afrika." },
  ],
  principlesTitle: "Jinsi tunavyofanya kazi",
  principles: [
    { title: "Bila mtandao kwanza", desc: "SMS, USSD na ujumbe wa sauti, ili wakulima wasio na simu janja au mtandao mzuri wasiachwe nyuma." },
    { title: "Ulinzi wa data", desc: "Ridhaa ya wakulima, na kila uchakataji wa data kutangazwa au kuidhinishwa na mamlaka za kitaifa kabla haujaanza." },
    { title: "Uwazi kuhusu kutokuwa na uhakika", desc: "Utabiri unaonyeshwa pamoja na kiwango chake cha makosa, unajaribiwa kubaini upendeleo, na unakaguliwa na watu kwa maamuzi muhimu." },
    { title: "Mamlaka juu ya data", desc: "Zana zilizoundwa ili ziweze kusakinishwa kwenye miundombinu ya washirika wetu wa kitaasisi, ili data ghafi (microdata) zisitoke nje ya taasisi." },
  ],
  ctaTitle: "Fanya kazi nasi",
  ctaBody: "Taasisi, vyama vya ushirika, watafiti na wafadhili wanaovutiwa na majaribio haya: tunatafuta washirika.",
  cta: "Kuwa mshirika",
};

export const ROADMAP: Record<Lang, RoadmapContent> = { en, fr, wo: fr, es, pt, sw };

export function getRoadmap(lang: Lang): RoadmapContent {
  return ROADMAP[lang] ?? ROADMAP.en;
}
