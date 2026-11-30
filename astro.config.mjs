import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jcomi4.github.io',
  base: '/lab-site',
  vite: {
    plugins: [tailwindcss()],
  },
});