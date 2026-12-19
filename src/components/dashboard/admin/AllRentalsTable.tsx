"use client";

import { useEffect, useState } from "react";
import { Ban, Loader2, PackageSearch, Search } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePaginatedList } from "@/hooks/usePaginatedList";
import { apiFetch } from "@/lib/api";
import { formatCurrency } from "@/lib/format";
import type { StaffRental } from "@/types/rental";
import PaginationBar from "@/components/dashboard/shared/PaginationBar";
import {
  CustomerCell,
  DurationCell,
  OwnerCell,
} from "@/components/dashboard/shared/RentalCells";
import {
  BookingStatusBadge,
  PaymentStatusBadge,
} from "@/components/dashboard/customer/RentalStatusBadge";

const AllRentalsTable = () => {
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [target, setTarget] = useState<StaffRental | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  const { items, pagination, loading, error, goToPage, retry, reload } =
    usePaginatedList<StaffRental>("/api/admin/bookings", 10, search);

  // টাইপ থামার ০.৪ সেকেন্ড পর সার্চ চালাই
  useEffect(() => {
    const timer = setTimeout(() => setSearch(input.trim()), 400);
    return () => clearTimeout(timer);
  }, [input]);

  const confirmCancel = async () => {
    if (!target) return;
    setIsCancelling(true);
    try {
      const res = await apiFetch<{ message: string }>(
        `/api/admin/bookings/${target.id}/cancel`,
        { method: "PATCH" }
      );
      toast.success(res.message);
      setTarget(null);
      reload();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to cancel the booking."
      );
    } finally {
      setIsCancelling(false);
    }
  };

  const searchBox = (
    <div className="border-b border-teal-900/10 p-4 dark:border-white/10">
      <div className="relative w-full lg:max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search equipment, customer or owner"
          className="h-9 rounded-lg border-slate-200 bg-slate-50/50 pl-9 text-sm dark:border-white/10 dark:bg-[#1E293B]/60"
        />
      </div>
    </div>
  );

  let body: React.ReactNode;

  if (loading) {
    body = (
      <div className="space-y-3 p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-14 animate-pulse rounded-lg bg-slate-100 dark:bg-white/[0.06]"
          />
        ))}
      </div>
    );
  } else if (error) {
    body = (
      <div className="flex flex-col items-center gap-3 px-4 py-14 text-center">
        <p className="text-sm font-medium">{error}</p>
        <Button variant="outline" onClick={retry}>
          Try again
        </Button>
      </div>
    );
  } else if (pagination && pagination.total === 0) {
    body = (
      <div className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
          <PackageSearch className="h-6 w-6" />
        </div>
        <p className="text-sm font-semibold">No rentals found</p>
        <p className="text-sm text-muted-foreground">
          {search
            ? "Try a different search term."
            : "Bookings will appear here once customers start renting."}
        </p>
      </div>
    );
  } else {
    body = (
      <>
        <div className="overflow-x-auto">
          <Table className="min-w-[1200px]">
            <TableHeader>
              <TableRow className="bg-slate-50/70 hover:bg-slate-50/70 dark:bg-white/[0.03] dark:hover:bg-white/[0.03]">
                <TableHead className="px-4">Customer</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Equipment</TableHead>
                <TableHead>Rental Duration</TableHead>
                <TableHead className="text-right">Booking Amount</TableHead>
                <TableHead>Payment Status</TableHead>
                <TableHead>Booking Status</TableHead>
                <TableHead className="pr-4 text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((rental) => (
                <TableRow key={rental.id}>
                  <TableCell className="px-4">
                    <CustomerCell rental={rental} />
                  </TableCell>
                  <TableCell>
                    <OwnerCell rental={rental} />
                  </TableCell>
                  <TableCell className="max-w-[220px]">
                    <p className="line-clamp-2 text-sm font-medium">
                      {rental.equipmentName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Qty {rental.quantity}
                    </p>
                  </TableCell>
                  <TableCell>
                    <DurationCell rental={rental} />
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
                    {rental.cancellable ? (
                      <button
                        type="button"
                        onClick={() => setTarget(rental)}
                        className="inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-red-500/25 px-3 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 hover:text-red-700 dark:border-red-400/25 dark:text-red-400 dark:hover:bg-red-950/30"
                      >
                        <Ban className="h-3.5 w-3.5" />
                        Cancel
                      </button>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {pagination && (
          <PaginationBar pagination={pagination} onPageChange={goToPage} />
        )}
      </>
    );
  }

  const willRefund = target?.paymentStatus === "paid";

  return (
    <>
      {searchBox}
      {body}

      <Dialog
        open={Boolean(target)}
        onOpenChange={(open) => {
          if (!open && !isCancelling) setTarget(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel this booking?</DialogTitle>
            <DialogDescription>
              {willRefund
                ? `${target?.customerName}'s payment of ${formatCurrency(target?.totalAmount ?? 0)} for "${target?.equipmentName}" will be refunded through Stripe, and the equipment will become available again.`
                : `The unpaid booking for "${target?.equipmentName}" by ${target?.customerName} will be cancelled and the reserved units released.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setTarget(null)}
              disabled={isCancelling}
            >
              Keep booking
            </Button>
            <Button
              variant="destructive"
              onClick={confirmCancel}
              disabled={isCancelling}
            >
              {isCancelling ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Cancelling...
                </>
              ) : willRefund ? (
                "Cancel & refund"
              ) : (
                "Cancel booking"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AllRentalsTable;