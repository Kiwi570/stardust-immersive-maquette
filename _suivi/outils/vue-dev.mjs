/* Outil de travail : capture de l'écran après défilement jusqu'à un sélecteur (décalage en px). */
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { demarrerServeur } from '../../_audit/serveur.mjs';
const racine = new URL('../..', import.meta.url).pathname;
const [chemin, sel, decalages = '0', taille = '1366x768', sortie = '/tmp/vue'] = process.argv.slice(2);
const srv = await demarrerServeur(racine);
const b = await chromium.launch();
const [w, h] = taille.split('x').map(Number);
const p = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 800, isMobile: w < 800 })).newPage();
p.on('pageerror', (e) => console.log('pageerror', e.message));
await p.goto(srv.adresse + chemin); await p.waitForTimeout(3500);
for (const [i, d] of decalages.split(',').entries()) {
  await p.evaluate(([s, d]) => { const e = document.querySelector(s); const y = e.getBoundingClientRect().top + scrollY + Number(d); const pas = (y - scrollY) / 12; let k = 0; return new Promise((ok) => { const f = () => { window.scrollBy(0, pas); if (++k < 12) requestAnimationFrame(f); else ok(); }; f(); }); }, [sel, d]);
  await p.waitForTimeout(1600);
  await p.screenshot({ path: `${sortie}-${i}.png` });
}
await b.close(); await srv.fermer(); process.exit(0);
