window.VAR = window.VAR || {}; window.VAR.asm = [
 {
  "src": 0,
  "q": "Quelle est la valeur de sp juste après cette instruction ?",
  "c": [
   "0x5000",
   "0x4400",
   "0x0050",
   "0x4ffe"
  ],
  "e": "Syntaxe source, destination : la valeur immédiate 0x5000 va dans sp. 0x4400 est seulement l'adresse où se trouve l'instruction. Les octets `0050` du listing sont le mot 0x5000 écrit en petit-boutiste.",
  "code": "4400 <__init_stack>\n4400:  3140 0050       mov #0x5000, sp"
 },
 {
  "src": 1,
  "q": "Quel registre contient l'adresse de la prochaine instruction à exécuter ?",
  "c": [
   "pc (r0)",
   "sp (r1)",
   "sr (r2)",
   "r15"
  ],
  "e": "pc = compteur ordinal, l'adresse de la prochaine instruction. sp = sommet de la pile, sr = drapeaux, r15 = premier argument et valeur de retour."
 },
 {
  "src": 2,
  "q": "r15 vaut 0xa. De quelle adresse vers quelle adresse cette instruction copie-t-elle un mot ?",
  "c": [
   "De 0x45fa vers 0x240a",
   "De 0x240a vers 0x45fa",
   "De 0x45f0 vers 0x2400",
   "De 0x45e6 vers 0x23f6"
  ],
  "e": "Adressage indexé des deux côtés, et la source est à gauche. Source : 0x45f0 + 0xa = 0x45fa. Destination : 0x2400 + 0xa = 0x240a.",
  "code": "441c:  9f4f f045 0024  mov 0x45f0(r15), 0x2400(r15)"
 },
 {
  "src": 3,
  "q": "Que fait l'instruction en 0x4520 ?",
  "c": [
   "Elle revient en 0x4518 tant que r15 n'est pas nul : c'est la boucle de copie",
   "Elle saute en 0x4528 tant que r15 n'est pas nul : elle sort de la boucle",
   "Elle revient en 0x4518 seulement quand r15 vaut zéro : fin de la copie",
   "Elle revient en 0x4510 et remet r15 à 6 : la copie repart du début"
  ],
  "e": "0x4520 - 0x8 = 0x4518, le `decd r15`. `jnz` saute tant que le résultat du `decd` n'est pas nul.",
  "code": "4510 <__do_copy_data>\n4510:  3f40 0600       mov   #0x6, r15\n4514:  0f93            tst   r15\n4516:  0524            jz    $+0xc <__do_clear_bss+0x0>\n4518:  2f83            decd  r15\n451a:  9f4f 7a46 0024  mov   0x467a(r15), 0x2400(r15)\n4520:  fb23            jnz   $-0x8 <__do_copy_data+0x8>\n4522 <__do_clear_bss>\n4522:  3f40 1000       mov   #0x10, r15"
 },
 {
  "src": 3,
  "q": "Dans cette boucle, quelle instruction positionne le drapeau Z que lit le `jnz` en 0x4520 ?",
  "c": [
   "`decd r15` en 0x4518, car `mov` ne touche pas aux drapeaux",
   "`mov 0x467a(r15), 0x2400(r15)`, la dernière avant le saut",
   "`tst r15` en 0x4514, exécuté à chaque tour de boucle",
   "`mov #0x6, r15` en 0x4510, qui charge le compteur"
  ],
  "e": "`mov` ne modifie jamais les drapeaux. Le dernier calcul avant le saut est donc `decd r15`. Le `tst` en 0x4514 est hors de la boucle (on revient en 0x4518).",
  "code": "4510 <__do_copy_data>\n4510:  3f40 0600       mov   #0x6, r15\n4514:  0f93            tst   r15\n4516:  0524            jz    $+0xc <__do_clear_bss+0x0>\n4518:  2f83            decd  r15\n451a:  9f4f 7a46 0024  mov   0x467a(r15), 0x2400(r15)\n4520:  fb23            jnz   $-0x8 <__do_copy_data+0x8>\n4522 <__do_clear_bss>\n4522:  3f40 1000       mov   #0x10, r15"
 },
 {
  "src": 3,
  "q": "r15 vaut 6 en entrant dans la boucle. Combien de mots de 16 bits sont copiés avant que le `jnz` ne saute plus ?",
  "c": [
   "3",
   "6",
   "2",
   "4"
  ],
  "e": "`decd` retire 2 à chaque tour : r15 passe à 4, puis 2, puis 0. Il y a une copie par tour, donc 3 mots (6 octets). À 0, Z = 1 et `jnz` ne saute plus.",
  "code": "4510 <__do_copy_data>\n4510:  3f40 0600       mov   #0x6, r15\n4514:  0f93            tst   r15\n4516:  0524            jz    $+0xc <__do_clear_bss+0x0>\n4518:  2f83            decd  r15\n451a:  9f4f 7a46 0024  mov   0x467a(r15), 0x2400(r15)\n4520:  fb23            jnz   $-0x8 <__do_copy_data+0x8>\n4522 <__do_clear_bss>\n4522:  3f40 1000       mov   #0x10, r15"
 },
 {
  "src": 64,
  "q": "En 0x4510 on a `mov #0x6, r15`, puis `tst r15` et `jz $+0xc`. Que se passe-t-il ?",
  "c": [
   "r15 vaut 6, donc Z = 0 : le `jz` ne saute pas et on entre dans la boucle de copie",
   "r15 vaut 6, donc Z = 1 : le `jz` saute directement à __do_clear_bss",
   "r15 vaut 0 après le `tst`, donc le `jz` saute à __do_clear_bss",
   "Le `jz` saute toujours : la boucle de copie n'est jamais exécutée"
  ],
  "e": "`tst r15` compare r15 à 0 sans le modifier. 6 n'est pas nul, donc Z = 0 et `jz` ne saute pas : il y a 6 octets à copier.",
  "code": "4510 <__do_copy_data>\n4510:  3f40 0600       mov   #0x6, r15\n4514:  0f93            tst   r15\n4516:  0524            jz    $+0xc <__do_clear_bss+0x0>\n4518:  2f83            decd  r15\n451a:  9f4f 7a46 0024  mov   0x467a(r15), 0x2400(r15)\n4520:  fb23            jnz   $-0x8 <__do_copy_data+0x8>\n4522 <__do_clear_bss>\n4522:  3f40 1000       mov   #0x10, r15"
 },
 {
  "src": 65,
  "q": "À quelle adresse saute `jz $+0xc` situé en 0x4516 ?",
  "c": [
   "0x4522",
   "0x450a",
   "0x4520",
   "0x4528"
  ],
  "e": "0x4516 + 0xc = 0x4522, le début de __do_clear_bss. Attention : 6 + c = 0x12, donc on pose 2 et on retient 1.",
  "code": "4510 <__do_copy_data>\n4510:  3f40 0600       mov   #0x6, r15\n4514:  0f93            tst   r15\n4516:  0524            jz    $+0xc <__do_clear_bss+0x0>\n4518:  2f83            decd  r15\n451a:  9f4f 7a46 0024  mov   0x467a(r15), 0x2400(r15)\n4520:  fb23            jnz   $-0x8 <__do_copy_data+0x8>\n4522 <__do_clear_bss>\n4522:  3f40 1000       mov   #0x10, r15"
 },
 {
  "src": 66,
  "q": "r15 vaut 6 quand on arrive en 0x4518. Quel est le premier mot copié ?",
  "c": [
   "Celui de 0x467e, copié vers 0x2404",
   "Celui de 0x4680, copié vers 0x2406",
   "Celui de 0x467a, copié vers 0x2400",
   "Celui de 0x2404, copié vers 0x467e"
  ],
  "e": "Le `decd` passe d'abord r15 à 4. Source : 0x467a + 0x4 = 0x467e (mémoire programme). Destination : 0x2400 + 0x4 = 0x2404 (RAM).",
  "code": "4510 <__do_copy_data>\n4510:  3f40 0600       mov   #0x6, r15\n4514:  0f93            tst   r15\n4516:  0524            jz    $+0xc <__do_clear_bss+0x0>\n4518:  2f83            decd  r15\n451a:  9f4f 7a46 0024  mov   0x467a(r15), 0x2400(r15)\n4520:  fb23            jnz   $-0x8 <__do_copy_data+0x8>\n4522 <__do_clear_bss>\n4522:  3f40 1000       mov   #0x10, r15"
 },
 {
  "src": 43,
  "q": "Dans le code de démarrage, quelle zone __do_copy_data copie-t-il de la mémoire programme vers la RAM ?",
  "c": [
   "Les données initialisées (section .data)",
   "Les données non initialisées (section .bss)",
   "Les adresses de retour de la pile",
   "Le code de la fonction main"
  ],
  "e": ".data = données initialisées, copiées vers la RAM. .bss = données non initialisées, seulement mises à zéro par __do_clear_bss."
 },
 {
  "src": 63,
  "q": "Que fait l'instruction `mov r5, &0x015c` ?",
  "c": [
   "Elle écrit le contenu de r5 à l'adresse 0x015c (le watchdog)",
   "Elle lit la mémoire à l'adresse 0x015c et la met dans r5",
   "Elle met la valeur 0x015c elle-même dans le registre r5",
   "Elle ajoute 0x015c au contenu de r5 (mode indexé)"
  ],
  "e": "Source à gauche, destination à droite : r5 va vers la mémoire. `&0x015c` est le mode absolu : la mémoire à l'adresse 0x015c, qui est le registre du watchdog."
 },
 {
  "src": 4,
  "q": "Comment fonctionne ce check_password ?",
  "c": [
   "Il compte les caractères jusqu'à l'octet nul et accepte si le compteur vaut 6 : toute saisie de 5 caractères passe",
   "Il compte les caractères jusqu'à l'octet nul et accepte si le compteur vaut 6 : toute saisie de 6 caractères passe",
   "Il compare les 6 premiers caractères de la saisie à un mot de passe stocké en RAM à l'adresse 0x4520",
   "Il lit le premier caractère de la saisie et accepte seulement si ce caractère a le code 6"
  ],
  "e": "La boucle compte aussi l'octet nul de fin. 5 caractères + 1 octet nul = 6 passages, donc r12 = 6. Seule la longueur est vérifiée.",
  "code": "4520 <check_password>\n4520:  6e4f            mov.b @r15, r14\n4522:  1f53            inc   r15\n4524:  1c53            inc   r12\n4526:  0e93            tst   r14\n4528:  fb23            jnz   $-0x8 <check_password+0x0>\n452a:  3c90 0600       cmp   #0x6, r12\n452e:  0224            jz    $+0x6 <check_password+0x14>\n4530:  0f43            clr   r15\n4532:  3041            ret\n4534:  1f43            mov   #0x1, r15\n4536:  3041            ret"
 },
 {
  "src": 71,
  "q": "Laquelle de ces saisies ce check_password accepte-t-il (r12 vaut 0 à l'entrée) ?",
  "c": [
   "linux",
   "secret",
   "pass",
   "abcdefgh"
  ],
  "e": "Il faut r12 = 6, donc 5 caractères + l'octet nul. « linux » fait 5 caractères. « secret » en fait 6 : le compteur vaudrait 7.",
  "code": "4520 <check_password>\n4520:  6e4f            mov.b @r15, r14\n4522:  1f53            inc   r15\n4524:  1c53            inc   r12\n4526:  0e93            tst   r14\n4528:  fb23            jnz   $-0x8 <check_password+0x0>\n452a:  3c90 0600       cmp   #0x6, r12\n452e:  0224            jz    $+0x6 <check_password+0x14>\n4530:  0f43            clr   r15\n4532:  3041            ret\n4534:  1f43            mov   #0x1, r15\n4536:  3041            ret"
 },
 {
  "src": 67,
  "q": "r12 vaut 0 à l'entrée et la saisie est « abc ». Que vaut r12 quand la boucle se termine ?",
  "c": [
   "4",
   "3",
   "6",
   "5"
  ],
  "e": "`inc r12` s'exécute à chaque caractère lu, octet nul compris : a, b, c, puis 0. Cela fait 4 passages, donc r12 = 4 (et 4 n'est pas 6 : refusé).",
  "code": "4520 <check_password>\n4520:  6e4f            mov.b @r15, r14\n4522:  1f53            inc   r15\n4524:  1c53            inc   r12\n4526:  0e93            tst   r14\n4528:  fb23            jnz   $-0x8 <check_password+0x0>\n452a:  3c90 0600       cmp   #0x6, r12\n452e:  0224            jz    $+0x6 <check_password+0x14>\n4530:  0f43            clr   r15\n4532:  3041            ret\n4534:  1f43            mov   #0x1, r15\n4536:  3041            ret"
 },
 {
  "src": 68,
  "q": "La saisie est « chat ». Combien de fois le `jnz $-0x8` en 0x4528 est-il pris (saut effectué) ?",
  "c": [
   "4 fois",
   "5 fois",
   "3 fois",
   "6 fois"
  ],
  "e": "Le saut est pris tant que le caractère lu n'est pas nul : pour c, h, a et t, soit 4 fois. Au cinquième passage, r14 = 0, Z = 1 et la boucle s'arrête.",
  "code": "4520 <check_password>\n4520:  6e4f            mov.b @r15, r14\n4522:  1f53            inc   r15\n4524:  1c53            inc   r12\n4526:  0e93            tst   r14\n4528:  fb23            jnz   $-0x8 <check_password+0x0>\n452a:  3c90 0600       cmp   #0x6, r12\n452e:  0224            jz    $+0x6 <check_password+0x14>\n4530:  0f43            clr   r15\n4532:  3041            ret\n4534:  1f43            mov   #0x1, r15\n4536:  3041            ret"
 },
 {
  "src": 6,
  "q": "Un `jnz $-0x12` est situé à l'adresse 0x4536. Quelle est sa cible ?",
  "c": [
   "0x4524",
   "0x4548",
   "0x4526",
   "0x4514"
  ],
  "e": "0x4536 - 0x12 = 0x4524. Le signe moins veut dire qu'on revient en arrière. 0x4548 serait le résultat d'une addition."
 },
 {
  "src": 6,
  "q": "Un `jnz $-0xa` est situé à l'adresse 0x4504. Quelle est sa cible ?",
  "c": [
   "0x44fa",
   "0x450e",
   "0x45fa",
   "0x44fe"
  ],
  "e": "0x4504 - 0xa = 0x44fa. Comme 4 est plus petit que 0xa, il faut emprunter : 0x4504 - 0x4 = 0x4500, puis 0x4500 - 0x6 = 0x44fa."
 },
 {
  "src": 70,
  "q": "À quelle adresse saute `jz $+0x6` situé en 0x452e, et qu'y trouve-t-on ?",
  "c": [
   "0x4534 : `mov #0x1, r15`, le retour en succès",
   "0x4530 : `clr r15`, le retour en échec",
   "0x4528 : `jnz $-0x8`, la boucle de lecture",
   "0x4536 : `ret`, sans toucher à r15"
  ],
  "e": "0x452e + 0x6 = 0x4534. Si le compteur vaut 6, on saute par-dessus `clr r15` et `ret` pour arriver sur `mov #0x1, r15`.",
  "code": "4520 <check_password>\n4520:  6e4f            mov.b @r15, r14\n4522:  1f53            inc   r15\n4524:  1c53            inc   r12\n4526:  0e93            tst   r14\n4528:  fb23            jnz   $-0x8 <check_password+0x0>\n452a:  3c90 0600       cmp   #0x6, r12\n452e:  0224            jz    $+0x6 <check_password+0x14>\n4530:  0f43            clr   r15\n4532:  3041            ret\n4534:  1f43            mov   #0x1, r15\n4536:  3041            ret"
 },
 {
  "src": 5,
  "q": "r15 vaut 0x43ce et la mémoire contient les octets 4d 61 à partir de 0x43ce. Que vaut r14 après `mov.b @r15, r14` ?",
  "c": [
   "0x4d",
   "0x614d",
   "0x43ce",
   "0x61"
  ],
  "e": "`@r15` = la mémoire à l'adresse contenue dans r15, et `.b` = un seul octet. On lit donc l'octet situé en 0x43ce : 4d. 0x614d serait le mot entier, lu sans le `.b`."
 },
 {
  "src": 69,
  "q": "Ce check_password compare le compteur à 0xb. Combien de caractères la saisie doit-elle avoir pour être acceptée (r12 vaut 0 à l'entrée) ?",
  "c": [
   "10",
   "11",
   "12",
   "9"
  ],
  "e": "0xb = 11 en décimal. Le compteur compte aussi l'octet nul de fin : 10 caractères + 1 = 11.",
  "code": "45a0 <check_password>\n45a0:  6e4f            mov.b @r15, r14\n45a2:  1f53            inc   r15\n45a4:  1c53            inc   r12\n45a6:  0e93            tst   r14\n45a8:  fb23            jnz   $-0x8 <check_password+0x0>\n45aa:  3c90 0b00       cmp   #0xb, r12\n45ae:  0220            jnz   $+0x6 <check_password+0x14>\n45b0:  1f43            mov   #0x1, r15\n45b2:  3041            ret\n45b4:  0f43            clr   r15\n45b6:  3041            ret"
 },
 {
  "src": 7,
  "q": "r12 vaut 0 à l'entrée et la saisie fait 10 caractères. Quelle valeur de r15 la fonction renvoie-t-elle ?",
  "c": [
   "1",
   "0",
   "0xb",
   "10"
  ],
  "e": "r12 = 11 = 0xb, donc le `cmp` donne Z = 1 et le `jnz` en 0x45ae ne saute pas. On exécute `mov #0x1, r15` puis `ret` : accepté. Ici c'est le cas d'échec qui saute.",
  "code": "45a0 <check_password>\n45a0:  6e4f            mov.b @r15, r14\n45a2:  1f53            inc   r15\n45a4:  1c53            inc   r12\n45a6:  0e93            tst   r14\n45a8:  fb23            jnz   $-0x8 <check_password+0x0>\n45aa:  3c90 0b00       cmp   #0xb, r12\n45ae:  0220            jnz   $+0x6 <check_password+0x14>\n45b0:  1f43            mov   #0x1, r15\n45b2:  3041            ret\n45b4:  0f43            clr   r15\n45b6:  3041            ret"
 },
 {
  "src": 12,
  "q": "Comment fonctionne ce check_password ?",
  "c": [
   "Il compare octet par octet les 6 premiers caractères saisis au mot de passe stocké en RAM à 0x241c",
   "Il compare octet par octet les 8 premiers caractères saisis au mot de passe stocké en RAM à 0x2400",
   "Il vérifie seulement que la saisie fait 6 caractères, sans regarder lesquels",
   "Il compare la saisie à 6 constantes de 16 bits écrites en dur dans le code"
  ],
  "e": "`cmp.b @r13, 0x241c(r14)` compare un octet saisi à l'octet en 0x241c + r14, dans une boucle qui s'arrête quand r14 vaut 6. Faille : le mot de passe est lisible en RAM.",
  "code": "4500 <check_password>\n4500:  0e43            clr   r14\n4502:  0d4f            mov   r15, r13\n4504:  0d5e            add   r14, r13\n4506:  ee9d 1c24       cmp.b @r13, 0x241c(r14)\n450a:  0620            jnz   $+0xe <check_password+0x18>\n450c:  1e53            inc   r14\n450e:  3e90 0600       cmp   #0x6, r14\n4512:  f723            jnz   $-0x10 <check_password+0x2>\n4514:  1f43            mov   #0x1, r15\n4516:  3041            ret\n4518:  0f43            clr   r15\n451a:  3041            ret"
 },
 {
  "src": 14,
  "q": "Quelles adresses de RAM ce check_password lit-il pour trouver le vrai mot de passe ?",
  "c": [
   "De 0x241c à 0x2421",
   "De 0x241c à 0x2422",
   "De 0x2400 à 0x2405",
   "De 0x241c à 0x2423"
  ],
  "e": "r14 va de 0 à 5. Première adresse : 0x241c + 0x0 = 0x241c. Dernière : 0x241c + 0x5 = 0x2421. Avec 0x2422 on compterait 7 octets.",
  "code": "4500 <check_password>\n4500:  0e43            clr   r14\n4502:  0d4f            mov   r15, r13\n4504:  0d5e            add   r14, r13\n4506:  ee9d 1c24       cmp.b @r13, 0x241c(r14)\n450a:  0620            jnz   $+0xe <check_password+0x18>\n450c:  1e53            inc   r14\n450e:  3e90 0600       cmp   #0x6, r14\n4512:  f723            jnz   $-0x10 <check_password+0x2>\n4514:  1f43            mov   #0x1, r15\n4516:  3041            ret\n4518:  0f43            clr   r15\n451a:  3041            ret"
 },
 {
  "src": 72,
  "q": "Que vaut r14 au moment où `mov #0x1, r15` s'exécute en 0x4514 ?",
  "c": [
   "6",
   "5",
   "0",
   "8"
  ],
  "e": "On n'arrive en 0x4514 que si le `jnz` en 0x4512 ne saute pas, donc si `cmp #0x6, r14` a trouvé l'égalité : r14 = 6, les 6 octets étaient bons.",
  "code": "4500 <check_password>\n4500:  0e43            clr   r14\n4502:  0d4f            mov   r15, r13\n4504:  0d5e            add   r14, r13\n4506:  ee9d 1c24       cmp.b @r13, 0x241c(r14)\n450a:  0620            jnz   $+0xe <check_password+0x18>\n450c:  1e53            inc   r14\n450e:  3e90 0600       cmp   #0x6, r14\n4512:  f723            jnz   $-0x10 <check_password+0x2>\n4514:  1f43            mov   #0x1, r15\n4516:  3041            ret\n4518:  0f43            clr   r15\n451a:  3041            ret"
 },
 {
  "src": 73,
  "q": "r15 vaut 0x43ce et r14 vaut 3. Que contient r13 après `mov r15, r13` puis `add r14, r13` ?",
  "c": [
   "0x43d1",
   "0x43cb",
   "0x241f",
   "0x43ce"
  ],
  "e": "r13 reçoit r15, puis on lui ajoute r14 : 0x43ce + 0x3 = 0x43d1. C'est l'adresse du caractère saisi numéro 3 (le quatrième).",
  "code": "4500 <check_password>\n4500:  0e43            clr   r14\n4502:  0d4f            mov   r15, r13\n4504:  0d5e            add   r14, r13\n4506:  ee9d 1c24       cmp.b @r13, 0x241c(r14)\n450a:  0620            jnz   $+0xe <check_password+0x18>\n450c:  1e53            inc   r14\n450e:  3e90 0600       cmp   #0x6, r14\n4512:  f723            jnz   $-0x10 <check_password+0x2>\n4514:  1f43            mov   #0x1, r15\n4516:  3041            ret\n4518:  0f43            clr   r15\n451a:  3041            ret"
 },
 {
  "src": 13,
  "q": "Le troisième caractère saisi est différent de celui en RAM. Que se passe-t-il juste après le `cmp.b` ?",
  "c": [
   "Z = 0 : le `jnz` en 0x450a saute en 0x4518, `clr r15`, retour 0",
   "Z = 1 : le `jnz` en 0x450a ne saute pas et on passe à l'octet suivant",
   "Z = 0 : le `jnz` en 0x450a saute en 0x4502 et on recommence la boucle",
   "Z = 1 : le `jnz` en 0x450a saute en 0x4514, `mov #0x1, r15`, retour 1"
  ],
  "e": "Octets différents : le résultat de la soustraction n'est pas nul, donc Z = 0 et `jnz` saute. 0x450a + 0xe = 0x4518 : sortie en échec dès la première différence.",
  "code": "4500 <check_password>\n4500:  0e43            clr   r14\n4502:  0d4f            mov   r15, r13\n4504:  0d5e            add   r14, r13\n4506:  ee9d 1c24       cmp.b @r13, 0x241c(r14)\n450a:  0620            jnz   $+0xe <check_password+0x18>\n450c:  1e53            inc   r14\n450e:  3e90 0600       cmp   #0x6, r14\n4512:  f723            jnz   $-0x10 <check_password+0x2>\n4514:  1f43            mov   #0x1, r15\n4516:  3041            ret\n4518:  0f43            clr   r15\n451a:  3041            ret"
 },
 {
  "src": 74,
  "q": "À quelle adresse saute `jnz $+0xe` situé en 0x450a, et qu'y trouve-t-on ?",
  "c": [
   "0x4518 : `clr r15`, le retour en échec",
   "0x4514 : `mov #0x1, r15`, le retour en succès",
   "0x44fc : une adresse avant la fonction",
   "0x4502 : `mov r15, r13`, le début de la boucle"
  ],
  "e": "0x450a + 0xe = 0x4518. Attention à la retenue : a + e = 0x18, on pose 8 et on retient 1.",
  "code": "4500 <check_password>\n4500:  0e43            clr   r14\n4502:  0d4f            mov   r15, r13\n4504:  0d5e            add   r14, r13\n4506:  ee9d 1c24       cmp.b @r13, 0x241c(r14)\n450a:  0620            jnz   $+0xe <check_password+0x18>\n450c:  1e53            inc   r14\n450e:  3e90 0600       cmp   #0x6, r14\n4512:  f723            jnz   $-0x10 <check_password+0x2>\n4514:  1f43            mov   #0x1, r15\n4516:  3041            ret\n4518:  0f43            clr   r15\n451a:  3041            ret"
 },
 {
  "src": 75,
  "q": "À quelle adresse saute `jnz $-0x10` situé en 0x4512 ?",
  "c": [
   "0x4502",
   "0x4500",
   "0x4522",
   "0x4508"
  ],
  "e": "0x4512 - 0x10 = 0x4502 : on reboucle sur `mov r15, r13`, sans refaire le `clr r14` en 0x4500 (sinon l'indice repartirait à 0).",
  "code": "4500 <check_password>\n4500:  0e43            clr   r14\n4502:  0d4f            mov   r15, r13\n4504:  0d5e            add   r14, r13\n4506:  ee9d 1c24       cmp.b @r13, 0x241c(r14)\n450a:  0620            jnz   $+0xe <check_password+0x18>\n450c:  1e53            inc   r14\n450e:  3e90 0600       cmp   #0x6, r14\n4512:  f723            jnz   $-0x10 <check_password+0x2>\n4514:  1f43            mov   #0x1, r15\n4516:  3041            ret\n4518:  0f43            clr   r15\n451a:  3041            ret"
 },
 {
  "src": 12,
  "q": "Un check_password compare 6 octets de la saisie à la RAM à partir de 0x241c. Voici le dump de cette zone. Quel est le mot de passe ?",
  "c": [
   "Orion!",
   "rOoi!n",
   "Orio",
   "!noirO"
  ],
  "e": "0x241c est le septième groupe de la ligne 2410 (2410, 2412, ..., 241c). Les octets se lisent dans l'ordre du dump : 4f 72 69 6f 6e 21, soit O r i o n ! en ASCII. Les deux derniers sont au début de la ligne 2420.",
  "code": "2410: 0000 0000 0000 0000 0000 0000 4f72 696f\n2420: 6e21 0000 0000 0000 0000 0000 0000 0000"
 },
 {
  "src": 19,
  "q": "Quelle valeur a sp après `add #0xffce, sp` en 0x4440, sachant que sp valait 0x4400 ?",
  "c": [
   "0x43ce",
   "0x4432",
   "0x44ce",
   "0xffce"
  ],
  "e": "0xffce est un nombre négatif sur 16 bits : 0x10000 - 0xffce = 0x32, donc 0xffce = -0x32 (-50). 0x4400 - 0x32 = 0x43ce.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 81,
  "q": "Combien d'octets `add #0xffce, sp` réserve-t-il sur la pile ?",
  "c": [
   "50",
   "206",
   "32",
   "100"
  ],
  "e": "0x10000 - 0xffce = 0x32, et 0x32 = 3 x 16 + 2 = 50 en décimal. 206 serait 0xce lu sans tenir compte du signe, et 32 est 0x32 lu comme un nombre décimal.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 19,
  "q": "sp vaut 0x4400. Que vaut sp après `add #0xff38, sp` ?",
  "c": [
   "0x4338",
   "0x44c8",
   "0x4438",
   "0x43c8"
  ],
  "e": "0x10000 - 0xff38 = 0xc8, donc 0xff38 = -0xc8 (-200). 0x4400 - 0xc8 = 0x4338 : 200 octets réservés."
 },
 {
  "src": 81,
  "q": "sp vaut 0x4400. Une fonction commence par `add #0xfff0, sp`. Combien d'octets réserve-t-elle, et que vaut sp ensuite ?",
  "c": [
   "16 octets, sp = 0x43f0",
   "240 octets, sp = 0x4310",
   "10 octets, sp = 0x43f6",
   "16 octets, sp = 0x4410"
  ],
  "e": "0x10000 - 0xfff0 = 0x10, soit 16 en décimal. 0x4400 - 0x10 = 0x43f0. La pile croît vers les adresses basses : réserver, c'est soustraire."
 },
 {
  "src": 15,
  "q": "sp valait 0x4400 avant le `add` en 0x4440. Quelle est la valeur de r15 après `mov sp, r15` en 0x4452 ?",
  "c": [
   "0x43ce",
   "0x4452",
   "0x4400",
   "0x4432"
  ],
  "e": "Après le `add`, sp = 0x4400 - 0x32 = 0x43ce. Chaque `call` terminé par un `ret` remet sp à cette valeur. `mov sp, r15` copie donc 0x43ce dans r15.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 16,
  "q": "sp vaut 0x43ce. On exécute `mov sp, r15` en 0x4452 puis le `call` en 0x4454. Que valent sp et r15 à l'entrée de check_password ?",
  "c": [
   "sp = 0x43cc et r15 = 0x43ce",
   "sp = 0x43ce et r15 = 0x43cc",
   "sp = 0x43d0 et r15 = 0x43ce",
   "sp = 0x43cc et r15 = 0x43cc"
  ],
  "e": "`mov sp, r15` copie sp dans r15 sans changer sp : r15 = 0x43ce. Ensuite `call` empile l'adresse de retour : 0x43ce - 0x2 = 0x43cc.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 78,
  "q": "D'après ce main (sp vaut 0x4400 au départ), où get_password range-t-il la saisie, et quelle place est prévue ?",
  "c": [
   "À partir de 0x43ce (la valeur de sp), dans un tampon de 50 octets",
   "À partir de 0x4400 (le haut de la pile), dans un tampon de 50 octets",
   "À partir de 0x43ce (la valeur de sp), dans un tampon de 100 octets",
   "À partir de 0x451c (la chaîne affichée), dans un tampon de 30 octets"
  ],
  "e": "`mov sp, r15` en 0x444c passe l'adresse du tampon : 0x4400 - 0x32 = 0x43ce. Le `add #0xffce, sp` a réservé 0x32 = 50 octets.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 77,
  "q": "Que contient r15 après l'instruction en 0x4444 ?",
  "c": [
   "0x451c, l'adresse du premier caractère de la chaîne à afficher",
   "0x4444, l'adresse de l'instruction qui charge la chaîne",
   "0x45, le code du premier caractère « E » de la chaîne",
   "30, le nombre de caractères de la chaîne à afficher"
  ],
  "e": "`#0x451c` est une valeur immédiate : r15 reçoit l'adresse de la chaîne. C'est le premier argument de puts ; le désassembleur affiche le texte seulement pour aider à lire.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 17,
  "q": "check_password vient de renvoyer r15 = 1. Que donne `tst r15` en 0x4458 ?",
  "c": [
   "Z = 0 et r15 reste à 1",
   "Z = 1 et r15 reste à 1",
   "Z = 0 et r15 passe à 0",
   "Z = 1 et r15 passe à 0"
  ],
  "e": "`tst r15` compare r15 à 0 sans le modifier. Z = 1 seulement si r15 vaut 0 ; ici r15 = 1, donc Z = 0.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 18,
  "q": "Que fait `jz $+0x10 <main+0x2a>` en 0x445a ?",
  "c": [
   "Si r15 = 0 (mot de passe refusé), il saute en 0x446a vers « Invalid password; try again. »",
   "Si r15 = 0 (mot de passe refusé), il saute en 0x446a vers « Access Granted! »",
   "Si r15 est différent de 0 (accepté), il saute en 0x446a vers « Invalid password; try again. »",
   "Il saute toujours en 0x446a, quelle que soit la valeur renvoyée par check_password"
  ],
  "e": "`jz` saute si Z = 1, donc si le `tst` a trouvé r15 = 0. 0x445a + 0x10 = 0x446a, la branche de l'échec. Ici la logique est inversée par rapport au sujet (qui utilisait `jnz`).",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 80,
  "q": "check_password renvoie 1. Dans quel ordre ce main exécute-t-il la suite ?",
  "c": [
   "`jz` non pris, « Access Granted! », unlock_door, puis `jmp` vers 0x4472",
   "`jz` pris, « Invalid password; try again. », puis `clr r15` en 0x4472",
   "`jz` non pris, « Access Granted! », unlock_door, puis « Invalid password »",
   "`jz` pris, « Access Granted! », unlock_door, puis `jmp` vers 0x4472"
  ],
  "e": "r15 = 1, donc Z = 0 et `jz` ne saute pas : on continue en 0x445c. Après unlock_door, le `jmp` saute par-dessus la branche de l'échec : 0x4468 + 0xa = 0x4472.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 79,
  "q": "À quoi sert `jmp $+0xa` en 0x4468 ?",
  "c": [
   "À sauter dans tous les cas en 0x4472, par-dessus la branche « Invalid password »",
   "À sauter en 0x4472 seulement si r15 vaut 0, pour éviter unlock_door",
   "À revenir en 0x445e pour afficher une seconde fois « Access Granted! »",
   "À appeler la fonction située en 0x4472 puis à revenir en 0x446a"
  ],
  "e": "`jmp` est inconditionnel : il ne lit aucun drapeau. 0x4468 + 0xa = 0x4472. Sans lui, après le succès on afficherait aussi le message d'échec.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 20,
  "q": "Quelle adresse de retour le `call #0x450a <unlock_door>` situé en 0x4464 empile-t-il ?",
  "c": [
   "0x4468",
   "0x4464",
   "0x450a",
   "0x4466"
  ],
  "e": "L'adresse de retour est celle de l'instruction qui suit le `call`. Le `call #adr` occupe 4 octets : 0x4464 + 0x4 = 0x4468. 0x450a est l'adresse où l'on saute.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 20,
  "q": "sp vaut 0x43ce. On exécute `call #0x44e8` situé en 0x4454 (instruction de 4 octets). Quels octets trouve-t-on ensuite en mémoire à l'adresse 0x43cc ?",
  "c": [
   "58 44",
   "44 58",
   "e8 44",
   "54 44"
  ],
  "e": "`call` fait sp = 0x43ce - 0x2 = 0x43cc et y écrit l'adresse de retour 0x4454 + 0x4 = 0x4458. En petit-boutiste, l'octet de poids faible vient d'abord : 58 puis 44."
 },
 {
  "src": 1,
  "q": "sp vaut 0x43cc et la mémoire contient les octets 58 44 à cette adresse. Que valent pc et sp après un `ret` ?",
  "c": [
   "pc = 0x4458 et sp = 0x43ce",
   "pc = 0x5844 et sp = 0x43ce",
   "pc = 0x4458 et sp = 0x43ca",
   "pc = 0x43cc et sp = 0x43ce"
  ],
  "e": "`ret` dépile l'adresse de retour dans pc : les octets 58 44 forment le mot 0x4458 (petit-boutiste). Puis sp remonte : 0x43cc + 0x2 = 0x43ce."
 },
 {
  "src": 21,
  "q": "Comment fonctionne ce check_password ?",
  "c": [
   "Il compare la saisie, mot de 16 bits par mot, à 3 constantes écrites en dur dans le code (6 octets)",
   "Il compare la saisie, octet par octet, à un mot de passe de 6 octets stocké en RAM à 0x614d",
   "Il compte les caractères de la saisie et accepte toute saisie qui en contient exactement 6",
   "Il compare la saisie, mot de 16 bits par mot, à 4 constantes écrites en dur dans le code (8 octets)"
  ],
  "e": "Trois `cmp #constante, décalage(r15)` aux décalages 0, 2 et 4 : 3 mots, soit 6 octets. Faille : le mot de passe est lisible dans le code.",
  "code": "4540 <check_password>\n4540:  bf90 4d61 0000  cmp   #0x614d, 0x0(r15)\n4546:  0920            jnz   $+0x14 <check_password+0x1a>\n4548:  bf90 7273 0200  cmp   #0x7372, 0x2(r15)\n454e:  0520            jnz   $+0xc <check_password+0x1a>\n4550:  1e43            mov   #0x1, r14\n4552:  bf90 3432 0400  cmp   #0x3234, 0x4(r15)\n4558:  0124            jz    $+0x4 <check_password+0x1c>\n455a:  0e43            clr   r14\n455c:  0f4e            mov   r14, r15\n455e:  3041            ret"
 },
 {
  "src": 85,
  "q": "Combien d'octets de la saisie ce check_password vérifie-t-il ?",
  "c": [
   "6 (trois mots de 16 bits)",
   "3 (un octet par `cmp`)",
   "8 (quatre mots de 16 bits)",
   "4 (décalage maximal 0x4)"
  ],
  "e": "Il y a trois `cmp` sur des mots de 16 bits, aux décalages 0, 2 et 4. Le dernier mot couvre les octets 4 et 5 : 6 octets en tout.",
  "code": "4540 <check_password>\n4540:  bf90 4d61 0000  cmp   #0x614d, 0x0(r15)\n4546:  0920            jnz   $+0x14 <check_password+0x1a>\n4548:  bf90 7273 0200  cmp   #0x7372, 0x2(r15)\n454e:  0520            jnz   $+0xc <check_password+0x1a>\n4550:  1e43            mov   #0x1, r14\n4552:  bf90 3432 0400  cmp   #0x3234, 0x4(r15)\n4558:  0124            jz    $+0x4 <check_password+0x1c>\n455a:  0e43            clr   r14\n455c:  0f4e            mov   r14, r15\n455e:  3041            ret"
 },
 {
  "src": 23,
  "q": "Le premier test est `cmp #0x614d, 0x0(r15)`. Quels octets faut-il saisir en premier (petit-boutiste) ?",
  "c": [
   "4d puis 61",
   "61 puis 4d",
   "d4 puis 16",
   "16 puis d4"
  ],
  "e": "En petit-boutiste, l'octet de poids faible (4d) est stocké en premier. On échange les octets, jamais les chiffres à l'intérieur d'un octet.",
  "code": "4540 <check_password>\n4540:  bf90 4d61 0000  cmp   #0x614d, 0x0(r15)\n4546:  0920            jnz   $+0x14 <check_password+0x1a>\n4548:  bf90 7273 0200  cmp   #0x7372, 0x2(r15)\n454e:  0520            jnz   $+0xc <check_password+0x1a>\n4550:  1e43            mov   #0x1, r14\n4552:  bf90 3432 0400  cmp   #0x3234, 0x4(r15)\n4558:  0124            jz    $+0x4 <check_password+0x1c>\n455a:  0e43            clr   r14\n455c:  0f4e            mov   r14, r15\n455e:  3041            ret"
 },
 {
  "src": 84,
  "q": "Le dernier test est `cmp #0x3234, 0x4(r15)`. Quels sont les deux derniers caractères à saisir (ASCII : 0x32 = « 2 », 0x34 = « 4 ») ?",
  "c": [
   "« 4 » puis « 2 » (octets 34 puis 32)",
   "« 2 » puis « 4 » (octets 32 puis 34)",
   "« 3 » puis « 2 » (octets 33 puis 32)",
   "« 4 » puis « 3 » (octets 34 puis 33)"
  ],
  "e": "Petit-boutiste : l'octet de poids faible d'abord. Le mot 0x3234 est rangé 34 puis 32, donc on tape « 4 » puis « 2 ».",
  "code": "4540 <check_password>\n4540:  bf90 4d61 0000  cmp   #0x614d, 0x0(r15)\n4546:  0920            jnz   $+0x14 <check_password+0x1a>\n4548:  bf90 7273 0200  cmp   #0x7372, 0x2(r15)\n454e:  0520            jnz   $+0xc <check_password+0x1a>\n4550:  1e43            mov   #0x1, r14\n4552:  bf90 3432 0400  cmp   #0x3234, 0x4(r15)\n4558:  0124            jz    $+0x4 <check_password+0x1c>\n455a:  0e43            clr   r14\n455c:  0f4e            mov   r14, r15\n455e:  3041            ret"
 },
 {
  "src": 23,
  "q": "Quel mot de passe complet ce check_password attend-il ? (ASCII : 4d = M, 61 = a, 72 = r, 73 = s, 34 = 4, 32 = 2)",
  "c": [
   "Mars42",
   "aMsr24",
   "Mars24",
   "24srMa"
  ],
  "e": "Chaque constante se saisit octet de poids faible d'abord : 0x614d donne 4d 61 (Ma), 0x7372 donne 72 73 (rs), 0x3234 donne 34 32 (42). En hexadécimal : 4d61 7273 3432.",
  "code": "4540 <check_password>\n4540:  bf90 4d61 0000  cmp   #0x614d, 0x0(r15)\n4546:  0920            jnz   $+0x14 <check_password+0x1a>\n4548:  bf90 7273 0200  cmp   #0x7372, 0x2(r15)\n454e:  0520            jnz   $+0xc <check_password+0x1a>\n4550:  1e43            mov   #0x1, r14\n4552:  bf90 3432 0400  cmp   #0x3234, 0x4(r15)\n4558:  0124            jz    $+0x4 <check_password+0x1c>\n455a:  0e43            clr   r14\n455c:  0f4e            mov   r14, r15\n455e:  3041            ret"
 },
 {
  "src": 84,
  "q": "Un test s'écrit `cmp #0x7a21, 0x2(r15)`. Quels octets doit contenir la saisie aux positions 2 et 3 (la première position est 0) ?",
  "c": [
   "21 en position 2, puis 7a en position 3",
   "7a en position 2, puis 21 en position 3",
   "12 en position 2, puis a7 en position 3",
   "21 en position 0, puis 7a en position 1"
  ],
  "e": "`0x2(r15)` désigne le mot situé 2 octets après le début de la saisie. Petit-boutiste : l'octet de poids faible 21 est à l'adresse la plus basse (position 2), puis 7a."
 },
 {
  "src": 82,
  "q": "r15 vaut 0x43ce. Quelle adresse mémoire désigne `0x4(r15)` dans le test en 0x4552 ?",
  "c": [
   "0x43d2, soit les 5e et 6e octets de la saisie",
   "0x43ca, soit 4 octets avant le début de la saisie",
   "0x43d0, soit les 3e et 4e octets de la saisie",
   "0x0004, soit une adresse fixe en bas de la mémoire"
  ],
  "e": "Mode indexé : adresse = décalage + contenu du registre. 0x43ce + 0x4 = 0x43d2. Les octets 0 à 3 sont avant, donc ce mot couvre les 5e et 6e octets.",
  "code": "4540 <check_password>\n4540:  bf90 4d61 0000  cmp   #0x614d, 0x0(r15)\n4546:  0920            jnz   $+0x14 <check_password+0x1a>\n4548:  bf90 7273 0200  cmp   #0x7372, 0x2(r15)\n454e:  0520            jnz   $+0xc <check_password+0x1a>\n4550:  1e43            mov   #0x1, r14\n4552:  bf90 3432 0400  cmp   #0x3234, 0x4(r15)\n4558:  0124            jz    $+0x4 <check_password+0x1c>\n455a:  0e43            clr   r14\n455c:  0f4e            mov   r14, r15\n455e:  3041            ret"
 },
 {
  "src": 24,
  "q": "À quelle adresse saute `jnz $+0x14` situé en 0x4546 ?",
  "c": [
   "0x455a",
   "0x4532",
   "0x4554",
   "0x455c"
  ],
  "e": "0x4546 + 0x14 = 0x455a : le `clr r14` de l'échec. 0x4532 serait une soustraction, et 0x4554 l'ajout de 14 en décimal (0xe).",
  "code": "4540 <check_password>\n4540:  bf90 4d61 0000  cmp   #0x614d, 0x0(r15)\n4546:  0920            jnz   $+0x14 <check_password+0x1a>\n4548:  bf90 7273 0200  cmp   #0x7372, 0x2(r15)\n454e:  0520            jnz   $+0xc <check_password+0x1a>\n4550:  1e43            mov   #0x1, r14\n4552:  bf90 3432 0400  cmp   #0x3234, 0x4(r15)\n4558:  0124            jz    $+0x4 <check_password+0x1c>\n455a:  0e43            clr   r14\n455c:  0f4e            mov   r14, r15\n455e:  3041            ret"
 },
 {
  "src": 22,
  "q": "Les deux premiers mots sont bons mais le `jz` en 0x4558 n'est pas pris. Quelle valeur la fonction renvoie-t-elle dans r15 ?",
  "c": [
   "0",
   "1",
   "0x3234",
   "0x455a"
  ],
  "e": "`jz` non pris veut dire que le troisième mot diffère. On exécute alors `clr r14` en 0x455a, puis `mov r14, r15` : r15 = 0, refusé. Le `mov #0x1, r14` d'avant est annulé.",
  "code": "4540 <check_password>\n4540:  bf90 4d61 0000  cmp   #0x614d, 0x0(r15)\n4546:  0920            jnz   $+0x14 <check_password+0x1a>\n4548:  bf90 7273 0200  cmp   #0x7372, 0x2(r15)\n454e:  0520            jnz   $+0xc <check_password+0x1a>\n4550:  1e43            mov   #0x1, r14\n4552:  bf90 3432 0400  cmp   #0x3234, 0x4(r15)\n4558:  0124            jz    $+0x4 <check_password+0x1c>\n455a:  0e43            clr   r14\n455c:  0f4e            mov   r14, r15\n455e:  3041            ret"
 },
 {
  "src": 22,
  "q": "Le `jz $+0x4` en 0x4558 est pris. Où saute-t-on et que renvoie la fonction ?",
  "c": [
   "En 0x455c : on évite `clr r14`, donc r15 = 1",
   "En 0x455a : on exécute `clr r14`, donc r15 = 0",
   "En 0x455c : on évite `clr r14`, donc r15 = 0",
   "En 0x4554 : on refait le `cmp`, donc r15 = 1"
  ],
  "e": "0x4558 + 0x4 = 0x455c, soit `mov r14, r15`. r14 vaut encore 1 (posé en 0x4550), donc la fonction renvoie 1 : accepté.",
  "code": "4540 <check_password>\n4540:  bf90 4d61 0000  cmp   #0x614d, 0x0(r15)\n4546:  0920            jnz   $+0x14 <check_password+0x1a>\n4548:  bf90 7273 0200  cmp   #0x7372, 0x2(r15)\n454e:  0520            jnz   $+0xc <check_password+0x1a>\n4550:  1e43            mov   #0x1, r14\n4552:  bf90 3432 0400  cmp   #0x3234, 0x4(r15)\n4558:  0124            jz    $+0x4 <check_password+0x1c>\n455a:  0e43            clr   r14\n455c:  0f4e            mov   r14, r15\n455e:  3041            ret"
 },
 {
  "src": 83,
  "q": "Le premier mot saisi est faux. L'instruction `mov #0x1, r14` en 0x4550 est-elle exécutée ?",
  "c": [
   "Non : le `jnz` en 0x4546 saute directement en 0x455a, sur `clr r14`",
   "Oui : elle s'exécute toujours, puis `clr r14` remet r14 à 0",
   "Non : le `jnz` en 0x4546 saute directement en 0x455e, sur `ret`",
   "Oui : elle s'exécute, et la fonction renvoie donc 1"
  ],
  "e": "Premier `cmp` différent : Z = 0, donc `jnz` saute. 0x4546 + 0x14 = 0x455a. Tout ce qui est entre 0x4548 et 0x4558 est sauté ; r14 est mis à 0 puis copié dans r15.",
  "code": "4540 <check_password>\n4540:  bf90 4d61 0000  cmp   #0x614d, 0x0(r15)\n4546:  0920            jnz   $+0x14 <check_password+0x1a>\n4548:  bf90 7273 0200  cmp   #0x7372, 0x2(r15)\n454e:  0520            jnz   $+0xc <check_password+0x1a>\n4550:  1e43            mov   #0x1, r14\n4552:  bf90 3432 0400  cmp   #0x3234, 0x4(r15)\n4558:  0124            jz    $+0x4 <check_password+0x1c>\n455a:  0e43            clr   r14\n455c:  0f4e            mov   r14, r15\n455e:  3041            ret"
 },
 {
  "src": 8,
  "q": "Quels indices de cette capture montrent qu'il s'agit d'un MSP430, processeur 16 bits ?",
  "c": [
   "Les registres pc, sp, sr, cg et r04 à r15, tous sur 4 chiffres hexadécimaux",
   "Les registres eax, ebx, ecx et edx, tous sur 8 chiffres hexadécimaux",
   "Les registres pc, sp, sr, cg et r04 à r15, tous sur 8 chiffres hexadécimaux",
   "Les registres r0 à r31 et un pc séparé, tous sur 4 chiffres hexadécimaux"
  ],
  "e": "4 chiffres hexadécimaux = 16 bits. Les noms pc, sp, sr, cg puis r4 à r15 (16 registres en tout) sont ceux du MSP430 de Texas Instruments.",
  "code": "pc  4458  sp  43ce  sr  0003  cg  0000\nr04 0000  r05 5a08  r06 0000  r07 0000\nr08 0000  r09 0000  r10 0000  r11 0000\nr12 0000  r13 0000  r14 0001  r15 0001"
 },
 {
  "src": 9,
  "q": "Quelle est la valeur contenue dans le registre SP ?",
  "c": [
   "0x43ce",
   "0x4458",
   "0x0003",
   "0x4400"
  ],
  "e": "On lit la case qui suit « sp » : 43ce. 0x4458 est pc et 0x0003 est sr.",
  "code": "pc  4458  sp  43ce  sr  0003  cg  0000\nr04 0000  r05 5a08  r06 0000  r07 0000\nr08 0000  r09 0000  r10 0000  r11 0000\nr12 0000  r13 0000  r14 0001  r15 0001"
 },
 {
  "src": 86,
  "q": "Les registres indiquent pc = 0x4458 et r15 = 0x0001. Avec ce main, quelle est la prochaine instruction exécutée ?",
  "c": [
   "`tst r15` : main teste la valeur renvoyée par check_password",
   "`call #0x44e8` : main appelle la fonction check_password",
   "`jz $+0x10` : main saute vers le message d'échec",
   "`mov sp, r15` : main prépare l'argument de check_password"
  ],
  "e": "pc contient l'adresse de la prochaine instruction : on cherche la ligne 4458 du listing, c'est `tst r15`. Comme r15 = 1, le `jz` suivant ne sautera pas.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 10,
  "q": "Quelle est la valeur en mémoire à l'adresse 0x4442 ?",
  "c": [
   "Les octets ce ff, soit le mot 0xffce",
   "Les octets ce ff, soit le mot 0xceff",
   "Les octets 31 50, soit le mot 0x5031",
   "Les octets 3f 40, soit le mot 0x403f"
  ],
  "e": "Ligne 4440 : les groupes sont en 4440, 4442, 4444... Le deuxième groupe est `ceff`. En petit-boutiste, les octets ce ff forment le mot 0xffce (l'opérande d'un `add #0xffce, sp`).",
  "code": "4440: 3150 ceff 3f40 1c45 b012 a845 0f41 b012\n4450: d444 0f41 b012 e844 0f93 0724 3f40 5845"
 },
 {
  "src": 11,
  "q": "Quelle est la valeur en mémoire à l'adresse 0x4456 ?",
  "c": [
   "Les octets e8 44, soit le mot 0x44e8",
   "Les octets e8 44, soit le mot 0xe844",
   "Les octets b0 12, soit le mot 0x12b0",
   "Les octets 0f 93, soit le mot 0x930f"
  ],
  "e": "Ligne 4450 : 4450, 4452, 4454, 4456. Le quatrième groupe est `e844`, soit le mot 0x44e8 en petit-boutiste : l'adresse appelée par le `call` situé en 0x4454.",
  "code": "4440: 3150 ceff 3f40 1c45 b012 a845 0f41 b012\n4450: d444 0f41 b012 e844 0f93 0724 3f40 5845"
 },
 {
  "src": 10,
  "q": "Dans ce dump, à quelle adresse se trouve le groupe `0724` ?",
  "c": [
   "0x445a",
   "0x4455",
   "0x445c",
   "0x4456"
  ],
  "e": "Chaque groupe fait 2 octets. `0724` est le sixième groupe de la ligne 4450 : 4450, 4452, 4454, 4456, 4458, 445a. 0x4450 + 0xa = 0x445a.",
  "code": "4440: 3150 ceff 3f40 1c45 b012 a845 0f41 b012\n4450: d444 0f41 b012 e844 0f93 0724 3f40 5845"
 },
 {
  "src": 87,
  "q": "sp vaut 0x43ce. Quel mot la mémoire contient-elle à cette adresse ?",
  "c": [
   "Les octets 4d 61, soit le mot 0x614d",
   "Les octets 4d 61, soit le mot 0x4d61",
   "Les octets 58 44, soit le mot 0x4458",
   "Les octets 72 73, soit le mot 0x7372"
  ],
  "e": "Ligne 43c0 : 43c0, 43c2, ..., 43cc, 43ce. 0x43ce est le huitième et dernier groupe : `4d61`. En petit-boutiste, cela donne le mot 0x614d.",
  "code": "43c0: 0000 0000 0000 0000 0000 0000 5844 4d61   <- sp\n43d0: 7273 3432 0000 0000 0000 0000 0000 0000"
 },
 {
  "src": 87,
  "q": "sp vaut 0x43ce. Juste en dessous, à l'adresse 0x43cc, on lit le groupe `5844`. À quoi correspond ce mot ?",
  "c": [
   "Au mot 0x4458 : une adresse de retour laissée par un `call` déjà terminé",
   "Au mot 0x5844 : une adresse de retour laissée par un `call` déjà terminé",
   "Au mot 0x4458 : les deux premiers caractères du mot de passe saisi",
   "Au mot 0x5844 : la valeur actuelle du pointeur de pile sp"
  ],
  "e": "Les octets 58 44 forment le mot 0x4458 en petit-boutiste. Un `call` fait avec sp = 0x43ce écrit son adresse de retour en 0x43ce - 0x2 = 0x43cc ; après le `ret`, la valeur reste en mémoire.",
  "code": "43c0: 0000 0000 0000 0000 0000 0000 5844 4d61   <- sp\n43d0: 7273 3432 0000 0000 0000 0000 0000 0000"
 },
 {
  "src": 25,
  "q": "Laquelle de ces tâches justifie le mieux d'écrire du code en assembleur ?",
  "c": [
   "Une routine d'interruption qui écrit dans un registre matériel en temps maîtrisé",
   "Une application de gestion qui doit tourner sur plusieurs processeurs différents",
   "Un gros programme que plusieurs équipes doivent relire et maintenir facilement",
   "Un site web qui affiche des pages dynamiques à partir d'une base de données"
  ],
  "e": "L'assembleur donne un accès direct au matériel (registres, ports, interruptions), un code compact et un temps d'exécution maîtrisé. Il n'est ni portable ni facile à maintenir."
 },
 {
  "src": 26,
  "q": "Tu dois analyser un programme suspect dont tu n'as pas le code source. Pourquoi faut-il savoir lire l'assembleur ?",
  "c": [
   "Le désassembleur ne redonne que les instructions machine : c'est la seule forme lisible du programme",
   "Le code source se retrouve toujours intact dans le binaire, mais il est écrit en assembleur",
   "Les programmes malveillants sont toujours écrits à la main, directement en assembleur",
   "L'assembleur est le même sur tous les processeurs, donc une seule lecture suffit"
  ],
  "e": "Sans code source, on n'a que le binaire. La rétro-ingénierie, l'analyse de logiciels malveillants et la recherche de failles passent donc par la lecture du code désassemblé."
 },
 {
  "src": 27,
  "q": "Ce main réserve un tampon de 50 octets à partir de 0x43ce. get_password accepte une saisie de 80 octets. Que risque-t-il de se passer ?",
  "c": [
   "La saisie déborde vers les adresses hautes et peut écraser une adresse de retour sur la pile",
   "La saisie déborde vers les adresses basses et écrase le code de la fonction main",
   "La saisie est coupée à 50 octets par le processeur, qui protège le tampon",
   "Le registre sp revient à 0x4400 et le programme redémarre proprement"
  ],
  "e": "C'est un dépassement de tampon (buffer overflow) : les octets en trop écrasent la mémoire voisine. La saisie s'écrit vers les adresses hautes, là où se trouvent les adresses de retour, ce qui permet de détourner l'exécution.",
  "code": "4440 <main>\n4440:  3150 ceff       add   #0xffce, sp\n4444:  3f40 1c45       mov   #0x451c \"Enter the password to continue\", r15\n4448:  b012 a845       call  #0x45a8 <puts>\n444c:  0f41            mov   sp, r15\n444e:  b012 d444       call  #0x44d4 <get_password>\n4452:  0f41            mov   sp, r15\n4454:  b012 e844       call  #0x44e8 <check_password>\n4458:  0f93            tst   r15\n445a:  0724            jz    $+0x10 <main+0x2a>\n445c:  3f40 5845       mov   #0x4558 \"Access Granted!\", r15\n4460:  b012 a845       call  #0x45a8 <puts>\n4464:  b012 0a45       call  #0x450a <unlock_door>\n4468:  043c            jmp   $+0xa <main+0x32>\n446a:  3f40 6845       mov   #0x4568 \"Invalid password; try again.\", r15\n446e:  b012 a845       call  #0x45a8 <puts>\n4472:  0f43            clr   r15"
 },
 {
  "src": 27,
  "q": "Un tampon de 50 octets (0x32) commence à l'adresse 0x43ce. Quelle est la première adresse située juste après le tampon ?",
  "c": [
   "0x4400",
   "0x441e",
   "0x439c",
   "0x43fe"
  ],
  "e": "0x43ce + 0x32 = 0x4400. Le tampon occupe 0x43ce à 0x43ff ; tout octet écrit à partir de 0x4400 est un débordement. 0x441e serait l'ajout de 0x50, et 0x439c une soustraction."
 }
];
