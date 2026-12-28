import type { Request, Response } from 'express';
import { getProvinces } from '../services/provinceService.js';

// Handles GET /api/provincias
export function listProvinces(_req: Request, res: Response): void {
  res.json(getProvinces());
}
