import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        community: resolve(__dirname, 'community.html'),
        news: resolve(__dirname, 'news.html'),
        shopping: resolve(__dirname, 'shopping.html'),
      },
      output: {
        // dist/community.html, dist/news.html, dist/shopping.html
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
});
