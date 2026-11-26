import mongoose from 'mongoose';
import { Book } from '../02-schemas/book.js';

await mongoose.connect(process.env.MONGODB_URI);
console.log('✅ Connected\n');

try {
  // 1
  const { deletedCount } = await Book.deleteMany({});
  console.log(`1. Cleared ${deletedCount} old books`);

  // 2
  const dune = await Book.create({ title: 'Dune', author: 'Frank Herbert', year: 1965, genre: 'sci-fi' });
  console.log(`2. Created "${dune.title}" with _id ${dune._id}`);

  // 3
  const inserted = await Book.insertMany([
    { title: 'The Hobbit', author: 'J.R.R. Tolkien', year: 1937, genre: 'fantasy' },
    { title: 'Atomic Habits', author: 'James Clear', year: 2018, genre: 'self-help' },
    { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', year: 2011, genre: 'programming' },
  ]);
  console.log(`3. Inserted ${inserted.length} books`);

  // 4
  const all = await Book.find();
  console.log('4. All books:', all.map((b) => b.title).join(', '));

  // 5
  const hobbit = await Book.findOne({ title: 'The Hobbit' });
  console.log('5. Found by title:', hobbit.title, `(${hobbit.year})`);

  // 6
  const sameDune = await Book.findById(dune._id);
  console.log('6. Found by id:', sameDune.title);

  // 7
  const updated = await Book.findByIdAndUpdate(
    dune._id,
    { read: true, rating: 5 },
    { returnDocument: 'after', runValidators: true },
  );
  console.log('7. Updated:', { title: updated.title, read: updated.read, rating: updated.rating, updatedAt: updated.updatedAt });

  // 8
  try {
    await Book.create({ author: 'Nobody', rating: 10 });
  } catch (error) {
    console.log('8. Validation failed as expected:');
    for (const message of Object.values(error.errors).map((e) => e.message)) {
      console.log('   -', message);
    }
  }

  // 9
  const deleted = await Book.findByIdAndDelete(hobbit._id);
  console.log(`9. Deleted "${deleted.title}"`);

  // 10
  console.log(`10. Books left: ${await Book.countDocuments()}`);
} finally {
  await mongoose.disconnect();
  console.log('\n👋 Disconnected');
}
