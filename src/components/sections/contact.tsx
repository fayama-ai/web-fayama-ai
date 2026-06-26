"use client";

import { useState, type FormEvent } from "react";
import { useContent } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

export function Contact() {
  const c = useContent();
  const [status, setStatus] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const fname = String(data.get("firstName") ?? "");
    const lname = String(data.get("lastName") ?? "");
    const email = String(data.get("email") ?? "");
    const org = String(data.get("organization") ?? "");
    const role = String(data.get("role") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(
      `FAYAMA.AI partnership inquiry - ${`${fname} ${lname}`.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${fname} ${lname}\nEmail: ${email}\nOrganization: ${org}\nRole: ${role}\n\nMessage:\n${message}`,
    );
    window.location.href = `mailto:contact@fayama.ai?subject=${subject}&body=${body}`;
    setStatus(c.contact.success);
  }

  const fieldClass =
    "w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-brand focus:ring-1 focus:ring-brand/30 shadow-sm";

  return (
    <section id="contact" className="grid items-center gap-12 bg-white px-6 py-24 text-earth md:px-10 lg:grid-cols-2 border-t border-border">
      <div className="mx-auto w-full max-w-xl lg:ml-auto lg:mr-12">
        <span className="eyebrow text-brand">{c.contact.tag}</span>
        <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.8rem)] font-bold leading-tight text-earth">
          {c.contact.title}
        </h2>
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

      <form
        onSubmit={handleSubmit}
        className="mx-auto flex w-full max-w-xl flex-col gap-4 lg:mr-auto lg:ml-12"
        noValidate
      >
        <div className="grid grid-cols-2 gap-4">
          <input name="firstName" required placeholder={c.contact.fname} className={fieldClass} autoComplete="given-name" />
          <input name="lastName" required placeholder={c.contact.lname} className={fieldClass} autoComplete="family-name" />
        </div>
        <input name="email" type="email" required placeholder={c.contact.email} className={fieldClass} autoComplete="email" />
        <input name="organization" placeholder={c.contact.org} className={fieldClass} autoComplete="organization" />
        <select name="role" defaultValue={c.contact.roles[0]} className={`${fieldClass} [&>option]:text-black`}>
          {c.contact.roles.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <textarea name="message" required rows={4} placeholder={c.contact.message} className={`${fieldClass} resize-y`} />
        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/20"
        >
          {c.contact.send}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </button>
        <p role="status" aria-live="polite" className="min-h-5 text-sm font-semibold text-brand">
          {status}
        </p>
      </form>
    </section>
  );
}
