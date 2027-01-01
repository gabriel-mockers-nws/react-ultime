# react-ultime

**Une skill pour Claude Code qui aide à écrire, relire et accélérer du React et du Next.js.**

![React 19](https://img.shields.io/badge/React-19-149eca) ![Licence MIT](https://img.shields.io/badge/licence-MIT-blue) ![Claude Code](https://img.shields.io/badge/Claude%20Code-skill-5a4fcf)

Elle tient à deux idées : un **état minimal** (le reste se calcule au rendu) et une **preuve** pour chaque affirmation (test, mesure ou capture).

## La démarche

```mermaid
flowchart LR
  A[Lire la pile] --> B[Cadrer] --> C[Écrire] --> D[Performance<br/>si mesurée] --> E[Prouver] --> F[Rendre compte]
```

| Étape | Terminé quand |
|---|---|
| 1. Lire la pile | chaque API employée existe dans la version installée |
| 2. Cadrer | chaque donnée a un propriétaire, le pire volume a un nombre |
| 3. Écrire | les quatre états d'écran sont atteignables et chaque règle a un test |
| 4. Performance | chaque optimisation gardée a son chiffre avant et après |
| 5. Prouver | chaque contrôle est fait ou déclaré non vérifié |
| 6. Rendre compte | le fait, le prouvé et le non vérifié sont séparés |

## Installation

Il faut [Claude Code](https://claude.com/claude-code) et Git.

Windows (PowerShell) :

```powershell
git clone https://github.com/gabriel-mockers-nws/react-ultime "$env:USERPROFILE\.claude\skills\react-ultime"
```

macOS et Linux :

```bash
git clone https://github.com/gabriel-mockers-nws/react-ultime ~/.claude/skills/react-ultime
```

Ouvrez ensuite une nouvelle session.

## Utilisation

```text
/react-ultime ajoute une liste de réservations avec recherche et formulaire
```

Claude peut aussi l'appeler de lui-même dès qu'une tâche touche à du React. D'autres skills sont citées (performance, anti-slop, tests, sécurité) : elles sont facultatives.

## Contenu du dépôt

| Fichier | Rôle |
|---|---|
| `SKILL.md` | les six étapes et les règles à tenir d'emblée |
| `references/etat-effets.md` | où mettre une donnée, quand écrire un effet |
| `references/react19.md` | ce qui est retiré, ce qu'il faut employer |
| `references/next.md` | Next 16, sécurité côté serveur, versions vulnérables |
| `references/performance.md` | ordre d'impact, mesure, seuils observés |
| `references/interface.md` | accessibilité et réflexes d'écran générique |
| `references/controle.md` | liste à passer avant de conclure |
| `references/pieges.md` | symptômes rencontrés, causes et règles |
| `assets/` | chargement sans réponses périmées, écran à quatre états, barrière d'erreur, stockage validé, arbre mis à plat, pagination, cœur d'action serveur |

## Ce qui a été essayé

Les fichiers de `assets/` ont passé les types, le lint et des tests dans le projet d'entraînement (ces tests ne sont pas dans ce dépôt).

Un même exercice (réservation de salles) a été codé deux fois par des agents sans mémoire : l'un avec la skill seule, l'autre sans aucune skill.

| | Avec la skill | Sans |
|---|---|---|
| 23 tests de correction communs | 23 réussis | 23 réussis |
| Fil de 20 000 réponses imbriquées | réussi | l'onglet plante dès 1 000 |
| Durée | 217 s | 86 s |
| Jetons | 92 000 | 75 000 |

À lire avec prudence : un seul essai de chaque côté, et les tests ont été écrits par le même assistant que la skill. L'écart observé est faible et coûte du temps.

## Limites connues

- La version actuelle a été corrigée après cet essai et n'a pas été réessayée.
- Next.js, la migration vers React 19 et le travail visuel n'ont pas été mis à l'épreuve par cet essai.
- Les seuils de performance viennent d'une seule machine : ce sont des ordres de grandeur.
- Les versions et les failles citées ont été relevées le 2027-01-01 sur react.dev et nextjs.org. Vérifiez-les si vous lisez ceci plus tard.
- Aucune relecture par un second modèle.

## Licence

[MIT](LICENSE).
