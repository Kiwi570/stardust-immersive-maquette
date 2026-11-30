/* Our work : titre typographique et chiffres en grand sur une poussière qui s'ordonne au défilement,
   puis les projets en grille alternée (une carte large, une étroite), filtrés par public (gardés dans l'adresse). */
import { html, brut } from '../../outils/gabarit.mjs';
import { appelFinal } from '../gabarits/commun.mjs';
import { img, titreLignes, fleche } from '../gabarits/outils.mjs';

export const page = { cle: 'work', fichier: 'work', imagePartage: 'grok/public-education-1280.webp' };

const FILTRES = ['education', 'organisations', 'communautes'];
/* Rang visible → carte large (rangées paires : à gauche ; impaires : à droite). Même règle dans site.js (filtres). */
const large = (v) => (Math.floor(v / 2) % 2 === 0 ? v % 2 === 0 : v % 2 === 1);

export default (c) => {
  const projets = c.donnees.projets;
  /* Le public « marques » est rangé avec les communautés (Brand & Community Experiences). */
  const publics = (p) => [...new Set(p.publics.map((x) => (x === 'marques' ? 'communautes' : x)))];
  const chiffres = [
    { n: projets.length, texte: c.t('work.c1') },
    { n: FILTRES.length, texte: c.t('work.c2') },
    { n: 12, avant: c.s('work.c3p'), texte: c.t('work.c3') },
    { n: 2, texte: c.t('work.c4') },
  ];
  return html`
<section class="work-tete" id="debut" data-effet="poussiere" data-masque-barre>
  <canvas class="work-canvas" data-poussiere="work" aria-hidden="true"></canvas>
  <div class="conteneur work-tete-texte">
    <p class="surtitre" data-anime="gsap">${c.t('work.surtitre')}</p>
    ${titreLignes([c.t('work.titre1'), c.t('work.titre2'), html`${c.t('work.titre3a')} <em>${c.t('work.titre3b')}</em>`], { classe: 'titre-ouverture work-titre' })}
    <div class="work-tete-bas" data-anime="gsap">
      <p class="work-intro masque-ecran-bas">${c.t('work.texte')}</p>
      <p class="work-actions"><a class="bouton" href="#projects" data-action-principale data-survol="magnetique">${c.t('work.action')}</a><span class="work-info" data-info-cle>${c.t('work.info')}</span></p>
    </div>
    <dl class="chiffres" aria-label="${c.s('work.chiffres')}" data-iris-centre>
      ${chiffres.map((x) => html`<div class="chiffre"><dt>${x.texte}</dt><dd>${x.avant ? html`<span class="chiffre-avant">${x.avant}</span>` : ''}<span class="chiffre-n" data-compte="${x.n}" style="--chiffres:${String(x.n).length}">${x.n}</span></dd></div>`)}
    </dl>
  </div>
</section>

<section class="projets" id="projects" data-filtres-section>
  <div class="conteneur">
    <div class="filtres" role="group" aria-label="${c.s('work.filtres')}" data-filtres>
      <button type="button" class="filtre" data-filtre="tous" aria-pressed="true">${c.t('work.tous')} <span class="filtre-n">${projets.length}</span></button>
      ${FILTRES.map((f) => html`<button type="button" class="filtre" data-filtre="${f}" aria-pressed="false">${c.t(`publics.${f}.nom`)} <span class="filtre-n">${projets.filter((p) => publics(p).includes(f)).length}</span></button>`)}
    </div>
    <p class="projets-etat visuellement-cache" aria-live="polite" data-filtres-etat></p>
    <ul class="projets-grille" data-anime="cascade" data-filtres-liste>
      ${projets.map((p, i) => html`<li class="projet ${large(i) ? 'projet--large' : 'projet--etroit'}" data-publics="${publics(p).join(' ')}" style="--i:${i}">
        <a class="projet-lien" href="${c.url(p.cle)}" data-libelle="${c.libelle(p.cle)}">
          ${img(c, p.couverture, { classe: `projet-media${p.pose ? ' media--pose' : ''}`, sizes: '(max-width: 760px) 92vw, 56vw' })}
          <span class="projet-client">${p.client}</span>
          <span class="projet-titre">${p.titre}</span>
          <span class="projet-sous">${p.sousTitre}</span>
          <span class="projet-resultat">${p.resultat}</span>
          <span class="projet-publics">${publics(p).map((x) => html`<span>${c.t(`publics.${x}.nom`)}</span>`)}</span>
          <span class="lien-fleche" aria-hidden="true">${c.t('work.lire')} ${fleche}</span>
        </a>
      </li>`)}
    </ul>
  </div>
</section>

${appelFinal(c, { type: 'work' })}
`;
};
