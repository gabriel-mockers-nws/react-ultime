# Next.js (App Router)

Relevé le 2027-01-01 dans https://nextjs.org/docs/app/guides/upgrading/version-16 et /guides/data-security.

## Next 16

- Node 20.9+. `cookies()`, `headers()`, `draftMode()`, `params`, `searchParams` sont asynchrones : `const { id } = await params`.
- `middleware.ts` devient `proxy.ts` (export `proxy`), en Node seulement.
- `revalidateTag(tag, 'max')` exige un profil ; `updateTag(tag)` dans une action pour relire aussitôt son écriture.
- Turbopack par défaut ; une config `webpack` fait échouer le build sans `--webpack`.
- `next lint` retiré et `next build` ne lint plus : lancer ESLint soi-même.

## Serveur : les règles qui évitent les fuites

- Une action serveur est une route publique, appelable par POST direct. Dans **chaque** action : session, droit sur cet objet, validation des arguments. Le contrôle de la page ne la couvre pas.
- Le fichier `'use server'` n'exporte que des actions ; leurs paramètres viennent du client.
- Au composant client, passer les seuls champs affichés (DTO). Un objet de base entier part dans le HTML.
- Lecture des secrets et de la base dans des modules `import 'server-only'`.
- Aucune donnée de requête dans une variable de module : elle passe d'un utilisateur à l'autre (observé). Par requête : `React.cache` ; il compare les arguments par identité, passer des primitives.
- La page et la route API peuvent être empaquetées séparément : des données « en mémoire » diffèrent entre elles. Utiliser une vraie base (observé ; les tests unitaires ne le montrent pas).
- Pas d'écriture pendant le rendu.

## Chargement

- Attentes indépendantes en `Promise.all` ; ce qui est lent derrière `<Suspense>`.
- `next/dynamic` avec `ssr: false` : seulement depuis un composant client.
- Travail après la réponse : `after()`.

## Versions vulnérables (RSC)

Les paquets `react-server-dom-*` 19.0 à 19.2 ont eu une exécution de code à distance (CVE-2025-55182), puis des dénis de service et une fuite de source. Minimum sûr d'après les avis de react.dev : 19.0.4, 19.1.5, 19.2.4. Pour Next : la dernière version corrective de la ligne installée. Projet sous ces seuils : le signaler avant tout autre travail.
https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components
