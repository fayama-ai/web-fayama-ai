"use client";

import Link from "next/link";
import { useContent, useLanguage } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { AfricaMap } from "@/components/africa-map";

export function Showcase() {
  const c = useContent();
  const { lang } = useLanguage();

  return (
    <section
      id="globe"
      className="relative overflow-hidden bg-earth py-20 text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_80%_55%_at_50%_55%,rgba(27,94,32,.22),transparent_70%)]"
      />

      <div className="section-shell relative z-10 flex flex-col items-center">
        <Reveal>
          <span className="eyebrow mb-2 block text-center text-brand-300">
            {c.showcase.date}
          </span>
          <h2 className="text-center font-heading text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight">
            {c.showcase.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-white/60">
            {c.showcase.body}
          </p>
        </Reveal>

        <div className="mt-12 grid w-full max-w-5xl items-center gap-6 lg:grid-cols-[200px_1fr_200px]">
          {/* Left column — stats */}
          <div className="flex flex-row justify-center gap-4 lg:flex-col">
            {c.hero.stats.slice(0, 2).map((s, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-5 text-center lg:text-right">
                  <div
                    className={`font-heading text-2xl font-extrabold ${
                      i === 0 ? "text-brand-300" : "text-gold"
                    }`}
                  >
                    {s.num}
                  </div>
                  <div className="mt-1 text-[0.68rem] leading-snug text-white/50">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Center — Africa Map */}
          <div className="relative mx-auto w-full max-w-[460px]">
            <div className="[filter:drop-shadow(0_0_60px_rgba(76,175,80,.20))]">
              <AfricaMap currentLang={lang} />
            </div>
          </div>

          {/* Right column — stats */}
          <div className="flex flex-row justify-center gap-4 lg:flex-col">
            {c.hero.stats.slice(2).map((s, i) => (
              <Reveal key={i} delay={i * 0.12 + 0.08}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-5 text-center lg:text-left">
                  <div
                    className={`font-heading text-2xl font-extrabold ${
                      i === 0 ? "text-gold" : "text-brand-300"
                    }`}
                  >
                    {s.num}
                  </div>
                  <div className="mt-1 text-[0.68rem] leading-snug text-white/50">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Country chips */}
        <Reveal delay={0.3}>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {c.coverage.countries.map((country) => (
              <span
                key={country.name}
                className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/70"
              >
                {country.flag} {country.name}
              </span>
            ))}
          </div>
        </Reveal>


        <p className="mt-6 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/30">
          {c.hero.globeCaption}
        </p>
      </div>
    </section>
  );
}
