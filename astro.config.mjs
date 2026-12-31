// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  site: 'https://kiyoponproductions.kiyopon.workers.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
