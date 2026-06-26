"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Globe, MapPin, Sprout, Target, BarChart3, Users, Lightbulb, Shield } from "lucide-react";
import { useContent } from "@/lib/i18n";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";

const ICONS = {
  "Field Reality First": MapPin,
  "La réalité du terrain d'abord": MapPin,
  "Actions, Not Promises": Target,
  "Des actes, pas des promesses": Target,
  "By and For Locals": Users,
  "Pour et par les locaux": Users,
};

export default function AboutPage() {
  const c = useContent();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <main className="flex-1">

        {/* ── Hero Section ──────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-earth pt-32 pb-20 text-white">
          {/* Background layers */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-luminosity"
            style={{
              backgroundImage: "url('/images/fayama_hero_satellite.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 80% at 15% 20%, rgba(27,94,32,0.35) 0%, transparent 60%), radial-gradient(50% 60% at 85% 80%, rgba(249,168,37,0.15) 0%, transparent 60%)",
            }}
          />

          <div className="section-shell relative">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" />
              {c.about.hero.back}
            </Link>

            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow text-gold">
                {c.about.hero.tag}
              </span>
              <h1 className="mt-3 font-heading text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.1]">
                {c.about.hero.title1}
                <br />
                <span className="text-brand-300">{c.about.hero.title2}</span>
              </h1>
              <div className="mx-auto my-6 h-[3px] w-14 rounded bg-gold" />
              <p className="text-base leading-relaxed text-white/70">
                {c.about.hero.body}
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="section-shell">
            <div className="mx-auto max-w-4xl relative overflow-hidden rounded-3xl bg-earth p-10 text-white shadow-xl text-center">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 10%, rgba(249,168,37,0.15), transparent 60%)",
                }}
              />
              <div className="relative">
                <h2 className="font-heading text-3xl font-bold">
                  {c.about.story.title}
                </h2>
                <div className="mx-auto my-5 h-[2px] w-12 rounded bg-gold/60" />
                <p className="text-lg leading-relaxed text-white/90">
                  {c.about.story.body}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Values Grid ──────────────────────────────────────────── */}
        <section className="bg-sand py-20">
          <div className="section-shell">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">{c.about.values.tag}</span>
              <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
                {c.about.values.title}
              </h2>
              <div className="mx-auto my-5 h-[3px] w-11 rounded bg-gold" />
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {c.about.values.items.map((v: any, i: number) => {
                const valueImgs = [
                  "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=150&h=150&fit=crop", // Field
                  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=150&h=150&fit=crop", // Action/Meeting
                  "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=150&h=150&fit=crop"  // Locals/Nature
                ];
                return (
                  <div
                    key={i}
                    className="group relative overflow-hidden rounded-2xl border border-border bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(0,0,0,.08)]"
                  >
                    <span
                      className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${v.gradient} transition-transform duration-300 group-hover:scale-x-100`}
                    />
                    <div
                      className={`mb-5 relative size-14 overflow-hidden rounded-full shadow-sm border-2 border-white`}
                    >
                      <Image src={valueImgs[i] || valueImgs[0]} alt="" fill className="object-cover" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-earth">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {v.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>



        {/* ── Team (Horizontal Marquee) ─────────────────────────────────────────────────── */}
        <section className="bg-white py-24 overflow-hidden">
          <div className="section-shell">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <span className="eyebrow">{c.team.tag}</span>
              <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
                {c.team.title}
              </h2>
              <div className="mx-auto my-5 h-[3px] w-11 rounded bg-gold" />
              <p className="text-muted-foreground">{c.team.sub}</p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[1600px] overflow-hidden">
            {/* Fade masks for horizontal scroll effect */}
            <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent pointer-events-none" />

            <div className="animate-marquee flex gap-6 px-4 py-4 hover:[animation-play-state:paused]">
              {/* We double the list to create a seamless infinite loop */}
              {[...c.team.members, ...c.team.members].map((m: any, i: number) => (
                <div
                  key={i}
                  className="group flex w-[380px] shrink-0 flex-col gap-5 rounded-3xl border border-border bg-white p-8 transition-all hover:-translate-y-2 hover:border-gold hover:shadow-[0_16px_40px_rgba(0,0,0,.06)]"
                >
                  <div
                    className={`grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${m.gradient} font-heading text-xl font-bold text-white shadow-sm`}
                  >
                    {m.initials}
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-earth leading-tight">{m.name}</h3>
                    <p className="mt-1.5 text-[0.8rem] font-bold uppercase tracking-[0.06em] text-brand">
                      {m.role}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Location / HQ Strip ──────────────────────────────────── */}
        <section className="bg-sand py-16">
          <div className="section-shell">
            <div className="relative overflow-hidden rounded-3xl bg-white p-10 text-earth border border-border shadow-lg">
              <div className="relative grid items-center gap-10 lg:grid-cols-2 z-10">
                <div>
                  <span className="eyebrow text-gold">
                    <MapPin className="mb-0.5 mr-1 inline-block size-3.5" />
                    {c.about.hq.tag}
                  </span>
                  <h2 className="mt-3 font-heading text-3xl font-bold">
                    {c.about.hq.title || "Dakar, Sénégal"}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-md">
                    {c.about.hq.body}
                  </p>

                </div>
                <div className="flex flex-wrap gap-4 relative z-10">
                  {c.coverage.countries.map((country: any) => (
                    <span
                      key={country.name}
                      className="flex items-center gap-3 rounded-full border border-border bg-sand pr-5 pl-2.5 py-2.5 text-base font-bold text-earth transition-colors hover:bg-sand/70 shadow-sm"
                    >
                      <img 
                        src={`https://flagcdn.com/${country.flag.toLowerCase()}.svg`} 
                        alt={country.name} 
                        className="w-8 h-8 rounded-full object-cover shadow-sm border border-border" 
                      />
                      {country.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────── */}
        <section className="bg-white py-20">
          <div className="section-shell text-center">
            <h2 className="font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-earth">
              {c.about.cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              {c.about.cta.body}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/#contact"
                className="rounded-full bg-brand px-8 py-3.5 font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-lg"
              >
                {c.nav.cta}
              </Link>
              <Link
                href="/"
                className="rounded-full border-2 border-brand px-8 py-3.5 font-bold text-brand transition-all hover:-translate-y-0.5 hover:bg-brand-50"
              >
                {c.about.hero.back}
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
