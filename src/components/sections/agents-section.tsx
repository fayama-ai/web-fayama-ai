"use client";

import { Ban, ExternalLink, Eye, ShieldCheck, Sigma } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { AGENT_REPO_URL, getAgents } from "@/lib/agents";

const ICONS = [ShieldCheck, Sigma, Eye, Ban];

export function AgentsSection() {
  const { lang } = useLanguage();
  const t = getAgents(lang);

  return (
    <section id="agents" className="bg-white py-28">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-gold-700">{t.tag}</span>
          <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
            {t.title}
          </h2>
          <div className="mx-auto my-5 h-[3px] w-11 rounded bg-gold" />
          <p className="text-slate-600">{t.sub}</p>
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

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-border bg-sand p-7">
          <h3 className="font-heading text-base font-bold text-earth">{t.examplesTitle}</h3>
          <ul className="mt-3 space-y-2">
            {t.examples.map((e) => (
              <li key={e.repo} className="text-sm text-slate-700">
                <a
                  href={AGENT_REPO_URL(e.repo)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono font-semibold text-brand underline underline-offset-2 hover:text-brand-700"
                >
                  {e.repo}
                  <ExternalLink aria-hidden className="size-3.5" />
                </a>
                <span className="text-muted-foreground"> · {e.domain}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
