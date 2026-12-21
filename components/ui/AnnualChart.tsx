"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import type { MonthReport } from "@/lib/annualReport";

type ChartRow = { name: string; full: string; total: number; targetPct: number };

const formatIDR = (value: number) => new Intl.NumberFormat("id-ID").format(value);
const formatCompact = (value: number) =>
  new Intl.NumberFormat("id-ID", { notation: "compact", compactDisplay: "short" }).format(value);
const formatPct = (value: number) => `${value.toFixed(1).replace(".", ",")}%`;

function ChartTooltip({ active, payload }: Partial<TooltipContentProps<number, string>>) {
  const item = payload?.[0];
  if (!active || !item) return null;
  const row = item.payload as ChartRow;
  return (
    <div className="border-2 border-stijl-black bg-stijl-white p-3 font-mono">
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-stijl-black/70">{row.full}</p>
      <p className="mt-1 text-base font-bold tabular-nums">Rp {formatIDR(Number(item.value ?? 0))}</p>
      <p className="mt-1 text-[0.65rem] font-semibold text-stijl-red">{formatPct(row.targetPct)} dari target bulanan</p>
    </div>
  );
}

export function AnnualChart({
  months,
  targetMonthly,
  year,
}: {
  months: MonthReport[];
  targetMonthly: number;
  year: number;
}) {
  const data: ChartRow[] = months.map((month) => ({
    name: month.name.slice(0, 3),
    full: `${month.name} ${year}`,
    total: month.total,
    targetPct: (month.total / targetMonthly) * 100,
  }));
  const bestPct = Math.max(...data.map((row) => row.targetPct));

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 16, right: 12, left: -6, bottom: 0 }}>
            <CartesianGrid strokeDasharray="2 6" stroke="var(--color-stijl-grey)" vertical={false} opacity={0.5} />
            <XAxis
              dataKey="name"
              tick={{ fill: "var(--color-stijl-black)", fontFamily: "var(--font-jetbrains)", fontSize: 12, fontWeight: 600 }}
              axisLine={{ stroke: "var(--color-stijl-black)", strokeWidth: 2 }}
              tickLine={false}
              dy={8}
            />
            <YAxis
              tickFormatter={formatCompact}
              tick={{ fill: "var(--color-stijl-black)", fontFamily: "var(--font-jetbrains)", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={52}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--color-stijl-black)", opacity: 0.06 }} />
            <Bar dataKey="total" animationDuration={900}>
              {data.map((row) => (
                <Cell key={row.full} fill="var(--color-stijl-black)" />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div
        data-testid="target-note"
        className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t-2 border-stijl-black bg-stijl-white pt-2 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em]"
      >
        <span className="flex items-center gap-2">
          <span className="h-2 w-6 bg-stijl-red" aria-hidden="true" />
          Target bulanan Rp {formatIDR(targetMonthly)}
        </span>
        <span className="text-stijl-black/70">Tertinggi {formatPct(bestPct)} dari target</span>
      </div>
    </div>
  );
}
