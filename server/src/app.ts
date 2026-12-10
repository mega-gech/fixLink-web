import cors from 'cors';
import express from 'express';
import { env } from './config/env';
import { errorHandler } from './middleware/error-handler';
import { notFoundHandler } from './middleware/not-found';
import { healthRouter } from './routes/health';

export const app = express();

app.disable('x-powered-by');
app.use(cors({ origin: env.WEB_ORIGIN }));
app.use(express.json());

app.use('/api/health', healthRouter);

app.use(notFoundHandler);
app.use(errorHandler);
