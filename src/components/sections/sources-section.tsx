"use client";

import { useLanguage } from "@/lib/i18n";
import { SOURCE_GROUPS, getSourcesText } from "@/lib/sources";

export function SourcesSection() {
  const { lang } = useLanguage();
  const t = getSourcesText(lang);

  return (
    <section className="bg-slate-50 pt-32 pb-24">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{t.tag}</span>
          <h1 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
            {t.title}
          </h1>
          <div className="mx-auto my-5 h-[3px] w-11 rounded bg-gold" />
          <p className="text-muted-foreground">{t.sub}</p>
        </div>

        <div className="mx-auto mt-14 max-w-4xl space-y-10">
          {SOURCE_GROUPS.map((group, gi) => (
            <div key={gi} className="rounded-2xl border border-border bg-white p-7">
              <h2 className="font-heading text-lg font-bold text-earth">{t.groups[gi]}</h2>
              <ul className="mt-4 space-y-3">
                {group.map((ref) => (
                  <li key={ref.url} className="text-sm leading-relaxed text-muted-foreground">
                    {ref.cite}{" "}
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-brand underline underline-offset-2 hover:text-brand-700"
                    >
                      {ref.url}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
