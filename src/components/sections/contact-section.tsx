"use client";

import { type FormEvent, useState } from "react";
import { useContent } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

export function ContactSection() {
  const c = useContent();
  const [contactStatus, setContactStatus] = useState("");

  const fieldLight =
    "w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground transition-all focus:border-brand focus:ring-1 focus:ring-brand/30 shadow-sm";

  // Contact form submit
  function handleContact(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const fname = String(fd.get("firstName") ?? "");
    const email = String(fd.get("email") ?? "");
    
    setContactStatus(
      c.nav.about === "À propos"
        ? `Merci ${fname}, votre message a bien été envoyé !`
        : `Thanks ${fname}, your message has been sent!`,
    );
    e.currentTarget.reset();
  }

  return (
    <section className="bg-white text-earth pt-24 pb-0">
      <div className="grid items-center gap-0 lg:grid-cols-2">
        {/* Info side */}
        <div className="px-8 py-14 md:px-12 lg:px-16">
          <span className="eyebrow text-brand">{c.contact.tag}</span>
          <h1 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight">
            {c.contact.title}
          </h1>
          <div className="my-6 h-[3px] w-11 rounded bg-brand" />
          <p className="mb-8 leading-relaxed text-muted-foreground">{c.contact.body}</p>
          <div className="flex flex-col gap-3">
            {c.contact.info.map((row) => (
              <div key={row.label} className="flex items-center gap-3 text-sm text-muted-foreground">
                <strong className="min-w-20 font-medium text-earth">{row.label}</strong>
                <span>{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Form side */}
        <div className="bg-slate-50 px-8 py-14 md:px-12 lg:px-16 h-full flex flex-col justify-center border-l border-border">
          <form
            onSubmit={handleContact}
            className="flex w-full flex-col gap-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <input
                name="firstName"
                required
                placeholder={c.contact.fname}
                className={fieldLight}
                autoComplete="given-name"
              />
              <input
                name="lastName"
                required
                placeholder={c.contact.lname}
                className={fieldLight}
                autoComplete="family-name"
              />
            </div>
            <input
              name="email"
              type="email"
              required
              placeholder={c.contact.email}
              className={fieldLight}
              autoComplete="email"
            />
            <input
              name="organization"
              placeholder={c.contact.org}
              className={fieldLight}
              autoComplete="organization"
            />
            <select
              name="role"
              defaultValue={c.contact.roles[0]}
              className={`${fieldLight} [&>option]:bg-white [&>option]:text-foreground`}
            >
              {c.contact.roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <textarea
              name="message"
              required
              rows={4}
              placeholder={c.contact.message}
              className={`${fieldLight} resize-y`}
            />
            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/20"
            >
              {c.contact.send}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
            {contactStatus && (
              <p className="mt-2 text-center text-sm font-medium text-brand">{contactStatus}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
