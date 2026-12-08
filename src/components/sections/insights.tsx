"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useContent, useLanguage } from "@/lib/i18n";
import { STUDIES } from "@/lib/studies";

export function Insights() {
  const c = useContent();
  const { lang } = useLanguage();
  const read = lang === "fr" || lang === "wo" ? "Lire la note" : "Read the note (in French)";
  return (
    <section id="insights" className="bg-background py-36">
      <div className="section-shell">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <span className="eyebrow">
            {c.insights.tag}
          </span>
          <h2 className="mt-4 font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold leading-tight text-earth">
            {c.insights.title}
          </h2>
          <div className="mt-6 mb-6 h-1 w-12 rounded bg-brand" />
          <p className="text-base text-clay leading-relaxed">
            {c.insights.sub}
          </p>
        </div>

        <div className="mb-16 grid gap-6 md:grid-cols-3">
          {STUDIES.map((study) => (
            <Link
              key={study.slug}
              href={`/etudes/${study.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative h-48 overflow-hidden bg-sand">
                <Image src={study.image} alt="" fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div lang="fr" className="flex flex-1 flex-col p-6">
                <span className="mb-3 text-xs font-bold uppercase tracking-[0.05em] text-brand">{study.category}</span>
                <h3 className="font-heading text-lg font-bold leading-snug text-earth">{study.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-clay">{study.summary}</p>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-brand">
                  {read}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {c.insights.posts.map((post, i) => (
            <div
              key={i}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative h-48 overflow-hidden bg-sand">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  sizes="(max-width:768px) 100vw, 33vw"
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="mb-3 text-xs font-bold uppercase tracking-[0.05em] text-brand">
                  {post.cat}
                </span>
                <h3 className="font-heading text-lg font-bold leading-snug text-earth">
                  {post.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-clay">
                  {post.desc}
                </p>
                <div className="mt-auto pt-5 text-[0.8rem] font-medium text-clay">
                  {post.date}
                </div>
                {post.url && (
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-sm font-semibold text-brand underline-offset-2 hover:underline"
                  >
                    {c.insights.read ?? "Read the study"}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
