import { Router } from 'express';
import { listProvinces } from '../controllers/provinceController.js';

export const provinceRouter = Router();

provinceRouter.get('/provincias', listProvinces);
