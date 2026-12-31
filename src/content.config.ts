import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projets = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      categories: z.array(
        z.enum(['print', 'web', 'video', 'photographie', 'playground', 'preferes']),
      ),
      contexte: z.enum(['Cours', 'Personnel', 'Entreprise']),
      annee: z.string().optional(),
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
      etudeCas: z
        .object({
          accroche: z.string(),
          resultat: z.string(),
          probleme: z.string(),
          chemin: z.array(z.object({ titre: z.string(), texte: z.string() })).min(1),
          choix: z.string(),
          competence: z.string(),
          processus: z.array(
            z.object({ image: image(), pleinEcran: image(), legende: z.string() }),
          ),
        })
        .optional(),
    }),
});

export const collections = { projets };
