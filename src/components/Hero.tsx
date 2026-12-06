import { ArrowRight, Download, MapPin, Send } from "lucide-react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { ExternalLink } from "./ExternalLink";
import { Window } from "./Window";

const socialClass =
  "inline-flex items-center gap-2 rounded-md px-2 py-1.5 font-mono text-sm text-slate-500 transition hover:bg-slate-100 hover:text-brand-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-brand-300";

// Medallion lakehouse flow, matching the architecture described in About.
const pipeline = [
  { stage: "sources", note: "ingest" },
  { stage: "bronze", note: "raw" },
  { stage: "silver", note: "clean & validate" },
  { stage: "gold", note: "model" },
  { stage: "analytics", note: "serve" },
];

const stageColor: Record<string, string> = {
  bronze: "border-amber-700/40 text-amber-800 dark:text-amber-400",
  silver: "border-slate-400/60 text-slate-600 dark:text-slate-300",
  gold: "border-yellow-500/50 text-yellow-700 dark:text-yellow-300",
};

export function Hero() {
  const stats = [
    { value: profile.yearsExperience, label: "years experience" },
    { value: String(profile.certifications.length), label: "certifications" },
    { value: String(profile.projects.length), label: "projects" },
  ];

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
          <div className="animate-fade-up order-2 md:order-1">
            <p className="font-mono text-sm text-brand-600 dark:text-brand-300">
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">
                ${" "}
              </span>
              whoami
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {profile.name}
            </h1>
            <p className="mt-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-md border border-brand-600/20 bg-brand-50 px-3 py-1.5 font-mono text-sm text-brand-700 sm:text-base dark:border-brand-300/20 dark:bg-brand-300/10 dark:text-brand-200">
              {profile.headline}
            </p>
            <div className="mt-5 max-w-xl space-y-1 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {profile.intro.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 font-mono text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                <Send className="size-4" aria-hidden="true" /> contact
              </a>
              <a
                href={profile.resume.href}
                download={profile.resume.fileName}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 font-mono text-sm font-semibold text-slate-800 transition hover:border-brand-500 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-brand-400 dark:hover:text-brand-300"
              >
                <Download className="size-4" aria-hidden="true" /> resume.pdf
              </a>
            </div>

            <ul className="mt-5 flex flex-wrap gap-1" aria-label="Social profiles">
              <li>
                <ExternalLink href={profile.links.linkedin} className={socialClass}>
                  <LinkedInIcon className="size-4" /> linkedin
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={profile.links.github} className={socialClass}>
                  <GitHubIcon className="size-4" /> github
                </ExternalLink>
              </li>
            </ul>

            <dl className="mt-8 grid max-w-md grid-cols-3 divide-x divide-slate-200 rounded-lg border border-slate-200 bg-white/70 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/60">
              {stats.map((s) => (
                <div key={s.label} className="px-3 py-3 sm:px-4">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">{s.label}</dt>
                  <dd className="font-mono text-2xl font-semibold text-slate-900 dark:text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-fade-up order-1 mx-auto w-56 sm:w-64 md:order-2 lg:w-72">
            <Window title="~/amresh/headshot.webp">
              <Image
                src={profile.photo.src}
                alt={`Portrait of ${profile.name}`}
                width={profile.photo.width}
                height={profile.photo.height}
                priority
                className="aspect-[4/5] w-full object-cover"
              />
              <p className="flex items-center gap-1.5 border-t border-slate-200 px-4 py-2 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <MapPin className="size-3.5" aria-hidden="true" /> {profile.location} · IBM
              </p>
            </Window>
          </div>
        </div>

        <figure className="animate-fade-up mt-14">
          <figcaption className="mb-3 font-mono text-xs text-slate-500 dark:text-slate-400">
            {"// what I build: medallion lakehouse pipelines"}
          </figcaption>
          <ol className="flex flex-wrap items-center gap-2 font-mono text-sm">
            {pipeline.map((p, i) => (
              <li key={p.stage} className="flex items-center gap-2">
                <span
                  className={`rounded-md border bg-white px-3 py-2 dark:bg-slate-900 ${
                    stageColor[p.stage] ?? "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200"
                  }`}
                >
                  <span className="font-semibold">{p.stage}</span>
                  <span className="ml-2 hidden text-xs text-slate-500 sm:inline dark:text-slate-400">{p.note}</span>
                </span>
                {i < pipeline.length - 1 && (
                  <ArrowRight className="size-4 text-brand-500" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  );
}
