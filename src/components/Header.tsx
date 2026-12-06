"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md dark:border-slate-800/70 dark:bg-slate-950/80">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="font-mono text-base font-semibold text-slate-900 dark:text-white">
          <span className="text-brand-600 dark:text-brand-300">~/</span>amresh-sharma
          <span aria-hidden="true" className="cursor-blink text-brand-600 dark:text-brand-300" />
        </a>

        <div className="flex items-center gap-1">
          <ol className="hidden items-center gap-1 lg:flex">
            {navItems.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-2.5 py-2 font-mono text-sm text-slate-600 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300"
                >
                  <span aria-hidden="true" className="text-brand-600 dark:text-brand-300">
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  {item.label.toLowerCase()}
                </a>
              </li>
            ))}
          </ol>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <ol
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-4 py-2 lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          {navItems.map((item, i) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 font-mono text-base text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span aria-hidden="true" className="text-brand-600 dark:text-brand-300">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                {item.label.toLowerCase()}
              </a>
            </li>
          ))}
        </ol>
      )}
    </header>
  );
}
