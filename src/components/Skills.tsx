import { BrainCircuit, Cloud, Code, Database, Workflow, type LucideIcon } from "lucide-react";
import { profile, type SkillGroup } from "@/data/profile";
import { Section } from "./Section";

const icons: Record<SkillGroup["icon"], LucideIcon> = {
  data: Workflow,
  cloud: Cloud,
  warehouse: Database,
  ai: BrainCircuit,
  code: Code,
};

const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

export function Skills() {
  return (
    <Section id="skills" index={2} title="Skills" subtitle="The stack I work with" className="bg-slate-50 dark:bg-slate-900/40">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.skills.map((group) => {
          const Icon = icons[group.icon];
          return (
            <li
              key={group.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-500/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-400/40"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex size-9 items-center justify-center rounded-md border border-brand-600/20 bg-brand-50 text-brand-600 dark:border-brand-300/20 dark:bg-brand-300/10 dark:text-brand-300">
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{group.title}</h3>
                  <p aria-hidden="true" className="font-mono text-xs text-slate-400 dark:text-slate-500">
                    {slug(group.title)}[{group.items.length}]
                  </p>
                </div>
              </div>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
