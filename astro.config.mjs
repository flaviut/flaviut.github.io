import { execFileSync } from 'node:child_process';
import { globSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';

const imageExt = /\.(jpe?g|png)$/;

function postImages() {
  return function usePreviews(node) {
    const src = node.properties?.src;
    if (node.tagName === 'img' && typeof src === 'string' && src.startsWith('/assets/images/')) {
      const path = src.split(/[?#]/, 1)[0];
      node.properties.src = path.replace(imageExt, '.min.$1') + src.slice(path.length);
    }
    for (const child of node.children ?? []) usePreviews(child);
  };
}

function legacyFootnotes() {
  return function addIds(node) {
    // Published Jekyll footnotes used #fn:1 and #fnref:1.
    const match = /^user-content-(fn|fnref)-(\d+)$/.exec(node.properties?.id);
    if (match) {
      const [, kind, index] = match;
      node.children.unshift({ type: 'element', tagName: 'span', properties: { id: `${kind}:${index}` }, children: [] });
    }
    for (const child of node.children ?? []) addIds(child);
  };
}

function imagePreviews() {
  return {
    name: 'image-previews',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use('/assets/images', (req, _, next) => {
          // Serve originals in dev without generating previews in the checkout.
          const path = req.url.split('?', 1)[0];
          req.url = path.replace(/\.min\.(jpe?g|png)$/, '.$1') + req.url.slice(path.length);
          next();
        });
      },
      'astro:build:done': ({ dir }) => {
        const images = fileURLToPath(new URL('assets/images/', dir));
        for (const source of globSync('**/*.{jpeg,jpg,png}', { cwd: images, exclude: ['**/*.min.*'] })) {
          const preview = source.replace(imageExt, '.min.$1');
          execFileSync('magick', [join(images, source), '-resize', '570x>', '-quality', '85', '-strip', join(images, preview)]);
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://flaviutamas.com',
  output: 'static',
  build: { format: 'preserve', inlineStylesheets: 'always' },
  vite: { build: { target: 'es2026', cssTarget: false } },
  integrations: [svelte(), imagePreviews()],
  markdown: {
    shikiConfig: {
      theme: 'dark-plus',
      langAlias: { patch: 'diff' },
    },
    processor: unified({
      remarkPlugins: [remarkMath],
      // Parse raw <figure> markup as well as Markdown images before rewriting URLs.
      rehypePlugins: [rehypeRaw, [rehypeKatex, { output: 'mathml' }], postImages, legacyFootnotes],
    }),
  },
});
