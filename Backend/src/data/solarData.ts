import type { Panel, SolarParameters } from '../models/solarData.js';

export const SOLAR_PARAMETERS: SolarParameters = {
  performanceRatio: 0.8,
  // Correction: the source JSON says 1.2, the requirements say 1,200 EUR per kWp
  pricePerKwpEur: 1200,
  surplusPriceEurPerKwh: 0.05,
};

export const PANEL: Panel = {
  model: 'SolarPro 450',
  powerW: 450,
  areaM2: 2.0,
};

// January to December (non-leap year)
export const DAYS_PER_MONTH: readonly number[] = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

// Original values: they add up to 1.03 and are normalized in the service
export const CONSUMPTION_PROFILE: readonly number[] = [
  0.1, 0.09, 0.08, 0.07, 0.07, 0.08, 0.1, 0.1, 0.08, 0.07, 0.07, 0.12,
];

// Daily peak sun hours (kWh/m²/day), January to December
export const PEAK_SUN_HOURS: Readonly<Record<string, readonly number[]>> = {
  Madrid: [3.0, 4.0, 5.2, 5.8, 6.4, 7.2, 7.6, 7.0, 5.9, 4.4, 3.2, 2.7],
  Sevilla: [3.4, 4.3, 5.4, 6.1, 6.8, 7.5, 7.7, 7.1, 6.0, 4.7, 3.6, 3.1],
  Barcelona: [2.8, 3.6, 4.6, 5.3, 5.9, 6.4, 6.5, 5.8, 4.9, 3.8, 2.9, 2.5],
  // Correction: July was 70 in the source data, replaced with 7.0
  Valencia: [3.1, 3.9, 5.0, 5.6, 6.2, 6.8, 7.0, 6.3, 5.3, 4.2, 3.2, 2.8],
  // Incomplete source data (11 of 12 months): kept as is, calculations are rejected
  'A Coruña': [1.8, 2.6, 3.7, 4.5, 5.2, 5.6, 5.9, 5.4, 4.4, 3.0, 1.6],
  Zaragoza: [2.6, 3.7, 5.0, 5.8, 6.4, 7.1, 7.3, 6.6, 5.4, 4.0, 2.8, 2.3],
};

// Provisional limits for a residential home (not part of the requirements).
// Enforced by the input validation of the calculation endpoint.
export const INPUT_LIMITS = {
  annualConsumptionKwh: { min: 500, max: 30000 },
  roofAreaM2: { min: 2, max: 500 },
  electricityPriceEurPerKwh: { min: 0.05, max: 1 },
} as const;
