"use client";

import { ExternalLink, GraduationCap } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { getTraining } from "@/lib/training";

export function TrainingSection() {
  const { lang } = useLanguage();
  const t = getTraining(lang);

  return (
    <section id="training" className="bg-sand py-28">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-gold-700">{t.tag}</span>
          <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
            {t.title}
          </h2>
          <div className="mx-auto my-5 h-[3px] w-11 rounded bg-gold" />
          <p className="text-slate-600">{t.sub}</p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {t.programmes.map((p) => (
            <li key={p.title} className="flex gap-4 rounded-2xl border border-border bg-white p-7">
              <div
                aria-hidden
                className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand"
              >
                <GraduationCap className="size-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold leading-snug text-earth">{p.title}</h3>
                <dl className="mt-3 space-y-2 text-sm leading-relaxed">
                  <div>
                    <dt className="text-[0.75rem] font-bold uppercase tracking-[0.06em] text-brand">
                      {t.partnersLabel}
                    </dt>
                    <dd className="text-slate-700">{p.partners}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.75rem] font-bold uppercase tracking-[0.06em] text-brand">
                      {t.audienceLabel}
                    </dt>
                    <dd className="text-muted-foreground">{p.audience}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-border bg-white p-7">
          <h3 className="font-heading text-base font-bold text-earth">{t.resourcesTitle}</h3>
          <ul className="mt-3 space-y-2">
            {t.resources.map((r) => (
              <li key={r.url}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline underline-offset-2 hover:text-brand-700"
                >
                  {r.label}
                  <ExternalLink aria-hidden className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
