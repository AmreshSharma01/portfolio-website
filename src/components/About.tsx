import { profile } from "@/data/profile";
import { Section } from "./Section";
import { Window } from "./Window";

export function About() {
  const current = profile.experience[0];
  const facts: [string, string][] = [
    ["role", current.title],
    ["company", current.company],
    ["location", profile.location],
    ["experience", `${profile.yearsExperience} years`],
    ["focus", "ETL/ELT · lakehouse · data quality"],
    ["clouds", "Azure · AWS · Databricks · Snowflake"],
    ["education", profile.education.map((e) => e.degree).join(" · ")],
  ];

  return (
    <Section id="about" index={1} title="About me" subtitle="Data engineering, cloud and geospatial">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
        <div className="space-y-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Window title="profile.yaml" bodyClassName="p-5">
          <dl className="space-y-2 font-mono text-sm">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-2">
                <dt className="text-brand-600 dark:text-brand-300">{k}:</dt>
                <dd className="text-slate-700 dark:text-slate-200">{v}</dd>
              </div>
            ))}
          </dl>
        </Window>
      </div>
    </Section>
  );
}
