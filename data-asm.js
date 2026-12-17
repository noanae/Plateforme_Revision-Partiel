/* Assembleur MSP430 (Microcorruption). Dans chaque QCM, la bonne réponse est TOUJOURS la première de c[]. */
window.DATA = window.DATA || {};
(function () {
  var INIT = [
    "0010 <__trap_interrupt>",
    "0010:  3041            ret",
    "4400 <__init_stack>",
    "4400:  3140 0044       mov   #0x4400, sp",
    "4404 <__low_level_init>",
    "4404:  1542 5c01       mov   &0x015c, r5",
    "4408:  75f3            and.b #-0x1, r5",
    "440a:  35d0 085a       bis   #0x5a08, r5",
    "440e <__do_copy_data>",
    "440e:  3f40 0000       clr   r15",
    "4412:  0f93            tst   r15",
    "4414:  0724            jz    $+0x10 <__do_clear_bss+0x0>",
    "4416:  8245 5c01       mov   r5, &0x015c",
    "441a:  2f83            decd  r15",
    "441c:  9f4f c245 0024  mov   0x45c2(r15), 0x2400(r15)",
    "4422:  f923            jnz   $-0xc <__do_copy_data+0x8>",
    "4424 <__do_clear_bss>",
    "4424:  3f40 0800       mov   #0x8, r15",
    "4428:  0f93            tst   r15"
  ].join("\n");
  var CP1 = [
    "4484 <check_password>",
    "4484:  6e4f        mov.b @r15, r14",
    "4486:  1f53        inc   r15",
    "4488:  1c53        inc   r12",
    "448a:  0e93        tst   r14",
    "448c:  fb23        jnz   $-0x8 <check_password+0x0>",
    "448e:  3c90 0900   cmp   #0x9, r12",
    "4492:  0224        jz    $+0x6 <check_password+0x14>",
    "4494:  0f43        clr   r15",
    "4496:  3041        ret",
    "4498:  1f43        mov   #0x1, r15",
    "449a:  3041        ret"
  ].join("\n");
  var CP2 = [
    "44bc <check_password>",
    "44bc:  0e43        clr   r14",
    "44be:  0d4f        mov   r15, r13",
    "44c0:  0d5e        add   r14, r13",
    "44c2:  ee9d 0024   cmp.b @r13, 0x2400(r14)",
    "44c6:  0520        jnz   $+0xc <check_password+0x16>",
    "44c8:  1e53        inc   r14",
    "44ca:  3e92        cmp   #0x8, r14",
    "44cc:  f823        jnz   $-0xe <check_password+0x2>",
    "44ce:  1f43        mov   #0x1, r15",
    "44d0:  3041        ret",
    "44d2:  0f43        clr   r15",
    "44d4:  3041        ret"
  ].join("\n");
  var CP3 = [
    "448a <check_password>",
    "448a:  bf90 3f34 0000  cmp   #0x343f, 0x0(r15)",
    "4490:  0d20            jnz   $+0x1c <check_password+0x22>",
    "4492:  bf90 5759 0200  cmp   #0x5957, 0x2(r15)",
    "4498:  0920            jnz   $+0x14 <check_password+0x22>",
    "449a:  bf90 4a68 0400  cmp   #0x684a, 0x4(r15)",
    "44a0:  0520            jnz   $+0xc <check_password+0x22>",
    "44a2:  1e43            mov   #0x1, r14",
    "44a4:  bf90 6024 0600  cmp   #0x2460, 0x6(r15)",
    "44aa:  0124            jz    $+0x4 <check_password+0x24>",
    "44ac:  0e43            clr   r14",
    "44ae:  0f4e            mov   r14, r15",
    "44b0:  3041            ret"
  ].join("\n");
  var MAIN = [
    "4438 <main>",
    "4438:  3150 9cff   add   #0xff9c, sp",
    "443c:  b012 7e44   call  #0x447e <create_password>",
    "4440:  3f40 e444   mov   #0x44e4 \"Enter the password to continue\", r15",
    "4444:  b012 9445   call  #0x4594 <puts>",
    "4448:  0f41        mov   sp, r15",
    "444a:  b012 b244   call  #0x44b2 <get_password>",
    "444e:  0f41        mov   sp, r15",
    "4450:  b012 bc44   call  #0x44bc <check_password>",
    "4454:  0f93        tst   r15",
    "4456:  0520        jnz   $+0xc <main+0x2a>",
    "4458:  3f40 0345   mov   #0x4503 \"Invalid password; try again.\", r15",
    "445c:  b012 9445   call  #0x4594 <puts>",
    "4460:  063c        jmp   $+0xe <main+0x36>",
    "4462:  3f40 2045   mov   #0x4520 \"Access Granted!\", r15",
    "4466:  b012 9445   call  #0x4594 <puts>",
    "446a:  b012 d644   call  #0x44d6 <unlock_door>",
    "446e:  0f43        clr   r15"
  ].join("\n");
  var REGS = [
    "pc  0010  sp  438c  sr  8200  cg  0000",
    "r04 0000  r05 5a08  r06 0000  r07 0000",
    "r08 0000  r09 0000  r10 0000  r11 0000",
    "r12 0000  r13 0000  r14 0002  r15 0200"
  ].join("\n");
  var DUMP = [
    "0000: 0000 4400 0000 0000 0000 0000 0000 0000",
    "0010: 3041 0000 0000 0000 0000 0000 0000 0000   <- pc",
    "0020: 0000 0000 0000 0000 0000 0000 0000 0000",
    "0030: *",
    "4380: 0000 0000 0000 0000 0000 0000 0845 0000   <- sp",
    "4390: 5245 0200 9c43 6400 8244 4a44 0000 0000",
    "43a0: 0000 0000 0000 0000 0000 0000 0000 0000",
    "43b0: *",
    "4400: 3140 0044 1542 5c01 75f3 35d0 085a 3f40",
    "4410: 0000 0f93 0724 8245 5c01 2f83 9f4f 8645",
    "4420: 0024 f923 3f40 0000 0f93 0624 8245 5c01",
    "4430: 1f83 cf43 0024 fa23 3150 9cff 3f40 a844"
  ].join("\n");
  var pre = function (s) { return "<pre>" + s.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</pre>"; };

  window.DATA.asm = {
    nom: "Assembleur",
    sous: "Assembleur avancé pour la sécurité",
    source: "Partiels de mars 2025 et du 18/12/2025 (26 questions) + notions probables",
    cours: [
      { h: "Le format de l'examen", html: `
<p class="lead">1 h 30, sans document. Les deux partiels utilisent <b>exactement les mêmes captures</b> de Microcorruption (MSP430) et changent seulement l'adresse ou le registre demandé. Si tu sais lire ces cinq captures ligne par ligne, tu as l'essentiel.</p>
<table><thead><tr><th>Capture</th><th>Questions vues</th></tr></thead><tbody>
<tr><td>Code de démarrage (0x4400)</td><td>Rôle de <code>mov #0x4400, sp</code> ; rôle de SP ; l'instruction en 0x441c ; l'instruction en 0x4422.</td></tr>
<tr><td>check_password en 0x4484</td><td>Expliquer la fonction (3 points).</td></tr>
<tr><td>Registres + dump mémoire</td><td>Architecture ; valeur de SP ; valeur en mémoire à 0x443a, à 0x4420.</td></tr>
<tr><td>check_password en 0x44bc</td><td>Expliquer la fonction ; l'instruction en 0x44c2 et son intérêt.</td></tr>
<tr><td>main (0x4438)</td><td>SP après 0x4438 ; r15 après 0x444e ; 0x4454 (tst) ; 0x4456 (jnz) ; 0x446a (call).</td></tr>
<tr><td>check_password en 0x448a</td><td>Expliquer la fonction ; r15 si le <code>jz</code> en 0x44aa n'est pas pris.</td></tr>
<tr><td>Questions de cours</td><td>Pourquoi des drivers en assembleur ; pourquoi l'assembleur est encore utilisé ; qu'est-ce qu'un buffer overflow.</td></tr>
</tbody></table>` },
      { h: "1. MSP430 : ce qu'il faut savoir lire", html: `
<ul>
<li><b>Architecture</b> : MSP430 de Texas Instruments, microcontrôleur <b>16 bits</b>, <b>little-endian</b> (octet de poids faible en premier), 16 registres.</li>
<li><b>Registres</b> : <code>pc</code> (r0) = adresse de la prochaine instruction ; <code>sp</code> (r1) = pointeur de pile ; <code>sr</code> (r2) = registre d'état (drapeaux Z, C, N, V) ; <code>cg</code> (r3) = générateur de constantes ; r4 à r15 = usage général.</li>
<li><b>Convention</b> : <code>r15</code> porte le premier argument d'une fonction <b>et</b> sa valeur de retour (1 = mot de passe correct, 0 = incorrect).</li>
<li><b>Syntaxe</b> : <code>instruction source, destination</code>. <code>mov #0x4400, sp</code> met 0x4400 dans sp.</li>
<li><b>Suffixe .b</b> : opération sur un <b>octet</b> (8 bits) au lieu d'un mot (16 bits).</li>
</ul>
<table><thead><tr><th>Écriture</th><th>Mode d'adressage</th><th>Sens</th></tr></thead><tbody>
<tr><td><code>#0x9</code></td><td>Immédiat</td><td>La valeur 9 elle-même.</td></tr>
<tr><td><code>r15</code></td><td>Registre</td><td>Le contenu du registre.</td></tr>
<tr><td><code>@r15</code></td><td>Indirect</td><td>La mémoire à l'adresse contenue dans r15.</td></tr>
<tr><td><code>0x2400(r14)</code></td><td>Indexé</td><td>La mémoire à l'adresse 0x2400 + r14.</td></tr>
<tr><td><code>&amp;0x015c</code></td><td>Absolu</td><td>La mémoire à l'adresse 0x015c.</td></tr>
</tbody></table>
<table><thead><tr><th>Instruction</th><th>Effet</th></tr></thead><tbody>
<tr><td><code>mov a, b</code></td><td>Copie a dans b (ne modifie pas les drapeaux).</td></tr>
<tr><td><code>add a, b</code> / <code>sub a, b</code></td><td>b ← b + a / b ← b − a.</td></tr>
<tr><td><code>inc r</code> / <code>decd r</code></td><td>r + 1 / r − 2.</td></tr>
<tr><td><code>clr r</code></td><td>r ← 0.</td></tr>
<tr><td><code>cmp a, b</code></td><td>Calcule b − a <b>sans stocker le résultat</b>, met à jour les drapeaux. Z = 1 si a = b.</td></tr>
<tr><td><code>tst r</code></td><td>Compare r à 0 : Z = 1 si r vaut 0.</td></tr>
<tr><td><code>jz</code> (jeq) / <code>jnz</code> (jne)</td><td>Saute si Z = 1 (égal, ou zéro) / si Z = 0 (différent, non nul).</td></tr>
<tr><td><code>jmp</code></td><td>Saut inconditionnel.</td></tr>
<tr><td><code>call #adr</code></td><td>Empile l'adresse de retour (sp − 2), puis saute à adr.</td></tr>
<tr><td><code>ret</code></td><td>Dépile l'adresse de retour dans pc (sp + 2).</td></tr>
<tr><td><code>and</code> / <code>bis</code></td><td>ET bit à bit / OU bit à bit (met des bits à 1).</td></tr>
</tbody></table>
<p><b>Saut relatif</b> : <code>jnz $-0x8</code> à l'adresse 0x448c saute à 0x448c − 8 = <b>0x4484</b>. Le désassembleur donne aussi la cible entre chevrons : <code>&lt;check_password+0x0&gt;</code>.</p>
<p><b>Little-endian</b> : les octets <code>9c ff</code> en mémoire forment le mot <b>0xff9c</b>. Les octets <code>31 40</code> forment le mot 0x4031.</p>` },
      { h: "2. La pile et SP", html: `
<ul>
<li><b>SP</b> (stack pointer) contient l'adresse du <b>sommet de la pile</b>.</li>
<li><b>La pile</b> sert à stocker les <b>adresses de retour</b> des fonctions (call / ret), les <b>variables locales</b> (tampons) et les registres sauvegardés.</li>
<li>Elle <b>croît vers les adresses basses</b> : <code>push</code> et <code>call</code> font sp − 2 ; <code>pop</code> et <code>ret</code> font sp + 2.</li>
<li><code>mov #0x4400, sp</code> (en 0x4400, <code>__init_stack</code>) : <b>initialise la pile</b> à l'adresse 0x4400. C'est la toute première instruction du programme : sans pile, aucun appel de fonction n'est possible.</li>
<li><code>add #0xff9c, sp</code> (début de main) : 0xff9c = −100 sur 16 bits, donc sp ← 0x4400 − 0x64 = <b>0x439c</b>. On <b>réserve 100 octets</b> sur la pile pour le tampon du mot de passe.</li>
<li><code>mov sp, r15</code> : copie sp dans r15. <b>sp ne change pas</b> ; r15 vaut 0x439c et pointe sur le tampon : c'est l'argument passé à <code>get_password</code> puis à <code>check_password</code>.</li>
</ul>` },
      { h: "3. Capture : le code de démarrage", html: pre(INIT) + `
<table><thead><tr><th>Adresse</th><th>Explication</th></tr></thead><tbody>
<tr><td>4400</td><td><code>mov #0x4400, sp</code> : initialise le pointeur de pile à 0x4400.</td></tr>
<tr><td>4404 à 440a</td><td>Lit le registre du <b>watchdog</b> (périphérique à l'adresse 0x015c), garde l'octet bas, puis y met le mot de passe du watchdog 0x5a et le bit 0x08 : r5 = 0x5a08.</td></tr>
<tr><td>440e à 4414</td><td><code>clr r15</code> puis <code>tst r15</code> : r15 = nombre d'octets à copier, ici 0. <code>jz</code> saute donc directement à 0x4424.</td></tr>
<tr><td>4416</td><td><code>mov r5, &amp;0x015c</code> : écrit r5 dans le watchdog pour éviter une réinitialisation pendant la copie.</td></tr>
<tr><td>441a</td><td><code>decd r15</code> : r15 ← r15 − 2 (on avance mot par mot).</td></tr>
<tr><td><b>441c</b></td><td><code>mov 0x45c2(r15), 0x2400(r15)</code> : copie le mot situé à 0x45c2 + r15 vers 0x2400 + r15. C'est la <b>copie des données initialisées</b> (section .data) de la mémoire programme vers la RAM (0x2400). Adressage indexé des deux côtés ; instruction sur 6 octets.</td></tr>
<tr><td><b>4422</b></td><td><code>jnz $-0xc</code> : si le résultat du <code>decd</code> n'est pas zéro, revient à 0x4416 (0x4422 − 0xc). C'est la <b>boucle de copie</b>, tant que r15 ≠ 0. (<code>mov</code> ne touche pas aux drapeaux.)</td></tr>
<tr><td>4424</td><td><code>__do_clear_bss</code> : met à zéro 8 octets de RAM (section .bss, variables non initialisées).</td></tr>
</tbody></table>` },
      { h: "4. Capture : check_password en 0x4484 (longueur)", html: pre(CP1) + `
<ol>
<li><code>mov.b @r15, r14</code> : lit <b>un octet</b> (un caractère) du mot de passe saisi, pointé par r15.</li>
<li><code>inc r15</code> : passe au caractère suivant. <code>inc r12</code> : incrémente un <b>compteur</b>.</li>
<li><code>tst r14</code> puis <code>jnz $-0x8</code> : tant que le caractère lu n'est pas nul (fin de chaîne), on reboucle en 0x4484.</li>
<li><code>cmp #0x9, r12</code> : à la fin, compare le compteur à 9 (8 caractères + l'octet nul final).</li>
<li><code>jz $+0x6</code> → 0x4498 : si égal, <code>mov #0x1, r15</code> (retour 1, accepté). Sinon <code>clr r15</code> (retour 0, refusé).</li>
</ol>
<p><b>Conclusion à écrire</b> : la fonction ne vérifie que la <b>longueur</b> du mot de passe. N'importe quelle saisie de <b>8 caractères</b> est acceptée. r15 est la valeur de retour.</p>` },
      { h: "5. Capture : check_password en 0x44bc (comparaison en mémoire)", html: pre(CP2) + `
<ol>
<li><code>clr r14</code> : indice i = 0.</li>
<li><code>mov r15, r13</code> puis <code>add r14, r13</code> : r13 = adresse du i-ième caractère saisi.</li>
<li><code>cmp.b @r13, 0x2400(r14)</code> : compare <b>un octet</b> de la saisie avec l'octet à l'adresse 0x2400 + i, où <code>create_password</code> a rangé le vrai mot de passe.</li>
<li><code>jnz $+0xc</code> → 0x44d2 : à la première différence, <code>clr r15</code> et retour 0.</li>
<li><code>inc r14</code>, <code>cmp #0x8, r14</code>, <code>jnz $-0xe</code> → 0x44be : boucle sur <b>8 octets</b>.</li>
<li>Si les 8 sont égaux : <code>mov #0x1, r15</code>, retour 1.</li>
</ol>
<p><b>Instruction 0x44c2</b> : <code>cmp.b</code> fait une soustraction sans stocker le résultat et positionne le drapeau Z. <b>Intérêt</b> : le <code>jnz</code> qui suit lit ce drapeau pour sortir en échec dès qu'un caractère diffère.</p>
<p><b>Faille</b> : le mot de passe est stocké <b>en clair en RAM à 0x2400</b> ; il suffit de lire la mémoire au débogueur.</p>` },
      { h: "6. Capture : main", html: pre(MAIN) + `
<table><thead><tr><th>Adresse</th><th>Explication</th></tr></thead><tbody>
<tr><td>4438</td><td><code>add #0xff9c, sp</code> : sp = 0x4400 − 0x64 = <b>0x439c</b>. Réserve 100 octets de pile.</td></tr>
<tr><td>443c</td><td>Appelle <code>create_password</code>, qui écrit le mot de passe en RAM.</td></tr>
<tr><td>4440, 4444</td><td>Met l'adresse du texte dans r15 (argument), appelle <code>puts</code> pour l'afficher.</td></tr>
<tr><td>4448, 444a</td><td>r15 = sp (adresse du tampon), appelle <code>get_password</code> qui y range la saisie.</td></tr>
<tr><td><b>444e</b></td><td><code>mov sp, r15</code> : <b>r15 = 0x439c</b>, sp inchangé. Argument de check_password.</td></tr>
<tr><td>4450</td><td>Appelle <code>check_password</code> ; le résultat revient dans r15.</td></tr>
<tr><td><b>4454</b></td><td><code>tst r15</code> : compare r15 à 0 et positionne les drapeaux (Z = 1 si r15 = 0). Teste la valeur de retour.</td></tr>
<tr><td><b>4456</b></td><td><code>jnz $+0xc</code> → 0x4462 : si r15 ≠ 0 (mot de passe correct), saute à « Access Granted! ». Sinon on continue en 0x4458 : « Invalid password ».</td></tr>
<tr><td>4460</td><td><code>jmp $+0xe</code> → 0x446e : saute par-dessus la branche du succès.</td></tr>
<tr><td><b>446a</b></td><td><code>call #0x44d6 &lt;unlock_door&gt;</code> : appelle la fonction qui <b>déverrouille la porte</b> (empile l'adresse de retour 0x446e, saute en 0x44d6).</td></tr>
</tbody></table>` },
      { h: "7. Capture : check_password en 0x448a (constantes en dur)", html: pre(CP3) + `
<ol>
<li>Quatre <code>cmp</code> comparent la saisie <b>mot par mot</b> (16 bits) à des constantes écrites dans le code : décalages 0, 2, 4 et 6 depuis r15.</li>
<li>Après chacun des trois premiers, <code>jnz</code> saute en 0x44ac (<code>clr r14</code>) dès qu'un mot diffère.</li>
<li><code>mov #0x1, r14</code> prépare le succès ; le quatrième <code>cmp</code> est suivi de <code>jz $+0x4</code> → 0x44ae, qui saute par-dessus le <code>clr r14</code> si le dernier mot est bon.</li>
<li><code>mov r14, r15</code> puis <code>ret</code> : r15 = 1 si les quatre mots sont bons, 0 sinon.</li>
</ol>
<p><b>Si le <code>jz</code> en 0x44aa n'est pas pris</b> (dernier mot différent) : <code>clr r14</code> s'exécute, donc <b>r15 = 0</b>.</p>
<p><b>Faille</b> : le mot de passe (8 octets) est <b>en dur dans le code</b>. Attention au little-endian : le mot 0x343f correspond aux octets <code>3f 34</code>. Saisie attendue en hexadécimal : <code>3f34 5759 4a68 6024</code>.</p>` },
      { h: "8. Capture : registres et dump mémoire", html: pre(REGS) + pre(DUMP) + `
<ul>
<li><b>Architecture</b> : MSP430, 16 bits, little-endian (registres r4 à r15, pc, sp, sr, cg).</li>
<li><b>SP</b> contient <b>0x438c</b>. À cette adresse, la mémoire contient les octets <code>08 45</code>, soit le mot 0x4508 (une adresse de retour).</li>
<li><b>Lire le dump</b> : chaque ligne donne 16 octets, par groupes de 2 octets. Sur la ligne <code>4430:</code>, les groupes sont aux adresses 4430, 4432, 4434, 4436, 4438, <b>443a</b>, 443c, 443e.</li>
<li><b>0x443a</b> : octets <code>9c ff</code>, soit le mot <b>0xff9c</b> en little-endian. C'est l'opérande de <code>add #0xff9c, sp</code> (instruction en 0x4438).</li>
<li><b>0x4420</b> : octets <code>00 24</code>, soit le mot <b>0x2400</b>. C'est le dernier mot de l'instruction en 0x441c (l'adresse de destination 0x2400).</li>
<li><code>*</code> dans le dump : lignes identiques à la précédente (des zéros).</li>
<li><b>pc = 0x0010</b> : le processeur est sur <code>__trap_interrupt</code>, le point d'entrée des entrées-sorties du simulateur.</li>
</ul>` },
      { h: "9. Questions de cours", html: `
<ul>
<li><b>Pourquoi des drivers en assembleur ?</b> Accès direct au matériel (registres, ports, interruptions), instructions spéciales inaccessibles depuis un langage de haut niveau, maîtrise du temps d'exécution et taille de code minimale.</li>
<li><b>Pourquoi l'assembleur est encore très utilisé ?</b> Systèmes embarqués et microcontrôleurs, code de démarrage et noyaux, optimisation de parties critiques, et surtout sécurité : rétro-ingénierie, analyse de logiciels malveillants, recherche et compréhension de failles, quand on n'a pas le code source.</li>
<li><b>Buffer overflow</b> (dépassement de tampon) : écrire dans un tampon plus de données que sa taille. Les octets en trop écrasent la mémoire voisine ; sur la pile, ils peuvent écraser l'<b>adresse de retour</b> et détourner l'exécution (plantage ou exécution de code choisi par l'attaquant).</li>
<li><b>Dans main</b> : le tampon fait 100 octets sur la pile. Si <code>get_password</code> accepte plus que la place prévue, la saisie déborde vers les adresses hautes, là où se trouve l'adresse de retour.</li>
<li><b>Protections</b> (probable) : vérifier les longueurs, canari de pile, pile non exécutable, randomisation des adresses (ASLR).</li>
</ul>` }
    ],
    qcm: [
      { t: "Partiels", ds: 1, q: "À quoi sert l'instruction en 0x4400 ?", code: "4400 <__init_stack>\n4400:  3140 0044   mov #0x4400, sp", c: ["Initialiser le pointeur de pile à l'adresse 0x4400", "Copier le contenu de sp à l'adresse 0x4400", "Sauter à l'adresse 0x4400", "Empiler la valeur 0x4400"], e: "Syntaxe source, destination : la valeur immédiate 0x4400 va dans sp." },
      { t: "Partiels", ds: 1, q: "Quel est le rôle du registre SP ?", c: ["Contenir l'adresse du sommet de la pile (adresses de retour, variables locales)", "Contenir l'adresse de la prochaine instruction", "Contenir les drapeaux Z, C, N, V", "Contenir la valeur de retour des fonctions"], e: "pc = prochaine instruction ; sr = drapeaux ; r15 = valeur de retour." },
      { t: "Partiels", ds: 2, q: "Que fait l'instruction en 0x441c ?", code: "441c:  9f4f c245 0024  mov 0x45c2(r15), 0x2400(r15)", c: ["Copie le mot situé à 0x45c2 + r15 vers l'adresse 0x2400 + r15 (copie des données initialisées vers la RAM)", "Additionne 0x45c2 et 0x2400 dans r15", "Compare les mots à 0x45c2 et 0x2400", "Met r15 à 0x2400"], e: "Adressage indexé des deux côtés, dans __do_copy_data : section .data copiée en RAM." },
      { t: "Partiels", ds: 2, q: "Que fait l'instruction en 0x4422 ?", code: "441a:  2f83            decd r15\n441c:  9f4f c245 0024  mov  0x45c2(r15), 0x2400(r15)\n4422:  f923            jnz  $-0xc <__do_copy_data+0x8>", c: ["Revient en 0x4416 tant que r15 n'est pas nul : c'est la boucle de copie", "Saute en 0x4424 si r15 vaut zéro", "Appelle la fonction __do_copy_data", "Termine le programme si r15 est nul"], e: "0x4422 − 0xc = 0x4416. Le drapeau Z vient du decd, car mov ne modifie pas les drapeaux." },
      { t: "Partiels", ds: 3, q: "Comment fonctionne ce check_password ?", code: CP1, c: ["Il compte les caractères jusqu'à l'octet nul et accepte si le compteur vaut 9 : toute saisie de 8 caractères passe", "Il compare la saisie à un mot de passe stocké en 0x2400", "Il compare la saisie à 4 constantes de 16 bits", "Il accepte si le premier caractère vaut 9"], e: "Seule la longueur est vérifiée : 8 caractères + l'octet nul = 9." },
      { t: "Partiels", ds: 3, q: "Dans ce check_password, que fait `mov.b @r15, r14` ?", code: CP1, c: ["Lit un octet (un caractère) à l'adresse contenue dans r15 et le met dans r14", "Copie le registre r15 dans r14", "Écrit r14 à l'adresse contenue dans r15", "Lit un mot de 16 bits à l'adresse r14"], e: "@r15 = indirect ; .b = sur un octet." },
      { t: "Partiels", ds: 3, q: "À quelle adresse saute `jnz $-0x8` situé en 0x448c ?", c: ["0x4484", "0x4494", "0x4488", "0x4480"], e: "0x448c − 0x8 = 0x4484, le début de la fonction : on reboucle tant que le caractère n'est pas nul." },
      { t: "Partiels", ds: 3, q: "Dans ce check_password, quelle valeur de r15 signifie « mot de passe accepté » ?", code: CP1, c: ["1", "0", "9", "0x4498"], e: "mov #0x1, r15 puis ret. clr r15 = refus." },
      { t: "Partiels", ds: 4, q: "Quelle est l'architecture de la machine ?", code: REGS, c: ["MSP430 (Texas Instruments), 16 bits, little-endian", "x86, 32 bits", "ARM, 64 bits", "MIPS, 32 bits, big-endian"], e: "Registres r4 à r15, pc, sp, sr, cg, adresses sur 16 bits : c'est le MSP430 de Microcorruption." },
      { t: "Partiels", ds: 5, q: "Quelle est la valeur contenue dans le registre SP ?", code: REGS, c: ["0x438c", "0x0010", "0x8200", "0x4400"], e: "sp 438c. 0x0010 est pc, 0x8200 est sr." },
      { t: "Partiels", ds: 6, q: "Quelle est la valeur en mémoire à l'adresse 0x443a ?", code: DUMP, c: ["Les octets 9c ff, soit le mot 0xff9c", "Les octets 31 50, soit le mot 0x5031", "Les octets fa 23, soit le mot 0x23fa", "Les octets 3f 40, soit le mot 0x403f"], e: "Ligne 4430 : 4430, 4432, 4434, 4436, 4438, 443a. C'est l'opérande de add #0xff9c, sp." },
      { t: "Partiels", ds: 7, q: "Quelle est la valeur en mémoire à l'adresse 0x4420 ?", code: DUMP, c: ["Les octets 00 24, soit le mot 0x2400", "Les octets f9 23, soit le mot 0x23f9", "Les octets 9f 4f, soit le mot 0x4f9f", "Les octets 00 00"], e: "Premier groupe de la ligne 4420. C'est le dernier mot de l'instruction mov en 0x441c." },
      { t: "Partiels", ds: 8, q: "Comment fonctionne ce check_password ?", code: CP2, c: ["Il compare octet par octet les 8 premiers caractères saisis au mot de passe stocké en RAM à 0x2400", "Il vérifie seulement que la saisie fait 8 caractères", "Il compare la saisie à des constantes écrites dans le code", "Il additionne les 8 caractères et compare la somme"], e: "cmp.b @r13, 0x2400(r14) dans une boucle de 8 tours. Faille : le mot de passe est lisible en mémoire." },
      { t: "Partiels", ds: 9, q: "À quoi sert `cmp.b @r13, 0x2400(r14)` en 0x44c2 pour la suite du code ?", code: CP2, c: ["Il positionne le drapeau Z, que le jnz suivant utilise pour sortir en échec dès qu'un octet diffère", "Il copie l'octet saisi vers 0x2400", "Il incrémente le compteur r14", "Il stocke la différence dans r13"], e: "cmp soustrait sans stocker le résultat ; seuls les drapeaux changent." },
      { t: "Partiels", ds: 8, q: "Dans ce check_password, combien d'octets sont comparés au maximum ?", code: CP2, c: ["8", "9", "16", "0x2400"], e: "cmp #0x8, r14 : la boucle s'arrête quand l'indice atteint 8." },
      { t: "Partiels", ds: 10, q: "Quelle est la valeur de r15 après `mov sp, r15` en 0x444e (sp = 0x439c) ?", c: ["0x439c", "0x444e", "0x4400", "0x0200"], e: "mov copie sp dans r15. sp ne change pas." },
      { t: "Partiels", ds: 10, q: "Que devient SP après `mov sp, r15`, et à quoi sert cette instruction ?", c: ["SP ne change pas (0x439c) ; r15 reçoit l'adresse du tampon, passée en argument à check_password", "SP passe à 0 ; la pile est vidée", "SP prend la valeur de r15", "SP diminue de 2 ; r15 est empilé"], e: "La source est sp, la destination r15." },
      { t: "Partiels", ds: 11, q: "Que fait `tst r15` en 0x4454, juste après l'appel à check_password ?", c: ["Compare r15 à 0 et positionne les drapeaux : il teste la valeur de retour", "Met r15 à zéro", "Sauvegarde r15 sur la pile", "Saute si r15 est nul"], e: "tst ne modifie pas r15 ; c'est le jnz suivant qui saute." },
      { t: "Partiels", ds: 11, q: "Que fait `jnz $+0xc <main+0x2a>` en 0x4456 ?", code: MAIN, c: ["Si r15 ≠ 0 (mot de passe correct), saute en 0x4462 vers « Access Granted! »", "Si r15 = 0, saute vers « Access Granted! »", "Saute toujours en 0x4462", "Si r15 ≠ 0, saute vers « Invalid password »"], e: "0x4456 + 0xc = 0x4462. Sinon on continue en 0x4458 : « Invalid password; try again. »" },
      { t: "Partiels", ds: 12, q: "Quelle valeur a SP après `add #0xff9c, sp` en 0x4438, sachant que sp valait 0x4400 ?", c: ["0x439c", "0x4464", "0x449c", "0xff9c"], e: "0xff9c = −0x64 (−100) sur 16 bits. 0x4400 − 0x64 = 0x439c : 100 octets réservés sur la pile." },
      { t: "Partiels", ds: 12, q: "Que fait l'instruction en 0x446a ?", code: "446a:  b012 d644   call #0x44d6 <unlock_door>", c: ["Appelle unlock_door : empile l'adresse de retour 0x446e et saute en 0x44d6, ce qui ouvre la porte", "Saute en 0x44d6 sans retour possible", "Compare r15 à 0x44d6", "Affiche « Access Granted! »"], e: "call = sp − 2, adresse de retour empilée, puis saut." },
      { t: "Partiels", ds: 13, q: "Comment fonctionne ce check_password ?", code: CP3, c: ["Il compare la saisie, mot de 16 bits par mot, à 4 constantes écrites en dur dans le code", "Il compare la saisie à la RAM en 0x2400", "Il vérifie la longueur de la saisie", "Il calcule une somme de contrôle sur 8 octets"], e: "Décalages 0, 2, 4, 6 depuis r15. Faille : le mot de passe est dans le code." },
      { t: "Partiels", ds: 14, q: "Quelle est la valeur de r15 si le `jz` en 0x44aa n'est pas pris ?", code: CP3, c: ["0", "1", "0x2460", "Inchangée"], e: "Le clr r14 en 0x44ac s'exécute, puis mov r14, r15 : retour 0, mot de passe refusé." },
      { t: "Partiels", ds: 13, q: "Le premier test est `cmp #0x343f, 0x0(r15)`. Quels octets faut-il saisir en premier (little-endian) ?", c: ["3f puis 34", "34 puis 3f", "f3 puis 43", "43 puis f3"], e: "En little-endian, l'octet de poids faible (3f) est stocké en premier." },
      { t: "Partiels", ds: 13, q: "À quelle adresse saute `jnz $+0x1c` situé en 0x4490 ?", c: ["0x44ac", "0x44ae", "0x44b0", "0x4474"], e: "0x4490 + 0x1c = 0x44ac : le clr r14 de l'échec." },
      { t: "Partiels", ds: 15, q: "Pourquoi certains drivers sont-ils écrits en assembleur ?", c: ["Pour accéder directement au matériel (registres, ports, interruptions) avec un code compact et un temps maîtrisé", "Parce que l'assembleur est portable d'un processeur à l'autre", "Parce que l'assembleur est plus facile à maintenir", "Parce que les compilateurs C n'existent pas pour les processeurs modernes"], e: "L'assembleur est spécifique à une architecture : c'est le contraire de la portabilité." },
      { t: "Partiels", ds: 16, q: "Pourquoi l'assembleur est-il encore très utilisé aujourd'hui ?", c: ["Embarqué, code de démarrage, optimisation, et sécurité : rétro-ingénierie et analyse de failles sans le code source", "Parce que c'est le langage le plus rapide à écrire", "Parce que les langages de haut niveau ne peuvent pas faire de boucles", "Parce qu'il est obligatoire pour créer des sites web"], e: "En sécurité, lire l'assembleur est indispensable pour analyser un binaire." },
      { t: "Partiels", ds: 17, q: "Qu'est-ce qu'un buffer overflow ?", c: ["Écrire dans un tampon plus de données que sa taille, ce qui écrase la mémoire voisine (par exemple l'adresse de retour)", "Lire un fichier trop volumineux pour le disque", "Une boucle qui ne termine jamais", "Un débordement du compteur ordinal"], e: "Sur la pile, écraser l'adresse de retour permet de détourner l'exécution." },
      { t: "Lecture", q: "En syntaxe MSP430, dans `mov r15, r13`, qui reçoit la valeur ?", c: ["r13 (source, destination)", "r15 (destination, source)", "Les deux registres sont échangés", "Aucun : c'est une comparaison"], e: "L'ordre est source puis destination." },
      { t: "Lecture", q: "Que signifie le suffixe `.b` dans `cmp.b` ou `mov.b` ?", c: ["L'opération porte sur un octet (8 bits)", "L'opération porte sur un bit", "L'opération est un branchement", "L'opération est en binaire signé"], e: "Sans suffixe : un mot de 16 bits." },
      { t: "Lecture", q: "Que désigne `0x2400(r14)` ?", c: ["La mémoire à l'adresse 0x2400 + r14 (adressage indexé)", "La valeur 0x2400 multipliée par r14", "Le registre r14 décalé de 0x2400 bits", "La valeur immédiate 0x2400"], e: "# = immédiat ; @r = indirect ; x(r) = indexé ; &adr = absolu." },
      { t: "Lecture", q: "Que désigne `&0x015c` dans `mov &0x015c, r5` ?", c: ["Le contenu de la mémoire à l'adresse 0x015c (adressage absolu)", "La valeur immédiate 0x015c", "L'adresse du registre r5", "Un ET logique avec 0x015c"], e: "0x015c est l'adresse d'un registre de périphérique (le watchdog)." },
      { t: "Lecture", q: "Quel drapeau `jz` et `jnz` testent-ils ?", c: ["Le drapeau Z (zéro) du registre d'état sr", "Le drapeau C (retenue)", "Le registre r15", "Le pointeur de pile"], e: "jz saute si Z = 1 ; jnz si Z = 0. cmp et tst positionnent Z." },
      { t: "Lecture", q: "Que fait `cmp #0x9, r12` ?", c: ["Calcule r12 − 9 sans stocker le résultat et met à jour les drapeaux", "Met 9 dans r12", "Soustrait 9 à r12", "Saute si r12 vaut 9"], e: "Z = 1 si r12 vaut 9 ; r12 n'est pas modifié." },
      { t: "Lecture", q: "Que fait `ret` ?", c: ["Dépile l'adresse de retour dans pc ; sp augmente de 2", "Remet tous les registres à zéro", "Empile pc et saute", "Arrête le processeur"], e: "ret est l'inverse de call." },
      { t: "Lecture", q: "sp vaut 0x439c. Que vaut sp juste après l'exécution de `call #0x44bc` ?", c: ["0x439a", "0x439e", "0x439c", "0x44bc"], e: "call empile l'adresse de retour (2 octets) : la pile descend de 2." },
      { t: "Lecture", q: "Après `call #0x44bc <check_password>` situé en 0x4450 (instruction de 4 octets), quelle adresse de retour est empilée ?", c: ["0x4454", "0x4450", "0x44bc", "0x4452"], e: "L'adresse de l'instruction suivante : 0x4450 + 4 = 0x4454 (le tst r15)." },
      { t: "Lecture", q: "Sur MSP430, dans quel sens la pile grandit-elle ?", c: ["Vers les adresses basses : empiler diminue sp", "Vers les adresses hautes : empiler augmente sp", "Elle ne bouge pas, c'est pc qui change", "Cela dépend de l'instruction"], e: "D'où sp = 0x4400 au départ, puis 0x439c après la réservation." },
      { t: "Lecture", q: "Les octets `31 40 00 44` en mémoire à 0x4400 codent `mov #0x4400, sp`. Pourquoi lit-on `00 44` pour 0x4400 ?", c: ["Le MSP430 est little-endian : l'octet de poids faible est stocké en premier", "Le MSP430 est big-endian", "Les octets sont chiffrés", "C'est une erreur du désassembleur"], e: "00 puis 44 → 0x4400." },
      { t: "Lecture", q: "Quel registre contient l'adresse de la prochaine instruction à exécuter ?", c: ["pc", "sp", "sr", "r15"], e: "pc = program counter (r0)." },
      { t: "Lecture", q: "Dans les programmes Microcorruption, quel registre porte le premier argument et la valeur de retour d'une fonction ?", c: ["r15", "r4", "sp", "r12"], e: "D'où mov sp, r15 avant un appel, et tst r15 après." },
      { t: "Lecture", q: "Que fait `decd r15` ?", c: ["r15 ← r15 − 2", "r15 ← r15 − 1", "r15 ← r15 / 2", "r15 ← 0"], e: "Double décrément : on avance mot par mot (2 octets)." },
      { t: "Lecture", q: "Que fait `bis #0x5a08, r5` ?", c: ["Un OU bit à bit : met à 1 dans r5 les bits présents dans 0x5a08", "Un ET bit à bit avec 0x5a08", "Copie 0x5a08 à l'adresse r5", "Compare r5 à 0x5a08"], e: "bis = bit set. Ici, il prépare la valeur écrite dans le watchdog." },
      { t: "Lecture", q: "Dans le code de démarrage, à quoi sert `__do_clear_bss` ?", c: ["À mettre à zéro la zone des variables non initialisées en RAM", "À effacer la pile", "À copier le mot de passe en RAM", "À arrêter le processeur"], e: ".data = données initialisées, copiées ; .bss = données non initialisées, mises à zéro." },
      { t: "Lecture", q: "L'instruction `cmp #0x343f, 0x0(r15)` est codée `bf90 3f34 0000`. Combien d'octets occupe-t-elle ?", c: ["6", "2", "4", "3"], e: "Un mot d'instruction + un mot pour l'immédiat + un mot pour le décalage. La suivante est bien en 0x448a + 6 = 0x4490." },
      { t: "Lecture", q: "Que vaut 0x4400 − 0x64 ?", c: ["0x439c", "0x43a0", "0x4336", "0x4464"], e: "0x4400 − 0x60 = 0x43a0, puis − 4 = 0x439c." },
      { t: "Sécurité", q: "Quelle faille présente un check_password qui compare la saisie à des octets stockés en RAM à 0x2400 ?", c: ["Le mot de passe est en clair en mémoire : on peut le lire avec le débogueur", "Il accepte n'importe quelle saisie", "Il provoque toujours un buffer overflow", "Il n'a aucune faille"], e: "Il suffit d'afficher la mémoire à 0x2400 après create_password." },
      { t: "Sécurité", q: "main réserve 100 octets sur la pile pour la saisie. Que se passe-t-il si la fonction de lecture accepte bien plus que la place prévue ?", c: ["La saisie déborde et peut écraser l'adresse de retour : l'attaquant peut détourner l'exécution", "Les octets en trop sont ignorés automatiquement", "Le processeur chiffre la pile", "sp est remis à 0x4400"], e: "C'est un buffer overflow sur la pile ; viser unlock_door suffit à ouvrir la porte." },
      { t: "Sécurité", q: "Laquelle de ces mesures ne protège PAS contre les dépassements de tampon ?", c: ["Stocker le mot de passe en clair dans le code", "Vérifier la longueur des entrées", "Un canari de pile", "Une pile non exécutable"], e: "Les trois autres sont des protections classiques, avec la randomisation des adresses (ASLR)." }
    ],
    fiches: [
      { q: "Définis le rôle de SP et son intérêt dans la mémoire.", r: "SP (stack pointer) contient l'adresse du sommet de la pile. La pile stocke les adresses de retour des fonctions (call / ret), les variables locales et les registres sauvegardés. Elle croît vers les adresses basses : empiler fait sp − 2, dépiler sp + 2." },
      { q: "À quoi sert l'instruction en 0x4400 ?", code: "4400 <__init_stack>\n4400:  3140 0044   mov #0x4400, sp", r: "Elle initialise le pointeur de pile : SP reçoit 0x4400. C'est la première instruction du programme ; sans pile, aucun appel de fonction n'est possible." },
      { q: "À quoi correspond l'instruction en 0x441c ?", code: INIT, r: "mov 0x45c2(r15), 0x2400(r15) : copie le mot situé à l'adresse 0x45c2 + r15 vers l'adresse 0x2400 + r15 (adressage indexé). Dans __do_copy_data, elle copie les données initialisées du programme vers la RAM (0x2400)." },
      { q: "À quoi correspond l'instruction en 0x4422 ?", code: INIT, r: "jnz $-0xc : saut conditionnel. Si le résultat précédent (decd r15) n'est pas zéro, on revient en 0x4416 (0x4422 − 0xc). C'est la boucle de copie, qui tourne tant que r15 ≠ 0." },
      { q: "Explique comment ce check_password fonctionne.", code: CP1, r: "Boucle : mov.b @r15, r14 lit un caractère de la saisie ; inc r15 passe au suivant ; inc r12 compte ; tst r14 / jnz reboucle tant que le caractère n'est pas nul. Ensuite cmp #0x9, r12 : si le compteur vaut 9 (8 caractères + l'octet nul), r15 = 1 (accepté), sinon r15 = 0. Seule la longueur est vérifiée : toute saisie de 8 caractères passe." },
      { q: "Quelle est l'architecture de la machine ? Quelle est la valeur de SP ?", code: REGS, r: "MSP430 (Texas Instruments), microcontrôleur 16 bits, little-endian. SP contient 0x438c (à cette adresse, la mémoire contient 08 45, soit le mot 0x4508)." },
      { q: "Quelle est la valeur en mémoire à 0x443a ? Et à 0x4420 ?", code: DUMP, r: "0x443a : octets 9c ff, soit 0xff9c en little-endian (l'opérande de add #0xff9c, sp). 0x4420 : octets 00 24, soit 0x2400 (dernier mot de l'instruction mov en 0x441c)." },
      { q: "Explique en quelques mots pourquoi certains drivers sont écrits en assembleur.", r: "Pour accéder directement au matériel (registres, ports, interruptions), utiliser des instructions inaccessibles depuis un langage de haut niveau, et maîtriser le temps d'exécution et la taille du code." },
      { q: "Explique pourquoi l'assembleur est encore fortement utilisé aujourd'hui.", r: "Systèmes embarqués et microcontrôleurs, code de démarrage et noyaux, optimisation de parties critiques, et sécurité : rétro-ingénierie, analyse de logiciels malveillants et de failles quand on n'a pas le code source." },
      { q: "Explique en quelques mots ce qu'est un buffer overflow.", r: "Un dépassement de tampon : on écrit dans un tampon plus de données que sa taille. Les octets en trop écrasent la mémoire voisine ; sur la pile, ils peuvent écraser l'adresse de retour et détourner l'exécution du programme." },
      { q: "Explique ce check_password.", code: CP2, r: "r14 = indice, de 0 à 7. r13 = adresse du caractère saisi (r15 + r14). cmp.b @r13, 0x2400(r14) compare un octet de la saisie à l'octet du mot de passe stocké en RAM à 0x2400 + r14. Différent : jnz vers 0x44d2, r15 = 0. Sinon inc r14 et on reboucle jusqu'à 8. Les 8 octets égaux : r15 = 1. Faille : le mot de passe est lisible en clair à 0x2400." },
      { q: "À quoi correspond l'instruction en 0x44c2 et quel est son intérêt pour la suite ?", code: CP2, r: "cmp.b @r13, 0x2400(r14) : compare un octet de la saisie à un octet du mot de passe en mémoire (soustraction sans stocker le résultat). Elle positionne le drapeau Z, que le jnz suivant utilise pour sortir en échec dès qu'un caractère diffère." },
      { q: "Quelle est la valeur de r15 après l'instruction en 0x444e ? Quel est l'état de SP ?", code: MAIN, r: "mov sp, r15 : r15 = 0x439c. SP ne change pas (0x439c). r15 pointe sur le tampon de saisie : c'est l'argument de check_password." },
      { q: "À quoi correspondent les instructions en 0x4454 et 0x4456 ?", code: MAIN, r: "tst r15 compare r15 (valeur de retour de check_password) à 0 et positionne les drapeaux. jnz $+0xc : si r15 ≠ 0 (mot de passe correct), saut en 0x4462 vers « Access Granted! » ; sinon on continue vers « Invalid password; try again. »." },
      { q: "Quelle valeur aura SP après l'instruction en 0x4438 ? À quoi correspond l'instruction en 0x446a ?", code: MAIN, r: "add #0xff9c, sp : 0xff9c = −100, donc SP = 0x4400 − 0x64 = 0x439c (100 octets réservés sur la pile). 0x446a : call #0x44d6 <unlock_door> appelle la fonction qui déverrouille la porte." },
      { q: "Explique ce check_password. Que vaut r15 si le jz en 0x44aa n'est pas pris ?", code: CP3, r: "Quatre cmp comparent la saisie mot par mot (décalages 0, 2, 4, 6 depuis r15) aux constantes 0x343f, 0x5957, 0x684a, 0x2460 écrites dans le code. Un mot différent : saut en 0x44ac, clr r14. Tout est bon : r14 reste à 1. mov r14, r15 renvoie le résultat. Si le jz en 0x44aa n'est pas pris, clr r14 s'exécute : r15 = 0. Faille : mot de passe en dur (octets 3f 34 57 59 4a 68 60 24 en little-endian)." }
    ],
    paires: [
      ["sp", "Adresse du sommet de la pile"],
      ["pc", "Adresse de la prochaine instruction"],
      ["sr", "Registre des drapeaux"],
      ["r15", "Argument et valeur de retour"],
      ["mov", "Copie la source dans la destination"],
      ["cmp", "Soustrait sans stocker, positionne Z"],
      ["tst", "Compare à zéro"],
      ["jnz", "Saute si le résultat n'est pas nul"],
      ["jz", "Saute si le résultat est nul"],
      ["call", "Empile l'adresse de retour et saute"],
      ["ret", "Dépile l'adresse de retour dans pc"],
      ["clr", "Met à zéro"],
      ["#0x9", "Valeur immédiate"],
      ["@r15", "Mémoire pointée par r15"],
      ["0x2400(r14)", "Mémoire à 0x2400 + r14"],
      [".b", "Opération sur un octet"],
      ["Little-endian", "Octet de poids faible en premier"],
      ["Buffer overflow", "Écrire plus que la taille du tampon"]
    ]
  };
})();
