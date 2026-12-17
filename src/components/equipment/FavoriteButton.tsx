"use client";

import { useEffect, useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/utils";

const FavoriteButton = ({ equipmentId }: { equipmentId: string }) => {
  const [isFavorite, setIsFavorite] = useState<boolean | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    let active = true;

    apiFetch<{ isFavorite: boolean }>(`/api/favorites/check/${equipmentId}`)
      .then((res) => {
        if (active) setIsFavorite(res.isFavorite);
      })
      .catch(() => {
        if (active) setIsFavorite(false);
      });

    return () => {
      active = false;
    };
  }, [equipmentId]);

  const handleToggle = async () => {
    if (isFavorite === null || isBusy) return;

    setIsBusy(true);
    try {
      if (isFavorite) {
        await apiFetch(`/api/favorites/${equipmentId}`, { method: "DELETE" });
        setIsFavorite(false);
        toast.success("Removed from favorites.");
      } else {
        await apiFetch(`/api/favorites/${equipmentId}`, { method: "POST" });
        setIsFavorite(true);
        toast.success("Added to favorites!");
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setIsBusy(false);
    }
  };

  const loading = isFavorite === null;

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={loading || isBusy}
      aria-pressed={Boolean(isFavorite)}
      className={cn(
        "inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60",
        isFavorite
          ? "border-rose-500/35 bg-rose-500/10 text-rose-700 hover:bg-rose-500/15 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-300"
          : "border-teal-900/20 text-teal-900 hover:bg-teal-900/5 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[0.06]"
      )}
    >
      {loading || isBusy ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
      )}
      {isFavorite ? "Saved to Favorites" : "Add to Favorites"}
    </button>
  );
};

export default FavoriteButton;