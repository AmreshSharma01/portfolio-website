import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
        <p>
          © {new Date().getFullYear()} {profile.name}
          <span className="mx-2 text-slate-300 dark:text-slate-700">|</span>
          built with Next.js · deployed via GitHub Actions
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-brand-600 dark:hover:text-brand-300">
          cd ~ <ArrowUp className="size-3.5" aria-hidden="true" />
          <span className="sr-only">Back to top</span>
        </a>
      </div>
    </footer>
  );
}
