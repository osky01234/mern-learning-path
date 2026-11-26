// Run from the 11-mongodb-and-mongoose folder:
//   node --env-file=.env exercises/01-connect/connect.js

import mongoose from 'mongoose';

// TODO 1: Read MONGODB_URI from process.env.
//         If it's missing, print a helpful message (e.g. "Did you create .env and use --env-file=.env?")
//         and stop with process.exit(1).

try {
  console.log('⏳ Connecting...');

  // TODO 2: Connect with mongoose.connect(...)

  // TODO 3: Print the database name (mongoose.connection.name) and host (mongoose.connection.host)

  // TODO 4: List the collection names:
  //   const collections = await mongoose.connection.db.listCollections().toArray();
  //   Print their names, or "(none yet)" if there are none.
} catch (error) {
  console.error('❌ Could not connect:', error.message);
  process.exitCode = 1;
} finally {
  // TODO 5: Disconnect and print "👋 Disconnected"
}
