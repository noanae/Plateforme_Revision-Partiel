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
  var svg = '<svg viewBox="0 0 1120 840" role="img" aria-label="Schéma de Kubernetes : tous les termes des sujets et leurs liens" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><marker id="fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a2a5bb"/></marker></defs>' +
    "<style>.st{font:600 13px system-ui,sans-serif;fill:#ecebf3}.sl{font:12px system-ui,sans-serif;fill:#c9cbdc}.sa{font:italic 12px system-ui,sans-serif;fill:#a2a5bb}.sg{font:700 12px system-ui,sans-serif;fill:#a2a5bb;letter-spacing:.08em}</style>" +
    /* colonne de gauche : hors du cluster */
    box(15, 40, 250, 122, P, "Toi : kubectl + un manifeste", ["manifeste = fichier YAML qui décrit", "l'état voulu d'un objet", "kind : type · metadata : nom, labels", "spec : état voulu (image, replicas)", "apply -f : l'envoie à l'API server"]) +
    arrow(265, 80, 303, 80, "", 0, 0) +
    box(15, 176, 250, 62, M, "Un utilisateur extérieur", ["entre par un Service NodePort", "(port 30000 à 32767 d'un nœud)"]) +
    '<polyline points="265,186 820,186 820,202" fill="none" stroke="#a2a5bb" stroke-width="1.5" marker-end="url(#fl)"/><text x="322" y="180" class="sa">accès depuis l’extérieur</text>' +
    box(15, 256, 250, 172, M, "Les commandes pour regarder", ["get pods / nodes / namespaces : lister", "-A : tous les namespaces", "-o wide : + IP et nœud", "-l app=web : filtre par label", "describe : détail + événements", "logs : journaux de l'application", "exec -it … -- sh : entrer dedans", "explain : la doc d'un champ"]) +
    box(15, 444, 250, 86, M, "Pod de test : kubectl run", ["--image=busybox:1.36 : l'image", "--rm : supprimé à la sortie", "--restart=Never : simple pod"]) +
    box(15, 546, 250, 124, B, "Statuts d'un pod (get pods)", ["READY 1/1 : 1 conteneur prêt sur 1", "Running : il tourne", "Pending : pas encore de nœud", "ImagePullBackOff : image introuvable", "CrashLoopBackOff : plante en boucle"]) +
    /* cluster */
    '<rect x="285" y="10" width="820" height="815" rx="12" fill="none" stroke="' + B + '" stroke-width="2"/><text x="299" y="30" class="sg">CLUSTER : plan de contrôle + nœuds</text>' +
    box(305, 42, 780, 76, B, "Plan de contrôle (control plane) : le cerveau du cluster", ["API server : reçoit kubectl · scheduler : choisit le nœud de chaque pod", "etcd : la base qui garde l'état du cluster · controller manager : corrige les écarts avec l'état voulu"]) +
    '<rect x="305" y="150" width="780" height="475" rx="10" fill="none" stroke="' + M + '" stroke-width="1.5" stroke-dasharray="6 5"/><text x="317" y="140" class="sg">NAMESPACE (ex. default) : un espace de rangement qui sépare les objets</text>' +
    box(320, 204, 215, 86, O, "Deployment", ["l'application voulue :", "image + replicas: 3", "(réplica = copie d'un pod)"]) +
    arrow(427, 290, 427, 322, "crée", 435, 311) +
    box(320, 324, 215, 86, O, "ReplicaSet", ["garde toujours 3 pods :", "en recrée un s'il en manque", "sélecteur matchLabels: app: web"]) +
    arrow(535, 367, 568, 367, "", 0, 0) + '<text x="320" y="428" class="sa">→ crée et surveille les pods</text>' +
    box(570, 204, 500, 88, G, "Service : IP stable (CLUSTER-IP) + nom DNS", ["trouve ses pods par le sélecteur app: web ; on l'appelle par son nom (DNS)", "ClusterIP : interne · NodePort : ouvert à l'extérieur (30000 à 32767)", "port : du Service · targetPort : du conteneur · nodePort : sur les nœuds"]) +
    arrow(700, 292, 652, 322, "", 0, 0) + arrow(820, 292, 820, 322, "", 0, 0) + arrow(940, 292, 988, 322, "", 0, 0) +
    box(570, 324, 158, 102, B, "Pod", ["label app: web", "conteneur lancé depuis", "l'image nginx:1.27", "(1.27 = le tag)"]) +
    box(741, 324, 158, 102, B, "Pod", ["label app: web", "sa propre IP, qui", "change s'il est recréé", "READY 1/1 · Running"]) +
    box(912, 324, 158, 102, B, "Pod", ["label app: web", "placé sur un nœud", "par le scheduler", "(colonne NODE)"]) +
    box(320, 462, 240, 88, R, "ConfigMap et Secret", ["ConfigMap : config en clair", "Secret : sensible, encodé (base64),", "pas chiffré par défaut"]) +
    arrow(560, 506, 573, 506, "", 0, 0) +
    box(575, 462, 225, 88, R, "Donnés au pod", ["en variables d'environnement", "ou en fichiers par un volume", "(volumes + volumeMounts)"]) +
    arrow(687, 462, 660, 428, "", 0, 0) +
    box(815, 462, 255, 88, R, "PersistentVolumeClaim", ["demande de stockage persistant :", "sans lui, les données", "disparaissent avec le pod"]) +
    arrow(942, 462, 980, 428, "", 0, 0) +
    '<text x="320" y="582" class="sl">Dans un Deployment, le label app: web apparaît deux fois : template (collé sur les pods) et matchLabels (recherché).</text>' +
    '<text x="320" y="604" class="sl">Autre namespace à connaître : kube-system (les composants de Kubernetes). get pods -A les montre tous.</text>' +
    box(305, 645, 780, 165, B, "Nœuds (nodes) : les machines du cluster — kubectl get nodes", ["worker : nœud de travail, héberge les pods (ROLES &lt;none&gt;) · control-plane : héberge le plan de contrôle", "STATUS Ready : prêt · NotReady : ne répond plus, ne peut plus accueillir de pods", "VERSION : la version de Kubernetes installée sur le nœud"]) +
    box(320, 737, 240, 60, M, "cluster-control-plane", ["Ready · control-plane"]) +
    box(575, 737, 240, 60, M, "cluster-worker", ["Ready · héberge des pods"]) +
    box(830, 737, 240, 60, M, "cluster-worker2", ["NotReady · ne répond plus"]) +
    "</svg>";
  window.DATA.k8s.schema = '<div class="schema"><button type="button" class="zoom" onclick="this.parentNode.classList.toggle(\'grand\')">Agrandir / réduire le schéma</button>' + svg + "</div>" +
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
