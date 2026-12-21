"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import type { MonthReport } from "@/lib/annualReport";

type ChartRow = { name: string; full: string; total: number };

const formatIDR = (value: number) => new Intl.NumberFormat("id-ID").format(value);
const formatCompact = (value: number) =>
  new Intl.NumberFormat("id-ID", { notation: "compact", compactDisplay: "short" }).format(value);

function ChartTooltip({ active, payload }: Partial<TooltipContentProps<number, string>>) {
  const item = payload?.[0];
  if (!active || !item) return null;
  const row = item.payload as ChartRow;
  return (
    <div className="border-2 border-stijl-black bg-stijl-white p-3 font-mono">
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-stijl-grey">{row.full} 2026</p>
      <p className="mt-1 text-base font-bold tabular-nums">Rp {formatIDR(Number(item.value ?? 0))}</p>
    </div>
  );
}

export function AnnualChart({ months, targetMonthly }: { months: MonthReport[]; targetMonthly: number }) {
  const data: ChartRow[] = months.map((month) => ({
    name: month.name.slice(0, 3),
    full: month.name,
    total: month.total,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 28, right: 12, left: -6, bottom: 0 }}>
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
          tick={{ fill: "var(--color-stijl-grey)", fontFamily: "var(--font-jetbrains)", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={52}
        />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--color-stijl-black)", opacity: 0.06 }} />
        <ReferenceLine y={targetMonthly} stroke="var(--color-stijl-red)" strokeWidth={2} strokeDasharray="6 4" />
        <Bar dataKey="total" animationDuration={900}>
          {data.map((row) => (
            <Cell
              key={row.full}
              fill={row.total >= targetMonthly ? "var(--color-stijl-red)" : "var(--color-stijl-black)"}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
