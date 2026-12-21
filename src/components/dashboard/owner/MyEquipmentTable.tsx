"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Eye,
  Loader2,
  PackageSearch,
  Pencil,
  PlusCircle,
  Trash2,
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
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { apiFetch } from "@/lib/api";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";
import { EquipmentStatusBadge } from "@/components/dashboard/shared/EquipmentStatusBadge";
import type { EquipmentDetails, RentalType } from "@/types/equipment";

const PRICE_UNIT: Record<RentalType, string> = {
  Daily: "day",
  Weekly: "week",
  Monthly: "month",
};

const iconButton = cn(
  buttonVariants({ variant: "outline", size: "icon" }),
  "h-8 w-8 rounded-lg"
);

const MyEquipmentTable = () => {
  const [items, setItems] = useState<EquipmentDetails[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [target, setTarget] = useState<EquipmentDetails | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await apiFetch<{ data: EquipmentDetails[] }>(
        "/api/equipment/my"
      );
      setItems(res.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load your equipment."
      );
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const handleRetry = () => {
    setError(null);
    setItems(null);
    load();
  };

  const confirmDelete = async () => {
    if (!target) return;
    setIsDeleting(true);
    try {
      await apiFetch(`/api/equipment/${target.id}`, { method: "DELETE" });
      setItems((prev) => prev?.filter((i) => i.id !== target.id) ?? prev);
      toast.success("Equipment deleted.");
      setTarget(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete equipment."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  // Loading
  if (!items && !error) {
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

  // Error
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

  // Empty
  if (items && items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
          <PackageSearch className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">No equipment listed yet</p>
          <p className="text-sm text-muted-foreground">
            Add your first equipment and start earning from rentals.
          </p>
        </div>
        <Link
          href="/dashboard/owner/add-equipment"
          className="inline-flex h-9 items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-4 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Equipment
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <Table className="min-w-[860px]">
          <TableHeader>
            <TableRow className="bg-slate-50/70 hover:bg-slate-50/70 dark:bg-white/[0.03] dark:hover:bg-white/[0.03]">
              <TableHead className="px-4">Equipment Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Rental Price</TableHead>
              <TableHead className="text-right">Available Qty</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="pr-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items?.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="px-4">
                  <div className="flex items-center gap-3">
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image}
                        alt=""
                        className="h-10 w-10 shrink-0 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
                        <PackageSearch className="h-5 w-5" />
                      </div>
                    )}
                    <span className="line-clamp-2 max-w-[240px] font-medium">
                      {item.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {item.category}
                </TableCell>
                <TableCell className="whitespace-nowrap text-right font-semibold tabular-nums">
                  {formatCurrency(item.rentalPrice)}
                  <span className="text-xs font-normal text-muted-foreground">
                    {" "}
                    / {PRICE_UNIT[item.rentalType]}
                  </span>
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {item.availableQuantity}
                </TableCell>
                <TableCell>
                  <EquipmentStatusBadge status={item.status} />
                </TableCell>
                <TableCell className="pr-4">
                  <div className="flex items-center justify-end gap-1.5">
                    <Link
                      href={`/equipment/${item.id}`}
                      className={iconButton}
                      aria-label={`View details of ${item.name}`}
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/dashboard/owner/my-equipment/${item.id}/edit`}
                      className={iconButton}
                      aria-label={`Update ${item.name}`}
                      title="Update"
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setTarget(item)}
                      className={cn(
                        iconButton,
                        "cursor-pointer border-red-500/25 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-400/25 dark:text-red-400 dark:hover:bg-red-950/30"
                      )}
                      aria-label={`Delete ${item.name}`}
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog
        open={Boolean(target)}
        onOpenChange={(open) => {
          if (!open && !isDeleting) setTarget(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete equipment?</DialogTitle>
            <DialogDescription>
              &ldquo;{target?.name}&rdquo; will be permanently removed and
              taken off all favorites lists. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setTarget(null)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MyEquipmentTable;