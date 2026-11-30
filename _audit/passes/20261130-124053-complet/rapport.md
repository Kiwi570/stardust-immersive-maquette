# Rapport d’audit

Projet : `stardust-immersive-maquette` · 30/11/2026 14:21:04 · 40 min · 11 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261130-124053-complet` · version ?v=1
- Échecs : **0**
- À regarder : **29**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (7), mesures (429), balayage (10), films d’ouverture (20), films de transition (20), bords de l’écran (11), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (4), liens vers la page en cours (10), changements de hauteur (10), tient dans l’écran (8), fluidité (20), défilement selon l’appareil (5), mouvement (20), effets du plan (10), souris immobile (10), vitesse (10), captures (1)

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
| 20261126-135149-standard | standard | toutes | toutes | 8 | 37 | 1 | échecs |
| 20261126-141408-standard-cible-partiel | standard | /,/work,/work/generative-intelligence,/contact | fichiers, mesures, parcours, ecran, captures | 0 | 9 | 0 | complet |
| 20261126-142023-complet-partiel | complet | toutes | mesures, ecran | 2 | 23 | 0 | échecs |
| 20261126-143201-complet-cible-partiel | complet | /,/contact | fichiers, mesures | 0 | 4 | 0 | complet |
| **20261130-124053-complet** (celle-ci) | complet | toutes | toutes | 0 | 29 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

### section sans visuel (23)

- **section sans visuel** — `/` — section#what-we-do « WHAT WE DO From the first idea to lasting impact.  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#testimonials « IN THEIR WORDS What our clients say. Testimonial p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/about` — section#beliefs « WHAT WE BELIEVE The world is changing faster than  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/about` — section#approach « OUR APPROACH Imaginative and human. Structured and » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/about` — section#why « WHY STARDUST IMMERSIVE Experiences shape the peopl » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#next-steps « WHAT HAPPENS NEXT A first conversation, then Disco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/facc` — section#context « 01 THE CONTEXT Its members are founders, senior le » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/facc` — section#what-we-built « 03 WHAT WE BUILT The Art of Charismatic Leadership » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/facc` — section#capabilities « 05 CAPABILITIES Workshop Design & Facilitation Lea » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/generative-intelligence` — section#context « 01 THE CONTEXT Gaia ran workshops that blend artis » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/generative-intelligence` — section#outcome « 04 THE OUTCOME “A clear, structured, and market-re » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/generative-intelligence` — section#capabilities « 05 CAPABILITIES Target Audience Strategy Corporate » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/leap` — section#context « 01 THE CONTEXT LEAP had a strong community foundat » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/leap` — section#capabilities « 05 CAPABILITIES Program Direction & Curriculum Des » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/scrpt` — section#context « 01 THE CONTEXT SCRPT aims to help organizations mo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/scrpt` — section#what-we-built « 03 WHAT WE BUILT The Power of Your Presence, an im » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/scrpt` — section#outcome « 04 THE OUTCOME The capsule showed that immersive,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/scrpt` — section#capabilities « 05 CAPABILITIES Immersive Content Creation Narrati » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/tiny` — section#context « 01 THE CONTEXT TINY grew out of the curriculum wor » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/tiny` — section#capabilities « 05 CAPABILITIES Creative Direction Instructional D » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/tiny-treasures` — section#context « 01 THE CONTEXT Tiny Treasures wanted a specialized » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/tiny-treasures` — section#outcome « 04 THE OUTCOME The curriculum became a core part o » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/work/tiny-treasures` — section#capabilities « 05 CAPABILITIES Artistic Direction & Curriculum De » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### transition : changement brusque (1)

- **transition : changement brusque** — `/ → /work` — à 1317 ms (différence 26 %) (films/transition-vers-work-1366.png) _(1366×768 film)_

### lien vers la page en cours (1)

