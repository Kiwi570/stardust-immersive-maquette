/* Petits composants partagés par les pages. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Image du pipeline (donnees/images.json) : alt, cadrage et cadrage téléphone repris de la fiche. */
export function img(c, nom, o = {}) {
  const f = (c.donnees.images || {})[nom] || {};
  return c.media({
    nom,
    alt: o.alt ?? f.alt ?? '',
    cadrage: o.cadrage || f.cadrage || '50% 50%',
    cadrageMobile: o.cadrageMobile || f.mobile?.cadrage || undefined,
    sizes: o.sizes || '(max-width: 760px) 100vw, 50vw',
    priorite: !!o.priorite,
    classe: o.classe || '',
    ratio: o.ratio,
    legende: o.legende,
    attrs: o.attrs || '',
    apercu: (c.donnees.apercus || {})[nom],
  });
}

/* Titre d'ouverture en lignes animées par le projet (data-anime="gsap" sur le h1 seulement : leçon creative-keys-2). */
export function titreLignes(lignes, { classe = 'titre-ouverture', balise = 'h1' } = {}) {
  return html`${brut(`<${balise} class="${classe}" data-anime="gsap">`)}${lignes.map((l) => html`<span class="ligne-masque"><span class="ligne">${l}</span></span>`)}${brut(`</${balise}>`)}`;
}

export const fleche = brut('<svg class="fleche" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');

/* Pictogrammes de la science (tracés qui se dessinent, data-fx="trace"). */
export const glyphes = {
  memoire: '<path d="M12 40 C12 20 28 10 40 18 C52 10 68 20 68 40 C68 58 52 68 40 62 C28 68 12 58 12 40 Z"/><path d="M40 18 V62 M26 30 C32 34 32 44 26 50 M54 30 C48 34 48 44 54 50"/>',
  recit: '<path d="M10 56 C24 20 40 64 52 34 S70 22 72 18"/><circle cx="72" cy="18" r="4"/><circle cx="10" cy="56" r="4"/>',
  sens: '<circle cx="40" cy="40" r="10"/><circle cx="40" cy="40" r="21"/><circle cx="40" cy="40" r="32"/>',
  milieu: '<path d="M40 70 V36 M40 50 C30 44 24 36 26 24 C36 26 42 34 40 46 M40 42 C48 34 56 32 62 34 C60 44 52 50 40 50"/><path d="M14 70 H66"/>',
};
