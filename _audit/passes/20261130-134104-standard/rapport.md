# Rapport d’audit

Projet : `stardust-immersive-maquette` · 30/11/2026 15:03:25 · 22 min · 11 page(s) · audit standard

## Résumé

- Statut : **11 échec(s)**
- Passe : `20261130-134104-standard` · version ?v=2
- Échecs : **11**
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

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-grille.conteneur > div.hero-texte > p.hero-info:nth-of-type(3) « Shortlisted · WXO World Experience Awards 2026 » _(320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/contact` — div.conteneur.contact-grille > div.contact-gauche:nth-of-type(1) > p.contact-actions:nth-of-type(3) > a.bouton « Start your request » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/work` — div.conteneur.work-tete-texte > dl.chiffres > div.chiffre:nth-of-type(1) > dt « projects in this portfolio » — avec dl.chiffres > div.chiffre:nth-of-type(1) > dd > span.chiffre-n « 6 » _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/work` — div.conteneur.work-tete-texte > dl.chiffres > div.chiffre:nth-of-type(2) > dt « audiences, one method » — avec dl.chiffres > div.chiffre:nth-of-type(2) > dd > span.chiffre-n « 3 » _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/work` — div.conteneur.work-tete-texte > dl.chiffres > div.chiffre:nth-of-type(3) > dt « worldwide · WXO 2026 shortlist » — avec dl.chiffres > div.chiffre:nth-of-type(3) > dd > span.chiffre-n:nth-of-type(2) « 12 » _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/work` — div.conteneur.work-tete-texte > dl.chiffres > div.chiffre:nth-of-type(4) > dt « offices: New York and Paris » — avec dl.chiffres > div.chiffre:nth-of-type(4) > dd > span.chiffre-n « 2 » _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### accessibilité (axe) : color-contrast (5)

- **accessibilité (axe) : color-contrast** — `/work/facc` — a[data-action-principale=""] — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/work/generative-intelligence` — a[data-action-principale=""] — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/work/scrpt` — a[data-action-principale=""] — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/work/tiny` — a[data-action-principale=""] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/work/tiny-treasures` — a[data-action-principale=""] — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (13)

- **section sans visuel** — `/about` — section#beliefs « WHAT WE BELIEVE The world is changing faster than  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/about` — section#who « WHO WE DESIGN FOR From the classroom to the boardr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/about` — section#approach « OUR APPROACH Imaginative and human. Structured and » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/about` — section#why « WHY STARDUST IMMERSIVE Experiences shape the peopl » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#next-steps « WHAT HAPPENS NEXT A first conversation, then Disco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/facc` — section#context « CLIENT The French-American Chamber of Commerce – N » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/facc` — section#what-we-built « 03 WHAT WE BUILT The Art of Charismatic Leadership » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/generative-intelligence` — section#context « CLIENT Gaia Orion, a Canadian-based artist and cre » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/leap` — section#context « CLIENT A learning center in New York offering home » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/scrpt` — section#context « CLIENT A digital learning platform for L&D profess » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/scrpt` — section#what-we-built « 03 WHAT WE BUILT The Power of Your Presence, an im » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/tiny` — section#context « CLIENT An EdTech concept for families, developed w » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/tiny-treasures` — section#context « CLIENT A wellness daycare in New York for babies,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/work/leap` — écran différent à la même position après rechargement (13.3 %), voir comparaisons/rechargement-work-leap-*.png _(1366×768)_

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
- Ouverture / (1366×768) : 2879 ms depuis le premier octet
- Ouverture /about (1366×768) : 2799 ms depuis le premier octet
- film de l'ouverture /about 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (1366×768) : 2749 ms depuis le premier octet
- Ouverture /work (1366×768) : 2881 ms depuis le premier octet
- film de l'ouverture /work 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /work/leap (1366×768) : 2741 ms depuis le premier octet
- Ouverture / (390×844) : 2793 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /about (390×844) : 2752 ms depuis le premier octet
- Ouverture /contact (390×844) : 2695 ms depuis le premier octet
- Ouverture /work (390×844) : 2881 ms depuis le premier octet
- Ouverture /work/leap (390×844) : 2680 ms depuis le premier octet
- bords de l’écran /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 361 images d’intro, 24 de voile et 210 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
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
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 410, tâche la plus longue 62 ms
- Fluidité /about 1366×768 (molette) : 0 % d'images lentes sur 338, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 139, tâche la plus longue 0 ms
- Fluidité /work 1366×768 (molette) : 2 % d'images lentes sur 226, tâche la plus longue 58 ms
- Fluidité /work/leap 1366×768 (molette) : 0 % d'images lentes sur 294, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1411, tâche la plus longue 50 ms
- Fluidité /about 390×844 (doigt) : 0 % d'images lentes sur 1411, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /work 390×844 (doigt) : 0 % d'images lentes sur 1410, tâche la plus longue 0 ms
- Fluidité /work/leap 390×844 (doigt) : 0 % d'images lentes sur 1402, tâche la plus longue 0 ms
- Vitesse / : 1.01 s de calcul au chargement (téléphone ralenti).
- Vitesse /about : 0.64 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /work : 0.60 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/facc : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/generative-intelligence : 0.53 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/leap : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/scrpt : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/tiny : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /work/tiny-treasures : 0.42 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/contact,/work,/work/facc,/work/generative-intelligence,/work/scrpt,/work/tiny,/work/tiny-treasures --seulement=fichiers,mesures
```
