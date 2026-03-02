"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CHART_COLORS } from "@/data/seed";
import type { OEMProjection } from "@/lib/engine";
import type { Segment, Region } from "@/data/seed";
import { SEGMENT_LABELS } from "@/data/seed";

interface OEMPriceChartProps {
  projections: OEMProjection[];
  segment: Segment;
  region: Region;
  projectionYears: number;
}

const OEM_COLORS = [
  "#3b82f6", "#ef4444", "#22c55e", "#eab308", "#a855f7",
  "#06b6d4", "#f97316", "#ec4899", "#84cc16", "#6366f1",
  "#14b8a6", "#f43f5e", "#8b5cf6", "#0ea5e9", "#d946ef",
];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="bg-[#1a1a1e] border border-border rounded-lg px-4 py-3 shadow-xl max-h-64 overflow-y-auto">
      <p className="text-sm font-semibold text-foreground mb-2">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm" style={{ color: entry.color }}>
          {entry.name}: <span className="font-mono font-semibold">${entry.value}k</span>
        </p>
      ))}
    </div>
  );
}

export function OEMPriceChart({ projections, segment, region, projectionYears }: OEMPriceChartProps) {
  if (projections.length === 0) return null;

  const currentYear = 2025;
  const years = Array.from({ length: projectionYears + 1 }, (_, i) => currentYear + i);

  const chartData = years.map((year, idx) => {
    const point: Record<string, number> = { year };
    projections.forEach((oem) => {
      const key = `${oem.name} (${oem.powertrain})`;
      point[key] = oem.projectedPrices[idx];
    });
    return point;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">
          OEM Price Trajectories — {SEGMENT_LABELS[segment]} · {region}
        </CardTitle>
        <CardDescription>
          Individual OEM price projections over time
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={380}>
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={CHART_COLORS.grid}
              vertical={false}
            />
            <XAxis
              dataKey="year"
              tick={{ fill: CHART_COLORS.text, fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: CHART_COLORS.grid }}
            />
            <YAxis
              tick={{ fill: CHART_COLORS.text, fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${v}k`}
              width={55}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: "10px" }}
              formatter={(value) => (
                <span className="text-xs text-muted-foreground">{value}</span>
              )}
            />
            {projections.map((oem, i) => {
              const key = `${oem.name} (${oem.powertrain})`;
              return (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={OEM_COLORS[i % OEM_COLORS.length]}
                  strokeWidth={2}
                  strokeDasharray={oem.powertrain === "ICE" ? "6 3" : undefined}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                />
              );
            })}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
