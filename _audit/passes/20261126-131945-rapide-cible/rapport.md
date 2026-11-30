# Rapport d’audit

Projet : `stardust-immersive-maquette` · 26/11/2026 14:34:55 · 15 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /work,/work/leap,/work/scrpt,/about,/contact,/404

## Résumé

- Statut : **43 échec(s)**
- Passe : `20261126-131945-rapide-cible` · version ?v=1
- Échecs : **43**
- À regarder : **23**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (7), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (2), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (2), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (10), souris immobile (5), vitesse (5), captures (1)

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

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-131409-rapide | rapide | toutes | toutes | 14 | 13 | 1 | échecs |
| **20261126-131945-rapide-cible** (celle-ci) | rapide | /work,/work/leap,/work/scrpt,/about,/contact,/404 | toutes | 43 | 23 | 1 | échecs |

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

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/404` — div.conteneur.introuvable-grille > div > p.introuvable-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Back to home » _(844×390 normal)_
- **premier écran : bouton principal hors de l’écran** — `/work/leap` — div.conteneur.cas-tete-grille > div.cas-tete-texte > p.cas-actions:nth-of-type(4) > a.bouton « Start a similar project » _(844×390 normal)_

### texte coupé (2)

- **texte coupé** — `/about` — section.about-image:nth-of-type(2) > div > p.about-image-mots:nth-of-type(1) > span:nth-of-type(1) « Learning » — coupé par main#contenu > section.about-image:nth-of-type(2) > div « AI-generated illustration Learning ecosystems » _(390×844 normal, 390×844 sansWebgl)_
- **texte coupé** — `/about` — div > p.about-image-mots:nth-of-type(1) > span:nth-of-type(2) > em « ecosystems » — coupé par main#contenu > section.about-image:nth-of-type(2) > div « AI-generated illustration Learning ecosystems » _(390×844 normal, 390×844 sansWebgl)_

### contraste insuffisant (8)

- **contraste insuffisant** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(1) « Curiosity. » — 1.58:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(2) « Creativity. » — 1.58:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(3) « Adaptability. » — 1.58:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(4) « Communication. » — 1.58:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(5) « Critical thinking. » — 1.58:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(6) « Empathy. » — 1.58:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(7) « Confidence. » — 1.58:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(8) « Human connection. » — 1.58:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### photo faible affichée en grand (5)

- **photo faible affichée en grand** — `/about` — article.pour-carte:nth-of-type(1) > figure.media.pour-media > picture > img « Collage of LEAP classrooms transformed into immers » — leap-classe (3/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/work` — a.projet-lien > figure.media.projet-media > picture > img « Collage of LEAP classrooms transformed into immers » — leap-classe (3/5, faible, 26 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/work/leap` — div.conteneur.cas-tete-grille > figure.media.cas-media > picture > img « Collage of LEAP classrooms transformed into immers » — leap-classe (3/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/work/leap` — div.conteneur.cas-tete-grille > figure.media.cas-media > picture > img « Collage of LEAP classrooms transformed into immers » — leap-classe (3/5, faible, 32 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/work/leap` — div.galerie-cas.galerie-cas--1:nth-of-type(2) > figure.media.galerie-cas-media > picture > img « Collage of a LEAP classroom turned into a woodland » — leap-foret-classe (3/5, faible, 73 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### textes qui se chevauchent (7)

- **textes qui se chevauchent** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(1) « Curiosity. » — avec section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(2) « Creativity. » _(1366×768 normal)_
- **textes qui se chevauchent** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(2) « Creativity. » — avec section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(3) « Adaptability. » _(1366×768 normal)_
- **textes qui se chevauchent** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(3) « Adaptability. » — avec section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(4) « Communication. » _(1366×768 normal)_
- **textes qui se chevauchent** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(4) « Communication. » — avec section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(5) « Critical thinking. » _(1366×768 normal)_
- **textes qui se chevauchent** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(5) « Critical thinking. » — avec section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(6) « Empathy. » _(1366×768 normal)_
- **textes qui se chevauchent** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(6) « Empathy. » — avec section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(7) « Confidence. » _(1366×768 normal)_
- **textes qui se chevauchent** — `/about` — section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(7) « Confidence. » — avec section#beliefs > div.conteneur.croire-grille > ul.capacites-humaines > li:nth-of-type(8) « Human connection. » _(1366×768 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/about` — .capacites-humaines > li:nth-child(1) ; .capacites-humaines > li:nth-child(2) ; .capacites-humaines > li:nth-child(3) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/about` — section#debut > div.conteneur.about-tete-texte > p.about-actions:nth-of-type(3) > span.about-info « Strategy · Design · Implementation · Measurement » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — div.conteneur.contact-grille > div.contact-gauche:nth-of-type(1) > div.contact-coord > p.contact-villes:nth-of-type(3) « New York | Paris » _(844×390 normal, 320×568 sansJs)_

### zone tactile sous 44 px (1)

- **zone tactile sous 44 px** — `/contact` — div.contact-gauche:nth-of-type(1) > div.contact-coord > p:nth-of-type(4) > a.lien-souligne « Stardust Immersive on LinkedIn (opens in a new tab » — 234 × 20 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### contraste sur image (2)

- **contraste sur image** — `/work` — div.couvertures:nth-of-type(2) > div.couvertures-piste > div.couverture:nth-of-type(3) > span « Generative Intelligence » — 2.41:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/work` — div.couvertures:nth-of-type(2) > div.couvertures-piste > div.couverture:nth-of-type(2) > span « TINY » — 1.11:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### ne tient pas dans l’écran (3)

- **ne tient pas dans l’écran** — `/about` — main#contenu > section.about-image:nth-of-type(2) > div > p.about-image-mots:nth-of-type(1) « Learning ecosystems » — coupé en bas de 4 px (à 4 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/about` — main#contenu > section.about-image:nth-of-type(2) > div > p.about-image-mots:nth-of-type(1) « Learning ecosystems » — coupé en bas de 4 px (à 50 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/about` — main#contenu > section.about-image:nth-of-type(2) > div > p.about-image-mots:nth-of-type(1) « Learning ecosystems » — coupé en bas de 4 px (à 96 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (10)

- **section sans visuel** — `/about` — section#beliefs « WHAT WE BELIEVE The world is changing faster than  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/about` — section#approach « OUR APPROACH Imaginative and human. Structured and » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/about` — section#why « WHY STARDUST IMMERSIVE Experiences shape the peopl » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#next-steps « WHAT HAPPENS NEXT A first conversation, then Disco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/work/leap` — section#context « 01 THE CONTEXT LEAP had a strong community foundat » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/work/leap` — section#capabilities « 05 CAPABILITIES Program Direction & Curriculum Des » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/work/scrpt` — section#context « 01 THE CONTEXT SCRPT aims to help organizations mo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/work/scrpt` — section#what-we-built « 03 WHAT WE BUILT The Power of Your Presence, an im » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/work/scrpt` — section#outcome « 04 THE OUTCOME The capsule showed that immersive,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/work/scrpt` — section#capabilities « 05 CAPABILITIES Immersive Content Creation Narrati » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### premier écran : aucun bouton principal marqué (data-action-principale) (1)

- **premier écran : aucun bouton principal marqué (data-action-principale)** — `/contact` _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### texte de contenu sous 13 px (ordinateur) (10)

- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.fpe__carton > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « STEP 1 OF 4 · YOUR PROJECT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(1) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(1) « Children & Education » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(1) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(2) « Brand & Community Experiences » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(2) > a.projet-lien > span.projet-publics:nth-of-type(5) > span « Children & Education » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(3) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(1) « Children & Education » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(3) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(2) « Brand & Community Experiences » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(4) > a.projet-lien > span.projet-publics:nth-of-type(5) > span « Professionals & Organizations » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(5) > a.projet-lien > span.projet-publics:nth-of-type(5) > span « Professionals & Organizations » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(6) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(1) « Professionals & Organizations » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(6) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(2) « Brand & Community Experiences » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/work/leap` — écran différent à la même position après rechargement (32.0 %), voir comparaisons/rechargement-work-leap-*.png _(1366×768)_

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
- Journal v1 : 2 étape(s) notée(s), 12 min de travail pour 30 min de budget, 2 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /about, /contact, /work, /work/leap, /work/scrpt.
- Grille wouahou : point « 1. L’effet signature se manipule » dispensé (config.json) : v11 : objet à manipuler non obligatoire ; la poussière s'ordonne au défilement.
- Grille wouahou : point « 4. Quelque chose relie les sections et les pages » dispensé (config.json) : v11 : l'idée vit à trois endroits seulement (intro, méthode, appel final), sans fil décoratif.
- Grille wouahou : point « 5. Un titre fait l’événement sur chaque page » dispensé (config.json) : v11 : conseil seulement.
- Grille wouahou : point « 6. La scène est un geste du métier » dispensé (config.json) : v11 : conseil seulement.
- Grille wouahou : point « 7. L’action principale a un retour physique » dispensé (config.json) : v11 : conseil seulement.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /about (1366×768) : 2816 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2696 ms depuis le premier octet
- Ouverture /work (1366×768) : 2888 ms depuis le premier octet
- Ouverture /work/leap (1366×768) : 2700 ms depuis le premier octet
- Ouverture /work/scrpt (1366×768) : 2644 ms depuis le premier octet
- Ouverture /about (390×844) : 2762 ms depuis le premier octet
- Ouverture /contact (390×844) : 2635 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /work (390×844) : 2892 ms depuis le premier octet
- Ouverture /work/leap (390×844) : 2651 ms depuis le premier octet
- Ouverture /work/scrpt (390×844) : 2644 ms depuis le premier octet
- Bords de l’écran : 423 images d’intro, 17 de voile et 112 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /work : aucune section épinglée ou plein écran.
- Tient dans l'écran /work/leap : aucune section épinglée ou plein écran.
- Tient dans l'écran /work/scrpt : aucune section épinglée ou plein écran.
- Fluidité /about 1366×768 (molette) : 0 % d'images lentes sur 388, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 126, tâche la plus longue 0 ms
- Fluidité /work 1366×768 (molette) : 0 % d'images lentes sur 283, tâche la plus longue 0 ms
- Fluidité /work/leap 1366×768 (molette) : 0 % d'images lentes sur 284, tâche la plus longue 0 ms
- Fluidité /work/scrpt 1366×768 (molette) : 0 % d'images lentes sur 242, tâche la plus longue 0 ms
- Fluidité /about 390×844 (doigt) : 0 % d'images lentes sur 1403, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /work 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /work/leap 390×844 (doigt) : 0 % d'images lentes sur 1403, tâche la plus longue 0 ms
- Fluidité /work/scrpt 390×844 (doigt) : 0 % d'images lentes sur 1386, tâche la plus longue 0 ms
- Vitesse /about : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /work : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/leap : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/scrpt : 0.32 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,ecran
```
