"use client";

import { useState } from "react";
import senegalPaths from "./senegal-paths.json";

interface Hub {
  name: string;
  role: string;
  x: number;
  y: number;
  desc: {
    en: string;
    fr: string;
    wo: string;
    es: string;
    pt: string;
    sw: string;
  };
}

const HUBS: Hub[] = [
  {
    name: "Dakar",
    role: "Siège Social & Centre IA / HQ & AI Hub",
    x: 30,
    y: 190,
    desc: {
      en: "FAYAMA.AI headquarters, development of machine learning models and server infrastructure.",
      fr: "Siège social de FAYAMA.AI, développement des modèles de machine learning et infrastructures serveurs.",
      wo: "Siège FAYAMA.AI, fi lañuy liggéeyé modèles machine learning ak écosystème serveurs yi.",
      es: "Sede de FAYAMA.AI, desarrollo de modelos de aprendizaje automático e infraestructura de servidores.",
      pt: "Sede da FAYAMA.AI, desenvolvimento de modelos de machine learning e infraestrutura de servidores.",
      sw: "Makao makuu ya FAYAMA.AI, utengenezaji wa mifano ya kujifunza kwa mashine na miundombinu ya seva.",
    },
  },
  {
    name: "Kaolack",
    role: "Hub Intelligence de Marché / Market Intelligence",
    x: 140,
    y: 240,
    desc: {
      en: "Central node for crop price collection, buyer-seller matching analytics and value-chain insights.",
      fr: "Nœud central pour la collecte des prix agricoles, la mise en relation acheteurs-vendeurs et les chaînes de valeur.",
      wo: "Fi lañuy jële xibaar njaaxum alal yi, jokkoo baykat yi ak jëndkat yi.",
      es: "Nodo central para la recolección de precios de cultivos, análisis de compradores-vendedores e información de la cadena de valor.",
      pt: "Nó central para coleta de preços de culturas, análise de compradores-vendedores e informações sobre cadeia de valor.",
      sw: "Kitovu cha kukusanya bei za mazao, uchambuzi wa ulinganishaji wa wanunuzi na wauzaji.",
    },
  },
  {
    name: "Saint-Louis",
    role: "Station Suivi Météo & Sols / Weather & Soil Station",
    x: 200,
    y: 100,
    desc: {
      en: "Geospatial monitoring of irrigated perimeters along the Senegal River and crop health forecasting.",
      fr: "Surveillance géospatiale des périmètres irrigués de la vallée du fleuve Sénégal et prévision de la santé des cultures.",
      wo: "Suivi satellite gox Fleuve Senegaal ak wone woppi mbay mi laata mu sax.",
      es: "Monitoreo geoespacial de perímetros de riego a lo largo del río Senegal y pronóstico de salud de cultivos.",
      pt: "Monitoramento geoespacial de perímetros irrigados ao longo do rio Senegal e previsão da saúde das culturas.",
      sw: "Ufuatiliaji wa kijiografia wa maeneo ya umwagiliaji kando ya Mto Senegal na utabiri wa afya ya mazao.",
    },
  },
  {
    name: "Tambacounda",
    role: "Centre d'Alerte Précoce / Early Warning Center",
    x: 350,
    y: 270,
    desc: {
      en: "Geospatial AI node tracking vulnerability, poverty targeting and early warning systems for eastern zones.",
      fr: "Nœud d'IA géospatiale pour le suivi de la vulnérabilité, ciblage de la pauvreté et alertes de sécurité alimentaire.",
      wo: "Nataalu satellite cibla ñak, vulnérabilité mapping ak prévisions dund ngir zone Est.",
      es: "Nodo de IA geoespacial que rastrea vulnerabilidad, focalización de pobreza y alertas tempranas en la zona este.",
      pt: "Nó de IA geoespacial que rastreia vulnerabilidade, direcionamento de pobreza e alertas em zonas orientais.",
      sw: "Kitovu cha AI cha kijiografia kinachofuatilia udhaifu, kulenga umaskini na mifumo ya tahadhari.",
    },
  },
  {
    name: "Ziguinchor",
    role: "Bureau Conseil Agricole Casamance / Field Advisory",
    x: 100,
    y: 340,
    desc: {
      en: "Field advisory implementation center, local languages crop advisory, and computer vision deployment.",
      fr: "Bureau d'accompagnement terrain, conseil agricole en langues locales et déploiement de la vision par ordinateur.",
      wo: "Bureau deploy gox mi, ndigal bay gu and ak baat ci lammeñu gox yi ak wone woppi phone.",
      es: "Centro de asesoría de campo, recomendaciones de cultivos en idiomas locales y despliegue de visión artificial.",
      pt: "Centro de consultoria de campo, conselhos agrícolas em línguas locais e implementação de visão computacional.",
      sw: "Kituo cha ushauri nyanjani, ushauri wa mazao kwa lugha za kienyeji na matumizi ya maono ya kompyuta.",
    },
  },
];

