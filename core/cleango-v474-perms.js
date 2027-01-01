/* Clean&Go Berlin - v474 Supervisor Admin-Rechte & Mitarbeiter-Modulsteuerung
   - Zukunftssicher erweiterbar ueber CATALOG (neue Funktionen einfach als 1 Eintrag anhaengen)
   - Basis (Preisrechner, Angebot senden, Terminbestaetigung) bleibt IMMER aktiv
   - Defaults: Kunden/Termine/Pins = EIN | Tourenplan, 4-Stufen-Status/Maps, Schadensfotos = AUS
   - Automatisch ueber Firebase-Cloud-Sync auf alle Mitarbeiter-Geraete synchronisiert! */
(function(){
  "use strict";
  if (window.__cgV474PermsInit) return;
  window.__cgV474PermsInit = true;

  var PERMS_KEY = "cg_v474_sup_perms_v1";

  /* ZENTRALER MODUL-KATALOG (fuer kuenftige Funktionen beliebig erweiterbar) */
  var CATALOG = [
    { id: "routes",        group: "pro",  def: false, cls: "cg-perm-no-routes",       ico: "\uD83D\uDE90" },
    { id: "orderWorkflow", group: "pro",  def: false, cls: "cg-perm-no-workflow",     ico: "\uD83D\uDDFA\uFE0F" },
    { id: "damagePhotos",  group: "pro",  def: false, cls: "cg-perm-no-damage",       ico: "\uD83D\uDCF8" },
    { id: "customers",     group: "core", def: true,  cls: "cg-perm-no-customers",    ico: "\uD83D\uDC65" },
    { id: "appointments",  group: "core", def: true,  cls: "cg-perm-no-appointments", ico: "\uD83D\uDCC5" },
    { id: "pins",          group: "core", def: true,  cls: "cg-perm-no-pins",         ico: "\uD83D\uDCCC" }
  ];

  var I18N = {
    de: {
      secTitle: "\uD83D\uDEE1\uFE0F Mitarbeiter-Module & Rechte (Admin)",
      secSub: "Steuert sofort auf allen Ger\u00E4ten, welche Funktionen Mitarbeiter nutzen d\u00FCrfen.",
      baseBadge: "\u2705 Basis immer aktiv: Preisrechner \u00B7 Angebot senden \u00B7 Terminbest\u00E4tigung",
      grpPro: "Neue Funktionen (Standard: AUS)",
      grpCore: "Bestehende Bereiche (Standard: EIN)",
      pMin: "\uD83D\uDD12 Nur Preisrechner",
      pStd: "\u2728 Standard",
      pAll: "\uD83D\uDE80 Alle EIN",
      stateOn: "EIN",
      stateOff: "AUS",
      savedToast: "\uD83D\uDEE1\uFE0F Mitarbeiter-Rechte aktualisiert & synchronisiert",
      lockedMsg: "\uD83D\uDD12 Diese Funktion ist aktuell vom Supervisor deaktiviert.",
      mods: {
        routes:        { n: "Tourenplan & Routen",                 d: "1\u20136 Wagen, ETA, Fahrer-WhatsApp & 1-Seiten-PDF" },
        orderWorkflow: { n: "4-Stufen-Status & 1-Klick-Maps",      d: "Abholung/W\u00E4sche/Bereit/Bezahlt + Routen-Symbol" },
        damagePhotos:  { n: "Schadens-Notiz & Beweisfotos",        d: "Vorher-Dokumentation mit bis zu 3 Fotos pro Auftrag" },
        customers:     { n: "Kundenliste & Kundenaufnahme",        d: "Kundendatenbank, Kunden-PDF/Excel & Kunden-Auswahl" },
        appointments:  { n: "Termine & Terminkalender",            d: "Termin-Verwaltung, Terminplan-PDF & Kalender-Buttons" },
        pins:          { n: "Multi-Pins / Pin-Dock",               d: "Schnell-Pins f\u00FCr parallele Auftr\u00E4ge & Tages-Filter" }
      }
    },
    tr: {
      secTitle: "\uD83D\uDEE1\uFE0F \u00C7al\u0131\u015Fan Mod\u00FClleri & Yetkiler (Admin)",
      secSub: "\u00C7al\u0131\u015Fanlar\u0131n hangi \u00F6zellikleri kullanabilece\u011Fini t\u00FCm cihazlarda an\u0131nda y\u00F6netir.",
      baseBadge: "\u2705 Temel her zaman aktif: Fiyat Hesaplay\u0131c\u0131 \u00B7 Teklif G\u00F6nder \u00B7 Randevu Onay\u0131",
      grpPro: "Yeni \u00D6zellikler (Varsay\u0131lan: KAPALI)",
      grpCore: "Mevcut B\u00F6l\u00FCmler (Varsay\u0131lan: A\u00C7IK)",
      pMin: "\uD83D\uDD12 Sadece Hesaplay\u0131c\u0131",
      pStd: "\u2728 Standart",
      pAll: "\uD83D\uDE80 T\u00FCm\u00FC A\u00C7IK",
      stateOn: "A\u00C7IK",
      stateOff: "KAPALI",
      savedToast: "\uD83D\uDEE1\uFE0F \u00C7al\u0131\u015Fan yetkileri g\u00FCncellendi & senkronize edildi",
      lockedMsg: "\uD83D\uDD12 Bu \u00F6zellik \u015Fu anda Supervisor taraf\u0131ndan kapal\u0131.",
      mods: {
        routes:        { n: "Rota Plan\u0131 & Turlar",              d: "1\u20136 Ara\u00E7, ETA, \u015Eof\u00F6r WhatsApp & 1 Sayfa PDF" },
        orderWorkflow: { n: "4 A\u015Famal\u0131 Durum & Navigasyon",d: "Al\u0131m/Y\u0131kama/Haz\u0131r/\u00D6dendi + 1-T\u0131k Harita" },
        damagePhotos:  { n: "Hasar Notu & Kan\u0131t Foto\u011Fraflar\u0131", d: "Sipari\u015F ba\u015F\u0131na 3 foto\u011Frafa kadar \u00F6n kay\u0131t" },
        customers:     { n: "M\u00FC\u015Fteri Listesi & Kay\u0131t",d: "M\u00FC\u015Fteri veritaban\u0131, PDF/Excel & se\u00E7im" },
        appointments:  { n: "Randevular & Takvim",                 d: "Randevu y\u00F6netimi, PDF plan & takvim butonlar\u0131" },
        pins:          { n: "Multi-Pin / Pin Men\u00FCs\u00FC",    d: "Paralel sipari\u015Fler i\u00E7in h\u0131zl\u0131 pinler" }
      }
    },
    en: {
      secTitle: "\uD83D\uDEE1\uFE0F Staff Modules & Permissions (Admin)",
      secSub: "Instantly controls across all devices which features staff members may use.",
      baseBadge: "\u2705 Always active (Basic): Price Calculator \u00B7 Send Offer \u00B7 Confirm Appointment",
      grpPro: "New Pro Features (Default: OFF)",
      grpCore: "Existing Areas (Default: ON)",
      pMin: "\uD83D\uDD12 Calculator Only",
      pStd: "\u2728 Default",
      pAll: "\uD83D\uDE80 Enable All",
      stateOn: "ON",
      stateOff: "OFF",
      savedToast: "\uD83D\uDEE1\uFE0F Staff permissions updated & synced",
      lockedMsg: "\uD83D\uDD12 This feature is currently disabled by the Supervisor.",
      mods: {
        routes:        { n: "Route Planner & Tours",       d: "1\u20136 vans, live ETA, driver WhatsApp & 1-page PDF" },
        orderWorkflow: { n: "4-Stage Status & 1-Click Maps", d: "Pickup/Washing/Ready/Paid + direct navigation" },
        damagePhotos:  { n: "Damage Note & Evidence Photos", d: "Pre-wash documentation with up to 3 photos" },
        customers:     { n: "Customer List & Intake",      d: "Customer database, PDF/Excel & customer picker" },
        appointments:  { n: "Appointments & Calendar",     d: "Appointment manager, schedule PDF & calendar buttons" },
        pins:          { n: "Multi-Pins / Pin Dock",       d: "Quick pins for parallel orders & daily filter" }
      }
    }
  };

  function getLang(){
    try {
      if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") {
        var l0 = String(window.CG_I18N_V190.getLang() || "").slice(0, 2).toLowerCase();
        if (l0 === "tr" || l0 === "en" || l0 === "de") return l0;
      }
    } catch (_) {}
    var l = String(document.documentElement.getAttribute("lang") || "de").slice(0, 2).toLowerCase();
    return (l === "tr" || l === "en") ? l : "de";
  }
  function T(){ return I18N[getLang()] || I18N.de; }
  function esc(s){ return String(s || "").replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }

  function toast(msg){
    var box = document.getElementById("cgV468Toast");
    if (!box) {
      box = document.createElement("div");
      box.id = "cgV468Toast";
      box.className = "cg-v468-toast";
      document.body.appendChild(box);
    }
    box.innerHTML = "<span>" + esc(msg) + "</span>";
    box.classList.add("is-on");
    clearTimeout(box.__tmr);
    box.__tmr = setTimeout(function(){ box.classList.remove("is-on"); }, 2800);
  }

  /* ================= 1) RECHTE LESEN / SPEICHERN / ANWENDEN ================= */
  function defaultPerms(){
    var o = {};
    for (var i = 0; i < CATALOG.length; i++) o[CATALOG[i].id] = !!CATALOG[i].def;
    return o;
  }
  function getPerms(){
    var base = defaultPerms();
    try {
      var raw = localStorage.getItem(PERMS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          for (var i = 0; i < CATALOG.length; i++) {
            var id = CATALOG[i].id;
            if (typeof parsed[id] === "boolean") base[id] = parsed[id];
          }
        }
      }
    } catch (_) {}
    return base;
  }
  function isEnabled(id){
    var p = getPerms();
    return p[id] !== false;
  }
  function savePerms(next, showToast){
    var clean = defaultPerms();
    for (var i = 0; i < CATALOG.length; i++) {
      var id = CATALOG[i].id;
      if (next && typeof next[id] === "boolean") clean[id] = next[id];
    }
    clean.updatedAt = Date.now();
    try { localStorage.setItem(PERMS_KEY, JSON.stringify(clean)); } catch (_) {}
    applyPermsToDom();
    if (showToast) toast(T().savedToast);
  }

  function applyPermsToDom(){
    var p = getPerms();
    var cl = document.documentElement.classList;
    for (var i = 0; i < CATALOG.length; i++) {
      var item = CATALOG[i];
      cl.toggle(item.cls, !p[item.id]);
    }
    // Geoeffnete Modals sofort schliessen, wenn Modul gerade deaktiviert wurde
    if (!p.routes) {
      var rm = document.getElementById("cgV471RouteModal");
      if (rm) rm.remove();
    }
    if (!p.damagePhotos) {
      var dm = document.getElementById("cgV468DamageModal");
      if (dm) dm.remove();
    }
    if (!p.orderWorkflow) {
      var sp = document.getElementById("cgV468StagePop");
      if (sp) sp.classList.remove("is-open");
    }
    tagStaffActionControls();
    refreshAdminPanels();
  }

  /* ================= 2) KUNDEN- & TERMIN-STEUERELEMENTE IM MITARBEITER-BEREICH MARKIEREN =================
     WICHTIG: "Angebot an Kunden senden" & "Terminbestaetigung" bleiben als Basic IMMER unangetastet! */
  function tagStaffActionControls(){
    var roots = document.querySelectorAll("#cgWorkerProModal, #cgWpMultiDock");
    for (var r = 0; r < roots.length; r++) {
      var root = roots[r];
      var btns = root.querySelectorAll("button, a");
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (!b || b.id === "cgV473WpRouteBtn" || b.id === "cgV471DockRouteBtn" || b.closest(".cg-v468-obar, .cg-v468-wpstrip, #cgV474AdminBox")) continue;
        var txt = String(b.textContent || "").replace(/\s+/g, " ").trim();
        var idc = String((b.id || "") + " " + (b.className || "") + " " + (b.getAttribute("title") || "") + " " + (b.getAttribute("aria-label") || ""));

        // Basic-Aktionen (NIEMALS sperren!): Angebot senden & Terminbestaetigung senden
        if (/Angebot\s+an\s+Kunden|Terminbest\u00E4tig|Randevu\s+Onay|Teklif\s+G\u00F6nder|Send\s+Offer|Confirm\s+Appoint/i.test(txt)) continue;

        // Termin-Bereich / Kalender-Buttons
        if (/(?:cgV323|openAppt|apptBtn|cgFsAppt|data-fs-appt)/i.test(idc) || b.hasAttribute("data-fs-appt") ||
            /^(?:\uD83D\uDCC5|\uD83D\uDDD3\uFE0F?)?\s*(?:Termine|Terminplan|Termin\s+anlegen|Terminkalender|Randevular|Appointments)(?:\s*\(\d+\))?$/i.test(txt)) {
          b.setAttribute("data-cg-perm-grp", "appointments");
          continue;
        }

        // Kunden-Verwaltung / Kundenliste / Kundenaufnahme
        if (/(?:cgV327|openCust|custList|custModal|cgWpCustPick|cgWpLoadCust)/i.test(idc) ||
            /^(?:\uD83D\uDC65|\uD83D\uDC64|\uD83D\uDCCB)?\s*(?:Kunden|Kundenliste|Kunde\s+w\u00E4hlen|Kunde\s+laden|Kunde\s+speichern|Neuer\s+Kunde|M\u00FC\u015Fteriler|M\u00FC\u015Fteri\s+Listesi|Customers)(?:\s*\(\d+\))?$/i.test(txt)) {
          b.setAttribute("data-cg-perm-grp", "customers");
        }
      }
    }
  }

  /* ================= 3) SUPERVISOR ADMIN-PANEL (SCHALTER-UI) ================= */
  function isSupervisorLoggedIn(){
    try {
      return !!(localStorage.getItem("cg_v242_sup_tok") || localStorage.getItem("cg_v242_sup_idtok") ||
                sessionStorage.getItem("cg_v242_sup_tok") || sessionStorage.getItem("cg_v242_sup_idtok"));
    } catch (_) { return false; }
  }

  function buildAdminCardHtml(){
    var tr = T();
    var p  = getPerms();

    function renderGroup(grpId, title){
      var rows = CATALOG.filter(function(m){ return m.group === grpId; }).map(function(m){
        var meta = (tr.mods && tr.mods[m.id]) || { n: m.id, d: "" };
        var on = !!p[m.id];
        return '<label class="cg-v474-row' + (on ? ' is-on' : '') + '">' +
          '<div class="cg-v474-rl">' +
            '<span class="cg-v474-ico">' + m.ico + '</span>' +
            '<div class="cg-v474-txt"><strong>' + esc(meta.n) + '</strong><small>' + esc(meta.d) + '</small></div>' +
          '</div>' +
          '<div class="cg-v474-rr">' +
            '<span class="cg-v474-st">' + esc(on ? tr.stateOn : tr.stateOff) + '</span>' +
            '<input type="checkbox" class="cg-v474-chk" data-perm-id="' + esc(m.id) + '"' + (on ? ' checked' : '') + '>' +
            '<span class="cg-v474-sw" aria-hidden="true"><i></i></span>' +
          '</div>' +
        '</label>';
      }).join("");
      return '<div class="cg-v474-grp"><div class="cg-v474-glbl">' + esc(title) + '</div>' + rows + '</div>';
    }

    return '<div class="cg-v474-hd">' +
        '<div><h4>' + esc(tr.secTitle) + '</h4><p>' + esc(tr.secSub) + '</p></div>' +
      '</div>' +
      '<div class="cg-v474-base">' + esc(tr.baseBadge) + '</div>' +
      '<div class="cg-v474-presets">' +
        '<button type="button" class="cg-v474-pbtn" data-perm-preset="min">' + esc(tr.pMin) + '</button>' +
        '<button type="button" class="cg-v474-pbtn" data-perm-preset="std">' + esc(tr.pStd) + '</button>' +
        '<button type="button" class="cg-v474-pbtn is-all" data-perm-preset="all">' + esc(tr.pAll) + '</button>' +
      '</div>' +
      renderGroup("pro", tr.grpPro) +
      renderGroup("core", tr.grpCore);
  }

  function wireAdminCard(card){
    card.querySelectorAll("[data-perm-id]").forEach(function(inp){
      inp.addEventListener("change", function(){
        var p = getPerms();
        p[inp.getAttribute("data-perm-id")] = !!inp.checked;
        savePerms(p, true);
      });
    });
    card.querySelectorAll("[data-perm-preset]").forEach(function(btn){
      btn.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        var pr = btn.getAttribute("data-perm-preset");
        var next = defaultPerms();
        if (pr === "min") {
          CATALOG.forEach(function(m){ next[m.id] = false; });
        } else if (pr === "all") {
          CATALOG.forEach(function(m){ next[m.id] = true; });
        }
        savePerms(next, true);
      });
    });
  }

  function refreshAdminPanels(){
    var cards = document.querySelectorAll(".cg-v474-adminbox");
    for (var i = 0; i < cards.length; i++) {
      cards[i].innerHTML = buildAdminCardHtml();
      wireAdminCard(cards[i]);
    }
  }

  /* Supervisor-Menue finden & Admin-Schalter sicher einhaengen (NIE auf Login-Fenster!) */
  var isInjecting = false;
  function findSupervisorContainers(){
    var out = [];
    var candidates = [
      document.getElementById("cgSupervisorModal"),
      document.getElementById("cgV387HubOverlay")
    ];
    // Auch generische sichtbare Supervisor-Modals pruefen (ausser Login-Modal #cgV242SupModal)
    document.querySelectorAll('[id*="Sup" i], [id*="Supervisor" i]').forEach(function(el){
      if (el.id === "cgV242SupModal" || el.id === "cgV474AdminModal") return;
      if (candidates.indexOf(el) === -1) candidates.push(el);
    });

    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (!el) continue;
      // Niemals in ein reines Passwort-Login-Fenster einhaengen!
      var hasVisiblePwd = false;
      var pwds = el.querySelectorAll('input[type="password"]');
      for (var p = 0; p < pwds.length; p++) {
        if (pwds[p].offsetParent !== null) { hasVisiblePwd = true; break; }
      }
      if (hasVisiblePwd && !isSupervisorLoggedIn()) continue;

      var isVisible = el.classList.contains("is-open") || el.classList.contains("open") || (el.offsetParent !== null);
      if (!isVisible && el.id !== "cgSupervisorModal") continue;

      var body = el.querySelector(".modal-body, .sup-body, .cg-sup-body, .cg-v387-body, .cg-modal-body, .sheet-body") ||
                 el.querySelector(".modal-card, .modal-content, .cg-v387-card, .sup-card") || el;
      if (body && out.indexOf(body) === -1) out.push(body);
    }
    return out;
  }

  function injectIntoSupervisorMenus(){
    if (isInjecting) return;
    isInjecting = true;
    try {
      var hosts = findSupervisorContainers();
      for (var i = 0; i < hosts.length; i++) {
        var host = hosts[i];
        var box = host.querySelector(".cg-v474-adminbox");
        if (!box) {
          box = document.createElement("section");
          box.className = "cg-v474-adminbox";
          box.id = "cgV474AdminBox";
          box.innerHTML = buildAdminCardHtml();
          wireAdminCard(box);
          // Direkt ganz oben im Supervisor-Inhalt platzieren, damit der Admin es sofort sieht!
          var firstSec = host.querySelector("section, .sup-sec, .card, .cg-v387-grid, .sup-grid");
          if (firstSec && firstSec.parentElement === host) host.insertBefore(box, firstSec);
          else host.insertBefore(box, host.firstChild);
        }
      }
    } finally {
      isInjecting = false;
    }
  }

  /* Eigenstaendiges Admin-Modal fuer direkten Aufruf (z.B. falls Supervisor-Button genutzt wird) */
  function openAdminPanelModal(){
    var ov = document.getElementById("cgV474AdminModal");
    if (ov) ov.remove();
    ov = document.createElement("div");
    ov.id = "cgV474AdminModal";
    ov.className = "cg-v474-ov";
    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    ov.innerHTML = '<div class="cg-v474-mdlg"><button type="button" class="cg-v474-mx" aria-label="Close">\u2715</button><section class="cg-v474-adminbox"></section></div>';
    document.body.appendChild(ov);
    ov.querySelector(".cg-v474-mdlg").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector(".cg-v474-mx").addEventListener("click", function(){ ov.remove(); });
    var box = ov.querySelector(".cg-v474-adminbox");
    box.innerHTML = buildAdminCardHtml();
    wireAdminCard(box);
  }

  /* Globale API fuer alle Module (v468, v471, v473 & kuenftige Features!) */
  window.CG_STAFF_PERMS = {
    KEY: PERMS_KEY,
    CATALOG: CATALOG,
    get: getPerms,
    set: savePerms,
    isEnabled: isEnabled,
    apply: applyPermsToDom,
    lockedMessage: function(){ return T().lockedMsg; },
    openAdminPanel: openAdminPanelModal
  };

  /* ================= 4) SYNCHRONER OBSERVER (0ms VERZOEGERUNG!) ================= */
  try {
    new MutationObserver(function(muts){
      if (isInjecting) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (!t || (t.closest && t.closest(".cg-v474-adminbox, #cgV474AdminModal"))) continue;
        if (t.id === "cgSupervisorModal" || t.id === "cgV387HubOverlay" || t.id === "cgWorkerProModal" || t.id === "cgWpMultiDock" ||
            (t.closest && t.closest("#cgSupervisorModal, #cgV387HubOverlay, #cgWorkerProModal, #cgWpMultiDock"))) {
          tagStaffActionControls();
          injectIntoSupervisorMenus();
          break;
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
  } catch (_) {}

  window.addEventListener("storage", function(ev){
    if (ev && ev.key === PERMS_KEY) applyPermsToDom();
  });

  function boot(){
    applyPermsToDom();
    injectIntoSupervisorMenus();
    setTimeout(function(){ tagStaffActionControls(); injectIntoSupervisorMenus(); }, 400);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();