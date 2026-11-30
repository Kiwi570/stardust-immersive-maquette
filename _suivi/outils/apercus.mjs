/* Aperçus flous (24 px, base64) des images d'ouverture : posés en fond de leur figure, ils évitent la case vide
   le temps du décodage (leçon matchyourtrip). Écrit donnees/apercus.json. Lancer après produire.mjs. */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const sharp = createRequire(import.meta.url)('sharp');
const racine = new URL('../..', import.meta.url).pathname;
const projets = JSON.parse(readFileSync(racine + 'donnees/projets.json', 'utf8'));
const noms = ['grok/accueil-ouverture', 'grok/contact-studio', 'grok/page-404', 'leap-ocean', 'tiny-ecrans-2', 'gi-salle', ...projets.map((p) => p.couverture)];
const sortie = {};
for (const n of [...new Set(noms)]) {
  const f = [640, 960, 1280].map((w) => `${racine}assets/images/${n}-${w}.webp`).find(existsSync);
  if (!f) { console.log('absente', n); continue; }
  const b = await sharp(f).resize(24).blur(1).jpeg({ quality: 50 }).toBuffer();
  sortie[n] = 'data:image/jpeg;base64,' + b.toString('base64');
}
writeFileSync(racine + 'donnees/apercus.json', JSON.stringify(sortie, null, 1));
console.log(Object.keys(sortie).length, 'aperçus');
