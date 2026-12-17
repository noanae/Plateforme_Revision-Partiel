/* Découpage des cours en chapitres, rattachement de chaque question à son chapitre, questions ajoutées.
   Chargé après data-algo.js, data-k8s.js, data-asm.js. La bonne réponse reste la première de c[]. */
(function () {
  var D = window.DATA;
  ["algo", "k8s", "asm"].forEach(function (s) { D[s].intro = D[s].cours.shift(); });

  /* ---------------- ALGORITHMIE : 7 chapitres ---------------- */
  D.algo.cours.splice(2, 1,
    { h: "Complexité : compter les opérations", html: `
<p class="lead">On choisit une taille d'entrée n, une opération représentative, puis on compte.</p>
<table><thead><tr><th>Croissance</th><th>Notation</th><th>Exemple</th></tr></thead><tbody>
<tr><td>Constante</td><td>O(1)</td><td>Lire une case par son indice.</td></tr>
<tr><td>Logarithmique</td><td>O(log n)</td><td>Diviser par deux à chaque tour (dichotomie, compteur qui double).</td></tr>
<tr><td>Linéaire</td><td>O(n)</td><td>Parcourir une fois les n éléments.</td></tr>
<tr><td>Quasi linéaire</td><td>O(n log n)</td><td>Un travail proportionnel à n sur un nombre logarithmique de niveaux (tri fusion).</td></tr>
<tr><td>Quadratique</td><td>O(n²)</td><td>Comparer toutes les paires, deux boucles imbriquées.</td></tr>
<tr><td>Exponentielle</td><td>O(2ⁿ)</td><td>Toutes les combinaisons présent/absent de n éléments.</td></tr>
</tbody></table>
<ul>
<li><b>Blocs successifs</b> : on <b>additionne</b>. Deux boucles de n tours l'une après l'autre : 2n.</li>
<li><b>Boucles imbriquées à bornes fixes</b> : on <b>multiplie</b>. 5 tours × 3 tours : 15.</li>
<li><b>Bornes qui varient</b> (<code>j de 1 à i</code>) : on calcule la somme réelle, 1 + 2 + … + n = <b>n(n + 1)/2</b>.</li>
<li><b>Compteur qui double</b> (<code>tant que i &lt; n</code>) : ⌈log₂ n⌉ tours. Pour n = 16 : i vaut 1, 2, 4, 8, soit 4 tours.</li>
<li><b>Terme dominant</b> : à grande taille, 3n² + 5n + 2 se comporte comme n².</li>
<li><b>Temps</b> (nombre d'opérations) ≠ <b>mémoire auxiliaire</b> (utilisée en plus des données d'entrée).</li>
<li><b>Meilleur cas, pire cas, cas moyen.</b> Recherche séquentielle : 1 comparaison au mieux, n au pire (cible à la fin ou absente).</li>
<li><b>Cas moyen</b> : il dépend de la <b>distribution des entrées</b>. Cible présente, positions équiprobables : (1 + n)/2. Deux scénarios : moyenne pondérée, par exemple 0,5 × 8 + 0,5 × 4,5 = 6,25.</li>
<li>Sans hypothèse sur la distribution, on ne peut <b>pas</b> donner de coût moyen.</li>
</ul>` },
    { h: "Mesurer et comparer", html: `
<ul>
<li>Une durée mesurée dépend aussi du <b>langage</b>, de la <b>machine</b>, des <b>données</b> et du <b>bruit</b>.</li>
<li><b>Bon protocole</b> : plusieurs tailles croissantes, mesures <b>répétées</b> (on regarde la médiane), conditions comparables, cas étudiés précisés.</li>
<li><b>Chronométrer seulement l'appel</b> : début après la construction des données et juste avant l'appel ; fin juste après l'appel et avant l'affichage.</li>
<li><b>Comparer deux fonctions</b> : mêmes tableaux et mêmes cibles, scénarios variés (cible au début, à la fin, absente), mêmes tailles, même environnement.</li>
<li><b>Lire des mesures</b> : la durée <b>double</b> quand n double, tendance linéaire ; elle <b>quadruple</b>, tendance quadratique.</li>
<li>On décrit une <b>tendance observée</b>, sans la garantir pour toutes les tailles. Une mesure isolée ne démontre pas une croissance théorique.</li>
<li><b>Recherche séquentielle ou dichotomique</b> : la dichotomie est logarithmique mais exige un tableau trié ; le coût du tri compte s'il faut préparer les données.</li>
<li><b>Détecter un doublon</b> : comparer toutes les paires (quadratique, peu de mémoire) ou table de hachage (linéaire en moyenne, mémoire supplémentaire linéaire).</li>
</ul>` });
  D.algo.chs = [0,0,0,0, 4,4,4,4, 6, 0, 1,1, 0,0, 2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2, 3,3, 1, 3, 1,1,1,1, 2, 5,5,5, 2, 4,4,4,4, 5,5,5,5,5,5, 6,6,6,6,6,6];
  D.algo.qcm.push(
    { ch: 0, q: "Qu'est-ce qu'une précondition ?", c: ["Une hypothèse que les entrées doivent respecter", "La propriété attendue à la sortie", "Une propriété vraie à chaque tour de boucle", "Un test lancé avant le programme"], e: "Exemple : « le tableau est non vide »." },
    { ch: 0, q: "Lequel n'est PAS un cas limite à recenser en priorité ?", c: ["Un tableau de trois valeurs positives distinctes", "Une collection vide", "Des valeurs négatives", "Des doublons ou des données invalides"], e: "C'est le cas « normal ». Les cas limites : vide, valeur absente, négatifs, doublons, données invalides." },
    { ch: 0, q: "À quoi sert le pseudo-code ?", c: ["À décrire la logique indépendamment d'un langage", "À exécuter l'algorithme plus vite", "À remplacer les tests", "À mesurer la complexité"], e: "Séquence, condition, boucle, fonction, avec des noms explicites." },
    { ch: 0, q: "L'énoncé ne dit pas quoi faire d'une valeur manquante. Que faire ?", c: ["Expliciter le choix : ignorer ou signaler une erreur ne sont pas interchangeables", "Toujours l'ignorer, c'est implicite", "Toujours la remplacer par 0", "Ne rien dire, le programme décidera"], e: "Tout choix non imposé par l'énoncé doit être écrit dans la spécification." },
    { ch: 0, q: "Avec la spécification du cours, que renvoie `meilleur_score([aucun, aucun])` ?", c: ["aucun", "0", "Une erreur", "-1"], e: "Aucun score exploitable : le résultat est `aucun`. C'est pour cela qu'on n'initialise pas à 0." },
    { ch: 0, q: "Dans quel ordre travailler ?", c: ["Reformuler, données et résultat, cas limites, stratégie, pseudo-code, tests, puis implémenter", "Coder, puis chercher les cas limites", "Tester, puis écrire la spécification", "Implémenter, puis reformuler le problème"], e: "On prépare les tests avant d'implémenter." },
    { ch: 1, q: "Qu'est-ce qu'une postcondition ?", c: ["La propriété attendue à la sortie de l'algorithme", "Une hypothèse sur les entrées", "La condition d'arrêt d'une boucle", "Le dernier test exécuté"], e: "Précondition à l'entrée, postcondition à la sortie." },
    { ch: 1, q: "Dans la justification d'un invariant, que dit l'étape de conservation ?", c: ["S'il est vrai avant une itération, il reste vrai après", "Il est vrai avant la première itération", "À l'arrêt, il implique le résultat", "La boucle termine toujours"], e: "Initialisation, conservation, conclusion." },
    { ch: 1, q: "Pourquoi une boucle qui parcourt une collection finie en avançant d'un élément termine-t-elle ?", c: ["Le nombre d'éléments restants diminue jusqu'à zéro", "Parce que l'invariant est vrai", "Parce que les tests passent", "Parce que la collection est triée"], e: "Terminaison : une quantité progresse vers une limite." },
    { ch: 1, q: "Invariant de la recherche du maximum : après les i premiers éléments, `meilleur` contient :", c: ["Le maximum des valeurs présentes déjà traitées, ou aucun", "Le maximum de toute la collection", "Le dernier élément lu", "La somme des éléments traités"], e: "À la fin, l'invariant porte sur toute la collection : le résultat est correct." },
    { ch: 1, q: "Que se passe-t-il si on appelle `factorielle(n)` avec n négatif (cas de base n = 0) ?", c: ["La diminution ne mène jamais à 0 : appels sans fin, puis dépassement de la pile", "Elle renvoie 1", "Elle renvoie 0", "Elle renvoie une valeur négative"], e: "D'où la précondition n ≥ 0." },
    { ch: 1, q: "Quel est le cas de base d'une somme récursive sur une collection ?", c: ["La collection vide", "La collection triée", "Un seul appel récursif", "Le plus grand élément"], e: "On traite le premier élément puis on additionne la somme du reste." },
    { ch: 1, q: "Où sont rangés les appels récursifs en attente ?", c: ["Dans la pile d'appels", "Dans une file", "Dans une table de hachage", "Dans le tableau d'entrée"], e: "Une récursion trop profonde dépasse la capacité de la pile." },
    { ch: 2, q: "Lire une case d'un tableau par son indice : quelle croissance ?", c: ["Constante", "Linéaire", "Logarithmique", "Quadratique"], e: "Le nombre d'étapes ne dépend pas de n." },
    { ch: 2, q: "Explorer toutes les combinaisons de présence ou d'absence de n éléments : quelle croissance ?", c: ["Exponentielle", "Quadratique", "Quasi linéaire", "Linéaire"], e: "2ⁿ combinaisons." },
    { ch: 2, q: "Recherche séquentielle avec arrêt dans n éléments : meilleur cas et pire cas ?", c: ["1 comparaison ; n comparaisons", "0 ; n", "1 ; n²", "n/2 ; n"], e: "Pire cas : cible en dernière position ou absente." },
    { ch: 2, q: "Qu'est-ce que la mémoire auxiliaire ?", c: ["La mémoire utilisée en plus des données d'entrée", "La mémoire totale de la machine", "La taille du tableau d'entrée", "La mémoire libérée à la fin"], e: "On distingue le temps et la mémoire auxiliaire." },
    { ch: 2, q: "Un algorithme effectue 3n² + 5n + 2 opérations. Quelle croissance ?", c: ["Quadratique", "Linéaire", "Cubique", "Constante"], e: "À grande taille, le terme qui croît le plus vite domine." },
    { ch: 3, q: "De quoi dépend une durée mesurée, en plus de l'algorithme ?", c: ["Du langage, de la machine, des données et du bruit", "Uniquement de la taille de l'entrée", "Uniquement du nombre de boucles", "De rien d'autre"], e: "C'est pourquoi une mesure ne se confond pas avec une complexité." },
    { ch: 3, q: "Pourquoi répéter les mesures et regarder la médiane ?", c: ["Pour réduire l'effet du bruit sur une mesure isolée", "Pour rendre l'algorithme plus rapide", "Pour changer la complexité", "Pour éviter de tester plusieurs tailles"], e: "Il faut aussi plusieurs tailles et des conditions comparables." },
    { ch: 3, q: "La durée mesurée quadruple chaque fois que la taille double. Quelle tendance ?", c: ["Quadratique", "Linéaire", "Logarithmique", "Constante"], e: "Elle doublerait pour une tendance linéaire." },
    { ch: 3, q: "Une seule mesure sur un petit tableau permet-elle de prédire les performances sur un grand ?", c: ["Non : une mesure isolée ne démontre pas une croissance", "Oui, par une règle de trois", "Oui, si la machine est rapide", "Oui, si le tableau est trié"], e: "Les constantes et les petits termes masquent la croissance à petite taille." },
    { ch: 3, q: "Où placer le début et la fin du chronomètre pour mesurer `somme(t)` ?", c: ["Début après la construction de t, juste avant l'appel ; fin juste après l'appel, avant l'affichage", "Début avant la construction de t ; fin après l'affichage", "Début avant l'appel ; fin après l'affichage", "Début après l'appel ; fin après l'affichage"], e: "On ne chronomètre que ce qu'on veut mesurer." },
    { ch: 4, q: "Qu'est-ce que l'interface d'une structure de données ?", c: ["Les opérations offertes et leur comportement", "L'organisation des données en mémoire", "Le code dans un langage", "L'écran qui l'affiche"], e: "Une même interface peut avoir plusieurs implémentations aux coûts différents." },
    { ch: 4, q: "Insérer un élément au milieu d'un tableau dynamique coûte :", c: ["Un temps linéaire, à cause des décalages", "Un temps constant", "Un temps logarithmique", "Rien, c'est gratuit"], e: "Tous les éléments suivants doivent être décalés." },
    { ch: 4, q: "Pourquoi une liste chaînée ne donne-t-elle pas d'accès direct à son centième élément ?", c: ["Il faut suivre les liens depuis le début, maillon par maillon", "Parce qu'elle est triée", "Parce qu'elle a des collisions", "Parce qu'elle est LIFO"], e: "Chaque élément ne connaît que le suivant." },
    { ch: 4, q: "File sur tableau : retirer la première case décale tout. Quelle solution ?", c: ["Une file circulaire", "Une pile", "Un tri préalable", "Une table de hachage"], e: "Ou toute structure adaptée qui évite le décalage répété." },
    { ch: 4, q: "Pire cas d'une recherche dans une table de hachage ?", c: ["Linéaire, si beaucoup de clés tombent au même endroit", "Constant, toujours", "Logarithmique", "Quadratique"], e: "Constante en moyenne sous des hypothèses favorables." },
    { ch: 4, q: "Quelle propriété un arbre binaire de recherche doit-il conserver ?", c: ["À gauche d'un nœud les clés plus petites, à droite les plus grandes", "Tous les nœuds ont deux enfants", "Les feuilles sont triées par date d'insertion", "La racine est la plus petite clé"], e: "C'est son invariant, à préserver après chaque insertion." },
    { ch: 4, q: "Des impressions doivent être traitées dans leur ordre d'arrivée. Quelle structure ?", c: ["Une file", "Une pile", "Un arbre binaire de recherche", "Une table de hachage"], e: "FIFO : premier entré, premier sorti." },
    { ch: 4, q: "Comment peut-on gérer les collisions d'une table de hachage ?", c: ["Par chaînage", "En triant la table", "En supprimant une des deux clés", "En doublant chaque clé"], e: "Le facteur de charge et le redimensionnement influencent aussi les coûts." },
    { ch: 5, q: "La recherche séquentielle exige-t-elle un tableau trié ?", c: ["Non, elle fonctionne sans tri préalable", "Oui, toujours", "Oui, si le tableau a des doublons", "Seulement sur une liste chaînée"], e: "C'est la dichotomie qui exige un tableau trié." },
    { ch: 5, q: "Pendant une dichotomie, l'intervalle de recherche devient vide. Conclusion ?", c: ["La cible est absente", "Il faut recommencer depuis le début", "La cible est au milieu", "Le tableau n'est pas trié"], e: "C'est la condition d'arrêt en cas d'échec." },
    { ch: 5, q: "Tri par insertion sur un tableau déjà trié : quel temps ?", c: ["Linéaire", "Quadratique", "Quasi linéaire", "Constant"], e: "Chaque élément est déjà à sa place : une comparaison par élément." },
    { ch: 5, q: "Mémoire auxiliaire du tri fusion classique sur tableau ?", c: ["Linéaire", "Constante", "Quadratique", "Logarithmique"], e: "La fusion utilise un espace de travail proportionnel à n." },
    { ch: 5, q: "À quelle condition le tri fusion est-il stable ?", c: ["Si, à égalité, la fusion prend d'abord l'élément de gauche", "Si le tableau est de taille paire", "Si on divise en trois parties", "Il ne peut pas être stable"], e: "Les éléments de même clé gardent alors leur ordre." },
    { ch: 5, q: "Diviser pour régner, c'est :", c: ["Découper en sous-problèmes, les résoudre, puis combiner les résultats", "Faire le meilleur choix local à chaque étape", "Essayer un choix et revenir en arrière", "Mémoriser les résultats déjà calculés"], e: "Le tri fusion en est l'exemple du cours." },
    { ch: 5, q: "Qu'est-ce que la mémoïsation ?", c: ["Stocker à la demande les résultats de sous-problèmes pour les réutiliser", "Trier les données avant de chercher", "Diviser le tableau en deux", "Supprimer les doublons"], e: "L'autre forme de programmation dynamique : remplir une table dans un ordre choisi." },
    { ch: 5, q: "Quand un tri simple comme l'insertion reste-t-il pertinent ?", c: ["Pour de petites collections ou des données presque triées", "Pour de très grandes collections en désordre", "Jamais", "Seulement si la mémoire est illimitée"], e: "On regarde aussi la mémoire, la stabilité et la simplicité." },
    { ch: 5, q: "Que faut-il pour affirmer qu'un algorithme glouton donne la solution optimale ?", c: ["Le démontrer pour le problème considéré", "Le tester sur un exemple", "Rien : un glouton est toujours optimal", "Vérifier qu'il est rapide"], e: "Un seul contre-exemple suffit à invalider la garantie générale." },
    { ch: 6, q: "Différence entre une arête et un arc ?", c: ["Un arc a un sens (graphe orienté) ; une arête n'en a pas", "Un arc a un poids ; une arête n'en a pas", "Une arête relie trois sommets", "Aucune"], e: "Un poids peut représenter une distance ou un coût, orienté ou non." },
    { ch: 6, q: "Qu'est-ce qu'un cycle dans un graphe ?", c: ["Un chemin fermé qui respecte les orientations", "Un sommet sans voisin", "Le plus court chemin", "Une arête de poids nul"], e: "Il revient à son point de départ." },
    { ch: 6, q: "La liste d'adjacence est surtout adaptée :", c: ["Aux graphes peu denses : mémoire en sommets + liens", "Aux graphes où chaque paire est reliée", "Aux graphes sans sommets", "Aux tableaux triés"], e: "La matrice d'adjacence prend une case par paire de sommets." },
    { ch: 6, q: "Dans le parcours en largeur, pourquoi marquer un sommet dès qu'on l'enfile ?", c: ["Pour ne pas le placer plusieurs fois dans la file", "Pour calculer son poids", "Pour trier la file", "Pour le supprimer du graphe"], e: "Chaque sommet est découvert au plus une fois." },
    { ch: 6, q: "Après un parcours en largeur depuis la source, une cible n'a jamais été découverte. Conclusion ?", c: ["Elle n'est pas accessible depuis la source", "Elle est à distance 0", "Le graphe a un cycle", "Il faut relancer le parcours"], e: "Exemple du cours : le sommet isolé F." },
    { ch: 6, q: "Quelle structure utilise le parcours en profondeur ?", c: ["Une pile explicite ou la récursion", "Une file", "Une file de priorité", "Une matrice"], e: "Il explore une branche avant de revenir en arrière." },
    { ch: 6, q: "À chaque étape, l'algorithme de Dijkstra choisit :", c: ["Le sommet non traité de plus petite distance provisoire", "Le dernier sommet découvert", "Un sommet au hasard", "Le sommet qui a le plus de voisins"], e: "Puis il améliore les distances de ses voisins." },
    { ch: 6, q: "Quelle structure accélère la sélection du prochain sommet dans Dijkstra ?", c: ["Une file de priorité", "Une pile", "Une liste chaînée", "Une matrice d'adjacence"], e: "Elle donne rapidement le sommet de plus petite distance provisoire." },
    { ch: 6, q: "Graphe A → B, A → C, B → D, C → D, D → E, et F isolé. Depuis A, distance de E et statut de F ?", c: ["E à distance 3 ; F inaccessible", "E à distance 2 ; F à distance 0", "E à distance 4 ; F à distance 5", "E inaccessible ; F à distance 1"], e: "A (0), B et C (1), D (2), E (3). F n'est jamais découvert." },
    { ch: 6, q: "Comment reconstruire le chemin vers une cible après un parcours en largeur ?", c: ["Remonter les prédécesseurs de la cible jusqu'à la source, puis inverser la liste", "Relancer un parcours depuis la cible", "Trier les sommets par distance", "Lire la file dans l'ordre"], e: "D'où l'intérêt de mémoriser le prédécesseur de chaque sommet." }
  );

  /* ---------------- KUBERNETES : 8 chapitres ---------------- */
  D.k8s.cours.splice(0, 1,
    { h: "Le cluster et son architecture", html: `
<table><thead><tr><th>Terme</th><th>Définition à écrire</th></tr></thead><tbody>
<tr><td><b>Cluster</b></td><td>Ensemble de nœuds pilotés par Kubernetes.</td></tr>
<tr><td><b>Plan de contrôle</b> (control plane)</td><td>Les composants qui gèrent le cluster : API server, etcd, scheduler, controller manager.</td></tr>
<tr><td><b>Nœud</b> (node)</td><td>Machine physique ou virtuelle qui exécute les pods. Les <b>workers</b> exécutent les pods applicatifs.</td></tr>
</tbody></table>
<table><thead><tr><th>Composant</th><th>Où</th><th>Rôle en une ligne</th></tr></thead><tbody>
<tr><td><b>API server</b></td><td>Plan de contrôle</td><td>Porte d'entrée du cluster : <code>kubectl</code> et tous les composants lui parlent.</td></tr>
<tr><td><b>etcd</b></td><td>Plan de contrôle</td><td>Base clé-valeur qui stocke l'état du cluster.</td></tr>
<tr><td><b>Scheduler</b></td><td>Plan de contrôle</td><td>Choisit le nœud de chaque nouveau pod.</td></tr>
<tr><td><b>Controller manager</b></td><td>Plan de contrôle</td><td>Boucles de contrôle : ramène l'état réel vers l'état souhaité.</td></tr>
<tr><td><b>kubelet</b></td><td>Chaque nœud</td><td>Agent qui lance et surveille les conteneurs des pods.</td></tr>
<tr><td><b>kube-proxy</b></td><td>Chaque nœud</td><td>Met en place les règles réseau des Services.</td></tr>
</tbody></table>
<p><b>kind</b> (Kubernetes in Docker) : le cluster de TP ; chaque nœud est un conteneur Docker, d'où les noms <code>cluster-control-plane</code>, <code>cluster-worker</code>, <code>cluster-worker2</code>.</p>` },
    { h: "Pod, namespace, label, manifeste, image", html: `
<table><thead><tr><th>Objet</th><th>Définition à écrire</th></tr></thead><tbody>
<tr><td><b>Pod</b></td><td>Plus petite unité déployable : un ou plusieurs conteneurs qui partagent réseau et volumes.</td></tr>
<tr><td><b>Namespace</b></td><td>Espace de noms qui isole un ensemble de ressources (<code>default</code>, <code>kube-system</code>…).</td></tr>
<tr><td><b>Label</b></td><td>Étiquette clé-valeur posée sur un objet (<code>app: web</code>), utilisée par les sélecteurs.</td></tr>
<tr><td><b>Sélecteur</b></td><td>Filtre sur les labels qui relie un objet (Deployment, Service) aux pods qu'il gère.</td></tr>
<tr><td><b>Manifeste</b></td><td>Fichier YAML qui décrit un objet Kubernetes.</td></tr>
<tr><td><b>Image</b></td><td>Le modèle (application + dépendances) à partir duquel le conteneur est créé.</td></tr>
</tbody></table>
<ul>
<li><b>Champs d'un manifeste</b> : <code>apiVersion</code> (version de l'API, <code>apps/v1</code> pour un Deployment, <code>v1</code> pour un Pod ou un Service), <code>kind</code> (type d'objet), <code>metadata</code> (identité : nom, namespace, labels), <code>spec</code> (état souhaité).</li>
<li><b>Tag</b> : dans <code>nginx:1.27</code>, <code>1.27</code> est l'étiquette, la version de l'image. Sans tag, c'est <code>latest</code>.</li>
<li>Les conteneurs d'un même pod partagent la <b>même adresse IP</b> et peuvent partager des volumes.</li>
</ul>` },
    { h: "Deployment et ReplicaSet", html: `
<ul>
<li><b>Deployment</b> : décrit l'état souhaité (image, nombre de réplicas) ; Kubernetes crée et remplace les pods pour s'y conformer. Il crée un <b>ReplicaSet</b>.</li>
<li><b>ReplicaSet</b> : maintient le bon nombre de pods identiques.</li>
<li><b>Chaîne</b> : Deployment → ReplicaSet → Pods → conteneurs.</li>
</ul>
<pre>apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: nginx
          image: nginx:1.27</pre>
<ul>
<li><b>Lecture</b> : un Deployment nommé <code>web</code> qui maintient 3 pods <code>nginx:1.27</code>.</li>
<li><b>Le label écrit deux fois</b> : <code>selector.matchLabels</code> doit correspondre aux <code>labels</code> du <code>template</code> (le modèle de pod). C'est ainsi que le Deployment reconnaît ses pods.</li>
<li><b>Réparation automatique</b> : si un pod est supprimé, le ReplicaSet en recrée un (nouveau nom, nouvelle IP).</li>
<li><b>Nom d'un pod</b> : <code>web-6b7f9c5d4-x2k8p</code> = nom du Deployment + identifiant du ReplicaSet + identifiant du pod.</li>
<li><b>Mise à jour progressive</b> (rolling update) : changer l'image puis <code>apply</code> remplace les pods petit à petit, sans coupure. <code>kubectl rollout undo</code> revient en arrière.</li>
<li><b>Changer le nombre de pods</b> : modifier <code>replicas</code>, ou <code>kubectl scale deployment web --replicas=5</code>.</li>
</ul>` });
  D.k8s.cours[7].h = "Sécurité et notions en plus";
  D.k8s.chs = [1,0,1,1, 2,2, 3,3,3,3, 4,4,4, 5,5,5,5, 6,6,6, 5, 3, 6, 0,0, 1,1,1, 3,3,3,3,3, 4,4,4, 6, 2,2, 4, 5, 1,1, 6, 3,3, 0,0,0,0, 3,3, 2, 7,7,7, 3, 7,7];
  D.k8s.qcm.push(
    { ch: 0, q: "Quel est le rôle du controller manager ?", c: ["Faire tourner les boucles de contrôle qui ramènent l'état réel vers l'état souhaité", "Stocker l'état du cluster", "Lancer les conteneurs sur le nœud", "Télécharger les images"], e: "Exemple : recréer un pod manquant." },
    { ch: 0, q: "Quel composant met en place les règles réseau des Services sur chaque nœud ?", c: ["kube-proxy", "kubelet", "etcd", "Le scheduler"], e: "kubelet lance les conteneurs ; kube-proxy gère le réseau des Services." },
    { ch: 0, q: "Sur quels nœuds tournent les pods applicatifs ?", c: ["Sur les nœuds de travail (workers)", "Uniquement sur le plan de contrôle", "Dans etcd", "Sur le poste qui lance kubectl"], e: "Le nœud control-plane pilote le cluster." },
    { ch: 0, q: "Qu'est-ce que kind ?", c: ["Kubernetes in Docker : un cluster où chaque nœud est un conteneur Docker", "Un type de Service", "Un champ obligatoire de etcd", "Un registre d'images"], e: "À ne pas confondre avec le champ `kind` d'un manifeste." },
    { ch: 1, q: "Dans un manifeste, que contient `spec` ?", c: ["L'état souhaité de l'objet", "Le nom et les labels", "Le type d'objet", "Les journaux du pod"], e: "kind = type ; metadata = identité ; spec = état souhaité." },
    { ch: 1, q: "Que partagent les conteneurs d'un même pod ?", c: ["Le réseau (même adresse IP) et les volumes", "La même image", "Le même Secret obligatoirement", "Rien"], e: "C'est la définition du pod." },
    { ch: 1, q: "Quels namespaces existent dès la création du cluster ?", c: ["default et kube-system, entre autres", "prod et dev", "web et api", "Aucun"], e: "kube-system contient les composants du cluster." },
    { ch: 1, q: "On écrit `image: nginx` sans tag. Quelle version est utilisée ?", c: ["latest", "1.0", "La plus ancienne", "Aucune : c'est une erreur"], e: "Mieux vaut toujours fixer un tag précis." },
    { ch: 1, q: "Quelle valeur de `apiVersion` pour un Deployment ?", c: ["apps/v1", "v1", "deploy/v2", "k8s/v1"], e: "Pod et Service utilisent v1." },
    { ch: 2, q: "Dans un Deployment, que signifie `replicas: 3` ?", c: ["Kubernetes maintient 3 pods identiques", "Le pod a 3 conteneurs", "Le pod redémarre 3 fois au maximum", "Le cluster a 3 nœuds"], e: "Si un pod disparaît, il est remplacé." },
    { ch: 2, q: "À quoi sert `template` dans un Deployment ?", c: ["C'est le modèle des pods à créer (labels, conteneurs, image)", "C'est le nom du Deployment", "C'est le Service associé", "C'est la liste des nœuds"], e: "Ses labels doivent correspondre à selector.matchLabels." },
    { ch: 2, q: "On change l'image dans le manifeste d'un Deployment, puis `kubectl apply`. Que se passe-t-il ?", c: ["Une mise à jour progressive : les pods sont remplacés petit à petit, sans coupure", "Rien tant qu'on ne supprime pas les pods", "Tous les pods sont supprimés d'un coup", "Le Deployment est renommé"], e: "Rolling update. `kubectl rollout undo` revient à la version précédente." },
    { ch: 2, q: "Dans le nom de pod `web-6b7f9c5d4-x2k8p`, que représente `6b7f9c5d4` ?", c: ["L'identifiant du ReplicaSet", "L'adresse IP du pod", "Le tag de l'image", "L'identifiant du nœud"], e: "Nom du Deployment + ReplicaSet + pod." },
    { ch: 2, q: "Quelle est la bonne chaîne ?", c: ["Deployment → ReplicaSet → Pods", "Pod → Deployment → ReplicaSet", "ReplicaSet → Deployment → Pods", "Service → Pod → Deployment"], e: "Le Deployment pilote un ReplicaSet, qui maintient les pods." },
    { ch: 3, q: "Que renvoie `kubectl get svc` ?", c: ["La liste des Services avec leur type, leur CLUSTER-IP et leurs ports", "La liste des Secrets", "Les journaux du scheduler", "La liste des volumes"], e: "svc = services." },
    { ch: 3, q: "Que fait `kubectl delete -f manifests/` ?", c: ["Supprime les objets décrits par les fichiers du dossier", "Supprime les fichiers YAML du disque", "Supprime tout le cluster", "Redémarre les pods"], e: "L'inverse de apply -f." },
    { ch: 3, q: "À quoi sert `kubectl port-forward` ?", c: ["Ouvrir un port local qui redirige vers un pod ou un Service", "Changer le port d'un conteneur", "Ouvrir un NodePort", "Déplacer un pod vers un autre nœud"], e: "Pratique pour tester depuis son poste." },
    { ch: 3, q: "Que rajoute `-o yaml` à `kubectl get pod NOM` ?", c: ["Le manifeste complet de l'objet au format YAML", "Des colonnes supplémentaires", "Les événements", "Les journaux"], e: "`-o wide` ajoute des colonnes (IP, nœud)." },
    { ch: 3, q: "Un pod reste en Pending. Quelle commande lancer en premier ?", c: ["`kubectl describe pod NOM`, pour lire les événements", "`kubectl logs NOM`", "`kubectl exec -it NOM -- sh`", "`kubectl explain pod`"], e: "Aucun conteneur ne tourne encore : pas de journaux ni de shell possibles." },
    { ch: 4, q: "À quoi correspond la colonne RESTARTS ?", c: ["Au nombre de redémarrages des conteneurs du pod", "Au nombre de réplicas", "Au nombre de nœuds", "Au nombre de mises à jour"], e: "Un nombre qui grimpe signale un conteneur qui plante." },
    { ch: 4, q: "Un pod est `Running` mais READY affiche `0/1`. Qu'est-ce que cela signifie ?", c: ["Le conteneur tourne mais n'est pas encore prêt à recevoir du trafic", "Le pod n'est pas planifié", "L'image est introuvable", "Le pod est supprimé"], e: "Il sera prêt quand sa sonde de disponibilité réussira." },
    { ch: 4, q: "Quelle différence entre `ErrImagePull` et `ImagePullBackOff` ?", c: ["Même cause (image impossible à télécharger) ; BackOff : Kubernetes attend avant de réessayer", "ErrImagePull concerne les Secrets", "ImagePullBackOff signifie que l'image est trop grosse", "Aucun rapport"], e: "Dans les deux cas : vérifier le nom et le tag de l'image." },
    { ch: 4, q: "Un pod Pending affiche IP `<none>` et NODE `<none>`. Pourquoi ?", c: ["Il n'est planifié sur aucun nœud, donc il n'a pas encore d'IP", "Son Service est mal configuré", "Son image est introuvable", "Il est en CrashLoopBackOff"], e: "L'IP est attribuée une fois le pod placé sur un nœud." },
    { ch: 4, q: "`web-6b7f9c5d4-x2k8p` tourne sur cluster-worker et `web-6b7f9c5d4-q9z7m` sur cluster-worker2. Que voit-on ?", c: ["Deux réplicas du même Deployment répartis sur deux nœuds", "Deux Deployments différents", "Deux conteneurs du même pod", "Deux namespaces"], e: "Même préfixe et même identifiant de ReplicaSet." },
    { ch: 4, q: "Que signifie le statut `ContainerCreating` ?", c: ["Le pod est placé sur un nœud ; l'image se télécharge ou les volumes se montent", "Le conteneur a planté", "Aucun nœud n'est disponible", "Le pod est prêt"], e: "Étape normale entre Pending et Running." },
    { ch: 5, q: "Comment un Service sait-il vers quels pods envoyer le trafic ?", c: ["Par son `selector`, qui filtre les pods sur leurs labels", "Par le nom des pods", "Par l'ordre de création", "Par l'adresse IP des nœuds"], e: "Exemple : selector `app: web`." },
    { ch: 5, q: "Qu'apporte un Service de type LoadBalancer ?", c: ["Un répartiteur de charge externe, fourni par le cloud", "Un chiffrement du trafic", "Un stockage persistant", "Un accès limité au cluster"], e: "Il s'ajoute au NodePort et au ClusterIP." },
    { ch: 5, q: "Quel est le type de Service par défaut ?", c: ["ClusterIP", "NodePort", "LoadBalancer", "Ingress"], e: "Accessible seulement dans le cluster." },
    { ch: 5, q: "Service NodePort avec `nodePort: 30080`. Comment y accéder de l'extérieur ?", c: ["Par l'adresse IP d'un nœud, sur le port 30080", "Par l'IP du pod, sur le port 80", "Par la CLUSTER-IP, sur le port 30080", "Par localhost:8080"], e: "Le port est ouvert sur chaque nœud." },
    { ch: 5, q: "Service avec `port: 80` et `targetPort: 8080`. Sur quel port un autre pod appelle-t-il le Service ?", c: ["80 ; le Service transmet au port 8080 du conteneur", "8080", "30080", "443"], e: "port = côté Service ; targetPort = côté conteneur." },
    { ch: 5, q: "Quand le nom court d'un Service (par exemple `web`) suffit-il ?", c: ["Quand l'appelant est dans le même namespace", "Jamais", "Quand le Service est de type NodePort", "Quand le pod est sur le même nœud"], e: "Sinon : web.namespace.svc.cluster.local." },
    { ch: 6, q: "Pourquoi base64 ne protège-t-il pas un Secret ?", c: ["C'est un encodage : il se décode sans aucune clé", "Parce qu'il est trop court", "Parce qu'il est réservé aux images", "Parce qu'il expire"], e: "Un Secret n'est pas chiffré par défaut." },
    { ch: 6, q: "À quoi sert `secretKeyRef` dans un manifeste ?", c: ["À remplir une variable d'environnement avec la valeur d'une clé d'un Secret", "À chiffrer le Secret", "À créer le Secret", "À monter un volume"], e: "L'équivalent pour une ConfigMap : configMapKeyRef." },
    { ch: 6, q: "Rôle de `volumes` et de `volumeMounts` dans un pod ?", c: ["volumes déclare la source (ConfigMap, Secret, PVC) ; volumeMounts indique le dossier dans le conteneur", "volumes indique le dossier ; volumeMounts déclare la source", "Les deux font la même chose", "volumes est pour les Secrets, volumeMounts pour les ConfigMaps"], e: "On déclare, puis on monte." },
    { ch: 6, q: "Différence entre PersistentVolume et PersistentVolumeClaim ?", c: ["PV : le stockage réel. PVC : la demande de stockage faite par l'application", "PV : la demande. PVC : le stockage réel", "PV est chiffré, PVC non", "Aucune"], e: "Le PVC se lie à un PV." },
    { ch: 6, q: "Le PVC d'un pod n'est lié à aucun volume. Dans quel état reste le pod ?", c: ["Pending", "CrashLoopBackOff", "ImagePullBackOff", "Running"], e: "Le pod ne peut pas être planifié tant que son stockage n'est pas disponible." },
    { ch: 6, q: "Lequel va dans une ConfigMap plutôt que dans un Secret ?", c: ["L'adresse d'une API ou un fichier nginx.conf", "Un mot de passe de base de données", "Un jeton d'accès", "Une clé privée"], e: "ConfigMap : configuration non sensible." },
    { ch: 7, q: "Que fait Kubernetes quand la liveness probe d'un conteneur échoue ?", c: ["Il redémarre le conteneur", "Il retire le pod du Service", "Il supprime le Deployment", "Il change de nœud"], e: "La readiness, elle, coupe seulement le trafic." },
    { ch: 7, q: "À quoi servent les `requests` de ressources ?", c: ["Ce sont les ressources garanties, utilisées par le scheduler pour choisir un nœud", "C'est le plafond à ne pas dépasser", "C'est le nombre de requêtes HTTP autorisées", "C'est la taille de l'image"], e: "Les limits sont le plafond." },
    { ch: 7, q: "Qu'est-ce qu'un ServiceAccount ?", c: ["L'identité d'un pod auprès de l'API du cluster", "Un compte utilisateur Linux du nœud", "Un type de Service réseau", "Un Secret chiffré"], e: "On lui donne des droits avec RBAC." },
    { ch: 7, q: "À quoi sert `runAsNonRoot: true` dans un securityContext ?", c: ["À interdire au conteneur de tourner en root", "À chiffrer le conteneur", "À interdire l'accès réseau", "À limiter la mémoire"], e: "Avec readOnlyRootFilesystem et l'absence de conteneur privilégié, c'est une base du durcissement." },
    { ch: 7, q: "Quel objet pour une base de données qui a besoin d'une identité et d'un stockage stables ?", c: ["Un StatefulSet", "Un DaemonSet", "Un Job", "Un ReplicaSet seul"], e: "Chaque pod garde son nom et son volume." },
    { ch: 7, q: "Quel objet lance une tâche planifiée, par exemple chaque nuit ?", c: ["Un CronJob", "Un Deployment", "Un DaemonSet", "Un Service"], e: "Un Job lance une tâche une seule fois." },
    { ch: 7, q: "Sans NetworkPolicy, le trafic entre pods est :", c: ["Entièrement autorisé", "Entièrement bloqué", "Limité au même nœud", "Limité au même Deployment"], e: "D'où l'intérêt des NetworkPolicy en sécurité." },
    { ch: 7, q: "Différence entre Role et ClusterRole ?", c: ["Role : droits dans un namespace. ClusterRole : droits sur tout le cluster", "Role : pour les pods. ClusterRole : pour les nœuds", "Role : lecture. ClusterRole : écriture", "Aucune"], e: "On les attribue avec RoleBinding ou ClusterRoleBinding." },
    { ch: 7, q: "À quoi sert un Ingress ?", c: ["À router le trafic HTTP(S) vers des Services selon le nom d'hôte ou le chemin", "À stocker des certificats", "À planifier les pods", "À remplacer etcd"], e: "Un seul point d'entrée pour plusieurs applications web." }
  );

  /* ---------------- ASSEMBLEUR : 10 chapitres ---------------- */
  D.asm.cours.splice(0, 1,
    { h: "MSP430 : registres et modes d'adressage", html: `
<ul>
<li><b>Architecture</b> : MSP430 de Texas Instruments, microcontrôleur <b>16 bits</b>, <b>little-endian</b>, 16 registres (r0 à r15).</li>
<li><b>Syntaxe</b> : <code>instruction source, destination</code>. <code>mov #0x4400, sp</code> met 0x4400 dans sp.</li>
<li><b>Suffixe .b</b> : l'opération porte sur un <b>octet</b> (8 bits) au lieu d'un mot (16 bits).</li>
<li><b>Little-endian</b> : l'octet de poids faible est stocké en premier. Les octets <code>9c ff</code> forment le mot <b>0xff9c</b>.</li>
</ul>
<table><thead><tr><th>Registre</th><th>Rôle</th></tr></thead><tbody>
<tr><td><code>pc</code> (r0)</td><td>Adresse de la prochaine instruction.</td></tr>
<tr><td><code>sp</code> (r1)</td><td>Pointeur de pile : adresse du sommet de la pile.</td></tr>
<tr><td><code>sr</code> (r2)</td><td>Registre d'état : drapeaux Z (zéro), C (retenue), N (négatif), V (dépassement).</td></tr>
<tr><td><code>cg</code> (r3)</td><td>Générateur de constantes.</td></tr>
<tr><td>r4 à r15</td><td>Usage général. <b>r15</b> : premier argument d'une fonction et valeur de retour.</td></tr>
</tbody></table>
<table><thead><tr><th>Écriture</th><th>Mode</th><th>Sens</th></tr></thead><tbody>
<tr><td><code>#0x9</code></td><td>Immédiat</td><td>La valeur 9 elle-même.</td></tr>
<tr><td><code>r15</code></td><td>Registre</td><td>Le contenu du registre.</td></tr>
<tr><td><code>@r15</code></td><td>Indirect</td><td>La mémoire à l'adresse contenue dans r15.</td></tr>
<tr><td><code>0x2400(r14)</code></td><td>Indexé</td><td>La mémoire à l'adresse 0x2400 + r14.</td></tr>
<tr><td><code>&amp;0x015c</code></td><td>Absolu</td><td>La mémoire à l'adresse 0x015c.</td></tr>
</tbody></table>` },
    { h: "Instructions, drapeaux et sauts", html: `
<table><thead><tr><th>Instruction</th><th>Effet</th></tr></thead><tbody>
<tr><td><code>mov a, b</code></td><td>Copie a dans b. Ne modifie pas les drapeaux.</td></tr>
<tr><td><code>add a, b</code> / <code>sub a, b</code></td><td>b ← b + a / b ← b − a.</td></tr>
<tr><td><code>inc r</code> / <code>decd r</code></td><td>r + 1 / r − 2.</td></tr>
<tr><td><code>clr r</code></td><td>r ← 0.</td></tr>
<tr><td><code>and a, b</code> / <code>bis a, b</code></td><td>ET bit à bit / OU bit à bit (met des bits à 1).</td></tr>
<tr><td><code>cmp a, b</code></td><td>Calcule b − a <b>sans stocker le résultat</b> et met à jour les drapeaux. Z = 1 si a = b.</td></tr>
<tr><td><code>tst r</code></td><td>Compare r à 0 : Z = 1 si r vaut 0. Équivaut à <code>cmp #0, r</code>.</td></tr>
<tr><td><code>jz</code> (ou jeq)</td><td>Saute si Z = 1 : égal, ou résultat nul.</td></tr>
<tr><td><code>jnz</code> (ou jne)</td><td>Saute si Z = 0 : différent, ou résultat non nul.</td></tr>
<tr><td><code>jmp</code></td><td>Saut inconditionnel.</td></tr>
<tr><td><code>call #adr</code></td><td>Empile l'adresse de retour (sp − 2), puis saute à adr.</td></tr>
<tr><td><code>ret</code></td><td>Dépile l'adresse de retour dans pc (sp + 2).</td></tr>
</tbody></table>
<ul>
<li><b>Le couple à reconnaître</b> : une instruction qui positionne les drapeaux (<code>cmp</code>, <code>tst</code>, <code>decd</code>…), puis un saut conditionnel qui les lit.</li>
<li><b>Saut relatif</b> : <code>jnz $-0x8</code> à l'adresse 0x448c saute à 0x448c − 8 = <b>0x4484</b>. Le désassembleur donne aussi la cible : <code>&lt;check_password+0x0&gt;</code>.</li>
<li><b>Taille d'une instruction</b> : 2, 4 ou 6 octets (un mot, plus un mot par valeur immédiate ou décalage).</li>
</ul>` });
  D.asm.cours.forEach(function (c) { c.h = c.h.replace(/^\d+\.\s*/, "").replace(/^Capture : /, ""); if (c.h === "main") c.h = "La fonction main"; c.h = c.h.replace(/^check_password/, "Fonction check_password"); });
  D.algo.cours.forEach(function (c) { c.h = c.h.replace(/^\d+\.\s*/, ""); });
  D.k8s.cours.forEach(function (c) { c.h = c.h.replace(/^\d+\.\s*/, ""); });
  D.asm.chs = [3, 2, 3,3, 4,4,4,4, 8,8,8,8, 5,5,5, 6,6,6,6,6,6, 7,7,7,7, 9,9,9, 0,0,0,0, 1,1, 2,2,2,2, 0,0,0, 1,1, 3, 7, 6, 5, 9,9];
  D.asm.qcm.push(
    { ch: 0, q: "Quelle est la taille des registres du MSP430 ?", c: ["16 bits", "8 bits", "32 bits", "64 bits"], e: "D'où des adresses sur 4 chiffres hexadécimaux." },
    { ch: 0, q: "Que désigne `#0x9` ?", c: ["La valeur immédiate 9", "Le contenu de la mémoire à l'adresse 9", "Le registre r9", "Un saut de 9 octets"], e: "Le # annonce une valeur immédiate." },
    { ch: 0, q: "Que désigne `@r13` ?", c: ["La mémoire à l'adresse contenue dans r13", "Le contenu du registre r13", "L'adresse du registre r13", "La valeur 13"], e: "Adressage indirect." },
    { ch: 0, q: "Que contient le registre sr ?", c: ["Les drapeaux d'état : Z, C, N, V", "Le sommet de la pile", "La prochaine instruction", "La valeur de retour"], e: "sr = status register." },
    { ch: 1, q: "L'instruction `mov` modifie-t-elle les drapeaux ?", c: ["Non", "Oui, toujours", "Seulement Z", "Seulement avec le suffixe .b"], e: "C'est pour cela qu'en 0x4422 le jnz lit le résultat du decd, pas du mov." },
    { ch: 1, q: "À quoi équivaut `tst r15` ?", c: ["`cmp #0, r15`", "`clr r15`", "`mov #0, r15`", "`inc r15`"], e: "tst compare à zéro sans modifier le registre." },
    { ch: 1, q: "Quand `jz` saute-t-il ?", c: ["Quand le drapeau Z vaut 1 : résultat nul, ou opérandes égaux", "Quand le drapeau Z vaut 0", "Toujours", "Quand r15 est négatif"], e: "jnz est l'inverse." },
    { ch: 1, q: "Que fait `jmp $+0xe` ?", c: ["Un saut inconditionnel 14 octets plus loin", "Un saut si Z = 1", "Un appel de fonction", "Rien si r15 = 0"], e: "0xe = 14." },
    { ch: 1, q: "Que fait `add r14, r13` ?", c: ["r13 ← r13 + r14", "r14 ← r14 + r13", "Compare r14 et r13", "Échange r14 et r13"], e: "Le résultat va dans la destination, à droite." },
    { ch: 1, q: "r14 vaut 8. Après `cmp #0x8, r14`, que fait `jnz` ?", c: ["Il ne saute pas : les valeurs sont égales, Z = 1", "Il saute : Z = 0", "Il met r14 à 0", "Il plante"], e: "jnz saute seulement si le résultat est non nul." },
    { ch: 1, q: "Que fait `and.b #-0x1, r5` ?", c: ["Garde l'octet bas de r5 (opération sur un octet)", "Met r5 à 0xffff", "Soustrait 1 à r5", "Inverse tous les bits de r5"], e: "-1 = tous les bits à 1 ; en .b, seul l'octet bas est conservé." },
    { ch: 2, q: "Que fait `push r15` ?", c: ["sp diminue de 2, puis r15 est écrit au sommet de la pile", "sp augmente de 2, puis r15 est lu", "r15 est mis à zéro", "r15 est copié dans pc"], e: "pop fait l'inverse : lecture puis sp + 2." },
    { ch: 2, q: "Que range-t-on dans la pile ?", c: ["Adresses de retour, variables locales, registres sauvegardés", "Le code du programme", "Uniquement les drapeaux", "Les périphériques"], e: "D'où son importance en sécurité." },
    { ch: 2, q: "Pourquoi initialiser SP est-elle la première instruction du programme ?", c: ["Sans pile, aucun appel de fonction n'est possible", "Pour effacer la mémoire", "Pour activer les interruptions", "Pour copier le mot de passe"], e: "call et ret ont besoin de la pile." },
    { ch: 3, q: "À quoi correspond l'adresse 0x015c dans `mov &0x015c, r5` ?", c: ["Au registre du watchdog, un périphérique", "Au sommet de la pile", "Au mot de passe", "Au début du programme"], e: "Le watchdog réinitialise le microcontrôleur si le programme ne le réarme pas." },
    { ch: 3, q: "En 0x440e : `clr r15`, `tst r15`, puis `jz $+0x10`. Que se passe-t-il ?", c: ["r15 vaut 0, donc on saute directement à __do_clear_bss : rien à copier", "On entre dans la boucle de copie", "Le programme s'arrête", "r15 passe à 0x10"], e: "r15 est le nombre d'octets de données à copier ; ici 0." },
    { ch: 3, q: "À quelle adresse saute `jz $+0x10` situé en 0x4414 ?", c: ["0x4424", "0x4404", "0x4420", "0x4410"], e: "0x4414 + 0x10 = 0x4424, le début de __do_clear_bss." },
    { ch: 3, q: "Dans `__do_copy_data`, d'où vers où copie-t-on ?", c: ["De la mémoire programme (0x45c2) vers la RAM (0x2400)", "De la RAM vers la pile", "De la pile vers les registres", "Du watchdog vers la RAM"], e: "Ce sont les données initialisées du programme." },
    { ch: 4, q: "Dans le check_password en 0x4484, à quoi sert `inc r12` ?", c: ["À compter les caractères lus, octet nul compris", "À avancer dans le mot de passe", "À préparer la valeur de retour", "À compter les erreurs"], e: "C'est r15 qui avance dans la chaîne." },
    { ch: 4, q: "Dans ce check_password, quand la boucle `tst r14` / `jnz` s'arrête-t-elle ?", c: ["Quand le caractère lu vaut 0 : fin de la chaîne", "Quand r12 vaut 9", "Quand r15 vaut 0", "Après 8 tours exactement"], e: "Le test à 9 se fait après la boucle." },
    { ch: 4, q: "Pourquoi le compteur est-il comparé à 9 et non à 8 ?", c: ["Parce que l'octet nul de fin de chaîne est compté aussi", "Parce que le mot de passe fait 9 caractères", "Parce que r12 commence à 1", "Par erreur"], e: "8 caractères + 1 octet nul = 9 passages." },
    { ch: 4, q: "À quelle adresse saute `jz $+0x6` situé en 0x4492 ?", c: ["0x4498", "0x448c", "0x4496", "0x449a"], e: "0x4492 + 6 = 0x4498 : mov #0x1, r15." },
    { ch: 4, q: "Laquelle de ces saisies ce check_password accepte-t-il ?", c: ["password", "pass", "motdepasse", "123456789"], e: "8 caractères exactement, peu importe lesquels." },
    { ch: 5, q: "Dans le check_password en 0x44bc, à quoi sert `clr r14` ?", c: ["À mettre l'indice de boucle à 0", "À effacer le mot de passe", "À renvoyer 0", "À vider la pile"], e: "r14 va de 0 à 7." },
    { ch: 5, q: "Dans ce check_password, que contient r13 après `mov r15, r13` et `add r14, r13` ?", c: ["L'adresse du caractère saisi numéro r14", "Le caractère saisi", "L'adresse 0x2400", "La valeur de retour"], e: "r15 = début de la saisie ; + r14 = caractère courant." },
    { ch: 5, q: "À quelle adresse saute `jnz $+0xc` situé en 0x44c6, et qu'y trouve-t-on ?", c: ["0x44d2 : clr r15, le retour en échec", "0x44ce : mov #0x1, r15", "0x44be : le début de la boucle", "0x44d6 : unlock_door"], e: "0x44c6 + 0xc = 0x44d2." },
    { ch: 5, q: "À quelle adresse saute `jnz $-0xe` situé en 0x44cc ?", c: ["0x44be", "0x44bc", "0x44da", "0x44c2"], e: "0x44cc − 0xe = 0x44be : on reboucle sans refaire le clr r14." },
    { ch: 5, q: "Quelle fonction écrit le mot de passe en RAM à 0x2400 ?", c: ["create_password", "get_password", "puts", "unlock_door"], e: "Elle est appelée au début de main." },
    { ch: 6, q: "`mov #0x44e4 \"Enter the password to continue\", r15` puis `call puts`. Que contient r15 ?", c: ["L'adresse de la chaîne à afficher : l'argument de puts", "La longueur de la chaîne", "Le premier caractère", "La valeur de retour de puts"], e: "r15 porte le premier argument." },
    { ch: 6, q: "Que reçoit get_password dans r15 ?", c: ["L'adresse du tampon réservé sur la pile (la valeur de sp)", "Le mot de passe correct", "La longueur maximale", "L'adresse de unlock_door"], e: "mov sp, r15 juste avant l'appel." },
    { ch: 6, q: "À quoi sert `jmp $+0xe` en 0x4460 ?", c: ["À sauter par-dessus la branche du succès, vers 0x446e", "À relancer la saisie", "À appeler unlock_door", "À quitter le programme"], e: "0x4460 + 0xe = 0x446e." },
    { ch: 6, q: "check_password renvoie 0. Que fait main ?", c: ["Il affiche « Invalid password; try again. » et saute la partie unlock_door", "Il affiche « Access Granted! »", "Il appelle unlock_door", "Il redemande le mot de passe en boucle"], e: "jnz ne saute pas quand r15 = 0." },
    { ch: 6, q: "Combien d'octets `add #0xff9c, sp` réserve-t-il sur la pile ?", c: ["100", "156", "64", "256"], e: "0xff9c = −0x64 = −100." },
    { ch: 7, q: "Dans `cmp #0x5957, 0x2(r15)`, que désigne `0x2(r15)` ?", c: ["Le mot situé 2 octets après le début de la saisie", "Le registre r15 multiplié par 2", "Le deuxième registre", "La valeur 2"], e: "Donc les 3e et 4e octets saisis." },
    { ch: 7, q: "À quoi sert `mov #0x1, r14` en 0x44a2 ?", c: ["À préparer la valeur de succès, annulée par clr r14 si le dernier mot est faux", "À compter les mots comparés", "À avancer dans la saisie", "À initialiser la pile"], e: "Puis mov r14, r15 place le résultat dans le registre de retour." },
    { ch: 7, q: "Le dernier test est `cmp #0x2460, 0x6(r15)`. Quels sont les deux derniers octets à saisir ?", c: ["60 puis 24", "24 puis 60", "06 puis 42", "42 puis 06"], e: "Little-endian : l'octet de poids faible d'abord." },
    { ch: 7, q: "Combien d'octets de la saisie ce check_password vérifie-t-il ?", c: ["8 (quatre mots de 16 bits)", "4", "16", "6"], e: "Décalages 0, 2, 4 et 6." },
    { ch: 8, q: "Quelle est la valeur de pc dans la capture des registres ?", code: "pc  0010  sp  438c  sr  8200  cg  0000", c: ["0x0010", "0x438c", "0x8200", "0x4400"], e: "pc pointe sur __trap_interrupt." },
    { ch: 8, q: "Quel mot la mémoire contient-elle à l'adresse 0x438c (là où pointe sp) ?", code: "4380: 0000 0000 0000 0000 0000 0000 0845 0000   <- sp", c: ["Les octets 08 45, soit 0x4508", "Les octets 08 45, soit 0x0845", "0x0000", "0x438c"], e: "4380, 4382, …, 438c : le septième groupe. Little-endian : 0x4508." },
    { ch: 8, q: "Que signifie une ligne `*` dans le dump mémoire ?", c: ["Les lignes suivantes sont identiques à la précédente et ne sont pas affichées", "La mémoire est protégée", "Une erreur de lecture", "La fin de la mémoire"], e: "Ici, des zones entières de zéros." },
    { ch: 8, q: "Sur la ligne `4410: 0000 0f93 0724 8245 …`, quelle est l'adresse du groupe `0724` ?", c: ["0x4414", "0x4412", "0x4413", "0x4416"], e: "Chaque groupe fait 2 octets : 4410, 4412, 4414." },
    { ch: 8, q: "r05 vaut 5a08 dans la capture. Quelle instruction a produit cette valeur ?", c: ["`bis #0x5a08, r5`", "`mov #0x4400, sp`", "`clr r15`", "`decd r15`"], e: "Dans __low_level_init, pour le watchdog." },
    { ch: 9, q: "Quel est l'inconvénient principal de l'assembleur ?", c: ["Il est propre à une architecture, long à écrire et difficile à maintenir", "Il est trop lent à l'exécution", "Il ne peut pas accéder au matériel", "Il n'existe plus de processeurs compatibles"], e: "On le réserve donc aux parties où il est indispensable." },
    { ch: 9, q: "Lors d'un dépassement de tampon sur la pile, quelle donnée l'attaquant vise-t-il en priorité ?", c: ["L'adresse de retour de la fonction", "Le registre sr", "Le watchdog", "Le code du programme"], e: "Au ret, le processeur saute à l'adresse écrasée." },
    { ch: 9, q: "Qu'est-ce qu'un canari de pile ?", c: ["Une valeur placée avant l'adresse de retour et vérifiée avant le ret", "Un registre spécial", "Un mot de passe chiffré", "Une copie de la pile"], e: "S'il a changé, un débordement a eu lieu : le programme s'arrête." }
  );

  /* Rattachement des questions d'origine à leur chapitre. */
  ["algo", "k8s", "asm"].forEach(function (s) {
    D[s].qcm.forEach(function (q, i) { if (q.ch == null) q.ch = D[s].chs[i]; });
  });
})();
