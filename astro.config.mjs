import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://flaviutamas.com',
  output: 'static',
  build: { format: 'preserve', inlineStylesheets: 'always' },
  vite: { build: { target: 'es2026', cssTarget: false } },
  integrations: [svelte()],
  markdown: {
    shikiConfig: {
      theme: 'dark-plus',
      langAlias: { patch: 'diff' },
    },
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { output: 'mathml' }]],
    }),
  },
});
