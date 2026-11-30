/* Accueil : de la poussière à la structure. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appelFinal } from '../gabarits/commun.mjs';
import { img, titreLignes, fleche, glyphes } from '../gabarits/outils.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

const VEDETTES = ['leap', 'generative-intelligence', 'facc'];
/* Pictogrammes des trois piliers : observer (conseil), assembler (design), mesurer (mise en œuvre). */
const GLYPHES_PILIERS = [
  '<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="6"/><path d="M32 4 V14 M32 50 V60 M4 32 H14 M50 32 H60"/>',
  '<path d="M32 8 L53 20 V44 L32 56 L11 44 V20 Z"/><path d="M32 8 V32 L53 44 M32 32 L11 44"/>',
  '<path d="M10 54 H54"/><path d="M16 54 V40 M28 54 V30 M40 54 V22 M52 54 V12"/><circle cx="52" cy="10" r="4"/>',
];
const PUBLICS = [['education', 'grok/public-education'], ['organisations', 'grok/public-organisations'], ['communautes', 'grok/public-communautes']];

export default (c) => {
  const D = c.donnees.contenu;
  const projets = c.donnees.projets;
  const T = c.donnees.temoignages;
  const photos = ['temoin-alina', 'temoin-gaia', 'temoin-darshan'];
  return html`
<section class="hero ecran" id="debut" data-effet="poussiere">
  <canvas class="hero-canvas" data-poussiere="hero" aria-hidden="true"></canvas>
  <div class="hero-grille conteneur">
    <div class="hero-texte">
      <p class="surtitre hero-surtitre masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
      ${titreLignes([c.t('accueil.hero.titre1'), html`${c.t('accueil.hero.titre2a')} <em>${c.t('accueil.hero.titre2b')}</em>`, c.t('accueil.hero.titre3')], { classe: 'titre-ouverture hero-titre' })}
      <p class="hero-intro masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
      <div class="hero-actions" data-anime="gsap">
        ${c.lien('contact', { classe: 'bouton bouton--grand', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        ${c.lien('work', { classe: 'lien-fleche', texte: html`${c.t('accueil.hero.secondaire')} ${fleche}` })}
      </div>
      <p class="hero-info" data-info-cle data-anime="gsap"><span class="etoile" aria-hidden="true"></span>${c.t('accueil.hero.info')}</p>
    </div>
    ${img(c, 'grok/accueil-ouverture', { priorite: true, classe: 'hero-media arche', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-iris-centre' })}
  </div>
</section>

<section class="prix sombre" id="recognition">
  <div class="conteneur prix-grille">
    <button type="button" class="prix-vignette" data-visionneuse-ouvrir="/assets/images/wxo-shortlist-1280.webp" data-visionneuse-alt="${c.s('accueil.prix.vignette')}" aria-label="${c.s('accueil.prix.vignette')}">
      ${img(c, 'wxo-shortlist', { classe: 'prix-media', sizes: '(max-width: 760px) 80vw, 320px', attrs: 'data-anime="rideau"' })}
    </button>
    <div class="prix-texte">
      <p class="surtitre">${c.t('accueil.prix.surtitre')} · WXO 2026</p>
      <h2 class="prix-titre" data-anime="lignes">${c.t('accueil.prix.titre')}</h2>
      <p data-anime>${c.t('accueil.prix.texte')} <a class="lien-souligne" href="https://londonexperienceweek.com/shortlist-announced-world-experience-awards-2026/" target="_blank" rel="noopener">${c.t('accueil.prix.lien')}<span class="visuellement-cache"> (${c.s('commun.nouvelOnglet')})</span></a></p>
    </div>
  </div>
  <div class="logos">
    <p class="logos-titre conteneur">${c.t('accueil.prix.logos')}</p>
    <div class="logos-ruban" id="logos-ruban" data-boucle-css data-effet="logos">
      <ul class="logos-piste">${[0, 1].map((k) => D.logos.map((l) => html`<li${k ? brut(' aria-hidden="true"') : ''}><img src="/assets/images/clients/${l.image}.png" alt="${k ? '' : l.nom}" loading="lazy" height="64"></li>`))}</ul>
    </div>
    <div class="conteneur logos-commandes"><button type="button" class="pause" data-pause-pour="logos-ruban" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}"><span data-libelle-bouton>${c.t('commun.pause')}</span></button></div>
  </div>
</section>

<section class="offre" id="what-we-do">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('accueil.offre.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.offre.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accueil.offre.texte')}</p>
    </div>
    <ol class="piliers" data-anime="cascade" tabindex="0" aria-label="${c.s('accueil.offre.surtitre')}">
      ${D.piliers.map((p, i) => html`<li class="pilier pilier--${p.id}">
        <span class="pilier-tete"><span class="pilier-num" aria-hidden="true">0${i + 1}</span><svg class="pilier-glyphe" viewBox="0 0 64 64" aria-hidden="true"  data-visuel>${brut(GLYPHES_PILIERS[i])}</svg></span>
        <h3>${p.nom}</h3>
        <p>${p.texte}</p>
        <ul class="puces">${p.services.map((s) => html`<li>${s}</li>`)}</ul>
      </li>`)}
    </ol>
    <p class="centre">${c.lien('contact', { classe: 'bouton bouton--contour', texte: c.t('accueil.offre.bouton'), attrs: 'data-survol="magnetique"' })}</p>
  </div>
</section>

<section class="mots" aria-labelledby="mots-titre">
  <h2 id="mots-titre" class="visuellement-cache">${c.t('accueil.mots.titre')}</h2>
  <div class="mots-bandeau" data-fx="mots-geants" aria-hidden="true" data-ruban data-visuel>
    <p data-fx-rangee>${[0, 1, 2].map(() => html`<span>${c.t('accueil.mots.a')}</span><i class="mots-sphere"></i>`)}</p>
    <p data-fx-rangee data-sens="-1">${[0, 1, 2].map(() => html`<span class="mots-italique">${c.t('accueil.mots.b')}</span><i class="mots-sphere"></i>`)}</p>
  </div>
</section>

<section class="publics" id="who">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <div><p class="surtitre">${c.t('accueil.publics.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.publics.titre')}</h2></div>
    </div>
    <div class="publics-grille">
      ${PUBLICS.map(([k, im], i) => html`<article class="public" style="--i:${i}">
        ${img(c, im, { classe: 'public-media', sizes: '(max-width: 760px) 92vw, 30vw', ratio: '1 / 1', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
        <div class="public-texte">
          <h3>${c.t(`publics.${k}.nom`)}</h3>
          <p class="public-accroche">${c.t(`publics.${k}.accroche`)}</p>
          <p>${c.t(`publics.${k}.texte`)}</p>
          ${c.lien('work', { params: `public=${k}`, classe: 'lien-fleche', texte: html`${c.t('accueil.publics.lien')} ${fleche}` })}
        </div>
      </article>`)}
    </div>
  </div>
</section>

<section class="vedettes" id="selected-work">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <div><p class="surtitre">${c.t('accueil.travaux.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.travaux.titre')}</h2></div>
      ${c.lien('work', { classe: 'lien-fleche', texte: html`${c.t('accueil.travaux.tout')} ${fleche}` })}
    </div>
    <div class="vedettes-grille">
      ${VEDETTES.map((s, i) => {
        const p = projets.find((x) => x.slug === s);
        return html`<a class="vedette vedette--${i}" href="${c.url(p.cle)}" data-libelle="${c.libelle(p.cle)}" data-fx="vitesse" data-fx-force="2">
          ${img(c, p.couverture, { classe: 'vedette-media', sizes: i === 0 ? '(max-width: 760px) 92vw, 58vw' : '(max-width: 760px) 92vw, 36vw', ratio: i === 0 ? '4 / 3' : '4 / 3' })}
          <span class="vedette-client">${p.client}</span>
          <span class="vedette-titre">${p.titre}</span>
          <span class="vedette-resultat">${p.resultat}</span>
          <span class="lien-fleche" aria-hidden="true">${c.t('accueil.travaux.lire')} ${fleche}</span>
        </a>`;
      })}
    </div>
  </div>
</section>

<section class="methode sombre" id="how-it-works" data-effet="methode">
  <div class="conteneur methode-grille">
    <div class="methode-scene" data-collant>
      <div class="methode-tete">
        <p class="surtitre">${c.t('accueil.methode.surtitre')}</p>
        <h2>${c.t('accueil.methode.titre')}</h2>
        <p class="methode-chapo masque-ecran-bas">${c.t('accueil.methode.texte')}</p>
      </div>
      <div class="methode-visuel" data-visuel>
        <canvas class="methode-canvas" data-poussiere="methode" aria-hidden="true"></canvas>
        <p class="methode-compteur" aria-hidden="true"><span data-methode-num>01</span> / 05</p>
      </div>
    </div>
    <ol class="etapes" aria-label="${c.s('accueil.methode.region')}">
      ${D.etapes.map((e, i) => html`<li class="etape" data-etape="${i}" data-forme="${e.forme}">
        <span class="etape-num">${e.num}</span>
        <h3>${e.nom}</h3>
        <p>${e.texte}</p>
      </li>`)}
    </ol>
  </div>
</section>

<section class="science" id="science">
  <div class="conteneur science-grille">
    ${img(c, 'grok/science-lumiere', { classe: 'science-media', sizes: '(max-width: 760px) 92vw, 40vw', ratio: '4 / 5', attrs: 'data-fx="zoom"' })}
    <div>
      <p class="surtitre">${c.t('accueil.science.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.science.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accueil.science.texte')}</p>
      <ul class="domaines">
        ${D.science.map((s) => html`<li class="domaine">
          <svg class="glyphe" viewBox="0 0 80 80" aria-hidden="true" data-fx="trace">${brut(glyphes[s.glyphe])}</svg>
          <div><h3>${s.nom}</h3><p>${s.texte}</p></div>
        </li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="tep" id="testimonials" data-module="temoignages-en-pile" aria-labelledby="tep-titre">
  <div class="conteneur tep-cadre">
    <div class="tep__tete">
      <p class="surtitre">${c.t('accueil.temoignages.surtitre')}</p>
      <h2 class="tep__h2" id="tep-titre" data-anime="lignes">${c.t('accueil.temoignages.titre')}</h2>
      <p class="tep__intro">${c.t('accueil.temoignages.source')}</p>
    </div>
    <div class="tep__scene">
      <ol class="tep__pile">
        ${T.map((t, i) => html`<li class="tep__carte">
          <blockquote class="tep__citation"><p>${t.citation}</p></blockquote>
          <div class="tep__auteur">
            ${img(c, photos[i], { classe: 'tep__photo', sizes: '64px', ratio: '1 / 1' })}
            <p><span class="tep__nom">${t.nom}</span> <span class="tep__contexte">${t.role}</span></p>
          </div>
        </li>`)}
      </ol>
      <div class="tep__commandes">
        <button type="button" class="tep__prec" aria-label="${c.s('accueil.temoignages.precedent')}"></button>
        <p class="tep__compte" aria-live="polite">1 / ${T.length}</p>
        <button type="button" class="tep__suiv" aria-label="${c.s('accueil.temoignages.suivant')}"></button>
      </div>
    </div>
  </div>
</section>

<section class="fondatrice" id="founder">
  <div class="conteneur fondatrice-grille">
    ${img(c, 'anna-cley', { classe: 'fondatrice-media arche', sizes: '(max-width: 760px) 80vw, 30vw', ratio: '4 / 5', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre">${c.t('accueil.fondatrice.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.fondatrice.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accueil.fondatrice.texte')}</p>
      <div class="trajectoire" data-effet="trajectoire">
        <svg class="trajectoire-trace" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"><path d="M20 100 C 140 100, 170 40, 300 40 S 470 20, 580 16" pathLength="1"/></svg>
        <ol class="trajectoire-points">
          <li><strong>${c.t('accueil.fondatrice.e1')}</strong><span>${c.t('accueil.fondatrice.e1t')}</span></li>
          <li><strong>${c.t('accueil.fondatrice.e2')}</strong><span>${c.t('accueil.fondatrice.e2t')}</span></li>
          <li><strong>${c.t('accueil.fondatrice.e3')}</strong><span>${c.t('accueil.fondatrice.e3t')}</span></li>
        </ol>
      </div>
      ${c.lien('about', { ancre: 'founder', classe: 'lien-fleche', texte: html`${c.t('accueil.fondatrice.lien')} ${fleche}` })}
    </div>
  </div>
</section>

${appelFinal(c)}
`;
};
