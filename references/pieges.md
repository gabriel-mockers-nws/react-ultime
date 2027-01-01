# Pièges observés

Reproduits avec React 19.3.1, Node 26 et Chromium (2027-01-01), sauf mention.

| Symptôme | Cause | Règle |
|---|---|---|
| Plus rien ne s'affiche, même dans une nouvelle racine, sans erreur | débordement de pile pendant un rendu `flushSync` | borner la profondeur ou mettre à plat sans récursion (`assets/aplatir.ts`) ; après un `RangeError`, recharger la page |
| Le processus Node s'arrête malgré `onUncaughtError` | même débordement sans `flushSync` | borner |
| L'onglet plante à l'affichage d'un fil de réponses | environ 1 000 listes imbriquées dans le DOM (Chromium intégré ; aussi en DOM pur, 700 passe) | mettre à plat et paginer (`assets/aplatir.ts`, `assets/Pagination.tsx`) |
| Onglet figé, aucune erreur | boucle `useEffect` + `setState` | condition d'arrêt écrite |
| Démontage ou filtrage de plusieurs secondes | `content-visibility` sur des milliers de lignes | virtualiser |
| « Invalid hook call », `useState` de `null` | deux copies de React | `npm ls react`, `peerDependencies` |
| `propTypes` muets | React 19 les ignore | TypeScript et validation à la frontière |
| `findDOMNode is not a function` | `react-transition-group` sans `nodeRef` | passer `nodeRef` |
| `ERESOLVE` à l'installation | bibliothèque limitée à React 18 (`react-beautiful-dnd`) | en choisir une maintenue ; `--force` masque le problème |
| `getCoreRowModel is not a function` | API de `@tanstack/react-table` 9 | lire la version installée |
| Élément React refusé | bibliothèque précompilée pour React ≤ 18 | la mettre à jour |
| « Chargement… » éternel | promesse rejetée non traitée | état d'erreur et nouvel essai |
| Écran planté sur des données stockées | `JSON.parse` cru sur parole | valider (`assets/stockage.ts`) |
| Exception à la lecture du stockage | stockage bloqué ou plein | `try/catch` |
| Un effet relancé à chaque rendu | défaut `= []` ou `= {}` dans les props | constante au niveau du module |
| Données d'un autre utilisateur | variable de module côté serveur | état par requête |
| Tests verts, données différentes dans le navigateur | page et route API empaquetées séparément (Next) | base partagée ; essayer l'application |
