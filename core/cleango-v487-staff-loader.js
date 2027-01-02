/* Clean&Go Berlin - v487 Public vs. Staff/Supervisor Strict Gatekeeper
   - Oeffentliche Besucher laden 0 KB an Mitarbeiter-, Tourenplan- & Admin-Dateien!
   - Sobald Mitarbeiter- oder Supervisor-Login aktiv ist, werden alle 6 Pro-Module sauber nachgeladen. */
(function(){
  "use strict";
  if (window.__cgV487StaffLoaderInit) return;
  window.__cgV487StaffLoaderInit = true;

  var VER = "487";
  var loaded = false;
  var pollTmr = 0;

  var AUTH_KEYS = [
    "cg_v242_wrk_idtok", "cg_v242_sup_idtok", "cg_v242_sup_tok",
    "cg_v246_keep_worker", "cg_v246_keep_supervisor",
    "cg_v246_reftok_worker", "cg_v246_reftok_supervisor",
    "cg_v208_worker_unlocked", "cg_worker_unlocked"
  ];

  function hasStaffOrSupSession(){
    try {
      for (var i = 0; i < AUTH_KEYS.length; i++) {
        var k = AUTH_KEYS[i], v1 = sessionStorage.getItem(k), v2 = localStorage.getItem(k);
        if ((v1 && v1 !== "0" && v1 !== "false") || (v2 && v2 !== "0" && v2 !== "false")) return true;
      }
    } catch (_) {}
    var hdr = document.getElementById("cgHeader") || document.querySelector("header.site-header");
    if (hdr && /(?:Mitarbeiter|Admin)[\s\S]{0,24}Logout/i.test(String(hdr.textContent || ""))) return true;
    if (document.querySelector("#cgWorkerProModal.is-open, #cgSupervisorModal.is-open, #cgWpMultiDock.is-show")) return true;
    return false;
  }

  function applyEarlyPermsClasses(){
    try {
      var d = { routes: false, orderWorkflow: false, damagePhotos: false, customers: true, appointments: true, pins: true, deleteTools: true };
      var r = localStorage.getItem("cg_v474_sup_perms_v1"), p = r ? JSON.parse(r) : null;
      var c = document.documentElement.classList;
      var g = function(k){ return (p && typeof p[k] === "boolean") ? p[k] : d[k]; };
      c.toggle("cg-perm-no-routes", !g("routes"));
      c.toggle("cg-perm-no-workflow", !g("orderWorkflow"));
      c.toggle("cg-perm-no-damage", !g("damagePhotos"));
      c.toggle("cg-perm-no-customers", !g("customers"));
      c.toggle("cg-perm-no-appointments", !g("appointments"));
      c.toggle("cg-perm-no-pins", !g("pins"));
      c.toggle("cg-perm-no-deltools", !g("deleteTools"));
    } catch (_) {}
  }

  function addCss(id, href){
    if (document.getElementById(id)) return;
    var l = document.createElement("link"); l.id = id; l.rel = "stylesheet"; l.href = href;
    (document.head || document.documentElement).appendChild(l);
  }

  function loadScriptsSeq(urls, idx){
    if (idx >= urls.length) return;
    var s = document.createElement("script"); s.src = urls[idx]; s.async = false;
    s.onload = function(){ loadScriptsSeq(urls, idx + 1); };
    s.onerror = function(){ loadScriptsSeq(urls, idx + 1); };
    (document.head || document.documentElement).appendChild(s);
  }

  function loadStaffSuiteNow(){
    if (loaded) return;
    loaded = true;
    clearInterval(pollTmr);
    applyEarlyPermsClasses();
    addCss("cg-v468-pro-css",    "./core/cleango-v468-pro.css?v=" + VER);
    addCss("cg-v471-routes-css", "./core/cleango-v471-routes.css?v=" + VER);
    addCss("cg-v474-perms-css",  "./core/cleango-v474-perms.css?v=" + VER);
    loadScriptsSeq([
      "./core/cleango-v468-pro.js?v=" + VER,
      "./core/cleango-v471-routes.js?v=" + VER,
      "./core/cleango-v474-perms.js?v=" + VER
    ], 0);
  }

  window.CG_LOAD_STAFF_SUITE = loadStaffSuiteNow;

  if (hasStaffOrSupSession()) { loadStaffSuiteNow(); return; }

  try {
    var origSet = Storage.prototype.setItem;
    Storage.prototype.setItem = function(k, v){
      origSet.apply(this, arguments);
      if (!loaded && AUTH_KEYS.indexOf(k) !== -1 && v && v !== "0" && v !== "false") setTimeout(loadStaffSuiteNow, 20);
    };
  } catch (_) {}

  window.addEventListener("storage", function(ev){
    if (!loaded && ev && AUTH_KEYS.indexOf(ev.key) !== -1 && hasStaffOrSupSession()) loadStaffSuiteNow();
  });
  pollTmr = setInterval(function(){
    if (loaded) { clearInterval(pollTmr); return; }
    if (hasStaffOrSupSession()) loadStaffSuiteNow();
  }, 1500);
})();