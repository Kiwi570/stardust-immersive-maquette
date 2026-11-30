/* Poussière d'étoiles : moteur commun de l'idée « From stardust to structure ».
   Des grains aux couleurs du logo (bleus des croissants, or de la sphère) flottent, puis prennent une forme :
   nuage, ligne, figure, structure, pulsation, grille, anneau, logo, traînée.
   - Le dessin est piloté par le temps écoulé (même vitesse sur un appareil lent) et ne tourne qu'à l'écran (boucle du socle).
   - Le flottement s'éteint de lui-même quelques secondes après le dernier réveil (défilement, changement de forme) :
     rien ne bouge seul plus de 5 s, et plus rien n'est dessiné au repos. Exception voulue (option « vivant ») :
     la poussière du premier écran garde un flottement lent tant qu'elle est à l'écran (la boucle s'arrête hors écran).
   - Option « souris » : les grains s'écartent doucement autour du pointeur (souris seulement). L'écart se calcule sur la
     position de base du grain, pas sur sa position courante : aucune boucle de rétroaction, il se stabilise dès que la
     souris s'arrête.
   - Aucune lecture de mise en page pendant le défilement : la boîte de la forme est mesurée au redimensionnement. */
import { boucle } from './socle/index.js?v=2';

const PALETTES = {
  clair: ['#2F3FE0', '#4D7FE6', '#8CC4F8', '#1E3FB0', '#D9B26A', '#6FA6F2'],
  sombre: ['#8CC4F8', '#BFD9FA', '#5B8DEB', '#E2BC74', '#FFFFFF', '#AAB4FF'],
};
const TAU = Math.PI * 2;
const lisse = (x) => x * x * (3 - 2 * x);
const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

/* Pseudo-hasard reproductible : la même page dessine toujours la même poussière. */
function hasard(graine) { let s = graine >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

function sprite(couleur, r) {
  const c = document.createElement('canvas'); const t = Math.ceil(r * 4); c.width = c.height = t;
  const g = c.getContext('2d'); const m = t / 2;
  const d = g.createRadialGradient(m, m, 0, m, m, m);
  d.addColorStop(0, couleur); d.addColorStop(0.22, couleur); d.addColorStop(0.42, couleur + '55'); d.addColorStop(1, couleur + '00');
  g.fillStyle = d; g.fillRect(0, 0, t, t);
  return c;
}

/* Formes, en coordonnées normalisées dans une boîte (0..1). Chaque fonction renvoie n points [x, y, anneau]. */
const FORMES = {
  nuage(n, h) { return Array.from({ length: n }, () => { const a = h() * TAU, r = Math.sqrt(h()) * 0.46; return [0.5 + Math.cos(a) * r, 0.5 + Math.sin(a) * r * 0.82, 0]; }); },
  ligne(n, h) { return Array.from({ length: n }, (_, i) => { const x = i / (n - 1); return [x, 0.5 + 0.24 * Math.sin(x * TAU * 1.15 + 0.5) + (h() - 0.5) * 0.03, 0]; }); },
  figure(n, h) {
    const pts = [], sommets = (r, d = 0) => Array.from({ length: 6 }, (_, k) => [0.5 + Math.cos(k / 6 * TAU + d) * r, 0.5 + Math.sin(k / 6 * TAU + d) * r]);
    const ext = sommets(0.44, -Math.PI / 2), int = sommets(0.2, -Math.PI / 2);
    for (let i = 0; i < n; i++) {
      const poly = i % 4 === 3 ? int : ext; const t = h() * 6; const k = Math.floor(t), f = t - k;
      const a = poly[k % 6], b = poly[(k + 1) % 6];
      pts.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 0]);
    }
    return pts;
  },
  structure(n, h) {
    const cols = 6, rangs = 5, pts = [];
    for (let i = 0; i < n; i++) {
      const horiz = i % 2 === 0, t = h();
      if (horiz) { const r = Math.floor(h() * rangs); pts.push([0.04 + t * 0.92, 0.08 + r / (rangs - 1) * 0.84, 0]); }
      else { const c = Math.floor(h() * cols); pts.push([0.04 + c / (cols - 1) * 0.92, 0.08 + t * 0.84, 0]); }
    }
    return pts;
  },
  pulsation(n, h) {
    const rayons = [0.12, 0.27, 0.44], total = rayons.reduce((a, b) => a + b, 0);
    return Array.from({ length: n }, () => {
      let u = h() * total, k = 0; while (u > rayons[k] && k < 2) { u -= rayons[k]; k++; }
      const a = h() * TAU; return [0.5 + Math.cos(a) * rayons[k], 0.5 + Math.sin(a) * rayons[k], k + 1];
    });
  },
  grille(n, h, ratio = 1) {
    const cols = Math.max(4, Math.round(Math.sqrt(n * ratio))), rangs = Math.ceil(n / cols);
    return Array.from({ length: n }, (_, i) => [(i % cols + 0.5) / cols, (Math.floor(i / cols) + 0.5) / rangs, 0]);
  },
  anneau(n, h) { return Array.from({ length: n }, (_, i) => { const a = i / n * TAU + (h() - 0.5) * 0.05, e = 1 + (h() - 0.5) * 0.06; return [0.5 + Math.cos(a) * 0.46 * e, 0.5 + Math.sin(a) * 0.46 * e, 0]; }); },
  trainee(n, h) {
    return Array.from({ length: n }, (_, i) => {
      const t = Math.pow(i / n, 1.7); const x = 0.96 - t * 0.9, y = 0.62 - Math.sin(t * Math.PI * 0.9) * 0.34 + t * 0.1;
      const ec = 0.01 + t * 0.07; return [x + (h() - 0.5) * ec, y + (h() - 0.5) * ec, 0];
    });
  },
};

