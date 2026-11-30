/* Outil de travail (pas l'audit) : captures rapides d'une page à plusieurs tailles, erreurs de console. */
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { demarrerServeur } from '../../_audit/serveur.mjs';
const racine = new URL('../..', import.meta.url).pathname;
const [chemin = '/', tailles = '1366x768,390x844', sortie = '/tmp/cap', mode = 'plein'] = process.argv.slice(2);
const srv = await demarrerServeur(racine);
const b = await chromium.launch();
for (const t of tailles.split(',')) {
  const [w, h] = t.split('x').map(Number);
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 800, isMobile: w < 800 });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ' ' + m.text()); });
  p.on('response', (r) => { if (r.status() >= 400) errs.push('HTTP ' + r.status() + ' ' + r.url()); });
  await p.goto(`${srv.adresse}${chemin}`, { waitUntil: 'load' });
  await p.waitForTimeout(3800);
  if (mode === 'plein') {
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += Math.round(h * 0.8)) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(120); }
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(800);
    await p.screenshot({ path: `${sortie}-${t}-plein.png`, fullPage: true });
  }
  await p.screenshot({ path: `${sortie}-${t}.png` });
  console.log(t, errs.length ? errs.join('\n  ') : 'sans erreur');
  await ctx.close();
}
await b.close(); await srv.fermer(); process.exit(0);
