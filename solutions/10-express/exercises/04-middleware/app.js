import express from 'express';

const app = express();

let requestCount = 0;

function addRequestId(req, res, next) {
  requestCount++;
  req.id = requestCount;
  res.set('X-Request-Id', String(req.id));
  next();
}

function logger(req, res, next) {
  console.log(`#${req.id} ${req.method} ${req.url}`);
  next();
}

function requireApiKey(req, res, next) {
  if (req.headers['x-api-key'] !== 'secret123') {
    return res.status(401).json({ error: 'Invalid API key' });
  }
  next();
}

app.use(addRequestId);
app.use(logger);

app.get('/public', (req, res) => {
  res.json({ message: 'Anyone can see this', requestId: req.id });
});

app.get('/admin/stats', requireApiKey, (req, res) => {
  res.json({ totalRequests: requestCount });
});

export default app;
