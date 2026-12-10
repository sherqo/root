import rss from '@astrojs/rss';
import { getCollection, type CollectionEntry } from 'astro:content';
import type { APIContext } from 'astro';

const journals = (await getCollection('journal'))
  .filter(journal => !journal.data.hidden)
  .sort((a, b) => (b.data.date?.getTime() ?? -Infinity) - (a.data.date?.getTime() ?? -Infinity));

export async function GET(context: APIContext) {
  return rss({
    title: 'Sharqawy Wael (Sherqo) - sharqawycs',
    description: 'Personal site and technical journal by Sharqawy Wael.',
    site: context.site ?? 'https://www.sherqo.me',
    items: journals.map((journal: CollectionEntry<'journal'>) => ({
      title: journal.data.title,
      description: journal.data.description,
      pubDate: journal.data.date,
      link: `/journal/${journal.id}/`,
    })),
  });
}
