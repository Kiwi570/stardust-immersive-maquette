/* Stardust Immersive : effets propres au client. Le socle gère l'ouverture, les transitions, l'en-tête, le menu,
   les boucles, les mesures et la bibliothèque d'effets posée par attributs dans les pages.
   Effets propres (data-effet, liste dans _audit/config.json) : poussiere, methode, trajectoire, rassemblement,
   couvertures, anneau, capacites, horloges, suite, trainee, logos. */
import { demarrer, versObjet, quand, suivre, lacher } from './socle/index.js?v=1';
import { Poussiere, pointsImage } from './poussiere.js?v=1';
import { init as initTemoignages } from './modules/temoignages-en-pile.js?v=1';
import { init as initFormulaire } from './modules/formulaire-par-etapes.js?v=1';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordinateur = () => window.matchMedia('(min-width: 761px) and (min-height: 561px)').matches;

/* ——— Arrivée du premier écran (intro ou voile) ——— */
const ELEMENTS = 'main [data-anime="gsap"]:not(.titre-ouverture)';
function arrivee(tl, t0) {
  if (!gsap) return tl;
  if ($('.titre-ouverture')) {
    tl.set('.titre-ouverture', { opacity: 1 }, t0)
      .fromTo('.titre-ouverture .ligne', { yPercent: 150, y: 0 }, { yPercent: 0, y: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out' }, t0);
  }
  const els = $$(ELEMENTS).filter((e) => !e.closest('.titre-ouverture'));
  if (els.length) tl.fromTo(els, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power2.out' }, t0 + 0.2);
  /* Premier écran vivant après l'ouverture : l'image de l'accueil se resserre lentement (lancée à part, hors de la durée de l'intro). */
  const heroImg = $('.hero-media img');
  if (heroImg) tl.call(() => gsap.fromTo(heroImg, { scale: 1.09 }, { scale: 1, duration: 5, ease: 'power2.out' }), null, t0 + 0.1);
  const couv = $$('.couverture');
  if (couv.length) tl.fromTo(couv, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out' }, t0 + 0.15);
  return tl;
}
function etatFinal() {
  if (!gsap) return;
  gsap.set('.titre-ouverture', { opacity: 1 });
  gsap.set('.titre-ouverture .ligne', { yPercent: 0, y: 0 });
  gsap.set($$(ELEMENTS), { opacity: 1, y: 0 });
  gsap.set('.couverture', { opacity: 1, y: 0 });
  gsap.set('.hero-media img', { scale: 1 });
  $$('.ouverture-logo, .ouverture-nom, .ouverture-ligne').forEach((e) => { e.style.opacity = ''; });
}

/* ——— Intro : la poussière dessine le logo, qui glisse jusqu'à l'objet de la page ——— */
function jouer() {
  if (!gsap) return null;
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  const panneau = $('[data-ouverture]');
  const logo = panneau && $('.ouverture-logo', panneau);
  const cv = panneau && $('[data-poussiere-intro]', panneau);
  versObjet(tl, { a: 1.0, duree: 0.5, ouverture: 0.8 });
  if (cv && logo && logo.naturalWidth) {
    try {
      const p = new Poussiere(cv, { n: 420, theme: 'sombre', amplitude: 26, graine: 11, grains: 0.8 });
      p.vitesse = 10;
      p.forme('logo', {
        points: pointsImage(logo, p.n),
        boite: (rc) => { const r = logo.getBoundingClientRect(); return { x: r.left - rc.left, y: r.top - rc.top, w: r.width, h: r.height }; },
      });
      const e = { k: 0 };
      tl.to(e, { k: 1, duration: 0.75, ease: 'power2.inOut', onUpdate: () => { p.kCible = e.k; p.reveiller(); } }, 0.05)
        .to(cv, { opacity: 0, duration: 0.3, ease: 'none' }, 0.78);
    } catch (err) { console.warn('[poussiere] intro', err); }
  }
  tl.fromTo(logo, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.62)
    .fromTo('.ouverture-nom', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35 }, 0.4)
    .fromTo('.ouverture-ligne', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35 }, 0.52)
    .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.2 }, 0.95);
  arrivee(tl, 1.5);
  return tl;
}

/* ——— Poussière des pages ——— */
function poussiereHero() {
  const cv = $('[data-poussiere="hero"]'); if (!cv) return;
  const media = $('.hero-media');
  const p = new Poussiere(cv, { n: 230, theme: 'clair', amplitude: 18, graine: 5, centre: media });
  p.forme('grille', { boite: (r) => ({ x: r.width * 0.04, y: r.height * 0.08, w: r.width * 0.92, h: r.height * 0.84 }) });
  if (ST) ST.create({ trigger: cv.closest('section'), start: 'top top', end: 'bottom top', onUpdate: (s) => { p.kCible = Math.min(1, s.progress * 1.5); p.reveiller(); } });
  quand('pret', () => p.reveiller(1));
}

