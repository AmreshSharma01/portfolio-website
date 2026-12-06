import { ArrowUpRight, Mail, MapPin, type LucideIcon } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Section } from "./Section";

type Item = {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  Icon: LucideIcon | (({ className }: { className?: string }) => React.JSX.Element);
};

const handle = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function Contact() {
  const items: Item[] = [
    { label: "email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: "location", value: profile.location, Icon: MapPin },
    { label: "linkedin", value: handle(profile.links.linkedin), href: profile.links.linkedin, external: true, Icon: LinkedInIcon },
    { label: "github", value: handle(profile.links.github), href: profile.links.github, external: true, Icon: GitHubIcon },
  ];

  return (
    <Section id="contact" index={7} title="Contact" subtitle="Open to data engineering conversations and opportunities">
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map(({ label, value, href, external, Icon }) => {
          const body = (
            <>
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-brand-600/20 bg-brand-50 text-brand-600 dark:border-brand-300/20 dark:bg-brand-300/10 dark:text-brand-300">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-xs text-slate-500 dark:text-slate-400">{label}:</span>
                <span className="block truncate font-semibold text-slate-900 dark:text-white">{value}</span>
              </span>
              {href && (
                <ArrowUpRight
                  className="size-4 shrink-0 text-slate-400 transition group-hover:text-brand-600 dark:group-hover:text-brand-300"
                  aria-hidden="true"
                />
              )}
            </>
          );
          const cls =
            "group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900";
          return (
            <li key={label} className="min-w-0">
              {href ? (
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`${cls} transition hover:border-brand-500/50 dark:hover:border-brand-400/40`}
                >
                  {body}
                  {external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
