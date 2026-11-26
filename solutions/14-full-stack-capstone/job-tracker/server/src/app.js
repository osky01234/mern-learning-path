import path from 'node:path';
import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { config } from './config.js';
import authRouter from './routes/auth.js';
import applicationsRouter from './routes/applications.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.set('trust proxy', 1); // we run behind Render's proxy in production
app.use(helmet()); // sensible security headers
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser()); // fills req.cookies

// ---------- API ----------
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api', notFound); // unknown /api/... routes get a JSON 404

// ---------- React app (production only) ----------
// In development, Vite serves the React app. In production, Express serves the built files,
// so the front end and API share one URL (no CORS, and cookies just work).
if (config.isProduction) {
  const clientDist = path.join(import.meta.dirname, '..', '..', 'client', 'dist');
  app.use(express.static(clientDist));
  // Any other GET (like /applications/123/edit) returns index.html, and React Router takes it from there
  app.get('/{*splat}', (req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

app.use(errorHandler);

export default app;
