// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// User GitHub Pages site + custom domain (apex canonical preference).
// Emit *.html paths to match existing URLs (/resume.html, /work/*.html).
export default defineConfig({
  site: 'https://utkarshdesai.dev',
  base: '/',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
