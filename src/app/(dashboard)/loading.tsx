export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-100 dark:bg-white/[0.06]" />
        <div className="h-4 w-72 animate-pulse rounded-lg bg-slate-100 dark:bg-white/[0.06]" />
      </div>
      <div className="h-72 animate-pulse rounded-xl bg-slate-100 dark:bg-white/[0.06]" />
    </div>
  );
}