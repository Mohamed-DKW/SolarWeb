import { Router } from 'express';
import { createOffer } from '../controllers/offerController.js';

export const offerRouter = Router();

offerRouter.post('/calcular', createOffer);
