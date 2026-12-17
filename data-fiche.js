/* Fiche rapide Kubernetes : tous les termes des questions des deux sujets, une ligne chacun. */
(function () {
  "use strict";
  function bloc(t, items) { return "<section><h3>" + t + "</h3><ul>" + items.map(function (i) { return "<li><b>" + i[0] + "</b> : " + i[1] + "</li>"; }).join("") + "</ul></section>"; }
  window.DATA.k8s.fiche = '<div class="fiche">' +
    bloc("L'architecture", [
      ["Cluster", "l'ensemble des machines pilotées par Kubernetes : un plan de contrôle + des nœuds de travail."],
      ["Nœud (node)", "une machine du cluster, qui fait tourner des pods."],
      ["Plan de contrôle", "le cerveau : API server, scheduler, etcd, controller manager."],
      ["API server", "la porte d'entrée : c'est à lui que <code>kubectl</code> parle."],
      ["Scheduler", "choisit sur quel nœud placer chaque pod."],
      ["etcd", "la base de données qui garde l'état du cluster."],
      ["Worker", "nœud de travail : il héberge les pods (ROLES <code>&lt;none&gt;</code>)."]
    ]) +
    bloc("Les objets", [
      ["Pod", "la plus petite unité : un ou plusieurs conteneurs qui partagent la même IP."],
      ["Conteneur", "l'application qui tourne, lancée depuis une image."],
      ["Image", "le modèle figé de l'application. Dans <code>nginx:1.27</code>, <code>1.27</code> est le tag (la version)."],
      ["Namespace", "un espace de rangement qui sépare les objets (<code>default</code>, <code>kube-system</code>)."],
      ["Label", "une étiquette clé-valeur collée sur un objet (<code>app: web</code>)."],
      ["Sélecteur", "le filtre qui retrouve les objets par leur label."],
      ["Deployment", "décrit l'application voulue (image, nombre de réplicas) et crée un ReplicaSet."],
      ["ReplicaSet", "maintient en permanence le nombre de pods demandé."],
      ["Réplica", "une copie identique d'un pod (<code>replicas: 3</code>)."]
    ]) +
    bloc("Le manifeste", [
      ["Manifeste", "le fichier YAML qui décrit l'état voulu d'un objet."],
      ["kind", "le type d'objet (Pod, Deployment, Service…)."],
      ["metadata", "son identité : nom, namespace, labels."],
      ["spec", "l'état voulu : image, replicas, ports…"],
      ["matchLabels / template", "le label apparaît deux fois : collé sur les pods (template) et recherché par le sélecteur (matchLabels). Les deux doivent correspondre."]
    ]) +
    bloc("Le réseau", [
      ["Service", "une adresse IP et un nom DNS stables devant un groupe de pods."],
      ["IP du pod / CLUSTER-IP", "l'IP d'un pod change s'il est recréé ; la CLUSTER-IP du Service est stable."],
      ["ClusterIP", "Service joignable seulement depuis l'intérieur du cluster (type par défaut)."],
      ["NodePort", "Service ouvert vers l'extérieur, sur un port de chaque nœud (30000 à 32767)."],
      ["port", "le port du Service."],
      ["targetPort", "le port du conteneur, là où le trafic arrive."],
      ["nodePort", "le port ouvert sur les nœuds."],
      ["DNS", "un pod joint une autre application par le nom de son Service, sans connaître d'IP."]
    ]) +
    bloc("La configuration et le stockage", [
      ["ConfigMap", "de la configuration non sensible, en clair."],
      ["Secret", "des données sensibles (mots de passe). Encodé en base64, pas chiffré par défaut."],
      ["Les lire", "en variables d'environnement, ou en fichiers montés par un volume (<code>volumes</code> + <code>volumeMounts</code>)."],
      ["PersistentVolumeClaim", "une demande de stockage persistant : sans lui, les données disparaissent avec le pod."]
    ]) +
    bloc("Les commandes", [
      ["kubectl apply -f dossier/", "crée ou met à jour les objets décrits dans les manifestes."],
      ["kubectl get pods / nodes / namespaces", "liste les objets."],
      ["-A", "tous les namespaces."],
      ["-o wide", "colonnes en plus : IP et nœud."],
      ["-l app=web", "seulement les objets qui portent ce label."],
      ["kubectl describe pod", "le détail et les événements : premier réflexe en cas de problème."],
      ["kubectl logs", "les journaux de l'application du conteneur."],
      ["kubectl exec -it POD -- sh", "ouvre un terminal dans le conteneur."],
      ["kubectl explain", "la documentation d'un champ (<code>deployment.spec</code>)."],
      ["kubectl run test --rm -it --image=… --restart=Never -- sh", "pod de test jetable : <code>--rm</code> le supprime à la sortie, <code>--restart=Never</code> crée un simple pod non relancé."]
    ]) +
    bloc("Lire une sortie", [
      ["READY 1/1", "1 conteneur prêt sur 1 attendu."],
      ["Running", "le pod tourne."],
      ["Pending (NODE &lt;none&gt;)", "aucun nœud ne lui a encore été attribué."],
      ["ImagePullBackOff", "l'image ne se télécharge pas : vérifier son nom et son tag."],
      ["CrashLoopBackOff", "le conteneur démarre, plante et redémarre en boucle : lire <code>kubectl logs</code>."],
      ["NotReady", "le nœud ne répond plus, il ne peut pas accueillir de pods."],
      ["VERSION", "la version de Kubernetes installée sur le nœud."]
    ]) + "</div>";
})();
