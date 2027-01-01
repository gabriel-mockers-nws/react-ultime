# État, effets, composants

## Où mettre une donnée

| La donnée | Va dans |
|---|---|
| calculable depuis d'autres | nulle part : une variable au rendu |
| filtre, page ou onglet qu'on demande de partager par lien ou de retrouver | l'URL |
| vient du serveur | le cache de la bibliothèque présente (ou le composant serveur) ; jamais recopiée dans un `useState` |
| change sans devoir redessiner (minuterie, position, drapeau) | `useRef` |
| propre à un composant | `useState`, au plus bas |
| partagée par un sous-arbre | remontée au parent commun, puis contexte si la traversée devient longue |

## Effet : la question

« Qu'est-ce qui, hors de React, doit être synchronisé ? » Aucune réponse : pas d'effet.

| Tentation | À la place |
|---|---|
| `useEffect` qui recopie une prop ou filtre une liste | calcul au rendu, `useMemo` si mesuré coûteux |
| remettre l'état à zéro quand un identifiant change | `key={id}` sur le composant |
| réagir à un clic via un état puis un effet | le gestionnaire d'événement |
| chaîne d'effets qui se déclenchent l'un l'autre | tout calculer dans le gestionnaire |
| prévenir le parent après un changement | appeler `onChange` dans le même gestionnaire |
| s'abonner à une source externe | `useSyncExternalStore` |
| lire la dernière valeur d'une prop sans relancer l'effet | `useEffectEvent` (19.2+) : appelé seulement depuis un effet, absent des dépendances |

Un effet qui met à jour un état qu'il lit écrit sa condition d'arrêt : React n'interrompt pas une boucle `useEffect` (observé : 2 000 tours sans erreur).

Un effet s'exécute deux fois en développement sous `StrictMode` : le nettoyage doit annuler ce que l'effet a fait.

## Rendu

- `key` : un identifiant stable des données. L'index mélange l'état des lignes dès qu'on trie ou supprime.
- Composants déclarés au niveau du module : déclaré dans un autre, il est remonté à chaque rendu et perd sa saisie.
- `{n > 0 && …}` ou un ternaire : `{n && …}` affiche `0`.
- Mise à jour qui dépend de la précédente : forme fonctionnelle `setN((n) => n + 1)`.
- Ni écriture de ref, ni mutation, ni effet de bord pendant le rendu.
- `useState` initialisé depuis une prop ne la suit pas.
- Un champ reste contrôlé ou non contrôlé toute sa vie : `value={x ?? ''}`.

## API de composants

Un troisième booléen qui change l'affichage appelle la composition : `children`, variantes nommées ou composants composés. Éléments HTML natifs d'abord (`button`, `label`, `dialog`), en transmettant leurs props et `ref`.
