import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Code splitting: keep vendor deps in a separate chunk for better caching
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          // the contact API client (axios) is loaded only when the form is sent
        },
      },
    },
  },
  server: {
    port: 5173,
  },
});
