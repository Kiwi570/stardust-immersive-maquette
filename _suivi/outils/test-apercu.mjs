import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage();
const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
await p.goto('http://127.0.0.1:8765/index.html'); await p.waitForTimeout(3500);
await p.click('a.vedette'); await p.waitForTimeout(3000);
console.log(p.url(), await p.title());
await p.screenshot({ path: '/tmp/apercu-test.png' });
console.log(errs.join('\n') || 'sans erreur'); await b.close();