function methode() {
  const section = $('.methode'); if (!section) return;
  const cv = $('[data-poussiere="methode"]', section);
  const etapes = $$('.etape', section), num = $('[data-methode-num]', section);
  const p = new Poussiere(cv, { n: 300, theme: 'sombre', amplitude: 22, graine: 9 });
  const boite = (r) => { const s = Math.min(r.width, r.height) * 0.9; return { x: (r.width - s) / 2, y: (r.height - s) / 2, w: s, h: s }; };
  let courant = -1;
  const aller = (i) => {
    if (i === courant) return; courant = i;
    p.forme(etapes[i].dataset.forme || 'nuage', { boite });
    etapes.forEach((e, k) => e.classList.toggle('est-active', k === i));
    if (num) num.textContent = etapes[i].querySelector('.etape-num').textContent;
  };
  aller(0);
  if (!ST) return;
  /* Ordinateur : le cadre reste collé, l'étape courante se calcule sur la position (pas de onToggle seul). */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px) and (min-height: 561px)', () => {
    const st = ST.create({ trigger: $('.etapes', section), start: 'top 55%', end: 'bottom 55%',
      onEnter: () => { p.kCible = 1; }, onEnterBack: () => { p.kCible = 1; }, onLeaveBack: () => { p.kCible = 0.25; p.reveiller(); },
      onUpdate: (s) => { aller(Math.min(etapes.length - 1, Math.floor(s.progress * etapes.length))); p.reveiller(0.6); },
      onRefresh: (s) => { if (s.progress > 0) aller(Math.min(etapes.length - 1, Math.floor(s.progress * etapes.length))); } });
    return () => st.kill();
  });
  /* Téléphone : une seule fois, les cinq formes se succèdent quand la scène entre à l'écran. */
  mm.add('(max-width: 760px), (max-height: 560px)', () => {
    let fait = false, minuterie = 0;
    const st = ST.create({ trigger: cv, start: 'top 80%', end: 'bottom 20%', onUpdate: () => p.reveiller(0.5),
      onEnter: () => {
        p.kCible = 1; if (fait) return; fait = true;
        let i = 0; const suite = () => { aller(i); if (++i < etapes.length) minuterie = setTimeout(suite, 1300); }; suite();
      } });
    return () => { st.kill(); clearTimeout(minuterie); };
  });
}

function rassemblement() {
  $$('[data-poussiere="rassemblement"]').forEach((cv) => {
    const section = cv.closest('section'), btn = $('[data-cible-poussiere]', section);
    const p = new Poussiere(cv, { n: 200, theme: 'sombre', amplitude: 20, graine: 17 });
    p.forme('anneau', { boite: (rc) => {
      if (!btn) return { x: rc.width * 0.3, y: rc.height * 0.3, w: rc.width * 0.4, h: rc.height * 0.4 };
      const b = btn.getBoundingClientRect(), w = Math.max(b.width * 2.2, 260), h = Math.max(b.height * 3.4, 170);
      return { x: b.left - rc.left + b.width / 2 - w / 2, y: b.top - rc.top + b.height / 2 - h / 2, w, h };
    } });
    if (ST) ST.create({ trigger: section, start: 'top 85%', end: 'center 55%', onUpdate: (s) => { p.kCible = s.progress; p.reveiller(); } });
  });
}

function anneaux() {
  $$('[data-poussiere="anneau"]').forEach((cv, i) => {
    const grand = cv.classList.contains('about-canvas');
    const p = new Poussiere(cv, { n: grand ? 240 : 160, theme: cv.closest('.sombre') ? 'sombre' : 'clair', amplitude: 14, graine: 23 + i, tourne: true });
    p.forme(grand ? 'anneau' : 'pulsation', { boite: (r) => {
      if (!grand) { const s = Math.min(r.width, r.height) * 0.92; return { x: (r.width - s) / 2, y: (r.height - s) / 2, w: s, h: s }; }
      const w = Math.min(r.width * 0.94, 1180), h = r.height * 0.86; return { x: (r.width - w) / 2, y: r.height * 0.07, w, h };
    } });
    if (!ST) { p.kCible = 1; return; }
    ST.create({ trigger: cv, start: 'top 85%', end: 'bottom top', onEnter: () => { p.kCible = 1; }, onUpdate: () => p.reveiller(0.7) });
    if (grand) setTimeout(() => { p.kCible = 1; }, 400);
  });
}

