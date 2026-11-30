# Rapport d’audit

Projet : `stardust-immersive-maquette` · 26/11/2026 15:13:20 · 22 min · 11 page(s) · audit standard

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261126-135149-standard` · version ?v=1
- Échecs : **8**
- À regarder : **37**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (7), mesures (121), balayage (10), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (4), liens vers la page en cours (10), changements de hauteur (5), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (10), souris immobile (5), vitesse (10), captures (1)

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
| 20261126-131945-rapide-cible | rapide | /work,/work/leap,/work/scrpt,/about,/contact,/404 | toutes | 43 | 23 | 1 | échecs |
| **20261126-135149-standard** (celle-ci) | standard | toutes | toutes | 8 | 37 | 1 | échecs |

## Échecs

### débordement horizontal (4)

- **débordement horizontal** — `/` — main#contenu > section.mots:nth-of-type(4) > div.mots-bandeau > p:nth-of-type(1) « From strategy From strategy From strategy » — page large de 2967 px pour un écran de 1366 px _(1366×768 sansJs)_
- **débordement horizontal** — `/` — section.mots:nth-of-type(4) > div.mots-bandeau > p:nth-of-type(1) > span:nth-of-type(2) « From strategy » — dépasse aussi à droite _(1366×768 sansJs)_
- **débordement horizontal** — `/` — section.mots:nth-of-type(4) > div.mots-bandeau > p:nth-of-type(1) > i.mots-sphere:nth-of-type(2) — dépasse aussi à droite _(1366×768 sansJs)_
- **débordement horizontal** — `/` — section.mots:nth-of-type(4) > div.mots-bandeau > p:nth-of-type(1) > span:nth-of-type(3) « From strategy » — dépasse aussi à droite _(1366×768 sansJs)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/work` — section#debut > div.conteneur.work-tete-texte:nth-of-type(1) > div.work-tete-bas > p.work-intro.masque-ecran-bas:nth-of-type(1) « Every project here started with a question: what w » — avec div.conteneur.work-tete-texte:nth-of-type(1) > div.work-tete-bas > p.work-actions:nth-of-type(2) > a.bouton « Browse the projects » _(768×1024 normal)_

### photo faible affichée en grand (3)

