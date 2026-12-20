import type { Metadata } from "next";
import Link from "next/link";
import { XCircle } from "lucide-react";
import { getSessionOrRedirect } from "@/lib/session";

export const metadata: Metadata = {
  title: "Payment Cancelled | EquipRent",
};

const PaymentCancelPage = async () => {
  await getSessionOrRedirect();

  return (
    <section className="bg-white py-12 sm:py-16 dark:bg-[#0B0F17]">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 text-center sm:px-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <XCircle className="h-8 w-8" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">
            Payment cancelled
          </h1>
          <p className="text-sm text-muted-foreground">
            No money was charged. Your booking is held for a short time, so you
            can still complete the payment from My Rentals.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard/customer/my-rentals"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-5 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
          >
            Go to My Rentals
          </Link>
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
};

export default PaymentCancelPage;