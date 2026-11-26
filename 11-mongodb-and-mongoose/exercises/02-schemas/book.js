import mongoose from 'mongoose';

const currentYear = new Date().getFullYear();

export const GENRES = [
  'fantasy',
  'sci-fi',
  'mystery',
  'romance',
  'non-fiction',
  'programming',
  'self-help',
  'other',
];

const bookSchema = new mongoose.Schema(
  {
    // TODO: title
    // TODO: author
    // TODO: year
    // TODO: genre
    // TODO: read
    // TODO: rating
    // TODO: tags
    // TODO: isbn
  },
  {
    // TODO: turn on timestamps
  },
);

// The "models.Book ||" part avoids an error if this file is imported twice.
export const Book = mongoose.models.Book || mongoose.model('Book', bookSchema);