function trainee() {
  const cv = $('[data-poussiere="trainee"]'); if (!cv) return;
  const media = $('.introuvable-media');
  const p = new Poussiere(cv, { n: 180, theme: 'clair', amplitude: 16, graine: 31 });
  p.forme('trainee', { boite: (r) => { const m = media ? media.getBoundingClientRect() : null; const x2 = m ? m.left - r.left + m.width * 0.5 : r.width * 0.7; return { x: r.width * 0.02, y: r.height * 0.1, w: Math.max(200, x2 - r.width * 0.02), h: r.height * 0.8 }; } });
  setTimeout(() => { p.kCible = 1; }, 600);
  if (ST) ST.create({ trigger: cv, start: 'top top', end: 'bottom top', onUpdate: () => p.reveiller(0.6) });
}

/* ——— Trajectoire de la fondatrice : la courbe se trace au défilement ——— */
function trajectoires() {
  if (!ST) return;
  $$('[data-effet="trajectoire"]').forEach((el) => {
    el.style.setProperty('--trace', '1');
    ST.create({ trigger: el, start: 'top 85%', end: 'top 40%', scrub: 0.6, onUpdate: (s) => el.style.setProperty('--trace', (1 - s.progress).toFixed(3)) });
  });
}

/* ——— Capacités humaines qui s'allument une à une (About) ——— */
function capacites() {
  const ul = $('[data-effet="capacites"]'); if (!ul || !ST) return;
  const li = $$('li', ul);
  const poser = (p) => li.forEach((l, i) => { const v = Math.max(0, Math.min(1, p * li.length * 1.1 - i)); l.style.setProperty('--allume', `${Math.round(58 + v * 42)}%`); l.classList.toggle('est-allume', v > 0.95); });
  poser(0);
  ST.create({ trigger: ul, start: 'top 80%', end: 'bottom 45%', onUpdate: (s) => poser(s.progress), onRefresh: (s) => poser(s.progress) });
}

/* ——— Couvertures de Work : le ruban glisse au défilement ——— */
function couvertures() {
  const piste = $('.couvertures-piste'); if (!piste || !ST) return;
  gsap.fromTo(piste, { x: 0 }, { x: () => -Math.max(0, piste.scrollWidth - window.innerWidth) * 0.6, ease: 'none',
    scrollTrigger: { trigger: '.work-tete', start: 'top top', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true } });
}

