import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';
import { calculators } from '../calc/catalog';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const paths = ['/', '/tags', '/calc/', ...posts.map((post) => post.url), ...calculators.map(({ path }) => `/calc/${path}`)];
  return new Response(paths.map((path) => new URL(path, site).href).join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
