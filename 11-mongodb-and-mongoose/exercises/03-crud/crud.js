// Run from the 11-mongodb-and-mongoose folder:
//   node --env-file=.env exercises/03-crud/crud.js

import mongoose from 'mongoose';
import { Book } from '../02-schemas/book.js';

await mongoose.connect(process.env.MONGODB_URI);
console.log('✅ Connected\n');

try {
  // 1. Start fresh: delete every book in the collection (Book.deleteMany with an empty filter)


  // 2. CREATE one book with Book.create (title, author, year, genre). Log its _id.


  // 3. CREATE three more books at once with Book.insertMany([...]). Log how many were inserted.


  // 4. READ all books with Book.find(). Log each title.


  // 5. READ one book by title with Book.findOne({ title: '...' }). Log it.


  // 6. READ the book from step 2 by its _id with Book.findById(...). Log its title.


  // 7. UPDATE: mark the step-2 book as read with a rating of 5, using findByIdAndUpdate.
  //    Pass { returnDocument: 'after', runValidators: true } so you get the NEW version back.
  //    Log the updated book. Notice that updatedAt changed!


  // 8. VALIDATION: try to create a book with no title and a rating of 10.
  //    Wrap it in try/catch. In the catch, log each message:
  //      Object.values(error.errors).map((e) => e.message)


  // 9. DELETE one of the books with Book.findByIdAndDelete(...). Log which one you deleted.


  // 10. COUNT how many books are left with Book.countDocuments(). Log it.

} finally {
  await mongoose.disconnect();
  console.log('\n👋 Disconnected');
}
