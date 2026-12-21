"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { Pagination } from "@/types/rental";

type ListResponse<T> = { data: T[]; pagination: Pagination };

export function usePaginatedList<T>(
  basePath: string,
  pageSize = 10,
  search = ""
) {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<ListResponse<T> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);

  // সার্চ বা ফিল্টার বদলালে প্রথম পাতায় ফিরি (render-এর সময় state মেলানোর নিয়ম)
  const resetKey = `${basePath}|${search}`;
  const [prevKey, setPrevKey] = useState(resetKey);
  if (resetKey !== prevKey) {
    setPrevKey(resetKey);
    setPage(1);
    setResult(null);
    setError(null);
  }

  const load = useCallback(
    async (targetPage: number, query: string) => {
      const id = ++requestId.current;
      try {
        const params = new URLSearchParams({
          page: String(targetPage),
          limit: String(pageSize),
        });
        if (query) params.set("search", query);

        const separator = basePath.includes("?") ? "&" : "?";
        const res = await apiFetch<ListResponse<T>>(
          `${basePath}${separator}${params.toString()}`
        );
        if (id === requestId.current) setResult(res);
      } catch (err) {
        if (id === requestId.current) {
          setError(err instanceof Error ? err.message : "Failed to load data.");
        }
      }
    },
    [basePath, pageSize]
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load(page, search);
  }, [page, search, load]);

  const goToPage = useCallback((next: number) => {
    setResult(null);
    setPage(next);
  }, []);

  // ত্রুটির পর আবার চেষ্টা
  const retry = () => {
    setError(null);
    setResult(null);
    load(page, search);
  };

  // বর্তমান পাতা চুপচাপ নতুন করে আনা (কোনো অ্যাকশনের পর)
  const reload = () => load(page, search);

  return {
    items: result?.data ?? [],
    pagination: result?.pagination ?? null,
    loading: !result && !error,
    error,
    goToPage,
    retry,
    reload,
  };
}