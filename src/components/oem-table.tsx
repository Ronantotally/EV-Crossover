"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { OEMProjection } from "@/lib/engine";
import type { Segment, Region } from "@/data/seed";
import { SEGMENT_LABELS } from "@/data/seed";

interface OEMTableProps {
  projections: OEMProjection[];
  segment: Segment;
  region: Region;
  projectionYears: number;
}

export function OEMTable({ projections, segment, region, projectionYears }: OEMTableProps) {
  if (projections.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">OEM Breakdown</CardTitle>
          <CardDescription>No OEMs found for {SEGMENT_LABELS[segment]} in {region}</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const sorted = [...projections].sort((a, b) => {
    // Sort EV first, then by market share
    if (a.powertrain !== b.powertrain) return a.powertrain === "EV" ? -1 : 1;
    return b.baseMarketShare - a.baseMarketShare;
  });

  const currentYear = 2025;
  const midYear = currentYear + Math.floor(projectionYears / 2);
  const endYear = currentYear + projectionYears;
  const midIdx = Math.floor(projectionYears / 2);
  const endIdx = projectionYears;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">
          OEM Breakdown — {SEGMENT_LABELS[segment]} · {region}
        </CardTitle>
        <CardDescription>
          Individual OEM price and market share projections
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 text-muted-foreground font-medium">OEM</th>
                <th className="text-center py-3 px-2 text-muted-foreground font-medium">Type</th>
                <th className="text-right py-3 px-2 text-muted-foreground font-medium">
                  Price {currentYear}
                </th>
                <th className="text-right py-3 px-2 text-muted-foreground font-medium">
                  Price {midYear}
                </th>
                <th className="text-right py-3 px-2 text-muted-foreground font-medium">
                  Price {endYear}
                </th>
                <th className="text-right py-3 px-2 text-muted-foreground font-medium">
                  Δ Price
                </th>
                <th className="text-right py-3 px-2 text-muted-foreground font-medium">
                  Share {currentYear}
                </th>
                <th className="text-right py-3 px-2 text-muted-foreground font-medium">
                  Share {endYear}
                </th>
                <th className="text-right py-3 px-2 text-muted-foreground font-medium">
                  Δ Share
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((oem, i) => {
                const priceChange = oem.projectedPrices[endIdx] - oem.projectedPrices[0];
                const shareChange = oem.projectedShares[endIdx] - oem.projectedShares[0];
                return (
                  <tr
                    key={`${oem.name}-${oem.powertrain}`}
                    className={`border-b border-border/50 hover:bg-muted/50 transition-colors ${
                      i % 2 === 0 ? "" : "bg-muted/20"
                    }`}
                  >
                    <td className="py-2.5 px-2 font-medium text-foreground">
                      {oem.name}
                    </td>
                    <td className="py-2.5 px-2 text-center">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                          oem.powertrain === "EV"
                            ? "bg-blue-500/15 text-blue-400"
                            : "bg-red-500/15 text-red-400"
                        }`}
                      >
                        {oem.powertrain}
                      </span>
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono text-foreground">
                      ${oem.projectedPrices[0]}k
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono text-muted-foreground">
                      ${oem.projectedPrices[midIdx]}k
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono text-foreground">
                      ${oem.projectedPrices[endIdx]}k
                    </td>
                    <td
                      className={`py-2.5 px-2 text-right font-mono font-semibold ${
                        priceChange < 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {priceChange > 0 ? "+" : ""}
                      {priceChange.toFixed(1)}k
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono text-foreground">
                      {oem.projectedShares[0]}%
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono text-foreground">
                      {oem.projectedShares[endIdx]}%
                    </td>
                    <td
                      className={`py-2.5 px-2 text-right font-mono font-semibold ${
                        shareChange > 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {shareChange > 0 ? "+" : ""}
                      {shareChange.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
