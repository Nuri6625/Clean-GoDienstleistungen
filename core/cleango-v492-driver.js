/* Clean&Go Berlin - v494 Professionelles 6-Fahrer-System
   - Fahrer-Pin unten links, per Maus/Touch frei bewegbar & merkt sich Position
   - Flotten-Kennungen: CG-K01S bis CG-K06S
   - 1-Klick Live-Versand aus dem Mitarbeiter-Tourenplan (/cg_team_sync/driver_dispatch/van_N.json)
   - Fahrer-Ansicht aktualisiert sich automatisch live (alle 15 Sek. & bei Fokus)
   - Live-Uebernahme-Quittung an Mitarbeiter & Supervisor (/cg_team_sync/driver_ack/van_N.json) */
(function(){
  "use strict";
  if (window.__cgV492DriverInit) return;
  window.__cgV492DriverInit = true;

  var DB_BASE       = "https://cleangoberlin-645e4-default-rtdb.europe-west1.firebasedatabase.app";
  var SYNC_NODE     = "/cg_team_sync/prod_v2.json";
  var ACK_BASE      = "/cg_team_sync/driver_ack";
  var DISPATCH_BASE = "/cg_team_sync/driver_dispatch";
  var AUTH_URL      = "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=";
  var REFRESH_URL   = "https://securetoken.googleapis.com/v1/token?key=";

  var DRV_TOK_KEY   = "cg_v492_drv_idtok";
  var DRV_REF_KEY   = "cg_v492_drv_reftok";
  var DRV_MAIL_KEY  = "cg_v492_drv_email";
  var DRV_SLOT_KEY  = "cg_v492_drv_slot";
  var DRV_STATE_KEY = "cg_v492_drv_local_v1";
  var DRV_POS_KEY   = "cg_v494_pin_pos_v1";
  var ACK_SEEN_KEY  = "cg_v492_ack_seen_v1";
  var ROUTE_STORE   = "cg_v471_routes_v1";

  var DEFAULT_VANS = ["CG-K01S", "CG-K02S", "CG-K03S", "CG-K04S", "CG-K05S", "CG-K06S"];
  var DEFAULT_EMAILS = [
    "cg-driver01@cleanandgo-berlin.de",
    "cg-driver02@cleanandgo-berlin.de",
    "cg-driver03@cleanandgo-berlin.de",
    "cg-driver04@cleanandgo-berlin.de",
    "cg-driver05@cleanandgo-berlin.de",
    "cg-driver06@cleanandgo-berlin.de"
  ];

  var I18N = {
    de: {
      loginTitle: "\uD83D\uDE90 Fahrer-Anmeldung",
      loginSub: "Clean&Go Berlin \u00B7 Pers\u00F6nlicher Touren-Zugang (CG-K01S \u2013 CG-K06S)",
      slotLbl: "Fahrzeug / Fahrer-Slot",
      emailLbl: "Fahrer-E-Mail",
      passLbl: "Passwort",
      passPh: "Pers\u00F6nliches Fahrer-Passwort",
      loginBtn: "\uD83D\uDD13 Route laden & anmelden",
      loginErr: "E-Mail oder Passwort nicht korrekt. Bitte beim Supervisor pr\u00FCfen.",
      loginRoleErr: "Bitte mit einem Fahrer-Konto (CG-K01S \u2013 CG-K06S) anmelden.",
      netErr: "Keine Verbindung zu Firebase. Bitte Internet pr\u00FCfen.",
      acceptBtn: "\u2705 Route \u00FCbernehmen",
      acceptedLbl: "\u2713 \u00DCbernommen",
      mapsRouteBtn: "\uD83D\uDDFA\uFE0F Google Maps (Route)",
      mapShowBtn: "\uD83D\uDDFA\uFE0F Berlin-Karte",
      refreshBtn: "\uD83D\uDD04 Aktualisieren",
      logoutBtn: "\uD83D\uDEAA Abmelden",
      noRoute: "F\u00FCr deinen Wagen wurde noch keine Tour gesendet. Sobald das B\u00FCro auf \u201EAn Fahrer\u201C klickt, erscheint sie hier automatisch.",
      stopsLbl: "Stopps",
      doneLbl: "erledigt",
      omwBtn: "\uD83D\uDCAC Gleich da",
      toastAccepted: "\u2705 Route \u00FCbernommen & Zentrale benachrichtigt!",
      toastMapAck: "\uD83D\uDDFA\uFE0F Karte ge\u00F6ffnet \u00B7 Zentrale informiert",
      toastSynced: "\u2705 Aktuelle Route geladen!",
      toastLiveNew: "\uD83C\uDD95 Aktuelle Route vom B\u00FCro aktualisiert!",
      toastSentOne: "\uD83D\uDCE4 Route f\u00FCr {van} live an den Fahrer gesendet!",
      toastSentAll: "\uD83D\uDCE4 Alle {n} aktiven Routen live an die Fahrer gesendet!",
      toastSendErr: "\u26A0 Senden fehlgeschlagen \u2013 bitte pr\u00FCfen, ob Mitarbeiter/Supervisor angemeldet ist.",
      notifyAccepted: "\uD83D\uDE90 {van}{drv} hat seine Route \u00FCbernommen ({time})",
      notifyMap: "\uD83D\uDDFA\uFE0F {van}{drv} hat die Routenkarte ge\u00F6ffnet ({time})",
      notifyProg: "\u2705 {van}{drv}: {done}/{total} Stopps erledigt ({time})",
      supTitle: "\uD83D\uDE90 Fahrer-Zug\u00E4nge & Flotte CG-K01S \u2013 CG-K06S (Nur Supervisor)",
      supHint: "Nur der Supervisor darf Fahrernamen, Fahrzeug-Kennungen & Fahrer-WA \u00E4ndern. Passw\u00F6rter werden direkt in Firebase Authentication verwaltet.",
      supVanPh: "Kennung / Wagenname (z.B. CG-K01S)",
      supDrvPh: "Fahrername (z.B. Murat)",
      supWaPh: "Fahrer-WhatsApp",
      supMailPh: "Firebase Fahrer-E-Mail",
      supSaveBtn: "\uD83D\uDCBE Alle 6 Fahrer speichern & synchronisieren",
      supSavedToast: "\u2705 Fahrer-Einstellungen gespeichert & synchronisiert!",
      supCopyLink: "\uD83D\uDD17 Link",
      supSendWa: "\uD83D\uDCAC Link per WA",
      supCopied: "\uD83D\uDD17 Fahrer-Link kopiert!",
      supWaInvite: "Hallo {drv}, hier ist dein Clean&Go Berlin Fahrer-Zugang f\u00FCr {van}:\n{url}\nAnmelde-E-Mail: {mail}"
    },
    tr: {
      loginTitle: "\uD83D\uDE90 \u015Eof\u00F6r Giri\u015Fi",
      loginSub: "Clean&Go Berlin \u00B7 Ki\u015Fisel Rota Eri\u015Fimi (CG-K01S \u2013 CG-K06S)",
      slotLbl: "Ara\u00E7 / \u015Eof\u00F6r Slotu",
      emailLbl: "\u015Eof\u00F6r E-Posta",
      passLbl: "\u015Eifre",
      passPh: "Ki\u015Fisel \u015Fof\u00F6r \u015Fifresi",
      loginBtn: "\uD83D\uDD13 Rotay\u0131 A\u00E7 & Giri\u015F Yap",
      loginErr: "E-posta veya \u015Fifre hatal\u0131. L\u00FCtfen Supervisor ile kontrol edin.",
      loginRoleErr: "L\u00FCtfen bir \u015Fof\u00F6r hesab\u0131 (CG-K01S \u2013 CG-K06S) ile giri\u015F yap\u0131n.",
      netErr: "Firebase ba\u011Flant\u0131s\u0131 yok. \u0130nterneti kontrol edin.",
      acceptBtn: "\u2705 Rotay\u0131 Teslim Al",
      acceptedLbl: "\u2713 Teslim Al\u0131nd\u0131",
      mapsRouteBtn: "\uD83D\uDDFA\uFE0F Google Maps (Rota)",
      mapShowBtn: "\uD83D\uDDFA\uFE0F Berlin Haritas\u0131",
      refreshBtn: "\uD83D\uDD04 Yenile",
      logoutBtn: "\uD83D\uDEAA \u00C7\u0131k\u0131\u015F",
      noRoute: "Arac\u0131n\u0131z i\u00E7in hen\u00FCz rota g\u00F6nderilmedi. Ofis rotay\u0131 g\u00F6nderdi\u011Finde burada otomatik g\u00FCncellenir.",
      stopsLbl: "Durak",
      doneLbl: "tamam",
      omwBtn: "\uD83D\uDCAC Yolday\u0131z",
      toastAccepted: "\u2705 Rota teslim al\u0131nd\u0131 & merkeze bildirildi!",
      toastMapAck: "\uD83D\uDDFA\uFE0F Harita a\u00E7\u0131ld\u0131 \u00B7 Merkez bilgilendirildi",
      toastSynced: "\u2705 G\u00FCncel rota y\u00FCklendi!",
      toastLiveNew: "\uD83C\uDD95 Ofisten yeni/g\u00FCncel rota geldi!",
      toastSentOne: "\uD83D\uDCE4 {van} rotas\u0131 canl\u0131 olarak \u015Fof\u00F6re g\u00F6nderildi!",
      toastSentAll: "\uD83D\uDCE4 {n} aktif rota canl\u0131 olarak \u015Fof\u00F6rlere g\u00F6nderildi!",
      toastSendErr: "\u26A0 G\u00F6nderim ba\u015Far\u0131s\u0131z \u2013 giri\u015F durumunu kontrol edin.",
      notifyAccepted: "\uD83D\uDE90 {van}{drv} rotas\u0131n\u0131 teslim ald\u0131 ({time})",
      notifyMap: "\uD83D\uDDFA\uFE0F {van}{drv} rota haritas\u0131n\u0131 a\u00E7t\u0131 ({time})",
      notifyProg: "\u2705 {van}{drv}: {done}/{total} durak tamam ({time})",
      supTitle: "\uD83D\uDE90 \u015Eof\u00F6r Hesaplar\u0131 & Filo CG-K01S \u2013 CG-K06S (Sadece Supervisor)",
      supHint: "Sadece Supervisor \u015Fof\u00F6r adlar\u0131n\u0131, ara\u00E7 adlar\u0131n\u0131 ve WA numaralar\u0131n\u0131 de\u011Fi\u015Ftirebilir. \u015Eifreler Firebase Authentication \u00FCzerinden y\u00F6netilir.",
      supVanPh: "Ara\u00E7 kodu (\u00F6rn. CG-K01S)",
      supDrvPh: "\u015Eof\u00F6r ad\u0131",
      supWaPh: "\u015Eof\u00F6r WhatsApp",
      supMailPh: "Firebase \u015Eof\u00F6r E-Posta",
      supSaveBtn: "\uD83D\uDCBE 6 \u015Eof\u00F6r\u00FC Kaydet & Senkronize Et",
      supSavedToast: "\u2705 \u015Eof\u00F6r ayarlar\u0131 kaydedildi & senkronize edildi!",
      supCopyLink: "\uD83D\uDD17 Link",
      supSendWa: "\uD83D\uDCAC WA G\u00F6nder",
      supCopied: "\uD83D\uDD17 \u015Eof\u00F6r linki kopyaland\u0131!",
      supWaInvite: "Merhaba {drv}, {van} i\u00E7in Clean&Go Berlin \u015Fof\u00F6r eri\u015Fimin:\n{url}\nGiri\u015F E-Posta: {mail}"
    },
    en: {
      loginTitle: "\uD83D\uDE90 Driver Login",
      loginSub: "Clean&Go Berlin \u00B7 Personal Route Access (CG-K01S \u2013 CG-K06S)",
      slotLbl: "Vehicle / Driver Slot",
      emailLbl: "Driver Email",
      passLbl: "Password",
      passPh: "Personal driver password",
      loginBtn: "\uD83D\uDD13 Sign In & Load Route",
      loginErr: "Invalid email or password. Please check with Supervisor.",
      loginRoleErr: "Please sign in with a Driver account (CG-K01S \u2013 CG-K06S).",
      netErr: "No connection to Firebase. Check internet.",
      acceptBtn: "\u2705 Accept Route",
      acceptedLbl: "\u2713 Accepted",
      mapsRouteBtn: "\uD83D\uDDFA\uFE0F Google Maps (Route)",
      mapShowBtn: "\uD83D\uDDFA\uFE0F Berlin Map",
      refreshBtn: "\uD83D\uDD04 Refresh",
      logoutBtn: "\uD83D\uDEAA Sign Out",
      noRoute: "No route dispatched to your van yet. Once dispatch clicks Send to Driver, it appears here automatically.",
      stopsLbl: "Stops",
      doneLbl: "done",
      omwBtn: "\uD83D\uDCAC On the way",
      toastAccepted: "\u2705 Route accepted & dispatch notified!",
      toastMapAck: "\uD83D\uDDFA\uFE0F Map opened \u00B7 Dispatch notified",
      toastSynced: "\u2705 Latest route loaded!",
      toastLiveNew: "\uD83C\uDD95 Live route update received from dispatch!",
      toastSentOne: "\uD83D\uDCE4 Route for {van} sent live to driver!",
      toastSentAll: "\uD83D\uDCE4 All {n} active routes sent live to drivers!",
      toastSendErr: "\u26A0 Dispatch failed \u2013 check staff/supervisor login.",
      notifyAccepted: "\uD83D\uDE90 {van}{drv} accepted the route ({time})",
      notifyMap: "\uD83D\uDDFA\uFE0F {van}{drv} opened the route map ({time})",
      notifyProg: "\u2705 {van}{drv}: {done}/{total} stops done ({time})",
      supTitle: "\uD83D\uDE90 Driver Accounts & Fleet CG-K01S \u2013 CG-K06S (Supervisor Only)",
      supHint: "Only the Supervisor may change driver names, vehicle codes & driver WhatsApp. Passwords are managed in Firebase Authentication.",
      supVanPh: "Vehicle code (e.g. CG-K01S)",
      supDrvPh: "Driver name",
      supWaPh: "Driver WhatsApp",
      supMailPh: "Firebase Driver Email",
      supSaveBtn: "\uD83D\uDCBE Save & Sync All 6 Drivers",
      supSavedToast: "\u2705 Driver settings saved & synced!",
      supCopyLink: "\uD83D\uDD17 Link",
      supSendWa: "\uD83D\uDCAC Send WA",
      supCopied: "\uD83D\uDD17 Driver link copied!",
      supWaInvite: "Hi {drv}, here is your Clean&Go Berlin driver portal for {van}:\n{url}\nLogin Email: {mail}"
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
  function fmtHm(ts){
    var d = new Date(ts || Date.now());
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  function normalizeVanCode(raw, idx){
    var s = String(raw || "").trim();
    if (!s || /^Wagen\s*[1-6]$/i.test(s)) return DEFAULT_VANS[idx] || ("CG-K0" + (idx + 1) + "S");
    return s;
  }
  function sanitizeWa(raw){
    var d = String(raw || "").replace(/[^\d+]/g, "");
    if (!d) return "";
    if (d.indexOf("+") === 0) return d.slice(1);
    if (d.indexOf("00") === 0) return d.slice(2);
    if (d.indexOf("0") === 0) return "49" + d.slice(1);
    return d;
  }

  function toast(msg){
    var box = document.getElementById("cgV492Toast");
    if (!box) {
      box = document.createElement("div");
      box.id = "cgV492Toast";
      box.className = "cg-v492-toast";
      document.body.appendChild(box);
    }
    box.textContent = msg;
    box.classList.add("is-on");
    clearTimeout(box.__tmr);
    box.__tmr = setTimeout(function(){ box.classList.remove("is-on"); }, 4800);
  }

  function injectDriverCssOnce(){
    if (document.getElementById("cgV492DriverCss")) return;
    var st = document.createElement("style");
    st.id = "cgV492DriverCss";
    st.textContent =
      "html.cg-v492-driver-only #cgWpMultiDock,html.cg-v492-driver-only #cgV250MiniPinOrb,html.cg-v492-driver-only #cgWorkerProModal,html.cg-v492-driver-only #cgV323ApptModal,html.cg-v492-driver-only #cgSupervisorModal,html.cg-v492-driver-only #cgV476AdminLaunchBtn,html.cg-v492-driver-only #cgLiveBar{display:none!important;}" +
      ".cg-v492-toast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%) translateY(18px);z-index:2147483647;padding:10px 16px;border-radius:999px;background:#0f172a;color:#fff;border:1.5px solid #2CA4BE;font-size:12.4px;font-weight:800;box-shadow:0 12px 32px rgba(0,0,0,.38);opacity:0;pointer-events:none;transition:all .22s ease;max-width:92vw;text-align:center;}" +
      ".cg-v492-toast.is-on{opacity:1;transform:translateX(-50%) translateY(0);}" +
      /* Fahrer-Pin: Standard UNTEN LINKS + frei bewegbar (Drag & Drop!) */
      "#cgV492DriverPin{position:fixed;left:16px;bottom:18px;z-index:2147483644;display:inline-flex;align-items:center;gap:7px;height:44px;padding:0 14px 0 11px;border-radius:999px;border:2px solid #2CA4BE;background:linear-gradient(135deg,#0f172a,#0e7490);color:#fff;font-family:inherit;font-size:12.5px;font-weight:900;cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none;box-shadow:0 10px 28px rgba(15,23,42,.42);transition:box-shadow .18s ease,transform .12s ease;}" +
      "#cgV492DriverPin:hover{box-shadow:0 12px 32px rgba(14,116,144,.52);}" +
      "#cgV492DriverPin.is-dragging{cursor:grabbing;transform:scale(1.04);box-shadow:0 16px 38px rgba(0,0,0,.55);}" +
      "#cgV492DriverPin.is-fresh{animation:cgV494Pulse 1.1s ease 2;}" +
      "@keyframes cgV494Pulse{0%,100%{box-shadow:0 0 0 0 rgba(34,197,94,.75)}50%{box-shadow:0 0 0 12px rgba(34,197,94,0)}}" +
      "#cgV492DriverPin .cg-pin-grip{opacity:.58;font-size:11px;letter-spacing:-1px;line-height:1;}" +
      "#cgV492DriverPin i{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#22c55e;color:#052e16;font-style:normal;font-size:10.5px;font-weight:900;}" +
      /* Fahrer-Login & Fahrer-Cockpit Modal */
      ".cg-v492-ov{position:fixed;inset:0;z-index:2147483645;display:flex;align-items:center;justify-content:center;padding:10px;background:rgba(15,23,42,.74);backdrop-filter:blur(8px);box-sizing:border-box;}" +
      ".cg-v492-card{width:100%;max-width:860px;max-height:min(94dvh,880px);display:flex;flex-direction:column;overflow:hidden;border-radius:18px;background:#fff;color:#0f172a;border:1.5px solid #2CA4BE;box-shadow:0 24px 64px rgba(0,0,0,.45);}" +
      ".cg-v492-card.is-login{max-width:410px;}" +
      "html[data-theme='dark'] .cg-v492-card{background:#0f172a;color:#f1f5f9;border-color:rgba(92,200,223,.48);}" +
      ".cg-v492-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:12px 15px;border-bottom:1px solid rgba(148,163,184,.28);background:linear-gradient(135deg,rgba(14,116,144,.10),rgba(44,164,190,.04));}" +
      ".cg-v492-hd h3{margin:0;font-size:15.5px;font-weight:900;line-height:1.2;}" +
      ".cg-v492-hd p{margin:3px 0 0;font-size:11px;color:#64748b;}" +
      "html[data-theme='dark'] .cg-v492-hd p{color:#94a3b8;}" +
      ".cg-v492-bd{padding:12px 15px 18px;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:10px;}" +
      ".cg-v492-fld{display:flex;flex-direction:column;gap:4px;font-size:11px;font-weight:800;color:#475569;}" +
      "html[data-theme='dark'] .cg-v492-fld{color:#cbd5e1;}" +
      ".cg-v492-fld input,.cg-v492-fld select{height:38px;padding:0 11px;border-radius:10px;border:1px solid rgba(148,163,184,.42);background:#f8fafc;color:#0f172a;font-family:inherit;font-size:13px;font-weight:700;}" +
      "html[data-theme='dark'] .cg-v492-fld input,html[data-theme='dark'] .cg-v492-fld select{background:#1e293b;color:#f8fafc;border-color:rgba(148,163,184,.34);}" +
      ".cg-v492-err{padding:8px 10px;border-radius:9px;background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.38);color:#b91c1c;font-size:11.6px;font-weight:800;}" +
      "html[data-theme='dark'] .cg-v492-err{color:#fecaca;}" +
      ".cg-v492-acts{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}" +
      ".cg-v492-acts .cg-v471-btn{flex:1 1 auto;min-height:36px;}" +
      ".cg-v492-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}" +
      ".cg-v492-meta span{padding:3.5px 9px;border-radius:999px;font-size:11px;font-weight:800;background:rgba(14,116,144,.12);color:#0e7490;}" +
      ".cg-v492-meta span.is-ok{background:rgba(22,163,74,.14);color:#166534;}" +
      "html[data-theme='dark'] .cg-v492-meta span{background:rgba(44,164,190,.22);color:#7dd3fc;}" +
      "html[data-theme='dark'] .cg-v492-meta span.is-ok{background:rgba(34,197,94,.24);color:#bbf7d0;}" +
      /* Supervisor Fahrer-Verwaltung */
      ".cg-v492-supgrid{display:flex;flex-direction:column;gap:8px;}" +
      ".cg-v492-suprow{padding:9px 10px;border-radius:12px;border:1px solid rgba(148,163,184,.34);background:#f8fafc;display:flex;flex-direction:column;gap:6px;}" +
      "html[data-theme='dark'] .cg-v492-suprow{background:rgba(30,41,59,.72);border-color:rgba(148,163,184,.28);}" +
      ".cg-v492-suprow-hd{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:11.6px;font-weight:900;}" +
      ".cg-v492-suprow-hd .is-ack{padding:2px 7px;border-radius:999px;background:rgba(22,163,74,.14);color:#166534;font-size:10px;font-weight:800;}" +
      "html[data-theme='dark'] .cg-v492-suprow-hd .is-ack{background:rgba(34,197,94,.22);color:#bbf7d0;}" +
      ".cg-v492-supinps{display:grid;grid-template-columns:1fr 1fr;gap:6px;}" +
      ".cg-v492-supinps input{height:31px;padding:0 8px;border-radius:8px;border:1px solid rgba(148,163,184,.36);background:#fff;color:#0f172a;font-family:inherit;font-size:11.2px;font-weight:700;width:100%;box-sizing:border-box;}" +
      "html[data-theme='dark'] .cg-v492-supinps input{background:#0f172a;color:#f1f5f9;border-color:rgba(148,163,184,.32);}" +
      ".cg-v492-supacts{display:flex;gap:5px;flex-wrap:wrap;}" +
      "@media(max-width:768px){.cg-v492-ov{padding:6px;}.cg-v492-card{max-height:94dvh;border-radius:15px;}.cg-v492-supinps{grid-template-columns:1fr;}#cgV492DriverPin{bottom:calc(16px + env(safe-area-inset-bottom,0px));left:10px;height:40px;padding:0 12px 0 9px;font-size:11.6px;}}";
    (document.head || document.documentElement).appendChild(st);
  }

  /* ================= 1) GEMEINSAME KONFIG & DRIVER-LINK HELPER ================= */
  function readRouteStoreSafe(){
    if (window.CG_ROUTES_API && typeof window.CG_ROUTES_API.readStore === "function") return window.CG_ROUTES_API.readStore();
    try {
      var raw = localStorage.getItem(ROUTE_STORE);
      return raw ? JSON.parse(raw) : { vanNames: [], drivers: [], driverPhones: [], driverEmails: [], routes: [] };
    } catch (_) { return { vanNames: [], drivers: [], driverPhones: [], driverEmails: [], routes: [] }; }
  }
  function writeRouteStoreSafe(st){
    try { localStorage.setItem(ROUTE_STORE, JSON.stringify(st)); } catch (_) {}
  }

  function getDriverRoster(){
    var st = readRouteStoreSafe();
    var emails = Array.isArray(st.driverEmails) ? st.driverEmails : [];
    var names  = Array.isArray(st.drivers) ? st.drivers : [];
    var vans   = Array.isArray(st.vanNames) ? st.vanNames : [];
    var phones = Array.isArray(st.driverPhones) ? st.driverPhones : [];
    var out = [];
    for (var i = 0; i < 6; i++) {
      out.push({
        slot: i + 1,
        vanName: normalizeVanCode(vans[i], i),
        driverName: names[i] || "",
        phone: phones[i] || "",
        email: (emails[i] && emails[i].trim()) ? emails[i].trim().toLowerCase() : DEFAULT_EMAILS[i]
      });
    }
    return out;
  }

  function buildDriverUrl(){
    var base = (location.origin && location.origin !== "null") ? (location.origin + location.pathname) : "https://www.cleanandgo-berlin.de/";
    return base + "?driver";
  }

  function detectSlotFromEmail(email){
    var em = String(email || "").trim().toLowerCase();
    var roster = getDriverRoster();
    for (var i = 0; i < roster.length; i++) if (roster[i].email === em) return i + 1;
    var m = em.match(/driver0?([1-6])\b/);
    return m ? parseInt(m[1], 10) : 0;
  }

  function getUrlDriverParam(){
    try {
      var qs = new URLSearchParams(location.search || "");
      if (!qs.has("driver")) return null;
      var v = parseInt(qs.get("driver"), 10);
      return (v >= 1 && v <= 6) ? v : 0;
    } catch (_) { return null; }
  }

  /* ================= 2) FIREBASE TOKEN HELPER ================= */
  function decodeExpMs(tok){
    try {
      var p = String(tok || "").split(".");
      if (p.length !== 3) return 0;
      var j = JSON.parse(atob(p[1].replace(/-/g, "+").replace(/_/g, "/")));
      return (j && j.exp) ? Number(j.exp) * 1000 : 0;
    } catch (_) { return 0; }
  }

  function refreshTokenGeneric(refTok, onSave){
    var apiKey = (window.CG_FIREBASE_CONFIG && window.CG_FIREBASE_CONFIG.apiKey) || "";
    if (!apiKey || !refTok) return Promise.resolve("");
    return fetch(REFRESH_URL + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(refTok)
    }).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
      if (!d || !d.id_token) return "";
      if (onSave) onSave(d.id_token, d.refresh_token || refTok);
      return String(d.id_token);
    }).catch(function(){ return ""; });
  }

  function getDriverAuthToken(forceRefresh){
    if (!forceRefresh) {
      var cached = "";
      try { cached = sessionStorage.getItem(DRV_TOK_KEY) || localStorage.getItem(DRV_TOK_KEY) || ""; } catch (_) {}
      if (cached && cached.split(".").length === 3) {
        var exp = decodeExpMs(cached);
        if (!exp || exp > Date.now() + 60000) return Promise.resolve(cached);
      }
    }
    var rt = "";
    try { rt = localStorage.getItem(DRV_REF_KEY) || ""; } catch (_) {}
    return refreshTokenGeneric(rt, function(idT, refT){
      try { sessionStorage.setItem(DRV_TOK_KEY, idT); localStorage.setItem(DRV_TOK_KEY, idT); localStorage.setItem(DRV_REF_KEY, refT); } catch (_) {}
    });
  }

  function getStaffOrSupToken(){
    var cands = [];
    try { cands.push(sessionStorage.getItem("cg_v242_sup_idtok"), sessionStorage.getItem("cg_v242_wrk_idtok")); } catch (_) {}
    try { cands.push(localStorage.getItem("cg_v242_sup_idtok"), localStorage.getItem("cg_v242_wrk_idtok")); } catch (_) {}
    for (var i = 0; i < cands.length; i++) {
      var t = String(cands[i] || "").trim();
      if (t && t.split(".").length === 3) {
        var exp = decodeExpMs(t);
        if (!exp || exp > Date.now() + 60000) return Promise.resolve(t);
      }
    }
    var rtSup = "", rtWrk = "";
    try { rtSup = localStorage.getItem("cg_v246_reftok_supervisor") || ""; rtWrk = localStorage.getItem("cg_v246_reftok_worker") || ""; } catch (_) {}
    if (rtSup) return refreshTokenGeneric(rtSup, function(idT, rT){ try { sessionStorage.setItem("cg_v242_sup_idtok", idT); localStorage.setItem("cg_v246_reftok_supervisor", rT); } catch (_) {} });
    if (rtWrk) return refreshTokenGeneric(rtWrk, function(idT, rT){ try { sessionStorage.setItem("cg_v242_wrk_idtok", idT); localStorage.setItem("cg_v246_reftok_worker", rT); } catch (_) {} });
    return Promise.resolve("");
  }

  function driverSignIn(email, password){
    var apiKey = (window.CG_FIREBASE_CONFIG && window.CG_FIREBASE_CONFIG.apiKey) || "";
    if (!apiKey) return Promise.reject(new Error("NO_KEY"));
    return fetch(AUTH_URL + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password, returnSecureToken: true })
    }).then(function(r){ return r.json().then(function(d){ return { ok: r.ok, d: d }; }); }).then(function(res){
      if (!res.ok || !res.d || !res.d.idToken) throw new Error((res.d && res.d.error && res.d.error.message) || "AUTH_ERR");
      return res.d;
    });
  }

  /* ================= 3) 1-KLICK LIVE-VERSAND VOM MITARBEITER AN FAHRER ================= */
  window.CG_DRIVER_SENT = {};

  function buildDispatchPayload(van, vanIdx, routeState){
    var slot = vanIdx + 1;
    var vTitle = normalizeVanCode(van && van.title, vanIdx);
    var vCopy = {
      title: vTitle,
      driver: (van && van.driver) || "",
      driverPhone: (van && van.driverPhone) || "",
      startAddr: (van && van.startAddr) || "",
      endAddr: (van && van.endAddr) || "",
      timeStart: (van && van.timeStart) || "",
      timeEnd: (van && van.timeEnd) || "",
      stops: JSON.parse(JSON.stringify((van && van.stops) || []))
    };
    return {
      slot: slot,
      vanIdx: vanIdx,
      sentAt: Date.now(),
      routeMeta: {
        id: (routeState.dateIso || "") + "_" + (routeState.mode || "pickup"),
        dateIso: routeState.dateIso || "",
        mode: routeState.mode || "pickup",
        routeName: routeState.routeName || "",
        startAddr: routeState.startAddr || "",
        endAddr: routeState.endAddr || (window.CG_ROUTES_API ? window.CG_ROUTES_API.DEFAULT_END : "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde"),
        timeStart: routeState.timeStart || "08:30",
        timeEnd: routeState.timeEnd || "17:00",
        stopMin: routeState.stopMin || 8
      },
      van: vCopy
    };
  }

  function updateSentBadgeInDom(vanIdx, hmStr){
    window.CG_DRIVER_SENT[vanIdx] = hmStr;
    var rm = document.getElementById("cgV471RouteModal");
    if (!rm) return;
    var el = rm.querySelector('[data-vsent="' + vanIdx + '"]');
    if (el) { el.textContent = "\uD83D\uDCE4 " + hmStr; el.style.display = ""; }
  }

  function pushVanToDriver(van, vanIdx, routeState){
    var tr = T();
    if (!van || !van.stops || !van.stops.length) return Promise.resolve(false);
    var payload = buildDispatchPayload(van, vanIdx, routeState);
    return getStaffOrSupToken().then(function(tok){
      if (!tok) { toast(tr.toastSendErr); return false; }
      var url = DB_BASE + DISPATCH_BASE + "/van_" + payload.slot + ".json?auth=" + encodeURIComponent(tok);
      return fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function(r){
        if (!r.ok) { toast(tr.toastSendErr); return false; }
        updateSentBadgeInDom(vanIdx, fmtHm(payload.sentAt));
        toast(tr.toastSentOne.replace("{van}", payload.van.title));
        return true;
      });
    }).catch(function(){ toast(tr.toastSendErr); return false; });
  }

  function pushAllVansToDrivers(routeState){
    var tr = T();
    if (!routeState || !Array.isArray(routeState.vans)) return Promise.resolve(false);
    var jobs = [];
    for (var i = 0; i < routeState.vans.length; i++) {
      if (routeState.vans[i] && routeState.vans[i].stops && routeState.vans[i].stops.length) {
        jobs.push({ van: routeState.vans[i], idx: i });
      }
    }
    if (!jobs.length) return Promise.resolve(false);
    return getStaffOrSupToken().then(function(tok){
      if (!tok) { toast(tr.toastSendErr); return false; }
      return Promise.all(jobs.map(function(j){
        var payload = buildDispatchPayload(j.van, j.idx, routeState);
        var url = DB_BASE + DISPATCH_BASE + "/van_" + payload.slot + ".json?auth=" + encodeURIComponent(tok);
        return fetch(url, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }).then(function(r){
          if (r.ok) updateSentBadgeInDom(j.idx, fmtHm(payload.sentAt));
          return r.ok;
        }).catch(function(){ return false; });
      })).then(function(res){
        var okCnt = res.filter(Boolean).length;
        if (okCnt) toast(tr.toastSentAll.replace("{n}", String(okCnt)));
        else toast(tr.toastSendErr);
        return okCnt > 0;
      });
    });
  }

  /* ================= 4) FAHRER-PIN DRAG & DROP (FREI BEWEGBAR + POSITION MERKEN) ================= */
  var pinSuppressClickUntil = 0;

  function clampPinPos(pin, left, top){
    var w = pin.offsetWidth || 140, h = pin.offsetHeight || 44;
    var maxL = Math.max(8, (window.innerWidth || 1024) - w - 8);
    var maxT = Math.max(8, (window.innerHeight || 768) - h - 8);
    return {
      left: Math.round(Math.max(8, Math.min(maxL, left))),
      top:  Math.round(Math.max(8, Math.min(maxT, top)))
    };
  }

  function applySavedPinPos(pin){
    if (!pin) return;
    try {
      var raw = localStorage.getItem(DRV_POS_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (typeof p.left === "number" && typeof p.top === "number") {
        var c = clampPinPos(pin, p.left, p.top);
        pin.style.left = c.left + "px";
        pin.style.top = c.top + "px";
        pin.style.right = "auto";
        pin.style.bottom = "auto";
      }
    } catch (_) {}
  }

  function makePinDraggable(pin){
    if (!pin || pin.dataset.v494Drag === "1") return;
    pin.dataset.v494Drag = "1";

    var dragging = false, moved = false, startX = 0, startY = 0, origL = 0, origT = 0;

    pin.addEventListener("pointerdown", function(e){
      if (e.button && e.button !== 0) return;
      dragging = true; moved = false;
      startX = e.clientX; startY = e.clientY;
      var r = pin.getBoundingClientRect();
      origL = r.left; origT = r.top;
      try { pin.setPointerCapture(e.pointerId); } catch (_) {}
    });

    pin.addEventListener("pointermove", function(e){
      if (!dragging) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 6) {
        moved = true;
        pin.classList.add("is-dragging");
      }
      if (!moved) return;
      var c = clampPinPos(pin, origL + dx, origT + dy);
      pin.style.left = c.left + "px";
      pin.style.top = c.top + "px";
      pin.style.right = "auto";
      pin.style.bottom = "auto";
    });

    function finishDrag(e){
      if (!dragging) return;
      dragging = false;
      try { pin.releasePointerCapture(e.pointerId); } catch (_) {}
      pin.classList.remove("is-dragging");
      if (moved) {
        pinSuppressClickUntil = Date.now() + 260;
        var r = pin.getBoundingClientRect();
        var c = clampPinPos(pin, r.left, r.top);
        try { localStorage.setItem(DRV_POS_KEY, JSON.stringify(c)); } catch (_) {}
      }
    }
    pin.addEventListener("pointerup", finishDrag);
    pin.addEventListener("pointercancel", finishDrag);

    window.addEventListener("resize", function(){
      var p = document.getElementById("cgV492DriverPin");
      if (p) applySavedPinPos(p);
    });
  }

  /* ================= 5) FAHRER-MODUS: LIVE-EMPFAENGER, PIN & COCKPIT ================= */
  var drvState = null; /* { slot, email, routeMeta, van, showMap, mapView, acceptedAt, lastSentAt, modalOpen } */
  var drvPollTimer = 0;

  function readSavedDrvLocal(){
    try { var r = localStorage.getItem(DRV_STATE_KEY); return r ? JSON.parse(r) : null; } catch (_) { return null; }
  }
  function saveDrvLocal(){
    if (!drvState) return;
    try {
      localStorage.setItem(DRV_STATE_KEY, JSON.stringify({
        slot: drvState.slot,
        routeId: drvState.routeMeta ? drvState.routeMeta.id : "",
        acceptedAt: drvState.acceptedAt || 0,
        lastSentAt: drvState.lastSentAt || 0,
        stops: drvState.van ? drvState.van.stops : []
      }));
    } catch (_) {}
  }

  function sendDriverAck(actionName){
    if (!drvState || !drvState.slot || !drvState.van) return Promise.resolve(false);
    var slot = drvState.slot, v = drvState.van;
    var doneCnt = v.stops.filter(function(s){ return !!s.done; }).length;
    var payload = {
      slot: slot,
      vanIdx: slot - 1,
      vanTitle: normalizeVanCode(v.title, slot - 1),
      driverName: v.driver || "",
      email: drvState.email || "",
      routeId: drvState.routeMeta ? drvState.routeMeta.id : "",
      dateIso: drvState.routeMeta ? drvState.routeMeta.dateIso : "",
      action: actionName,
      doneCount: doneCnt,
      totalStops: v.stops.length,
      ts: Date.now()
    };
    return getDriverAuthToken(false).then(function(tok){
      if (!tok) return false;
      var url = DB_BASE + ACK_BASE + "/van_" + slot + ".json?auth=" + encodeURIComponent(tok);
      return fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function(r){ return r.ok; }).catch(function(){ return false; });
    });
  }

  function applyIncomingDriverTour(routeMeta, rawVan, sentAt, isAutoPoll){
    var slot = drvState.slot || 1;
    var vCopy = JSON.parse(JSON.stringify(rawVan));
    vCopy.title = normalizeVanCode(vCopy.title, slot - 1);

    /* Bereits abgehakte Stopps derselben Tour uebernehmen (nach ID) */
    var prevDoneById = {};
    if (drvState.van && drvState.routeMeta && drvState.routeMeta.id === routeMeta.id) {
      drvState.van.stops.forEach(function(s){ if (s && s.id && s.done) prevDoneById[s.id] = true; });
    } else {
      var loc = readSavedDrvLocal();
      if (loc && loc.slot === slot && loc.routeId === routeMeta.id) {
        if (loc.acceptedAt && !drvState.acceptedAt) drvState.acceptedAt = loc.acceptedAt;
        if (Array.isArray(loc.stops)) loc.stops.forEach(function(s){ if (s && s.id && s.done) prevDoneById[s.id] = true; });
      }
    }
    vCopy.stops.forEach(function(s){ if (s && s.id && prevDoneById[s.id]) s.done = true; });

    var isNewPush = !!(sentAt && drvState.lastSentAt && sentAt > drvState.lastSentAt);
    if (sentAt) drvState.lastSentAt = sentAt;
    if (isNewPush) drvState.acceptedAt = 0; /* Neu gesendete Route kann frisch uebernommen werden */

    drvState.routeMeta = routeMeta;
    drvState.van = vCopy;
    saveDrvLocal();
    renderDriverPinAndModal();

    if (isNewPush) {
      toast(T().toastLiveNew);
      var pin = document.getElementById("cgV492DriverPin");
      if (pin) { pin.classList.remove("is-fresh"); void pin.offsetWidth; pin.classList.add("is-fresh"); }
    } else if (!isAutoPoll && arguments[4]) {
      toast(T().toastSynced);
    }
  }

  function fetchDriverRouteFromCloud(showMsg, isAutoPoll){
    if (!drvState || !drvState.slot) return Promise.resolve(false);
    var slot = drvState.slot, vanIdx = slot - 1;

    return getDriverAuthToken(false).then(function(tok){
      if (!tok) return false;
      /* 1) Vorrangig direkten 1-Klick-Dispatch-Kanal pruefen (/driver_dispatch/van_N.json) */
      return fetch(DB_BASE + DISPATCH_BASE + "/van_" + slot + ".json?auth=" + encodeURIComponent(tok), { cache: "no-store" })
        .then(function(r){ return r.ok ? r.json() : null; })
        .then(function(disp){
          if (disp && disp.van && Array.isArray(disp.van.stops) && disp.van.stops.length && disp.routeMeta) {
            if (isAutoPoll && drvState.lastSentAt && disp.sentAt && disp.sentAt <= drvState.lastSentAt) return true;
            applyIncomingDriverTour(disp.routeMeta, disp.van, disp.sentAt || 0, isAutoPoll, showMsg);
            return true;
          }
          /* 2) Fallback: Standard-Sync-Knoten prod_v2.json */
          return fetch(DB_BASE + SYNC_NODE + "?auth=" + encodeURIComponent(tok), { cache: "no-store" })
            .then(function(r2){ return r2.ok ? r2.json() : null; })
            .then(function(remote){
              if (!remote || !remote.data || !remote.data[ROUTE_STORE]) {
                if (!isAutoPoll) renderDriverPinAndModal();
                return false;
              }
              var rStore = JSON.parse(remote.data[ROUTE_STORE]);
              var routes = Array.isArray(rStore.routes) ? rStore.routes : [];
              var picked = null;
              var today = new Date();
              var todayStr = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
              for (var i = 0; i < routes.length; i++) {
                var rt = routes[i];
                if (rt.dateIso === todayStr && rt.vans && rt.vans[vanIdx] && rt.vans[vanIdx].stops && rt.vans[vanIdx].stops.length) { picked = rt; break; }
              }
              if (!picked) {
                for (var j = 0; j < routes.length; j++) {
                  var rt2 = routes[j];
                  if (rt2.vans && rt2.vans[vanIdx] && rt2.vans[vanIdx].stops && rt2.vans[vanIdx].stops.length) { picked = rt2; break; }
                }
              }
              if (picked) {
                if (isAutoPoll && drvState.lastSentAt && picked.savedAt && picked.savedAt <= drvState.lastSentAt) return true;
                var vRaw = JSON.parse(JSON.stringify(picked.vans[vanIdx]));
                if (!vRaw.driver && rStore.drivers && rStore.drivers[vanIdx]) vRaw.driver = rStore.drivers[vanIdx];
                if ((!vRaw.title || /^Wagen\s*[1-6]$/i.test(vRaw.title)) && rStore.vanNames && rStore.vanNames[vanIdx]) vRaw.title = rStore.vanNames[vanIdx];
                var meta = {
                  id: picked.id, dateIso: picked.dateIso, mode: picked.mode || "pickup",
                  routeName: picked.routeName || "", startAddr: picked.startAddr || "",
                  endAddr: picked.endAddr || (window.CG_ROUTES_API ? window.CG_ROUTES_API.DEFAULT_END : "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde"),
                  timeStart: picked.timeStart || "08:30", timeEnd: picked.timeEnd || "17:00", stopMin: picked.stopMin || 8
                };
                applyIncomingDriverTour(meta, vRaw, picked.savedAt || 0, isAutoPoll, showMsg);
              } else if (!isAutoPoll) {
                drvState.routeMeta = null; drvState.van = null;
                renderDriverPinAndModal();
              }
              return true;
            });
        });
    }).catch(function(){ return false; });
  }

  function renderDriverPinAndModal(){
    injectDriverCssOnce();
    document.documentElement.classList.add("cg-v492-driver-only");
    var tr = T();

    /* 1) Schwebender, frei bewegbarer Fahrer-Pin (Standard: UNTEN LINKS!) */
    var pin = document.getElementById("cgV492DriverPin");
    if (!pin) {
      pin = document.createElement("button");
      pin.type = "button"; pin.id = "cgV492DriverPin";
      pin.title = "Tippen zum \u00D6ffnen \u00B7 Ziehen zum Verschieben";
      pin.addEventListener("click", function(){
        if (Date.now() < pinSuppressClickUntil) return;
        if (!drvState) return;
        drvState.modalOpen = true;
        renderDriverPinAndModal();
      });
      document.body.appendChild(pin);
      makePinDraggable(pin);
      applySavedPinPos(pin);
    }
    var slotIdx = (drvState ? drvState.slot : 1) - 1;
    var vTitle = normalizeVanCode(drvState && drvState.van && drvState.van.title, slotIdx);
    var stopCnt = (drvState && drvState.van) ? drvState.van.stops.length : 0;
    var doneCnt = (drvState && drvState.van) ? drvState.van.stops.filter(function(s){ return !!s.done; }).length : 0;
    pin.innerHTML = '<span class="cg-pin-grip" aria-hidden="true">\u22EE\u22EE</span>\uD83D\uDE90 <span>' + esc(vTitle) + '</span><i>' + (stopCnt ? (doneCnt + '/' + stopCnt) : '0') + '</i>';

    /* 2) Fahrer-Cockpit Modal */
    var ov = document.getElementById("cgV492DriverModal");
    if (!drvState || !drvState.modalOpen) { if (ov) ov.remove(); return; }
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "cgV492DriverModal"; ov.className = "cg-v492-ov";
      ov.addEventListener("click", function(e){ if (e.target === ov) { drvState.modalOpen = false; renderDriverPinAndModal(); } });
      document.body.appendChild(ov);
    }

    var api = window.CG_ROUTES_API;
    var bodyHtml = "";

    if (!drvState.van || !drvState.van.stops.length || !api) {
      bodyHtml = '<div class="cg-v471-empty">' + esc(tr.noRoute) + '</div>' +
        '<div class="cg-v492-acts">' +
          '<button type="button" class="cg-v471-btn is-pri" id="cgD_ref">' + esc(tr.refreshBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-dan" id="cgD_out">' + esc(tr.logoutBtn) + '</button>' +
        '</div>';
    } else {
      var v = drvState.van, stMeta = drvState.routeMeta;
      var sch = api.computeVanSchedule(v, stMeta);
      var mapHtml = drvState.showMap ? api.buildRouteSketchBlock(v, drvState.slot - 1, stMeta, false, drvState.mapView || "zoom") : "";

      var stopsHtml = v.stops.map(function(st, i){
        var eta = sch.stopEtas[i], sc = api.checkSlotConflict(eta.arr, st.slot);
        var legBadge = eta.legKm > 0.3 ? ('<span class="cg-v484-legb">+' + api.fmtKm(eta.legKm) + ' km \u00B7 ' + eta.legMin + 'm</span>') : '';
        var telClean = String(st.phone || "").replace(/[^\d+]/g, "");
        var streetTxt = api.extractStreet(st.address), restTxt = api.extractRestAddr(st.address);
        return '<div class="cg-v471-stop' + (st.done ? ' is-done' : '') + (sc.state === "late" ? ' is-late' : '') + '">' +
          '<button type="button" class="cg-v471-snum' + (st.done ? ' is-dn' : '') + '" data-dact="done" data-i="' + i + '">' + (st.done ? '\u2713' : (i + 1)) + '</button>' +
          '<div class="cg-v471-sinfo">' +
            '<div class="cg-v471-stop-r1"><span class="cg-v473-eta">' + esc(eta.arr) + '</span>' + legBadge + '<strong>' + esc(st.customer) + '</strong><span class="cg-v471-dist">' + esc(st.district + (st.zip ? (' \u00B7 ' + st.zip) : '')) + '</span></div>' +
            '<div class="cg-v471-saddr"><b>' + esc(streetTxt) + '</b>' + (restTxt ? (', ' + esc(restTxt)) : '') + (st.phone ? (' \u00B7 ' + esc(st.phone)) : '') + '</div>' +
            ((st.scope || st.price || st.slot) ? ('<div class="cg-v471-smeta">' + esc([st.slot, st.scope, st.price].filter(Boolean).join(" \u00B7 ")) + '</div>') : '') +
            '<div class="cg-v473-strow">' +
              '<button type="button" class="cg-v471-mini is-sw" data-dact="go1" data-i="' + i + '">\uD83D\uDDFA\uFE0F Maps</button>' +
              (telClean ? ('<a class="cg-v471-mini is-call" href="tel:' + esc(telClean) + '">\uD83D\uDCDE</a>') : '') +
              (st.phone ? ('<button type="button" class="cg-v471-mini is-omw" data-dact="omw" data-i="' + i + '">' + esc(tr.omwBtn) + '</button>') : '') +
              '<button type="button" class="cg-v471-mini" data-dact="up" data-i="' + i + '">\u25B2</button>' +
              '<button type="button" class="cg-v471-mini" data-dact="dn" data-i="' + i + '">\u25BC</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join("");

      bodyHtml =
        '<div class="cg-v492-meta">' +
          '<span>\uD83D\uDCC5 ' + esc(api.fmtDateDe(stMeta.dateIso)) + '</span>' +
          '<span>\u23F0 ' + esc(sch.startTime) + '\u2013' + esc(sch.endTime) + '</span>' +
          '<span>\uD83D\uDCCD ' + doneCnt + '/' + v.stops.length + ' ' + esc(tr.doneLbl) + '</span>' +
          '<span>~' + sch.km + ' km</span>' +
          (drvState.acceptedAt ? ('<span class="is-ok">' + esc(tr.acceptedLbl) + ' \u00B7 ' + esc(fmtHm(drvState.acceptedAt)) + '</span>') : '') +
        '</div>' +
        '<div class="cg-v492-acts">' +
          '<button type="button" class="cg-v471-btn is-ok" id="cgD_acc">' + esc(drvState.acceptedAt ? (tr.acceptedLbl + " \u00B7 " + fmtHm(drvState.acceptedAt)) : tr.acceptBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-pri" id="cgD_maps">' + esc(tr.mapsRouteBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-sk' + (drvState.showMap ? ' is-on' : '') + '" id="cgD_map">' + esc(tr.mapShowBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn" id="cgD_ref">' + esc(tr.refreshBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-dan" id="cgD_out">' + esc(tr.logoutBtn) + '</button>' +
        '</div>' +
        mapHtml +
        '<div class="cg-v471-ep"><b>Start:</b> ' + esc(sch.effectiveStart) + '</div>' +
        '<div class="cg-v471-slist">' + stopsHtml + '</div>' +
        '<div class="cg-v471-ep is-end">\uD83C\uDFC1 <b>Ziel:</b> ' + esc(sch.effectiveEnd) + '</div>';
    }

    ov.innerHTML =
      '<div class="cg-v492-card" role="dialog" aria-modal="true">' +
        '<div class="cg-v492-hd"><div><h3>\uD83D\uDE90 ' + esc(vTitle) + (drvState.van && drvState.van.driver ? (' \u00B7 \uD83D\uDC64 ' + esc(drvState.van.driver)) : '') + '</h3><p>' + esc(drvState.email) + '</p></div><button type="button" class="cg-v471-x" id="cgD_min" title="Minimieren (Pin)">\u2014</button></div>' +
        '<div class="cg-v492-bd">' + bodyHtml + '</div>' +
      '</div>';

    ov.querySelector(".cg-v492-card").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector("#cgD_min").addEventListener("click", function(){ drvState.modalOpen = false; renderDriverPinAndModal(); });

    var bRef = ov.querySelector("#cgD_ref");
    if (bRef) bRef.addEventListener("click", function(){ fetchDriverRouteFromCloud(true, false); });
    var bOut = ov.querySelector("#cgD_out");
    if (bOut) bOut.addEventListener("click", function(){
      try {
        sessionStorage.removeItem(DRV_TOK_KEY); localStorage.removeItem(DRV_TOK_KEY);
        localStorage.removeItem(DRV_REF_KEY); localStorage.removeItem(DRV_MAIL_KEY);
        localStorage.removeItem(DRV_SLOT_KEY);
      } catch (_) {}
      location.href = location.pathname;
    });
    var bAcc = ov.querySelector("#cgD_acc");
    if (bAcc) bAcc.addEventListener("click", function(){
      drvState.acceptedAt = Date.now();
      saveDrvLocal();
      sendDriverAck("accepted");
      toast(tr.toastAccepted);
      renderDriverPinAndModal();
    });
    var bMaps = ov.querySelector("#cgD_maps");
    if (bMaps) bMaps.addEventListener("click", function(){
      if (!drvState.acceptedAt) { drvState.acceptedAt = Date.now(); saveDrvLocal(); }
      sendDriverAck("accepted");
      api.openVanMaps(drvState.van, drvState.routeMeta);
      renderDriverPinAndModal();
    });
    var bMap = ov.querySelector("#cgD_map");
    if (bMap) bMap.addEventListener("click", function(){
      drvState.showMap = !drvState.showMap;
      if (drvState.showMap) {
        if (!drvState.acceptedAt) { drvState.acceptedAt = Date.now(); saveDrvLocal(); }
        sendDriverAck("map_opened");
        toast(tr.toastMapAck);
      }
      renderDriverPinAndModal();
    });
    ov.querySelectorAll('[data-act="mapview"]').forEach(function(mvb){
      mvb.addEventListener("click", function(e){
        e.stopPropagation();
        drvState.mapView = (drvState.mapView === "berlin") ? "zoom" : "berlin";
        renderDriverPinAndModal();
      });
    });
    ov.querySelectorAll("[data-dact]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var act = btn.getAttribute("data-dact"), i = parseInt(btn.getAttribute("data-i"), 10), stops = drvState.van.stops;
        if (!stops[i]) return;
        if (act === "go1") { api.openSingleStopMaps(stops[i].address); return; }
        if (act === "omw") { api.sendCustomerOmw(stops[i]); return; }
        if (act === "done") { stops[i].done = !stops[i].done; saveDrvLocal(); sendDriverAck("progress"); renderDriverPinAndModal(); return; }
        if (act === "up" && i > 0) { var t1 = stops[i - 1]; stops[i - 1] = stops[i]; stops[i] = t1; saveDrvLocal(); renderDriverPinAndModal(); return; }
        if (act === "dn" && i < stops.length - 1) { var t2 = stops[i + 1]; stops[i + 1] = stops[i]; stops[i] = t2; saveDrvLocal(); renderDriverPinAndModal(); }
      });
    });
  }

  function startDriverAutoPolling(){
    clearInterval(drvPollTimer);
    drvPollTimer = setInterval(function(){ fetchDriverRouteFromCloud(false, true); }, 15000);
    window.addEventListener("focus", function(){ fetchDriverRouteFromCloud(false, true); });
  }

  function openDriverLoginModal(prefSlot){
    injectDriverCssOnce();
    document.documentElement.classList.add("cg-v492-driver-only");
    var tr = T(), roster = getDriverRoster();
    var slot = (prefSlot >= 1 && prefSlot <= 6) ? prefSlot : 1;

    var old = document.getElementById("cgV492DriverLogin"); if (old) old.remove();
    var ov = document.createElement("div");
    ov.id = "cgV492DriverLogin"; ov.className = "cg-v492-ov";

    var optsHtml = roster.map(function(r){
      return '<option value="' + r.slot + '"' + (r.slot === slot ? ' selected' : '') + '>' + esc(r.vanName) + (r.driverName ? (" (" + esc(r.driverName) + ")") : "") + '</option>';
    }).join("");

    ov.innerHTML =
      '<form class="cg-v492-card is-login" id="cgV492DrvForm">' +
        '<div class="cg-v492-hd"><div><h3>' + esc(tr.loginTitle) + '</h3><p>' + esc(tr.loginSub) + '</p></div></div>' +
        '<div class="cg-v492-bd">' +
          '<label class="cg-v492-fld"><span>' + esc(tr.slotLbl) + '</span><select id="cgDL_slot">' + optsHtml + '</select></label>' +
          '<label class="cg-v492-fld"><span>' + esc(tr.emailLbl) + '</span><input type="email" id="cgDL_mail" required value="' + esc(roster[slot - 1].email) + '"></label>' +
          '<label class="cg-v492-fld"><span>' + esc(tr.passLbl) + '</span><input type="password" id="cgDL_pass" required autocomplete="current-password" placeholder="' + esc(tr.passPh) + '"></label>' +
          '<div class="cg-v492-err" id="cgDL_err" style="display:none"></div>' +
          '<button type="submit" class="cg-v471-btn is-pri" id="cgDL_go" style="height:40px">' + esc(tr.loginBtn) + '</button>' +
        '</div>' +
      '</form>';
    document.body.appendChild(ov);

    var selEl = ov.querySelector("#cgDL_slot"), mailEl = ov.querySelector("#cgDL_mail"), passEl = ov.querySelector("#cgDL_pass"), errEl = ov.querySelector("#cgDL_err");
    selEl.addEventListener("change", function(){
      var s = parseInt(selEl.value, 10) || 1;
      mailEl.value = (roster[s - 1] && roster[s - 1].email) || DEFAULT_EMAILS[s - 1];
    });

    ov.querySelector("#cgV492DrvForm").addEventListener("submit", function(e){
      e.preventDefault();
      errEl.style.display = "none";
      var mail = mailEl.value.trim().toLowerCase(), pass = passEl.value;
      var chosenSlot = parseInt(selEl.value, 10) || detectSlotFromEmail(mail) || 1;
      var mailSlot = detectSlotFromEmail(mail);
      if (mailSlot) chosenSlot = mailSlot;
      if (!mailSlot && !/^cg-driver/i.test(mail)) {
        errEl.textContent = tr.loginRoleErr; errEl.style.display = "block"; return;
      }
      var btn = ov.querySelector("#cgDL_go"); btn.disabled = true;

      driverSignIn(mail, pass).then(function(d){
        try {
          sessionStorage.setItem(DRV_TOK_KEY, d.idToken);
          localStorage.setItem(DRV_TOK_KEY, d.idToken);
          if (d.refreshToken) localStorage.setItem(DRV_REF_KEY, d.refreshToken);
          localStorage.setItem(DRV_MAIL_KEY, mail);
          localStorage.setItem(DRV_SLOT_KEY, String(chosenSlot));
        } catch (_) {}
        ov.remove();
        drvState = { slot: chosenSlot, email: mail, routeMeta: null, van: null, showMap: false, mapView: "zoom", acceptedAt: 0, lastSentAt: 0, modalOpen: true };
        fetchDriverRouteFromCloud(false, false);
        startDriverAutoPolling();
      }).catch(function(err){
        btn.disabled = false;
        errEl.textContent = (err && err.message === "NO_KEY") ? tr.netErr : tr.loginErr;
        errEl.style.display = "block";
      });
    });
  }

  /* ================= 6) LIVE-BENACHRICHTIGUNGEN FUER MITARBEITER & SUPERVISOR ================= */
  window.CG_DRIVER_ACKS = {};
  var ackPollTimer = 0;

  function pollDriverAcksForStaff(){
    if (document.documentElement.classList.contains("cg-v492-driver-only")) return;
    getStaffOrSupToken().then(function(tok){
      if (!tok) return;
      fetch(DB_BASE + ACK_BASE + ".json?auth=" + encodeURIComponent(tok), { cache: "no-store" })
        .then(function(r){ return r.ok ? r.json() : null; })
        .then(function(data){
          if (!data || typeof data !== "object") return;
          var seenMap = {};
          try { seenMap = JSON.parse(localStorage.getItem(ACK_SEEN_KEY) || "{}") || {}; } catch (_) {}
          var tr = T(), changed = false;

          for (var i = 1; i <= 6; i++) {
            var rec = data["van_" + i];
            if (!rec || !rec.ts) continue;
            var prev = window.CG_DRIVER_ACKS[i - 1];
            if (!prev || prev.ts !== rec.ts) changed = true;
            var vTitle = normalizeVanCode(rec.vanTitle, i - 1);
            window.CG_DRIVER_ACKS[i - 1] = {
              ts: rec.ts,
              timeStr: fmtHm(rec.ts),
              action: rec.action || "accepted",
              doneCount: rec.doneCount || 0,
              totalStops: rec.totalStops || 0,
              vanTitle: vTitle,
              driverName: rec.driverName || "",
              detail: (rec.driverName ? (rec.driverName + " \u00B7 ") : "") + fmtHm(rec.ts) + " (" + (rec.doneCount || 0) + "/" + (rec.totalStops || 0) + ")"
            };

            var seenTs = Number(seenMap["van_" + i] || 0);
            if (rec.ts > seenTs && (Date.now() - rec.ts) < 28800000) {
              seenMap["van_" + i] = rec.ts;
              if (seenTs > 0 || (Date.now() - rec.ts) < 120000) {
                var tpl = rec.action === "map_opened" ? tr.notifyMap : (rec.action === "progress" ? tr.notifyProg : tr.notifyAccepted);
                var msg = tpl
                  .replace("{van}", vTitle)
                  .replace("{drv}", rec.driverName ? (" (" + rec.driverName + ")") : "")
                  .replace("{done}", String(rec.doneCount || 0))
                  .replace("{total}", String(rec.totalStops || 0))
                  .replace("{time}", fmtHm(rec.ts));
                toast(msg);
              }
            }
          }
          try { localStorage.setItem(ACK_SEEN_KEY, JSON.stringify(seenMap)); } catch (_) {}

          if (changed) {
            var rm = document.getElementById("cgV471RouteModal");
            if (rm) {
              for (var j = 0; j < 6; j++) {
                var ack = window.CG_DRIVER_ACKS[j];
                var slotEl = rm.querySelector('[data-vack="' + j + '"]');
                if (slotEl && ack) { slotEl.textContent = "\u2713 " + ack.timeStr; slotEl.style.display = ""; slotEl.title = ack.detail; }
              }
            }
          }
        }).catch(function(){});
    });
  }

  /* ================= 7) SUPERVISOR-PANEL: FAHRER 1-6 (CG-K01S .. CG-K06S) ================= */
  function buildSupHtml(){
    injectDriverCssOnce();
    var tr = T(), roster = getDriverRoster();
    var rows = roster.map(function(r, idx){
      var ack = window.CG_DRIVER_ACKS[idx];
      var link = buildDriverUrl();
      return '<div class="cg-v492-suprow" data-dslot="' + r.slot + '">' +
        '<div class="cg-v492-suprow-hd">' +
          '<span>\uD83D\uDE90 ' + esc(DEFAULT_VANS[idx]) + ' (Slot ' + r.slot + ')</span>' +
          (ack ? ('<span class="is-ack">\u2713 ' + esc(ack.detail) + '</span>') : '') +
          '<div class="cg-v492-supacts">' +
            '<button type="button" class="cg-v475-btn" style="min-height:26px;padding:2px 8px;font-size:10px" data-drvcopy="' + esc(link) + '">' + esc(tr.supCopyLink) + '</button>' +
            '<button type="button" class="cg-v475-btn" style="min-height:26px;padding:2px 8px;font-size:10px" data-drvwa="' + r.slot + '">' + esc(tr.supSendWa) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="cg-v492-supinps">' +
          '<input type="text" data-dsfld="vanName" value="' + esc(r.vanName) + '" placeholder="' + esc(tr.supVanPh) + '">' +
          '<input type="text" data-dsfld="driverName" value="' + esc(r.driverName) + '" placeholder="' + esc(tr.supDrvPh) + '">' +
          '<input type="tel" data-dsfld="phone" value="' + esc(r.phone) + '" placeholder="' + esc(tr.supWaPh) + '">' +
          '<input type="email" data-dsfld="email" value="' + esc(r.email) + '" placeholder="' + esc(tr.supMailPh) + '">' +
        '</div>' +
      '</div>';
    }).join("");

    return '<div class="cg-v474-glbl">' + esc(tr.supTitle) + '</div>' +
      '<div class="cg-v476-hint">' + esc(tr.supHint) + '</div>' +
      '<div class="cg-v492-supgrid">' + rows + '</div>' +
      '<button type="button" class="cg-v475-btn is-pri" id="cgV492SaveDriversBtn" style="margin-top:4px">' + esc(tr.supSaveBtn) + '</button>';
  }

  function wireSupPanel(root, rerenderFn){
    var tr = T();
    var saveBtn = root.querySelector("#cgV492SaveDriversBtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", function(){
        var st = readRouteStoreSafe();
        st.vanNames = []; st.drivers = []; st.driverPhones = []; st.driverEmails = [];
        root.querySelectorAll(".cg-v492-suprow").forEach(function(row){
          var s = (parseInt(row.getAttribute("data-dslot"), 10) || 1) - 1;
          var vn = normalizeVanCode(row.querySelector('[data-dsfld="vanName"]').value, s);
          var dn = row.querySelector('[data-dsfld="driverName"]').value.trim();
          var ph = row.querySelector('[data-dsfld="phone"]').value.trim();
          var em = row.querySelector('[data-dsfld="email"]').value.trim().toLowerCase() || DEFAULT_EMAILS[s];
          st.vanNames[s] = vn; st.drivers[s] = dn; st.driverPhones[s] = ph; st.driverEmails[s] = em;
          if (Array.isArray(st.routes)) {
            st.routes.forEach(function(rt){
              if (rt && Array.isArray(rt.vans) && rt.vans[s]) {
                rt.vans[s].driver = dn;
                if (ph) rt.vans[s].driverPhone = ph;
                if (!rt.vans[s].title || /^Wagen\s*[1-6]$/i.test(rt.vans[s].title)) rt.vans[s].title = vn;
              }
            });
          }
        });
        writeRouteStoreSafe(st);
        if (typeof window.cgV470PushNow === "function") { try { window.cgV470PushNow(); } catch (_) {} }
        toast(tr.supSavedToast);
        if (rerenderFn) rerenderFn();
      });
    }
    root.querySelectorAll("[data-drvcopy]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var url = btn.getAttribute("data-drvcopy");
        try { navigator.clipboard.writeText(url); } catch (_) { prompt("Fahrer-Link:", url); }
        toast(tr.supCopied);
      });
    });
    root.querySelectorAll("[data-drvwa]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var s = parseInt(btn.getAttribute("data-drvwa"), 10) || 1;
        var row = root.querySelector('.cg-v492-suprow[data-dslot="' + s + '"]');
        var vn = row ? normalizeVanCode(row.querySelector('[data-dsfld="vanName"]').value, s - 1) : DEFAULT_VANS[s - 1];
        var dn = row ? row.querySelector('[data-dsfld="driverName"]').value.trim() : ("Fahrer " + s);
        var ph = row ? row.querySelector('[data-dsfld="phone"]').value.trim() : "";
        var em = row ? row.querySelector('[data-dsfld="email"]').value.trim() : DEFAULT_EMAILS[s - 1];
        var msg = tr.supWaInvite.replace("{drv}", dn || ("Fahrer " + s)).replace("{van}", vn).replace("{url}", buildDriverUrl()).replace("{mail}", em);
        var url = "https://wa.me/" + sanitizeWa(ph) + "?text=" + encodeURIComponent(msg);
        try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
      });
    });
  }

  window.CG_DRIVER_SYSTEM = {
    DEFAULT_VANS: DEFAULT_VANS,
    normalizeVanCode: normalizeVanCode,
    getRoster: getDriverRoster,
    pushVanToDriver: pushVanToDriver,
    pushAllVansToDrivers: pushAllVansToDrivers,
    buildSupHtml: buildSupHtml,
    wireSupPanel: wireSupPanel,
    pollAcks: pollDriverAcksForStaff,
    openLogin: openDriverLoginModal
  };

  /* ================= 8) BOOT ================= */
  function boot(){
    injectDriverCssOnce();
    var urlDrv = getUrlDriverParam();
    var savedTok = "", savedRef = "", savedMail = "", savedSlot = 0;
    try {
      savedTok  = sessionStorage.getItem(DRV_TOK_KEY) || localStorage.getItem(DRV_TOK_KEY) || "";
      savedRef  = localStorage.getItem(DRV_REF_KEY) || "";
      savedMail = localStorage.getItem(DRV_MAIL_KEY) || "";
      savedSlot = parseInt(localStorage.getItem(DRV_SLOT_KEY) || "0", 10) || 0;
    } catch (_) {}

    if (urlDrv !== null || savedTok || savedRef) {
      if ((savedTok || savedRef) && savedSlot >= 1 && (urlDrv === null || urlDrv === 0 || urlDrv === savedSlot)) {
        var loc = readSavedDrvLocal();
        drvState = {
          slot: savedSlot, email: savedMail || DEFAULT_EMAILS[savedSlot - 1],
          routeMeta: null, van: null, showMap: false, mapView: "zoom",
          acceptedAt: (loc && loc.slot === savedSlot && loc.acceptedAt) || 0,
          lastSentAt: (loc && loc.slot === savedSlot && loc.lastSentAt) || 0,
          modalOpen: true
        };
        renderDriverPinAndModal();
        fetchDriverRouteFromCloud(false, false);
        startDriverAutoPolling();
      } else {
        openDriverLoginModal(urlDrv || savedSlot || 1);
      }
      return;
    }

    pollDriverAcksForStaff();
    clearInterval(ackPollTimer);
    ackPollTimer = setInterval(pollDriverAcksForStaff, 18000);
    window.addEventListener("focus", pollDriverAcksForStaff);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(boot, 180); });
  else setTimeout(boot, 180);
})();