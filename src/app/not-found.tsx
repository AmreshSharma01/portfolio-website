export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <a href="/" className="rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700">
        Back to home
      </a>
    </main>
  );
}
