import express from 'express';

// TODO 1: write the HttpError class (extends Error, constructor(status, message))
export class HttpError {}

// A pretend database call that always fails.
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

  // TODO 2: GET  /api/books/:id
  // TODO 3: POST /api/books
  // TODO 4: GET  /api/crash
  // TODO 5: GET  /api/async-crash

  // TODO 6: 404 catch-all for unknown routes

  // TODO 7: error-handling middleware (err, req, res, next)

  return app;
}
