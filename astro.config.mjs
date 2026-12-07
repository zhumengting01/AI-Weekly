import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  cacheDir: './.astro/cache',
  output: 'static', // Explicitly specify static output (which is also the default)
  // Keep this value aligned with the production deployment URL. Astro uses it
  // for canonical URLs and the generated sitemap.
  site: 'https://ai-weeklys.vercel.app',
  // Enable built-in image optimization with specific settings
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: {
        // Use webp as preferred format for better compression and quality
        format: 'webp',
        // Higher quality setting (0-100)
        quality: 80,
        // Default sizes for responsive images
        sizes: [640, 960, 1280, 1600, 2000],
        // Process images into multiple sizes for responsiveness
        resizeOptions: {
          fit: 'cover',
          position: 'center'
        }
      }
    }
  },
  vite: {
    cacheDir: './.astro/vite-cache',
    // Using Tailwind CSS v4 with @tailwindcss/vite
    plugins: [tailwindcss()]
  },
  integrations: [
    mdx(),
    sitemap()
  ]
});
