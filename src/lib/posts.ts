import { getCollection } from 'astro:content';

export const author = 'Flaviu Tamas';
export const description = "Flaviu Tamas's personal website.";

export async function getPosts() {
  const entries = await getCollection('posts');
  return entries.sort((a, b) => a.id < b.id ? 1 : -1).map((entry) => {
    const year = entry.id.slice(0, 4);
    const slug = entry.id.slice(11);
    const date = new Date(`${entry.id.slice(0, 10)}T00:00:00Z`);
    return { entry, year, slug, date, url: `/${year}/${slug}`, ...entry.data };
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
