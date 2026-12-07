// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Change this to the real domain once it is connected in Vercel
  site: 'https://fattofit.example.com',
  vite: { plugins: [tailwindcss()] },
});
