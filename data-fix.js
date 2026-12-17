/* Chaque question doit se comprendre seule : on rattache le code ou le listing dont elle parle. */
(function () {
  "use strict";
  var D = window.DATA, A = D.algo.qcm, M = D.asm.qcm;
  function set(q, texte, code) { if (texte) q.q = texte; if (code) q.code = code; }
  /* Algorithmie */
  var chercher = A[14].code, tri = A[23].code, dbl = A[27].code;
  set(A[15], "Pour `chercher([7, 4, 9, 2, 8], 5)` (la cible est absente), combien de fois `t[i] === cible` est-elle évaluée ?", chercher);
  set(A[17], "Recherche séquentielle avec arrêt, tableau de 10 valeurs distinctes, cible toujours présente, positions équiprobables. Nombre moyen de comparaisons ?");
  set(A[24], "Pour un n quelconque, quelle formule donne le nombre d'exécutions de A ?", tri);
  set(A[25], "Pour n = 6, combien de fois A est-elle exécutée ?", tri);
  set(A[26], "Pour n = 5, combien de fois A est-elle exécutée ? (attention : j s'arrête à i − 1)", "pour i allant de 1 à n\n    pour j allant de 1 à i − 1\n        opération A");
  set(A[28], "Pour n = 32, combien de fois A est-elle exécutée ?", dbl);
  set(A[29], "Pour n = 17, combien de fois A est-elle exécutée ?", dbl);
  set(A[30], "Pour n = 16, combien de fois A est-elle exécutée ? (attention : la condition est i ≤ n)", "i ← 1\ntant que i ≤ n\n    opération A\n    i ← i × 2");
  /* Assembleur : le listing concerné est affiché avec la question */
  var L = { init: M[0].code, cp1: M[4].code, cp2: M[12].code, main: M[18].code, cp3: M[21].code, regs: M[8].code };
  function give(code, ids) { ids.forEach(function (i) { if (M[i] && !M[i].code) M[i].code = code; }); }
  give(L.init, [43, 63, 64, 65, 66, 90]);
  give(L.cp1, [6, 67, 68, 69, 70, 71]);
  give(L.cp2, [72, 73, 74, 75]);
  give(L.main, [15, 16, 17, 19, 77, 78, 79, 80, 81]);
  give(L.cp3, [23, 24, 82, 83, 84, 85]);
  set(M[90], "Dans la capture des registres, r05 vaut 5a08. Quelle instruction du code de démarrage ci-dessous a produit cette valeur ?");
  /* On ne garde que ce qui vient des documents fournis :
     algorithmie = support du prof + QCM du DS ; Kubernetes = examen blanc corrigé ; assembleur = les deux sujets et leurs listings. */
  D.k8s.qcm.forEach(function (q) { if (!q.ds) q.hors = true; });
  M.forEach(function (q) { if (!q.ds && !q.code) q.hors = true; });
  /* Les bases pour lire un listing (registre, pointeur, rôle de chaque instruction) : remises, à la demande. */
  M.forEach(function (q, i) { if (q.hors && q.ch <= 2 && [31, 42, 59].indexOf(i) < 0) { q.hors = false; q.base = true; } });
  function base(ch, q, c, e) { M.push({ q: q, c: c, e: e, ch: ch, base: true }); }
  base(0, "Qu'est-ce qu'un registre ?", ["Une petite case mémoire située dans le processeur, très rapide d'accès", "Un fichier du disque où le programme range ses résultats", "Une zone de la RAM réservée au mot de passe", "Une instruction qui compare deux valeurs"], "Le processeur a quelques cases à lui, les registres (r4 à r15, plus pc, sp et sr sur MSP430). Il calcule dedans, car y accéder est bien plus rapide que d'aller en mémoire. Chaque registre contient un mot de 16 bits.");
  base(0, "Qu'est-ce qu'un pointeur ?", ["Une valeur qui est une adresse : elle dit où se trouve une donnée en mémoire", "La donnée elle-même, recopiée dans un registre", "Le numéro de la ligne en cours dans le listing", "Un registre qui ne peut contenir que zéro ou un"], "Un pointeur ne contient pas la donnée mais l'endroit où elle est. Exemple : dans check_password, r15 contient l'adresse de la saisie ; `@r15` veut dire « va lire ce qu'il y a à cette adresse ».");
  base(0, "Dans `mov.b @r15, r14`, quel rôle joue r15 ?", ["Celui d'un pointeur : il contient l'adresse de l'octet à lire", "Celui de la destination : il reçoit la valeur", "Celui d'un compteur de boucle", "Celui de la valeur de retour"], "Le `@` signifie « à l'adresse contenue dans ». r15 pointe sur un caractère de la saisie, et cet octet est copié dans r14. Rappel : la source est à gauche, la destination à droite.");
  base(0, "Que désigne `sp` (le pointeur de pile) ?", ["L'adresse du sommet de la pile", "L'adresse de la prochaine instruction", "Le résultat de la dernière comparaison", "Le premier argument d'une fonction"], "sp contient l'adresse du dernier élément empilé. L'adresse de la prochaine instruction est dans pc ; les drapeaux de comparaison sont dans sr ; l'argument et le résultat passent par r15.");
  base(1, "Que fait `clr r14` ?", ["Elle met r14 à zéro", "Elle compare r14 à zéro", "Elle efface r14 de la pile", "Elle ajoute 1 à r14"], "clr = clear : le registre vaut 0 après. On s'en sert pour démarrer un compteur (`clr r14`) ou pour renvoyer « faux » (`clr r15` avant `ret`). Comparer à zéro, c'est `tst`.");
  base(1, "Que fait `inc r12` ?", ["Elle ajoute 1 à r12", "Elle ajoute 2 à r12", "Elle met r12 à 1", "Elle retire 1 à r12"], "inc = increment : r12 augmente de 1. Dans le check_password par longueur, `inc r12` compte les caractères lus et `inc r15` avance au caractère suivant.");
  base(1, "Que fait `call #0x44bc <check_password>` ?", ["Elle empile l'adresse de retour, puis saute en 0x44bc", "Elle saute en 0x44bc sans rien garder", "Elle copie 0x44bc dans r15", "Elle compare pc à 0x44bc"], "call lance une fonction : elle range sur la pile l'adresse de l'instruction qui suit (pour savoir où revenir), puis saute au début de la fonction. `ret` fait le chemin inverse.");
  base(1, "Quelle différence entre `cmp` et `tst` ?", ["`cmp` compare deux valeurs ; `tst` compare un registre à zéro", "`cmp` modifie le registre ; `tst` ne le modifie pas", "`cmp` saute ; `tst` ne saute pas", "Aucune : ce sont deux noms de la même instruction"], "Les deux ne font que régler les drapeaux, sans modifier les registres ni sauter. `cmp #0x9, r12` demande « r12 vaut-il 9 ? », `tst r15` demande « r15 vaut-il 0 ? ». Le saut qui suit (`jz`, `jnz`) lit la réponse.");
  base(1, "Dans un listing, à quoi reconnaît-on une boucle ?", ["À un saut conditionnel qui revient en arrière, comme `jnz $-0x8`", "À une instruction `ret`", "À deux `mov` qui se suivent", "À un `call` vers une autre fonction"], "Un saut avec un décalage négatif (`$-0x..`) remonte dans le code : tant que la condition est vraie, on refait les mêmes lignes. Un décalage positif saute par-dessus des lignes : c'est un « si ».");
})();
