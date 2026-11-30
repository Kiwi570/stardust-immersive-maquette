/* Outil de travail : parcours rapides (menu, filtres, témoignages, formulaire) avec captures. */
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { demarrerServeur } from '../../_audit/serveur.mjs';
const racine = new URL('../..', import.meta.url).pathname;
const srv = await demarrerServeur(racine);
const b = await chromium.launch();
const log = (...a) => console.log(...a);
// Téléphone : menu
let ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
let p = await ctx.newPage(); await p.goto(srv.adresse + '/'); await p.waitForTimeout(3500);
await p.tap('[data-menu-bouton]'); await p.waitForTimeout(900); await p.screenshot({ path: '/tmp/ux/p-menu.png' });
await ctx.close();
// Ordinateur : témoignages, filtres, formulaire
ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); p = await ctx.newPage();
await p.goto(srv.adresse + '/'); await p.waitForTimeout(3500);
await p.evaluate(() => document.querySelector('#testimonials').scrollIntoView()); await p.waitForTimeout(1200);
await p.click('.tep__suiv'); await p.waitForTimeout(900); await p.screenshot({ path: '/tmp/ux/p-tep.png' });
await p.goto(srv.adresse + '/work'); await p.waitForTimeout(3500);
await p.evaluate(() => document.querySelector('#projects').scrollIntoView()); await p.waitForTimeout(800);
await p.click('[data-filtre="organisations"]'); await p.waitForTimeout(900); log('url filtre', p.url());
await p.screenshot({ path: '/tmp/ux/p-filtre.png' });
await p.goto(srv.adresse + '/contact?projet=leap'); await p.waitForTimeout(3500);
const t0 = Date.now();
await p.click('.fpe__carte >> nth=0'); await p.click('[data-suivant]'); await p.waitForTimeout(700);
await p.click('[data-suivant]'); await p.waitForTimeout(500); await p.screenshot({ path: '/tmp/ux/p-form-erreurs.png' });
await p.fill('#f-prenom', 'Jane'); await p.fill('#f-nom', 'Doe'); await p.fill('#f-email', 'jane@acme.com'); await p.fill('#f-tel', '+1 212 555 0100'); await p.fill('#f-societe', 'Acme'); await p.fill('#f-fonction', 'Head of L&D');
await p.click('[data-suivant]'); await p.waitForTimeout(700);
await p.fill('#f-message', 'We would like to design an onboarding program for 200 new hires.'); await p.click('[data-suivant]'); await p.waitForTimeout(800);
await p.screenshot({ path: '/tmp/ux/p-form-recap.png' });
await p.click('button[type=submit]'); await p.waitForTimeout(1200); await p.screenshot({ path: '/tmp/ux/p-form-fin.png' });
log('formulaire', (Date.now() - t0) / 1000, 's', 'champs requis', await p.evaluate(() => document.querySelectorAll('.fpe__form [required]').length));
await b.close(); await srv.fermer(); process.exit(0);