/* Points d'une image (logo) : pixels opaques tirés au hasard. */
export function pointsImage(img, n, graine = 7) {
  const w = 220, hgt = Math.round(220 * (img.naturalHeight || img.height) / (img.naturalWidth || img.width));
  const c = document.createElement('canvas'); c.width = w; c.height = hgt;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, w, hgt);
  const d = g.getImageData(0, 0, w, hgt).data, pleins = [];
  for (let y = 0; y < hgt; y += 2) for (let x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 140) pleins.push([x / w, y / hgt, d[(y * w + x) * 4] > d[(y * w + x) * 4 + 2] ? 1 : 0]);
  const h = hasard(graine);
  return Array.from({ length: n }, () => pleins[Math.floor(h() * pleins.length)] || [0.5, 0.5, 0]);
}

export class Poussiere {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {object} o  n, theme ('clair'|'sombre'), taille, amplitude (px), graine, centre (élément autour duquel la poussière se tient au repos)
   */
  constructor(canvas, o = {}) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d');
    const petit = window.innerWidth < 761;
    this.o = { n: 200, theme: 'clair', taille: 1, amplitude: 16, graine: 3, ...o };
    this.n = Math.round(this.o.n * (petit ? 0.6 : 1));
    this.dpr = Math.min(window.devicePixelRatio || 1, petit ? 1.5 : 1.75);
    this.k = 0; this.kCible = 0; this.vitesse = 5; this.activite = 1; this.t = 0; this.traits = 0;
    this.boite = { x: 0, y: 0, w: 1, h: 1 };
    const h = hasard(this.o.graine);
    const couleurs = PALETTES[this.o.theme] || PALETTES.clair;
    this.grains = Array.from({ length: this.n }, (_, i) => ({
      bx: h(), by: h(), ph: h() * TAU, v: 0.25 + h() * 0.6, c: i % couleurs.length, s: (0.55 + h() * h() * 1.6) * this.o.taille,
      x: null, y: null, tx: 0.5, ty: 0.5, an: 0, d: h(),
    }));
    this.sprites = couleurs.map((c) => sprite(c, 3 * this.dpr));
    this.forme('nuage');
    this.mesurer();
    new ResizeObserver(() => { this.mesurer(); this.reveiller(); }).observe(canvas);
    this.b = boucle(canvas, (dt, t) => this.dessiner(dt, t));
    if (this.o.souris && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const zone = canvas.closest('section') || canvas.parentElement;
      this.souris = null;
      zone.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = canvas.getBoundingClientRect();
        this.souris = { x: e.clientX - r.left, y: e.clientY - r.top };
      }, { passive: true });
      zone.addEventListener('pointerleave', () => { this.souris = null; }, { passive: true });
    }
  }

  /* Taille réelle du canvas et repos des grains (autour d'un élément s'il y en a un). */
  mesurer() {
    const r = this.canvas.getBoundingClientRect();
    this.W = Math.max(1, r.width); this.H = Math.max(1, r.height);
    this.canvas.width = Math.round(this.W * this.dpr); this.canvas.height = Math.round(this.H * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (this.o.centre) {
      const e = this.o.centre.getBoundingClientRect();
      this.zone = { x: (e.left + e.width / 2 - r.left) / this.W, y: (e.top + e.height / 2 - r.top) / this.H, rx: e.width / this.W, ry: e.height / this.H };
    }
    if (this.mesureBoite) this.boite = this.mesureBoite(r) || this.boite;
    this.premier = true;
  }

  /* Choisit la forme ; la boîte (en px dans le canvas) est donnée par une fonction mesurée au redimensionnement. */
  forme(nom, { points, boite } = {}) {
    this.nom = nom;
    if (boite) { this.mesureBoite = boite; if (this.W) this.boite = boite(this.canvas.getBoundingClientRect()) || this.boite; }
    const h = hasard(this.o.graine + nom.length * 31);
    const pts = points || (FORMES[nom] || FORMES.nuage)(this.n, h, this.boite.w / Math.max(1, this.boite.h));
    this.grains.forEach((g, i) => { const p = pts[i % pts.length]; g.tx = p[0]; g.ty = p[1]; g.an = p[2] || 0; });
    this.traits = 0;
    this.reveiller();
  }

  reveiller(niveau = 1) { this.activite = Math.max(this.activite, niveau); }

  repos(g, t) {
    let x, y;
    if (this.zone && this.o.centre) {
      const a = g.bx * TAU, r = 0.35 + g.by * 0.9;
      x = (this.zone.x + Math.cos(a) * r * this.zone.rx * 0.75) * this.W;
      y = (this.zone.y + Math.sin(a) * r * this.zone.ry * 0.62) * this.H;
    } else { x = g.bx * this.W; y = g.by * this.H; }
    const A = this.o.amplitude * (0.35 + 0.65 * this.activite);
    return [x + Math.sin(t * g.v + g.ph) * A, y + Math.cos(t * g.v * 0.8 + g.ph) * A];
  }

  dessiner(dt, t) {
    /* Au repos complet (forme atteinte, flottement éteint) : plus rien n'est dessiné. */
    const avant = this.k;
    this.k += (this.kCible - this.k) * (1 - Math.exp(-dt * this.vitesse));
    if (Math.abs(this.kCible - this.k) < 0.0005) this.k = this.kCible;
    const bouge = this.activite > 0.02 || Math.abs(this.k - avant) > 0.0002 || this.premier;
    this.activite *= Math.exp(-dt / 1.6);
    if (this.o.vivant) this.activite = Math.max(this.activite, this.o.vivant);
    if (!bouge) return;
    this.t += dt * (0.4 + this.activite);
    const ctx = this.ctx, B = this.boite, T = this.t;
    ctx.clearRect(0, 0, this.W, this.H);
    const lissage = 1 - Math.exp(-dt * (this.premier ? 1000 : 7));
    this.premier = false;
    /* Lignes discrètes de la forme atteinte (figure, structure) : la structure apparaît sous la poussière. */
    if ((this.nom === 'structure' || this.nom === 'figure' || this.nom === 'grille') && this.k > 0.6) this.lignes(ctx, B, (this.k - 0.6) / 0.4);
    for (const g of this.grains) {
      const [rx, ry] = this.repos(g, T);
      const kg = lisse(borne((this.k - g.d * 0.25) / 0.75));
      let tx = B.x + g.tx * B.w, ty = B.y + g.ty * B.h;
      if (g.an && this.nom === 'pulsation') { const p = 1 + Math.sin(T * 2.2 - g.an * 0.9) * 0.05 * (0.3 + this.activite); tx = B.x + B.w * (0.5 + (g.tx - 0.5) * p); ty = B.y + B.h * (0.5 + (g.ty - 0.5) * p); }
      if (this.nom === 'anneau' || this.o.tourne) { const a = T * 0.15, cx = B.x + B.w / 2, cy = B.y + B.h / 2, dx = tx - cx, dy = ty - cy; tx = cx + dx * Math.cos(a) - dy * Math.sin(a); ty = cy + dx * Math.sin(a) + dy * Math.cos(a); }
      const ox = Math.sin(T * g.v * 1.3 + g.ph) * 2.5 * this.activite * kg;
      let gx = rx + (tx - rx) * kg + ox, gy = ry + (ty - ry) * kg;
      if (this.souris) {
        const dx = gx - this.souris.x, dy = gy - this.souris.y, d = Math.hypot(dx, dy), R = 150;
        if (d < R && d > 0.01) { const f = (1 - d / R) * (1 - d / R) * 54; gx += (dx / d) * f; gy += (dy / d) * f; }
      }
      if (g.x === null) { g.x = gx; g.y = gy; }
      g.x += (gx - g.x) * lissage; g.y += (gy - g.y) * lissage;
      const r = (1.4 + g.s * 1.6) * (this.o.grains || 1);
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(T * 1.7 + g.ph) * 0.5 + 0.2;
      ctx.drawImage(this.sprites[g.c], g.x - r * 2, g.y - r * 2, r * 4, r * 4);
    }
    ctx.globalAlpha = 1;
  }

  lignes(ctx, B, a) {
    ctx.save(); ctx.globalAlpha = 0.22 * a; ctx.strokeStyle = this.o.theme === 'sombre' ? '#8CC4F8' : '#2F3FE0'; ctx.lineWidth = 1;
    ctx.beginPath();
    if (this.nom === 'structure') {
      for (let r = 0; r < 5; r++) { const y = B.y + (0.08 + r / 4 * 0.84) * B.h; ctx.moveTo(B.x + 0.04 * B.w, y); ctx.lineTo(B.x + 0.96 * B.w, y); }
      for (let c = 0; c < 6; c++) { const x = B.x + (0.04 + c / 5 * 0.92) * B.w; ctx.moveTo(x, B.y + 0.08 * B.h); ctx.lineTo(x, B.y + 0.92 * B.h); }
    } else if (this.nom === 'figure') {
      [0.44, 0.2].forEach((r) => { for (let k = 0; k <= 6; k++) { const an = k / 6 * TAU - Math.PI / 2, x = B.x + (0.5 + Math.cos(an) * r) * B.w, y = B.y + (0.5 + Math.sin(an) * r) * B.h; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } });
    }
    ctx.stroke(); ctx.restore();
  }
}
