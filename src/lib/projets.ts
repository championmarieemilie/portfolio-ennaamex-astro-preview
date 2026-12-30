import { getCollection, type CollectionEntry } from 'astro:content';

export type Projet = CollectionEntry<'projets'>;

export const libellesCategories: Record<string, string> = {
  print: 'Print',
  web: 'Web',
  video: 'Vidéo',
  photographie: 'Photographie',
  playground: 'Playground',
  preferes: 'Préférés',
};

export async function tousLesProjets(): Promise<Projet[]> {
  const projets = await getCollection('projets');
  return projets.sort((a, b) => a.data.ordre - b.data.ordre);
}

export function categoriesLisible(projet: Projet): string {
  return projet.data.categories
    .filter((c) => c !== 'preferes')
    .map((c) => libellesCategories[c])
    .join(' · ');
}
