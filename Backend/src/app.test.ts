import assert from 'node:assert/strict';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import { app } from './app.js';

const input = {
  province: 'Madrid',
  annualConsumptionKwh: 5000,
  roofAreaM2: 40,
  electricityPriceEurPerKwh: 0.18,
};

let server: Server;
let url: string;

// Start the API on a free port
before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  url = `http://localhost:${(server.address() as AddressInfo).port}/api/calcular`;
});

after(() => {
  server.close();
});

async function post(body: string) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
  return { status: response.status, body: await response.json() };
}

const postOffer = (changes: object = {}) => post(JSON.stringify({ ...input, ...changes }));

test('returns the offer for valid data', async () => {
  const { status, body } = await postOffer();
  assert.equal(status, 200);
  assert.equal(body.installedPanels, 8);
  assert.equal(body.monthly.length, 12);
});

test('returns a warning when the roof limits the installation', async () => {
  const { status, body } = await postOffer({ roofAreaM2: 11 });
  assert.equal(status, 200);
  assert.equal(body.roofLimited, true);
  assert.match(body.warning, /limited by roof area/);
});

test('accepts values on the limits', async () => {
  const { status } = await postOffer({
    annualConsumptionKwh: 500,
    roofAreaM2: 2,
    electricityPriceEurPerKwh: 1,
  });
  assert.equal(status, 200);
});

test('reports every missing field', async () => {
  const { status, body } = await post('{}');
  assert.equal(status, 400);
  assert.equal(body.details.length, 4);
});

test('rejects invalid values', async () => {
  const cases: [string, unknown][] = [
    ['province', 'Bilbao'],
    ['annualConsumptionKwh', 499],
    ['annualConsumptionKwh', '5000'],
    ['roofAreaM2', 501],
    ['electricityPriceEurPerKwh', null],
  ];
  for (const [field, value] of cases) {
    const { status, body } = await postOffer({ [field]: value });
    assert.equal(status, 400, `${field}: ${value}`);
    assert.equal(body.details[0].field, field);
  }
});

test('explains that no panel fits on a small roof', async () => {
  const { status, body } = await postOffer({ roofAreaM2: 1.5 });
  assert.equal(status, 400);
  assert.equal(body.details[0].message, 'The roof area is insufficient to install a solar panel');
});

test('rejects malformed JSON', async () => {
  const { status, body } = await post('{"province":');
  assert.equal(status, 400);
  assert.match(body.error, /not valid JSON/);
});

test('returns 422 for a province with incomplete data', async () => {
  const { status, body } = await postOffer({ province: 'A Coruña' });
  assert.equal(status, 422);
  assert.match(body.error, /Incomplete solar data/);
});
