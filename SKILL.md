---
name: react-ultime
description: "React et Next.js : écrire, corriger, relire ou accélérer des composants sans les pièges des modèles (effets inutiles, courses, fuites de données serveur, écran générique, listes qui figent). Utiliser pour tout fichier .tsx/.jsx, hook, page, action serveur, interface web React ou migration vers React 19 / Next 16."
---

# React ultime

Deux idées tiennent tout : un **état minimal** (le reste se calcule au rendu) et une **preuve** pour chaque affirmation (test, mesure ou capture).

Skills à appeler au moment utile **si elles sont installées** (sinon, continuer) : `global-efficient-sdd-coding` (spec, budget, dépendances, secrets), `vercel-react-best-practices` (performance, règle par règle), `vercel-composition-patterns` (API de composants), `frontend-orchestrator` ou `frontend-design` (direction visuelle, anti-slop), `tdd`, `diagnosing-bugs`, `security-audit`, `vite`, `vitest`, `tailwind-design-system`. Leurs règles restent chez elles. La consigne de l'utilisateur et les conventions du dépôt priment sur cette skill.

## 1. Lire la pile

Lire `package.json`, le fichier de verrouillage, la config TypeScript et deux composants voisins. Noter les versions réelles de React, du framework, du routeur, de la bibliothèque de données et de style ; si React Compiler est activé.

Version ou API d'une bibliothèque incertaine : lire ses types dans `node_modules` ou sa documentation avant d'écrire. Les API changent entre versions majeures (`@tanstack/react-table` 9, Next 16).

React 19 ou migration : lire `references/react19.md`. Next.js : lire `references/next.md`.

Terminé quand : chaque API que tu vas employer existe dans la version installée.

## 2. Cadrer

Écrire en quelques lignes : l'action principale, les données et leur propriétaire (serveur, URL, composant), les quatre états d'écran (chargement, erreur, vide, contenu), le volume attendu et le pire volume, qui a le droit de faire quoi.

Terminé quand : chaque donnée a un seul propriétaire et le pire volume a un nombre. Correction triviale ou maquette jetable : sauter.

## 3. Écrire

Avant tout état ou effet, lire `references/etat-effets.md`. Les règles à tenir d'emblée :

- Ce qui se calcule depuis les props ou l'état se calcule au rendu.
- Ce qui suit une action de l'utilisateur va dans le gestionnaire. `useEffect` synchronise avec un système extérieur, et se nettoie.
- Toute requête écarte les réponses périmées et affiche son échec.
- Toute donnée qui entre (JSON du réseau, URL, formulaire, stockage) est `unknown` jusqu'à validation, là où elle entre : une API déjà typée reçue en prop n'est pas revalidée par le composant.
- Toute récursion sur des données est bornée ; toute liste sans borne est paginée ou virtualisée.
- Nouvelle dépendance : demander, avec son nom et la raison.

Points de départ testés dans `assets/` (les copier, puis les adapter) : `useRessource.ts` et `VueRessource.tsx` (les quatre états, sans course), `BarriereErreur.tsx`, `stockage.ts`, `aplatir.ts` (arbre profond), `Pagination.tsx` (longue liste), `action-serveur.ts`. La bibliothèque déjà présente dans le projet passe avant eux si elle tient le même contrat (abandon, erreurs, nouvel essai).

Écran visible : lire `references/interface.md`.

Terminé quand : les quatre états sont atteignables et chaque règle de gestion a un test.

## 4. Performance

Seulement sur un symptôme mesuré, un volume connu ou une demande : lire `references/performance.md`, mesurer, changer une chose, remesurer.

Terminé quand : chaque optimisation gardée a son chiffre avant et après.

## 5. Prouver

Passer `references/controle.md`. Quand un symptôme résiste, le chercher dans `references/pieges.md`.

Terminé quand : chaque ligne est cochée ou déclarée « non vérifié », avec la raison.

## 6. Rendre compte

Ce qui a été fait, ce qui a été prouvé et comment, ce qui reste non vérifié.
