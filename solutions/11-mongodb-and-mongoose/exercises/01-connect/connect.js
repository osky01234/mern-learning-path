import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('❌ MONGODB_URI is not set.');
  console.error('   Did you create 11-mongodb-and-mongoose/.env and run with --env-file=.env?');
  process.exit(1);
}

try {
  console.log('⏳ Connecting...');
  await mongoose.connect(uri);

  console.log(`✅ Connected to database "${mongoose.connection.name}" on ${mongoose.connection.host}`);

  const collections = await mongoose.connection.db.listCollections().toArray();
  const names = collections.map((c) => c.name);
  console.log(`📂 Collections: ${names.length ? names.join(', ') : '(none yet)'}`);
} catch (error) {
  console.error('❌ Could not connect:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
  console.log('👋 Disconnected');
}
