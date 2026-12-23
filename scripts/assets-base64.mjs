// Les images WebP sont stockées en base64 texte dans assets-b64/ pour
// pouvoir être publiées via le connecteur GitHub, qui n'accepte que de
// l'UTF-8. Le workflow GitHub Actions les décode avant le build Astro.
// Usage : node scripts/assets-base64.mjs encode | decode
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const mode = process.argv[2];
const racine = process.cwd();
const dossiers = ['src/assets/images', 'src/assets/images-hd'];

async function fichiers(dir) {
  const entrees = await readdir(dir, { withFileTypes: true }).catch(() => []);
  return entrees.filter((e) => e.isFile()).map((e) => e.name).sort();
}

for (const dossier of dossiers) {
  const source = path.join(racine, dossier);
  const miroir = path.join(racine, 'assets-b64', dossier);
  if (mode === 'encode') {
    await mkdir(miroir, { recursive: true });
    for (const nom of await fichiers(source)) {
      if (!nom.endsWith('.webp')) continue;
      const contenu = await readFile(path.join(source, nom));
      const b64 = contenu.toString('base64').replace(/(.{100})/g, '$1\n');
      await writeFile(path.join(miroir, `${nom}.b64`), `${b64}\n`);
    }
  } else if (mode === 'decode') {
    await mkdir(source, { recursive: true });
    for (const nom of await fichiers(miroir)) {
      if (!nom.endsWith('.webp.b64')) continue;
      const texte = await readFile(path.join(miroir, nom), 'utf8');
      const contenu = Buffer.from(texte.replace(/\s/g, ''), 'base64');
      await writeFile(path.join(source, nom.replace(/\.b64$/, '')), contenu);
    }
  } else {
    console.error('Usage : node scripts/assets-base64.mjs encode|decode');
    process.exit(1);
  }
}
console.log(`Assets ${mode === 'encode' ? 'encodés' : 'décodés'} : OK`);
