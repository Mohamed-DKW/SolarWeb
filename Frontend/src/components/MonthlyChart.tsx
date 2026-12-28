import { useState } from 'react';
import type { MonthlyEnergy } from '../types/offer';
import { formatKwh, formatWhole, MONTHS } from './format';

// Grouped bars: production against consumption for each month
export default function MonthlyChart({ monthly }: { monthly: MonthlyEnergy[] }) {
  const [selected, setSelected] = useState(0);

  // Round the top of the axis up to a multiple of 200 kWh
  const peak = Math.max(...monthly.flatMap((m) => [m.productionKwh, m.consumptionKwh]));
  const top = Math.ceil(peak / 200) * 200;
  const height = (value: number) => ({ height: `${(value / top) * 100}%` });
  const current = monthly[selected];

  return (
    <figure className="chart">
      <div className="legend">
        <span><i className="swatch production" />Production</span>
        <span><i className="swatch consumption" />Consumption</span>
      </div>

      <div className="plot-area">
        <div className="axis" aria-hidden="true">
          <span>{formatWhole(top)}</span>
          <span>{formatWhole(top / 2)}</span>
          <span>0</span>
        </div>
        <div className="plot">
          {monthly.map((m, index) => (
            <button
              key={m.month}
              type="button"
              className="month"
              aria-pressed={index === selected}
              aria-label={`${MONTHS[index]}: production ${formatKwh(m.productionKwh)}, consumption ${formatKwh(m.consumptionKwh)}`}
              onClick={() => setSelected(index)}
              onMouseEnter={() => setSelected(index)}
              onFocus={() => setSelected(index)}
            >
              <span className="bars">
                <span className="bar production" style={height(m.productionKwh)} />
                <span className="bar consumption" style={height(m.consumptionKwh)} />
              </span>
              <span className="month-name">{MONTHS[index][0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Values of the month that was tapped or hovered */}
      <figcaption aria-live="polite">
        <strong>{MONTHS[selected]}</strong>: produces {formatKwh(current.productionKwh)}, consumes{' '}
        {formatKwh(current.consumptionKwh)}
      </figcaption>
    </figure>
  );
}
