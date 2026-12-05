"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowUpRight, Cpu, Layers, Radio } from "lucide-react";
import africaPaths from "./africa-paths.json";

interface CountryData {
  name: { en: string; fr: string };
  status: { en: string; fr: string };
  desc: { en: string; fr: string };
  tier: "hq" | "active" | "pilot" | "planned";
  details?: {
    en: string[];
    fr: string[];
  };
}

const COUNTRIES: Record<string, CountryData> = {
  SEN: {
    name: { en: "Senegal", fr: "Sénégal" },
    status: { en: "🏢 HQ · Pilot phase", fr: "🏢 Siège · Phase pilote" },
    desc: {
      en: "FAYAMA.AI is based in Dakar. The pilot phase focuses on commune-level risk signals to support anticipatory action.",
      fr: "FAYAMA.AI est basée à Dakar. La phase pilote porte sur des signaux de risque à l'échelle communale pour appuyer l'action anticipatoire.",
    },
    tier: "hq",
    details: {
      en: [
        "Commune-level risk signals for anticipatory action (pilot)",
        "Models being calibrated for West African cropping systems",
        "Advisory in local languages (planned)"
      ],
      fr: [
        "Signaux de risque à l'échelle communale pour l'action anticipatoire (pilote)",
        "Modèles en cours de calibrage pour les systèmes de culture ouest-africains",
        "Conseil en langues locales (prévu)"
      ]
    }
  },
  MLI: {
    name: { en: "Mali", fr: "Mali" },
    status: { en: "🌍 Area of interest (Sahel)", fr: "🌍 Zone d'intérêt (Sahel)" },
    desc: {
      en: "Part of the Sahel, our area of interest. No operations are in place at this stage.",
      fr: "Fait partie du Sahel, notre zone d'intérêt. Aucune opération n'est en place à ce stade.",
    },
    tier: "planned",
  },
  BFA: {
    name: { en: "Burkina Faso", fr: "Burkina Faso" },
    status: { en: "🌍 Area of interest (Sahel)", fr: "🌍 Zone d'intérêt (Sahel)" },
    desc: {
      en: "Part of the Sahel, our area of interest. No operations are in place at this stage.",
      fr: "Fait partie du Sahel, notre zone d'intérêt. Aucune opération n'est en place à ce stade.",
    },
    tier: "planned",
  },
};

const TIER_THEME: Record<
  "hq" | "active" | "pilot" | "planned",
  {
    bg: string;
    border: string;
    text: string;
    badgeBg: string;
    iconColor: string;
    glow: string;
    icon: typeof MapPin;
  }
> = {
  hq: {
    bg: "bg-emerald-950/20",
    border: "border-emerald-500/30 hover:border-emerald-400/60",
    text: "text-emerald-400",
    badgeBg: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    iconColor: "text-emerald-400",
    glow: "shadow-[0_0_20px_rgba(16,185,129,0.15)]",
    icon: MapPin,
  },
  active: {
    bg: "bg-green-950/20",
    border: "border-green-500/30 hover:border-green-400/60",
    text: "text-green-400",
    badgeBg: "bg-green-500/10 text-green-300 border-green-500/20",
    iconColor: "text-green-400",
    glow: "shadow-[0_0_20px_rgba(34,197,94,0.12)]",
    icon: Cpu,
  },
  pilot: {
    bg: "bg-teal-950/20",
    border: "border-teal-500/20 hover:border-teal-400/50",
    text: "text-teal-400",
    badgeBg: "bg-teal-500/10 text-teal-300 border-teal-500/20",
    iconColor: "text-teal-400",
    glow: "shadow-[0_0_15px_rgba(20,184,166,0.1)]",
    icon: Layers,
  },
  planned: {
    bg: "bg-amber-950/10",
    border: "border-amber-500/20 hover:border-amber-400/50",
    text: "text-amber-400",
    badgeBg: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    iconColor: "text-amber-400",
    glow: "shadow-[0_0_15px_rgba(245,158,11,0.08)]",
    icon: Radio,
  },
};

const MARKERS: Record<string, { x: number; y: number }> = {
  SEN: { x: 41.1, y: 233.8 },
  MLI: { x: 112.6, y: 229.4 },
  BFA: { x: 135.6, y: 248.2 },
};

