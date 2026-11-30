# Rapport d’audit

Projet : `stardust-immersive-maquette` · 30/11/2026 16:18:16 · 22 min · 11 page(s) · audit standard

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261130-145613-standard` · version ?v=2
- Échecs : **0**
- À regarder : **15**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (7), mesures (121), balayage (10), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (4), liens vers la page en cours (10), changements de hauteur (5), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (12), souris immobile (6), vitesse (10), captures (1)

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

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-134104-standard | standard | toutes | toutes | 11 | 15 | 1 | échecs |
| 20261130-140546-standard-cible-partiel | standard | /work/facc,/contact,/ | mesures | 1 | 3 | 0 | échecs |
| 20261130-140749-standard-cible-partiel | standard | /,/contact,/work,/work/leap,/work/facc,/work/tiny | fichiers, mesures, parcours | 3 | 6 | 0 | échecs |
| 20261130-141413-standard-cible-partiel | standard | /work/facc,/work/leap,/work/tiny,/work/scrpt,/work/tiny-treasures,/work/generative-intelligence | fichiers, mesures | 0 | 9 | 0 | complet |
| 20261130-141634-standard | standard | toutes | toutes | 0 | 14 | 1 | complet |
| 20261130-143847-complet-partiel | complet | toutes | mesures, ecran | 0 | 13 | 0 | complet |
| **20261130-145613-standard** (celle-ci) | standard | toutes | toutes | 0 | 15 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (13)

- **section sans visuel** — `/about` — section#beliefs « WHAT WE BELIEVE The world is changing faster than  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/about` — section#who « WHO WE DESIGN FOR From the classroom to the boardr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/about` — section#approach « OUR APPROACH Imaginative and human. Structured and » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/about` — section#why « WHY STARDUST IMMERSIVE Experiences shape the peopl » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#next-steps « WHAT HAPPENS NEXT A first conversation, then Disco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/facc` — section#context « CLIENT The French-American Chamber of Commerce – N » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/facc` — section#what-we-built « 03 WHAT WE BUILT The Art of Charismatic Leadership » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/generative-intelligence` — section#context « CLIENT Gaia Orion, a Canadian-based artist and cre » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/leap` — section#context « CLIENT A learning center in New York offering home » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/scrpt` — section#context « CLIENT A digital learning platform for L&D profess » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/scrpt` — section#what-we-built « 03 WHAT WE BUILT The Power of Your Presence, an im » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/tiny` — section#context « CLIENT An EdTech concept for families, developed w » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/tiny-treasures` — section#context « CLIENT A wellness daycare in New York for babies,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### ouverture : changement brusque (1)

- **ouverture : changement brusque** — `/about` — à 2350 ms (différence 27 %) (films/ouverture-about-1366.png) _(1366×768 film)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 1 étape(s) notée(s), 104 min de travail pour 40 min de budget, 0 min d’attente de l’utilisateur.
- Journal : « audit UX et design complet (document) » 104 min pour 40 prévues.
- Audit standard : étapes lourdes sur /, /about, /contact, /work, /work/leap.
- Grille wouahou : point « 1. L’effet signature se manipule » dispensé (config.json) : v11 : objet à manipuler non obligatoire ; la poussière s'ordonne au défilement.
- Grille wouahou : point « 4. Quelque chose relie les sections et les pages » dispensé (config.json) : v11 : l'idée vit à trois endroits seulement (intro, méthode, appel final), sans fil décoratif.
- Grille wouahou : point « 5. Un titre fait l’événement sur chaque page » dispensé (config.json) : v11 : conseil seulement.
- Grille wouahou : point « 6. La scène est un geste du métier » dispensé (config.json) : v11 : conseil seulement.
- Grille wouahou : point « 7. L’action principale a un retour physique » dispensé (config.json) : v11 : conseil seulement.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2873 ms depuis le premier octet
- Ouverture /about (1366×768) : 2764 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2661 ms depuis le premier octet
- Ouverture /work (1366×768) : 2882 ms depuis le premier octet
- Ouverture /work/leap (1366×768) : 2675 ms depuis le premier octet
- Ouverture / (390×844) : 2849 ms depuis le premier octet
- Ouverture /about (390×844) : 2813 ms depuis le premier octet
- Ouverture /contact (390×844) : 2672 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /work (390×844) : 2897 ms depuis le premier octet
- Ouverture /work/leap (390×844) : 2694 ms depuis le premier octet
- film de l'ouverture /work/leap 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 390 images d’intro, 20 de voile et 201 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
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
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 410, tâche la plus longue 0 ms
- Fluidité /about 1366×768 (molette) : 0 % d'images lentes sur 347, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 137, tâche la plus longue 0 ms
- Fluidité /work 1366×768 (molette) : 1 % d'images lentes sur 232, tâche la plus longue 66 ms
- Fluidité /work/leap 1366×768 (molette) : 0 % d'images lentes sur 290, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1419, tâche la plus longue 0 ms
- Fluidité /about 390×844 (doigt) : 0 % d'images lentes sur 1407, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /work 390×844 (doigt) : 0 % d'images lentes sur 1415, tâche la plus longue 0 ms
- Fluidité /work/leap 390×844 (doigt) : 0 % d'images lentes sur 1408, tâche la plus longue 0 ms
- Vitesse / : 0.67 s de calcul au chargement (téléphone ralenti).
- Vitesse /about : 0.60 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.52 s de calcul au chargement (téléphone ralenti).
- Vitesse /work : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/facc : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/generative-intelligence : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/leap : 0.51 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/scrpt : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/tiny : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/tiny-treasures : 0.41 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
