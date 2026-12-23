# Portfolio Ennaamex, version Astro

Version Astro du portfolio de Marie-Emilie Champion, Ennaamex.
Elle reprend l’accueil de l’ancien site : dossiers à gauche, salamandre au
centre, présentation à droite. Elle ne remplace pas le site en ligne avant
validation visuelle.

## Lancer en local

Prérequis : Node 24 et npm.

```bash
npm install
npm run assets:decode
npm run dev
```

Les images WebP sont stockées en texte base64 dans `assets-b64/` pour la
publication GitHub ; `assets:decode` les recrée dans `src/assets/`. Après
avoir ajouté ou remplacé une image, lance `npm run assets:encode` avant de
publier.

Astro affiche une adresse locale, en général `http://localhost:4321/`.
Ouvre-la dans ton navigateur pour voir le site et tes modifications en direct.

Pour vérifier la version finale statique :

```bash
npm run build
npm run preview
```

Le site généré se trouve dans `dist/`.

## Modifier un projet

Chaque projet est un fichier JSON dans `src/content/projets/`, par exemple
`src/content/projets/rega.json`.

Tu peux modifier :

- `titre` : nom affiché du projet ;
- `categories` : `print`, `web`, `photographie`, `playground`, `preferes` ;
- `contexte` : `Cours`, `Personnel` ou `Entreprise` ;
- `description` : texte de la page projet ;
- `featured` : champ gardé dans les données, sans section dédiée sur l’accueil ;
- `ordre` : ordre d’affichage, les petits nombres d’abord ;
- `visuels` : images et légendes de la galerie, dans l’ordre voulu.

La première image de `visuels` sert aussi de couverture si `couverture`
pointe vers la même image. Les cartes et la galerie utilisent un cadre
portrait 3/4 plein. Au clic, la visionneuse affiche l’image entière.

## Ajouter un projet

1. Mets tes images dans `src/assets/images/`, et si tu as une version plus
   grande pour le plein écran, dans `src/assets/images-hd/`.
2. Copie un fichier JSON existant dans `src/content/projets/`.
3. Renomme-le avec un slug sans accents ni espaces, par exemple
   `mon-projet.json`, et mets le même slug dans le champ `slug`.
4. Remplace titre, catégories, contexte, description et visuels.
5. Lance `npm run build` pour vérifier qu’il n’y a pas d’erreur.

Astro optimise les images au build. Garde des sources propres et assez
grandes, sans les surcompresser avant.

## Modifier les textes des pages

- Accueil : `src/pages/index.astro`
- Archive projets : `src/pages/projets/index.astro`
- Page projet type : `src/pages/projets/[slug].astro`
- À propos : `src/pages/a-propos.astro`
- Contact : `src/pages/contact.astro`
- Mentions légales : `src/pages/mentions-legales.astro`
- Design et couleurs : `src/styles/global.css`

## Contact et CV, à brancher avant publication

Dans `src/pages/contact.astro`, deux constantes sont prévues en haut du fichier :

- `emailPublic` : ton adresse e-mail publique validée ;
- `lienCv` : chemin du CV à jour, par exemple `/cv-ennaamex.pdf` après avoir
  placé le PDF dans `public/`.

Tant qu’elles sont vides, la page le dit simplement et aucun ancien e-mail
ni ancien CV n’est publié.

## Déployer l’aperçu séparé

Aperçu publié à part, sans remplacer le site actuel :

- dépôt : `championmarieemilie/portfolio-ennaamex-astro-preview` ;
- adresse : https://championmarieemilie.github.io/portfolio-ennaamex-astro-preview/ ;
- chaque envoi sur la branche `main` relance le workflow
  `.github/workflows/deploy-pages.yml`, qui décode les images, construit
  Astro avec `site` et `base` adaptés au sous-chemin, puis déploie sur
  GitHub Pages.

Activation unique dans GitHub : dépôt d’aperçu → **Settings** → **Pages** →
**Build and deployment** → **Source : GitHub Actions**.

Ne remplace le site en ligne actuel qu’après validation visuelle bureau et
mobile, CV à jour, e-mail public confirmé et mentions légales complétées
avec l’hébergeur choisi.

## Migration depuis l’ancien site

Le script `scripts/migrer-depuis-site-actuel.mjs` a servi à migrer les
15 projets et les visuels base64 du site vanilla vers Astro :

```bash
npm run migrer
```

À ne relancer que si tu veux repartir des données de l’ancien site, car il
réécrit les JSON de projets et les images extraites.
