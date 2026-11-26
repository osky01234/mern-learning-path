import app from './app.js';
import { connectDB } from './db.js';

const PORT = process.env.PORT ?? 3000;

try {
  await connectDB(); // connect FIRST, so we never accept requests we can't serve
  app.listen(PORT, () => {
    console.log(`📚 Bookshelf API running at http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('❌ Failed to start:', error.message);
  process.exit(1);
}
