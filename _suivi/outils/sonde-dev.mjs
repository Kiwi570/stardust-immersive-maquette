/* Outil de travail : évalue une expression dans une page après chargement. */
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { demarrerServeur } from '../../_audit/serveur.mjs';
const racine = new URL('../..', import.meta.url).pathname;
const [chemin = '/', expr = 'document.title', taille = '1366x768', attente = '3800'] = process.argv.slice(2);
const srv = await demarrerServeur(racine);
const b = await chromium.launch();
const [w, h] = taille.split('x').map(Number);
const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
p.on('pageerror', (e) => console.log('pageerror', e.message));
p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log(m.type(), m.text()); });
await p.goto(srv.adresse + chemin); await p.waitForTimeout(+attente);
console.log(JSON.stringify(await p.evaluate(expr), null, 1));
await b.close(); await srv.fermer(); process.exit(0);
