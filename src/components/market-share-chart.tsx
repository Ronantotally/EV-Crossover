"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CHART_COLORS } from "@/data/seed";
import type { YearProjection } from "@/lib/engine";
import type { Segment, Region } from "@/data/seed";
import { SEGMENT_LABELS } from "@/data/seed";

interface MarketShareChartProps {
  data: YearProjection[];
  segment: Segment;
  region: Region;
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="bg-[#1a1a1e] border border-border rounded-lg px-4 py-3 shadow-xl">
      <p className="text-sm font-semibold text-foreground mb-2">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm" style={{ color: entry.color }}>
          {entry.name}: <span className="font-mono font-semibold">{entry.value}%</span>
        </p>
      ))}
    </div>
  );
}

export function MarketShareChart({ data, segment, region }: MarketShareChartProps) {
  const firstYear = data[0];
  const lastYear = data[data.length - 1];
  const evShareChange = lastYear.evMarketShare - firstYear.evMarketShare;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">
              Market Share Shift — {SEGMENT_LABELS[segment]} · {region}
            </CardTitle>
            <CardDescription>
              EV vs ICE market share projection (%)
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">
              EV Share Δ
            </div>
            <div
              className={`text-2xl font-bold font-mono ${
                evShareChange > 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              {evShareChange > 0 ? "+" : ""}
              {evShareChange.toFixed(1)}%
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={340}>
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="evShareGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.ev} stopOpacity={0.4} />
                <stop offset="100%" stopColor={CHART_COLORS.ev} stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="iceShareGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.ice} stopOpacity={0.4} />
                <stop offset="100%" stopColor={CHART_COLORS.ice} stopOpacity={0.05} />
              </linearGradient>
            </defs>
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
              tickFormatter={(v) => `${v}%`}
              width={45}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: "10px" }}
              formatter={(value) => (
                <span className="text-sm text-muted-foreground">{value}</span>
              )}
            />
            <Area
              type="monotone"
              dataKey="evMarketShare"
              name="EV Share"
              stroke={CHART_COLORS.ev}
              strokeWidth={3}
              fill="url(#evShareGradient)"
              dot={{ r: 3, fill: CHART_COLORS.ev, strokeWidth: 0 }}
              activeDot={{ r: 5, stroke: CHART_COLORS.ev, strokeWidth: 2, fill: "#09090b" }}
            />
            <Area
              type="monotone"
              dataKey="iceMarketShare"
              name="ICE Share"
              stroke={CHART_COLORS.ice}
              strokeWidth={3}
              fill="url(#iceShareGradient)"
              dot={{ r: 3, fill: CHART_COLORS.ice, strokeWidth: 0 }}
              activeDot={{ r: 5, stroke: CHART_COLORS.ice, strokeWidth: 2, fill: "#09090b" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
