"use client";

import Link from "next/link";
import { CloudSunRain, Database, Sprout, Network, WifiOff, ShieldCheck, Scale, Server } from "lucide-react";
import { useLanguage, useLocalePath } from "@/lib/i18n";
import { getRoadmap } from "@/lib/roadmap";
import { Reveal, RevealItem } from "@/components/reveal";

const FOCUS_ICONS = [CloudSunRain, Database, Sprout, Network];
const PRINCIPLE_ICONS = [WifiOff, ShieldCheck, Scale, Server];

export function RoadmapSection() {
  const { lang } = useLanguage();
  const lp = useLocalePath();
  const r = getRoadmap(lang);

  return (
    <>
      {/* Header and focus areas */}
      <section className="bg-slate-50 pt-32 pb-20">
        <div className="section-shell">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">{r.tag}</span>
            <h1 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
              {r.title}
            </h1>
            <div className="mx-auto my-5 h-[3px] w-11 rounded bg-gold" />
            <p className="text-muted-foreground">{r.sub}</p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {r.focus.map((f, i) => {
              const Icon = FOCUS_ICONS[i];
              return (
                <Reveal
                  key={i}
                  delay={i * 0.07}
                  className="rounded-2xl border border-border bg-white p-7 transition-all hover:-translate-y-1 hover:border-brand hover:shadow-[0_10px_32px_rgba(27,94,32,.08)]"
                >
                  <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand">
                    <Icon className="size-5" />
                  </div>
                  <h2 className="font-heading text-lg font-bold text-earth">{f.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-24">
        <div className="section-shell">
          <h2 className="text-center font-heading text-[clamp(1.5rem,2.5vw,2.1rem)] font-bold text-earth">
            {r.timelineTitle}
          </h2>
          <ol className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-4">
            {r.timeline.map((s, i) => (
              <RevealItem key={i} delay={i * 0.07} className="relative rounded-2xl border border-border bg-slate-50/60 p-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-700">{s.period}</span>
                <h3 className="mt-2 font-heading text-base font-bold text-earth">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </RevealItem>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-slate-50 py-24">
        <div className="section-shell">
          <h2 className="text-center font-heading text-[clamp(1.5rem,2.5vw,2.1rem)] font-bold text-earth">
            {r.principlesTitle}
          </h2>
          <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {r.principles.map((p, i) => {
              const Icon = PRINCIPLE_ICONS[i];
              return (
                <Reveal key={i} delay={i * 0.07} className="rounded-2xl border border-border bg-white p-7">
                  <Icon className="size-6 text-brand" />
                  <h3 className="mt-4 font-heading text-base font-bold text-earth">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-white py-24">
        <div className="section-shell">
          <div className="mx-auto max-w-3xl rounded-3xl border border-brand/10 bg-brand-50/50 p-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-earth">{r.ctaTitle}</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{r.ctaBody}</p>
            <Link
              href={lp("/contact")}
              className="mt-7 inline-flex items-center rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/20"
            >
              {r.cta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
