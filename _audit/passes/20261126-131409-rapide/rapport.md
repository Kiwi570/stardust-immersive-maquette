# Rapport d’audit

Projet : `stardust-immersive-maquette` · 26/11/2026 14:18:19 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **14 échec(s)**
- Passe : `20261126-131409-rapide` · version ?v=1
- Échecs : **14**
- À regarder : **13**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (7), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (2), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (10), souris immobile (1), vitesse (1), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | — dispensé | v11 : objet à manipuler non obligatoire ; la poussière s'ordonne au défilement |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 10 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | — dispensé | v11 : l'idée vit à trois endroits seulement (intro, méthode, appel final), sans fil décoratif |
| 5. Un titre fait l’événement sur chaque page | — dispensé | v11 : conseil seulement |
| 6. La scène est un geste du métier | — dispensé | v11 : conseil seulement |
| 7. L’action principale a un retour physique | — dispensé | v11 : conseil seulement |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (10)

- **image de partage** — `about.html` — fichier introuvable : /assets/partage/about-en.jpg
- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-en.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-en.jpg
- **image de partage** — `work/facc.html` — fichier introuvable : /assets/partage/cas-facc-en.jpg
- **image de partage** — `work/generative-intelligence.html` — fichier introuvable : /assets/partage/cas-generative-intelligence-en.jpg
- **image de partage** — `work/leap.html` — fichier introuvable : /assets/partage/cas-leap-en.jpg
- **image de partage** — `work/scrpt.html` — fichier introuvable : /assets/partage/cas-scrpt-en.jpg
- **image de partage** — `work/tiny-treasures.html` — fichier introuvable : /assets/partage/cas-tiny-treasures-en.jpg
- **image de partage** — `work/tiny.html` — fichier introuvable : /assets/partage/cas-tiny-en.jpg
- **image de partage** — `work.html` — fichier introuvable : /assets/partage/work-en.jpg

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/` — a.vedette.vedette--0:nth-of-type(1) > figure.media.vedette-media > picture > img « Collage of LEAP classrooms transformed into immers » — leap-classe (3/5, faible, 33 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/` — li[data-etape="1"] > .etape-num ; li[data-etape="1"] > p ; li[data-etape="2"] > .etape-num — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_

### accessibilité (axe) : scrollable-region-focusable (1)

- **accessibilité (axe) : scrollable-region-focusable** — `/` — .piliers — Scrollable region must have keyboard access _(390×844 normal)_

### retour arrière : image isolée différente (flash) (1)

- **retour arrière : image isolée différente (flash)** — `/` — à 116 ms (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### clearProps « all » (1)

- **clearProps « all »** — assets/js/modules/formulaire-par-etapes.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 1 de donnees/site.json

### section sans visuel (2)

- **section sans visuel** — `/` — section#what-we-do « WHAT WE DO From the first idea to lasting impact.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/` — section#testimonials « IN THEIR WORDS What our clients say. Testimonial p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### texte de contenu sous 13 px (ordinateur) (6)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-grille.conteneur > figure.media.hero-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.publics-grille:nth-of-type(2) > article.public:nth-of-type(1) > figure.media.public-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.publics-grille:nth-of-type(2) > article.public:nth-of-type(2) > figure.media.public-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.publics-grille:nth-of-type(2) > article.public:nth-of-type(3) > figure.media.public-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.vedettes-grille:nth-of-type(2) > a.vedette.vedette--2:nth-of-type(3) > figure.media.vedette-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#science > div.conteneur.science-grille > figure.media.science-media > figcaption.mention-ia « AI-generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/work` — à 58 ms (différence 21 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (4.2 %), voir comparaisons/rechargement-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Audit rapide : étapes lourdes sur /.
- Grille wouahou : point « 1. L’effet signature se manipule » dispensé (config.json) : v11 : objet à manipuler non obligatoire ; la poussière s'ordonne au défilement.
- Grille wouahou : point « 4. Quelque chose relie les sections et les pages » dispensé (config.json) : v11 : l'idée vit à trois endroits seulement (intro, méthode, appel final), sans fil décoratif.
- Grille wouahou : point « 5. Un titre fait l’événement sur chaque page » dispensé (config.json) : v11 : conseil seulement.
- Grille wouahou : point « 6. La scène est un geste du métier » dispensé (config.json) : v11 : conseil seulement.
- Grille wouahou : point « 7. L’action principale a un retour physique » dispensé (config.json) : v11 : conseil seulement.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2817 ms depuis le premier octet
- Ouverture / (390×844) : 2766 ms depuis le premier octet
- Bords de l’écran : 85 images d’intro, 5 de voile et 19 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 484, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1403, tâche la plus longue 0 ms
- Vitesse / : 0.57 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,films
```
