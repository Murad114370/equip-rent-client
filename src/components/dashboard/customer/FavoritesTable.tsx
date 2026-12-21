"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Eye, Heart, Loader2, PackageSearch } from "lucide-react";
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
import { apiFetch } from "@/lib/api";
import { formatCurrency, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { FavoriteEquipment, RentalType } from "@/types/equipment";

const PRICE_UNIT: Record<RentalType, string> = {
  Daily: "day",
  Weekly: "week",
  Monthly: "month",
};

const FavoritesTable = () => {
  const [items, setItems] = useState<FavoriteEquipment[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await apiFetch<{ data: FavoriteEquipment[] }>(
        "/api/favorites"
      );
      setItems(res.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load your favorites."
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

  const handleRemove = async (item: FavoriteEquipment) => {
    setRemovingId(item.id);
    try {
      await apiFetch(`/api/favorites/${item.id}`, { method: "DELETE" });
      setItems((prev) => prev?.filter((i) => i.id !== item.id) ?? prev);
      toast.success("Removed from favorites.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to remove favorite."
      );
    } finally {
      setRemovingId(null);
    }
  };

  if (!items && !error) {
    return (
      <div className="space-y-3 p-4">
        {Array.from({ length: 4 }).map((_, i) => (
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

  if (items && items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
          <Heart className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">No favorites yet</p>
          <p className="text-sm text-muted-foreground">
            Tap the heart on any equipment page to save it here.
          </p>
        </div>
        <Link
          href="/equipment"
          className="inline-flex h-9 items-center justify-center rounded-lg bg-gradient-to-r from-teal-900 to-green-600 px-4 text-sm font-semibold text-white shadow-sm ring-1 ring-white/15 transition-all hover:opacity-95 dark:from-teal-700 dark:to-emerald-600"
        >
          Browse Equipment
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table className="min-w-[860px]">
        <TableHeader>
          <TableRow className="bg-slate-50/70 hover:bg-slate-50/70 dark:bg-white/[0.03] dark:hover:bg-white/[0.03]">
            <TableHead className="px-4">Equipment</TableHead>
            <TableHead>Location</TableHead>
            <TableHead className="text-right">Rental Price</TableHead>
            <TableHead>Availability</TableHead>
            <TableHead>Saved On</TableHead>
            <TableHead className="pr-4 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items?.map((item) => {
            const available = item.availableQuantity > 0;
            const removing = removingId === item.id;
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
                <TableCell className="max-w-[180px] truncate text-muted-foreground">
                  {item.location}
                </TableCell>
                <TableCell className="whitespace-nowrap text-right font-semibold tabular-nums">
                  {formatCurrency(item.rentalPrice)}
                  <span className="text-xs font-normal text-muted-foreground">
                    {" "}
                    / {PRICE_UNIT[item.rentalType]}
                  </span>
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap",
                      available
                        ? "border-emerald-600/35 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-300"
                        : "border-slate-400/40 bg-slate-500/10 text-slate-700 dark:border-slate-400/30 dark:bg-slate-400/15 dark:text-slate-300"
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {available ? "Available" : "Unavailable"}
                  </span>
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {formatDate(item.favoritedAt)}
                </TableCell>
                <TableCell className="pr-4">
                  <div className="flex items-center justify-end gap-1.5">
                    <Link
                      href={`/equipment/${item.id}`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "h-8 gap-1.5 rounded-lg"
                      )}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleRemove(item)}
                      disabled={removing}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "h-8 cursor-pointer gap-1.5 rounded-lg border-rose-500/25 text-rose-700 hover:bg-rose-50 hover:text-rose-800 disabled:cursor-not-allowed disabled:opacity-60 dark:border-rose-400/25 dark:text-rose-300 dark:hover:bg-rose-950/30"
                      )}
                    >
                      {removing ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Heart className="h-3.5 w-3.5" />
                      )}
                      Remove
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default FavoritesTable;