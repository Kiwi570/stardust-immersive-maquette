# Stardust Immersive · maquette v1

Maquette de démonstration du futur site de Stardust Immersive (https://www.stardustimmersive.io), direction « From stardust to structure ».
Adresse prévue : https://stardust-immersive-maquette.vercel.app

- Site statique (HTML, CSS, JavaScript), généré depuis `donnees/` par `node outils/generer.mjs`, prêt pour Vercel (cleanUrls).
- Pages : accueil, Our work, 6 études de cas (`/work/leap`, `/work/tiny-treasures`, `/work/tiny`, `/work/generative-intelligence`, `/work/scrpt`, `/work/facc`), About, Contact, 404. Anglais seul, comme le site actuel.
- Pages du site actuel non reprises en v1 : le blog (4 articles d'Anna Cley), disponible en v2.

## Ce que le client doit fournir (à compléter)

| Élément | État dans la maquette |
|---|---|
| Mentions légales (éditeur : Stardust Immersive LLC, adresse du siège, État d'enregistrement, numéro d'identification de la société) | « Legal notice: to be completed » dans le pied de page |
| Politique de confidentialité (formulaire de contact) | « Privacy policy: to be completed » dans le pied de page et sous le formulaire |
| Hébergeur | Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vérifié dans les conditions de Vercel, novembre 2026) |
| Assurance professionnelle, le cas échéant | non affichée |
| Crédits des illustrations générées (12 images Grok utilisées) | mention « AI-generated illustration » sur chaque image, à garder sur le site final |

### Retiré ou remplacé faute d'information

- **Témoignages** : seuls les premiers mots de chaque témoignage sont repris mot pour mot (Alina Nevradakis, Gaia Orion, Darshan Chitrabhanu), avec « … ». Le texte complet est à recopier depuis la page Our Work du site actuel.
- **Téléphone, adresse postale, horaires** : absents du site actuel, donc absents de la maquette. La section « Two offices » donne l'heure locale de New York et de Paris et renvoie vers l'e-mail.
- **Années des projets, chiffres d'impact** : un seul chiffre existe (LEAP : inscriptions doublées en moins d'un an) ; les autres résultats sont repris tels que le site les décrit, sans chiffre inventé.
- **Logos clients** : remis en monochrome (même dessin) pour la bande sombre ; à faire valider par chaque client si besoin.
- **Incohérence relevée** : sur la page About actuelle, le lien e-mail pointe vers info@mysite.com au lieu d'anna@stardustimmersive.io.
- **Photos de banque Wix** (sable, sphères, mains, bureau) : écartées. Les vignettes de blog portant le logo aussi.

## À retirer ou garder à la mise en ligne définitive

- Retirer : la consigne `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`), le formulaire simulé (brancher un vrai envoi), les mentions « to be completed » du pied de page.
- Garder : la mention « AI-generated illustration » sur les images générées.

## Travailler sur la maquette

- Les photos originales du site ne sont pas dans le dépôt (88 Mo) : elles sont dans `~/Downloads/stardust-immersive-recu` sur le Mac ; `recu/grok/` (images Grok) et les fiches `recu/*.json` y sont.

- Textes : `donnees/textes/en.json` ; projets : `donnees/projets.json` ; contenus : `donnees/contenu.json` ; témoignages : `donnees/temoignages.json`.
- Images : `plan-images.json` puis le pipeline de la bibliothèque (`produire.mjs`), qui écrit `assets/images/` et `donnees/images.json`.
- Après toute modification : `node outils/generer.mjs`, puis l'audit `node _audit/audit.mjs`.
- Le numéro de version (`donnees/site.json`, `version`) change à chaque livraison.
