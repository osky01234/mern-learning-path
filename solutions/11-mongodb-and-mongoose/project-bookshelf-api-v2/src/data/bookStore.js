// The same functions as v1, now backed by MongoDB. The routes didn't have to change at all!
import mongoose from 'mongoose';
import { Book } from '../models/Book.js';

const SORTABLE_FIELDS = ['title', 'author', 'year', 'rating', 'createdAt'];

// Characters like . * + ? have special meaning in a regex, so escape user input first.
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export async function findAll({ genre, read, search, sort } = {}) {
  // Build the filter ourselves from known fields. Never pass req.query straight to Mongo!
  const filter = {};

  if (genre) filter.genre = String(genre).toLowerCase();
  if (read === 'true' || read === 'false') filter.read = read === 'true';
  if (search) {
    const regex = new RegExp(escapeRegex(String(search)), 'i');
    filter.$or = [{ title: regex }, { author: regex }];
  }

  const query = Book.find(filter);
  if (sort && SORTABLE_FIELDS.includes(String(sort).replace(/^-/, ''))) {
    query.sort(String(sort)); // Mongoose understands 'year' and '-year'
  } else {
    query.sort('-createdAt'); // newest first by default
  }
  return query;
}

export async function findById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Book.findById(id);
}

export async function create(data) {
  return Book.create(data);
}

export async function update(id, changes) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Book.findByIdAndUpdate(id, changes, { returnDocument: 'after', runValidators: true });
}

export async function remove(id) {
  if (!mongoose.isValidObjectId(id)) return false;
  const deleted = await Book.findByIdAndDelete(id);
  return deleted !== null;
}

export async function stats() {
  const [total, read, ratingResult, genreResult] = await Promise.all([
    Book.countDocuments(),
    Book.countDocuments({ read: true }),
    Book.aggregate([
      { $match: { rating: { $ne: null } } },
      { $group: { _id: null, average: { $avg: '$rating' } } },
    ]),
    Book.aggregate([{ $group: { _id: '$genre', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
  ]);

  const average = ratingResult[0]?.average;
  const byGenre = Object.fromEntries(genreResult.map((g) => [g._id ?? 'unknown', g.count]));

  return {
    total,
    read,
    unread: total - read,
    averageRating: average == null ? null : Math.round(average * 10) / 10,
    byGenre,
  };
}
