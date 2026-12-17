/* Nouveaux exercices Kubernetes et assembleur : mêmes bases que les questions des sujets, autres cas. */
(function () {
  "use strict";
  var D = window.DATA, V = window.VAR || {};
  ["k8s", "asm"].forEach(function (s) {
    var base = D[s].qcm.slice();
    (V[s] || []).forEach(function (v) {
      var src = base[v.src];
      if (!src || src.hors || !v.q || !v.e || !Array.isArray(v.c) || v.c.length !== 4) return;
      var o = { q: v.q, c: v.c, e: v.e, ch: src.ch, ds: true, vr: true };
      if (v.code) o.code = v.code;
      D[s].qcm.push(o);
    });
  });
})();
