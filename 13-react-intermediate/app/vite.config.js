import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Exercise 06: any request to /api/... is forwarded to your Express API on port 3000.
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});
