import Link from "next/link";

const buttonPrimary =
  "inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-5 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600";
const buttonOutline =
  "inline-flex h-10 items-center justify-center rounded-lg border border-teal-900/20 px-5 text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-900/5 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[0.06]";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="max-w-md space-y-5 text-center">
        <p className="bg-gradient-to-r from-teal-900 to-green-600 bg-clip-text text-7xl font-bold text-transparent dark:from-teal-300 dark:to-emerald-400">
          404
        </p>
        <h1 className="text-2xl font-bold tracking-tight">Page not found</h1>
        <p className="text-sm text-muted-foreground">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonPrimary}>Back to Home</Link>
          <Link href="/equipment" className={buttonOutline}>Browse Equipment</Link>
        </div>
      </div>
    </section>
  );
}