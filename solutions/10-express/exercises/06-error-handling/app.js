import express from 'express';

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

async function failingDatabaseCall() {
  throw new Error('Connection to database at 10.0.0.5 refused');
}

export function createApp() {
  const app = express();
  app.use(express.json());

  const books = [
    { id: 1, title: 'The Hobbit' },
    { id: 2, title: 'Dune' },
  ];
  let nextId = 3;

  app.get('/api/books/:id', (req, res) => {
    const book = books.find((b) => b.id === Number(req.params.id));
    if (!book) throw new HttpError(404, 'Book not found');
    res.json(book);
  });

  app.post('/api/books', (req, res) => {
    const { title } = req.body ?? {};
    if (typeof title !== 'string' || title.trim() === '') {
      throw new HttpError(400, 'Title is required');
    }
    const book = { id: nextId++, title: title.trim() };
    books.push(book);
    res.status(201).json(book);
  });

  app.get('/api/crash', () => {
    throw new Error('Database password is hunter2');
  });

  app.get('/api/async-crash', async (req, res) => {
    const data = await failingDatabaseCall(); // rejects, and Express 5 forwards it to the error handler
    res.json(data);
  });

  // 404 for anything that didn't match a route above
  app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  // Error handler: must have 4 parameters, even though we don't use next
  app.use((err, req, res, next) => {
    if (err instanceof HttpError) {
      return res.status(err.status).json({ error: err.message });
    }
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'Invalid JSON' });
    }
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}
