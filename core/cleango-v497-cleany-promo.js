/* Clean&Go Berlin - v497 Cleany Tages-Rabatt & Kampagnen-System
   - Taegliche Teppichreinigung-Aktion (Standard: 3x 3% & 2x 5% = 5x pro Tag, jeden Tag neu in Firebase)
   - Anonyme Besucher-Analyse (ohne Cookies): Bei ruhigen Tagen erscheint Cleany frueher & oefter
   - Cleany poppt abwechselnd oben rechts & oben links mit farbigem Rabatt-Plakat auf
   - Code-Einloesung direkt pruefbar gegen Firebase-Tageslimit (ab dem 6. Versuch: Limit erreicht!)
   - Live-Ticker Anreiz-Meldung mit Cleany-Sticker
   - Voll editierbare Supervisor-Zusatzaktionen fuer ALLE Leistungen (%, Tageslimit, Zeitraum Von-Bis) */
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
  var SHOWN_KEY    = "cg_v497_shown_cnt_";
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

  var DEFAULT_CFG = {
    enabled: true,
    tickerEnabled: true,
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
      redeemBtn: "\uD83C\uDF81 Jetzt einl\u00F6sen",
      validFor: "G\u00FCltig f\u00FCr",
      watchMore: "Weitere Aktionen folgen \u2013 regelm\u00E4\u00DFig reinschauen!",
      tickerMsg: "Cleany verteilt t\u00E4glich {max}\u00D7 3% & 5% Rabattcodes f\u00FCr Teppichreinigung \u2013 weitere Aktionen folgen, regelm\u00E4\u00DFig vorbeischauen!",
      tickerExtra: "Cleany Extra-Aktion: {pct}% auf {svc} ({max}\u00D7 t\u00E4glich) \u2013 Augen auf!",
      modalTitle: "\uD83C\uDF81 Cleany Rabattcode einl\u00F6sen",
      modalSub: "Gilt bei Preisanfragen \u2013 solange das Tageslimit noch nicht erreicht ist.",
      codeLbl: "Dein Cleany Rabattcode",
      codePh: "z.B. CG5-XXXX",
      svcLbl: "Gew\u00FCnschte Leistung",
      priceLbl: "Gesch\u00E4tzter Betrag in \u20AC (optional)",
      checkBtn: "\u2705 Code pr\u00FCfen & reservieren",
      checking: "Pr\u00FCfe Tageslimit\u2026",
      errEmpty: "Bitte zuerst einen Rabattcode eingeben.",
      errInvalid: "Dieser Rabattcode ist heute leider nicht g\u00FCltig oder falsch geschrieben.",
      errUsed: "Dieser Code wurde bereits eingel\u00F6st. Schau f\u00FCr neue Codes oder morgen wieder vorbei!",
      errLimit: "\u23F3 F\u00FCr heute ist das Tageslimit ({max}\u00D7) leider erreicht \u2013 schau morgen wieder vorbei, dann startet Cleany neu!",
      errSvc: "Dieser Code gilt nur f\u00FCr: {svc}. Bitte passende Leistung w\u00E4hlen.",
      okTitle: "\uD83C\uDF89 {pct}% Rabatt erfolgreich reserviert!",
      okDesc: "Code {code} gilt heute f\u00FCr {svc}. Zeige oder sende ihn direkt mit deiner Preisanfrage!",
      okCalc: "Mit {pct}% Rabatt: {after} \u20AC statt {before} \u20AC (du sparst {save} \u20AC)",
      waBtn: "Mit {pct}% Rabatt per WhatsApp anfragen",
      openRedeemPill: "\uD83C\uDF81 Cleany Rabattcode einl\u00F6sen",
      supHead: "\uD83C\uDF81 Cleany Tages-Rabatte & Sonderaktionen (Supervisor)",
      supMasterOn: "Cleany Rabatt-System aktiv (An / Aus)",
      supTickerOn: "Anreiz-Hinweis mit Cleany im Live-Ticker anzeigen",
      supLowLbl: "Wenige-Besucher-Grenze (Aufrufe/Tag f\u00FCr h\u00E4ufigeres Aufpoppen)",
      supCarpetHead: "1. T\u00E4gliche Teppichreinigung-Aktion (3% & 5%)",
      supCarpetOn: "Teppichreinigung-Tagescodes aktiv",
      supC3: "Anzahl 3%-Codes / Tag",
      supC5: "Anzahl 5%-Codes / Tag",
      supExtrasHead: "2. Zus\u00E4tzliche Sonderaktionen (Andere Leistungen & Zeitr\u00E4ume)",
      supAddExtra: "+ Neue Sonderaktion hinzuf\u00FCgen",
      supSaveBtn: "\uD83D\uDCBE Alle Aktionen in Firebase speichern",
      supPreviewBtn: "\uD83D\uDC41 Cleany-Popup jetzt testen",
      supSaved: "\u2705 Cleany-Aktionen gespeichert & live synchronisiert!",
      supSaveErr: "\u26A0 Speichern fehlgeschlagen \u2013 bitte Supervisor-Login & Firebase-Regeln pr\u00FCfen.",
      supStatVisits: "Besucher heute",
      supStatUsed: "Teppich-Codes heute",
      supShowCodes: "\uD83D\uDD11 Heutige Codes anzeigen"
    },
    tr: {
      badgeDaily: "G\u00DCNL\u00DCK L\u0130M\u0130TL\u0130",
      badgeExtra: "\u00D6ZEL KAMPANYA",
      leftTxt: "Bug\u00FCn son {left} / {max} hak!",
      copyBtn: "\uD83D\uDCCB Kodu Kopyala",
      copiedBtn: "\u2705 Kopyaland\u0131!",
      redeemBtn: "\uD83C\uDF81 Hemen Kullan",
      validFor: "Ge\u00E7erli hizmet",
      watchMore: "Yeni kampanyalar i\u00E7in sitemizi takipte kal\u0131n!",
      tickerMsg: "Cleany her g\u00FCn hal\u0131 y\u0131kama i\u00E7in {max}\u00D7 %3 & %5 indirim kodu da\u011F\u0131t\u0131yor \u2013 s\u0131k s\u0131k ziyaret edin!",
      tickerExtra: "Cleany \u00D6zel: {svc} i\u00E7in %{pct} indirim (g\u00FCnde {max}\u00D7)!",
      modalTitle: "\uD83C\uDF81 Cleany \u0130ndirim Kodu Kullan",
      modalSub: "Fiyat taleplerinde g\u00FCnl\u00FCk limit dolana kadar ge\u00E7erlidir.",
      codeLbl: "Cleany \u0130ndirim Kodunuz",
      codePh: "\u00F6rn. CG5-XXXX",
      svcLbl: "Hizmet Se\u00E7in",
      priceLbl: "Tahmini Tutar \u20AC (opsiyonel)",
      checkBtn: "\u2705 Kodu Do\u011Frula & Ay\u0131rt",
      checking: "Kontrol ediliyor\u2026",
      errEmpty: "L\u00FCtfen bir indirim kodu girin.",
      errInvalid: "Bu kod bug\u00FCn ge\u00E7erli de\u011Fil veya hatal\u0131 yaz\u0131ld\u0131.",
      errUsed: "Bu kod daha \u00F6nce kullan\u0131ld\u0131. Yar\u0131n tekrar kontrol edin!",
      errLimit: "\u23F3 Bug\u00FCn i\u00E7in g\u00FCnl\u00FCk limit ({max}\u00D7) doldu \u2013 yar\u0131n tekrar u\u011Fray\u0131n, Cleany yeni kodlarla d\u00F6n\u00FCyor!",
      errSvc: "Bu kod sadece \u015Fu hizmette ge\u00E7erli: {svc}.",
      okTitle: "\uD83C\uDF89 %{pct} \u0130ndirim Ay\u0131rt\u0131ld\u0131!",
      okDesc: "{code} kodu bug\u00FCn {svc} i\u00E7in ge\u00E7erli.",
      okCalc: "%{pct} indirimle: {after} \u20AC (normal: {before} \u20AC, kazan\u00E7: {save} \u20AC)",
      waBtn: "%{pct} \u0130ndirimle WhatsApp'tan Sor",
      openRedeemPill: "\uD83C\uDF81 Cleany \u0130ndirim Kodu",
      supHead: "\uD83C\uDF81 Cleany G\u00FCnl\u00FCk \u0130ndirimler & Kampanyalar (Supervisor)",
      supMasterOn: "Cleany \u0130ndirim Sistemi A\u00E7\u0131k / Kapal\u0131",
      supTickerOn: "Canl\u0131 Ticker'da Cleany duyurusunu g\u00F6ster",
      supLowLbl: "D\u00FC\u015F\u00FCk ziyaret\u00E7i e\u015Fi\u011Fi (g\u00FCnl\u00FCk ziyaret)",
      supCarpetHead: "1. G\u00FCnl\u00FCk Hal\u0131 Y\u0131kama Kampanyas\u0131 (%3 & %5)",
      supCarpetOn: "Hal\u0131 y\u0131kama g\u00FCnl\u00FCk kodlar\u0131 aktif",
      supC3: "G\u00FCnl\u00FCk %3 kod adedi",
      supC5: "G\u00FCnl\u00FCk %5 kod adedi",
      supExtrasHead: "2. Ek Kampanyalar (Di\u011Fer Hizmetler & Tarih Aral\u0131klar\u0131)",
      supAddExtra: "+ Yeni Kampanya Ekle",
      supSaveBtn: "\uD83D\uDCBE T\u00FCm Kampanyalar\u0131 Kaydet",
      supPreviewBtn: "\uD83D\uDC41 Cleany \u00D6nizleme Test Et",
      supSaved: "\u2705 Cleany kampanyalar\u0131 kaydedildi!",
      supSaveErr: "\u26A0 Kay\u0131t ba\u015Far\u0131s\u0131z \u2013 Supervisor giri\u015Fi ve Firebase kurallar\u0131n\u0131 kontrol edin.",
      supStatVisits: "Bug\u00FCn ziyaret",
      supStatUsed: "Hal\u0131 kodlar\u0131 bug\u00FCn",
      supShowCodes: "\uD83D\uDD11 Bug\u00FCnk\u00FC kodlar\u0131 g\u00F6ster"
    },
    en: {
      badgeDaily: "DAILY LIMITED",
      badgeExtra: "SPECIAL OFFER",
      leftTxt: "{left} of {max} left today!",
      copyBtn: "\uD83D\uDCCB Copy Code",
      copiedBtn: "\u2705 Copied!",
      redeemBtn: "\uD83C\uDF81 Redeem Now",
      validFor: "Valid for",
      watchMore: "More offers coming soon \u2013 check back regularly!",
      tickerMsg: "Cleany drops {max}\u00D7 3% & 5% carpet cleaning codes daily \u2013 check back regularly for more deals!",
      tickerExtra: "Cleany Special: {pct}% off {svc} ({max}\u00D7 daily)!",
      modalTitle: "\uD83C\uDF81 Redeem Cleany Discount Code",
      modalSub: "Valid on price inquiries while the daily limit lasts.",
      codeLbl: "Your Cleany Discount Code",
      codePh: "e.g. CG5-XXXX",
      svcLbl: "Select Service",
      priceLbl: "Estimated Amount in \u20AC (optional)",
      checkBtn: "\u2705 Verify & Reserve Code",
      checking: "Checking daily limit\u2026",
      errEmpty: "Please enter a discount code first.",
      errInvalid: "This code is not valid today or misspelled.",
      errUsed: "This code has already been used. Check back tomorrow!",
      errLimit: "\u23F3 Today's limit ({max}\u00D7) has been reached \u2013 visit again tomorrow for fresh Cleany codes!",
      errSvc: "This code is only valid for: {svc}.",
      okTitle: "\uD83C\uDF89 {pct}% Discount Reserved!",
      okDesc: "Code {code} is valid today for {svc}.",
      okCalc: "With {pct}% off: {after} \u20AC instead of {before} \u20AC (save {save} \u20AC)",
      waBtn: "Inquire on WhatsApp with {pct}% Off",
      openRedeemPill: "\uD83C\uDF81 Redeem Cleany Code",
      supHead: "\uD83C\uDF81 Cleany Daily Discounts & Campaigns (Supervisor)",
      supMasterOn: "Cleany Discount System Active (On / Off)",
      supTickerOn: "Show Cleany Promo Announcement in Live Ticker",
      supLowLbl: "Low-traffic threshold (visits/day for faster popup)",
      supCarpetHead: "1. Daily Carpet Cleaning Promo (3% & 5%)",
      supCarpetOn: "Daily carpet codes enabled",
      supC3: "Daily 3% codes",
      supC5: "Daily 5% codes",
      supExtrasHead: "2. Additional Campaigns (Other Services & Schedules)",
      supAddExtra: "+ Add Extra Campaign",
      supSaveBtn: "\uD83D\uDCBE Save All Campaigns to Firebase",
      supPreviewBtn: "\uD83D\uDC41 Preview Cleany Popup Now",
      supSaved: "\u2705 Cleany campaigns saved & synced!",
      supSaveErr: "\u26A0 Save failed \u2013 check Supervisor login & Firebase rules.",
      supStatVisits: "Visits today",
      supStatUsed: "Carpet codes today",
      supShowCodes: "\uD83D\uDD11 Show today's codes"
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

  /* ================= 1) STYLES (HELL/DUNKEL, DESKTOP, S26 ULTRA & IPHONE 13 PRO) ================= */
  function injectCssOnce(){
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent =
      ".cg-v497-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%) translateY(16px);z-index:2147483647;padding:10px 16px;border-radius:999px;background:#0f172a;color:#fff;border:1.5px solid #2CA4BE;font-size:12.2px;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:all .22s ease;max-width:92vw;text-align:center;}" +
      ".cg-v497-toast.is-on{opacity:1;transform:translateX(-50%) translateY(0);}" +
      /* Cleany Ecken-Pop-In (oben rechts / oben links im Wechsel!) */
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
      ".cg-v497-plakat b{display:block;font-size:16px;font-weight:900;letter-spacing:-.02em;}" +
      ".cg-v497-plakat.is-p3 b{color:#0284c7;}.cg-v497-plakat.is-p5 b{color:#dc2626;}.cg-v497-plakat.is-px b{color:#059669;}" +
      ".cg-v497-plakat small{display:block;font-size:7.6px;font-weight:900;color:#0f172a;text-transform:uppercase;letter-spacing:.04em;}" +
      ".cg-v497-info{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:4px;padding-right:16px;}" +
      ".cg-v497-badge{display:inline-flex;align-self:flex-start;padding:2px 7px;border-radius:999px;background:#0e7490;color:#fff;font-size:9px;font-weight:900;letter-spacing:.04em;}" +
      ".cg-v497-badge.is-extra{background:#b45309;}" +
      ".cg-v497-title{font-size:13px;font-weight:900;line-height:1.2;}" +
      ".cg-v497-left{font-size:10.8px;font-weight:800;color:#dc2626;}" +
      "html[data-theme='dark'] .cg-v497-left{color:#fca5a5;}" +
      ".cg-v497-codebox{display:inline-flex;align-items:center;justify-content:center;padding:4px 9px;border-radius:8px;background:#0f172a;color:#38bdf8;font-family:ui-monospace,Consolas,monospace;font-size:13.2px;font-weight:900;letter-spacing:.08em;border:1px dashed #38bdf8;}" +
      ".cg-v497-note{font-size:9.8px;color:#475569;line-height:1.25;}" +
      "html[data-theme='dark'] .cg-v497-note{color:#94a3b8;}" +
      ".cg-v497-acts{display:flex;gap:6px;margin-top:8px;}" +
      ".cg-v497-btn{flex:1 1 auto;height:33px;padding:0 10px;border-radius:9px;border:1px solid rgba(14,116,144,.36);background:#fff;color:#0e7490;font-family:inherit;font-size:11.2px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px;text-decoration:none;}" +
      ".cg-v497-btn.is-pri{background:linear-gradient(135deg,#0e7490,#0284c7);border-color:#0e7490;color:#fff;}" +
      ".cg-v497-btn.is-wa{background:#16a34a;border-color:#15803d;color:#fff;}" +
      "html[data-theme='dark'] .cg-v497-btn{background:#1e293b;color:#7dd3fc;border-color:rgba(92,200,223,.38);}" +
      "html[data-theme='dark'] .cg-v497-btn.is-pri{background:linear-gradient(135deg,#0e7490,#2CA4BE);color:#fff;}" +
      /* Einloese-Pill im Preisbereich + Einloese-Modal */
      ".cg-v497-pillbtn{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 13px;border-radius:999px;border:1.5px solid #0e7490;background:linear-gradient(135deg,rgba(14,116,144,.12),rgba(234,179,8,.14));color:#0f172a;font-family:inherit;font-size:11.5px;font-weight:900;cursor:pointer;margin:6px 0;}" +
      "html[data-theme='dark'] .cg-v497-pillbtn{color:#f8fafc;border-color:#2CA4BE;}" +
      ".cg-v497-tk-ico{width:18px;height:18px;border-radius:50%;object-fit:cover;vertical-align:-4px;margin-right:5px;border:1px solid #2CA4BE;background:#fff;}" +
      ".cg-v497-ov{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(15,23,42,.74);backdrop-filter:blur(8px);box-sizing:border-box;}" +
      ".cg-v497-dlg{width:min(440px,100%);max-height:92dvh;overflow-y:auto;border-radius:18px;background:#fff;color:#0f172a;border:1.5px solid #2CA4BE;box-shadow:0 24px 64px rgba(0,0,0,.45);}" +
      "html[data-theme='dark'] .cg-v497-dlg{background:#0f172a;color:#f1f5f9;}" +
      ".cg-v497-dhd{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:13px 16px;border-bottom:1px solid rgba(148,163,184,.26);}" +
      ".cg-v497-dhd h3{margin:0;font-size:15px;font-weight:900;}.cg-v497-dhd p{margin:3px 0 0;font-size:11px;color:#64748b;}" +
      ".cg-v497-dbd{padding:14px 16px 18px;display:flex;flex-direction:column;gap:10px;}" +
      ".cg-v497-fld{display:flex;flex-direction:column;gap:4px;font-size:11px;font-weight:800;}" +
      ".cg-v497-fld input,.cg-v497-fld select{height:38px;padding:0 11px;border-radius:10px;border:1.5px solid rgba(148,163,184,.40);background:#f8fafc;color:#0f172a;font-family:inherit;font-size:13px;font-weight:700;box-sizing:border-box;}" +
      "html[data-theme='dark'] .cg-v497-fld input,html[data-theme='dark'] .cg-v497-fld select{background:#1e293b;color:#f8fafc;border-color:rgba(148,163,184,.32);}" +
      ".cg-v497-res{padding:10px 12px;border-radius:11px;font-size:12px;font-weight:700;line-height:1.35;}" +
      ".cg-v497-res.is-err{background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.38);color:#b91c1c;}" +
      ".cg-v497-res.is-ok{background:rgba(22,163,74,.12);border:1px solid rgba(22,163,74,.38);color:#166534;}" +
      "html[data-theme='dark'] .cg-v497-res.is-err{color:#fecaca;}html[data-theme='dark'] .cg-v497-res.is-ok{color:#bbf7d0;}" +
      /* Supervisor Kampagnen-UI */
      ".cg-v497-supbox{display:flex;flex-direction:column;gap:9px;}" +
      ".cg-v497-supstats{display:flex;flex-wrap:wrap;gap:6px;}" +
      ".cg-v497-supstats span{padding:4px 9px;border-radius:999px;font-size:10.8px;font-weight:800;background:rgba(14,116,144,.12);color:#0e7490;}" +
      "html[data-theme='dark'] .cg-v497-supstats span{background:rgba(44,164,190,.22);color:#7dd3fc;}" +
      ".cg-v497-supcard{padding:10px;border-radius:12px;border:1px solid rgba(148,163,184,.34);background:#f8fafc;display:flex;flex-direction:column;gap:7px;}" +
      "html[data-theme='dark'] .cg-v497-supcard{background:rgba(30,41,59,.74);border-color:rgba(148,163,184,.28);}" +
      ".cg-v497-supg2{display:grid;grid-template-columns:1fr 1fr;gap:6px;}" +
      ".cg-v497-supg3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;}" +
      ".cg-v497-supchk{display:flex;align-items:center;gap:7px;font-size:11.6px;font-weight:800;cursor:pointer;}" +
      ".cg-v497-supchk input{width:16px;height:16px;accent-color:#0e7490;}" +
      ".cg-v497-supcard input[type=text],.cg-v497-supcard input[type=number],.cg-v497-supcard input[type=date],.cg-v497-supcard select{height:31px;padding:0 8px;border-radius:8px;border:1px solid rgba(148,163,184,.38);background:#fff;color:#0f172a;font-family:inherit;font-size:11.2px;font-weight:700;width:100%;box-sizing:border-box;}" +
      "html[data-theme='dark'] .cg-v497-supcard input[type=text],html[data-theme='dark'] .cg-v497-supcard input[type=number],html[data-theme='dark'] .cg-v497-supcard input[type=date],html[data-theme='dark'] .cg-v497-supcard select{background:#0f172a;color:#f8fafc;border-color:rgba(148,163,184,.32);}" +
      "@media(max-width:768px){#cgV497CleanyPop{top:62px;width:calc(100vw - 16px);right:8px!important;left:8px!important;}.cg-v497-supg2,.cg-v497-supg3{grid-template-columns:1fr;}}";
    (document.head || document.documentElement).appendChild(st);
  }

  /* ================= 2) FIREBASE CONFIG, TRAFFIC & TAGES-CODES ================= */
  var cachedCfg   = JSON.parse(JSON.stringify(DEFAULT_CFG));
  var cachedDaily = null;
  var todayVisits = 0;

  function fetchConfig(){
    return fetch(CFG_URL, { cache: "no-store" })
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(d){
        if (d && typeof d === "object") {
          cachedCfg = Object.assign({}, DEFAULT_CFG, d);
          if (!Array.isArray(cachedCfg.extras)) cachedCfg.extras = [];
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

  /* Erzeugt die frischen Tages-Pools (Teppich 3x 3% + 2x 5% + alle heute laufenden Supervisor-Zusatzaktionen) */
  function buildFreshDailyNode(dayIso, cfg){
    var pools = {};
    if (cfg.carpetEnabled !== false) {
      var c3 = Math.max(0, Math.min(20, parseInt(cfg.carpetCount3, 10) || 0));
      var c5 = Math.max(0, Math.min(20, parseInt(cfg.carpetCount5, 10) || 0));
      var slots = [];
      for (var i = 0; i < c3; i++) slots.push({ code: randCode("CG3"), pct: 3, used: false, usedAt: 0 });
      for (var j = 0; j < c5; j++) slots.push({ code: randCode("CG5"), pct: 5, used: false, usedAt: 0 });
      /* Zufalls-Mischung damit 3% und 5% spannend wechseln */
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
          /* Pruefen ob eine neu angelegte Supervisor-Zusatzaktion heute noch fehlt */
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

  /* Waehlt das naechste freie Angebot (Teppich + aktive Zusatzaktionen im Wechsel) */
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

  /* ================= 3) CLEANY ECKEN-POPUP (OBEN RECHTS & OBEN LINKS IM WECHSEL) ================= */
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
    } catch (_) {}

    var tr = T(), pool = offer.pool, sl = offer.slot;
    var pctCls = sl.pct === 3 ? "is-p3" : (sl.pct === 5 ? "is-p5" : "is-px");
    var svcTxt = serviceLabel(pool.service);

    var pop = document.createElement("aside");
    pop.id = "cgV497CleanyPop";
    pop.className = (side === "left") ? "is-left" : "is-right";
    pop.setAttribute("aria-label", "Cleany Rabatt-Aktion");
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
      openRedeemModal(sl.code, pool.service);
    });
  }

  /* ================= 4) CODE-EINLOESUNG & FIREBASE-LIMIT-PRUEFUNG ================= */
  function openRedeemModal(prefCode, prefSvc){
    injectCssOnce();
    var tr = T(), old = document.getElementById("cgV497RedeemModal"); if (old) old.remove();

    var svcOpts = SERVICE_LIST.map(function(s){
      return '<option value="' + s.id + '"' + ((prefSvc || "teppich") === s.id ? ' selected' : '') + '>' + esc(serviceLabel(s.id)) + '</option>';
    }).join("");

    var ov = document.createElement("div");
    ov.id = "cgV497RedeemModal"; ov.className = "cg-v497-ov";
    ov.innerHTML =
      '<div class="cg-v497-dlg" role="dialog" aria-modal="true">' +
        '<div class="cg-v497-dhd"><div><h3>' + esc(tr.modalTitle) + '</h3><p>' + esc(tr.modalSub) + '</p></div><button type="button" class="cg-v497-x" style="position:static">\u2715</button></div>' +
        '<form class="cg-v497-dbd" id="cgV497RedForm">' +
          '<label class="cg-v497-fld"><span>' + esc(tr.codeLbl) + '</span><input type="text" id="cgRF_code" required placeholder="' + esc(tr.codePh) + '" value="' + esc(prefCode || "") + '" style="text-transform:uppercase;letter-spacing:.06em"></label>' +
          '<label class="cg-v497-fld"><span>' + esc(tr.svcLbl) + '</span><select id="cgRF_svc">' + svcOpts + '</select></label>' +
          '<label class="cg-v497-fld"><span>' + esc(tr.priceLbl) + '</span><input type="number" min="0" step="1" id="cgRF_eur" placeholder="z.B. 120"></label>' +
          '<button type="submit" class="cg-v497-btn is-pri" id="cgRF_go" style="height:40px">' + esc(tr.checkBtn) + '</button>' +
          '<div id="cgRF_out"></div>' +
        '</form>' +
      '</div>';
    document.body.appendChild(ov);

    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    ov.querySelector(".cg-v497-dlg").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector(".cg-v497-x").addEventListener("click", function(){ ov.remove(); });

    ov.querySelector("#cgV497RedForm").addEventListener("submit", function(e){
      e.preventDefault();
      var code = ov.querySelector("#cgRF_code").value.trim().toUpperCase();
      var svc  = ov.querySelector("#cgRF_svc").value || "teppich";
      var eur  = parseFloat(ov.querySelector("#cgRF_eur").value || "0") || 0;
      var out  = ov.querySelector("#cgRF_out");
      var btn  = ov.querySelector("#cgRF_go");

      if (!code) { out.innerHTML = '<div class="cg-v497-res is-err">' + esc(tr.errEmpty) + '</div>'; return; }
      btn.disabled = true; btn.textContent = tr.checking;

      var dayIso = getBerlinDateIso();
      var url = DAILY_BASE + "/" + dayIso + ".json";

      fetch(url, { cache: "no-store" })
        .then(function(r){ return r.ok ? r.json() : null; })
        .then(function(daily){
          btn.disabled = false; btn.textContent = tr.checkBtn;
          if (!daily || !daily.pools) {
            out.innerHTML = '<div class="cg-v497-res is-err">' + esc(tr.errInvalid) + '</div>';
            return;
          }

          /* 1) Code in allen Pools suchen */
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

          /* Falls Code nicht gefunden: pruefen ob das Tageslimit fuer die gewaehlte Leistung schon voll ist */
          if (!foundPool) {
            var fullPool = null;
            Object.keys(daily.pools).forEach(function(pid){
              var p = daily.pools[pid];
              if (p && (p.service === svc || p.service === "alle") && (p.usedCount || 0) >= (p.limit || 5)) fullPool = p;
            });
            if (fullPool) {
              out.innerHTML = '<div class="cg-v497-res is-err">' + esc(tr.errLimit.replace("{max}", String(fullPool.limit || 5))) + '</div>';
            } else {
              out.innerHTML = '<div class="cg-v497-res is-err">' + esc(tr.errInvalid) + '</div>';
            }
            return;
          }

          /* 2) Pruefen ob Tageslimit dieses Pools erreicht ist */
          var lim = foundPool.limit || foundPool.slots.length;
          var usedNow = foundPool.slots.filter(function(s){ return s && s.used; }).length;
          if (usedNow >= lim) {
            out.innerHTML = '<div class="cg-v497-res is-err">' + esc(tr.errLimit.replace("{max}", String(lim))) + '</div>';
            return;
          }
          if (foundPool.slots[foundIdx].used) {
            out.innerHTML = '<div class="cg-v497-res is-err">' + esc(tr.errUsed) + '</div>';
            return;
          }

          /* 3) Pruefen ob gewaehlte Leistung passt */
          if (foundPool.service !== "alle" && foundPool.service !== svc) {
            out.innerHTML = '<div class="cg-v497-res is-err">' + esc(tr.errSvc.replace("{svc}", serviceLabel(foundPool.service))) + '</div>';
            return;
          }

          /* 4) Gueltig! Slot in Firebase als eingeloest markieren + Zaehler hochsetzen */
          var pct = foundPool.slots[foundIdx].pct;
          foundPool.slots[foundIdx].used = true;
          foundPool.slots[foundIdx].usedAt = Date.now();
          foundPool.usedCount = usedNow + 1;
          cachedDaily = daily;

          fetch(DAILY_BASE + "/" + dayIso + "/pools/" + encodeURIComponent(foundPoolId) + ".json", {
            method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(foundPool)
          }).catch(function(){});

          try { localStorage.setItem(REDEEMED_KEY + dayIso, JSON.stringify({ code: code, pct: pct, service: foundPool.service })); } catch (_) {}

          var calcLine = "";
          if (eur > 0) {
            var save = Math.round(eur * (pct / 100) * 100) / 100;
            var after = Math.round((eur - save) * 100) / 100;
            calcLine = '<div style="margin-top:5px">' + esc(tr.okCalc.replace("{pct}", String(pct)).replace("{after}", after.toFixed(2).replace(".", ",")).replace("{before}", eur.toFixed(2).replace(".", ",")).replace("{save}", save.toFixed(2).replace(".", ","))) + '</div>';
          }

          var waMsg = "Hallo Clean&Go Berlin, ich m\u00F6chte meinen Cleany Tages-Rabattcode einl\u00F6sen:\n" +
            "\u2022 Code: " + code + " (-" + pct + "%)\n" +
            "\u2022 Leistung: " + serviceLabel(foundPool.service) + "\n" +
            "\u2022 Datum: " + dayIso + (eur > 0 ? ("\n\u2022 Gesch\u00E4tzter Wert: " + eur + " \u20AC") : "");
          var waHref = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(waMsg);

          out.innerHTML =
            '<div class="cg-v497-res is-ok">' +
              '<div><b>' + esc(tr.okTitle.replace("{pct}", String(pct))) + '</b></div>' +
              '<div style="margin-top:3px">' + esc(tr.okDesc.replace("{code}", code).replace("{svc}", serviceLabel(foundPool.service))) + '</div>' +
              calcLine +
              '<a class="cg-v497-btn is-wa" style="margin-top:9px;width:100%" href="' + esc(waHref) + '" target="_blank" rel="noopener">' + esc(tr.waBtn.replace("{pct}", String(pct))) + '</a>' +
            '</div>';
        }).catch(function(){
          btn.disabled = false; btn.textContent = tr.checkBtn;
          out.innerHTML = '<div class="cg-v497-res is-err">' + esc(tr.errInvalid) + '</div>';
        });
    });
  }

  /* Kleiner "Cleany Rabattcode einloesen"-Button dezent im Preisbereich einhaengen */
  function injectPriceSectionRedeemButton(){
    if (document.getElementById("cgV497RedeemTrigger")) return;
    var anchor = document.getElementById("preise") || document.getElementById("prices") || document.querySelector("[data-section='preise'], #cgPriceGrid");
    if (!anchor) return;
    var head = anchor.querySelector(".sec-head, h2") || anchor.firstElementChild;
    var btn = document.createElement("button");
    btn.type = "button"; btn.id = "cgV497RedeemTrigger"; btn.className = "cg-v497-pillbtn";
    btn.textContent = T().openRedeemPill;
    btn.addEventListener("click", function(){ openRedeemModal("", "teppich"); });
    if (head && head.parentNode) head.insertAdjacentElement("afterend", btn);
  }

  /* Live-Ticker Anreiz-Meldung mit kleinem Cleany-Sticker ergaenzen */
  function injectTickerAnnouncement(cfg){
    if (!cfg || !cfg.enabled || cfg.tickerEnabled === false) return;
    var track = document.querySelector("#cgFloatingTicker .ticker-track, #cgFloatingTicker .cg-ticker-track, [id*='TickerTrack']");
    if (!track || track.querySelector("[data-cg-v497-tk='1']")) return;
    var tr = T();
    var maxCarpet = (parseInt(cfg.carpetCount3, 10) || 0) + (parseInt(cfg.carpetCount5, 10) || 0);
    var msg = tr.tickerMsg.replace("{max}", String(maxCarpet || 5));

    var activeExtra = (cfg.extras || []).find(function(ex){
      var d = getBerlinDateIso();
      return ex && ex.enabled !== false && (!ex.startDate || d >= ex.startDate) && (!ex.endDate || d <= ex.endDate);
    });
    if (activeExtra) {
      msg += " \u2726 " + tr.tickerExtra.replace("{pct}", String(activeExtra.pct || 5)).replace("{svc}", serviceLabel(activeExtra.service)).replace("{max}", String(activeExtra.dailyLimit || 3));
    }

    var sp = document.createElement("span");
    sp.setAttribute("data-cg-v497-tk", "1");
    sp.style.cursor = "pointer";
    sp.innerHTML = '<img class="cg-v497-tk-ico" src="' + CLEANY_IMG + '" alt="Cleany"><span class="tk-pill c-gold">CLEANY AKTION</span> ' + esc(msg);
    sp.addEventListener("click", function(){ openRedeemModal("", "teppich"); });
    var sep = document.createElement("span"); sep.className = "ticker-sep"; sep.textContent = "\u2726";
    track.insertBefore(sep, track.firstChild);
    track.insertBefore(sp, track.firstChild);
  }

  /* ================= 5) SUPERVISOR-PANEL (VOLL EDITIERBAR!) ================= */
  var supDraft = null;

  function buildSupHtml(){
    injectCssOnce();
    var tr = T();
    if (!supDraft) supDraft = JSON.parse(JSON.stringify(cachedCfg || DEFAULT_CFG));
    if (!Array.isArray(supDraft.extras)) supDraft.extras = [];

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
          '<label class="cg-v492-fld"><span>Titel / Slogan</span><input type="text" data-exf="title" value="' + esc(ex.title || "") + '" placeholder="z.B. Fr\u00FChlings-Polsteraktion"></label>' +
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
      '<div class="cg-v497-supstats">' +
        '<span>\uD83D\uDC40 ' + esc(tr.supStatVisits) + ': <b>' + todayVisits + '</b></span>' +
        '<span>\uD83C\uDF81 ' + esc(tr.supStatUsed) + ': <b>' + cUsed + '/' + cLim + '</b></span>' +
        '<button type="button" class="cg-v475-btn" style="min-height:24px;padding:1px 9px;font-size:10px" id="cgV497SupShowCodes">' + esc(tr.supShowCodes) + '</button>' +
      '</div>' +
      '<div class="cg-v497-supcard">' +
        '<label class="cg-v497-supchk"><input type="checkbox" id="cgSP_enabled"' + (supDraft.enabled !== false ? ' checked' : '') + '><span>' + esc(tr.supMasterOn) + '</span></label>' +
        '<label class="cg-v497-supchk"><input type="checkbox" id="cgSP_ticker"' + (supDraft.tickerEnabled !== false ? ' checked' : '') + '><span>' + esc(tr.supTickerOn) + '</span></label>' +
        '<label class="cg-v492-fld"><span>' + esc(tr.supLowLbl) + '</span><input type="number" min="5" max="500" id="cgSP_low" value="' + esc(supDraft.lowTrafficThreshold || 25) + '"></label>' +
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
        var i = parseInt(b.getAttribute("data-exdel"), 10);
        supDraft.extras.splice(i, 1);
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
            (p.slots || []).forEach(function(s){
              lines.push("  " + s.code + " (-" + s.pct + "%) -> " + (s.used ? "EINGELOEST" : "FREI"));
            });
          });
          alert(lines.join("\n"));
        });
      });
    }
    var prevBtn = root.querySelector("#cgSP_prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", function(){
        ensureDailyNode(getBerlinDateIso(), cachedCfg).then(function(){
          showCleanyCornerPopup();
        });
      });
    }
    var saveBtn = root.querySelector("#cgSP_save");
    if (saveBtn) {
      saveBtn.addEventListener("click", function(){
        readSupDraftFromDom(root);
        saveConfigToCloud(supDraft).then(function(ok){
          if (!ok) { toast(tr.supSaveErr); return; }
          /* Heutige Pools mit neuer Konfig abgleichen */
          ensureDailyNode(getBerlinDateIso(), supDraft).then(function(){
            toast(tr.supSaved);
            if (rerenderFn) rerenderFn();
          });
        });
      });
    }
  }

  window.CG_CLEANY_PROMO = {
    openRedeemModal: openRedeemModal,
    showPopupNow: function(){ ensureDailyNode(getBerlinDateIso(), cachedCfg).then(function(){ showCleanyCornerPopup(); }); },
    buildSupHtml: buildSupHtml,
    wireSupPanel: wireSupPanel,
    refreshData: function(){ return fetchConfig().then(function(c){ return ensureDailyNode(getBerlinDateIso(), c); }); }
  };

  /* ================= 6) BOOT (TRAFFIC-ANALYSE + AUTOMATISCHER ECKEN-AUFTRITT) ================= */
  function boot(){
    if (document.documentElement.classList.contains("cg-v492-driver-only")) return;
    if (/[?&]driver(?:=|\b)/i.test(location.search || "")) return;

    injectCssOnce();
    var dayIso = getBerlinDateIso();
    var forcePreview = false;
    try { forcePreview = /[?&]cleanypromo=1/i.test(location.search || ""); } catch (_) {}

    fetchConfig().then(function(cfg){
      if (!cfg.enabled && !forcePreview) return;
      injectPriceSectionRedeemButton();
      setTimeout(function(){ injectTickerAnnouncement(cfg); }, 1100);

      Promise.all([
        recordAnonymousVisit(dayIso),
        ensureDailyNode(dayIso, cfg)
      ]).then(function(res){
        var visits = res[0] || 0, daily = res[1];
        if (!daily) return;
        if (forcePreview) { setTimeout(function(){ showCleanyCornerPopup(); }, 600); return; }

        /* Wenn Besucher heute schon einen Code reserviert hat -> nicht mehr stoeren */
        try { if (localStorage.getItem(REDEEMED_KEY + dayIso)) return; } catch (_) {}

        var lowDay = visits <= (parseInt(cfg.lowTrafficThreshold, 10) || 25);
        var shownCnt = 0;
        try { shownCnt = parseInt(sessionStorage.getItem(SHOWN_KEY + dayIso) || "0", 10) || 0; } catch (_) {}
        var maxShows = lowDay ? 2 : 1;
        if (shownCnt >= maxShows) return;

        /* Wenige Besucher -> erscheint frueher (7 Sek.); viele Besucher -> dezenter (22 Sek.) */
        var delayMs = lowDay ? 7000 : 22000;
        setTimeout(function(){
          if (document.querySelector(".cg-v471-ov.is-open, .cg-v492-ov, #cgSupervisorModal.is-open, #cgWorkerProModal.is-open")) return;
          showCleanyCornerPopup();
          try { sessionStorage.setItem(SHOWN_KEY + dayIso, String(shownCnt + 1)); } catch (_) {}
        }, delayMs);
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(boot, 500); });
  else setTimeout(boot, 500);
})();