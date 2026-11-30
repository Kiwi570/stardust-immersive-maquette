/* Modèle d'étude de cas (un pour les six projets) : ouverture « fiche » sur nuit d'encre, contexte et défi,
   ce qui a été construit, galerie (quand le projet a des images), résultat, capacités, projet suivant. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appelFinal } from './commun.mjs';
import { img, titreLignes, fleche } from './outils.mjs';

export default function cas(c, slug) {
  const projets = c.donnees.projets;
  const i = projets.findIndex((p) => p.slug === slug);
  const p = projets[i], suivant = projets[(i + 1) % projets.length];
  const T = c.donnees.temoignages;
  const temoin = Number.isInteger(p.temoignage) ? T[p.temoignage] : null;
  const photos = ['temoin-alina', 'temoin-gaia', 'temoin-darshan'];
  const publics = [...new Set(p.publics.map((x) => (x === 'marques' ? 'communautes' : x)))];
  return html`
<section class="cas-tete sombre" id="debut">
  <div class="conteneur cas-tete-grille">
    <div class="cas-tete-texte">
      <p class="fil masque-ecran-tres-bas" data-anime="gsap">${c.lien('work', { texte: html`${c.t('cas.retour')}` })} <span aria-hidden="true">/</span> <span>${p.client}</span></p>
      ${titreLignes([p.titre], { classe: 'titre-ouverture cas-titre' })}
      <p class="cas-sous masque-ecran-bas" data-anime="gsap">${p.sousTitre}</p>
      <p class="cas-resultat" data-info-cle data-anime="gsap"><span class="etoile" aria-hidden="true"></span>${p.resultat}</p>
      <p class="cas-actions" data-anime="gsap">${c.lien('contact', { params: `projet=${p.slug}`, classe: 'bouton', texte: c.t('cas.similaire'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    </div>
    ${img(c, p.couverture, { priorite: true, classe: 'cas-media', sizes: '(max-width: 760px) 92vw, 46vw', ratio: '4 / 3', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
  </div>
  <dl class="conteneur cas-fiche" data-anime="cascade">
    <div><dt>${c.t('cas.client')}</dt><dd>${p.clientTexte}</dd></div>
    <div><dt>${c.t('cas.audience')}</dt><dd>${p.audience}</dd></div>
    <div><dt>${c.t('cas.role')}</dt><dd>${p.role}</dd></div>
  </dl>
</section>

<section class="cas-enjeux" id="context">
  <div class="conteneur cas-enjeux-grille">
    <div class="enjeu" data-anime>
      <p class="surtitre"><span class="puce-num">01</span>${c.t('cas.contexte')}</p>
      <p class="enjeu-texte">${p.contexte}</p>
    </div>
    <div class="enjeu enjeu--defi" data-anime>
      <p class="surtitre"><span class="puce-num">02</span>${c.t('cas.defi')}</p>
      <p class="enjeu-texte">${p.defi}</p>
    </div>
    <svg class="enjeux-trait" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true" data-fx="trace" data-visuel><path d="M0 30 C 200 30, 260 8, 500 8 S 820 30, 1000 12"/></svg>
  </div>
</section>

<section class="cas-construit" id="what-we-built">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre"><span class="puce-num">03</span>${c.t('cas.construit')}</p>
      <p class="construit-texte" data-anime="mots">${p.construit}</p>
    </div>
    ${p.unites.length ? html`<h2 class="sous-titre-section">${c.t('cas.unites')}</h2>
    <ol class="unites" data-anime="cascade">
      ${p.unites.map((u, k) => html`<li class="unite">${img(c, p.unitesImages[k], { classe: 'unite-media', sizes: '(max-width: 760px) 70vw, 20vw', ratio: '4 / 5' })}<span class="unite-num">0${k + 1}</span><h3>${u}</h3></li>`)}
    </ol>` : ''}
    ${p.galerie.length ? html`<h2 class="sous-titre-section">${c.t('cas.galerie')}</h2>
    <div class="galerie-cas galerie-cas--${p.galerie.length}">
      ${p.galerie.map((g, k) => img(c, g, { classe: 'galerie-cas-media', sizes: '(max-width: 760px) 92vw, 45vw', attrs: k % 2 ? 'data-fx="parallaxe" data-fx-force="6"' : 'data-anime="rideau"' }))}
    </div>` : ''}
    ${p.documents.length ? html`<h2 class="sous-titre-section">${c.t('cas.galerie')}</h2>
    <ul class="documents" data-anime="cascade">
      ${p.documents.map((d) => html`<li><button type="button" class="document" data-visionneuse-ouvrir="/assets/images/${d}-960.webp" data-visionneuse-alt="${c.donnees.images[d].alt}" aria-label="${c.s('cas.document')}: ${c.donnees.images[d].alt}">${img(c, d, { classe: 'document-media', sizes: '(max-width: 760px) 44vw, 220px', ratio: d.startsWith('leap') ? '1 / 1' : '3 / 4' })}</button></li>`)}
    </ul>` : ''}
  </div>
</section>

<section class="cas-issue sombre" id="outcome">
  <div class="conteneur cas-issue-grille">
    <div>
      <p class="surtitre"><span class="puce-num">04</span>${c.t('cas.issue')}</p>
      <ul class="issue-liste" data-anime="cascade">${p.issue.map((x) => html`<li>${x}</li>`)}</ul>
      ${p.lien ? html`<p><a class="lien-fleche" href="${p.lien.url}" target="_blank" rel="noopener">${p.lien.texte} ${fleche}<span class="visuellement-cache"> (${c.s('commun.nouvelOnglet')})</span></a></p>` : ''}
    </div>
    ${temoin ? html`<figure class="cas-citation" data-anime="rideau">
      <blockquote><p>${temoin.citation}</p></blockquote>
      <figcaption>${img(c, photos[p.temoignage], { classe: 'cas-citation-photo', sizes: '56px', ratio: '1 / 1' })}<span><strong>${temoin.nom}</strong> ${temoin.role}</span></figcaption>
    </figure>` : html`<div class="cas-orbite" data-visuel aria-hidden="true"><canvas data-poussiere="anneau"></canvas></div>`}
  </div>
</section>

<section class="cas-capacites" id="capabilities">
  <div class="conteneur">
    <p class="surtitre"><span class="puce-num">05</span>${c.t('cas.capacites')}</p>
    <ul class="capacites" data-anime="cascade">${p.capacites.map((x) => html`<li>${x}</li>`)}</ul>
    <p class="cas-publics">${publics.map((x) => c.lien('work', { params: `public=${x}`, classe: 'etiquette', texte: c.t(`publics.${x}.nom`) }))}</p>
  </div>
</section>

<section class="cas-suivant" id="next">
  <a class="conteneur suivant-lien" href="${c.url(suivant.cle)}" data-libelle="${c.libelle(suivant.cle)}">
    <span class="surtitre">${c.t('cas.suivant')}</span>
    <span class="suivant-titre" data-anime="lignes">${suivant.client}: ${suivant.titre}</span>
    ${img(c, suivant.couverture, { alt: '', classe: 'suivant-media', sizes: '(max-width: 760px) 92vw, 40vw', ratio: '16 / 9', attrs: 'data-fx="zoom"' })}
    <span class="lien-fleche" aria-hidden="true">${suivant.resultat} ${fleche}</span>
  </a>
</section>

${appelFinal(c, { params: `projet=${p.slug}` })}
`;
}
