import Link from "next/link";
import { getSessionOrRedirect } from "@/lib/session";
import { MENU_BY_ROLE, ROLE_META } from "@/components/dashboard/shared/dashboard-menu";
import AdminAnalytics from "@/components/dashboard/analytics/AdminAnalytics";
import OwnerAnalytics from "@/components/dashboard/analytics/OwnerAnalytics";

export default async function DashboardPage() {
  const { user } = await getSessionOrRedirect();
  const meta = ROLE_META[user.role];
  const links = MENU_BY_ROLE[user.role].filter((m) => m.href !== "/dashboard");

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome back, {user.name}
        </h1>
        <p className="text-sm text-muted-foreground">
          {meta.title} · {meta.subtitle}
        </p>
      </div>

      {user.role === "admin" && <AdminAnalytics />}
      {user.role === "owner" && <OwnerAnalytics />}

      <div className="space-y-3">
        <h2 className="text-base font-semibold">Quick links</h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-xl border border-teal-900/10 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-green-600/40 hover:shadow-md dark:border-white/10"
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-900/10 to-green-600/15 text-green-700 dark:text-emerald-400">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <p className="text-sm font-semibold">{item.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}