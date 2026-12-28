export interface OfferInput {
  province: string;
  annualConsumptionKwh: number;
  roofAreaM2: number;
  electricityPriceEurPerKwh: number;
}

export interface MonthlyEnergy {
  month: number;
  productionKwh: number;
  consumptionKwh: number;
  selfConsumedKwh: number;
  surplusKwh: number;
}

export interface Offer {
  requiredPanels: number;
  installedPanels: number;
  roofLimited: boolean;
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

export type FormField = keyof OfferInput;
export type FormValues = Record<FormField, string>;
export type FormErrors = Partial<Record<FormField, string>>;
