"use client";

import { CalendarDays, CheckCircle2, Package, Wallet } from "lucide-react";
import { useApiData } from "@/hooks/useApiData";
import { formatCurrency } from "@/lib/format";
import type { OwnerAnalyticsData } from "@/types/analytics";
import {
  AnalyticsError,
  AnalyticsSkeleton,
  ChartCard,
  StatCard,
} from "./AnalyticsParts";
import { MonthlyBarChart, StatusDonut } from "./Charts";

const OwnerAnalytics = () => {
  const { data, error, loading, retry } = useApiData<OwnerAnalyticsData>(
    "/api/analytics/owner"
  );

  if (loading) return <AnalyticsSkeleton cards={4} />;
  if (error || !data) {
    return (
      <AnalyticsError
        message={error ?? "Failed to load analytics."}
        onRetry={retry}
      />
    );
  }

  const { stats, monthly, equipmentByStatus } = data;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Listed Equipment"
          value={String(stats.totalEquipment)}
          icon={Package}
        />
        <StatCard
          label="Completed Rentals"
          value={String(stats.completedRentals)}
          icon={CheckCircle2}
        />
        <StatCard
          label="Total Earnings"
          value={formatCurrency(stats.totalEarnings)}
          icon={Wallet}
        />
        <StatCard
          label="This Month's Earnings"
          value={formatCurrency(stats.thisMonthEarnings)}
          icon={CalendarDays}
          tone="sky"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartCard
          title="Monthly Earnings"
          description="Your earnings in the last 6 months (refunds excluded)"
          className="lg:col-span-2"
        >
          <MonthlyBarChart
            data={monthly}
            dataKey="earnings"
            label="Earnings"
            currency
          />
        </ChartCard>

        <ChartCard title="My Equipment Status" description="Your listings by status">
          <StatusDonut data={equipmentByStatus} />
        </ChartCard>
      </div>
    </div>
  );
};

export default OwnerAnalytics;