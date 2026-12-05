import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Deployed at the root of https://yashi-29.github.io, so base stays "/".
// If you deploy to a project page (e.g. /portfolio/), set base: '/portfolio/'.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    target: 'es2022',
    cssCodeSplit: false,
    assetsInlineLimit: 2048,
  },
});
