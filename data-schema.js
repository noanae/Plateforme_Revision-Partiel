/* Schéma d'ensemble de Kubernetes : les notions des sujets et les liens entre elles. */
(function () {
  "use strict";
  function box(x, y, w, h, col, t, lines, dash) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + col + '" fill-opacity=".13" stroke="' + col + '" stroke-width="1.5"' + (dash ? ' stroke-dasharray="6 5"' : "") + "/>";
    s += '<text x="' + (x + 10) + '" y="' + (y + 20) + '" class="st">' + t + "</text>";
    (lines || []).forEach(function (l, i) { s += '<text x="' + (x + 10) + '" y="' + (y + 38 + i * 16) + '" class="sl">' + l + "</text>"; });
    return s;
  }
  function arrow(x1, y1, x2, y2, label, lx, ly) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#a2a5bb" stroke-width="1.5" marker-end="url(#fl)"/>' + (label ? '<text x="' + lx + '" y="' + ly + '" class="sa">' + label + "</text>" : "");
  }
  var B = "#62adf7", G = "#5fd39a", O = "#f2b84b", P = "#c9c4f5", R = "#f08aa6", M = "#a2a5bb";
  var svg = '<svg viewBox="0 0 900 640" role="img" aria-label="Schéma de Kubernetes : du manifeste aux pods" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><marker id="fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a2a5bb"/></marker></defs>' +
    "<style>.st{font:600 13px system-ui,sans-serif;fill:#ecebf3}.sl{font:12px system-ui,sans-serif;fill:#c9cbdc}.sa{font:italic 12px system-ui,sans-serif;fill:#a2a5bb}.sg{font:700 12px system-ui,sans-serif;fill:#a2a5bb;letter-spacing:.08em}</style>" +
    /* hors du cluster */
    box(15, 40, 225, 78, P, "Toi", ["kubectl + un manifeste (YAML)", "kind, metadata, spec"]) +
    arrow(240, 79, 288, 79, "", 0, 0) + '<text x="15" y="138" class="sa">kubectl apply -f : « voici ce que je veux »</text>' +
    box(15, 150, 225, 62, M, "Un utilisateur extérieur", ["passe par un Service NodePort", "(port 30000 à 32767)"]) +
    '<polyline points="240,160 695,160 695,174" fill="none" stroke="#a2a5bb" stroke-width="1.5" marker-end="url(#fl)"/><text x="300" y="155" class="sa">accès depuis l\'extérieur</text>' +
    box(15, 250, 225, 150, M, "Pour regarder", ["get : lister (-A, -o wide, -l)", "describe : détail + événements", "logs : journaux de l'application", "exec -it … -- sh : entrer dedans", "explain : la doc d'un champ", "run … --rm : pod de test jetable"]) +
    /* cluster */
    '<rect x="270" y="10" width="615" height="620" rx="12" fill="none" stroke="' + B + '" stroke-width="2"/><text x="284" y="30" class="sg">CLUSTER</text>' +
    box(290, 42, 575, 74, B, "Plan de contrôle (control plane) : le cerveau", ["API server (reçoit kubectl) · scheduler (choisit le nœud) · etcd (mémoire)", "controller manager (corrige les écarts avec ce qui est demandé)"]) +
    '<rect x="290" y="140" width="575" height="335" rx="10" fill="none" stroke="' + M + '" stroke-width="1.5" stroke-dasharray="6 5"/><text x="302" y="134" class="sg">NAMESPACE (ex. default) : un espace de rangement</text>' +
    box(305, 176, 165, 62, O, "Deployment", ["ce que je veux :", "image + replicas: 3"]) +
    arrow(387, 238, 387, 276, "crée", 395, 262) +
    box(305, 278, 165, 72, O, "ReplicaSet", ["garde toujours 3 pods :", "en recrée un s'il en", "manque"]) +
    arrow(470, 314, 518, 314, "", 0, 0) + '<text x="305" y="368" class="sa">crée et surveille les pods →</text>' +
    box(540, 176, 310, 62, G, "Service : IP (CLUSTER-IP) et nom DNS stables", ["trouve ses pods par le sélecteur app: web", "ClusterIP = interne · NodePort = depuis l'extérieur"]) +
    arrow(600, 238, 572, 268, "", 0, 0) + arrow(685, 238, 685, 268, "", 0, 0) + arrow(770, 238, 798, 268, "", 0, 0) +
    box(520, 270, 104, 82, B, "Pod", ["label app: web", "conteneur", "nginx:1.27"]) +
    box(633, 270, 104, 82, B, "Pod", ["label app: web", "conteneur", "nginx:1.27"]) +
    box(746, 270, 104, 82, B, "Pod", ["label app: web", "IP qui change", "si recréé"]) +
    box(305, 392, 275, 70, R, "ConfigMap et Secret", ["config · Secret : encodé, pas chiffré", "donnés en variables ou en fichiers (volume)"]) +
    arrow(545, 392, 562, 354, "", 0, 0) +
    box(595, 392, 255, 70, R, "PersistentVolumeClaim", ["demande de stockage : les données", "survivent à la suppression du pod"]) +
    arrow(740, 392, 790, 354, "", 0, 0) +
    box(290, 494, 575, 122, B, "Nœuds de travail (workers) : les machines qui font tourner les pods", ["chaque pod est placé sur un nœud par le scheduler (colonne NODE de get pods -o wide)", "Pending + NODE &lt;none&gt; = aucun nœud attribué · nœud NotReady = il ne répond plus"]) +
    box(310, 560, 170, 44, M, "cluster-worker", ["kubelet + conteneurs"]) +
    box(495, 560, 170, 44, M, "cluster-worker2", ["kubelet + conteneurs"]) +
    "</svg>";
  window.DATA.k8s.schema = '<div class="schema">' + svg + "</div>" +
    "<h3>Les liens à retenir</h3><ul>" +
    "<li><b>Manifeste → cluster</b> : tu décris ce que tu veux en YAML, <code>kubectl apply -f</code> l'envoie à l'API server.</li>" +
    "<li><b>Deployment → ReplicaSet → pods</b> : le Deployment crée un ReplicaSet, qui maintient le nombre de pods (<code>replicas</code>).</li>" +
    "<li><b>Pod → conteneur → image</b> : un pod contient un ou plusieurs conteneurs, lancés depuis une image (<code>nginx:1.27</code>, 1.27 = le tag, la version).</li>" +
    "<li><b>Label ↔ sélecteur</b> : le label (<code>app: web</code>) est collé sur les pods ; le sélecteur du ReplicaSet et du Service s'en sert pour les retrouver. C'est pour ça qu'il apparaît deux fois dans un Deployment.</li>" +
    "<li><b>Service → pods</b> : l'IP d'un pod change quand il est recréé ; le Service donne une adresse et un nom DNS stables devant eux.</li>" +
    "<li><b>ConfigMap / Secret → pod</b> : injectés en variables d'environnement ou montés en fichiers par un volume.</li>" +
    "<li><b>PersistentVolumeClaim → pod</b> : sans lui, les données disparaissent avec le pod.</li>" +
    "<li><b>Pod → nœud</b> : le scheduler choisit le nœud ; le plan de contrôle surveille l'ensemble.</li></ul>";
})();
