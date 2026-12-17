/* Algorithmie et complexité. Dans chaque QCM, la bonne réponse est TOUJOURS la première de c[] (l'appli mélange). */
window.DATA = window.DATA || {};
window.DATA.algo = {
  nom: "Algorithmie",
  sous: "Algorithmie et complexité",
  source: "Support du prof (6 séquences) + QCM du DS (22 questions)",
  cours: [
    { h: "Les 8 pièges du DS (à connaître par cœur)", html: `
<p class="lead">Le prof a conseillé de retravailler le QCM du DS. Voici les points où la classe perd des points, avec la bonne méthode.</p>
<table><thead><tr><th>Piège</th><th>Ce qu'il faut répondre</th></tr></thead><tbody>
<tr><td>Deux boucles <b>l'une après l'autre</b></td><td>On <b>additionne</b> : n + n = <b>2n</b>. On ne multiplie que si elles sont <b>imbriquées</b>.</td></tr>
<tr><td>Boucle intérieure <code>j de 1 à i</code></td><td>1 + 2 + … + n = <b>n(n + 1)/2</b>. Pour n = 5 : 15. Jamais n² ni nⁿ.</td></tr>
<tr><td>Compteur qui double, <code>tant que i &lt; n</code></td><td>Pour n = 16 : i vaut 1, 2, 4, 8 dans le corps, soit <b>4 tours</b> (log₂ 16). L'arrêt se fait quand i atteint 16.</td></tr>
<tr><td>Coût moyen, cible toujours présente, n positions équiprobables</td><td>min = 1, max = n, moyenne = <b>(1 + n)/2</b>. Pour 8 : 4,5. Le maximum n'est PAS n(n+1)/2.</td></tr>
<tr><td>Moyenne avec deux scénarios</td><td>Moyenne pondérée : 50 % × 8 + 50 % × 4,5 = <b>6,25</b>.</td></tr>
<tr><td>Accès direct à l'indice 500</td><td><b>Tableau dynamique</b> (accès par indice sans parcours). La liste chaînée oblige à parcourir 500 maillons.</td></tr>
<tr><td>Retrouver un dossier par identifiant</td><td><b>Table de hachage</b> (dictionnaire, Map) : association clé-valeur, pas de parcours de tous les dossiers.</td></tr>
<tr><td>Annuler la dernière action / traiter dans l'ordre d'arrivée</td><td><b>Pile</b> (LIFO) / <b>file</b> (FIFO).</td></tr>
</tbody></table>
<p><b>Questions ouvertes du DS : le barème compte les idées distinctes.</b> Benchmark : démarrer le chrono <i>après</i> la construction du tableau et l'arrêter <i>avant</i> l'affichage. Comparaison de deux fonctions : mêmes données et mêmes cibles, scénarios variés (début, fin, absente), répétitions avec médiane, plusieurs tailles, même machine. Tests d'une spécification : un test réussi ne prouve rien ; ajouter maximum négatif, tableau vide, élément non numérique.</p>` },
    { h: "1. Problème, instance, algorithme, programme", html: `
<table><thead><tr><th>Terme</th><th>Définition</th><th>Exemple</th></tr></thead><tbody>
<tr><td><b>Problème</b></td><td>La tâche générale, une famille de situations.</td><td>Chercher le maximum d'une collection non vide.</td></tr>
<tr><td><b>Instance</b></td><td>Un cas particulier du problème.</td><td>Chercher le maximum de <code>[-4, 7, 2]</code>.</td></tr>
<tr><td><b>Algorithme</b></td><td>Une méthode finie, en étapes précises, qui termine.</td><td>Retenir la première valeur, parcourir, remplacer si plus grand.</td></tr>
<tr><td><b>Programme</b></td><td>La traduction de l'algorithme dans un langage.</td><td>Un fichier JavaScript avec la fonction.</td></tr>
</tbody></table>
<ul>
<li><b>Avant de coder</b> : entrées et format, sortie, <b>préconditions</b> (hypothèses sur les entrées), contraintes, <b>cas limites</b> (vide, valeur absente, négatifs, doublons, données invalides).</li>
<li><b>Le piège du maximum</b> : initialiser à 0 donne 0 pour <code>[-3, -1, -8]</code> au lieu de -1. Correction : initialiser au premier élément (tableau non vide), ou à <code>aucun</code>/<code>null</code> en adaptant la condition.</li>
<li>Si le tableau peut être vide, la consigne doit dire <b>quel résultat ou quelle erreur</b> produire.</li>
</ul>` },
    { h: "2. Correction, invariant, récursivité", html: `
<ul>
<li><b>Précondition</b> : vraie à l'entrée. <b>Postcondition</b> : propriété attendue à la sortie.</li>
<li><b>Un test</b> peut révéler une erreur, mais une série finie de tests <b>ne prouve pas</b> la correction.</li>
<li><b>Invariant de boucle</b>, trois étapes : <b>initialisation</b> (vrai avant le premier tour), <b>conservation</b> (vrai avant un tour ⇒ vrai après), <b>conclusion</b> (invariant + condition d'arrêt ⇒ postcondition).</li>
<li><b>Terminaison</b> : une quantité progresse vers une limite (le nombre d'éléments restants diminue jusqu'à 0). Une boucle où <code>i</code> ne change jamais ne termine pas : il manque <code>i ← i + 1</code>.</li>
<li><b>Récursivité</b> : un <b>cas de base</b>, un <b>cas récursif</b>, et une progression vers le cas de base. Chaque appel en attente occupe la <b>pile d'appels</b> ; trop profond = dépassement de pile.</li>
<li><code>factorielle(3)</code> : appels 3, 2, 1, 0 (4 appels), puis remontée 1, 1, 2, 6.</li>
</ul>` },
    { h: "3. Complexité : compter et mesurer", html: `
<table><thead><tr><th>Croissance</th><th>Notation</th><th>Exemple</th></tr></thead><tbody>
<tr><td>Constante</td><td>O(1)</td><td>Lire une case par son indice.</td></tr>
<tr><td>Logarithmique</td><td>O(log n)</td><td>Diviser par deux à chaque tour (dichotomie, compteur qui double).</td></tr>
<tr><td>Linéaire</td><td>O(n)</td><td>Parcourir une fois les n éléments.</td></tr>
<tr><td>Quasi linéaire</td><td>O(n log n)</td><td>Tri fusion.</td></tr>
<tr><td>Quadratique</td><td>O(n²)</td><td>Comparer toutes les paires, deux boucles imbriquées.</td></tr>
<tr><td>Exponentielle</td><td>O(2ⁿ)</td><td>Toutes les combinaisons présent/absent de n éléments.</td></tr>
</tbody></table>
<ul>
<li><b>Blocs successifs</b> : on additionne. <b>Boucles imbriquées</b> : on multiplie, sauf si les bornes varient, alors on calcule la somme réelle.</li>
<li><b>Temps</b> (nombre d'opérations) ≠ <b>mémoire auxiliaire</b> (en plus des données d'entrée).</li>
<li><b>Meilleur cas, pire cas, cas moyen</b>. Le cas moyen dépend de la <b>distribution des entrées</b> : sans cette hypothèse, on ne peut pas le calculer.</li>
<li><b>Recherche séquentielle</b> : 1 comparaison au mieux, n au pire (cible à la fin ou absente).</li>
<li><b>Mesurer</b> : une mesure dépend du langage, de la machine, des données et du bruit. Plusieurs tailles, répétitions, médiane, conditions comparables. On décrit une <b>tendance observée</b>, sans la garantir pour toutes les tailles.</li>
<li>Durée qui <b>double</b> quand n double : tendance linéaire. Qui <b>quadruple</b> : tendance quadratique.</li>
</ul>` },
    { h: "4. Structures de données", html: `
<table><thead><tr><th>Structure</th><th>Point fort</th><th>Point faible</th></tr></thead><tbody>
<tr><td><b>Tableau dynamique</b></td><td>Accès par indice constant ; ajout en fin constant en moyenne <b>amortie</b>.</td><td>Insertion au milieu linéaire (décalages).</td></tr>
<tr><td><b>Liste chaînée</b></td><td>Insertion ou suppression locale rapide si le maillon précédent est connu (on modifie des liens).</td><td>Accès au rang i par parcours ; mémoire des liens.</td></tr>
<tr><td><b>Pile</b> (LIFO)</td><td>Annuler, pile d'appels, parcours en profondeur.</td><td>Prévoir le cas vide.</td></tr>
<tr><td><b>File</b> (FIFO)</td><td>Tâches en attente, impressions, parcours en largeur.</td><td>Sur tableau, retirer la tête décale tout : file circulaire.</td></tr>
<tr><td><b>Table de hachage</b></td><td>Recherche et insertion constantes en moyenne.</td><td>Collisions (deux clés, même position) ; pire cas linéaire.</td></tr>
<tr><td><b>Arbre binaire de recherche</b></td><td>Logarithmique s'il est équilibré.</td><td>Linéaire s'il est très déséquilibré.</td></tr>
</tbody></table>
<p><b>Interface</b> (les opérations offertes) ≠ <b>représentation</b> (organisation des données) ≠ <b>implémentation</b> (le code). <b>Coût amorti</b> : coût moyen sur une suite d'opérations ; il ne garantit pas que chaque opération isolée soit rapide.</p>` },
    { h: "5. Recherche, tris, paradigmes", html: `
<ul>
<li><b>Dichotomie</b> : exige un tableau <b>trié</b> avec accès direct. On compare au milieu et on garde une moitié. Intervalle vide = cible absente. Dans <code>[3, 7, 11, 18, 24, 31, 40]</code>, chercher 24 : 18, puis 31, puis 24.</li>
<li><b>Tri stable</b> : les éléments de même clé gardent leur ordre relatif.</li>
</ul>
<table><thead><tr><th>Tri</th><th>Temps</th><th>Mémoire</th><th>Stable</th></tr></thead><tbody>
<tr><td>Sélection</td><td>Quadratique, même si déjà trié.</td><td>Constante</td><td>Non (version classique)</td></tr>
<tr><td>Insertion</td><td>Linéaire au mieux (déjà trié), quadratique au pire.</td><td>Constante</td><td>Oui</td></tr>
<tr><td>Fusion</td><td>Quasi linéaire.</td><td>Linéaire</td><td>Oui (à égalité, prendre à gauche)</td></tr>
</tbody></table>
<ul>
<li><b>Diviser pour régner</b> : découper, résoudre, combiner (tri fusion).</li>
<li><b>Glouton</b> : choix local à chaque étape ; l'optimalité doit être démontrée. Contre-exemple : rendre 6 avec les pièces 1, 3, 4 donne 4 + 1 + 1 (3 pièces) alors que 3 + 3 en utilise 2.</li>
<li><b>Programmation dynamique</b> : réutiliser les solutions de sous-problèmes qui se répètent (mémoïsation à la demande, ou table).</li>
<li><b>Retour sur trace</b> (backtracking) : essayer un choix, revenir en arrière s'il échoue.</li>
</ul>` },
    { h: "6. Graphes et plus courts chemins", html: `
<ul>
<li><b>Graphe</b> : sommets et liens. Arête (non orienté), arc (orienté), poids (distance, coût), cycle (chemin fermé).</li>
<li><b>Liste d'adjacence</b> : voisins de chaque sommet ; mémoire en sommets + liens ; adaptée aux graphes peu denses.</li>
<li><b>Matrice d'adjacence</b> : une case par paire ; mémoire en carré du nombre de sommets ; test direct d'un lien.</li>
<li><b>Parcours en largeur</b> : avec une <b>file</b>. Dans un graphe <b>non pondéré</b>, il donne le nombre minimal d'arêtes. On marque à l'insertion ; on mémorise les <b>prédécesseurs</b> pour reconstruire le chemin (remonter puis inverser).</li>
<li><b>Parcours en profondeur</b> : avec une <b>pile</b> ou la récursion ; explore une branche avant de revenir.</li>
<li><b>Dijkstra</b> : poids <b>non négatifs</b> ; choisit le sommet non traité de plus petite distance provisoire (file de priorité).</li>
<li><b>A*</b> : coût déjà parcouru + <b>estimation</b> du coût restant (heuristique), qui <b>oriente</b> l'exploration vers les cases prometteuses.</li>
</ul>` }
  ],
  qcm: [
    { t: "DS", ds: 1, q: "« La recherche du maximum de `[-4, 7, 2]` » est :", c: ["Une instance", "Un problème", "Un algorithme", "Un programme"], e: "Une instance est un cas particulier du problème général." },
    { t: "DS", ds: 1, q: "« La tâche générale consistant à rechercher le maximum d'une collection de nombres non vide » est :", c: ["Un problème", "Une instance", "Un algorithme", "Un programme"], e: "Le problème décrit toute la famille de situations." },
    { t: "DS", ds: 1, q: "« Une méthode finie : retenir la première valeur, parcourir les suivantes et remplacer la valeur retenue quand une plus grande apparaît » est :", c: ["Un algorithme", "Un programme", "Une instance", "Un problème"], e: "Une méthode générale en étapes précises, indépendante du langage : un algorithme." },
    { t: "DS", ds: 1, q: "« Un fichier JavaScript contenant une fonction exécutable qui recherche un maximum » est :", c: ["Un programme", "Un algorithme", "Une instance", "Une spécification"], e: "Le programme est la traduction de l'algorithme dans un langage." },
    { t: "DS", ds: 2, q: "Pour accéder souvent directement à l'élément d'indice 500, on choisit :", c: ["Un tableau dynamique : accès direct par indice, sans parcourir les précédents", "Une liste chaînée : elle va directement à l'indice 500", "Une pile : le sommet est toujours accessible", "Une file : premier entré, premier sorti"], e: "Dans une liste chaînée, il faut parcourir les 500 maillons précédents." },
    { t: "DS", ds: 3, q: "Insérer un élément après un maillon déjà connu d'une liste chaînée, par rapport à une insertion au milieu d'un tableau :", c: ["On modifie localement des liens, sans décaler les éléments suivants", "On profite de l'accès direct par indice", "On évite toute mémoire supplémentaire", "On garde le tableau trié automatiquement"], e: "Le maillon est connu : aucun parcours, seulement deux liens à modifier." },
    { t: "DS", ds: 4, q: "Annuler d'abord la dernière action effectuée ; traiter des demandes dans leur ordre d'arrivée. Quel couple ?", c: ["Pile ; file", "File ; pile", "Pile ; pile", "File ; file"], e: "Pile = LIFO (dernier entré, premier sorti). File = FIFO (premier entré, premier sorti)." },
    { t: "DS", ds: 5, q: "Retrouver fréquemment un dossier à partir de son identifiant unique. Quelle structure ?", c: ["Une table de hachage (dictionnaire, Map) : association clé-valeur", "Un entier auto-incrémenté", "Une pile de dossiers", "Une liste chaînée triée"], e: "La clé (identifiant) donne directement le dossier, sans parcourir tous les dossiers." },
    { t: "DS", ds: 6, q: "Dans A*, à quoi sert l'estimation du coût restant jusqu'à l'arrivée ?", c: ["À orienter l'exploration vers les cases jugées prometteuses", "À interdire tout déplacement qui éloigne de l'arrivée", "À remplacer le coût du chemin déjà parcouru", "À rendre toutes les cases accessibles malgré les obstacles"], e: "L'estimation guide l'exploration, en complément du coût déjà parcouru." },
    { t: "DS", ds: 7, q: "Un algorithme cherche le plus grand nombre d'un tableau. Que préciser si le tableau peut être vide ?", c: ["Quel résultat ou quelle erreur produire quand le tableau est vide", "Que le maximum est toujours initialisé à 0", "Que le tableau doit être trié avant", "Que le tableau doit être parcouru deux fois"], e: "Un cas limite doit avoir un comportement fixé par la spécification." },
    { t: "DS", ds: 8, q: "Quelle valeur est affichée ? (algorigramme du DS, reconstitué en pseudo-code)", code: "s ← 0\npour i de 0 à 3\n    s ← s + i\nafficher s", c: ["6", "3", "4", "10"], e: "0 + 1 + 2 + 3 = 6. On affiche la somme, pas la dernière valeur de i." },
    { t: "DS", ds: 9, q: "Cette boucle ne termine pas. Que faut-il ajouter, et où ?", code: "i ← 0\ntant que i < 3\n    afficher i", c: ["`i ← i + 1` après l'affichage, avant le retour au test", "`i ← 0` avant l'affichage", "`i ← i + 1` avant la boucle", "Remplacer `i < 3` par `i ≤ 3`"], e: "i reste à 0, donc le test est toujours vrai. Avec l'incrément : 0, 1, 2 puis arrêt." },
    { t: "DS", ds: 10, q: "Résultat pour `[-8, -3, -12]` ?", code: "maximum ← 0\npour chaque valeur x du tableau\n    si x > maximum\n        maximum ← x\nrenvoyer maximum", c: ["0, car aucune valeur négative ne dépasse 0", "-3", "-12", "Une erreur"], e: "Défaut : faux dès que le maximum est négatif. Correction : initialiser au premier élément du tableau non vide." },
    { t: "DS", ds: 10, q: "Quelle correction est valable pour un maximum initialisé à 0 sur un tableau non vide ?", c: ["Initialiser le maximum avec la première valeur du tableau", "Initialiser le maximum à -1", "Trier le tableau avant le parcours", "Initialiser à `null` sans toucher à la condition"], e: "`null` seul ne suffit pas : il faut aussi adapter la condition (si maximum est null ou x > maximum)." },
    { t: "DS", ds: 11, q: "Pour `chercher([7, 4, 9, 2, 8], 2)`, combien de fois `t[i] === cible` est-elle évaluée ?", code: "function chercher(t, cible) {\n  for (let i = 0; i < t.length; i++) {\n    if (t[i] === cible) return i;\n  }\n  return -1;\n}", c: ["4", "3", "5", "2"], e: "On teste 7, 4, 9 puis 2 : la cible est en 4e position, donc 4 comparaisons." },
    { t: "Variante DS", q: "Même fonction : `chercher([7, 4, 9, 2, 8], 5)`. Combien de comparaisons ?", c: ["5", "4", "6", "0"], e: "La cible est absente : on compare les 5 éléments, puis on renvoie -1." },
    { t: "DS", ds: 12, q: "Recherche séquentielle avec arrêt, tableau de 8 valeurs distinctes, cible toujours présente, positions équiprobables. Minimum, maximum, moyenne ?", c: ["1 ; 8 ; 4,5", "1 ; 36 ; 4", "0 ; 8 ; 4", "1 ; 8 ; 8"], e: "Moyenne = (1 + 2 + … + 8)/8 = 36/8 = 4,5, ou (1 + 8)/2. Le maximum est 8, pas 8 × 9/2." },
    { t: "Variante DS", q: "Même situation avec 10 valeurs distinctes. Nombre moyen de comparaisons ?", c: ["5,5", "5", "10", "55"], e: "(1 + 10)/2 = 5,5." },
    { t: "DS", ds: 13, q: "Tableau de 8 valeurs. 50 % des recherches : cible absente (8 comparaisons). 50 % : présente, position équiprobable (4,5 en moyenne). Moyenne globale ?", c: ["6,25", "4,5", "12,5", "8"], e: "Moyenne pondérée : 0,5 × 8 + 0,5 × 4,5 = 6,25." },
    { t: "Variante DS", q: "Tableau de 10 valeurs. 30 % des recherches : cible absente (10 comparaisons). 70 % : présente (5,5 en moyenne). Moyenne globale ?", c: ["6,85", "7,75", "5,5", "15,5"], e: "0,3 × 10 + 0,7 × 5,5 = 3 + 3,85 = 6,85." },
    { t: "DS", ds: 14, q: "Coût minimal 1 opération, maximal 9. Aucune information sur la fréquence des entrées. Que conclure ?", c: ["Il manque une hypothèse sur la distribution des entrées pour déterminer le coût moyen", "Le coût moyen est de 5 opérations", "Le coût moyen est de 4,5 opérations", "Le coût moyen est de 9, car il faut prévoir le pire"], e: "La moyenne des extrêmes ne vaut que si les coûts sont équiprobables." },
    { t: "DS", ds: 15, q: "Pour n ≥ 1, nombre exact d'exécutions de A ?", code: "pour i allant de 1 à n\n    opération A\npour j allant de 1 à n\n    opération A", c: ["2n", "n²", "n + 2", "n(n − 1)/2"], e: "Les deux boucles se suivent, elles ne sont pas imbriquées : n + n = 2n." },
    { t: "DS", ds: 16, q: "Combien de fois A est-elle exécutée ?", code: "pour i allant de 1 à 5\n    pour j allant de 1 à 3\n        opération A", c: ["15", "8", "25", "9"], e: "Boucles imbriquées à bornes fixes : 5 × 3 = 15." },
    { t: "DS", ds: 17, q: "Pour n = 5, combien de fois A est-elle exécutée ?", code: "pour i allant de 1 à n\n    pour j allant de 1 à i\n        opération A", c: ["15", "25", "3125", "10"], e: "1 + 2 + 3 + 4 + 5 = 15. La boucle intérieure fait i tours, pas n." },
    { t: "DS", ds: 17, q: "Même code, pour un n quelconque. Formule du nombre d'exécutions de A ?", c: ["n(n + 1)/2", "n²", "nⁿ", "n(n − 1)/2"], e: "Somme 1 + 2 + … + n = n(n + 1)/2. n(n − 1)/2 correspondrait à j allant de 1 à i − 1." },
    { t: "Variante DS", q: "Même code (j de 1 à i) pour n = 6. Nombre d'exécutions de A ?", c: ["21", "36", "15", "30"], e: "6 × 7/2 = 21." },
    { t: "Variante DS", q: "La boucle intérieure devient « pour j allant de 1 à i − 1 ». Pour n = 5 ?", c: ["10", "15", "20", "25"], e: "0 + 1 + 2 + 3 + 4 = 10 = n(n − 1)/2." },
    { t: "DS", ds: 18, q: "Pour n = 16, combien de fois A est-elle exécutée ?", code: "i ← 1\ntant que i < n\n    opération A\n    i ← i × 2", c: ["4 fois", "5 fois", "8 fois", "16 fois"], e: "Dans le corps, i vaut 1, 2, 4, 8. À 16, le test 16 < 16 est faux : arrêt. C'est log₂(16) = 4." },
    { t: "Variante DS", q: "Même boucle (tant que i < n, i double) pour n = 32 ?", c: ["5 fois", "6 fois", "16 fois", "32 fois"], e: "i vaut 1, 2, 4, 8, 16 dans le corps : 5 tours = log₂(32)." },
    { t: "Variante DS", q: "Même boucle pour n = 17 ?", c: ["5 fois", "4 fois", "8 fois", "17 fois"], e: "i vaut 1, 2, 4, 8, 16 (16 < 17 est vrai), puis 32 : arrêt. 5 tours = ⌈log₂ 17⌉." },
    { t: "Variante DS", q: "La condition devient « tant que i ≤ n », avec n = 16 ?", c: ["5 fois", "4 fois", "16 fois", "17 fois"], e: "i vaut 1, 2, 4, 8, 16 (16 ≤ 16 est vrai) : un tour de plus." },
    { t: "DS", ds: 19, q: "Pourquoi ce benchmark de `somme` n'est-il pas exploitable ?", code: "const debut = performance.now();\nconst t = Array.from({ length: 100000 }, (_, i) => i);\nconst resultat = somme(t);\nconsole.log(resultat);\nconst duree = performance.now() - debut;", c: ["Il chronomètre aussi la construction du tableau et l'affichage", "performance.now() ne mesure pas des millisecondes", "Le tableau est trop petit pour être mesuré", "Il manque seulement une constante `fin`"], e: "Correction : `debut` après la construction et juste avant l'appel ; `fin` juste après l'appel et avant l'affichage." },
    { t: "DS", ds: 20, q: "Durées médianes. n = 1000 : A 2 ms, B 1 ms. n = 2000 : A 4 ms, B 4 ms. n = 4000 : A 8 ms, B 16 ms. Meilleure interprétation ?", c: ["Quand la taille double, les durées doublent pour A et quadruplent pour B, sans garantie pour toutes les tailles", "B reste plus rapide que A pour toute taille", "Quand la taille double, la durée de A est multipliée par quatre", "A et B ont le même comportement puisqu'ils prennent 4 ms à n = 2000"], e: "On constate une tendance sur les mesures (linéaire pour A, quadratique pour B) sans généraliser avec certitude." },
    { t: "DS", ds: 21, q: "Une fonction de maximum (initialisée à 0, sans contrôle d'entrée) réussit le test `[2, 8, 3] → 8`. Ce test suffit-il à valider la spécification ?", c: ["Non : il faut aussi tester un maximum négatif, le tableau vide et un élément non numérique", "Oui : un test réussi prouve la correction", "Oui, si on le répète trois fois", "Non : il faut seulement tester un tableau plus long"], e: "Exemples : `[-8, -3, -12] → -3`, `[] → null`, `[2, \"abc\", 8] → erreur`." },
    { t: "DS", ds: 22, q: "A est chronométrée une fois sur 1 000 valeurs (cible au début), B une fois sur 100 000 valeurs (cible absente). Quelle amélioration du protocole n'en est PAS une ?", c: ["Chronométrer A sur une machine plus rapide que B", "Donner les mêmes tableaux et les mêmes cibles aux deux fonctions", "Varier les scénarios : cible au début, à la fin, absente", "Répéter les mesures et regarder la médiane"], e: "Les trois autres sont attendues, avec aussi : plusieurs tailles comparées à égalité, même environnement, isolation des appels chronométrés." },
    { t: "Correction", q: "Les trois étapes pour justifier un invariant de boucle sont :", c: ["Initialisation, conservation, conclusion", "Entrée, traitement, sortie", "Cas de base, cas récursif, pile", "Meilleur cas, pire cas, cas moyen"], e: "Vrai avant le premier tour, conservé par chaque tour, et à l'arrêt il implique la postcondition." },
    { t: "Correction", q: "Que peut prouver une série finie de tests réussis ?", c: ["Rien de général : un test peut révéler une erreur, pas prouver la correction pour toutes les entrées", "La correction pour toutes les entrées", "La terminaison de l'algorithme", "La complexité de l'algorithme"], e: "Preuve et tests se complètent." },
    { t: "Récursivité", q: "Que faut-il obligatoirement à une fonction récursive correcte ?", c: ["Un cas de base et une progression vers ce cas de base", "Une boucle « tant que »", "Un tableau trié en entrée", "Une variable globale"], e: "Sans cas de base atteint, les appels ne s'arrêtent pas et la pile déborde." },
    { t: "Récursivité", q: "Combien d'appels à `factorielle` pour calculer `factorielle(3)` (cas de base n = 0) ?", c: ["4", "3", "6", "2"], e: "factorielle(3), (2), (1), (0) : 4 appels. Le résultat vaut 6." },
    { t: "Complexité", q: "Quelle croissance pour « comparer toutes les paires parmi n éléments » ?", c: ["Quadratique", "Linéaire", "Logarithmique", "Exponentielle"], e: "Environ n²/2 paires." },
    { t: "Complexité", q: "Quelle est la précondition de la recherche dichotomique ?", c: ["Un tableau trié avec accès direct aux indices", "Un tableau sans doublons", "Une liste chaînée", "Un tableau de taille paire"], e: "Sur des données non triées, on peut écarter à tort la moitié qui contient la cible." },
    { t: "Complexité", q: "Dans `[3, 7, 11, 18, 24, 31, 40]`, on cherche 24 par dichotomie. Quels éléments sont comparés, dans l'ordre ?", c: ["18, 31, 24", "3, 7, 11, 18, 24", "24", "18, 24"], e: "Milieu 18 : on garde la droite. Milieu 31 : on garde la gauche. On trouve 24." },
    { t: "Complexité", q: "Une recherche dichotomique dans un tableau trié d'environ 1 000 éléments fait au plus environ :", c: ["10 comparaisons", "100 comparaisons", "500 comparaisons", "1 000 comparaisons"], e: "2¹⁰ = 1 024 : on divise par deux une dizaine de fois." },
    { t: "Complexité", q: "Détecter un doublon avec une table de hachage plutôt qu'en comparant toutes les paires :", c: ["Temps moyen linéaire, mais mémoire supplémentaire linéaire", "Temps quadratique et mémoire constante", "Temps logarithmique et mémoire constante", "Temps constant et mémoire constante"], e: "On échange du temps contre de la mémoire." },
    { t: "Structures", q: "Que signifie un coût « amorti » constant pour l'ajout en fin de tableau dynamique ?", c: ["Le coût moyen sur une suite d'ajouts est constant, malgré des redimensionnements ponctuels coûteux", "Chaque ajout est toujours rapide", "Le tableau ne se redimensionne jamais", "Le coût baisse quand le tableau grandit"], e: "L'amorti ne garantit pas que chaque opération isolée soit rapide." },
    { t: "Structures", q: "Qu'est-ce qu'une collision dans une table de hachage ?", c: ["Deux clés différentes associées à la même position", "Deux valeurs identiques pour deux clés", "Une clé absente de la table", "Un redimensionnement de la table"], e: "On la gère par exemple par chaînage." },
    { t: "Structures", q: "Recherche dans un arbre binaire de recherche très déséquilibré : quel coût au pire ?", c: ["Linéaire", "Logarithmique", "Constant", "Quadratique"], e: "Le coût dépend de la hauteur : logarithmique si l'arbre est équilibré, linéaire s'il dégénère en liste." },
    { t: "Structures", q: "On empile A, B, C puis on dépile une fois. On enfile A, B, C puis on défile une fois. Que sort-il ?", c: ["C pour la pile, A pour la file", "A pour la pile, C pour la file", "C pour les deux", "A pour les deux"], e: "Pile LIFO : le dernier entré. File FIFO : le premier entré." },
    { t: "Tris", q: "Qu'est-ce qu'un tri stable ?", c: ["Les éléments de même clé conservent leur ordre relatif initial", "Il a toujours le même temps d'exécution", "Il n'utilise aucune mémoire auxiliaire", "Il ne modifie pas le tableau d'origine"], e: "Fusion et insertion peuvent être stables ; la sélection classique ne l'est généralement pas." },
    { t: "Tris", q: "Quel tri reste quadratique même si le tableau est déjà trié ?", c: ["Le tri par sélection", "Le tri par insertion", "Le tri fusion", "Aucun"], e: "L'insertion devient linéaire sur un tableau déjà trié ; la sélection cherche toujours le minimum restant." },
    { t: "Tris", q: "Le tri fusion sur tableau :", c: ["Temps quasi linéaire, mémoire auxiliaire linéaire, diviser pour régner", "Temps quadratique, mémoire constante, glouton", "Temps linéaire, mémoire constante, programmation dynamique", "Temps quasi linéaire, mémoire constante, retour sur trace"], e: "On divise, on trie les parties, on fusionne." },
    { t: "Paradigmes", q: "Rendre 6 avec les pièces 1, 3 et 4 en prenant toujours la plus grande pièce possible donne :", c: ["4 + 1 + 1 (3 pièces), alors que 3 + 3 n'en utilise que 2", "3 + 3 (2 pièces), la solution optimale", "4 + 3 (2 pièces)", "1 + 1 + 1 + 1 + 1 + 1 (6 pièces)"], e: "Ce contre-exemple montre que le glouton n'est pas toujours optimal, sans exclure qu'il marche pour d'autres systèmes de pièces." },
    { t: "Paradigmes", q: "Quel paradigme réutilise les solutions de sous-problèmes qui se répètent ?", c: ["La programmation dynamique", "Le glouton", "Le retour sur trace", "Diviser pour régner"], e: "Mémoïsation (à la demande) ou table (dans un ordre choisi)." },
    { t: "Paradigmes", q: "Quel paradigme construit une solution par choix successifs et revient en arrière quand un choix échoue ?", c: ["Le retour sur trace", "Le glouton", "La programmation dynamique", "Diviser pour régner"], e: "Backtracking." },
    { t: "Graphes", q: "Quelle structure utilise le parcours en largeur ?", c: ["Une file", "Une pile", "Une table de hachage", "Un arbre binaire de recherche"], e: "Largeur = file. Profondeur = pile ou récursion." },
    { t: "Graphes", q: "Dans un graphe non pondéré, que donne le parcours en largeur depuis une source ?", c: ["Le nombre minimal d'arêtes jusqu'à chaque sommet accessible", "Le chemin de poids total minimal", "Tous les cycles du graphe", "Un tri des sommets"], e: "Avec des poids, il faut Dijkstra (poids non négatifs)." },
    { t: "Graphes", q: "Graphe orienté A → B, A → C, B → D, C → D. Distance de A à D par un parcours en largeur ?", c: ["2", "1", "3", "4"], e: "A (0), B et C (1), D (2)." },
    { t: "Graphes", q: "Quelle est la précondition essentielle de l'algorithme de Dijkstra ?", c: ["Des poids non négatifs", "Un graphe non orienté", "Un graphe sans cycle", "Une matrice d'adjacence"], e: "Avec des poids négatifs, le choix du plus petit sommet provisoire n'est plus sûr." },
    { t: "Graphes", q: "Pourquoi mémoriser les prédécesseurs pendant un parcours en largeur ?", c: ["Pour reconstruire le chemin en remontant de la cible à la source", "Pour éviter les collisions", "Pour trier les sommets", "Pour calculer les poids"], e: "On remonte les prédécesseurs, puis on inverse la liste." },
    { t: "Graphes", q: "Matrice d'adjacence par rapport à la liste d'adjacence :", c: ["Mémoire en carré du nombre de sommets, mais test direct de l'existence d'un lien", "Moins de mémoire pour un graphe peu dense", "Impossible pour un graphe orienté", "Parcours des voisins toujours plus rapide"], e: "La liste d'adjacence convient mieux aux graphes peu denses." }
  ],
  fiches: [
    { q: "Donne la différence entre problème, instance, algorithme et programme.", r: "Problème : la tâche générale. Instance : un cas particulier (un tableau donné). Algorithme : une méthode finie en étapes précises, qui termine. Programme : sa traduction dans un langage." },
    { q: "Pour accéder souvent à l'élément d'indice 500 : tableau dynamique ou liste chaînée ? Justifie en une phrase.", r: "Tableau dynamique : accès direct par indice, sans parcourir les éléments précédents (la liste chaînée oblige à parcourir les maillons)." },
    { q: "Retrouver fréquemment un dossier par son identifiant unique : quelle structure, et pourquoi ?", r: "Une table de hachage (dictionnaire, Map) : association clé-valeur qui retrouve directement le dossier par son identifiant, sans parcourir tous les dossiers." },
    { q: "`maximum ← 0`, puis on remplace par chaque valeur plus grande. Résultat pour `[-8, -3, -12]`, défaut, correction ?", r: "Résultat : 0. Défaut : faux dès que le maximum est négatif. Correction : initialiser avec la première valeur du tableau non vide (ou à null en adaptant la condition : si maximum est null ou x > maximum)." },
    { q: "Recherche séquentielle, 8 valeurs distinctes, cible toujours présente et équiprobable : minimum, maximum, moyenne, avec le calcul.", r: "Minimum 1, maximum 8. Moyenne = (1 + 2 + … + 8)/8 = 36/8 = 4,5 (ou (1 + 8)/2 car les coûts 1 à 8 sont équiprobables)." },
    { q: "50 % des recherches : cible absente (8 comparaisons). 50 % : présente (4,5 en moyenne). Moyenne globale ?", r: "Moyenne pondérée : (8 + 4,5)/2 = 0,5 × 8 + 0,5 × 4,5 = 6,25." },
    { q: "« pour i de 1 à n, pour j de 1 à i : A ». Nombre d'exécutions pour n = 5, puis pour n quelconque ?", r: "n = 5 : 1 + 2 + 3 + 4 + 5 = 15. Cas général : n(n + 1)/2. La boucle intérieure fait i tours." },
    { q: "`i ← 1 ; tant que i < n : A ; i ← i × 2`. Combien de tours pour n = 16, et pourquoi ?", r: "4 tours : i vaut 1, 2, 4, 8 dans le corps, puis 16 et le test est faux. Après k tours, i = 2ᵏ ; nombre de tours = ⌈log₂ n⌉." },
    { q: "Un benchmark démarre le chrono, construit un tableau de 100 000 éléments, appelle `somme`, affiche le résultat, puis calcule la durée. Qu'est-ce qui ne va pas et comment corriger ?", r: "Il mesure aussi la construction du tableau et l'affichage. Correction : début après la construction et juste avant l'appel ; fin juste après l'appel et avant l'affichage." },
    { q: "A est chronométrée une fois sur 1 000 valeurs (cible au début), B une fois sur 100 000 (cible absente). Propose trois améliorations du protocole.", r: "1) Mêmes tableaux et mêmes cibles pour les deux fonctions. 2) Scénarios variés : cible au début, à la fin, absente. 3) Répétitions, avec médiane et dispersion. Aussi : plusieurs tailles à égalité, même environnement, isolation des appels chronométrés." },
    { q: "Une fonction de maximum réussit `[2, 8, 3] → 8`. Cela suffit-il ? Propose trois autres tests avec leur résultat attendu.", r: "Non, un test réussi ne prouve pas le respect de toute la spécification. Maximum négatif : [-8, -3, -12] → -3. Tableau vide : [] → null. Élément non numérique : [2, \"abc\", 8] → erreur." },
    { q: "Explique les trois étapes de la justification d'un invariant de boucle.", r: "Initialisation : vrai avant le premier tour. Conservation : s'il est vrai avant un tour, il le reste après. Conclusion : à l'arrêt, invariant + condition d'arrêt impliquent la postcondition. Ajouter la terminaison : une quantité progresse vers une limite." },
    { q: "Pourquoi le parcours en largeur ne garantit-il pas le chemin de poids total minimal ?", r: "Il minimise le nombre d'arêtes, pas la somme des poids. Avec des poids non négatifs, on utilise Dijkstra." },
    { q: "Avantage d'insérer après un maillon connu d'une liste chaînée, par rapport au milieu d'un tableau ?", r: "On modifie localement les liens, sans décaler les éléments suivants ; le maillon étant connu, aucun parcours n'est à compter." },
    { q: "Rendre 6 avec les pièces 1, 3, 4 : que donne le glouton, et que prouve cet exemple ?", r: "Glouton : 4 + 1 + 1, soit 3 pièces. Meilleur : 3 + 3, soit 2 pièces. Cela prouve que la règle n'est pas toujours optimale, sans exclure qu'elle le soit pour d'autres systèmes de pièces." }
  ],
  paires: [
    ["Problème", "La tâche générale à résoudre"],
    ["Instance", "Un cas particulier du problème"],
    ["Algorithme", "Méthode finie en étapes précises"],
    ["Programme", "Traduction dans un langage"],
    ["Pile", "Dernier entré, premier sorti"],
    ["File", "Premier entré, premier sorti"],
    ["Table de hachage", "Retrouver une valeur par sa clé"],
    ["Dichotomie", "Diviser par deux un tableau trié"],
    ["Tri fusion", "Diviser pour régner, quasi linéaire"],
    ["Parcours en largeur", "Utilise une file, minimise les arêtes"],
    ["Dijkstra", "Plus court chemin, poids non négatifs"],
    ["Invariant", "Propriété vraie à chaque tour de boucle"],
    ["Tri stable", "Garde l'ordre des clés égales"],
    ["Glouton", "Choix local à chaque étape"],
    ["Collision", "Deux clés, même position"],
    ["Coût amorti", "Coût moyen sur une suite d'opérations"]
  ]
};
