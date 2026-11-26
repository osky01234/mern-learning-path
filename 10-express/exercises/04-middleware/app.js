import express from 'express';

const app = express();

let requestCount = 0;

// TODO 1: write addRequestId(req, res, next)

// TODO 2: write logger(req, res, next)

// TODO 3: write requireApiKey(req, res, next)

// TODO 4: use addRequestId and logger for EVERY request (app.use), in that order

// TODO 5: GET /public

// TODO 6: GET /admin/stats, protected by requireApiKey

export default app;
