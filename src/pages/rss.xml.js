import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';
import { u } from '../lib/url';

export async function GET(context) {
  const notes = (await getCollection('notes', ({ data }) => !data.draft)).sort((a, b) =>
    b.data.date.localeCompare(a.data.date)
  );

  return rss({
    title: `${SITE.name} · 开发笔记`,
    description: SITE.description,
    site: new URL(u('/'), context.site),
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: new Date(`${note.data.date}T00:00:00Z`),
      description: note.data.summary,
      link: u(`/notes/${note.id}/`),
    })),
    customData: '<language>zh-CN</language>',
  });
}
