import mongoose from 'mongoose';

export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    throw new Error('MONGODB_URI is not set. Create a .env file (see .env.example).');
  }
  await mongoose.connect(uri);
  console.log(`✅ Connected to MongoDB database "${mongoose.connection.name}"`);
}
