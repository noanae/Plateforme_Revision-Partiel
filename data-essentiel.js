/* Règle des 80/20 : pour chaque matière, les points qui rapportent le plus de points. */
(function () {
  var D = window.DATA;
  D.algo.essentiel = `
<p class="lead">Ces 10 points couvrent presque tout le barème du DS. Si tu n'as qu'une demi-heure, c'est ici.</p>
<ol>
<li><b>Boucles qui se suivent : on additionne</b> (n + n = 2n). <b>Boucles imbriquées : on multiplie</b> (5 × 3 = 15).</li>
<li><b>Boucle intérieure <code>j de 1 à i</code></b> : 1 + 2 + … + n = <b>n(n + 1)/2</b>. Pour n = 5 : 15.</li>
<li><b>Compteur qui double, <code>tant que i &lt; n</code></b> : log₂ n tours. Pour n = 16 : 1, 2, 4, 8, soit <b>4 tours</b>.</li>
<li><b>Recherche séquentielle</b> dans n éléments : minimum 1, maximum n, moyenne (1 + n)/2 si la cible est présente et équiprobable. Pour 8 : <b>4,5</b>.</li>
<li><b>Moyenne de deux scénarios</b> : moyenne pondérée. 50 % × 8 + 50 % × 4,5 = <b>6,25</b>. Sans information sur la distribution : pas de coût moyen.</li>
<li><b>Maximum initialisé à 0</b> : faux pour <code>[-8, -3, -12]</code> (renvoie 0). Correction : initialiser au premier élément.</li>
<li><b>Choisir la structure</b> : accès par indice → tableau ; insertion après un maillon connu → liste chaînée ; annuler → pile (LIFO) ; ordre d'arrivée → file (FIFO) ; retrouver par identifiant → table de hachage.</li>
<li><b>Problème</b> (tâche générale), <b>instance</b> (un cas), <b>algorithme</b> (méthode finie), <b>programme</b> (code dans un langage).</li>
<li><b>Mesurer correctement</b> : chrono seulement autour de l'appel ; mêmes données pour les deux fonctions ; scénarios variés ; répétitions ; on constate une tendance sans la généraliser.</li>
<li><b>Un test réussi ne prouve rien</b> : tester aussi le maximum négatif, le tableau vide, l'élément non numérique.</li>
</ol>`;
  D.k8s.essentiel = `
<p class="lead">Les deux examens blancs posent les mêmes 12 notions sous des formes différentes. Sache écrire une phrase sur chacune.</p>
<ol>
<li><b>Pod</b> : plus petite unité déployable, un ou plusieurs conteneurs partageant réseau et volumes. <b>Nœud</b> : machine qui exécute les pods.</li>
<li><b>Deployment → ReplicaSet → Pods</b> : le Deployment décrit l'état souhaité, le ReplicaSet maintient le nombre de pods.</li>
<li><b>Label et sélecteur</b> : étiquette clé-valeur ; le sélecteur relie un Deployment ou un Service à ses pods (d'où <code>app: web</code> écrit deux fois).</li>
<li><b>Plan de contrôle</b> : API server, etcd, scheduler, controller manager.</li>
<li><b>Les commandes</b> : <code>apply -f</code> (créer ou mettre à jour), <code>get … -o wide</code> / <code>-A</code> / <code>-l app=web</code> (lister), <code>describe</code> (événements), <code>logs</code> (journaux), <code>exec -it … -- sh</code> (shell).</li>
<li><b>Les états</b> : <code>ImagePullBackOff</code> = image introuvable, vérifier nom et tag ; <code>Pending</code> = pas planifié ; <code>CrashLoopBackOff</code> = plante en boucle, voir <code>logs</code> ; nœud <code>NotReady</code> = kubelet ou réseau en panne.</li>
<li><b>READY 1/1</b> : conteneurs prêts sur conteneurs du pod.</li>
<li><b>Service</b> : IP et nom DNS stables devant des pods. <b>ClusterIP</b> = interne ; <b>NodePort</b> = en plus un port sur chaque nœud (30000 à 32767).</li>
<li><b>port / targetPort / nodePort</b> : port du Service / port du conteneur / port sur le nœud.</li>
<li><b>ConfigMap</b> = configuration non sensible ; <b>Secret</b> = données sensibles, seulement <b>encodées en base64</b>, pas chiffrées. Les deux se lisent en variable d'environnement ou en volume.</li>
<li><b>PersistentVolumeClaim</b> : demande de stockage persistant ; sans lui, les données meurent avec le pod.</li>
<li><b>DNS</b> : <code>service.namespace.svc.cluster.local</code>. L'IP d'un pod change, celle du Service reste.</li>
</ol>`;
  D.asm.essentiel = `
<p class="lead">Les deux partiels réutilisent les mêmes captures. Ces 10 points permettent de répondre à presque toutes les questions.</p>
<ol>
<li><b>Syntaxe</b> : <code>instruction source, destination</code>. <code>mov #0x4400, sp</code> initialise la pile à 0x4400.</li>
<li><b>SP</b> : adresse du sommet de la pile (adresses de retour, variables locales). La pile descend : <code>call</code> fait sp − 2, <code>ret</code> fait sp + 2.</li>
<li><b>r15</b> : argument et valeur de retour. <b>1 = mot de passe accepté, 0 = refusé.</b></li>
<li><b>cmp / tst puis jz / jnz</b> : <code>cmp</code> et <code>tst</code> positionnent le drapeau Z ; <code>jz</code> saute si égal ou nul, <code>jnz</code> si différent ou non nul.</li>
<li><b>Calculer une cible de saut</b> : adresse de l'instruction ± le décalage. <code>jnz $-0x8</code> en 0x448c → 0x4484.</li>
<li><b>Little-endian</b> : octets <code>9c ff</code> en mémoire = mot 0xff9c. Dans le dump, chaque groupe fait 2 octets : sur la ligne 4430, le sixième groupe est à 0x443a.</li>
<li><b>Les trois check_password</b> : en 0x4484 il vérifie seulement la <b>longueur</b> (8 caractères) ; en 0x44bc il compare 8 octets au mot de passe <b>en RAM à 0x2400</b> ; en 0x448a il compare à 4 <b>constantes en dur</b> dans le code.</li>
<li><b>main</b> : <code>add #0xff9c, sp</code> réserve 100 octets (sp = 0x439c) ; <code>mov sp, r15</code> passe l'adresse du tampon ; <code>tst r15</code> + <code>jnz</code> envoient vers « Access Granted! » si r15 ≠ 0 ; <code>call unlock_door</code> ouvre la porte.</li>
<li><b>Architecture</b> : MSP430, 16 bits, little-endian.</li>
<li><b>Questions de cours</b> : buffer overflow = écrire plus que la taille du tampon et écraser l'adresse de retour ; assembleur = accès direct au matériel, embarqué, rétro-ingénierie en sécurité.</li>
</ol>`;
})();
