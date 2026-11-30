/* Gabarit commun : head, en-tête, menu, pied de page, barre fixe du téléphone, voile, panneau de l'intro, visionneuse.
   Les conventions data-* sont celles que lisent le socle JavaScript et l'audit (voir le README du socle). */
import { html, brut } from '../../outils/gabarit.mjs';

const navigation = (c) => c.site.navigation.filter((cle) => c.pages[cle] && (c.pages[cle].langues || c.langues).includes(c.l));
const estCas = (c) => c.page.cle.startsWith('cas-');

function tete(c) {
  const p = c.page, cle = p.cle;
  const titre = c.s(`pages.${cle}.titre`), description = c.s(`pages.${cle}.description`);
  const ici = c.abs(c.url(cle));
  const imagePartage = c.abs(`/assets/partage/${p.partage === false ? 'accueil' : cle}-${c.l}.jpg`);
  const structure = c.donnees.structure ? JSON.stringify(c.donnees.structure).replace(/</g, '\\u003c') : '';
  return html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${ici}">
<style>${brut(c.critique.css)}</style>
<script>${brut(c.critique.js)}</script>
${(c.site.polices || []).map((f) => html`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>\n`)}<link rel="stylesheet" href="${c.asset('css/socle.css')}">
<link rel="stylesheet" href="${c.asset('css/modules.css')}">
<link rel="stylesheet" href="${c.asset('css/site.css')}">
<link rel="modulepreload" href="${c.asset('js/site.js')}">
<link rel="modulepreload" href="${c.asset('js/socle/index.js')}">
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/SplitText.min.js" defer></script>
<script type="module" src="${c.asset('js/site.js')}"></script>
<meta name="theme-color" content="${c.site.couleurs.theme || c.site.couleurs.fond}">
<link rel="icon" href="/assets/images/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.site.nom}">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ici}">
<meta property="og:image" content="${imagePartage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${c.s(`pages.${p.partage === false ? 'accueil' : cle}.partageAlt`)}">
<meta name="twitter:card" content="summary_large_image">
${structure ? html`<script type="application/ld+json">${brut(structure)}</script>` : ''}
</head>`;
}

function entete(c) {
  const cle = c.page.cle;
  const courant = (k) => (k === cle || (k === 'work' && estCas(c)));
  const lienNav = (k, o = {}) => html`<a href="${c.url(k, o.ancre || '')}" data-libelle="${c.libelle(k)}"${courant(k) && !o.ancre ? brut(' aria-current="page"') : ''}>${o.texte || c.libelle(k)}</a>`;
  return html`<header data-entete>
  <div class="entete-rangee">
    <a class="entete-logo" href="${c.url('accueil')}" data-libelle="${c.libelle('accueil')}" aria-label="${c.s('commun.logoAlt')}"${cle === 'accueil' ? brut(' aria-current="page"') : ''}>
      <img src="/assets/images/logo-fonce.png" alt="" width="160" height="48">
    </a>
    <nav data-nav aria-label="${c.s('commun.navigation')}">
      <ul>
        <li>${lienNav('accueil', { ancre: 'what-we-do', texte: c.t('accueil.offre.surtitre') })}</li>
        <li>${lienNav('work')}</li>
        <li>${lienNav('about')}</li>
      </ul>
    </nav>
    <div class="entete-actions">
      <a class="bouton" href="${c.url('contact')}" data-libelle="${c.libelle('contact')}"${cle === 'contact' ? brut(' aria-current="page"') : ''} data-survol="magnetique">${c.t('commun.actionEntete')}</a>
      <button type="button" data-menu-bouton aria-controls="menu" aria-expanded="false" data-libelle-ouvrir="${c.s('commun.menu')}" data-libelle-fermer="${c.s('commun.fermer')}"><span data-libelle-bouton>${c.t('commun.menu')}</span></button>
      <a class="menu-sansjs" href="#menu" data-menu-lien>${c.t('commun.menu')}</a>
    </div>
  </div>
