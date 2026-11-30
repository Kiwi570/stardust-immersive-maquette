# Rapport d’audit

Projet : `stardust-immersive-maquette` · 30/11/2026 15:13:51 · 6 min · 6 page(s) · audit standard ciblé sur /,/contact,/work,/work/leap,/work/facc,/work/tiny (étapes : fichiers, mesures, parcours)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261130-140749-standard-cible-partiel` · version ?v=2
- Échecs : **3**
- À regarder : **6**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (66), balayage (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (4), liens vers la page en cours (6), changements de hauteur (6)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-134104-standard | standard | toutes | toutes | 11 | 15 | 1 | échecs |
| 20261130-140546-standard-cible-partiel | standard | /work/facc,/contact,/ | mesures | 1 | 3 | 0 | échecs |
| **20261130-140749-standard-cible-partiel** (celle-ci) | standard | /,/contact,/work,/work/leap,/work/facc,/work/tiny | fichiers, mesures, parcours | 3 | 6 | 0 | échecs |

## Échecs

### accessibilité (axe) : color-contrast (3)

- **accessibilité (axe) : color-contrast** — `/work/facc` — a[data-action-principale=""] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_
- **accessibilité (axe) : color-contrast** — `/work/leap` — a[data-action-principale=""] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_
- **accessibilité (axe) : color-contrast** — `/work/tiny` — a[data-action-principale=""] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (5)

- **section sans visuel** — `/contact` — section#next-steps « WHAT HAPPENS NEXT A first conversation, then Disco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/facc` — section#context « CLIENT The French-American Chamber of Commerce – N » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/facc` — section#what-we-built « 03 WHAT WE BUILT The Art of Charismatic Leadership » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/leap` — section#context « CLIENT A learning center in New York offering home » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/tiny` — section#context « CLIENT An EdTech concept for families, developed w » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 1 étape(s) notée(s), 104 min de travail pour 40 min de budget, 0 min d’attente de l’utilisateur.
- Journal : « audit UX et design complet (document) » 104 min pour 40 prévues.
- Audit standard : étapes lourdes sur /, /contact, /work, /work/facc, /work/leap, /work/tiny.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/work/facc,/work/leap,/work/tiny --seulement=fichiers,mesures
```
