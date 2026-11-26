import express from 'express';

const app = express();

const users = [
  { id: 1, name: 'Ana', city: 'Chicago' },
  { id: 2, name: 'Ben', city: 'Austin' },
  { id: 3, name: 'Chloe', city: 'Chicago' },
  { id: 4, name: 'Dev', city: 'Denver' },
];

// TODO: GET /greet/:name   → { message: `Hello, ${name}!` }

// TODO: GET /add?a=..&b=.. → { result } or 400 { error: 'a and b must be numbers' }

// TODO: GET /users         → all users, or filtered by ?city= (case-insensitive)

// TODO: GET /users/:id     → the user, or 404 { error: 'User not found' }

export default app;