</header>
<script>/* Avant le premier affichage : rangées de la navigation (même règle que ajusterNav dans assets/js/socle/entete.js)
   et hauteur réelle de l'en-tête, pour que rien ne saute quand le JavaScript du site prend la main. */
(function () {
  var h = document.documentElement, u = document.querySelector('[data-nav] ul'), e = document.querySelector('[data-entete]');
  if (u) {
    var deborde = function () { return u.scrollWidth > u.clientWidth + 1; }, c = deborde();
    if (c && window.matchMedia('(min-width: 900px)').matches) {
      h.classList.add('nav-deux-rangees'); c = deborde();
      if (c) { h.classList.add('nav-deux-lignes'); var a = u.querySelector('a'); c = !a || u.getBoundingClientRect().height > a.getBoundingClientRect().height * 2.5; }
      if (c) h.classList.remove('nav-deux-rangees', 'nav-deux-lignes');
    }
    if (c) h.classList.add('nav-compacte');
  }
  if (e) h.style.setProperty('--entete-h', Math.round(e.getBoundingClientRect().height) + 'px');
})();</script>
<span id="menu-ferme" aria-hidden="true"></span>
<div id="menu" data-menu role="dialog" aria-modal="true" aria-label="${c.s('commun.menu')}">
  <p class="menu-sansjs-fermer"><a href="#menu-ferme">${c.t('commun.fermer')}</a></p>
  <ul>${navigation(c).map((k, i) => html`<li style="--i:${i}">${c.lien(k, { classe: 'menu-lien' })}</li>`)}</ul>
  <p class="menu-pied"><span class="menu-villes">${c.t('commun.villes')}</span><span class="email-texte">${c.site.contact.email}</span></p>
