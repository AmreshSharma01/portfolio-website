type Props = {
  title: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
};

/** Terminal/editor-style frame with traffic-light dots and a file-name title bar. */
export function Window({ title, children, className = "", bodyClassName = "" }: Props) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-amber-400/80" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" />
        </span>
        <span className="ml-2 truncate font-mono text-xs text-slate-500 dark:text-slate-400">{title}</span>
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}
