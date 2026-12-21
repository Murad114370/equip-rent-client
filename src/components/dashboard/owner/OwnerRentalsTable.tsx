"use client";

import Link from "next/link";
import { PackageSearch } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { usePaginatedList } from "@/hooks/usePaginatedList";
import { formatCurrency } from "@/lib/format";
import type { StaffRental } from "@/types/rental";
import PaginationBar from "@/components/dashboard/shared/PaginationBar";
import {
  CustomerCell,
  DurationCell,
  EquipmentCell,
} from "@/components/dashboard/shared/RentalCells";
import {
  BookingStatusBadge,
  PaymentStatusBadge,
} from "@/components/dashboard/customer/RentalStatusBadge";

const OwnerRentalsTable = () => {
  const { items, pagination, loading, error, goToPage, retry } =
    usePaginatedList<StaffRental>("/api/bookings/owner");

  if (loading) {
    return (
      <div className="space-y-3 p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-14 animate-pulse rounded-lg bg-slate-100 dark:bg-white/[0.06]"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 px-4 py-14 text-center">
        <p className="text-sm font-medium">{error}</p>
        <Button variant="outline" onClick={retry}>
          Try again
        </Button>
      </div>
    );
  }

  if (pagination && pagination.total === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
          <PackageSearch className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">No rentals yet</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Bookings on your equipment will appear here once customers rent it.
          </p>
        </div>
        <Link
          href="/dashboard/owner/my-equipment"
          className="text-sm font-semibold text-teal-800 hover:underline dark:text-emerald-400"
        >
          Go to My Equipment
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <Table className="min-w-[1080px]">
          <TableHeader>
            <TableRow className="bg-slate-50/70 hover:bg-slate-50/70 dark:bg-white/[0.03] dark:hover:bg-white/[0.03]">
              <TableHead className="px-4">Customer Information</TableHead>
              <TableHead>Equipment</TableHead>
              <TableHead>Rental Duration</TableHead>
              <TableHead className="text-right">Required Qty</TableHead>
              <TableHead className="text-right">Booking Amount</TableHead>
              <TableHead>Payment Status</TableHead>
              <TableHead className="pr-4">Booking Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((rental) => (
              <TableRow key={rental.id}>
                <TableCell className="px-4">
                  <CustomerCell rental={rental} />
                </TableCell>
                <TableCell>
                  <EquipmentCell rental={rental} />
                </TableCell>
                <TableCell>
                  <DurationCell rental={rental} />
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {rental.quantity}
                </TableCell>
                <TableCell className="whitespace-nowrap text-right font-semibold tabular-nums">
                  {formatCurrency(rental.totalAmount)}
                </TableCell>
                <TableCell>
                  <PaymentStatusBadge status={rental.paymentStatus} />
                </TableCell>
                <TableCell className="pr-4">
                  <BookingStatusBadge status={rental.bookingStatus} />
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
};

export default OwnerRentalsTable;