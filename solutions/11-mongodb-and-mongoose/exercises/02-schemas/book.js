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
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title must be 200 characters or less'],
    },
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true,
    },
    year: {
      type: Number,
      min: [0, 'Year cannot be negative'],
      max: [currentYear, 'Year cannot be in the future'],
      validate: {
        validator: Number.isInteger,
        message: 'Year must be a whole number',
      },
    },
    genre: {
      type: String,
      lowercase: true,
      trim: true,
      enum: { values: GENRES, message: 'Unknown genre' },
      default: 'other',
    },
    read: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      min: [1, 'Rating must be from 1 to 5'],
      max: [5, 'Rating must be from 1 to 5'],
      default: null,
    },
    tags: {
      type: [String],
      default: [],
    },
    isbn: {
      type: String,
      match: [/^(\d{10}|\d{13})$/, 'ISBN must be 10 or 13 digits'],
    },
  },
  { timestamps: true },
);

export const Book = mongoose.models.Book || mongoose.model('Book', bookSchema);
