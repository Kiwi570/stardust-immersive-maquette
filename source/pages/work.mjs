/* Our work : titre typographique, ruban des couvertures qui glisse, filtres par public (gardés dans l'adresse). */
import { html, brut } from '../../outils/gabarit.mjs';
import { appelFinal } from '../gabarits/commun.mjs';
import { img, titreLignes, fleche } from '../gabarits/outils.mjs';

export const page = { cle: 'work', fichier: 'work', imagePartage: 'grok/public-education-1280.webp' };

const FILTRES = ['education', 'organisations', 'communautes'];
/* Ruban d'ouverture : d'autres images des projets que leurs couvertures (aucune image en double sur la page). */
const RUBAN = [['leap-ocean', 'LEAP'], ['tiny-ecrans-2', 'TINY'], ['gi-salle', 'Generative Intelligence'], ['leap-espace', 'LEAP'], ['tiny-ecrans-4', 'TINY'], ['gi-crayons', 'Generative Intelligence']];

export default (c) => {
  const projets = c.donnees.projets;
  /* Le public « marques » est rangé avec les communautés (Brand & Community Experiences). */
  const publics = (p) => [...new Set(p.publics.map((x) => (x === 'marques' ? 'communautes' : x)))];
  return html`
<section class="work-tete" id="debut">
  <div class="conteneur work-tete-texte">
    <p class="surtitre" data-anime="gsap">${c.t('work.surtitre')}</p>
    ${titreLignes([c.t('work.titre1'), c.t('work.titre2'), html`${c.t('work.titre3a')} <em>${c.t('work.titre3b')}</em>`], { classe: 'titre-ouverture work-titre' })}
    <div class="work-tete-bas" data-anime="gsap">
      <p class="work-intro masque-ecran-bas">${c.t('work.texte')}</p>
      <p class="work-actions"><a class="bouton" href="#projects" data-action-principale data-survol="magnetique">${c.t('work.action')}</a><span class="work-info" data-info-cle>${c.t('work.info')}</span></p>
    </div>
  </div>
  <div class="couvertures" data-effet="couvertures" aria-hidden="true">
    <div class="couvertures-piste">
      ${RUBAN.map(([im, client], i) => html`<div class="couverture" style="--i:${i}"${i === 1 ? brut(' data-iris-centre') : ''}>${img(c, im, { alt: '', classe: 'couverture-media', sizes: '(max-width: 760px) 60vw, 26vw', ratio: '4 / 3', priorite: i < 3 })}<span class="couverture-client">${client}</span></div>`)}
    </div>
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
      ${projets.map((p, i) => html`<li class="projet" data-publics="${publics(p).join(' ')}" style="--i:${i}">
        <a class="projet-lien" href="${c.url(p.cle)}" data-libelle="${c.libelle(p.cle)}">
          ${img(c, p.couverture, { classe: 'projet-media', sizes: '(max-width: 760px) 92vw, 44vw', ratio: '4 / 3' })}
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

<section class="trois-publics sombre" id="audiences">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('work.publicsTitre')}</p>
      <h2 data-anime="lignes">${c.t('work.publicsH2')}</h2>
      <p class="chapo" data-anime>${c.t('work.publicsTexte')}</p>
    </div>
    <ol class="trois-publics-liste" data-anime="cascade">
      ${FILTRES.map((f, i) => html`<li>
        <svg class="orbite" viewBox="0 0 80 80" aria-hidden="true" data-visuel><circle cx="40" cy="40" r="30"/><circle class="orbite-sphere" cx="${[62, 18, 40][i]}" cy="${[20, 40, 70][i]}" r="6"/></svg>
        <h3>${c.t(`publics.${f}.nom`)}</h3>
        <p class="public-accroche">${c.t(`publics.${f}.accroche`)}</p>
        <p>${c.t(`publics.${f}.texte`)}</p>
        <a class="lien-fleche" href="?public=${f}#projects" data-sans-transition data-filtre-lien="${f}">${c.s('accueil.publics.lien')} ${fleche}</a>
      </li>`)}
    </ol>
  </div>
</section>

${appelFinal(c)}
`;
};
