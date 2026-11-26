import express from 'express';

const app = express();

const users = [
  { id: 1, name: 'Ana', city: 'Chicago' },
  { id: 2, name: 'Ben', city: 'Austin' },
  { id: 3, name: 'Chloe', city: 'Chicago' },
  { id: 4, name: 'Dev', city: 'Denver' },
];

app.get('/greet/:name', (req, res) => {
  res.json({ message: `Hello, ${req.params.name}!` });
});

app.get('/add', (req, res) => {
  const { a, b } = req.query;
  const numA = Number(a);
  const numB = Number(b);

  if (a === undefined || b === undefined || Number.isNaN(numA) || Number.isNaN(numB)) {
    return res.status(400).json({ error: 'a and b must be numbers' });
  }

  res.json({ result: numA + numB });
});

app.get('/users', (req, res) => {
  const { city } = req.query;
  if (!city) {
    return res.json(users);
  }
  res.json(users.filter((user) => user.city.toLowerCase() === city.toLowerCase()));
});

app.get('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

export default app;
