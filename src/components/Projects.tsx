import { ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { GitHubIcon } from "./BrandIcons";
import { ExternalLink } from "./ExternalLink";
import { Section } from "./Section";

const repoPath = (url: string) => url.replace(/^https?:\/\/(www\.)?github\.com\//, "");

export function Projects() {
  return (
    <Section
      id="projects"
      index={4}
      title="Projects"
      subtitle="Data, analytics and geospatial work"
      className="bg-slate-50 dark:bg-slate-900/40"
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {profile.projects.map((p) => {
          const codeUrl = "codeUrl" in p ? p.codeUrl : undefined;
          return (
            <li key={p.title} className="min-w-0">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-brand-500/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-400/40">
                <div className="aspect-[3/2] overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
                  <Image
                    src={p.image}
                    alt={`${p.title} cover`}
                    width={640}
                    height={425}
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {p.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded border border-brand-600/20 bg-brand-50 px-2 py-0.5 font-mono text-xs text-brand-700 dark:border-brand-300/20 dark:bg-brand-300/10 dark:text-brand-200"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 border-t border-slate-200 pt-3 font-mono text-xs dark:border-slate-800">
                    {codeUrl ? (
                      <ExternalLink
                        href={codeUrl}
                        className="flex min-w-0 items-center gap-1.5 text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300"
                      >
                        <GitHubIcon className="size-3.5 shrink-0" />
                        <span className="truncate">{repoPath(codeUrl)}</span>
                        <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </ExternalLink>
                    ) : (
                      <p className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        <Lock className="size-3.5" aria-hidden="true" /> repo not public yet
                      </p>
                    )}
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
