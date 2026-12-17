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
})();
