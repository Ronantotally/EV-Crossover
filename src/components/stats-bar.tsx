"use client";

import { findCrossoverYear } from "@/lib/engine";
import type { YearProjection, OEMProjection } from "@/lib/engine";

interface StatsBarProps {
  yearlyData: YearProjection[];
  oemProjections: OEMProjection[];
}

export function StatsBar({ yearlyData, oemProjections }: StatsBarProps) {
  const crossoverYear = findCrossoverYear(yearlyData);
  const firstYear = yearlyData[0];
  const lastYear = yearlyData[yearlyData.length - 1];

  const currentGap = firstYear.avgEvPrice - firstYear.avgIcePrice;
  const projectedGap = lastYear.avgEvPrice - lastYear.avgIcePrice;

  const evShareGrowth = lastYear.evMarketShare - firstYear.evMarketShare;

  const evOEMs = oemProjections.filter((o) => o.powertrain === "EV");
  const cheapestEV = evOEMs.length > 0
    ? evOEMs.reduce((min, o) =>
        o.projectedPrices[o.projectedPrices.length - 1] <
        min.projectedPrices[min.projectedPrices.length - 1]
          ? o
          : min
      )
    : null;

  const stats = [
    {
      label: "Current Price Gap",
      value: `$${Math.abs(currentGap).toFixed(1)}k`,
      sub: currentGap > 0 ? "EV premium" : "EV cheaper",
      color: currentGap > 0 ? "text-yellow-400" : "text-green-400",
    },
    {
      label: "Projected Gap",
      value: `$${Math.abs(projectedGap).toFixed(1)}k`,
      sub: projectedGap > 0 ? "EV premium" : "EV cheaper",
      color: projectedGap > 0 ? "text-yellow-400" : "text-green-400",
    },
    {
      label: "EV Share Growth",
      value: `${evShareGrowth > 0 ? "+" : ""}${evShareGrowth.toFixed(1)}%`,
      sub: `${firstYear.evMarketShare}% → ${lastYear.evMarketShare}%`,
      color: evShareGrowth > 0 ? "text-green-400" : "text-red-400",
    },
    {
      label: "Crossover Year",
      value: crossoverYear ? `${crossoverYear}` : "N/A",
      sub: crossoverYear ? "EV ≤ ICE" : "Beyond projection",
      color: crossoverYear ? "text-green-400" : "text-muted-foreground",
    },
    ...(cheapestEV
      ? [
          {
            label: "Cheapest Projected EV",
            value: `$${cheapestEV.projectedPrices[cheapestEV.projectedPrices.length - 1]}k`,
            sub: cheapestEV.name,
            color: "text-blue-400",
          },
        ]
      : []),
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-card border border-border rounded-xl p-4 space-y-1"
        >
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            {stat.label}
          </p>
          <p className={`text-xl font-bold font-mono ${stat.color}`}>
            {stat.value}
          </p>
          <p className="text-xs text-muted-foreground">{stat.sub}</p>
        </div>
      ))}
    </div>
  );
}
