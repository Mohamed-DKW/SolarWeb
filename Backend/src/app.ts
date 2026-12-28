import express from 'express';
import { errorHandler } from './controllers/errorHandler.js';
import { offerRouter } from './routes/offerRoutes.js';
import { provinceRouter } from './routes/provinceRoutes.js';

export const app = express();

// Parse JSON request bodies
app.use(express.json());

app.use('/api', provinceRouter);
app.use('/api', offerRouter);

// Must be registered after the routes
app.use(errorHandler);
