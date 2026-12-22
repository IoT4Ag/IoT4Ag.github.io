import { getCollection, type CollectionEntry } from 'astro:content';

export type Lab = CollectionEntry<'labs'>;

export async function getLabs(): Promise<Lab[]> {
  const labs = await getCollection('labs');
  return labs.sort((a, b) => a.data.order - b.data.order);
}

export function labHref(lab: Lab): string {
  return `/labs/${lab.id}`;
}
