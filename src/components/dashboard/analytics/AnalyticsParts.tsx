import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const StatCard = ({
  label,
  value,
  icon: Icon,
  tone = "green",
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  tone?: "green" | "amber" | "sky";
}) => (
  <div className="flex items-center gap-4 rounded-xl border border-teal-900/10 bg-card p-4 dark:border-white/10">
    <div
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
        tone === "green" &&
          "bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400",
        tone === "amber" &&
          "bg-amber-500/10 text-amber-700 dark:text-amber-400",
        tone === "sky" && "bg-sky-500/10 text-sky-700 dark:text-sky-400"
      )}
    >
      <Icon className="h-5 w-5" />
    </div>
    <div className="min-w-0">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="truncate text-xl font-bold tabular-nums leading-tight">
        {value}
      </p>
    </div>
  </div>
);

export const ChartCard = ({
  title,
  description,
  className,
  children,
}: {
  title: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}) => (
  <div
    className={cn(
      "rounded-xl border border-teal-900/10 bg-card p-4 sm:p-5 dark:border-white/10",
      className
    )}
  >
    <div className="mb-4 space-y-0.5">
      <h3 className="text-sm font-semibold">{title}</h3>
      {description && (
        <p className="text-xs text-muted-foreground">{description}</p>
      )}
    </div>
    {children}
  </div>
);

export const AnalyticsSkeleton = ({ cards }: { cards: number }) => (
  <div className="space-y-4">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: cards }).map((_, i) => (
        <div
          key={i}
          className="h-[78px] animate-pulse rounded-xl bg-slate-100 dark:bg-white/[0.06]"
        />
      ))}
    </div>
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="h-80 animate-pulse rounded-xl bg-slate-100 lg:col-span-2 dark:bg-white/[0.06]" />
      <div className="h-80 animate-pulse rounded-xl bg-slate-100 dark:bg-white/[0.06]" />
    </div>
  </div>
);

export const AnalyticsError = ({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) => (
  <div className="flex flex-col items-center gap-3 rounded-xl border border-teal-900/10 bg-card px-4 py-10 text-center dark:border-white/10">
    <p className="text-sm font-medium">{message}</p>
    <Button variant="outline" onClick={onRetry}>
      Try again
    </Button>
  </div>
);