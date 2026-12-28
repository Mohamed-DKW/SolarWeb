import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateOffer, OfferError } from './offerService.js';
import { SolarDataError } from './solarService.js';

const input = {
  province: 'Madrid',
  annualConsumptionKwh: 5000,
  roofAreaM2: 40,
  electricityPriceEurPerKwh: 0.18,
};

test('rounds the panel count up', () => {
  const offer = calculateOffer(input);
  assert.equal(offer.installedPanels, 8);
  assert.equal(offer.roofLimited, false);
  assert.equal(offer.warning, null);
  assert.equal(offer.installedPowerKwp.toFixed(2), '3.60');
  assert.equal(offer.annualProductionKwh.toFixed(1), '5472.9');
  assert.equal(offer.consumptionCoveredPercent.toFixed(1), '85.3');
  assert.equal(offer.installationPriceEur.toFixed(2), '4320.00');
  assert.equal(offer.annualSavingsEur.toFixed(2), '827.87');
  assert.equal(offer.paybackYears.toFixed(2), '5.22');
});

test('uses the installable panels when the roof is too small for all', () => {
  const offer = calculateOffer({ ...input, roofAreaM2: 11 });
  assert.equal(offer.requiredPanels, 8);
  assert.equal(offer.installedPanels, 5);
  assert.equal(offer.roofLimited, true);
  assert.match(offer.warning ?? '', /limited by roof area/);
  assert.equal(offer.installedPowerKwp.toFixed(2), '2.25');
  assert.equal(offer.installationPriceEur.toFixed(2), '2700.00');
});

test('fails when not even one panel fits', () => {
  assert.throws(() => calculateOffer({ ...input, roofAreaM2: 1.9 }), OfferError);
});

test('fails for a province with incomplete data', () => {
  assert.throws(() => calculateOffer({ ...input, province: 'A Coruña' }), SolarDataError);
});
