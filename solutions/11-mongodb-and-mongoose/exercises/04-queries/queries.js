import mongoose from 'mongoose';
import { Book } from '../02-schemas/book.js';

await mongoose.connect(process.env.MONGODB_URI);

const titles = (books) => books.map((b) => b.title);

try {
  // 1
  const q1 = await Book.find({ genre: 'fantasy' });
  console.log('1.', titles(q1));

  // 2
  const q2 = await Book.find({ year: { $gt: 2000 } }).sort({ year: -1 });
  console.log('2.', q2.map((b) => `${b.title} (${b.year})`));

  // 3
  const q3 = await Book.find({ rating: { $ne: null } }).sort({ rating: -1 }).limit(3);
  console.log('3.', q3.map((b) => `${b.title} ★${b.rating}`));

  // 4
  const q4 = await Book.find({ author: { $in: ['J.R.R. Tolkien', 'J.K. Rowling'] } });
  console.log('4.', titles(q4));

  // 5
  const q5 = await Book.find({ title: { $regex: 'the', $options: 'i' } });
  console.log('5.', q5.length, titles(q5));

  // 6
  const page = 2;
  const perPage = 5;
  const q6 = await Book.find()
    .sort({ title: 1 })
    .skip((page - 1) * perPage)
    .limit(perPage);
  console.log('6.', titles(q6));

  // 7
  const q7 = await Book.countDocuments({ read: false });
  console.log('7.', q7);

  // 8
  const q8 = await Book.find({ genre: 'programming' }).select('title year');
  console.log('8.', q8.map((b) => b.toObject()));

  // 9
  const q9 = await Book.find({ year: { $gte: 1950, $lte: 1999 }, read: true });
  console.log('9.', titles(q9));

  // 10
  const q10 = await Book.aggregate([
    { $group: { _id: '$genre', count: { $sum: 1 } } },
    { $sort: { count: -1, _id: 1 } },
  ]);
  console.log('10.', q10);
} finally {
  await mongoose.disconnect();
}
