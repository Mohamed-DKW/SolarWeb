import type { NextFunction, Request, Response } from 'express';
import { OfferError } from '../services/offerService.js';
import { ValidationError } from '../services/offerValidation.js';
import { SolarDataError } from '../services/solarService.js';

// Maps every error to a clear HTTP response
export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (error instanceof ValidationError) {
    res.status(400).json({ error: error.message, details: error.details });
  } else if (error instanceof OfferError || error instanceof SolarDataError) {
    // The request is well formed, but no offer can be calculated with it
    res.status(422).json({ error: error.message });
  } else if (error instanceof SyntaxError && 'body' in error) {
    res.status(400).json({ error: 'The request body is not valid JSON' });
  } else {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
