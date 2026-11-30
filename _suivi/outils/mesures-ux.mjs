/* Outil de travail : mesures UX (sections, appels à l'action, mentions IA, tailles de texte, alternance clair/sombre). */
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { demarrerServeur } from '../../_audit/serveur.mjs';
const racine = new URL('../..', import.meta.url).pathname;
const srv = await demarrerServeur(racine);
const b = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  for (const page of ['/', '/work', '/work/leap', '/about', '/contact']) {
    await p.goto(srv.adresse + page); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => {
      const main = document.querySelector('main');
      const secs = [...main.children].filter((s) => s.offsetHeight > 40).map((s) => {
        const bg = getComputedStyle(s).backgroundColor; const m = bg.match(/\d+/g) || [255, 255, 255];
        const lum = (+m[0] + +m[1] + +m[2]) / 3; const alpha = m[3] !== undefined ? +m[3] : 1;
        return `${(s.id || s.className.split(' ')[0] || s.tagName).slice(0, 18)}:${alpha < .1 ? 'C' : lum < 90 ? 'S' : 'C'}:${(s.offsetHeight / innerHeight).toFixed(1)}`;
      });
      const ctas = [...main.querySelectorAll('a.bouton, button.bouton, a[href*="contact"]')].filter((a) => a.offsetParent).length;
      const ia = [...document.querySelectorAll('.mention-ia, [class*="mention-ia"]')].filter((a) => a.offsetParent).length;
      const tailles = {};
      for (const el of main.querySelectorAll('p, li, span, a, h3, small, figcaption')) {
        if (!el.offsetParent || !el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
        const f = Math.round(parseFloat(getComputedStyle(el).fontSize)); tailles[f] = (tailles[f] || 0) + 1;
      }
      return { ecrans: (document.documentElement.scrollHeight / innerHeight).toFixed(1), secs: secs.join('  '), ctas, ia, tailles: JSON.stringify(tailles) };
    });
    console.log(`${w} ${page} écrans=${r.ecrans} ctas=${r.ctas} ia=${r.ia}\n   ${r.secs}\n   tailles ${r.tailles}`);
  }
  await ctx.close();
}
await b.close(); await srv.fermer(); process.exit(0);
