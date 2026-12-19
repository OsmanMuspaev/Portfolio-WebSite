import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  build: {rollupOptions: {input: ['index.html', 'lab.html']}},
  plugins: [
    react(), tailwindcss(),
    {
      // Keep direct, offline use of index.html while bundling its scripts for hosting.
      name: 'portfolio-scripts',
      transformIndexHtml: {
        order: 'pre',
        handler: html => html.replaceAll('<script defer src="./', '<script type="module" src="./'),
      },
    },
  ],
});
