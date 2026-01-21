import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://auditel.com.pe',
  base: '/',
  output: 'static',
  build: {
    assets: 'assets'
  }
});