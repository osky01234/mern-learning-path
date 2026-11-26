import { HttpError } from '../utils/HttpError.js';

// Must have 4 parameters so Express knows it's an error handler.
export function errorHandler(err, req, res, next) {
  if (err instanceof HttpError) {
    const body = { error: err.message };
    if (err.details) body.details = err.details;
    return res.status(err.status).json(body);
  }

  // Invalid JSON in the request body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  // Mongoose schema validation failed
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: 'Validation failed', details });
  }

  // A value couldn't be converted, e.g. a bad ObjectId
  if (err.name === 'CastError') {
    return res.status(400).json({ error: `Invalid ${err.path}` });
  }

  // Duplicate value for a unique field
  if (err.code === 11000) {
    return res.status(409).json({ error: 'A book with that value already exists' });
  }

  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}
