"use client";

import Image from "next/image";
import {
  Ban,
  CloudSunRain,
  ExternalLink,
  Eye,
  GitCompareArrows,
  ShieldCheck,
  Sigma,
  Wheat,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { AGENT_REPO_URL, AGENT_SHOT, getAgents } from "@/lib/agents";

const ICONS = [ShieldCheck, Sigma, Eye, Ban];
// Food security analysis, agro-climatic alerts, survey harmonisation.
const UPCOMING_ICONS = [Wheat, CloudSunRain, GitCompareArrows];

export function AgentsSection() {
  const { lang } = useLanguage();
  const t = getAgents(lang);

  return (
    <section id="agents" className="bg-background py-28">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-gold-700">{t.tag}</span>
          <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
            {t.title}
          </h2>
          <div className="mx-auto my-5 h-[3px] w-11 rounded bg-gold" />
          <p className="text-clay">{t.sub}</p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.principles.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <li key={p.title} className="rounded-2xl border border-border bg-white p-6">
                <div
                  aria-hidden
                  className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand"
                >
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 font-heading text-base font-bold leading-snug text-earth">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-16">
          <h3 className="text-center font-heading text-xl font-bold text-earth">{t.examplesTitle}</h3>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {t.examples.map((e) => (
              <li key={e.repo} className="overflow-hidden rounded-2xl border border-border bg-white">
                <a
                  href={AGENT_REPO_URL(e.repo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="overflow-hidden border-b border-border bg-sand">
                    <Image
                      src={AGENT_SHOT(e.repo)}
                      alt={`${t.shotLabel}: ${e.domain}`}
                      width={1200}
                      height={921}
                      loading="lazy"
                      sizes="(min-width: 768px) 560px, 100vw"
                      className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-brand underline underline-offset-2 group-hover:text-brand-700">
                      {e.repo}
                      <ExternalLink aria-hidden className="size-3.5" />
                    </span>
                    <p className="mt-1 text-sm text-muted-foreground">{e.domain}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
            {t.shotsNote} {t.note}
          </p>
        </div>

        <div className="mt-16">
          <h3 className="text-center font-heading text-xl font-bold text-earth">{t.upcomingTitle}</h3>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {t.upcoming.map((u, i) => {
              const Icon = UPCOMING_ICONS[i];
              return (
                <li key={u.title} className="rounded-2xl border border-dashed border-border bg-white p-6">
                  <div
                    aria-hidden
                    className="grid size-11 place-items-center rounded-xl bg-gold-50 text-gold-700"
                  >
                    <Icon className="size-5" />
                  </div>
                  <h4 className="mt-4 font-heading text-base font-bold leading-snug text-earth">{u.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{u.desc}</p>
                </li>
              );
            })}
          </ul>
          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
            {t.upcomingNote}
          </p>
        </div>
      </div>
    </section>
  );
}
