"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency } from "@/lib/format";
import type { EquipmentStatusCount } from "@/types/analytics";

const tooltipStyle = {
  backgroundColor: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: 8,
  fontSize: 12,
  color: "var(--foreground)",
};

const tickStyle = { fontSize: 12, fill: "currentColor" };

const compact = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

type SeriesProps = {
  data: Record<string, string | number>[];
  dataKey: string;
  label: string;
  currency?: boolean;
};

export function MonthlyBarChart({
  data,
  dataKey,
  label,
  currency = false,
}: SeriesProps) {
  return (
    <div className="h-72 w-full text-muted-foreground">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="currentColor"
            strokeOpacity={0.15}
          />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tick={tickStyle}
          />
          <YAxis
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
            tick={tickStyle}
            width={48}
            tickFormatter={(v) => (currency ? compact(Number(v)) : String(v))}
          />
          <Tooltip
            cursor={{ fill: "currentColor", fillOpacity: 0.06 }}
            contentStyle={tooltipStyle}
            formatter={(value) => [
              currency ? formatCurrency(Number(value)) : String(value),
              label,
            ]}
          />
          <Bar
            dataKey={dataKey}
            fill="#0f766e"
            radius={[6, 6, 0, 0]}
            maxBarSize={44}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MonthlyAreaChart({
  data,
  dataKey,
  label,
  currency = false,
}: SeriesProps) {
  const gradientId = `fill-${dataKey}`;

  return (
    <div className="h-72 w-full text-muted-foreground">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16a34a" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#16a34a" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="currentColor"
            strokeOpacity={0.15}
          />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tick={tickStyle}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={tickStyle}
            width={48}
            tickFormatter={(v) => (currency ? compact(Number(v)) : String(v))}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(value) => [
              currency ? formatCurrency(Number(value)) : String(value),
              label,
            ]}
          />
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke="#16a34a"
            strokeWidth={2}
            fill={`url(#${gradientId})`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const STATUS_COLORS: Record<EquipmentStatusCount["status"], string> = {
  pending: "#f59e0b",
  approved: "#059669",
  rejected: "#ef4444",
};

export function StatusDonut({ data }: { data: EquipmentStatusCount[] }) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  if (total === 0) {
    return (
      <div className="flex h-72 items-center justify-center text-sm text-muted-foreground">
        No equipment yet
      </div>
    );
  }

  const chartData = data
    .filter((item) => item.count > 0)
    .map((item) => ({
      name: item.status,
      value: item.count,
      fill: STATUS_COLORS[item.status],
    }));

  return (
    <div className="space-y-4">
      <div className="relative h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={86}
              paddingAngle={3}
              strokeWidth={0}
            />
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold tabular-nums">{total}</span>
          <span className="text-xs text-muted-foreground">total</span>
        </div>
      </div>

      <ul className="space-y-2">
        {data.map((item) => (
          <li
            key={item.status}
            className="flex items-center justify-between text-sm"
          >
            <span className="inline-flex items-center gap-2 capitalize">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: STATUS_COLORS[item.status] }}
              />
              {item.status}
            </span>
            <span className="font-semibold tabular-nums">{item.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}