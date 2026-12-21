"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="max-w-md space-y-5 text-center">
        <p className="bg-gradient-to-r from-red-700 to-orange-500 bg-clip-text text-6xl font-bold text-transparent">
          Oops
        </p>
        <h1 className="text-2xl font-bold tracking-tight">Something went wrong</h1>
        <p className="text-sm text-muted-foreground">
          An unexpected error occurred. Please try again, or go back to the home page.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-5 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-teal-900/20 px-5 text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-900/5 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[0.06]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}