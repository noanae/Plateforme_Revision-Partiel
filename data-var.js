/* Nouveaux exercices Kubernetes et assembleur : mêmes bases que les questions des sujets, autres cas. */
(function () {
  "use strict";
  var D = window.DATA, V = window.VAR || {};
  ["k8s", "asm"].forEach(function (s) {
    var base = D[s].qcm.slice();
    (V[s] || []).forEach(function (v) {
      var src = base[v.src];
      if (!src || src.hors || !v.q || !v.e || !Array.isArray(v.c) || v.c.length !== 4) return;
      var o = { q: v.q, c: v.c, e: v.e, ch: src.ch, ds: true, vr: true };
      if (v.code) o.code = v.code;
      D[s].qcm.push(o);
    });
  });
  /* Deux définitions demandées dans le sujet B, ajoutées en fin de liste pour ne pas décaler les identifiants. */
  D.k8s.qcm.push({ q: "Qu'est-ce qu'un manifeste ?", c: ["Un fichier YAML qui décrit l'état voulu d'un objet Kubernetes", "Une commande kubectl qui affiche les événements d'un pod", "Le journal des erreurs d'un conteneur", "La liste des nœuds du cluster"], e: "Un manifeste est un fichier YAML déclaratif : on y écrit ce qu'on veut (un Deployment avec 3 réplicas, un Service…), et `kubectl apply -f` demande au cluster de s'y conformer. Ses champs principaux : `apiVersion`, `kind` (le type d'objet), `metadata` (nom, namespace, labels) et `spec` (l'état voulu).", ch: 1, ds: 2 });
  D.k8s.qcm.push({ q: "Qu'est-ce qu'un ReplicaSet ?", c: ["L'objet qui maintient en permanence le nombre voulu de pods identiques", "L'objet qui donne une adresse IP stable à un groupe de pods", "Un ensemble de nœuds de travail du cluster", "Une copie de sauvegarde des données d'un pod"], e: "Le ReplicaSet surveille les pods choisis par son sélecteur : s'il en manque un, il en recrée un ; s'il y en a trop, il en supprime. On ne le crée presque jamais à la main : c'est le Deployment qui le crée et le pilote.", ch: 2, ds: 3 });
})();
