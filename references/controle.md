# Contrôle avant de conclure

Lancer les commandes du projet (`package.json`), pas des commandes supposées.

- [ ] Types (`tsc --noEmit`), lint avec `eslint-plugin-react-hooks`, tests, build de production.
- [ ] Chaque nouveau test a été vu échouer (code cassé exprès) : un test écrit après coup peut passer quoi qu'il arrive. Méthode : copier le fichier, casser une seule ligne (retirer une garde, inverser une condition), lancer son test, restaurer la copie. Un test resté vert est à renforcer.
- [ ] Tests sur le comportement visible (rôles, texte), pas sur les détails internes.
- [ ] Les quatre états vus ; échec réseau simulé ; double clic sur l'envoi.
- [ ] Application lancée et action principale faite dans un navigateur, console sans erreur. Les tests jsdom ne montrent ni la mise en page ni l'empaquetage.
- [ ] Entrées hostiles : vide, très long, caractères spéciaux, données stockées corrompues, identifiant d'autrui.
- [ ] Aucun secret dans le code client (`NEXT_PUBLIC_`, `VITE_` sont publics) ; pas de `dangerouslySetInnerHTML` sur du contenu non assaini ; URL venue des données limitée à `http(s):` et `mailto:`.
- [ ] Une seule copie de React (`npm ls react`) si une dépendance a été ajoutée.
- [ ] Diff relu : pas de code mort, d'abstraction à usage unique, de dépendance non demandée.

Une case qui ne s'applique pas le dit ; une case non faite dit « non vérifié ».
