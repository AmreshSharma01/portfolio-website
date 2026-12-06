type Props = {
  id: string;
  index: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ id, index, title, subtitle, children, className = "" }: Props) {
  const num = String(index).padStart(2, "0");
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <header className="mb-10 sm:mb-14">
          <p className="font-mono text-sm text-brand-600 dark:text-brand-300">
            <span aria-hidden="true">{num}. </span>
            <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">
              {"// "}
            </span>
            {id}
          </p>
          <div className="mt-2 flex items-center gap-4">
            <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {title}
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          </div>
          {subtitle && <p className="mt-2 text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
