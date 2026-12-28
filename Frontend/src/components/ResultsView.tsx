import { useEffect } from 'react';
import type { Offer, OfferInput } from '../types/offer';
import { formatDecimal, formatEuro, formatKwh, formatWhole, MONTHS } from './format';
import MonthlyChart from './MonthlyChart';

interface ResultsViewProps {
  offer: Offer;
  input: OfferInput;
  onEdit: () => void;
}

function Metric({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="metric">
      <dt>{label}</dt>
      <dd>{value}</dd>
      {detail && <dd className="detail">{detail}</dd>}
    </div>
  );
}

// Offer screen that the sales agent shows to the customer
export default function ResultsView({ offer, input, onEdit }: ResultsViewProps) {
  // Braces matter: an effect must not return the value of scrollTo
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const annualConsumptionKwh = offer.monthly.reduce((total, m) => total + m.consumptionKwh, 0);

  return (
    <div>
      <p className="summary">
        {input.province} · {formatKwh(input.annualConsumptionKwh)} per year · {formatDecimal(input.roofAreaM2)} m² roof ·{' '}
        {input.electricityPriceEurPerKwh} €/kWh
      </p>

      {offer.warning && (
        <p className="warning" role="alert">
          {offer.warning}
        </p>
      )}

      {/* The three figures that matter most to the customer */}
      <dl className="highlights">
        <div className="metric savings">
          <dt>Estimated annual savings</dt>
          <dd>{formatEuro(offer.annualSavingsEur)}</dd>
        </div>
        <Metric label="Installation price" value={formatEuro(offer.installationPriceEur)} />
        <Metric label="Payback period" value={`${formatDecimal(offer.paybackYears)} years`} />
      </dl>

      <h2>Your installation</h2>
      <dl className="metrics">
        <Metric
          label="Solar panels"
          value={formatWhole(offer.installedPanels)}
          detail={offer.roofLimited ? `${offer.requiredPanels} needed` : undefined}
        />
        <Metric label="Installed power" value={`${offer.installedPowerKwp.toFixed(2)} kWp`} />
      </dl>

      <h2>Your energy per year</h2>
      <dl className="metrics">
        <Metric label="Solar production" value={formatKwh(offer.annualProductionKwh)} />
        <Metric label="Consumption" value={formatKwh(annualConsumptionKwh)} />
        <Metric label="Self-consumed" value={formatKwh(offer.selfConsumedKwh)} />
        <Metric label="Surplus to grid" value={formatKwh(offer.surplusKwh)} />
      </dl>

      <div className="coverage">
        <p>
          <strong>{formatDecimal(offer.consumptionCoveredPercent)}%</strong> of your consumption covered by solar
        </p>
        <div className="coverage-bar" aria-hidden="true">
          <span style={{ width: `${offer.consumptionCoveredPercent}%` }} />
        </div>
      </div>

      <h2>Month by month (kWh)</h2>
      <MonthlyChart monthly={offer.monthly} />

      <table>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Produced</th>
            <th scope="col">Consumed</th>
            <th scope="col">Self-used</th>
            <th scope="col">Surplus</th>
          </tr>
        </thead>
        <tbody>
          {offer.monthly.map((m, index) => (
            <tr key={m.month}>
              <th scope="row">{MONTHS[index]}</th>
              <td>{formatWhole(m.productionKwh)}</td>
              <td>{formatWhole(m.consumptionKwh)}</td>
              <td>{formatWhole(m.selfConsumedKwh)}</td>
              <td>{formatWhole(m.surplusKwh)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="detail">
        Monthly figures are rounded for display, so their sum may differ slightly from the annual totals.
      </p>

      <p className="detail">Figures are estimates. Savings include surplus compensation at 0.05 €/kWh.</p>

      <button type="button" onClick={onEdit}>
        Edit details
      </button>
    </div>
  );
}
