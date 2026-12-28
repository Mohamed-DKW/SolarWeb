import { INPUT_LIMITS } from '../data/solarData.js';
import type { OfferInput } from '../models/offer.js';
import { ROOF_TOO_SMALL_MESSAGE } from './offerService.js';
import { getProvinces } from './provinceService.js';

export interface FieldError {
  field: string;
  message: string;
}

// Thrown when the input data is missing or out of range
export class ValidationError extends Error {
  override name = 'ValidationError';

  constructor(readonly details: FieldError[]) {
    super('Invalid input data');
  }
}

type NumericField = keyof typeof INPUT_LIMITS;

// Checks unknown data and returns a typed input, reporting every invalid field
export function validateOfferInput(data: unknown): OfferInput {
  const source = (typeof data === 'object' && data !== null ? data : {}) as Record<string, unknown>;
  const errors: FieldError[] = [];

  const province = source.province;
  if (province === undefined) {
    errors.push({ field: 'province', message: 'province is required' });
  } else if (typeof province !== 'string' || !getProvinces().includes(province)) {
    errors.push({ field: 'province', message: 'province must be one of the available provinces' });
  }

  const readNumber = (field: NumericField): number => {
    const value = source[field];
    const { min, max } = INPUT_LIMITS[field];
    if (value === undefined) {
      errors.push({ field, message: `${field} is required` });
    } else if (typeof value !== 'number' || !Number.isFinite(value)) {
      errors.push({ field, message: `${field} must be a number` });
    } else if (field === 'roofAreaM2' && value < min) {
      errors.push({ field, message: ROOF_TOO_SMALL_MESSAGE });
    } else if (value < min || value > max) {
      errors.push({ field, message: `${field} must be between ${min} and ${max}` });
    }
    return value as number;
  };

  const input: OfferInput = {
    province: province as string,
    annualConsumptionKwh: readNumber('annualConsumptionKwh'),
    roofAreaM2: readNumber('roofAreaM2'),
    electricityPriceEurPerKwh: readNumber('electricityPriceEurPerKwh'),
  };

  if (errors.length > 0) {
    throw new ValidationError(errors);
  }
  return input;
}
