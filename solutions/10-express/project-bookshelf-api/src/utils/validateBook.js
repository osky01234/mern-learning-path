import { HttpError } from './HttpError.js';

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';

/**
 * Checks book data from a request body and returns a clean object with only allowed fields.
 * Throws a 400 HttpError listing EVERY problem if anything is invalid.
 * With { partial: true } (for PATCH), no field is required, but any field sent must be valid.
 */
export function validateBook(input, { partial = false } = {}) {
  const data = input ?? {};
  const errors = [];
  const book = {};
  const currentYear = new Date().getFullYear();

  for (const field of ['title', 'author']) {
    if (!partial || data[field] !== undefined) {
      if (isNonEmptyString(data[field])) book[field] = data[field].trim();
      else errors.push(`${field[0].toUpperCase()}${field.slice(1)} is required`);
    }
  }

  if (data.year !== undefined) {
    if (Number.isInteger(data.year) && data.year >= 0 && data.year <= currentYear) book.year = data.year;
    else errors.push(`Year must be a whole number from 0 to ${currentYear}`);
  }

  if (data.genre !== undefined) {
    if (isNonEmptyString(data.genre)) book.genre = data.genre.trim().toLowerCase();
    else errors.push('Genre must be text');
  }

  if (data.read !== undefined) {
    if (typeof data.read === 'boolean') book.read = data.read;
    else errors.push('Read must be true or false');
  }

  if (data.rating !== undefined) {
    const ok = data.rating === null || (Number.isInteger(data.rating) && data.rating >= 1 && data.rating <= 5);
    if (ok) book.rating = data.rating;
    else errors.push('Rating must be a whole number from 1 to 5');
  }

  if (errors.length > 0) {
    throw new HttpError(400, 'Validation failed', errors);
  }
  return book;
}
