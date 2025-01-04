import { defineConfig } from 'astro/config';
import path from 'path';
import react from '@astrojs/react'

export default defineConfig({
 integrations: [
  react()
 ],
 vite: {
  resolve: {
   alias: {
    '@components': path.resolve('./src/components'),
    '@layouts': path.resolve('./src/layouts')
   }
  }
 }
});