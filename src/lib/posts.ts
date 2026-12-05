import { getCollection } from 'astro:content';

export const author = 'Flaviu Tamas';
export const description = "Flaviu Tamas's personal website.";

export async function getPosts() {
  const entries = await getCollection('posts');
  const urls = new Map<string, string>();

  return entries.sort((a, b) => b.id.localeCompare(a.id)).map((entry) => {
    const match = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(entry.id);
    if (!match) throw new Error(`Expected YYYY-MM-DD-slug.md: ${entry.id}`);

    const [, day, slug] = match;
    const date = new Date(`${day}T00:00:00Z`);
    if (!Number.isFinite(+date) || date.toISOString().slice(0, 10) !== day) {
      throw new Error(`Invalid post date: ${entry.id}`);
    }

    const year = day.slice(0, 4);
    const url = `/${year}/${slug}`;
    const first = urls.get(url);
    if (first) throw new Error(`Duplicate post URL ${url}: ${first} and ${entry.id}`);
    urls.set(url, entry.id);

    return { entry, year, slug, date, url, ...entry.data };
  });
}

const dateFormat = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium', timeZone: 'UTC',
});

export function formatDate(date: Date) {
  return dateFormat.format(date);
}

export function tagId(tag: string) {
  return tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
