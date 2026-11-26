// Loads the 20 sample books (replacing anything already in the books collection).
// Run from the 11-mongodb-and-mongoose folder:
//   node --env-file=.env exercises/04-queries/seed.js

import mongoose from 'mongoose';
import { Book } from '../02-schemas/book.js';
import { books } from './seed-data.js';

await mongoose.connect(process.env.MONGODB_URI);

try {
  await Book.deleteMany({});
  const inserted = await Book.insertMany(books);
  console.log(`🌱 Seeded ${inserted.length} books into "${mongoose.connection.name}"`);
} finally {
  await mongoose.disconnect();
}
