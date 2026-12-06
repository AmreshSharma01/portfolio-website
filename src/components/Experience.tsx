import { MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section
      id="experience"
      index={4}
      title="Experience"
      subtitle="Where I have worked"
      className="bg-slate-50 dark:bg-slate-900/40"
    >
      <ol className="relative mx-auto max-w-4xl">
        {profile.experience.map((role, i) => {
          const current = role.end === "Present";
          return (
            <li key={`${role.company}-${role.start}`} className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
              {/* git-graph style rail and commit node */}
              {i < profile.experience.length - 1 && (
                <span aria-hidden="true" className="absolute top-3 bottom-0 left-[7px] w-0.5 bg-slate-200 dark:bg-slate-800" />
              )}
              <span
                aria-hidden="true"
                className={`absolute top-1.5 left-0 size-4 rounded-full border-2 ${
                  current
                    ? "border-brand-600 bg-brand-400 dark:border-brand-300"
                    : "border-slate-400 bg-white dark:border-slate-500 dark:bg-slate-950"
                }`}
              />
              <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {role.title} <span className="font-mono text-brand-600 dark:text-brand-300">@{role.company}</span>
                  </h3>
                  <p className="shrink-0 self-start rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    {role.start} → {role.end}
                  </p>
                </div>
                <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {role.location}
                </p>
                <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-300">
                  {role.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-0.5 font-mono text-brand-600 dark:text-brand-300">
                        ›
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
