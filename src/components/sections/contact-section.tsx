"use client";

import { useContent } from "@/lib/i18n";

// Titre à gauche, coordonnées à droite : la page respire sans colonne étroite au milieu du vide.
export function ContactSection() {
  const c = useContent();

  return (
    <section className="bg-background pb-16 pt-32 text-earth">
      <div className="section-shell grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-end">
        <div>
          <span className="eyebrow">{c.contact.tag}</span>
          <h1 className="mt-4 max-w-xl font-heading text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-tight">
            {c.contact.title}
          </h1>
          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">{c.contact.body}</p>
        </div>
        <dl className="border-t border-forest/20">
          {c.contact.info.map((row) => (
            <div key={row.label} className="flex items-baseline gap-4 border-b border-forest/20 py-4">
              <dt className="min-w-24 text-sm text-muted-foreground">{row.label}</dt>
              <dd className="text-lg font-medium">
                {row.label.toLowerCase().includes("mail") ? (
                  <a href={`mailto:${row.value}`} className="text-brand hover:underline">
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