- **photo faible affichée en grand** — `/work/generative-intelligence` — div.galerie-cas.galerie-cas--4:nth-of-type(2) > figure.media.galerie-cas-media:nth-of-type(4) > picture > img « A group gathered around drawings laid out on a tab » — gi-table (3/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/work/generative-intelligence` — div.galerie-cas.galerie-cas--4:nth-of-type(2) > figure.media.galerie-cas-media:nth-of-type(4) > picture > img « A group gathered around drawings laid out on a tab » — gi-table (3/5, faible, 48 % de l'écran) : en vignette, ou une meilleure image _(1920×1080 normal)_
- **photo faible affichée en grand** — `/work/generative-intelligence` — div.galerie-cas.galerie-cas--4:nth-of-type(2) > figure.media.galerie-cas-media:nth-of-type(4) > picture > img « A group gathered around drawings laid out on a tab » — gi-table (3/5, faible, 92 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/contact` — 260 × 0 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (23)

- **section sans visuel** — `/` — section#what-we-do « WHAT WE DO From the first idea to lasting impact.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#testimonials « IN THEIR WORDS What our clients say. Testimonial p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/about` — section#beliefs « WHAT WE BELIEVE The world is changing faster than  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/about` — section#approach « OUR APPROACH Imaginative and human. Structured and » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/about` — section#why « WHY STARDUST IMMERSIVE Experiences shape the peopl » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#next-steps « WHAT HAPPENS NEXT A first conversation, then Disco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/facc` — section#context « 01 THE CONTEXT Its members are founders, senior le » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/facc` — section#what-we-built « 03 WHAT WE BUILT The Art of Charismatic Leadership » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/facc` — section#capabilities « 05 CAPABILITIES Workshop Design & Facilitation Lea » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/generative-intelligence` — section#context « 01 THE CONTEXT Gaia ran workshops that blend artis » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/work/generative-intelligence` — section#outcome « 04 THE OUTCOME “A clear, structured, and market-re » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/work/generative-intelligence` — section#capabilities « 05 CAPABILITIES Target Audience Strategy Corporate » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/work/leap` — section#context « 01 THE CONTEXT LEAP had a strong community foundat » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/leap` — section#capabilities « 05 CAPABILITIES Program Direction & Curriculum Des » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/scrpt` — section#context « 01 THE CONTEXT SCRPT aims to help organizations mo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/work/scrpt` — section#what-we-built « 03 WHAT WE BUILT The Power of Your Presence, an im » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/work/scrpt` — section#outcome « 04 THE OUTCOME The capsule showed that immersive,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/work/scrpt` — section#capabilities « 05 CAPABILITIES Immersive Content Creation Narrati » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/work/tiny` — section#context « 01 THE CONTEXT TINY grew out of the curriculum wor » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/work/tiny` — section#capabilities « 05 CAPABILITIES Creative Direction Instructional D » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/work/tiny-treasures` — section#context « 01 THE CONTEXT Tiny Treasures wanted a specialized » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/tiny-treasures` — section#outcome « 04 THE OUTCOME The curriculum became a core part o » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/tiny-treasures` — section#capabilities « 05 CAPABILITIES Artistic Direction & Curriculum De » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### premier écran : aucun bouton principal marqué (data-action-principale) (1)

- **premier écran : aucun bouton principal marqué (data-action-principale)** — `/contact` _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (10)

- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.fpe__carton > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « STEP 1 OF 4 · YOUR PROJECT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(1) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(1) « Children & Education » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(1) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(2) « Brand & Community Experiences » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(2) > a.projet-lien > span.projet-publics:nth-of-type(5) > span « Children & Education » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(3) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(1) « Children & Education » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(3) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(2) « Brand & Community Experiences » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(4) > a.projet-lien > span.projet-publics:nth-of-type(5) > span « Professionals & Organizations » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(5) > a.projet-lien > span.projet-publics:nth-of-type(5) > span « Professionals & Organizations » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(6) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(1) « Professionals & Organizations » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/work` — li.projet:nth-of-type(6) > a.projet-lien > span.projet-publics:nth-of-type(5) > span:nth-of-type(2) « Brand & Community Experiences » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### photo moyenne affichée en très grand (1)

- **photo moyenne affichée en très grand** — `/work/generative-intelligence` — div.galerie-cas.galerie-cas--4:nth-of-type(2) > figure.media.galerie-cas-media:nth-of-type(1) > picture > img « Participants talking around a table during a team  » — gi-equipe (3/5, 73 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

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
- Journal v1 : 4 étape(s) notée(s), 67 min de travail pour 75 min de budget, 32 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 9 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /about, /contact, /work, /work/leap.
- Grille wouahou : point « 1. L’effet signature se manipule » dispensé (config.json) : v11 : objet à manipuler non obligatoire ; la poussière s'ordonne au défilement.
- Grille wouahou : point « 4. Quelque chose relie les sections et les pages » dispensé (config.json) : v11 : l'idée vit à trois endroits seulement (intro, méthode, appel final), sans fil décoratif.
- Grille wouahou : point « 5. Un titre fait l’événement sur chaque page » dispensé (config.json) : v11 : conseil seulement.
- Grille wouahou : point « 6. La scène est un geste du métier » dispensé (config.json) : v11 : conseil seulement.
- Grille wouahou : point « 7. L’action principale a un retour physique » dispensé (config.json) : v11 : conseil seulement.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2816 ms depuis le premier octet
- Ouverture /about (1366×768) : 2798 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2626 ms depuis le premier octet
- Ouverture /work (1366×768) : 2906 ms depuis le premier octet
- Ouverture /work/leap (1366×768) : 2695 ms depuis le premier octet
- Ouverture / (390×844) : 2792 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /about (390×844) : 2734 ms depuis le premier octet
- film de l'ouverture /about 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2656 ms depuis le premier octet
- Ouverture /work (390×844) : 2889 ms depuis le premier octet
- Ouverture /work/leap (390×844) : 2648 ms depuis le premier octet
- Bords de l’écran : 433 images d’intro, 18 de voile et 129 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /work : aucune section épinglée ou plein écran.
- Tient dans l'écran /work/facc : aucune section épinglée ou plein écran.
- Tient dans l'écran /work/generative-intelligence : aucune section épinglée ou plein écran.
- Tient dans l'écran /work/leap : aucune section épinglée ou plein écran.
- Tient dans l'écran /work/scrpt : aucune section épinglée ou plein écran.
- Tient dans l'écran /work/tiny : aucune section épinglée ou plein écran.
- Tient dans l'écran /work/tiny-treasures : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 475, tâche la plus longue 52 ms
- Fluidité /about 1366×768 (molette) : 0 % d'images lentes sur 388, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 129, tâche la plus longue 0 ms
- Fluidité /work 1366×768 (molette) : 0 % d'images lentes sur 280, tâche la plus longue 0 ms
- Fluidité /work/leap 1366×768 (molette) : 0 % d'images lentes sur 296, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1414, tâche la plus longue 0 ms
- Fluidité /about 390×844 (doigt) : 0 % d'images lentes sur 1402, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
- Fluidité /work 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /work/leap 390×844 (doigt) : 0 % d'images lentes sur 1405, tâche la plus longue 0 ms
- Vitesse / : 0.58 s de calcul au chargement (téléphone ralenti).
- Vitesse /about : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /work : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/facc : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/generative-intelligence : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/leap : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/scrpt : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/tiny : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/tiny-treasures : 0.31 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/work,/work/generative-intelligence --seulement=fichiers,mesures
```
