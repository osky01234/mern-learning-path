import mongoose from 'mongoose';
import { config } from './config.js';
import app from './app.js';

try {
  await mongoose.connect(config.mongodbUri);
  console.log(`✅ Connected to MongoDB ("${mongoose.connection.name}")`);

  app.listen(config.port, () => {
    console.log(`🚀 API running at http://localhost:${config.port}`);
  });
} catch (error) {
  console.error('❌ Failed to start the server:', error.message);
  process.exit(1);
}
