import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projets = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      categories: z.array(
        z.enum(['print', 'web', 'photographie', 'playground', 'preferes']),
      ),
      contexte: z.enum(['Cours', 'Personnel', 'Entreprise']),
      description: z.string(),
      couverture: image(),
      couvertureCadrage: z.string().optional(),
      featured: z.boolean().default(false),
      ordre: z.number(),
      visuels: z
        .array(
          z.object({
            image: image(),
            pleinEcran: image(),
            legende: z.string(),
            cadrage: z.string().optional(),
          }),
        )
        .min(1),
    }),
});

export const collections = { projets };
