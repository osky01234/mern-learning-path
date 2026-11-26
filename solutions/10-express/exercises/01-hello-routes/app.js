import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

app.get('/about', (req, res) => {
  res.json({ name: 'My First API', version: '1.0.0' });
});

app.get('/status', (req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

app.get('/teapot', (req, res) => {
  res.status(418).send("I'm a teapot");
});

app.get('/old-about', (req, res) => {
  res.redirect('/about');
});

export default app;
