"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Loader2,
  PackageSearch,
} from "lucide-react";
import { toast } from "react-toastify";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Pagination, Rental } from "@/types/rental";
import { BookingStatusBadge, PaymentStatusBadge } from "./RentalStatusBadge";

// পরীক্ষার জন্য সাময়িকভাবে ২ করে দেখতে পারেন
const PAGE_SIZE = 10;

type ListResponse = { data: Rental[]; pagination: Pagination };

const formatHoldTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  });

const MyRentalsTable = () => {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<ListResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [payingId, setPayingId] = useState<string | null>(null);

  const load = useCallback(async (targetPage: number) => {
    try {
      const res = await apiFetch<ListResponse>(
        `/api/bookings/my?page=${targetPage}&limit=${PAGE_SIZE}`
      );
      setResult(res);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load your rentals."
      );
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load(page);
  }, [page, load]);

  const goToPage = (next: number) => {
    setResult(null);
    setPage(next);
  };

  const handleRetry = () => {
    setError(null);
    setResult(null);
    load(page);
  };

  const handlePay = async (rental: Rental) => {
    setPayingId(rental.id);
    let redirecting = false;

    try {
      const res = await apiFetch<{ url: string }>(
        "/api/payments/checkout-session",
        {
          method: "POST",
          body: JSON.stringify({ bookingId: rental.id }),
        }
      );
      redirecting = true;
      toast.info("Redirecting to secure payment...");
      window.location.assign(res.url);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not start the payment."
      );
      load(page); // hold ফুরিয়ে গেলে status নতুন করে দেখাতে
    } finally {
      if (!redirecting) setPayingId(null);
    }
  };

  if (!result && !error) {
    return (
      <div className="space-y-3 p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-12 animate-pulse rounded-lg bg-slate-100 dark:bg-white/[0.06]"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 px-4 py-14 text-center">
        <p className="text-sm font-medium">{error}</p>
        <Button variant="outline" onClick={handleRetry}>
          Try again
        </Button>
      </div>
    );
  }

  const rentals = result?.data ?? [];
  const pagination = result?.pagination;

  if (pagination && pagination.total === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
          <PackageSearch className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">No rentals yet</p>
          <p className="text-sm text-muted-foreground">
            Your bookings will appear here once you rent equipment.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex h-9 items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-4 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
        >
          Browse Equipment
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <Table className="min-w-[1040px]">
          <TableHeader>
            <TableRow className="bg-slate-50/70 hover:bg-slate-50/70 dark:bg-white/[0.03] dark:hover:bg-white/[0.03]">
              <TableHead className="px-4">Equipment Name</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead>Booking Date</TableHead>
              <TableHead className="text-right">Total Amount</TableHead>
              <TableHead>Payment Status</TableHead>
              <TableHead>Booking Status</TableHead>
              <TableHead className="pr-4 text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rentals.map((rental) => (
              <TableRow key={rental.id}>
                <TableCell className="max-w-[240px] px-4">
                  <Link
                    href={`/equipment/${rental.equipmentId}`}
                    className="line-clamp-2 font-medium hover:text-teal-800 hover:underline dark:hover:text-emerald-300"
                  >
                    {rental.equipmentName}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    Qty {rental.quantity}
                  </p>
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {formatDate(rental.startDate)}
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {formatDate(rental.endDate)}
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {formatDate(rental.createdAt)}
                </TableCell>
                <TableCell className="whitespace-nowrap text-right font-semibold tabular-nums">
                  {formatCurrency(rental.totalAmount)}
                </TableCell>
                <TableCell>
                  <PaymentStatusBadge status={rental.paymentStatus} />
                </TableCell>
                <TableCell>
                  <BookingStatusBadge status={rental.bookingStatus} />
                </TableCell>
                <TableCell className="pr-4 text-right">
                  {rental.payable ? (
                    <div className="flex flex-col items-end gap-1">
                      <button
                        type="button"
                        onClick={() => handlePay(rental)}
                        disabled={payingId === rental.id}
                        className="inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-3 text-xs font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 dark:from-teal-700 dark:to-emerald-600"
                      >
                        {payingId === rental.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <CreditCard className="h-3.5 w-3.5" />
                        )}
                        Pay Now
                      </button>
                      {rental.holdExpiresAt && (
                        <span className="text-[11px] text-muted-foreground">
                          Reserved until {formatHoldTime(rental.holdExpiresAt)}
                        </span>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={`/equipment/${rental.equipmentId}`}
                      className="text-xs font-semibold text-teal-800 hover:underline dark:text-emerald-400"
                    >
                      View
                    </Link>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {pagination && (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-teal-900/10 px-4 py-3 text-sm sm:flex-row dark:border-white/10">
          <p className="text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-foreground">
              {(pagination.page - 1) * pagination.limit + 1}–
              {Math.min(pagination.page * pagination.limit, pagination.total)}
            </span>{" "}
            of{" "}
            <span className="font-medium text-foreground">
              {pagination.total}
            </span>
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => goToPage(pagination.page - 1)}
              disabled={pagination.page <= 1}
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Previous
            </Button>
            <span className="px-1 text-muted-foreground tabular-nums">
              {pagination.page} / {pagination.totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => goToPage(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages}
            >
              Next
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default MyRentalsTable;