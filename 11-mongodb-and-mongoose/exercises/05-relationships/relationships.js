// Run from the 11-mongodb-and-mongoose folder:
//   node --env-file=.env exercises/05-relationships/relationships.js

import mongoose from 'mongoose';
import { User, Post } from './models.js';

await mongoose.connect(process.env.MONGODB_URI);
console.log('✅ Connected\n');

try {
  // 1. Start fresh: delete all users and posts.
  //    Then call `await User.init()` so the unique index on email is built before we test it.


  // 2. Create two users: Ana (ana@example.com) and Ben (ben@example.com).


  // 3. Create three posts: two written by Ana, one by Ben.
  //    Set author to the user's _id.


  // 4. Find all posts WITHOUT populate and log each post's author.
  //    (You'll see ObjectIds.)


  // 5. Find all posts WITH .populate('author', 'name') and log `${post.title} by ${post.author.name}`.


  // 6. Find all posts written by Ana (filter by author: ana._id) and log their titles.


  // 7. Add a comment to Ben's post: push { text: 'Great post!', authorName: 'Ana' } onto
  //    post.comments, then await post.save(). Log the post's comments.


  // 8. Try to create another user with ana@example.com.
  //    Catch the error and log: error.code === 11000 ? 'Duplicate email!' : error.message

} finally {
  await mongoose.disconnect();
  console.log('\n👋 Disconnected');
}
