/* Contact : l'outil d'abord. Formulaire en étapes (module formulaire-par-etapes), e-mail en texte, deux bureaux avec l'heure locale. */
import { html, brut } from '../../outils/gabarit.mjs';
import { img, titreLignes } from '../gabarits/outils.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-studio-1280.webp' };

const icones = {
  i1: '<svg class="fpe__icone" viewBox="0 0 32 32" aria-hidden="true"><path d="M6 24 C6 14 12 8 16 8 S26 14 26 24"/><circle cx="16" cy="18" r="3"/></svg>',
  i2: '<svg class="fpe__icone" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="4"/><circle cx="16" cy="16" r="10"/></svg>',
  i3: '<svg class="fpe__icone" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4 L19 13 L28 16 L19 19 L16 28 L13 19 L4 16 L13 13 Z"/></svg>',
  i4: '<svg class="fpe__icone" viewBox="0 0 32 32" aria-hidden="true"><path d="M6 10 H26 M6 16 H20 M6 22 H14"/></svg>',
};

export default (c) => {
  const projets = c.donnees.projets;
  const f = (k) => c.t(`contact.form.${k}`);
  const champ = (nom, type, cle, auto, requis = true) => html`<div class="fpe__champ"><label for="f-${nom}">${f(cle)}${requis ? brut(' <i aria-hidden="true">*</i>') : ''}</label><input id="f-${nom}" name="${nom}" type="${type}" autocomplete="${auto}"${requis ? brut(' required') : ''}></div>`;
  return html`
<section class="contact-tete" id="debut">
  <div class="conteneur contact-grille">
    <div class="contact-gauche">
      <p class="surtitre" data-anime="gsap" data-info-cle>${c.t('contact.surtitre')} · ${c.t('contact.info')}</p>
      <div class="contact-titre-bloc" data-iris-centre>${titreLignes([c.t('contact.titre1'), html`<em>${c.t('contact.titre2')}</em>`], { classe: 'titre-ouverture contact-titre' })}</div>
      <p class="contact-intro" data-anime="gsap">${c.t('contact.texte')}</p>
      <p class="contact-actions" data-anime="gsap"><a class="bouton" href="#form" data-sans-transition data-action-principale data-commencer>${c.t('contact.commencer')}</a></p>
      <div class="contact-coord" data-anime="gsap">
        <div class="contact-anna">${img(c, 'anna-cley', { alt: '', classe: 'contact-anna-photo', sizes: '56px', ratio: '1 / 1' })}<p>${c.t('contact.anna')}</p></div>
        <p class="contact-ecrire">${c.t('contact.ecrire')}</p>
        <p class="contact-email"><span class="email-texte" data-email>${c.site.contact.email}</span><button type="button" class="copier" data-copier="${c.site.contact.email}" data-libelle-copie="${c.s('commun.copie')}">${c.t('commun.copier')}</button></p>
        <p class="contact-villes">${c.t('contact.info')}</p>
        <p><a class="lien-souligne" href="${c.site.contact.linkedin}" target="_blank" rel="noopener">${c.t('contact.linkedin')}<span class="visuellement-cache"> (${c.s('commun.nouvelOnglet')})</span></a></p>
      </div>
      ${img(c, 'grok/contact-studio', { priorite: true, classe: 'contact-media arche', sizes: '(max-width: 760px) 80vw, 34vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
    </div>

    <div class="fpe" data-module="formulaire-par-etapes" id="form" data-masque-barre>
      <div class="fpe__carton">
        <form class="fpe__form" action="mailto:${c.site.contact.email}" method="post" enctype="text/plain" novalidate>
          <fieldset class="fpe__etape" data-etape="${c.s('contact.form.etape1')}">
            <legend class="fpe__legende"><h2 class="fpe__titre" tabindex="-1">${f('q1')}</h2></legend>
            <div class="fpe__groupe fpe__cartes" role="radiogroup" data-libelle="${c.s('contact.form.intention')}">
              ${['i1', 'i2', 'i3', 'i4'].map((k) => html`<label class="fpe__carte"><input type="radio" name="intention" value="${c.s(`contact.form.${k}`)}" required>${brut(icones[k])}<span class="fpe__carte-titre">${f(k)}</span><span class="fpe__carte-texte">${f(k + 't')}</span></label>`)}
            </div>
            <fieldset class="fpe__groupe" data-libelle="${c.s('contact.form.pour')}">
              <legend class="fpe__groupe-titre">${f('pour')}</legend>
              <div class="fpe__puces">
                ${['education', 'organisations', 'communautes'].map((k) => html`<label class="fpe__puce"><input type="radio" name="public" value="${c.s(`publics.${k}.nom`)}" data-cle="${k}">${c.t(`publics.${k}.nom`)}</label>`)}
              </div>
            </fieldset>
            <div class="fpe__champ fpe__champ--projet" data-projet-champ hidden>
              <label for="f-projet">${f('projet')}</label>
              <select id="f-projet" name="projet" data-libelle="${c.s('contact.form.projet')}">
                <option value="">—</option>
                ${projets.map((p) => html`<option value="${p.slug}">${p.client}: ${p.titre}</option>`)}
              </select>
            </div>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('contact.form.etape2')}">
            <legend class="fpe__legende"><h2 class="fpe__titre" tabindex="-1">${f('q2')}</h2></legend>
            <div class="fpe__grille">
              ${champ('prenom', 'text', 'prenom', 'given-name')}
              ${champ('nom', 'text', 'nom', 'family-name', false)}
              ${champ('email', 'email', 'email', 'email')}
              ${champ('societe', 'text', 'societe', 'organization')}
              ${champ('tel', 'tel', 'tel', 'tel', false)}
              ${champ('fonction', 'text', 'fonction', 'organization-title', false)}
            </div>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('contact.form.etape3')}">
            <legend class="fpe__legende"><h2 class="fpe__titre" tabindex="-1">${f('q3')}</h2></legend>
            <div class="fpe__champ"><label for="f-message">${f('message')} <i aria-hidden="true">*</i></label><textarea id="f-message" name="message" rows="6" required aria-describedby="f-message-aide"></textarea><p class="fpe__aide" id="f-message-aide">${f('aide')}</p></div>
            <p class="mention-donnees">${c.tb('contact.form.donnees')}</p>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('contact.form.etape4')}" data-recap>
            <legend class="fpe__legende"><h2 class="fpe__titre" tabindex="-1">${f('q4')}</h2></legend>
            <div class="fpe__recap"></div>
          </fieldset>
          <div class="fpe__nav">
            <button type="button" class="fpe__bouton fpe__bouton--ligne" data-precedent>${f('precedent')}</button>
            <button type="button" class="fpe__bouton" data-suivant>${f('suivant')}</button>
            <button type="submit" class="fpe__bouton">${f('envoyer')}</button>
          </div>
        </form>
        <div class="fpe__fin" hidden>
          <svg class="fpe__coche" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="M20 33 L29 42 L45 24"/></svg>
          <h2 tabindex="-1">${f('merci')}</h2>
          <p>${f('simule')}</p>
          <p data-resume></p>
          <div class="fpe__fin-actions"><button type="button" class="fpe__bouton fpe__bouton--ligne" data-recommencer>${f('recommencer')}</button></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="suite" id="next-steps">
  <div class="conteneur suite-grille">
    <div>
      <p class="surtitre">${c.t('contact.suite.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('contact.suite.titre')}</h2>
    </div>
    <ol class="suite-liste" data-effet="suite">
      ${['s1', 's2', 's3'].map((k, i) => html`<li style="--i:${i}"><span class="suite-num">0${i + 1}</span><p>${c.t(`contact.suite.${k}`)}</p></li>`)}
      <svg class="suite-trait" viewBox="0 0 10 300" preserveAspectRatio="none" aria-hidden="true" data-visuel><path d="M5 0 V300"/></svg>
    </ol>
  </div>
</section>

<section class="villes sombre" id="offices">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('contact.villes.titre')}</h2>
    <div class="villes-grille" data-effet="horloges">
      ${[['ny', 'America/New_York'], ['paris', 'Europe/Paris']].map(([k, tz]) => html`<article class="ville">
        <svg class="cadran" viewBox="0 0 100 100" aria-hidden="true" data-visuel><circle cx="50" cy="50" r="46"/><line class="aiguille-h" x1="50" y1="50" x2="50" y2="26"/><line class="aiguille-m" x1="50" y1="50" x2="50" y2="14"/><circle class="cadran-sphere" cx="50" cy="50" r="5"/></svg>
        <h3>${c.t(`contact.villes.${k}`)}</h3>
        <p class="ville-heure"><span class="visuellement-cache">${c.t('contact.villes.heure')}: </span><time data-fuseau="${tz}">${c.t(`contact.villes.${k === "ny" ? "et" : "cet"}`)}</time></p>
      </article>`)}
    </div>
    <p class="villes-note">${c.t('contact.villes.note')}</p>
  </div>
</section>
`;
};
