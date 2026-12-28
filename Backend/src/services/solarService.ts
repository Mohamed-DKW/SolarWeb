import {
  CONSUMPTION_PROFILE,
  DAYS_PER_MONTH,
  PEAK_SUN_HOURS,
  SOLAR_PARAMETERS,
} from '../data/solarData.js';

// Thrown when a province cannot be used in a calculation
export class SolarDataError extends Error {
  override name = 'SolarDataError';
}

// Returns the 12 daily peak sun hour values of a province
function getPeakSunHours(province: string): readonly number[] {
  if (!Object.hasOwn(PEAK_SUN_HOURS, province)) {
    throw new SolarDataError(`Unknown province: ${province}`);
  }
  const values = PEAK_SUN_HOURS[province];
  if (values.length !== DAYS_PER_MONTH.length) {
    throw new SolarDataError(`Incomplete solar data for province: ${province}`);
  }
  return values;
}

// Annual peak sun hours: sum of (daily value × days of the month)
export function getAnnualPeakSunHours(province: string): number {
  return getPeakSunHours(province).reduce(
    (total, hours, month) => total + hours * DAYS_PER_MONTH[month],
    0,
  );
}

// Splits the annual consumption by month, normalizing the profile to 100 %
export function getMonthlyConsumption(annualKwh: number): number[] {
  const profileTotal = CONSUMPTION_PROFILE.reduce((total, share) => total + share, 0);
  return CONSUMPTION_PROFILE.map((share) => (annualKwh * share) / profileTotal);
}

// Monthly production: kWp × daily peak sun hours × days × performance ratio
export function getMonthlyProduction(province: string, powerKwp: number): number[] {
  return getPeakSunHours(province).map(
    (hours, month) => powerKwp * hours * DAYS_PER_MONTH[month] * SOLAR_PARAMETERS.performanceRatio,
  );
}
