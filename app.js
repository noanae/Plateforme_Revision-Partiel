(function () {
  "use strict";
  var D = window.DATA, SUBJ = ["algo", "k8s", "asm"];
  var COLOR = { algo: "var(--algo)", k8s: "var(--k8s)", asm: "var(--asm)", mix: "var(--text)" };
  var NOM = { algo: "Algorithmie", k8s: "Kubernetes", asm: "Assembleur", mix: "Les trois matières" };
  var QMAP = {}, TOTAL = 0;
  SUBJ.forEach(function (s) {
    D[s].qcm.forEach(function (q, i) { q.id = s + "-" + i; q.s = s; QMAP[q.id] = q; if (!q.hors && !q.sup) TOTAL++; });
  });

  /* ---------- petit outillage ---------- */
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem("rev." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("rev." + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  };
  function $(s) { return document.querySelector(s); }
  function add(e, kids) {
    kids.forEach(function (k) {
      if (k == null || k === false) return;
      if (Array.isArray(k)) return add(e, k);
      e.appendChild(k.nodeType ? k : document.createTextNode(String(k)));
    });
  }
  function h(tag, props) {
    var e = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v; // uniquement pour le contenu des cours, écrit dans les fichiers de données
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    });
    add(e, Array.prototype.slice.call(arguments, 2));
    return e;
  }
  function mountMain() { var m = $("#main"); m.replaceChildren(); add(m, Array.prototype.slice.call(arguments)); }
  function fmt(t) { return String(t).split("`").map(function (p, i) { return i % 2 ? h("code", null, p) : p; }); }
  function nf(n) { return Number(n).toLocaleString("fr-FR"); }
  function shuffle(a, rnd) { a = a.slice(); rnd = rnd || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function btn(label, fn, cls, dis) { return h("button", { class: "btn" + (cls ? " " + cls : ""), type: "button", disabled: !!dis, onclick: fn }, label); }
  function clean(n) { return String(n == null ? "" : n).replace(/\s+/g, " ").trim().slice(0, 20); }

  /* ---------- état ---------- */
  var S = {
    view: "accueil", subj: "algo", chap: 0,
    name: LS.get("name", ""), dev: LS.get("dev", null),
    okq: LS.get("okq", {}), okw: LS.get("okw", {}), miss: LS.get("miss", {}), best: LS.get("best", {}),
    live: LS.get("live", { pts: 0, w: 0, g: 0 }), liveDone: LS.get("liveDone", {}),
    room: LS.get("room", ""), mk: { subj: "mix", scope: "suj", n: 10, fmt: "qcm", ch: -1 }
  };
  if (!S.dev) { S.dev = Math.random().toString(36).slice(2, 10); LS.set("dev", S.dev); }
  function save() { LS.set("okq", S.okq); LS.set("okw", S.okw); LS.set("miss", S.miss); LS.set("best", S.best); LS.set("live", S.live); LS.set("liveDone", S.liveDone); pubStats(); }
  function masteryW() { return Object.keys(S.okw).filter(function (k) { return QMAP[k] && !QMAP[k].hors && !QMAP[k].sup; }).length; }
  function mastery() { return Object.keys(S.okq).filter(function (k) { return QMAP[k] && !QMAP[k].hors && !QMAP[k].sup; }).length; }

  /* ---------- contenu : chapitres et questions ---------- */
  function chapters(s) {
    var d = D[s];
    var list = [{ h: "L'essentiel : les 20 % à connaître à tout prix", html: d.essentiel + "<h3>" + d.intro.h + "</h3>" + d.intro.html, ch: -1 }];
    d.cours.forEach(function (c, i) { list.push({ h: c.h, html: c.html, ch: i }); });
    list.push({ h: "Annales corrigées : les réponses à écrire", ann: true, ch: -2 });
    return list;
  }
  function pool(s, scope) {
    var qs = s === "mix" ? [].concat(D.algo.qcm, D.k8s.qcm, D.asm.qcm) : D[s].qcm.slice();
    qs = qs.filter(function (q) { return !q.hors && (scope === "sup" ? q.sup : !q.sup); });
    if (scope === "ess") qs = qs.filter(function (q) { return q.ds; });
    else if (scope === "suj") qs = qs.filter(function (q) { return !q.vr && !q.base && q.dsn == null; });
    else if (scope === "err") qs = qs.filter(function (q) { return S.miss[q.id]; });
    else if (typeof scope === "number") qs = qs.filter(function (q) { return q.ch === scope; });
    return qs;
  }
  function okwCount(qs) { return qs.filter(function (q) { return S.okw[q.id]; }).length; }
  function okCount(qs) { return qs.filter(function (q) { return S.okq[q.id]; }).length; }
  function xpl(q) { var a = window.XPL && window.XPL[q.s], t = a && a[Number(q.id.split("-")[1])]; return t ? h("p", { class: "xpl" }, h("b", null, "Pour comprendre : "), fmt(t)) : null; }
  function origine(q) { return q.def ? " · définition de la fiche rapide" : q.base ? " · les bases pour lire un listing" : q.vr ? " · nouvel exercice, même base que les sujets" : q.dsn ? " · même base que la question " + q.dsn + " du DS" : q.dsn === 0 ? " · support du prof, lié au DS" : q.ds ? " · tombé dans les sujets" : q.s === "algo" ? " · support du prof" : " · lecture des listings des sujets"; }
  /* questions d'une partie en direct : un thème précis, ou la matière selon le choix essentiel / tout */
  function livePool(o, ch) { var c = ch == null ? o.ch : ch, qs = pool(o.subj, o.scope === "ess" || o.scope === "suj" ? o.scope : "tout"); return c >= 0 && o.subj !== "mix" ? qs.filter(function (q) { return q.ch === c; }) : qs; }
  var SCOPE = { suj: "les questions des sujets seulement", ess: "sujets et nouveaux exercices", tout: "tout" };
  function liveLabel(o) { var c = o.ch >= 0 && D[o.subj] ? D[o.subj].cours[o.ch] : null; return NOM[o.subj] + " · " + (c ? "thème : " + c.h + " · " : "") + (SCOPE[o.scope] || SCOPE.tout); }
  function chapName(q) { var c = D[q.s].cours[q.ch]; return c ? c.h : ""; }

  /* ---------- réseau : parties en direct et classement (courtier MQTT public) ---------- */
  var BROKERS = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
  var LIB2 = "https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js";
  var SITE = "https://noanae.github.io/Plateforme_Revision-Partiel/";
  var ROOT = "sdr-esgi-7f3k";
  var NET = { c: null, cs: [], state: "wait", why: "", players: {}, rs: null, mine: null, joinAt: 0, lastJoin: 0, closed: false, t0: 0 };
  var dec = new TextDecoder();
  /* On se connecte à tous les serveurs à la fois : deux joueurs se voient dès qu'ils en ont un en commun. */
  function netStart() {
    NET.t0 = Date.now(); NET.state = "wait"; NET.why = "";
    if (window.mqtt && window.mqtt.connect) return BROKERS.forEach(function (u) { conn(u); });
    var sc = document.createElement("script"); sc.src = LIB2;
    sc.onload = function () { if (window.mqtt && window.mqtt.connect) BROKERS.forEach(function (u) { conn(u); }); else netOff("lib"); };
    sc.onerror = function () { netOff("lib"); };
    document.head.appendChild(sc);
  }
  function netOff(why) { NET.state = "off"; NET.why = why; softRender(); refreshLb(); }
  function netSync() {
    NET.c = NET.cs[0] || null;
    if (NET.c) { NET.state = "on"; NET.why = ""; }
    else if (Date.now() - NET.t0 > 9000) { NET.state = "off"; NET.why = "net"; }
    else NET.state = "wait";
    var sig = NET.state + NET.cs.length; if (sig === NET.sig) return; NET.sig = sig;
    softRender(); refreshLb();
  }
  function conn(url) {
    var c, dead = false, was = false;
    function fail() {
      if (dead) return; dead = true;
      try { c.end(true); } catch (e) { /* déjà fermé */ }
      var k = NET.cs.indexOf(c); if (k >= 0) NET.cs.splice(k, 1);
      netSync();
      setTimeout(function () { conn(url); }, was ? 2500 : 8000);
    }
    try { c = window.mqtt.connect(url, { clientId: "sdr_" + S.dev + "_" + Math.random().toString(36).slice(2, 7), clean: true, connectTimeout: 8000, reconnectPeriod: 0, keepalive: 30 }); }
    catch (e) { setTimeout(netSync, 9500); return; }
    c.on("connect", function () {
      if (dead) return;
      was = true; NET.cs.push(c); netSync();
      c.subscribe(ROOT + "/joueurs/+");
      if (S.room) { c.subscribe(topic("etat")); if (isHost()) { c.subscribe(topic("in")); pubRoom(); } else { NET.lastJoin = 0; sendJoin(); } }
      pubStats();
    });
    c.on("message", onMsg);
    c.on("error", fail); c.on("close", fail); c.on("offline", fail);
    setTimeout(netSync, 9500);
  }
  function sub(t) { NET.cs.forEach(function (c) { try { c.subscribe(t); } catch (e) { /* rien */ } }); }
  function offMsg() {
    var onClaude = /claude/i.test(location.hostname);
    return [
      h("p", null, h("b", null, onClaude ? "Cette page (claude.ai) bloque le jeu en direct." : "Ton navigateur n'arrive pas à joindre le serveur de jeu.")),
      onClaude ? h("p", null, "Ouvre plutôt le site public : ", h("a", { href: SITE, target: "_blank", rel: "noopener" }, SITE))
        : h("p", { class: "muted" }, NET.why === "lib" ? "Le module de connexion n'a pas pu se charger. " : "", "À essayer, dans l'ordre : recharger la page (Ctrl + F5) ; couper le bloqueur de pub ou le VPN pour ce site ; ouvrir le site dans un autre navigateur (Chrome ou Edge) ; passer par le partage de connexion du téléphone."),
      h("div", { class: "row" }, btn("Réessayer", function () { location.reload(); }, "primary"))
    ];
  }
  function topic(x) { return ROOT + "/salon/" + S.room + "/" + x; }
  function send(t, obj, retain) { var msg = obj == null ? "" : JSON.stringify(obj); NET.cs.forEach(function (c) { try { c.publish(t, msg, { qos: 1, retain: !!retain }); } catch (e) { /* hors ligne */ } }); }
  var statT = null;
  function pubStats() {
    clearTimeout(statT);
    statT = setTimeout(function () { if (NET.c && S.name) send(ROOT + "/joueurs/" + S.dev, { n: S.name, m: mastery(), mw: masteryW(), pts: S.live.pts, w: S.live.w, g: S.live.g, t: Date.now() }, true); refreshLb(); }, 1200);
  }
  function onMsg(t, payload) {
    var txt = "", m = null;
    try { txt = dec.decode(payload); m = txt ? JSON.parse(txt) : null; } catch (e) { return; }
    var p = t.split("/");
    if (p[1] === "joueurs" && p[2]) {
      if (m && typeof m === "object" && clean(m.n)) NET.players[p[2]] = { n: clean(m.n), m: Math.max(0, Math.min(TOTAL, m.m | 0)), mw: Math.max(0, Math.min(TOTAL, m.mw | 0)), pts: Math.max(0, m.pts | 0), w: Math.max(0, m.w | 0) };
      return refreshLb();
    }
    if (p[1] !== "salon" || p[2] !== S.room) return;
    if (p[3] === "etat") {
      if (!m) { if (NET.rs && !isHost()) { NET.rs = null; NET.closed = true; softRender(); } return; }
      var rs = checkRoom(m); if (!rs) return;
      if (NET.rs && rs.host === NET.rs.host && rs.seq <= NET.rs.seq) return; // écho, ou même état reçu par un second serveur
      var wasHost = isHost();
      NET.rs = rs; NET.closed = false;
      if (isHost() && !wasHost) sub(topic("in"));
      if (!isHost() && !rs.pl[S.dev]) sendJoin();
      liveEnd(); softRender();
    } else if (p[3] === "in" && isHost() && m) hostIn(m);
  }
  function checkRoom(m) {
    try {
      if (m.v !== 1 || ["lobby", "q", "reveal", "fin"].indexOf(m.phase) < 0 || !Array.isArray(m.ids) || m.ids.length > 400) return null;
      var pl = {}; Object.keys(m.pl || {}).slice(0, 40).forEach(function (k) { var x = m.pl[k]; pl[k] = { n: clean(x.n) || "?", s: x.s | 0, a: x.a == null ? null : x.a | 0, x: String(x.x == null ? "" : x.x).slice(0, 300) }; });
      for (var i = 0; i < m.ids.length; i++) {
        var q = QMAP[m.ids[i]], o = m.ord[i];
        if (!q || !Array.isArray(o) || o.slice().sort().join() !== q.c.map(function (_, k) { return k; }).join()) return null;
      }
      return { v: 1, host: String(m.host), hn: clean(m.hn), opt: { subj: NOM[m.opt.subj] ? m.opt.subj : "mix", scope: m.opt.scope === "ess" || m.opt.scope === "suj" ? m.opt.scope : "tout", n: m.opt.n | 0, fmt: m.opt.fmt === "ecrit" ? "ecrit" : "qcm", ch: m.opt.ch >= 0 && m.opt.ch < 30 ? m.opt.ch | 0 : -1 }, ids: m.ids, ord: m.ord, qi: m.qi | 0, phase: m.phase, pl: pl, t: Number(m.t) || 0, seq: m.seq | 0 };
    } catch (e) { return null; }
  }
  function isHost() { return !!(NET.rs && NET.rs.host === S.dev); }
  function pubRoom() { var r = NET.rs; if (!r) return; r.seq++; send(topic("etat"), r, true); liveEnd(); softRender(); }
  function sendJoin() { if (Date.now() - NET.lastJoin < 1500) return; NET.lastJoin = Date.now(); send(topic("in"), { t: "join", dev: S.dev, n: S.name }); }
  function leaveRoom() {
    if (S.room) { var ts = [topic("etat"), topic("in")]; NET.cs.forEach(function (c) { try { c.unsubscribe(ts); } catch (e) { /* rien */ } }); }
    S.room = ""; LS.set("room", ""); NET.rs = null; NET.mine = null; NET.closed = false;
  }
  function createRoom() {
    leaveRoom();
    var abc = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", code = "";
    for (var i = 0; i < 4; i++) code += abc[Math.floor(Math.random() * abc.length)];
    S.room = code; LS.set("room", code);
    var pl = {}; pl[S.dev] = { n: S.name, s: 0, a: null };
    NET.rs = { v: 1, host: S.dev, hn: S.name, opt: { subj: S.mk.subj, scope: S.mk.scope, n: S.mk.n, fmt: S.mk.fmt, ch: S.mk.subj === "mix" ? -1 : S.mk.ch }, ids: [], ord: [], qi: -1, phase: "lobby", pl: pl, t: Date.now(), seq: 0 };
    sub([topic("etat"), topic("in")]);
    pubRoom();
  }
  function joinRoom(code) {
    leaveRoom();
    S.room = code; LS.set("room", code); NET.joinAt = Date.now(); NET.lastJoin = 0;
    sub(topic("etat")); sendJoin();
    render(); setTimeout(softRender, 6000);
  }
  function hostIn(m) {
    var r = NET.rs; if (!r || typeof m.dev !== "string") return;
    if (m.t === "join") {
      var n = clean(m.n) || "Joueur";
      if (r.pl[m.dev]) { if (r.pl[m.dev].n === n) return pubRoom(); r.pl[m.dev].n = n; }
      else { if (Object.keys(r.pl).length >= 40) return; r.pl[m.dev] = { n: n, s: 0, a: null }; }
      pubRoom();
    } else if (m.t === "ans") {
      var p = r.pl[m.dev];
      if (r.phase !== "q" || m.qi !== r.qi || !p || p.a != null) return;
      p.a = m.k | 0; p.x = String(m.x == null ? "" : m.x).slice(0, 300);
      if (Object.keys(r.pl).every(function (k) { return r.pl[k].a != null; })) return hostReveal();
      pubRoom();
    } else if (m.t === "note") {
      var pn = r.pl[m.dev];
      if (r.opt.fmt !== "ecrit" || r.phase !== "reveal" || m.qi !== r.qi || !pn || pn.a !== 9) return;
      pn.a = m.ok ? 0 : 1; if (m.ok) pn.s++;
      pubRoom();
    } else if (m.t === "leave" && r.pl[m.dev] && m.dev !== S.dev) {
      delete r.pl[m.dev];
      if (r.phase === "q" && Object.keys(r.pl).every(function (k) { return r.pl[k].a != null; })) return hostReveal();
      pubRoom();
    }
  }
  function hostStart() {
    var r = NET.rs, qs = shuffle(livePool(r.opt));
    if (r.opt.n > 0) qs = qs.slice(0, r.opt.n);
    qs.sort(function (a, b) { return SUBJ.indexOf(a.s) - SUBJ.indexOf(b.s) || a.ch - b.ch; }); // un thème après l'autre, jamais mélangés
    r.ids = qs.map(function (q) { return q.id; });
    r.ord = qs.map(function (q) { return shuffle(q.c.map(function (_, k) { return k; })); });
    Object.keys(r.pl).forEach(function (k) { r.pl[k].s = 0; r.pl[k].a = null; r.pl[k].x = ""; });
    r.qi = 0; r.phase = "q"; r.t = Date.now(); NET.mine = null; pubRoom();
  }
  function hostReveal() { var r = NET.rs; if (r.phase !== "q") return; Object.keys(r.pl).forEach(function (k) { if (r.pl[k].a === 0) r.pl[k].s++; }); r.phase = "reveal"; pubRoom(); }
  function hostNext() {
    var r = NET.rs; if (r.phase !== "reveal") return;
    r.qi++; Object.keys(r.pl).forEach(function (k) { r.pl[k].a = null; r.pl[k].x = ""; });
    r.phase = r.qi >= r.ids.length ? "fin" : "q"; pubRoom();
  }
  function hostLobby() { var r = NET.rs; r.phase = "lobby"; r.qi = -1; r.opt = { subj: S.mk.subj, scope: S.mk.scope, n: S.mk.n, fmt: S.mk.fmt, ch: S.mk.subj === "mix" ? -1 : S.mk.ch }; Object.keys(r.pl).forEach(function (k) { r.pl[k].s = 0; r.pl[k].a = null; r.pl[k].x = ""; }); pubRoom(); }
  function hostClose() { send(topic("etat"), null, true); leaveRoom(); render(); }
  function sendAns(k) {
    var r = NET.rs; if (!r || r.phase !== "q") return;
    NET.mine = { t: r.t, qi: r.qi, k: k };
    var q = QMAP[r.ids[r.qi]];
    if (r.opt.fmt !== "ecrit") { if (k === 0) { S.okq[q.id] = 1; delete S.miss[q.id]; } else S.miss[q.id] = 1; save(); }
    var msg = { t: "ans", dev: S.dev, qi: r.qi, k: k };
    if (r.opt.fmt === "ecrit") msg.x = (NET.txt && NET.txt.t === r.t && NET.txt.qi === r.qi ? NET.txt.v : "").slice(0, 300);
    if (isHost()) hostIn(msg); else { send(topic("in"), msg); render(); }
  }
  /* format écrit : après la révélation, chacun dit s'il savait */
  function sendNote(ok) {
    var r = NET.rs; if (!r || r.phase !== "reveal") return;
    NET.note = { t: r.t, qi: r.qi, ok: ok };
    var q = QMAP[r.ids[r.qi]];
    if (ok) { S.okw[q.id] = 1; delete S.miss[q.id]; } else { S.miss[q.id] = 1; delete S.okw[q.id]; }
    save();
    if (isHost()) hostIn({ t: "note", dev: S.dev, qi: r.qi, ok: ok }); else { send(topic("in"), { t: "note", dev: S.dev, qi: r.qi, ok: ok }); render(); }
  }
  function liveEnd() {
    var r = NET.rs; if (!r || r.phase !== "fin" || !r.pl[S.dev]) return;
    var key = S.room + ":" + r.t; if (S.liveDone[key]) return;
    var max = 0; Object.keys(r.pl).forEach(function (k) { max = Math.max(max, r.pl[k].s); });
    S.liveDone = {}; S.liveDone[key] = 1;
    S.live.pts += r.pl[S.dev].s; S.live.g++; if (max > 0 && r.pl[S.dev].s === max && Object.keys(r.pl).length > 1) S.live.w++;
    save();
  }
  /* classement */
  function lbEl(limit) { var e = h("div", { class: "board", "data-lb": limit || 0 }); fillLb(e); return e; }
  function fillLb(e) {
    var limit = Number(e.getAttribute("data-lb")) || 0, rows = [];
    Object.keys(NET.players).forEach(function (k) { if (k !== S.dev) { var p = NET.players[k]; rows.push({ n: p.n, m: p.m, mw: p.mw || 0, pts: p.pts, w: p.w }); } });
    if (S.name) rows.push({ n: S.name, m: mastery(), mw: masteryW(), pts: S.live.pts, w: S.live.w, me: true });
    function table(title, key, live) {
      var r2 = rows.slice().sort(function (x, y) { return y[key] - x[key] || y.pts - x.pts || y.w - x.w; });
      if (limit) r2 = r2.slice(0, limit);
      return [h("h3", null, title), h("div", { class: "tw" }, h("table", { class: "lb" },
        h("thead", null, h("tr", null, h("th", null, "#"), h("th", null, "Pseudo"), h("th", null, "Questions maîtrisées"), live ? h("th", null, "Points en direct") : null, live ? h("th", null, "Parties gagnées") : null)),
        h("tbody", null, r2.map(function (r, i) { return h("tr", { class: r.me ? "me" : null }, h("td", null, i + 1), h("td", null, r.n), h("td", null, r[key] + " / " + TOTAL), live ? h("td", null, nf(r.pts)) : null, live ? h("td", null, r.w) : null); }))))];
    }
    e.replaceChildren();
    add(e, [
      rows.length ? [table("Classement QCM", "m", true), table("Classement réponses écrites", "mw", false)]
        : h("p", { class: "muted" }, "Choisis un pseudo pour apparaître dans le classement."),
      NET.state === "off" ? h("div", { class: "fb bad" }, h("p", null, "Classement en ligne non connecté : seul ton score s'affiche."), offMsg())
        : h("p", { class: "muted small" }, NET.state === "on" ? rows.length + " joueur(s) inscrit(s). Mis à jour en direct (" + NET.cs.length + " serveur(s) sur " + BROKERS.length + ")." : "Connexion au classement en ligne…")]);
  }
  function refreshLb() { document.querySelectorAll("[data-lb]").forEach(fillLb); }

  /* ---------- navigation ---------- */
  var VIEWS = [["accueil", "Accueil"], ["algo", "Algorithmie"], ["k8s", "Kubernetes"], ["asm", "Assembleur"], ["direct", "Partie en direct"], ["classement", "Classement"]];
  function go(view, subj, chap) {
    stopGame();
    if (subj) S.subj = subj;
    S.view = view; S.chap = chap || 0;
    var hsh = view === "accueil" ? "" : view === "matiere" ? S.subj : view === "chapitre" ? S.subj + "-" + S.chap : view;
    try { if (location.hash.slice(1) !== hsh) history.replaceState(null, "", hsh ? "#" + hsh : location.pathname + location.search); } catch (e) { /* cadre sans historique */ }
    render(); window.scrollTo(0, 0);
  }
  function readHash() {
    var x = location.hash.slice(1).toLowerCase(), m;
    if ((m = /^(algo|k8s|asm)(?:-(\d{1,2}))?$/.exec(x))) { S.subj = m[1]; S.view = m[2] != null ? "chapitre" : "matiere"; S.chap = Math.min(Number(m[2] || 0), chapters(m[1]).length - 1); }
    else if (x === "direct" || x === "classement") S.view = x;
    else S.view = "accueil";
  }
  function chrome(tone) {
    var inSubj = S.view === "matiere" || S.view === "chapitre";
    document.body.setAttribute("data-s", tone || (inSubj ? S.subj : "mix"));
    var nav = $("#nav"); nav.replaceChildren();
    add(nav, VIEWS.map(function (v) {
      var isS = SUBJ.indexOf(v[0]) >= 0, cur = isS ? inSubj && S.subj === v[0] : S.view === v[0];
      return h("button", { type: "button", class: isS ? "s-" + v[0] : null, "aria-current": cur ? "page" : null, onclick: function () { if (isS) go("matiere", v[0]); else go(v[0]); } }, v[1]);
    }));
    $("#who").textContent = S.name ? S.name : "Choisir un pseudo";
  }
  function render() {
    chrome();
    var f = { accueil: vAccueil, matiere: vMatiere, chapitre: vChapitre, direct: vDirect, classement: vClassement }[S.view] || vAccueil;
    mountMain.apply(null, f());
  }
  var softT = null;
  function softRender() {
    if (S.view === "jeu") return;
    var a = document.activeElement;
    if (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA")) { clearTimeout(softT); softT = setTimeout(softRender, 1500); return; }
    render();
  }
  function nameField() {
    return h("label", { for: "pseudo" }, "Ton pseudo", h("input", { type: "text", id: "pseudo", maxlength: "20", autocomplete: "off", value: S.name, placeholder: "Exemple : Alex",
      oninput: function (ev) { S.name = clean(ev.target.value); LS.set("name", S.name); $("#who").textContent = S.name || "Choisir un pseudo"; pubStats(); },
      onchange: function () { render(); } }));
  }

  /* ---------- vues ---------- */
  function vAccueil() {
    return [
      h("div", null, h("h1", null, "Trois partiels, une soirée."), h("p", { class: "lead" }, "Une matière à la fois : l'essentiel d'abord, puis le cours chapitre par chapitre, avec un QCM pour chaque chapitre et un QCM complet. Ensuite, une partie en direct avec tes amis.")),
      S.name ? null : h("div", { class: "card gate" }, h("h2", null, "Rejoindre la plateforme"), h("p", { class: "muted" }, "Ton pseudo t'inscrit au classement et te permet de jouer en direct."), nameField(), h("div", { class: "row" }, btn("Valider", function () { render(); }, "primary"))),
      h("div", { class: "grid3" }, SUBJ.map(function (s) {
        var qs = pool(s, "tout"), ok = okCount(qs);
        return h("div", { class: "card subject", style: "--c:" + COLOR[s] },
          h("h2", null, NOM[s]), h("p", { class: "muted small" }, D[s].cours.length + " chapitres · " + qs.length + " questions"),
          h("div", null, h("p", { class: "small" }, "Questions maîtrisées : " + ok + " / " + qs.length), h("div", { class: "meter" }, h("span", { style: "width:" + Math.round(100 * ok / qs.length) + "%" }))),
          h("div", { class: "row" }, h("button", { class: "btn primary", type: "button", style: "background:" + COLOR[s] + ";border-color:" + COLOR[s], onclick: function () { go("matiere", s); } }, "Ouvrir " + NOM[s])));
      })),
      h("div", { class: "grid2" },
        h("div", { class: "card" }, h("h2", null, "Partie en direct"), h("p", { class: "muted" }, "Tu crées la partie, tes amis entrent le code, tu lances. Tout le monde répond à la même question en même temps, sans chrono."), h("div", { class: "row" }, btn(S.room ? "Revenir à la partie " + S.room : "Jouer avec mes amis", function () { go("direct"); }, "primary"))),
        h("div", { class: "card" }, h("h2", null, "Classement"), lbEl(5), h("div", { class: "row" }, btn("Voir tout le classement", function () { go("classement"); }))))
    ];
  }
  function vMatiere() {
    var s = S.subj, all = pool(s, "tout"), ess = pool(s, "ess"), suj = pool(s, "suj"), err = pool(s, "err"), sup = pool(s, "sup"), chs = chapters(s), def = all.filter(function (q) { return q.def; });
    function launch(list, label, ordered) { return function () { startGame("train", s, list, label, ordered); }; }
    function ecrit(list, label, ordered) { return function () { startGame("train", s, list, label, ordered, true); }; }
    var errW = all.filter(function (q) { return S.miss[q.id] && !S.okw[q.id]; });
    return [
      h("div", null, h("p", { class: "tag" }, D[s].sous), h("h1", null, NOM[s]),
        h("p", { class: "small muted" }, "Maîtrisées en QCM : " + okCount(all) + " / " + all.length + " · en réponse écrite : " + okwCount(all) + " / " + all.length), h("div", { class: "meter" }, h("span", { style: "width:" + Math.round(100 * okCount(all) / all.length) + "%" }))),
      D[s].fiche ? h("div", { class: "card" }, h("h2", null, "La fiche rapide"), h("p", { class: "muted" }, "Tous les termes des questions des sujets, une ligne chacun. À relire juste avant le partiel."), h("div", { class: "cours", html: D[s].fiche }),
        def.length ? h("div", { class: "row" }, btn("QCM sur ces termes · " + def.length + " questions", launch(def, "Les termes techniques", true), "primary"), btn("À l'écrit", ecrit(def, "Les termes techniques, à l'écrit", true)), h("span", { class: "muted small" }, okCount(def) + " / " + def.length + " maîtrisées")) : null) : null,
      D[s].schema ? h("div", { class: "card" }, h("h2", null, "Le plan en un schéma"), h("p", { class: "muted" }, "Toutes les notions des sujets sur une seule image, avec les liens entre elles."), h("div", { class: "cours", html: D[s].schema })) : null,
      h("div", { class: "card" }, h("h2", null, "QCM"), h("p", { class: "muted" }, "Sans chrono, avec la correction expliquée après chaque réponse."),
        h("div", { class: "opts" },
          h("button", { class: "opt", type: "button", onclick: launch(suj, "Les sujets seulement", true) }, h("b", null, "Les sujets seulement"), h("span", null, suj.length + " questions : celles de tes sujets, sans les nouveaux exercices · " + okCount(suj) + " maîtrisées")),
          def.length ? h("button", { class: "opt", type: "button", onclick: launch(def, "Les termes techniques", true) }, h("b", null, "Les termes techniques"), h("span", null, def.length + " définitions de la fiche rapide · " + okCount(def) + " maîtrisées")) : null,
          h("button", { class: "opt", type: "button", onclick: launch(ess, "L'essentiel") }, h("b", null, "L'essentiel"), h("span", null, ess.length + " questions : " + (D[s].essTxt || "tirées des annales, à réussir en premier"))),
          h("button", { class: "opt", type: "button", onclick: launch(all, "QCM complet", true) }, h("b", null, "QCM complet"), h("span", null, all.length + " questions, tout le cours, dans l'ordre des chapitres")),
          h("button", { class: "opt", type: "button", onclick: launch(shuffle(all).slice(0, 20), "20 questions au hasard") }, h("b", null, "20 au hasard"), h("span", null, "Pour se tester vite sur toute la matière")),
          sup.length ? h("button", { class: "opt", type: "button", onclick: launch(sup, "Le reste du support", true) }, h("b", null, "Le reste du support"), h("span", null, sup.length + " questions en option, hors classement : seulement s'il te reste du temps")) : null,
          h("button", { class: "opt", type: "button", disabled: !err.length, onclick: launch(err, "Mes erreurs") }, h("b", null, "Mes erreurs"), h("span", null, err.length ? err.length + " questions ratées à retravailler" : "Aucune erreur enregistrée")))),
      h("div", { class: "card" }, h("h2", null, "Réponses écrites"), h("p", { class: "muted" }, "Les mêmes questions, sans choix proposés : tu écris ta réponse, puis tu la compares à la bonne. Soit tu savais, soit tu ne savais pas."),
        h("div", { class: "opts" },
          h("button", { class: "opt", type: "button", onclick: ecrit(suj, "Les sujets seulement, à l'écrit", true) }, h("b", null, "Les sujets seulement"), h("span", null, suj.length + " questions de tes sujets · " + okwCount(suj) + " maîtrisées")),
          h("button", { class: "opt", type: "button", onclick: ecrit(ess, "L'essentiel, à l'écrit") }, h("b", null, "L'essentiel"), h("span", null, ess.length + " questions d'annales · " + okwCount(ess) + " maîtrisées")),
          h("button", { class: "opt", type: "button", onclick: ecrit(all, "Questionnaire complet, à l'écrit", true) }, h("b", null, "Questionnaire complet"), h("span", null, all.length + " questions dans l'ordre des chapitres · " + okwCount(all) + " maîtrisées")),
          h("button", { class: "opt", type: "button", onclick: ecrit(shuffle(all).slice(0, 20), "20 questions au hasard, à l'écrit") }, h("b", null, "20 au hasard"), h("span", null, "Pour se tester vite")),
          h("button", { class: "opt", type: "button", disabled: !errW.length, onclick: ecrit(errW, "Mes erreurs, à l'écrit") }, h("b", null, "Mes erreurs"), h("span", null, errW.length ? errW.length + " questions à retravailler" : "Aucune erreur enregistrée")))),
      h("div", { class: "card" }, h("h2", null, "Le cours, chapitre par chapitre"),
        h("div", { class: "chaps" }, chs.map(function (c, i) {
          var qs = c.ch >= 0 ? pool(s, c.ch) : [];
          return h("div", { class: "chap" },
            h("span", { class: "num" }, c.ch >= 0 ? c.ch + 1 : c.ch === -1 ? "★" : "✎"),
            h("button", { class: "chap-t", type: "button", onclick: function () { go("chapitre", s, i); } }, c.h),
            qs.length ? h("span", { class: "muted small" }, okCount(qs) + " / " + qs.length) : null,
            btn("Lire", function () { go("chapitre", s, i); }),
            qs.length ? btn("QCM", launch(qs, c.h)) : c.ch === -1 ? btn("QCM", launch(ess, "L'essentiel")) : null,
            qs.length ? btn("Écrit", ecrit(qs, c.h + ", à l'écrit")) : c.ch === -1 ? btn("Écrit", ecrit(ess, "L'essentiel, à l'écrit")) : null);
        }))),
      h("div", { class: "card" }, h("h2", null, "S'entraîner seul en jouant"),
        h("div", { class: "row" },
          btn("Sprint : 90 secondes", function () { startGame("sprint", s, all, "Sprint"); }),
          btn("Survie : 3 vies", function () { startGame("survie", s, all, "Survie"); }),
          btn("Paires : terme et définition", function () { startPaires(s); })))
    ];
  }
  function vChapitre() {
    var s = S.subj, chs = chapters(s), i = Math.max(0, Math.min(S.chap, chs.length - 1)), c = chs[i];
    var qs = c.ch >= 0 ? pool(s, c.ch) : c.ch === -1 ? pool(s, "ess") : [];
    var body;
    if (c.ann) {
      body = h("div", { class: "cours" }, h("p", { class: "lead" }, "Les questions ouvertes des sujets, avec la réponse attendue. Kubernetes et Assembleur se passent en réponses rédigées : entraîne-toi à écrire ces phrases."),
        D[s].fiches.map(function (f) { return h("div", { class: "miss" }, h("p", null, h("b", null, fmt(f.q))), f.code ? h("pre", null, f.code) : null, h("p", null, fmt(f.r))); }));
    } else {
      body = h("div", { class: "cours", html: c.html });
      body.querySelectorAll("table").forEach(function (t) { var w = h("div", { class: "tw" }); t.parentNode.insertBefore(w, t); w.appendChild(t); });
    }
    return [
      h("div", null, h("button", { class: "back", type: "button", onclick: function () { go("matiere", s); } }, "← " + NOM[s]),
        h("p", { class: "tag" }, c.ch >= 0 ? "Chapitre " + (c.ch + 1) + " sur " + D[s].cours.length : NOM[s]), h("h1", null, c.h)),
      body,
      h("div", { class: "row" },
        qs.length ? btn("QCM de ce chapitre (" + qs.length + " questions)", function () { startGame("train", s, qs, c.h); }, "primary") : null,
        i > 0 ? btn("← Chapitre précédent", function () { go("chapitre", s, i - 1); }) : null,
        i < chs.length - 1 ? btn("Chapitre suivant →", function () { go("chapitre", s, i + 1); }) : null)
    ];
  }
  function vClassement() {
    return [
      h("div", null, h("p", { class: "tag" }, "Tous les joueurs"), h("h1", null, "Classement"), h("p", { class: "lead" }, "Chaque joueur qui a choisi un pseudo apparaît ici. Deux classements : les questions maîtrisées en QCM, et les questions maîtrisées en réponse écrite, sans choix proposés.")),
      h("div", { class: "card" }, nameField()),
      h("div", { class: "card" }, lbEl(0))
    ];
  }
  function pick(label, cur, opts, set) {
    return h("div", null, h("p", { class: "muted small" }, label), h("div", { class: "chips" }, opts.map(function (o) {
      return h("button", { class: "chip", type: "button", "aria-pressed": String(cur === o[0]), onclick: function () { set(o[0]); render(); } }, o[1]);
    })));
  }
  function playersEl(r, mode) {
    var keys = Object.keys(r.pl).sort(function (a, b) { return r.pl[b].s - r.pl[a].s || (r.pl[a].n < r.pl[b].n ? -1 : 1); });
    var ec = r.opt.fmt === "ecrit", q = mode === "reveal" ? QMAP[r.ids[r.qi]] : null;
    return h("ol", { class: "players" }, keys.map(function (k, i) {
      var p = r.pl[k], st = mode === "q" ? (p.a != null ? "a répondu" : "réfléchit…") : mode === "reveal" ? (p.a === 0 ? (ec ? "savait" : "juste") : p.a == null ? "pas de réponse" : p.a === 9 ? "se note…" : (ec ? "ne savait pas" : "faux")) : "";
      var rep = !q || p.a == null ? null : ec ? (p.x || "(réponse vide)") : (q.c[p.a] != null ? q.c[p.a] : null);
      return h("li", { class: (k === S.dev ? "me " : "") + (mode === "reveal" ? (p.a === 0 ? "ok" : p.a === 9 ? "" : "ko") : mode === "q" && p.a != null ? "ok" : "") },
        h("span", { class: "r" }, mode === "lobby" ? "•" : i + 1),
        h("span", { class: "n" }, p.n + (k === r.host ? " (hôte)" : ""), rep ? h("span", { class: "rep" }, ec ? rep : fmt(rep)) : null),
        st ? h("span", { class: "small st" }, st) : null, mode === "lobby" ? null : h("b", null, p.s));
    }));
  }
  function liveEcrit(r, q, rev, mine) {
    var txt = NET.txt && NET.txt.t === r.t && NET.txt.qi === r.qi ? NET.txt.v : "";
    var nsel = NET.nsel && NET.nsel.t === r.t && NET.nsel.qi === r.qi ? NET.nsel.ok : null;
    var note = NET.note && NET.note.t === r.t && NET.note.qi === r.qi ? NET.note.ok : (mine === 0 ? true : mine === 1 ? false : null);
    var ta = h("textarea", { id: "lrep", rows: "3", placeholder: "Écris ta réponse ici", autocomplete: "off", spellcheck: "false", readonly: rev || mine != null,
      oninput: function (ev) { NET.txt = { t: r.t, qi: r.qi, v: ev.target.value }; } }, txt);
    return [
      h("label", { for: "lrep" }, "Ta réponse", ta),
      rev ? [h("div", { class: "fb good" }, h("p", null, h("b", null, "Bonne réponse : "), fmt(q.c[0])), h("p", { class: "muted" }, fmt(q.e)), xpl(q)),
        mine == null ? h("p", { class: "muted" }, "Tu n'avais pas validé de réponse.")
          : note == null ? h("div", { class: "row" },
              h("button", { class: "chip", type: "button", "aria-pressed": String(nsel === true), onclick: function () { NET.nsel = { t: r.t, qi: r.qi, ok: true }; render(); } }, "Je savais"),
              h("button", { class: "chip", type: "button", "aria-pressed": String(nsel === false), onclick: function () { NET.nsel = { t: r.t, qi: r.qi, ok: false }; render(); } }, "Je ne savais pas"),
              btn("Valider", function () { if (nsel != null) sendNote(nsel); }, "primary", nsel == null),
              h("span", { class: "muted small" }, "Compare avec la bonne réponse et avec celles des autres, puis valide."))
            : h("p", null, h("b", null, note ? "Tu as noté : je savais." : "Tu as noté : je ne savais pas."))]
        : mine != null ? h("p", { class: "muted" }, "Réponse validée. On attend les autres.")
          : h("div", { class: "row" }, btn("Valider ma réponse", function () { sendAns(9); }, "primary"), h("span", { class: "muted small" }, "Écris, puis valide. La bonne réponse s'affiche quand tout le monde a validé."))
    ];
  }
  function vDirect() {
    var head = h("div", null, h("p", { class: "tag" }, "À plusieurs"), h("h1", null, "Partie en direct"));
    if (!S.name) return [head, h("div", { class: "card gate" }, h("p", null, "Choisis d'abord ton pseudo."), nameField(), h("div", { class: "row" }, btn("Valider", function () { render(); }, "primary")))];
    if (NET.state !== "on") return [head, h("div", { class: "card" }, NET.state === "wait" ? h("p", null, "Connexion au serveur de jeu…") : offMsg())];
    var r = NET.rs;
    if (!S.room) {
      return [head, h("p", { class: "lead" }, "L'hôte crée la partie et la lance. Tout le monde voit la même question en même temps. Pas de chrono : on passe à la suite quand chacun a répondu, ou quand l'hôte le décide."),
        NET.closed ? h("p", { class: "muted" }, "La partie précédente a été fermée par l'hôte.") : null,
        h("div", { class: "grid2" },
          h("div", { class: "card" }, h("h2", null, "Créer une partie"),
            pick("Matière", S.mk.subj, [["mix", "Les trois"], ["algo", "Algorithmie"], ["k8s", "Kubernetes"], ["asm", "Assembleur"]], function (v) { S.mk.subj = v; S.mk.ch = -1; }),
            S.mk.subj === "mix" ? null : pick("Thème", S.mk.ch, [[-1, "Tous les thèmes"]].concat(D[S.mk.subj].cours.map(function (c, i) { return [i, (i + 1) + ". " + c.h + " (" + livePool(S.mk, i).length + ")"]; }).filter(function (o) { return livePool(S.mk, o[0]).length > 0; })), function (v) { S.mk.ch = v; if (v >= 0) S.mk.n = 0; }),
            pick("Format des réponses", S.mk.fmt, [["qcm", "QCM (4 choix)"], ["ecrit", "Réponse écrite (sans choix)"]], function (v) { S.mk.fmt = v; }),
            pick("Questions", S.mk.scope, [["suj", "Les sujets seulement (" + livePool({ subj: S.mk.subj, scope: "suj", ch: -1 }).length + ")"], ["ess", "Sujets + nouveaux exercices (" + livePool({ subj: S.mk.subj, scope: "ess", ch: -1 }).length + ")"], ["tout", "Tout (" + livePool({ subj: S.mk.subj, scope: "tout", ch: -1 }).length + ")"]], function (v) { S.mk.scope = v; if (S.mk.ch >= 0 && !livePool(S.mk).length) S.mk.ch = -1; }),
            pick("Nombre de questions", S.mk.n, [[10, "10"], [20, "20"], [30, "30"], [50, "50"], [0, "Toutes (" + livePool(S.mk).length + ")"]], function (v) { S.mk.n = v; }),
            h("p", { class: "muted small" }, "Les questions arrivent thème par thème : matière après matière, chapitre après chapitre."),
            h("div", { class: "row" }, btn("Créer la partie", function () { createRoom(); }, "primary"))),
          h("div", { class: "card" }, h("h2", null, "Rejoindre une partie"),
            h("label", { for: "code" }, "Code donné par l'hôte", h("input", { type: "text", id: "code", maxlength: "4", autocomplete: "off", style: "text-transform:uppercase", onkeydown: function (ev) { if (ev.key === "Enter") tryJoin(); } })),
            h("div", { class: "row" }, btn("Rejoindre", tryJoin, "primary")), h("p", { class: "small", id: "code-err", style: "color:var(--bad)" })))];
    }
    function tryJoin() { var v = $("#code").value.trim().toUpperCase(); if (/^[A-Z2-9]{4}$/.test(v)) joinRoom(v); else { $("#code-err").textContent = "Le code fait 4 caractères, par exemple K7QF."; $("#code").focus(); } }
    var quit = btn(isHost() ? "Fermer la partie" : "Quitter la partie", function () { if (isHost()) hostClose(); else { send(topic("in"), { t: "leave", dev: S.dev }); leaveRoom(); render(); } });
    if (!r) return [head, h("div", { class: "card" }, h("p", { class: "code" }, S.room), Date.now() - NET.joinAt < 5500 ? h("p", null, "Recherche de la partie…") : h("p", null, "Aucune partie ouverte avec ce code. Vérifie le code auprès de l'hôte."), h("div", { class: "row" }, quit))];
    var host = isHost(), n = Object.keys(r.pl).length;
    if (r.phase === "lobby") {
      return [head, h("div", { class: "card" },
        h("p", { class: "tag" }, "Code de la partie"), h("p", { class: "code" }, S.room),
        h("p", { class: "muted" }, liveLabel(r.opt) + " · " + (r.opt.n > 0 ? Math.min(r.opt.n, livePool(r.opt).length) : "toutes les " + livePool(r.opt).length) + " questions, thème par thème · " + (r.opt.fmt === "ecrit" ? "réponses écrites" : "QCM")),
        h("p", null, host ? "Donne ce code à tes amis. Lance quand tout le monde est là." : "En attente : " + r.hn + " va lancer la partie."),
        h("h3", null, n + " joueur(s) dans la partie"), playersEl(r, "lobby"),
        h("div", { class: "row" }, host ? btn("Lancer la partie", hostStart, "primary") : null, quit))];
    }
    if (r.phase === "fin") {
      return [head, h("div", { class: "card" }, h("p", { class: "tag" }, "Partie terminée · " + S.room), h("h2", null, "Classement final"), playersEl(r, "fin"),
        h("div", { class: "row" }, host ? btn("Rejouer avec les mêmes joueurs", hostLobby, "primary") : h("p", { class: "muted" }, "L'hôte peut relancer une partie."), quit))];
    }
    var q = QMAP[r.ids[r.qi]], ord = r.ord[r.qi], mine = NET.mine && NET.mine.t === r.t && NET.mine.qi === r.qi ? NET.mine.k : (r.pl[S.dev] && r.pl[S.dev].a != null ? r.pl[S.dev].a : null);
    var sel = mine == null && NET.sel && NET.sel.t === r.t && NET.sel.qi === r.qi ? NET.sel.k : null;
    var rev = r.phase === "reveal", answered = Object.keys(r.pl).filter(function (k) { return r.pl[k].a != null; }).length;
    return [
      h("div", { class: "hud" }, h("span", { class: "tag" }, "En direct · " + S.room), h("span", null, "Question ", h("b", null, r.qi + 1), " / " + r.ids.length), h("span", { class: "grow" }, rev ? "" : answered + " / " + n + " ont répondu"), quit),
      h("div", { class: "card" },
        h("p", { class: "tag", style: "color:" + COLOR[q.s] }, NOM[q.s] + " · " + chapName(q) + origine(q)),
        h("p", { class: "q" }, fmt(q.q)), q.code ? h("pre", null, q.code) : null,
        r.opt.fmt === "ecrit" ? liveEcrit(r, q, rev, mine) : [
        h("div", { class: "choices" }, ord.map(function (ci, k) {
          var cls = "choice" + (rev ? (ci === 0 ? " good" : mine === ci ? " bad" : "") : mine === ci || sel === ci ? " picked" : "");
          return h("button", { class: cls, type: "button", disabled: rev || mine != null, "aria-pressed": String(sel === ci), onclick: function () { NET.sel = { t: r.t, qi: r.qi, k: ci }; render(); } }, h("kbd", null, k + 1), h("span", null, fmt(q.c[ci])));
        })),
        rev ? h("div", { class: "fb " + (mine === 0 ? "good" : "bad") }, h("p", null, h("b", null, mine === 0 ? "Juste. " : mine == null ? "Pas de réponse. " : "Raté. "), fmt(q.e)), xpl(q))
          : mine != null ? h("p", { class: "muted" }, "Réponse validée. On attend les autres.")
            : h("div", { class: "row" }, btn("Valider ma réponse", function () { if (sel != null) sendAns(sel); }, "primary", sel == null), h("span", { class: "muted small" }, sel == null ? "Choisis une réponse, puis valide." : "Tu peux encore changer avant de valider."))],
        host ? h("div", { class: "row" }, rev ? btn(r.qi + 1 >= r.ids.length ? "Voir le classement final" : "Question suivante", hostNext, "primary") : btn("Révéler la réponse maintenant", hostReveal)) : rev ? h("p", { class: "muted small" }, "L'hôte passe à la question suivante.") : null),
      h("div", { class: "card" }, h("h3", null, rev ? "Les réponses de chacun" : "Joueurs"), playersEl(r, r.phase))
    ];
  }

  /* ---------- moteur de quiz en solo ---------- */
  var G = null, tick = null;
  var MODE = { train: "QCM", sprint: "Sprint", survie: "Survie" };
  function stopGame() { if (tick) { clearInterval(tick); tick = null; } G = null; document.onkeydown = null; }
  function startGame(mode, subj, list, label, ordered, ecrit) {
    stopGame();
    var qs = shuffle(list);
    if (ordered) qs.sort(function (a, b) { return a.ch - b.ch; });
    if (!qs.length) return;
    G = { mode: mode, subj: subj, qs: qs, i: 0, score: 0, ok: 0, done: 0, lives: 3, combo: 0, missed: [], label: label, list: list, ordered: ordered, ecrit: !!ecrit, per: {}, hist: {},
      qTime: mode === "survie" ? 30 : 0, total: mode === "sprint" ? 90 : 0 };
    if (G.total) G.end = Date.now() + G.total * 1000;
    S.view = "jeu"; chrome(subj);
    document.onkeydown = function (ev) {
      if (!G || G.mode === "paires") return;
      if (G.ecrit) { if (ev.key === "Enter" && !ev.shiftKey && !G.answered && !G.shown) { ev.preventDefault(); reveal(); } return; }
      if (ev.key >= "1" && ev.key <= "4") answer(Number(ev.key) - 1);
      else if (ev.key === "Enter" && G.answered && G.mode !== "sprint") { ev.preventDefault(); next(); }
    };
    tick = setInterval(onTick, 100);
    showQ(); window.scrollTo(0, 0);
  }
  function onTick() {
    var g = G; if (!g || g.mode === "paires") return;
    var bar = $("#t-bar"), txt = $("#t-txt"), rem;
    if (g.total) {
      rem = (g.end - Date.now()) / 1000;
      if (bar) bar.style.width = Math.max(0, 100 * rem / g.total) + "%";
      if (txt) txt.textContent = Math.max(0, Math.ceil(rem)) + " s";
      if (rem <= 0) endGame();
    } else if (g.qTime && !g.answered) {
      rem = (g.qEnd - Date.now()) / 1000;
      if (bar) bar.style.width = Math.max(0, 100 * rem / g.qTime) + "%";
      if (txt) txt.textContent = Math.max(0, Math.ceil(rem)) + " s";
      if (rem <= 0) answer(-1);
    }
  }
  function hud() {
    var g = G, timed = g.total || g.qTime;
    return h("div", { class: "hud" },
      h("span", { class: "tag" }, NOM[g.subj] + " · " + g.label),
      g.mode === "sprint" ? null : h("span", null, "Question ", h("b", null, g.i + 1), g.mode === "survie" ? "" : " / " + g.qs.length),
      g.mode === "survie" ? h("span", null, "Vies ", h("b", null, g.lives)) : null,
      g.mode === "train" ? h("span", null, "Justes ", h("b", null, g.ok)) : h("span", null, "Score ", h("b", { id: "sc" }, nf(g.score))),
      timed ? h("div", { class: "meter grow" }, h("span", { id: "t-bar", style: "width:100%" })) : h("div", { class: "meter grow" }, h("span", { style: "width:" + Math.round(100 * g.i / g.qs.length) + "%" })),
      timed ? h("span", { id: "t-txt" }, "") : null,
      btn(g.mode === "train" && g.done ? "Terminer" : "Quitter", function () { if (g.mode === "train" && g.done) endGame(); else go("matiere", g.subj); }, "small"));
  }
  function showQ() {
    var g = G; if (!g) return;
    if (g.i >= g.qs.length) { if (g.mode === "sprint") { g.qs = shuffle(g.qs); g.i = 0; } else return endGame(); }
    var q = g.qs[g.i];
    if (g.mode === "train" && g.hist[g.i]) return showPast();
    g.answered = false; g.shown = false;
    g.order = shuffle(q.c.map(function (_, k) { return k; }));
    if (g.qTime) g.qEnd = Date.now() + g.qTime * 1000;
    mountMain(hud(),
      h("div", { class: "card" },
        h("p", { class: "tag", style: "color:" + COLOR[q.s] }, (g.subj === "mix" ? NOM[q.s] + " · " : "") + "Chapitre " + (q.ch + 1) + " · " + chapName(q) + origine(q)),
        h("p", { class: "q" }, fmt(q.q)),
        q.code ? h("pre", null, q.code) : null,
        g.ecrit ? [h("label", { for: "rep" }, "Ta réponse", h("textarea", { id: "rep", rows: "3", placeholder: "Écris ta réponse ici, puis Entrée", autocomplete: "off", spellcheck: "false" })),
          h("div", { class: "row", id: "rv" }, btn("Voir la bonne réponse", reveal, "primary"))]
          : h("div", { class: "choices" }, g.order.map(function (ci, k) {
            return h("button", { class: "choice", type: "button", onclick: function () { answer(k); } }, h("kbd", null, k + 1), h("span", null, fmt(q.c[ci])));
          })),
        h("div", { id: "fb" }),
        g.mode === "train" && g.i > 0 ? h("div", { class: "row", id: "pv", style: "margin-top:12px" }, prevBtn()) : null));
    if (g.ecrit) { var ta = $("#rep"); if (ta) ta.focus(); }
    onTick();
  }
  function prevBtn() { return btn("← Question précédente", function () { var g = G; if (!g || g.i <= 0) return; g.i--; showQ(); window.scrollTo(0, 0); }); }
  /* Question déjà traitée : on la réaffiche avec la réponse donnée, sans pouvoir la changer. */
  function showPast() {
    var g = G, q = g.qs[g.i], p = g.hist[g.i], last = g.i + 1 >= g.qs.length;
    g.answered = true; g.shown = true; g.order = p.order || null;
    var nx = btn(last ? "Voir le résultat" : "Question suivante", next, "primary");
    mountMain(hud(),
      h("div", { class: "card" },
        h("p", { class: "tag", style: "color:" + COLOR[q.s] }, "Chapitre " + (q.ch + 1) + " · " + chapName(q) + " · déjà répondu"),
        h("p", { class: "q" }, fmt(q.q)),
        q.code ? h("pre", null, q.code) : null,
        g.ecrit ? h("label", { for: "rep" }, "Ta réponse", h("textarea", { id: "rep", rows: "3", readonly: true }, p.text || ""))
          : h("div", { class: "choices" }, p.order.map(function (ci, k) {
            return h("button", { class: "choice" + (ci === 0 ? " good" : k === p.k ? " bad" : ""), type: "button", disabled: true }, h("kbd", null, k + 1), h("span", null, fmt(q.c[ci])));
          })),
        g.ecrit ? h("div", { class: "fb " + (p.right ? "good" : "bad") }, h("p", null, h("b", null, "Bonne réponse : "), fmt(q.c[0])), h("p", { class: "muted" }, fmt(q.e)), xpl(q), h("p", { class: "small" }, h("b", null, p.right ? "Tu avais noté : je savais." : "Tu avais noté : je ne savais pas.")))
          : h("div", { class: "fb " + (p.right ? "good" : "bad") }, h("p", null, h("b", null, p.right ? "Juste. " : "Raté. "), fmt(q.e)), xpl(q)),
        h("div", { class: "row", style: "margin-top:12px" }, g.i > 0 ? prevBtn() : null, nx)));
    nx.focus();
  }
  function norm(t) { return String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[`«»"'.,;:!?()]/g, "").replace(/\s+/g, " ").trim(); }
  function reveal() {
    var g = G; if (!g || !g.ecrit || g.shown || g.answered) return;
    g.shown = true;
    var q = g.qs[g.i], ta = $("#rep"), same = ta && norm(ta.value) && norm(ta.value) === norm(q.c[0]);
    if (ta) ta.readOnly = true;
    var rv = $("#rv"); if (rv) rv.remove();
    var oui = btn("Je savais", function () { judge(true); }, "primary"), non = btn("Je ne savais pas", function () { judge(false); });
    $("#fb").replaceChildren(
      h("div", { class: "fb good" }, h("p", null, h("b", null, "Bonne réponse : "), fmt(q.c[0])), h("p", { class: "muted" }, fmt(q.e)), xpl(q)),
      h("p", { class: "small muted", style: "margin-top:12px" }, same ? "Ta réponse est identique à la bonne." : "Compare avec ce que tu as écrit, et sois honnête : l'idée et les mots clés doivent y être."),
      h("div", { class: "row", id: "jg" }, oui, non));
    (same ? oui : non).focus();
  }
  function judge(right) {
    var g = G; if (!g || !g.shown || g.answered) return;
    g.answered = true; g.done++;
    var ta0 = $("#rep"); g.hist[g.i] = { text: ta0 ? ta0.value : "", right: right };
    var q = g.qs[g.i], per = g.per[q.s + ":" + q.ch] || (g.per[q.s + ":" + q.ch] = { s: q.s, ch: q.ch, ok: 0, n: 0 });
    per.n++;
    if (right) { g.ok++; per.ok++; S.okw[q.id] = 1; delete S.miss[q.id]; } else { S.miss[q.id] = 1; delete S.okw[q.id]; g.missed.push(q); }
    save();
    if (g.i + 1 >= g.qs.length) return endGame();
    g.i++; showQ(); window.scrollTo(0, 0);
  }
  function answer(k) {
    if (G && G.ecrit) return;
    var g = G; if (!g || g.answered || !g.order || k >= g.order.length) return;
    g.answered = true;
    var q = g.qs[g.i], right = k >= 0 && g.order[k] === 0;
    g.done++;
    if (g.mode === "train") g.hist[g.i] = { order: g.order, k: k, right: right };
    var pv = $("#pv"); if (pv) pv.remove();
    var per = g.per[q.s + ":" + q.ch] || (g.per[q.s + ":" + q.ch] = { s: q.s, ch: q.ch, ok: 0, n: 0 });
    per.n++;
    if (right) {
      g.ok++; g.combo++; per.ok++; S.okq[q.id] = 1; delete S.miss[q.id];
      g.score += g.mode === "sprint" ? 100 + 10 * Math.min(g.combo - 1, 10) : g.mode === "survie" ? 100 : 1;
    } else {
      g.combo = 0; S.miss[q.id] = 1; g.missed.push(q);
      if (g.mode === "survie") g.lives--;
    }
    save();
    document.querySelectorAll(".choice").forEach(function (b, j) {
      b.disabled = true;
      if (g.order[j] === 0) b.classList.add("good"); else if (j === k) b.classList.add("bad");
    });
    var sc = $("#sc"); if (sc) sc.textContent = nf(g.score);
    var fb = $("#fb"), head = right ? "Juste." : k < 0 ? "Temps écoulé." : "Raté.";
    if (g.mode === "sprint") {
      fb.replaceChildren(h("div", { class: "fb " + (right ? "good" : "bad") }, h("p", null, h("b", null, head), right ? "" : " " + q.e)));
      setTimeout(function () { if (G === g) { g.i++; showQ(); } }, right ? 400 : 1800);
      return;
    }
    var last = g.i + 1 >= g.qs.length || (g.mode === "survie" && g.lives <= 0);
    var b = btn(last ? "Voir le résultat" : "Question suivante", next, "primary");
    fb.replaceChildren(h("div", { class: "fb " + (right ? "good" : "bad") }, h("p", null, h("b", null, head + " "), fmt(q.e)), xpl(q)), h("div", { class: "row", style: "margin-top:12px" }, g.mode === "train" && g.i > 0 ? prevBtn() : null, b));
    b.focus();
  }
  function next() {
    var g = G; if (!g || !g.answered) return;
    if (g.mode === "survie" && g.lives <= 0) return endGame();
    g.i++; showQ();
  }
  function endGame() {
    var g = G; if (!g) return;
    stopGame();
    var key = g.mode + "-" + g.subj, rec = null;
    if (g.mode !== "train") { if (!(S.best[key] >= g.score)) { S.best[key] = g.score; save(); } rec = S.best[key]; }
    showResult({
      title: NOM[g.subj] + " · " + g.label, score: g.mode === "train" ? g.ok + " / " + g.done : nf(g.score),
      unit: g.mode === "train" ? (g.ecrit ? "réponses sues, à l'écrit" : "bonnes réponses") : "points · " + g.ok + " / " + g.done + " justes · ton record : " + nf(rec),
      missed: g.missed, per: g.mode === "train" ? g.per : null, subj: g.subj,
      ecrit: g.ecrit, again: function () { startGame(g.mode, g.subj, g.list, g.label, g.ordered, g.ecrit); }
    });
  }
  function showResult(o) {
    S.view = "jeu";
    var seen = {}, missed = (o.missed || []).filter(function (q) { if (seen[q.id]) return false; seen[q.id] = 1; return true; });
    var per = o.per ? Object.keys(o.per).map(function (k) { return o.per[k]; }).sort(function (a, b) { return SUBJ.indexOf(a.s) - SUBJ.indexOf(b.s) || a.ch - b.ch; }) : [];
    mountMain(
      h("div", null, h("p", { class: "tag" }, o.title), h("p", { class: "big" }, o.score), h("p", { class: "muted" }, o.unit)),
      h("div", { class: "row" }, btn("Rejouer", o.again, "primary"), btn("Retour à " + NOM[o.subj], function () { go("matiere", o.subj === "mix" ? S.subj : o.subj); }),
        missed.length ? btn("Refaire seulement mes erreurs", function () { startGame("train", o.subj, missed, "Mes erreurs", false, o.ecrit); }) : null),
      per.length > 1 ? h("div", { class: "card" }, h("h2", null, "Résultat par chapitre"), h("div", { class: "chaps" }, per.map(function (p) {
        var c = D[p.s].cours[p.ch], idx = p.ch + 1;
        return h("div", { class: "chap" }, h("span", { class: "num" }, p.ch + 1), h("span", { class: "chap-t" }, c ? c.h : ""), h("b", { style: "color:" + (p.ok === p.n ? "var(--good)" : p.ok / p.n < 0.6 ? "var(--bad)" : "var(--text)") }, p.ok + " / " + p.n),
          p.ok < p.n ? btn("Relire", function () { go("chapitre", p.s, idx); }) : null);
      }))) : null,
      missed.length ? h("div", { class: "card" }, h("h2", null, "À revoir (" + missed.length + ")"), missed.map(function (q) {
        return h("div", { class: "miss" }, h("p", null, fmt(q.q)), q.code ? h("pre", null, q.code) : null, h("p", { style: "color:var(--good)" }, fmt(q.c[0])), h("p", { class: "muted small" }, fmt(q.e)), xpl(q));
      })) : null
    );
    window.scrollTo(0, 0);
  }

  /* ---------- jeu des paires ---------- */
  function startPaires(subj) {
    stopGame();
    var ps = shuffle(D[subj].paires).slice(0, 6), idx = ps.map(function (_, i) { return i; });
    var P = { L: shuffle(idx), R: shuffle(idx), l: null, r: null, found: {}, err: 0, bad: null, t0: Date.now() };
    G = { mode: "paires", subj: subj };
    S.view = "jeu"; chrome(subj);
    tick = setInterval(function () { var t = $("#p-time"); if (t) t.textContent = Math.floor((Date.now() - P.t0) / 1000) + " s"; }, 250);
    function choose(side, i) {
      if (P.found[i]) return;
      P[side] = P[side] === i ? null : i; P.bad = null;
      if (P.l != null && P.r != null) {
        if (P.l === P.r) P.found[P.l] = 1; else { P.err++; P.bad = [P.l, P.r]; }
        P.l = P.r = null;
      }
      if (Object.keys(P.found).length === ps.length) return finish();
      draw();
    }
    function finish() {
      var sec = Math.round((Date.now() - P.t0) / 1000), score = Math.max(50, 1000 - 8 * sec - 60 * P.err), key = "paires-" + subj;
      stopGame();
      if (!(S.best[key] >= score)) { S.best[key] = score; save(); }
      showResult({ title: NOM[subj] + " · Paires", score: nf(score), unit: "points · " + sec + " s, " + P.err + " erreur(s) · ton record : " + nf(S.best[key]), missed: [], subj: subj, again: function () { startPaires(subj); } });
    }
    function cell(side, i, txt) {
      var cls = P.found[i] ? "done" : P[side] === i ? "sel" : P.bad && P.bad[side === "l" ? 0 : 1] === i ? "err" : "";
      return h("button", { type: "button", class: cls, disabled: !!P.found[i], onclick: function () { choose(side, i); } }, txt);
    }
    function draw() {
      var rows = [];
      for (var k = 0; k < ps.length; k++) { rows.push(cell("l", P.L[k], ps[P.L[k]][0])); rows.push(cell("r", P.R[k], ps[P.R[k]][1])); }
      mountMain(
        h("div", { class: "hud" }, h("span", { class: "tag" }, NOM[subj] + " · Paires"), h("span", null, "Trouvées ", h("b", null, Object.keys(P.found).length), " / " + ps.length), h("span", null, "Erreurs ", h("b", null, P.err)), h("span", { id: "p-time", class: "grow" }, ""), btn("Quitter", function () { go("matiere", subj); }, "small")),
        h("p", { class: "lead" }, "Clique un terme à gauche, puis sa définition à droite."),
        h("div", { class: "pairs" }, rows));
    }
    draw();
  }

  /* ---------- démarrage ---------- */
  $("#brand").addEventListener("click", function () { go("accueil"); });
  $("#who").addEventListener("click", function () { go("classement"); var p = $("#pseudo"); if (p) p.focus(); });
  window.addEventListener("hashchange", function () { if (S.view === "jeu") return; readHash(); render(); });
  readHash(); render();
  netStart();
  /* un des serveurs ne garde pas les messages : on redit son score et l'état de la partie régulièrement */
  setInterval(function () { if (!NET.cs.length || document.hidden) return; pubStats(); if (isHost() && S.view !== "jeu") { NET.rs.seq++; send(topic("etat"), NET.rs, true); } }, 15000);
  window.addEventListener("beforeunload", function () { NET.cs.forEach(function (c) { try { c.end(true); } catch (e) { /* rien */ } }); });
})();
