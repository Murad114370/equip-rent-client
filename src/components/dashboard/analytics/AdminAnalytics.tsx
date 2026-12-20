"use client";

import {
  Boxes,
  CheckCircle2,
  ClipboardList,
  Hourglass,
  Users,
  Wallet,
} from "lucide-react";
import { useApiData } from "@/hooks/useApiData";
import { formatCurrency } from "@/lib/format";
import type { AdminAnalyticsData } from "@/types/analytics";
import {
  AnalyticsError,
  AnalyticsSkeleton,
  ChartCard,
  StatCard,
} from "./AnalyticsParts";
import { MonthlyAreaChart, MonthlyBarChart, StatusDonut } from "./Charts";

const number = (value: number) => new Intl.NumberFormat("en-IN").format(value);

const AdminAnalytics = () => {
  const { data, error, loading, retry } = useApiData<AdminAnalyticsData>(
    "/api/analytics/admin"
  );

  if (loading) return <AnalyticsSkeleton cards={6} />;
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
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total Users" value={number(stats.totalUsers)} icon={Users} />
        <StatCard
          label="Total Equipment"
          value={number(stats.totalEquipment)}
          icon={Boxes}
        />
        <StatCard
          label="Total Bookings"
          value={number(stats.totalBookings)}
          icon={ClipboardList}
          tone="sky"
        />
        <StatCard
          label="Pending Approvals"
          value={number(stats.pendingApprovals)}
          icon={Hourglass}
          tone="amber"
        />
        <StatCard
          label="Completed Rentals"
          value={number(stats.completedRentals)}
          icon={CheckCircle2}
        />
        <StatCard
          label="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          icon={Wallet}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartCard
          title="Monthly Bookings"
          description="Bookings created in the last 6 months"
          className="lg:col-span-2"
        >
          <MonthlyBarChart data={monthly} dataKey="bookings" label="Bookings" />
        </ChartCard>

        <ChartCard title="Equipment Status" description="All listings by status">
          <StatusDonut data={equipmentByStatus} />
        </ChartCard>

        <ChartCard
          title="Monthly Revenue"
          description="Successful payments in the last 6 months (refunds excluded)"
          className="lg:col-span-3"
        >
          <MonthlyAreaChart
            data={monthly}
            dataKey="revenue"
            label="Revenue"
            currency
          />
        </ChartCard>
      </div>
    </div>
  );
};

export default AdminAnalytics;