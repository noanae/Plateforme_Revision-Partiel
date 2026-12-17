/* Schéma d'ensemble de Kubernetes : les termes des sujets et les liens entre eux. Version sobre : une seule couleur d'accent. */
(function () {
  "use strict";
  var A = "#62adf7", L = "#3a405a", T = "#ecebf3", MU = "#9da1b8";
  function box(x, y, w, lines, title, accent) {
    var h = 28 + lines.length * 18 + 12;
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#1c1f2d" stroke="' + (accent ? A : L) + '" stroke-width="' + (accent ? 1.5 : 1) + '"/>';
    s += '<text x="' + (x + 14) + '" y="' + (y + 23) + '" class="st">' + title + "</text>";
    lines.forEach(function (l, i) {
      var yy = y + 43 + i * 18;
      s += typeof l === "string" ? '<text x="' + (x + 14) + '" y="' + yy + '" class="sl">' + l + "</text>"
        : '<text x="' + (x + 14) + '" y="' + yy + '" class="sl"><tspan class="sk">' + l[0] + "</tspan>  " + l[1] + "</text>";
    });
    return s;
  }
  function arrow(pts, label, lx, ly) {
    return '<polyline points="' + pts + '" fill="none" stroke="' + MU + '" stroke-width="1.25" marker-end="url(#fl)"/>' + (label ? '<text x="' + lx + '" y="' + ly + '" class="sa">' + label + "</text>" : "");
  }
  var svg = '<svg viewBox="0 0 1120 710" role="img" aria-label="Schéma de Kubernetes : tous les termes des sujets et leurs liens" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><marker id="fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + MU + '"/></marker></defs>' +
    "<style>.st{font:600 14px system-ui,sans-serif;fill:" + T + "}.sl{font:12.5px system-ui,sans-serif;fill:" + MU + "}.sk{fill:" + T + "}.sa{font:12px system-ui,sans-serif;fill:" + MU + "}.sg{font:600 11.5px system-ui,sans-serif;fill:" + A + ";letter-spacing:.12em}</style>" +
    /* hors du cluster */
    box(20, 40, 240, ["kubectl + manifeste (YAML)", "kind · metadata · spec"], "Toi") +
    arrow("260,72 308,72", "", 0, 0) + '<text x="20" y="126" class="sa">kubectl apply -f  →  API server</text>' +
    box(20, 142, 240, ["passe par un Service NodePort"], "Utilisateur extérieur") +
    arrow("260,160 820,160 820,178", "port 30000 à 32767", 330, 154) +
    box(20, 222, 240, [["get", "pods · nodes · namespaces"], ["-A", "tous les namespaces"], ["-o wide", "+ IP et nœud"], ["-l app=web", "filtre par label"], ["describe", "détail + événements"], ["logs", "journaux de l'appli"], ["exec -it", "entrer dans le pod"], ["explain", "doc d'un champ"], ["run --rm", "pod de test jetable"], ["--restart=Never", "pas de relance"]], "Commandes kubectl") +
    box(20, 458, 240, [["READY 1/1", "conteneur prêt"], ["Running", "il tourne"], ["Pending", "pas encore de nœud"], ["ImagePullBackOff", "image introuvable"], ["CrashLoopBackOff", "plante en boucle"]], "Statuts d'un pod") +
    /* cluster */
    '<rect x="290" y="10" width="810" height="685" rx="14" fill="none" stroke="' + A + '" stroke-width="1.5"/><text x="306" y="32" class="sg">CLUSTER</text>' +
    box(310, 44, 770, [["API server", "·"], ], "Plan de contrôle").replace('<tspan class="sk">API server</tspan>  ·', '<tspan class="sk">API server</tspan> reçoit kubectl  ·  <tspan class="sk">scheduler</tspan> place les pods  ·  <tspan class="sk">etcd</tspan> garde l’état  ·  <tspan class="sk">controller manager</tspan> corrige les écarts') +
    '<rect x="310" y="140" width="770" height="390" rx="12" fill="none" stroke="' + L + '" stroke-width="1.25" stroke-dasharray="5 5"/><text x="326" y="130" class="sg">NAMESPACE</text><text x="418" y="130" class="sa">default · kube-system</text>' +
    box(330, 180, 190, ["image nginx:1.27", "replicas: 3"], "Deployment") +
    arrow("425,256 425,298", "crée", 435, 282) +
    box(330, 300, 190, ["maintient 3 réplicas", "matchLabels app: web"], "ReplicaSet") +
    arrow("520,338 578,338", "crée", 536, 330) +
    box(580, 180, 480, ["IP stable (CLUSTER-IP) + nom DNS", [ "ClusterIP", "interne" ]], "Service").replace('<tspan class="sk">ClusterIP</tspan>  interne', '<tspan class="sk">ClusterIP</tspan> interne  ·  <tspan class="sk">NodePort</tspan> externe  ·  <tspan class="sk">port</tspan> → <tspan class="sk">targetPort</tspan> du conteneur') +
    arrow("655,256 655,298", "", 0, 0) + arrow("820,256 820,298", "sélecteur app: web", 830, 282) + arrow("985,256 985,298", "", 0, 0) +
    box(580, 300, 150, ["label app: web", "conteneur · image"], "Pod", true) +
    box(745, 300, 150, ["label app: web", "IP qui change"], "Pod", true) +
    box(910, 300, 150, ["label app: web", "placé sur un nœud"], "Pod", true) +
    box(330, 420, 190, ["configuration en clair"], "ConfigMap") +
    box(535, 420, 240, ["encodé base64, pas chiffré"], "Secret") +
    box(790, 420, 270, ["stockage qui survit au pod"], "PersistentVolumeClaim") +
    '<polyline points="425,420 425,398 655,398" fill="none" stroke="' + MU + '" stroke-width="1.25"/>' +
    arrow("655,420 655,378", "en variables ou en volume", 667, 403) + arrow("985,420 985,378", "volume", 997, 403) +
    '<text x="330" y="512" class="sa">Le label apparaît deux fois dans un Deployment : template (collé sur les pods) et matchLabels (recherché).</text>' +
    '<rect x="310" y="550" width="770" height="130" rx="12" fill="none" stroke="' + L + '" stroke-width="1.25"/><text x="326" y="572" class="sg">NŒUDS</text><text x="386" y="572" class="sa">kubectl get nodes : STATUS · ROLES · VERSION</text>' +
    box(330, 588, 230, [["Ready", "· control-plane"], "héberge le plan de contrôle"], "cluster-control-plane") +
    box(575, 588, 230, [["Ready", "· worker"], "héberge des pods"], "cluster-worker") +
    box(820, 588, 240, [["NotReady", "· worker"], "ne répond plus"], "cluster-worker2") +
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
