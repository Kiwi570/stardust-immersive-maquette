# Rapport d’audit

Projet : `stardust-immersive-maquette` · 30/11/2026 15:06:58 · 1 min · 3 page(s) · audit standard ciblé sur /work/facc,/contact,/ (étapes : mesures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261130-140546-standard-cible-partiel` · version ?v=2
- Échecs : **1**
- À regarder : **3**
- Non lancé : **0**
- Contrôles passés : mesures (33), balayage (3)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-134104-standard | standard | toutes | toutes | 11 | 15 | 1 | échecs |
| **20261130-140546-standard-cible-partiel** (celle-ci) | standard | /work/facc,/contact,/ | mesures | 1 | 3 | 0 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/contact` — div.conteneur.contact-grille > div.contact-gauche:nth-of-type(1) > p.contact-actions:nth-of-type(3) > a.bouton « Start your request » _(1366×768 normal, 1366×768 sansWebgl)_

## À regarder

### section sans visuel (3)

- **section sans visuel** — `/contact` — section#next-steps « WHAT HAPPENS NEXT A first conversation, then Disco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/facc` — section#context « CLIENT The French-American Chamber of Commerce – N » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/work/facc` — section#what-we-built « 03 WHAT WE BUILT The Art of Charismatic Leadership » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

## Non lancé

Tout a été lancé.


## Repères

- Audit standard : étapes lourdes sur /, /contact, /work/facc.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/contact --seulement=fichiers,mesures
```
