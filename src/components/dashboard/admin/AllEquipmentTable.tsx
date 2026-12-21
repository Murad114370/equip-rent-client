"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  Loader2,
  PackageSearch,
  Pencil,
  Search,
  Trash2,
  X,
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
import { Input } from "@/components/ui/input";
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
import type {
  EquipmentDetails,
  EquipmentStatus,
  RentalType,
} from "@/types/equipment";

type Filter = "all" | EquipmentStatus;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

const PRICE_UNIT: Record<RentalType, string> = {
  Daily: "day",
  Weekly: "week",
  Monthly: "month",
};

const iconButton = cn(
  buttonVariants({ variant: "outline", size: "icon" }),
  "h-8 w-8 cursor-pointer rounded-lg disabled:cursor-not-allowed disabled:opacity-40"
);

const AllEquipmentTable = () => {
  const [items, setItems] = useState<EquipmentDetails[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [target, setTarget] = useState<EquipmentDetails | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await apiFetch<{ data: EquipmentDetails[] }>(
        "/api/admin/equipment"
      );
      setItems(res.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load equipment."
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

  const counts = useMemo(() => {
    const base = { all: 0, pending: 0, approved: 0, rejected: 0 };
    items?.forEach((i) => {
      base.all += 1;
      base[i.status] += 1;
    });
    return base;
  }, [items]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (items ?? []).filter((i) => {
      if (filter !== "all" && i.status !== filter) return false;
      if (!q) return true;
      return [i.name, i.category, i.owner.name, i.owner.email]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [items, filter, query]);

  const changeStatus = async (
    item: EquipmentDetails,
    status: "approved" | "rejected"
  ) => {
    setBusyId(item.id);
    try {
      const res = await apiFetch<{ data: EquipmentDetails }>(
        `/api/admin/equipment/${item.id}/status`,
        { method: "PATCH", body: JSON.stringify({ status }) }
      );
      setItems((prev) =>
        prev?.map((i) => (i.id === item.id ? res.data : i)) ?? prev
      );
      toast.success(
        status === "approved" ? "Equipment approved." : "Equipment rejected."
      );
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update status."
      );
    } finally {
      setBusyId(null);
    }
  };

  const confirmDelete = async () => {
    if (!target) return;
    setIsDeleting(true);
    try {
      await apiFetch(`/api/admin/equipment/${target.id}`, {
        method: "DELETE",
      });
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

  if (!items && !error) {
    return (
      <div className="space-y-3 p-4">
        {Array.from({ length: 6 }).map((_, i) => (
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

  return (
    <>
      {/* Filters + search */}
      <div className="flex flex-col gap-3 border-b border-teal-900/10 p-4 lg:flex-row lg:items-center lg:justify-between dark:border-white/10">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                filter === f.value
                  ? "border-green-600/40 bg-gradient-to-r from-teal-900/10 to-green-600/15 text-teal-900 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:bg-none dark:text-emerald-300"
                  : "border-slate-200 text-slate-600 hover:bg-teal-900/5 dark:border-white/10 dark:text-slate-400 dark:hover:bg-white/[0.06]"
              )}
            >
              {f.label}
              <span className="rounded-md bg-slate-900/5 px-1.5 text-[11px] tabular-nums dark:bg-white/10">
                {counts[f.value]}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, category or owner"
            className="h-9 rounded-lg border-slate-200 bg-slate-50/50 pl-9 text-sm dark:border-white/10 dark:bg-[#1E293B]/60"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
            <PackageSearch className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold">No equipment found</p>
          <p className="text-sm text-muted-foreground">
            Try a different filter or search term.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table className="min-w-[980px]">
            <TableHeader>
              <TableRow className="bg-slate-50/70 hover:bg-slate-50/70 dark:bg-white/[0.03] dark:hover:bg-white/[0.03]">
                <TableHead className="px-4">Equipment</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead className="text-right">Rental Price</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="pr-4 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((item) => {
                const busy = busyId === item.id;
                return (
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
                        <div className="min-w-0">
                          <p className="line-clamp-1 max-w-[220px] font-medium">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.category}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="max-w-[180px] truncate text-sm font-medium">
                        {item.owner.name}
                      </p>
                      <p className="max-w-[180px] truncate text-xs text-muted-foreground">
                        {item.owner.email}
                      </p>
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
                        <button
                          type="button"
                          onClick={() => changeStatus(item, "approved")}
                          disabled={busy || item.status === "approved"}
                          className={cn(
                            iconButton,
                            "border-emerald-600/30 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-400 dark:hover:bg-emerald-950/30"
                          )}
                          aria-label={`Approve ${item.name}`}
                          title="Approve"
                        >
                          {busy ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Check className="h-4 w-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => changeStatus(item, "rejected")}
                          disabled={busy || item.status === "rejected"}
                          className={cn(
                            iconButton,
                            "border-amber-500/30 text-amber-700 hover:bg-amber-50 hover:text-amber-800 dark:border-amber-400/30 dark:text-amber-400 dark:hover:bg-amber-950/30"
                          )}
                          aria-label={`Reject ${item.name}`}
                          title="Reject"
                        >
                          <X className="h-4 w-4" />
                        </button>
                        <Link
                          href={`/dashboard/admin/all-equipment/${item.id}/edit`}
                          className={iconButton}
                          aria-label={`Update ${item.name}`}
                          title="Update"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setTarget(item)}
                          disabled={busy}
                          className={cn(
                            iconButton,
                            "border-red-500/25 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-400/25 dark:text-red-400 dark:hover:bg-red-950/30"
                          )}
                          aria-label={`Delete ${item.name}`}
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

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
              &ldquo;{target?.name}&rdquo; by {target?.owner.name} will be
              permanently removed and taken off all favorites lists. This
              cannot be undone.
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

export default AllEquipmentTable;