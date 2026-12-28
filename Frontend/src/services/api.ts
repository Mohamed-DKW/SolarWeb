import type { FormErrors, Offer, OfferInput } from '../types/offer';

// Error returned by the API, with optional messages per field
export class ApiError extends Error {
  constructor(message: string, readonly fieldErrors: FormErrors = {}) {
    super(message);
  }
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  let response: Response;
  let body;
  try {
    // Give up after 10 seconds so the screen never stays loading forever
    response = await fetch(url, { signal: AbortSignal.timeout(10_000), ...options });
    body = await response.json();
  } catch {
    // Network failure or non JSON answer, e.g. the backend is not running
    throw new ApiError('Could not reach the server. Please try again.');
  }

  if (!response.ok) {
    const details: { field: string; message: string }[] = body.details ?? [];
    throw new ApiError(
      body.error ?? 'Unexpected server error',
      Object.fromEntries(details.map(({ field, message }) => [field, message])),
    );
  }
  return body as T;
}

export const getProvinces = () => request<string[]>('/api/provincias');

export const calculateOffer = (input: OfferInput) =>
  request<Offer>('/api/calcular', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
