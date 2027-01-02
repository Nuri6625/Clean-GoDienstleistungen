/* Clean&Go Berlin - v478 Mitarbeiter-Pro-Suite (Crash-frei, 0 Auto-Reload, 0 Observer-Schleife)
   - Unsichtbarer Firebase Auto-Sync (ohne automatisches location.reload -> Splash laedt nie 2x!)
   - 4-Stufen-Status, Schadens-/Vorher-Notiz mit Beweisfotos (max. 3), 1-Klick-Maps
   - DE / TR / EN · Hell & Dunkel · Desktop/Laptop, S26 Ultra & iPhone 13 Pro */
(function(){
  "use strict";
  if (window.__cgV478ProSuiteInit) return;
  window.__cgV478ProSuiteInit = true;
  window.__cgV470ProSuiteInit = true;
  window.__cgV469ProSuiteInit = true;
  window.__cgV468ProSuiteInit = true;

  var DB_BASE_URL = "https://cleangoberlin-645e4-default-rtdb.europe-west1.firebasedatabase.app";
  var SYNC_NODE   = "/cg_team_sync/prod_v2.json";
  var REFRESH_URL = "https://securetoken.googleapis.com/v1/token?key=";

  var META_KEY    = "cg_v468_order_meta_v1";
  var SYNC_TS_KEY = "cg_v468_sync_ts_v1";
  var LEGACY_PURGE_KEYS = [
    "cg_v337_appointments_v1", "cg_v336_local_appointments_v1", "cg_v335_appt_v1", "cg_v333_local_appointments_v1",
    "cg_v337_customers_v1",    "cg_v336_local_customers_v1",    "cg_v335_cust_v1", "cg_v333_local_customers_v1",
    "cg_v468_sync_cfg_v1",     "cg_v472_demo_seeded_v1"
  ];
  var SYNC_KEYS = [
    "cg_v208_worker_multi_v1",
    "cg_v338_appointments_v1",
    "cg_v338_customers_v1",
    "cg_v346_wa_by_cust_v1",
    "cg_v347_phones_by_cust_v1",
    "cg_v352_phones_v1",
    "cg_v452_cust_seq_v1",
    "cg_v471_routes_v1",
    "cg_v474_sup_perms_v1",
    "cg_v475_demo_state_v1",
    "cg_v476_cust_clear_ts",
    "cg_v477_clean_v1",
    META_KEY
  ];

  var I18N = {
    de: {
      stages: [
        { id: "pickup",    ico: "\uD83D\uDE90", lbl: "Abholung",            short: "Abholung" },
        { id: "washing",   ico: "\uD83E\uDEE7", lbl: "In W\u00E4sche",      short: "W\u00E4sche" },
        { id: "ready",     ico: "\u2705",       lbl: "Lieferbereit",        short: "Bereit" },
        { id: "delivered", ico: "\uD83D\uDCB0", lbl: "Geliefert & Bezahlt", short: "Bezahlt" }
      ],
      routeTip: "Navigation starten (Maps)",
      routeBtn: "Route",
      noAddrMsg: "Keine Adresse f\u00FCr diesen Auftrag hinterlegt.",
      dmgBtn: "Schaden / Fotos",
      dmgTitle: "\uD83D\uDCF8 Vorher-Notiz & Schadensfotos",
      dmgSub: "Interne Beweissicherung bei Abholung (Schutz gegen Reklamationen)",
      dmgTagsLbl: "Schnell-Auswahl (Antippen):",
      dmgTags: ["Brandfleck", "Fransenriss / Kante", "Urinfleck / Geruch", "Farbbluten / Ausbleichung", "Motten / Riss", "Wasserschaden"],
      dmgNoteLbl: "Interne Schadens- / Vorher-Notiz",
      dmgNotePh: "z.B. Alter Rotweinfleck vorne rechts, Fransen an linker Kante bereits lose...",
      dmgPhotoLbl: "Beweisfotos (max. 3 \u00B7 automatisch komprimiert)",
      dmgCamBtn: "\uD83D\uDCF7 Foto aufnehmen",
      dmgGalBtn: "\uD83D\uDDBC\uFE0F Galerie",
      dmgEmpty: "Noch keine Beweisfotos gespeichert.",
      dmgMax: "Maximal 3 Fotos pro Auftrag.",
      dmgSave: "\uD83D\uDCBE Speichern",
      dmgClose: "Schlie\u00DFen",
      dmgSaved: "Schadens-Notiz & Fotos gespeichert",
      dmgDocAt: "Dokumentiert:",
      syncBtn: "Sync",
      syncTip: "Jetzt aktualisieren & synchronisieren",
      syncBusy: "\u2601\uFE0F Synchronisiere...",
      syncOk: "\u2601\uFE0F Synchronisiert",
      syncUpToDate: "\u2601\uFE0F Alles aktuell",
      syncPulled: "\u2601\uFE0F Neue Team-Daten empfangen",
      syncReloadBtn: "\u21BB Ansicht aktualisieren",
      syncOffline: "\u2601\uFE0F Offline \u2013 wird sp\u00E4ter synchronisiert",
      syncErr: "\u2601\uFE0F Abgleich kurz fehlgeschlagen",
      statusUpdated: "Status aktualisiert:"
    },
    tr: {
      stages: [
        { id: "pickup",    ico: "\uD83D\uDE90", lbl: "Al\u0131m",            short: "Al\u0131m" },
        { id: "washing",   ico: "\uD83E\uDEE7", lbl: "Y\u0131kamada",        short: "Y\u0131kama" },
        { id: "ready",     ico: "\u2705",       lbl: "Teslime Haz\u0131r",   short: "Haz\u0131r" },
        { id: "delivered", ico: "\uD83D\uDCB0", lbl: "Teslim & \u00D6dendi", short: "\u00D6dendi" }
      ],
      routeTip: "Navigasyonu ba\u015Flat (Haritalar)",
      routeBtn: "Rota",
      noAddrMsg: "Bu sipari\u015F i\u00E7in adres kay\u0131tl\u0131 de\u011Fil.",
      dmgBtn: "Hasar / Foto",
      dmgTitle: "\uD83D\uDCF8 \u00D6nceki Durum & Hasar Foto\u011Fraflar\u0131",
      dmgSub: "Teslim al\u0131rken i\u00E7 kan\u0131t kayd\u0131",
      dmgTagsLbl: "H\u0131zl\u0131 Se\u00E7im (Dokun):",
      dmgTags: ["Yan\u0131k lekesi", "Sa\u00E7ak / kenar y\u0131rt\u0131\u011F\u0131", "\u0130drar lekesi / koku", "Renk akmas\u0131 / solma", "G\u00FCve / y\u0131rt\u0131k", "Su hasar\u0131"],
      dmgNoteLbl: "\u0130\u00E7 Hasar / \u00D6nceki Durum Notu",
      dmgNotePh: "\u00D6rn. Sa\u011F \u00F6nde eski leke...",
      dmgPhotoLbl: "Kan\u0131t Foto\u011Fraflar\u0131 (maks. 3)",
      dmgCamBtn: "\uD83D\uDCF7 Foto\u011Fraf \u00C7ek",
      dmgGalBtn: "\uD83D\uDDBC\uFE0F Galeri",
      dmgEmpty: "Hen\u00FCz kan\u0131t foto\u011Fraf\u0131 eklenmedi.",
      dmgMax: "En fazla 3 foto\u011Fraf.",
      dmgSave: "\uD83D\uDCBE Kaydet",
      dmgClose: "Kapat",
      dmgSaved: "Hasar notu & foto\u011Fraflar kaydedildi",
      dmgDocAt: "Kay\u0131t:",
      syncBtn: "Senk",
      syncTip: "\u015Eimdi g\u00FCncelle & senkronize et",
      syncBusy: "\u2601\uFE0F Senkronize ediliyor...",
      syncOk: "\u2601\uFE0F Senkronize edildi",
      syncUpToDate: "\u2601\uFE0F Her \u015Fey g\u00FCncel",
      syncPulled: "\u2601\uFE0F Yeni ekip verileri al\u0131nd\u0131",
      syncReloadBtn: "\u21BB G\u00F6r\u00FCn\u00FCm\u00FC Yenile",
      syncOffline: "\u2601\uFE0F \u00C7evrimd\u0131\u015F\u0131",
      syncErr: "\u2601\uFE0F Senkronizasyon ge\u00E7ici olarak ba\u015Far\u0131s\u0131z",
      statusUpdated: "Durum g\u00FCncellendi:"
    },
    en: {
      stages: [
        { id: "pickup",    ico: "\uD83D\uDE90", lbl: "Pickup",           short: "Pickup" },
        { id: "washing",   ico: "\uD83E\uDEE7", lbl: "Washing",          short: "Washing" },
        { id: "ready",     ico: "\u2705",       lbl: "Ready",            short: "Ready" },
        { id: "delivered", ico: "\uD83D\uDCB0", lbl: "Delivered & Paid", short: "Paid" }
      ],
      routeTip: "Start navigation (Maps)",
      routeBtn: "Route",
      noAddrMsg: "No address saved for this order.",
      dmgBtn: "Damage / Photos",
      dmgTitle: "\uD83D\uDCF8 Pre-Wash Note & Damage Photos",
      dmgSub: "Internal pickup documentation",
      dmgTagsLbl: "Quick tags (tap):",
      dmgTags: ["Burn mark", "Fringe / edge tear", "Urine stain / odor", "Color bleed / fade", "Moth / tear", "Water damage"],
      dmgNoteLbl: "Internal Damage / Pre-Condition Note",
      dmgNotePh: "e.g. Old wine stain front right...",
      dmgPhotoLbl: "Evidence photos (max 3)",
      dmgCamBtn: "\uD83D\uDCF7 Take Photo",
      dmgGalBtn: "\uD83D\uDDBC\uFE0F Gallery",
      dmgEmpty: "No evidence photos saved yet.",
      dmgMax: "Maximum 3 photos per order.",
      dmgSave: "\uD83D\uDCBE Save",
      dmgClose: "Close",
      dmgSaved: "Damage note & photos saved",
      dmgDocAt: "Documented:",
      syncBtn: "Sync",
      syncTip: "Refresh & sync now",
      syncBusy: "\u2601\uFE0F Syncing...",
      syncOk: "\u2601\uFE0F Synced",
      syncUpToDate: "\u2601\uFE0F Up to date",
      syncPulled: "\u2601\uFE0F New team data received",
      syncReloadBtn: "\u21BB Refresh View",
      syncOffline: "\u2601\uFE0F Offline",
      syncErr: "\u2601\uFE0F Sync temporarily unavailable",
      statusUpdated: "Status updated:"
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

  function safeReloadNoSplash(){
    try { sessionStorage.setItem("cg_v478_skip_splash", String(Date.now())); } catch (_) {}
    location.reload();
  }

  function toast(msg, actionLabel, actionFn){
    var box = document.getElementById("cgV468Toast");
    if (!box) {
      box = document.createElement("div");
      box.id = "cgV468Toast";
      box.className = "cg-v468-toast";
      document.body.appendChild(box);
    }
    box.innerHTML = "<span>" + esc(msg) + "</span>";
    if (actionLabel && typeof actionFn === "function") {
      var ab = document.createElement("button");
      ab.type = "button";
      ab.className = "cg-v468-toast-act";
      ab.textContent = actionLabel;
      ab.addEventListener("click", function(){ box.classList.remove("is-on"); actionFn(); });
      box.appendChild(ab);
    }
    box.classList.add("is-on");
    clearTimeout(box.__tmr);
    box.__tmr = setTimeout(function(){ box.classList.remove("is-on"); }, actionLabel ? 8000 : 2800);
  }

  /* ================= 1) ORDER-META ================= */
  function readMetaMap(){
    try {
      var raw = localStorage.getItem(META_KEY);
      if (!raw) return {};
      var o = JSON.parse(raw);
      return (o && typeof o === "object" && !Array.isArray(o)) ? o : {};
    } catch (_) { return {}; }
  }
  function writeMetaMap(map){
    try { localStorage.setItem(META_KEY, JSON.stringify(map)); markLocalDirty(); } catch (_) {}
  }
  function getOrderMeta(key){
    var m = readMetaMap();
    return (key && m[key]) ? m[key] : { stage: "pickup", note: "", photos: [], updatedAt: 0 };
  }
  function setOrderMeta(key, patch){
    if (!key) return;
    var m = readMetaMap();
    var cur = m[key] || { stage: "pickup", note: "", photos: [], updatedAt: 0 };
    if (patch.stage !== undefined) cur.stage = patch.stage;
    if (patch.note !== undefined) cur.note = String(patch.note || "");
    if (patch.photos !== undefined) cur.photos = Array.isArray(patch.photos) ? patch.photos.slice(0, 3) : [];
    cur.updatedAt = Date.now();
    m[key] = cur;
    writeMetaMap(m);
    return cur;
  }

  /* ================= 2) NAVIGATION & DATEN ================= */
  function cleanAddr(a){
    var s = String(a || "").replace(/\s+/g, " ").trim();
    return (!s || s === "\u2014" || s === "-" || s.length < 3) ? "" : s;
  }
  function openNavigation(address){
    var addr = cleanAddr(address);
    if (!addr) { toast(T().noAddrMsg); return; }
    var query = /berlin|luckenwalde|\b\d{5}\b/i.test(addr) ? addr : (addr + ", Berlin");
    var url = /iPhone|iPad|iPod/i.test(navigator.userAgent || "")
      ? ("https://maps.apple.com/?q=" + encodeURIComponent(query))
      : ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query));
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }
  function getPinSessions(){
    try {
      var raw = localStorage.getItem("cg_v208_worker_multi_v1");
      if (!raw) return { list: [], active: 0 };
      var d = JSON.parse(raw);
      if (Array.isArray(d)) return { list: d, active: 0 };
      var list = d.sessions || d.list || d.items || d.customers || [];
      var act = (typeof d.activeIdx === "number") ? d.activeIdx : ((typeof d.active === "number") ? d.active : 0);
      return { list: Array.isArray(list) ? list : [], active: act };
    } catch (_) { return { list: [], active: 0 }; }
  }
  function extractPinAddr(s){
    if (!s || typeof s !== "object") return "";
    var direct = s.address || s.addr || s.customerAddress || s.street || s.location || "";
    if (cleanAddr(direct)) return cleanAddr(direct);
    var sub = s.order || s.data || s.form || s.customer || null;
    if (sub && typeof sub === "object") {
      var nested = sub.address || sub.addr || sub.street || sub.customerAddress || "";
      if (cleanAddr(nested)) return cleanAddr(nested);
    }
    return "";
  }
  function extractPinKey(s, idx){
    if (s && (s.id || s.uid || s.key)) return "pin:" + String(s.id || s.uid || s.key);
    var nm = s ? String(s.name || s.customerName || s.title || ("idx" + idx)).trim().toLowerCase().replace(/[^a-z0-9]+/g, "_") : ("idx" + idx);
    return "pin:" + idx + "_" + nm.slice(0, 24);
  }
  function getStoredAppointments(){
    var out = [], seen = {};
    ["cg_v338_appointments_v1", "cg_v337_appointments_v1", "cg_v336_local_appointments_v1"].forEach(function(k){
      try {
        var raw = localStorage.getItem(k);
        if (!raw) return;
        var arr = JSON.parse(raw);
        if (!Array.isArray(arr)) return;
        for (var i = 0; i < arr.length; i++) {
          var a = arr[i];
          if (!a || typeof a !== "object") continue;
          var id = String(a.id || ((a.dateIso || "") + "|" + (a.customer || "")));
          if (seen[id]) continue;
          seen[id] = true;
          out.push(a);
        }
      } catch (_) {}
    });
    return out;
  }

  /* ================= 3) 4-STUFEN-STATUS POPOVER ================= */
  var stagePop = null, stageAnchorEl = null;
  function closeStagePop(){ if (stagePop) stagePop.classList.remove("is-open"); stageAnchorEl = null; }
  function stageInfo(stageId){
    var list = T().stages;
    for (var i = 0; i < list.length; i++) if (list[i].id === stageId) return list[i];
    return list[0];
  }
  function openStagePicker(anchorEl, orderKey){
    if (stagePop && stagePop.classList.contains("is-open") && stageAnchorEl === anchorEl) { closeStagePop(); return; }
    if (!stagePop || !document.body.contains(stagePop)) {
      stagePop = document.createElement("div");
      stagePop.id = "cgV468StagePop";
      stagePop.className = "cg-v468-stagepop";
      stagePop.addEventListener("pointerdown", function(e){ e.stopPropagation(); }, false);
      stagePop.addEventListener("click", function(e){ e.stopPropagation(); }, false);
      document.body.appendChild(stagePop);
    }
    stageAnchorEl = anchorEl;
    var tr = T(), cur = getOrderMeta(orderKey).stage || "pickup";
    stagePop.innerHTML = "";
    tr.stages.forEach(function(st){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "cg-v468-stopt is-" + st.id + (st.id === cur ? " is-cur" : "");
      b.innerHTML = "<span>" + st.ico + " " + esc(st.lbl) + "</span>" + (st.id === cur ? "<b>\u2713</b>" : "");
      b.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        setOrderMeta(orderKey, { stage: st.id });
        closeStagePop();
        toast(tr.statusUpdated + " " + st.ico + " " + st.lbl);
        schedRefresh();
      });
      stagePop.appendChild(b);
    });
    stagePop.classList.add("is-open");
    var r = anchorEl.getBoundingClientRect();
    var vw = window.innerWidth || 390, vh = window.innerHeight || 780, w = 186;
    stagePop.style.width = w + "px";
    stagePop.style.left = Math.min(Math.max(8, Math.round(r.left)), vw - w - 8) + "px";
    var ph = stagePop.scrollHeight || 148;
    stagePop.style.top = ((vh - r.bottom - 10 >= ph) ? Math.round(r.bottom + 4) : Math.max(8, Math.round(r.top - ph - 4))) + "px";
  }

  /* ================= 4) SCHADENS- & VORHER-NOTIZ MODAL ================= */
  function compressImageFile(file, cb){
    var reader = new FileReader();
    reader.onload = function(){
      var img = new Image();
      img.onload = function(){
        try {
          var maxDim = 920, w = img.naturalWidth || 800, h = img.naturalHeight || 600;
          if (w > maxDim || h > maxDim) {
            if (w >= h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
            else        { w = Math.round(w * (maxDim / h)); h = maxDim; }
          }
          var cv = document.createElement("canvas");
          cv.width = w; cv.height = h;
          cv.getContext("2d").drawImage(img, 0, 0, w, h);
          cb(cv.toDataURL("image/jpeg", 0.68));
        } catch (_) { cb(null); }
      };
      img.onerror = function(){ cb(null); };
      img.src = String(reader.result || "");
    };
    reader.onerror = function(){ cb(null); };
    reader.readAsDataURL(file);
  }
  function openLightbox(src){
    var lb = document.getElementById("cgV468Lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "cgV468Lightbox"; lb.className = "cg-v468-lb";
      lb.innerHTML = '<button type="button" class="cg-v468-lb-x" aria-label="Close">\u2715</button><img alt="Beweisfoto">';
      lb.addEventListener("click", function(){ lb.classList.remove("is-open"); });
      document.body.appendChild(lb);
    }
    lb.querySelector("img").src = src;
    lb.classList.add("is-open");
  }
  function openDamageModal(orderKey, orderTitle){
    closeStagePop();
    var tr = T(), meta = getOrderMeta(orderKey);
    var workPhotos = Array.isArray(meta.photos) ? meta.photos.slice(0, 3) : [];
    var ov = document.getElementById("cgV468DamageModal");
    if (ov) ov.remove();
    ov = document.createElement("div");
    ov.id = "cgV468DamageModal"; ov.className = "cg-v468-ov is-open";
    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    var docTime = meta.updatedAt ? (new Date(meta.updatedAt).toLocaleString(getLang() === "tr" ? "tr-TR" : (getLang() === "en" ? "en-GB" : "de-DE"))) : "";
    ov.innerHTML =
      '<div class="cg-v468-dlg" role="dialog" aria-modal="true">' +
        '<div class="cg-v468-dh"><div><h3>' + esc(tr.dmgTitle) + '</h3><p>' + esc(orderTitle || tr.dmgSub) + '</p></div><button type="button" class="cg-v468-x">\u2715</button></div>' +
        '<div class="cg-v468-db">' +
          '<div class="cg-v468-lbl">' + esc(tr.dmgTagsLbl) + '</div><div class="cg-v468-tags"></div>' +
          '<label class="cg-v468-lbl" for="cgV468DmgNote">' + esc(tr.dmgNoteLbl) + '</label>' +
          '<textarea id="cgV468DmgNote" class="cg-v468-ta" rows="3" placeholder="' + esc(tr.dmgNotePh) + '"></textarea>' +
          '<div class="cg-v468-lbl">' + esc(tr.dmgPhotoLbl) + '</div>' +
          '<div class="cg-v468-upbar">' +
            '<label class="cg-v468-btn is-sec"><input type="file" accept="image/*" capture="environment" class="cg-v468-file">' + esc(tr.dmgCamBtn) + '</label>' +
            '<label class="cg-v468-btn is-sec"><input type="file" accept="image/*" multiple class="cg-v468-file">' + esc(tr.dmgGalBtn) + '</label>' +
          '</div>' +
          '<div class="cg-v468-pgrid" id="cgV468PGrid"></div>' +
          (docTime ? ('<div class="cg-v468-doc">' + esc(tr.dmgDocAt) + ' ' + esc(docTime) + '</div>') : '') +
        '</div>' +
        '<div class="cg-v468-df"><button type="button" class="cg-v468-btn" data-act="close">' + esc(tr.dmgClose) + '</button><button type="button" class="cg-v468-btn is-pri" data-act="save">' + esc(tr.dmgSave) + '</button></div>' +
      '</div>';
    document.body.appendChild(ov);
    ov.querySelector(".cg-v468-dlg").addEventListener("click", function(e){ e.stopPropagation(); });
    var ta = ov.querySelector("#cgV468DmgNote"); ta.value = meta.note || "";
    var tagsWrap = ov.querySelector(".cg-v468-tags");
    tr.dmgTags.forEach(function(tagTxt){
      var tb = document.createElement("button"); tb.type = "button"; tb.className = "cg-v468-tag"; tb.textContent = "+ " + tagTxt;
      tb.addEventListener("click", function(){ var cur = ta.value.trim(); if (cur.toLowerCase().indexOf(tagTxt.toLowerCase()) === -1) ta.value = cur ? (cur + ", " + tagTxt) : tagTxt; });
      tagsWrap.appendChild(tb);
    });
    function renderPhotos(){
      var grid = ov.querySelector("#cgV468PGrid"); grid.innerHTML = "";
      if (!workPhotos.length) { grid.innerHTML = '<div class="cg-v468-pempty">' + esc(tr.dmgEmpty) + '</div>'; return; }
      workPhotos.forEach(function(src, idx){
        var cell = document.createElement("div"); cell.className = "cg-v468-pcell";
        cell.innerHTML = '<img src="' + src + '" alt="Foto"><button type="button" class="cg-v468-pdel">\u2715</button>';
        cell.querySelector("img").addEventListener("click", function(){ openLightbox(src); });
        cell.querySelector(".cg-v468-pdel").addEventListener("click", function(){ workPhotos.splice(idx, 1); renderPhotos(); });
        grid.appendChild(cell);
      });
    }
    renderPhotos();
    ov.querySelectorAll(".cg-v468-file").forEach(function(inp){
      inp.addEventListener("change", function(){
        var files = Array.prototype.slice.call(inp.files || []); inp.value = "";
        files.forEach(function(f){
          if (workPhotos.length >= 3) { toast(tr.dmgMax); return; }
          compressImageFile(f, function(url){ if (url && workPhotos.length < 3) { workPhotos.push(url); renderPhotos(); } });
        });
      });
    });
    ov.querySelector(".cg-v468-x").addEventListener("click", function(){ ov.remove(); });
    ov.querySelector('[data-act="close"]').addEventListener("click", function(){ ov.remove(); });
    ov.querySelector('[data-act="save"]').addEventListener("click", function(){
      setOrderMeta(orderKey, { note: ta.value.trim(), photos: workPhotos });
      ov.remove(); toast(tr.dmgSaved); schedRefresh();
    });
  }

  /* ================= 5) DSGVO-SICHERER FIREBASE-AUTH-SYNC (ECHTES ID-TOKEN + AUTO-REFRESH) ================= */
  var syncState = navigator.onLine ? "ok" : "wait";
  var syncPushTimer = 0, syncInFlight = false, isApplyingRemote = false;

  function decodeJwtExpMs(tok){
    try {
      var parts = String(tok || "").split(".");
      if (parts.length !== 3) return 0;
      var b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      var json = JSON.parse(atob(b64));
      return (json && json.exp) ? (Number(json.exp) * 1000) : 0;
    } catch (_) { return 0; }
  }

  function readCachedIdToken(){
    var cands = [];
    try { cands.push(sessionStorage.getItem("cg_v242_sup_idtok"), sessionStorage.getItem("cg_v242_wrk_idtok")); } catch (_) {}
    try { cands.push(localStorage.getItem("cg_v242_sup_idtok"), localStorage.getItem("cg_v242_wrk_idtok")); } catch (_) {}
    try { var tf = document.getElementById("supFbAuthToken"); if (tf && tf.value) cands.push(tf.value); } catch (_) {}
    for (var i = 0; i < cands.length; i++) {
      var t = String(cands[i] || "").trim();
      if (t && t.split(".").length === 3) return t;
    }
    return "";
  }

  function refreshFirebaseIdToken(){
    var apiKey = (window.CG_FIREBASE_CONFIG && window.CG_FIREBASE_CONFIG.apiKey) || "";
    if (!apiKey) return Promise.resolve("");
    var role = "", rt = "";
    try {
      var rtSup = localStorage.getItem("cg_v246_reftok_supervisor");
      var rtWrk = localStorage.getItem("cg_v246_reftok_worker");
      if (rtSup) { role = "supervisor"; rt = rtSup; }
      else if (rtWrk) { role = "worker"; rt = rtWrk; }
    } catch (_) {}
    if (!rt) return Promise.resolve("");

    return fetch(REFRESH_URL + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(rt)
    }).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
      if (!d || !d.id_token) return "";
      var tokKey = (role === "supervisor") ? "cg_v242_sup_idtok" : "cg_v242_wrk_idtok";
      try { sessionStorage.setItem(tokKey, d.id_token); } catch (_) {}
      try { if (d.refresh_token) localStorage.setItem("cg_v246_reftok_" + role, d.refresh_token); } catch (_) {}
      return String(d.id_token);
    }).catch(function(){ return ""; });
  }

  function getValidAuthToken(forceRefresh){
    if (!forceRefresh) {
      var cached = readCachedIdToken();
      if (cached) {
        var exp = decodeJwtExpMs(cached);
        if (!exp || exp > Date.now() + 60000) return Promise.resolve(cached);
      }
    }
    return refreshFirebaseIdToken();
  }

  function migrateLegacyKeysToV338(){
    // Einmalige Zusammenfuehrung alter Keys (v333..v337) in kanonische v338-Keys -> 0 Duplikate!
    function mergeGroup(targetKey, legacyKeys){
      var map = {}, order = [], hasLegacy = false;
      [targetKey].concat(legacyKeys).forEach(function(k, idx){
        try {
          var raw = localStorage.getItem(k);
          if (!raw) return;
          if (idx > 0) hasLegacy = true;
          var arr = JSON.parse(raw);
          if (!Array.isArray(arr)) return;
          arr.forEach(function(it){
            if (!it || typeof it !== "object") return;
            var id = String(it.id || ((it.dateIso || "") + "|" + (it.customer || it.name || "")));
            if (!id) return;
            if (!map[id] || Number(it.updatedAt || 0) >= Number(map[id].updatedAt || 0)) {
              if (!map[id]) order.push(id);
              map[id] = it;
            }
          });
        } catch (_) {}
      });
      if (hasLegacy) {
        var merged = order.map(function(id){ return map[id]; });
        try { localStorage.setItem(targetKey, JSON.stringify(merged)); } catch (_) {}
        legacyKeys.forEach(function(k){ try { localStorage.removeItem(k); } catch (_) {} });
      }
    }
    mergeGroup("cg_v338_customers_v1",    ["cg_v337_customers_v1", "cg_v336_local_customers_v1", "cg_v335_cust_v1", "cg_v333_local_customers_v1"]);
    mergeGroup("cg_v338_appointments_v1", ["cg_v337_appointments_v1", "cg_v336_local_appointments_v1", "cg_v335_appt_v1", "cg_v333_local_appointments_v1"]);
    migrateLegacyKeysToV338();
  }

  function collectLocalPayload(){
    var data = {};
    for (var i = 0; i < SYNC_KEYS.length; i++) {
      var k = SYNC_KEYS[i];
      try { var v = localStorage.getItem(k); if (v !== null) data[k] = v; } catch (_) {}
    }
    return { v: 487, ts: parseInt(localStorage.getItem(SYNC_TS_KEY) || "0", 10) || 0, data: data };
  }
  function hasMeaningfulLocalData(payload){
    if (!payload || !payload.data) return false;
    var ks = Object.keys(payload.data);
    for (var i = 0; i < ks.length; i++) {
      var val = String(payload.data[ks[i]] || "").trim();
      if (val && val !== "{}" && val !== "[]" && val !== "null") return true;
    }
    return false;
  }
  function computePayloadSig(payload){
    try { return JSON.stringify(payload && payload.data ? payload.data : {}); } catch (_) { return ""; }
  }
  function isStaffActive(){
    try {
      return !!(readCachedIdToken() ||
                localStorage.getItem("cg_v246_reftok_worker") ||
                localStorage.getItem("cg_v246_reftok_supervisor") ||
                localStorage.getItem("cg_v208_worker_unlocked") === "1" ||
                localStorage.getItem("cg_worker_unlocked") === "1" ||
                document.querySelector("#cgWpMultiDock.is-show, #cgWorkerProModal.is-open, #cgV323ApptModal.is-open"));
    } catch (_) { return false; }
  }
  function updateSyncDots(){
    var btns = document.querySelectorAll(".cg-v468-syncbtn");
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].getAttribute("data-sync") !== syncState) btns[i].setAttribute("data-sync", syncState);
    }
  }
  function markLocalDirty(){
    if (isApplyingRemote) return;
    try { localStorage.setItem(SYNC_TS_KEY, String(Date.now())); } catch (_) {}
    if (!navigator.onLine) { syncState = "wait"; updateSyncDots(); return; }
    clearTimeout(syncPushTimer);
    syncPushTimer = setTimeout(function(){ pushToCloud(false); }, 950);
  }

  function authedFetch(method, bodyStr, retryOn401){
    return getValidAuthToken(false).then(function(tok){
      if (!tok) return { ok: false, status: 0, noAuth: true };
      var url = DB_BASE_URL + SYNC_NODE + "?auth=" + encodeURIComponent(tok);
      var opts = { method: method, cache: "no-store" };
      if (bodyStr !== null) {
        opts.headers = { "Content-Type": "application/json" };
        opts.body = bodyStr;
      }
      return fetch(url, opts).then(function(res){
        if ((res.status === 401 || res.status === 403) && retryOn401) {
          return getValidAuthToken(true).then(function(freshTok){
            if (!freshTok) return res;
            return fetch(DB_BASE_URL + SYNC_NODE + "?auth=" + encodeURIComponent(freshTok), opts);
          });
        }
        return res;
      });
    });
  }

  function pushToCloud(showDoneToast){
    if (!navigator.onLine) { syncState = "wait"; updateSyncDots(); if (showDoneToast) toast(T().syncOffline); return Promise.resolve(false); }
    if (syncInFlight) return Promise.resolve(false);
    var payload = collectLocalPayload();
    payload.ts = Date.now();
    try { localStorage.setItem(SYNC_TS_KEY, String(payload.ts)); } catch (_) {}
    syncInFlight = true; syncState = "busy"; updateSyncDots();

    return authedFetch("PUT", JSON.stringify(payload), true).then(function(res){
      syncInFlight = false;
      if (res && res.noAuth) { syncState = "wait"; updateSyncDots(); return false; }
      if (!res || !res.ok) throw new Error("HTTP " + (res ? res.status : 0));
      syncState = "ok"; updateSyncDots();
      if (showDoneToast) toast(T().syncOk);
      return true;
    }).catch(function(){
      syncInFlight = false;
      syncState = navigator.onLine ? "err" : "wait"; updateSyncDots();
      if (showDoneToast) toast(navigator.onLine ? T().syncErr : T().syncOffline);
      return false;
    });
  }

  function pullFromCloud(isManual){
    if (!navigator.onLine) { syncState = "wait"; updateSyncDots(); if (isManual) toast(T().syncOffline); return Promise.resolve(false); }
    if (syncInFlight) return Promise.resolve(false);
    syncInFlight = true;
    if (isManual) { syncState = "busy"; updateSyncDots(); toast(T().syncBusy); }

    return authedFetch("GET", null, true)
      .then(function(res){
        syncInFlight = false;
        if (res && res.noAuth) { syncState = "wait"; updateSyncDots(); return null; }
        if (!res || !res.ok) throw new Error("HTTP " + (res ? res.status : 0));
        return res.json();
      })
      .then(function(remote){
        if (remote === null) return false;
        syncState = "ok"; updateSyncDots();
        var localPayload = collectLocalPayload(), localTs = localPayload.ts || 0;
        if (!remote || !remote.data || typeof remote.data !== "object") {
          if (hasMeaningfulLocalData(localPayload)) return pushToCloud(isManual);
          if (isManual) toast(T().syncUpToDate);
          return true;
        }
        var remoteTs = parseInt(remote.ts || "0", 10) || 0;
        var remoteSig = computePayloadSig(remote), localSig = computePayloadSig(localPayload);
        if ((localTs === 0 || remoteTs > localTs) && remoteSig !== localSig) {
          var changedCritical = false;
          isApplyingRemote = true;
          try {
            for (var i = 0; i < SYNC_KEYS.length; i++) {
              var k = SYNC_KEYS[i];
              if (remote.data[k] !== undefined && localStorage.getItem(k) !== remote.data[k]) {
                localStorage.setItem(k, String(remote.data[k]));
                if (k !== META_KEY && k !== "cg_v474_sup_perms_v1") changedCritical = true;
              }
            }
            // Alte Legacy-Keys nach Cloud-Pull entfernen, damit keine Geister-Duplikate entstehen!
            LEGACY_PURGE_KEYS.forEach(function(lk){ try { localStorage.removeItem(lk); } catch (_) {} });
            localStorage.setItem(SYNC_TS_KEY, String(remoteTs || Date.now()));
          } finally {
            isApplyingRemote = false;
          }
          if (window.CG_STAFF_PERMS && typeof window.CG_STAFF_PERMS.apply === "function") window.CG_STAFF_PERMS.apply();
          schedRefresh();
          if (changedCritical) {
            if (isManual) { toast(T().syncPulled); setTimeout(safeReloadNoSplash, 450); }
            else if (isStaffActive()) toast(T().syncPulled, T().syncReloadBtn, safeReloadNoSplash);
          } else if (isManual) {
            toast(T().syncOk);
          }
          return true;
        }
        if (localTs > remoteTs && remoteSig !== localSig) return pushToCloud(isManual);
        if (isManual) toast(T().syncUpToDate);
        return true;
      })
      .catch(function(){
        syncInFlight = false; syncState = navigator.onLine ? "err" : "wait"; updateSyncDots();
        if (isManual) toast(navigator.onLine ? T().syncErr : T().syncOffline);
        return false;
      });
  }

  window.cgV470PushNow = function(){ clearTimeout(syncPushTimer); syncInFlight = false; return pushToCloud(false); };

  try {
    var origSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function(k, v){
      var prev = null;
      var isWatched = !isApplyingRemote && (this === localStorage) && (SYNC_KEYS.indexOf(k) !== -1);
      if (isWatched) { try { prev = localStorage.getItem(k); } catch (_) {} }
      origSetItem.apply(this, arguments);
      if (isWatched && prev !== String(v)) markLocalDirty();
    };
  } catch (_) {}

  /* ================= 6) DOM-EINBINDUNG (GEDROSSELT, TAKE-RECORDS, 0 SCHLEIFE!) ================= */
  function buildOrderBar(orderKey, orderTitle, addrOrGetter, compact, alwaysShowRoute){
    var tr = T(), meta = getOrderMeta(orderKey), st = stageInfo(meta.stage);
    var pCnt = Array.isArray(meta.photos) ? meta.photos.length : 0;
    var hasNote = !!(meta.note && meta.note.trim());
    var getAddr = (typeof addrOrGetter === "function") ? addrOrGetter : function(){ return addrOrGetter; };
    var addrPreview = cleanAddr(getAddr());

    var bar = document.createElement("div");
    bar.className = "cg-v468-obar" + (compact ? " is-compact" : "");
    bar.addEventListener("pointerdown", function(e){ e.stopPropagation(); }, false);
    bar.addEventListener("click", function(e){ e.stopPropagation(); }, false);

    var stBtn = document.createElement("button");
    stBtn.type = "button";
    stBtn.className = "cg-v468-chip is-st is-" + st.id;
    stBtn.innerHTML = "<span>" + st.ico + " " + esc(compact ? st.short : st.lbl) + "</span><i>\u25BE</i>";
    stBtn.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openStagePicker(stBtn, orderKey); });
    bar.appendChild(stBtn);

    var dmgBtn = document.createElement("button");
    dmgBtn.type = "button";
    dmgBtn.className = "cg-v468-chip is-dmg" + ((pCnt || hasNote) ? " has-data" : "");
    dmgBtn.title = tr.dmgTitle;
    dmgBtn.innerHTML = "\uD83D\uDCF8" + (compact ? "" : (" " + esc(tr.dmgBtn))) + (pCnt ? (" <b>" + pCnt + "</b>") : (hasNote ? " <b>!</b>" : ""));
    dmgBtn.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openDamageModal(orderKey, orderTitle); });
    bar.appendChild(dmgBtn);

    if (alwaysShowRoute || addrPreview) {
      var navBtn = document.createElement("button");
      navBtn.type = "button";
      navBtn.className = "cg-v468-chip is-nav";
      navBtn.title = tr.routeTip + (addrPreview ? (": " + addrPreview) : "");
      navBtn.innerHTML = "\uD83D\uDDFA\uFE0F" + (compact ? "" : (" " + esc(tr.routeBtn)));
      navBtn.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openNavigation(getAddr()); });
      bar.appendChild(navBtn);
    }
    return bar;
  }

  function makeSyncBtn(compact){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "cg-v468-syncbtn" + (compact ? " is-mini" : "");
    b.setAttribute("data-sync", syncState);
    b.title = T().syncTip;
    b.innerHTML = '<i class="cg-v468-sdot"></i><span class="cg-v468-sico">\uD83D\uDD04</span>' + (compact ? "" : (" " + esc(T().syncBtn)));
    b.addEventListener("pointerdown", function(e){ e.stopPropagation(); }, false);
    b.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); closeStagePop(); pullFromCloud(true); }, false);
    return b;
  }

  function enhancePinDock(){
    var menu = document.getElementById("cgFlowStackMenu");
    if (!menu) return;
    var head = menu.querySelector(".cg-fs450-head");
    if (head && !head.querySelector(".cg-v468-syncbtn")) {
      var addBtn = head.querySelector(".cg-fs450-add");
      var sb = makeSyncBtn(true);
      if (addBtn) head.insertBefore(sb, addBtn); else head.appendChild(sb);
    }
    var pinData = getPinSessions(), lg = getLang();
    var cards = menu.querySelectorAll(".cg-fs450-card");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i], idx = parseInt(card.getAttribute("data-fs-open"), 10);
      if (isNaN(idx)) idx = i;
      var s = pinData.list[idx] || null, key = extractPinKey(s, idx);
      var nmEl = card.querySelector(".cg-fs450-nm"), title = nmEl ? nmEl.textContent.trim() : ("Pin #" + (idx + 1));
      var addr = extractPinAddr(s), meta = getOrderMeta(key);
      var pCnt = Array.isArray(meta.photos) ? meta.photos.length : 0, hasNote = !!(meta.note && meta.note.trim());
      var sig = [lg, key, meta.stage || "pickup", pCnt, hasNote ? 1 : 0, addr].join("|");
      var old = card.querySelector(".cg-v468-obar");
      if (old && old.getAttribute("data-cg-v468-sig") === sig) continue;
      if (old) old.remove();
      var bar = buildOrderBar(key, title, addr, true, false);
      bar.setAttribute("data-cg-v468-sig", sig);
      card.appendChild(bar);
    }
  }

  function enhanceWorkerModal(){
    var modal = document.getElementById("cgWorkerProModal");
    if (!modal || !modal.classList.contains("is-open")) return;
    var addrInp = modal.querySelector('#cgWpAddr, input[id*="Addr" i], input[name*="addr" i], input[placeholder*="Adresse" i], input[placeholder*="Adres" i]');
    if (addrInp && addrInp.parentElement && !addrInp.parentElement.querySelector(".cg-v468-addrnav")) {
      var nb = document.createElement("button");
      nb.type = "button"; nb.className = "cg-v468-addrnav"; nb.title = T().routeTip;
      nb.innerHTML = "\uD83D\uDDFA\uFE0F " + esc(T().routeBtn);
      nb.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openNavigation(addrInp.value); });
      addrInp.parentElement.classList.add("cg-v468-addrwrap");
      addrInp.parentElement.appendChild(nb);
    }
    var pinData = getPinSessions();
    var actIdx = Math.max(0, Math.min(pinData.active || 0, Math.max(0, pinData.list.length - 1)));
    var actS = pinData.list[actIdx] || null, actKey = extractPinKey(actS, actIdx);
    var nameInp = modal.querySelector('#cgWpCustName, input[id*="Name" i]');
    var actTitle = (nameInp && nameInp.value) ? nameInp.value : (actS && (actS.name || actS.customerName) || "Auftrag");
    var meta = getOrderMeta(actKey), pCnt = Array.isArray(meta.photos) ? meta.photos.length : 0, hasNote = !!(meta.note && meta.note.trim());
    var sig = [getLang(), actKey, meta.stage || "pickup", pCnt, hasNote ? 1 : 0].join("|");
    var anchor = modal.querySelector(".cg-modal-fixed-top, .modal-head, .wp-head") || modal.firstElementChild;
    if (anchor) {
      var oldBar = modal.querySelector(".cg-v468-wpstrip");
      if (oldBar && oldBar.getAttribute("data-cg-v468-sig") === sig) return;
      if (oldBar) oldBar.remove();
      var strip = document.createElement("div");
      strip.className = "cg-v468-wpstrip"; strip.setAttribute("data-cg-v468-sig", sig);
      strip.appendChild(buildOrderBar(actKey, actTitle, function(){
        var liveInp = modal.querySelector('#cgWpAddr, input[id*="Addr" i], input[name*="addr" i], input[placeholder*="Adresse" i], input[placeholder*="Adres" i]');
        return (liveInp && liveInp.value) ? liveInp.value : extractPinAddr(actS);
      }, false, true));
      strip.appendChild(makeSyncBtn(false));
      anchor.appendChild(strip);
    }
  }

  function enhanceApptModal(){
    var modal = document.getElementById("cgV323ApptModal");
    if (!modal || !modal.classList.contains("is-open")) return;
    // Sync-Button NUR in die saubere obere .cg-v477-topbar setzen (nie mehr unten am Modal!)
    var topbar = modal.querySelector(".cg-v477-topbar");
    if (topbar && !topbar.querySelector(".cg-v468-syncbtn")) {
      topbar.appendChild(makeSyncBtn(false));
    }
  }

  var obs = null, refTmr = 0, busy = false;
  function refreshAllHooks(){
    if (busy) return;
    busy = true;
    try {
      enhancePinDock();
      enhanceWorkerModal();
      enhanceApptModal();
      updateSyncDots();
    } catch (_) {}
    try { if (obs) obs.takeRecords(); } catch (_) {}
    busy = false;
  }
  function schedRefresh(){
    if (busy) return;
    clearTimeout(refTmr);
    refTmr = setTimeout(refreshAllHooks, 75);
  }

  document.addEventListener("click", function(e){
    var trg = e.target;
    if (stagePop && stagePop.classList.contains("is-open")) {
      if (!trg || !trg.closest || !trg.closest("#cgV468StagePop, .cg-v468-chip.is-st")) closeStagePop();
    }
    if (trg && trg.closest && trg.closest("#cgWpMultiDock, #cgWorkerProModal, #cgV323ApptModal, #cgV250MiniPinOrb")) {
      if (!trg.closest(".cg-v468-obar, .cg-v468-wpstrip, .cg-v468-syncbtn, #cgV468StagePop, #cgV468DamageModal")) schedRefresh();
    }
  }, { passive: true, capture: true });

  window.addEventListener("online", function(){ pullFromCloud(false); });
  window.addEventListener("offline", function(){ syncState = "wait"; updateSyncDots(); });
  document.addEventListener("visibilitychange", function(){
    if (!document.hidden && navigator.onLine && isStaffActive()) pullFromCloud(false);
  });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeStagePop(); });

  try {
    obs = new MutationObserver(function(muts){
      if (busy) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (!t || (t.closest && t.closest(".cg-v468-obar, .cg-v468-wpstrip, #cgV468DamageModal, #cgV468StagePop"))) continue;
        if (t.id === "cgWorkerProModal" || t.id === "cgV323ApptModal" || t.id === "cgFlowStackMenu" ||
            (t.closest && t.closest("#cgFlowStackMenu, #cgWorkerProModal, #cgV323ApptModal"))) {
          schedRefresh();
          break;
        }
      }
    });
    obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  } catch (_) {}

  function boot(){
    migrateLegacyKeysToV338();
    setTimeout(function(){
      pullFromCloud(false).finally(function(){
        window.__cgV470FirstSyncDone = true;
        try { window.dispatchEvent(new CustomEvent("cg-v470-initial-sync-done")); } catch (_) {}
      });
    }, 600);
    setInterval(function(){
      if (navigator.onLine && isStaffActive() && !document.hidden) pullFromCloud(false);
    }, 15000);
    schedRefresh();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();