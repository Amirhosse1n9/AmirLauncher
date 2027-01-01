import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

// base './' → relative asset URLs, so the built site works from any sub-path
// (GitHub Pages project sites, plain static hosting, a folder on a server).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {outDir: 'dist'},
});
