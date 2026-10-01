// @ts-check
import { defineConfig } from 'astro/config';

// Output statis murni: bisa di-deploy ke Vercel/Netlify/Cloudflare Pages tanpa adapter.
export default defineConfig({
  trailingSlash: 'ignore',
  // Pakai aturan whitespace HTML biasa (default v7 'jsx' suka "nempelin" teks antar elemen inline).
  compressHTML: true,
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
