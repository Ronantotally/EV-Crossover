"use client";

import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ScenarioParams } from "@/lib/engine";
import { Segment, Region, SEGMENT_LABELS, REGION_LABELS } from "@/data/seed";

interface ControlsPanelProps {
  params: ScenarioParams;
  onParamsChange: (params: ScenarioParams) => void;
  segment: Segment;
  region: Region;
  onSegmentChange: (segment: Segment) => void;
  onRegionChange: (region: Region) => void;
}

const segments: Segment[] = ["sedan", "suv", "truck", "luxury"];
const regions: Region[] = ["US", "China", "EU"];

export function ControlsPanel({
  params,
  onParamsChange,
  segment,
  region,
  onSegmentChange,
  onRegionChange,
}: ControlsPanelProps) {
  const update = (key: keyof ScenarioParams, value: number) => {
    onParamsChange({ ...params, [key]: value });
  };

  return (
    <div className="space-y-4">
      {/* Segment & Region Selectors */}
      <Card>
        <CardHeader>
          <CardTitle>Market Selection</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              Vehicle Segment
            </label>
            <div className="grid grid-cols-2 gap-2">
              {segments.map((s) => (
                <button
                  key={s}
                  onClick={() => onSegmentChange(s)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    segment === s
                      ? "bg-primary text-primary-foreground shadow-[0_0_12px_rgba(59,130,246,0.3)]"
                      : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  {SEGMENT_LABELS[s]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              Geography
            </label>
            <div className="grid grid-cols-3 gap-2">
              {regions.map((r) => (
                <button
                  key={r}
                  onClick={() => onRegionChange(r)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    region === r
                      ? "bg-primary text-primary-foreground shadow-[0_0_12px_rgba(59,130,246,0.3)]"
                      : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Battery & Technology */}
      <Card>
        <CardHeader>
          <CardTitle>Battery & Technology</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <Slider
            label="Battery Cost"
            min={50}
            max={200}
            step={5}
            value={params.batteryPricePerKwh}
            onChange={(v) => update("batteryPricePerKwh", v)}
            unit=" $/kWh"
          />
          <Slider
            label="Annual Battery Cost Decline"
            min={0}
            max={20}
            step={1}
            value={params.annualBatteryDecline}
            onChange={(v) => update("annualBatteryDecline", v)}
            unit="%"
          />
        </CardContent>
      </Card>

      {/* Policy & Trade */}
      <Card>
        <CardHeader>
          <CardTitle>Policy & Trade</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <Slider
            label="US EV Subsidy"
            min={0}
            max={15000}
            step={500}
            value={params.evSubsidyUS}
            onChange={(v) => update("evSubsidyUS", v)}
            unit=""
          />
          <Slider
            label="EU EV Subsidy"
            min={0}
            max={15000}
            step={500}
            value={params.evSubsidyEU}
            onChange={(v) => update("evSubsidyEU", v)}
            unit=""
          />
          <Slider
            label="China EV Subsidy"
            min={0}
            max={15000}
            step={500}
            value={params.evSubsidyChina}
            onChange={(v) => update("evSubsidyChina", v)}
            unit=""
          />
          <Slider
            label="US Tariff on Chinese EVs"
            min={0}
            max={100}
            step={5}
            value={params.tariffUS}
            onChange={(v) => update("tariffUS", v)}
            unit="%"
          />
          <Slider
            label="EU Tariff on Chinese EVs"
            min={0}
            max={100}
            step={5}
            value={params.tariffEU}
            onChange={(v) => update("tariffEU", v)}
            unit="%"
          />
        </CardContent>
      </Card>

      {/* Market Dynamics */}
      <Card>
        <CardHeader>
          <CardTitle>Market Dynamics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <Slider
            label="ICE Price Inflation"
            min={0}
            max={8}
            step={0.5}
            value={params.icePriceInflation}
            onChange={(v) => update("icePriceInflation", v)}
            unit="%/yr"
          />
          <Slider
            label="OEM EV Aggressiveness"
            min={0}
            max={100}
            step={5}
            value={params.oemAggressiveness}
            onChange={(v) => update("oemAggressiveness", v)}
          />
          <Slider
            label="Projection Years"
            min={3}
            max={15}
            step={1}
            value={params.projectionYears}
            onChange={(v) => update("projectionYears", v)}
            unit=" yrs"
          />
        </CardContent>
      </Card>
    </div>
  );
}
