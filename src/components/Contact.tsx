"use client";

import { CheckCircle2, LoaderCircle, Mail, MapPin, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { ExternalLink } from "./ExternalLink";
import { Section } from "./Section";
import { Window } from "./Window";

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "mt-1.5 block w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(profile.formspreeEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const contactItems = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <Section id="contact" index={7} title="Contact" subtitle="Get in touch">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div className="space-y-4">
          {contactItems.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex items-center gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-brand-600/20 bg-brand-50 text-brand-600 dark:border-brand-300/20 dark:bg-brand-300/10 dark:text-brand-300">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{label.toLowerCase()}:</p>
                {href ? (
                  <a
                    href={href}
                    className="font-semibold break-all text-slate-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-300"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="font-semibold text-slate-900 dark:text-white">{value}</p>
                )}
              </div>
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <ExternalLink
              href={profile.links.linkedin}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 font-mono text-sm text-slate-700 hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-brand-300"
            >
              <LinkedInIcon className="size-4" /> LinkedIn
            </ExternalLink>
            <ExternalLink
              href={profile.links.github}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 font-mono text-sm text-slate-700 hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-brand-300"
            >
              <GitHubIcon className="size-4" /> GitHub
            </ExternalLink>
          </div>
        </div>

        <Window title="~/contact/new-message" bodyClassName="p-6 sm:p-8">
        <form action={profile.formspreeEndpoint} method="POST" onSubmit={onSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block font-mono text-xs text-slate-600 dark:text-slate-300">
              Name
              <input name="name" type="text" required autoComplete="name" className={inputClass} />
            </label>
            <label className="block font-mono text-xs text-slate-600 dark:text-slate-300">
              Email
              <input name="email" type="email" required autoComplete="email" className={inputClass} />
            </label>
          </div>
          <label className="block font-mono text-xs text-slate-600 dark:text-slate-300">
            Subject
            <input name="subject" type="text" required className={inputClass} />
          </label>
          <label className="block font-mono text-xs text-slate-600 dark:text-slate-300">
            Message
            <textarea name="message" rows={6} required className={inputClass} />
          </label>
          {/* Honeypot field Formspree uses to filter spam */}
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-5 py-3 font-mono text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {status === "sending" ? (
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="size-4" aria-hidden="true" />
              )}
              {status === "sending" ? "sending…" : "send message"}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === "sent" && (
                <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="size-4" aria-hidden="true" /> Thanks, your message was sent.
                </span>
              )}
              {status === "error" && (
                <span className="text-red-700 dark:text-red-400">
                  Something went wrong. Please email me at{" "}
                  <a href={`mailto:${profile.email}`} className="underline">
                    {profile.email}
                  </a>
                  .
                </span>
              )}
            </p>
          </div>
        </form>
        </Window>
      </div>
    </Section>
  );
}
