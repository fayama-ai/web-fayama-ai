"use client";

import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";

export function Coverage() {
  const c = useContent();

  const count = c.coverage.countries.length;
  const RADIUS = 128;
  const CX = 160;
  const CY = 160;

  const points = c.coverage.countries.map((country, i) => {
    const angle = (i * 2 * Math.PI) / count - Math.PI / 2;
    return {
      x: CX + RADIUS * Math.cos(angle),
      y: CY + RADIUS * Math.sin(angle),
      ...country,
    };
  });

  return (
    <section id="coverage" className="relative overflow-hidden bg-brand py-24 text-white">
      <span
        aria-hidden
        className="pointer-events-none absolute right-[-2rem] top-1/2 -translate-y-1/2 select-none font-heading text-[16rem] font-extrabold leading-none text-white/[0.04]"
      >
        AF
      </span>

      <div className="section-shell relative z-10 grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow text-gold">{c.coverage.tag}</span>
          <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight">
            {c.coverage.title}
          </h2>
          <p className="my-6 max-w-xl text-[0.95rem] leading-relaxed text-white/75">
            {c.coverage.body}
          </p>
          <div className="flex flex-wrap gap-2">
            {c.coverage.countries.map((country) => (
              <span
                key={country.name}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/85"
              >
                {country.flag} {country.name}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Network diagram — clearly abstract, not a fake map */}
        <Reveal delay={0.15}>
          <div className="flex justify-center">
            <svg
              viewBox="0 0 320 320"
              width="300"
              height="300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="max-w-full"
              aria-label="FAYAMA coverage network"
            >
              {/* Rings */}
              <circle cx={CX} cy={CY} r={50} stroke="rgba(255,255,255,.06)" strokeWidth="1" />
              <circle cx={CX} cy={CY} r={100} stroke="rgba(255,255,255,.05)" strokeWidth="1" />
              <circle cx={CX} cy={CY} r={145} stroke="rgba(255,255,255,.03)" strokeWidth="1" />

              {/* Connection lines from Dakar to each country */}
              {points.map((p, i) => (
                <line
                  key={i}
                  x1={CX} y1={CY}
                  x2={p.x} y2={p.y}
                  stroke="rgba(249,168,37,.20)"
                  strokeWidth="1"
                  strokeDasharray="3,4"
                />
              ))}

              {/* Country nodes */}
              {points.map((p, i) => (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="14" fill="rgba(255,255,255,.07)" />
                  <circle cx={p.x} cy={p.y} r="4" fill="rgba(255,255,255,.55)" />
                  <text
                    x={p.x}
                    y={p.y + 23}
                    textAnchor="middle"
                    fill="rgba(255,255,255,.60)"
                    fontSize="7.5"
                    fontFamily="monospace"
                  >
                    {p.flag}
                  </text>
                </g>
              ))}

              {/* Dakar HQ center */}
              <circle cx={CX} cy={CY} r="20" fill="rgba(249,168,37,.12)" />
              <circle cx={CX} cy={CY} r="10" fill="rgba(249,168,37,.28)" />
              <circle cx={CX} cy={CY} r="5" fill="#F9A825" />
              <text
                x={CX}
                y={CY + 30}
                textAnchor="middle"
                fill="#F9A825"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="bold"
              >
                Dakar HQ
              </text>

              {/* Pulse ring */}
              <circle cx={CX} cy={CY} r="10" stroke="#F9A825" strokeWidth="1.5" fill="none" opacity="0.6">
                <animate attributeName="r" values="10;26;10" dur="2.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.6;0;0.6" dur="2.8s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
