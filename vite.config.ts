import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base lets the built output in docs/ run from GitHub Pages
// and from a local file/static server without extra configuration.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    sourcemap: false,
  },
});
