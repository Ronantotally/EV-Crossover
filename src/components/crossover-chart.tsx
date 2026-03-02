"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Area,
  ComposedChart,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CHART_COLORS } from "@/data/seed";
import type { YearProjection } from "@/lib/engine";
import { findCrossoverYear } from "@/lib/engine";
import type { Segment, Region } from "@/data/seed";
import { SEGMENT_LABELS, REGION_LABELS } from "@/data/seed";

interface CrossoverChartProps {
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
          {entry.name}: <span className="font-mono font-semibold">${entry.value}k</span>
        </p>
      ))}
      {payload.length >= 2 && (
        <p className="text-xs text-muted-foreground mt-1 pt-1 border-t border-border">
          Gap: <span className="font-mono">${Math.abs(payload[0].value - payload[1].value).toFixed(1)}k</span>
        </p>
      )}
    </div>
  );
}

export function CrossoverChart({ data, segment, region }: CrossoverChartProps) {
  const crossoverYear = findCrossoverYear(data);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">
              Price Crossover — {SEGMENT_LABELS[segment]} · {region}
            </CardTitle>
            <CardDescription>
              Average vehicle price projection (thousands USD)
            </CardDescription>
          </div>
          {crossoverYear ? (
            <div className="text-right">
              <div className="text-xs text-muted-foreground uppercase tracking-wider">
                Parity
              </div>
              <div className="text-2xl font-bold text-green-400 font-mono">
                {crossoverYear}
              </div>
            </div>
          ) : (
            <div className="text-right">
              <div className="text-xs text-muted-foreground uppercase tracking-wider">
                Parity
              </div>
              <div className="text-sm font-medium text-yellow-400">
                Not in range
              </div>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={340}>
          <ComposedChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="evGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.ev} stopOpacity={0.15} />
                <stop offset="100%" stopColor={CHART_COLORS.ev} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="iceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.ice} stopOpacity={0.15} />
                <stop offset="100%" stopColor={CHART_COLORS.ice} stopOpacity={0} />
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
              tickFormatter={(v) => `$${v}k`}
              width={55}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: "10px" }}
              formatter={(value) => (
                <span className="text-sm text-muted-foreground">{value}</span>
              )}
            />
            {crossoverYear && (
              <ReferenceLine
                x={crossoverYear}
                stroke={CHART_COLORS.green}
                strokeDasharray="6 4"
                strokeWidth={2}
                label={{
                  value: "PARITY",
                  position: "top",
                  fill: CHART_COLORS.green,
                  fontSize: 11,
                  fontWeight: 600,
                }}
              />
            )}
            <Area
              type="monotone"
              dataKey="avgEvPrice"
              fill="url(#evGradient)"
              stroke="none"
            />
            <Area
              type="monotone"
              dataKey="avgIcePrice"
              fill="url(#iceGradient)"
              stroke="none"
            />
            <Line
              type="monotone"
              dataKey="avgEvPrice"
              name="Avg EV Price"
              stroke={CHART_COLORS.ev}
              strokeWidth={3}
              dot={{ r: 4, fill: CHART_COLORS.ev, strokeWidth: 0 }}
              activeDot={{ r: 6, stroke: CHART_COLORS.ev, strokeWidth: 2, fill: "#09090b" }}
            />
            <Line
              type="monotone"
              dataKey="avgIcePrice"
              name="Avg ICE Price"
              stroke={CHART_COLORS.ice}
              strokeWidth={3}
              dot={{ r: 4, fill: CHART_COLORS.ice, strokeWidth: 0 }}
              activeDot={{ r: 6, stroke: CHART_COLORS.ice, strokeWidth: 2, fill: "#09090b" }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