const PATH_ID_TO_COUNTRY_KEY: Record<string, string> = {
  SEN: "SEN",
  MAL: "MLI",
};

function getCountryKey(pathId: string, pathName: string): string | null {
  if (pathId === "BUR" && pathName === "Burkina Faso") return "BFA";
  return PATH_ID_TO_COUNTRY_KEY[pathId] || null;
}

interface AfricaMapProps {
  currentLang?: string;
}

export function AfricaMap({ currentLang = "fr" }: AfricaMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>("SEN");
  
  const lang = (["en", "fr"].includes(currentLang) ? currentLang : "fr") as "en" | "fr";

  return (
    <div className="relative flex w-full flex-col items-center gap-5">
      {/* Tooltip Overlay */}
      <div className="absolute top-[-38px] z-20 flex min-h-[30px] items-center rounded-lg bg-black/85 px-3 py-1 text-center text-[11px] font-semibold text-white backdrop-blur-sm transition-opacity duration-300">
        {hoveredId ? (
          <span className="animate-in fade-in">
            {COUNTRIES[hoveredId] ? (
              <>
                <strong className="text-gold">{COUNTRIES[hoveredId].name[lang]}</strong> · {COUNTRIES[hoveredId].status[lang]}
              </>
            ) : (
              <strong className="text-white/60">{hoveredId}</strong>
            )}
          </span>
        ) : (
          <span className="opacity-60">
            {lang === "fr" 
              ? "Survolez ou cliquez sur un pays pour explorer"
              : "Hover or click on a country to explore"}
          </span>
        )}
      </div>

      {/* SVG Map Container */}
      <div className="relative aspect-[1/1] w-full overflow-visible rounded-2xl border border-white/10 bg-white/[0.02] p-4 shadow-inner">
        <svg
          viewBox="0 0 600 600"
          className="h-full w-full select-none overflow-visible fill-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Map Countries */}
          <g>
            {africaPaths.paths.map((p, i) => {
              const countryKey = getCountryKey(p.id, p.name);
              const isActive = countryKey !== null;
              const isSelected = selectedId === countryKey;
              const isHovered = hoveredId === countryKey;
              
              // Styling logic
              let fill = "rgba(255, 255, 255, 0.015)";
              let stroke = "rgba(255, 255, 255, 0.08)";
              let strokeWidth = 0.8;
              let cursor = "default";
              
              if (isActive) {
                cursor = "pointer";
                const country = COUNTRIES[countryKey];
                if (country.tier === "hq") {
                  fill = isSelected || isHovered ? "rgba(16, 185, 129, 0.25)" : "rgba(16, 185, 129, 0.07)";
                  stroke = isSelected || isHovered ? "#10b981" : "rgba(16, 185, 129, 0.35)";
                } else if (country.tier === "active") {
                  fill = isSelected || isHovered ? "rgba(34, 197, 94, 0.22)" : "rgba(34, 197, 94, 0.07)";
                  stroke = isSelected || isHovered ? "#22c55e" : "rgba(34, 197, 94, 0.35)";
                } else if (country.tier === "pilot") {
                  fill = isSelected || isHovered ? "rgba(20, 184, 166, 0.2)" : "rgba(20, 184, 166, 0.06)";
                  stroke = isSelected || isHovered ? "#14b8a6" : "rgba(20, 184, 166, 0.3)";
                } else {
                  fill = isSelected || isHovered ? "rgba(245, 158, 11, 0.15)" : "rgba(245, 158, 11, 0.05)";
                  stroke = isSelected || isHovered ? "#f59e0b" : "rgba(245, 158, 11, 0.3)";
                }
                
                if (isSelected) {
                  stroke = "#f9a825"; // selected country gets a gold border
                  strokeWidth = 1.6;
                } else if (isHovered) {
                  strokeWidth = 1.3;
                }
              }

              return (
                <path
                  key={`${p.id}-${p.name}-${i}`}
                  d={p.d}
                  onMouseEnter={() => isActive && setHoveredId(countryKey)}
                  onMouseLeave={() => isActive && setHoveredId(null)}
                  onClick={() => isActive && setSelectedId(countryKey)}
                  className="transition-all duration-300"
                  style={{
                    fill,
                    stroke,
                    strokeWidth,
                    cursor,
                    filter: (isHovered || isSelected) && isActive
                      ? `drop-shadow(0 0 6px ${stroke})`
                      : "none"
                  }}
                />
              );
            })}
          </g>

          {/* Hub Pulsing Markers */}
          {Object.entries(MARKERS).map(([key, marker]) => {
            const country = COUNTRIES[key];
            const isSelected = selectedId === key;
            const isHovered = hoveredId === key;
            const pulseColor = 
              country.tier === "hq" ? "#10b981" : 
              country.tier === "active" ? "#22c55e" : 
              country.tier === "pilot" ? "#14b8a6" : "#f59e0b";
            
            return (
              <g
                key={key}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredId(key)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedId(key)}
              >
                {/* Outer animated pulse ring */}
                <circle
                  cx={marker.x}
                  cy={marker.y}
                  r={isSelected || isHovered ? 14 : 9}
                  fill="none"
                  stroke={pulseColor}
                  strokeWidth="1.5"
                  opacity={isSelected || isHovered ? 0.85 : 0.4}
                >
                  <animate
                    attributeName="r"
                    values={isSelected || isHovered ? "14;24;14" : "9;18;9"}
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values={isSelected || isHovered ? "0.85;0;0.85" : "0.4;0;0.4"}
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Inner solid glow ring */}
                <circle
                  cx={marker.x}
                  cy={marker.y}
                  r="6.5"
                  fill="rgba(12, 19, 14, 0.85)"
                  stroke={pulseColor}
                  strokeWidth="1"
                />

                {/* Center dot */}
                <circle cx={marker.x} cy={marker.y} r="3" fill={isSelected || isHovered ? "#f9a825" : pulseColor} />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend & Summary */}
      <div className="flex flex-wrap justify-between items-center gap-3 w-full border-t border-white/10 pt-3 px-1">
        <div className="flex flex-wrap gap-x-5 gap-y-1.5">
          {[
            { tier: "hq", label: lang === "fr" ? "Siège (phase pilote)" : "HQ (pilot phase)", color: "bg-emerald-500" },
            { tier: "planned", label: lang === "fr" ? "Zone d'intérêt" : "Area of interest", color: "bg-amber-500" },
          ].map((item) => (
            <div key={item.tier} className="flex items-center gap-2">
              <span className={`size-2.5 rounded-full ${item.color}`} />
              <span className="text-[11px] font-medium text-white/50">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Showcase Panel */}
      <div className="w-full">
        <AnimatePresence mode="wait">
          {selectedId ? (
            <motion.div
              key={selectedId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md"
            >
              {(() => {
                const country = COUNTRIES[selectedId];
                const theme = TIER_THEME[country.tier];
                return (
                  <div className="grid gap-4 md:grid-cols-[1fr_auto]">
                    <div>
                      <h3 className="font-heading text-[15px] font-bold text-white flex items-center gap-2">
                        <span className={`inline-block size-2.5 rounded-full ${
                          country.tier === "hq" ? "bg-emerald-400" :
                          country.tier === "active" ? "bg-green-400" :
                          country.tier === "pilot" ? "bg-teal-400" : "bg-amber-400"
                        }`} />
                        {country.name[lang]} : <span className={theme.text}>{country.status[lang]}</span>
                      </h3>
                      
                      <p className="mt-2 text-xs leading-relaxed text-white/70">
                        {country.desc[lang]}
                      </p>

                      {country.details && (
                        <div className="mt-4">
                          <h4 className="text-[10px] font-bold uppercase tracking-wider text-gold mb-2">
                            {lang === "fr" ? "Indicateurs & Actions IA" : "AI Actions & Indicators"}
                          </h4>
                          <ul className="space-y-1.5">
                            {country.details[lang].map((detail, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-xs text-white/60">
                                <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                                  country.tier === "hq" ? "bg-emerald-500" :
                                  country.tier === "active" ? "bg-green-500" : "bg-teal-500"
                                }`} />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-between items-end border-t border-white/5 pt-3 md:border-t-0 md:pt-0">
                      <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest">
                        FAYAMA.AI · PILOT PHASE
                      </span>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          ) : (
            <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-5 text-center text-xs text-white/40 italic">
              {lang === "fr" 
                ? "Sélectionnez un pays ci-dessus pour en savoir plus."
                : "Select a country above to learn more."
              }
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
