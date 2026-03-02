export type Segment = "sedan" | "suv" | "truck" | "luxury";
export type Region = "US" | "China" | "EU";
export type Powertrain = "EV" | "ICE";

export interface OEMData {
  name: string;
  country: string;
  segments: Segment[];
  regions: Region[];
  pricing: {
    segment: Segment;
    region: Region;
    powertrain: Powertrain;
    avgPrice: number; // USD thousands
    marketShare: number; // percentage in that segment+region
  }[];
}

// ~20 OEMs with current average pricing and market share by segment and region
// Prices in thousands USD, market shares as percentages
export const oemData: OEMData[] = [
  {
    name: "Tesla",
    country: "US",
    segments: ["sedan", "suv", "truck", "luxury"],
    regions: ["US", "China", "EU"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "EV", avgPrice: 40, marketShare: 8.2 },
      { segment: "sedan", region: "China", powertrain: "EV", avgPrice: 33, marketShare: 5.1 },
      { segment: "sedan", region: "EU", powertrain: "EV", avgPrice: 42, marketShare: 6.5 },
      { segment: "suv", region: "US", powertrain: "EV", avgPrice: 48, marketShare: 5.8 },
      { segment: "suv", region: "China", powertrain: "EV", avgPrice: 38, marketShare: 3.2 },
      { segment: "suv", region: "EU", powertrain: "EV", avgPrice: 50, marketShare: 4.8 },
      { segment: "truck", region: "US", powertrain: "EV", avgPrice: 68, marketShare: 1.2 },
      { segment: "luxury", region: "US", powertrain: "EV", avgPrice: 82, marketShare: 4.5 },
      { segment: "luxury", region: "EU", powertrain: "EV", avgPrice: 85, marketShare: 3.8 },
    ],
  },
  {
    name: "BYD",
    country: "China",
    segments: ["sedan", "suv", "luxury"],
    regions: ["China", "EU"],
    pricing: [
      { segment: "sedan", region: "China", powertrain: "EV", avgPrice: 18, marketShare: 14.5 },
      { segment: "sedan", region: "EU", powertrain: "EV", avgPrice: 28, marketShare: 3.2 },
      { segment: "suv", region: "China", powertrain: "EV", avgPrice: 22, marketShare: 11.8 },
      { segment: "suv", region: "EU", powertrain: "EV", avgPrice: 32, marketShare: 2.1 },
      { segment: "luxury", region: "China", powertrain: "EV", avgPrice: 45, marketShare: 5.2 },
    ],
  },
  {
    name: "Toyota",
    country: "Japan",
    segments: ["sedan", "suv", "truck"],
    regions: ["US", "China", "EU"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 28, marketShare: 12.5 },
      { segment: "sedan", region: "China", powertrain: "ICE", avgPrice: 22, marketShare: 8.3 },
      { segment: "sedan", region: "EU", powertrain: "ICE", avgPrice: 30, marketShare: 6.2 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 38, marketShare: 10.2 },
      { segment: "suv", region: "China", powertrain: "ICE", avgPrice: 32, marketShare: 6.5 },
      { segment: "suv", region: "EU", powertrain: "ICE", avgPrice: 40, marketShare: 5.1 },
      { segment: "truck", region: "US", powertrain: "ICE", avgPrice: 42, marketShare: 14.8 },
    ],
  },
  {
    name: "Volkswagen",
    country: "Germany",
    segments: ["sedan", "suv"],
    regions: ["US", "China", "EU"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 30, marketShare: 3.8 },
      { segment: "sedan", region: "China", powertrain: "ICE", avgPrice: 24, marketShare: 7.5 },
      { segment: "sedan", region: "EU", powertrain: "ICE", avgPrice: 28, marketShare: 11.2 },
      { segment: "sedan", region: "EU", powertrain: "EV", avgPrice: 38, marketShare: 4.5 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 36, marketShare: 3.2 },
      { segment: "suv", region: "China", powertrain: "ICE", avgPrice: 30, marketShare: 5.8 },
      { segment: "suv", region: "EU", powertrain: "ICE", avgPrice: 35, marketShare: 8.5 },
      { segment: "suv", region: "EU", powertrain: "EV", avgPrice: 45, marketShare: 3.2 },
    ],
  },
  {
    name: "Ford",
    country: "US",
    segments: ["sedan", "suv", "truck"],
    regions: ["US", "EU"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 26, marketShare: 5.2 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 35, marketShare: 8.5 },
      { segment: "suv", region: "US", powertrain: "EV", avgPrice: 48, marketShare: 1.5 },
      { segment: "truck", region: "US", powertrain: "ICE", avgPrice: 48, marketShare: 22.5 },
      { segment: "truck", region: "US", powertrain: "EV", avgPrice: 58, marketShare: 1.8 },
      { segment: "suv", region: "EU", powertrain: "ICE", avgPrice: 38, marketShare: 3.2 },
    ],
  },
  {
    name: "GM",
    country: "US",
    segments: ["sedan", "suv", "truck", "luxury"],
    regions: ["US", "China"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 28, marketShare: 6.1 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 38, marketShare: 9.8 },
      { segment: "suv", region: "US", powertrain: "EV", avgPrice: 50, marketShare: 1.2 },
      { segment: "truck", region: "US", powertrain: "ICE", avgPrice: 50, marketShare: 20.5 },
      { segment: "truck", region: "US", powertrain: "EV", avgPrice: 62, marketShare: 0.8 },
      { segment: "luxury", region: "US", powertrain: "ICE", avgPrice: 58, marketShare: 5.2 },
      { segment: "sedan", region: "China", powertrain: "ICE", avgPrice: 20, marketShare: 4.2 },
      { segment: "suv", region: "China", powertrain: "ICE", avgPrice: 28, marketShare: 3.8 },
    ],
  },
  {
    name: "Hyundai",
    country: "South Korea",
    segments: ["sedan", "suv"],
    regions: ["US", "EU"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 24, marketShare: 5.5 },
      { segment: "sedan", region: "US", powertrain: "EV", avgPrice: 34, marketShare: 2.1 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 32, marketShare: 5.8 },
      { segment: "suv", region: "US", powertrain: "EV", avgPrice: 42, marketShare: 2.5 },
      { segment: "sedan", region: "EU", powertrain: "ICE", avgPrice: 26, marketShare: 4.8 },
      { segment: "sedan", region: "EU", powertrain: "EV", avgPrice: 36, marketShare: 3.2 },
      { segment: "suv", region: "EU", powertrain: "ICE", avgPrice: 34, marketShare: 5.2 },
      { segment: "suv", region: "EU", powertrain: "EV", avgPrice: 44, marketShare: 2.8 },
    ],
  },
  {
    name: "Kia",
    country: "South Korea",
    segments: ["sedan", "suv"],
    regions: ["US", "EU"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 22, marketShare: 4.2 },
      { segment: "sedan", region: "US", powertrain: "EV", avgPrice: 35, marketShare: 1.8 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 30, marketShare: 5.5 },
      { segment: "suv", region: "US", powertrain: "EV", avgPrice: 43, marketShare: 2.2 },
      { segment: "sedan", region: "EU", powertrain: "EV", avgPrice: 37, marketShare: 2.5 },
      { segment: "suv", region: "EU", powertrain: "EV", avgPrice: 45, marketShare: 2.0 },
    ],
  },
  {
    name: "BMW",
    country: "Germany",
    segments: ["sedan", "suv", "luxury"],
    regions: ["US", "China", "EU"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 45, marketShare: 3.5 },
      { segment: "sedan", region: "EU", powertrain: "ICE", avgPrice: 42, marketShare: 5.8 },
      { segment: "sedan", region: "EU", powertrain: "EV", avgPrice: 52, marketShare: 2.1 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 55, marketShare: 3.2 },
      { segment: "suv", region: "EU", powertrain: "ICE", avgPrice: 52, marketShare: 4.5 },
      { segment: "luxury", region: "US", powertrain: "ICE", avgPrice: 75, marketShare: 6.8 },
      { segment: "luxury", region: "EU", powertrain: "ICE", avgPrice: 72, marketShare: 8.2 },
      { segment: "luxury", region: "EU", powertrain: "EV", avgPrice: 85, marketShare: 2.5 },
      { segment: "luxury", region: "China", powertrain: "ICE", avgPrice: 62, marketShare: 6.5 },
    ],
  },
  {
    name: "Mercedes-Benz",
    country: "Germany",
    segments: ["sedan", "suv", "luxury"],
    regions: ["US", "China", "EU"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 48, marketShare: 3.2 },
      { segment: "sedan", region: "EU", powertrain: "ICE", avgPrice: 44, marketShare: 5.5 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 58, marketShare: 3.0 },
      { segment: "suv", region: "EU", powertrain: "ICE", avgPrice: 55, marketShare: 4.2 },
      { segment: "luxury", region: "US", powertrain: "ICE", avgPrice: 82, marketShare: 7.5 },
      { segment: "luxury", region: "EU", powertrain: "ICE", avgPrice: 78, marketShare: 9.5 },
      { segment: "luxury", region: "EU", powertrain: "EV", avgPrice: 92, marketShare: 2.0 },
      { segment: "luxury", region: "China", powertrain: "ICE", avgPrice: 65, marketShare: 7.2 },
      { segment: "luxury", region: "China", powertrain: "EV", avgPrice: 72, marketShare: 1.5 },
    ],
  },
  {
    name: "Stellantis",
    country: "Netherlands",
    segments: ["sedan", "suv", "truck"],
    regions: ["US", "EU"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 26, marketShare: 4.8 },
      { segment: "sedan", region: "EU", powertrain: "ICE", avgPrice: 24, marketShare: 8.5 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 36, marketShare: 6.5 },
      { segment: "suv", region: "EU", powertrain: "ICE", avgPrice: 32, marketShare: 7.8 },
      { segment: "truck", region: "US", powertrain: "ICE", avgPrice: 46, marketShare: 15.2 },
    ],
  },
  {
    name: "Rivian",
    country: "US",
    segments: ["suv", "truck"],
    regions: ["US"],
    pricing: [
      { segment: "suv", region: "US", powertrain: "EV", avgPrice: 72, marketShare: 0.8 },
      { segment: "truck", region: "US", powertrain: "EV", avgPrice: 73, marketShare: 1.5 },
    ],
  },
  {
    name: "Lucid",
    country: "US",
    segments: ["luxury"],
    regions: ["US"],
    pricing: [
      { segment: "luxury", region: "US", powertrain: "EV", avgPrice: 78, marketShare: 0.5 },
    ],
  },
  {
    name: "NIO",
    country: "China",
    segments: ["sedan", "suv", "luxury"],
    regions: ["China", "EU"],
    pricing: [
      { segment: "sedan", region: "China", powertrain: "EV", avgPrice: 32, marketShare: 2.8 },
      { segment: "suv", region: "China", powertrain: "EV", avgPrice: 38, marketShare: 3.5 },
      { segment: "luxury", region: "China", powertrain: "EV", avgPrice: 55, marketShare: 3.8 },
      { segment: "sedan", region: "EU", powertrain: "EV", avgPrice: 48, marketShare: 0.5 },
    ],
  },
  {
    name: "XPeng",
    country: "China",
    segments: ["sedan", "suv"],
    regions: ["China", "EU"],
    pricing: [
      { segment: "sedan", region: "China", powertrain: "EV", avgPrice: 22, marketShare: 3.5 },
      { segment: "suv", region: "China", powertrain: "EV", avgPrice: 28, marketShare: 2.8 },
      { segment: "sedan", region: "EU", powertrain: "EV", avgPrice: 35, marketShare: 0.3 },
    ],
  },
  {
    name: "Li Auto",
    country: "China",
    segments: ["suv", "luxury"],
    regions: ["China"],
    pricing: [
      { segment: "suv", region: "China", powertrain: "EV", avgPrice: 35, marketShare: 4.2 },
      { segment: "luxury", region: "China", powertrain: "EV", avgPrice: 48, marketShare: 4.5 },
    ],
  },
  {
    name: "Honda",
    country: "Japan",
    segments: ["sedan", "suv"],
    regions: ["US", "China"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 26, marketShare: 8.2 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 34, marketShare: 7.5 },
      { segment: "sedan", region: "China", powertrain: "ICE", avgPrice: 20, marketShare: 5.8 },
      { segment: "suv", region: "China", powertrain: "ICE", avgPrice: 28, marketShare: 4.2 },
    ],
  },
  {
    name: "Nissan",
    country: "Japan",
    segments: ["sedan", "suv"],
    regions: ["US", "EU"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 24, marketShare: 4.5 },
      { segment: "sedan", region: "US", powertrain: "EV", avgPrice: 32, marketShare: 1.5 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 32, marketShare: 4.8 },
      { segment: "sedan", region: "EU", powertrain: "EV", avgPrice: 35, marketShare: 2.0 },
    ],
  },
  {
    name: "Audi",
    country: "Germany",
    segments: ["sedan", "suv", "luxury"],
    regions: ["US", "EU", "China"],
    pricing: [
      { segment: "sedan", region: "US", powertrain: "ICE", avgPrice: 42, marketShare: 2.8 },
      { segment: "sedan", region: "EU", powertrain: "ICE", avgPrice: 38, marketShare: 4.2 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 52, marketShare: 2.5 },
      { segment: "suv", region: "EU", powertrain: "ICE", avgPrice: 48, marketShare: 3.5 },
      { segment: "suv", region: "EU", powertrain: "EV", avgPrice: 58, marketShare: 1.5 },
      { segment: "luxury", region: "US", powertrain: "ICE", avgPrice: 68, marketShare: 4.2 },
      { segment: "luxury", region: "EU", powertrain: "ICE", avgPrice: 65, marketShare: 6.5 },
      { segment: "luxury", region: "China", powertrain: "ICE", avgPrice: 55, marketShare: 5.5 },
    ],
  },
  {
    name: "Volvo",
    country: "Sweden",
    segments: ["sedan", "suv"],
    regions: ["US", "EU", "China"],
    pricing: [
      { segment: "sedan", region: "EU", powertrain: "ICE", avgPrice: 38, marketShare: 3.2 },
      { segment: "sedan", region: "EU", powertrain: "EV", avgPrice: 48, marketShare: 1.8 },
      { segment: "suv", region: "US", powertrain: "ICE", avgPrice: 45, marketShare: 2.2 },
      { segment: "suv", region: "US", powertrain: "EV", avgPrice: 55, marketShare: 1.0 },
      { segment: "suv", region: "EU", powertrain: "ICE", avgPrice: 42, marketShare: 3.8 },
      { segment: "suv", region: "EU", powertrain: "EV", avgPrice: 52, marketShare: 2.2 },
      { segment: "suv", region: "China", powertrain: "ICE", avgPrice: 35, marketShare: 1.8 },
    ],
  },
];

