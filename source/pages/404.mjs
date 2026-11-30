/* Page introuvable : la sphère a dérivé hors de son orbite. */
import { html } from '../../outils/gabarit.mjs';
import { img, titreLignes } from '../gabarits/outils.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="introuvable" id="debut" data-effet="trainee" data-masque-barre>
  <canvas class="introuvable-canvas" data-poussiere="trainee" aria-hidden="true"></canvas>
  <div class="conteneur introuvable-grille">
    <div>
      <p class="surtitre" data-anime="gsap" data-info-cle>Error 404</p>
      ${titreLignes([c.t('introuvable.titre')], { classe: 'titre-ouverture introuvable-titre' })}
      <p class="masque-ecran-tres-bas" data-anime="gsap">${c.t('introuvable.texte')}</p>
      <p class="introuvable-actions" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale data-survol="magnetique"' })}${c.lien('work', { classe: 'lien-fleche', texte: c.t('introuvable.travaux') })}</p>
    </div>
    ${img(c, 'grok/page-404', { alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media arche', sizes: '(max-width: 760px) 80vw, 40vw', ratio: '4 / 5', attrs: 'data-iris-centre' })}
  </div>
</section>
`;
