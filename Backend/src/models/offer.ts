export interface OfferInput {
  province: string;
  annualConsumptionKwh: number;
  roofAreaM2: number;
  electricityPriceEurPerKwh: number;
}

export interface MonthlyEnergy {
  month: number; // 1 = January
  productionKwh: number;
  consumptionKwh: number;
  selfConsumedKwh: number;
  surplusKwh: number;
}

export interface Offer {
  requiredPanels: number;
  installedPanels: number;
  roofLimited: boolean;
  // Message for the sales agent, null when there is nothing to report
  warning: string | null;
  installedPowerKwp: number;
  monthly: MonthlyEnergy[];
  annualProductionKwh: number;
  selfConsumedKwh: number;
  surplusKwh: number;
  consumptionCoveredPercent: number;
  installationPriceEur: number;
  annualSavingsEur: number;
  paybackYears: number;
}
