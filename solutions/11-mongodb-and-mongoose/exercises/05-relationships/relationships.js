import mongoose from 'mongoose';
import { User, Post } from './models.js';

await mongoose.connect(process.env.MONGODB_URI);
console.log('✅ Connected\n');

try {
  // 1
  await Promise.all([User.deleteMany({}), Post.deleteMany({})]);
  await User.init(); // make sure the unique index on email exists

  // 2
  const [ana, ben] = await User.create([
    { name: 'Ana', email: 'ana@example.com' },
    { name: 'Ben', email: 'ben@example.com' },
  ]);
  console.log('2. Created users:', ana.name, ben.name);

  // 3
  await Post.create([
    { title: 'My first week learning to code', body: 'It was hard but fun.', author: ana._id },
    { title: 'Why I love CSS Grid', body: 'Two dimensions!', author: ana._id },
    { title: 'Async/await finally clicked', body: 'Promises make sense now.', author: ben._id },
  ]);
  console.log('3. Created 3 posts');

  // 4
  const raw = await Post.find();
  console.log('4. Without populate:');
  raw.forEach((post) => console.log(`   ${post.title} → author: ${post.author}`));

  // 5
  const populated = await Post.find().populate('author', 'name');
  console.log('5. With populate:');
  populated.forEach((post) => console.log(`   ${post.title} by ${post.author.name}`));

  // 6
  const anasPosts = await Post.find({ author: ana._id });
  console.log("6. Ana's posts:", anasPosts.map((p) => p.title));

  // 7
  const bensPost = await Post.findOne({ author: ben._id });
  bensPost.comments.push({ text: 'Great post!', authorName: 'Ana' });
  await bensPost.save();
  console.log('7. Comments on Ben\'s post:', bensPost.comments.map((c) => `${c.authorName}: ${c.text}`));

  // 8
  try {
    await User.create({ name: 'Ana Again', email: 'ANA@example.com' }); // lowercase makes it a duplicate
  } catch (error) {
    console.log('8.', error.code === 11000 ? 'Duplicate email!' : error.message);
  }
} finally {
  await mongoose.disconnect();
  console.log('\n👋 Disconnected');
}
