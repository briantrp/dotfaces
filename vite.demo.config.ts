import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds the playground and landing page for GitHub Pages (served from /dotfaces/).
export default defineConfig({
  base: '/dotfaces/',
  plugins: [react()],
  build: { outDir: 'demo-dist', emptyOutDir: true },
});
