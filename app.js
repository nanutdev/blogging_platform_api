import express from 'express';

import postingRoutes from './routes/posting.route.js';

import AppError from './utils/appError.js';
import { errorHandler } from './middleware/errorHandler.js';

export const app = express();

app.use(express.json());

app.use('/api/posting', postingRoutes);

// 404 handler error
app.all(/.*/, (req, res, next) => {
   next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

// global error middleware
app.use(errorHandler);
