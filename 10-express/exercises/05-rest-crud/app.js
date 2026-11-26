import express from 'express';

export function createApp() {
  const app = express();
  app.use(express.json());

  // In-memory "database". Each call to createApp() gets its own fresh list.
  let todos = [];
  let nextId = 1;

  // TODO: GET    /api/todos        (with optional ?completed=true|false)
  // TODO: GET    /api/todos/:id
  // TODO: POST   /api/todos
  // TODO: PATCH  /api/todos/:id
  // TODO: DELETE /api/todos/:id

  return app;
}
