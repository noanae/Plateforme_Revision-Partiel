/* Kubernetes. Dans chaque QCM, la bonne réponse est TOUJOURS la première de c[] (l'appli mélange). */
window.DATA = window.DATA || {};
window.DATA.k8s = {
  nom: "Kubernetes",
  sous: "Linux sécurité avancée, Kubernetes",
  source: "Examen blanc corrigé, sujets A et B (32 questions) + notions probables",
  cours: [
    { h: "Le format de l'examen", html: `
<p class="lead">QROC de 1 h 30, sans document, 16 questions sur 20 points. Les deux sujets blancs suivent le même plan : il y a de fortes chances que le vrai sujet le suive aussi.</p>
<table><thead><tr><th>Questions</th><th>Ce qui est demandé</th></tr></thead><tbody>
<tr><td>1 à 3</td><td>Définitions par paires : pod et nœud, namespace et label, cluster et plan de contrôle, manifeste, Deployment, ReplicaSet, sélecteur.</td></tr>
<tr><td>4 à 6</td><td>Décrire une commande <code>kubectl</code> et dire à quoi elle sert, ou ce qu'elle affiche.</td></tr>
<tr><td>7 à 9</td><td>Lire une sortie de <code>kubectl get pods -o wide</code> ou <code>kubectl get nodes</code> (colonnes, états).</td></tr>
<tr><td>10 à 16</td><td>Service, ConfigMap, Secret, stockage, DNS, image, lecture d'un manifeste YAML.</td></tr>
</tbody></table>
<p><b>Méthode de réponse</b> : une phrase de définition + une phrase d'utilité. Pour une commande : ce qu'elle fait, puis ce que signifie chaque option.</p>` },
    { h: "1. Les objets de base", html: `
<table><thead><tr><th>Objet</th><th>Définition à écrire</th></tr></thead><tbody>
<tr><td><b>Cluster</b></td><td>Ensemble de nœuds pilotés par Kubernetes.</td></tr>
<tr><td><b>Plan de contrôle</b></td><td>Les composants qui gèrent le cluster : <b>API server</b>, <b>etcd</b>, <b>scheduler</b>, <b>controller manager</b>.</td></tr>
<tr><td><b>Nœud</b> (node)</td><td>Machine physique ou virtuelle qui exécute les pods. Les workers exécutent les pods applicatifs.</td></tr>
<tr><td><b>Pod</b></td><td>Plus petite unité déployable : un ou plusieurs conteneurs qui partagent réseau et volumes.</td></tr>
<tr><td><b>Namespace</b></td><td>Espace de noms qui isole un ensemble de ressources.</td></tr>
<tr><td><b>Label</b></td><td>Étiquette clé-valeur posée sur un objet, utilisée par les sélecteurs.</td></tr>
<tr><td><b>Sélecteur</b></td><td>Filtre sur les labels qui relie un objet aux pods qu'il gère.</td></tr>
<tr><td><b>Manifeste</b></td><td>Fichier YAML qui décrit un objet. <code>kind</code> : type d'objet. <code>metadata</code> : identité (nom, namespace, labels). <code>spec</code> : état souhaité.</td></tr>
<tr><td><b>Deployment</b></td><td>Décrit l'état souhaité (image, nombre de réplicas) ; Kubernetes crée et remplace les pods pour s'y conformer. Il crée un <b>ReplicaSet</b>.</td></tr>
<tr><td><b>ReplicaSet</b></td><td>Maintient le bon nombre de pods identiques.</td></tr>
<tr><td><b>Image</b></td><td>Le modèle (application + dépendances) à partir duquel le conteneur est créé. Dans <code>nginx:1.27</code>, <code>1.27</code> est le <b>tag</b> : la version de l'image.</td></tr>
</tbody></table>
<p><b>Chaîne à retenir</b> : Deployment → ReplicaSet → Pods → conteneurs. Dans un Deployment, <code>selector.matchLabels</code> doit correspondre aux <code>labels</code> du <code>template</code> : c'est ainsi qu'il reconnaît ses pods (d'où le label écrit deux fois).</p>
<p><b>Composants (à connaître en une ligne)</b> : API server = porte d'entrée, tout passe par lui (kubectl lui parle). etcd = base clé-valeur qui stocke l'état du cluster. Scheduler = choisit le nœud de chaque pod. Controller manager = boucles qui ramènent l'état réel vers l'état souhaité. Sur chaque nœud : <b>kubelet</b> (lance les conteneurs des pods), <b>kube-proxy</b> (règles réseau des Services), moteur de conteneurs.</p>` },
    { h: "2. Les commandes kubectl", html: `
<table><thead><tr><th>Commande</th><th>Réponse attendue</th></tr></thead><tbody>
<tr><td><code>kubectl apply -f manifests/</code></td><td>Crée ou met à jour dans le cluster tous les objets décrits par les fichiers YAML du dossier.</td></tr>
<tr><td><code>kubectl get nodes</code></td><td>Liste des nœuds : état (Ready / NotReady), rôle, âge, version.</td></tr>
<tr><td><code>kubectl get namespaces</code></td><td>Liste des namespaces (default, kube-system, …), état (Active), âge.</td></tr>
<tr><td><code>kubectl get pods -A -o wide</code></td><td><code>-A</code> : tous les namespaces. <code>-o wide</code> : colonnes en plus, dont l'IP et le nœud de chaque pod.</td></tr>
<tr><td><code>kubectl get pods -l app=web</code></td><td>Seulement les pods qui portent le label app=web (<code>-l</code> filtre sur un label).</td></tr>
<tr><td><code>kubectl describe pod NOM</code></td><td>Détail et <b>événements</b> du pod : premier réflexe en cas de problème.</td></tr>
<tr><td><code>kubectl logs NOM</code></td><td>Journaux du conteneur : utile quand il plante.</td></tr>
<tr><td><code>kubectl exec -it NOM -- sh</code></td><td>Ouvre un shell interactif dans le conteneur du pod.</td></tr>
<tr><td><code>kubectl explain deployment.spec</code></td><td>Affiche la documentation des champs d'un manifeste.</td></tr>
<tr><td><code>kubectl run test --rm -it --image=busybox:1.36 --restart=Never -- sh</code></td><td>Crée un pod seul nommé test et y ouvre un shell ; <code>--rm</code> le supprime à la sortie. Sert à tester depuis l'intérieur du cluster.</td></tr>
</tbody></table>
<p><b>Probables en plus</b> : <code>kubectl get svc</code> (Services), <code>kubectl get deploy</code>, <code>kubectl delete -f fichier.yaml</code>, <code>kubectl scale deployment web --replicas=5</code>, <code>kubectl rollout status deployment/web</code>, <code>kubectl rollout undo deployment/web</code> (retour à la version précédente), <code>kubectl -n NAMESPACE …</code> (cibler un namespace), <code>kubectl port-forward</code> (ouvrir un port local vers un pod ou un Service), <code>kubectl get events</code>.</p>` },
    { h: "3. Lire une sortie et diagnostiquer", html: `
<pre>NAME                  READY  STATUS            RESTARTS  AGE  IP          NODE
web-6b7f9c5d4-x2k8p   1/1    Running           0         5m   10.244.1.4  cluster-worker
api-5c8d7f6b9-h4j2l   0/1    ImagePullBackOff  0         2m   10.244.1.5  cluster-worker
db-7f4b8c6d5-m3n1r    0/1    Pending           0         2m   &lt;none&gt;      &lt;none&gt;</pre>
<table><thead><tr><th>Ce qu'on voit</th><th>Ce que ça veut dire</th><th>Quoi faire</th></tr></thead><tbody>
<tr><td><b>READY 1/1</b></td><td>Conteneurs prêts / conteneurs du pod. 1/1 : le seul conteneur est prêt à recevoir du trafic.</td><td></td></tr>
<tr><td><b>ImagePullBackOff</b> (ou ErrImagePull)</td><td>Image introuvable ou impossible à télécharger.</td><td>Vérifier le nom de l'image et son tag (et l'accès au registre).</td></tr>
<tr><td><b>Pending</b></td><td>Aucun nœud ne peut accueillir le pod : pas encore planifié (NODE &lt;none&gt;).</td><td><code>describe</code> : ressources insuffisantes, volume non lié…</td></tr>
<tr><td><b>CrashLoopBackOff</b></td><td>Le conteneur démarre puis plante, en boucle.</td><td><code>kubectl logs POD</code></td></tr>
<tr><td><b>RESTARTS</b></td><td>Nombre de redémarrages du conteneur.</td><td></td></tr>
<tr><td>Nœud <b>NotReady</b></td><td>Pas prêt à accueillir des pods : kubelet ou réseau pas opérationnel, ou nœud en panne.</td><td></td></tr>
<tr><td>ROLES <b>control-plane</b> / &lt;none&gt;</td><td>Nœud du plan de contrôle qui pilote le cluster / nœud de travail (worker).</td><td></td></tr>
<tr><td>Colonne <b>VERSION</b></td><td>Version de Kubernetes (du kubelet) sur chaque nœud.</td><td></td></tr>
</tbody></table>
<p>Nom d'un pod de Deployment : <code>web-6b7f9c5d4-x2k8p</code> = nom du Deployment + identifiant du ReplicaSet + identifiant du pod.</p>` },
    { h: "4. Réseau : Service et DNS", html: `
<ul>
<li><b>Service</b> : adresse IP et nom DNS <b>stables</b> devant un groupe de pods choisis par leurs labels, avec répartition des requêtes.</li>
<li><b>ClusterIP</b> : accessible seulement dans le cluster (type par défaut). <b>NodePort</b> : ouvert en plus sur un port de chaque nœud. <b>LoadBalancer</b> : en plus, un répartiteur de charge externe (cloud).</li>
<li><b>port</b> : port du Service dans le cluster. <b>targetPort</b> : port du conteneur visé. <b>nodePort</b> : port ouvert sur chaque nœud (30000 à 32767).</li>
<li><b>IP d'un pod</b> : propre à chaque pod, elle change dès que le pod est recréé. <b>CLUSTER-IP</b> : adresse fixe du Service, interne au cluster ; c'est elle qui est stable.</li>
<li><b>DNS</b> : un pod joint une autre application par le nom du Service : <code>service.namespace.svc.cluster.local</code>, ou le nom court dans le même namespace.</li>
</ul>
<pre>spec:
  type: NodePort
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 8080
      nodePort: 30080</pre>` },
    { h: "5. Configuration et stockage", html: `
<ul>
<li><b>ConfigMap</b> : configuration non sensible. <b>Secret</b> : données sensibles (mots de passe, jetons).</li>
<li>Un Secret n'est <b>pas chiffré par défaut</b> : il est seulement <b>encodé en base64</b>.</li>
<li>Lire un Secret dans un conteneur : variable d'environnement (<code>secretKeyRef</code>) ou fichier monté en volume.</li>
<li>Fournir les fichiers d'une ConfigMap : la monter comme volume. <code>volumes</code> déclare la ConfigMap, <code>volumeMounts</code> indique le dossier dans le conteneur. (En variable : <code>configMapKeyRef</code>.)</li>
<li>Sans stockage persistant, les données d'un pod sont <b>perdues</b> quand il est supprimé.</li>
<li><b>PersistentVolumeClaim</b> (PVC) : demande de stockage persistant ; les données survivent à la suppression du pod. Le PVC se lie à un <b>PersistentVolume</b> (PV), le stockage réel.</li>
</ul>` },
    { h: "6. Notions probables en plus (module sécurité)", html: `
<p class="lead">Hors examens blancs, mais cohérent avec l'intitulé « Linux sécurité avancée ». À connaître en une ligne chacune.</p>
<ul>
<li><b>Rolling update</b> : un Deployment remplace les pods progressivement, sans coupure ; <code>rollout undo</code> revient en arrière.</li>
<li><b>Sondes</b> : <i>liveness</i> (le conteneur est-il vivant ? sinon redémarrage), <i>readiness</i> (est-il prêt ? sinon retiré du Service).</li>
<li><b>requests / limits</b> : ressources garanties / plafond de CPU et de mémoire. Dépasser la limite mémoire : <b>OOMKilled</b>.</li>
<li><b>RBAC</b> : Role (droits dans un namespace) + RoleBinding (qui les reçoit) ; ClusterRole pour tout le cluster. <b>ServiceAccount</b> : identité d'un pod.</li>
<li><b>NetworkPolicy</b> : filtre le trafic entre pods (par défaut tout est ouvert).</li>
<li><b>securityContext</b> : <code>runAsNonRoot</code>, <code>readOnlyRootFilesystem</code>, pas de conteneur privilégié.</li>
<li><b>StatefulSet</b> : pods avec identité et stockage stables (bases de données). <b>DaemonSet</b> : un pod par nœud. <b>Job / CronJob</b> : tâche ponctuelle / planifiée.</li>
<li><b>Ingress</b> : routage HTTP(S) par nom d'hôte ou chemin vers des Services.</li>
<li><b>kind</b> : Kubernetes dans Docker ; chaque nœud est un conteneur (d'où les noms cluster-control-plane, cluster-worker).</li>
</ul>` }
  ],
  qcm: [
    { t: "Sujet A", ds: 1, q: "Qu'est-ce qu'un pod ?", c: ["La plus petite unité déployable : un ou plusieurs conteneurs partageant réseau et volumes", "Une machine qui exécute des conteneurs", "Un fichier YAML qui décrit un objet", "Un espace de noms qui isole des ressources"], e: "Le nœud est la machine ; le pod est l'unité déployée dessus." },
    { t: "Sujet A", ds: 1, q: "Qu'est-ce qu'un nœud (node) ?", c: ["Une machine physique ou virtuelle qui exécute les pods", "Un groupe de conteneurs partageant le réseau", "Le composant qui stocke l'état du cluster", "Une étiquette clé-valeur"], e: "Les workers exécutent les pods applicatifs." },
    { t: "Sujet A", ds: 2, q: "Qu'est-ce qu'un namespace ?", c: ["Un espace de noms qui isole un ensemble de ressources", "Une étiquette clé-valeur posée sur un objet", "Un réseau privé entre deux pods", "Le nom DNS d'un Service"], e: "default et kube-system sont des namespaces." },
    { t: "Sujet A", ds: 2, q: "Qu'est-ce qu'un label ?", c: ["Une étiquette clé-valeur posée sur un objet, utilisée par les sélecteurs", "Le nom unique d'un pod", "La version d'une image", "Un commentaire dans un manifeste"], e: "Exemple : app=web." },
    { t: "Sujet A", ds: 3, q: "Quel objet un Deployment crée-t-il pour maintenir le bon nombre de pods ?", c: ["Un ReplicaSet", "Un Service", "Un DaemonSet", "Un PersistentVolumeClaim"], e: "Deployment → ReplicaSet → Pods." },
    { t: "Sujet A", ds: 3, q: "À quoi sert un Deployment ?", c: ["Décrire l'état souhaité (image, nombre de réplicas) ; Kubernetes crée et remplace les pods pour s'y conformer", "Donner une adresse IP stable à des pods", "Stocker des données sensibles", "Isoler des ressources par équipe"], e: "C'est une description déclarative de l'état voulu." },
    { t: "Sujet A", ds: 4, q: "Que fait `kubectl apply -f manifests/` ?", c: ["Crée ou met à jour tous les objets décrits par les fichiers YAML du dossier", "Supprime tous les objets du dossier", "Affiche le contenu des fichiers YAML", "Vérifie la syntaxe sans rien créer"], e: "`-f` désigne un fichier ou un dossier de manifestes." },
    { t: "Sujet A", ds: 5, q: "Quelle commande donne le détail et les événements d'un pod, premier réflexe en cas de problème ?", c: ["`kubectl describe pod NOM`", "`kubectl logs NOM`", "`kubectl get pod NOM`", "`kubectl explain pod`"], e: "Les événements disent pourquoi un pod ne démarre pas." },
    { t: "Sujet A", ds: 5, q: "À quoi sert `kubectl logs web-6b7f9c5d4-x2k8p` ?", c: ["Afficher les journaux du conteneur, utile quand il plante", "Afficher les événements du pod", "Ouvrir un shell dans le pod", "Lister les pods du Deployment web"], e: "describe = événements ; logs = sortie de l'application." },
    { t: "Sujet A", ds: 6, q: "Que renvoie `kubectl get nodes` ?", c: ["La liste des nœuds avec leur état (Ready / NotReady), leur rôle, leur âge et leur version", "La liste des pods avec leur IP", "La liste des namespaces", "La liste des Services avec leur CLUSTER-IP"], e: "Colonnes : NAME, STATUS, ROLES, AGE, VERSION." },
    { t: "Sujet A", ds: 7, q: "Dans `kubectl get pods`, que signifie READY « 1/1 » ?", c: ["1 conteneur prêt sur 1 conteneur dans le pod", "1 pod prêt sur 1 réplica demandé", "1 redémarrage sur 1 autorisé", "1 nœud prêt sur 1 nœud"], e: "READY compte les conteneurs prêts sur ceux du pod." },
    { t: "Sujet A", ds: 8, q: "Un pod est en `ImagePullBackOff`. Que vérifier ?", c: ["Le nom de l'image et son tag : l'image est introuvable ou impossible à télécharger", "Les journaux de l'application", "Le nombre de réplicas", "Le port du Service"], e: "Souvent une faute de frappe dans le nom ou un tag qui n'existe pas." },
    { t: "Sujet A", ds: 9, q: "Un pod est en `Pending` avec NODE `<none>`. Qu'est-ce que cela signifie ?", c: ["Aucun nœud ne peut l'accueillir : il n'est pas encore planifié", "Le conteneur plante en boucle", "L'image est introuvable", "Le pod est en cours de suppression"], e: "Le scheduler n'a trouvé aucun nœud (ressources, volume non lié…)." },
    { t: "Sujet A", ds: 10, q: "À quoi sert un Service ?", c: ["Fournir une IP et un nom DNS stables devant un groupe de pods choisis par leurs labels, avec répartition des requêtes", "Maintenir le bon nombre de pods", "Stocker la configuration", "Planifier les pods sur les nœuds"], e: "Les IP des pods changent ; celle du Service reste." },
    { t: "Sujet A", ds: 10, q: "Différence entre ClusterIP et NodePort ?", c: ["ClusterIP : accessible seulement dans le cluster. NodePort : ouvert en plus sur un port de chaque nœud", "ClusterIP : ouvert sur chaque nœud. NodePort : interne au cluster", "ClusterIP : pour les Secrets. NodePort : pour les ConfigMaps", "Aucune : ce sont deux noms du même type"], e: "ClusterIP est le type par défaut." },
    { t: "Sujet A", ds: 11, q: "Dans un Service : `port: 80`, `targetPort: 8080`, `nodePort: 30080`. Que désigne `targetPort` ?", c: ["Le port du conteneur visé", "Le port du Service dans le cluster", "Le port ouvert sur chaque nœud", "Le port de l'API server"], e: "port = Service ; targetPort = conteneur ; nodePort = nœud." },
    { t: "Sujet A", ds: 11, q: "Dans quelle plage se trouve un `nodePort` ?", c: ["30000 à 32767", "1 à 1023", "8000 à 9000", "49152 à 65535"], e: "Plage par défaut des NodePort." },
    { t: "Sujet A", ds: 12, q: "Un Secret est-il chiffré par défaut ?", c: ["Non : il est seulement encodé en base64", "Oui, en AES-256", "Oui, avec la clé du cluster", "Non : il est stocké en clair dans le manifeste du pod"], e: "base64 est un encodage, pas un chiffrement." },
    { t: "Sujet A", ds: 12, q: "Différence entre une ConfigMap et un Secret ?", c: ["ConfigMap : configuration non sensible. Secret : données sensibles (mots de passe, jetons)", "ConfigMap : données chiffrées. Secret : données en clair", "ConfigMap : pour les pods. Secret : pour les nœuds", "ConfigMap : fichiers. Secret : variables d'environnement uniquement"], e: "Les deux s'injectent en variable d'environnement ou en volume." },
    { t: "Sujet A", ds: 13, q: "À quoi sert un PersistentVolumeClaim ?", c: ["Demander un stockage persistant : les données survivent à la suppression du pod", "Limiter la mémoire d'un conteneur", "Sauvegarder l'état du cluster", "Partager le réseau entre conteneurs"], e: "Le PVC se lie à un PersistentVolume." },
    { t: "Sujet A", ds: 14, q: "Entre l'IP d'un pod et la CLUSTER-IP d'un Service, laquelle est stable dans le temps ?", c: ["La CLUSTER-IP ; l'IP du pod change dès qu'il est recréé", "L'IP du pod ; la CLUSTER-IP change à chaque requête", "Les deux sont stables", "Aucune des deux"], e: "C'est la raison d'être du Service." },
    { t: "Sujet A", ds: 15, q: "Que fait `kubectl get pods -l app=web` ?", c: ["Liste uniquement les pods qui portent le label app=web", "Liste les pods du namespace web", "Liste les journaux des pods web", "Liste les pods en large"], e: "`-l` filtre sur un label." },
    { t: "Sujet A", ds: 16, q: "Comment fournir à un conteneur les fichiers d'une ConfigMap ?", c: ["La monter comme volume : `volumes` la déclare, `volumeMounts` indique le dossier", "Avec `kubectl logs`", "En la copiant dans l'image avec `kubectl apply`", "Avec un Service de type NodePort"], e: "On peut aussi lire une clé en variable d'environnement (configMapKeyRef)." },
    { t: "Sujet B", ds: 1, q: "Quels composants forment le plan de contrôle ?", c: ["API server, etcd, scheduler, controller manager", "kubelet, kube-proxy, moteur de conteneurs", "Pod, ReplicaSet, Deployment", "ClusterIP, NodePort, LoadBalancer"], e: "kubelet et kube-proxy tournent sur chaque nœud." },
    { t: "Sujet B", ds: 1, q: "Qu'est-ce qu'un cluster Kubernetes ?", c: ["Un ensemble de nœuds pilotés par Kubernetes", "Un groupe de conteneurs dans un pod", "Un fichier de configuration", "Un registre d'images"], e: "Plan de contrôle + nœuds de travail." },
    { t: "Sujet B", ds: 2, q: "Dans un manifeste, à quoi sert `kind` ?", c: ["À donner le type d'objet (Pod, Deployment, Service…)", "À donner le nom de l'objet", "À donner la version de l'image", "À donner le namespace"], e: "metadata porte l'identité : nom, namespace, labels." },
    { t: "Sujet B", ds: 2, q: "Dans un manifeste, que contient `metadata` ?", c: ["L'identité de l'objet : nom, namespace, labels", "L'état souhaité de l'objet", "Le type d'objet", "La liste des conteneurs"], e: "L'état souhaité est dans `spec`." },
    { t: "Sujet B", ds: 3, q: "Qu'est-ce qu'un sélecteur ?", c: ["Un filtre sur les labels qui relie un objet aux pods qu'il gère", "Un outil pour choisir le nœud d'un pod", "Une option de kubectl pour choisir le namespace", "Un champ qui choisit l'image"], e: "Deployment et Service retrouvent leurs pods par sélecteur." },
    { t: "Sujet B", ds: 4, q: "Dans `kubectl get pods -A -o wide`, que fait `-A` ?", c: ["Liste les pods de tous les namespaces", "Affiche toutes les colonnes", "Affiche aussi les pods supprimés", "Trie par âge"], e: "`-A` = `--all-namespaces`." },
    { t: "Sujet B", ds: 4, q: "Que rajoute `-o wide` à `kubectl get pods` ?", c: ["Des colonnes supplémentaires, dont l'IP et le nœud de chaque pod", "Le YAML complet de chaque pod", "Les journaux de chaque pod", "Les pods de tous les namespaces"], e: "`-o yaml` donnerait le YAML complet." },
    { t: "Sujet B", ds: 5, q: "Que fait `kubectl exec -it web-6b7f9c5d4-x2k8p -- sh` ?", c: ["Ouvre un shell interactif dans le conteneur du pod", "Redémarre le pod", "Crée un nouveau pod nommé sh", "Affiche les journaux en continu"], e: "`-it` : interactif avec terminal ; après `--` vient la commande à lancer." },
    { t: "Sujet B", ds: 5, q: "Que fait `kubectl explain deployment.spec` ?", c: ["Affiche la documentation des champs d'un manifeste", "Affiche l'état du Deployment", "Explique pourquoi un pod plante", "Valide un fichier YAML"], e: "Très utile pour retrouver le nom d'un champ." },
    { t: "Sujet B", ds: 6, q: "Que renvoie `kubectl get namespaces` ?", c: ["La liste des namespaces (default, kube-system…) avec leur état (Active) et leur âge", "La liste des pods de chaque namespace", "La liste des nœuds", "Le namespace courant uniquement"], e: "Colonnes : NAME, STATUS, AGE." },
    { t: "Sujet B", ds: 7, q: "`kubectl get nodes` affiche cluster-control-plane, cluster-worker et cluster-worker2. À quoi correspondent-ils ?", c: ["Un nœud de plan de contrôle qui pilote le cluster et deux nœuds de travail qui exécutent les pods", "Trois pods du même Deployment", "Trois namespaces", "Trois clusters différents"], e: "ROLES vaut control-plane pour le premier, <none> pour les workers." },
    { t: "Sujet B", ds: 8, q: "Un nœud est `NotReady`. Qu'est-ce que cela signifie ?", c: ["Il n'est pas prêt à accueillir des pods : kubelet ou réseau pas opérationnel, ou nœud en panne", "Il n'a aucun pod", "Il est en cours de mise à jour de version", "Son image est introuvable"], e: "Le plan de contrôle ne reçoit plus de signal correct du kubelet." },
    { t: "Sujet B", ds: 9, q: "Dans `kubectl get nodes`, à quoi correspond la colonne VERSION ?", c: ["La version de Kubernetes (du kubelet) installée sur chaque nœud", "La version de l'image des pods", "La version du système d'exploitation", "La version de kubectl"], e: "Exemple : v1.31.0." },
    { t: "Sujet B", ds: 10, q: "Comment un conteneur lit-il la valeur d'un Secret ?", c: ["Par une variable d'environnement (secretKeyRef) ou un fichier monté en volume", "Par `kubectl logs`", "Par le DNS du cluster", "Par le champ `image` du manifeste"], e: "Deux façons : variable ou volume." },
    { t: "Sujet B", ds: 11, q: "Dans un Deployment, pourquoi le label `app: web` apparaît-il deux fois (matchLabels et template) ?", c: ["Le sélecteur doit correspondre aux labels du modèle de pod : c'est ainsi que le Deployment reconnaît ses pods", "Par erreur : une seule fois suffit", "Une fois pour le Service, une fois pour le Secret", "Une fois par réplica"], e: "selector.matchLabels = template.metadata.labels." },
    { t: "Sujet B", ds: 11, q: "Que décrit ce manifeste ?", code: "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: web\n  template:\n    metadata:\n      labels:\n        app: web\n    spec:\n      containers:\n        - name: nginx\n          image: nginx:1.27", c: ["Un Deployment nommé web qui maintient 3 pods nginx:1.27", "Un Service nommé web sur 3 ports", "Un pod nommé nginx avec 3 conteneurs", "Un ReplicaSet de 27 pods"], e: "kind: Deployment, replicas: 3, image nginx:1.27." },
    { t: "Sujet B", ds: 12, q: "Un pod est en `CrashLoopBackOff`. Que se passe-t-il et quelle commande utiliser ?", c: ["Le conteneur démarre puis plante en boucle ; `kubectl logs POD`", "L'image est introuvable ; `kubectl get nodes`", "Aucun nœud disponible ; `kubectl apply`", "Le pod est prêt ; `kubectl exec`"], e: "Les journaux montrent l'erreur de l'application. `--previous` donne ceux du conteneur précédent." },
    { t: "Sujet B", ds: 13, q: "Comment un pod joint-il une autre application du cluster sans connaître son IP ?", c: ["Par le nom DNS du Service : `service.namespace.svc.cluster.local`, ou le nom court dans le même namespace", "Par le nom du pod suivi de `.local`", "Par l'adresse du nœud et le port 80", "Par `kubectl exec`"], e: "Le DNS du cluster résout le nom du Service vers sa CLUSTER-IP." },
    { t: "Sujet B", ds: 14, q: "Dans `nginx:1.27`, à quoi correspond `1.27` ?", c: ["Le tag : la version de l'image", "Le port du conteneur", "Le nombre de réplicas", "La version de Kubernetes"], e: "Sans tag, c'est `latest` qui est utilisé." },
    { t: "Sujet B", ds: 14, q: "Qu'est-ce qu'une image de conteneur ?", c: ["Le modèle (application + dépendances) à partir duquel le conteneur est créé", "Une capture de l'état d'un pod en cours d'exécution", "Un fichier YAML de déploiement", "Une sauvegarde d'etcd"], e: "Le conteneur est une instance de l'image." },
    { t: "Sujet B", ds: 15, q: "Que deviennent les données d'un pod sans stockage persistant quand il est supprimé ?", c: ["Elles sont perdues ; un PersistentVolumeClaim permet de les conserver", "Elles sont copiées dans etcd", "Elles restent sur le nœud et reviennent automatiquement", "Elles sont envoyées au Service"], e: "Le système de fichiers d'un conteneur est éphémère." },
    { t: "Sujet B", ds: 16, q: "Dans `kubectl run test --rm -it --image=busybox:1.36 --restart=Never -- sh`, que fait `--rm` ?", c: ["Supprime le pod à la sortie du shell", "Supprime l'image après usage", "Redémarre le pod en cas d'échec", "Retire le pod du Service"], e: "On obtient un pod jetable pour tester depuis l'intérieur du cluster." },
    { t: "Sujet B", ds: 16, q: "À quoi sert `--restart=Never` dans `kubectl run` ?", c: ["À créer un pod seul, qui n'est pas relancé", "À interdire la suppression du pod", "À désactiver le réseau du pod", "À empêcher le téléchargement de l'image"], e: "Un simple pod, sans contrôleur au-dessus." },
    { t: "Probable", q: "Quel composant choisit le nœud sur lequel un pod sera placé ?", c: ["Le scheduler", "Le kubelet", "etcd", "kube-proxy"], e: "Le scheduler planifie ; le kubelet exécute." },
    { t: "Probable", q: "Quel composant stocke l'état du cluster ?", c: ["etcd, une base clé-valeur", "L'API server", "Le controller manager", "Le kubelet"], e: "Tout l'état passe par l'API server et est stocké dans etcd." },
    { t: "Probable", q: "Quel est le rôle du kubelet ?", c: ["Agent sur chaque nœud qui lance et surveille les conteneurs des pods", "Répartir le trafic des Services", "Stocker les Secrets", "Planifier les pods"], e: "Un nœud dont le kubelet ne répond plus passe NotReady." },
    { t: "Probable", q: "Avec quel composant `kubectl` communique-t-il ?", c: ["L'API server", "etcd directement", "Le kubelet de chaque nœud", "Le scheduler"], e: "L'API server est la porte d'entrée du cluster." },
    { t: "Probable", q: "Quelle commande passe le Deployment web à 5 réplicas ?", c: ["`kubectl scale deployment web --replicas=5`", "`kubectl get deployment web -r 5`", "`kubectl run web --replicas=5`", "`kubectl describe deployment web 5`"], e: "On peut aussi modifier `replicas` dans le manifeste et refaire `apply`." },
    { t: "Probable", q: "Quelle commande revient à la version précédente d'un Deployment ?", c: ["`kubectl rollout undo deployment/web`", "`kubectl delete deployment web`", "`kubectl apply --previous`", "`kubectl logs --previous`"], e: "`rollout status` suit une mise à jour en cours." },
    { t: "Probable", q: "Que se passe-t-il si on supprime à la main un pod géré par un Deployment ?", c: ["Le ReplicaSet en recrée un pour revenir au nombre de réplicas voulu", "Le Deployment est supprimé", "Le nombre de réplicas baisse définitivement", "Le nœud passe NotReady"], e: "C'est la boucle de réconciliation : état réel → état souhaité. Le nouveau pod a un autre nom et une autre IP." },
    { t: "Probable", q: "Quelle sonde retire un pod du Service tant qu'il n'est pas prêt ?", c: ["La readiness probe", "La liveness probe", "Le scheduler", "Le rollout"], e: "La liveness redémarre un conteneur bloqué ; la readiness coupe le trafic." },
    { t: "Probable", q: "Quel objet filtre le trafic réseau entre pods ?", c: ["Une NetworkPolicy", "Un Secret", "Un Namespace", "Un ReplicaSet"], e: "Sans NetworkPolicy, tous les pods peuvent se parler." },
    { t: "Probable", q: "Quel mécanisme donne des droits à un utilisateur ou à un pod dans un namespace ?", c: ["RBAC : un Role et un RoleBinding", "Un label et un sélecteur", "Une ConfigMap", "Un NodePort"], e: "ClusterRole et ClusterRoleBinding pour tout le cluster." },
    { t: "Probable", q: "Quelle option de kubectl cible le namespace `prod` ?", c: ["`-n prod`", "`-A prod`", "`-l prod`", "`-o prod`"], e: "`-n` = `--namespace`." },
    { t: "Probable", q: "Quel objet lance exactement un pod sur chaque nœud (agent de logs, de supervision) ?", c: ["Un DaemonSet", "Un StatefulSet", "Un Deployment", "Un CronJob"], e: "StatefulSet : identité et stockage stables. Job / CronJob : tâche ponctuelle / planifiée." },
    { t: "Probable", q: "Un conteneur dépasse sa limite de mémoire. Quel état apparaît ?", c: ["OOMKilled", "ImagePullBackOff", "Pending", "NotReady"], e: "limits = plafond ; requests = ressources garanties, utilisées par le scheduler." }
  ],
  fiches: [
    { q: "Qu'est-ce qu'un pod ? Qu'est-ce qu'un nœud (node) ?", r: "Pod : plus petite unité déployable, un ou plusieurs conteneurs partageant réseau et volumes. Nœud : machine (physique ou virtuelle) qui exécute les pods." },
    { q: "Qu'est-ce qu'un namespace ? Qu'est-ce qu'un label ?", r: "Namespace : espace de noms qui isole un ensemble de ressources. Label : étiquette clé-valeur posée sur un objet, utilisée par les sélecteurs." },
    { q: "À quoi sert un Deployment ? Quel objet crée-t-il pour maintenir le bon nombre de pods ?", r: "Il décrit l'état souhaité (image, nombre de réplicas) ; Kubernetes crée et remplace les pods pour s'y conformer. Il crée un ReplicaSet." },
    { q: "Décris la commande et son utilité.", code: "kubectl apply -f manifests/", r: "Crée ou met à jour dans le cluster tous les objets décrits par les fichiers YAML du dossier manifests/." },
    { q: "Décris ces deux commandes et leur utilité.", code: "kubectl describe pod web-6b7f9c5d4-x2k8p\nkubectl logs web-6b7f9c5d4-x2k8p", r: "describe : détail et événements du pod, premier réflexe en cas de problème. logs : journaux du conteneur, utile quand il plante." },
    { q: "Qu'attends-tu en sortie de `kubectl get nodes` ?", r: "La liste des nœuds du cluster avec leur état (Ready / NotReady), leur rôle, leur âge et leur version." },
    { q: "À quoi correspond la colonne READY, et que signifie « 1/1 » ?", r: "Nombre de conteneurs prêts sur le nombre de conteneurs du pod. 1/1 : le seul conteneur est prêt à recevoir du trafic." },
    { q: "Un pod est en « ImagePullBackOff » : à quoi cela correspond-il et que faut-il vérifier ?", r: "L'image est introuvable ou impossible à télécharger. Vérifier le nom de l'image et son étiquette (tag)." },
    { q: "Un pod est en « Pending » avec NODE <none> : à quoi cela correspond-il ?", r: "Aucun nœud ne peut accueillir le pod : il n'est pas encore planifié (d'où NODE <none>)." },
    { q: "À quoi sert un Service ? Quelle différence entre ClusterIP et NodePort ?", r: "Adresse IP et nom DNS stables devant un groupe de pods choisis par leurs labels, avec répartition des requêtes. ClusterIP : accessible seulement dans le cluster. NodePort : ouvert en plus sur un port de chaque nœud." },
    { q: "À quoi correspondent port, targetPort et nodePort ?", code: "spec:\n  type: NodePort\n  selector:\n    app: web\n  ports:\n    - port: 80\n      targetPort: 8080\n      nodePort: 30080", r: "port : port du Service dans le cluster. targetPort : port du conteneur visé. nodePort : port ouvert sur chaque nœud (30000 à 32767)." },
    { q: "Quelle différence entre une ConfigMap et un Secret ? Un Secret est-il chiffré par défaut ?", r: "ConfigMap : configuration non sensible. Secret : données sensibles (mots de passe, jetons). Non : il est seulement encodé en base64." },
    { q: "À quoi sert un PersistentVolumeClaim ?", r: "Demande de stockage persistant : les données survivent à la suppression du pod." },
    { q: "Différence entre l'IP d'un pod et la CLUSTER-IP d'un Service ? Laquelle est stable ?", r: "IP du pod : propre à chaque pod, elle change dès que le pod est recréé. CLUSTER-IP : adresse fixe du Service, interne au cluster ; c'est elle qui est stable." },
    { q: "Explique la commande.", code: "kubectl get pods -l app=web", r: "Liste uniquement les pods qui portent le label app=web (-l filtre sur un label)." },
    { q: "Comment fournir à un conteneur les fichiers contenus dans une ConfigMap ?", r: "En la montant comme volume dans le pod : volumes déclare la ConfigMap, volumeMounts indique le dossier où la poser dans le conteneur." },
    { q: "Qu'est-ce qu'un cluster Kubernetes ? Qu'est-ce que le plan de contrôle ?", r: "Cluster : ensemble de nœuds pilotés par Kubernetes. Plan de contrôle : les composants qui gèrent le cluster (API server, etcd, scheduler, controller manager)." },
    { q: "Qu'est-ce qu'un manifeste ? À quoi servent ses champs kind et metadata ?", r: "Fichier YAML qui décrit un objet Kubernetes. kind : type d'objet. metadata : identité de l'objet (nom, namespace, labels)." },
    { q: "Qu'est-ce qu'un ReplicaSet ? Qu'est-ce qu'un sélecteur ?", r: "ReplicaSet : objet qui maintient le bon nombre de pods identiques. Sélecteur : filtre sur les labels qui relie un objet aux pods qu'il gère." },
    { q: "Décris la commande et son utilité.", code: "kubectl get pods -A -o wide", r: "Liste les pods de tous les namespaces (-A) avec des colonnes supplémentaires (-o wide), dont l'IP et le nœud qui héberge chaque pod." },
    { q: "Décris ces deux commandes et leur utilité.", code: "kubectl exec -it web-6b7f9c5d4-x2k8p -- sh\nkubectl explain deployment.spec", r: "exec -it … -- sh : ouvre un shell interactif dans le conteneur du pod. explain : affiche la documentation des champs d'un manifeste." },
    { q: "Qu'attends-tu en sortie de `kubectl get namespaces` ?", r: "La liste des namespaces du cluster (default, kube-system, …) avec leur état (Active) et leur âge." },
    { q: "À quoi correspondent cluster-control-plane, cluster-worker et cluster-worker2 ?", code: "NAME                    STATUS     ROLES           AGE   VERSION\ncluster-control-plane   Ready      control-plane   10m   v1.31.0\ncluster-worker          Ready      <none>          9m    v1.31.0\ncluster-worker2         NotReady   <none>          9m    v1.31.0", r: "Les trois nœuds du cluster : un nœud de plan de contrôle qui pilote le cluster, et deux nœuds de travail (workers) qui exécutent les pods applicatifs." },
    { q: "Le nœud cluster-worker2 est « NotReady » : à quoi cela correspond-il ? Et la colonne VERSION ?", r: "NotReady : le nœud n'est pas prêt à accueillir des pods (kubelet ou réseau pas encore opérationnel, ou nœud en panne). VERSION : la version de Kubernetes (du kubelet) installée sur chaque nœud." },
    { q: "À quoi sert un Secret ? Comment un conteneur peut-il en lire la valeur ?", r: "Il stocke des données sensibles (mots de passe, jetons). Le conteneur la reçoit dans une variable d'environnement (secretKeyRef) ou dans un fichier monté en volume." },
    { q: "Que décrit ce manifeste ? Pourquoi le label app: web apparaît-il deux fois ?", code: "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: web\n  template:\n    metadata:\n      labels:\n        app: web\n    spec:\n      containers:\n        - name: nginx\n          image: nginx:1.27", r: "Un Deployment nommé web qui maintient 3 pods nginx:1.27. Le sélecteur (matchLabels) doit correspondre aux labels du modèle de pod : c'est ainsi que le Deployment reconnaît ses pods." },
    { q: "Un pod est à l'état « CrashLoopBackOff » : à quoi cela correspond-il et quelle commande utiliser ?", r: "Le conteneur démarre puis plante, en boucle. kubectl logs <pod> pour lire ses journaux." },
    { q: "Comment un pod peut-il joindre une autre application du cluster sans connaître son adresse IP ?", r: "Par le nom DNS du Service placé devant elle : <service>.<namespace>.svc.cluster.local, ou le nom court dans le même namespace." },
    { q: "Qu'est-ce qu'une image de conteneur ? Dans « nginx:1.27 », à quoi correspond « 1.27 » ?", r: "Le modèle (application + dépendances) à partir duquel le conteneur est créé. 1.27 est l'étiquette (tag) : la version de l'image." },
    { q: "Que deviennent les données d'un pod sans stockage persistant quand il est supprimé ? Quel objet permet de les conserver ?", r: "Elles sont perdues avec le pod. Un PersistentVolumeClaim (PVC) demande un stockage persistant qui survit au pod." },
    { q: "Explique la commande.", code: "kubectl run test --rm -it --image=busybox:1.36 --restart=Never -- sh", r: "Crée un pod seul nommé test (image busybox) et y ouvre un shell interactif ; --rm le supprime à la sortie. Sert à tester depuis l'intérieur du cluster." },
    { q: "(Probable) Cite le rôle de l'API server, d'etcd, du scheduler et du kubelet.", r: "API server : porte d'entrée du cluster, kubectl lui parle. etcd : base clé-valeur qui stocke l'état du cluster. Scheduler : choisit le nœud de chaque pod. Kubelet : agent sur chaque nœud qui lance et surveille les conteneurs." },
    { q: "(Probable) On supprime un pod géré par un Deployment de 3 réplicas. Que se passe-t-il ?", r: "Le ReplicaSet constate qu'il manque un pod et en recrée un pour revenir à 3. Le nouveau pod a un autre nom et une autre IP : d'où l'intérêt du Service." }
  ],
  paires: [
    ["Pod", "Plus petite unité déployable"],
    ["Nœud", "Machine qui exécute les pods"],
    ["Namespace", "Isole un ensemble de ressources"],
    ["Label", "Étiquette clé-valeur"],
    ["Deployment", "Décrit l'état souhaité des pods"],
    ["ReplicaSet", "Maintient le nombre de pods"],
    ["Service", "IP et DNS stables devant des pods"],
    ["ClusterIP", "Accessible seulement dans le cluster"],
    ["NodePort", "Port ouvert sur chaque nœud"],
    ["ConfigMap", "Configuration non sensible"],
    ["Secret", "Données sensibles, encodées en base64"],
    ["PVC", "Demande de stockage persistant"],
    ["ImagePullBackOff", "Image introuvable"],
    ["CrashLoopBackOff", "Le conteneur plante en boucle"],
    ["Pending", "Pod pas encore planifié"],
    ["etcd", "Stocke l'état du cluster"],
    ["Scheduler", "Choisit le nœud d'un pod"],
    ["kubelet", "Lance les conteneurs sur le nœud"]
  ]
};
