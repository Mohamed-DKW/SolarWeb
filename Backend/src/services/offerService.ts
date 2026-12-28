import { PANEL, SOLAR_PARAMETERS } from '../data/solarData.js';
import type { MonthlyEnergy, Offer, OfferInput } from '../models/offer.js';
import { getAnnualPeakSunHours, getMonthlyConsumption, getMonthlyProduction } from './solarService.js';

// Thrown when no installation can be offered
export class OfferError extends Error {
  override name = 'OfferError';
}

// Shown to the sales agent, also used by the input validation
export const ROOF_TOO_SMALL_MESSAGE =
  'The roof area is insufficient to install a solar panel';

const PANEL_POWER_KWP = PANEL.powerW / 1000;

const sum = (values: number[]): number => values.reduce((total, value) => total + value, 0);

// Panels needed to cover the annual consumption, always rounded up
function getRequiredPanels(province: string, annualKwh: number): number {
  const kwhPerKwp = getAnnualPeakSunHours(province) * SOLAR_PARAMETERS.performanceRatio;
  const panels = annualKwh / kwhPerKwp / PANEL_POWER_KWP;
  // The tolerance stops floating point noise from adding an extra panel
  return Math.ceil(panels - 1e-9);
}

export function calculateOffer(input: OfferInput): Offer {
  const requiredPanels = getRequiredPanels(input.province, input.annualConsumptionKwh);

  const roofPanels = Math.floor(input.roofAreaM2 / PANEL.areaM2);
  if (roofPanels < 1) {
    throw new OfferError(ROOF_TOO_SMALL_MESSAGE);
  }

  // Every result below is based on the panels that can actually be installed
  const installedPanels = Math.min(requiredPanels, roofPanels);
  const roofLimited = installedPanels < requiredPanels;
  const installedPowerKwp = installedPanels * PANEL_POWER_KWP;

  const production = getMonthlyProduction(input.province, installedPowerKwp);
  const consumption = getMonthlyConsumption(input.annualConsumptionKwh);

  const monthly: MonthlyEnergy[] = production.map((productionKwh, index) => {
    const consumptionKwh = consumption[index];
    const selfConsumedKwh = Math.min(productionKwh, consumptionKwh);
    return {
      month: index + 1,
      productionKwh,
      consumptionKwh,
      selfConsumedKwh,
      surplusKwh: productionKwh - selfConsumedKwh,
    };
  });

  const selfConsumedKwh = sum(monthly.map((m) => m.selfConsumedKwh));
  const surplusKwh = sum(monthly.map((m) => m.surplusKwh));
  const installationPriceEur = installedPowerKwp * SOLAR_PARAMETERS.pricePerKwpEur;
  const annualSavingsEur =
    selfConsumedKwh * input.electricityPriceEurPerKwh +
    surplusKwh * SOLAR_PARAMETERS.surplusPriceEurPerKwh;

  return {
    requiredPanels,
    installedPanels,
    roofLimited,
    warning: roofLimited
      ? `Installation limited by roof area: ${installedPanels} of ${requiredPanels} required panels fit.`
      : null,
    installedPowerKwp,
    monthly,
    annualProductionKwh: sum(production),
    selfConsumedKwh,
    surplusKwh,
    consumptionCoveredPercent: (selfConsumedKwh / input.annualConsumptionKwh) * 100,
    installationPriceEur,
    annualSavingsEur,
    paybackYears: installationPriceEur / annualSavingsEur,
  };
}
