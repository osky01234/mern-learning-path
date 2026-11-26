import express from 'express';

const app = express();

app.use(express.json());

const users = [];
let nextId = 1;

app.post('/echo', (req, res) => {
  res.json(req.body);
});

app.post('/users', (req, res) => {
  const { name, email } = req.body ?? {};

  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Name is required' });
  }
  if (typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'A valid email is required' });
  }

  const user = { id: nextId++, name: name.trim(), email: email.toLowerCase() };
  users.push(user);
  res.status(201).json(user);
});

app.get('/users', (req, res) => {
  res.json(users);
});

export default app;