interface SenegalMapProps {
  currentLang?: string;
}

export function SenegalMap({ currentLang = "fr" }: SenegalMapProps) {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [hoveredHub, setHoveredHub] = useState<Hub | null>(null);

  const langKey = (["en", "fr", "wo", "es", "pt", "sw"].includes(currentLang)
    ? currentLang
    : "fr") as keyof Hub["desc"];

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* Tooltip Overlay */}
      <div className="absolute top-[-40px] z-20 flex min-h-[32px] items-center rounded-lg bg-black/80 px-3.5 py-1 text-center text-xs font-semibold text-white backdrop-blur-sm transition-opacity duration-300">
        {hoveredHub ? (
          <span className="animate-in fade-in zoom-in-95">
            <strong className="text-gold">{hoveredHub.name}</strong> · {hoveredHub.role}
          </span>
        ) : hoveredRegion ? (
          <span className="animate-in fade-in">
            Région : <strong className="text-brand-300">{hoveredRegion}</strong>
          </span>
        ) : (
          <span className="opacity-60">Survolez une région ou un point d&apos;activité FAYAMA.AI</span>
        )}
      </div>

      <div className="relative aspect-[500/420] w-full overflow-visible rounded-2xl border border-white/10 bg-white/[0.02] p-4 shadow-inner">
        <svg
          viewBox={`0 0 ${senegalPaths.width} ${senegalPaths.height}`}
          className="h-full w-full select-none overflow-visible fill-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Map Regions */}
          <g>
            {senegalPaths.paths.map((p, i) => {
              const isHovered = hoveredRegion === p.name;
              return (
                <path
                  key={`${p.id}-${i}`}
                  d={p.d}
                  onMouseEnter={() => setHoveredRegion(p.name)}
                  onMouseLeave={() => setHoveredRegion(null)}
                  className="transition-all duration-300 cursor-pointer"
                  style={{
                    fill: isHovered
                      ? "rgba(249, 168, 37, 0.18)"
                      : "rgba(255, 255, 255, 0.03)",
                    stroke: isHovered ? "#f9a825" : "rgba(255, 255, 255, 0.15)",
                    strokeWidth: isHovered ? 1.5 : 0.8,
                    filter: isHovered
                      ? "drop-shadow(0 0 8px rgba(249, 168, 37, 0.4))"
                      : "none",
                  }}
                />
              );
            })}
          </g>

          {/* Gambia overlay representing outline only (grayed out) */}
          <g opacity="0.18" pointerEvents="none">
            {/* Outline Gambia river bed inside Senegal for visual accuracy */}
            <path
              d="M30,210 L150,210 L150,220 L30,220 Z"
              stroke="rgba(255, 255, 255, 0.4)"
              strokeWidth="0.8"
              fill="rgba(255,255,255,0.05)"
            />
          </g>

          {/* Hub Pulsing Markers */}
          {HUBS.map((hub) => {
            const isHovered = hoveredHub?.name === hub.name;
            return (
              <g
                key={hub.name}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredHub(hub)}
                onMouseLeave={() => setHoveredHub(null)}
              >
                {/* Outer animated pulse ring */}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isHovered ? 14 : 9}
                  fill="none"
                  stroke="#F9A825"
                  strokeWidth="1.5"
                  opacity={isHovered ? 0.85 : 0.4}
                >
                  <animate
                    attributeName="r"
                    values={isHovered ? "14;24;14" : "9;18;9"}
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values={isHovered ? "0.85;0;0.85" : "0.4;0;0.4"}
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Inner solid glow ring */}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r="7"
                  fill="rgba(27, 94, 32, 0.6)"
                  stroke="#F9A825"
                  strokeWidth="1"
                />

                {/* Center dot */}
                <circle cx={hub.x} cy={hub.y} r="3.5" fill="#F9A825" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected/Hovered Hub Description Block */}
      <div className="mt-4 min-h-[72px] w-full max-w-[480px] rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs leading-relaxed text-white/60">
        {hoveredHub ? (
          <div className="animate-in fade-in slide-in-from-bottom-2">
            <h4 className="font-semibold text-white text-[13px] mb-1 flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-gold" />
              Hub {hoveredHub.name} : <span className="text-gold font-normal">{hoveredHub.role}</span>
            </h4>
            <p className="text-white/70">{hoveredHub.desc[langKey]}</p>
          </div>
        ) : (
          <div className="text-center text-white/35 py-3">
            Survolez un marqueur doré pour découvrir nos activités et implantations sur le terrain au Sénégal.
          </div>
        )}
      </div>
    </div>
  );
}
