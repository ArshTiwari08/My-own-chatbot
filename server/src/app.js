import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import chatRoutes from './routes/chat.routes.js';
import { apiLimiter } from './middlewares/rateLimit.middleware.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '100kb' }));
app.use('/api', apiLimiter);
app.use('/api/chat', chatRoutes);

// In production, serve the built React app
const dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(dirname, '../../client/dist')));

app.use(errorHandler);

export default app;
