// Run seed.js first, then (from the 11-mongodb-and-mongoose folder):
//   node --env-file=.env exercises/04-queries/queries.js

import mongoose from 'mongoose';
import { Book } from '../02-schemas/book.js';

await mongoose.connect(process.env.MONGODB_URI);

const titles = (books) => books.map((b) => b.title);

try {
  // 1. All fantasy books
  //    Expected: The Hobbit, The Fellowship of the Ring, Harry Potter and the Sorcerer's Stone, The Name of the Wind
  const q1 = []; // TODO
  console.log('1.', titles(q1));

  // 2. Books published after 2000, newest first
  //    Expected first three: Project Hail Mary (2021), You Don’t Know JS Yet (2020), then a 2018 book
  const q2 = []; // TODO
  console.log('2.', q2.map((b) => `${b.title} (${b.year})`));

  // 3. Top 3 highest-rated books (ties can be in any order)
  //    Expected: three books rated 5
  const q3 = []; // TODO
  console.log('3.', q3.map((b) => `${b.title} ★${b.rating}`));

  // 4. Books by J.R.R. Tolkien or J.K. Rowling
  //    Expected: 3 books
  const q4 = []; // TODO
  console.log('4.', titles(q4));

  // 5. Books with "the" anywhere in the title, ignoring case
  //    Expected: 8 books (including "And Then There Were None", since "Then" contains "the" too!)
  const q5 = []; // TODO
  console.log('5.', q5.length, titles(q5));

  // 6. Page 2 (5 per page), sorted by title A–Z
  //    Expected: Educated, Eloquent JavaScript, Gone Girl, Harry Potter and the Sorcerer's Stone, Neuromancer
  const q6 = []; // TODO
  console.log('6.', titles(q6));

  // 7. How many books haven't been read?
  //    Expected: 8
  const q7 = 0; // TODO
  console.log('7.', q7);

  // 8. Only the title and year of programming books
  //    Expected: 4 objects with just _id, title, and year
  const q8 = []; // TODO
  console.log('8.', q8.map((b) => b.toObject()));

  // 9. Books from 1950 to 1999 (inclusive) that have been read
  //    Expected: The Fellowship of the Ring, Harry Potter..., Dune, Neuromancer, The Pragmatic Programmer
  const q9 = []; // TODO
  console.log('9.', titles(q9));

  // 10. ⭐ Bonus: number of books per genre, most first (ties sorted A–Z by genre)
  //    Expected: [{ _id: 'fantasy', count: 4 }, { _id: 'programming', count: 4 }, { _id: 'sci-fi', count: 4 },
  //               { _id: 'mystery', count: 3 }, { _id: 'non-fiction', count: 2 }, { _id: 'self-help', count: 2 },
  //               { _id: 'romance', count: 1 }]
  const q10 = []; // TODO
  console.log('10.', q10);
} finally {
  await mongoose.disconnect();
}
