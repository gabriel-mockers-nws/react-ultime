# React 19.x

Relevé le 2027-01-01 : dernière version stable 19.3 (2026-09-09). Vérifier https://react.dev/versions si la date est loin.

## Retiré en 19 (guide de migration, 2024-04-25)

| Retiré | Remplacer par |
|---|---|
| `propTypes` et `defaultProps` sur les fonctions (ignorés sans message) | types TypeScript, valeurs par défaut des paramètres |
| `ReactDOM.render`, `hydrate`, `unmountComponentAtNode` | `createRoot`, `hydrateRoot`, `root.unmount()` |
| `findDOMNode`, refs en chaîne, ancien contexte | `ref`, `createContext` |
| `act` de `react-dom/test-utils` | `act` de `react` |
| `element.ref` (déprécié) | `element.props.ref` |

Types : `useRef()` exige un argument ; un callback `ref` ne retourne rien d'autre qu'un nettoyage (`ref={(el) => { x = el }}`, avec accolades) ; `JSX` global devient `React.JSX`.
Codemods : `npx codemod@latest react/19/migration-recipe`, `npx types-react-codemod@latest preset-19 <chemin>`.

## À employer

- `ref` est une prop : plus besoin de `forwardRef` pour du neuf.
- `<Contexte value={…}>` sans `.Provider`.
- `use(contexte)` peut être conditionnel. `use(promesse)` suspend : la promesse doit être mise en cache (jamais créée au rendu), sans `try/catch` autour, avec une barrière d'erreur.
- `useActionState(action, initial)` : l'action reçoit `(précédent, charge)` ; l'appeler dans une transition ou par `<form action>` ; renvoyer les erreurs prévues comme état, une exception vide la file.
- `useFormStatus` (de `react-dom`) : dans un enfant du `<form>`, pas dans le composant qui le rend.
- `useOptimistic` pour l'affichage anticipé ; `useTransition` pour l'état d'attente.
- `createRoot(el, { onCaughtError, onUncaughtError })` pour signaler les erreurs.
- 19.2 : `<Activity mode="hidden">` garde l'état, masque en `display:none` et nettoie les effets (couper soi-même vidéo et audio) ; `useEffectEvent`.
- 19.3 : `<ViewTransition>`, `ref` sur `<Fragment>`, `use(browser())`. Vérifier la version installée avant.

## React Compiler

Stable, optionnel. Activé : ne pas ajouter `useMemo`, `useCallback` ou `memo` par réflexe, les garder pour un besoin précis ; laisser ceux qui existent. Absent : mémoriser seulement ce qui est mesuré.
