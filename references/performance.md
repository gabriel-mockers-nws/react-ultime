# Performance

## Ordre d'impact

1. Attentes en cascade (réseau, serveur).
2. Poids du JavaScript initial : imports directs, chargement différé de ce qui est lourd et rare.
3. Travail serveur et données sérialisées vers le client.
4. Rendus inutiles : descendre l'état, isoler, puis seulement mémoriser. `useDeferredValue` n'aide que si l'enfant lent est `memo` (ou compilé).
5. Micro-optimisations JavaScript : neutres ou perdantes sur 10 éléments.

Détail des 70 règles : la skill `vercel-react-best-practices` si elle est installée.

## Mesurer

Build de production, onglet visible, volume réaliste puis pire volume. Une mesure sans écart met d'abord la mesure en doute : vérifier que le travail a bien eu lieu (compter les éléments affichés ; un compilateur peut supprimer une donnée inutilisée).

## Seuils observés

Une seule machine (16 Go, React 19.3.1, Chromium, production, 2027-01-01) : des ordres de grandeur, à remesurer.

| Sujet | Sans souci | Problème |
|---|---|---|
| Lignes montées | 5 000 : 74 ms | 20 000 : 0,35 s ; 100 000 : 1,9 s |
| Profondeur de composants, navigateur | des centaines | plantage vers 9 500 |
| Profondeur, Node + jsdom | | vers 6 200 ; 2 400 en développement |
| Éléments imbriqués dans le DOM (avec ou sans React) | 700 niveaux | l'onglet plante à 1 000 : bien avant la limite de React |
| Rendu serveur | 100 000 éléments : 0,1 s | 4 millions : mémoire épuisée en développement |
| 5 millions de `setState` groupés | 2 rendus | 1,1 Go |

## Longues listes

Au-delà de quelques milliers de lignes : paginer (`assets/Pagination.tsx`) ou virtualiser (avec la bibliothèque du projet, sinon demander avant d'en ajouter une).

`content-visibility: auto` sur chaque ligne accélère le montage mais, dans Chromium, rend la **suppression** quadratique, aussi en DOM pur : 149 ms à 5 000 lignes, 1,8 s à 20 000, 21 s à 50 000. L'employer sur des blocs peu nombreux, et mesurer le démontage et le filtrage, pas seulement le montage.
