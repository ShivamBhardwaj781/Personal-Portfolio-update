import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(root, 'src') },
  },
  server: { port: 5173 },
  build: {
    target: 'es2022',
    // The three.js chunk (~920 kB, 240 kB gzipped) is lazy and only loads on large screens with WebGL.
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // three.js and its React renderer only load on large screens with WebGL, so keep them out of the entry chunk.
        manualChunks(id: string) {
          if (!id.includes('node_modules')) return undefined;
          if (/[\\/](three|@react-three)[\\/]/.test(id)) return 'vendor-three';
          if (/[\\/]gsap[\\/]/.test(id)) return 'vendor-gsap';
          if (/[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return 'vendor-react';
          if (/[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'vendor-motion';
          return undefined;
        },
      },
    },
  },
});
