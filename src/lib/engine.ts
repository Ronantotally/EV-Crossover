import { oemData, type Segment, type Region } from "@/data/seed";

export interface ScenarioParams {
  batteryPricePerKwh: number;
  annualBatteryDecline: number;
  evSubsidyUS: number;
  evSubsidyEU: number;
  evSubsidyChina: number;
  tariffUS: number;
  tariffEU: number;
  icePriceInflation: number;
  oemAggressiveness: number;
  projectionYears: number;
}

export interface YearProjection {
  year: number;
  avgEvPrice: number;
  avgIcePrice: number;
  evMarketShare: number;
  iceMarketShare: number;
}

export interface OEMProjection {
  name: string;
  powertrain: "EV" | "ICE";
  basePrice: number;
  projectedPrices: number[];
  baseMarketShare: number;
  projectedShares: number[];
}

// Average battery kWh per vehicle segment
const BATTERY_KWH: Record<Segment, number> = {
  sedan: 65,
  suv: 80,
  truck: 120,
  luxury: 95,
};

// Battery cost as % of total EV price by segment
const BATTERY_COST_FRACTION: Record<Segment, number> = {
  sedan: 0.35,
  suv: 0.33,
  truck: 0.30,
  luxury: 0.25,
};

function getSubsidy(region: Region, params: ScenarioParams): number {
  switch (region) {
    case "US": return params.evSubsidyUS;
    case "EU": return params.evSubsidyEU;
    case "China": return params.evSubsidyChina;
  }
}

function getTariff(region: Region, oem: string, params: ScenarioParams): number {
  const chineseOEMs = ["BYD", "NIO", "XPeng", "Li Auto"];
  if (!chineseOEMs.includes(oem)) return 0;
  switch (region) {
    case "US": return params.tariffUS / 100;
    case "EU": return params.tariffEU / 100;
    case "China": return 0;
  }
}

// Project EV price for a given year
function projectEvPrice(
  basePrice: number,
  segment: Segment,
  region: Region,
  oem: string,
  year: number,
  params: ScenarioParams
): number {
  const batteryKwh = BATTERY_KWH[segment];
  const batteryFraction = BATTERY_COST_FRACTION[segment];
  const baseBatteryCost = basePrice * batteryFraction;
  const nonBatteryCost = basePrice - baseBatteryCost;

  // Battery cost declines over time
  const batteryDeclineRate = params.annualBatteryDecline / 100;
  const batteryMultiplier = Math.pow(1 - batteryDeclineRate, year);

  // Scale battery cost based on slider vs assumed baseline (130 $/kWh)
  const batteryCostScale = params.batteryPricePerKwh / 130;
  const projectedBatteryCost = baseBatteryCost * batteryMultiplier * batteryCostScale;

  // Non-battery costs decline slightly due to manufacturing scale
  const scaleEfficiency = 1 - (year * 0.01 * (params.oemAggressiveness / 50));
  const projectedNonBatteryCost = nonBatteryCost * Math.max(0.8, scaleEfficiency);

  let price = projectedBatteryCost + projectedNonBatteryCost;

  // Apply subsidy
  const subsidy = getSubsidy(region, params) / 1000; // convert to thousands
  price = Math.max(price - subsidy, price * 0.5); // subsidy can't reduce more than 50%

  // Apply tariff for Chinese EVs in US/EU
  const tariff = getTariff(region, oem, params);
  price = price * (1 + tariff);

  return price;
}

// Project ICE price for a given year
function projectIcePrice(
  basePrice: number,
  year: number,
  params: ScenarioParams
): number {
  const inflationRate = params.icePriceInflation / 100;
  // ICE prices rise with inflation + regulatory costs
  const regulatoryCostIncrease = year * 0.005; // emission compliance costs
  return basePrice * Math.pow(1 + inflationRate, year) * (1 + regulatoryCostIncrease);
}

// Calculate market share shift based on price competitiveness
function calculateMarketShareShift(
  evPrice: number,
  icePrice: number,
  baseEvShare: number,
  baseIceShare: number,
  year: number,
  oemAggressiveness: number
): { evShare: number; iceShare: number } {
  const priceParity = icePrice / evPrice;
  const aggressFactor = oemAggressiveness / 50; // 1.0 = baseline

  // S-curve adoption model
  // When EV price = ICE price (parity=1), adoption accelerates
  // Below parity drives rapid share shift
  let shiftFactor: number;
  if (priceParity >= 1) {
    // EVs at or below ICE price - strong adoption
    shiftFactor = 0.08 * Math.pow(priceParity, 2) * aggressFactor;
  } else {
    // EVs still more expensive - slow adoption
    shiftFactor = 0.03 * priceParity * aggressFactor;
  }

  // Time-based adoption momentum (even without price parity, some adoption)
  const momentumShift = year * 0.015 * aggressFactor;

  const totalShift = (shiftFactor + momentumShift) * year;
  const totalBase = baseEvShare + baseIceShare;

  let newEvShare = baseEvShare + totalShift * (baseIceShare / 100);
  let newIceShare = baseIceShare - totalShift * (baseIceShare / 100);

  // Clamp
  newEvShare = Math.min(Math.max(newEvShare, 0), totalBase);
  newIceShare = Math.max(totalBase - newEvShare, 0);

  return { evShare: newEvShare, iceShare: newIceShare };
}

