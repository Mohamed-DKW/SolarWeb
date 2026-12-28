import type { Request, Response } from 'express';
import { calculateOffer } from '../services/offerService.js';
import { validateOfferInput } from '../services/offerValidation.js';

// Handles POST /api/calcular. Errors are turned into responses by errorHandler
export function createOffer(req: Request, res: Response): void {
  res.json(calculateOffer(validateOfferInput(req.body)));
}
