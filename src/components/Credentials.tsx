import { Award, GraduationCap } from "lucide-react";
import { profile, type Education as EducationEntry } from "@/data/profile";
import { Section } from "./Section";

const card =
  "flex gap-4 rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";
const iconWrap =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-brand-600/20 bg-brand-50 text-brand-600 dark:border-brand-300/20 dark:bg-brand-300/10 dark:text-brand-300";

export function Certifications() {
  return (
    <Section id="certifications" index={3} title="Certifications" subtitle="Credentials and certificates">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.certifications.map((c) => (
          <li key={c.name} className={`${card} p-5`}>
            <span className={iconWrap}>
              <Award className="size-4.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-900 dark:text-white">{c.name}</h3>
              <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                {c.issuer.toLowerCase()} · {c.year}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" index={6} title="Education" className="bg-slate-50 dark:bg-slate-900/40">
      <ul className="grid gap-5 md:grid-cols-2">
        {(profile.education as readonly EducationEntry[]).map((e) => (
          <li key={e.school} className={`${card} p-6`}>
            <span className={iconWrap}>
              <GraduationCap className="size-4.5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                {e.degree}, {e.field}
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                {e.school}
                {e.location ? `, ${e.location}` : ""}
              </p>
              {e.start && e.end && (
                <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {e.start} → {e.end}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
