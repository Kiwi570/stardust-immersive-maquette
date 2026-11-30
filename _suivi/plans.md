# Plans v1 — Stardust Immersive · direction A « From stardust to structure »

Décisions (26 nov. 2026) : direction A · périmètre accueil, Work, 6 études de cas (un modèle), About, Contact, 404 · anglais seul · vraies photos en moyen, Grok en grand · pas de son.

## Palette et typographie
- Fond porcelaine #F6F3EE · texte encre #1B1733 · second fond nuit d'encre #14122B (bande du prix, méthode, ouverture des études de cas, appel final, pied) · accent cobalt #2F3FE0 (boutons, un mot par titre) ; sur nuit : lilas #AAB4FF.
- Poussière : pêche #FFC9A3, lilas #C7BDFF, menthe #A8EAD6, cobalt — réservée aux trois moments de l'idée.
- Syne 700/800 (titres) · Instrument Serif italique (le mot clé) · Instrument Sans 400/500/600 (texte).
- Voile : vague, nuit d'encre, logo au centre, nom de la page.

## Plan du site (une ligne par page)
- Accueil : titre scindé + grand cadre d'image arrondi entouré de poussière → prix WXO et logos → What we do → From strategy to experience (mots géants) → trois publics → projets phares → méthode épinglée → science → témoignages → fondatrice → appel final.
- Work : titre typographique pleine largeur + ruban des 6 couvertures qui glisse → filtres par public → 6 cartes projets (résultat, capacités) → citation → appel.
- Étude de cas (×6, un modèle) : ouverture sur nuit d'encre, nom du projet en très grand, résultat clé, fiche (client, public, rôle), couverture → contexte et défi → ce qui a été construit → galerie (si photos) → résultat → capacités → projet suivant.
- About : titre centré, image qui s'ouvre jusqu'au plein écran → What we believe (8 capacités qui s'allument) → Who we design for → Our approach → la fondatrice et sa trajectoire → Why Stardust → appel.
- Contact : outil d'abord : titre, e-mail en texte, New York | Paris, image ; formulaire en 3 étapes (intention, vous, message) avec récapitulatif.
- 404 : « This page drifted out of orbit. », sphère et poussière.

## Plan d'animation
Intro (accueil, à chaque arrivée et rechargement, < 3 s) :
- 0,0–0,4 s : écran porcelaine, ~220 grains irisés apparaissent épars.
- 0,4–1,2 s : les grains se rassemblent et dessinent le logo SI (échantillonné depuis l'image du logo).
- 1,2–1,6 s : « Stardust Immersive » s'écrit dessous.
- 1,6–2,3 s : versObjet : le logo glisse jusqu'au cadre d'image (data-iris-centre), le panneau s'ouvre en cercle depuis lui ; les lignes du titre montent.
- 2,3–2,8 s : boutons et information clé (WXO 2026) ; la poussière reste en suspension autour du cadre.

Effets propres (data-effet, liste dans _audit/config.json) :
- poussiere : accueil, ouverture — la poussière flotte autour du cadre puis s'aligne en grille au défilement (de l'idée à la structure).
- methode : accueil, méthode épinglée sur nuit — à chaque étape (Discovery → Measure & Evolve) la poussière prend une forme plus ordonnée : nuage, ligne, figure, structure, pulsation ; le numéro et le texte de l'étape changent. Téléphone : étapes empilées, la forme se joue en entrant à l'écran.
- trajectoire : accueil (fondatrice) et About — courbe qui se trace au défilement : Aerospace engineer → Opera singer → Learning designer.
- rassemblement : appel final (toutes les pages) — la poussière converge vers le bouton Let's talk.
- ouvertures des pages intérieures : couvertures (Work, ruban qui glisse), fiche (études de cas, chiffres et couverture qui se découvrent), plein-ecran (About), carte-formulaire (Contact).

Bibliothèque : lignes (titres), mots-geants (From strategy to experience), cascade (listes de services, capacités), vitesse (cartes projets), parallaxe (trois publics), zoom (couvertures), trace (pictos de la science), ruban CSS des logos avec pause, témoignages en pile (module), formulaire par étapes (module), magnetique sur les boutons.
