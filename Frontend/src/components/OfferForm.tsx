import type { useOfferForm } from '../hooks/useOfferForm';
import type { useProvinces } from '../hooks/useProvinces';
import FormField from './FormField';

const NUMERIC_FIELDS = [
  { id: 'annualConsumptionKwh', label: 'Annual consumption (kWh)', placeholder: '5000' },
  { id: 'roofAreaM2', label: 'Available roof area (m²)', placeholder: '40' },
  { id: 'electricityPriceEurPerKwh', label: 'Electricity price (€/kWh)', placeholder: '0.18' },
] as const;

interface OfferFormProps {
  form: ReturnType<typeof useOfferForm>;
  provinces: ReturnType<typeof useProvinces>;
}

export default function OfferForm({ form, provinces }: OfferFormProps) {
  // Attributes that link a control with its error message
  const errorProps = (field: keyof typeof form.values) => ({
    'aria-invalid': Boolean(form.errors[field]),
    'aria-describedby': form.errors[field] ? `${field}-error` : undefined,
  });

  return (
    <form onSubmit={form.submit} noValidate>
      <fieldset disabled={form.isSubmitting}>
        <FormField id="province" label="Province" error={form.errors.province}>
          <select
            id="province"
            value={form.values.province}
            onChange={(e) => form.setValue('province', e.target.value)}
            disabled={provinces.isLoading || Boolean(provinces.error)}
            {...errorProps('province')}
          >
            <option value="">
              {provinces.isLoading ? 'Loading provinces…' : 'Select a province'}
            </option>
            {provinces.provinces.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </FormField>

        {provinces.error && (
          <div className="error" role="alert">
            <p>{provinces.error}</p>
            <button type="button" onClick={provinces.retry}>
              Retry
            </button>
          </div>
        )}

        {NUMERIC_FIELDS.map(({ id, label, placeholder }) => (
          <FormField key={id} id={id} label={label} error={form.errors[id]}>
            <input
              id={id}
              type="text"
              inputMode="decimal"
              placeholder={placeholder}
              value={form.values[id]}
              onChange={(e) => form.setValue(id, e.target.value)}
              {...errorProps(id)}
            />
          </FormField>
        ))}

        <button type="submit" disabled={provinces.isLoading || Boolean(provinces.error)}>
          {form.isSubmitting ? 'Calculating…' : 'Calculate offer'}
        </button>
      </fieldset>

      {form.submitError && (
        <p className="error" role="alert">
          {form.submitError}
        </p>
      )}
    </form>
  );
}
