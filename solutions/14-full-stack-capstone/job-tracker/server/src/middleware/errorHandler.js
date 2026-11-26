import { HttpError } from '../utils/HttpError.js';

// Turns every kind of error into a clean JSON response. Must have 4 parameters.
export function errorHandler(err, req, res, next) {
  if (err instanceof HttpError) {
    const body = { error: err.message };
    if (err.details) body.details = err.details;
    return res.status(err.status).json(body);
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: 'Validation failed', details });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ error: `Invalid ${err.path}` });
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: 'That already exists' });
  }

  console.error(err);
  res.status(500).json({ error: 'Something went wrong on our end. Please try again.' });
}
