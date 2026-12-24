import { getEntry, type CollectionEntry } from 'astro:content';

export async function getPage(id: string): Promise<CollectionEntry<'pages'>> {
  const page = await getEntry('pages', id);
  if (!page) {
    throw new Error(`Missing editable page content: ${id}`);
  }
  return page;
}
