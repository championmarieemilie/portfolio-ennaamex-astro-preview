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

// Ordre Réalisations demandé par Ennaamex : ses préférés d'abord, puis les
// projets phares de l'audit, puis 3e année, 2e année, 1re année, Personnel.
// À ordre égal, les projets mis en avant passent devant, puis l'ordre existant.
const pharesAudit = ['saint-gervais-mont-blanc', 'ombruk-studio', 'epine-lyra', 'rega'];
const rangAnnee: Record<string, number> = { '3e année': 0, '2e année': 1, '1re année': 2 };

export function projetsParPreferences(projets: Projet[]): Projet[] {
  const rang = (projet: Projet) => {
    if (projet.data.categories.includes('preferes' as never)) return 0;
    if (pharesAudit.includes(projet.data.slug)) return 1;
    if (projet.data.annee) return 2 + (rangAnnee[projet.data.annee] ?? 3);
    return 5;
  };
  const rangPhare = (projet: Projet) => {
    if (rang(projet) !== 1) return 0;
    const index = pharesAudit.indexOf(projet.data.slug);
    return index === -1 ? pharesAudit.length : index;
  };
  return [...projets].sort((a, b) =>
    rang(a) - rang(b) ||
    rangPhare(a) - rangPhare(b) ||
    Number(b.data.featured) - Number(a.data.featured) ||
    a.data.ordre - b.data.ordre,
  );
}

export function categoriesLisible(projet: Projet): string {
  return projet.data.categories
    .filter((c) => c !== 'preferes')
    .map((c) => libellesCategories[c])
    .join(' · ');
}
