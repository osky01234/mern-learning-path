import express from 'express';
import booksRouter from './routes/books.js';
import { logger } from './middleware/logger.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(express.json());
app.use(logger);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/books', booksRouter);

app.use(notFound); // after all routes
app.use(errorHandler); // last of all

export default app;
