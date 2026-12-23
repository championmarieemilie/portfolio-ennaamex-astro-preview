// Migration ponctuelle depuis le site vanilla actuel.
// Lit ../site/data.js et les assets base64, écrit les images réelles
// dans src/assets et un fichier JSON par projet dans src/content/projets.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ici = dirname(fileURLToPath(import.meta.url));
const racine = join(ici, '..');
const site = join(racine, '..', 'site');

const contexte = { window: {} };
vm.runInNewContext(readFileSync(join(site, 'data.js'), 'utf8'), contexte);
const projets = contexte.window.PROJETS;

function extraire(fichier) {
  const texte = readFileSync(fichier, 'utf8');
  const trouves = new Map();
  let pos = 0;
  while (true) {
    const debut = texte.indexOf('data:image/', pos);
    if (debut === -1) break;
    const avant = texte.slice(Math.max(0, debut - 80), debut);
    const cle = avant.match(/([A-Za-z0-9_]+)["']?\s*:\s*["']$/);
    const finType = texte.indexOf(';base64,', debut);
    const type = texte.slice(debut + 11, finType);
    let fin = finType + 8;
    while (fin < texte.length && /[A-Za-z0-9+/=]/.test(texte[fin])) fin++;
    if (cle) {
      trouves.set(cle[1], { type, donnees: Buffer.from(texte.slice(finType + 8, fin), 'base64') });
    }
    pos = fin;
  }
  return trouves;
}

const standard = new Map();
const hd = new Map();
for (const nom of readdirSync(join(site, 'assets')).sort()) {
  if (!nom.startsWith('images') || !nom.endsWith('.js')) continue;
  const cible = nom.startsWith('images-hd-') ? hd : standard;
  for (const [cle, image] of extraire(join(site, 'assets', nom))) cible.set(cle, image);
}

mkdirSync(join(racine, 'src/assets/images'), { recursive: true });
mkdirSync(join(racine, 'src/assets/images-hd'), { recursive: true });
mkdirSync(join(racine, 'src/content/projets'), { recursive: true });

const extension = (type) => (type === 'jpeg' ? 'jpg' : type === 'svg+xml' ? 'svg' : type);
const chemins = new Map();
for (const [cle, image] of standard) {
  const nom = `${cle}.${extension(image.type)}`;
  writeFileSync(join(racine, 'src/assets/images', nom), image.donnees);
  chemins.set(cle, `../../assets/images/${nom}`);
}
const cheminsHd = new Map();
for (const [cle, image] of hd) {
  const nom = `${cle}.${extension(image.type)}`;
  writeFileSync(join(racine, 'src/assets/images-hd', nom), image.donnees);
  cheminsHd.set(cle, `../../assets/images-hd/${nom}`);
}

const phares = ['epine-lyra', 'saint-gervais-mont-blanc', 'mama-shelter', 'rega', 'ethereal', 'ombruk-studio'];
const cadrages = {
  ombrukCover: 'left center',
  ombrukUnivers: 'left center',
  ethereal6: 'right center',
  regaAccueil: 'center top',
};

projets.forEach((projet, index) => {
  const categories = [...projet.categories];
  if (projet.preferes && !categories.includes('preferes')) categories.push('preferes');
  const visuels = projet.visuels.map((visuel) => {
    if (!chemins.has(visuel.image)) throw new Error(`Image introuvable : ${visuel.image}`);
    return {
      image: chemins.get(visuel.image),
      pleinEcran: cheminsHd.get(visuel.image) ?? chemins.get(visuel.image),
      legende: visuel.legende,
      ...(cadrages[visuel.image] ? { cadrage: cadrages[visuel.image] } : {}),
    };
  });
  const contenu = {
    titre: projet.titre,
    slug: projet.slug,
    categories,
    contexte: projet.contexte,
    description: projet.description,
    couverture: visuels[0].image,
    ...(cadrages[projet.visuels[0].image] ? { couvertureCadrage: cadrages[projet.visuels[0].image] } : {}),
    featured: phares.includes(projet.slug),
    ordre: phares.includes(projet.slug) ? phares.indexOf(projet.slug) + 1 : 100 + index,
    visuels,
  };
  writeFileSync(
    join(racine, 'src/content/projets', `${projet.slug}.json`),
    JSON.stringify(contenu, null, 2) + '\n',
  );
});

console.log(`${projets.length} projets migrés, ${standard.size} images, ${hd.size} images HD.`);
