/* About : titre centré dans un anneau de poussière, image qui s'ouvre jusqu'au plein écran, croyances, publics,
   approche, fondatrice et sa trajectoire, valeurs. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appelFinal } from '../gabarits/commun.mjs';
import { img, titreLignes, fleche } from '../gabarits/outils.mjs';

export const page = { cle: 'about', fichier: 'about', imagePartage: 'anna-cley-760.webp' };

export default (c) => {
  const D = c.donnees.contenu;
  return html`
<section class="about-tete" id="debut" data-effet="anneau">
  <canvas class="about-canvas" data-poussiere="anneau" aria-hidden="true"></canvas>
  <div class="conteneur about-tete-texte">
    <p class="surtitre" data-anime="gsap">${c.t('about.surtitre')}</p>
    ${titreLignes([c.t('about.titre1'), html`<em>${c.t('about.titre2a')}</em> ${c.t('about.titre2b')}`, c.t('about.titre3')], { classe: 'titre-ouverture about-titre' })}
    <p class="about-intro" data-anime="gsap">${c.t('about.texte')}</p>
    <p class="about-actions" data-anime="gsap">${c.lien('contact', { classe: 'bouton', texte: c.t('about.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="about-info" data-info-cle>${c.t('about.info')}</span></p>
    <img class="about-sphere" src="/assets/images/marque.png" alt="" width="96" height="82" data-iris-centre>
  </div>
</section>

<section class="about-image" data-fx="plein-ecran" aria-label="${c.s('about.alt')}">
  <div data-collant>
    ${img(c, 'grok/about-ouverture', { classe: 'about-image-media', sizes: '100vw' })}
    <p class="about-image-mots" aria-hidden="true"><span data-fx-ecarte="g">${c.t('about.mot1')}</span><span data-fx-ecarte="d"><em>${c.t('about.mot2')}</em></span></p>
    <p class="about-image-legende" data-fx-apres>${c.t('about.legende')}</p>
  </div>
</section>

<section class="croire" id="beliefs">
  <div class="conteneur croire-grille">
    <div>
      <p class="surtitre">${c.t('about.croire.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('about.croire.titre')}</h2>
      <p class="chapo" data-anime>${c.t('about.croire.texte')}</p>
    </div>
    <ul class="capacites-humaines" data-effet="capacites">
      ${D.capacites.map((x, i) => html`<li style="--i:${i}">${x}</li>`)}
    </ul>
    <p class="croire-conclusion" data-anime="mots">${c.t('about.croire.conclusion')}</p>
  </div>
</section>

<section class="pour" id="who">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('about.pour.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('about.pour.titre')}</h2>
    </div>
    <div class="pour-grille">
      <article class="pour-carte">
        ${img(c, 'grok/public-education', { classe: 'pour-media', sizes: '(max-width: 760px) 92vw, 30vw', ratio: '4 / 3', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
        <h3>${c.t('about.pour.enfants')}</h3><p>${c.t('about.pour.enfantsTexte')}</p>
      </article>
      <article class="pour-carte">
        ${img(c, 'gi-equipe', { classe: 'pour-media', sizes: '(max-width: 760px) 92vw, 30vw', ratio: '4 / 3', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
        <h3>${c.t('about.pour.pros')}</h3><p>${c.t('about.pour.prosTexte')}</p>
      </article>
      <article class="pour-carte">
        ${img(c, 'tiny-ecrans-3', { classe: 'pour-media', sizes: '(max-width: 760px) 92vw, 30vw', ratio: '4 / 3', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
        <h3>${c.t('about.pour.partenaires')}</h3><p>${c.t('about.pour.partenairesTexte')}</p>
      </article>
    </div>
  </div>
</section>

<section class="approche sombre" id="approach">
  <div class="conteneur approche-grille">
    <div>
      <p class="surtitre">${c.t('about.approche.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('about.approche.titre')}</h2>
      <p class="chapo" data-anime>${c.t('about.approche.texte')}</p>
    </div>
    <ol class="ingredients" data-anime="cascade">${D.ingredients.map((x, i) => html`<li><span>0${i + 1}</span>${x}</li>`)}</ol>
  </div>
</section>

<section class="fondatrice fondatrice--about" id="founder">
  <div class="conteneur fondatrice-grille">
    ${img(c, 'anna-cley', { alt: c.s('about.fondatrice.alt'), classe: 'fondatrice-media arche', sizes: '(max-width: 760px) 80vw, 34vw', ratio: '4 / 5', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre">${c.t('about.fondatrice.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('about.fondatrice.titre')}</h2>
      <p class="chapo" data-anime>${c.t('about.fondatrice.texte1')}</p>
      <p data-anime>${c.t('about.fondatrice.texte2')}</p>
      <div class="trajectoire" data-effet="trajectoire">
        <svg class="trajectoire-trace" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"><path d="M20 100 C 140 100, 170 40, 300 40 S 470 20, 580 16" pathLength="1"/></svg>
        <ol class="trajectoire-points">
          <li><strong>${c.t('accueil.fondatrice.e1')}</strong><span>${c.t('accueil.fondatrice.e1t')}</span></li>
          <li><strong>${c.t('accueil.fondatrice.e2')}</strong><span>${c.t('accueil.fondatrice.e2t')}</span></li>
          <li><strong>${c.t('accueil.fondatrice.e3')}</strong><span>${c.t('accueil.fondatrice.e3t')}</span></li>
        </ol>
      </div>
      <p><a class="lien-fleche" href="${c.site.contact.fondatrice}" target="_blank" rel="noopener">${c.t('about.fondatrice.lien')} ${fleche}<span class="visuellement-cache"> (${c.s('commun.nouvelOnglet')})</span></a></p>
    </div>
  </div>
</section>

<section class="pourquoi" id="why">
  <div class="conteneur pourquoi-grille">
    <div>
      <p class="surtitre">${c.t('about.pourquoi.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('about.pourquoi.titre')}</h2>
      <p class="chapo" data-anime>${c.t('about.pourquoi.texte')}</p>
    </div>
    <ul class="valeurs" data-anime="cascade">
      ${['v1', 'v2', 'v3', 'v4'].map((v) => html`<li><span class="valeur-sphere" aria-hidden="true"></span>${c.t(`about.pourquoi.${v}`)}</li>`)}
    </ul>
  </div>
</section>

${appelFinal(c)}
`;
};
