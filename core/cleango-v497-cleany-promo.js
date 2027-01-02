/* Clean&Go Berlin - v498 Cleany Tages-Rabatt & Kampagnen-System
   - STANDARDMAESSIG AUSGESCHALTET (enabled: false) bis Supervisor im Tab "Cleany" freigibt!
   - 45-Minuten-Intervall (pro Besucher & editierbar im Supervisor)
   - Rabattcode-Einloesung direkt unter dem oeffentlichen Quadratmeter-Rechner (inkl. Teppich-Auswahl & Rabattpreis)
   - Garantierter Supervisor-Tab "🎁 Cleany" direkt neben "Mitarbeiter-Rechte" */
(function(){
  "use strict";
  if (window.__cgV497CleanyPromoInit) return;
  window.__cgV497CleanyPromoInit = true;

  var DB_BASE      = "https://cleangoberlin-645e4-default-rtdb.europe-west1.firebasedatabase.app";
  var CFG_URL      = DB_BASE + "/cg_promo_cfg.json";
  var DAILY_BASE   = DB_BASE + "/cg_promo_daily";
  var TRAFFIC_BASE = DB_BASE + "/cg_promo_traffic";
  var WA_NUMBER    = "4917687450322";
  var CLEANY_IMG   = "./assets/cleany_offer_standing.png";

  var CORNER_KEY   = "cg_v497_corner_side";
  var VISIT_KEY    = "cg_v497_visit_counted_";
  var LAST_POP_KEY = "cg_v498_last_pop_ts";
  var REDEEMED_KEY = "cg_v497_my_code_";
  var STYLE_ID     = "cgV497PromoCss";

  var SERVICE_LIST = [
    { id: "teppich",   de: "Teppichreinigung",    tr: "Hal\u0131 Y\u0131kama",          en: "Carpet Cleaning" },
    { id: "polster",   de: "Polsterreinigung",    tr: "Koltuk Y\u0131kama",             en: "Upholstery Cleaning" },
    { id: "rollo",     de: "Zebra-Rollos",        tr: "Zebra Perde Temizli\u011Fi",     en: "Zebra Blinds" },
    { id: "fenster",   de: "Fensterreinigung",    tr: "Cam Temizli\u011Fi",             en: "Window Cleaning" },
    { id: "gewerbe",   de: "B\u00FCro & Gewerbe", tr: "Ofis & \u0130\u015Fyeri",        en: "Office & Commercial" },
    { id: "garten",    de: "Gartenpflege",        tr: "Bah\u00E7e Bak\u0131m\u0131",    en: "Garden Care" },
    { id: "winter",    de: "Winterdienst",        tr: "K\u0131\u015F Hizmeti",          en: "Winter Service" },
    { id: "entruemp",  de: "Entr\u00FCmpelung",   tr: "Bo\u015Faltma & Tahliye",        en: "Clearance Service" },
    { id: "alle",      de: "Alle Leistungen",     tr: "T\u00FCm Hizmetler",             en: "All Services" }
  ];

  /* WICHTIG: Standardmaessig AUSGESCHALTET, bis Supervisor explizit freigibt! */
  var DEFAULT_CFG = {
    enabled: false,
    tickerEnabled: true,
    intervalMinutes: 45,
    lowTrafficThreshold: 25,
    carpetEnabled: true,
    carpetCount3: 3,
    carpetCount5: 2,
    carpetTitle: "Teppichreinigung Tages-Rabatt",
    extras: []
  };

  var I18N = {
    de: {
      badgeDaily: "T\u00C4GLICH LIMITIERT",
      badgeExtra: "SONDER-AKTION",
      leftTxt: "Noch {left} von {max} heute frei!",
      copyBtn: "\uD83D\uDCCB Code kopieren",
      copiedBtn: "\u2705 Kopiert!",
      redeemBtn: "\uD83E\uDDEE Im Rechner anwenden",
      watchMore: "Weitere Aktionen folgen \u2013 regelm\u00E4\u00DFig reinschauen!",
      tickerMsg: "Cleany verteilt t\u00E4glich {max}\u00D7 3% & 5% Rabattcodes f\u00FCr Teppichreinigung \u2013 weitere Aktionen folgen, regelm\u00E4\u00DFig vorbeischauen!",
      tickerExtra: "Cleany Extra-Aktion: {pct}% auf {svc} ({max}\u00D7 t\u00E4glich)!",
      calcBoxTitle: "\uD83C\uDF81 Cleany Rabattcode (Teppich-Rechner)",
      calcBoxSub: "Teppichart & m\u00B2 oben w\u00E4hlen, Code eingeben und mit Rabatt anfragen:",
      calcCodePh: "Rabattcode (z.B. CG5-XXXX)",
      calcApplyBtn: "\u2705 Pr\u00FCfen & Anwenden",
      checking: "Pr\u00FCfe\u2026",
      errEmpty: "Bitte zuerst einen Rabattcode eingeben.",
      errInvalid: "Dieser Rabattcode ist heute leider nicht g\u00FCltig oder falsch geschrieben.",
      errUsed: "Dieser Code wurde heute bereits eingel\u00F6st. Schau morgen wieder vorbei!",
      errLimit: "\u23F3 F\u00FCr heute ist das Tageslimit ({max}\u00D7) leider erreicht \u2013 schau morgen wieder vorbei!",
      errSvc: "Dieser Code gilt nur f\u00FCr: {svc}.",
      okApplied: "\uD83C\uDF89 {pct}% Rabatt aktiv (Code {code})!",
      okCalcLine: "Mit -{pct}% Rabatt: {after} \u20AC statt {before} \u20AC (Ersparnis: {save} \u20AC)",
      okWaBtn: "Mit -{pct}% Rabatt & Teppich-Auswahl per WhatsApp anfragen",
      supHead: "\uD83C\uDF81 Cleany Rabatt-Freigabe & Aktionen (Supervisor)",
      supStatusOn: "\uD83D\uDFE2 AKTIV \u2013 f\u00FCr Besucher sichtbar",
      supStatusOff: "\uD83D\uDD34 GESPERRT / AUS \u2013 f\u00FCr Besucher unsichtbar",
      supMasterOn: "Cleany Rabatt-Aktion f\u00FCr Besucher freigeben (EIN / AUS)",
      supTickerOn: "Anreiz-Hinweis mit Cleany im Live-Ticker anzeigen",
      supIntLbl: "Anzeige-Intervall (Minuten, z.B. 45 Min.)",
      supLowLbl: "Wenige-Besucher-Grenze (Aufrufe/Tag)",
      supCarpetHead: "1. T\u00E4gliche Teppichreinigung-Aktion (3% & 5%)",
      supCarpetOn: "Teppichreinigung-Tagescodes aktiv",
      supC3: "Anzahl 3%-Codes / Tag",
      supC5: "Anzahl 5%-Codes / Tag",
      supExtrasHead: "2. Zus\u00E4tzliche Sonderaktionen (Andere Leistungen & Zeitr\u00E4ume)",
      supAddExtra: "+ Neue Sonderaktion",
      supSaveBtn: "\uD83D\uDCBE Freigabe & Einstellungen in Firebase speichern",
      supPreviewBtn: "\uD83D\uDC41 Vorschau testen",
      supSaved: "\u2705 Cleany-Einstellungen gespeichert & sofort aktiv!",
      supSaveErr: "\u26A0 Speichern fehlgeschlagen \u2013 bitte Supervisor-Login & Firebase-Regeln pr\u00FCfen.",
      supStatVisits: "Besucher heute",
      supStatUsed: "Teppich-Codes heute",
      supShowCodes: "\uD83D\uDD11 Heutige Codes"
    },
    tr: {
      badgeDaily: "G\u00DCNL\u00DCK L\u0130M\u0130TL\u0130",
      badgeExtra: "\u00D6ZEL KAMPANYA",
      leftTxt: "Bug\u00FCn son {left} / {max} hak!",
      copyBtn: "\uD83D\uDCCB Kodu Kopyala",
      copiedBtn: "\u2705 Kopyaland\u0131!",
      redeemBtn: "\uD83E\uDDEE Hesaplay\u0131c\u0131da Uygula",
      watchMore: "Yeni kampanyalar i\u00E7in sitemizi takipte kal\u0131n!",
      tickerMsg: "Cleany her g\u00FCn hal\u0131 y\u0131kama i\u00E7in {max}\u00D7 %3 & %5 indirim kodu da\u011F\u0131t\u0131yor \u2013 s\u0131k s\u0131k ziyaret edin!",
      tickerExtra: "Cleany \u00D6zel: {svc} i\u00E7in %{pct} indirim (g\u00FCnde {max}\u00D7)!",
      calcBoxTitle: "\uD83C\uDF81 Cleany \u0130ndirim Kodu (m\u00B2 Hesaplay\u0131c\u0131)",
      calcBoxSub: "Yukar\u0131dan hal\u0131 & m\u00B2 se\u00E7in, kodu girin ve indirimle teklif isteyin:",
      calcCodePh: "\u0130ndirim kodu (\u00F6rn. CG5-XXXX)",
      calcApplyBtn: "\u2705 Do\u011Frula & Uygula",
      checking: "Kontrol\u2026",
      errEmpty: "L\u00FCtfen bir indirim kodu girin.",
      errInvalid: "Bu kod bug\u00FCn ge\u00E7erli de\u011Fil veya hatal\u0131 yaz\u0131ld\u0131.",
      errUsed: "Bu kod bug\u00FCn kullan\u0131ld\u0131. Yar\u0131n tekrar kontrol edin!",
      errLimit: "\u23F3 Bug\u00FCn i\u00E7in g\u00FCnl\u00FCk limit ({max}\u00D7) doldu \u2013 yar\u0131n tekrar u\u011Fray\u0131n!",
      errSvc: "Bu kod sadece \u015Fu hizmette ge\u00E7erli: {svc}.",
      okApplied: "\uD83C\uDF89 %{pct} \u0130ndirim aktif (Kod {code})!",
      okCalcLine: "-%{pct} indirimle: {after} \u20AC (normal: {before} \u20AC, kazan\u00E7: {save} \u20AC)",
      okWaBtn: "-%{pct} \u0130ndirim & Hal\u0131 Se\u00E7imiyle WhatsApp'tan Sor",
      supHead: "\uD83C\uDF81 Cleany \u0130ndirim Onay\u0131 & Kampanyalar (Supervisor)",
      supStatusOn: "\uD83D\uDFE2 AKT\u0130F \u2013 ziyaret\u00E7ilere a\u00E7\u0131k",
      supStatusOff: "\uD83D\uDD34 KAPALI / K\u0130L\u0130TL\u0130 \u2013 ziyaret\u00E7iler g\u00F6rmez",
      supMasterOn: "Cleany indirim sistemini ziyaret\u00E7ilere a\u00E7 (A\u00C7IK / KAPALI)",
      supTickerOn: "Canl\u0131 Ticker'da Cleany duyurusunu g\u00F6ster",
      supIntLbl: "G\u00F6sterim aral\u0131\u011F\u0131 (dakika, \u00F6rn. 45 dk)",
      supLowLbl: "D\u00FC\u015F\u00FCk ziyaret\u00E7i e\u015Fi\u011Fi (ziyaret/g\u00FCn)",
      supCarpetHead: "1. G\u00FCnl\u00FCk Hal\u0131 Y\u0131kama Kampanyas\u0131 (%3 & %5)",
      supCarpetOn: "Hal\u0131 y\u0131kama g\u00FCnl\u00FCk kodlar\u0131 aktif",
      supC3: "G\u00FCnl\u00FCk %3 kod adedi",
      supC5: "G\u00FCnl\u00FCk %5 kod adedi",
      supExtrasHead: "2. Ek Kampanyalar (Di\u011Fer Hizmetler & Tarihler)",
      supAddExtra: "+ Yeni Kampanya",
      supSaveBtn: "\uD83D\uDCBE Ayarlar\u0131 Firebase'e Kaydet",
      supPreviewBtn: "\uD83D\uDC41 \u00D6nizleme",
      supSaved: "\u2705 Cleany ayarlar\u0131 kaydedildi!",
      supSaveErr: "\u26A0 Kay\u0131t ba\u015Far\u0131s\u0131z \u2013 Supervisor giri\u015Fi ve kurallar\u0131 kontrol edin.",
      supStatVisits: "Bug\u00FCn ziyaret",
      supStatUsed: "Hal\u0131 kodlar\u0131",
      supShowCodes: "\uD83D\uDD11 Bug\u00FCnk\u00FC kodlar"
    },
    en: {
      badgeDaily: "DAILY LIMITED",
      badgeExtra: "SPECIAL OFFER",
      leftTxt: "{left} of {max} left today!",
      copyBtn: "\uD83D\uDCCB Copy Code",
      copiedBtn: "\u2705 Copied!",
      redeemBtn: "\uD83E\uDDEE Apply in Calculator",
      watchMore: "More offers coming soon \u2013 check back regularly!",
      tickerMsg: "Cleany drops {max}\u00D7 3% & 5% carpet cleaning codes daily \u2013 check back regularly!",
      tickerExtra: "Cleany Special: {pct}% off {svc} ({max}\u00D7 daily)!",
      calcBoxTitle: "\uD83C\uDF81 Cleany Discount Code (Carpet Calculator)",
      calcBoxSub: "Choose your carpet & m\u00B2 above, enter your code & inquire with discount:",
      calcCodePh: "Discount code (e.g. CG5-XXXX)",
      calcApplyBtn: "\u2705 Verify & Apply",
      checking: "Checking\u2026",
      errEmpty: "Please enter a discount code first.",
      errInvalid: "This code is not valid today or misspelled.",
      errUsed: "This code has already been used today. Check back tomorrow!",
      errLimit: "\u23F3 Today's limit ({max}\u00D7) has been reached \u2013 check back tomorrow!",
      errSvc: "This code is only valid for: {svc}.",
      okApplied: "\uD83C\uDF89 {pct}% discount active (Code {code})!",
      okCalcLine: "With -{pct}% off: {after} \u20AC instead of {before} \u20AC (save {save} \u20AC)",
      okWaBtn: "Inquire on WhatsApp with -{pct}% Off & Carpet Details",
      supHead: "\uD83C\uDF81 Cleany Release & Campaigns (Supervisor)",
      supStatusOn: "\uD83D\uDFE2 ACTIVE \u2013 visible to visitors",
      supStatusOff: "\uD83D\uDD34 LOCKED / OFF \u2013 hidden from visitors",
      supMasterOn: "Enable Cleany Discount System for visitors (ON / OFF)",
      supTickerOn: "Show Cleany Promo Announcement in Live Ticker",
      supIntLbl: "Display interval (minutes, e.g. 45 min)",
      supLowLbl: "Low-traffic threshold (visits/day)",
      supCarpetHead: "1. Daily Carpet Cleaning Promo (3% & 5%)",
      supCarpetOn: "Daily carpet codes enabled",
      supC3: "Daily 3% codes",
      supC5: "Daily 5% codes",
      supExtrasHead: "2. Additional Campaigns (Other Services & Dates)",
      supAddExtra: "+ Add Campaign",
      supSaveBtn: "\uD83D\uDCBE Save Release & Campaigns to Firebase",
      supPreviewBtn: "\uD83D\uDC41 Test Preview",
      supSaved: "\u2705 Cleany settings saved!",
      supSaveErr: "\u26A0 Save failed \u2013 check Supervisor login & Firebase rules.",
      supStatVisits: "Visits today",
      supStatUsed: "Carpet codes",
      supShowCodes: "\uD83D\uDD11 Today's codes"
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

  function getBerlinDateIso(){
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit"
      }).format(new Date());
    } catch (_) {
      var d = new Date();
      return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    }
  }

  function serviceLabel(id){
    var l = getLang();
    for (var i = 0; i < SERVICE_LIST.length; i++) {
      if (SERVICE_LIST[i].id === id) return SERVICE_LIST[i][l] || SERVICE_LIST[i].de;
    }
    return id || "Teppichreinigung";
  }

  function randCode(prefix){
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var out = "";
    for (var i = 0; i < 4; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
    return prefix + "-" + out;
  }

  function decodeJwtExpMs(tok){
    try {
      var p = String(tok || "").split(".");
      if (p.length !== 3) return 0;
      var j = JSON.parse(atob(p[1].replace(/-/g, "+").replace(/_/g, "/")));
      return (j && j.exp) ? Number(j.exp) * 1000 : 0;
    } catch (_) { return 0; }
  }

  function getSupTokenAsync(){
    var cands = [];
    try { cands.push(sessionStorage.getItem("cg_v242_sup_idtok"), localStorage.getItem("cg_v242_sup_idtok")); } catch (_) {}
    for (var i = 0; i < cands.length; i++) {
      var t = String(cands[i] || "").trim();
      if (t && t.split(".").length === 3) {
        var exp = decodeJwtExpMs(t);
        if (!exp || exp > Date.now() + 60000) return Promise.resolve(t);
      }
    }
    var rt = "", apiKey = (window.CG_FIREBASE_CONFIG && window.CG_FIREBASE_CONFIG.apiKey) || "";
    try { rt = localStorage.getItem("cg_v246_reftok_supervisor") || ""; } catch (_) {}
    if (!rt || !apiKey) return Promise.resolve("");
    return fetch("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(rt)
    }).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
      if (!d || !d.id_token) return "";
      try {
        sessionStorage.setItem("cg_v242_sup_idtok", d.id_token);
        if (d.refresh_token) localStorage.setItem("cg_v246_reftok_supervisor", d.refresh_token);
      } catch (_) {}
      return String(d.id_token);
    }).catch(function(){ return ""; });
  }

  function toast(msg){
    var b = document.getElementById("cgV497Toast");
    if (!b) {
      b = document.createElement("div"); b.id = "cgV497Toast"; b.className = "cg-v497-toast";
      document.body.appendChild(b);
    }
    b.textContent = msg; b.classList.add("is-on");
    clearTimeout(b.__t); b.__t = setTimeout(function(){ b.classList.remove("is-on"); }, 4200);
  }

  /* ================= 1) STYLES ================= */
  function injectCssOnce(){
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent =
      ".cg-v497-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%) translateY(16px);z-index:2147483647;padding:10px 16px;border-radius:999px;background:#0f172a;color:#fff;border:1.5px solid #2CA4BE;font-size:12.2px;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:all .22s ease;max-width:92vw;text-align:center;}" +
      ".cg-v497-toast.is-on{opacity:1;transform:translateX(-50%) translateY(0);}" +
      /* Cleany Ecken-Popup (oben rechts / oben links) */
      "#cgV497CleanyPop{position:fixed;top:76px;z-index:2147483640;width:min(338px,calc(100vw - 20px));border-radius:18px;background:linear-gradient(145deg,#ffffff,#f0f9ff);color:#0f172a;border:2px solid #0e7490;box-shadow:0 20px 48px rgba(15,23,42,.30);padding:11px 12px;box-sizing:border-box;font-family:inherit;transition:transform .42s cubic-bezier(.22,1,.36,1),opacity .32s ease;opacity:0;}" +
      "#cgV497CleanyPop.is-right{right:14px;left:auto;transform:translateX(120%);}" +
      "#cgV497CleanyPop.is-left{left:14px;right:auto;transform:translateX(-120%);}" +
      "#cgV497CleanyPop.is-show{opacity:1;transform:translateX(0);}" +
      "html[data-theme='dark'] #cgV497CleanyPop{background:linear-gradient(145deg,#0f172a,#102536);color:#f1f5f9;border-color:#2CA4BE;box-shadow:0 22px 54px rgba(0,0,0,.62);}" +
      ".cg-v497-x{position:absolute;top:7px;right:7px;width:25px;height:25px;border-radius:50%;border:1px solid rgba(148,163,184,.42);background:rgba(255,255,255,.85);color:#0f172a;font-size:12px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;}" +
      "html[data-theme='dark'] .cg-v497-x{background:rgba(30,41,59,.9);color:#f8fafc;}" +
      ".cg-v497-row{display:flex;align-items:center;gap:10px;}" +
      ".cg-v497-mascot{position:relative;flex:0 0 86px;display:flex;flex-direction:column;align-items:center;}" +
      ".cg-v497-mascot img{width:84px;height:auto;max-height:112px;object-fit:contain;filter:drop-shadow(0 6px 12px rgba(15,23,42,.22));}" +
      ".cg-v497-plakat{margin-top:-18px;z-index:2;min-width:78px;padding:3px 7px;border-radius:8px;background:#fff;border:2px solid #eab308;box-shadow:0 4px 12px rgba(0,0,0,.18);text-align:center;line-height:1.1;}" +
      ".cg-v497-plakat b{display:block;font-size:16px;font-weight:900;}" +
      ".cg-v497-plakat.is-p3 b{color:#0284c7;}.cg-v497-plakat.is-p5 b{color:#dc2626;}.cg-v497-plakat.is-px b{color:#059669;}" +
      ".cg-v497-plakat small{display:block;font-size:7.6px;font-weight:900;color:#0f172a;text-transform:uppercase;letter-spacing:.04em;}" +
      ".cg-v497-info{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:4px;padding-right:16px;}" +
      ".cg-v497-badge{display:inline-flex;align-self:flex-start;padding:2px 7px;border-radius:999px;background:#0e7490;color:#fff;font-size:9px;font-weight:900;}" +
      ".cg-v497-badge.is-extra{background:#b45309;}" +
      ".cg-v497-title{font-size:13px;font-weight:900;line-height:1.2;}" +
      ".cg-v497-left{font-size:10.8px;font-weight:800;color:#dc2626;}" +
      "html[data-theme='dark'] .cg-v497-left{color:#fca5a5;}" +
      ".cg-v497-codebox{display:inline-flex;align-items:center;justify-content:center;padding:4px 9px;border-radius:8px;background:#0f172a;color:#38bdf8;font-family:ui-monospace,Consolas,monospace;font-size:13.2px;font-weight:900;letter-spacing:.08em;border:1px dashed #38bdf8;}" +
      ".cg-v497-note{font-size:9.8px;color:#475569;line-height:1.25;}" +
      "html[data-theme='dark'] .cg-v497-note{color:#94a3b8;}" +
      ".cg-v497-acts{display:flex;gap:6px;margin-top:8px;}" +
      ".cg-v497-btn{flex:1 1 auto;height:34px;padding:0 11px;border-radius:9px;border:1px solid rgba(14,116,144,.36);background:#fff;color:#0e7490;font-family:inherit;font-size:11.4px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;text-decoration:none;white-space:nowrap;}" +
      ".cg-v497-btn.is-pri{background:linear-gradient(135deg,#0e7490,#0284c7);border-color:#0e7490;color:#fff;}" +
      ".cg-v497-btn.is-wa{background:#16a34a;border-color:#15803d;color:#fff;}" +
      "html[data-theme='dark'] .cg-v497-btn{background:#1e293b;color:#7dd3fc;border-color:rgba(92,200,223,.38);}" +
      "html[data-theme='dark'] .cg-v497-btn.is-pri{background:linear-gradient(135deg,#0e7490,#2CA4BE);color:#fff;}" +
      ".cg-v497-tk-ico{width:18px;height:18px;border-radius:50%;object-fit:cover;vertical-align:-4px;margin-right:5px;border:1px solid #2CA4BE;background:#fff;}" +
      /* Rabattcode-Box DIREKT unter dem Quadratmeter-Rechner */
      "#cgV498CalcPromoBar{margin-top:12px;padding:11px 13px;border-radius:14px;background:linear-gradient(135deg,rgba(14,116,144,.08),rgba(234,179,8,.10));border:1.5px solid rgba(14,116,144,.36);display:flex;flex-direction:column;gap:8px;box-sizing:border-box;transition:box-shadow .25s ease;}" +
      "#cgV498CalcPromoBar.is-hi{box-shadow:0 0 0 4px rgba(14,116,144,.34);}" +
      "html[data-theme='dark'] #cgV498CalcPromoBar{background:linear-gradient(135deg,rgba(15,23,42,.88),rgba(14,116,144,.22));border-color:rgba(92,200,223,.44);color:#f1f5f9;}" +
      ".cg-v498-cbhd{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}" +
      ".cg-v498-cbhd strong{font-size:12.6px;font-weight:900;}" +
      ".cg-v498-cbhd span{font-size:11px;color:#475569;font-weight:600;}" +
      "html[data-theme='dark'] .cg-v498-cbhd span{color:#cbd5e1;}" +
      ".cg-v498-cbrow{display:flex;gap:7px;flex-wrap:wrap;align-items:center;}" +
      ".cg-v498-cbrow input{flex:1 1 180px;height:36px;padding:0 11px;border-radius:9px;border:1.5px solid rgba(148,163,184,.44);background:#fff;color:#0f172a;font-family:ui-monospace,Consolas,monospace;font-size:13px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;box-sizing:border-box;}" +
      "html[data-theme='dark'] .cg-v498-cbrow input{background:#0f172a;color:#f8fafc;border-color:rgba(148,163,184,.36);}" +
      ".cg-v497-res{padding:9px 11px;border-radius:10px;font-size:11.8px;font-weight:700;line-height:1.35;}" +
      ".cg-v497-res.is-err{background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.38);color:#b91c1c;}" +
      ".cg-v497-res.is-ok{background:rgba(22,163,74,.12);border:1px solid rgba(22,163,74,.38);color:#166534;}" +
      "html[data-theme='dark'] .cg-v497-res.is-err{color:#fecaca;}html[data-theme='dark'] .cg-v497-res.is-ok{color:#bbf7d0;}" +
      /* Supervisor Kampagnen-UI */
      ".cg-v497-supbox{display:flex;flex-direction:column;gap:9px;}" +
      ".cg-v498-statuspill{padding:8px 11px;border-radius:11px;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:space-between;gap:8px;}" +
      ".cg-v498-statuspill.is-on{background:rgba(22,163,74,.14);border:1.5px solid rgba(22,163,74,.42);color:#166534;}" +
      ".cg-v498-statuspill.is-off{background:rgba(220,38,38,.12);border:1.5px solid rgba(220,38,38,.38);color:#b91c1c;}" +
      "html[data-theme='dark'] .cg-v498-statuspill.is-on{background:rgba(34,197,94,.22);color:#bbf7d0;}" +
      "html[data-theme='dark'] .cg-v498-statuspill.is-off{background:rgba(239,68,68,.22);color:#fecaca;}" +
      ".cg-v497-supstats{display:flex;flex-wrap:wrap;gap:6px;}" +
      ".cg-v497-supstats span{padding:4px 9px;border-radius:999px;font-size:10.8px;font-weight:800;background:rgba(14,116,144,.12);color:#0e7490;}" +
      "html[data-theme='dark'] .cg-v497-supstats span{background:rgba(44,164,190,.22);color:#7dd3fc;}" +
      ".cg-v497-supcard{padding:10px;border-radius:12px;border:1px solid rgba(148,163,184,.34);background:#f8fafc;display:flex;flex-direction:column;gap:7px;}" +
      "html[data-theme='dark'] .cg-v497-supcard{background:rgba(30,41,59,.74);border-color:rgba(148,163,184,.28);}" +
      ".cg-v497-supg2{display:grid;grid-template-columns:1fr 1fr;gap:6px;}" +
      ".cg-v497-supg3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;}" +
      ".cg-v497-supchk{display:flex;align-items:center;gap:7px;font-size:11.6px;font-weight:800;cursor:pointer;}" +
      ".cg-v497-supchk input{width:17px;height:17px;accent-color:#0e7490;}" +
      ".cg-v497-supcard input[type=text],.cg-v497-supcard input[type=number],.cg-v497-supcard input[type=date],.cg-v497-supcard select{height:31px;padding:0 8px;border-radius:8px;border:1px solid rgba(148,163,184,.38);background:#fff;color:#0f172a;font-family:inherit;font-size:11.2px;font-weight:700;width:100%;box-sizing:border-box;}" +
      "html[data-theme='dark'] .cg-v497-supcard input[type=text],html[data-theme='dark'] .cg-v497-supcard input[type=number],html[data-theme='dark'] .cg-v497-supcard input[type=date],html[data-theme='dark'] .cg-v497-supcard select{background:#0f172a;color:#f8fafc;border-color:rgba(148,163,184,.32);}" +
      "@media(max-width:768px){#cgV497CleanyPop{top:62px;width:calc(100vw - 16px);right:8px!important;left:8px!important;}.cg-v497-supg2,.cg-v497-supg3{grid-template-columns:1fr;}}";
    (document.head || document.documentElement).appendChild(st);
  }

  /* ================= 2) FIREBASE CONFIG, TRAFFIC & TAGES-CODES ================= */
  var cachedCfg   = JSON.parse(JSON.stringify(DEFAULT_CFG));
  var cachedDaily = null;
  var todayVisits = 0;
  var appliedPromo = null; /* { code, pct, service, dayIso } */

  function fetchConfig(){
    return fetch(CFG_URL, { cache: "no-store" })
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(d){
        if (d && typeof d === "object") {
          cachedCfg = Object.assign({}, DEFAULT_CFG, d);
          cachedCfg.enabled = (d.enabled === true);
          if (!Array.isArray(cachedCfg.extras)) cachedCfg.extras = [];
        } else {
          cachedCfg = JSON.parse(JSON.stringify(DEFAULT_CFG));
        }
        return cachedCfg;
      }).catch(function(){ return cachedCfg; });
  }

  function saveConfigToCloud(newCfg){
    return getSupTokenAsync().then(function(tok){
      if (!tok) return false;
      return fetch(CFG_URL + "?auth=" + encodeURIComponent(tok), {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(newCfg)
      }).then(function(r){
        if (!r.ok) return false;
        cachedCfg = JSON.parse(JSON.stringify(newCfg));
        return true;
      });
    }).catch(function(){ return false; });
  }

  function recordAnonymousVisit(dayIso){
    var sk = VISIT_KEY + dayIso;
    var url = TRAFFIC_BASE + "/" + dayIso + ".json";
    return fetch(url, { cache: "no-store" }).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
      var cnt = (d && typeof d.visits === "number") ? d.visits : 0;
      todayVisits = cnt;
      var already = false;
      try { already = sessionStorage.getItem(sk) === "1"; } catch (_) {}
      if (!already) {
        cnt += 1; todayVisits = cnt;
        try { sessionStorage.setItem(sk, "1"); } catch (_) {}
        fetch(url, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ visits: cnt, updatedAt: Date.now() }) }).catch(function(){});
      }
      return cnt;
    }).catch(function(){ return 0; });
  }

  function buildFreshDailyNode(dayIso, cfg){
    var pools = {};
    if (cfg.carpetEnabled !== false) {
      var c3 = Math.max(0, Math.min(20, parseInt(cfg.carpetCount3, 10) || 0));
      var c5 = Math.max(0, Math.min(20, parseInt(cfg.carpetCount5, 10) || 0));
      var slots = [];
      for (var i = 0; i < c3; i++) slots.push({ code: randCode("CG3"), pct: 3, used: false, usedAt: 0 });
      for (var j = 0; j < c5; j++) slots.push({ code: randCode("CG5"), pct: 5, used: false, usedAt: 0 });
      for (var k = slots.length - 1; k > 0; k--) {
        var r = Math.floor(Math.random() * (k + 1));
        var tmp = slots[k]; slots[k] = slots[r]; slots[r] = tmp;
      }
      pools.carpet = {
        id: "carpet", service: "teppich", title: cfg.carpetTitle || "Teppichreinigung",
        limit: slots.length, usedCount: 0, slots: slots
      };
    }
    (cfg.extras || []).forEach(function(ex){
      if (!ex || ex.enabled === false) return;
      if (ex.startDate && dayIso < ex.startDate) return;
      if (ex.endDate && dayIso > ex.endDate) return;
      var lim = Math.max(1, Math.min(30, parseInt(ex.dailyLimit, 10) || 3));
      var pct = Math.max(1, Math.min(50, parseInt(ex.pct, 10) || 5));
      var pSlots = [];
      for (var m = 0; m < lim; m++) pSlots.push({ code: randCode("CG" + pct), pct: pct, used: false, usedAt: 0 });
      pools[ex.id] = {
        id: ex.id, service: ex.service || "alle", title: ex.title || (pct + "% " + serviceLabel(ex.service)),
        limit: lim, usedCount: 0, slots: pSlots, isExtra: true, pct: pct
      };
    });
    return { day: dayIso, createdAt: Date.now(), pools: pools };
  }

  function ensureDailyNode(dayIso, cfg){
    var url = DAILY_BASE + "/" + dayIso + ".json";
    return fetch(url, { cache: "no-store" })
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(d){
        if (d && d.pools && typeof d.pools === "object") {
          var fresh = buildFreshDailyNode(dayIso, cfg);
          var needPatch = false;
          Object.keys(fresh.pools).forEach(function(pid){
            if (!d.pools[pid]) { d.pools[pid] = fresh.pools[pid]; needPatch = true; }
          });
          cachedDaily = d;
          if (needPatch) {
            return fetch(url, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) })
              .then(function(){ return d; }).catch(function(){ return d; });
          }
          return d;
        }
        var created = buildFreshDailyNode(dayIso, cfg);
        cachedDaily = created;
        return fetch(url, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(created) })
          .then(function(){ return created; }).catch(function(){ return created; });
      }).catch(function(){ return cachedDaily; });
  }

  function pickNextAvailableOffer(daily){
    if (!daily || !daily.pools) return null;
    var candidates = [];
    Object.keys(daily.pools).forEach(function(pid){
      var pool = daily.pools[pid];
      if (!pool || !Array.isArray(pool.slots)) return;
      var leftSlots = pool.slots.filter(function(s){ return s && !s.used; });
      if (!leftSlots.length) return;
      if ((pool.usedCount || 0) >= (pool.limit || pool.slots.length)) return;
      candidates.push({ pool: pool, slot: leftSlots[0], left: leftSlots.length });
    });
    if (!candidates.length) return null;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  /* ================= 3) QUADRATMETER-RECHNER FINDEN & RABATTCODE-BOX DIREKT DARUNTER ================= */
  function isInsideAdminModal(el){
    return !!(el && el.closest && el.closest("#cgWorkerProModal, #cgSupervisorModal, #cgV471RouteModal, #cgV492DriverModal, #cgV476AdminOverlay, #cgV323ApptModal"));
  }

  function findPublicCarpetCalcContainer(){
    /* 1) Direkte bekannte Rechner-IDs/-Container pruefen */
    var directSels = [
      "#cgTarifCalc", "#cgAreaCalc", "#cgCarpetCalc", "#tarifrechner", "#preisrechner",
      "#teppichRechner", ".carpet-calc", ".calc-card", ".tarif-calc", "[data-calc='carpet']"
    ];
    for (var i = 0; i < directSels.length; i++) {
      var el = document.querySelector(directSels[i]);
      if (el && !isInsideAdminModal(el)) return el;
    }

    /* 2) Intelligente Suche ueber den oeffentlichen m2-Rechner (Laenge/Breite/m2 + Teppichart) */
    var inputs = document.querySelectorAll("input[type='number'], input[type='range'], select");
    for (var j = 0; j < inputs.length; j++) {
      var inp = inputs[j];
      if (isInsideAdminModal(inp)) continue;
      var box = inp.closest("section, .card, .calc-box, .calc-wrap, .panel, form, div[id]");
      while (box && box !== document.body) {
        if (isInsideAdminModal(box)) break;
        var txt = String(box.textContent || "");
        var hasCarpet = /Maschinenteppich|Wollteppich|Perser|Hochflor|Seidenteppich|Teppichart/i.test(txt);
        var hasArea   = /m\u00B2|Quadratmeter|L\u00E4nge|Breite|Tarifberechnung/i.test(txt);
        if (hasCarpet && hasArea && box.offsetHeight > 120 && box.offsetHeight < 1800) {
          return box;
        }
        box = box.parentElement;
      }
    }
    return null;
  }

  /* Liest gewaehlte Teppichart, m2 & Gesamtpreis live aus dem Quadratmeter-Rechner aus */
  function readPublicCalcSummary(calcRoot){
    var res = { carpet: "Teppichreinigung", area: "", price: 0, priceText: "" };
    if (!calcRoot) return res;

    var sel = calcRoot.querySelector("select");
    if (sel && sel.selectedIndex >= 0 && sel.options[sel.selectedIndex]) {
      res.carpet = sel.options[sel.selectedIndex].text.trim();
    } else {
      var actBtns = calcRoot.querySelectorAll("button.active, button.is-on, button.selected, button[aria-pressed='true'], .is-active");
      for (var i = 0; i < actBtns.length; i++) {
        var t = String(actBtns[i].textContent || "").trim();
        if (/teppich|perser|hochflor|woll|seiden|viskose|schmutzfang|designer/i.test(t)) {
          res.carpet = t; break;
        }
      }
    }

    var fullTxt = String(calcRoot.textContent || "");
    var mArea = fullTxt.match(/(\d+(?:[.,]\d+)?)\s*m\u00B2/i);
    if (mArea) res.area = mArea[1] + " m\u00B2";

    /* Hoechsten bzw. finalen Euro-Betrag im Rechner lesen (Gesamtpreis) */
    var priceEls = calcRoot.querySelectorAll("[id*='total'], [id*='sum'], [id*='preis'], [id*='price'], [class*='total'], [class*='price'], [class*='sum'], strong, b");
    var foundEur = 0;
    for (var p = priceEls.length - 1; p >= 0; p--) {
      if (priceEls[p].closest && priceEls[p].closest("#cgV498CalcPromoBar")) continue;
      var pt = String(priceEls[p].textContent || "");
      var mm = pt.match(/(\d{1,5}(?:[.,]\d{1,2})?)\s*\u20AC/);
      if (mm) {
        var val = parseFloat(mm[1].replace(",", "."));
        if (val >= 5) { foundEur = val; res.priceText = mm[0]; break; }
      }
    }
    res.price = foundEur;
    return res;
  }

  function renderAppliedResultInCalc(calcRoot, outEl){
    if (!outEl || !appliedPromo) return;
    var tr = T();
    var sum = readPublicCalcSummary(calcRoot);
    var calcLine = "";
    var discStr = "";
    if (sum.price > 0) {
      var save  = Math.round(sum.price * (appliedPromo.pct / 100) * 100) / 100;
      var after = Math.round((sum.price - save) * 100) / 100;
      discStr = after.toFixed(2).replace(".", ",") + " \u20AC (statt " + sum.price.toFixed(2).replace(".", ",") + " \u20AC)";
      calcLine = '<div style="margin-top:4px;font-size:12.4px">' + esc(tr.okCalcLine
        .replace("{pct}", String(appliedPromo.pct))
        .replace("{after}", after.toFixed(2).replace(".", ","))
        .replace("{before}", sum.price.toFixed(2).replace(".", ","))
        .replace("{save}", save.toFixed(2).replace(".", ","))) + '</div>';
    }
    var waMsg = "Hallo Clean&Go Berlin, ich m\u00F6chte eine Teppichreinigung mit meinem Cleany Rabattcode anfragen:\n" +
      "\u2022 Teppichart / Leistung: " + sum.carpet + "\n" +
      (sum.area ? ("\u2022 Fl\u00E4che: " + sum.area + "\n") : "") +
      (discStr ? ("\u2022 Rechner-Preis mit Rabatt: " + discStr + "\n") : "") +
      "\u2022 Gepr\u00FCfter Cleany Code: " + appliedPromo.code + " (-" + appliedPromo.pct + "%)\n" +
      "\u2022 Datum: " + appliedPromo.dayIso;
    var waHref = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(waMsg);

    outEl.innerHTML =
      '<div class="cg-v497-res is-ok">' +
        '<div><b>' + esc(tr.okApplied.replace("{pct}", String(appliedPromo.pct)).replace("{code}", appliedPromo.code)) + '</b></div>' +
        calcLine +
        '<a class="cg-v497-btn is-wa" style="margin-top:8px;width:100%" href="' + esc(waHref) + '" target="_blank" rel="noopener">' + esc(tr.okWaBtn.replace("{pct}", String(appliedPromo.pct))) + '</a>' +
      '</div>';
  }

  function injectCalculatorPromoBar(prefCode){
    if (!cachedCfg.enabled && !prefCode) return null;
    injectCssOnce();
    var calcRoot = findPublicCarpetCalcContainer();
    if (!calcRoot) return null;

    var bar = document.getElementById("cgV498CalcPromoBar");
    if (!bar) {
      var tr = T();
      bar = document.createElement("div");
      bar.id = "cgV498CalcPromoBar";
      bar.innerHTML =
        '<div class="cg-v498-cbhd">' +
          '<strong>' + esc(tr.calcBoxTitle) + '</strong>' +
          '<span>' + esc(tr.calcBoxSub) + '</span>' +
        '</div>' +
        '<div class="cg-v498-cbrow">' +
          '<input type="text" id="cgV498CalcCodeInp" autocomplete="off" placeholder="' + esc(tr.calcCodePh) + '">' +
          '<button type="button" class="cg-v497-btn is-pri" id="cgV498CalcApplyBtn">' + esc(tr.calcApplyBtn) + '</button>' +
        '</div>' +
        '<div id="cgV498CalcOut"></div>';
      calcRoot.appendChild(bar);

      var inp = bar.querySelector("#cgV498CalcCodeInp");
      var btn = bar.querySelector("#cgV498CalcApplyBtn");
      var out = bar.querySelector("#cgV498CalcOut");

      /* Wenn Kunde oben im Quadratmeter-Rechner Masse/Teppichart aendert -> Rabattpreis live mitrechnen! */
      calcRoot.addEventListener("input", function(){ if (appliedPromo) renderAppliedResultInCalc(calcRoot, out); });
      calcRoot.addEventListener("click", function(e){
        if (e.target && e.target.closest && e.target.closest("#cgV498CalcPromoBar")) return;
        if (appliedPromo) setTimeout(function(){ renderAppliedResultInCalc(calcRoot, out); }, 60);
      });

      btn.addEventListener("click", function(){
        var code = String(inp.value || "").trim().toUpperCase();
        if (!code) { out.innerHTML = '<div class="cg-v497-res is-err">' + esc(T().errEmpty) + '</div>'; return; }
        btn.disabled = true; btn.textContent = T().checking;
        verifyAndReserveCode(code, "teppich").then(function(res){
          btn.disabled = false; btn.textContent = T().calcApplyBtn;
          if (!res.ok) {
            out.innerHTML = '<div class="cg-v497-res is-err">' + esc(res.msg) + '</div>';
            return;
          }
          appliedPromo = res.promo;
          renderAppliedResultInCalc(calcRoot, out);
        });
      });
    }

    if (prefCode) {
      var inp2 = bar.querySelector("#cgV498CalcCodeInp");
      if (inp2) inp2.value = prefCode;
      bar.scrollIntoView({ behavior: "smooth", block: "center" });
      bar.classList.add("is-hi");
      setTimeout(function(){ bar.classList.remove("is-hi"); }, 2200);
    }
    return bar;
  }

  function verifyAndReserveCode(code, svc){
    var tr = T(), dayIso = getBerlinDateIso();
    var url = DAILY_BASE + "/" + dayIso + ".json";
    return fetch(url, { cache: "no-store" })
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(daily){
        if (!daily || !daily.pools) return { ok: false, msg: tr.errInvalid };

        var foundPool = null, foundPoolId = "", foundIdx = -1;
        Object.keys(daily.pools).forEach(function(pid){
          var p = daily.pools[pid];
          if (!p || !Array.isArray(p.slots)) return;
          for (var i = 0; i < p.slots.length; i++) {
            if (p.slots[i] && String(p.slots[i].code || "").toUpperCase() === code) {
              foundPool = p; foundPoolId = pid; foundIdx = i;
            }
          }
        });

        if (!foundPool) {
          var fullPool = null;
          Object.keys(daily.pools).forEach(function(pid){
            var p = daily.pools[pid];
            if (p && (p.service === svc || p.service === "alle") && (p.usedCount || 0) >= (p.limit || 5)) fullPool = p;
          });
          return { ok: false, msg: fullPool ? tr.errLimit.replace("{max}", String(fullPool.limit || 5)) : tr.errInvalid };
        }

        var lim = foundPool.limit || foundPool.slots.length;
        var usedNow = foundPool.slots.filter(function(s){ return s && s.used; }).length;
        if (usedNow >= lim) return { ok: false, msg: tr.errLimit.replace("{max}", String(lim)) };
        if (foundPool.slots[foundIdx].used) return { ok: false, msg: tr.errUsed };
        if (foundPool.service !== "alle" && foundPool.service !== svc) {
          return { ok: false, msg: tr.errSvc.replace("{svc}", serviceLabel(foundPool.service)) };
        }

        var pct = foundPool.slots[foundIdx].pct;
        foundPool.slots[foundIdx].used = true;
        foundPool.slots[foundIdx].usedAt = Date.now();
        foundPool.usedCount = usedNow + 1;
        cachedDaily = daily;

        fetch(DAILY_BASE + "/" + dayIso + "/pools/" + encodeURIComponent(foundPoolId) + ".json", {
          method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(foundPool)
        }).catch(function(){});

        var promoObj = { code: code, pct: pct, service: foundPool.service, dayIso: dayIso };
        try { localStorage.setItem(REDEEMED_KEY + dayIso, JSON.stringify(promoObj)); } catch (_) {}
        return { ok: true, promo: promoObj };
      }).catch(function(){ return { ok: false, msg: tr.errInvalid }; });
  }

  /* ================= 4) CLEANY ECKEN-POPUP (OBEN RECHTS / LINKS, ALLE 45 MIN.) ================= */
  function showCleanyCornerPopup(forceOffer){
    injectCssOnce();
    var old = document.getElementById("cgV497CleanyPop"); if (old) old.remove();
    var offer = forceOffer || pickNextAvailableOffer(cachedDaily);
    if (!offer) return;

    var side = "right";
    try {
      var prev = sessionStorage.getItem(CORNER_KEY) || "left";
      side = (prev === "right") ? "left" : "right";
      sessionStorage.setItem(CORNER_KEY, side);
      localStorage.setItem(LAST_POP_KEY, String(Date.now()));
    } catch (_) {}

    var tr = T(), pool = offer.pool, sl = offer.slot;
    var pctCls = sl.pct === 3 ? "is-p3" : (sl.pct === 5 ? "is-p5" : "is-px");
    var svcTxt = serviceLabel(pool.service);

    var pop = document.createElement("aside");
    pop.id = "cgV497CleanyPop";
    pop.className = (side === "left") ? "is-left" : "is-right";
    pop.innerHTML =
      '<button type="button" class="cg-v497-x" aria-label="Schlie\u00DFen">\u2715</button>' +
      '<div class="cg-v497-row">' +
        '<div class="cg-v497-mascot">' +
          '<img src="' + CLEANY_IMG + '" alt="Cleany">' +
          '<div class="cg-v497-plakat ' + pctCls + '"><b>-' + sl.pct + '%</b><small>RABATT</small></div>' +
        '</div>' +
        '<div class="cg-v497-info">' +
          '<span class="cg-v497-badge' + (pool.isExtra ? ' is-extra' : '') + '">' + esc(pool.isExtra ? tr.badgeExtra : tr.badgeDaily) + '</span>' +
          '<div class="cg-v497-title">' + esc(svcTxt) + '</div>' +
          '<div class="cg-v497-left">' + esc(tr.leftTxt.replace("{left}", String(offer.left)).replace("{max}", String(pool.limit))) + '</div>' +
          '<div class="cg-v497-codebox">' + esc(sl.code) + '</div>' +
          '<div class="cg-v497-note">' + esc(tr.watchMore) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="cg-v497-acts">' +
        '<button type="button" class="cg-v497-btn" id="cgP_copy">' + esc(tr.copyBtn) + '</button>' +
        '<button type="button" class="cg-v497-btn is-pri" id="cgP_use">' + esc(tr.redeemBtn) + '</button>' +
      '</div>';

    document.body.appendChild(pop);
    requestAnimationFrame(function(){ pop.classList.add("is-show"); });

    pop.querySelector(".cg-v497-x").addEventListener("click", function(){
      pop.classList.remove("is-show");
      setTimeout(function(){ pop.remove(); }, 340);
    });
    pop.querySelector("#cgP_copy").addEventListener("click", function(){
      try { navigator.clipboard.writeText(sl.code); } catch (_) {}
      this.textContent = tr.copiedBtn;
    });
    pop.querySelector("#cgP_use").addEventListener("click", function(){
      pop.remove();
      var bar = injectCalculatorPromoBar(sl.code);
      if (!bar) {
        try { navigator.clipboard.writeText(sl.code); } catch (_) {}
        toast("\u2705 Code " + sl.code + " kopiert \u2013 im Quadratmeter-Rechner eingeben!");
      }
    });
  }

  function injectTickerAnnouncement(cfg){
    if (!cfg || !cfg.enabled || cfg.tickerEnabled === false) return;
    var track = document.querySelector("#cgFloatingTicker .ticker-track, #cgFloatingTicker .cg-ticker-track, [id*='TickerTrack']");
    if (!track || track.querySelector("[data-cg-v497-tk='1']")) return;
    var tr = T();
    var maxCarpet = (parseInt(cfg.carpetCount3, 10) || 0) + (parseInt(cfg.carpetCount5, 10) || 0);
    var msg = tr.tickerMsg.replace("{max}", String(maxCarpet || 5));

    var sp = document.createElement("span");
    sp.setAttribute("data-cg-v497-tk", "1");
    sp.style.cursor = "pointer";
    sp.innerHTML = '<img class="cg-v497-tk-ico" src="' + CLEANY_IMG + '" alt="Cleany"><span class="tk-pill c-gold">CLEANY AKTION</span> ' + esc(msg);
    sp.addEventListener("click", function(){
      var bar = injectCalculatorPromoBar("");
      if (bar) bar.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    var sep = document.createElement("span"); sep.className = "ticker-sep"; sep.textContent = "\u2726";
    track.insertBefore(sep, track.firstChild);
    track.insertBefore(sp, track.firstChild);
  }

  /* ================= 5) SUPERVISOR-PANEL (VOLL EDITIERBAR + FREIGABE / SPERRE) ================= */
  var supDraft = null;

  function buildSupHtml(){
    injectCssOnce();
    var tr = T();
    if (!supDraft) supDraft = JSON.parse(JSON.stringify(cachedCfg || DEFAULT_CFG));
    if (!Array.isArray(supDraft.extras)) supDraft.extras = [];

    var isOn = (supDraft.enabled === true);
    var cUsed = (cachedDaily && cachedDaily.pools && cachedDaily.pools.carpet) ? (cachedDaily.pools.carpet.usedCount || 0) : 0;
    var cLim  = (cachedDaily && cachedDaily.pools && cachedDaily.pools.carpet) ? (cachedDaily.pools.carpet.limit || 5) : ((parseInt(supDraft.carpetCount3, 10) || 0) + (parseInt(supDraft.carpetCount5, 10) || 0));

    var extrasHtml = supDraft.extras.map(function(ex, idx){
      var sOpts = SERVICE_LIST.map(function(s){
        return '<option value="' + s.id + '"' + (ex.service === s.id ? ' selected' : '') + '>' + esc(s.de) + '</option>';
      }).join("");
      return '<div class="cg-v497-supcard" data-exidx="' + idx + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px">' +
          '<label class="cg-v497-supchk"><input type="checkbox" data-exf="enabled"' + (ex.enabled !== false ? ' checked' : '') + '><span>Aktiv</span></label>' +
          '<button type="button" class="cg-v475-btn is-dan" style="min-height:24px;padding:1px 8px;font-size:10px" data-exdel="' + idx + '">\u2715 L\u00F6schen</button>' +
        '</div>' +
        '<div class="cg-v497-supg2">' +
          '<label class="cg-v492-fld"><span>Leistung</span><select data-exf="service">' + sOpts + '</select></label>' +
          '<label class="cg-v492-fld"><span>Titel / Slogan</span><input type="text" data-exf="title" value="' + esc(ex.title || "") + '" placeholder="z.B. Polster-Aktion"></label>' +
        '</div>' +
        '<div class="cg-v497-supg3">' +
          '<label class="cg-v492-fld"><span>Rabatt %</span><input type="number" min="1" max="50" data-exf="pct" value="' + esc(ex.pct || 5) + '"></label>' +
          '<label class="cg-v492-fld"><span>Max. / Tag</span><input type="number" min="1" max="30" data-exf="dailyLimit" value="' + esc(ex.dailyLimit || 3) + '"></label>' +
          '<label class="cg-v492-fld"><span>Start-Datum</span><input type="date" data-exf="startDate" value="' + esc(ex.startDate || getBerlinDateIso()) + '"></label>' +
        '</div>' +
        '<label class="cg-v492-fld"><span>End-Datum (inklusive)</span><input type="date" data-exf="endDate" value="' + esc(ex.endDate || getBerlinDateIso()) + '"></label>' +
      '</div>';
    }).join("");

    return '<div class="cg-v497-supbox">' +
      '<div class="cg-v474-glbl">' + esc(tr.supHead) + '</div>' +
      '<div class="cg-v498-statuspill ' + (isOn ? 'is-on' : 'is-off') + '">' + esc(isOn ? tr.supStatusOn : tr.supStatusOff) + '</div>' +
      '<div class="cg-v497-supstats">' +
        '<span>\uD83D\uDC40 ' + esc(tr.supStatVisits) + ': <b>' + todayVisits + '</b></span>' +
        '<span>\uD83C\uDF81 ' + esc(tr.supStatUsed) + ': <b>' + cUsed + '/' + cLim + '</b></span>' +
        '<button type="button" class="cg-v475-btn" style="min-height:24px;padding:1px 9px;font-size:10px" id="cgV497SupShowCodes">' + esc(tr.supShowCodes) + '</button>' +
      '</div>' +
      '<div class="cg-v497-supcard">' +
        '<label class="cg-v497-supchk"><input type="checkbox" id="cgSP_enabled"' + (isOn ? ' checked' : '') + '><span>' + esc(tr.supMasterOn) + '</span></label>' +
        '<label class="cg-v497-supchk"><input type="checkbox" id="cgSP_ticker"' + (supDraft.tickerEnabled !== false ? ' checked' : '') + '><span>' + esc(tr.supTickerOn) + '</span></label>' +
        '<div class="cg-v497-supg2">' +
          '<label class="cg-v492-fld"><span>' + esc(tr.supIntLbl) + '</span><input type="number" min="5" max="720" id="cgSP_int" value="' + esc(supDraft.intervalMinutes || 45) + '"></label>' +
          '<label class="cg-v492-fld"><span>' + esc(tr.supLowLbl) + '</span><input type="number" min="5" max="500" id="cgSP_low" value="' + esc(supDraft.lowTrafficThreshold || 25) + '"></label>' +
        '</div>' +
      '</div>' +
      '<div class="cg-v497-supcard">' +
        '<strong style="font-size:11.8px">' + esc(tr.supCarpetHead) + '</strong>' +
        '<label class="cg-v497-supchk"><input type="checkbox" id="cgSP_cOn"' + (supDraft.carpetEnabled !== false ? ' checked' : '') + '><span>' + esc(tr.supCarpetOn) + '</span></label>' +
        '<div class="cg-v497-supg2">' +
          '<label class="cg-v492-fld"><span>' + esc(tr.supC3) + '</span><input type="number" min="0" max="20" id="cgSP_c3" value="' + esc(supDraft.carpetCount3 != null ? supDraft.carpetCount3 : 3) + '"></label>' +
          '<label class="cg-v492-fld"><span>' + esc(tr.supC5) + '</span><input type="number" min="0" max="20" id="cgSP_c5" value="' + esc(supDraft.carpetCount5 != null ? supDraft.carpetCount5 : 2) + '"></label>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">' +
        '<strong style="font-size:11.8px">' + esc(tr.supExtrasHead) + '</strong>' +
        '<button type="button" class="cg-v475-btn" style="min-height:28px;padding:2px 10px;font-size:10.8px" id="cgSP_addEx">' + esc(tr.supAddExtra) + '</button>' +
      '</div>' +
      extrasHtml +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">' +
        '<button type="button" class="cg-v475-btn is-pri" style="flex:1 1 200px" id="cgSP_save">' + esc(tr.supSaveBtn) + '</button>' +
        '<button type="button" class="cg-v475-btn" id="cgSP_prev">' + esc(tr.supPreviewBtn) + '</button>' +
      '</div>' +
    '</div>';
  }

  function readSupDraftFromDom(root){
    if (!supDraft) supDraft = JSON.parse(JSON.stringify(cachedCfg || DEFAULT_CFG));
    var g = function(s){ return root.querySelector(s); };
    if (g("#cgSP_enabled")) supDraft.enabled = !!g("#cgSP_enabled").checked;
    if (g("#cgSP_ticker"))  supDraft.tickerEnabled = !!g("#cgSP_ticker").checked;
    if (g("#cgSP_int"))     supDraft.intervalMinutes = Math.max(5, parseInt(g("#cgSP_int").value, 10) || 45);
    if (g("#cgSP_low"))     supDraft.lowTrafficThreshold = Math.max(5, parseInt(g("#cgSP_low").value, 10) || 25);
    if (g("#cgSP_cOn"))     supDraft.carpetEnabled = !!g("#cgSP_cOn").checked;
    if (g("#cgSP_c3"))      supDraft.carpetCount3 = Math.max(0, parseInt(g("#cgSP_c3").value, 10) || 0);
    if (g("#cgSP_c5"))      supDraft.carpetCount5 = Math.max(0, parseInt(g("#cgSP_c5").value, 10) || 0);

    var nextExtras = [];
    root.querySelectorAll("[data-exidx]").forEach(function(card){
      var idx = parseInt(card.getAttribute("data-exidx"), 10);
      var old = (supDraft.extras && supDraft.extras[idx]) || {};
      nextExtras.push({
        id: old.id || ("ex_" + Date.now() + "_" + idx),
        enabled: !!card.querySelector('[data-exf="enabled"]').checked,
        service: card.querySelector('[data-exf="service"]').value || "polster",
        title: card.querySelector('[data-exf="title"]').value.trim(),
        pct: Math.max(1, Math.min(50, parseInt(card.querySelector('[data-exf="pct"]').value, 10) || 5)),
        dailyLimit: Math.max(1, Math.min(30, parseInt(card.querySelector('[data-exf="dailyLimit"]').value, 10) || 3)),
        startDate: card.querySelector('[data-exf="startDate"]').value || getBerlinDateIso(),
        endDate: card.querySelector('[data-exf="endDate"]').value || getBerlinDateIso()
      });
    });
    supDraft.extras = nextExtras;
  }

  function wireSupPanel(root, rerenderFn){
    var tr = T();
    var addBtn = root.querySelector("#cgSP_addEx");
    if (addBtn) {
      addBtn.addEventListener("click", function(){
        readSupDraftFromDom(root);
        var d = getBerlinDateIso();
        supDraft.extras.push({ id: "ex_" + Date.now(), enabled: true, service: "polster", title: "Polster-Aktion", pct: 5, dailyLimit: 3, startDate: d, endDate: d });
        if (rerenderFn) rerenderFn();
      });
    }
    root.querySelectorAll("[data-exdel]").forEach(function(b){
      b.addEventListener("click", function(){
        readSupDraftFromDom(root);
        supDraft.extras.splice(parseInt(b.getAttribute("data-exdel"), 10), 1);
        if (rerenderFn) rerenderFn();
      });
    });
    var showBtn = root.querySelector("#cgV497SupShowCodes");
    if (showBtn) {
      showBtn.addEventListener("click", function(){
        var dayIso = getBerlinDateIso();
        ensureDailyNode(dayIso, cachedCfg).then(function(d){
          if (!d || !d.pools) { alert("Heute noch keine Codes generiert."); return; }
          var lines = ["Heutige Cleany Codes (" + dayIso + "):\n"];
          Object.keys(d.pools).forEach(function(pid){
            var p = d.pools[pid];
            lines.push("[" + serviceLabel(p.service) + " - " + (p.usedCount || 0) + "/" + p.limit + " genutzt]");
            (p.slots || []).forEach(function(s){ lines.push("  " + s.code + " (-" + s.pct + "%) -> " + (s.used ? "EINGELOEST" : "FREI")); });
          });
          alert(lines.join("\n"));
        });
      });
    }
    var prevBtn = root.querySelector("#cgSP_prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", function(){
        readSupDraftFromDom(root);
        ensureDailyNode(getBerlinDateIso(), supDraft).then(function(){ showCleanyCornerPopup(); });
      });
    }
    var saveBtn = root.querySelector("#cgSP_save");
    if (saveBtn) {
      saveBtn.addEventListener("click", function(){
        readSupDraftFromDom(root);
        saveConfigToCloud(supDraft).then(function(ok){
          if (!ok) { toast(tr.supSaveErr); return; }
          if (!supDraft.enabled) {
            var p = document.getElementById("cgV497CleanyPop"); if (p) p.remove();
            var cb = document.getElementById("cgV498CalcPromoBar"); if (cb) cb.remove();
          }
          ensureDailyNode(getBerlinDateIso(), supDraft).then(function(){
            toast(tr.supSaved);
            if (rerenderFn) rerenderFn();
          });
        });
      });
    }
  }

  /* Fail-Safe Observer: Falls der Supervisor-Modal-Tab aus irgendeinem Grund noch nicht neben "Mitarbeiter-Rechte" steht -> sofort einsetzen! */
  function ensureSupPromoTabInDom(){
    var permTab = document.querySelector('#cgV476AdminOverlay [data-rtab="perms"], .cg-v476-tabs [data-rtab="perms"]');
    if (!permTab || !permTab.parentNode) return;
    var tabBar = permTab.parentNode;
    if (tabBar.querySelector('[data-rtab="promo"]')) return;

    var b = document.createElement("button");
    b.type = "button";
    b.className = "cg-v476-tab";
    b.setAttribute("data-rtab", "promo");
    b.textContent = "\uD83C\uDF81 Cleany";
    permTab.insertAdjacentElement("afterend", b);
    tabBar.style.gridTemplateColumns = "repeat(" + tabBar.querySelectorAll(".cg-v476-tab").length + ", minmax(0, 1fr))";

    b.addEventListener("click", function(e){
      e.stopPropagation();
      tabBar.querySelectorAll(".cg-v476-tab").forEach(function(t){ t.classList.remove("is-on"); });
      b.classList.add("is-on");
      var body = tabBar.parentNode && tabBar.parentNode.querySelector(".cg-v483-rbody, .cg-v476-bd");
      if (body) {
        var rerender = function(){
          body.innerHTML = buildSupHtml();
          wireSupPanel(body, rerender);
        };
        fetchConfig().then(function(){ supDraft = null; rerender(); });
      }
    });
  }

  window.CG_CLEANY_PROMO = {
    showPopupNow: function(){ ensureDailyNode(getBerlinDateIso(), cachedCfg).then(function(){ showCleanyCornerPopup(); }); },
    buildSupHtml: buildSupHtml,
    wireSupPanel: wireSupPanel,
    refreshData: function(){ return fetchConfig().then(function(c){ return ensureDailyNode(getBerlinDateIso(), c); }); }
  };

  /* ================= 6) BOOT (NUR AKTIV WENN SUPERVISOR FREIGEGEBEN HAT! 45-MIN-TAKT!) ================= */
  var dropTimer = 0;

  function boot(){
    if (document.documentElement.classList.contains("cg-v492-driver-only")) return;
    if (/[?&]driver(?:=|\b)/i.test(location.search || "")) return;

    injectCssOnce();

    /* Fail-Safe Observer fuer den Supervisor-Tab "🎁 Cleany" neben "Mitarbeiter-Rechte" */
    if (typeof MutationObserver !== "undefined" && document.body) {
      new MutationObserver(function(){ ensureSupPromoTabInDom(); }).observe(document.body, { childList: true, subtree: true });
    }

    var dayIso = getBerlinDateIso();
    var forcePreview = false;
    try { forcePreview = /[?&]cleanypromo=1/i.test(location.search || ""); } catch (_) {}

    fetchConfig().then(function(cfg){
      /* Anonyme Besucher-Zaehlung laeuft unauffaellig im Hintergrund fuer das Supervisor-Dashboard */
      recordAnonymousVisit(dayIso);

      /* WICHTIG: Solange AUS -> KEIN Popup, KEIN Ticker, KEINE Rechner-Box fuer Besucher! */
      if (cfg.enabled !== true && !forcePreview) return;

      injectCalculatorPromoBar("");
      setTimeout(function(){ injectCalculatorPromoBar(""); }, 1200);
      setTimeout(function(){ injectTickerAnnouncement(cfg); }, 1100);

      ensureDailyNode(dayIso, cfg).then(function(daily){
        if (!daily) return;
        if (forcePreview) { setTimeout(function(){ showCleanyCornerPopup(); }, 500); return; }

        try { if (localStorage.getItem(REDEEMED_KEY + dayIso)) return; } catch (_) {}

        var intervalMs = Math.max(5, parseInt(cfg.intervalMinutes, 10) || 45) * 60000;

        function tryShowIfDue(){
          if (cachedCfg.enabled !== true) return;
          if (document.querySelector(".cg-v471-ov.is-open, .cg-v492-ov, #cgSupervisorModal.is-open, #cgWorkerProModal.is-open")) return;
          var lastTs = 0;
          try { lastTs = parseInt(localStorage.getItem(LAST_POP_KEY) || "0", 10) || 0; } catch (_) {}
          if (lastTs && (Date.now() - lastTs) < intervalMs) return;
          showCleanyCornerPopup();
        }

        /* Erster Auftritt nach 9 Sek. (wenn 45 Min. seit letztem Mal vergangen sind), dann alle 45 Min. pruefen */
        setTimeout(tryShowIfDue, 9000);
        clearInterval(dropTimer);
        dropTimer = setInterval(tryShowIfDue, 60000);
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(boot, 500); });
  else setTimeout(boot, 500);
})();