"use client";

import { useContent } from "@/lib/i18n";

export function ContactSection() {
  const c = useContent();

  return (
    <section className="bg-background text-earth pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-8">
        <span className="eyebrow text-brand">{c.contact.tag}</span>
        <h1 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight">
          {c.contact.title}
        </h1>
        <div className="my-6 h-[3px] w-11 rounded bg-brand" />
        <p className="mb-8 leading-relaxed text-muted-foreground">{c.contact.body}</p>
        <div className="flex flex-col gap-4">
          {c.contact.info.map((row) => (
            <div key={row.label} className="flex items-center gap-3 text-sm text-muted-foreground">
              <strong className="min-w-24 font-medium text-earth">{row.label}</strong>
              {row.label.toLowerCase().includes("mail") || row.label.toLowerCase().includes("e-mail") ? (
                <a
                  href={`mailto:${row.value}`}
                  className="text-brand hover:underline"
                >
                  {row.value}
                </a>
              ) : (
                <span>{row.value}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
