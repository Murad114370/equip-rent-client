"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/format";

type ConfirmedBooking = {
  id: string;
  equipmentName: string;
  startDate: string;
  endDate: string;
  quantity: number;
  totalAmount: number;
  paymentStatus: string;
  bookingStatus: string;
};

type Status = "loading" | "success" | "error";

const rowClass = "flex items-center justify-between gap-4 py-2.5 text-sm";

const PaymentSuccess = ({ sessionId }: { sessionId?: string }) => {
  const [status, setStatus] = useState<Status>(sessionId ? "loading" : "error");
  const [booking, setBooking] = useState<ConfirmedBooking | null>(null);
  const [message, setMessage] = useState(
    sessionId ? "" : "No payment session was found."
  );
  const started = useRef(false);

  useEffect(() => {
    if (!sessionId || started.current) return;
    started.current = true;

    apiFetch<{ data: ConfirmedBooking }>("/api/payments/confirm", {
      method: "POST",
      body: JSON.stringify({ sessionId }),
    })
      .then((res) => {
        setBooking(res.data);
        setStatus("success");
      })
      .catch((err) => {
        setMessage(
          err instanceof Error
            ? err.message
            : "We could not verify your payment."
        );
        setStatus("error");
      });
  }, [sessionId]);

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <Loader2 className="h-10 w-10 animate-spin text-green-700 dark:text-emerald-400" />
        <p className="text-sm font-medium">Verifying your payment...</p>
        <p className="text-xs text-muted-foreground">
          Please don&apos;t close this page.
        </p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-red-600 dark:text-red-400">
          <XCircle className="h-7 w-7" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">
            Payment could not be verified
          </h1>
          <p className="mx-auto max-w-md text-sm text-muted-foreground">
            {message} If money was deducted, check My Rentals in a minute or
            contact support.
          </p>
        </div>
        <Link
          href="/dashboard/customer/my-rentals"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-5 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
        >
          Go to My Rentals
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">
            Payment successful
          </h1>
          <p className="text-sm text-muted-foreground">
            Your booking is confirmed. The owner has been notified of your
            rental.
          </p>
        </div>
      </div>

      {booking && (
        <div className="divide-y divide-teal-900/10 rounded-2xl border border-teal-900/10 bg-card px-5 dark:divide-white/10 dark:border-white/10">
          <div className={rowClass}>
            <span className="text-muted-foreground">Equipment</span>
            <span className="text-right font-medium">
              {booking.equipmentName}
            </span>
          </div>
          <div className={rowClass}>
            <span className="text-muted-foreground">Rental period</span>
            <span className="text-right font-medium">
              {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
            </span>
          </div>
          <div className={rowClass}>
            <span className="text-muted-foreground">Quantity</span>
            <span className="font-medium tabular-nums">{booking.quantity}</span>
          </div>
          <div className={rowClass}>
            <span className="text-muted-foreground">Amount paid</span>
            <span className="text-lg font-bold tabular-nums text-teal-900 dark:text-emerald-300">
              {formatCurrency(booking.totalAmount)}
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/dashboard/customer/my-rentals"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-5 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
        >
          View My Rentals
        </Link>
        <Link
          href="/"
          className="inline-flex h-10 items-center justify-center rounded-lg border border-teal-900/20 px-5 text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-900/5 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[0.06]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default PaymentSuccess;