</div>`;
}

function pied(c) {
  const ct = c.site.contact;
  return html`<footer class="pied" id="pied">
  <div class="conteneur pied-grille">
    <div class="pied-marque">
      <img src="/assets/images/logo-clair.png" alt="Stardust Immersive" width="200" height="60" loading="lazy">
      <p>${c.t('commun.piedTexte')}</p>
      <p class="pied-villes">${c.t('commun.villes')}</p>
    </div>
    <nav aria-label="${c.s('commun.sommaire')}">
      <p class="pied-titre">${c.t('commun.sommaire')}</p>
      <ul>${navigation(c).map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div>
      <p class="pied-titre">${c.t('commun.piedContact')}</p>
      <ul>
        <li><a href="mailto:${ct.email}">${ct.email.split('@')[0]}@<wbr>${ct.email.split('@')[1]}</a></li>
        <li><a href="${ct.linkedin}" target="_blank" rel="noopener">LinkedIn<span class="visuellement-cache"> (${c.s('commun.nouvelOnglet')})</span></a></li>
        <li><a href="${ct.fondatrice}" target="_blank" rel="noopener">${c.t('commun.fondee')}<span class="visuellement-cache"> (${c.s('commun.nouvelOnglet')})</span></a></li>
      </ul>
    </div>
    <div>
      <p class="pied-titre">${c.t('commun.piedLegal')}</p>
      <ul class="pied-legal">
        <li>${c.t('commun.mentions')}</li>
        <li id="confidentialite">${c.t('commun.confidentialite')}</li>
        <li><a href="#haut" data-sans-transition>${c.t('commun.retourHaut')}</a></li>
      </ul>
    </div>
  </div>
  <div class="conteneur pied-bas"><p>${c.t('commun.maquette')} ${c.t('commun.noteIa')}</p><p>${c.t('commun.droits')}</p></div>
</footer>`;
}

function barre(c) {
  /* Pas de barre sur Contact : elle renverrait vers la page où l'on est déjà. Ailleurs, elle reste cachée tant que
     l'ouverture de la page (data-masque-barre) est à l'écran : le premier écran a déjà ses boutons. */
  if (c.page.cle === 'contact') return '';
  return html`<div data-barre-fixe>
  <a class="bouton bouton--contour" href="mailto:${c.site.contact.email}">${c.t('commun.email')}</a>
  <a class="bouton" href="${c.url('contact')}" data-libelle="${c.libelle('contact')}">${c.t('commun.actionEntete')}</a>
</div>`;
}

/* Appel final, adapté à chaque type de page (accueil, work, cas, about) : la poussière converge vers le bouton
   (effet « rassemblement ») ; une preuve courte rappelle le prix WXO sous le bouton. */
export function appelFinal(c, { params = '', type = 'accueil', vars = {} } = {}) {
  const remplir = (s) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  const titre = remplir(c.s(`fin.${type}.titre`)), texte = remplir(c.s(`fin.${type}.texte`));
  return html`<section class="appel" id="appel" data-effet="rassemblement">
  <canvas class="appel-canvas" data-poussiere="rassemblement" aria-hidden="true"></canvas>
  <div class="conteneur appel-contenu">
    <h2 class="appel-titre" data-anime="lignes">${titre}</h2>
    <p class="appel-texte" data-anime>${texte}</p>
    <p class="appel-actions" data-anime>
      <a class="bouton bouton--grand" href="${c.url('contact', '', params)}" data-libelle="${c.libelle('contact')}" data-survol="magnetique" data-cible-poussiere>${c.t('commun.finBouton')}</a>
      <span class="appel-email">${c.t('commun.finEcrire')} <a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></span>
    </p>
    <p class="appel-preuve" data-anime><span class="etoile" aria-hidden="true"></span>${c.t('commun.preuve')}</p>
  </div>
</section>`;
}
/* Voile : forme « vague » (donnees/site.json), nuit d'encre, la sphère du logo et le nom de la page d'arrivée. */
const FORMES_VOILE = ['glisse', 'iris', 'vague', 'rideau'];
function voile(c) {
  const forme = FORMES_VOILE.includes(c.site.formeVoile) ? c.site.formeVoile : 'glisse';
  const vagues = forme === 'vague'
    ? html`<svg class="voile-vague voile-vague--haut" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C 240 20 480 20 720 70 S 1200 130 1440 40 V 120 H 0 Z"/></svg><svg class="voile-vague voile-vague--bas" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C 240 100 480 100 720 50 S 1200 -10 1440 80 V 0 H 0 Z"/></svg>`
    : '';
  return html`<div data-voile data-forme="${forme}" aria-hidden="true">${vagues}<div class="voile-contenu"><img src="/assets/images/marque.png" alt="" width="64" height="55"><span data-voile-libelle>${c.libelle(c.page.cle)}</span></div></div>`;
}

export function page(c, contenu) {
  return html`<!doctype html>
<html lang="${c.l}" data-v="${c.v}" data-page="${c.page.cle.startsWith('cas-') ? 'cas' : c.page.cle}"${c.site.curseur ? brut(' data-curseur') : ''}>
${tete(c)}
<body id="haut">
${voile(c)}
<div class="ouverture-panneau" data-ouverture aria-hidden="true">
  <canvas class="ouverture-canvas" data-poussiere-intro></canvas>
  <img class="ouverture-logo" src="/assets/images/marque.png" alt="" width="128" height="110" data-ouverture-objet>
  <p class="ouverture-nom">${c.site.nom}</p>
  <p class="ouverture-ligne">${c.t('commun.introLigne')}</p>
</div>
<a class="evitement" href="#contenu">${c.t('commun.evitement')}</a>
${entete(c)}
<main id="contenu" tabindex="-1"${c.page.sansAction ? brut(' data-sans-action') : ''}${c.page.sansEffet ? brut(' data-sans-effet') : ''}>
${contenu}
</main>
${pied(c)}
${barre(c)}
<dialog class="visionneuse" data-visionneuse data-recouvrement aria-label="${c.s('commun.agrandir')}">
  <button type="button" class="visionneuse-fermer" data-visionneuse-fermer>${c.t('commun.fermer')}</button>
  <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="" data-visionneuse-image>
</dialog>
</body>
</html>`;
}
