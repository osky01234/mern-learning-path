// Starts your server so you can visit it in the browser:
//   node 09-node-and-npm/exercises/03-http-server/start.js

import { createServer } from './server.js';

const PORT = process.env.PORT ?? 3000;

createServer().listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log('Press Ctrl + C to stop it.');
});