// Baseline assumptions
export const baselineParams = {
  batteryPricePerKwh: 130,       // $/kWh current average
  annualBatteryDecline: 8,       // % per year
  evSubsidyUS: 7500,             // $ per vehicle
  evSubsidyEU: 5000,
  evSubsidyChina: 2000,
  tariffUS: 25,                  // % tariff on Chinese EVs (US)
  tariffEU: 35,                  // % tariff on Chinese EVs (EU)
  icePriceInflation: 2,          // % per year
  oemAggressiveness: 50,         // 0-100 scale, how aggressively OEMs cut margin
  projectionYears: 8,            // years to project
};

export const CHART_COLORS = {
  ev: "#3b82f6",       // blue
  ice: "#ef4444",      // red
  evLight: "#60a5fa",
  iceLight: "#f87171",
  green: "#22c55e",
  yellow: "#eab308",
  purple: "#a855f7",
  cyan: "#06b6d4",
  orange: "#f97316",
  pink: "#ec4899",
  grid: "#27272a",
  text: "#a1a1aa",
};

export const SEGMENT_LABELS: Record<Segment, string> = {
  sedan: "Sedan",
  suv: "SUV",
  truck: "Truck",
  luxury: "Luxury",
};

export const REGION_LABELS: Record<Region, string> = {
  US: "United States",
  China: "China",
  EU: "European Union",
};
