"use client";

import { useState, useMemo, useCallback } from "react";
import { ControlsPanel } from "@/components/controls-panel";
import { CrossoverChart } from "@/components/crossover-chart";
import { MarketShareChart } from "@/components/market-share-chart";
import { OEMPriceChart } from "@/components/oem-price-chart";
import { OEMTable } from "@/components/oem-table";
import { StatsBar } from "@/components/stats-bar";
import { projectScenario, type ScenarioParams } from "@/lib/engine";
import { baselineParams, type Segment, type Region } from "@/data/seed";
import { Zap } from "lucide-react";

export default function Home() {
  const [params, setParams] = useState<ScenarioParams>(baselineParams);
  const [segment, setSegment] = useState<Segment>("sedan");
  const [region, setRegion] = useState<Region>("US");
  const [showMobileControls, setShowMobileControls] = useState(false);

  const { yearlyData, oemProjections } = useMemo(
    () => projectScenario(segment, region, params),
    [segment, region, params]
  );

  const handleReset = useCallback(() => {
    setParams(baselineParams);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 border border-primary/20">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground tracking-tight">
                EV Crossover
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                EV vs ICE Price Parity Scenario Engine
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground bg-muted hover:bg-accent rounded-lg transition-colors"
            >
              Reset Defaults
            </button>
            <button
              onClick={() => setShowMobileControls(!showMobileControls)}
              className="lg:hidden px-3 py-1.5 text-xs font-medium text-primary-foreground bg-primary rounded-lg"
            >
              {showMobileControls ? "Charts" : "Controls"}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
        <div className="flex gap-6">
          {/* Sidebar Controls — Desktop */}
          <aside className="hidden lg:block w-[320px] shrink-0">
            <div className="sticky top-[73px] max-h-[calc(100vh-90px)] overflow-y-auto pb-6 pr-1">
              <ControlsPanel
                params={params}
                onParamsChange={setParams}
                segment={segment}
                region={region}
                onSegmentChange={setSegment}
                onRegionChange={setRegion}
              />
            </div>
          </aside>

          {/* Mobile Controls */}
          {showMobileControls && (
            <div className="lg:hidden fixed inset-0 top-[57px] z-40 bg-background overflow-y-auto p-4 pb-20">
              <ControlsPanel
                params={params}
                onParamsChange={setParams}
                segment={segment}
                region={region}
                onSegmentChange={setSegment}
                onRegionChange={setRegion}
              />
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1 min-w-0 space-y-6">
            {/* Stats Bar */}
            <StatsBar yearlyData={yearlyData} oemProjections={oemProjections} />

            {/* Charts Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <CrossoverChart
                data={yearlyData}
                segment={segment}
                region={region}
              />
              <MarketShareChart
                data={yearlyData}
                segment={segment}
                region={region}
              />
            </div>

            {/* OEM Price Trajectories */}
            <OEMPriceChart
              projections={oemProjections}
              segment={segment}
              region={region}
              projectionYears={params.projectionYears}
            />

            {/* OEM Table */}
            <OEMTable
              projections={oemProjections}
              segment={segment}
              region={region}
              projectionYears={params.projectionYears}
            />

            {/* Footer */}
            <footer className="text-center py-6 text-xs text-muted-foreground border-t border-border">
              <p>
                EV Crossover · Scenario projections based on modeled assumptions
                · Not financial advice
              </p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
