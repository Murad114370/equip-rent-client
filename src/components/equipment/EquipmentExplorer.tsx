"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { PackageSearch, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES, RENTAL_TYPES } from "@/constants/equipment";
import { useDebounce } from "@/hooks/useDebounce";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import EquipmentCard from "@/components/home/EquipmentCard";
import PaginationBar from "@/components/dashboard/shared/PaginationBar";
import type { Equipment } from "@/types/equipment";
import type { Pagination } from "@/types/rental";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const PAGE_SIZE = 9; // ৩ কলাম × ৩ সারি। পরীক্ষার জন্য সাময়িক ৩ করতে পারেন

type Filters = {
  search: string;
  category: string;
  rentalType: string;
  availability: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
};

const DEFAULT_FILTERS: Filters = {
  search: "",
  category: "",
  rentalType: "",
  availability: "",
  minPrice: "",
  maxPrice: "",
  sort: "newest",
};

type Result = {
  key: string;
  data: Equipment[];
  pagination: Pagination;
};

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const fieldClass =
  "h-9.5 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 text-sm outline-none transition-colors focus-visible:border-green-600 focus-visible:ring-2 focus-visible:ring-green-600/20 dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-slate-100 dark:focus-visible:border-emerald-400";

const EquipmentExplorer = ({
  initialCategory = "",
}: {
  initialCategory?: string;
}) => {
  const { data: session, isPending } = authClient.useSession();
  const loggedIn = isPending || Boolean(session?.user);

  const [filters, setFilters] = useState<Filters>({
    ...DEFAULT_FILTERS,
    category: initialCategory,
  });
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<{ key: string; message: string } | null>(
    null
  );
  const resultsRef = useRef<HTMLDivElement>(null);

  // টাইপ করা ফিল্ডগুলো থামার ০.৪ সেকেন্ড পর সার্ভারে যায়
  const search = useDebounce(filters.search.trim(), 400);
  const minPrice = useDebounce(filters.minPrice.trim(), 400);
  const maxPrice = useDebounce(filters.maxPrice.trim(), 400);

  const params = new URLSearchParams({
    page: String(page),
    limit: String(PAGE_SIZE),
    sort: filters.sort,
  });
  if (search) params.set("search", search);
  if (minPrice) params.set("minPrice", minPrice);
  if (maxPrice) params.set("maxPrice", maxPrice);
  if (filters.category) params.set("category", filters.category);
  if (filters.rentalType) params.set("rentalType", filters.rentalType);
  if (filters.availability) params.set("availability", filters.availability);

  const queryString = params.toString();
  const currentKey = `${queryString}|${reloadKey}`;

  useEffect(() => {
    if (!API_URL) return;

    const controller = new AbortController();

    fetch(`${API_URL}/api/equipment?${queryString}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        const json = await res.json().catch(() => null);
        if (!res.ok) {
          throw new Error(json?.message ?? "Failed to load equipment.");
        }
        return json;
      })
      .then((json) => {
        setResult({
          key: currentKey,
          data: json.data,
          pagination: json.pagination,
        });
      })
      .catch((err: Error) => {
        if (err.name === "AbortError") return;
        setError({ key: currentKey, message: err.message });
      });

    return () => controller.abort();
  }, [queryString, currentKey]);

  const updateFilter = (patch: Partial<Filters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  };

  const changePage = (next: number) => {
    setPage(next);
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const retry = () => {
    setError(null);
    setReloadKey((k) => k + 1);
  };

  const hasActiveFilters =
    filters.search !== "" ||
    filters.category !== "" ||
    filters.rentalType !== "" ||
    filters.availability !== "" ||
    filters.minPrice !== "" ||
    filters.maxPrice !== "" ||
    filters.sort !== "newest";

  const currentError = error?.key === currentKey ? error.message : null;
  const isFetching = result?.key !== currentKey && !currentError;

  let content: React.ReactNode;

  if (!API_URL) {
    content = (
      <p className="py-16 text-center text-sm text-muted-foreground">
        NEXT_PUBLIC_API_URL is not set.
      </p>
    );
  } else if (currentError) {
    content = (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-teal-900/10 bg-card px-4 py-16 text-center dark:border-white/10">
        <p className="text-sm font-medium">{currentError}</p>
        <Button variant="outline" onClick={retry}>
          Try again
        </Button>
      </div>
    );
  } else if (!result) {
    content = (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-80 animate-pulse rounded-2xl bg-slate-100 dark:bg-white/[0.06]"
          />
        ))}
      </div>
    );
  } else if (result.pagination.total === 0 && !isFetching) {
    content = (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-teal-900/10 bg-card px-4 py-16 text-center dark:border-white/10">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
          <PackageSearch className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">No equipment found</p>
          <p className="text-sm text-muted-foreground">
            Try changing or clearing your filters.
          </p>
        </div>
        {hasActiveFilters && (
          <Button variant="outline" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </div>
    );
  } else {
    content = (
      <div
        className={cn(
          "space-y-6 transition-opacity",
          isFetching && "opacity-60"
        )}
      >
        <motion.div
          key={result.key}
          variants={gridVariants}
          initial="hidden"
          animate="show"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {result.data.map((item) => (
            <EquipmentCard
              key={item.id}
              equipment={item}
              detailsHref={loggedIn ? `/equipment/${item.id}` : "/signin"}
            />
          ))}
        </motion.div>

        <div className="overflow-hidden rounded-xl border border-teal-900/10 bg-card dark:border-white/10">
          <PaginationBar
            pagination={result.pagination}
            onPageChange={changePage}
          />
        </div>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-6">
        {/* Filters */}
        <div className="space-y-3 rounded-2xl border border-teal-900/10 bg-card p-4 shadow-sm sm:p-5 dark:border-white/10">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative sm:col-span-2">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={filters.search}
                onChange={(e) => updateFilter({ search: e.target.value })}
                placeholder="Search by name, location or category"
                aria-label="Search equipment"
                className={cn(fieldClass, "pl-9")}
              />
            </div>

            <select
              value={filters.category}
              onChange={(e) => updateFilter({ category: e.target.value })}
              aria-label="Category"
              className={fieldClass}
            >
              <option value="">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={filters.rentalType}
              onChange={(e) => updateFilter({ rentalType: e.target.value })}
              aria-label="Rental type"
              className={fieldClass}
            >
              <option value="">All rental types</option>
              {RENTAL_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <select
              value={filters.availability}
              onChange={(e) => updateFilter({ availability: e.target.value })}
              aria-label="Availability"
              className={fieldClass}
            >
              <option value="">Any availability</option>
              <option value="available">Available</option>
              <option value="unavailable">Unavailable / reserved</option>
            </select>

            <Input
              type="number"
              min={0}
              value={filters.minPrice}
              onChange={(e) => updateFilter({ minPrice: e.target.value })}
              placeholder="Min price (৳)"
              aria-label="Minimum price"
              className={fieldClass}
            />
            <Input
              type="number"
              min={0}
              value={filters.maxPrice}
              onChange={(e) => updateFilter({ maxPrice: e.target.value })}
              placeholder="Max price (৳)"
              aria-label="Maximum price"
              className={fieldClass}
            />

            <select
              value={filters.sort}
              onChange={(e) => updateFilter({ sort: e.target.value })}
              aria-label="Sort by"
              className={fieldClass}
            >
              <option value="newest">Recently added</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>

          <div className="flex items-center justify-between gap-3 text-sm">
            <p className="text-muted-foreground">
              {result && !currentError ? (
                <>
                  <span className="font-semibold text-foreground">
                    {result.pagination.total}
                  </span>{" "}
                  equipment found
                </>
              ) : (
                "Loading..."
              )}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-teal-800 hover:underline sm:text-sm dark:text-emerald-400"
              >
                <X className="h-3.5 w-3.5" />
                Clear filters
              </button>
            )}
          </div>
        </div>

        <div ref={resultsRef} className="scroll-mt-24">
          {content}
        </div>
      </div>
    </MotionConfig>
  );
};

export default EquipmentExplorer;