// Main projection function for a segment+region
export function projectScenario(
  segment: Segment,
  region: Region,
  params: ScenarioParams
): { yearlyData: YearProjection[]; oemProjections: OEMProjection[] } {
  const currentYear = 2025;
  const years = Array.from({ length: params.projectionYears + 1 }, (_, i) => i);

  // Gather relevant OEM data
  const relevantOEMs = oemData
    .map((oem) => {
      const entries = oem.pricing.filter(
        (p) => p.segment === segment && p.region === region
      );
      return entries.map((entry) => ({
        name: oem.name,
        ...entry,
      }));
    })
    .flat();

  const evOEMs = relevantOEMs.filter((o) => o.powertrain === "EV");
  const iceOEMs = relevantOEMs.filter((o) => o.powertrain === "ICE");

  // Calculate weighted averages for baseline
  const baseEvPrice =
    evOEMs.length > 0
      ? evOEMs.reduce((sum, o) => sum + o.avgPrice * o.marketShare, 0) /
        Math.max(evOEMs.reduce((sum, o) => sum + o.marketShare, 0), 0.01)
      : 45; // default if no EVs in segment
  const baseIcePrice =
    iceOEMs.length > 0
      ? iceOEMs.reduce((sum, o) => sum + o.avgPrice * o.marketShare, 0) /
        Math.max(iceOEMs.reduce((sum, o) => sum + o.marketShare, 0), 0.01)
      : 35;
  const baseEvShare = evOEMs.reduce((sum, o) => sum + o.marketShare, 0);
  const baseIceShare = iceOEMs.reduce((sum, o) => sum + o.marketShare, 0);

  // Project yearly aggregate data
  const yearlyData: YearProjection[] = years.map((yearOffset) => {
    const avgEvPrice = projectEvPrice(
      baseEvPrice,
      segment,
      region,
      "",
      yearOffset,
      params
    );
    const avgIcePrice = projectIcePrice(baseIcePrice, yearOffset, params);
    const { evShare, iceShare } = calculateMarketShareShift(
      avgEvPrice,
      avgIcePrice,
      baseEvShare,
      baseIceShare,
      yearOffset,
      params.oemAggressiveness
    );

    return {
      year: currentYear + yearOffset,
      avgEvPrice: Math.round(avgEvPrice * 10) / 10,
      avgIcePrice: Math.round(avgIcePrice * 10) / 10,
      evMarketShare: Math.round(evShare * 10) / 10,
      iceMarketShare: Math.round(iceShare * 10) / 10,
    };
  });

  // Project individual OEM data
  const oemProjections: OEMProjection[] = relevantOEMs.map((oem) => {
    const projectedPrices = years.map((yearOffset) =>
      oem.powertrain === "EV"
        ? Math.round(
            projectEvPrice(
              oem.avgPrice,
              segment,
              region,
              oem.name,
              yearOffset,
              params
            ) * 10
          ) / 10
        : Math.round(
            projectIcePrice(oem.avgPrice, yearOffset, params) * 10
          ) / 10
    );

    const projectedShares = years.map((yearOffset) => {
      const evP = projectEvPrice(baseEvPrice, segment, region, "", yearOffset, params);
      const iceP = projectIcePrice(baseIcePrice, yearOffset, params);
      const { evShare, iceShare } = calculateMarketShareShift(
        evP,
        iceP,
        baseEvShare,
        baseIceShare,
        yearOffset,
        params.oemAggressiveness
      );
      // Scale individual OEM share proportionally
      const ratio =
        oem.powertrain === "EV"
          ? baseEvShare > 0
            ? evShare / baseEvShare
            : 1
          : baseIceShare > 0
          ? iceShare / baseIceShare
          : 1;
      return Math.round(oem.marketShare * ratio * 10) / 10;
    });

    return {
      name: oem.name,
      powertrain: oem.powertrain,
      basePrice: oem.avgPrice,
      projectedPrices,
      baseMarketShare: oem.marketShare,
      projectedShares,
    };
  });

  return { yearlyData, oemProjections };
}

// Find crossover year where EV price <= ICE price
export function findCrossoverYear(yearlyData: YearProjection[]): number | null {
  for (const dp of yearlyData) {
    if (dp.avgEvPrice <= dp.avgIcePrice) {
      return dp.year;
    }
  }
  return null;
}
