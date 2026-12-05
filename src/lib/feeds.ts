import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { render } from 'astro:content';
import { author, getPosts } from './posts';

function xml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

export async function feed(site: URL, format: 'atom' | 'rss') {
  const container = await AstroContainer.create();
  const posts = await getPosts();
  const items = await Promise.all(posts.map(async (post) => {
    const url = xml(new URL(post.url, site).href);
    const title = xml(post.title);
    const { Content } = await render(post.entry);
    const html = xml((await container.renderToString(Content)).replace(
      /\b(src|href)="(\/(?!\/)[^"]*)"/g, (_, key, path) => `${key}="${new URL(path, site)}"`,
    ));

    return format === 'atom'
      ? `<entry><title>${title}</title><link href="${url}"/><id>${url}</id><updated>${post.date.toISOString()}</updated><content type="html">${html}</content></entry>`
      : `<item><title>${title}</title><link>${url}</link><guid>${url}</guid><pubDate>${post.date.toUTCString()}</pubDate><description>${html}</description></item>`;
  }));

  const home = xml(site.origin);
  const latest = posts[0].date;
  const body = format === 'atom'
    ? `<feed xmlns="http://www.w3.org/2005/Atom"><title>${author}</title><link href="${home}/atom.xml" rel="self"/><link href="${home}/"/><id>${home}</id><updated>${latest.toISOString()}</updated><author><name>${author}</name><email>me@flaviutamas.com</email></author>${items.join('\n')}</feed>`
    : `<rss version="2.0"><channel><title>${author}</title><link>${home}/</link><description>${author}'s personal website</description><lastBuildDate>${latest.toUTCString()}</lastBuildDate>${items.join('\n')}</channel></rss>`;

  return new Response(`<?xml version="1.0" encoding="utf-8"?>\n${body}`, {
    headers: { 'Content-Type': `application/${format}+xml; charset=utf-8` },
  });
}
