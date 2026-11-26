// Resets the books collection with sample data:  npm run seed
import mongoose from 'mongoose';
import { connectDB } from './db.js';
import { Book } from './models/Book.js';

const books = [
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', year: 1937, genre: 'fantasy', read: true, rating: 5 },
  { title: 'Dune', author: 'Frank Herbert', year: 1965, genre: 'sci-fi', read: false },
  { title: 'The Fellowship of the Ring', author: 'J.R.R. Tolkien', year: 1954, genre: 'fantasy', read: true, rating: 4 },
  { title: 'Atomic Habits', author: 'James Clear', year: 2018, genre: 'self-help', read: true, rating: 4 },
  { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', year: 2011, genre: 'programming', read: false },
];

try {
  await connectDB();
  await Book.deleteMany({});
  await Book.insertMany(books);
  console.log(`🌱 Seeded ${books.length} books`);
} catch (error) {
  console.error('❌ Seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