/* ——— Contact : trait du déroulé, horloges des deux bureaux ——— */
function suite() {
  const ol = $('[data-effet="suite"]'); if (!ol || !ST) return;
  const path = $('.suite-trait path', ol);
  gsap.fromTo(path, { strokeDasharray: 300, strokeDashoffset: 300 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: ol, start: 'top 80%', end: 'bottom 50%', scrub: 0.5 } });
  gsap.fromTo($$('.suite-num', ol), { scale: 0.6 }, { scale: 1, stagger: 0.2, ease: 'back.out(2)', scrollTrigger: { trigger: ol, start: 'top 80%', end: 'bottom 50%', scrub: 0.5 } });
}
function horloges() {
  const zone = $('[data-effet="horloges"]'); if (!zone) return;
  const villes = $$('.ville', zone).map((v) => ({ v, t: $('time', v), h: $('.aiguille-h', v), m: $('.aiguille-m', v), tz: $('time', v).dataset.fuseau }));
  const heure = (tz) => { const f = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()); return { h: +f.find((x) => x.type === 'hour').value, m: +f.find((x) => x.type === 'minute').value }; };
  let progres = 1;
  const poser = () => villes.forEach((x) => {
    const { h, m } = heure(x.tz);
    x.t.textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    x.t.setAttribute('datetime', `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    x.h.style.transform = `rotate(${((h % 12) * 30 + m * 0.5) * progres}deg)`;
    x.m.style.transform = `rotate(${m * 6 * progres}deg)`;
  });
  poser();
  setInterval(() => { if (!document.hidden) poser(); }, 20000);
  if (ST) ST.create({ trigger: zone, start: 'top 90%', end: 'top 45%', onUpdate: (s) => { progres = 0.2 + 0.8 * s.progress; poser(); }, onRefresh: (s) => { progres = s.progress > 0 ? 0.2 + 0.8 * s.progress : 0.2; poser(); } });
}

/* ——— Filtres de Work (gardés dans l'adresse) ——— */
function filtres() {
  const zone = $('[data-filtres]'); if (!zone) return;
  const liste = $('[data-filtres-liste]'), etat = $('[data-filtres-etat]');
  const boutons = $$('[data-filtre]', zone), items = $$('.projet', liste);
  const appliquer = (f, { annoncer = true, defiler = false } = {}) => {
    if (!boutons.some((b) => b.dataset.filtre === f)) f = 'tous';
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
    let n = 0;
    items.forEach((it) => {
      const ok = f === 'tous' || it.dataset.publics.split(' ').includes(f);
      if (ok) n++;
      if (ok && it.classList.contains('est-masque')) { it.classList.remove('est-masque'); it.classList.remove('entre'); void it.offsetWidth; it.classList.add('entre'); }
      else if (!ok) it.classList.add('est-masque');
    });
    if (annoncer && etat) etat.textContent = `${n} project${n > 1 ? 's' : ''}`;
    const u = new URL(location.href);
    if (f === 'tous') u.searchParams.delete('public'); else u.searchParams.set('public', f);
    history.replaceState(history.state, '', u);
    if (defiler) { const s = $('#projects'); if (s && s.getBoundingClientRect().top < 0) window.scrollTo({ top: window.scrollY + s.getBoundingClientRect().top - 90 }); }
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.filtre, { defiler: true })));
  $$('[data-filtre-lien]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); appliquer(a.dataset.filtreLien); $('#projects').scrollIntoView({ behavior: 'smooth' }); }));
  const initial = new URLSearchParams(location.search).get('public');
  if (initial) appliquer(initial, { annoncer: false });
}

/* ——— Visionneuse des documents ——— */
function visionneuse() {
  const d = $('[data-visionneuse]'); if (!d || typeof d.showModal !== 'function') return;
  const im = $('[data-visionneuse-image]', d);
  const fermer = () => { d.close(); };
  d.addEventListener('close', () => lacher(d));
  $$('[data-visionneuse-ouvrir]').forEach((b) => b.addEventListener('click', () => {
    im.src = b.dataset.visionneuseOuvrir; im.alt = b.dataset.visionneuseAlt || '';
    d.showModal(); suivre(d);
  }));
  $('[data-visionneuse-fermer]', d).addEventListener('click', fermer);
  d.addEventListener('click', (e) => { if (e.target === d) fermer(); });
}

/* ——— Copier l'e-mail ——— */
function copier() {
  $$('[data-copier]').forEach((b) => b.addEventListener('click', async () => {
    const texte = b.dataset.copier, lib = b.textContent;
    try { await navigator.clipboard.writeText(texte); } catch { const r = document.createRange(); const s = b.parentElement.querySelector('[data-email]'); if (s) { r.selectNodeContents(s); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); } }
    b.textContent = b.dataset.libelleCopie || 'Copied';
    setTimeout(() => { b.textContent = lib; }, 2000);
  }));
}

/* ——— Modules de la bibliothèque ——— */
function modules() {
  const tep = $('[data-module="temoignages-en-pile"]');
  if (tep) initTemoignages(tep, { textes: { precedent: 'Previous testimonial', suivant: 'Next testimonial' } });
  const fpe = $('[data-module="formulaire-par-etapes"]');
  if (fpe) {
    const params = new URLSearchParams(location.search);
    const projet = params.get('projet');
    if (projet) {
      const champ = $('[data-projet-champ]', fpe), sel = $('select[name="projet"]', fpe);
      if (champ && sel && [...sel.options].some((o) => o.value === projet)) { sel.value = projet; champ.hidden = false; }
    }
    const pub = params.get('public');
    if (pub) { const r = $(`input[name="public"][data-cle="${CSS.escape(pub)}"]`, fpe); if (r) r.checked = true; }
    initFormulaire(fpe, { messages: {
      obligatoire: 'This field is required.', choix: 'Choose an option to continue.', plusieurs: 'Choose at least {n} option(s).', case: 'Tick this box to continue.',
      email: 'Check the email address (e.g. name@company.com).', tel: 'Check the phone number.', url: 'Check the address (e.g. https://example.com).',
      court: 'Write at least {n} characters.', format: 'This format is not recognized.', nombre: 'Check the value.', erreurs: '{n} field(s) to correct.',
      etape: 'Step {n} of {total}', vide: 'Not specified' } });
    const go = $('[data-commencer]');
    if (go) go.addEventListener('click', (e) => { e.preventDefault(); const r = $('input[name="intention"]', fpe); fpe.scrollIntoView({ block: 'start' }); if (r) r.focus({ preventScroll: true }); });
    fpe.addEventListener('formulaire:envoye', () => { setTimeout(() => { const fin = $('.fpe__fin', fpe); if (fin && fin.getBoundingClientRect().top < 0) fin.scrollIntoView({ block: 'start' }); }, 80); });
  }
}

/* En-tête : une ombre discrète dès qu'on a quitté le haut de la page. */
function ombreEntete() {
  if (!ST) return;
  ST.create({ start: 40, end: 'max', onToggle: (s) => document.documentElement.classList.toggle('entete-defile', s.isActive) });
}

demarrer({
  preparer() {
    const etapes = [poussiereHero, methode, rassemblement, anneaux, trainee, trajectoires, capacites, couvertures, suite, horloges, filtres, visionneuse, copier, modules, ombreEntete];
    etapes.forEach((f) => { try { f(); } catch (err) { console.error('[site]', f.name, err); } });
  },
  jouer,
  etatFinal,
  arrivee() { if (gsap) arrivee(gsap.timeline(), 0.1); },
});
