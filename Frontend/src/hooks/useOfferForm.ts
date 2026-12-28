import { useState, type FormEvent } from 'react';
import { ApiError, calculateOffer } from '../services/api';
import type { FormErrors, FormField, FormValues, Offer, OfferInput } from '../types/offer';

// Provisional limits, copied from INPUT_LIMITS in the backend: keep both in sync
const INPUT_LIMITS = {
  annualConsumptionKwh: { min: 500, max: 30000, label: 'Annual consumption' },
  roofAreaM2: { min: 2, max: 500, label: 'Roof area' },
  electricityPriceEurPerKwh: { min: 0.05, max: 1, label: 'Electricity price' },
} as const;

const ROOF_TOO_SMALL_MESSAGE = 'The roof area is insufficient to install a solar panel';

type NumericField = keyof typeof INPUT_LIMITS;

const EMPTY_VALUES: FormValues = {
  province: '',
  annualConsumptionKwh: '',
  roofAreaM2: '',
  electricityPriceEurPerKwh: '',
};

// Accepts a comma or a dot as decimal separator
const toNumber = (text: string): number => Number(text.trim().replace(',', '.'));

function validateNumber(field: NumericField, text: string): string | undefined {
  const value = text.trim();
  const { min, max, label } = INPUT_LIMITS[field];

  if (!value) return `${label} is required`;
  // "5.000" would be read as 5, so it is rejected (prices do use three decimals)
  if (field !== 'electricityPriceEurPerKwh' && /^[1-9]\d{0,2}([.,]\d{3})+$/.test(value)) {
    return 'Write the number without thousands separators';
  }
  if (!/^-?\d+([.,]\d+)?$/.test(value)) return `${label} must be a number`;
  if (field === 'roofAreaM2' && toNumber(value) < min) return ROOF_TOO_SMALL_MESSAGE;
  if (toNumber(value) < min || toNumber(value) > max) {
    return `${label} must be between ${min} and ${max}`;
  }
  return undefined;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.province) errors.province = 'Select a province';

  for (const field of Object.keys(INPUT_LIMITS) as NumericField[]) {
    const message = validateNumber(field, values[field]);
    if (message) errors[field] = message;
  }
  return errors;
}

export function useOfferForm() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // The offer is stored with the data that produced it
  const [result, setResult] = useState<{ offer: Offer; input: OfferInput } | null>(null);

  // Editing a field clears its error and the previous request error
  function setValue(field: FormField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError(null);
  }

  // Goes back to the form, keeping the values
  const closeResult = () => setResult(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const input: OfferInput = {
      province: values.province,
      annualConsumptionKwh: toNumber(values.annualConsumptionKwh),
      roofAreaM2: toNumber(values.roofAreaM2),
      electricityPriceEurPerKwh: toNumber(values.electricityPriceEurPerKwh),
    };

    setIsSubmitting(true);
    try {
      setResult({ offer: await calculateOffer(input), input });
    } catch (cause) {
      const error = cause as ApiError;
      setErrors(error.fieldErrors ?? {});
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return { values, errors, submitError, isSubmitting, result, setValue, submit, closeResult };
}
