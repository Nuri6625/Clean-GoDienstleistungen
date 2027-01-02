/* Clean&Go Berlin - v492 Public vs. Driver vs. Staff/Supervisor Strict Gatekeeper
   - Oeffentliche Besucher laden 0 KB an Mitarbeiter-, Fahrer-, Routen- & Admin-Dateien!
   - Fahrer (?driver=1..6 oder Fahrer-Session) laden NUR die Berlin-Karte + das isolierte Fahrer-Portal.
   - Mitarbeiter & Supervisor laden die volle Suite inkl. Live-Fahrer-Benachrichtigungen. */
(function(){
  "use strict";
  if (window.__cgV487StaffLoaderInit) return;
  window.__cgV487StaffLoaderInit = true;

  var VER = "498";
  var loaded = false;
  var pollTmr = 0;

  var AUTH_KEYS = [
    "cg_v242_wrk_idtok", "cg_v242_sup_idtok", "cg_v242_sup_tok",
    "cg_v246_keep_worker", "cg_v246_keep_supervisor",
    "cg_v246_reftok_worker", "cg_v246_reftok_supervisor",
    "cg_v208_worker_unlocked", "cg_worker_unlocked"
  ];

  function isDriverAccess(){
    try {
      if (/[?&]driver(?:=|\b)/i.test(location.search || "")) return true;
      if (sessionStorage.getItem("cg_v492_drv_idtok") || localStorage.getItem("cg_v492_drv_idtok") || localStorage.getItem("cg_v492_drv_reftok")) return true;
    } catch (_) {}
    return false;
  }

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

  function loadDriverOnlyNow(){
    if (loaded) return;
    loaded = true;
    clearInterval(pollTmr);
    document.documentElement.classList.add("cg-v492-driver-only");
    addCss("cg-v471-routes-css", "./core/cleango-v471-routes.css?v=" + VER);
    loadScriptsSeq([
      "./core/cleango-v471-routes.js?v=" + VER,
      "./core/cleango-v492-driver.js?v=" + VER
    ], 0);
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
      "./core/cleango-v474-perms.js?v=" + VER,
      "./core/cleango-v492-driver.js?v=" + VER
    ], 0);
  }

  window.CG_LOAD_STAFF_SUITE = loadStaffSuiteNow;

  /* 1) Fahrer-Portal hat Vorrang bei ?driver=... oder aktiver Fahrer-Session */
  if (isDriverAccess()) { loadDriverOnlyNow(); return; }

  /* 2) Mitarbeiter / Supervisor */
  if (hasStaffOrSupSession()) { loadStaffSuiteNow(); return; }

  /* 3) Oeffentlicher Besucher: 0 KB Ballast, wartet leicht auf spaeteren Login */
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