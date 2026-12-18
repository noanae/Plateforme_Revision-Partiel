/* Fiches rapides Kubernetes et assembleur : tous les termes des sujets, une ligne chacun.
   Chargé après data-var.js : les questions de définitions s'ajoutent en fin de liste, sans décaler les identifiants. */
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

  /* ---------------- ASSEMBLEUR MSP430 : uniquement des définitions ---------------- */
  window.DATA.asm.fiche = '<div class="fiche">' +
    bloc("Les mots de base", [
      ["Assembleur", "le langage le plus proche du processeur : une ligne = une instruction de la machine."],
      ["Désassembleur", "l'outil qui retraduit les octets du programme en instructions lisibles."],
      ["Listing", "le code désassemblé : sur chaque ligne, l'adresse, les octets, puis l'instruction."],
      ["Instruction", "un ordre élémentaire donné au processeur (<code>mov</code>, <code>add</code>, <code>jnz</code>…)."],
      ["Opérande", "ce sur quoi l'instruction travaille : une valeur, un registre ou une case mémoire."],
      ["Source, destination", "l'ordre d'écriture : <code>instruction source, destination</code>. Le résultat va à droite."],
      ["Registre", "une petite case de 16 bits à l'intérieur du processeur, très rapide d'accès."],
      ["Mémoire (RAM)", "les cases numérotées, hors du processeur, où sont rangées les données."],
      ["Adresse", "le numéro d'une case mémoire (<code>0x2400</code>)."],
      ["Pointeur", "une valeur qui est une adresse : elle dit où se trouve une donnée."],
      ["Bit, octet, mot", "un bit vaut 0 ou 1 ; un octet = 8 bits (2 chiffres hexadécimaux) ; un mot = 16 bits = 2 octets."],
      ["Hexadécimal (<code>0x</code>)", "la base 16 : chiffres 0 à 9, puis a à f. <code>0x64</code> = 100."],
      ["MSP430", "le microcontrôleur 16 bits de Texas Instruments, simulé par Microcorruption."],
      ["Little-endian", "l'octet de poids faible est rangé en premier : les octets <code>9c ff</code> forment le mot 0xff9c."],
      ["Débogueur", "l'outil qui exécute le programme pas à pas et montre les registres et la mémoire."]
    ]) +
    bloc("Les registres", [
      ["<code>pc</code> (r0)", "compteur ordinal (program counter) : l'adresse de la prochaine instruction."],
      ["<code>sp</code> (r1)", "pointeur de pile (stack pointer) : l'adresse du sommet de la pile."],
      ["<code>sr</code> (r2)", "registre d'état (status register) : il contient les drapeaux."],
      ["<code>cg</code> (r3)", "générateur de constantes : fournit au processeur les petites constantes courantes (0, 1, 2…)."],
      ["<code>r4</code> à <code>r15</code>", "registres d'usage général, libres pour les calculs."],
      ["<code>r15</code>", "premier argument d'une fonction et valeur de retour (1 = accepté, 0 = refusé)."]
    ]) +
    bloc("Les drapeaux", [
      ["Drapeau (flag)", "un bit de <code>sr</code> qui retient un fait sur le dernier résultat."],
      ["Z (zéro)", "vaut 1 si le dernier résultat est nul, ou si les deux valeurs comparées sont égales."],
      ["C, N, V", "retenue, négatif, dépassement. Les listings des sujets ne lisent que Z."]
    ]) +
    bloc("Les écritures", [
      ["Mode d'adressage", "la façon d'écrire un opérande, qui dit où trouver la valeur."],
      ["<code>#0x9</code>", "immédiat : la valeur 9 elle-même."],
      ["<code>r15</code>", "registre : le contenu du registre."],
      ["<code>@r15</code>", "indirect : la mémoire à l'adresse contenue dans r15."],
      ["<code>0x2400(r14)</code>", "indexé : la mémoire à l'adresse 0x2400 + r14."],
      ["<code>&amp;0x015c</code>", "absolu : la mémoire à l'adresse 0x015c."],
      ["<code>.b</code>", "suffixe : l'opération porte sur un octet au lieu d'un mot."],
      ["<code>$+0xc</code>, <code>$-0x8</code>", "saut relatif : <code>$</code> est l'adresse de l'instruction de saut ; on lui ajoute ou retire le décalage."],
      ["<code>&lt;main+0x2a&gt;</code>", "étiquette : nom de la fonction + décalage, écrit par le désassembleur pour repérer une adresse."]
    ]) +
    bloc("Copier et calculer", [
      ["<code>mov a, b</code>", "copie a dans b. a ne change pas, les drapeaux non plus."],
      ["<code>add a, b</code>", "addition : b ← b + a."],
      ["<code>sub a, b</code>", "soustraction : b ← b − a."],
      ["<code>inc r</code>", "incrémente : r ← r + 1."],
      ["<code>decd r</code>", "double décrément : r ← r − 2."],
      ["<code>clr r</code>", "clear : r ← 0."],
      ["<code>and a, b</code>", "ET bit à bit : b ne garde que les bits à 1 à la fois dans a et dans b."],
      ["<code>bis a, b</code>", "bit set, un OU bit à bit : met à 1 dans b les bits à 1 dans a."]
    ]) +
    bloc("Comparer et sauter", [
      ["<code>cmp a, b</code>", "compare : calcule b − a sans garder le résultat, règle seulement les drapeaux."],
      ["<code>tst r</code>", "compare r à zéro : Z = 1 si r vaut 0."],
      ["Saut conditionnel", "un saut qui n'a lieu que si un drapeau a la bonne valeur ; sinon on passe à la ligne suivante."],
      ["<code>jz</code> (ou <code>jeq</code>)", "saute si Z = 1 : résultat nul, ou valeurs égales."],
      ["<code>jnz</code> (ou <code>jne</code>)", "saute si Z = 0 : résultat non nul, ou valeurs différentes."],
      ["<code>jmp</code>", "saut inconditionnel : saute toujours."],
      ["Boucle", "un saut conditionnel qui revient en arrière (<code>jnz $-0x8</code>)."]
    ]) +
    bloc("La pile et les fonctions", [
      ["Pile (stack)", "zone de mémoire où l'on ajoute et retire toujours par le sommet. Elle grandit vers les adresses basses."],
      ["Empiler (<code>push</code>)", "sp − 2, puis la valeur est écrite au sommet."],
      ["Dépiler (<code>pop</code>)", "la valeur du sommet est lue, puis sp + 2."],
      ["<code>call #adr</code>", "appel de fonction : empile l'adresse de retour, puis saute à adr."],
      ["<code>ret</code>", "retour de fonction : dépile l'adresse de retour dans pc."],
      ["Adresse de retour", "l'adresse de l'instruction qui suit le <code>call</code> : là où reprendre après la fonction."],
      ["Argument", "la valeur donnée à une fonction (dans r15)."],
      ["Valeur de retour", "le résultat rendu par la fonction (dans r15)."],
      ["Tampon (buffer)", "une zone de mémoire réservée pour recevoir des données, ici la saisie : 100 octets sur la pile."],
      ["Variable locale", "une donnée propre à une fonction, rangée sur la pile."]
    ]) +
    bloc("Le dump et la sécurité", [
      ["Dump mémoire", "l'affichage brut de la mémoire : une adresse, puis 16 octets par ligne, par groupes de 2."],
      ["<code>*</code> dans le dump", "lignes identiques à la précédente, non affichées."],
      ["Octet nul", "l'octet <code>00</code> qui marque la fin d'une chaîne de caractères."],
      ["Watchdog", "le périphérique (adresse 0x015c) qui redémarre le microcontrôleur si le programme ne le réarme pas."],
      ["Buffer overflow", "dépassement de tampon : écrire plus de données que la taille du tampon. Les octets en trop écrasent la mémoire voisine, par exemple l'adresse de retour."],
      ["En clair", "rangé tel quel, sans chiffrement : qui lit la mémoire lit le mot de passe (RAM à 0x2400)."],
      ["En dur", "écrit directement dans le code du programme (les constantes des <code>cmp #0x343f…</code>)."],
      ["Rétro-ingénierie", "comprendre un programme à partir de son code machine, sans le code source."],
      ["Driver (pilote)", "le programme qui fait dialoguer le système avec un matériel."]
    ]) + "</div>";

  /* QCM des termes techniques : une définition de la fiche par question. La bonne réponse est la première de c[]. */
  function def(ch, q, c, e) { window.DATA.asm.qcm.push({ q: q, c: c, e: e, ch: ch, base: true, def: true }); }
  def(0, "Qu'est-ce qu'une instruction ?", ["Un ordre élémentaire donné au processeur, comme `mov` ou `add`", "Une case de mémoire numérotée", "Une valeur écrite en hexadécimal", "Le nom d'une fonction dans le listing"], "Un programme en assembleur est une suite d'instructions, une par ligne. Chacune fait une seule petite chose : copier, additionner, comparer, sauter.");
  def(0, "Qu'est-ce qu'un opérande ?", ["Ce sur quoi l'instruction travaille : une valeur, un registre ou une case mémoire", "Le nom de l'instruction", "L'adresse où l'instruction est rangée", "Le résultat d'une comparaison"], "Dans `mov #0x1, r15`, `mov` est l'instruction ; `#0x1` et `r15` sont ses deux opérandes, la source puis la destination.");
  def(0, "À quoi sert un désassembleur ?", ["À retraduire les octets du programme en instructions lisibles", "À exécuter le programme pas à pas", "À traduire du C en assembleur", "À chiffrer le programme"], "Le processeur ne voit que des octets (`3140 0044`). Le désassembleur les réécrit en clair (`mov #0x4400, sp`) : c'est le listing des sujets. Exécuter pas à pas, c'est le rôle du débogueur.");
  def(0, "Qu'est-ce qu'une adresse ?", ["Le numéro d'une case de la mémoire", "Le contenu d'une case de la mémoire", "Le nom d'un registre", "Le nombre d'octets d'une instruction"], "La mémoire est une suite de cases numérotées : l'adresse est le numéro, pas ce qu'il y a dedans. À l'adresse 0x2400, on trouve le mot de passe ; 0x2400 n'est pas le mot de passe.");
  def(0, "Quelle différence entre un octet et un mot sur MSP430 ?", ["Un octet fait 8 bits ; un mot fait 16 bits, soit 2 octets", "Un octet fait 16 bits ; un mot fait 8 bits", "Aucune : ce sont deux noms pour 8 bits", "Un octet fait 4 bits ; un mot fait 8 bits"], "Un octet s'écrit avec 2 chiffres hexadécimaux (`9c`), un mot avec 4 (`ff9c`). Les registres contiennent un mot ; le suffixe `.b` limite une opération à un octet.");
  def(0, "Que veut dire « little-endian » ?", ["L'octet de poids faible est rangé en premier en mémoire", "L'octet de poids fort est rangé en premier en mémoire", "Les registres ne font que 8 bits", "La pile grandit vers les adresses basses"], "C'est l'ordre des deux octets d'un mot en mémoire. Les octets `9c ff` se lisent donc à l'envers : le mot vaut 0xff9c.");
  def(0, "Que veut dire « pc », et que contient ce registre ?", ["Program counter (compteur ordinal) : l'adresse de la prochaine instruction", "Program counter : le nombre d'instructions déjà exécutées", "Pointer counter : le nombre de pointeurs utilisés", "Password check : le résultat de check_password"], "pc (r0) dit où en est le programme. Il contient une adresse, pas un nombre d'instructions : après chaque instruction il avance, et un saut le change d'un coup.");
  def(0, "Que veut dire « sp », et que contient ce registre ?", ["Stack pointer (pointeur de pile) : l'adresse du sommet de la pile", "Stack pointer : le nombre d'éléments dans la pile", "Status pointer : l'adresse des drapeaux", "Start program : l'adresse du début du programme"], "sp (r1) contient une adresse : celle du dernier élément empilé. Ce n'est pas un compteur d'éléments. Les drapeaux sont dans sr.");
  def(0, "Qu'est-ce qu'un drapeau (flag) ?", ["Un bit du registre sr qui retient un fait sur le dernier résultat", "Un registre de 16 bits d'usage général", "Une adresse marquée dans le listing", "Un octet qui termine une chaîne"], "Après un calcul ou une comparaison, le processeur note par exemple « le résultat était nul » dans un bit de sr. Les sauts conditionnels lisent ces bits.");
  def(0, "Que retient le drapeau Z ?", ["Que le dernier résultat était nul, ou que les deux valeurs comparées étaient égales", "Que le dernier résultat était négatif", "Qu'une retenue a eu lieu", "Que la pile est vide"], "Z = zéro. `cmp` fait une soustraction : si les deux valeurs sont égales, le résultat est nul et Z passe à 1. Négatif, c'est N ; la retenue, c'est C.");
  def(0, "Dans la capture des registres, quel est le rôle de `cg` ?", ["C'est le générateur de constantes : il fournit au processeur les petites constantes courantes", "C'est le compteur de boucles", "C'est le registre des drapeaux", "C'est la valeur de retour des fonctions"], "cg (r3) = constant generator. Tu n'as jamais à le lire dans les exercices : retiens seulement son nom. Les drapeaux sont dans sr, la valeur de retour dans r15.");
  def(0, "Qu'appelle-t-on un mode d'adressage ?", ["La façon d'écrire un opérande, qui dit où trouver la valeur", "La taille de la mémoire du microcontrôleur", "L'ordre des octets dans un mot", "Le sens dans lequel la pile grandit"], "`#0x9` : la valeur est écrite là. `r15` : elle est dans le registre. `@r15` : elle est en mémoire, à l'adresse contenue dans r15. Même registre, sens différent selon l'écriture.");
  def(0, "Quelle écriture correspond à l'adressage immédiat ?", ["`#0x9`", "`@r9`", "`&0x0009`", "`0x9(r9)`"], "Le `#` annonce la valeur elle-même. `@r9` est indirect, `&0x0009` est absolu, `0x9(r9)` est indexé : ces trois-là vont lire en mémoire.");
  def(0, "Quelle écriture correspond à l'adressage indexé ?", ["`0x2400(r14)`", "`#0x2400`", "`&0x2400`", "`@r14`"], "Indexé = une adresse de base + un registre : ici la mémoire à 0x2400 + r14. Pratique pour parcourir un tableau, r14 servant d'indice.");
  def(1, "Que désigne `$` dans `jnz $-0x8` ?", ["L'adresse de l'instruction de saut elle-même : on lui retire 8 pour trouver la cible", "Le registre sp", "Une valeur immédiate", "La fin de la fonction"], "C'est un saut relatif. Si le `jnz` est en 0x448c, la cible est 0x448c − 0x8 = 0x4484.");
  def(1, "Dans un listing, que signifie `<check_password+0x14>` écrit à côté d'un saut ?", ["La cible du saut : 0x14 octets après le début de check_password", "Un appel à check_password avec l'argument 0x14", "Le saut est exécuté 0x14 fois", "La fonction fait 0x14 octets"], "C'est une étiquette ajoutée par le désassembleur pour t'aider. Si check_password commence en 0x4484, `<check_password+0x14>` désigne 0x4498.");
  def(1, "Quelle instruction copie la source dans la destination ?", ["`mov`", "`cmp`", "`add`", "`tst`"], "mov = move. `cmp` et `tst` comparent sans rien copier ; `add` additionne.");
  def(1, "Après `mov r14, r15`, que vaut r14 ?", ["La même valeur qu'avant : `mov` copie, il ne déplace pas", "Zéro", "L'ancienne valeur de r15", "Une valeur indéfinie"], "Malgré son nom, `mov` ne vide pas la source : après l'instruction, r14 et r15 contiennent la même valeur. Seule la destination change.");
  def(1, "Que fait `sub #0x2, r15` ?", ["r15 ← r15 − 2", "r15 ← 2 − r15", "Elle compare r15 à 2 sans le modifier", "r15 ← 2"], "Comme pour `add`, le résultat va dans la destination, à droite. Comparer sans modifier, c'est `cmp`. Pour retirer 2, on trouve aussi `decd r15`.");
  def(1, "Que veut dire « incrémenter » un registre ?", ["Lui ajouter 1 (instruction `inc`)", "Le mettre à zéro (instruction `clr`)", "Le comparer à zéro (instruction `tst`)", "Lui retirer 2 (instruction `decd`)"], "Incrémenter = +1. C'est le geste d'un compteur ou d'un pointeur qui avance d'une case. Décrémenter, c'est l'inverse.");
  def(1, "Laquelle de ces instructions ne modifie PAS son registre ?", ["`tst r15`", "`clr r15`", "`inc r15`", "`decd r15`"], "`tst` regarde seulement si r15 vaut zéro et règle les drapeaux. `clr` met à 0, `inc` ajoute 1, `decd` retire 2.");
  def(1, "Que veut dire « bis » ?", ["Bit set : un OU bit à bit, qui met des bits à 1", "Un ET bit à bit, qui remet des bits à 0", "Répéter l'instruction précédente", "Sauter si le bit Z vaut 1"], "`bis #0x5a08, r5` met à 1 dans r5 tous les bits qui sont à 1 dans 0x5a08, sans toucher aux autres.");
  def(1, "Que fait `and a, b` ?", ["Un ET bit à bit : b ne garde que les bits à 1 à la fois dans a et dans b", "Une addition de a et de b", "Un OU bit à bit : b reçoit les bits à 1 de a", "Une comparaison de a et de b"], "Le ET sert à ne garder qu'une partie d'une valeur. Le OU bit à bit, c'est `bis`.");
  def(1, "Quelle instruction règle les drapeaux sans garder le résultat du calcul ?", ["`cmp`", "`sub`", "`mov`", "`add`"], "`cmp a, b` calcule b − a comme `sub`, mais jette le résultat : b ne change pas. `mov` ne touche même pas aux drapeaux.");
  def(1, "Qu'est-ce qu'un saut conditionnel ?", ["Un saut qui n'a lieu que si un drapeau a la bonne valeur ; sinon on passe à la ligne suivante", "Un saut qui a toujours lieu", "Un appel de fonction avec retour", "Un saut qui modifie les drapeaux"], "`jz` et `jnz` lisent le drapeau Z réglé juste avant par `cmp`, `tst` ou un calcul. C'est le « si » de l'assembleur.");
  def(1, "Lequel de ces sauts est inconditionnel ?", ["`jmp`", "`jz`", "`jnz`", "`jne`"], "`jmp` saute toujours, sans lire aucun drapeau. Les trois autres dépendent de Z.");
  def(1, "`jne` est un autre nom de quelle instruction ?", ["`jnz`", "`jz`", "`jmp`", "`call`"], "jne = jump if not equal, jnz = jump if not zero. Deux valeurs différentes donnent une soustraction non nulle : c'est la même chose. De même, `jeq` = `jz`.");
  def(2, "Qu'est-ce que la pile ?", ["Une zone de mémoire où l'on ajoute et retire toujours par le sommet", "Un registre de 16 bits", "La zone où est rangé le code du programme", "La liste des instructions déjà exécutées"], "La pile est en mémoire, pas dans le processeur : sp retient seulement l'adresse de son sommet. On y range les adresses de retour et les variables locales.");
  def(2, "Que veut dire « dépiler » ?", ["Lire la valeur au sommet de la pile, puis augmenter sp de 2", "Écrire une valeur au sommet, puis diminuer sp de 2", "Remettre sp à sa valeur de départ", "Effacer toute la pile"], "Dépiler (`pop`, ou `ret` pour une adresse de retour) fait remonter sp de 2. Empiler fait l'inverse : sp − 2, puis écriture.");
  def(2, "Qu'est-ce que l'adresse de retour ?", ["L'adresse de l'instruction qui suit le `call` : là où reprendre après la fonction", "L'adresse du début de la fonction appelée", "L'adresse du sommet de la pile", "La valeur rendue par la fonction dans r15"], "`call` la range sur la pile, `ret` la reprend pour la mettre dans pc. À ne pas confondre avec la valeur de retour, qui est le résultat de la fonction.");
  def(2, "Quelle différence entre un argument et une valeur de retour ?", ["L'argument est donné à la fonction, la valeur de retour est rendue par elle ; ici les deux passent par r15", "L'argument est rendu par la fonction, la valeur de retour lui est donnée", "L'argument est dans pc, la valeur de retour dans sp", "Aucune : ce sont deux noms de l'adresse de retour"], "Avant `call check_password`, r15 contient l'adresse de la saisie (l'argument). Après, r15 contient 1 ou 0 (la valeur de retour).");
  def(2, "Qu'est-ce qu'un tampon (buffer) ?", ["Une zone de mémoire réservée pour recevoir des données, par exemple la saisie", "Un registre qui garde les drapeaux", "Une instruction qui met le programme en attente", "L'adresse de retour d'une fonction"], "Dans main, `add #0xff9c, sp` réserve 100 octets sur la pile : c'est le tampon où get_password range ce que tu tapes.");
  def(2, "Quelle différence entre `call` et `jmp` ?", ["`call` empile l'adresse de retour avant de sauter ; `jmp` saute sans rien garder", "`jmp` empile l'adresse de retour ; `call` saute sans rien garder", "`call` dépend du drapeau Z ; `jmp` non", "Aucune : les deux font un saut simple"], "Grâce à l'adresse empilée, la fonction appelée peut revenir avec `ret`. Après un `jmp`, on ne revient pas.");
  def(2, "Quelle instruction termine une fonction et revient à l'appelant ?", ["`ret`", "`jmp`", "`clr`", "`call`"], "`ret` dépile l'adresse de retour dans pc : l'exécution reprend juste après le `call`.");
  def(8, "Qu'est-ce qu'un dump mémoire ?", ["L'affichage brut de la mémoire : une adresse, puis les octets rangés à partir d'elle", "La liste des instructions du programme", "La liste des registres et de leurs valeurs", "Une sauvegarde de la pile dans un fichier"], "Chaque ligne commence par une adresse (`4430:`), suivie de 16 octets par groupes de 2. Les instructions lisibles, c'est le listing.");
  def(8, "À quoi sert un débogueur ?", ["À exécuter le programme pas à pas en regardant les registres et la mémoire", "À retraduire des octets en instructions", "À corriger automatiquement les failles", "À traduire du C en assembleur"], "C'est ce que fait Microcorruption : on avance instruction par instruction, et on lit sp, r15 ou la mémoire à 0x2400. Retraduire des octets en instructions, c'est le désassembleur.");
  def(9, "Un mot de passe « en dur », qu'est-ce que c'est ?", ["Un mot de passe écrit directement dans le code du programme", "Un mot de passe chiffré avant d'être comparé", "Un mot de passe de plus de 8 caractères", "Un mot de passe demandé à chaque démarrage"], "Dans le check_password en 0x448a, les constantes `#0x343f`, `#0x5957`… sont le mot de passe : il suffit de lire le listing.");
  def(9, "Un mot de passe rangé « en clair » en mémoire, qu'est-ce que c'est ?", ["Il est rangé tel quel, sans chiffrement : qui lit la mémoire le lit", "Il est affiché à l'écran pendant la saisie", "Il est découpé en mots de 16 bits", "Il est effacé après la vérification"], "Dans le check_password en 0x44bc, le mot de passe est en RAM à 0x2400 : on le lit directement au débogueur.");
  def(9, "Qu'est-ce que la rétro-ingénierie ?", ["Comprendre ce que fait un programme à partir de son code machine, sans le code source", "Réécrire un programme en assembleur pour l'accélérer", "Revenir à une ancienne version d'un programme", "Tester un programme avec des saisies au hasard"], "C'est exactement l'exercice des sujets : lire un listing désassemblé pour retrouver ce que fait check_password. D'où l'intérêt de l'assembleur en sécurité.");
  def(9, "Qu'est-ce qu'un driver (pilote) ?", ["Le programme qui fait dialoguer le système avec un matériel", "Le registre qui pilote la pile", "L'outil qui désassemble un programme", "La fonction principale d'un programme"], "Il parle directement au matériel (registres, ports, interruptions), d'où l'usage de l'assembleur pour certaines de ses parties.");
})();
