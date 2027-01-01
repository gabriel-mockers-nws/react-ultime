# Interface : ni cassée, ni générique

Si `frontend-orchestrator` ou `frontend-design` est installée, l'appeler pour la direction. Sinon, cette fiche suffit.

## Avant

- Jetons et composants existants d'abord. En créer seulement s'il n'y en a pas.
- Nommer l'action principale du visiteur ; une par écran.
- Matière réelle seulement : aucun chiffre, témoignage, logo, client ni fonction inventés. Ce qui manque se liste.

## Plancher

- `button` pour agir, `a` pour naviguer, `label` lié à chaque champ ; ARIA en complément seulement.
- Clavier complet, focus visible ; après ouverture ou fermeture d'un dialogue, le focus va au bon endroit (`<dialog>` natif si possible).
- Contraste 4,5:1 (texte), 3:1 (contrôles) ; rien signalé par la couleur seule ; cibles d'au moins 24 px.
- Messages d'état annoncés (`role="status"`, `role="alert"`), à une place réservée.
- Pas de défilement horizontal à 390, 768 et 1440 px.
- `prefers-reduced-motion` respecté ; animer `transform` et `opacity`.
- Aucun bouton, lien ou formulaire sans effet réel ; pas de « envoyé » sans requête.

## Réflexes de page générée (à justifier ou retirer)

Rangée de grands chiffres, pastille au-dessus du titre, trois cartes identiques avec icônes, même rayon et même ombre partout, dégradés et halos décoratifs, emoji en puces, étiquettes en capitales sur chaque bloc, une apparition en fondu par section. Corriger un réflexe par le réflexe voisin (fond crème et serif italique, tout en monospace) ne règle rien : chaque choix doit s'expliquer en une phrase par le sujet.

## Texte

Verbes concrets, le même du bouton au message de réussite. Une erreur dit ce qui s'est passé et quoi faire. En français : espace insécable avant `: ; ! ?`, guillemets « ».

## Preuve

Regarder des captures aux trois largeurs et parcourir l'écran au clavier. Sans navigateur : le déclarer « non vérifié ».
