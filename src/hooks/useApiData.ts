"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

type State<T> = { key: string; data?: T; error?: string };

export function useApiData<T>(path: string) {
  const [state, setState] = useState<State<T> | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const key = `${path}|${reloadKey}`;

  useEffect(() => {
    let active = true;

    apiFetch<{ data: T }>(path)
      .then((res) => {
        if (active) setState({ key, data: res.data });
      })
      .catch((err) => {
        if (active) {
          setState({
            key,
            error: err instanceof Error ? err.message : "Failed to load data.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [path, key]);

  const current = state?.key === key ? state : null;

  return {
    data: current?.data ?? null,
    error: current?.error ?? null,
    loading: !current,
    retry: () => {
      setState(null);
      setReloadKey((k) => k + 1);
    },
  };
}