- **lien vers la page en cours** — `/contact` — adresse non mise à jour ( au lieu de #form)

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/work/facc` — écran différent à la même position après rechargement (8.2 %), voir comparaisons/rechargement-work-facc-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/work/generative-intelligence` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-work-generative-intelligence-*.png _(1366×768)_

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
- Journal v1 : 7 étape(s) notée(s), 116 min de travail pour 153 min de budget, 32 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 9 min pour 5 prévues.
- Journal : « audit, regard neuf et corrections » 42 min pour 33 prévues.
- Grille wouahou : point « 1. L’effet signature se manipule » dispensé (config.json) : v11 : objet à manipuler non obligatoire ; la poussière s'ordonne au défilement.
- Grille wouahou : point « 4. Quelque chose relie les sections et les pages » dispensé (config.json) : v11 : l'idée vit à trois endroits seulement (intro, méthode, appel final), sans fil décoratif.
- Grille wouahou : point « 5. Un titre fait l’événement sur chaque page » dispensé (config.json) : v11 : conseil seulement.
- Grille wouahou : point « 6. La scène est un geste du métier » dispensé (config.json) : v11 : conseil seulement.
- Grille wouahou : point « 7. L’action principale a un retour physique » dispensé (config.json) : v11 : conseil seulement.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2878 ms depuis le premier octet
- Ouverture /about (1366×768) : 2786 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2702 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /work (1366×768) : 2885 ms depuis le premier octet
- Ouverture /work/facc (1366×768) : 2660 ms depuis le premier octet
- film de l'ouverture /work/facc 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /work/generative-intelligence (1366×768) : 2654 ms depuis le premier octet
- Ouverture /work/leap (1366×768) : 2670 ms depuis le premier octet
- Ouverture /work/scrpt (1366×768) : 2642 ms depuis le premier octet
- Ouverture /work/tiny (1366×768) : 2660 ms depuis le premier octet
- Ouverture /work/tiny-treasures (1366×768) : 2676 ms depuis le premier octet
- Ouverture / (390×844) : 2776 ms depuis le premier octet
- Ouverture /about (390×844) : 2802 ms depuis le premier octet
- Ouverture /contact (390×844) : 2660 ms depuis le premier octet
- Ouverture /work (390×844) : 2891 ms depuis le premier octet
- Ouverture /work/facc (390×844) : 2693 ms depuis le premier octet
- Ouverture /work/generative-intelligence (390×844) : 2684 ms depuis le premier octet
- Ouverture /work/leap (390×844) : 2674 ms depuis le premier octet
- Ouverture /work/scrpt (390×844) : 2668 ms depuis le premier octet
- Ouverture /work/tiny (390×844) : 2673 ms depuis le premier octet
- film de l'ouverture /work/tiny 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /work/tiny-treasures (390×844) : 2686 ms depuis le premier octet
- film de l'ouverture /work/tiny-treasures 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 734 images d’intro, 35 de voile et 223 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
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
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 460, tâche la plus longue 0 ms
- Fluidité /about 1366×768 (molette) : 0 % d'images lentes sur 380, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 144, tâche la plus longue 0 ms
- Fluidité /work 1366×768 (molette) : 0 % d'images lentes sur 288, tâche la plus longue 0 ms
- Fluidité /work/facc 1366×768 (molette) : 0 % d'images lentes sur 237, tâche la plus longue 0 ms
- Fluidité /work/generative-intelligence 1366×768 (molette) : 0 % d'images lentes sur 229, tâche la plus longue 0 ms
- Fluidité /work/leap 1366×768 (molette) : 0 % d'images lentes sur 279, tâche la plus longue 0 ms
- Fluidité /work/scrpt 1366×768 (molette) : 0 % d'images lentes sur 240, tâche la plus longue 0 ms
- Fluidité /work/tiny 1366×768 (molette) : 1 % d'images lentes sur 220, tâche la plus longue 70 ms
- Fluidité /work/tiny-treasures 1366×768 (molette) : 0 % d'images lentes sur 269, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1423, tâche la plus longue 0 ms
- Fluidité /about 390×844 (doigt) : 0 % d'images lentes sur 1415, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /work 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /work/facc 390×844 (doigt) : 0 % d'images lentes sur 1404, tâche la plus longue 0 ms
- Fluidité /work/generative-intelligence 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /work/leap 390×844 (doigt) : 0 % d'images lentes sur 1408, tâche la plus longue 0 ms
- Fluidité /work/scrpt 390×844 (doigt) : 0 % d'images lentes sur 1405, tâche la plus longue 0 ms
- Fluidité /work/tiny 390×844 (doigt) : 0 % d'images lentes sur 1406, tâche la plus longue 0 ms
- Fluidité /work/tiny-treasures 390×844 (doigt) : 0 % d'images lentes sur 1404, tâche la plus longue 0 ms
- Vitesse / : 0.81 s de calcul au chargement (téléphone ralenti).
- Vitesse /about : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.53 s de calcul au chargement (téléphone ralenti).
- Vitesse /work : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/facc : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/generative-intelligence : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/leap : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/scrpt : 0.61 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/tiny : 0.52 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/tiny-treasures : 0.49 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
