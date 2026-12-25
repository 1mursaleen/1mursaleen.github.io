// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import abbr from './src/integrations/abbr';

export default defineConfig({
  site: 'https://1mursaleen.github.io',
  trailingSlash: 'always',
  // Sources used to be its own page; old links land on the section.
  redirects: { '/sources/': '/services/#sources' },
  integrations: [mdx(), sitemap({ filter: (page) => !['/ai/', '/demo/'].includes(new URL(page).pathname) }), abbr()],
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Archivo',
      cssVariable: '--font-display',
      weights: ['400 900'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Arial Narrow', 'Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-sans',
      weights: [400],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'JetBrains Mono',
      cssVariable: '--font-mono',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['SFMono-Regular', 'Menlo', 'monospace'],
    },
  ],
});
