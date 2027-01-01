/* Clean&Go Berlin - v404 Runtime Bundle (auth-pin + ui-mods + video-fs + cleany + suite | 1 HTTP-Request statt 5) */

;/* === MODULE: cleango-auth-pin.js === */
(function(){
  "use strict";

  var SUP_TOK_KEY = "cg_v242_sup_idtok";
  var WRK_TOK_KEY = "cg_v242_wrk_idtok";
  var ROLE_SALT   = "cg-berlin-role-v248:";
  var AUTH_URL    = "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=";
  var REFRESH_URL = "https://securetoken.googleapis.com/v1/token?key=";

  function isLocalHost(){
    var p = String(location.protocol || "").toLowerCase();
    var h = String(location.hostname || "").toLowerCase();
    if (p === "file:") return true;
    if (!h || h === "localhost" || h === "127.0.0.1" || h === "::1" || h === "[::1]" || h === "0.0.0.0") return true;
    if (/^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) return true;
    if (/\.local$/.test(h)) return true;
    return false;
  }

  function forceUnlockPage(){
    try {
      ["cgV242WorkerModal", "cgV242SupModal", "cgPinModal", "cgCalcPinModal"].forEach(function(id){
        var el = document.getElementById(id);
        if (el) { el.classList.remove("is-open"); el.setAttribute("aria-hidden", "true"); }
      });
      var wm = document.getElementById("cgWorkerProModal");
      var sm = document.getElementById("cgSupervisorModal");
      var anyOpen = (wm && wm.classList.contains("is-open")) || (sm && sm.classList.contains("is-open"));
      if (!anyOpen) {
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
        document.body.style.pointerEvents = "";
        document.body.classList.remove("modal-open", "cg-modal-open");
      }
    } catch (_) {}
  }

  /* ========== SPLASH-INTRO SCHUTZSCHILD MIT HARTEM FAILSAFE ========== */
  var splashBootTs = Date.now();
  var splashUserSkipped = false;
  var splashFinished = false;
  var splashRescued = false;
  var afterSplashQueue = [];
  var splashObs = null;
  var splashPollTimer = null;

  function runAfterSplash(fn){
    if (typeof fn !== "function") return;
    if (splashFinished) { try { fn(); } catch (_) {} return; }
    afterSplashQueue.push(fn);
  }
  function flushAfterSplash(forceHideSplash){
    if (forceHideSplash) {
      try {
        var sp = document.getElementById("cgSplash");
        if (sp && !sp.classList.contains("is-hidden")) {
          sp.classList.remove("is-exiting");
          sp.classList.add("is-hidden");
        }
      } catch (_) {}
    }
    if (splashObs) { try { splashObs.disconnect(); } catch (_) {} splashObs = null; }
    if (splashPollTimer) { clearInterval(splashPollTimer); splashPollTimer = null; }
    if (splashFinished) return;
    splashFinished = true;
    var q = afterSplashQueue.splice(0, afterSplashQueue.length);
    q.forEach(function(fn){ try { fn(); } catch (_) {} });
  }

  (function initSplashShield(){ if (document.getElementById("cgAufbauSplash")) { flushAfterSplash(false); return; }
  if (window.__cgSkipSplashReturn) {
    splashUserSkipped = true;
    document.documentElement.classList.add("cg-v158-no-splash");
    flushAfterSplash(true);
    return;
  }
    var MIN_PLAY_MS  = 3750;
    var FINISH_AT_MS = 3950;
    var MAX_WAIT_MS  = 5200;
    var shieldBusy   = false;

    document.addEventListener("pointerdown", function(e){
      if (e.target && e.target.closest("#cgSplashSkip, .splash-skip")) splashUserSkipped = true;
    }, true);
    document.addEventListener("click", function(e){
      if (e.target && e.target.closest("#cgSplashSkip, .splash-skip")) {
        splashUserSkipped = true;
        setTimeout(function(){ flushAfterSplash(true); }, 560);
      }
    }, true);

    function isHiddenEarly(sp){
      return sp.classList.contains("is-hidden") || sp.classList.contains("is-exiting") ||
             sp.classList.contains("hidden") || sp.classList.contains("splash-done") ||
             sp.style.display === "none" || sp.style.opacity === "0" || sp.style.visibility === "hidden";
    }

    function protectSplashNow(){
      if (shieldBusy || splashUserSkipped || splashFinished) return;
      shieldBusy = true;
      try {
        var sp = document.getElementById("cgSplash"); if (!sp || document.getElementById("cgAufbauSplash")) { flushAfterSplash(false); return; }
        var elapsed = Date.now() - splashBootTs;
        if (elapsed < MIN_PLAY_MS) {
          if (document.documentElement.classList.contains("cg-v158-no-splash")) {
            document.documentElement.classList.remove("cg-v158-no-splash");
            splashRescued = true;
          }
          if (isHiddenEarly(sp)) {
            splashRescued = true;
            sp.classList.remove("is-hidden", "is-exiting", "hidden", "splash-done");
            sp.style.removeProperty("display");
            sp.style.removeProperty("opacity");
            sp.style.removeProperty("visibility");
            sp.style.removeProperty("pointer-events");
            if (!sp.classList.contains("phase-logo")) sp.classList.add("phase-logo", "cg-sp-play");
          }
        } else {
          if (splashRescued && !sp.classList.contains("is-hidden") && !sp.classList.contains("is-exiting")) {
            sp.classList.add("is-exiting");
            setTimeout(function(){ flushAfterSplash(true); }, 520);
          } else if (sp.classList.contains("is-hidden")) {
            flushAfterSplash(false);
          }
        }
      } finally {
        shieldBusy = false;
      }
    }

    if (typeof MutationObserver !== "undefined") {
      splashObs = new MutationObserver(protectSplashNow);
      splashObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      var bindSp = function(){
        var sp = document.getElementById("cgSplash");
        if (sp && splashObs && sp.dataset.v252Sh !== "1") {
          sp.dataset.v252Sh = "1";
          splashObs.observe(sp, { attributes: true, attributeFilter: ["class", "style"] });
        }
        protectSplashNow();
      };
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindSp);
      else bindSp();
    }
    splashPollTimer = setInterval(function(){
      protectSplashNow();
      if (splashFinished || Date.now() - splashBootTs > MAX_WAIT_MS) flushAfterSplash(true);
    }, 180);
    setTimeout(protectSplashNow, FINISH_AT_MS);
    setTimeout(function(){ flushAfterSplash(true); }, MAX_WAIT_MS);
  })();

  function sha256Hex(str){
    var ascii = unescape(encodeURIComponent(String(str || "")));
    var rR = function(v, a){ return (v >>> a) | (v << (32 - a)); };
    var maxW = Math.pow(2, 32), i, j, res = "";
    var words = [], bitLen = ascii.length * 8;
    var hash = sha256Hex._h || (sha256Hex._h = []);
    var k = sha256Hex._k || (sha256Hex._k = []);
    var pCnt = k.length, comp = {};
    for (var cand = 2; pCnt < 64; cand++) {
      if (!comp[cand]) {
        for (i = 0; i < 313; i += cand) comp[i] = cand;
        hash[pCnt] = (Math.pow(cand, 0.5) * maxW) | 0;
        k[pCnt++] = (Math.pow(cand, 1 / 3) * maxW) | 0;
      }
    }
    var h = hash.slice(0, 8);
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (i = 0; i < ascii.length; i++) {
      j = ascii.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = ((bitLen / maxW) | 0);
    words[words.length] = (bitLen | 0);
    for (j = 0; j < words.length; ) {
      var w = words.slice(j, j += 16), oldH = h.slice(0);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2];
        var a = h[0], e = h[4];
        var t1 = (h[7] + (rR(e, 6) ^ rR(e, 11) ^ rR(e, 25)) + ((e & h[5]) ^ (~e & h[6])) + k[i] +
          (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rR(w15, 7) ^ rR(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rR(w2, 17) ^ rR(w2, 19) ^ (w2 >>> 10))) | 0)) | 0;
        var t2 = ((rR(a, 2) ^ rR(a, 13) ^ rR(a, 22)) + ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]))) | 0;
        h = [(t1 + t2) | 0].concat(h);
        h[4] = (h[4] + t1) | 0;
        h.length = 8;
      }
      for (i = 0; i < 8; i++) h[i] = (h[i] + oldH[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        var b = (h[i] >> (j * 8)) & 255;
        res += ((b < 16) ? "0" : "") + b.toString(16);
      }
    }
    return res;
  }

  var ADMIN_3D_SVG =
    "<svg class=\"cg-auth-3d-svg\" viewBox=\"0 0 64 64\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">" +
      "<defs>" +
        "<linearGradient id=\"cgAdmRim\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">" +
          "<stop offset=\"0%\" stop-color=\"#fff7d6\"/>" +
          "<stop offset=\"45%\" stop-color=\"#f5c451\"/>" +
          "<stop offset=\"100%\" stop-color=\"#9a6510\"/>" +
        "</linearGradient>" +
        "<linearGradient id=\"cgAdmFace\" x1=\"15%\" y1=\"5%\" x2=\"85%\" y2=\"95%\">" +
          "<stop offset=\"0%\" stop-color=\"#3b486b\"/>" +
          "<stop offset=\"50%\" stop-color=\"#141e36\"/>" +
          "<stop offset=\"100%\" stop-color=\"#080d1a\"/>" +
        "</linearGradient>" +
        "<linearGradient id=\"cgAdmGloss\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">" +
          "<stop offset=\"0%\" stop-color=\"#ffffff\" stop-opacity=\"0.44\"/>" +
          "<stop offset=\"100%\" stop-color=\"#ffffff\" stop-opacity=\"0\"/>" +
        "</linearGradient>" +
        "<linearGradient id=\"cgAdmCrown\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">" +
          "<stop offset=\"0%\" stop-color=\"#fff7cc\"/>" +
          "<stop offset=\"55%\" stop-color=\"#f4be44\"/>" +
          "<stop offset=\"100%\" stop-color=\"#b47210\"/>" +
        "</linearGradient>" +
      "</defs>" +
      "<path d=\"M32 5 L55 13.5 V31.5 C55 46.2 44.8 55.6 32 60 C19.2 55.6 9 46.2 9 31.5 V13.5 Z\" fill=\"#4c0510\" transform=\"translate(0,2.2)\" opacity=\"0.65\"/>" +
      "<path d=\"M32 4 L55 12.5 V30.5 C55 45.2 44.8 54.6 32 59 C19.2 54.6 9 45.2 9 30.5 V12.5 Z\" fill=\"url(#cgAdmRim)\"/>" +
      "<path d=\"M32 8.2 L51 15.2 V30.3 C51 42.6 42.6 50.6 32 54.4 C21.4 50.6 13 42.6 13 30.3 V15.2 Z\" fill=\"url(#cgAdmFace)\"/>" +
      "<path d=\"M32 8.2 L51 15.2 V26 C42 29.5 22 29.5 13 26 V15.2 Z\" fill=\"url(#cgAdmGloss)\"/>" +
      "<path d=\"M20 35 L22.8 23.5 L28.5 28.5 L32 21.5 L35.5 28.5 L41.2 23.5 L44 35 Z\" fill=\"url(#cgAdmCrown)\" stroke=\"#784506\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/>" +
      "<rect x=\"21\" y=\"37\" width=\"22\" height=\"3.4\" rx=\"1.7\" fill=\"url(#cgAdmCrown)\"/>" +
      "<circle cx=\"32\" cy=\"45\" r=\"2.4\" fill=\"#f5c451\"/>" +
    "</svg>";

  function getCurLang(){
    var l = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
    return (l === "tr" || l === "en") ? l : "de";
  }
  function getFbCfg(){
    var c = window.CG_FIREBASE_CONFIG || {};
    var norm = function(arr){ return Array.isArray(arr) ? arr.map(function(x){ return String(x || "").trim().toLowerCase(); }).filter(Boolean) : []; };
    return {
      apiKey: String(c.apiKey || "").trim(),
      projectId: String(c.projectId || "").trim(),
      storageBucket: String(c.storageBucket || "").trim(),
      supervisorHashes: norm(c.supervisorHashes),
      workerHashes: norm(c.workerHashes)
    };
  }
  function notifyToast(msg, isErr){
    try {
      if (window.__cgV242SupBridge && typeof window.__cgV242SupBridge.toast === "function") {
        window.__cgV242SupBridge.toast(msg, !!isErr);
      }
    } catch (_) {}
  }

  var T_AUTH = {
    de: {
      wTitle: "Clean&Go Team-Zugang", wSub: "Mitarbeiter-Anmeldung",
      sTitle: "Supervisor-Zentrale", sSub: "Gesch\u00FCtzter Admin-Zugang",
      email: "E-Mail-Adresse", emailPh: "E-Mail-Adresse eingeben", pass: "Passwort",
      remMail: "E-Mail-Adresse auf diesem Ger\u00E4t merken",
      remAuto: "Angemeldet bleiben & automatisch anmelden",
      wBtn: "Als Mitarbeiter anmelden", sBtn: "Als Supervisor anmelden",
      busy: "Wird gepr\u00FCft \u2026",
      offlineBtn: "",
      needCfg: "Firebase-Verbindung fehlt (firebase-config.js pr\u00FCfen).",
      errCreds: "E-Mail oder Passwort ist falsch. Bitte erneut versuchen.",
      errMany: "Zu viele Fehlversuche. Bitte kurz warten und erneut probieren.",
      errNet: "Keine Verbindung zum Anmeldeserver. Bitte Internetverbindung pr\u00FCfen.",
      errRoleSup: "Dieses Konto hat keine Supervisor-Berechtigung.",
      errRoleWrk: "Dieses Konto ist nicht f\u00FCr den Mitarbeiter-Bereich freigeschaltet.",
      barWorker: "Clean&Go Mitarbeiter", barAdmin: "Admin", logout: "Logout",
      tipOpenW: "Clean&Go Mitarbeiter \u00F6ffnen", tipOutW: "Abmelden als Mitarbeiter",
      tipOpenS: "Admin-Zentrale \u00F6ffnen", tipOutS: "Abmelden als Admin",
      wReady: "\u2705 Angemeldet als Clean&Go Mitarbeiter (PIN aktiv)",
      wOut: "Mitarbeiter abgemeldet", sReady: "\u2705 Als Admin angemeldet"
    },
    tr: {
      wTitle: "Clean&Go Ekip Giri\u015Fi", wSub: "Personel Giri\u015Fi",
      sTitle: "Supervisor Merkezi", sSub: "Korumal\u0131 Y\u00F6netici Giri\u015Fi",
      email: "E-Posta Adresi", emailPh: "E-posta adresinizi girin", pass: "\u015Eifre",
      remMail: "E-posta adresini bu cihazda hat\u0131rla",
      remAuto: "Oturumu a\u00E7\u0131k tut ve otomatik giri\u015F yap",
      wBtn: "Personel Olarak Giri\u015F Yap", sBtn: "Supervisor Olarak Giri\u015F Yap",
      busy: "Kontrol ediliyor \u2026",
      offlineBtn: "",
      needCfg: "Firebase ba\u011Flant\u0131s\u0131 eksik (firebase-config.js).",
      errCreds: "E-posta veya \u015Fifre hatal\u0131. L\u00FCtfen tekrar deneyin.",
      errMany: "\u00C7ok fazla hatal\u0131 deneme. L\u00FCtfen k\u0131sa s\u00FCre bekleyin.",
      errNet: "Verbindungsfehler. Bitte Internetverbindung pr\u00FCfen und erneut anmelden.",
      errRoleSup: "Bu hesab\u0131n Supervisor yetkisi yok.",
      errRoleWrk: "Bu hesap personel alan\u0131 i\u00E7in yetkili de\u011Fil.",
      barWorker: "Clean&Go Personel", barAdmin: "Admin", logout: "Logout",
      tipOpenW: "Personel alan\u0131n\u0131 a\u00E7", tipOutW: "Personel olarak \u00E7\u0131k\u0131\u015F yap",
      tipOpenS: "Admin panelini a\u00E7", tipOutS: "Admin olarak \u00E7\u0131k\u0131\u015F yap",
      wReady: "\u2705 Clean&Go Personel giri\u015Fi yap\u0131ld\u0131 (PIN haz\u0131r)",
      wOut: "Personel \u00E7\u0131k\u0131\u015F yapt\u0131", sReady: "\u2705 Admin giri\u015Fi yap\u0131ld\u0131"
    },
    en: {
      wTitle: "Clean&Go Team Access", wSub: "Staff Sign-In",
      sTitle: "Supervisor Hub", sSub: "Protected Admin Access",
      email: "Email Address", emailPh: "Enter email address", pass: "Password",
      remMail: "Remember email address on this device",
      remAuto: "Stay signed in & auto sign-in next time",
      wBtn: "Sign In as Staff", sBtn: "Sign In as Supervisor",
      busy: "Verifying \u2026",
      offlineBtn: "",
      needCfg: "Firebase config missing (check firebase-config.js).",
      errCreds: "Incorrect email or password. Please try again.",
      errMany: "Too many attempts. Please wait a moment and try again.",
      errNet: "Verbindungsfehler. Bitte Internetverbindung pr\u00FCfen und erneut anmelden.",
      errRoleSup: "This account does not have Supervisor permissions.",
      errRoleWrk: "This account is not enabled for the staff area.",
      barWorker: "Clean&Go Staff", barAdmin: "Admin", logout: "Logout",
      tipOpenW: "Open Clean&Go Staff", tipOutW: "Sign out as Staff",
      tipOpenS: "Open Admin Hub", tipOutS: "Sign out as Admin",
      wReady: "\u2705 Signed in as Clean&Go Staff (PIN active)",
      wOut: "Staff signed out", sReady: "\u2705 Signed in as Admin"
    }
  };

  async function firebaseSignIn(email, password){
    var cfg = getFbCfg();
    if (!cfg.apiKey) throw new Error("NO_CONFIG");
    var res = await fetch(AUTH_URL + encodeURIComponent(cfg.apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password, returnSecureToken: true })
    });
    var data = {};
    try { data = await res.json(); } catch (_) {}
    if (!res.ok) {
      var code = (data && data.error && data.error.message) ? String(data.error.message) : "AUTH_ERR";
      throw new Error(code);
    }
    return data;
  }

  async function silentRefreshToken(role){
    if (navigator.onLine === false) return;
    var cfg = getFbCfg();
    var rt = "";
    try { rt = localStorage.getItem(refTokKey(role)) || ""; } catch (_) {}
    if (!cfg.apiKey || !rt) return;
    try {
      var res = await fetch(REFRESH_URL + encodeURIComponent(cfg.apiKey), {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(rt)
      });
      if (!res.ok) return;
      var d = await res.json();
      if (d && d.id_token) {
        var sk = (role === "supervisor") ? SUP_TOK_KEY : WRK_TOK_KEY;
        try {
          sessionStorage.setItem(sk, d.id_token); try{if(window.__cgV336AdoptStaffAuth)window.__cgV336AdoptStaffAuth({idToken:d.id_token||"",refreshToken:d.refresh_token||rt||"",email:localStorage.getItem(remEmailKey(role))||"",expiresIn:d.expires_in||3500,remember:true});}catch(_){}
          if (d.refresh_token) localStorage.setItem(refTokKey(role), d.refresh_token);
        } catch (_) {}
        if (role === "supervisor") {
          var tf = document.getElementById("supFbAuthToken");
          if (tf) tf.value = d.id_token;
        }
      }
    } catch (_) {}
  }

  function mapAuthError(code, L){
    if (code === "NO_CONFIG") return L.needCfg;
    if (/TOO_MANY_ATTEMPTS/i.test(code)) return L.errMany;
    if (/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND|INVALID_EMAIL|USER_DISABLED/i.test(code)) return L.errCreds;
    return L.errNet;
  }

  function remEmailKey(role){ return "cg_v244_rem_email_" + role; }
  function remMailPref(role){ return "cg_v246_pref_mail_" + role; }
  function remAutoPref(role){ return "cg_v246_pref_auto_" + role; }
  function autoKeepKey(role){ return "cg_v246_keep_" + role; }
  function refTokKey(role){   return "cg_v246_reftok_" + role; }
  function ephemKey(role){    return "cg_v244_ephem_" + role; }

  function syncMiniOrbNow(){
    if (typeof window.__cgV250SyncMiniOrb === "function") {
      try { window.__cgV250SyncMiniOrb(); } catch (_) {}
    }
  }

  function logoutWorkerNow(){
    try {
      sessionStorage.removeItem(WRK_TOK_KEY);
      localStorage.removeItem(autoKeepKey("worker"));
      localStorage.removeItem(refTokKey("worker"));
      localStorage.removeItem(ephemKey("worker"));
      sessionStorage.removeItem(ephemKey("worker"));
    } catch (_) {}
    try { if (window.__cgV242WorkerBridge) window.__cgV242WorkerBridge.lock(); try{if(window.CG_STAFF_DB&&window.CG_STAFF_DB.signOut)window.CG_STAFF_DB.signOut();}catch(_){} } catch (_) {}
    forceUnlockPage();
    syncHeaderSessionDock(true);
    syncMiniOrbNow();
    var L = T_AUTH[getCurLang()] || T_AUTH.de;
    notifyToast(L.wOut);
  }

  function logoutSupervisorNow(){
    try {
      sessionStorage.removeItem(SUP_TOK_KEY);
      localStorage.removeItem(autoKeepKey("supervisor"));
      localStorage.removeItem(refTokKey("supervisor"));
      localStorage.removeItem(ephemKey("supervisor"));
      sessionStorage.removeItem(ephemKey("supervisor"));
    } catch (_) {}
    try { if (window.__cgV242SupBridge) window.__cgV242SupBridge.logout(); } catch (_) {}
    forceUnlockPage();
    syncHeaderSessionDock(true);
  }

  function mountDockNextToWhatsApp(dock){
    var hdr = document.querySelector("header.site-header, header");
    if (!hdr) return;
    var waBtn = hdr.querySelector(".hdr-wa-btn, a[href*=\"wa.me\"], .cg-wa-link, .btn-wa");
    if (waBtn && waBtn.parentElement) {
      if (dock.parentElement !== waBtn.parentElement || waBtn.nextElementSibling !== dock) {
        waBtn.insertAdjacentElement("afterend", dock);
      }
      return;
    }
    var fallback = hdr.querySelector(".header-actions, .hdr-actions, .nav-actions, .header-right, .container") || hdr;
    if (dock.parentElement !== fallback) fallback.appendChild(dock);
  }

  function updateScrollTransparency(){
    var dock = document.getElementById("cgV245SessionDock");
    if (!dock) return;
    dock.classList.toggle("is-scrolled", (window.scrollY || window.pageYOffset || 0) > 36);
  }

  function escAttr(s){ return String(s || "").replace(/"/g, "&quot;"); }

  var lastDockStateKey = "";
  function syncHeaderSessionDock(force){
    var dock = document.getElementById("cgV245SessionDock");
    var isW = !!(window.__cgV242WorkerBridge && window.__cgV242WorkerBridge.isUnlocked());
    var isS = !!(window.__cgV242SupBridge && window.__cgV242SupBridge.isUnlocked());
    var lang = getCurLang();
    var stateKey = (isW ? "1" : "0") + "|" + (isS ? "1" : "0") + "|" + lang;
    if (!force && stateKey === lastDockStateKey && (!isW && !isS || (dock && dock.isConnected))) return;
    lastDockStateKey = stateKey;

    document.body.classList.toggle("cg-has-auth-session", isW || isS);
    if (!isW && !isS) {
      if (dock) { dock.classList.remove("is-show"); dock.innerHTML = ""; }
      return;
    }
    if (!dock) {
      dock = document.createElement("div");
      dock.id = "cgV245SessionDock";
      dock.setAttribute("aria-label", "Aktive Anmeldung");
      dock.addEventListener("click", function(e){
        var act = e.target && e.target.closest("[data-sbar-act]");
        if (!act) return;
        var type = act.getAttribute("data-sbar-act");
        if (type === "open-w" && window.__cgV242WorkerBridge) window.__cgV242WorkerBridge.open();
        else if (type === "out-w") logoutWorkerNow();
        else if (type === "open-s" && window.__cgV242SupBridge) window.__cgV242SupBridge.openDashboard();
        else if (type === "out-s") logoutSupervisorNow();
      });
    }
    mountDockNextToWhatsApp(dock);
    var L = T_AUTH[lang] || T_AUTH.de;
    var parts = [];
    if (isW) {
      parts.push(
        "<div class=\"cg-sbar-pill is-worker\">" +
          "<button type=\"button\" class=\"cg-sbar-main\" data-sbar-act=\"open-w\" title=\"" + escAttr(L.tipOpenW) + "\" data-tip=\"" + escAttr(L.tipOpenW) + "\" aria-label=\"" + escAttr(L.tipOpenW) + "\">" +
            "<span class=\"cg-sbar-ico\"><img src=\"./assets/logo.png?v=427\" alt=\"Clean&Go\"><span class=\"cg-sbar-dot\" aria-hidden=\"true\"></span></span>" +
            "<span class=\"cg-sbar-text\">" + L.barWorker + "</span>" +
          "</button>" +
          "<button type=\"button\" class=\"cg-sbar-logout\" data-sbar-act=\"out-w\" title=\"" + escAttr(L.tipOutW) + "\" data-tip=\"" + escAttr(L.tipOutW) + "\" aria-label=\"" + escAttr(L.tipOutW) + "\"><svg class=\"cg-v394-pwr-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 2.8v8.4\"/><path d=\"M17.8 6.4a8.2 8.2 0 1 1-11.6 0\"/></svg><span class=\"cg-sbar-logout-txt\"> " + L.logout + "</span></button>" +
        "</div>"
      );
    }
    if (isS) {
      parts.push(
        "<div class=\"cg-sbar-pill is-admin\">" +
          "<button type=\"button\" class=\"cg-sbar-main\" data-sbar-act=\"open-s\" title=\"" + escAttr(L.tipOpenS) + "\" data-tip=\"" + escAttr(L.tipOpenS) + "\" aria-label=\"" + escAttr(L.tipOpenS) + "\">" +
            "<span class=\"cg-sbar-ico\">" + ADMIN_3D_SVG + "<span class=\"cg-sbar-dot\" aria-hidden=\"true\"></span></span>" +
            "<span class=\"cg-sbar-text\">" + L.barAdmin + "</span>" +
          "</button>" +
          "<button type=\"button\" class=\"cg-sbar-logout\" data-sbar-act=\"out-s\" title=\"" + escAttr(L.tipOutS) + "\" data-tip=\"" + escAttr(L.tipOutS) + "\" aria-label=\"" + escAttr(L.tipOutS) + "\"><svg class=\"cg-v394-pwr-svg\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 2.8v8.4\"/><path d=\"M17.8 6.4a8.2 8.2 0 1 1-11.6 0\"/></svg><span class=\"cg-sbar-logout-txt\"> " + L.logout + "</span></button>" +
        "</div>"
      );
    }
    dock.innerHTML = parts.join("");
    dock.classList.add("is-show");
    updateScrollTransparency();
  }
  window.__cgV245SyncSessionBar = syncHeaderSessionDock;

  function restoreOrCleanupSessions(){
    try {
      if (localStorage.getItem(autoKeepKey("worker")) === "1") {
        if (window.__cgV242WorkerBridge && !window.__cgV242WorkerBridge.isUnlocked()) {
          window.__cgV242WorkerBridge.unlockMinimized();
        }
        silentRefreshToken("worker");
      } else if (localStorage.getItem(ephemKey("worker")) === "1" && sessionStorage.getItem(ephemKey("worker")) !== "1") {
        localStorage.removeItem(ephemKey("worker"));
        if (window.__cgV242WorkerBridge && window.__cgV242WorkerBridge.isUnlocked()) window.__cgV242WorkerBridge.lock();
      }
      if (localStorage.getItem(autoKeepKey("supervisor")) === "1") {
        if (window.__cgV242SupBridge && !window.__cgV242SupBridge.isUnlocked()) {
          window.__cgV242SupBridge.activate(false);
        }
        silentRefreshToken("supervisor");
      } else if (localStorage.getItem(ephemKey("supervisor")) === "1" && sessionStorage.getItem(ephemKey("supervisor")) !== "1") {
        localStorage.removeItem(ephemKey("supervisor"));
        if (window.__cgV242SupBridge && window.__cgV242SupBridge.isUnlocked()) window.__cgV242SupBridge.logout();
      }
    } catch (_) {}
    forceUnlockPage();
    syncHeaderSessionDock(true);
    syncMiniOrbNow();
  }

  function applyOfflineTestLogin(role, ov, closeFn){ return; /* v414: Live-Betrieb nur mit E-Mail & Passwort */
    var isSup = (role === "supervisor");
    var L = T_AUTH[getCurLang()] || T_AUTH.de;
    try {
      var remMail = !!(ov.querySelector("[data-aremail]") && ov.querySelector("[data-aremail]").checked);
      var remAuto = !!(ov.querySelector("[data-arauto]") && ov.querySelector("[data-arauto]").checked);
      var email = String((ov.querySelector("[data-aemail]") && ov.querySelector("[data-aemail]").value) || "").trim().toLowerCase();
      localStorage.setItem(remMailPref(role), remMail ? "1" : "0");
      localStorage.setItem(remAutoPref(role), remAuto ? "1" : "0");
      if (remMail && email) localStorage.setItem(remEmailKey(role), email);
      if (remAuto) {
        localStorage.setItem(autoKeepKey(role), "1");
        localStorage.removeItem(ephemKey(role));
        sessionStorage.removeItem(ephemKey(role));
      } else {
        localStorage.removeItem(autoKeepKey(role));
        localStorage.setItem(ephemKey(role), "1");
        sessionStorage.setItem(ephemKey(role), "1");
      }
    } catch (_) {}
    if (ov.querySelector("[data-apass]")) ov.querySelector("[data-apass]").value = "";
    closeFn();
    forceUnlockPage();
    if (isSup) {
      try {
        if (window.__cgV242SupBridge) {
          window.__cgV242SupBridge.closeAll();
          /* Seite bleibt sofort frei bedienbar; Klick auf "Admin" im Header oeffnet die Zentrale */
          window.__cgV242SupBridge.activate(false);
        }
      } catch (_) {}
      notifyToast(L.sReady);
    } else {
      try {
        if (window.__cgV242WorkerBridge) window.__cgV242WorkerBridge.unlockMinimized();
      } catch (_) {}
      notifyToast(L.wReady);
    }
    forceUnlockPage();
    syncHeaderSessionDock(true);
    syncMiniOrbNow();
    setTimeout(function(){ forceUnlockPage(); syncMiniOrbNow(); }, 140);
  }

  function ensureAuthModal(role){
    var isSup = (role === "supervisor");
    var ovId = isSup ? "cgV242SupModal" : "cgV242WorkerModal";
    var ov = document.getElementById(ovId);
    if (ov) return ov;
    ov = document.createElement("div");
    ov.id = ovId;
    ov.className = "cg-auth-ov";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-hidden", "true");
    var badgeInner = isSup
      ? ADMIN_3D_SVG
      : "<img class=\"cg-auth-logo-img\" src=\"./assets/logo.png?v=427\" alt=\"Clean&Go\">";
    ov.innerHTML =
      "<div class=\"cg-auth-card " + (isSup ? "is-sup" : "is-worker") + "\">" +
        "<div class=\"cg-auth-head\">" +
          "<div class=\"cg-auth-id\">" +
            "<span class=\"cg-auth-badge\">" + badgeInner + "</span>" +
            "<div><h2 class=\"cg-auth-h\" data-ah></h2><div class=\"cg-auth-sub\" data-asub></div></div>" +
          "</div>" +
          "<button type=\"button\" class=\"cg-close\" data-aclose aria-label=\"Schlie\u00DFen\">\u00D7</button>" +
        "</div>" +
        "<form class=\"cg-auth-form\" data-aform autocomplete=\"on\" method=\"post\" action=\"javascript:void(0)\">" +
          "<div class=\"cg-auth-msg\" data-amsg></div>" +
          "<div class=\"cg-auth-field\"><label data-albl-e></label><div class=\"cg-auth-inpwrap\"><input class=\"cg-auth-inp\" name=\"username\" type=\"email\" data-aemail autocomplete=\"username\" required></div></div>" +
          "<div class=\"cg-auth-field\"><label data-albl-p></label><div class=\"cg-auth-inpwrap\"><input class=\"cg-auth-inp has-eye\" name=\"password\" type=\"password\" data-apass autocomplete=\"current-password\" required placeholder=\"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\"><button type=\"button\" class=\"cg-auth-eye\" data-aeye aria-label=\"Passwort anzeigen\">\uD83D\uDC41\uFE0F</button></div></div>" +
          "<div class=\"cg-auth-opts\">" +
            "<label class=\"cg-auth-rem\"><input type=\"checkbox\" data-aremail checked><span class=\"cg-auth-chk\" aria-hidden=\"true\"></span><span data-aremaillbl></span></label>" +
            "<label class=\"cg-auth-rem\"><input type=\"checkbox\" data-arauto checked><span class=\"cg-auth-chk\" aria-hidden=\"true\"></span><span data-arautolbl></span></label>" +
          "</div>" +
          "<button type=\"submit\" class=\"cg-auth-btn\" data-asubbtn></button>" +
          "<button type=\"button\" class=\"cg-auth-localbtn\" data-aoffline></button>" +
        "</form>" +
      "</div>";
    document.body.appendChild(ov);

    var closeFn = function(){ ov.classList.remove("is-open"); ov.setAttribute("aria-hidden", "true"); };
    ov.addEventListener("click", function(e){ if (e.target === ov) { closeFn(); forceUnlockPage(); } });
    ov.querySelector("[data-aclose]").addEventListener("click", function(){ closeFn(); forceUnlockPage(); });
    var passInp = ov.querySelector("[data-apass]");
    ov.querySelector("[data-aeye]").addEventListener("click", function(){
      passInp.type = (passInp.type === "password") ? "text" : "password";
    });
    var offBtn = ov.querySelector("[data-aoffline]");
    offBtn.addEventListener("click", function(e){
      e.preventDefault();
      e.stopPropagation();
      if (!isLocalHost()) return;
      applyOfflineTestLogin(role, ov, closeFn);
    });

    ov.querySelector("[data-aform]").addEventListener("submit", async function(e){
      e.preventDefault();
      var L = T_AUTH[getCurLang()] || T_AUTH.de;
      var msgEl = ov.querySelector("[data-amsg]");
      var btn   = ov.querySelector("[data-asubbtn]");
      var email = String(ov.querySelector("[data-aemail]").value || "").trim().toLowerCase();
      var pass  = String(passInp.value || "");
      var remMail = !!ov.querySelector("[data-aremail]").checked;
      var remAuto = !!ov.querySelector("[data-arauto]").checked;
      msgEl.className = "cg-auth-msg"; msgEl.textContent = "";
      if (!email || !pass) return;
      btn.disabled = true;
      var prevTxt = btn.textContent;
      btn.textContent = L.busy;
      try {
        var cfg = getFbCfg();
        var auth = await firebaseSignIn(email, pass);
        var loggedEmail = String(auth.email || email).trim().toLowerCase();
        var emailHash = sha256Hex(ROLE_SALT + loggedEmail);
        var isSupMail = cfg.supervisorHashes.indexOf(emailHash) >= 0;
        var isWrkMail = cfg.workerHashes.length === 0 ? !isSupMail : (cfg.workerHashes.indexOf(emailHash) >= 0 || isSupMail);
        if (isSup && !isSupMail) {
          msgEl.className = "cg-auth-msg is-err";
          msgEl.textContent = L.errRoleSup;
          return;
        }
        if (!isSup && !isWrkMail) {
          msgEl.className = "cg-auth-msg is-err";
          msgEl.textContent = L.errRoleWrk;
          return;
        }
        try {
          localStorage.setItem(remMailPref(role), remMail ? "1" : "0");
          localStorage.setItem(remAutoPref(role), remAuto ? "1" : "0");
          if (remMail) localStorage.setItem(remEmailKey(role), loggedEmail);
          else localStorage.removeItem(remEmailKey(role));
          if (remAuto) {
            localStorage.setItem(autoKeepKey(role), "1");
            if (auth.refreshToken) localStorage.setItem(refTokKey(role), auth.refreshToken);
            localStorage.removeItem(ephemKey(role));
            sessionStorage.removeItem(ephemKey(role));
          } else {
            localStorage.removeItem(autoKeepKey(role));
            localStorage.removeItem(refTokKey(role));
            localStorage.setItem(ephemKey(role), "1");
            sessionStorage.setItem(ephemKey(role), "1");
          }
        } catch (_) {}
        if ((remMail || remAuto) && navigator.credentials && window.PasswordCredential) {
          try {
            var cred = new PasswordCredential({ id: loggedEmail, password: pass, name: isSup ? "Clean&Go Admin" : "Clean&Go Mitarbeiter" });
            navigator.credentials.store(cred).catch(function(){});
          } catch (_) {}
        }
        passInp.value = "";
        closeFn();
        forceUnlockPage();
        if (isSup) {
          try { sessionStorage.setItem(SUP_TOK_KEY, auth.idToken || ""); try{if(window.__cgV336AdoptStaffAuth)window.__cgV336AdoptStaffAuth({idToken:auth.idToken||"",refreshToken:auth.refreshToken||"",email:auth.email||"",uid:auth.localId||"",expiresIn:auth.expiresIn||3500,remember:true});}catch(_){} } catch (_) {}
          var tokField = document.getElementById("supFbAuthToken");
          if (tokField && auth.idToken) tokField.value = auth.idToken;
          if (window.__cgV242SupBridge) {
            window.__cgV242SupBridge.closeAll();
            window.__cgV242SupBridge.activate(true);
            notifyToast(L.sReady);
          }
        } else {
          try { sessionStorage.setItem(WRK_TOK_KEY, auth.idToken || ""); try{if(window.__cgV336AdoptStaffAuth)window.__cgV336AdoptStaffAuth({idToken:auth.idToken||"",refreshToken:auth.refreshToken||"",email:auth.email||"",uid:auth.localId||"",expiresIn:auth.expiresIn||3500,remember:true});}catch(_){} } catch (_) {}
          if (window.__cgV242WorkerBridge) window.__cgV242WorkerBridge.unlockMinimized();
          notifyToast(L.wReady);
        }
        syncHeaderSessionDock(true);
        syncMiniOrbNow();
      } catch (err) {
        var code = err && err.message ? String(err.message) : "NET";
        msgEl.className = (code === "NO_CONFIG") ? "cg-auth-msg is-warn" : "cg-auth-msg is-err";
        msgEl.textContent = mapAuthError(code, L);
        if (isLocalHost() && offBtn) { offBtn.textContent = L.offlineBtn; offBtn.style.display = "inline-flex"; }
      } finally {
        btn.disabled = false;
        btn.textContent = prevTxt;
      }
    });
    return ov;
  }

  function openAuthModal(role){
    var isSup = (role === "supervisor");
    if (isSup && window.__cgV242SupBridge && window.__cgV242SupBridge.isUnlocked()) {
      window.__cgV242SupBridge.openDashboard();
      return;
    }
    if (!isSup && window.__cgV242WorkerBridge && window.__cgV242WorkerBridge.isUnlocked()) {
      window.__cgV242WorkerBridge.open();
      return;
    }
    var ov = ensureAuthModal(role);
    var L = T_AUTH[getCurLang()] || T_AUTH.de;
    var cfg = getFbCfg();
    ov.querySelector("[data-ah]").textContent = isSup ? L.sTitle : L.wTitle;
    ov.querySelector("[data-asub]").textContent = isSup ? L.sSub : L.wSub;
    ov.querySelector("[data-albl-e]").textContent = L.email;
    ov.querySelector("[data-albl-p]").textContent = L.pass;
    ov.querySelector("[data-aremaillbl]").textContent = L.remMail;
    ov.querySelector("[data-arautolbl]").textContent  = L.remAuto;
    ov.querySelector("[data-asubbtn]").textContent = isSup ? L.sBtn : L.wBtn;
    var emailInp = ov.querySelector("[data-aemail]");
    var mailChk  = ov.querySelector("[data-aremail]");
    var autoChk  = ov.querySelector("[data-arauto]");
    emailInp.placeholder = L.emailPh;
    try {
      mailChk.checked = (localStorage.getItem(remMailPref(role)) !== "0");
      autoChk.checked = (localStorage.getItem(remAutoPref(role)) !== "0");
      var savedMail = localStorage.getItem(remEmailKey(role)) || "";
      if (mailChk.checked && savedMail) emailInp.value = savedMail;
      else if (!mailChk.checked) emailInp.value = "";
    } catch (_) {}
    var msgEl = ov.querySelector("[data-amsg]");
    var offBtn = ov.querySelector("[data-aoffline]");
    if (!cfg.apiKey) {
      msgEl.className = "cg-auth-msg is-warn";
      msgEl.textContent = L.needCfg;
    } else {
      msgEl.className = "cg-auth-msg"; msgEl.textContent = "";
    }
    if (offBtn) {
      offBtn.textContent = L.offlineBtn;
      offBtn.style.display = isLocalHost() ? "inline-flex" : "none";
    }
    ov.querySelector("[data-apass]").value = "";
    ov.setAttribute("aria-hidden", "false");
    ov.classList.add("is-open");
    setTimeout(function(){
      if (emailInp.value) ov.querySelector("[data-apass]").focus();
      else emailInp.focus();
    }, 90);
  }
  window.__cgV242OpenSupervisorLogin = function(){ openAuthModal("supervisor"); };
  window.__cgV242OpenWorkerLogin     = function(){ openAuthModal("worker"); };

  function wireWorkerLongPress(){
    var trig = document.getElementById("cgSecretTrigger");
    if (!trig || trig.dataset.v252Lp === "1") return;
    trig.dataset.v252Lp = "1";
    var lpTimer = null;
    var startLp = function(){
      clearTimeout(lpTimer);
      lpTimer = setTimeout(function(){ lpTimer = null; openAuthModal("worker"); }, 3000);
    };
    var cancelLp = function(){ if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; } };
    trig.addEventListener("pointerdown", startLp, { passive: true });
    trig.addEventListener("pointerup", cancelLp, { passive: true });
    trig.addEventListener("pointerleave", cancelLp, { passive: true });
    trig.addEventListener("pointercancel", cancelLp, { passive: true });
    trig.addEventListener("contextmenu", function(e){ if (lpTimer) e.preventDefault(); });
  }

  window.addEventListener("keydown", function(e){
    if (e.key === "Escape") {
      forceUnlockPage();
      return;
    }
    var code = String(e.code || "");
    var k = String(e.key || "").toLowerCase();
    var hasAltGr = (typeof e.getModifierState === "function") && e.getModifierState("AltGraph");
    var ctrlAlt = (e.ctrlKey && e.altKey) || hasAltGr;
    if (ctrlAlt && e.shiftKey && (code === "KeyS" || k === "s")) {
      e.preventDefault(); e.stopPropagation();
      openAuthModal("supervisor");
    } else if (ctrlAlt && (code === "KeyM" || k === "m" || k === "\u00B5" || k === "\u03BC")) {
      e.preventDefault(); e.stopPropagation();
      openAuthModal("worker");
    }
  }, true);

  function checkBookmarkParams(){
    try {
      var sp = new URLSearchParams(location.search);
      var hit = sp.get("cg-sup") === "1" ? "supervisor" : (sp.get("cg-team") === "1" ? "worker" : "");
      if (hit) {
        sp.delete("cg-sup"); sp.delete("cg-team");
        var cleanUrl = location.pathname + (sp.toString() ? ("?" + sp.toString()) : "") + location.hash;
        history.replaceState(null, "", cleanUrl);
        runAfterSplash(function(){ openAuthModal(hit); });
      }
    } catch (_) {}
  }

  function wireLogoutAndSync(){
    ["cgLogoutSupBtn", "supModalLogoutBtn"].forEach(function(id){
      var b = document.getElementById(id);
      if (b && b.dataset.v252Cln !== "1") {
        b.dataset.v252Cln = "1";
        b.addEventListener("click", function(){
          try {
            sessionStorage.removeItem(SUP_TOK_KEY);
            localStorage.removeItem(autoKeepKey("supervisor"));
            localStorage.removeItem(refTokKey("supervisor"));
          } catch (_) {}
          setTimeout(function(){ syncHeaderSessionDock(true); }, 60);
        });
      }
    });
    window.addEventListener("scroll", updateScrollTransparency, { passive: true });
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){ syncHeaderSessionDock(false); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    setInterval(function(){ syncHeaderSessionDock(false); }, 3500);
  }

  function bootV252(){
    wireWorkerLongPress();
    wireLogoutAndSync();
    checkBookmarkParams();
    runAfterSplash(restoreOrCleanupSessions);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV252);
  else bootV252();
})();
;
(function(){
  "use strict";

  var ORB_POS_KEY  = "cg_v250_orb_pos";
  var ORB_MODE_KEY = "cg_v250_orb_mini";
  var isMobView    = function(){ return (window.innerWidth || 1024) <= 820; };

  var miniModeRam      = null;
  var sharedPosRam     = null;
  var dockAnchorAtOpen = null;
  var dockPositioned   = false;
  var selfMutating     = false;
  var syncRaf          = 0;
  var isLoggingOut     = false;
  var wasCalcOpen      = false;
  var lastDragTs       = 0;
  var lastToggleTs     = 0;

  function getWantMini(){
    if (miniModeRam !== null) return miniModeRam;
    try {
      var v = localStorage.getItem(ORB_MODE_KEY);
      if (v === "1") { miniModeRam = true; return true; }
      if (v === "0") { miniModeRam = false; return false; }
    } catch (_) {}
    miniModeRam = isMobView();
    return miniModeRam;
  }
  function setWantMini(flag){
    miniModeRam = !!flag;
    try { localStorage.setItem(ORB_MODE_KEY, miniModeRam ? "1" : "0"); } catch (_) {}
  }

  function loadSharedPos(){
    if (sharedPosRam && typeof sharedPosRam.x === "number" && typeof sharedPosRam.y === "number") {
      return { x: sharedPosRam.x, y: sharedPosRam.y };
    }
    try {
      var raw = localStorage.getItem(ORB_POS_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p.x === "number" && typeof p.y === "number") {
          sharedPosRam = { x: Math.round(p.x), y: Math.round(p.y) };
          return { x: sharedPosRam.x, y: sharedPosRam.y };
        }
      }
    } catch (_) {}
    return { x: 12, y: Math.max(64, (window.innerHeight || 640) - 134) };
  }
  function saveSharedPos(x, y){
    var p = { x: Math.round(x), y: Math.round(y) };
    sharedPosRam = p;
    try { localStorage.setItem(ORB_POS_KEY, JSON.stringify(p)); } catch (_) {}
    return p;
  }

  function isWorkerUnlocked(){
    return !!(window.__cgV242WorkerBridge && window.__cgV242WorkerBridge.isUnlocked());
  }
  function isCalcModalOpen(){
    var wm = document.getElementById("cgWorkerProModal");
    return !!(wm && wm.classList.contains("is-open"));
  }
  function isDockUsable(dock){
    if (!dock || !isWorkerUnlocked() || isCalcModalOpen()) return false;
    if (dock.style.display === "none") return false;
    return dock.children.length > 0;
  }

  function findLionElInDock(dock){
    if (!dock) return null;
    return dock.querySelector("#cgFlowLogoOpen, .cg-flow-logo");
  }

  /* Exakter Treffer-Check NUR fuer den Loewen-Kreis (laesst Kunde, Symbol, Service & ⤢ 100% unangetastet!) */
  function isTargetOnLion(e, dock){
    var lionEl = findLionElInDock(dock);
    if (!lionEl) return false;
    if (e.target === lionEl || lionEl.contains(e.target)) return true;
    var otherCtrl = e.target && e.target.closest("#cgFlowSelectBtn, #cgFlowMaxBtn, #cgFlowSymBtn, .cg-flow-svc-btn, .cg-flow-stack, .cg-sym-popover, .cg-svc-popover, button, a, select, input");
    if (otherCtrl && otherCtrl !== lionEl) return false;
    var r = lionEl.getBoundingClientRect();
    if (!r || r.width === 0 || r.height === 0) return false;
    var cx = e.clientX, cy = e.clientY;
    if (typeof cx !== "number" || typeof cy !== "number") return false;
    return (cx >= r.left - 7 && cx <= r.right + 4 && cy >= r.top - 6 && cy <= r.bottom + 6);
  }

  /* Exakte Kunden-Nummer & Farbe direkt aus Worker-Bridge (mit DOM-Fallback) */
  function readActiveCustomerInfo(dock){
    var num = 1, color = "";
    try {
      if (window.__cgV242WorkerBridge && typeof window.__cgV242WorkerBridge.getActiveMeta === "function") {
        var m = window.__cgV242WorkerBridge.getActiveMeta();
        if (m && m.num > 0) num = m.num;
        if (m && m.color) color = m.color;
      }
    } catch (_) {}
    if (!color && dock) {
      var dot = dock.querySelector(".cg-flow-dot");
      if (dot) color = (dot.style && dot.style.background) || window.getComputedStyle(dot).backgroundColor || "";
    }
    return { label: "#" + num, color: color || "#d61f2c" };
  }

  function applyCustomerBadgeToOrb(dock){
    var cnt = document.getElementById("cgV250OrbCnt");
    if (!cnt) return;
    var info = readActiveCustomerInfo(dock);
    var key = info.label + "|" + info.color;
    if (cnt.dataset.v257Key === key) return;
    cnt.dataset.v257Key = key;
    cnt.textContent = info.label;
    cnt.style.setProperty("background", info.color, "important");
    var txtCol = "#ffffff";
    try {
      var rgb = window.getComputedStyle(cnt).backgroundColor || "";
      var m = rgb.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
      if (m) {
        var lum = (0.299 * (+m[1]) + 0.587 * (+m[2]) + 0.114 * (+m[3])) / 255;
        if (lum > 0.62) txtCol = "#0f172a";
      }
    } catch (_) {}
    cnt.style.setProperty("color", txtCol, "important");
  }

  function clampOrbPos(orb, x, y){
    var w = orb.offsetWidth || 44;
    var h = orb.offsetHeight || 44;
    var minX = 8, maxX = Math.max(8, (window.innerWidth || 360) - w - 8);
    var minY = 58, maxY = Math.max(58, (window.innerHeight || 640) - h - 10);
    var cx = Math.min(maxX, Math.max(minX, Math.round(x)));
    var cy = Math.min(maxY, Math.max(minY, Math.round(y)));
    orb.style.left = cx + "px";
    orb.style.top = cy + "px";
    orb.style.right = "auto";
    orb.style.bottom = "auto";
    return { x: cx, y: cy };
  }

  function syncOrbPosFromDockDrag(dock){
    if (!dock || !dockAnchorAtOpen) return loadSharedPos();
    var r = dock.getBoundingClientRect();
    if (!r || r.width === 0 || r.height === 0) return loadSharedPos();
    var dx = Math.round(r.left - dockAnchorAtOpen.left);
    var dy = Math.round(r.top - dockAnchorAtOpen.top);
    if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return loadSharedPos();
    var cur = loadSharedPos();
    var minX = 8, maxX = Math.max(8, (window.innerWidth || 360) - 52);
    var minY = 58, maxY = Math.max(58, (window.innerHeight || 640) - 54);
    var nx = Math.min(maxX, Math.max(minX, cur.x + dx));
    var ny = Math.min(maxY, Math.max(minY, cur.y + dy));
    dockAnchorAtOpen = { left: Math.round(r.left), top: Math.round(r.top) };
    return saveSharedPos(nx, ny);
  }

  /* NATIVES V212-POSITIONIEREN (.is-free-pos + --cg-dock-x / --cg-dock-y) -> 0 SPRUNG BEIM 1. KLICK! */
  function positionDockAtSharedPos(dock, pos){
    if (!dock) return;
    var p = pos || loadSharedPos();
    /* Alte konkurrierende Inline-Overrides sauber entfernen */
    dock.classList.remove("cg-v254-pos");
    dock.style.removeProperty("left");
    dock.style.removeProperty("top");
    dock.style.removeProperty("right");
    dock.style.removeProperty("bottom");
    dock.style.removeProperty("transform");

    var vw = window.innerWidth || 360;
    var vh = window.innerHeight || 640;
    var dr = dock.getBoundingClientRect();
    var dockW = Math.max(186, Math.round(dr.width || dock.offsetWidth || 240));
    var dockH = Math.max(48, Math.round(dr.height || dock.offsetHeight || 72));

    var offX = 16, offY = 6;
    var lionEl = findLionElInDock(dock);
    if (lionEl && dr && dr.width > 0) {
      var lr = lionEl.getBoundingClientRect();
      if (lr && lr.width > 0) {
        offX = Math.max(0, Math.min(60, Math.round(lr.left - dr.left)));
        offY = Math.max(0, Math.min(36, Math.round(lr.top - dr.top)));
      }
    }

    var minX = 8, maxX = Math.max(8, vw - dockW - 8);
    var minY = 56, maxY = Math.max(56, vh - dockH - 8);
    var tx = Math.min(maxX, Math.max(minX, Math.round(p.x - offX)));
    var ty = Math.min(maxY, Math.max(minY, Math.round(p.y - offY)));

    dock.classList.add("is-free-pos");
    dock.style.setProperty("--cg-dock-x", tx + "px");
    dock.style.setProperty("--cg-dock-y", ty + "px");
    dock.classList.toggle("is-drop-down", ty < vh * 0.45);
    dock.classList.toggle("is-align-right", (tx + dockW * 0.5) > vw * 0.5);

    dockAnchorAtOpen = { left: tx, top: ty };
    dockPositioned = true;
  }

  /* STUFE 1 -> STUFE 2: 1. Tipp auf runden Loewen oeffnet sofort den PIN an gleicher Stelle */
  function expandOrbToPin(){
    var now = Date.now();
    if (now - lastToggleTs < 220) return;
    lastToggleTs = now;

    var orb = document.getElementById("cgV250MiniPinOrb");
    var pos = loadSharedPos();
    if (orb && orb.classList.contains("is-show")) {
      var or = orb.getBoundingClientRect();
      if (or && or.width > 0) pos = saveSharedPos(or.left, or.top);
    }

    setWantMini(false);
    dockPositioned = false;
    var dock = document.getElementById("cgWpMultiDock");
    if ((!dock || dock.children.length === 0 || dock.style.display === "none") && isWorkerUnlocked()) {
      try { if (window.__cgV242WorkerBridge) window.__cgV242WorkerBridge.unlockMinimized(); } catch (_) {}
      dock = document.getElementById("cgWpMultiDock");
    }
    selfMutating = true;
    try {
      if (orb) orb.classList.remove("is-show");
      if (dock) {
        dock.classList.remove("cg-v250-hidden-by-mini");
        if (dock.style.display === "none") dock.style.removeProperty("display");
        wireDockControls(dock);
        positionDockAtSharedPos(dock, pos);
        requestAnimationFrame(function(){
          if (dock && !dock.classList.contains("cg-v250-hidden-by-mini")) positionDockAtSharedPos(dock, pos);
        });
      }
    } finally {
      setTimeout(function(){ selfMutating = false; }, 25);
    }
  }

  /* STUFE 2 -> STUFE 1: 1. Tipp auf Loewen im PIN minimiert sofort an gemerkte Loewen-Position */
  function minimizePinToOrb(){
    var now = Date.now();
    if (now - lastToggleTs < 220) return;
    lastToggleTs = now;

    var dock = document.getElementById("cgWpMultiDock");
    var pos = loadSharedPos();
    if (dock && !dock.classList.contains("cg-v250-hidden-by-mini")) {
      pos = syncOrbPosFromDockDrag(dock);
    }

    setWantMini(true);
    dockPositioned = false;
    var orb = ensureMiniOrb();
    selfMutating = true;
    try {
      applyCustomerBadgeToOrb(dock);
      if (dock) {
        dock.classList.remove("is-stack-open", "is-sym-open", "is-svc-open");
        dock.classList.add("cg-v250-hidden-by-mini");
      }
      orb.classList.add("is-show");
      var clamped = clampOrbPos(orb, pos.x, pos.y);
      saveSharedPos(clamped.x, clamped.y);
    } finally {
      setTimeout(function(){ selfMutating = false; }, 25);
    }
  }

  function ensureMiniOrb(){
    var orb = document.getElementById("cgV250MiniPinOrb");
    if (orb) return orb;
    orb = document.createElement("div");
    orb.id = "cgV250MiniPinOrb";
    orb.setAttribute("role", "button");
    orb.setAttribute("tabindex", "0");
    orb.setAttribute("title", "Tippen: PIN \u00F6ffnen \u00B7 Ziehen: verschieben");
    orb.setAttribute("aria-label", "PIN-Symbol \u00F6ffnen");
    orb.innerHTML =
      "<img src=\"./assets/logo.png?v=427\" alt=\"PIN\" draggable=\"false\">" +
      "<span class=\"cg-v250-orb-dot\" aria-hidden=\"true\"></span>" +
      "<span class=\"cg-v250-orb-cnt\" id=\"cgV250OrbCnt\">#1</span>" +
      "<span class=\"cg-v250-orb-grip\" aria-hidden=\"true\"></span>";
    document.body.appendChild(orb);
    var initPos = loadSharedPos();
    clampOrbPos(orb, initPos.x, initPos.y);

    var dragging = false, moved = false, ptrId = null;
    var startX = 0, startY = 0, origX = 0, origY = 0;

    orb.addEventListener("pointerdown", function(e){
      if (e.button && e.button !== 0) return;
      dragging = true; moved = false; ptrId = e.pointerId;
      startX = e.clientX; startY = e.clientY;
      var r = orb.getBoundingClientRect();
      origX = r.left; origY = r.top;
      try { orb.setPointerCapture(ptrId); } catch (_) {}
    });
    orb.addEventListener("pointermove", function(e){
      if (!dragging || e.pointerId !== ptrId) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 12) {
        moved = true;
        orb.classList.add("is-dragging");
      }
      if (moved) {
        e.preventDefault();
        clampOrbPos(orb, origX + dx, origY + dy);
      }
    });
    var finishDrag = function(e){
      if (!dragging) return;
      if (e && e.pointerId != null && ptrId != null && e.pointerId !== ptrId) return;
      dragging = false;
      orb.classList.remove("is-dragging");
      try { if (ptrId != null) orb.releasePointerCapture(ptrId); } catch (_) {}
      ptrId = null;
      if (moved) {
        lastDragTs = Date.now();
        var r = orb.getBoundingClientRect();
        var pos = clampOrbPos(orb, r.left, r.top);
        saveSharedPos(pos.x, pos.y);
      } else {
        expandOrbToPin();
      }
    };
    orb.addEventListener("pointerup", finishDrag);
    orb.addEventListener("pointercancel", function(){ dragging = false; ptrId = null; orb.classList.remove("is-dragging"); });
    orb.addEventListener("click", function(e){
      e.preventDefault();
      e.stopPropagation();
      if (Date.now() - lastDragTs < 260) return;
      expandOrbToPin();
    });
    orb.addEventListener("keydown", function(e){
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        expandOrbToPin();
      }
    });
    return orb;
  }

  function wireDockControls(dock){
    if (!dock) return;
    var oldBtns = dock.querySelectorAll(".cg-v250-dock-minbtn");
    for (var i = 0; i < oldBtns.length; i++) oldBtns[i].remove();

    var lionEl = findLionElInDock(dock);
    if (lionEl) lionEl.setAttribute("title", "Tippen: Als L\u00F6wen-Symbol minimieren");

    if (dock.dataset.v257Wired === "1") return;
    dock.dataset.v257Wired = "1";

    var dX = 0, dY = 0, dockMoved = false, downOnLion = false;

    /* CAPTURE pointerdown: Fuer den Loewen sofort den alten Drag-Handler abblocken -> 1.-Klick-Reaktion! */
    dock.addEventListener("pointerdown", function(e){
      dX = e.clientX || 0;
      dY = e.clientY || 0;
      dockMoved = false;
      downOnLion = isTargetOnLion(e, dock);
      if (downOnLion) {
        /* Verhindert, dass v212-Drag beim Antippen des Loewen startet */
        e.stopImmediatePropagation();
      }
    }, true);

    dock.addEventListener("pointermove", function(e){
      if (!dockMoved && Math.hypot((e.clientX || 0) - dX, (e.clientY || 0) - dY) > 10) dockMoved = true;
    }, { passive: true, capture: true });

    dock.addEventListener("pointerup", function(e){
      if (downOnLion) {
        downOnLion = false;
        if (Math.hypot((e.clientX || 0) - dX, (e.clientY || 0) - dY) <= 18) {
          e.preventDefault();
          e.stopImmediatePropagation();
          minimizePinToOrb();
          return;
        }
      }
      if (dockMoved) {
        setTimeout(function(){
          if (dock && !dock.classList.contains("cg-v250-hidden-by-mini")) {
            syncOrbPosFromDockDrag(dock);
          }
        }, 40);
      }
    }, true);

    /* CAPTURE click: Blockt NUR den alten Click-Handler auf #cgFlowLogoOpen – Kunde & ⤢ laufen 100% direkt! */
    dock.addEventListener("click", function(e){
      if (isTargetOnLion(e, dock)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        minimizePinToOrb();
        return;
      }
      /* Vor einem Klick auf #cgFlowMaxBtn (⤢) Position nur lesend synchronisieren */
      if (e.target && e.target.closest("#cgFlowMaxBtn")) {
        if (!dock.classList.contains("cg-v250-hidden-by-mini")) syncOrbPosFromDockDrag(dock);
      }
    }, true);
  }

  function hookWorkerLockOnce(){
    var br = window.__cgV242WorkerBridge;
    if (br && typeof br.lock === "function" && !br._v257Wrapped) {
      var origLock = br.lock;
      br.lock = function(){
        isLoggingOut = true;
        wasCalcOpen = false;
        dockPositioned = false;
        setTimeout(function(){ isLoggingOut = false; }, 650);
        return origLock.apply(this, arguments);
      };
      br._v257Wrapped = true;
    }
  }

  function syncMiniPinOrbNow(){
    syncRaf = 0;
    if (selfMutating) return;
    hookWorkerLockOnce();

    var unlocked = isWorkerUnlocked();
    var calcOpen = isCalcModalOpen();

    /* Rechner geschlossen -> PIN sofort an gemerkter Position ueber .is-free-pos anzeigen */
    if (wasCalcOpen && !calcOpen && unlocked && !isLoggingOut) {
      wasCalcOpen = false;
      setWantMini(false);
      dockPositioned = false;
      selfMutating = true;
      try {
        var d0 = document.getElementById("cgWpMultiDock");
        if (!d0 || d0.children.length === 0 || d0.style.display === "none") {
          if (window.__cgV242WorkerBridge) window.__cgV242WorkerBridge.unlockMinimized();
          d0 = document.getElementById("cgWpMultiDock");
        }
        var o0 = document.getElementById("cgV250MiniPinOrb");
        if (o0) o0.classList.remove("is-show");
        if (d0) {
          d0.classList.remove("cg-v250-hidden-by-mini");
          if (d0.style.display === "none") d0.style.removeProperty("display");
          wireDockControls(d0);
          positionDockAtSharedPos(d0, loadSharedPos());
          applyCustomerBadgeToOrb(d0);
        }
      } finally {
        setTimeout(function(){ selfMutating = false; }, 25);
      }
      return;
    }
    wasCalcOpen = calcOpen;

    selfMutating = true;
    try {
      var dock = document.getElementById("cgWpMultiDock");
      var orb  = document.getElementById("cgV250MiniPinOrb");
      if (!isDockUsable(dock)) {
        dockPositioned = false;
        if (dock && dock.classList.contains("cg-v250-hidden-by-mini")) dock.classList.remove("cg-v250-hidden-by-mini");
        if (orb && orb.classList.contains("is-show")) orb.classList.remove("is-show");
        return;
      }
      wireDockControls(dock);
      if (getWantMini()) {
        dockPositioned = false;
        orb = ensureMiniOrb();
        applyCustomerBadgeToOrb(dock);
        if (!dock.classList.contains("cg-v250-hidden-by-mini")) dock.classList.add("cg-v250-hidden-by-mini");
        var p = loadSharedPos();
        clampOrbPos(orb, p.x, p.y);
        if (!orb.classList.contains("is-show")) orb.classList.add("is-show");
      } else {
        if (dock.classList.contains("cg-v250-hidden-by-mini")) dock.classList.remove("cg-v250-hidden-by-mini");
        if (orb && orb.classList.contains("is-show")) orb.classList.remove("is-show");
        if (!dockPositioned) positionDockAtSharedPos(dock, loadSharedPos());
      }
    } finally {
      setTimeout(function(){ selfMutating = false; }, 0);
    }
  }

  function scheduleMiniSync(){
    if (selfMutating || syncRaf) return;
    syncRaf = window.requestAnimationFrame(syncMiniPinOrbNow);
  }
  window.__cgV250SyncMiniOrb = scheduleMiniSync;

  function bootV257Mini(){
    hookWorkerLockOnce();
    var lastMob = isMobView();
    window.addEventListener("resize", function(){
      var curMob = isMobView();
      if (curMob !== lastMob) {
        lastMob = curMob;
        if (curMob) setWantMini(true);
      }
      var pos = loadSharedPos();
      var orb = document.getElementById("cgV250MiniPinOrb");
      if (orb && orb.classList.contains("is-show")) {
        var cp = clampOrbPos(orb, pos.x, pos.y);
        saveSharedPos(cp.x, cp.y);
      }
      var dock = document.getElementById("cgWpMultiDock");
      if (dock && !dock.classList.contains("cg-v250-hidden-by-mini") && isDockUsable(dock)) {
        positionDockAtSharedPos(dock, pos);
      }
      scheduleMiniSync();
    }, { passive: true });

    if (typeof MutationObserver !== "undefined") {
      var watchTargets = function(){
        hookWorkerLockOnce();
        var d = document.getElementById("cgWpMultiDock");
        if (d && d.dataset.v257Obs !== "1") {
          d.dataset.v257Obs = "1";
          new MutationObserver(function(){ if (!selfMutating) scheduleMiniSync(); }).observe(d, { childList: true });
        }
        var wm = document.getElementById("cgWorkerProModal");
        if (wm && wm.dataset.v257Obs !== "1") {
          wm.dataset.v257Obs = "1";
          new MutationObserver(function(){ if (!selfMutating) scheduleMiniSync(); }).observe(wm, { attributes: true, attributeFilter: ["class"] });
        }
      };
      watchTargets();
      setInterval(watchTargets, 3000);
    }
    setTimeout(scheduleMiniSync, 350);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV257Mini);
  else bootV257Mini();
})();

;/* === MODULE: cleango-ui-mods-bundle.js === */
/* Clean&Go Berlin - JS Bundle: cleango-ui-mods-bundle.js (v363) | 9 Module */

/* === MODULE: cleango-v262-ui.js === */
/* Clean&Go Berlin - UI Fine-Tune Runtime (v262) */
(function(){
  "use strict";
  if (window.__cgV262UiActive) return;
  window.__cgV262UiActive = true;

  function tagBrandLockups(){
    var roots = document.querySelectorAll("header, footer");
    for (var r = 0; r < roots.length; r++) {
      var root = roots[r];
      var imgs = root.querySelectorAll("img");
      for (var i = 0; i < imgs.length; i++) {
        var img = imgs[i];
        if (img.closest("#cgSplash, #cgLogoTipModal, #cgWpMultiDock, #cgWorkerProModal, #cgSupervisorModal")) continue;
        var meta = String(img.getAttribute("src") || "") + " " + String(img.getAttribute("alt") || "");
        if (!/logo|clean|l\u00F6we|lion/i.test(meta)) continue;
        var cur = img.parentElement, wrap = null;
        for (var depth = 0; depth < 4 && cur && cur !== root; depth++) {
          var txt = String(cur.textContent || "").replace(/\s+/g, " ").trim();
          if (/clean/i.test(txt) && /dienstleistungen/i.test(txt) && txt.length < 120) { wrap = cur; break; }
          cur = cur.parentElement;
        }
        if (!wrap) continue;
        wrap.classList.add("cg-v262-brand-wrap");
        if (root.tagName === "FOOTER") wrap.classList.add("cg-v262-footer-brand");
        else wrap.classList.add("cg-v262-header-brand");
        var kids = wrap.children;
        for (var k = 0; k < kids.length; k++) {
          if (kids[k] === img || kids[k].contains(img)) kids[k].classList.add("cg-v262-brand-logo");
          else if (/clean|dienstleistungen/i.test(kids[k].textContent || "")) kids[k].classList.add("cg-v262-brand-txt");
        }
      }
    }
  }

  var animTimer = 0;
  function pulseHeaderGlide(){
    document.documentElement.classList.add("cg-v262-ticker-animating");
    if (animTimer) clearTimeout(animTimer);
    animTimer = setTimeout(function(){ document.documentElement.classList.remove("cg-v262-ticker-animating"); animTimer = 0; }, 560);
  }

  function wireSmoothLiveTicker(){
    var bar = document.querySelector("#cgBerlinHolidayTopBar, #cgLiveBar, #cgHolidayTicker, #cgLiveTicker");
    if (!bar || bar.dataset.v262TickerWired === "1") return;
    bar.dataset.v262TickerWired = "1";
    bar.classList.add("cg-v262-ticker");
    var lastHidden = (window.getComputedStyle(bar).display === "none") || bar.getBoundingClientRect().height < 6;
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){
        var cs = window.getComputedStyle(bar);
        var nowHidden = (cs.display === "none") || bar.getBoundingClientRect().height < 6;
        if (lastHidden && !nowHidden) {
          pulseHeaderGlide();
          bar.classList.remove("cg-v262-ticker-closing", "cg-v262-ticker-opening");
          void bar.offsetWidth;
          bar.classList.add("cg-v262-ticker-opening");
          setTimeout(function(){ bar.classList.remove("cg-v262-ticker-opening"); }, 500);
        } else if (!lastHidden && nowHidden) { pulseHeaderGlide(); }
        lastHidden = nowHidden;
      }).observe(bar, { attributes: true, attributeFilter: ["class", "style"] });
    }
  }

  function tagFloatingTooltips(){
    var nodes = document.querySelectorAll("body > div, body > span");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.id || /^(cgLogoTipModal|cgV250MiniPinOrb|cgWpMultiDock|cgWorkerProModal|cgSupervisorModal|cgSplash)$/i.test(el.id)) continue;
      if (/tooltip|hover-?tip|tip-?bubble|info-?tip/i.test(el.id + " " + el.className) || el.getAttribute("role") === "tooltip") {
        el.classList.add("cg-v262-mini-tip");
      }
    }
  }

  function bootV262(){
    tagBrandLockups(); wireSmoothLiveTicker(); tagFloatingTooltips();
    setTimeout(function(){ tagBrandLockups(); wireSmoothLiveTicker(); tagFloatingTooltips(); }, 700);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV262);
  else bootV262();
})();
;

/* === MODULE: cleango-v263-polish.js === */
/* Clean&Go Berlin - Polish Runtime (v263) */
(function(){
  "use strict";
  if (window.__cgV263PolishActive) return;
  window.__cgV263PolishActive = true;

  /* ===== 1) MOBIL: "Weihnachten"-Button (#cgHolMiniTab) mit #cgFloatingTicker synchronisieren ===== */
  function syncTickerMiniOverlap(){
    var ft = document.getElementById("cgFloatingTicker");
    if (!ft) { document.documentElement.classList.remove("cg-v263-ft-open"); return; }
    var cs = window.getComputedStyle(ft);
    var isOpen = (cs.display !== "none") && (cs.visibility !== "hidden") && !ft.classList.contains("is-minimized");
    document.documentElement.classList.toggle("cg-v263-ft-open", isOpen);
  }

  function wireFloatingTickerSync(){
    var ft = document.getElementById("cgFloatingTicker");
    if (!ft || ft.dataset.v263Obs === "1") return;
    ft.dataset.v263Obs = "1";
    syncTickerMiniOverlap();
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(syncTickerMiniOverlap).observe(ft, { attributes: true, attributeFilter: ["class", "style"] });
    }
    var minBtn = document.getElementById("cgTickerMinBtn");
    if (minBtn) minBtn.addEventListener("click", function(){ setTimeout(syncTickerMiniOverlap, 20); }, { passive: true });
  }

  /* ===== 2) VERTRAG (LOGO / PDF) MODAL KOMPAKT MARKIEREN ===== */
  function enhanceContractModalLayout(){
    var modals = document.querySelectorAll("[id*=\"Pt\" i][id*=\"Doc\" i], [id*=\"Contract\" i], .cg-modal, .modal, [role=\"dialog\"]");
    for (var i = 0; i < modals.length; i++) {
      var m = modals[i];
      var txt = String(m.textContent || "");
      if (!/(Kooperationsvertrag|Kooperation Antik|S\u00f6zle\u015fmesi|Cooperation Contract)/i.test(txt)) continue;
      if (m.dataset.v263Tagged === "1") continue;
      m.dataset.v263Tagged = "1";
      m.classList.add("cg-v263-doc-modal");

      /* Optionen-Leiste (Standard / Antik) fuer 2-Spalten-Mobil-Grid markieren */
      var optBtns = m.querySelectorAll("button");
      for (var b = 0; b < optBtns.length; b++) {
        if (/Standard|Standart/i.test(optBtns[b].textContent || "") && optBtns[b].parentElement && optBtns[b].parentElement.children.length === 2) {
          optBtns[b].parentElement.classList.add("cg-v263-doc-opts");
          break;
        }
      }

      /* Kopfzeile mit Logo + Titel + Meta markieren */
      var imgs = m.querySelectorAll("img");
      for (var k = 0; k < imgs.length; k++) {
        var head = imgs[k].parentElement;
        if (head && head.children.length >= 2) {
          head.classList.add("cg-v263-doc-head");
          var titleEl = head.querySelector("h3, h4, strong, [id*=\"Head\" i]");
          if (titleEl) titleEl.classList.add("cg-v263-doc-title");
          var metaEl = head.querySelector("p, small, [id*=\"Meta\" i]");
          if (metaEl && metaEl !== titleEl) metaEl.classList.add("cg-v263-doc-meta");
        }
      }
    }
  }

  /* ===== 3) NAHTLOSER VOLLBILD-VERTRAGS-VIEWER (0ms NEULADEN / 0 STOTTERN BEIM ZURUECK) ===== */
  var sheetEl = null;
  var pushedHistory = false;
  var isClosing = false;

  function closeContractOverlay(fromPopState){
    if (!sheetEl || isClosing) return;
    isClosing = true;
    var el = sheetEl;
    sheetEl = null;
    el.classList.remove("is-open");
    document.documentElement.classList.remove("cg-v263-contract-open");
    if (pushedHistory && !fromPopState) {
      pushedHistory = false;
      try { window.history.back(); } catch (_) {}
    } else {
      pushedHistory = false;
    }
    setTimeout(function(){
      try { el.remove(); } catch (_) {}
      isClosing = false;
    }, 260);
  }

  function openContractOverlay(url){
    if (!url) return;
    if (sheetEl) { try { sheetEl.remove(); } catch (_) {} sheetEl = null; }
    isClosing = false;

    var wrap = document.createElement("div");
    wrap.id = "cgV263ContractSheet";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "Clean&Go B2B Vertrag");

    var frame = document.createElement("iframe");
    frame.src = url;
    frame.title = "Clean&Go B2B Vertrag";
    wrap.appendChild(frame);
    document.body.appendChild(wrap);
    sheetEl = wrap;
    document.documentElement.classList.add("cg-v263-contract-open");

    try {
      window.history.pushState({ cgV263Contract: true }, "", window.location.href);
      pushedHistory = true;
    } catch (_) { pushedHistory = false; }

    requestAnimationFrame(function(){
      requestAnimationFrame(function(){
        if (sheetEl === wrap) wrap.classList.add("is-open");
      });
    });
  }
  window.__cgV263OpenContract = openContractOverlay;

  window.addEventListener("message", function(e){
    if (e && e.data && e.data.type === "cg-v263-close-contract") {
      closeContractOverlay(false);
    }
  });

  window.addEventListener("popstate", function(){
    if (sheetEl) {
      pushedHistory = false;
      closeContractOverlay(true);
    }
  });

  /* Links & window.open() auf unsere beiden B2B-Vertrags-HTMLs abfangen -> sanftes Overlay statt Seiten-Reload */
  var CONTRACT_URL_RX = /assets\/partner\/CleanGo_(?:Kooperationsvertrag_20Prozent|Gegenseitige_Kooperation_Antik_Perser)\.html/i;
  document.addEventListener("click", function(e){
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var href = String(a.getAttribute("href") || "");
    if (CONTRACT_URL_RX.test(href)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      openContractOverlay(href);
    }
  }, true);

  var origWinOpen = window.open;
  if (typeof origWinOpen === "function") {
    window.open = function(url){
      if (typeof url === "string" && CONTRACT_URL_RX.test(url)) {
        openContractOverlay(url);
        return null;
      }
      return origWinOpen.apply(window, arguments);
    };
  }

  function bootV263(){
    wireFloatingTickerSync();
    enhanceContractModalLayout();
    setTimeout(function(){ wireFloatingTickerSync(); enhanceContractModalLayout(); }, 600);
    setTimeout(function(){ wireFloatingTickerSync(); enhanceContractModalLayout(); }, 1800);
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){
        wireFloatingTickerSync();
        enhanceContractModalLayout();
      }).observe(document.body, { childList: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV263);
  else bootV263();
})();
/* v264: B2B 3-Tab-Reihe + sauberes Vertrags-Modal-Label absichern */
(function(){
  "use strict";
  if (window.__cgV264TabRow) return;
  window.__cgV264TabRow = true;
  function tagPtRow(){
    var t1 = document.getElementById("cgPtTabExcl");
    var t2 = document.getElementById("cgPtTabFlex");
    var t3 = document.getElementById("cgPtTabAntik");
    if (t1 && t2 && t3 && t1.parentElement) {
      t1.parentElement.classList.add("cg-v264-pt-tabs");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ tagPtRow(); setTimeout(tagPtRow, 500); });
  else { tagPtRow(); setTimeout(tagPtRow, 500); }
})();
;

/* === MODULE: cleango-v271-scroll-lang.js === */
/* Clean&Go Berlin - Upgrade Runtime v282 (Ziehbare Auto-Hide Scrollleiste Mobil & Desktop + Anchor-Lock) */
(function(){
  "use strict";
  if (window.__cgV271Active) return;
  window.__cgV271Active = true;

  var docEl = document.documentElement;
  var nativeScrollTo = window.scrollTo.bind(window);
  var nativeScroll   = window.scroll.bind(window);
  var origScrollIntoView = Element.prototype.scrollIntoView;

  function getScrollY(){
    return window.scrollY || window.pageYOffset || docEl.scrollTop || (document.body ? document.body.scrollTop : 0) || 0;
  }
  function getScrollMetrics(){
    var scrollH = Math.max(docEl.scrollHeight, document.body ? document.body.scrollHeight : 0);
    var viewH   = window.innerHeight || docEl.clientHeight || 800;
    var maxScroll = Math.max(0, scrollH - viewH);
    return { scrollH: scrollH, viewH: viewH, maxScroll: maxScroll };
  }
  function jumpInstant(y){
    var target = Math.max(0, Math.round(y));
    var prevH = docEl.style.scrollBehavior;
    var prevB = document.body ? document.body.style.scrollBehavior : "";
    docEl.style.setProperty("scroll-behavior", "auto", "important");
    if (document.body) document.body.style.setProperty("scroll-behavior", "auto", "important");
    nativeScrollTo(0, target);
    docEl.scrollTop = target;
    if (document.body) document.body.scrollTop = target;
    if (prevH) docEl.style.scrollBehavior = prevH; else docEl.style.removeProperty("scroll-behavior");
    if (document.body) { if (prevB) document.body.style.scrollBehavior = prevB; else document.body.style.removeProperty("scroll-behavior"); }
  }

  /* ================= 1) ZIEHBARE AUTO-HIDE SCROLLLEISTE (MAUS + TOUCH) ================= */
  var rail = null;
  var thumb = null;
  var hideTimer = 0;
  var rafId = 0;
  var hoveringRail = false;
  var dragging = false;
  var dragStartY = 0;
  var dragStartScrollY = 0;
  var currentThumbH = 52;
  var currentTrackH = 600;

  function scheduleHide(delayMs){
    if (hideTimer) clearTimeout(hideTimer);
    if (dragging || hoveringRail) return;
    hideTimer = setTimeout(function(){
      if (!dragging && !hoveringRail && rail) rail.classList.remove("is-visible");
      hideTimer = 0;
    }, delayMs || 1250);
  }

  function updateThumbNow(){
    rafId = 0;
    if (!rail || !thumb) return;
    var m = getScrollMetrics();
    if (m.maxScroll < 24) { rail.classList.remove("is-visible"); return; }
    currentTrackH = Math.max(60, m.viewH - 12);
    currentThumbH = Math.max(48, Math.min(currentTrackH * 0.56, (m.viewH / m.scrollH) * currentTrackH));
    var ratio = Math.max(0, Math.min(1, getScrollY() / m.maxScroll));
    var travel = Math.max(0, currentTrackH - currentThumbH);
    thumb.style.height = Math.round(currentThumbH) + "px";
    thumb.style.transform = "translate3d(0, " + Math.round(ratio * travel) + "px, 0)";
  }

  function showScrollBar(delayMs){
    if (!rail) return;
    if (docEl.classList.contains("cg-v263-contract-open") || (document.body && document.body.classList.contains("splash-lock"))) return;
    var m = getScrollMetrics();
    if (m.maxScroll < 24) return;
    rail.classList.add("is-visible");
    if (!rafId) rafId = window.requestAnimationFrame(updateThumbNow);
    scheduleHide(delayMs || 1250);
  }

  function startRailDrag(clientY, pointerId){
    var m = getScrollMetrics();
    if (m.maxScroll < 24) return;
    dragging = true;
    rail.classList.add("is-dragging", "is-visible");
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = 0; }
    if (typeof pointerId === "number") { try { rail.setPointerCapture(pointerId); } catch (_) {} }
    updateThumbNow();

    /* Klick/Tap auf die Schiene ausserhalb des Daumens springt sofort dorthin */
    var tRect = thumb.getBoundingClientRect();
    if (clientY < tRect.top - 10 || clientY > tRect.bottom + 10) {
      var rRect = rail.getBoundingClientRect();
      var travel = Math.max(1, rRect.height - currentThumbH);
      var targetRatio = Math.max(0, Math.min(1, (clientY - rRect.top - currentThumbH * 0.5) / travel));
      jumpInstant(targetRatio * m.maxScroll);
      updateThumbNow();
    }
    dragStartY = clientY;
    dragStartScrollY = getScrollY();
  }

  function moveRailDrag(clientY){
    if (!dragging) return;
    var m = getScrollMetrics();
    var travel = Math.max(1, currentTrackH - currentThumbH);
    var dy = clientY - dragStartY;
    var nextY = Math.max(0, Math.min(m.maxScroll, dragStartScrollY + (dy / travel) * m.maxScroll));
    jumpInstant(nextY);
    updateThumbNow();
  }

  function endRailDrag(pointerId){
    if (!dragging) return;
    dragging = false;
    if (rail) {
      rail.classList.remove("is-dragging");
      if (typeof pointerId === "number") { try { rail.releasePointerCapture(pointerId); } catch (_) {} }
    }
    scheduleHide(1150);
  }

  function mountScrollRail(){
    if (rail || !document.body) return;
    docEl.classList.add("cg-v271-custom-scroll");
    rail = document.createElement("div");
    rail.id = "cgV271ScrollRail";
    rail.setAttribute("aria-hidden", "true");
    thumb = document.createElement("div");
    thumb.id = "cgV271ScrollThumb";
    rail.appendChild(thumb);
    document.body.appendChild(rail);

    rail.addEventListener("mouseenter", function(){
      hoveringRail = true;
      if (hideTimer) { clearTimeout(hideTimer); hideTimer = 0; }
      showScrollBar(1500);
    });
    rail.addEventListener("mouseleave", function(){
      hoveringRail = false;
      scheduleHide(850);
    });

    /* Pointer-Events (Desktop Maus, Pen UND Touch) */
    rail.addEventListener("pointerdown", function(e){
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      startRailDrag(e.clientY, e.pointerId);
    }, { passive: false });
    window.addEventListener("pointermove", function(e){
      if (dragging) {
        e.preventDefault();
        moveRailDrag(e.clientY);
        return;
      }
      if (e.pointerType === "mouse" && (window.innerWidth - e.clientX) <= 28) {
        showScrollBar(1300);
      }
    }, { passive: false });
    window.addEventListener("pointerup", function(e){ endRailDrag(e.pointerId); });
    window.addEventListener("pointercancel", function(e){ endRailDrag(e.pointerId); });

    /* Zusaetzlicher Touch-Schutz fuer aeltere mobile Browser / iOS Safari */
    rail.addEventListener("touchstart", function(e){
      if (!e.touches || !e.touches[0]) return;
      e.preventDefault();
      if (!dragging) startRailDrag(e.touches[0].clientY);
    }, { passive: false });
    rail.addEventListener("touchmove", function(e){
      if (!dragging || !e.touches || !e.touches[0]) return;
      e.preventDefault();
      moveRailDrag(e.touches[0].clientY);
    }, { passive: false });
    rail.addEventListener("touchend", function(){ endRailDrag(); }, { passive: true });
  }

  window.addEventListener("scroll", function(){ showScrollBar(1250); }, { passive: true });
  window.addEventListener("resize", function(){ if (!rafId) rafId = window.requestAnimationFrame(updateThumbNow); }, { passive: true });

  /* ================= 2) SPRACHWECHSEL OHNE SCROLL-SPRUNG (ANKER-LOCK) ================= */
  var LANG_TRIGGER_SEL = "[data-lang], [data-cg-lang], [data-set-lang], .lang-btn, .lang-opt, .lang-option, #cgLangBtn, #cgLangMenu button, #cgLangMenu a, #cgLangDropdown button, #cgLangDropdown a, [aria-label*=\"Sprache\" i], [aria-label*=\"Language\" i], [aria-label*=\"Dil\" i]";
  var lockActive = false, lockStartTs = 0, lockedY = 0, anchorEl = null, anchorTop = 0, releaseTimer = 0, restoreTimers = [], touchStartY = 0;
  var lastLang = String(docEl.getAttribute("lang") || "").toLowerCase();

  function clearRestoreTimers(){
    for (var i = 0; i < restoreTimers.length; i++) clearTimeout(restoreTimers[i]);
    restoreTimers = [];
    if (releaseTimer) { clearTimeout(releaseTimer); releaseTimer = 0; }
  }
  function isFixedOrSticky(el){
    var cur = el;
    while (cur && cur !== document.body && cur !== docEl) {
      var pos = window.getComputedStyle(cur).position;
      if (pos === "fixed" || pos === "sticky") return true;
      cur = cur.parentElement;
    }
    return false;
  }
  function findVisualAnchor(){
    var vw = window.innerWidth || docEl.clientWidth || 375;
    var vh = window.innerHeight || docEl.clientHeight || 667;
    var hdr = document.querySelector("header, .site-header, #cgSiteHeader");
    var probeY = 110;
    if (hdr) { var hr = hdr.getBoundingClientRect(); if (hr.bottom > 40 && hr.bottom < vh * 0.45) probeY = Math.round(hr.bottom + 28); }
    var hit = document.elementFromPoint(Math.round(vw * 0.5), Math.min(vh - 40, probeY));
    if (!hit) return null;
    var cur = hit, candidate = null;
    while (cur && cur !== document.body && cur !== docEl) {
      if (isFixedOrSticky(cur)) return null;
      var tag = cur.tagName;
      if (tag === "SECTION" || tag === "ARTICLE" || cur.id || cur.classList.contains("card") || cur.classList.contains("ba-card") || cur.classList.contains("cg-zb-card")) {
        candidate = cur;
        if (tag !== "SECTION" && cur.getBoundingClientRect().height < vh * 1.6) break;
      }
      cur = cur.parentElement;
    }
    return candidate;
  }
  function restoreVisualPosition(){
    if (!lockActive) return;
    var curY = getScrollY();
    if (anchorEl && anchorEl.isConnected) {
      var diff = anchorEl.getBoundingClientRect().top - anchorTop;
      if (Math.abs(diff) > 1.5) jumpInstant(curY + diff);
    } else if (Math.abs(curY - lockedY) > 1.5) {
      jumpInstant(lockedY);
    }
  }
  function releaseLock(){ clearRestoreTimers(); lockActive = false; anchorEl = null; }
  function engageLanguageScrollLock(preserve){
    if (!preserve || !lockActive) {
      lockedY = getScrollY();
      anchorEl = findVisualAnchor();
      anchorTop = anchorEl ? anchorEl.getBoundingClientRect().top : 0;
    }
    lockActive = true; lockStartTs = Date.now(); clearRestoreTimers();
    [0, 24, 70, 150, 280, 460].forEach(function(ms){ restoreTimers.push(setTimeout(restoreVisualPosition, ms)); });
    window.requestAnimationFrame(restoreVisualPosition);
    releaseTimer = setTimeout(function(){ restoreVisualPosition(); releaseLock(); }, 640);
  }

  window.scrollTo = function(a, b){
    if (lockActive) { var ty = (typeof a === "object" && a !== null) ? Number(a.top || 0) : Number(b || 0); if (lockedY > 24 && ty <= 20) return; }
    return nativeScrollTo.apply(window, arguments);
  };
  window.scroll = function(a, b){
    if (lockActive) { var ty = (typeof a === "object" && a !== null) ? Number(a.top || 0) : Number(b || 0); if (lockedY > 24 && ty <= 20) return; }
    return nativeScroll.apply(window, arguments);
  };
  if (typeof origScrollIntoView === "function") {
    Element.prototype.scrollIntoView = function(){ if (lockActive) return; return origScrollIntoView.apply(this, arguments); };
  }
  document.addEventListener("pointerdown", function(e){ var t = e.target && e.target.closest ? e.target.closest(LANG_TRIGGER_SEL) : null; if (t) engageLanguageScrollLock(false); }, true);
  document.addEventListener("click", function(e){
    var t = e.target && e.target.closest ? e.target.closest(LANG_TRIGGER_SEL) : null;
    if (!t) return;
    if (t.tagName === "A") { var h = String(t.getAttribute("href") || "").trim(); if (h === "#" || h === "#top" || h === "") e.preventDefault(); }
    engageLanguageScrollLock(true);
  }, true);
  window.addEventListener("wheel", function(){ if (lockActive && Date.now() - lockStartTs > 120) releaseLock(); }, { passive: true });
  window.addEventListener("touchstart", function(e){ if (e.touches && e.touches[0]) touchStartY = e.touches[0].clientY; }, { passive: true });
  window.addEventListener("touchmove", function(e){ if (!lockActive || Date.now() - lockStartTs < 140) return; if (e.touches && e.touches[0] && Math.abs(e.touches[0].clientY - touchStartY) > 12) releaseLock(); }, { passive: true });
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(function(){ var nl = String(docEl.getAttribute("lang") || "").toLowerCase(); if (nl && nl !== lastLang) { lastLang = nl; engageLanguageScrollLock(true); } }).observe(docEl, { attributes: true, attributeFilter: ["lang"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountScrollRail);
  else mountScrollRail();
})();
;

/* === MODULE: cleango-v273-super-edit.js === */
/* Clean&Go Berlin - Supervisor All-Edit Studio Runtime v273 */
(function(){
  "use strict";
  if (window.__cgV273SuperEditActive) return;
  window.__cgV273SuperEditActive = true;

  var KEY_HDR     = "cg_v273_hdr_status";
  var KEY_TARIFFS = "cg_v273_tariff_edits";
  var KEY_UNIV    = "cg_v273_universal_edits";
  var KEY_ZEBRA   = "cg_v267_zebra_cfg";

  var docEl = document.documentElement;
  var supActive = false;
  var allEditOn = false;
  var applyingHeader = false;
  var applyingTariffs = false;
  var applyingUniversal = false;
  var hoverEl = null;
  var hoverBadge = null;

  function toast(msg, isErr){
    if (typeof window.showToast === "function") { try { window.showToast(msg, !!isErr); return; } catch (_) {} }
  }
  function loadJson(key, fallback){
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === "object") ? parsed : fallback;
    } catch (_) { return fallback; }
  }
  function saveJson(key, val){
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (_) { toast("Speicher voll – bitte kleineres Bild w\u00e4hlen.", true); return false; }
  }
  function escHtml(s){
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* Automatische Bildkomprimierung fuer localStorage-Uploads */
  function compressImageFile(file, maxW, cb){
    var reader = new FileReader();
    reader.onload = function(){
      var src = String(reader.result || "");
      if (!src) { cb(""); return; }
      var img = new Image();
      img.onload = function(){
        try {
          var w = img.naturalWidth || img.width || 800;
          var h = img.naturalHeight || img.height || 600;
          var scale = Math.min(1, (maxW || 1100) / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * scale));
          var ch = Math.max(1, Math.round(h * scale));
          var cv = document.createElement("canvas");
          cv.width = cw; cv.height = ch;
          var ctx = cv.getContext("2d");
          ctx.drawImage(img, 0, 0, cw, ch);
          var isPng = /png/i.test(file.type || "");
          cb(cv.toDataURL(isPng ? "image/png" : "image/jpeg", 0.82));
        } catch (_) { cb(src); }
      };
      img.onerror = function(){ cb(src); };
      img.src = src;
    };
    reader.readAsDataURL(file);
  }

  /* ================= 1) ZUVERLAESSIGE SUPERVISOR-ERKENNUNG (FIX FUER position:fixed!) ================= */
  function isVisibleFixed(el){
    if (!el || !el.isConnected) return false;
    var cs = window.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity || "1") === 0) return false;
    var r = el.getBoundingClientRect();
    return (r.width > 4 && r.height > 4);
  }

  function detectSupervisorLoggedIn(){
    try {
      var b = document.body;
      if (b && (b.classList.contains("cg-edit-mode") || b.classList.contains("edit-mode") || b.classList.contains("is-supervisor") || b.classList.contains("supervisor-mode"))) return true;
      if (docEl.classList.contains("cg-edit-mode") || docEl.classList.contains("is-supervisor")) return true;
      var lb = document.getElementById("cgLiveBar");
      if (isVisibleFixed(lb)) return true;
      var sm = document.getElementById("cgSupervisorModal");
      if (sm && (sm.classList.contains("is-open") || sm.classList.contains("open") || isVisibleFixed(sm))) return true;
      if (window.__cgSupLoggedIn === true || window.__cgRole === "supervisor") return true;
    } catch (_) {}
    return false;
  }

  function detectCorePencilActive(){
    try {
      var b = document.body;
      if (b && (b.classList.contains("cg-edit-mode") || b.classList.contains("edit-mode"))) return true;
      var editBtns = document.querySelectorAll("#cgLiveBar button.is-active, #cgLiveBar button[aria-pressed=\"true\"]");
      for (var i = 0; i < editBtns.length; i++) {
        if (/edit|stift|bearbeit|direkt/i.test(editBtns[i].id + " " + editBtns[i].textContent)) return true;
      }
    } catch (_) {}
    return false;
  }

  /* ================= 2) MODAL-BASIS FUER ALLE V273-EDITOREN ================= */
  function openEditorModal(title, bodyHtml, onSave, onReset){
    var m = document.getElementById("cgV273Modal");
    if (!m) {
      m = document.createElement("div");
      m.id = "cgV273Modal";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      document.body.appendChild(m);
    }
    m.innerHTML = "" +
      "<div class=\"cg-v273-box\">" +
        "<div class=\"cg-v273-hd\"><h4>" + escHtml(title) + "</h4><button type=\"button\" class=\"cg-v273-x\" id=\"cgV273Close\">&times;</button></div>" +
        "<div class=\"cg-v273-body\" id=\"cgV273Body\">" + bodyHtml + "</div>" +
        "<div class=\"cg-v273-acts\">" +
          (onReset ? "<button type=\"button\" class=\"cg-v273-btn cg-v273-reset\" id=\"cgV273Reset\">Zur\u00fccksetzen</button>" : "") +
          "<button type=\"button\" class=\"cg-v273-btn cg-v273-cancel\" id=\"cgV273Cancel\">Abbrechen</button>" +
          "<button type=\"button\" class=\"cg-v273-btn cg-v273-save\" id=\"cgV273Save\">Speichern</button>" +
        "</div>" +
      "</div>";

    var closeFn = function(){ m.classList.remove("is-open"); };
    m.onclick = function(e){ if (e.target === m) closeFn(); };
    var btnX = document.getElementById("cgV273Close"); if (btnX) btnX.onclick = closeFn;
    var btnC = document.getElementById("cgV273Cancel"); if (btnC) btnC.onclick = closeFn;
    var btnR = document.getElementById("cgV273Reset");
    if (btnR && onReset) btnR.onclick = function(){ onReset(closeFn); };
    var btnS = document.getElementById("cgV273Save");
    if (btnS && onSave) btnS.onclick = function(){ onSave(closeFn); };

    m.classList.add("is-open");
    return m;
  }

  /* ================= 3) HEADER "GESCHLOSSEN / GEOEFFNET" BUTTON (#cgHdrOpenPill) ================= */
  function applyHeaderStatusOverride(){
    if (applyingHeader) return;
    var pill = document.getElementById("cgHdrOpenPill");
    if (!pill) return;
    var cfg = loadJson(KEY_HDR, null);
    applyingHeader = true;
    try {
      pill.classList.remove("cg-v273-pill-open", "cg-v273-pill-closed", "cg-v273-pill-custom");
      if (!cfg || !cfg.mode || cfg.mode === "auto") {
        delete pill.dataset.v273Manual;
        return;
      }
      pill.dataset.v273Manual = cfg.mode;
      if (cfg.mode === "open")   pill.classList.add("cg-v273-pill-open");
      if (cfg.mode === "closed") pill.classList.add("cg-v273-pill-closed");
      if (cfg.mode === "custom") pill.classList.add("cg-v273-pill-custom");

      var l1 = pill.querySelector("#cgHdrOpenLbl, .hdr-open-lbl, .hdr-open-main, strong, b");
      var l2 = pill.querySelector("#cgHdrOpenSub, .hdr-open-sub, .hdr-open-cd, small, span:last-of-type");
      if (l1 && cfg.line1 && l1.textContent !== cfg.line1) l1.textContent = cfg.line1;
      if (l2 && l2 !== l1 && typeof cfg.line2 === "string" && cfg.line2.length > 0 && l2.textContent !== cfg.line2) {
        l2.textContent = cfg.line2;
      }
      if (!l1) {
        var textSpans = Array.prototype.filter.call(pill.querySelectorAll("span, div"), function(el){
          return !el.classList.contains("cg-v273-pen") && !el.classList.contains("hdr-open-dot") && !el.classList.contains("status-dot") && el.children.length === 0;
        });
        if (textSpans[0] && cfg.line1 && textSpans[0].textContent !== cfg.line1) textSpans[0].textContent = cfg.line1;
        if (textSpans[1] && cfg.line2 && textSpans[1].textContent !== cfg.line2) textSpans[1].textContent = cfg.line2;
      }
    } finally {
      applyingHeader = false;
    }
  }

  function openHeaderStatusEditor(){
    var pill = document.getElementById("cgHdrOpenPill");
    var cfg = loadJson(KEY_HDR, { mode: "auto", line1: "", line2: "" });
    var curL1 = cfg.line1 || "";
    var curL2 = cfg.line2 || "";
    if (!curL1 && pill) {
      var parts = String(pill.innerText || "").replace(/\u270f\ufe0f?/g, "").trim().split(/\r?\n/).map(function(x){ return x.trim(); }).filter(Boolean);
      curL1 = parts[0] || "GESCHLOSSEN";
      curL2 = parts[1] || "";
    }
    var body = "" +
      "<div class=\"cg-v273-fld\"><label>Status-Modus im Header</label><select id=\"cgV273HdrMode\">" +
        "<option value=\"auto\""   + (cfg.mode === "auto"   ? " selected" : "") + ">Automatisch (nach \u00d6ffnungszeiten &amp; Countdown)</option>" +
        "<option value=\"open\""   + (cfg.mode === "open"   ? " selected" : "") + ">Manuell: GE\u00d6FFNET (Gr\u00fcn)</option>" +
        "<option value=\"closed\"" + (cfg.mode === "closed" ? " selected" : "") + ">Manuell: GESCHLOSSEN (Rot)</option>" +
        "<option value=\"custom\"" + (cfg.mode === "custom" ? " selected" : "") + ">Sonderstatus / Hinweis (Gold, z. B. Urlaub)</option>" +
      "</select></div>" +
      "<div class=\"cg-v273-row2\">" +
        "<div class=\"cg-v273-fld\"><label>Zeile 1 (Status-Text)</label><input id=\"cgV273HdrL1\" type=\"text\" value=\"" + escHtml(curL1) + "\" placeholder=\"z. B. GE\u00d6FFNET / GESCHLOSSEN\"></div>" +
        "<div class=\"cg-v273-fld\"><label>Zeile 2 (Untertext / Uhrzeit)</label><input id=\"cgV273HdrL2\" type=\"text\" value=\"" + escHtml(curL2) + "\" placeholder=\"z. B. Heute bis 18:00 Uhr\"></div>" +
      "</div>" +
      "<div class=\"cg-v273-hint\">Im manuellen Modus bleibt dein Text dauerhaft gesch\u00fctzt und wird nicht vom automatischen Countdown \u00fcberschrieben. W\u00e4hle \u201eAutomatisch\u201c f\u00fcr den normalen Live-Betrieb.</div>";

    openEditorModal("\u270f\ufe0f Header-Status bearbeiten (Ge\u00f6ffnet / Geschlossen)", body, function(closeFn){
      var next = {
        mode:  document.getElementById("cgV273HdrMode").value,
        line1: document.getElementById("cgV273HdrL1").value.trim(),
        line2: document.getElementById("cgV273HdrL2").value.trim()
      };
      saveJson(KEY_HDR, next);
      applyHeaderStatusOverride();
      closeFn();
      toast("Header-Status gespeichert!");
    }, function(closeFn){
      try { localStorage.removeItem(KEY_HDR); } catch (_) {}
      applyHeaderStatusOverride();
      closeFn();
      toast("Header-Status wieder auf Automatik gestellt.");
    });
  }

  function wireHeaderStatusPen(){
    var pill = document.getElementById("cgHdrOpenPill");
    if (!pill) return;
    pill.classList.add("cg-v273-pen-host");
    if (!pill.querySelector(".cg-v273-hdr-pen")) {
      var pen = document.createElement("button");
      pen.type = "button";
      pen.className = "cg-v273-pen cg-v273-hdr-pen";
      pen.title = "Header-Status bearbeiten";
      pen.textContent = "\u270f\ufe0f";
      pen.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
        openHeaderStatusEditor();
      }, true);
      pill.appendChild(pen);
    }
    if (pill.dataset.v273Obs !== "1" && typeof MutationObserver !== "undefined") {
      pill.dataset.v273Obs = "1";
      new MutationObserver(function(){
        if (!applyingHeader && pill.dataset.v273Manual) applyHeaderStatusOverride();
      }).observe(pill, { childList: true, subtree: true, characterData: true });
    }
  }

  /* ================= 4) PREISRECHNER MINI-BUTTONS (BASIC / PLUS / EXPRESS 24H) ================= */
  function findTariffButtons(){
    var list = [];
    var seen = new Set();
    var sels = [
      "#cgTariffBar button", "#ccTariffBar button",
      ".tariff-bar button", ".tariff-tabs button", ".tariff-pills button",
      "button[data-tariff]", "button[data-tariff-id]", "button[data-tid]",
      "[id*=\"Tariff\" i] button", "[class*=\"tariff\" i] button"
    ];
    var nodes = document.querySelectorAll(sels.join(","));
    for (var i = 0; i < nodes.length; i++) {
      var b = nodes[i];
      if (seen.has(b) || b.classList.contains("cg-v273-pen") || b.closest("#cgV273Modal, #cgSupervisorModal, #cgLiveBar")) continue;
      seen.add(b); list.push(b);
    }
    return list;
  }

  function getTariffKey(btn, fallbackIdx){
    var k = btn.getAttribute("data-tariff") || btn.getAttribute("data-tariff-id") || btn.getAttribute("data-tid") || btn.id;
    if (k) return String(k).toLowerCase();
    var txt = String(btn.textContent || "").toLowerCase();
    if (/basic|basis/.test(txt)) return "basic";
    if (/plus|komfort|comfort/.test(txt)) return "plus";
    if (/express|24\s*h/.test(txt)) return "express";
    return "tariff_" + fallbackIdx;
  }

  function syncTariffToCoreStorage(tKey, name, meta, pct){
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k === KEY_TARIFFS) continue;
        var raw = localStorage.getItem(k);
        if (!raw || raw.indexOf("\"tariffs\"") === -1) continue;
        var obj = JSON.parse(raw);
        if (!obj || !Array.isArray(obj.tariffs)) continue;
        var changed = false;
        for (var j = 0; j < obj.tariffs.length; j++) {
          var tf = obj.tariffs[j];
          if (!tf) continue;
          var tid = String(tf.id || tf.key || "").toLowerCase();
          var tnm = String(tf.name || "").toLowerCase();
          var hit = (tid && tid === tKey) || (tKey === "basic" && /basic|basis/.test(tid + " " + tnm)) || (tKey === "plus" && /plus/.test(tid + " " + tnm)) || (tKey === "express" && /express|24/.test(tid + " " + tnm));
          if (hit) {
            if (name) tf.name = name;
            if (typeof meta === "string") tf.meta = meta;
            if (!isNaN(pct) && pct >= 0) {
              var mult = Math.round((1 + pct / 100) * 1000) / 1000;
              if ("mult" in tf) tf.mult = mult;
              if ("factor" in tf) tf.factor = mult;
              if ("multiplier" in tf) tf.multiplier = mult;
              if ("pct" in tf) tf.pct = pct;
              if ("surchargePct" in tf) tf.surchargePct = pct;
            }
            changed = true;
          }
        }
        if (changed) localStorage.setItem(k, JSON.stringify(obj));
      }
    } catch (_) {}
  }

  function applyTariffOverrides(){
    if (applyingTariffs) return;
    var map = loadJson(KEY_TARIFFS, {});
    var btns = findTariffButtons();
    if (!btns.length) return;
    applyingTariffs = true;
    try {
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        var key = getTariffKey(b, i);
        var ov = map[key];
        b.classList.add("cg-v273-pen-host");
        if (ov) {
          b.classList.toggle("cg-v273-tariff-hidden", ov.hidden === true);
          var titleNode = b.querySelector("strong, .t-name, .tariff-name, .tb-title, span:first-of-type");
          var metaNode  = b.querySelector("small, .t-meta, .tariff-meta, .tb-sub, span:nth-of-type(2)");
          if (titleNode && !titleNode.classList.contains("cg-v273-pen") && ov.name) {
            if (titleNode.textContent !== ov.name) titleNode.textContent = ov.name;
          } else if (ov.name) {
            /* Button hat reinen Textknoten */
            for (var c = 0; c < b.childNodes.length; c++) {
              if (b.childNodes[c].nodeType === 3 && b.childNodes[c].nodeValue.trim()) {
                var want = ov.meta ? (ov.name + " · " + ov.meta) : ov.name;
                if (b.childNodes[c].nodeValue.trim() !== want) b.childNodes[c].nodeValue = want;
                break;
              }
            }
          }
          if (metaNode && metaNode !== titleNode && !metaNode.classList.contains("cg-v273-pen") && typeof ov.meta === "string") {
            if (metaNode.textContent !== ov.meta) metaNode.textContent = ov.meta;
          }
        } else {
          b.classList.remove("cg-v273-tariff-hidden");
        }
        /* Stift direkt an jeden Tarif-Mini-Button setzen */
        if (!b.querySelector(".cg-v273-tariff-pen")) {
          var pen = document.createElement("button");
          pen.type = "button";
          pen.className = "cg-v273-pen cg-v273-tariff-pen";
          pen.title = "Tarif-Button bearbeiten";
          pen.textContent = "\u270f\ufe0f";
          (function(targetBtn, targetKey){
            pen.addEventListener("click", function(e){
              e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
              openTariffButtonEditor(targetBtn, targetKey);
            }, true);
          })(b, key);
          b.appendChild(pen);
        }
      }
    } finally {
      applyingTariffs = false;
    }
  }

  function openTariffButtonEditor(btn, tKey){
    var map = loadJson(KEY_TARIFFS, {});
    var ov = map[tKey] || {};
    var titleNode = btn.querySelector("strong, .t-name, .tariff-name, .tb-title, span:first-of-type");
    var metaNode  = btn.querySelector("small, .t-meta, .tariff-meta, .tb-sub, span:nth-of-type(2)");
    var rawClean  = String(btn.innerText || "").replace(/\u270f\ufe0f?/g, "").trim();
    var parts     = rawClean.split(/\r?\n|\u00b7/).map(function(x){ return x.trim(); }).filter(Boolean);
    var curName   = ov.name || (titleNode && !titleNode.classList.contains("cg-v273-pen") ? titleNode.textContent.trim() : (parts[0] || tKey));
    var curMeta   = (typeof ov.meta === "string") ? ov.meta : (metaNode && metaNode !== titleNode && !metaNode.classList.contains("cg-v273-pen") ? metaNode.textContent.trim() : (parts[1] || ""));
    var curPct    = (typeof ov.pct === "number") ? ov.pct : (/express|24/i.test(tKey + " " + curName) ? 30 : (/plus/i.test(tKey + " " + curName) ? 15 : 0));

    var body = "" +
      "<div class=\"cg-v273-fld\"><label>Button-Titel (z. B. Basic / Plus / Express 24h)</label><input id=\"cgV273TfName\" type=\"text\" value=\"" + escHtml(curName) + "\"></div>" +
      "<div class=\"cg-v273-row2\">" +
        "<div class=\"cg-v273-fld\"><label>Untertext / Info (z. B. 24h Service)</label><input id=\"cgV273TfMeta\" type=\"text\" value=\"" + escHtml(curMeta) + "\"></div>" +
        "<div class=\"cg-v273-fld\"><label>Aufschlag in % (0 = Standard)</label><input id=\"cgV273TfPct\" type=\"number\" min=\"0\" max=\"200\" step=\"1\" value=\"" + escHtml(curPct) + "\"></div>" +
      "</div>" +
      "<label class=\"cg-v273-chk\"><input type=\"checkbox\" id=\"cgV273TfHide\"" + (ov.hidden ? " checked" : "") + "> Diesen Tarif-Button f\u00fcr Kunden ausblenden</label>" +
      "<div class=\"cg-v273-hint\">\u00c4nderungen gelten sofort f\u00fcr Haupt- und Mini-Rechner. Bei \u00c4nderung des %-Aufschlags wird der neue Faktor nach kurzem Reload im gesamten Preisrechner aktiv.</div>";

    openEditorModal("\u270f\ufe0f Preisrechner-Tarif bearbeiten (" + curName + ")", body, function(closeFn){
      var nextName = document.getElementById("cgV273TfName").value.trim();
      var nextMeta = document.getElementById("cgV273TfMeta").value.trim();
      var nextPct  = parseFloat(document.getElementById("cgV273TfPct").value);
      var nextHide = document.getElementById("cgV273TfHide").checked;
      var all = loadJson(KEY_TARIFFS, {});
      all[tKey] = { name: nextName, meta: nextMeta, pct: isNaN(nextPct) ? 0 : nextPct, hidden: nextHide };
      saveJson(KEY_TARIFFS, all);
      syncTariffToCoreStorage(tKey, nextName, nextMeta, nextPct);
      applyTariffOverrides();
      closeFn();
      toast("Tarif-Button gespeichert!");
    }, function(closeFn){
      var all = loadJson(KEY_TARIFFS, {});
      delete all[tKey];
      saveJson(KEY_TARIFFS, all);
      applyTariffOverrides();
      closeFn();
      toast("Tarif-Button zur\u00fcckgesetzt (Reload stellt Original-Text her).");
    });
  }

  /* ================= 5) ZEBRA-ROLLOS KARTE: DIREKTE STIFTE AUF ALLEN ELEMENTEN ================= */
  function openZebraQuickFieldEditor(fieldKey, label, isImage){
    var ov = loadJson(KEY_ZEBRA, {});
    var domMap = {
      badge: "#cgZbBadgeTxt", title: "#cgZbTitle", sub: "#cgZbSub", note: "#cgZbNote",
      p1: "#cgZbCap1", p2: "#cgZbCap2", calcTitle: "#cgZbCalcTitle", calcTag: "#cgZbCalcTag", cta: "#cgZbWaTxt",
      img1: "#cgZbImg1", img2: "#cgZbImg2"
    };
    var curVal = "";
    if (fieldKey.indexOf("perk_") === 0) {
      var pi = parseInt(fieldKey.split("_")[1], 10) || 0;
      var pEls = document.querySelectorAll("#cgZbPerks .cg-zb-perk");
      curVal = (Array.isArray(ov.perks) && ov.perks[pi]) ? ov.perks[pi] : (pEls[pi] ? pEls[pi].textContent.trim() : "");
    } else if (isImage) {
      var im = document.querySelector(domMap[fieldKey]);
      curVal = ov[fieldKey] || (im ? im.getAttribute("src") : "");
    } else {
      var el = document.querySelector(domMap[fieldKey]);
      curVal = ov[fieldKey] || (el ? el.textContent.trim() : "");
    }

    var body = isImage
      ? ("<img id=\"cgV273ZbPrev\" class=\"cg-v273-preview\" src=\"" + escHtml(curVal) + "\" alt=\"Vorschau\">" +
         "<div class=\"cg-v273-fld\"><label>Neues Foto hochladen (wird automatisch optimiert)</label><input id=\"cgV273ZbFile\" type=\"file\" accept=\"image/*\"></div>" +
         "<div class=\"cg-v273-fld\"><label>Oder Bild-Pfad / URL</label><input id=\"cgV273ZbVal\" type=\"text\" value=\"" + escHtml(curVal) + "\"></div>")
      : ("<div class=\"cg-v273-fld\"><label>" + escHtml(label) + "</label><textarea id=\"cgV273ZbVal\" rows=\"3\">" + escHtml(curVal) + "</textarea></div>" +
         "<div class=\"cg-v273-hint\">Tipp: F\u00fcr m\u00b2-Preise &amp; Sichtbarkeit nutze oben rechts \u201e\u270f\ufe0f Bereich &amp; Preise bearbeiten\u201c.</div>");

    openEditorModal("\u270f\ufe0f Zebra-Karte: " + label, body, function(closeFn){
      var val = document.getElementById("cgV273ZbVal").value.trim();
      var next = loadJson(KEY_ZEBRA, {});
      if (fieldKey.indexOf("perk_") === 0) {
        var pi = parseInt(fieldKey.split("_")[1], 10) || 0;
        var pEls = document.querySelectorAll("#cgZbPerks .cg-zb-perk");
        if (!Array.isArray(next.perks)) {
          next.perks = [
            pEls[0] ? pEls[0].textContent.trim() : "",
            pEls[1] ? pEls[1].textContent.trim() : "",
            pEls[2] ? pEls[2].textContent.trim() : ""
          ];
        }
        next.perks[pi] = val;
      } else {
        next[fieldKey] = val;
      }
      next.applyTextsAllLangs = true;
      saveJson(KEY_ZEBRA, next);
      /* v269-Zebra-Sektion live neu rendern */
      docEl.setAttribute("lang", docEl.getAttribute("lang") || "de");
      closeFn();
      toast("Zebra-Rollos Feld gespeichert!");
    }, function(closeFn){
      var next = loadJson(KEY_ZEBRA, {});
      if (fieldKey.indexOf("perk_") === 0) { delete next.perks; } else { delete next[fieldKey]; }
      saveJson(KEY_ZEBRA, next);
      docEl.setAttribute("lang", docEl.getAttribute("lang") || "de");
      closeFn();
      toast("Feld auf Standard zur\u00fcckgesetzt.");
    });

    if (isImage) {
      var fi = document.getElementById("cgV273ZbFile");
      if (fi) {
        fi.onchange = function(){
          var f = fi.files && fi.files[0];
          if (!f) return;
          compressImageFile(f, 1100, function(dataUrl){
            var ti = document.getElementById("cgV273ZbVal"); if (ti) ti.value = dataUrl;
            var pv = document.getElementById("cgV273ZbPrev"); if (pv) pv.src = dataUrl;
          });
        };
      }
    }
  }

  function wireZebraDirectPens(){
    var sec = document.getElementById("cgZebraPromoSec");
    if (!sec) return;
    var targets = [
      { sel: ".cg-zb-badge",     key: "badge",     lbl: "Badge",              img: false },
      { sel: "#cgZbTitle",       key: "title",     lbl: "\u00dcberschrift",   img: false },
      { sel: "#cgZbSub",         key: "sub",       lbl: "Beschreibung",       img: false },
      { sel: "#cgZbNote",        key: "note",      lbl: "Hinweis-Text",       img: false },
      { sel: "#cgZbCap1",        key: "p1",        lbl: "Bildtext Foto 1",    img: false },
      { sel: "#cgZbCap2",        key: "p2",        lbl: "Bildtext Foto 2",    img: false },
      { sel: "#cgZbImg1",        key: "img1",      lbl: "Foto 1 (Zebra)",     img: true, parent: true },
      { sel: "#cgZbImg2",        key: "img2",      lbl: "Foto 2 (Jalousien)", img: true, parent: true },
      { sel: "#cgZbCalcTrigger", key: "calcTitle", lbl: "Rechner-Titel",      img: false },
      { sel: "#cgZbWaBtn",       key: "cta",       lbl: "WhatsApp-Button",    img: false }
    ];
    for (var i = 0; i < targets.length; i++) {
      var t = targets[i];
      var el = sec.querySelector(t.sel);
      if (!el) continue;
      var host = t.parent ? el.parentElement : el;
      if (!host) continue;
      host.classList.add("cg-v273-pen-host");
      if (host.querySelector(".cg-v273-zb-pen[data-zk=\"" + t.key + "\"]")) continue;
      var pen = document.createElement("button");
      pen.type = "button";
      pen.className = "cg-v273-pen cg-v273-zb-pen";
      pen.setAttribute("data-zk", t.key);
      pen.title = t.lbl + " bearbeiten";
      pen.textContent = "\u270f\ufe0f";
      (function(spec){
        pen.addEventListener("click", function(e){
          e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
          openZebraQuickFieldEditor(spec.key, spec.lbl, spec.img);
        }, true);
      })(t);
      host.appendChild(pen);
    }
    /* Auch alle 3 Vorteile einzeln mit Stift ausstatten */
    var perks = sec.querySelectorAll("#cgZbPerks .cg-zb-perk");
    for (var p = 0; p < perks.length; p++) {
      var pk = perks[p];
      pk.classList.add("cg-v273-pen-host");
      if (pk.querySelector(".cg-v273-zb-pen")) continue;
      var pPen = document.createElement("button");
      pPen.type = "button";
      pPen.className = "cg-v273-pen cg-v273-zb-pen";
      pPen.style.cssText = "top:-6px !important;right:-4px !important;width:19px !important;height:19px !important;min-width:19px !important;font-size:9px !important;";
      pPen.title = "Vorteil " + (p + 1) + " bearbeiten";
      pPen.textContent = "\u270f\ufe0f";
      (function(idx){
        pPen.addEventListener("click", function(e){
          e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
          openZebraQuickFieldEditor("perk_" + idx, "Vorteil " + (idx + 1), false);
        }, true);
      })(p);
      pk.appendChild(pPen);
    }
  }

  /* ================= 6) UNIVERSAL-STIFT ("SUPERVISOR DARF ALLES BEARBEITEN") ================= */
  var EXCLUDE_SEL = "#cgLiveBar, #cgSupervisorModal, #cgZbSupModal, #cgV273Modal, #cgV273FloatPill, #cgV273HoverBadge, #cgWpMultiDock, #cgWorkerProModal, #cgWpPngModal, #cgSplash, #cgV271ScrollRail, .cg-v273-pen";

  function buildStableSelector(el){
    if (!el || el === document.body || el === docEl) return "";
    if (el.id && !/^cgV273/.test(el.id)) return "#" + el.id;
    var editId = el.getAttribute("data-edit-id");
    if (editId) return "[data-edit-id=\"" + editId + "\"]";
    var parts = [];
    var cur = el;
    for (var depth = 0; depth < 6 && cur && cur !== document.body; depth++) {
      if (cur.id) { parts.unshift("#" + cur.id); break; }
      var tag = cur.tagName.toLowerCase();
      var idx = 1;
      var sib = cur.previousElementSibling;
      while (sib) { if (sib.tagName === cur.tagName) idx++; sib = sib.previousElementSibling; }
      parts.unshift(tag + ":nth-of-type(" + idx + ")");
      cur = cur.parentElement;
    }
    return parts.join(" > ");
  }

  function findUniversalEditableTarget(node){
    if (!node || node.nodeType !== 1) return null;
    if (node.closest(EXCLUDE_SEL)) return null;
    var cur = node;
    for (var d = 0; d < 5 && cur && cur !== document.body; d++) {
      if (cur.closest(EXCLUDE_SEL)) return null;
      var tag = cur.tagName;
      if (tag === "IMG") return cur;
      if (/^(H1|H2|H3|H4|H5|H6|P|BUTTON|A|LABEL|FIGCAPTION|LI|TD|TH|STRONG|SMALL|SPAN)$/.test(tag)) {
        if (tag === "SPAN" && cur.parentElement && /^(BUTTON|A|H1|H2|H3|H4|P)$/.test(cur.parentElement.tagName) && cur.parentElement.children.length <= 2) {
          return cur.parentElement;
        }
        return cur;
      }
      cur = cur.parentElement;
    }
    return null;
  }

  function setElementTextPreservingPens(el, newText){
    var pens = Array.prototype.slice.call(el.querySelectorAll(":scope > .cg-v273-pen"));
    el.textContent = newText;
    for (var i = 0; i < pens.length; i++) el.appendChild(pens[i]);
  }

  function getElementCleanText(el){
    var clone = el.cloneNode(true);
    var pens = clone.querySelectorAll(".cg-v273-pen");
    for (var i = 0; i < pens.length; i++) pens[i].remove();
    return String(clone.textContent || "").trim();
  }

  function applyUniversalOverrides(){
    if (applyingUniversal) return;
    var map = loadJson(KEY_UNIV, {});
    var keys = Object.keys(map);
    if (!keys.length) return;
    applyingUniversal = true;
    try {
      for (var i = 0; i < keys.length; i++) {
        var sel = keys[i];
        var entry = map[sel];
        if (!entry) continue;
        var el = null;
        try { el = document.querySelector(sel); } catch (_) {}
        if (!el) continue;
        if (entry.type === "img" && el.tagName === "IMG" && entry.val) {
          if (el.getAttribute("src") !== entry.val) el.src = entry.val;
        } else if (entry.type === "text" && typeof entry.val === "string") {
          if (getElementCleanText(el) !== entry.val) setElementTextPreservingPens(el, entry.val);
        }
      }
    } finally {
      applyingUniversal = false;
    }
  }

  function openUniversalElementEditor(el){
    var sel = buildStableSelector(el);
    if (!sel) return;
    var isImg = (el.tagName === "IMG");
    var curVal = isImg ? (el.getAttribute("src") || "") : getElementCleanText(el);
    var body = isImg
      ? ("<img id=\"cgV273UnivPrev\" class=\"cg-v273-preview\" src=\"" + escHtml(curVal) + "\" alt=\"Vorschau\">" +
         "<div class=\"cg-v273-fld\"><label>Neues Bild hochladen (automatisch komprimiert)</label><input id=\"cgV273UnivFile\" type=\"file\" accept=\"image/*\"></div>" +
         "<div class=\"cg-v273-fld\"><label>Bild-Pfad / URL</label><input id=\"cgV273UnivVal\" type=\"text\" value=\"" + escHtml(curVal) + "\"></div>")
      : ("<div class=\"cg-v273-fld\"><label>Text bearbeiten (" + escHtml(el.tagName.toLowerCase()) + ")</label><textarea id=\"cgV273UnivVal\" rows=\"3\">" + escHtml(curVal) + "</textarea></div>" +
         "<div class=\"cg-v273-hint\">Ziel: <code>" + escHtml(sel.slice(0, 72)) + "</code></div>");

    openEditorModal(isImg ? "\u270f\ufe0f Bild direkt bearbeiten" : "\u270f\ufe0f Element direkt bearbeiten", body, function(closeFn){
      var val = document.getElementById("cgV273UnivVal").value.trim();
      var map = loadJson(KEY_UNIV, {});
      map[sel] = { type: isImg ? "img" : "text", val: val };
      if (saveJson(KEY_UNIV, map)) {
        applyUniversalOverrides();
        closeFn();
        toast("\u00c4nderung gespeichert!");
      }
    }, function(closeFn){
      var map = loadJson(KEY_UNIV, {});
      delete map[sel];
      saveJson(KEY_UNIV, map);
      closeFn();
      toast("Zur\u00fcckgesetzt – Seite kurz neu laden f\u00fcr Originalwert.");
    });

    if (isImg) {
      var fi = document.getElementById("cgV273UnivFile");
      if (fi) {
        fi.onchange = function(){
          var f = fi.files && fi.files[0];
          if (!f) return;
          compressImageFile(f, 1100, function(dataUrl){
            var ti = document.getElementById("cgV273UnivVal"); if (ti) ti.value = dataUrl;
            var pv = document.getElementById("cgV273UnivPrev"); if (pv) pv.src = dataUrl;
          });
        };
      }
    }
  }

  /* ================= 7) TOGGLE-SCHALTER ("ALLES BEARBEITEN") & EVENT-WEICHE ================= */
  function setAllEditMode(next){
    allEditOn = !!next;
    docEl.classList.toggle("cg-v273-all-edit-on", allEditOn);
    if (!allEditOn && hoverEl) { hoverEl.classList.remove("cg-v273-hover-target"); hoverEl = null; }
    if (!allEditOn && hoverBadge) hoverBadge.classList.remove("is-show");
    var t1 = document.getElementById("cgV273AllEditToggle");
    var t2 = document.getElementById("cgV273FloatPill");
    var txt = allEditOn ? "\u270f\ufe0f Alles bearbeiten: AN" : "\u270f\ufe0f Alles bearbeiten: AUS";
    if (t1) { t1.classList.toggle("is-on", allEditOn); t1.textContent = txt; }
    if (t2) { t2.classList.toggle("is-on", allEditOn); t2.textContent = txt; }
  }

  function mountSupervisorControls(){
    /* 1) Direkter Schalter in #cgLiveBar */
    var lb = document.getElementById("cgLiveBar");
    if (lb && !document.getElementById("cgV273AllEditToggle")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = "cgV273AllEditToggle";
      btn.textContent = "\u270f\ufe0f Alles bearbeiten: AUS";
      btn.addEventListener("click", function(e){
        e.stopPropagation();
        setAllEditMode(!allEditOn);
        toast(allEditOn ? "Stift-Modus AN: Klicke jedes Element, Header-Status, Tarif oder Zebra-Karte!" : "Stift-Modus AUS");
      });
      lb.appendChild(btn);
    }
    /* 2) Kompakter Schnell-Schalter unten links (falls LiveBar minimiert ist) */
    if (!document.getElementById("cgV273FloatPill") && document.body) {
      var fp = document.createElement("button");
      fp.type = "button";
      fp.id = "cgV273FloatPill";
      fp.textContent = "\u270f\ufe0f Alles bearbeiten: AUS";
      fp.addEventListener("click", function(e){
        e.stopPropagation();
        setAllEditMode(!allEditOn);
        toast(allEditOn ? "Stift-Modus AN: Klicke beliebiges Element zum Bearbeiten!" : "Stift-Modus AUS");
      });
      document.body.appendChild(fp);
    }
    if (!hoverBadge && document.body) {
      hoverBadge = document.createElement("div");
      hoverBadge.id = "cgV273HoverBadge";
      hoverBadge.textContent = "\u270f\ufe0f Bearbeiten";
      document.body.appendChild(hoverBadge);
    }
    /* 3) Schnellzugriff im Supervisor-Modal */
    var sm = document.getElementById("cgSupervisorModal");
    if (sm && !document.getElementById("cgV273SupCard")) {
      var host = sm.querySelector(".modal-body, .sup-body, .cg-modal-body, .modal-box, .modal-content") || sm;
      if (host) {
        var card = document.createElement("div");
        card.id = "cgV273SupCard";
        card.className = "cg-v273-sup-card";
        card.innerHTML = "<div><strong>\u270f\ufe0f Voll-Editor (Header-Status, Tarife, Zebra &amp; Alles)</strong><span>Header Ge\u00f6ffnet/Geschlossen, Basic/Plus/Express &amp; alle Seitenelemente</span></div>" +
          "<div style=\"display:flex;gap:6px;flex-wrap:wrap\">" +
            "<button type=\"button\" class=\"cg-v273-btn cg-v273-save\" id=\"cgV273OpenHdrBtn\">Header-Status</button>" +
            "<button type=\"button\" class=\"cg-v273-btn cg-v273-cancel\" id=\"cgV273ToggleAllFromModal\">Stift-Modus</button>" +
            "<button type=\"button\" class=\"cg-v273-btn cg-v273-reset\" id=\"cgV273ClearAllBtn\">Reset</button>" +
          "</div>";
        host.insertBefore(card, host.firstChild);
        document.getElementById("cgV273OpenHdrBtn").onclick = openHeaderStatusEditor;
        document.getElementById("cgV273ToggleAllFromModal").onclick = function(){ setAllEditMode(!allEditOn); toast(allEditOn ? "Universal-Stift AN" : "Universal-Stift AUS"); };
        document.getElementById("cgV273ClearAllBtn").onclick = function(){
          if (!confirm("Alle eigenen Header-, Tarif- und Universal-Text\u00e4nderungen zur\u00fccksetzen?")) return;
          try { localStorage.removeItem(KEY_HDR); localStorage.removeItem(KEY_TARIFFS); localStorage.removeItem(KEY_UNIV); } catch (_) {}
          location.reload();
        };
      }
    }
  }

  /* Hover-Preview & Click-Interception im "Alles bearbeiten"-Modus */
  document.addEventListener("pointermove", function(e){
    if (!allEditOn || !supActive) return;
    var t = findUniversalEditableTarget(e.target);
    if (t !== hoverEl) {
      if (hoverEl) hoverEl.classList.remove("cg-v273-hover-target");
      hoverEl = t;
      if (hoverEl) hoverEl.classList.add("cg-v273-hover-target");
    }
    if (hoverBadge) {
      if (hoverEl) {
        hoverBadge.classList.add("is-show");
        hoverBadge.style.left = Math.min(window.innerWidth - 110, e.clientX + 12) + "px";
        hoverBadge.style.top  = Math.max(8, e.clientY - 26) + "px";
      } else {
        hoverBadge.classList.remove("is-show");
      }
    }
  }, { passive: true });

  document.addEventListener("click", function(e){
    if (!supActive) return;
    if (e.target && e.target.closest && e.target.closest(EXCLUDE_SEL)) return;
    if (!allEditOn && !detectCorePencilActive()) return;

    /* 1) Header-Status-Button (#cgHdrOpenPill) */
    var hdrPill = e.target.closest ? e.target.closest("#cgHdrOpenPill") : null;
    if (hdrPill) {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      openHeaderStatusEditor();
      return;
    }
    /* 2) Tarif-Mini-Buttons (Basic / Plus / Express 24h) */
    var tfBtns = findTariffButtons();
    for (var i = 0; i < tfBtns.length; i++) {
      if (tfBtns[i] === e.target || tfBtns[i].contains(e.target)) {
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
        openTariffButtonEditor(tfBtns[i], getTariffKey(tfBtns[i], i));
        return;
      }
    }
    /* 3) Zebra-Rollos Karte */
    var zbSec = e.target.closest ? e.target.closest("#cgZebraPromoSec") : null;
    if (zbSec) {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      if (e.target.closest("#cgZbTitle")) openZebraQuickFieldEditor("title", "\u00dcberschrift", false);
      else if (e.target.closest("#cgZbSub")) openZebraQuickFieldEditor("sub", "Beschreibung", false);
      else if (e.target.closest("#cgZbNote")) openZebraQuickFieldEditor("note", "Hinweis-Text", false);
      else if (e.target.closest("#cgZbImg1")) openZebraQuickFieldEditor("img1", "Foto 1 (Zebra)", true);
      else if (e.target.closest("#cgZbImg2")) openZebraQuickFieldEditor("img2", "Foto 2 (Jalousien)", true);
      else if (e.target.closest("#cgZbCap1")) openZebraQuickFieldEditor("p1", "Bildtext Foto 1", false);
      else if (e.target.closest("#cgZbCap2")) openZebraQuickFieldEditor("p2", "Bildtext Foto 2", false);
      else if (e.target.closest(".cg-zb-badge")) openZebraQuickFieldEditor("badge", "Badge", false);
      else if (e.target.closest("#cgZbWaBtn")) openZebraQuickFieldEditor("cta", "WhatsApp-Button", false);
      else if (typeof window.__cgOpenZebraSupervisorEditor === "function") window.__cgOpenZebraSupervisorEditor();
      return;
    }
    /* 4) Alle anderen Elemente auf der Seite (nur wenn Universal-Stift AN) */
    if (allEditOn) {
      var target = findUniversalEditableTarget(e.target);
      if (target) {
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
        openUniversalElementEditor(target);
      }
    }
  }, true);

  /* ================= 8) SYNC & BOOT ================= */
  function syncAllV273(){
    var nowSup = detectSupervisorLoggedIn();
    if (nowSup !== supActive) {
      supActive = nowSup;
      docEl.classList.toggle("cg-v273-sup-on", supActive);
      docEl.classList.toggle("cg-v269-sup-active", supActive);
      if (!supActive && allEditOn) setAllEditMode(false);
    }
    applyHeaderStatusOverride();
    applyTariffOverrides();
    applyUniversalOverrides();
    if (supActive) {
      mountSupervisorControls();
      wireHeaderStatusPen();
      wireZebraDirectPens();
    }
  }

  function bootV273(){
    syncAllV273();
    setTimeout(syncAllV273, 450);
    setTimeout(syncAllV273, 1400);
    setInterval(function(){
      if (!document.hidden) syncAllV273();
    }, 4500);

    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){
        setTimeout(syncAllV273, 60);
      }).observe(docEl, { attributes: true, attributeFilter: ["lang", "class"] });
      if (document.body) {
        new MutationObserver(function(){
          setTimeout(syncAllV273, 80);
        }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV273);
  else bootV273();
})();
;

/* === MODULE: cleango-v276-company-photos.js === */
/* Clean&Go Berlin - Fotoalbum Pro Runtime (v276) */
(function(){
  "use strict";
  if (window.__cgV276CompanyPhotosActive) return;
  window.__cgV276CompanyPhotosActive = true;

  var CAT_ORDER = ["all", "firma", "wagen", "maschinen", "flyer"];

  var DEFAULT_COMPANY_PHOTOS = [
  {"id":"firma_01_waschhalle","cat":"firma","src":"./assets/firmenfotos/firma_01_waschhalle.webp?v=437","fit":"contain","dlName":"CleanGo_Firma_01_Waschhalle.webp","titleI18n":{"de":"Firma 01 - Bio-Teppichwäsche in der Waschanlage","tr":"Firma 01 - Modern Makinede Bio Halı Yıkama","en":"Company 01 - Bio Carpet Washing Machine"},"capI18n":{"de":"Schonende Bio-Schaumwäsche an unserer modernen Teppich-Waschanlage in Berlin.","tr":"Berlin’deki modern fırçalı yıkama makinemizde hassas bio köpüklü halı yıkama.","en":"Gentle bio-foam washing on our modern rotary carpet washing machine in Berlin."}},
  {"id":"firma_02_trocknungshalle","cat":"firma","src":"./assets/firmenfotos/firma_02_trocknungshalle.webp?v=437","fit":"contain","dlName":"CleanGo_Firma_02_Vorher_Nachher_Fransen.webp","titleI18n":{"de":"Firma 02 - Vorher/Nachher & Fransenreparatur","tr":"Firma 02 - Öncesi/Sonrası & Saçak Tamiri","en":"Company 02 - Before/After & Fringe Repair"},"capI18n":{"de":"Sichtbarer Vorher-Nachher-Unterschied und präzise Handarbeit bei der Fransenreparatur am Prüftisch.","tr":"Kontrol masasında gözle görülür temizlik farkı ve özenli el işçiliğiyle saçak onarımı.","en":"Visible before-and-after cleaning results and careful hand-stitched fringe repair at our inspection table."}},
  {"id":"fp_firma_03","cat":"firma","src":"./assets/firmenfotos/firma_03_trocknungsanlage.webp?v=437","fit":"contain","dlName":"CleanGo_firma_03_trocknungsanlage.webp","titleI18n":{"de":"Firma 03 - Industrielle Hänge-Trocknungsanlage","tr":"Firma 03 - Endüstriyel Askılı Kurutma Sistemi","en":"Company 03 - Industrial Hanging Drying Rack"},"capI18n":{"de":"Schonende hängende Trocknung auf unseren modernen Schienen in der Clean&Go Trockenhalle.","tr":"Clean&Go kurutma holümüzde modern raylı sistemlerde hijyenik ve hızlı kurutma.","en":"Gentle hanging drying on modern rails inside our Clean&Go Berlin drying hall."}},
  {"id":"fp_firma_04","cat":"firma","src":"./assets/firmenfotos/firma_04_orientteppiche_trocknung.webp?v=437","fit":"contain","dlName":"CleanGo_firma_04_orientteppiche_trocknung.webp","titleI18n":{"de":"Firma 04 - Orientteppiche in der Klimatrocknung","tr":"Firma 04 - El Dokuma Halılar Kurutma Odasında","en":"Company 04 - Oriental Rugs in Climate Drying"},"capI18n":{"de":"Wertvolle Orient- und Wollteppiche trocknen formstabil und farbschonend nach der Biowäsche.","tr":"Değerli el dokuma ve yün halılar bio yıkama sonrası renklerini koruyarak kurutulur.","en":"Valuable oriental and wool rugs drying gently after bio-wash to preserve colors and shape."}},
  {"id":"fp_firma_05","cat":"firma","src":"./assets/firmenfotos/firma_05_orientteppiche_banner.webp?v=437","fit":"contain","dlName":"CleanGo_firma_05_orientteppiche_banner.webp","titleI18n":{"de":"Firma 05 - Orientteppich-Trocknung mit Clean&Go Banner","tr":"Firma 05 - Clean&Go Berlin Halı Kurutma Bölümü","en":"Company 05 - Oriental Carpet Drying with Clean&Go Banner"},"capI18n":{"de":"Frisch gewaschene Perser- und Orientteppiche bereit für die Endkontrolle und Rücklieferung in Berlin.","tr":"Yeni yıkanmış el dokuma halılar son kontrol ve Berlin teslimatına hazır.","en":"Freshly washed Persian and oriental rugs ready for final inspection and Berlin delivery."}},
  {"id":"fp_firma_06","cat":"firma","src":"./assets/firmenfotos/firma_06_vorbehandlung_fussel_fransen.webp?v=437","fit":"contain","dlName":"CleanGo_firma_06_vorbehandlung_fussel_fransen.webp","titleI18n":{"de":"Firma 06 - Vorbehandlung, Tierhaar- & Fusselentfernung","tr":"Firma 06 - Ön İşlem, Evcil Tüy ve Hav Temizliği","en":"Company 06 - Pre-Treatment, Pet Hair & Lint Removal"},"capI18n":{"de":"Gründliche manuelle Vorbehandlung gegen Tierhaare, Fussel und lose Fasern vor der Hauptwäsche.","tr":"Ana yıkama öncesi evcil hayvan tüyleri, hav ve gevşek iplikler için titiz manuel ön temizlik.","en":"Thorough manual pre-treatment to remove pet hair, lint and loose fibers before deep washing."}},
  {"id":"fp_firma_07","cat":"firma","src":"./assets/firmenfotos/firma_07_endkontrolle_orientteppiche.webp?v=437","fit":"contain","dlName":"CleanGo_firma_07_endkontrolle_orientteppiche.webp","titleI18n":{"de":"Firma 07 - Endkontrolle frisch gereinigter Orientteppiche","tr":"Firma 07 - Temizlenen El Dokuma Halıların Son Kontrolü","en":"Company 07 - Final Quality Check of Oriental Rugs"},"capI18n":{"de":"Nach der Trocknung prüfen wir Farben, Flor und Fransen jedes Teppichs sorgfältig vor der Auslieferung.","tr":"Kurutma sonrası teslimattan önce her halının renk, tüy ve saçak kalitesini tek tek kontrol ediyoruz.","en":"After drying, we carefully inspect colors, pile and fringes of every rug before delivery."}},
  {"id":"fp_firma_08","cat":"firma","src":"./assets/firmenfotos/firma_08_cleanandgo_fahne.webp?v=436","fit":"contain","dlName":"CleanGo_firma_08_cleanandgo_fahne.webp","titleI18n":{"de":"Firma 08 - Clean&Go Berlin Markenfahne","tr":"Firma 08 - Clean&Go Berlin Marka Bayrağı","en":"Company 08 - Clean&Go Berlin Brand Flag"},"capI18n":{"de":"Ihr verlässlicher Fachbetrieb für Teppich-, Polster- und Gebäudereinigung in Berlin.","tr":"Berlin’de halı, koltuk ve bina temizliğinde güvenilir profesyonel adresiniz.","en":"Your trusted specialist for carpet, upholstery and building cleaning in Berlin."}},
  {"id":"cg_fp_wagen_01","cat":"wagen","src":"./assets/firmenfotos/firmenwagen_01.webp?v=436","fit":"cover","dlName":"CleanGo_Firmenwagen_01_Berlin.webp","titleI18n":{"de":"Firmenwagen 01 · Berlin","tr":"Firma Aracı 01 · Berlin","en":"Company Van 01 · Berlin"},"capI18n":{"de":"Clean&Go Transporter für tägliche Abholung & Lieferung in Berlin.","tr":"Berlin genelinde günlük alım ve teslimat yapan servis aracımız.","en":"Clean&Go service van for daily pickup & delivery across Berlin."}},
  {"id":"cg_fp_wagen_02","cat":"wagen","src":"./assets/firmenfotos/firmenwagen_02.webp?v=436","fit":"cover","dlName":"CleanGo_Firmenwagen_02_Abholservice.webp","titleI18n":{"de":"Firmenwagen 02 · Flotte","tr":"Firma Aracı 02 · Filo","en":"Company Van 02 · Fleet"},"capI18n":{"de":"Heck- & Seitenansicht für Teppich-, Gebäude-, Büro- & Gartenservice.","tr":"Halı, bina, ofis ve bahçe hizmetlerimiz için servis aracımız.","en":"Service fleet for carpet, building, office & garden care."}},
  {"id":"fp_firmenwagen_03","cat":"wagen","src":"./assets/firmenfotos/firmenwagen_03.webp?v=436","fit":"cover","dlName":"CleanGo_firmenwagen_03.webp","titleI18n":{"de":"Firmenwagen 03 - Unterwegs am Berliner Wasser","tr":"Araç 03 - Berlin Sahil Hattında Hizmette","en":"Company Van 03 - On Tour Along Berlin Waterfront"},"capI18n":{"de":"Unser Clean&Go Transporter im täglichen Abhol- und Lieferdienst in ganz Berlin.","tr":"Clean&Go servis aracımız tüm Berlin’de günlük alım ve teslimat hizmetinde.","en":"Our Clean&Go delivery van on daily pickup and delivery service across Berlin."}},
  {"id":"fp_firmenwagen_04","cat":"wagen","src":"./assets/firmenfotos/firmenwagen_04.webp?v=436","fit":"cover","dlName":"CleanGo_firmenwagen_04.webp","titleI18n":{"de":"Firmenwagen 04 - Clean&Go Flotte im Doppelpack","tr":"Araç 04 - Clean&Go Berlin Araç Filomuz","en":"Company Van 04 - Clean&Go Berlin Fleet Together"},"capI18n":{"de":"Mehrere eigene Firmenfahrzeuge sorgen für schnelle Termine und pünktliche Rücklieferung in 1–3 Tagen.","tr":"Kendi araç filomuzla 1–3 gün içinde hızlı randevu ve zamanında teslimat.","en":"Multiple dedicated company vans ensure fast appointments and punctual 1–3 day delivery."}},
  {"id":"fp_firmenwagen_05","cat":"wagen","src":"./assets/firmenfotos/firmenwagen_05.webp?v=436","fit":"cover","dlName":"CleanGo_firmenwagen_05.webp","titleI18n":{"de":"Firmenwagen 05 - Abhol- & Lieferdienst in Berlin","tr":"Araç 05 - Berlin Alım ve Teslimat Aracı","en":"Company Van 05 - Pickup & Delivery Van in Berlin"},"capI18n":{"de":"Direkt vor der Haustür: Wir holen Teppiche ab und liefern sie frisch verpackt wieder zurück.","tr":"Kapınızdan alıyor, tertemiz paketleyip tekrar kapınıza teslim ediyoruz.","en":"Right at your doorstep: we pick up your carpets and return them freshly wrapped."}},
  {"id":"fp_firmenwagen_06","cat":"wagen","src":"./assets/firmenfotos/firmenwagen_06.webp?v=436","fit":"cover","dlName":"CleanGo_firmenwagen_06.webp","titleI18n":{"de":"Firmenwagen 06 - Fahrzeug-Branding & Kontaktdaten","tr":"Araç 06 - Clean&Go Araç Tasarımı & İletişim","en":"Company Van 06 - Vehicle Branding & Contact Details"},"capI18n":{"de":"Unverwechselbar in Berlin unterwegs mit dem Clean&Go Löwen-Logo und 24/7 WhatsApp-Kontakt.","tr":"Clean&Go aslan logosu ve 7/24 WhatsApp hattıyla Berlin sokaklarında.","en":"Unmistakable on Berlin streets with the Clean&Go lion emblem and 24/7 WhatsApp contact."}},
  {"id":"fp_firmenwagen_07","cat":"wagen","src":"./assets/firmenfotos/firmenwagen_07.webp?v=436","fit":"cover","dlName":"CleanGo_firmenwagen_07.webp","titleI18n":{"de":"Firmenwagen 07 - Einsatz im Berliner Kiez","tr":"Araç 07 - Berlin Mahallelerinde Serviste","en":"Company Van 07 - Serving Berlin Neighborhoods"},"capI18n":{"de":"Ob Neukölln, Steglitz, Charlottenburg oder Spandau – kostenloser Abholservice ab 60 €.","tr":"Neukölln, Steglitz, Charlottenburg veya Spandau – 60 € üzeri ücretsiz alım.","en":"Across all Berlin districts – free pickup and delivery for orders from 60 €."}},
  {"id":"fp_firmenwagen_08","cat":"wagen","src":"./assets/firmenfotos/firmenwagen_08.webp?v=436","fit":"cover","dlName":"CleanGo_firmenwagen_08.webp","titleI18n":{"de":"Firmenwagen 08 - Heckansicht & Leistungsübersicht","tr":"Araç 08 - Arka Görünüm & Hizmet Listesi","en":"Company Van 08 - Rear View & Full Service Overview"},"capI18n":{"de":"Alle Clean&Go Leistungen auf einen Blick: Teppich, Polster, Garten, Gebäude, Büro & Winterdienst.","tr":"Tüm Clean&Go hizmetleri bir arada: halı, koltuk, bahçe, bina, ofis ve kış bakımı.","en":"All Clean&Go services at a glance: carpets, upholstery, garden, building, office & winter care."}},
  {"id":"cg_fp_waschhalle_01","cat":"maschinen","src":"./assets/firmenfotos/teppichwaschmaschine_waschhalle.webp?v=439","fit":"cover","dlName":"CleanGo_Maschinen_01_Teppichwaschmaschine_Halle.webp","titleI18n":{"de":"Maschinen 01 - Teppichwaschmaschine & Halle","tr":"Makine 01 - Halı Yıkama Makinesi & Tesis","en":"Machine 01 - Carpet Washing Machine & Hall"},"capI18n":{"de":"Automatische Teppichwaschmaschine, Spülstraße & Trocknung in unserer Waschhalle.","tr":"Otomatik halı yıkama makinesi, durulama hattı ve modern kurutma tesisimiz.","en":"Automatic carpet washing machine, rinse line & drying inside our Berlin facility."}},
  {"id":"fp_maschinen_02","cat":"maschinen","src":"./assets/firmenfotos/maschinen_02_waschmaschine.webp?v=439","fit":"cover","dlName":"CleanGo_maschinen_02_waschmaschine.webp","titleI18n":{"de":"Maschinen 02 - Automatische Teppichwaschmaschine","tr":"Makine 02 - Otomatik Halı Yıkama Makinesi","en":"Machine 02 - Automatic Carpet Washing Machine"},"capI18n":{"de":"Gleichmäßige Tiefenwäsche auf dem Förderband für maximale Reinheit bis in den Teppichrücken.","tr":"Konveyör bantlı otomatik sistemle halının en derin liflerine kadar eşit temizlik.","en":"Even conveyor-belt deep washing for thorough cleanliness right down to the backing."}},
  {"id":"fp_maschinen_03","cat":"maschinen","src":"./assets/firmenfotos/maschinen_03_waschstrasse_schleuder.webp?v=439","fit":"cover","dlName":"CleanGo_maschinen_03_waschstrasse_schleuder.webp","titleI18n":{"de":"Maschinen 03 - Waschstraße & Teppich-Schleuder","tr":"Makine 03 - Yıkama Hattı ve Sıkma Santrifüjü","en":"Machine 03 - Washing Line & Carpet Centrifuge"},"capI18n":{"de":"Direkter Ablauf von der Waschstraße in die Edelstahl-Zentrifuge – faserschonend und rückstandsfrei.","tr":"Yıkama hattından paslanmaz santrifüje hızlı ve lif dostu geçiş.","en":"Seamless workflow from the washing line into the stainless steel centrifuge without residue."}},
  {"id":"fp_maschinen_04","cat":"maschinen","src":"./assets/firmenfotos/maschinen_04_teppichschleuder.webp?v=439","fit":"cover","dlName":"CleanGo_maschinen_04_teppichschleuder.webp","titleI18n":{"de":"Maschinen 04 - Teppich-Zentrifuge beim Beladen","tr":"Makine 04 - Halı Sıkma Makinesi Yükleme","en":"Machine 04 - Loading the Carpet Centrifuge"},"capI18n":{"de":"Entfernt bis zu 95 % Restfeuchte und Spülwasser, damit Farben und Fransen strahlend sauber bleiben.","tr":"Suyun %95’ini güvenle sıkarak renklerin ve saçakların tertemiz kalmasını sağlar.","en":"Extracts up to 95 % of rinse water gently so colors and fringes stay bright and crisp."}},
  {"id":"fp_maschinen_05","cat":"maschinen","src":"./assets/firmenfotos/maschinen_05_bioschaum_buersten.webp?v=439","fit":"cover","dlName":"CleanGo_maschinen_05_bioschaum_buersten.webp","titleI18n":{"de":"Maschinen 05 - Bio-Schaumwäsche im Detail","tr":"Makine 05 - Bio Köpüklü Yıkama Detayı","en":"Machine 05 - Bio-Foam Washing Close-Up"},"capI18n":{"de":"Milder, biologisch abbaubarer Reinigungsschaum – 100 % sicher für Kinder, Allergiker und Haustiere.","tr":"Çocuklar, alerjikler ve evcil hayvanlar için %100 güvenli doğal bio temizlik köpüğü.","en":"Gentle biodegradable cleaning foam – 100 % safe for children, allergy sufferers and pets."}},
  {"id":"fp_maschinen_06","cat":"maschinen","src":"./assets/firmenfotos/maschinen_06_tiefenwaesche_buersten.webp?v=439","fit":"cover","dlName":"CleanGo_maschinen_06_tiefenwaesche_buersten.webp","titleI18n":{"de":"Maschinen 06 - Rotierende Tellerbürsten-Tiefenwäsche","tr":"Makine 06 - Döner Fırçalı Derin Yıkama","en":"Machine 06 - Rotary Disc-Brush Deep Washing"},"capI18n":{"de":"Mehrere rotierende Soft-Bürsten lösen tiefsitzenden Schmutz, Flecken und Gerüche besonders sanft.","tr":"Çoklu yumuşak döner fırçalar derin kirleri, lekeleri ve kokuları nazikçe çözer.","en":"Multiple rotating soft brushes lift deep dirt, stubborn stains and odors gently."}},
  {"id":"fp_maschinen_07","cat":"maschinen","src":"./assets/firmenfotos/maschinen_07_langflor_waschanlage.webp?v=439","fit":"cover","dlName":"CleanGo_maschinen_07_langflor_waschanlage.webp","titleI18n":{"de":"Maschinen 07 - Hochflor- & Shaggy-Waschanlage","tr":"Makine 07 - Shaggy & Uzun Tüylü Halı Yıkama","en":"Machine 07 - High-Pile & Shaggy Carpet Washer"},"capI18n":{"de":"Perfekte Pflege auch für dicke Hochflor- und Shaggy-Teppiche mit Edelstahl-Spülwalzen.","tr":"Kalın ve uzun tüylü shaggy halılar için paslanmaz merdaneli derin durulama.","en":"Ideal deep care for thick high-pile and shaggy rugs with stainless steel rinse rollers."}},
  {"id":"fp_maschinen_08","cat":"maschinen","src":"./assets/firmenfotos/maschinen_08_klimatrockner_geblaese.webp?v=439","fit":"cover","dlName":"CleanGo_maschinen_08_klimatrockner_geblaese.webp","titleI18n":{"de":"Maschinen 08 - Profi-Klimatrockner & Hochleistungsgebläse","tr":"Makine 08 - Profesyonel İklimlendirme & Kurutma Fanları","en":"Machine 08 - Professional Climate Dryer & High-Output Fans"},"capI18n":{"de":"Kontrollierte Warmluft- und Entfeuchtungstechnik trocknet Hochflor- und Wollteppiche schnell und geruchsfrei.","tr":"Kontrollü sıcak hava ve nem alma sistemi yün ve shaggy halıları hızlı ve kokusuz kurutur.","en":"Controlled warm-air dehumidification dries high-pile and wool carpets quickly and odor-free."}},
  {"id":"fp_maschinen_09","cat":"maschinen","src":"./assets/firmenfotos/maschinen_09_edelstahl_spuelwalze.webp?v=439","fit":"cover","dlName":"CleanGo_maschinen_09_edelstahl_spuelwalze.webp","titleI18n":{"de":"Maschinen 09 - Edelstahl-Spülwalze für Hochflorteppiche","tr":"Makine 09 - Shaggy Halılar İçin Paslanmaz Durulama Merdanesi","en":"Machine 09 - Stainless Steel Rinse Roller for High-Pile Rugs"},"capI18n":{"de":"Schonende Edelstahlwalzen spülen und glätten empfindliche Langflor- und Shaggy-Fasern gleichmäßig.","tr":"Paslanmaz merdaneler hassas uzun tüylü ve shaggy lifleri eşit şekilde durulayıp kabartır.","en":"Gentle stainless steel rollers rinse and groom delicate long-pile and shaggy fibers evenly."}},
  {"id":"fp_maschinen_10","cat":"maschinen","src":"./assets/firmenfotos/maschinen_10_buerstenstrasse_bioschaum.webp?v=439","fit":"cover","dlName":"CleanGo_maschinen_10_buerstenstrasse_bioschaum.webp","titleI18n":{"de":"Maschinen 10 - Bürstenstraße & Hochdruck-Spülbalken","tr":"Makine 10 - Fırça Hattı & Basınçlı Durulama Sistemi","en":"Machine 10 - Rotary Brush Line & High-Pressure Rinse Bar"},"capI18n":{"de":"Mehrstufige Rotationsbürsten und Spülbalken entfernen selbst hartnäckigen Tiefenschmutz faserschonend.","tr":"Çok aşamalı döner fırçalar ve durulama barı en inatçı derin kirleri liflere zarar vermeden temizler.","en":"Multi-stage rotary brushes and rinse jets lift stubborn deep-seated dirt gently from the fibers."}},
  {"id":"cg_fp_flyer_ablauf","cat":"flyer","src":"./assets/firmenfotos/flyer_01_teppich_ablauf.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_01_Teppichreinigung_Ablauf.webp","titleI18n":{"de":"Flyer 01 · Teppich-Ablauf (6 Schritte)","tr":"Broşür 01 · Halı Yıkama (6 Adım)","en":"Flyer 01 · Carpet Process (6 Steps)"},"capI18n":{"de":"Abholung bis Lieferung in 1–3 Werktagen: Biowäsche, Schleuder & Klimatrocknung.","tr":"1–3 iş gününde alım ve teslimat: Bio yıkama, sıkma ve kurutma süreci.","en":"Pickup to delivery in 1–3 business days: bio wash, spin & climate drying."}},
  {"id":"cg_fp_flyer_polster","cat":"flyer","src":"./assets/firmenfotos/flyer_02_polsterreinigung.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_02_Polsterreinigung_321.webp","titleI18n":{"de":"Flyer 02 · Polsterreinigung (3-2-1)","tr":"Broşür 02 · Koltuk Yıkama (6 Adım)","en":"Flyer 02 · Upholstery Care (6 Steps)"},"capI18n":{"de":"Schritt für Schritt: Absaugen, Einsprühen, Einbürsten, Dampf & Tiefenabsaugung.","tr":"Adım adım: Vakum, sprey, fırçalama, buhar ve derin kir çekimi.","en":"Step by step: vacuuming, spraying, brushing, steam & deep extraction."}},
  {"id":"cg_fp_flyer_leistungen","cat":"flyer","src":"./assets/firmenfotos/flyer_03_weitere_leistungen.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_03_Weitere_Leistungen.webp","titleI18n":{"de":"Flyer 03 · Weitere Leistungen","tr":"Broşür 03 · Diğer Hizmetler","en":"Flyer 03 · More Services"},"capI18n":{"de":"Gartenarbeit, Gebäude- & Büroreinigung, Winterdienst & Entrümpelung aus einer Hand.","tr":"Bahçe bakımı, bina ve ofis temizliği, kış hizmeti ve tahliye tek elden.","en":"Garden care, building & office cleaning, winter service & clearance."}},
  {"id":"cg_fp_flyer_01","cat":"flyer","src":"./assets/firmenfotos/flyer_01_teppich_premium.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_04_Teppichreinigung_Premium.webp","titleI18n":{"de":"Flyer 04 · Teppich Premium","tr":"Broşür 04 · Premium Halı","en":"Flyer 04 · Premium Carpet"},"capI18n":{"de":"Handwäsche, Reparatur, Motten-, Geruchs- & Fleckenentfernung.","tr":"El yıkaması, onarım, güve, koku ve leke çıkarma hizmetleri.","en":"Hand wash, restoration, moth, odor & stain removal overview."}},
  {"id":"cg_fp_flyer_02","cat":"flyer","src":"./assets/firmenfotos/flyer_02_winterdienst.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_05_Winterdienst_Berlin.webp","titleI18n":{"de":"Flyer 05 · Winterdienst Berlin","tr":"Broşür 05 · Kış Hizmeti","en":"Flyer 05 · Winter Service"},"capI18n":{"de":"Schneeräumung, Streudienst, Gehwege & Parkplätze in Berlin.","tr":"Berlin genelinde kar küreme, tuzlama, kaldırım ve otopark bakımı.","en":"Snow clearing, gritting, walkways & parking lots across Berlin."}},
  {"id":"cg_fp_flyer_03","cat":"flyer","src":"./assets/firmenfotos/flyer_03_teppich_rot.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_06_Teppichreinigung_Rot.webp","titleI18n":{"de":"Flyer 06 · Teppich (Rot)","tr":"Broşür 06 · Halı (Kırmızı)","en":"Flyer 06 · Carpet (Red)"},"capI18n":{"de":"Info-Flyer zu Waschprozess, Imprägnierung & Polsterreinigung.","tr":"Yıkama süreci, leke koruma ve koltuk temizliği bilgi broşürü.","en":"Info flyer on washing stages, stain guard & upholstery care."}},
  {"id":"cg_fp_flyer_04","cat":"flyer","src":"./assets/firmenfotos/flyer_04_teppich_blau.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_07_Ihr_Teppich_wie_neu.webp","titleI18n":{"de":"Flyer 07 - Ihr Teppich wie neu (Cleany)","tr":"Flyer 07 - Halınız Yeni Gibi (Cleany)","en":"Flyer 07 - Your Carpet Like New (Cleany)"},"capI18n":{"de":"Orient- & Wollteppiche wie neu: Farben wieder strahlend, Gerüche raus und Fasern frisch mit Cleany.","tr":"El dokuma ve yün halılar yeni gibi: canlı renkler, kötü kokular gider, Cleany ile taze temizlik.","en":"Oriental & wool carpets like new: vibrant colors restored, odors gone, fresh fibers with Cleany."}},
  {"id":"flyer_08_teppich_youareclean","cat":"flyer","src":"./assets/firmenfotos/flyer_08_teppich_youareclean.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_08_Abholung_Lieferung_Berlin.webp","titleI18n":{"de":"Flyer 08 - Abholung & Lieferung in Berlin","tr":"Flyer 08 - Berlin Alım & Teslimat Hizmeti","en":"Flyer 08 - Pickup & Delivery in Berlin"},"capI18n":{"de":"Bequeme Abholung & Lieferung in Berlin: Teppichreinigung, Fransenreparatur & Polsterreinigung.","tr":"Berlin genelinde rahat alım ve teslimat: halı yıkama, saçak tamiri ve koltuk temizliği.","en":"Convenient pickup & delivery in Berlin: carpet cleaning, fringe repair & upholstery care."}},
  {"id":"flyer_09_teppich_abholung","cat":"flyer","src":"./assets/firmenfotos/flyer_09_teppich_abholung.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_09_Teppichreinigung_Tiefenrein.webp","titleI18n":{"de":"Flyer 09 - Teppichreinigung (Tiefenrein)","tr":"Flyer 09 - Halı Yıkama (Derin Temizlik)","en":"Flyer 09 - Carpet Cleaning (Deep Clean)"},"capI18n":{"de":"Tiefenrein bis in die Faser, schonend gereinigt und frisch zurück – mit Cleany von Clean&Go Berlin.","tr":"Liflere kadar derin temizlik, nazik yıkama ve taze teslimat – Clean&Go Berlin Cleany ile.","en":"Deep-cleaned to the fibers, gently washed and returned fresh – with Cleany from Clean&Go Berlin."}},
  {"id":"flyer_10_teppich_orient","cat":"flyer","src":"./assets/firmenfotos/flyer_10_teppich_orient.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_10_Orient_Wollteppiche.webp","titleI18n":{"de":"Flyer 10 - Orient- & Wollteppiche","tr":"Flyer 10 - El Dokuma & Yün Halılar","en":"Flyer 10 - Oriental & Wool Carpets"},"capI18n":{"de":"Ihr Teppich wie neu: Farben wieder strahlend, Gerüche raus, Frische rein – inkl. Fransenreparatur.","tr":"Halınız yeni gibi: canlı renkler, ferah koku ve profesyonel saçak onarımı.","en":"Your carpet like new: vibrant colors, fresh scent and careful fringe repair."}},
  {"id":"flyer_11_teppich_classic","cat":"flyer","src":"./assets/firmenfotos/flyer_11_teppich_classic.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_11_Teppichreinigung_Classic.webp","titleI18n":{"de":"Flyer 11 - Teppichreinigung (Classic)","tr":"Flyer 11 - Halı Yıkama (Klasik)","en":"Flyer 11 - Carpet Cleaning (Classic)"},"capI18n":{"de":"Tiefenrein und schonend für Orient- & Wollteppiche: Farben & Fransen wie neu, Termin per WhatsApp.","tr":"El dokuma ve yün halılar için derin ve hassas yıkama: renkler ve saçaklar yeni gibi.","en":"Deep and gentle care for oriental & wool rugs: colors & fringes like new, book via WhatsApp."}},
  {"id":"flyer_12_neujahr_2027","cat":"flyer","src":"./assets/firmenfotos/flyer_12_neujahr_2027.webp?v=438","fit":"contain","dlName":"CleanGo_Flyer_12_Neujahr_2027.webp","titleI18n":{"de":"Flyer 12 - Neujahr 2027 (Alle Leistungen)","tr":"Flyer 12 - Mutlu Yıllar 2027 (Tüm Hizmetler)","en":"Flyer 12 - Happy New Year 2027 (All Services)"},"capI18n":{"de":"Guten Rutsch ins neue Jahr 2027: Vielen Dank für Ihr Vertrauen – alle 8 Clean&Go Berlin Leistungen.","tr":"Mutlu Yıllar 2027: Güveniniz için teşekkürler – Clean&Go Berlin tüm hizmetleriyle yanınızda.","en":"Happy New Year 2027: Thank you for your trust – all 8 Clean&Go Berlin services."}}
];

  var DB_NAME = "cg_v274_company_photos_db";
  var DB_STORE = "album";
  var LS_FALLBACK_KEY = "cg_v274_company_photos_ls";
  var LS_DELETED_KEY  = "cg_v275_deleted_static_fp";

  var albumItems = [];
  var activeSubCat = "all";
  var albumLoaded = false;
  var lbIdx = 0;
  var lbList = [];
  var replaceTargetId = null;
  var touchStartX = 0;

  var I18N = {
    de: {
      tabBa: "\ud83d\udcf8 Vorher / Nachher", tabBaMob: "\ud83d\udcf8 Vorher/Nachher",
      tabVid: "\ud83c\udfac Firmenvideos",    tabVidMob: "\ud83c\udfac Firmenvideos",
      tabFp: "\ud83d\uddbc\ufe0f Firmenfotos",  tabFpMob: "\ud83d\uddbc\ufe0f Firmenfotos",
      kicker: "FIRMENFOTOS", title: "Clean&Go Fotoalbum",
      cats: {
        all:       { d: "Alle",        m: "Alle" },
        firma:     { d: "Firma",       m: "Firma" },
        wagen:     { d: "Firmenwagen", m: "Wagen" },
        maschinen: { d: "Maschinen",   m: "Maschinen" },
        flyer:     { d: "Flyer",       m: "Flyer" }
      },
      cntAll: function(n){ return n === 1 ? "1 Foto" : (n + " Fotos"); },
      cntSub: function(sub, tot){ return sub + " von " + tot + " Fotos"; },
      tag: function(i){ return "Foto " + (i + 1); },
      btnDl: "\u2b07 Speichern", btnDlLong: "\u2b07 Bild herunterladen",
      btnWa: "\ud83d\udcac WhatsApp", btnWaLong: "\ud83d\udcac Per WhatsApp teilen",
      waShare: function(ttl, cap){
        return "Schau dir mal Clean&Go Berlin an (" + ttl + "):" + (cap ? ("\n" + cap) : "") + "\n\ud83d\udcde Tel./WhatsApp: 0176 87450322\n\ud83c\udf10 https://www.cleanandgo-berlin.de";
      },
      upBtn: "\ud83d\udcf7 Foto(s) hochladen",
      supHint: "Supervisor: L\u00e4dt direkt in den gew\u00e4hlten Unter-Tab hoch",
      emptyTitle: "Noch keine Fotos in dieser Kategorie",
      emptySub: "Hier erscheinen bald unsere echten Einblicke \u2013 vom Team \u00fcber die Teppichwaschhalle bis zu Fr\u00fcher & Heute.",
      editTitle: "Foto bearbeiten",
      lblCat: "Unter-Kategorie",
      lblTitle: "\u00dcberschrift",
      lblCap: "Kurzinfo (Desktop 1 Zeile / Mobil max. 2 Zeilen)",
      btnSave: "Speichern", btnCancel: "Abbrechen",
      confirmDel: "Dieses Foto wirklich aus dem Fotoalbum entfernen?"
    },
    tr: {
      tabBa: "\ud83d\udcf8 \u00d6nce / Sonra",      tabBaMob: "\ud83d\udcf8 \u00d6nce/Sonra",
      tabVid: "\ud83c\udfac Firma Videolar\u0131",    tabVidMob: "\ud83c\udfac Videolar",
      tabFp: "\ud83d\uddbc\ufe0f Firma Foto\u011fraflar\u0131", tabFpMob: "\ud83d\uddbc\ufe0f Foto\u011fraflar",
      kicker: "F\u0130RMA FOTO\u011eRAFLARI", title: "Clean&Go Foto\u011fraf Alb\u00fcm\u00fc",
      cats: {
        all:       { d: "T\u00fcm\u00fc",   m: "T\u00fcm\u00fc" },
        firma:     { d: "Firma",           m: "Firma" },
        wagen:     { d: "Ara\u00e7lar",    m: "Ara\u00e7lar" },
        maschinen: { d: "Makineler",       m: "Makine" },
        flyer:     { d: "Bro\u015f\u00fcr", m: "Bro\u015f\u00fcr" }
      },
      cntAll: function(n){ return n + " Foto\u011fraf"; },
      cntSub: function(sub, tot){ return sub + " / " + tot + " Foto\u011fraf"; },
      tag: function(i){ return "Foto " + (i + 1); },
      btnDl: "\u2b07 \u0130ndir", btnDlLong: "\u2b07 Foto\u011fraf\u0131 \u0130ndir",
      btnWa: "\ud83d\udcac WhatsApp", btnWaLong: "\ud83d\udcac WhatsApp ile Payla\u015f",
      waShare: function(ttl, cap){
        return "Clean&Go Berlin (" + ttl + "):" + (cap ? ("\n" + cap) : "") + "\n\ud83d\udcde Tel./WhatsApp: 0176 87450322\n\ud83c\udf10 https://www.cleanandgo-berlin.de";
      },
      upBtn: "\ud83d\udcf7 Foto\u011fraf Y\u00fckle",
      supHint: "Y\u00f6netici: Se\u00e7ili alt kategoriye do\u011frudan y\u00fckler",
      emptyTitle: "Bu kategoride hen\u00fcz foto\u011fraf yok",
      emptySub: "Yak\u0131nda ekibimizden ve hal\u0131 y\u0131kama tesisimizden ger\u00e7ek kareler eklenecektir.",
      editTitle: "Foto\u011fraf\u0131 D\u00fczenle",
      lblCat: "Alt Kategori", lblTitle: "Ba\u015fl\u0131k", lblCap: "K\u0131sa A\u00e7\u0131klama",
      btnSave: "Kaydet", btnCancel: "\u0130ptal",
      confirmDel: "Bu foto\u011fraf alb\u00fcmden silinsin mi?"
    },
    en: {
      tabBa: "\ud83d\udcf8 Before / After",    tabBaMob: "\ud83d\udcf8 Before/After",
      tabVid: "\ud83c\udfac Company Videos",   tabVidMob: "\ud83c\udfac Videos",
      tabFp: "\ud83d\uddbc\ufe0f Company Photos", tabFpMob: "\ud83d\uddbc\ufe0f Photos",
      kicker: "COMPANY PHOTOS", title: "Clean&Go Photo Album",
      cats: {
        all:       { d: "All",      m: "All" },
        firma:     { d: "Company",  m: "Company" },
        wagen:     { d: "Vans",     m: "Vans" },
        maschinen: { d: "Machines", m: "Machines" },
        flyer:     { d: "Flyers",   m: "Flyers" }
      },
      cntAll: function(n){ return n === 1 ? "1 Photo" : (n + " Photos"); },
      cntSub: function(sub, tot){ return sub + " of " + tot + " Photos"; },
      tag: function(i){ return "Photo " + (i + 1); },
      btnDl: "\u2b07 Save", btnDlLong: "\u2b07 Download Image",
      btnWa: "\ud83d\udcac WhatsApp", btnWaLong: "\ud83d\udcac Share via WhatsApp",
      waShare: function(ttl, cap){
        return "Check out Clean&Go Berlin (" + ttl + "):" + (cap ? ("\n" + cap) : "") + "\n\ud83d\udcde Tel./WhatsApp: 0176 87450322\n\ud83c\udf10 https://www.cleanandgo-berlin.de";
      },
      upBtn: "\ud83d\udcf7 Upload Photo(s)",
      supHint: "Supervisor: Uploads directly into the active sub-tab",
      emptyTitle: "No photos in this category yet",
      emptySub: "Real company insights from our team & carpet washing hall will appear here soon.",
      editTitle: "Edit Photo",
      lblCat: "Sub-Category", lblTitle: "Title", lblCap: "Short Caption",
      btnSave: "Save", btnCancel: "Cancel",
      confirmDel: "Remove this photo from the album?"
    }
  };

  function getLang(){
    var l = String((window.CG_I18N_V190 && window.CG_I18N_V190.getLang ? window.CG_I18N_V190.getLang() : document.documentElement.getAttribute("lang")) || "de").toLowerCase().slice(0, 2);
    return I18N[l] ? l : "de";
  }
  function T(){ return I18N[getLang()] || I18N.de; }
  function esc(s){ return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function toast(msg, isErr){ if (typeof window.showToast === "function") { try { window.showToast(msg, !!isErr); } catch (_) {} } }

  function getDeletedStaticSet(){
    try { var arr = JSON.parse(localStorage.getItem(LS_DELETED_KEY) || "[]"); return Array.isArray(arr) ? arr : []; } catch (_) { return []; }
  }
  function markStaticDeleted(id){
    try { var arr = getDeletedStaticSet(); if (arr.indexOf(id) === -1) { arr.push(id); localStorage.setItem(LS_DELETED_KEY, JSON.stringify(arr)); } } catch (_) {}
  }

  /* ================= 1) SPEICHER (INDEXEDDB + LOCALSTORAGE FALLBACK) ================= */
  function openDb(){
    return new Promise(function(resolve){
      if (!window.indexedDB) { resolve(null); return; }
      try {
        var req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = function(e){
          var db = e.target.result;
          if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE, { keyPath: "key" });
        };
        req.onsuccess = function(){ resolve(req.result); };
        req.onerror   = function(){ resolve(null); };
      } catch (_) { resolve(null); }
    });
  }
  function loadAlbumStore(){
    return openDb().then(function(db){
      if (!db) {
        try { var raw = localStorage.getItem(LS_FALLBACK_KEY); if (raw) { var a = JSON.parse(raw); if (Array.isArray(a)) return a; } } catch (_) {}
        return null;
      }
      return new Promise(function(resolve){
        try {
          var tx = db.transaction(DB_STORE, "readonly");
          var req = tx.objectStore(DB_STORE).get("items");
          req.onsuccess = function(){ resolve(req.result && Array.isArray(req.result.list) ? req.result.list : null); };
          req.onerror   = function(){ resolve(null); };
        } catch (_) { resolve(null); }
      });
    });
  }
  function saveAlbumStore(list){
    return openDb().then(function(db){
      if (!db) {
        try { localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(list)); } catch (_) { toast("Speicher voll.", true); }
        return;
      }
      return new Promise(function(resolve){
        try {
          var tx = db.transaction(DB_STORE, "readwrite");
          tx.objectStore(DB_STORE).put({ key: "items", list: list });
          tx.oncomplete = function(){ resolve(); };
          tx.onerror    = function(){ resolve(); };
        } catch (_) { resolve(); }
      });
    });
  }

  function inferCategory(item){
    if (item.cat && CAT_ORDER.indexOf(item.cat) > 0) return item.cat;
    var txt = String((item.id || "") + " " + (item.title || "") + " " + (item.src || "")).toLowerCase();
    if (/flyer|winterdienst|bro/.test(txt)) return "flyer";
    if (/wagen|auto|van|transporter|flotte/.test(txt)) return "wagen";
    if (/maschin|waschhalle|schleuder/.test(txt)) return "maschinen";
    return "firma";
  }

  function mergeDefaultsAndStored(stored){
    var deletedIds = getDeletedStaticSet();
    var out = [];
    var seen = {};
    if (Array.isArray(stored) && stored.length) {
      for (var i = 0; i < stored.length; i++) {
        var it = stored[i];
        if (!it || !it.src) continue;
        var defMatch = DEFAULT_COMPANY_PHOTOS.find(function(d){ return d.id === it.id; });
        if (defMatch) {
          it.cat       = it.cat || defMatch.cat;
          it.titleI18n = defMatch.titleI18n;
          it.capI18n   = defMatch.capI18n;
          it.fit       = it.fit || defMatch.fit;
          it.dlName    = it.dlName || defMatch.dlName;
        } else {
          it.cat = inferCategory(it);
        }
        out.push(it);
        seen[it.id || it.src] = true;
      }
    }
    var newFlyers = [];
    for (var s = 0; s < DEFAULT_COMPANY_PHOTOS.length; s++) {
      var d = DEFAULT_COMPANY_PHOTOS[s];
      if (deletedIds.indexOf(d.id) !== -1 || seen[d.id]) continue;
      var freshItem = {
        id: d.id, cat: d.cat, src: d.src, fit: d.fit, dlName: d.dlName,
        title: "", caption: "",
        titleI18n: d.titleI18n, capI18n: d.capI18n,
        isStatic: true
      };
      if (d.id === "cg_fp_flyer_ablauf" || d.id === "cg_fp_flyer_polster" || d.id === "cg_fp_flyer_leistungen") newFlyers.push(freshItem);
      else out.push(freshItem);
    }
    if (newFlyers.length) {
      var firstOldFlyer = out.findIndex(function(x){ return x && x.id === "cg_fp_flyer_01"; });
      if (firstOldFlyer >= 0) Array.prototype.splice.apply(out, [firstOldFlyer, 0].concat(newFlyers));
      else out = out.concat(newFlyers);
    }
    return out;
  }

  function getItemTitle(item, idx){
    if (item.title && item.title.trim()) return item.title.trim();
    var lg = getLang();
    if (item.titleI18n && item.titleI18n[lg]) return item.titleI18n[lg];
    if (item.titleI18n && item.titleI18n.de)  return item.titleI18n.de;
    return T().tag(idx);
  }
  function getItemCaption(item){
    if (item.caption && item.caption.trim()) return item.caption.trim();
    var lg = getLang();
    
    var rawCap = (item.capI18n && item.capI18n[lg]) || (item.capI18n && item.capI18n.de) || ""; return (typeof window.__cgGlueTypography === "function") ? window.__cgGlueTypography(rawCap) : rawCap;
    return "";
  }
  /* V320_SYNC_DEFAULTS */
  function syncStaticDefaultsV320(list){
    if (!Array.isArray(list)) return DEFAULT_COMPANY_PHOTOS.slice();
    var defMap = {};
    DEFAULT_COMPANY_PHOTOS.forEach(function(d){ defMap[d.id] = d; });
    var merged = list.map(function(it){
      if (it && it.id && defMap[it.id] && !it.userEdited) {
        var d = defMap[it.id];
        return Object.assign({}, it, { cat: d.cat, src: d.src, dlName: d.dlName, titleI18n: d.titleI18n, capI18n: d.capI18n, title: "", caption: "" });
      }
      return it;
    });
    var have = {}; merged.forEach(function(it){ if (it && it.id) have[it.id] = true; });
    var del = getDeletedStaticSet();
    DEFAULT_COMPANY_PHOTOS.forEach(function(d){ if (!have[d.id] && del.indexOf(d.id) === -1) merged.push(Object.assign({}, d)); });
    var ord = { firma: 1, wagen: 2, maschinen: 3, flyer: 4 };
    function sNum(x){ var t = String((x && x.titleI18n && x.titleI18n.de) || (x && x.title) || ""); var m = t.match(/^(?:Firma|Firmenwagen|Maschinen|Maschine|Flyer)\s*0?(\d{1,2})\b/i); return m ? parseInt(m[1], 10) : 999; }
    merged.sort(function(a, b){ var ca = ord[a.cat] || 9, cb = ord[b.cat] || 9; if (ca !== cb) return ca - cb; return sNum(a) - sNum(b); });
    return merged;
  }
  function getFilteredItems(){
    if (albumItems && albumItems.length && !albumItems.__v320Synced) { albumItems = syncStaticDefaultsV320(albumItems); albumItems.__v320Synced = true; }
    if (activeSubCat === "all") return albumItems.slice();
    return albumItems.filter(function(it){ return inferCategory(it) === activeSubCat; });
  }

  /* ================= 2) BILD HERUNTERLADEN & PER WHATSAPP AN FREUND TEILEN ================= */
  function makeCleanFilename(item, idx){
    if (item.dlName) return String(item.dlName).split("?")[0].split("#")[0].split("/").pop();
    var safe = getItemTitle(item, idx).replace(/[^a-zA-Z0-9\u00c4\u00d6\u00dc\u00e4\u00f6\u00fc\u00df_-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 42) || ("Foto_" + (idx + 1));
    var ext = /\.png/i.test(item.src) ? ".png" : (/\.webp/i.test(item.src) ? ".webp" : ".jpg");
    return "CleanGo_" + safe + ext;
  }

  function downloadPhotoItem(item, idx){
    if (!item || !item.src) return;
    var fname = makeCleanFilename(item, idx);
    var triggerLink = function(href){
      var a = document.createElement("a");
      a.href = href;
      a.download = fname;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      setTimeout(function(){ try { a.remove(); } catch (_) {} }, 120);
    };
    if (item.src.indexOf("data:") === 0) {
      triggerLink(item.src);
      toast("Download gestartet: " + fname);
      return;
    }
    fetch(item.src).then(function(r){ return r.blob(); }).then(function(blob){
      var url = URL.createObjectURL(blob);
      triggerLink(url);
      toast("Download gestartet: " + fname);
      setTimeout(function(){ try { URL.revokeObjectURL(url); } catch (_) {} }, 4000);
    }).catch(function(){
      triggerLink(item.src);
      toast("Download gestartet: " + fname);
    });
  }

  function sharePhotoWhatsApp(item, idx){
    if (!item) return;
    var ttl = getItemTitle(item, idx);
    var cap = getItemCaption(item);
    var msg = T().waShare(ttl, cap);
    var openWaFallback = function(){
      window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
    };
    /* Auf modernen Handys direkt Bilddatei + Text teilen (z. B. direkt in WhatsApp an einen Freund!) */
    if (navigator.share && navigator.canShare) {
      fetch(item.src).then(function(r){ return r.blob(); }).then(function(blob){
        var fname = makeCleanFilename(item, idx);
        var file = new File([blob], fname, { type: blob.type || "image/webp" });
        if (navigator.canShare({ files: [file] })) {
          return navigator.share({ files: [file], title: "Clean&Go Berlin \u2013 " + ttl, text: msg });
        }
        openWaFallback();
      }).catch(function(err){
        if (err && err.name === "AbortError") return;
        openWaFallback();
      });
    } else {
      openWaFallback();
    }
  }

  function compressPhotoFile(file, maxSide){
    return new Promise(function(resolve){
      var reader = new FileReader();
      reader.onload = function(){
        var raw = String(reader.result || "");
        if (!raw) { resolve(""); return; }
        var img = new Image();
        img.onload = function(){
          try {
            var w = img.naturalWidth || img.width || 1200;
            var h = img.naturalHeight || img.height || 900;
            var scale = Math.min(1, (maxSide || 1600) / Math.max(w, h));
            var cw = Math.max(1, Math.round(w * scale));
            var ch = Math.max(1, Math.round(h * scale));
            var cv = document.createElement("canvas");
            cv.width = cw; cv.height = ch;
            cv.getContext("2d").drawImage(img, 0, 0, cw, ch);
            resolve(cv.toDataURL("image/jpeg", 0.86));
          } catch (_) { resolve(raw); }
        };
        img.onerror = function(){ resolve(raw); };
        img.src = raw;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ================= 3) 3-HAUPT-TABS EINZEILIG ERZWINGEN & TAB-SWITCH ================= */
  function enforceSingleRowMediaTabs(){
    var bar = document.getElementById("cgMediaFilter");
    if (!bar) return;
    var isMob = (window.innerWidth || document.documentElement.clientWidth || 1024) <= 820;
    bar.style.setProperty("display", "grid", "important");
    bar.style.setProperty("grid-template-columns", isMob ? "1.16fr 0.96fr 0.90fr" : "repeat(3, minmax(0, 1fr))", "important");
    bar.style.setProperty("gap", isMob ? "5px" : "10px", "important");
    bar.style.setProperty("flex-wrap", "nowrap", "important");
    bar.style.setProperty("width", "100%", "important");
    var btns = bar.querySelectorAll(".cat-tab");
    for (var i = 0; i < btns.length; i++) {
      btns[i].style.setProperty("grid-column", "auto", "important");
      btns[i].style.setProperty("width", "100%", "important");
      btns[i].style.setProperty("min-width", "0", "important");
      btns[i].style.setProperty("max-width", "none", "important");
      btns[i].style.setProperty("flex", "none", "important");
    }
  }

  function setMediaTabMode(mode){
    var bar = document.getElementById("cgMediaFilter");
    var vPhotos = document.getElementById("cgPhotosView");
    var vVideos = document.getElementById("cgVideosView");
    var vComp   = document.getElementById("cgCompanyPhotosView");
    if (!bar || !vComp) return;
    var tabs = bar.querySelectorAll(".cat-tab[data-v74mode]");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle("is-active", tabs[i].getAttribute("data-v74mode") === mode);
    }
    if (mode === "company-photos") {
      if (vPhotos) vPhotos.classList.add("is-hidden");
      if (vVideos) {
        vVideos.classList.add("is-hidden");
        var vids = vVideos.querySelectorAll("video");
        for (var v = 0; v < vids.length; v++) { try { vids[v].pause(); } catch (_) {} }
      }
      vComp.classList.remove("is-hidden");
      renderSubTabs();
      renderAlbumGrid();
    } else {
      vComp.classList.add("is-hidden");
    }
  }

  function syncTabLabelsAndHead(){
    var tr = T();
    var isMob = (window.innerWidth || document.documentElement.clientWidth || 1024) <= 640;
    var bar = document.getElementById("cgMediaFilter");
    if (bar) {
      var bBa  = bar.querySelector("[data-v74mode=\"photos\"]");
      var bVid = bar.querySelector("[data-v74mode=\"videos\"]");
      var bFp  = bar.querySelector("[data-v74mode=\"company-photos\"]");
      var tBa  = isMob ? tr.tabBaMob  : tr.tabBa;
      var tVid = isMob ? tr.tabVidMob : tr.tabVid;
      var tFp  = isMob ? tr.tabFpMob  : tr.tabFp;
      if (bBa  && bBa.textContent  !== tBa)  bBa.textContent  = tBa;
      if (bVid && bVid.textContent !== tVid) bVid.textContent = tVid;
      if (bFp  && bFp.textContent  !== tFp)  bFp.textContent  = tFp;
    }
    enforceSingleRowMediaTabs();
    var setT = function(id, val){ var e = document.getElementById(id); if (e && e.textContent !== val) e.textContent = val; };
    setT("cgFpKicker", tr.kicker);
    setT("cgFpTitle",  tr.title);
    setT("cgFpUpTxt", tr.upBtn);
    setT("cgFpSupHint", tr.supHint);
    renderSubTabs();
  }

  /* ================= 4) UNTER-TABS & GALERIE RENDERN ================= */
  function renderSubTabs(){
    var host = document.getElementById("cgFpSubTabs");
    if (!host) return;
    var tr = T();
    var counts = { all: albumItems.length, firma: 0, wagen: 0, maschinen: 0, flyer: 0 };
    for (var i = 0; i < albumItems.length; i++) {
      var c = inferCategory(albumItems[i]);
      if (typeof counts[c] === "number") counts[c]++;
    }
    host.innerHTML = CAT_ORDER.map(function(cat){
      var lbl = tr.cats[cat] || { d: cat, m: cat };
      var act = (activeSubCat === cat) ? " is-active" : "";
      return "<button type=\"button\" class=\"cg-fp-subtab" + act + "\" data-fp-cat=\"" + cat + "\" data-fp-sub=\"" + cat + "\">" +
               "<span class=\"cg-fp-st-dot\"></span>" +
               "<span class=\"cg-fp-st-desk\">" + esc(lbl.d) + "</span>" +
               "<span class=\"cg-fp-st-mob\">" + esc(lbl.m) + "</span>" +
               "<span class=\"cg-fp-st-cnt\">" + counts[cat] + "</span>" +
             "</button>";
    }).join("");

    var cntBadge = document.getElementById("cgFpCountBadge");
    if (cntBadge) {
      cntBadge.setAttribute("data-fp-cat", activeSubCat);
      cntBadge.textContent = (activeSubCat === "all")
        ? tr.cntAll(albumItems.length)
        : tr.cntSub(counts[activeSubCat] || 0, albumItems.length);
    }
  }

  function renderAlbumGrid(){
    var grid = document.getElementById("cgFpGrid");
    if (!grid) return;
    var tr = T();
    var filtered = getFilteredItems();
    renderSubTabs();

    if (!filtered.length) {
      grid.innerHTML = "" +
        "<div class=\"cg-fp-empty\" data-fp-cat=\"" + esc(activeSubCat) + "\">" +
          "<div class=\"cg-fp-empty-ico\">\ud83d\udcf8</div>" +
          "<div class=\"cg-fp-empty-t\">" + esc(tr.emptyTitle) + "</div>" +
          "<div class=\"cg-fp-empty-s\">" + esc(tr.emptySub) + "</div>" +
        "</div>";
      return;
    }

    grid.innerHTML = filtered.map(function(item, i){
      var cat = inferCategory(item);
      var tag = tr.tag(i);
      var ttl = getItemTitle(item, i);
      var cap = getItemCaption(item);
      var fitCls = (item.fit === "cover") ? " is-cover" : "";
      return "" +
        "<article class=\"cg-fp-card\" data-fp-cat=\"" + esc(cat) + "\" data-fpid=\"" + esc(item.id) + "\">" +
          "<div class=\"cg-fp-card-top\">" +
            "<span class=\"cg-fp-num\">" + esc(tag) + "</span>" +
            "<span class=\"cg-fp-card-title\" title=\"" + esc(ttl) + "\">" + esc(ttl) + "</span>" +
          "</div>" +
          "<button type=\"button\" class=\"cg-fp-thumb-btn" + fitCls + "\" data-fpopen=\"" + i + "\" aria-label=\"" + esc(tag + ": " + ttl) + "\">" +
            "<img src=\"" + esc(item.src) + "\" alt=\"" + esc(ttl) + "\" loading=\"lazy\" decoding=\"async\">" +
          "</button>" +
          (cap ? ("<div class=\"cg-fp-card-cap\" title=\"" + esc(cap) + "\">" + esc(cap) + "</div>") : "") +
          "<div class=\"cg-fp-actions\">" +
            "<button type=\"button\" class=\"cg-fp-abtn cg-fp-abtn-dl\" data-fpdl=\"" + i + "\" title=\"" + esc(tr.btnDlLong) + "\">" + esc(tr.btnDl) + "</button>" +
            "<button type=\"button\" class=\"cg-fp-abtn cg-fp-abtn-wa\" data-fpwa=\"" + i + "\" title=\"" + esc(tr.btnWaLong) + "\">" + esc(tr.btnWa) + "</button>" +
          "</div>" +
          "<div class=\"cg-fp-card-sup\">" +
            "<button type=\"button\" class=\"cg-fp-sbtn\" data-fpact=\"left\" data-fpid=\"" + esc(item.id) + "\" title=\"Nach links\">\u25c0</button>" +
            "<button type=\"button\" class=\"cg-fp-sbtn\" data-fpact=\"right\" data-fpid=\"" + esc(item.id) + "\" title=\"Nach rechts\">\u25b6</button>" +
            "<button type=\"button\" class=\"cg-fp-sbtn\" data-fpact=\"edit\" data-fpid=\"" + esc(item.id) + "\" title=\"Titel & Kategorie bearbeiten\">\u270f\ufe0f</button>" +
            "<button type=\"button\" class=\"cg-fp-sbtn\" data-fpact=\"replace\" data-fpid=\"" + esc(item.id) + "\" title=\"Bild ersetzen\">\ud83d\udd04</button>" +
            "<button type=\"button\" class=\"cg-fp-sbtn cg-fp-sbtn-del\" data-fpact=\"del\" data-fpid=\"" + esc(item.id) + "\" title=\"L\u00f6schen\">\ud83d\uddd1\ufe0f</button>" +
          "</div>" +
        "</article>";
    }).join("");
  }

  function mountCompanyPhotosTab(){
    var bar = document.getElementById("cgMediaFilter");
    var baPanel = document.querySelector("#ergebnisse [data-frame-id=\"frame-ba\"]");
    if (!bar || !baPanel) return;

    if (!bar.querySelector("[data-v74mode=\"company-photos\"]")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-tab";
      btn.id = "cgTabCompanyPhotos";
      btn.setAttribute("data-v74mode", "company-photos");
      btn.textContent = T().tabFp;
      bar.appendChild(btn);
    }

    if (!document.getElementById("cgCompanyPhotosView")) {
      var view = document.createElement("div");
      view.id = "cgCompanyPhotosView";
      view.className = "is-hidden";
      view.innerHTML = "" +
        "<div class=\"cg-fp-supbar\" aria-label=\"Supervisor Fotoalbum\">" +
          "<label class=\"cg-fp-upbtn\"><input type=\"file\" id=\"cgFpDirectUp\" accept=\"image/*\" multiple style=\"display:none\"><span id=\"cgFpUpTxt\"></span></label>" +
          "<input type=\"file\" id=\"cgFpReplaceUp\" accept=\"image/*\" style=\"display:none\">" +
          "<span class=\"cg-fp-suphint\" id=\"cgFpSupHint\"></span>" +
        "</div>" +
        "<div class=\"cg-fp-head\">" +
          "<div>" +
            "<div class=\"cg-fp-kicker\" id=\"cgFpKicker\" data-edit-id=\"fp-block-kicker\"></div>" +
            "<h3 class=\"cg-fp-title\" id=\"cgFpTitle\" data-edit-id=\"fp-block-title\"></h3>" +
          "</div>" +
          "<span class=\"cg-fp-count\" id=\"cgFpCountBadge\" data-fp-cat=\"all\"></span>" +
        "</div>" +
        "<div class=\"cg-fp-subtabs\" id=\"cgFpSubTabs\" role=\"tablist\" aria-label=\"Foto-Kategorien\"></div>" +
        "<div class=\"cg-fp-grid\" id=\"cgFpGrid\"></div>";
      baPanel.appendChild(view);

      /* Klick auf Unter-Tabs */
      var subHost = document.getElementById("cgFpSubTabs");
      if (subHost) {
        subHost.addEventListener("click", function(e){
          var st = e.target && e.target.closest ? e.target.closest("[data-fp-sub]") : null;
          if (!st) return;
          activeSubCat = st.getAttribute("data-fp-sub") || "all";
          renderAlbumGrid();
        });
      }

      /* Klick auf Karte: Lightbox, Download, WhatsApp oder Supervisor-Aktionen */
      var grid = document.getElementById("cgFpGrid");
      if (grid) {
        grid.addEventListener("click", function(e){
          var filtered = getFilteredItems();
          var dlBtn = e.target && e.target.closest ? e.target.closest("[data-fpdl]") : null;
          if (dlBtn) {
            e.stopPropagation();
            var di = parseInt(dlBtn.getAttribute("data-fpdl"), 10) || 0;
            if (filtered[di]) downloadPhotoItem(filtered[di], di);
            return;
          }
          var waBtn = e.target && e.target.closest ? e.target.closest("[data-fpwa]") : null;
          if (waBtn) {
            e.stopPropagation();
            var wi = parseInt(waBtn.getAttribute("data-fpwa"), 10) || 0;
            if (filtered[wi]) sharePhotoWhatsApp(filtered[wi], wi);
            return;
          }
          var openBtn = e.target && e.target.closest ? e.target.closest("[data-fpopen]") : null;
          if (openBtn) {
            var oi = parseInt(openBtn.getAttribute("data-fpopen"), 10) || 0;
            openLightbox(filtered, oi);
            return;
          }
          var actBtn = e.target && e.target.closest ? e.target.closest("[data-fpact]") : null;
          if (!actBtn) return;
          e.stopPropagation();
          var act = actBtn.getAttribute("data-fpact");
          var id  = actBtn.getAttribute("data-fpid");
          var idx = albumItems.findIndex(function(x){ return x.id === id; });
          if (idx < 0) return;
          if (act === "left" && idx > 0) {
            var tmpL = albumItems[idx - 1]; albumItems[idx - 1] = albumItems[idx]; albumItems[idx] = tmpL;
            saveAlbumStore(albumItems).then(renderAlbumGrid);
          } else if (act === "right" && idx < albumItems.length - 1) {
            var tmpR = albumItems[idx + 1]; albumItems[idx + 1] = albumItems[idx]; albumItems[idx] = tmpR;
            saveAlbumStore(albumItems).then(renderAlbumGrid);
          } else if (act === "edit") {
            openPhotoMetaEditor(id, idx);
          } else if (act === "replace") {
            replaceTargetId = id;
            var rep = document.getElementById("cgFpReplaceUp");
            if (rep) rep.click();
          } else if (act === "del") {
            if (!confirm(T().confirmDel)) return;
            var rem = albumItems.splice(idx, 1)[0];
            if (rem && rem.isStatic) markStaticDeleted(rem.id);
            saveAlbumStore(albumItems).then(function(){ renderAlbumGrid(); toast("Foto entfernt."); });
          }
        });
      }

      /* Supervisor-Upload direkt in den aktiven Unter-Tab */
      var upIn = document.getElementById("cgFpDirectUp");
      if (upIn) {
        upIn.addEventListener("change", function(){
          var files = Array.prototype.slice.call(upIn.files || []);
          upIn.value = "";
          if (!files.length) return;
          var targetCat = (activeSubCat === "all") ? "firma" : activeSubCat;
          Promise.all(files.map(function(f){
            return compressPhotoFile(f, 1600).then(function(dataUrl){
              var cleanName = String(f.name || "").replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
              return { id: "fp_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7), cat: targetCat, src: dataUrl, fit: (targetCat === "flyer" ? "contain" : "cover"), title: cleanName, caption: "" };
            });
          })).then(function(added){
            added.forEach(function(it){ if (it.src) albumItems.push(it); });
            saveAlbumStore(albumItems).then(function(){
              renderAlbumGrid();
              toast(added.length + (added.length === 1 ? " Foto hinzugef\u00fcgt!" : " Fotos hinzugef\u00fcgt!"));
            });
          });
        });
      }
      var repIn = document.getElementById("cgFpReplaceUp");
      if (repIn) {
        repIn.addEventListener("change", function(){
          var f = repIn.files && repIn.files[0];
          repIn.value = "";
          if (!f || !replaceTargetId) return;
          var tid = replaceTargetId; replaceTargetId = null;
          compressPhotoFile(f, 1600).then(function(dataUrl){
            if (!dataUrl) return;
            for (var i = 0; i < albumItems.length; i++) {
              if (albumItems[i].id === tid) { albumItems[i].src = dataUrl; break; }
            }
            saveAlbumStore(albumItems).then(function(){ renderAlbumGrid(); toast("Foto ersetzt!"); });
          });
        });
      }
    }

    if (bar.dataset.v276Wired !== "1") {
      bar.dataset.v276Wired = "1";
      bar.addEventListener("click", function(e){
        var btn = e.target && e.target.closest ? e.target.closest(".cat-tab[data-v74mode]") : null;
        if (!btn) return;
        var mode = btn.getAttribute("data-v74mode");
        if (mode === "company-photos") {
          e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
          setMediaTabMode("company-photos");
        } else {
          setMediaTabMode(mode);
        }
      }, true);
    }

    syncTabLabelsAndHead();
    renderAlbumGrid();
  }

  /* ================= 5) SUPERVISOR EDITOR (TITEL, KURZINFO & KATEGORIE) ================= */
  function openPhotoMetaEditor(id, idx){
    var item = albumItems.find(function(x){ return x.id === id; });
    if (!item) return;
    var tr = T();
    var curCat = inferCategory(item);
    var m = document.getElementById("cgFpEditModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "cgFpEditModal";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      document.body.appendChild(m);
    }
    var catOpts = ["firma", "wagen", "maschinen", "flyer"].map(function(c){
      return "<option value=\"" + c + "\"" + (curCat === c ? " selected" : "") + ">" + esc((tr.cats[c] && tr.cats[c].d) || c) + "</option>";
    }).join("");
    m.innerHTML = "" +
      "<div class=\"cg-fpe-box\">" +
        "<h4>\u270f\ufe0f " + esc(tr.editTitle) + "</h4>" +
        "<div class=\"cg-fpe-fld\"><label>" + esc(tr.lblCat) + "</label><select id=\"cgFpeCat\">" + catOpts + "</select></div>" +
        "<div class=\"cg-fpe-fld\"><label>" + esc(tr.lblTitle) + "</label><input id=\"cgFpeTitle\" type=\"text\" value=\"" + esc(getItemTitle(item, idx)) + "\"></div>" +
        "<div class=\"cg-fpe-fld\"><label>" + esc(tr.lblCap) + "</label><textarea id=\"cgFpeCap\" rows=\"2\">" + esc(getItemCaption(item)) + "</textarea></div>" +
        "<div class=\"cg-fpe-acts\">" +
          "<button type=\"button\" class=\"cg-fpe-btn cg-fpe-cancel\" id=\"cgFpeCancel\">" + esc(tr.btnCancel) + "</button>" +
          "<button type=\"button\" class=\"cg-fpe-btn cg-fpe-save\" id=\"cgFpeSave\">" + esc(tr.btnSave) + "</button>" +
        "</div>" +
      "</div>";
    var closeFn = function(){ m.classList.remove("is-open"); };
    m.onclick = function(e){ if (e.target === m) closeFn(); };
    document.getElementById("cgFpeCancel").onclick = closeFn;
    document.getElementById("cgFpeSave").onclick = function(){
      item.cat     = document.getElementById("cgFpeCat").value || "firma";
      item.title   = document.getElementById("cgFpeTitle").value.trim();
      item.caption = document.getElementById("cgFpeCap").value.trim();
      saveAlbumStore(albumItems).then(function(){ renderAlbumGrid(); closeFn(); toast("Foto-Daten gespeichert!"); });
    };
    m.classList.add("is-open");
  }

  /* ================= 6) VOLLBILD-GALERIE LIGHTBOX (MIT DOWNLOAD & WHATSAPP) ================= */
  function renderLightbox(){
    var lb = document.getElementById("cgFpLightbox");
    if (!lb || !lbList.length) return;
    lbIdx = ((lbIdx % lbList.length) + lbList.length) % lbList.length;
    var item = lbList[lbIdx];
    var cat  = inferCategory(item);
    var tr   = T();
    var tag  = tr.tag(lbIdx);
    var ttl  = getItemTitle(item, lbIdx);
    var cap  = getItemCaption(item);
    lb.setAttribute("data-fp-cat", cat);
    var badge = document.getElementById("cgFplNum");
    var title = document.getElementById("cgFplTitle");
    var img   = document.getElementById("cgFplImg");
    var capEl = document.getElementById("cgFplCap");
    var prev  = document.getElementById("cgFplPrev");
    var next  = document.getElementById("cgFplNext");
    var dlBtn = document.getElementById("cgFplDl");
    var waBtn = document.getElementById("cgFplWa");
    if (badge) badge.textContent = tag + " / " + lbList.length;
    if (title) title.textContent = ttl;
    if (img)   { img.src = item.src; img.alt = ttl; }
    if (capEl) capEl.textContent = cap;
    if (dlBtn) dlBtn.textContent = tr.btnDlLong;
    if (waBtn) waBtn.textContent = tr.btnWaLong;
    var multi = lbList.length > 1;
    if (prev) prev.style.display = multi ? "inline-flex" : "none";
    if (next) next.style.display = multi ? "inline-flex" : "none";
  }

  function openLightbox(list, idx){
    if (!list || !list.length) return;
    lbList = list.slice();
    lbIdx = idx || 0;
    var lb = document.getElementById("cgFpLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "cgFpLightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.innerHTML = "" +
        "<div class=\"cg-fpl-top\">" +
          "<div class=\"cg-fpl-meta\"><span class=\"cg-fp-num\" id=\"cgFplNum\"></span><span class=\"cg-fpl-title\" id=\"cgFplTitle\"></span></div>" +
          "<button type=\"button\" class=\"cg-fpl-close\" id=\"cgFplClose\" aria-label=\"Schlie\u00dfen\">&times;</button>" +
        "</div>" +
        "<div class=\"cg-fpl-stage\">" +
          "<button type=\"button\" class=\"cg-fpl-nav cg-fpl-prev\" id=\"cgFplPrev\" aria-label=\"Vorheriges Foto\">\u2039</button>" +
          "<img id=\"cgFplImg\" src=\"\" alt=\"\">" +
          "<button type=\"button\" class=\"cg-fpl-nav cg-fpl-next\" id=\"cgFplNext\" aria-label=\"N\u00e4chstes Foto\">\u203a</button>" +
        "</div>" +
        "<div class=\"cg-fpl-cap\" id=\"cgFplCap\"></div>" +
        "<div class=\"cg-fpl-foot\">" +
          "<button type=\"button\" class=\"cg-fp-abtn cg-fp-abtn-dl\" id=\"cgFplDl\"></button>" +
          "<button type=\"button\" class=\"cg-fp-abtn cg-fp-abtn-wa\" id=\"cgFplWa\"></button>" +
        "</div>";
      document.body.appendChild(lb);
      var closeLb = function(){ lb.classList.remove("is-open"); };
      document.getElementById("cgFplClose").onclick = closeLb;
      lb.addEventListener("click", function(e){ if (e.target === lb) closeLb(); });
      document.getElementById("cgFplPrev").onclick = function(e){ e.stopPropagation(); lbIdx--; renderLightbox(); };
      document.getElementById("cgFplNext").onclick = function(e){ e.stopPropagation(); lbIdx++; renderLightbox(); };
      document.getElementById("cgFplDl").onclick   = function(e){ e.stopPropagation(); if (lbList[lbIdx]) downloadPhotoItem(lbList[lbIdx], lbIdx); };
      document.getElementById("cgFplWa").onclick   = function(e){ e.stopPropagation(); if (lbList[lbIdx]) sharePhotoWhatsApp(lbList[lbIdx], lbIdx); };
      lb.addEventListener("touchstart", function(e){ if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", function(e){
        if (!e.changedTouches || !e.changedTouches[0]) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45 && lbList.length > 1) { lbIdx += (dx < 0 ? 1 : -1); renderLightbox(); }
      }, { passive: true });
      document.addEventListener("keydown", function(e){
        if (!lb.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLb();
        else if (e.key === "ArrowLeft"  && lbList.length > 1) { lbIdx--; renderLightbox(); }
        else if (e.key === "ArrowRight" && lbList.length > 1) { lbIdx++; renderLightbox(); }
      });
    }
    renderLightbox();
    lb.classList.add("is-open");
  }

  /* ================= 7) BOOT, RESIZE & SPRACH-SYNC ================= */
  function bootV276(){
    loadAlbumStore().then(function(stored){
      albumItems = mergeDefaultsAndStored(stored);
      albumLoaded = true;
      mountCompanyPhotosTab();
    });
    setTimeout(function(){ if (albumLoaded) { mountCompanyPhotosTab(); enforceSingleRowMediaTabs(); } }, 450);
    setTimeout(function(){ if (albumLoaded) { mountCompanyPhotosTab(); enforceSingleRowMediaTabs(); } }, 1400);
    window.addEventListener("resize", function(){ syncTabLabelsAndHead(); }, { passive: true });

    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){
        setTimeout(function(){ syncTabLabelsAndHead(); renderAlbumGrid(); }, 50);
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV276);
  else bootV276();
})();
;

/* === MODULE: cleango-v277-extra-services.js === */
/* Clean&Go Berlin - Extra Leistungen 2-Tab Showcase Runtime (v277) */
(function(){
  "use strict";
  if (window.__cgV277ExtraServicesActive) return;
  window.__cgV277ExtraServicesActive = true;

  var PO_STORE_KEY = "cg_v277_polster_cfg";
  var activeExtraTab = "polster"; /* Polsterreinigung an Position 1 standardmaessig aktiv! */
  var poCalcOpen = false;
  var poLbIdx = 0;
  var poTouchX = 0;

  var PO_PHOTOS = [
    {
      step: "1",
      src: "./assets/services/polster_v281_01_absaugen.webp?v=430",
      dlName: "CleanGo_Polsterreinigung_01_Trocken_Absaugen.webp",
      t: { de: "Trocken absaugen", tr: "Kuru vakumlama", en: "Dry vacuuming" },
      c: {
        de: "Kr\u00fcmel & Staub gr\u00fcndlich aus tiefen Ritzen & N\u00e4hten absaugen.",
        tr: "Derin aralardaki toz ve k\u0131r\u0131nt\u0131lar\u0131n g\u00fc\u00e7l\u00fc vakumla al\u0131nmas\u0131.",
        en: "Deep dry vacuuming of dust & crumbs from seams & crevices."
      }
    },
    {
      step: "2\u20133",
      src: "./assets/services/polster_v281_02_kombi.webp?v=430",
      dlName: "CleanGo_Polsterreinigung_02_Einspruehen_Einbuersten.webp",
      t: { de: "Einspr\u00fchen & Einb\u00fcrsten", tr: "Sprey & F\u0131r\u00e7alama", en: "Spray & Brushing" },
      c: {
        de: "Bio-Reiniger auftragen, sanft einb\u00fcrsten & tief absaugen.",
        tr: "Bio temizleyici uygulama, nazik f\u0131r\u00e7alama ve derin \u00e7ekim.",
        en: "Applying bio-cleaner, gentle brushing & deep extraction."
      }
    },
    {
      step: "4",
      src: "./assets/services/polster_v281_03_dampf.webp?v=430",
      dlName: "CleanGo_Polsterreinigung_03_Dampfreinigung.webp",
      t: { de: "Dampfreinigung", tr: "Buharl\u0131 temizlik", en: "Steam cleaning" },
      c: {
        de: "Hygienischer Hei\u00dfdampf gegen Keime, Milben & Ger\u00fcche.",
        tr: "Mikrop, akar ve kokulara kar\u015f\u0131 hijyenik buhar uygulamas\u0131.",
        en: "Hygienic hot steam against germs, mites & deep odors."
      }
    },
    {
      step: "5",
      src: "./assets/services/polster_v281_04_sitz.webp?v=430",
      dlName: "CleanGo_Polsterreinigung_04_Tiefenabsaugung_Sitz.webp",
      t: { de: "Tiefenabsaugung \u00b7 Sitz", tr: "Derin \u00e7ekim \u00b7 Oturma", en: "Deep extraction \u00b7 Seat" },
      c: {
        de: "Sichtbare Stofffrische durch kraftvolle Spr\u00fch-Extraktion.",
        tr: "G\u00fc\u00e7l\u00fc vakumla kuma\u015f renginde an\u0131nda canl\u0131l\u0131k ve temizlik.",
        en: "Visibly brighter fabric via powerful spray-extraction."
      }
    },
    {
      step: "5",
      src: "./assets/services/polster_v281_05_lehne.webp?v=430",
      dlName: "CleanGo_Polsterreinigung_05_Tiefenabsaugung_Lehne.webp",
      t: { de: "Tiefenabsaugung \u00b7 Lehne", tr: "Derin \u00e7ekim \u00b7 S\u0131rt", en: "Deep extraction \u00b7 Back" },
      c: {
        de: "Gr\u00fcndliche Pflege bis in jede Knopfnaht & Armlehne.",
        tr: "D\u00fc\u011fme ve kol\u00e7ak k\u0131vr\u0131mlar\u0131na kadar hassas derin temizlik.",
        en: "Gentle deep extraction into every button seam & armrest."
      }
    },
    {
      step: "6",
      src: "./assets/services/polster_v281_06_schmutzwasser.webp?v=430",
      dlName: "CleanGo_Polsterreinigung_06_Schmutzwasser_Ergebnis.webp",
      t: { de: "Schmutzwasser & Ergebnis", tr: "Kirli su & Sonu\u00e7", en: "Dirty water & Result" },
      c: {
        de: "Klarer Beweis: Gel\u00f6ster Tiefenschmutz & frisches Polster.",
        tr: "G\u00f6zle g\u00f6r\u00fcl\u00fcr sonu\u00e7: Koltuktan \u00e7\u0131kan derin kir ve tazelik.",
        en: "Visible proof: extracted deep dirt & fresh upholstery."
      }
    }
  ];

  var EXTRA_I18N = {
    de: {
      kicker: "EXTRA LEISTUNGEN \u00b7 BERLIN",
      mainTitle: "Extra Leistungen",
      tabPoDesk: "\ud83d\udecb\ufe0f Polsterreinigung", tabPoMob: "\ud83d\udecb\ufe0f Polster", tabPoPill: "Vor Ort",
      tabZbDesk: "\ud83e\ude9f Zebra-Rollos & Jalousien", tabZbMob: "\ud83e\ude9f Zebra & Jalousien", tabZbPill: "Bald",
      supEditBtn: "\u270f\ufe0f Bereich & Preise bearbeiten",
      poBadge: "VOR ORT SERVICE \u00b7 BERLIN",
      poTitle: "Polsterreinigung \u2013 Schritt f\u00fcr Schritt sauber",
      poSub: "Hygienische Tiefen- & Dampfreinigung f\u00fcr Ihre 3-2-1 Garnitur, Ecksofas, Sessel, St\u00fchle & Matratzen \u2013 faserschonend direkt bei Ihnen vor Ort in Berlin.",
      poPerks: ["\u2728 Dampf & Tiefenw\u00e4sche", "\ud83c\udfe0 Vor Ort Berlin", "\ud83c\udf3f Bio & Hygienisch"],
      poNote: "Hinweis: Wir reinigen Ihre Polsterm\u00f6bel direkt bei Ihnen zu Hause oder im B\u00fcro \u2013 kein Transport n\u00f6tig, kurze Trocknungszeit & r\u00fcckstandsfreie Bio-Mittel.",
      poCalcTitle: "Polster-Anfragerechner",
      poCalcTag: "Vor Ort \u00b7 Berlin",
      btnOpen: "\u00d6ffnen", btnClose: "Schlie\u00dfen",
      lblType: "Polster-Art", lblQty: "Anzahl", lblNote: "Flecken / Stoff (optional)", phNote: "z. B. Samt, Kaffee, Tierhaare",
      types: [
        { name: "3-2-1 Garnitur (komplett)", rate: 0 },
        { name: "Ecksofa / L-Form",          rate: 0 },
        { name: "3-Sitzer Sofa",             rate: 0 },
        { name: "2-Sitzer Sofa",             rate: 0 },
        { name: "Sessel / Ohrensessel",      rate: 0 },
        { name: "Esszimmerstuhl (Polster)",  rate: 0 },
        { name: "Matratze (Einzel/Doppel)",  rate: 0 }
      ],
      resNoPriceMeta: "Individuelles Angebot nach Foto / Info",
      resNoPriceVal:  "Preis auf Anfrage",
      resPriceMeta:   "Unverbindlicher Richtpreis (vor Ort)",
      cta: "Polsterreinigung per WhatsApp anfragen",
      waIntro: "Hallo Clean&Go Berlin Team, ich m\u00f6chte eine Polsterreinigung vor Ort anfragen:",
      stepLbl: "Schritt",
      btnDl: "\u2b07 Bild herunterladen", btnWa: "\ud83d\udcac Per WhatsApp teilen",
      waShare: function(ttl, cap){ return "Clean&Go Berlin Polsterreinigung (" + ttl + "):" + (cap ? ("\n" + cap) : "") + "\n\ud83d\udcde Tel./WhatsApp: 0176 87450322\n\ud83c\udf10 https://www.cleanandgo-berlin.de"; }
    },
    tr: {
      kicker: "EK H\u0130ZMETLER \u00b7 BERL\u0130N",
      mainTitle: "Ek Hizmetler",
      tabPoDesk: "\ud83d\udecb\ufe0f Koltuk Y\u0131kama", tabPoMob: "\ud83d\udecb\ufe0f Koltuk", tabPoPill: "Yerinde",
      tabZbDesk: "\ud83e\ude9f Zebra & Jaluzi", tabZbMob: "\ud83e\ude9f Zebra & Jaluzi", tabZbPill: "Yak\u0131nda",
      supEditBtn: "\u270f\ufe0f Alan & Fiyat D\u00fczenle",
      poBadge: "YER\u0130NDE H\u0130ZMET \u00b7 BERL\u0130N",
      poTitle: "Koltuk Y\u0131kama \u2013 Ad\u0131m Ad\u0131m Derin Temizlik",
      poSub: "3-2-1 koltuk tak\u0131m\u0131, k\u00f6\u015fe koltuk, berjer, sandalye ve yataklar i\u00e7in Berlin genelinde yerinde buharl\u0131 ve derin y\u0131kama.",
      poPerks: ["\u2728 Buhar & Derin Y\u0131kama", "\ud83c\udfe0 Yerinde Berlin", "\ud83c\udf3f Bio & Hijyenik"],
      poNote: "Bilgi: Koltuklar\u0131n\u0131z\u0131 evinizde veya ofisinizde yerinde y\u0131k\u0131yoruz \u2013 ta\u015f\u0131ma gerekmez, k\u0131sa s\u00fcrede kurur.",
      poCalcTitle: "Koltuk Talep Hesaplay\u0131c\u0131",
      poCalcTag: "Yerinde \u00b7 Berlin",
      btnOpen: "A\u00e7", btnClose: "Kapat",
      lblType: "Koltuk T\u00fcr\u00fc", lblQty: "Adet", lblNote: "Leke / Kuma\u015f (iste\u011fe ba\u011fl\u0131)", phNote: "\u00f6rn. Kadife, kahve, evcil t\u00fcy",
      types: [
        { name: "3-2-1 Koltuk Tak\u0131m\u0131",     rate: 0 },
        { name: "K\u00f6\u015fe / L Koltuk",          rate: 0 },
        { name: "3\u2019l\u00fc Koltuk",            rate: 0 },
        { name: "2\u2019li Koltuk",                rate: 0 },
        { name: "Berjer / Tekli Koltuk",           rate: 0 },
        { name: "Yemek Sandalyesi",                rate: 0 },
        { name: "Yatak (Tek / \u00c7ift Ki\u015filik)", rate: 0 }
      ],
      resNoPriceMeta: "Foto\u011fraf / bilgi ile net teklif",
      resNoPriceVal:  "Fiyat teklif ile",
      resPriceMeta:   "Tahmini \u00f6n fiyat (yerinde)",
      cta: "WhatsApp ile Koltuk Y\u0131kama Sor",
      waIntro: "Merhaba Clean&Go Berlin, yerinde koltuk y\u0131kama hizmeti i\u00e7in teklif almak istiyorum:",
      stepLbl: "Ad\u0131m",
      btnDl: "\u2b07 Foto\u011fraf\u0131 \u0130ndir", btnWa: "\ud83d\udcac WhatsApp ile Payla\u015f",
      waShare: function(ttl, cap){ return "Clean&Go Berlin Koltuk Y\u0131kama (" + ttl + "):" + (cap ? ("\n" + cap) : "") + "\n\ud83d\udcde Tel./WhatsApp: 0176 87450322\n\ud83c\udf10 https://www.cleanandgo-berlin.de"; }
    },
    en: {
      kicker: "EXTRA SERVICES \u00b7 BERLIN",
      mainTitle: "Extra Services",
      tabPoDesk: "\ud83d\udecb\ufe0f Upholstery Cleaning", tabPoMob: "\ud83d\udecb\ufe0f Upholstery", tabPoPill: "On-site",
      tabZbDesk: "\ud83e\ude9f Zebra Blinds & Shades", tabZbMob: "\ud83e\ude9f Zebra & Blinds", tabZbPill: "Soon",
      supEditBtn: "\u270f\ufe0f Edit Section & Prices",
      poBadge: "ON-SITE SERVICE \u00b7 BERLIN",
      poTitle: "Upholstery Cleaning \u2013 Step by Step",
      poSub: "Hygienic deep & steam cleaning for 3-2-1 sofa sets, corner sofas, armchairs, chairs & mattresses \u2013 performed gently right at your home in Berlin.",
      poPerks: ["\u2728 Steam & Deep Wash", "\ud83c\udfe0 On-Site Berlin", "\ud83c\udf3f Bio & Hygienic"],
      poNote: "Note: We clean your upholstered furniture directly at your home or office \u2013 no transport needed, quick drying & residue-free bio detergents.",
      poCalcTitle: "Upholstery Inquiry Calculator",
      poCalcTag: "On-site \u00b7 Berlin",
      btnOpen: "Open", btnClose: "Close",
      lblType: "Furniture Type", lblQty: "Qty", lblNote: "Stains / Fabric (optional)", phNote: "e.g. velvet, coffee, pet hair",
      types: [
        { name: "3-2-1 Sofa Set (complete)", rate: 0 },
        { name: "Corner / L-Shape Sofa",     rate: 0 },
        { name: "3-Seater Sofa",             rate: 0 },
        { name: "2-Seater Sofa",             rate: 0 },
        { name: "Armchair",                  rate: 0 },
        { name: "Dining Chair",              rate: 0 },
        { name: "Mattress (Single/Double)",  rate: 0 }
      ],
      resNoPriceMeta: "Custom quote via photo / details",
      resNoPriceVal:  "Price on request",
      resPriceMeta:   "Estimated on-site price",
      cta: "Inquire via WhatsApp",
      waIntro: "Hello Clean&Go Berlin, I would like to inquire about on-site upholstery cleaning:",
      stepLbl: "Step",
      btnDl: "\u2b07 Download Image", btnWa: "\ud83d\udcac Share via WhatsApp",
      waShare: function(ttl, cap){ return "Clean&Go Berlin Upholstery Cleaning (" + ttl + "):" + (cap ? ("\n" + cap) : "") + "\n\ud83d\udcde Tel./WhatsApp: 0176 87450322\n\ud83c\udf10 https://www.cleanandgo-berlin.de"; }
    }
  };

  function getLang(){
    var l = String((window.CG_I18N_V190 && window.CG_I18N_V190.getLang ? window.CG_I18N_V190.getLang() : document.documentElement.getAttribute("lang")) || "de").toLowerCase().slice(0, 2);
    return EXTRA_I18N[l] ? l : "de";
  }
  function glueText(str){
    var s = String(str == null ? "" : str);
    if (!s) return s;
    var W = "[A-Za-z0-9\\u00C0-\\u024F\\u011E\\u011F\\u0130\\u0131\\u015E\\u015F]";
    /* 1) Bindestriche in Woertern (3-2-1, Bio-Reiniger, Tiefen- &, Aus- und) vor Umbruch schuetzen */
    s = s.replace(new RegExp("(" + W + ")-(" + W + ")", "g"), "$1\u2011$2");
    s = s.replace(new RegExp("(" + W + ")-(" + W + ")", "g"), "$1\u2011$2");
    s = s.replace(new RegExp("(" + W + ")-(\\s+(?:&|und|oder|ve|and)\\b)", "gi"), "$1\u2011$2");
    /* 2) "&" / "und" / "ve" / "and" fest mit vorigem UND naechstem Wort verknuepfen (nie verwaist in Zeile 2!) */
    s = s.replace(new RegExp("(" + W + "+\\u2011?)\\s+(&)\\s+(" + W + "+)", "g"), "$1\u00A0$2\u00A0$3");
    s = s.replace(new RegExp("(" + W + "+\\u2011?)\\s+(und|oder|ve|and)\\s+(" + W + "+)", "gi"), "$1\u00A0$2\u00A0$3");
    /* 3) Feste Wortgruppen zusammenhalten */
    s = s.replace(/\b(3\u20112\u20111)\s+(Garnitur|Sofa|Koltuk)/gi, "$1\u00A0$2");
    s = s.replace(/\b(Schritt)\s+(f\u00FCr)\s+(Schritt)\b/gi, "$1\u00A0$2\u00A0$3");
    s = s.replace(/\b(vor)\s+(Ort)\b/gi, "$1\u00A0$2");
    s = s.replace(/\b(zu)\s+(Hause)\b/gi, "$1\u00A0$2");
    s = s.replace(/\b(im)\s+(B\u00FCro)\b/gi, "$1\u00A0$2");
    s = s.replace(/\b(in)\s+(Berlin)\b/gi, "$1\u00A0$2");
    s = s.replace(/\s+(\u00B7|\u2013)\s+/g, "\u00A0$1 ");
    return s;
  }
  window.__cgGlueTypography = glueText;
  function esc(s){ return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function toast(msg, isErr){ if (typeof window.showToast === "function") { try { window.showToast(msg, !!isErr); } catch (_) {} } }

  function loadPoOverride(){
    try { var raw = localStorage.getItem(PO_STORE_KEY); return raw ? JSON.parse(raw) : null; } catch (_) { return null; }
  }
  function savePoOverride(obj){
    try { localStorage.setItem(PO_STORE_KEY, JSON.stringify(obj)); } catch (_) {}
  }

  function getActivePoConfig(){
    var lg = getLang();
    var base = EXTRA_I18N[lg] || EXTRA_I18N.de;
    var ov = loadPoOverride() || {};
    var useTextOv = (lg === "de") || !!ov.applyTextsAllLangs;
    var types = base.types.map(function(bt, i){
      var ot = (Array.isArray(ov.types) && ov.types[i]) ? ov.types[i] : null;
      var rate = (ot && !isNaN(parseFloat(ot.rate))) ? Math.max(0, parseFloat(ot.rate)) : 0;
      var nm   = (useTextOv && ot && ot.name && ot.name.trim()) ? ot.name.trim() : bt.name;
      return { name: nm, rate: rate };
    });
    var perks = base.poPerks.slice();
    if (useTextOv && Array.isArray(ov.perks)) {
      for (var p = 0; p < 3; p++) { if (ov.perks[p] && ov.perks[p].trim()) perks[p] = ov.perks[p].trim(); }
    }
    return {
      showPrices: !!ov.showPrices,
      kicker:    (useTextOv && ov.kicker)    ? ov.kicker    : base.kicker,
      mainTitle: (useTextOv && ov.mainTitle) ? ov.mainTitle : base.mainTitle,
      poBadge:   (useTextOv && ov.poBadge)   ? ov.poBadge   : base.poBadge,
      poTitle:   (useTextOv && ov.poTitle)   ? ov.poTitle   : base.poTitle,
      poSub:     (useTextOv && ov.poSub)     ? ov.poSub     : base.poSub,
      poNote:    (useTextOv && ov.poNote)    ? ov.poNote    : base.poNote,
      perks:     perks,
      calcTitle: (useTextOv && ov.calcTitle) ? ov.calcTitle : base.poCalcTitle,
      calcTag:   (useTextOv && ov.calcTag)   ? ov.calcTag   : base.poCalcTag,
      cta:       (useTextOv && ov.cta)       ? ov.cta       : base.cta,
      types:     types,
      base:      base
    };
  }

  /* ================= 1) POLSTER-RECHNER & WHATSAPP ================= */
  function syncPoCalcToggle(){
    var box = document.getElementById("cgPoCalcBox");
    var trig = document.getElementById("cgPoCalcTrigger");
    var lbl = document.getElementById("cgPoToggleTxt");
    var base = EXTRA_I18N[getLang()] || EXTRA_I18N.de;
    if (box) box.classList.toggle("is-open", poCalcOpen);
    if (trig) trig.setAttribute("aria-expanded", poCalcOpen ? "true" : "false");
    if (lbl) lbl.textContent = poCalcOpen ? base.btnClose : base.btnOpen;
  }

  function calcPolsterNow(){
    var cfg = getActivePoConfig();
    var sel  = document.getElementById("cgPoType");
    var qIn  = document.getElementById("cgPoQty");
    var nIn  = document.getElementById("cgPoNoteIn");
    var mEl  = document.getElementById("cgPoResMeta");
    var vEl  = document.getElementById("cgPoResVal");
    var wa   = document.getElementById("cgPoWaBtn");
    if (!sel || !qIn) return;

    var idx  = parseInt(sel.value, 10) || 0;
    var tObj = cfg.types[idx] || cfg.types[0];
    var rawQ = parseInt(qIn.value, 10);
    var qty  = (!isNaN(rawQ) && rawQ > 0) ? Math.min(30, rawQ) : 1;
    var note = nIn ? nIn.value.trim() : "";
    var hasPrice = cfg.showPrices && tObj.rate > 0;

    if (hasPrice) {
      var tot = Math.round(qty * tObj.rate * 100) / 100;
      var pStr = tot.toFixed(2).replace(".", ",") + " \u20ac";
      if (mEl) mEl.textContent = cfg.base.resPriceMeta;
      if (vEl) vEl.textContent = "ca. " + pStr;
      if (wa) {
        var linesP = [cfg.base.waIntro, "\u2022 " + tObj.name + " (" + qty + "x)"];
        if (note) linesP.push("\u2022 Hinweis: " + note);
        linesP.push("\u2022 Richtpreis: ca. " + pStr);
        wa.href = "https://wa.me/4917687450322?text=" + encodeURIComponent(linesP.join("\n"));
      }
    } else {
      if (mEl) mEl.textContent = cfg.base.resNoPriceMeta;
      if (vEl) vEl.textContent = cfg.base.resNoPriceVal;
      if (wa) {
        var linesN = [cfg.base.waIntro, "\u2022 " + tObj.name + ((!isNaN(rawQ) && rawQ > 0) ? (" (" + qty + "x)") : "")];
        if (note) linesN.push("\u2022 Hinweis: " + note);
        wa.href = "https://wa.me/4917687450322?text=" + encodeURIComponent(linesN.join("\n"));
      }
    }
  }

  /* ================= 2) POLSTER LIGHTBOX (MIT DOWNLOAD & WHATSAPP) ================= */
  function downloadPoImg(item){
    var a = document.createElement("a");
    a.href = item.src; a.download = item.dlName || "CleanGo_Polster.webp"; a.rel = "noopener";
    document.body.appendChild(a); a.click();
    setTimeout(function(){ try { a.remove(); } catch (_) {} }, 120);
    toast("Download gestartet: " + a.download);
  }
  function sharePoImg(item){
    var lg = getLang(), base = EXTRA_I18N[lg] || EXTRA_I18N.de;
    var ttl = item.t[lg] || item.t.de, cap = item.c[lg] || item.c.de;
    var msg = base.waShare(ttl, cap);
    var waFallback = function(){ window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer"); };
    if (navigator.share && navigator.canShare) {
      fetch(item.src).then(function(r){ return r.blob(); }).then(function(blob){
        var f = new File([blob], item.dlName || "CleanGo_Polster.webp", { type: blob.type || "image/webp" });
        if (navigator.canShare({ files: [f] })) return navigator.share({ files: [f], title: "Clean&Go Berlin \u2013 " + ttl, text: msg });
        waFallback();
      }).catch(function(e){ if (!e || e.name !== "AbortError") waFallback(); });
    } else { waFallback(); }
  }

  function renderPoLightbox(){
    var lb = document.getElementById("cgPoLightbox");
    if (!lb) return;
    poLbIdx = ((poLbIdx % PO_PHOTOS.length) + PO_PHOTOS.length) % PO_PHOTOS.length;
    var item = PO_PHOTOS[poLbIdx];
    var lg = getLang(), base = EXTRA_I18N[lg] || EXTRA_I18N.de;
    var ttl = item.t[lg] || item.t.de, cap = item.c[lg] || item.c.de;
    var numEl = document.getElementById("cgPolNum"), tEl = document.getElementById("cgPolTitle");
    var imgEl = document.getElementById("cgPolImg"), cEl = document.getElementById("cgPolCap");
    var dlEl  = document.getElementById("cgPolDl"),  wEl = document.getElementById("cgPolWa");
    if (numEl) numEl.textContent = base.stepLbl + " " + item.step + " (" + (poLbIdx + 1) + "/" + PO_PHOTOS.length + ")";
    if (tEl)   tEl.textContent = ttl;
    if (imgEl) { imgEl.src = item.src; imgEl.alt = ttl; }
    if (cEl)   cEl.textContent = cap;
    if (dlEl)  dlEl.textContent = base.btnDl;
    if (wEl)   wEl.textContent = base.btnWa;
  }

  function openPoLightbox(idx){
    poLbIdx = idx || 0;
    var lb = document.getElementById("cgPoLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "cgPoLightbox";
      lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
      lb.innerHTML = "" +
        "<div class=\"cg-fpl-top\">" +
          "<div class=\"cg-fpl-meta\"><span class=\"cg-po-step\" id=\"cgPolNum\"></span><span class=\"cg-fpl-title\" id=\"cgPolTitle\"></span></div>" +
          "<button type=\"button\" class=\"cg-fpl-close\" id=\"cgPolClose\" aria-label=\"Schlie\u00dfen\">&times;</button>" +
        "</div>" +
        "<div class=\"cg-fpl-stage\">" +
          "<button type=\"button\" class=\"cg-fpl-nav cg-fpl-prev\" id=\"cgPolPrev\">\u2039</button>" +
          "<img id=\"cgPolImg\" src=\"\" alt=\"\">" +
          "<button type=\"button\" class=\"cg-fpl-nav cg-fpl-next\" id=\"cgPolNext\">\u203a</button>" +
        "</div>" +
        "<div class=\"cg-fpl-cap\" id=\"cgPolCap\"></div>" +
        "<div class=\"cg-fpl-foot\">" +
          "<button type=\"button\" class=\"cg-fp-abtn cg-fp-abtn-dl\" id=\"cgPolDl\"></button>" +
          "<button type=\"button\" class=\"cg-fp-abtn cg-fp-abtn-wa\" id=\"cgPolWa\"></button>" +
        "</div>";
      document.body.appendChild(lb);
      var closeFn = function(){ lb.classList.remove("is-open"); };
      document.getElementById("cgPolClose").onclick = closeFn;
      lb.addEventListener("click", function(e){ if (e.target === lb) closeFn(); });
      document.getElementById("cgPolPrev").onclick = function(e){ e.stopPropagation(); poLbIdx--; renderPoLightbox(); };
      document.getElementById("cgPolNext").onclick = function(e){ e.stopPropagation(); poLbIdx++; renderPoLightbox(); };
      document.getElementById("cgPolDl").onclick   = function(e){ e.stopPropagation(); downloadPoImg(PO_PHOTOS[poLbIdx]); };
      document.getElementById("cgPolWa").onclick   = function(e){ e.stopPropagation(); sharePoImg(PO_PHOTOS[poLbIdx]); };
      lb.addEventListener("touchstart", function(e){ if (e.touches && e.touches[0]) poTouchX = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", function(e){
        if (!e.changedTouches || !e.changedTouches[0]) return;
        var dx = e.changedTouches[0].clientX - poTouchX;
        if (Math.abs(dx) > 45) { poLbIdx += (dx < 0 ? 1 : -1); renderPoLightbox(); }
      }, { passive: true });
      document.addEventListener("keydown", function(e){
        if (!lb.classList.contains("is-open")) return;
        if (e.key === "Escape") closeFn();
        else if (e.key === "ArrowLeft")  { poLbIdx--; renderPoLightbox(); }
        else if (e.key === "ArrowRight") { poLbIdx++; renderPoLightbox(); }
      });
    }
    renderPoLightbox();
    lb.classList.add("is-open");
  }

  /* ================= 3) SUPERVISOR EDITOR FUER POLSTERREINIGUNG ================= */
  function openPolsterSupervisorModal(){
    var m = document.getElementById("cgPoSupModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "cgPoSupModal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
      m.innerHTML = "" +
        "<div class=\"cg-zbs-box\">" +
          "<div class=\"cg-zbs-hd\"><h4>\ud83d\udecb\ufe0f Supervisor-Editor: Extra Leistungen &amp; Polsterreinigung</h4><button type=\"button\" class=\"cg-zbs-close\" id=\"cgPosClose\">&times;</button></div>" +
          "<div class=\"cg-zbs-grid\">" +
            "<label class=\"cg-zbs-chk cg-zbs-full\"><input type=\"checkbox\" id=\"cgPosShowPrices\"> Richtpreise im Polster-Rechner anzeigen (ab > 0 \u20ac)</label>" +
            "<div class=\"cg-zbs-fld\"><label>Kicker oben (z. B. EXTRA LEISTUNGEN \u00b7 BERLIN)</label><input id=\"cgPosKicker\" type=\"text\"></div>" +
            "<div class=\"cg-zbs-fld\"><label>Haupt\u00fcberschrift (z. B. Extra Leistungen)</label><input id=\"cgPosMainTitle\" type=\"text\"></div>" +
            "<div class=\"cg-zbs-fld\"><label>Polster-Badge</label><input id=\"cgPosBadge\" type=\"text\"></div>" +
            "<div class=\"cg-zbs-fld\"><label>Rechner-Badge</label><input id=\"cgPosCalcTag\" type=\"text\"></div>" +
            "<div class=\"cg-zbs-fld cg-zbs-full\"><label>Polster-\u00dcberschrift (einzeilig)</label><input id=\"cgPosTitle\" type=\"text\"></div>" +
            "<div class=\"cg-zbs-fld cg-zbs-full\"><label>Beschreibung</label><textarea id=\"cgPosSub\" rows=\"2\"></textarea></div>" +
            "<div class=\"cg-zbs-fld cg-zbs-full\"><label>Hinweis-Zeile</label><textarea id=\"cgPosNote\" rows=\"2\"></textarea></div>" +
            "<div class=\"cg-zbs-fld\"><label>Vorteil 1</label><input id=\"cgPosP1\" type=\"text\"></div>" +
            "<div class=\"cg-zbs-fld\"><label>Vorteil 2</label><input id=\"cgPosP2\" type=\"text\"></div>" +
            "<div class=\"cg-zbs-fld\"><label>Vorteil 3</label><input id=\"cgPosP3\" type=\"text\"></div>" +
            "<div class=\"cg-zbs-fld\"><label>Rechner-Titel</label><input id=\"cgPosCalcTitle\" type=\"text\"></div>" +
            "<div class=\"cg-zbs-fld cg-zbs-full\"><label>Polster-Arten &amp; Richtpreise (\u20ac/Stk. \u2013 0 = Preis auf Anfrage):</label><div id=\"cgPosTypesHost\"></div></div>" +
            "<div class=\"cg-zbs-fld cg-zbs-full\"><label>WhatsApp-Button-Text</label><input id=\"cgPosCta\" type=\"text\"></div>" +
          "</div>" +
          "<div class=\"cg-zbs-acts\">" +
            "<button type=\"button\" class=\"cg-zbs-btn cg-zbs-btn-reset\" id=\"cgPosReset\">Standard wiederherstellen</button>" +
            "<button type=\"button\" class=\"cg-zbs-btn cg-zbs-btn-cancel\" id=\"cgPosCancel\">Abbrechen</button>" +
            "<button type=\"button\" class=\"cg-zbs-btn cg-zbs-btn-save\" id=\"cgPosSave\">Speichern &amp; \u00dcbernehmen</button>" +
          "</div>" +
        "</div>";
      document.body.appendChild(m);
      var closeFn = function(){ m.classList.remove("is-open"); };
      document.getElementById("cgPosClose").onclick = closeFn;
      document.getElementById("cgPosCancel").onclick = closeFn;
      m.addEventListener("click", function(e){ if (e.target === m) closeFn(); });
      document.getElementById("cgPosReset").onclick = function(){
        try { localStorage.removeItem(PO_STORE_KEY); } catch (_) {}
        renderExtraTexts(); closeFn(); toast("Polsterreinigung auf Standard zur\u00fcckgesetzt.");
      };
      document.getElementById("cgPosSave").onclick = function(){
        var types = [];
        for (var i = 0; i < 7; i++) {
          var nE = document.getElementById("cgPosTN_" + i), rE = document.getElementById("cgPosTR_" + i);
          types.push({ name: nE ? nE.value.trim() : "", rate: rE ? (parseFloat(rE.value) || 0) : 0 });
        }
        savePoOverride({
          showPrices: document.getElementById("cgPosShowPrices").checked,
          kicker: document.getElementById("cgPosKicker").value.trim(),
          mainTitle: document.getElementById("cgPosMainTitle").value.trim(),
          poBadge: document.getElementById("cgPosBadge").value.trim(),
          calcTag: document.getElementById("cgPosCalcTag").value.trim(),
          poTitle: document.getElementById("cgPosTitle").value.trim(),
          poSub: document.getElementById("cgPosSub").value.trim(),
          poNote: document.getElementById("cgPosNote").value.trim(),
          perks: [document.getElementById("cgPosP1").value.trim(), document.getElementById("cgPosP2").value.trim(), document.getElementById("cgPosP3").value.trim()],
          calcTitle: document.getElementById("cgPosCalcTitle").value.trim(),
          cta: document.getElementById("cgPosCta").value.trim(),
          types: types
        });
        renderExtraTexts(); closeFn(); toast("Polsterreinigung & Preise gespeichert!");
      };
    }
    var cfg = getActivePoConfig();
    document.getElementById("cgPosShowPrices").checked = cfg.showPrices;
    document.getElementById("cgPosKicker").value       = cfg.kicker;
    document.getElementById("cgPosMainTitle").value    = cfg.mainTitle;
    document.getElementById("cgPosBadge").value        = cfg.poBadge;
    document.getElementById("cgPosCalcTag").value      = cfg.calcTag;
    document.getElementById("cgPosTitle").value        = cfg.poTitle;
    document.getElementById("cgPosSub").value          = cfg.poSub;
    document.getElementById("cgPosNote").value         = cfg.poNote;
    document.getElementById("cgPosP1").value           = cfg.perks[0] || "";
    document.getElementById("cgPosP2").value           = cfg.perks[1] || "";
    document.getElementById("cgPosP3").value           = cfg.perks[2] || "";
    document.getElementById("cgPosCalcTitle").value    = cfg.calcTitle;
    document.getElementById("cgPosCta").value          = cfg.cta;
    document.getElementById("cgPosTypesHost").innerHTML = cfg.types.map(function(t, i){
      return "<div class=\"cg-zbs-type-row\"><input id=\"cgPosTN_" + i + "\" type=\"text\" value=\"" + esc(t.name) + "\"><input id=\"cgPosTR_" + i + "\" type=\"number\" min=\"0\" step=\"5\" value=\"" + (t.rate || 0) + "\" placeholder=\"\u20ac\"></div>";
    }).join("");
    m.classList.add("is-open");
  }

  /* ================= 4) TAB-UMSCHALTUNG & RENDERING ================= */
  function setExtraTab(tab){
    activeExtraTab = (tab === "zebra") ? "zebra" : "polster";
    var pPo = document.getElementById("cgExtraPanePolster");
    var pZb = document.getElementById("cgExtraPaneZebra");
    if (pPo) pPo.classList.toggle("is-hidden", activeExtraTab !== "polster");
    if (pZb) pZb.classList.toggle("is-hidden", activeExtraTab !== "zebra");
    var btns = document.querySelectorAll("#cgExtraTabs .cg-ex-tab");
    for (var i = 0; i < btns.length; i++) {
      var isAct = btns[i].getAttribute("data-extab") === activeExtraTab;
      btns[i].classList.toggle("is-active", isAct);
      btns[i].setAttribute("aria-selected", isAct ? "true" : "false");
    }
  }

  function renderExtraTexts(){
    var cfg = getActivePoConfig();
    var lg = getLang();
    var b = cfg.base;
    var setT = function(id, val){ var e = document.getElementById(id); if (e) e.textContent = glueText(val); };

    setT("cgExKicker", cfg.kicker);
    setT("cgExMainTitle", cfg.mainTitle);
    setT("cgExSupBtn", b.supEditBtn);
    setT("cgExTabPoD", b.tabPoDesk); setT("cgExTabPoM", b.tabPoMob); setT("cgExTabPoP", b.tabPoPill);
    setT("cgExTabZbD", b.tabZbDesk); setT("cgExTabZbM", b.tabZbMob); setT("cgExTabZbP", b.tabZbPill);

    setT("cgPoBadgeTxt", cfg.poBadge);
    setT("cgPoTitle", cfg.poTitle);
    setT("cgPoSub", cfg.poSub);
    setT("cgPoNote", cfg.poNote);
    setT("cgPoCalcTitle", cfg.calcTitle);
    setT("cgPoCalcTag", cfg.calcTag);
    setT("cgPoLblType", b.lblType);
    setT("cgPoLblQty", b.lblQty);
    setT("cgPoLblNote", b.lblNote);
    setT("cgPoWaTxt", cfg.cta);
    var nIn = document.getElementById("cgPoNoteIn"); if (nIn) nIn.placeholder = b.phNote;

    var pHost = document.getElementById("cgPoPerks");
    if (pHost) {
      pHost.innerHTML = cfg.perks.slice(0, 3).map(function(p){ return "<span class=\"cg-po-perk\" title=\"" + esc(p) + "\">" + esc(p) + "</span>"; }).join("");
    }
    var gHost = document.getElementById("cgPoGallery");
    if (gHost && gHost.children.length === PO_PHOTOS.length) { PO_PHOTOS.forEach(function(item, i){ var f = gHost.children[i]; if (!f) return; var ttl = glueText(item.t[lg] || item.t.de), cap = glueText(item.c[lg] || item.c.de); var sE = f.querySelector(".cg-po-step"), tE = f.querySelector(".cg-po-ftitle"), cE = f.querySelector(".cg-po-cap"); if (sE) sE.textContent = b.stepLbl + " " + item.step; if (tE) { tE.textContent = ttl; tE.title = ttl; } if (cE) { cE.textContent = cap; cE.title = cap; } }); } else if (gHost) {
      gHost.innerHTML = PO_PHOTOS.map(function(item, i){
        var ttl = glueText(item.t[lg] || item.t.de);
        var cap = glueText(item.c[lg] || item.c.de);
        return "<figure class=\"cg-po-fig\">" +
                 "<div class=\"cg-po-fhead\"><span class=\"cg-po-step\">" + esc(b.stepLbl + " " + item.step) + "</span><span class=\"cg-po-ftitle\" title=\"" + esc(ttl) + "\">" + esc(ttl) + "</span></div>" +
                 "<button type=\"button\" class=\"cg-po-imgbtn\" data-poopen=\"" + i + "\" aria-label=\"" + esc(ttl) + "\"><img src=\"" + esc(item.src) + "\" alt=\"" + esc(ttl) + "\" loading=\"eager\" decoding=\"async\"></button>" +
                 "<figcaption class=\"cg-po-cap\" title=\"" + esc(cap) + "\">" + esc(cap) + "</figcaption>" +
               "</figure>";
      }).join("");
    }
    var sel = document.getElementById("cgPoType");
    if (sel) {
      var keep = sel.value || "0";
      sel.innerHTML = cfg.types.map(function(t, i){
        var lbl = (cfg.showPrices && t.rate > 0) ? (t.name + " (ab " + String(t.rate).replace(".", ",") + " \u20ac)") : t.name;
        return "<option value=\"" + i + "\">" + esc(lbl) + "</option>";
      }).join("");
      sel.value = keep;
    }
    ["cgZbSub", "cgZbNote", "cgZbCap1", "cgZbCap2"].forEach(function(zid){ var ze = document.getElementById(zid); if (ze && ze.textContent) ze.textContent = glueText(ze.textContent); });
    syncPoCalcToggle();
    calcPolsterNow();
  }

  /* ================= 5) IN #cgZebraPromoSec EINHAENGEN (OHNE ZEBRA-IDS ZU ZERSTOEREN!) ================= */
  function upgradeToExtraServicesCard(){
    var sec = document.getElementById("cgZebraPromoSec");
    if (!sec || sec.dataset.v277Upgraded === "1") return;
    var card = sec.querySelector(".cg-zb-card");
    if (!card) return;
    sec.dataset.v277Upgraded = "1";
    sec.setAttribute("aria-labelledby", "cgExMainTitle");

    /* Alle bisherigen Zebra-Elemente verlustfrei in Panel 2 (#cgExtraPaneZebra) verschieben */
    var zebraPane = document.createElement("div");
    zebraPane.id = "cgExtraPaneZebra";
    zebraPane.className = "cg-ex-pane is-hidden";
    while (card.firstChild) { zebraPane.appendChild(card.firstChild); }

    /* Gemeinsamer oberer Kopf ("Extra Leistungen") + 2 Tabs (Pos. 1: Polsterreinigung | Pos. 2: Zebra-Rollos) */
    var hdr = document.createElement("div");
    hdr.className = "cg-ex-header";
    hdr.innerHTML = "" +
      "<div class=\"cg-ex-toprow\">" +
        "<span class=\"cg-ex-kicker\" id=\"cgExKicker\"></span>" +
        "<button type=\"button\" class=\"cg-zb-sup-btn\" id=\"cgExSupBtn\"></button>" +
      "</div>" +
      "<h2 class=\"cg-ex-main-title\" id=\"cgExMainTitle\"></h2>" +
      "<div class=\"cg-ex-tabs\" id=\"cgExtraTabs\" role=\"tablist\">" +
        "<button type=\"button\" class=\"cg-ex-tab is-active\" role=\"tab\" aria-selected=\"true\" data-extab=\"polster\"><span class=\"cg-ex-tab-desk\" id=\"cgExTabPoD\"></span><span class=\"cg-ex-tab-mob\" id=\"cgExTabPoM\"></span><span class=\"cg-ex-tab-pill\" id=\"cgExTabPoP\"></span></button>" +
        "<button type=\"button\" class=\"cg-ex-tab\" role=\"tab\" aria-selected=\"false\" data-extab=\"zebra\"><span class=\"cg-ex-tab-desk\" id=\"cgExTabZbD\"></span><span class=\"cg-ex-tab-mob\" id=\"cgExTabZbM\"></span><span class=\"cg-ex-tab-pill\" id=\"cgExTabZbP\"></span></button>" +
      "</div>";

    /* Panel 1 (Position 1): Polsterreinigung mit 6 echten Fotos, 3 Vorteilen & klappbarem Rechner */
    var polsterPane = document.createElement("div");
    polsterPane.id = "cgExtraPanePolster";
    polsterPane.className = "cg-ex-pane";
    polsterPane.innerHTML = "" +
      "<span class=\"cg-po-badge\"><span class=\"cg-po-dot\"></span><span id=\"cgPoBadgeTxt\"></span></span>" +
      "<h3 class=\"cg-po-title\" id=\"cgPoTitle\"></h3>" +
      "<p class=\"cg-po-sub\" id=\"cgPoSub\"></p>" +
      "<div class=\"cg-zb-stack\">" +
        "<div class=\"cg-po-gallery\" id=\"cgPoGallery\"></div>" +
        "<div class=\"cg-po-perks\" id=\"cgPoPerks\"></div>" +
        "<div class=\"cg-zb-note\" id=\"cgPoNote\"></div>" +
        "<div class=\"cg-zb-calc\" id=\"cgPoCalcBox\">" +
          "<button type=\"button\" class=\"cg-zb-calc-trigger\" id=\"cgPoCalcTrigger\" aria-expanded=\"false\" aria-controls=\"cgPoCalcBody\">" +
            "<span class=\"cg-zb-trig-left\"><span class=\"cg-zb-trig-ico\">\ud83d\udecb\ufe0f</span><span class=\"cg-zb-trig-title\" id=\"cgPoCalcTitle\"></span></span>" +
            "<span class=\"cg-zb-trig-right\"><span class=\"cg-zb-calc-tag\" id=\"cgPoCalcTag\"></span><span class=\"cg-zb-toggle-pill\"><span id=\"cgPoToggleTxt\"></span><span class=\"cg-zb-chev\">\u25be</span></span></span>" +
          "</button>" +
          "<div class=\"cg-zb-calc-body\" id=\"cgPoCalcBody\"><div class=\"cg-zb-calc-inner\"><div class=\"cg-zb-calc-pad\">" +
            "<div class=\"cg-po-form-grid\">" +
              "<div class=\"cg-zb-fld\"><label for=\"cgPoType\" id=\"cgPoLblType\"></label><select id=\"cgPoType\"></select></div>" +
              "<div class=\"cg-zb-fld\"><label for=\"cgPoQty\" id=\"cgPoLblQty\"></label><input id=\"cgPoQty\" type=\"number\" min=\"1\" max=\"30\" step=\"1\" value=\"\" placeholder=\"Stk.\"></div>" +
              "<div class=\"cg-zb-fld cg-po-fld-note\"><label for=\"cgPoNoteIn\" id=\"cgPoLblNote\"></label><input id=\"cgPoNoteIn\" type=\"text\" value=\"\"></div>" +
            "</div>" +
            "<div class=\"cg-zb-foot-grid\">" +
              "<div class=\"cg-po-res\"><div class=\"cg-zb-res-meta\" id=\"cgPoResMeta\"></div><div class=\"cg-po-res-val\" id=\"cgPoResVal\"></div></div>" +
              "<a id=\"cgPoWaBtn\" class=\"cg-zb-cta\" href=\"https://wa.me/4917687450322\" target=\"_blank\" rel=\"noopener noreferrer\"><span>\ud83d\udcac</span><span id=\"cgPoWaTxt\"></span></a>" +
            "</div>" +
          "</div></div></div>" +
        "</div>" +
      "</div>";

    card.appendChild(hdr);
    card.appendChild(polsterPane);
    card.appendChild(zebraPane);

    /* Events verdrahten */
    document.getElementById("cgExtraTabs").addEventListener("click", function(e){
      var btn = e.target && e.target.closest ? e.target.closest("[data-extab]") : null;
      if (!btn) return;
      setExtraTab(btn.getAttribute("data-extab"));
    });
    document.getElementById("cgPoGallery").addEventListener("click", function(e){
      var b = e.target && e.target.closest ? e.target.closest("[data-poopen]") : null;
      if (!b) return;
      openPoLightbox(parseInt(b.getAttribute("data-poopen"), 10) || 0);
    });
    document.getElementById("cgPoCalcTrigger").addEventListener("click", function(){
      poCalcOpen = !poCalcOpen; syncPoCalcToggle();
    });
    ["cgPoType", "cgPoQty", "cgPoNoteIn"].forEach(function(id){
      var el = document.getElementById(id);
      if (el) { el.addEventListener("input", calcPolsterNow); el.addEventListener("change", calcPolsterNow); }
    });
    document.getElementById("cgExSupBtn").addEventListener("click", function(){
      if (activeExtraTab === "zebra" && typeof window.__cgOpenZebraSupervisorEditor === "function") {
        window.__cgOpenZebraSupervisorEditor();
      } else {
        openPolsterSupervisorModal();
      }
    });

    renderExtraTexts();
    setExtraTab("polster");
  }

  function bootV277(){
    upgradeToExtraServicesCard();
    setTimeout(upgradeToExtraServicesCard, 350);
    setTimeout(upgradeToExtraServicesCard, 1100);
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){
        setTimeout(renderExtraTexts, 55);
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV277);
  else bootV277();
})();
;

/* === MODULE: cleango-v278-compact.js === */
/* Clean&Go Berlin - Compact Layout Runtime v278 (Entfernt "Schnell & persoenlich in Berlin" + 4 Klappbereiche) */
(function(){
  "use strict";
  if (window.__cgV278CompactActive) return;
  window.__cgV278CompactActive = true;

  /* Geschuetzte Bereiche, die NIEMALS angeruehrt werden */
  var PROTECT_SEL = "header, footer, #hero, #leistungen, #preise, #ergebnisse, #cgZebraPromoSec, #bewertungen, #cgReviewsGrid, #cgServicesGrid, #cgPriceList, #cgBaStage, #cgMediaFilter, #cgSupervisorModal, #cgLiveBar, [role=\"dialog\"]";

  function isProtected(el){
    if (!el || el === document.body || el === document.documentElement) return true;
    if (el.matches && el.matches(PROTECT_SEL)) return true;
    if (el.querySelector && el.querySelector("#cgServicesGrid, #cgPriceList, #cgBaStage, #cgMediaFilter, #cgZebraPromoSec, #cgReviewsGrid, footer, header")) return true;
    return false;
  }

  function isTargetQuickHub(el){
    if (!el || isProtected(el)) return false;
    var txt = String(el.textContent || "").toLowerCase().replace(/\s+/g, " ");
    if (txt.length < 25 || txt.length > 12000) return false;

    /* 1) Direkter Treffer ueber Titel/Untertitel (DE / TR / EN) */
    var hasMainTitle = /schnell\s*(&|und)\s*pers\u00f6nlich|4\s*bereiche\s*aufklappbar|h\u0131zl\u0131\s*(&|ve)\s*ki\u015fisel|4\s*alan\s*a\u00e7\u0131l\u0131r|fast\s*(&|and)\s*personal|4\s*expandable/i.test(txt);
    if (hasMainTitle) return true;

    /* 2) Struktureller Treffer: enthaelt mindestens 2 der 4 wegfallenden Klapp-Kategorien */
    var hits = 0;
    if (/direktanfrage|direct\s*inquiry|do\u011frudan\s*talep/i.test(txt)) hits++;
    if (/unternehmen\s*(&|und)\s*kontakt|company\s*(&|and)\s*contact|firma\s*(&|ve)\s*ileti\u015fim/i.test(txt)) hits++;
    if (/(bezirk|postleitzahl|plz).{0,40}(berlin|suche|pr\u00fcf|abhol)|districts?\s*(&|and)\s*zip|semt\s*(&|ve)\s*posta\s*kodu/i.test(txt)) hits++;
    if (/(so\s*l\u00e4uft\s*es\s*ab|ablauf|process|s\u00fcre\u00e7).{0,60}(abhol|termin|liefer|schritt)/i.test(txt)) hits++;
    if (hits >= 2) return true;

    /* 3) Einzelne eigenstaendige Sektionen fuer Ablauf / Direktanfrage / Bezirke / Kontakt-Hub */
    var idCls = ((el.id || "") + " " + (typeof el.className === "string" ? el.className : "")).toLowerCase();
    if (el.tagName === "SECTION" && /\b(kontakt|contact|ablauf|process|bezirke|districts|direktanfrage|anfrage|quick-?hub|info-?hub)\b/.test(idCls)) {
      return true;
    }
    return false;
  }

  var removedIds = {};

  function compactPageNow(){
    var candidates = document.querySelectorAll("main > section, main > div, body > section, section[id], section[class], div[data-section], div[id*=\"kontakt\" i], div[id*=\"ablauf\" i], div[id*=\"bezirk\" i], div[id*=\"anfrage\" i]");
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (!el || el.classList.contains("cg-v278-removed-sec")) continue;
      if (el.parentElement && el.parentElement.closest(".cg-v278-removed-sec")) continue;
      if (isTargetQuickHub(el)) {
        /* Immer den aeussesten nicht-geschuetzten Section-Wrapper erwischen */
        var target = el;
        var parentSec = el.closest("section");
        if (parentSec && !isProtected(parentSec)) target = parentSec;
        target.classList.add("cg-v278-removed-sec");
        target.setAttribute("aria-hidden", "true");
        if (target.id) removedIds["#" + target.id.toLowerCase()] = true;
        var innerIds = target.querySelectorAll("[id]");
        for (var j = 0; j < innerIds.length; j++) {
          if (innerIds[j].id) removedIds["#" + innerIds[j].id.toLowerCase()] = true;
        }
      }
    }

    /* Navigations-Links anpassen: #kontakt -> Footer, tote Links auf entfernte Bereiche ausblenden */
    var navLinks = document.querySelectorAll("header a[href^=\"#\"], nav a[href^=\"#\"], .nav a[href^=\"#\"], .mobile-nav a[href^=\"#\"], .drawer a[href^=\"#\"]");
    for (var k = 0; k < navLinks.length; k++) {
      var a = navLinks[k];
      var href = String(a.getAttribute("href") || "").trim().toLowerCase();
      if (!href || href === "#") continue;
      if (removedIds[href] || /^#(ablauf|direktanfrage|anfrage|bezirke|plz)$/.test(href)) {
        if (/kontakt|contact|ileti\u015fim/i.test(href + " " + (a.textContent || ""))) {
          if (a.dataset.v278FooterLink !== "1") {
            a.dataset.v278FooterLink = "1";
            a.addEventListener("click", function(ev){
              var ft = document.querySelector("footer");
              if (ft) { ev.preventDefault(); ft.scrollIntoView({ behavior: "smooth", block: "start" }); }
            });
          }
        } else {
          a.classList.add("cg-v278-removed-nav");
        }
      }
    }
  }

  function bootV278(){
    compactPageNow();
    setTimeout(compactPageNow, 250);
    setTimeout(compactPageNow, 1000);
    setTimeout(compactPageNow, 2200);
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){ setTimeout(compactPageNow, 60); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV278);
  else bootV278();
})();
;

/* === MODULE: cleango-v282-polish.js === */
/* Clean&Go Berlin - Final Polish Runtime v283 (3er Hero-Video-Buttons & Single-Line Auto-Fit) */
(function(){
  "use strict";
  if (window.__cgV282PolishActive) return;
  window.__cgV282PolishActive = true;

  /* ===== 1) SINGLE-LINE AUTO-FIT (VERHINDERT VERWAISTE WOERTER IN ZEILE 2) ===== */
  function fitSingleLineEl(el, minPx, maxPx){
    if (!el || !el.isConnected) return;
    var avail = el.clientWidth;
    if (!avail || avail < 60) return;
    el.style.setProperty("white-space", "nowrap", "important");
    var hi = maxPx || 11.2;
    var lo = minPx || 8.4;
    var sz = hi;
    el.style.setProperty("font-size", sz.toFixed(2) + "px", "important");
    while (el.scrollWidth > avail + 1 && sz > lo) {
      sz -= 0.25;
      el.style.setProperty("font-size", sz.toFixed(2) + "px", "important");
    }
  }
  window.__cgFitSingleLine = fitSingleLineEl;

  function fitPopupOneLiners(){
    var notes = document.querySelectorAll(".cg-os-h-onlycarpet");
    for (var i = 0; i < notes.length; i++) {
      fitSingleLineEl(notes[i], 8.2, 11.2);
    }
  }

  /* ===== 2) HERO-VIDEO-BUTTONS: 3 SAUBERE NAMEN IN EINER EINZIGEN 3ER-REIHE ===== */
  function getLangShort(){
    var l = String((window.CG_I18N_V190 && window.CG_I18N_V190.getLang ? window.CG_I18N_V190.getLang() : document.documentElement.getAttribute("lang")) || "de").toLowerCase().slice(0, 2);
    return (l === "tr" || l === "en") ? l : "de";
  }

  var VID_LABELS = {
    de: { teppich: "Teppichreinigung", weitere: "Weitere Leistungen", polster: "Polsterreinigung" },
    tr: { teppich: "Hal\u0131 Y\u0131kama", weitere: "Di\u011Fer Hizmetler", polster: "Koltuk Y\u0131kama" },
    en: { teppich: "Carpet Cleaning", weitere: "More Services", polster: "Upholstery Care" }
  };

  function classifyHeroVideoBtn(btn, idx){
    var raw = String((btn.getAttribute("title") || "") + " " + (btn.getAttribute("data-src") || "") + " " + (btn.textContent || "")).toLowerCase();
    if (/polster|koltuk|upholster/.test(raw)) return "polster";
    if (/weitere|di\u011Fer|more\s*serv|clean&go\s+video|video\s*2/.test(raw)) return "weitere";
    if (/teppich|unternehmens|einblick|hal\u0131|carpet|video\s*1/.test(raw)) return "teppich";
    return idx === 0 ? "teppich" : (idx === 1 ? "weitere" : "polster");
  }

  var stylingHv = false;
  function styleHeroVideoButtons(){
    if (stylingHv) return;
    var stage = document.getElementById("hvStage") || document.querySelector(".hv-stage");
    if (!stage) return;
    var heroBox = stage.closest(".hero-video-card, .hero-media, .hv-card, section") || stage.parentElement;
    if (!heroBox) return;

    /* Echten Container der Video-Auswahl-Buttons im Hero finden */
    var container = null;
    var allBtns = heroBox.querySelectorAll("button");
    for (var i = 0; i < allBtns.length; i++) {
      var b = allBtns[i];
      if (b.closest("#cgSupLiveFrameBar, .hv-controls, .cg-v223-bar, .cg-f223-drawer, .cg-v225-pub-drawer")) continue;
      var txt = String(b.textContent || "");
      if (/Clean&Go|Teppichreinigung|Polsterreinigung|Weitere Leistungen|Unternehmens|Hal\u0131 Y\u0131kama|Carpet/i.test(txt)) {
        var p = b.parentElement;
        if (p && p.querySelectorAll(":scope > button").length >= 2) { container = p; break; }
      }
    }
    if (!container) return;

    var btns = Array.prototype.slice.call(container.querySelectorAll(":scope > button"));
    if (btns.length < 2) return;

    stylingHv = true;
    try {
      if (btns.length === 3) {
        container.classList.add("cg-v283-hv-grid3");
        container.style.setProperty("display", "grid", "important");
        container.style.setProperty("grid-template-columns", "repeat(3, minmax(0, 1fr))", "important");
      } else {
        container.classList.remove("cg-v283-hv-grid3");
      }

      var dict = VID_LABELS[getLangShort()] || VID_LABELS.de;
      for (var k = 0; k < btns.length; k++) {
        var btn = btns[k];
        var kind = btn.dataset.v283Kind || classifyHeroVideoBtn(btn, k);
        btn.dataset.v283Kind = kind;
        var niceName = dict[kind] || btn.textContent.trim();
        var fullTitle = "Clean&Go \u00B7 " + niceName;
        btn.title = fullTitle;
        var curNameEl = btn.querySelector(".cg-v283-hvb-name");
        if (!curNameEl || curNameEl.textContent !== niceName) {
          btn.innerHTML = "<span class=\"cg-v283-hvb-brand\">\uD83C\uDFAC Clean&amp;Go</span><span class=\"cg-v283-hvb-name\">" + niceName + "</span>";
        }
      }
    } finally {
      stylingHv = false;
    }
  }

  /* Firmenvideos-Bibliothek: Titel ebenfalls auf "Clean&Go · Teppichreinigung / Weitere Leistungen / Polsterreinigung" ziehen */
  function cleanVidLibTitles(){
    var grid = document.getElementById("cgVidLibGrid");
    if (!grid) return;
    var titles = grid.querySelectorAll(".cg-vlib-title, .vid-card-title, h4, strong");
    for (var i = 0; i < titles.length; i++) {
      var t = String(titles[i].textContent || "").trim();
      if (/Unternehmens-?Einblick|Video-?Einblick/i.test(t)) titles[i].textContent = "Clean&Go \u00B7 Teppichreinigung";
      else if (/^Clean&Go\s+Video$/i.test(t)) titles[i].textContent = "Clean&Go \u00B7 Weitere Leistungen";
    }
  }

  function runAllV283(){
    styleHeroVideoButtons();
    cleanVidLibTitles();
    fitPopupOneLiners();
  }

  function bootV283(){
    try { if (window.__cgV225Bridge && typeof window.__cgV225Bridge.refreshHero === "function") window.__cgV225Bridge.refreshHero(); } catch (_) {}
    runAllV283();
    setTimeout(runAllV283, 350);
    setTimeout(runAllV283, 1000);
    setTimeout(runAllV283, 2100);

    window.addEventListener("resize", function(){ fitPopupOneLiners(); styleHeroVideoButtons(); }, { passive: true });
    document.addEventListener("click", function(){ setTimeout(fitPopupOneLiners, 60); setTimeout(fitPopupOneLiners, 220); }, true);

    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){ setTimeout(runAllV283, 60); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
      var hvWrap = document.getElementById("hvStage") && document.getElementById("hvStage").parentElement;
      if (hvWrap) {
        new MutationObserver(function(){ if (!stylingHv) setTimeout(styleHeroVideoButtons, 40); }).observe(hvWrap, { childList: true, subtree: true });
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV283);
  else bootV283();
})();
;

/* === MODULE: cleango-v284-smartposter.js === */
/* Clean&Go Berlin - Instant Static + Cached Smart-Poster Engine v288 (Hero & Firmenvideos, 0 Splash-Konflikt) */
(function(){
  "use strict";
  if (window.__cgV284SmartPosterActive) return;
  window.__cgV284SmartPosterActive = true;

  var STATIC_META  = 
{"./assets/weitere_leistungen_hero.mp4":{"duration":59,"poster":"./assets/posters/weitere_leistungen_poster.webp?v=430"},"./assets/polsterreinigung_hero.mp4":{"duration":60,"poster":"./assets/posters/polsterreinigung_poster.webp?v=430"},"./assets/teppichreinigung_hero.mp4":{"duration":58,"poster":"./assets/posters/teppichreinigung_poster.webp?v=288"}}
;
  var LS_CACHE_KEY = "cg_v288_smart_poster_cache_v1";
  var posterCache  = {};
  var queue        = [];
  var queueRunning = false;
  var queuedSet    = {};

  function normSrc(u){ return String(u || "").trim().split("#")[0].split("?")[0]; }
  function fmtDur(sec){
    var s = Math.max(0, Math.round(Number(sec) || 0));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ":" + (r < 10 ? "0" + r : r);
  }

  (function loadPersisted(){
    try {
      var raw = localStorage.getItem(LS_CACHE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        Object.keys(parsed).forEach(function(k){
          var v = parsed[k];
          if (typeof v === "string" && v.indexOf("data:image/") === 0) posterCache[k] = { poster: v, duration: 0 };
          else if (v && typeof v.poster === "string" && v.poster.indexOf("data:image/") === 0) posterCache[k] = { poster: v.poster, duration: Number(v.duration) || 0 };
        });
      }
    } catch (_) {}
  })();

  function saveToCache(key, posterUrl, dur){
    if (!key || !posterUrl || posterUrl.indexOf("data:image/") !== 0) return;
    posterCache[key] = { poster: posterUrl, duration: Number(dur) || 0 };
    try {
      var keys = Object.keys(posterCache);
      if (keys.length > 12) {
        var trimmed = {};
        keys.slice(-12).forEach(function(k){ trimmed[k] = posterCache[k]; });
        posterCache = trimmed;
      }
      localStorage.setItem(LS_CACHE_KEY, JSON.stringify(posterCache));
    } catch (_) {}
  }

  function getInstantEntry(rawSrc){
    var key = normSrc(rawSrc);
    if (!key) return null;
    return STATIC_META[key] || posterCache[key] || null;
  }

  function getPreferredTimes(src, dur){
    var s = normSrc(src).toLowerCase();
    var d = (dur && isFinite(dur) && dur > 3) ? dur : 58;
    if (s.indexOf("teppichreinigung_hero") !== -1)   return [Math.min(d * 0.18, 10.5), Math.min(d * 0.04, 2.0)];
    if (s.indexOf("weitere_leistungen_hero") !== -1) return [Math.min(d * 0.10, 6.0),  Math.min(d * 0.24, 14.0)];
    if (s.indexOf("polsterreinigung_hero") !== -1)   return [Math.min(d * 0.03, 1.6),  Math.min(d * 0.17, 10.2)];
    return [Math.min(d * 0.12, 6.0), Math.min(d * 0.30, 12.0)];
  }

  function scoreFrameCanvas(ctx, w, h){
    try {
      var data = ctx.getImageData(0, 0, w, h).data;
      var sumL = 0, sumSq = 0, count = 0;
      for (var i = 0; i < data.length; i += 24) {
        var lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        sumL += lum; sumSq += lum * lum; count++;
      }
      if (!count) return -1;
      var mean = sumL / count;
      var variance = Math.max(0, (sumSq / count) - (mean * mean));
      if (mean < 22 || mean > 242) return variance * 0.12;
      return Math.sqrt(variance) + Math.min(mean, 180) * 0.35;
    } catch (_) { return -999; }
  }

  function runNextInQueue(){
    if (queueRunning || !queue.length) return;
    queueRunning = true;
    var job = queue.shift();
    var key = job.key, rawSrc = job.rawSrc;
    var instant = getInstantEntry(rawSrc);
    if (instant) {
      queueRunning = false;
      job.cbs.forEach(function(fn){ try { fn(instant); } catch (_) {} });
      setTimeout(runNextInQueue, 25);
      return;
    }
    var v = document.createElement("video");
    v.muted = true; v.playsInline = true; v.preload = "metadata";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    var done = false;
    var finish = function(entry){
      if (done) return;
      done = true;
      if (entry && entry.poster) saveToCache(key, entry.poster, entry.duration);
      try { v.pause(); v.removeAttribute("src"); v.load(); } catch (_) {}
      delete queuedSet[key];
      queueRunning = false;
      job.cbs.forEach(function(fn){ try { fn(entry || null); } catch (_) {} });
      setTimeout(runNextInQueue, 100);
    };
    var timer = setTimeout(function(){ finish(null); }, 4200);
    v.addEventListener("error", function(){ clearTimeout(timer); finish(null); }, { once: true });
    v.addEventListener("loadeddata", function(){
      try {
        var dur = (v.duration && isFinite(v.duration)) ? v.duration : 30;
        var times = getPreferredTimes(key, dur);
        var cv = document.createElement("canvas");
        var vw = v.videoWidth || 480, vh = v.videoHeight || 270;
        var scale = Math.min(1, 380 / Math.max(vw, vh));
        cv.width = Math.max(160, Math.round(vw * scale));
        cv.height = Math.max(90, Math.round(vh * scale));
        var ctx = cv.getContext("2d", { willReadFrequently: true });
        var bestScore = -1, bestUrl = "", idx = 0;
        function probeNext(){
          if (done) return;
          if (idx >= times.length) { clearTimeout(timer); finish(bestUrl ? { poster: bestUrl, duration: dur } : null); return; }
          var t = Math.max(0.5, Math.min(dur - 0.3, times[idx++]));
          v.addEventListener("seeked", function(){
            try {
              ctx.drawImage(v, 0, 0, cv.width, cv.height);
              var sc = scoreFrameCanvas(ctx, cv.width, cv.height);
              if (sc === -999) { clearTimeout(timer); finish(null); return; }
              if (sc > bestScore) { bestScore = sc; bestUrl = cv.toDataURL("image/jpeg", 0.80); }
            } catch (_) { clearTimeout(timer); finish(null); return; }
            if (bestScore > 58 && bestUrl) { clearTimeout(timer); finish({ poster: bestUrl, duration: dur }); return; }
            probeNext();
          }, { once: true });
          try { v.currentTime = t; } catch (_) { clearTimeout(timer); finish(bestUrl ? { poster: bestUrl, duration: dur } : null); }
        }
        probeNext();
      } catch (_) { clearTimeout(timer); finish(null); }
    }, { once: true });
    try { v.src = rawSrc; v.load(); } catch (_) { clearTimeout(timer); finish(null); }
  }

  function requestPoster(rawSrc, cb){
    var instant = getInstantEntry(rawSrc);
    if (instant) { cb(instant); return; }
    var key = normSrc(rawSrc);
    if (!key) { cb(null); return; }
    if (queuedSet[key]) { queuedSet[key].cbs.push(cb); return; }
    var job = { key: key, rawSrc: rawSrc, cbs: [cb] };
    queuedSet[key] = job; queue.push(job);
    runNextInQueue();
  }

  /* 1) Hero-Video (<video id="hvVideo">) sofort mit statischem/gecachtem Poster bestuecken */
  function applyHeroPoster(){
    var hv = document.getElementById("hvVideo");
    if (!hv) return;
    var raw = hv.getAttribute("src") || hv.currentSrc || "";
    var key = normSrc(raw);
    if (!key) return;
    if (hv.dataset.v288For === key && hv.poster) return;
    hv.dataset.v288For = key;

    if (hv.dataset.v288PlayHook !== "1") {
      hv.dataset.v288PlayHook = "1";
      hv.addEventListener("play", function(){
        if (hv.dataset.v288AtPreview === "1") { hv.dataset.v288AtPreview = "0"; try { hv.currentTime = 0; } catch (_) {} }
      });
    }

    var instant = getInstantEntry(raw);
    if (instant && instant.poster) {
      hv.poster = instant.poster;
      return;
    }
    requestPoster(raw, function(entry){
      if (hv.dataset.v288For !== key) return;
      if (entry && entry.poster) {
        hv.poster = entry.poster;
      } else if (hv.paused) {
        var t = getPreferredTimes(key, hv.duration || 58)[0];
        var doSeek = function(){ if (!hv.paused || hv.dataset.v288For !== key) return; try { hv.dataset.v288AtPreview = "1"; hv.currentTime = t; } catch (_) {} };
        if (hv.readyState >= 1) doSeek(); else hv.addEventListener("loadedmetadata", doSeek, { once: true });
      }
    });
  }

  /* 2) Firmenvideos-Karten (#cgVidLibGrid .cg-vlib-card): <img>-Poster & Laufzeit sofort sichtbar machen! */
  function hydrateVidLibCards(){
    var grid = document.getElementById("cgVidLibGrid");
    if (!grid) return;
    var cards = grid.querySelectorAll(".cg-vlib-card");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var img  = card.querySelector("img.cg-vlib-poster");
      var thm  = card.querySelector(".cg-vlib-thumb");
      var durE = card.querySelector(".cg-vlib-dur");
      var ttlE = card.querySelector(".cg-vlib-title");
      if (!img) continue;
      var curSrc = String(img.getAttribute("src") || "").trim();
      if (curSrc && img.style.opacity !== "0") continue;

      var ttl = String(ttlE ? ttlE.textContent : "").toLowerCase();
      var hitKey = "";
      if (ttl.indexOf("teppich") !== -1) hitKey = "./assets/teppichreinigung_hero.mp4";
      else if (ttl.indexOf("weitere") !== -1) hitKey = "./assets/weitere_leistungen_hero.mp4";
      else if (ttl.indexOf("polster") !== -1) hitKey = "./assets/polsterreinigung_hero.mp4";

      var entry = hitKey ? getInstantEntry(hitKey) : null;
      if (entry && entry.poster) {
        img.src = entry.poster;
        img.style.opacity = "1";
        if (thm) { thm.classList.remove("is-loading"); thm.classList.add("is-ready"); }
        if (durE && entry.duration) { durE.textContent = fmtDur(entry.duration); durE.style.display = ""; }
      }
    }
  }

  function runSync(){ applyHeroPoster(); hydrateVidLibCards(); }

  function bootV288(){
    /* Alle 3 Poster direkt im Hintergrund vorladen */
    Object.keys(STATIC_META).forEach(function(k){
      var im = new Image(); im.decoding = "async"; im.src = STATIC_META[k].poster;
    });
    runSync();
    setTimeout(runSync, 350);
    setTimeout(runSync, 1100);
    document.addEventListener("click", function(e){
      if (e.target && e.target.closest && e.target.closest("#cgMediaFilter, .cg-v283-hv-grid3, #hvStage, .hero-video-card")) {
        setTimeout(runSync, 50);
        setTimeout(runSync, 260);
      }
    }, true);
    if (typeof MutationObserver !== "undefined") {
      var hv = document.getElementById("hvVideo");
      if (hv) new MutationObserver(function(){ setTimeout(applyHeroPoster, 20); }).observe(hv, { attributes: true, attributeFilter: ["src"] });
      var grid = document.getElementById("cgVidLibGrid");
      if (grid) new MutationObserver(function(){ setTimeout(hydrateVidLibCards, 30); }).observe(grid, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV288);
  else bootV288();
})();
;

;/* === MODULE: cleango-v303-video-fullscreen-fix.js === */
/* Clean&Go Berlin - Video Fullscreen No-Crop & Player-Frame Runtime Guard (v303) */
(function(){
  "use strict";
  if (window.__cgV303VideoFsFix) return;
  window.__cgV303VideoFsFix = true;

  var DEFAULT_FRAME_COLOR = "rgba(232, 196, 116, 0.78)";
  var activeState = null;

  function getFsElement(){
    return document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || null;
  }

  function detectPlayerFrameColor(el){
    var cur = el;
    for (var depth = 0; depth < 4 && cur && cur !== document.body; depth++) {
      try {
        var cs = window.getComputedStyle(cur);
        var bw = parseFloat(cs.borderTopWidth || "0");
        var bc = String(cs.borderTopColor || "");
        if (bw >= 1 && bc && bc !== "transparent" && bc !== "rgba(0, 0, 0, 0)" && bc !== "rgb(0, 0, 0)") {
          return bc;
        }
      } catch (_) {}
      cur = cur.parentElement;
    }
    return DEFAULT_FRAME_COLOR;
  }

  function saveOrigStyle(el){
    if (!el || el.hasAttribute("data-cg-v303-orig-style")) return;
    el.setAttribute("data-cg-v303-orig-style", el.getAttribute("style") || "");
  }

  function restoreOrigStyle(el){
    if (!el || !el.hasAttribute("data-cg-v303-orig-style")) return;
    var orig = el.getAttribute("data-cg-v303-orig-style");
    el.removeAttribute("data-cg-v303-orig-style");
    if (orig) el.setAttribute("style", orig);
    else el.removeAttribute("style");
  }

  function enforceVideoContain(vid, isDirectFs, frameColor){
    if (!vid) return;
    saveOrigStyle(vid);
    vid.style.setProperty("object-fit", "contain", "important");
    vid.style.setProperty("object-position", "center center", "important");
    vid.style.setProperty("aspect-ratio", "auto", "important");
    vid.style.setProperty("transform", "none", "important");
    vid.style.setProperty("clip-path", "none", "important");
    vid.style.setProperty("min-width", "0", "important");
    vid.style.setProperty("min-height", "0", "important");
    vid.style.setProperty("background", "#05070d", "important");
    if (isDirectFs) {
      var isMob = (window.innerWidth || 1024) <= 768;
      vid.classList.add("cg-v303-fs-video");
      vid.style.setProperty("--cg-fs-frame-color", frameColor || DEFAULT_FRAME_COLOR);
      vid.style.setProperty("width", "100%", "important");
      vid.style.setProperty("height", "100%", "important");
      vid.style.setProperty("max-width", "100vw", "important");
      vid.style.setProperty("max-height", "100vh", "important");
      vid.style.setProperty("box-sizing", "border-box", "important");
      vid.style.setProperty("padding", isMob ? "6px" : "10px", "important");
      vid.style.setProperty("border", "2px solid " + (frameColor || DEFAULT_FRAME_COLOR), "important");
      vid.style.setProperty("border-radius", isMob ? "10px" : "14px", "important");
    } else {
      vid.classList.add("cg-v303-fs-inner-video");
      vid.style.setProperty("width", "100%", "important");
      vid.style.setProperty("height", "100%", "important");
      vid.style.setProperty("max-width", "100%", "important");
      vid.style.setProperty("max-height", "100%", "important");
    }
  }

  function cleanupActiveFs(){
    if (!activeState) return;
    if (activeState.host) {
      activeState.host.classList.remove("cg-v303-fs-host");
      restoreOrigStyle(activeState.host);
    }
    if (activeState.videos && activeState.videos.length) {
      for (var i = 0; i < activeState.videos.length; i++) {
        var v = activeState.videos[i];
        v.classList.remove("cg-v303-fs-video", "cg-v303-fs-inner-video");
        restoreOrigStyle(v);
      }
    }
    activeState = null;
  }

  function applyCurrentFs(){
    var fsEl = getFsElement();
    if (!fsEl) {
      cleanupActiveFs();
      return;
    }
    cleanupActiveFs();
    if (fsEl.tagName === "VIDEO") {
      var fc = detectPlayerFrameColor(fsEl);
      enforceVideoContain(fsEl, true, fc);
      activeState = { host: null, videos: [fsEl] };
      return;
    }
    var vids = fsEl.querySelectorAll ? fsEl.querySelectorAll("video") : [];
    if (vids && vids.length > 0) {
      var hostFc = detectPlayerFrameColor(fsEl);
      saveOrigStyle(fsEl);
      fsEl.classList.add("cg-v303-fs-host");
      fsEl.style.setProperty("--cg-fs-frame-color", hostFc);
      var list = [];
      for (var i = 0; i < vids.length; i++) {
        enforceVideoContain(vids[i], false, hostFc);
        list.push(vids[i]);
      }
      activeState = { host: fsEl, videos: list };
    }
  }

  function bindIosVideoEvents(vid){
    if (!vid || vid.dataset.cgV303Bound === "1") return;
    vid.dataset.cgV303Bound = "1";
    vid.addEventListener("webkitbeginfullscreen", function(){
      var fc = detectPlayerFrameColor(vid);
      enforceVideoContain(vid, true, fc);
      activeState = { host: null, videos: [vid] };
    });
    vid.addEventListener("webkitendfullscreen", function(){
      cleanupActiveFs();
    });
  }

  function bindAllVideos(){
    var all = document.querySelectorAll("video");
    for (var i = 0; i < all.length; i++) bindIosVideoEvents(all[i]);
  }

  function boot(){
    bindAllVideos();
    ["fullscreenchange", "webkitfullscreenchange", "mozfullscreenchange", "MSFullscreenChange"].forEach(function(ev){
      document.addEventListener(ev, applyCurrentFs, true);
    });
    window.addEventListener("resize", function(){ if (getFsElement()) applyCurrentFs(); }, { passive: true });
    window.addEventListener("orientationchange", function(){ if (getFsElement()) setTimeout(applyCurrentFs, 120); }, { passive: true });
    if (typeof MutationObserver !== "undefined" && document.body) {
      var v303Tmr404 = 0; var mo = new MutationObserver(function(){ if (v303Tmr404) return; v303Tmr404 = setTimeout(function(){ v303Tmr404 = 0; bindAllVideos(); }, 180); });
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

;/* === MODULE: cleango-cleany.js === */
/* Clean&Go Berlin - v336 MEGA-CLEANY V21 PRO SUITE
   - 11-Gelenk-3D-Rig mit geerdeten Fuessen & randlosen Hell-Dunkel-Schatten
   - Alle 9 3D-Szenen & Werkzeuge mit geschlossenen 3D-Fingern + Paket-Walk + MJ-Moonwalk
   - Echter Hell- & Dunkelmodus (Buehne, Schatten, Blase, Orb, Mini-Tab & Einstellungen)
   - Ziehbarer transparenter Kreis-Button (Start: oben links unter Header)
   - Ultra-schlankes Mini-Logo-Tab beim Andocken (100 % Ruhe bis zum Oeffnen)
   - Tipp-Button wechselt nur durch den allgemeinen Tipp-Pool (ohne Animationswechsel)
   - Einstellungen mit zentriertem X & Speichern-Button (DE / TR / EN) */
(function(){
  "use strict";
  if (window.__cgV336CleanyActive) return;
  window.__cgV336CleanyActive = true;

  var PREF_DOCK_KEY      = "cg_v336_cleany_docked";
  var PREF_ORB_POS_KEY   = "cg_v336_cleany_orb_pos";
  var PREF_OFF_KEY       = "cg_v336_cleany_disabled";
  var PREF_MUTE_TEMP_KEY = "cg_v336_cleany_muted_until";
  var PREF_MOBILE_AUTO   = "cg_v336_cleany_mobile_auto";
  var PREF_INTERVAL_KEY  = "cg_v336_cleany_interval_ms";

  function getCleanyImgUrl(){
    try {
      if (window.__CG_CLEANY_STANDING_DATA__ && String(window.__CG_CLEANY_STANDING_DATA__).indexOf("data:image/") === 0) {
        return window.__CG_CLEANY_STANDING_DATA__;
      }
    } catch (_) {}
    return "./assets/cleany_offer_standing.png?v=336";
  }
  var CLEANY_PNG_URL = getCleanyImgUrl();

  function getPageLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0, 2);
    return (h === "tr" || h === "en") ? h : "de";
  }
  function isLightTheme(){ return (document.documentElement.getAttribute("data-theme") || "dark") === "light"; }
  function isMobileView(){ return (window.innerWidth || 1024) <= 640; }

  function readBool(k, fb){ try { var v = localStorage.getItem(k); if (v === "1") return true; if (v === "0") return false; } catch (_) {} return fb; }
  function writeBool(k, v){ try { localStorage.setItem(k, v ? "1" : "0"); } catch (_) {} }
  var intervalMem = (function(){
    try { var n = Number(localStorage.getItem(PREF_INTERVAL_KEY) || 0); if (n >= 20000 && n <= 600000) return n; } catch (_) {}
    return 120000;
  })();
  function getIntervalMs(){ return intervalMem; }
  function setIntervalMs(ms){
    intervalMem = Number(ms) || 120000;
    try { localStorage.setItem(PREF_INTERVAL_KEY, String(intervalMem)); } catch (_) {}
  }
  function isTemporarilyMuted(){ try { return Number(localStorage.getItem(PREF_MUTE_TEMP_KEY) || 0) > Date.now(); } catch (_) { return false; } }
  function isDisabled(){ return readBool(PREF_OFF_KEY, false); }
  function isMobileAutoOn(){ return readBool(PREF_MOBILE_AUTO, true); }

  var dockedMem = readBool(PREF_DOCK_KEY, false);
  function isDocked(){ return dockedMem; }

  function isSplashRunning(){ try { if (document.documentElement.classList.contains("cg-v346-splash-lock")) return true; var asp = document.getElementById("cgAufbauSplash"); if (asp && !asp.classList.contains("is-gone") && !asp.classList.contains("is-hidden")) return true; } catch (_) {} 
    var sp = document.getElementById("cgAufbauSplash");
    return !!(sp && !sp.classList.contains("is-hidden"));
  }
  function isAnyBlockingModalOpen(){
    var sels = [
      "#cgWorkerProModal.is-open", "#cgCarpetSketchModal.is-open",
      "#cgV323ApptModal.is-open", "#cgApptModal.is-open", "#cgWpPngModal.is-open",
      "#cgV242WorkerModal.is-open", "#cgV242SupModal.is-open", "#cgSupervisorModal.is-open",
      "#cgV387HubOverlay.is-open"
    ];
    for (var i = 0; i < sels.length; i++) {
      if (document.querySelector(sels[i])) return true;
    }
    return false;
  }

  /* ================= 1) MEHRSPRACHIGE TEXTE & ALLGEMEINER TIPP-POOL (DE / TR / EN) ================= */
  var UI_I18N = {
    de: {
      cleanyHello: "Hallo, ich bin Cleany!",
      tipBadge: "\uD83D\uDCA1 CLEANY-TIPP",
      btnTip: "\uD83D\uDCA1 Tipp",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnActionPrices: "\uD83D\uDCB6 Preise",
      btnActionWa: "\uD83D\uDCAC WhatsApp",
      orbTip: "Cleany rufen (ziehbar)",
      dockTip: "Als Mini-Tab andocken",
      tabTip: "Cleany \u00F6ffnen",
      setTitle: "\u2699\uFE0F Cleany Einstellungen",
      setAuto: "Automatisch erscheinen",
      setIntLbl: "Auftritts-Abstand",
      setInt30: "30 Sek.", setInt120: "2 Min.", setInt300: "5 Min.",
      setDock: "Als Mini-Tab andocken",
      setMob: "Auf Handy automatisch zeigen",
      setMute1h: "\uD83D\uDD15 1h Ruhe",
      setUnmute: "\uD83D\uDD14 Aktiv",
      setSave: "\uD83D\uDCBE Speichern",
      setSaved: "\u2705 Gespeichert!",
      setCallNow: "\uD83E\uDD81 Rufen",
      sceneTag: {
        teppich: "\u2728 Bio-Teppichreinigung", flicken: "\uD83E\uDDF5 Teppich flicken",
        polster: "\uD83D\uDECB\uFE0F Polsterreinigung", zebra: "\uD83E\uDE9F Zebra-Rollos",
        garten: "\uD83C\uDF3F Gartenpflege", gebaeude: "\uD83C\uDFE2 Geb\u00E4udereinigung",
        buero: "\uD83D\uDCBC B\u00FCroreinigung", winter: "\u2744\uFE0F Winterdienst",
        entruempelung: "\uD83D\uDCE6 Entr\u00FCmpelung"
      },
      sceneLines: {
        teppich: "Bio-Tiefenw\u00E4sche f\u00FCr 8 Teppicharten ab 10 \u20AC/m\u00B2 \u2013 inkl. Abholung & Lieferung in Berlin!",
        flicken: "Lose Fransen oder Kanten? Ich n\u00E4he und kettele wertvolle Teppiche pr\u00E4zise von Hand.",
        polster: "Sofas & Sessel reinige ich tiefenrein & faserschonend direkt bei Ihnen vor Ort.",
        zebra: "Zebra-Rollos reinige ich streifenfrei, hygienisch und absolut formstabil.",
        garten: "Hecken, Rasen & Beete \u2013 komplette Gartenpflege in Berlin zuverl\u00E4ssig aus einer Hand.",
        gebaeude: "Saubere Treppenh\u00E4user & Eing\u00E4nge machen den ersten Eindruck \u2013 gr\u00FCndlich bis in jede Ecke.",
        buero: "B\u00FCros, Praxen & Kitas reinige ich diskret, hygienisch und absolut termintreu.",
        winter: "Mit der Schneekarre r\u00E4ume und streue ich Berliner Gehwege p\u00FCnktlich bei Schnee & Eis.",
        entruempelung: "Keller, Wohnung oder B\u00FCro \u2013 schnelle, diskrete Entr\u00FCmpelung besenrein zum Festpreis!"
      },
      extraTips: [
        "Flecken-Tipp: Frische Flecken nie reiben \u2013 immer nur sanft von au\u00DFen nach innen abtupfen!",
        "Spar-Tipp: Ab 60 \u20AC Auftragswert holen & liefern wir Ihren Teppich in vielen Berliner Bezirken kostenlos.",
        "Allergiker-Tipp: 1\u20132\u00D7 j\u00E4hrlich Bio-Tiefenw\u00E4sche entfernt tiefsitzenden Feinstaub, Pollen & Milben.",
        "Schnell-Tipp: Foto vom Teppich oder Sofa per WhatsApp senden \u2013 Sie erhalten sofort eine faire Einsch\u00E4tzung!",
        "Pflege-Tipp: Teppiche 1\u00D7 im Jahr um 180\u00B0 drehen, damit sich Laufspuren & Licht gleichm\u00E4\u00DFig verteilen.",
        "Geruchs-Tipp: Bei Tier- oder Kaffeeger\u00FCchen hilft unsere schonende Bio-Geruchsneutralisation tief in der Faser.",
        "Kombi-Tipp: Teppich, Polster & Zebra-Rollos zusammen anfragen \u2013 spart Zeit und Anfahrt!"
      ]
    },
    tr: {
      cleanyHello: "Merhaba, ben Cleany!",
      tipBadge: "\uD83D\uDCA1 CLEANY \u0130PUCU",
      btnTip: "\uD83D\uDCA1 \u0130pucu",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnActionPrices: "\uD83D\uDCB6 Fiyatlar",
      btnActionWa: "\uD83D\uDCAC WhatsApp",
      orbTip: "Cleany\u2019yi \u00E7a\u011F\u0131r (s\u00FCr\u00FCklenebilir)",
      dockTip: "Mini-Tab olarak sabitle",
      tabTip: "Cleany\u2019yi a\u00E7",
      setTitle: "\u2699\uFE0F Cleany Ayarlar\u0131",
      setAuto: "Otomatik g\u00F6r\u00FCns\u00FCn",
      setIntLbl: "G\u00F6r\u00FCnme aral\u0131\u011F\u0131",
      setInt30: "30 sn", setInt120: "2 dk", setInt300: "5 dk",
      setDock: "Mini-Tab olarak sabitle",
      setMob: "Mobilde otomatik g\u00F6ster",
      setMute1h: "\uD83D\uDD15 1s Sessiz",
      setUnmute: "\uD83D\uDD14 A\u00E7",
      setSave: "\uD83D\uDCBE Kaydet",
      setSaved: "\u2705 Kaydedildi!",
      setCallNow: "\uD83E\uDD81 \u00C7a\u011F\u0131r",
      sceneTag: {
        teppich: "\u2728 Bio Hal\u0131 Y\u0131kama", flicken: "\uD83E\uDDF5 Hal\u0131 Tamiri",
        polster: "\uD83D\uDECB\uFE0F Koltuk Y\u0131kama", zebra: "\uD83E\uDE9F Zebra Perde",
        garten: "\uD83C\uDF3F Bah\u00E7e Bak\u0131m\u0131", gebaeude: "\uD83C\uDFE2 Bina Temizli\u011Fi",
        buero: "\uD83D\uDCBC Ofis Temizli\u011Fi", winter: "\u2744\uFE0F K\u0131\u015F Hizmeti",
        entruempelung: "\uD83D\uDCE6 Tahliye"
      },
      sceneLines: {
        teppich: "8 hal\u0131 t\u00FCr\u00FC i\u00E7in 10 \u20AC/m\u00B2\u2019den ba\u015Flayan bio derin y\u0131kama \u2013 Berlin geneli al\u0131m & teslimat!",
        flicken: "Sa\u00E7ak ve kenar tamirlerini i\u011Fne ve iplikle \u00F6zenle elde onar\u0131yorum.",
        polster: "Koltuk ve kanepeleri yerinde derinlemesine ve kuma\u015Fa zarar vermeden temizliyorum.",
        zebra: "Zebra stor perdeleri iz b\u0131rakmadan, hijyenik ve formunu koruyarak y\u0131k\u0131yorum.",
        garten: "Bah\u00E7e sulama, \u00E7im bi\u00E7me ve \u00E7it budama \u2013 Berlin\u2019de tek adresiniz.",
        gebaeude: "Bina merdivenlerini ve giri\u015Fleri her k\u00F6\u015Fesine kadar tertemiz s\u00FCp\u00FCr\u00FCyorum.",
        buero: "Ofis, muayenehane ve kre\u015F temizli\u011Finde g\u00FCvenilir ve tam zaman\u0131nda hizmet!",
        winter: "Kar ve buzda g\u00FCvenli yollar i\u00E7in Berlin genelinde k\u0131\u015F hizmeti!",
        entruempelung: "Ev, kiler veya depo bo\u015Faltma \u2013 h\u0131zl\u0131, temiz ve sabit fiyatla yan\u0131n\u0131zday\u0131z!"
      },
      extraTips: [
        "Leke \u0130pucu: Taze lekeleri asla ovalamay\u0131n \u2013 d\u0131\u015Ftan i\u00E7e do\u011Fru nazik\u00E7e tampon yap\u0131n!",
        "Tasarruf \u0130pucu: 60 \u20AC \u00FCzeri sipari\u015Flerde Berlin\u2019in bir\u00E7ok b\u00F6lgesinde al\u0131m ve teslimat \u00FCcretsizdir.",
        "Alerji \u0130pucu: Y\u0131lda 1\u20132 kez bio derin y\u0131kama ince toz, polen ve akarlar\u0131 temizler.",
        "H\u0131zl\u0131 \u0130pucu: Hal\u0131 veya koltuk foto\u011Fraf\u0131n\u0131 WhatsApp\u2019tan g\u00F6nderin \u2013 hemen net bilgi al\u0131n!",
        "Bak\u0131m \u0130pucu: Hal\u0131n\u0131z\u0131 y\u0131lda bir 180\u00B0 \u00E7evirin; y\u00FCr\u00FCme izi ve g\u00FCne\u015F \u0131\u015F\u0131\u011F\u0131 e\u015Fit da\u011F\u0131l\u0131r.",
        "Koku \u0130pucu: Evcil hayvan veya kahve kokular\u0131 i\u00E7in lif derinli\u011Finde bio koku giderme uyguluyoruz."
      ]
    },
    en: {
      cleanyHello: "Hello, I\u2019m Cleany!",
      tipBadge: "\uD83D\uDCA1 CLEANY TIP",
      btnTip: "\uD83D\uDCA1 Tip",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnActionPrices: "\uD83D\uDCB6 Prices",
      btnActionWa: "\uD83D\uDCAC WhatsApp",
      orbTip: "Call Cleany (draggable)",
      dockTip: "Dock as Mini-Tab",
      tabTip: "Open Cleany",
      setTitle: "\u2699\uFE0F Cleany Settings",
      setAuto: "Appear automatically",
      setIntLbl: "Interval",
      setInt30: "30 sec", setInt120: "2 min", setInt300: "5 min",
      setDock: "Dock as Mini-Tab",
      setMob: "Auto-show on mobile",
      setMute1h: "\uD83D\uDD15 1h Mute",
      setUnmute: "\uD83D\uDD14 Unmute",
      setSave: "\uD83D\uDCBE Save",
      setSaved: "\u2705 Saved!",
      setCallNow: "\uD83E\uDD81 Call",
      sceneTag: {
        teppich: "\u2728 Bio Carpet Care", flicken: "\uD83E\uDDF5 Rug Repair",
        polster: "\uD83D\uDECB\uFE0F Upholstery Care", zebra: "\uD83E\uDE9F Zebra Blinds",
        garten: "\uD83C\uDF3F Garden Care", gebaeude: "\uD83C\uDFE2 Building Care",
        buero: "\uD83D\uDCBC Office Cleaning", winter: "\u2744\uFE0F Winter Service",
        entruempelung: "\uD83D\uDCE6 Clearance"
      },
      sceneLines: {
        teppich: "Bio deep carpet cleaning across 8 rug types from \u20AC10/m\u00B2 \u2013 pickup & delivery in Berlin!",
        flicken: "Loose fringes or edges? I mend and hand-stitch valuable rugs with precision.",
        polster: "Deep, gentle on-site cleaning for sofas, armchairs and upholstery.",
        zebra: "Streak-free, hygienic Zebra blinds cleaning that keeps every slat in shape.",
        garten: "Hedges, lawn & flowerbeds \u2013 complete Berlin garden care from one team.",
        gebaeude: "Spotless staircases & entrances make the best first impression.",
        buero: "Discreet, hygienic and punctual cleaning for offices, clinics & daycares.",
        winter: "Reliable snow clearing & gritting to keep Berlin walkways safe.",
        entruempelung: "Cellar, flat or office \u2013 fast, discreet broom-clean clearance at a fixed price!"
      },
      extraTips: [
        "Stain Tip: Never rub fresh spills \u2013 gently blot from the outside toward the center!",
        "Saver Tip: Orders over \u20AC60 include free pickup & delivery in many Berlin districts.",
        "Allergy Tip: Bio deep washing 1\u20132 times a year removes trapped fine dust, pollen & mites.",
        "Quick Tip: Send a photo via WhatsApp \u2013 get a fast, transparent quote right away!",
        "Care Tip: Rotate your rug 180\u00B0 once a year so foot traffic and sunlight wear evenly.",
        "Odor Tip: Our gentle bio neutralization removes pet and coffee odors deep inside the fibers."
      ]
    }
  };

  /* ================= 2) CSS (HELL & DUNKEL, SCHLANKER ORB OBEN LINKS, MINI-LOGO-TAB, SETTINGS) ================= */
  var css = [
    "#cgCl21Stage{position:fixed;inset:0;z-index:9400;pointer-events:none;overflow:hidden;contain:layout style;transition:opacity .22s ease}",
    "#cgCl21Stage.is-modal-hidden{opacity:0!important;visibility:hidden!important}",
    ".cg-cl21-actor{position:fixed;left:0;width:252px;height:208px;opacity:0;will-change:transform,opacity;backface-visibility:hidden;-webkit-backface-visibility:hidden;pointer-events:none;transition:opacity .30s ease}",
    ".cg-cl21-actor.is-live{opacity:1;pointer-events:auto}",
    ".cg-cl21-actor.is-bottom{bottom:10px;top:auto}",
    ".cg-cl21-actor.is-top{top:104px;bottom:auto}",
    ".cg-cl21-rig-box{width:252px;height:206px;cursor:pointer;position:relative;transform:translateZ(0)}",
    ".cg-cl21-turn{width:100%;height:100%;transform-origin:50% 84%;will-change:transform;backface-visibility:hidden}",
    ".cg-cl21-svg{width:100%;height:100%;overflow:visible;display:block}",

    ".cg-cl21-bubble{position:absolute;width:258px;max-width:calc(100vw - 156px);padding:9px 24px 8px 11px;border-radius:13px;background:linear-gradient(155deg,#141d33 0%,#0f172a 100%);color:#f8fafc;border:1.5px solid rgba(232,196,116,.84);box-shadow:0 12px 28px rgba(2,6,23,.72);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:left;opacity:0;pointer-events:none;backface-visibility:hidden;transition:opacity .26s ease,transform .28s cubic-bezier(.22,1,.36,1)}",
    "html[data-theme='light'] .cg-cl21-bubble{background:linear-gradient(155deg,#ffffff 0%,#f8fafc 100%);color:#0f172a;border-color:rgba(180,132,34,.72);box-shadow:0 12px 28px rgba(15,23,42,.18)}",
    ".cg-cl21-actor.is-bottom .cg-cl21-bubble{bottom:16px;top:auto}",
    ".cg-cl21-actor.is-top .cg-cl21-bubble{top:10px;bottom:auto}",
    ".cg-cl21-actor.is-edge-left .cg-cl21-bubble{left:calc(100% - 10px);right:auto;transform:translate3d(-8px,0,0) scale(.96)}",
    ".cg-cl21-actor.is-say.is-edge-left .cg-cl21-bubble{opacity:1;pointer-events:auto;transform:translate3d(0,0,0) scale(1)}",
    ".cg-cl21-actor.is-edge-left .cg-cl21-bubble::before{content:'';position:absolute;left:-7px;width:11px;height:11px;background:#131c31;border-left:1.5px solid rgba(232,196,116,.84);border-bottom:1.5px solid rgba(232,196,116,.84);transform:rotate(45deg)}",
    "html[data-theme='light'] .cg-cl21-actor.is-edge-left .cg-cl21-bubble::before{background:#ffffff;border-color:rgba(180,132,34,.72)}",
    ".cg-cl21-actor.is-bottom.is-edge-left .cg-cl21-bubble::before{bottom:40px;top:auto}",
    ".cg-cl21-actor.is-top.is-edge-left .cg-cl21-bubble::before{top:22px;bottom:auto}",
    ".cg-cl21-actor.is-edge-right .cg-cl21-bubble{right:calc(100% - 10px);left:auto;transform:translate3d(8px,0,0) scale(.96)}",
    ".cg-cl21-actor.is-say.is-edge-right .cg-cl21-bubble{opacity:1;pointer-events:auto;transform:translate3d(0,0,0) scale(1)}",
    ".cg-cl21-actor.is-edge-right .cg-cl21-bubble::before{content:'';position:absolute;right:-7px;width:11px;height:11px;background:#11192c;border-right:1.5px solid rgba(232,196,116,.84);border-top:1.5px solid rgba(232,196,116,.84);transform:rotate(45deg)}",
    "html[data-theme='light'] .cg-cl21-actor.is-edge-right .cg-cl21-bubble::before{background:#f8fafc;border-color:rgba(180,132,34,.72)}",
    ".cg-cl21-actor.is-bottom.is-edge-right .cg-cl21-bubble::before{bottom:40px;top:auto}",
    ".cg-cl21-actor.is-top.is-edge-right .cg-cl21-bubble::before{top:22px;bottom:auto}",

    ".cg-cl21-hello{display:block;font-family:Georgia,'Palatino Linotype','Book Antiqua',Palatino,serif;font-style:italic;font-size:14.6px;font-weight:900;letter-spacing:.02em;line-height:1.15;margin-bottom:4px;padding-bottom:4px;border-bottom:1px solid rgba(232,196,116,.24);background:linear-gradient(90deg,#fef08a 0%,#fbbf24 52%,#fb923c 100%);-webkit-background-clip:text;background-clip:text;color:transparent}",
    "html[data-theme='light'] .cg-cl21-hello{background:linear-gradient(90deg,#b45309 0%,#dc2626 55%,#9a3412 100%);-webkit-background-clip:text;background-clip:text;color:transparent;border-bottom-color:rgba(180,132,34,.26)}",
    ".cg-cl21-tags{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px}",
    ".cg-cl21-tbadge{display:inline-block;padding:1.5px 6px;border-radius:6px;background:rgba(245,158,11,.20);border:1px solid rgba(251,191,36,.42);color:#fde68a;font-size:8.6px;font-weight:900}",
    "html[data-theme='light'] .cg-cl21-tbadge{background:#fef3c7;border-color:#f59e0b;color:#92400e}",
    ".cg-cl21-stag{display:inline-block;padding:1.5px 6px;border-radius:6px;background:rgba(220,38,38,.22);border:1px solid rgba(248,113,113,.38);color:#fecaca;font-size:8.6px;font-weight:800}",
    "html[data-theme='light'] .cg-cl21-stag{background:#fee2e2;border-color:#fca5a5;color:#991b1b}",
    ".cg-cl21-line{display:block;font-size:10.4px;line-height:1.38;font-weight:500;color:#cbd5e1;cursor:pointer}",
    "html[data-theme='light'] .cg-cl21-line{color:#334155}",
    ".cg-cl21-acts{display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin-top:6px;padding-top:5px;border-top:1px solid rgba(148,163,184,.18)}",
    ".cg-cl21-mbtn{padding:2.5px 7px;border-radius:6px;border:1px solid rgba(232,196,116,.42);background:rgba(255,255,255,.06);color:#f1f5f9;font-size:9.3px;font-weight:800;cursor:pointer}",
    ".cg-cl21-mbtn:hover{background:rgba(232,196,116,.20);color:#fde68a}",
    ".cg-cl21-mbtn.is-cta{background:linear-gradient(135deg,#dc2626,#b91c1c);border-color:rgba(253,230,138,.55);color:#fff}",
    "html[data-theme='light'] .cg-cl21-mbtn{background:#f1f5f9;color:#1e293b;border-color:#cbd5e1}",
    "html[data-theme='light'] .cg-cl21-mbtn:hover{background:#fef3c7;border-color:#d97706;color:#78350f}",
    "html[data-theme='light'] .cg-cl21-mbtn.is-cta{background:linear-gradient(135deg,#dc2626,#b91c1c);color:#fff;border-color:#dc2626}",
    ".cg-cl21-x{position:absolute;top:5px;right:5px;width:18px;height:18px;border-radius:5px;border:1px solid rgba(255,255,255,.20);background:rgba(255,255,255,.07);color:#e2e8f0;font-size:11px;font-weight:900;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0}",
    "html[data-theme='light'] .cg-cl21-x{background:#f1f5f9;color:#334155;border-color:#cbd5e1}",
    ".cg-cl21-x:hover{background:#dc2626;color:#fff;border-color:#dc2626}",

    /* SCHLANKER TRANSPARENTER KREIS-BUTTON (ORB) OBEN LINKS UNTER HEADER */
    "#cgCl21OrbWrap{position:fixed;left:14px;top:104px;z-index:9392;display:flex;align-items:center;user-select:none;touch-action:none;transition:opacity .22s ease,transform .22s ease}",
    "#cgCl21OrbWrap.is-hidden{opacity:0!important;pointer-events:none!important;transform:scale(.82)}",
    ".cg-cl21-orb{position:relative;width:48px;height:48px;border-radius:50%;padding:0;cursor:grab;overflow:hidden;border:1.5px solid rgba(232,196,116,.78);background:rgba(15,23,42,.38);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:0 6px 18px rgba(2,6,23,.40),inset 0 0 10px rgba(253,230,138,.16);transition:transform .18s ease,border-color .18s ease}",
    "html[data-theme='light'] .cg-cl21-orb{background:rgba(255,255,255,.60);border-color:rgba(180,132,34,.72);box-shadow:0 6px 18px rgba(15,23,42,.16),inset 0 0 8px rgba(255,255,255,.65)}",
    ".cg-cl21-orb:hover{transform:scale(1.06);border-color:#fde68a}",
    ".cg-cl21-orb:active{cursor:grabbing}",
    ".cg-cl21-orb-face{position:absolute;left:50%;top:8px;width:130%;height:auto;transform:translateX(-50%);pointer-events:none;user-select:none}",
    ".cg-cl21-orb-mini-bar{position:absolute;top:-6px;right:-5px;display:flex;gap:2px;z-index:3}",
    ".cg-cl21-orb-dot{width:17px;height:17px;border-radius:50%;border:1px solid rgba(232,196,116,.68);background:rgba(15,23,42,.86);color:#fde68a;font-size:9px;font-weight:900;display:grid;place-items:center;cursor:pointer;padding:0;box-shadow:0 2px 6px rgba(0,0,0,.35)}",
    "html[data-theme='light'] .cg-cl21-orb-dot{background:rgba(255,255,255,.94);color:#92400e;border-color:rgba(180,132,34,.68)}",
    ".cg-cl21-orb-dot:hover{background:#dc2626;color:#fff;border-color:#dc2626}",

    /* ULTRA-SCHLANKES MINI-LOGO-TAB AM LINKEN RAND (KEIN FETTER BALKEN, 100% RUHIG!) */
    "#cgCl21DockTab{position:fixed;left:0;top:48%;transform:translateY(-50%);z-index:9392;display:none;flex-direction:column;align-items:center;gap:2px;width:28px;min-width:28px;padding:5px 3px 5px 2px;border-radius:0 11px 11px 0;border:1px solid rgba(232,196,116,.68);border-left:none;background:rgba(15,23,42,.56);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:2px 4px 14px rgba(2,6,23,.34);cursor:pointer;opacity:.85;transition:opacity .18s ease,width .18s ease}",
    "html[data-theme='light'] #cgCl21DockTab{background:rgba(255,255,255,.78);border-color:rgba(180,132,34,.55);box-shadow:2px 4px 12px rgba(15,23,42,.12)}",
    "#cgCl21DockTab:hover{opacity:1;width:32px}",
    "#cgCl21DockTab.is-show{display:flex}",
    "#cgCl21DockTab.is-hidden{opacity:0!important;pointer-events:none!important}",
    ".cg-cl21-tab-ava{position:relative;width:22px;height:22px;border-radius:50%;overflow:hidden;border:1px solid rgba(232,196,116,.85);background:rgba(15,23,42,.35)}",
    "html[data-theme='light'] .cg-cl21-tab-ava{background:rgba(255,255,255,.88);border-color:rgba(180,132,34,.75)}",
    ".cg-cl21-tab-ava img{position:absolute;left:50%;top:3px;width:136%;height:auto;transform:translateX(-50%);pointer-events:none}",
    ".cg-cl21-tab-chev{font-size:11px;font-weight:900;line-height:.9;color:#fde68a;display:block}",
    "html[data-theme='light'] .cg-cl21-tab-chev{color:#92400e}",

    /* EINSTELLUNGEN-PANEL (MIT ZENTRIERTEM X & SPEICHERN-BUTTON) */
    "#cgCl21Settings{position:fixed;left:14px;top:164px;z-index:9420;width:256px;max-width:calc(100vw - 24px);padding:12px 13px;border-radius:14px;background:linear-gradient(155deg,#141d33 0%,#0f172a 100%);color:#f8fafc;border:1.5px solid rgba(232,196,116,.78);box-shadow:0 16px 38px rgba(2,6,23,.76);font-family:system-ui,-apple-system,sans-serif;display:none}",
    "html[data-theme='light'] #cgCl21Settings{background:linear-gradient(155deg,#ffffff 0%,#f8fafc 100%);color:#0f172a;border-color:rgba(180,132,34,.72);box-shadow:0 16px 36px rgba(15,23,42,.20)}",
    "#cgCl21Settings.is-open{display:block}",
    ".cg-cls-head{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:900;color:#fde68a;padding-bottom:7px;margin-bottom:8px;border-bottom:1px solid rgba(232,196,116,.24)}",
    "html[data-theme='light'] .cg-cls-head{color:#92400e;border-bottom-color:rgba(180,132,34,.22)}",
    ".cg-cls-xbtn{position:static!important;width:24px!important;height:24px!important;border-radius:7px!important;font-size:14px!important}",
    ".cg-cls-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;font-weight:700;margin-bottom:8px;cursor:pointer}",
    ".cg-cls-row input[type='checkbox']{width:15px;height:15px;accent-color:#d97706;cursor:pointer}",
    ".cg-cls-ints{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:4px 0 9px}",
    ".cg-cls-ibtn{padding:4px 5px;border-radius:7px;border:1px solid rgba(148,163,184,.34);background:rgba(255,255,255,.06);color:#e2e8f0;font-size:10px;font-weight:800;cursor:pointer}",
    "html[data-theme='light'] .cg-cls-ibtn{background:#f1f5f9;color:#334155;border-color:#cbd5e1}",
    ".cg-cls-ibtn.is-on{background:#e8c474;color:#0f172a;border-color:#fde68a}",
    ".cg-cls-btn{width:100%;padding:6.5px 8px;border-radius:9px;border:1px solid rgba(232,196,116,.52);background:rgba(232,196,116,.14);color:#fde68a;font-size:11px;font-weight:800;cursor:pointer;margin-top:5px}",
    "html[data-theme='light'] .cg-cls-btn{background:#fef3c7;color:#92400e;border-color:#f59e0b}",
    ".cg-cls-btn.is-save{background:linear-gradient(135deg,#059669,#047857);color:#fff;border-color:rgba(167,243,208,.55)}",
    ".cg-cls-btn.is-prim{background:linear-gradient(135deg,#dc2626,#b91c1c);color:#fff;border-color:rgba(253,230,138,.5)}",

    "@media(max-width:640px){",
      ".cg-cl21-actor{width:142px;height:118px}",
      ".cg-cl21-actor.is-bottom{bottom:8px}",
      ".cg-cl21-actor.is-top{top:106px}",
      ".cg-cl21-rig-box{width:142px;height:116px}",
      ".cg-cl21-bubble{width:202px;max-width:calc(100vw - 146px);padding:6.5px 19px 6px 8.5px;border-radius:10px}",
      ".cg-cl21-actor.is-bottom .cg-cl21-bubble{bottom:6px;top:auto}",
      ".cg-cl21-actor.is-top .cg-cl21-bubble{top:6px;bottom:auto}",
      ".cg-cl21-actor.is-edge-left .cg-cl21-bubble{left:calc(100% - 6px)}",
      ".cg-cl21-actor.is-edge-right .cg-cl21-bubble{right:calc(100% - 6px)}",
      ".cg-cl21-actor.is-bottom.is-edge-left .cg-cl21-bubble::before,.cg-cl21-actor.is-bottom.is-edge-right .cg-cl21-bubble::before{bottom:22px}",
      ".cg-cl21-actor.is-top.is-edge-left .cg-cl21-bubble::before,.cg-cl21-actor.is-top.is-edge-right .cg-cl21-bubble::before{top:16px}",
      ".cg-cl21-hello{font-size:11.6px;margin-bottom:3px;padding-bottom:3px}",
      ".cg-cl21-tbadge,.cg-cl21-stag{font-size:7.6px;padding:1px 4.5px}",
      ".cg-cl21-line{font-size:8.9px;line-height:1.28}",
      ".cg-cl21-acts{margin-top:4px;padding-top:4px;gap:3.5px}",
      ".cg-cl21-mbtn{font-size:8.2px;padding:2px 5px}",
      ".cg-cl21-x{width:15px;height:15px;font-size:9.5px;top:4px;right:4px}",
      "#cgCl21OrbWrap{left:10px;top:106px}",
      ".cg-cl21-orb{width:40px;height:40px}",
      ".cg-cl21-orb-face{top:6px}",
      ".cg-cl21-orb-dot{width:16px;height:16px;font-size:8.5px}",
      "#cgCl21DockTab{top:46%;width:24px;min-width:24px;padding:4px 2px;border-radius:0 9px 9px 0;opacity:.78}",
      ".cg-cl21-tab-ava{width:19px;height:19px}",
      ".cg-cl21-tab-chev{font-size:10px}",
      "#cgCl21Settings{left:10px;top:162px}",
    "}",
    "", "html[data-theme=\x27light\x27] #cgCl21Settings .cg-cls-ibtn.is-on{background:linear-gradient(135deg,#0f172a,#1e293b)!important;color:#fde68a!important;border-color:#0f172a!important;box-shadow:0 2px 8px rgba(15,23,42,.22)!important}", "html[data-theme=\x27dark\x27] #cgCl21Settings .cg-cls-ibtn.is-on{background:linear-gradient(135deg,#f3d284,#d9a53b)!important;color:#0b1120!important;border-color:#fde68a!important;box-shadow:0 2px 8px rgba(232,196,116,.32)!important}", ".cg-cl21-orb-dot{display:inline-flex!important;align-items:center!important;justify-content:center!important;line-height:1!important;padding:0!important}", ".cg-cl21-x,.cg-cls-xbtn{display:inline-flex!important;align-items:center!important;justify-content:center!important;line-height:1!important;padding:0!important;text-align:center!important}", ".cg-cl21-bubble{backdrop-filter:blur(12px)!important;-webkit-backdrop-filter:blur(12px)!important;padding:10px 26px 9px 12px!important}", ".cg-cl21-line{font-size:10.8px!important;line-height:1.44!important;letter-spacing:.005em!important}", ".cg-cl21-hello{font-size:15.2px!important;letter-spacing:.025em!important}", "@media(prefers-reduced-motion:reduce){#cgCl21Stage,#cgCl21OrbWrap,#cgCl21DockTab,#cgCl21Settings{display:none!important}}"
  ].join("\n");

  var styleTag = document.createElement("style");
  styleTag.id = "cgV336CleanyV21Css";
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  /* ================= 3) VOLLSTAENDIGES 3D-BUEHNEN-SVG (ALLE 9 SZENEN + 11 GELENKE + GESCHLOSSENE FINGER + HELL/DUNKEL-SCHATTEN) ================= */
  var STAGE_SVG =
    '<svg class="cg-cl21-svg" viewBox="-96 -166 266 206" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<radialGradient id="cg21PodDark" cx="50%" cy="42%" r="58%"><stop offset="0%" stop-color="#2563eb" stop-opacity="0.54"/><stop offset="56%" stop-color="#121827" stop-opacity="0.96"/><stop offset="100%" stop-color="#07090f"/></radialGradient>' +
        '<radialGradient id="cg21SpotDark" cx="50%" cy="100%" r="74%"><stop offset="0%" stop-color="#fde68a" stop-opacity="0.22"/><stop offset="100%" stop-color="#fde68a" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="cg21AmbDark" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#0c1326" stop-opacity="0.34"/><stop offset="55%" stop-color="#263554" stop-opacity="0.16"/><stop offset="100%" stop-color="#64748b" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="cg21FootDark" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#0b1224" stop-opacity="0.54"/><stop offset="44%" stop-color="#1e2d4d" stop-opacity="0.28"/><stop offset="76%" stop-color="#64748b" stop-opacity="0.10"/><stop offset="100%" stop-color="#94a3b8" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="cg21PodLight" cx="50%" cy="38%" r="60%"><stop offset="0%" stop-color="#ffffff"/><stop offset="54%" stop-color="#f1f5f9"/><stop offset="100%" stop-color="#cbd5e1"/></radialGradient>' +
        '<radialGradient id="cg21SpotLight" cx="50%" cy="100%" r="74%"><stop offset="0%" stop-color="#fef3c7" stop-opacity="0.36"/><stop offset="100%" stop-color="#fef3c7" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="cg21AmbLight" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#475569" stop-opacity="0.20"/><stop offset="56%" stop-color="#94a3b8" stop-opacity="0.10"/><stop offset="100%" stop-color="#cbd5e1" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="cg21FootLight" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#334155" stop-opacity="0.34"/><stop offset="46%" stop-color="#64748b" stop-opacity="0.17"/><stop offset="78%" stop-color="#94a3b8" stop-opacity="0.06"/><stop offset="100%" stop-color="#cbd5e1" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="cg21StepSoftGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fde68a" stop-opacity="0.26"/><stop offset="45%" stop-color="#cbd5e1" stop-opacity="0.14"/><stop offset="100%" stop-color="#94a3b8" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="cg21Glove" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#3b78c8"/><stop offset="48%" stop-color="#1f539e"/><stop offset="100%" stop-color="#113163"/></linearGradient><linearGradient id="cg21FingerCyl" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#15376b"/><stop offset="22%" stop-color="#3f7fd1"/><stop offset="44%" stop-color="#2b64b3"/><stop offset="76%" stop-color="#1b4687"/><stop offset="100%" stop-color="#0d254d"/></linearGradient><linearGradient id="cg21ThumbCyl" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4b8be0"/><stop offset="52%" stop-color="#2257a3"/><stop offset="100%" stop-color="#0f2b57"/></linearGradient>' +
        '<linearGradient id="cg21GloveDk" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#3b82f6"/><stop offset="55%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#0d215c"/></linearGradient>' +
        '<linearGradient id="cg21Steel" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#f8fafc"/><stop offset="42%" stop-color="#cbd5e1"/><stop offset="72%" stop-color="#64748b"/><stop offset="100%" stop-color="#334155"/></linearGradient><linearGradient id="cg21SteelDk" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e2e8f0"/><stop offset="55%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#475569"/></linearGradient><linearGradient id="cg21Glass3D" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.72"/><stop offset="50%" stop-color="#38bdf8" stop-opacity="0.34"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0.46"/></linearGradient><linearGradient id="cg21Red" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f87171"/><stop offset="48%" stop-color="#dc2626"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient>' +
        '<linearGradient id="cg21Rug" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#dc2626"/><stop offset="55%" stop-color="#991b1b"/><stop offset="100%" stop-color="#5c0c0c"/></linearGradient>' +
        '<linearGradient id="cg21Wood" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#fcd34d"/><stop offset="48%" stop-color="#b45309"/><stop offset="100%" stop-color="#78350f"/></linearGradient>' +
        '<linearGradient id="cg21SofaA" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#64748b"/><stop offset="100%" stop-color="#273244"/></linearGradient>' +
        '<linearGradient id="cg21SofaB" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></linearGradient>' +
        '<linearGradient id="cg21BushA" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#4ade80"/><stop offset="56%" stop-color="#16a34a"/><stop offset="100%" stop-color="#14532d"/></linearGradient>' +
        '<linearGradient id="cg21BushB" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#22c55e"/><stop offset="100%" stop-color="#0d3b1e"/></linearGradient>' +
        '<linearGradient id="cg21Can" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#6ee7b7"/><stop offset="48%" stop-color="#10b981"/><stop offset="100%" stop-color="#065f46"/></linearGradient>' +
        '<linearGradient id="cg21Stone" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f1f5f9"/><stop offset="58%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#475569"/></linearGradient>' +
        '<linearGradient id="cg21BoxF" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f3c07a"/><stop offset="58%" stop-color="#c9893d"/><stop offset="100%" stop-color="#8a5219"/></linearGradient>' +
        '<linearGradient id="cg21BoxT" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#fde4b6"/><stop offset="100%" stop-color="#d99a4e"/></linearGradient>' +
        '<radialGradient id="cg21Bubble" cx="32%" cy="30%" r="68%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.96"/><stop offset="52%" stop-color="#bae6fd" stop-opacity="0.72"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0.48"/></radialGradient>' +

        '<clipPath id="cg21CHead"><polygon points="78,0 246,0 240,148 205,168 150,174 102,162 82,126"/></clipPath>' +
        '<clipPath id="cg21CTorso"><polygon points="102,158 205,158 205,256 150,264 102,256"/></clipPath>' +
        '<clipPath id="cg21CLArmUp"><polygon points="78,154 108,144 108,228 70,228 70,162"/></clipPath>' +
        '<clipPath id="cg21CLForeFull"><polygon points="0,80 80,124 80,228 0,228"/></clipPath>' +
        '<clipPath id="cg21CLForeWrist"><polygon id="cg21PolyLForeWrist" points="65,158 82,158 82,228 65,228"/></clipPath>' +
        '<clipPath id="cg21CRArmUp"><polygon points="199,130 237,130 237,228 199,228"/></clipPath>' +
        '<clipPath id="cg21CRForeFull"><polygon points="226,130 300,130 300,228 226,228"/></clipPath>' +
        '<clipPath id="cg21CRForeWrist"><polygon id="cg21PolyRForeWrist" points="224,128 242,128 242,228 224,228"/></clipPath>' +
        '<clipPath id="cg21CTail"><polygon points="205,227 300,227 300,326 205,326"/></clipPath>' +
        '<clipPath id="cg21CLThigh"><polygon id="cg21PolyLThigh" points="58,248 150,248 150,327 58,327"/></clipPath>' +
        '<clipPath id="cg21CLShin"><polygon id="cg21PolyLShin" points="58,317 150,317 150,400 58,400"/></clipPath>' +
        '<clipPath id="cg21CRThigh"><polygon id="cg21PolyRThigh" points="152,248 208,248 208,327 152,327"/></clipPath>' +
        '<clipPath id="cg21CRShin"><polygon id="cg21PolyRShin" points="152,317 208,317 208,326 238,326 238,400 152,400"/></clipPath>' +
      '<clipPath id="cg21RollRevealClip"><polygon id="cg21RollRevealPoly" points="-24,24 28,-18 76,-18 42,24"/></clipPath></defs>' +

      '<g id="cg21Podium">' +
        '<ellipse id="cg21PodUnder" cx="30" cy="18" rx="124" ry="21" fill="rgba(2,6,23,0.72)"/>' +
        '<ellipse id="cg21PodRim" cx="30" cy="12" rx="122" ry="19" fill="url(#cg21PodDark)" stroke="#e8c474" stroke-width="2.2"/>' +
        '<ellipse id="cg21PodInner" cx="30" cy="11" rx="106" ry="13.5" fill="none" stroke="rgba(253,230,138,0.36)" stroke-width="1"/>' +
        '<path id="cg21PodSpot" d="M-70,6 L-50,-136 L112,-136 L128,6 Z" fill="url(#cg21SpotDark)"/>' +
      '</g>' +

      '<g id="cg21StageProps">' +
        '<g id="cg21P_entruempelung" opacity="0"><ellipse cx="78" cy="14" rx="54" ry="10" fill="rgba(2,6,23,0.38)"/><g transform="translate(34,-28)"><polygon points="0,11 23,0 46,11 23,22" fill="url(#cg21BoxT)" stroke="#5c2d0c" stroke-width="1.8"/><rect x="0" y="11" width="46" height="30" rx="3" fill="url(#cg21BoxF)" stroke="#5c2d0c" stroke-width="2.0"/><rect x="18" y="11" width="10" height="14" fill="rgba(255,255,255,0.48)"/><rect x="27" y="23" width="14" height="10" rx="1.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.9"/><line x1="29" y1="26.5" x2="39" y2="26.5" stroke="#dc2626" stroke-width="1.4"/><line x1="29" y1="30" x2="37" y2="30" stroke="#475569" stroke-width="1.1"/></g><g transform="translate(76,-22)"><polygon points="0,10 20,0 40,10 20,20" fill="url(#cg21BoxT)" stroke="#5c2d0c" stroke-width="1.7"/><rect x="0" y="10" width="40" height="27" rx="3" fill="url(#cg21BoxF)" stroke="#5c2d0c" stroke-width="1.9"/><rect x="15" y="10" width="10" height="12" fill="rgba(255,255,255,0.44)"/><rect x="23" y="21" width="13" height="9" rx="1.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.9"/><line x1="25" y1="24.5" x2="34" y2="24.5" stroke="#dc2626" stroke-width="1.3"/></g><g transform="translate(50,-59)"><polygon points="0,9 19,0 38,9 19,18" fill="url(#cg21BoxT)" stroke="#5c2d0c" stroke-width="1.7"/><rect x="0" y="9" width="38" height="25" rx="2.5" fill="url(#cg21BoxF)" stroke="#5c2d0c" stroke-width="1.9"/><rect x="15" y="9" width="8" height="11" fill="rgba(255,255,255,0.45)"/><rect x="21" y="19" width="12" height="8" rx="1.2" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.9"/><line x1="23" y1="22.5" x2="31" y2="22.5" stroke="#dc2626" stroke-width="1.2"/></g><g transform="translate(-84,-16)"><ellipse cx="18" cy="29" rx="22" ry="5" fill="rgba(2,6,23,0.32)"/><polygon points="0,9 18,0 36,9 18,18" fill="url(#cg21BoxT)" stroke="#5c2d0c" stroke-width="1.7"/><rect x="0" y="9" width="36" height="23" rx="2.5" fill="url(#cg21BoxF)" stroke="#5c2d0c" stroke-width="1.9"/><rect x="14" y="9" width="8" height="10" fill="rgba(255,255,255,0.42)"/></g></g><g id="cg21P_gebaeude_win" opacity="0"><rect x="16" y="-110" width="88" height="102" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="3.2"/><rect x="22" y="-104" width="76" height="90" rx="3" fill="url(#cg21Glass3D)" stroke="#94a3b8" stroke-width="1.6"/><line x1="60" y1="-104" x2="60" y2="-14" stroke="#e2e8f0" stroke-width="3.2"/><line x1="22" y1="-59" x2="98" y2="-59" stroke="#e2e8f0" stroke-width="3.2"/><rect id="cg21WinSheen" x="26" y="-98" width="26" height="78" rx="4" fill="rgba(255,255,255,0.34)"/><path d="M30,-94 L46,-74 M68,-94 L86,-72 M30,-46 L48,-24" stroke="rgba(255,255,255,0.82)" stroke-width="2.4" stroke-linecap="round"/><rect x="13" y="-10" width="94" height="7" rx="2.5" fill="url(#cg21Stone)" stroke="#475569" stroke-width="1.3"/><g id="cg21WinSpark" fill="#fde68a"><circle cx="38" cy="-82" r="3.4"/><circle cx="82" cy="-40" r="3.8"/><circle cx="44" cy="-24" r="2.8"/></g></g><g id="cg21P_winter_sand" opacity="0"><path d="M4,15 Q68,-4 136,15 Z" fill="#bae6fd" opacity="0.62" stroke="#e0f2fe" stroke-width="1.5"/><g transform="translate(98,-12)"><path d="M-14,-20 L14,-20 L11,16 L-11,16 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><ellipse cx="0" cy="-20" rx="14" ry="4.5" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/><path d="M-12,-20 Q0,-34 12,-20" fill="none" stroke="#64748b" stroke-width="2.2"/><rect x="-9" y="-8" width="18" height="10" rx="2" fill="#0f172a"/><text x="0" y="-1" text-anchor="middle" fill="#fde68a" font-size="6" font-weight="900">SPLITT</text></g><g id="cg21SandGround" fill="#b45309" opacity="0.88"><circle cx="32" cy="10" r="2.0"/><circle cx="46" cy="12" r="2.2"/><circle cx="60" cy="9" r="2.3"/><circle cx="74" cy="12" r="2.0"/><circle cx="88" cy="10" r="2.1"/></g></g><g id="cg21P_garten_leaves" opacity="0"><ellipse id="cg21Leaf1" cx="70" cy="-46" rx="5.2" ry="2.7" fill="#22c55e" stroke="#14532d" stroke-width="0.9"/><ellipse id="cg21Leaf2" cx="92" cy="-52" rx="4.8" ry="2.4" fill="#4ade80" stroke="#14532d" stroke-width="0.9"/><ellipse id="cg21Leaf3" cx="80" cy="-34" rx="5.0" ry="2.6" fill="#16a34a" stroke="#14532d" stroke-width="0.9"/></g><g id="cg21P_teppich_schaum" opacity="0"><g id="cg21FoamPad1" fill="rgba(240,249,255,0.94)" stroke="#bae6fd" stroke-width="1.2"><ellipse cx="48" cy="2" rx="16" ry="6"/><ellipse cx="64" cy="-2" rx="14" ry="5.8"/><ellipse cx="82" cy="3" rx="15" ry="5.5"/></g><g id="cg21FoamPad2" fill="rgba(224,242,254,0.90)" stroke="#ffffff" stroke-width="1"><circle cx="54" cy="-8" r="5"/><circle cx="72" cy="-10" r="6"/><circle cx="88" cy="-6" r="4.5"/></g><g id="cg21FoamSpark" fill="#fde68a"><circle cx="44" cy="-12" r="2.6"/><circle cx="78" cy="-15" r="3.1"/><circle cx="96" cy="-4" r="2.4"/></g></g><g id="cg21P_polster_dampf" opacity="0"><g id="cg21Steam1" fill="rgba(241,245,249,0.78)"><ellipse cx="52" cy="-36" rx="13" ry="7.5"/><ellipse cx="62" cy="-42" rx="10" ry="6"/></g><g id="cg21Steam2" fill="rgba(224,242,254,0.74)"><ellipse cx="70" cy="-48" rx="15" ry="8.5"/><ellipse cx="80" cy="-54" rx="10" ry="6"/></g><g id="cg21Steam3" fill="rgba(255,255,255,0.80)"><ellipse cx="58" cy="-56" rx="11" ry="6.5"/></g></g><g id="cg21P_buero_sauger" opacity="0"><g id="cg21VacBody" transform="translate(-44,-4)"><ellipse cx="0" cy="14" rx="22" ry="5" fill="rgba(2,6,23,0.34)"/><rect x="-18" y="-10" width="36" height="22" rx="9" fill="url(#cg21Red)" stroke="#7f1d1d" stroke-width="1.8"/><rect x="-10" y="-6" width="20" height="8" rx="3" fill="#0f172a"/><circle cx="-11" cy="11" r="5.5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.4"/><circle cx="11" cy="11" r="5.5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.4"/></g><g fill="#cbd5e1"><circle id="cg21Dust1" cx="62" cy="8" r="2.3"/><circle id="cg21Dust2" cx="74" cy="4" r="2.0"/><circle id="cg21Dust3" cx="84" cy="9" r="2.2"/></g></g><g id="cg21P_entruempelung_karre" opacity="0"><g id="cg21TrolleyGrp" transform="translate(0,0)"><ellipse cx="72" cy="14" rx="36" ry="7" fill="rgba(2,6,23,0.32)"/><path d="M48,-54 L64,4 L102,4" fill="none" stroke="#dc2626" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(58,-28) rotate(-14)"><rect x="0" y="0" width="38" height="28" rx="3" fill="url(#cg21BoxF)" stroke="#78350f" stroke-width="1.8"/><rect x="14" y="0" width="10" height="11" fill="rgba(255,255,255,0.42)"/><rect x="2" y="-24" width="34" height="24" rx="2.5" fill="url(#cg21BoxT)" stroke="#78350f" stroke-width="1.7"/><rect x="14" y="-24" width="8" height="9" fill="rgba(255,255,255,0.40)"/></g><g id="cg21TrolleyWheel" transform="translate(64,6)"><circle cx="0" cy="0" r="10" fill="#1e293b" stroke="#0f172a" stroke-width="2.2"/><circle cx="0" cy="0" r="4.2" fill="#e8c474"/><line x1="-6" y1="0" x2="6" y2="0" stroke="#94a3b8" stroke-width="1.4"/></g></g></g><g id="cg21P_teppich_ausrollen" opacity="0"><ellipse id="cg21RollFloorSh" cx="58" cy="14" rx="74" ry="10" fill="rgba(2,6,23,0.34)"/><g clip-path="url(#cg21RollRevealClip)"><path d="M-12,16 L26,-14 L138,-14 L106,19 Z" fill="url(#cg21Rug)" stroke="#f6dca0" stroke-width="2.6"/><path d="M4,12 L34,-8 L122,-8 L96,13 Z" fill="none" stroke="#fde68a" stroke-width="1.5"/><polygon points="62,-4 82,3 62,10 42,3" fill="rgba(15,23,42,0.52)" stroke="#fde68a" stroke-width="1.4"/><ellipse cx="62" cy="3" rx="7.5" ry="2.8" fill="#f59e0b"/><path d="M-12,16 L-20,16 M-6,10 L-14,10 M0,4 L-8,4 M6,-2 L-2,-2 M12,-8 L4,-8" stroke="#fef3c7" stroke-width="1.9" stroke-linecap="round"/></g><g id="cg21RugRollCyl" transform="translate(64,2)"><path d="M-22,16 L18,-14 L27,-11 L-13,19 Z" fill="rgba(2,6,23,0.38)"/><path d="M-22,11 L16,-19 C23,-20 28,-14 25,-7 L-13,23 C-20,24 -25,18 -22,11 Z" fill="url(#cg21Rug)" stroke="#f6dca0" stroke-width="1.8"/><path d="M-16,13 L18,-13" fill="none" stroke="rgba(253,230,138,0.42)" stroke-width="1.6" stroke-linecap="round"/><path d="M-5,-1 L4,-8 C8,-8 11,-4 9,1 L0,8 C-4,8 -7,4 -5,-1 Z" fill="#d4a03a" stroke="#fef3c7" stroke-width="1.0"/><ellipse cx="-17" cy="17" rx="6.6" ry="7.4" fill="#7f1d1d" stroke="#fde68a" stroke-width="1.5"/><path id="cg21RollSpiral" d="M-17,17 m-4,0 a4,4 0 1,0 8,0 a2.8,2.8 0 1,0 -5.6,0 a1.4,1.4 0 1,0 2.8,0" fill="none" stroke="#fef3c7" stroke-width="1.2" stroke-linecap="round"/></g><g id="cg21RollSpark" fill="#fde68a"><circle cx="24" cy="-6" r="2.8"/><circle cx="56" cy="-14" r="3.4"/><circle cx="88" cy="-4" r="2.6"/></g></g><g id="cg21P_zebra_plissee" opacity="0"><rect x="34" y="-114" width="84" height="9" rx="4" fill="url(#cg21Steel)" stroke="#475569" stroke-width="1.4"/><g id="cg21PlisseeFolds"><polygon points="38,-105 114,-105 110,-93 42,-93" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/><polygon points="42,-93 110,-93 114,-81 38,-81" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1"/><polygon points="38,-81 114,-81 110,-69 42,-69" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/><polygon points="42,-69 110,-69 114,-57 38,-57" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1"/><polygon points="38,-57 114,-57 110,-45 42,-45" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/><polygon points="42,-45 110,-45 114,-33 38,-33" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1"/><polygon points="38,-33 114,-33 110,-21 42,-21" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/></g><rect x="34" y="-21" width="84" height="8" rx="3.5" fill="url(#cg21Steel)" stroke="#475569" stroke-width="1.4"/><g id="cg21PlisseeSpark" fill="#fde68a"><circle cx="52" cy="-86" r="3.2"/><circle cx="96" cy="-54" r="3.6"/><circle cx="64" cy="-30" r="2.8"/></g></g><g id="cg21P_garten_laub" opacity="0"><ellipse cx="78" cy="13" rx="54" ry="8.5" fill="#16a34a" opacity="0.34"/><g id="cg21WindLines" stroke="rgba(224,242,254,0.82)" stroke-width="2.0" stroke-linecap="round" fill="none"><path d="M24,-34 Q46,-40 68,-32"/><path d="M30,-22 Q58,-28 86,-18"/><path d="M22,-12 Q48,-16 74,-8"/></g><ellipse id="cg21BLeaf1" cx="56" cy="-26" rx="6.2" ry="3.4" fill="#ea580c" stroke="#7c2d12" stroke-width="0.9"/><ellipse id="cg21BLeaf2" cx="78" cy="-36" rx="5.8" ry="3.2" fill="#f59e0b" stroke="#78350f" stroke-width="0.9"/><ellipse id="cg21BLeaf3" cx="94" cy="-16" rx="6.0" ry="3.2" fill="#dc2626" stroke="#7f1d1d" stroke-width="0.9"/><ellipse id="cg21BLeaf4" cx="68" cy="-8"  rx="5.6" ry="3.0" fill="#d97706" stroke="#78350f" stroke-width="0.9"/></g><g id="cg21P_winter_schaufel" opacity="0"><path id="cg21SnowHeap" d="M20,15 Q74,-22 132,15 Z" fill="#f8fafc" stroke="#bae6fd" stroke-width="2.2"/><path d="M44,12 Q78,-10 116,12" fill="none" stroke="#e0f2fe" stroke-width="2.0"/><g fill="#ffffff" stroke="#bae6fd" stroke-width="0.9"><circle id="cg21ShovSnow1" cx="74" cy="-24" r="4.4"/><circle id="cg21ShovSnow2" cx="92" cy="-34" r="3.6"/><circle id="cg21ShovSnow3" cx="108" cy="-20" r="4.0"/></g></g><g id="cg21P_teppich" opacity="0">' +
          '<path d="M-12,16 L26,-14 L142,-14 L110,20 Z" fill="url(#cg21Rug)" stroke="#f6dca0" stroke-width="2.8"/>' +
          '<path d="M4,12 L34,-8 L126,-8 L100,14 Z" fill="none" stroke="#fde68a" stroke-width="1.6"/>' +
          '<polygon points="66,-4 86,3 66,10 46,3" fill="rgba(15,23,42,0.52)" stroke="#fde68a" stroke-width="1.4"/>' +
          '<ellipse cx="66" cy="3" rx="8" ry="3" fill="#f59e0b"/>' +
          '<path d="M142,-14 L150,-14 M137,-8 L145,-8 M131,-2 L139,-2 M125,4 L133,4 M119,10 L127,10 M113,16 L121,16" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M-12,16 L-20,16 M-6,10 L-14,10 M0,4 L-8,4 M6,-2 L-2,-2 M12,-8 L4,-8" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/>' +
          '<g id="cg21ScrubHead" transform="translate(52,2)">' +
            '<ellipse cx="0" cy="6" rx="23" ry="7.5" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>' +
            '<g transform="translate(0,3) scale(1,0.3)"><g id="cg21BrushSpin">' +
              '<circle cx="0" cy="0" r="21" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>' +
              '<line x1="-19" y1="0" x2="19" y2="0" stroke="#b45309" stroke-width="3"/><line x1="0" y1="-19" x2="0" y2="19" stroke="#b45309" stroke-width="3"/>' +
              '<line x1="-13" y1="-13" x2="13" y2="13" stroke="#d97706" stroke-width="2.5"/><line x1="13" y1="-13" x2="-13" y2="13" stroke="#d97706" stroke-width="2.5"/>' +
            '</g></g>' +
            '<ellipse cx="0" cy="-1" rx="19" ry="5.8" fill="url(#cg21Red)" stroke="#fde68a" stroke-width="1.4"/>' +
            '<rect x="-8" y="-12" width="16" height="10" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<circle cx="0" cy="-7" r="3" fill="#fde68a"/>' +
            '<g fill="url(#cg21Bubble)" stroke="#e0f2fe" stroke-width="0.9"><circle id="cg21RugBub1" cx="-18" cy="-10" r="5.2"/><circle id="cg21RugBub2" cx="4" cy="-18" r="6.4"/><circle id="cg21RugBub3" cx="20" cy="-11" r="4.6"/></g>' +
          '</g>' +
        '</g>' +

        '<g id="cg21P_flicken" opacity="0">' +
          '<path d="M22,15 L40,-60 L134,-60 L124,17 Z" fill="url(#cg21Rug)" stroke="#f6dca0" stroke-width="2.6"/>' +
          '<path d="M34,9 L48,-50 L122,-50 L112,9 Z" fill="none" stroke="#fde68a" stroke-width="1.5"/>' +
          '<polygon points="82,-36 100,-20 82,-4 64,-20" fill="rgba(15,23,42,0.48)" stroke="#fde68a" stroke-width="1.4"/>' +
          '<path d="M40,-56 L28,-58 M37,-46 L25,-48 M34,-36 L22,-38 M31,-26 L19,-28 M28,-16 L16,-18 M25,-6 L13,-8" stroke="#fde68a" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path id="cg21StitchGlow" d="M36,-48 L32,-38 L38,-28 L30,-18 L36,-8" fill="none" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 3"/>' +
        '</g>' +

        '<g id="cg21P_polster" opacity="0">' +
          '<ellipse cx="80" cy="12" rx="54" ry="8" fill="rgba(51,65,85,0.28)"/>' +
          '<rect x="36" y="0" width="7" height="10" rx="2" fill="#78350f"/><rect x="118" y="0" width="7" height="10" rx="2" fill="#78350f"/>' +
          '<rect x="32" y="-62" width="96" height="42" rx="13" fill="url(#cg21SofaA)" stroke="#94a3b8" stroke-width="1.6"/>' +
          '<line x1="80" y1="-60" x2="80" y2="-22" stroke="#1e293b" stroke-width="1.4"/>' +
          '<rect x="28" y="-24" width="104" height="25" rx="8" fill="url(#cg21SofaA)" stroke="#64748b" stroke-width="1.5"/>' +
          '<rect x="36" y="-29" width="42" height="18" rx="6" fill="url(#cg21SofaB)" stroke="#e2e8f0" stroke-width="1.1"/>' +
          '<rect x="82" y="-29" width="42" height="18" rx="6" fill="url(#cg21SofaB)" stroke="#e2e8f0" stroke-width="1.1"/>' +
          '<rect x="22" y="-39" width="16" height="40" rx="7" fill="url(#cg21SofaA)" stroke="#94a3b8" stroke-width="1.4"/>' +
          '<rect x="122" y="-39" width="16" height="40" rx="7" fill="url(#cg21SofaA)" stroke="#94a3b8" stroke-width="1.4"/>' +
          '<rect x="96" y="-52" width="20" height="20" rx="5" transform="rotate(11 106 -42)" fill="url(#cg21Red)" stroke="#fde68a" stroke-width="1.3"/>' +
          '<g id="cg21SofaMist" fill="url(#cg21Bubble)" opacity="0.92"><circle cx="52" cy="-34" r="4"/><circle cx="64" cy="-42" r="5"/><circle cx="76" cy="-32" r="3.6"/></g>' +
        '</g>' +

        '<g id="cg21P_garten" opacity="0">' +
          '<ellipse cx="86" cy="12" rx="50" ry="8" fill="rgba(51,65,85,0.26)"/>' +
          '<g id="cg21BushSway" transform="translate(86,10)">' +
            '<circle cx="-26" cy="-24" r="24" fill="url(#cg21BushB)"/><circle cx="22" cy="-26" r="26" fill="url(#cg21BushB)"/><circle cx="0" cy="-44" r="26" fill="url(#cg21BushB)"/>' +
            '<circle cx="-18" cy="-18" r="20" fill="url(#cg21BushA)"/><circle cx="16" cy="-18" r="21" fill="url(#cg21BushA)"/><circle cx="-2" cy="-32" r="21" fill="url(#cg21BushA)"/>' +
            '<circle cx="-20" cy="-24" r="5.5" fill="#fde047" stroke="#f97316" stroke-width="1.3"/><circle cx="5" cy="-40" r="6" fill="#fb7185" stroke="#ffffff" stroke-width="1.2"/>' +
            '<circle cx="24" cy="-22" r="5.2" fill="#fde047" stroke="#f97316" stroke-width="1.3"/><circle cx="-4" cy="-15" r="4.8" fill="#f472b6" stroke="#ffffff" stroke-width="1.1"/>' +
          '</g>' +
        '</g>' +

        '<g id="cg21P_gebaeude" opacity="0">' +
          '<ellipse cx="84" cy="12" rx="50" ry="8" fill="rgba(51,65,85,0.26)"/>' +
          '<polygon points="32,12 32,-8 132,-8 132,12" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/><polygon points="32,-8 50,-14 132,-14 132,-8" fill="url(#cg21Stone)"/>' +
          '<polygon points="50,-8 50,-28 132,-28 132,-8" fill="#3b4960" stroke="#94a3b8" stroke-width="1.2"/><polygon points="50,-28 68,-34 132,-34 132,-28" fill="url(#cg21Stone)"/>' +
          '<polygon points="68,-28 68,-48 132,-48 132,-28" fill="#475569" stroke="#94a3b8" stroke-width="1.2"/><polygon points="68,-48 86,-54 132,-54 132,-48" fill="url(#cg21Stone)"/>' +
          '<polygon points="86,-48 86,-68 132,-68 132,-48" fill="#52627a" stroke="#94a3b8" stroke-width="1.2"/><polygon points="86,-68 104,-74 132,-74 132,-68" fill="url(#cg21Stone)"/>' +
          '<line x1="38" y1="-9" x2="38" y2="-42" stroke="#cbd5e1" stroke-width="2.5"/><line x1="76" y1="-49" x2="76" y2="-82" stroke="#cbd5e1" stroke-width="2.5"/><line x1="114" y1="-70" x2="114" y2="-102" stroke="#cbd5e1" stroke-width="2.5"/>' +
          '<line x1="30" y1="-38" x2="124" y2="-106" stroke="#e8c474" stroke-width="3.8" stroke-linecap="round"/>' +
          '<g id="cg21StairSpark" fill="#fde68a"><circle cx="42" cy="-12" r="3.4"/><circle cx="62" cy="-32" r="3.8"/><circle cx="82" cy="-52" r="3"/></g>' +
        '</g>' +

        '<g id="cg21P_zebra" opacity="0">' +
          '<rect x="44" y="-114" width="82" height="11" rx="5" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>' +
          '<rect x="49" y="-103" width="72" height="100" rx="4" fill="#0f172a" stroke="#e2e8f0" stroke-width="2"/>' +
          '<g id="cg21ZSlats"><rect x="51" y="-97" width="68" height="12" fill="#f8fafc"/><rect x="51" y="-76" width="68" height="12" fill="#f8fafc"/><rect x="51" y="-55" width="68" height="12" fill="#f8fafc"/><rect x="51" y="-34" width="68" height="12" fill="#f8fafc"/></g>' +
          '<rect x="48" y="-9" width="74" height="6" rx="3" fill="#cbd5e1"/>' +
          '<line x1="125" y1="-104" x2="125" y2="-34" stroke="#e2e8f0" stroke-width="1.6" stroke-dasharray="2 2"/><circle cx="125" cy="-30" r="3.5" fill="#e8c474"/>' +
          '<g id="cg21ZSpark" fill="#fde68a"><circle cx="64" cy="-86" r="3.4"/><circle cx="102" cy="-60" r="4"/><circle cx="76" cy="-30" r="3"/></g>' +
        '</g>' +

        '<g id="cg21P_buero" opacity="0">' +
          '<rect x="38" y="-48" width="84" height="9" rx="3" fill="url(#cg21Stone)"/>' +
          '<rect x="44" y="-39" width="6" height="51" fill="#475569"/><rect x="110" y="-39" width="6" height="51" fill="#475569"/>' +
          '<rect x="54" y="-90" width="52" height="34" rx="5" fill="#0284c7" stroke="#e2e8f0" stroke-width="2.2"/>' +
          '<rect x="76" y="-56" width="8" height="8" fill="#cbd5e1"/><rect x="58" y="-51" width="38" height="4" rx="2" fill="#334155"/>' +
          '<rect x="104" y="-58" width="10" height="10" rx="2" fill="#f8fafc" stroke="#dc2626" stroke-width="1.2"/>' +
          '<g id="cg21DeskSpark" fill="#fde68a"><circle cx="64" cy="-78" r="3.2"/><circle cx="96" cy="-66" r="3.8"/><circle cx="54" cy="-50" r="3"/></g>' +
        '</g>' +

        '<g id="cg21P_winter" opacity="0">' +
          '<path d="M4,14 Q68,-6 134,14 Z" fill="#cbd5e1" opacity="0.38"/>' +
          '<g id="cg21SnowCart" transform="translate(0,0)">' +
            '<path d="M32,-20 L28,11 L40,11" fill="none" stroke="#64748b" stroke-width="3.6" stroke-linecap="round"/>' +
            '<path d="M34,-38 Q68,-74 102,-40 Z" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>' +
            '<path d="M28,-40 L108,-42 L94,-10 L40,-10 Z" fill="url(#cg21Red)" stroke="#fde68a" stroke-width="2.2"/>' +
            '<line x1="94" y1="-10" x2="108" y2="-42" stroke="#f8fafc" stroke-width="2.5"/>' +
            '<g id="cg21CartWheel" transform="translate(100,-2)"><circle cx="0" cy="0" r="14" fill="#1e293b" stroke="#020617" stroke-width="2.6"/><circle cx="0" cy="0" r="6.5" fill="#e8c474"/><line x1="-10" y1="0" x2="10" y2="0" stroke="#94a3b8" stroke-width="2"/><line x1="0" y1="-10" x2="0" y2="10" stroke="#94a3b8" stroke-width="2"/></g>' +
          '</g>' +
          '<g fill="#bae6fd"><circle id="cg21SnowF1" cx="54" cy="-78" r="3.6"/><circle id="cg21SnowF2" cx="84" cy="-90" r="3"/><circle id="cg21SnowF3" cx="108" cy="-72" r="2.8"/></g>' +
        '</g>' +
      '</g>' +

      '<g id="cg21FloorEffects">' +
        '<ellipse id="cg21AmbShadow" cx="-42" cy="13.2" rx="34" ry="7.4" fill="url(#cg21AmbDark)" opacity="0.82"/>' +
        '<ellipse id="cg21StepImpR" cx="-54" cy="12.7" rx="14" ry="3.6" fill="url(#cg21StepSoftGrad)" opacity="0"/>' +
        '<ellipse id="cg21StepImpL" cx="-30" cy="12.7" rx="14" ry="3.6" fill="url(#cg21StepSoftGrad)" opacity="0"/>' +
        '<ellipse id="cg21FootShR" cx="-54" cy="12.6" rx="16" ry="4.2" fill="url(#cg21FootDark)" opacity="0.84"/>' +
        '<ellipse id="cg21FootShL" cx="-30" cy="12.6" rx="16" ry="4.2" fill="url(#cg21FootDark)" opacity="0.84"/>' +
        '<g id="cg21MoonSparks" opacity="0" fill="#f59e0b">' +
          '<ellipse id="cg21MoonGlow" cx="-42" cy="12.6" rx="38" ry="7.5" fill="rgba(246,220,160,0.28)"/>' +
          '<circle id="cg21Ms1" cx="-10" cy="10" r="2.4"/><circle id="cg21Ms2" cx="4" cy="6" r="2.0"/><circle id="cg21Ms3" cx="-24" cy="14" r="2.1"/>' +
        '</g>' +
      '</g>' +

      '<g id="cg21CharWrap" transform="translate(14, -132) scale(-0.37, 0.37)">' +
        '<g id="cg21Body">' +
          '<g id="cg21Tail"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CTail)"/></g>' +
          '' +
          '<g id="cg21RLeg"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CRThigh)"/><g id="cg21RShin"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CRShin)"/></g></g>' +
          '<g id="cg21LLeg"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CLThigh)"/><g id="cg21LShin"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CLShin)"/></g></g>' +
          '<g id="cg21Upper">' +
            '' +
            '<g id="cg21Torso"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CTorso)"/></g>' +
            '<g id="cg21Head"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CHead)"/></g>' +
            '<g id="cg21HugBoxWrap"><g id="cg21HugBox" opacity="0" transform="translate(86, 174)">' +
              '<polygon points="0,22 64,0 128,22 64,44" fill="url(#cg21BoxT)" stroke="#78350f" stroke-width="3.2"/>' +
              '<rect x="0" y="22" width="128" height="86" rx="8" fill="url(#cg21BoxF)" stroke="#78350f" stroke-width="3.6"/>' +
              '<line x1="0" y1="50" x2="128" y2="50" stroke="#78350f" stroke-width="2.6"/><rect x="48" y="22" width="32" height="34" fill="rgba(255,255,255,.38)"/>' +
              '<rect x="74" y="64" width="38" height="24" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
              '<line x1="80" y1="73" x2="106" y2="73" stroke="#dc2626" stroke-width="3.2"/><line x1="80" y1="81" x2="100" y2="81" stroke="#64748b" stroke-width="2.4"/>' +
            '</g></g>' +
            '<g id="cg21RArm"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CRArmUp)"/><g id="cg21RFore"><image id="cg21RForeImg" href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CRForeFull)"/></g></g>' +
            '<g id="cg21LArm"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CLArmUp)"/><g id="cg21LFore"><image id="cg21LForeImg" href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CLForeFull)"/></g></g>' +
            '<g id="cg21BoxFistsWrap"><g id="cg21BoxFists" opacity="0"><path d="M96,174 Q74,198 83,218" fill="none" stroke="#222b3a" stroke-width="22" stroke-linecap="round"/><path d="M204,174 Q226,198 217,218" fill="none" stroke="#1b2330" stroke-width="22" stroke-linecap="round"/><g transform="translate(86,218)"><ellipse cx="-4" cy="0" rx="13" ry="15" fill="url(#cg21Glove)" stroke="rgba(8,22,48,0.62)" stroke-width="1.6"/><path d="M-2,-11 C6,-12 14,-10 15,-6 C15,-2 6,-2 -2,-3 Z" fill="url(#cg21FingerCyl)" stroke="rgba(8,22,48,0.58)" stroke-width="1.2"/><path d="M-1,-3 C8,-4 16,-2 16,2 C16,6 8,6 -1,5 Z" fill="url(#cg21FingerCyl)" stroke="rgba(8,22,48,0.58)" stroke-width="1.2"/><path d="M-2,5 C6,4 14,6 14,10 C13,13 5,13 -2,12 Z" fill="url(#cg21FingerCyl)" stroke="rgba(8,22,48,0.58)" stroke-width="1.2"/><path d="M-4,11 C3,11 10,12 10,15 C9,18 2,18 -4,16 Z" fill="url(#cg21FingerCyl)" stroke="rgba(8,22,48,0.58)" stroke-width="1.2"/></g><g transform="translate(214,218) scale(-1,1)"><ellipse cx="-4" cy="0" rx="13" ry="15" fill="url(#cg21Glove)" stroke="rgba(8,22,48,0.62)" stroke-width="1.6"/><path d="M-2,-11 C6,-12 14,-10 15,-6 C15,-2 6,-2 -2,-3 Z" fill="url(#cg21FingerCyl)" stroke="rgba(8,22,48,0.58)" stroke-width="1.2"/><path d="M-1,-3 C8,-4 16,-2 16,2 C16,6 8,6 -1,5 Z" fill="url(#cg21FingerCyl)" stroke="rgba(8,22,48,0.58)" stroke-width="1.2"/><path d="M-2,5 C6,4 14,6 14,10 C13,13 5,13 -2,12 Z" fill="url(#cg21FingerCyl)" stroke="rgba(8,22,48,0.58)" stroke-width="1.2"/><path d="M-4,11 C3,11 10,12 10,15 C9,18 2,18 -4,16 Z" fill="url(#cg21FingerCyl)" stroke="rgba(8,22,48,0.58)" stroke-width="1.2"/></g></g></g>' +
          '</g>' +
        '</g>' +
      '</g>' +

      '<g id="cg21GripBack" opacity="0"><line id="cg21WristBridge" x1="-8" y1="-70" x2="-3" y2="-70" stroke="url(#cg21Glove)" stroke-width="8.2" stroke-linecap="round"/><ellipse id="cg21CuffRing" cx="-8" cy="-70" rx="5.0" ry="4.4" fill="url(#cg21Glove)" stroke="rgba(7,20,44,0.58)" stroke-width="0.75"/><g id="cg21PalmPos"><path d="M-6.2,-4.3 C-4.0,-5.8 3.8,-5.6 6.0,-3.7 C7.2,-2.3 7.2,2.7 5.6,4.5 C3.4,5.9 -4.2,5.8 -6.4,4.0 C-7.5,2.5 -7.3,-2.7 -6.2,-4.3 Z" fill="#163c78" stroke="rgba(6,18,40,0.62)" stroke-width="0.65"/><ellipse cx="-0.3" cy="-0.3" rx="4.8" ry="3.4" fill="#235aa8" opacity="0.82"/></g></g>' +

      '<g id="cg21ActiveTools">' +
        '<g id="cg21T_winter_sand" opacity="0"><g id="cg21ScoopGrp" transform="translate(-3,-70)"><rect x="-14" y="-3.2" width="19" height="6.4" rx="3" fill="url(#cg21Wood)" stroke="#78350f" stroke-width="1"/><path d="M4,-6.5 L28,-10 L32,6 L4,7 Z" fill="url(#cg21Red)" stroke="#fde68a" stroke-width="1.5"/><path d="M9,-4.5 Q19,-9 27,-3 L25,3.5 L9,3.5 Z" fill="#f59e0b"/></g><g fill="#d97706" stroke="#78350f" stroke-width="0.4"><circle id="cg21Grit1" cx="30" cy="-50" r="2.3"/><circle id="cg21Grit2" cx="44" cy="-42" r="2.1"/><circle id="cg21Grit3" cx="56" cy="-32" r="2.4"/><circle id="cg21Grit4" cx="68" cy="-20" r="2.0"/></g></g><g id="cg21T_garten_trim" opacity="0"><g id="cg21ShearGrp" transform="translate(-3,-70)"><g id="cg21ShearTop"><rect x="-24" y="-7.5" width="18" height="5.2" rx="2.6" fill="url(#cg21Red)" stroke="#450a0a" stroke-width="0.9"/><rect x="-7" y="-6.6" width="13" height="3.8" rx="1.6" fill="url(#cg21Wood)" stroke="#78350f" stroke-width="0.8"/><circle cx="2" cy="-2.8" r="2.1" fill="#0f172a"/><path d="M6,-2.5 L48,-12.5 C52,-11.5 52,-7.5 48,-6.0 L8,1.6 Z" fill="url(#cg21Steel)" stroke="#334155" stroke-width="1.1"/><path d="M10,-2.0 L46,-9.5" fill="none" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round" opacity="0.85"/></g><g id="cg21ShearBot"><rect x="-24" y="2.5" width="18" height="5.2" rx="2.6" fill="url(#cg21Red)" stroke="#450a0a" stroke-width="0.9"/><rect x="-7" y="3.0" width="13" height="3.8" rx="1.6" fill="url(#cg21Wood)" stroke="#78350f" stroke-width="0.8"/><circle cx="2" cy="2.8" r="2.1" fill="#0f172a"/><path d="M6,2.5 L48,12.5 C52,11.5 52,7.5 48,6.0 L8,-1.6 Z" fill="url(#cg21SteelDk)" stroke="#334155" stroke-width="1.1"/><path d="M10,2.2 L46,9.5" fill="none" stroke="#f8fafc" stroke-width="0.9" stroke-linecap="round" opacity="0.7"/></g><circle cx="7.5" cy="0" r="3.4" fill="#d4a03a" stroke="#78350f" stroke-width="1.1"/><circle cx="7.5" cy="0" r="1.4" fill="#fef3c7"/></g></g><g id="cg21T_gebaeude_win" opacity="0"><g id="cg21SqHandGrp" transform="translate(24,-64)"><rect x="-12" y="-3.6" width="22" height="7.2" rx="3.4" fill="#1e293b" stroke="#0f172a" stroke-width="1.1"/><rect x="-8" y="-2.2" width="13" height="4.4" rx="2" fill="url(#cg21Red)"/><rect x="9" y="-2.6" width="10" height="5.2" rx="1.5" fill="url(#cg21Steel)" stroke="#475569" stroke-width="0.9"/><rect x="18" y="-19" width="5.5" height="38" rx="2.2" fill="url(#cg21Steel)" stroke="#334155" stroke-width="1.1"/><rect x="23" y="-20.5" width="3.2" height="41" rx="1.2" fill="#0f172a"/><line x1="20.2" y1="-16" x2="20.2" y2="16" stroke="#ffffff" stroke-width="0.9" opacity="0.8"/></g></g><g id="cg21T_teppich_schaum" opacity="0"><line id="cg21LanceBar" x1="-6" y1="-70" x2="48" y2="-16" stroke="#cbd5e1" stroke-width="4.4" stroke-linecap="round"/><path id="cg21LanceJet" d="M48,-16 L66,2 L38,4 Z" fill="rgba(224,242,254,0.78)" stroke="rgba(255,255,255,0.85)" stroke-width="1"/></g><g id="cg21T_polster_dampf" opacity="0"><path id="cg21SteamHose" d="M-24,6 Q-14,-34 -4,-68" fill="none" stroke="#334155" stroke-width="3.6" stroke-linecap="round"/><line id="cg21SteamWand" x1="-6" y1="-70" x2="48" y2="-38" stroke="#e2e8f0" stroke-width="4.4" stroke-linecap="round"/><g id="cg21SteamTip" transform="translate(48,-38)"><polygon points="-4,-5 12,-9 12,9 -4,5" fill="url(#cg21Red)" stroke="#fde68a" stroke-width="1.2"/></g></g><g id="cg21T_buero_sauger" opacity="0"><path id="cg21VacHose" d="M-36,-4 Q-16,-44 -4,-68" fill="none" stroke="#1e293b" stroke-width="4.0" stroke-linecap="round"/><line id="cg21VacTube" x1="-6" y1="-70" x2="54" y2="2" stroke="#cbd5e1" stroke-width="4.4" stroke-linecap="round"/><g id="cg21VacHead" transform="translate(54,2)"><rect x="-13" y="-3.5" width="26" height="7" rx="3" fill="#0f172a" stroke="#dc2626" stroke-width="1.4"/></g></g><g id="cg21T_entruempelung_karre" opacity="0"><line id="cg21TrolleyBar" x1="-4" y1="-68" x2="48" y2="-54" stroke="#dc2626" stroke-width="4.6" stroke-linecap="round"/><line id="cg21TrolleyGrip" x1="-8" y1="-70" x2="6" y2="-66" stroke="#0f172a" stroke-width="6.4" stroke-linecap="round"/></g><g id="cg21T_teppich_ausrollen" opacity="0"><g id="cg21RollHandArcs" fill="none" stroke="rgba(253,230,138,0.72)" stroke-width="1.8" stroke-linecap="round"><path d="M-8,-6 Q2,-11 12,-5"/><path d="M-4,-11 Q5,-15 14,-9"/></g></g><g id="cg21T_zebra_plissee" opacity="0"><g id="cg21PlBrushGrp" transform="translate(24,-66)"><rect x="-10" y="-3.2" width="26" height="6.4" rx="3" fill="url(#cg21Wood)" stroke="#78350f" stroke-width="1"/><rect x="14" y="-8" width="9" height="16" rx="3" fill="url(#cg21Red)" stroke="#fde68a" stroke-width="1"/><path d="M23,-6 L30,-7 M23,-2 L31,-2 M23,2 L31,2 M23,6 L30,7" stroke="#fef3c7" stroke-width="2.2" stroke-linecap="round"/></g></g><g id="cg21T_garten_laub" opacity="0"><g id="cg21BlowerGrp" transform="translate(0,-62)"><ellipse cx="-4" cy="6" rx="14" ry="11" fill="url(#cg21Red)" stroke="#7f1d1d" stroke-width="1.5"/><circle cx="-5" cy="6" r="5.5" fill="#0f172a" stroke="#94a3b8" stroke-width="1.2"/><path d="M-12,-4 Q-4,-11 6,-4" fill="none" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round"/><polygon points="8,0 44,5 44,13 8,12" fill="#1e293b" stroke="#475569" stroke-width="1.2"/><path id="cg21BlowerJet" d="M44,4 L68,-4 L68,20 L44,14 Z" fill="rgba(224,242,254,0.44)"/></g></g><g id="cg21T_winter_schaufel" opacity="0"><line id="cg21ShovShaft" x1="-10" y1="-82" x2="46" y2="-6" stroke="url(#cg21Wood)" stroke-width="4.6" stroke-linecap="round"/><g id="cg21ShovBlade" transform="translate(46,-6)"><path d="M-14,-8 L16,-8 L20,12 L-18,12 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="1.4"/><line x1="-18" y1="12" x2="20" y2="12" stroke="url(#cg21Steel)" stroke-width="3.0" stroke-linecap="round"/></g></g><g id="cg21T_teppich" opacity="0"><line id="cg21RugShaft" x1="-3" y1="-70" x2="52" y2="-8" stroke="#e2e8f0" stroke-width="4.4" stroke-linecap="round"/><line id="cg21RugGrip" x1="-8" y1="-76" x2="4" y2="-62" stroke="#dc2626" stroke-width="6.4" stroke-linecap="round"/></g>' +
        '<g id="cg21T_gebaeude" opacity="0"><line id="cg21BroomStick" x1="-12" y1="-86" x2="46" y2="-2" stroke="url(#cg21Wood)" stroke-width="4.8" stroke-linecap="round"/><g id="cg21BroomHead" transform="translate(46,-2)"><rect x="-17" y="-4" width="34" height="9" rx="3.5" fill="url(#cg21Red)" stroke="#fde68a" stroke-width="1.2"/><path d="M-16,4 L16,4 L20,17 L-20,17 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/><path d="M-13,5 L-15,16 M-7,5 L-8,16 M0,5 L0,16 M7,5 L8,16 M13,5 L15,16" stroke="#d97706" stroke-width="1.1" stroke-linecap="round"/></g></g>' +
        '<g id="cg21T_winter" opacity="0"><line id="cg21CartBar" x1="-3" y1="-70" x2="44" y2="-28" stroke="#94a3b8" stroke-width="4.2" stroke-linecap="round"/><line id="cg21CartGrip" x1="-7" y1="-74" x2="6" y2="-61" stroke="#dc2626" stroke-width="6.2" stroke-linecap="round"/></g>' +
        '<g id="cg21T_garten" opacity="0"><g id="cg21CanGrp" transform="translate(-3,-70)"><path d="M-3,1 Q2,-11 14,-8 Q18,-4 16,5" fill="none" stroke="#065f46" stroke-width="3.6" stroke-linecap="round"/><rect x="6" y="-6" width="26" height="22" rx="6" fill="url(#cg21Can)" stroke="#064e3b" stroke-width="1.5"/><ellipse cx="19" cy="-6" rx="8" ry="2.8" fill="#047857"/><path d="M30,8 L50,-3 L53,3 L32,14 Z" fill="url(#cg21Can)" stroke="#064e3b" stroke-width="1.2"/><ellipse cx="52" cy="0" rx="3.8" ry="6.2" transform="rotate(26 52 0)" fill="#a7f3d0" stroke="#047857" stroke-width="1.1"/></g><g id="cg21WaterArc" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"><line id="cg21WDrop1" x1="50" y1="-56" x2="60" y2="-42"/><line id="cg21WDrop2" x1="58" y1="-52" x2="69" y2="-38"/><line id="cg21WDrop3" x1="66" y1="-58" x2="77" y2="-44"/></g></g>' +
        '<g id="cg21T_polster" opacity="0"><path id="cg21NozHose" d="M-24,2 Q-16,-36 -3,-70" fill="none" stroke="#334155" stroke-width="3.4" stroke-linecap="round"/><line id="cg21NozTube" x1="-6" y1="-72" x2="42" y2="-36" stroke="#cbd5e1" stroke-width="4.2" stroke-linecap="round"/><g id="cg21NozHead" transform="translate(42,-36)"><path d="M-4,-6 L14,-1 L10,11 L-8,6 Z" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1.2"/></g></g>' +
        '<g id="cg21T_flicken" opacity="0"><path id="cg21NeedleThread" d="M34,-34 Q14,-74 -6,-68" fill="none" stroke="#fde68a" stroke-width="2.2" stroke-dasharray="4 3"/><line id="cg21NeedleLine" x1="-8" y1="-72" x2="32" y2="-42" stroke="#f8fafc" stroke-width="3.2" stroke-linecap="round"/></g>' +
        '<g id="cg21T_zebra" opacity="0"><line id="cg21ZebraStick" x1="-6" y1="-68" x2="60" y2="-66" stroke="#cbd5e1" stroke-width="3.8" stroke-linecap="round"/><ellipse id="cg21ZebraPad" cx="62" cy="-66" rx="13" ry="6.8" fill="#fde68a" stroke="#f59e0b" stroke-width="1.4"/></g>' +
        '<g id="cg21T_buero" opacity="0"><g id="cg21ClothGrp" transform="translate(2,-68)"><path d="M-6,-6 Q12,-14 26,-4 Q28,8 18,16 Q4,18 -8,8 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5"/><path d="M2,1 Q12,-2 19,6 M1,8 Q11,7 17,12" fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="1.3" stroke-linecap="round"/></g></g>' +
      '</g>' +

      '<g id="cg21GripFront" opacity="0"><g id="cg21FingersPos"><ellipse cx="0.1" cy="0.3" rx="6.2" ry="3.0" fill="rgba(4,12,28,0.40)"/><g stroke="rgba(6,18,42,0.65)" stroke-width="0.48" stroke-linejoin="round"><path d="M-5.6,-3.4 C-5.6,-4.4 -3.3,-4.5 -3.0,-3.4 L-2.8,3.1 C-2.9,4.4 -5.3,4.4 -5.4,3.2 Z" fill="url(#cg21FingerCyl)"/><path d="M-2.9,-3.8 C-2.8,-4.9 -0.4,-5.0 -0.1,-3.8 L0.0,3.6 C-0.1,4.9 -2.6,4.9 -2.8,3.6 Z" fill="url(#cg21FingerCyl)"/><path d="M0.0,-3.7 C0.1,-4.8 2.5,-4.8 2.8,-3.7 L2.9,3.5 C2.7,4.8 0.3,4.8 0.1,3.5 Z" fill="url(#cg21FingerCyl)"/><path d="M2.9,-3.2 C3.0,-4.2 5.1,-4.1 5.3,-3.1 L5.2,2.8 C5.0,4.0 3.0,4.0 2.9,2.9 Z" fill="url(#cg21FingerCyl)"/></g><g fill="none" stroke="rgba(182,220,255,0.58)" stroke-width="0.58" stroke-linecap="round"><path d="M-4.9,-1.7 Q-4.3,-2.4 -3.6,-1.7"/><path d="M-2.1,-2.0 Q-1.4,-2.7 -0.8,-2.0"/><path d="M0.8,-1.9 Q1.4,-2.6 2.1,-1.9"/><path d="M3.5,-1.5 Q4.1,-2.1 4.6,-1.5"/></g><path d="M-6.1,1.2 C-6.8,3.8 -3.3,5.5 0.7,4.4 C1.9,4.0 2.1,2.4 0.7,1.8 C-1.4,0.9 -3.8,-0.2 -6.1,1.2 Z" fill="url(#cg21ThumbCyl)" stroke="rgba(6,18,42,0.68)" stroke-width="0.52"/><path d="M-4.7,2.3 Q-2.1,3.5 0.1,2.8" fill="none" stroke="rgba(195,228,255,0.55)" stroke-width="0.58" stroke-linecap="round"/></g></g>' +
    '</svg>';

  var WALK_IN_MS = 2400, TALK_MS = 8600, CAPTIP_MS = 460, MOONWALK_MS = 2400;
  var CHAR_BASE_Y = -132, FLOOR_Y = 12.6;
  var CORNERS = [{ v: "bottom", side: "left" }, { v: "top", side: "right" }, { v: "bottom", side: "right" }, { v: "top", side: "left" }];
  var SCENE_ORDER = ["teppich", "teppich_schaum", "flicken", "teppich_ausrollen", "polster", "polster_dampf", "zebra", "zebra_plissee", "garten", "garten_hecke", "garten_laub", "gebaeude", "gebaeude_fenster", "buero", "buero_sauger", "winter", "winter_streu", "winter_schaufel", "entruempelung", "entruempelung_karre"];

  /* ================= 4) DOM: STAGE + ORB + MINI-LOGO-TAB + EINSTELLUNGEN ================= */
  var stage = document.createElement("div"); stage.id = "cgCl21Stage"; stage.setAttribute("aria-live", "polite");
  var actor = document.createElement("div"); actor.className = "cg-cl21-actor is-bottom is-edge-left";
  actor.innerHTML =
    '<div class="cg-cl21-bubble" id="cgCl21Bub">' +
      '<button type="button" class="cg-cl21-x" id="cgCl21Close" aria-label="Schlie\u00DFen">&times;</button>' +
      '<span class="cg-cl21-hello" id="cgCl21Hello"></span>' +
      '<div class="cg-cl21-tags"><span class="cg-cl21-tbadge" id="cgCl21TBadge"></span><span class="cg-cl21-stag" id="cgCl21Stag"></span></div>' +
      '<span class="cg-cl21-line" id="cgCl21Line"></span>' +
      '<div class="cg-cl21-acts">' +
        '<button type="button" class="cg-cl21-mbtn is-cta" id="cgCl21CtaBtn"></button>' +
        '<button type="button" class="cg-cl21-mbtn" id="cgCl21TipBtn"></button>' +
        '<button type="button" class="cg-cl21-mbtn" id="cgCl21MoonBtn"></button>' +
        '<button type="button" class="cg-cl21-mbtn" id="cgCl21BubSetBtn" title="Einstellungen">\u2699\uFE0F</button>' +
      '</div>' +
    '</div>' +
    '<div class="cg-cl21-rig-box" id="cgCl21RigBox"><div class="cg-cl21-turn" id="cgCl21Turn">' + STAGE_SVG + '</div></div>';
  stage.appendChild(actor);

  var orbWrap = document.createElement("div"); orbWrap.id = "cgCl21OrbWrap";
  orbWrap.innerHTML =
    '<button type="button" class="cg-cl21-orb" id="cgCl21OrbBtn" aria-label="Cleany rufen">' +
      '<img class="cg-cl21-orb-face" src="' + CLEANY_PNG_URL + '" alt="Cleany 3D" draggable="false">' +
    '</button>' +
    '<div class="cg-cl21-orb-mini-bar">' +
      '<button type="button" class="cg-cl21-orb-dot" id="cgCl21OrbDockBtn" title="Andocken">\u25C2</button>' +
      '<button type="button" class="cg-cl21-orb-dot" id="cgCl21OrbSetBtn" title="Einstellungen">\u2699</button>' +
    '</div>';

  var dockTab = document.createElement("div"); dockTab.id = "cgCl21DockTab"; dockTab.setAttribute("role", "button"); dockTab.tabIndex = 0;
  dockTab.innerHTML =
    '<div class="cg-cl21-tab-ava"><img src="' + CLEANY_PNG_URL + '" alt="Cleany" draggable="false"></div>' +
    '<span class="cg-cl21-tab-chev" aria-hidden="true">\u203A</span>';

  var setBox = document.createElement("div"); setBox.id = "cgCl21Settings";
  setBox.innerHTML =
    '<div class="cg-cls-head"><span id="cgClsTitle"></span><button type="button" class="cg-cl21-x cg-cls-xbtn" id="cgClsClose">&times;</button></div>' +
    '<label class="cg-cls-row"><span id="cgClsAutoLbl"></span><input type="checkbox" id="cgClsAutoChk"></label>' +
    '<div style="font-size:10px;opacity:.82;font-weight:700" id="cgClsIntLbl"></div>' +
    '<div class="cg-cls-ints">' +
      '<button type="button" class="cg-cls-ibtn" data-cint="30000" id="cgClsI30"></button>' +
      '<button type="button" class="cg-cls-ibtn" data-cint="120000" id="cgClsI120"></button>' +
      '<button type="button" class="cg-cls-ibtn" data-cint="300000" id="cgClsI300"></button>' +
    '</div>' +
    '<label class="cg-cls-row"><span id="cgClsDockLbl"></span><input type="checkbox" id="cgClsDockChk"></label>' +
    '<label class="cg-cls-row"><span id="cgClsMobLbl"></span><input type="checkbox" id="cgClsMobChk"></label>' +
    '<div class="cg-cls-act-row"><button type="button" class="cg-cls-btn" id="cgClsMuteBtn"></button><button type="button" class="cg-cls-btn is-save" id="cgClsSaveBtn"></button><button type="button" class="cg-cls-btn is-prim" id="cgClsCallBtn"></button></div>';

  var q = function(s){ return actor.querySelector(s); };
  var rig = {
    turn: q("#cgCl21Turn"), charWrap: q("#cg21CharWrap"),
    podUnder: q("#cg21PodUnder"), podRim: q("#cg21PodRim"), podInner: q("#cg21PodInner"), podSpot: q("#cg21PodSpot"),
    ambShadow: q("#cg21AmbShadow"), footShL: q("#cg21FootShL"), footShR: q("#cg21FootShR"),
    stepImpL: q("#cg21StepImpL"), stepImpR: q("#cg21StepImpR"),
    moonSparks: q("#cg21MoonSparks"), moonGlow: q("#cg21MoonGlow"), ms1: q("#cg21Ms1"), ms2: q("#cg21Ms2"), ms3: q("#cg21Ms3"),
    body: q("#cg21Body"), upper: q("#cg21Upper"), torso: q("#cg21Torso"), head: q("#cg21Head"), tail: q("#cg21Tail"),
    lArm: q("#cg21LArm"), lFore: q("#cg21LFore"), lForeImg: q("#cg21LForeImg"),
    rArm: q("#cg21RArm"), rFore: q("#cg21RFore"), rForeImg: q("#cg21RForeImg"),
    lLeg: q("#cg21LLeg"), lShin: q("#cg21LShin"), rLeg: q("#cg21RLeg"), rShin: q("#cg21RShin"),
    hugBoxWrap: q("#cg21HugBoxWrap"), hugBox: q("#cg21HugBox"), boxFistsWrap: q("#cg21BoxFistsWrap"), boxFists: q("#cg21BoxFists"),
    gripBack: q("#cg21GripBack"), wristBridge: q("#cg21WristBridge"), cuffRing: q("#cg21CuffRing"), palmPos: q("#cg21PalmPos"),
    gripFront: q("#cg21GripFront"), fingersPos: q("#cg21FingersPos"),
    hello: q("#cgCl21Hello"), tbadge: q("#cgCl21TBadge"), stag: q("#cgCl21Stag"), line: q("#cgCl21Line"),
    ctaBtn: q("#cgCl21CtaBtn"), tipBtn: q("#cgCl21TipBtn"), moonBtn: q("#cgCl21MoonBtn"), bubSetBtn: q("#cgCl21BubSetBtn"), close: q("#cgCl21Close"),
    pTeppich: q("#cg21P_teppich"), scrubHead: q("#cg21ScrubHead"), brushSpin: q("#cg21BrushSpin"), rb1: q("#cg21RugBub1"), rb2: q("#cg21RugBub2"), rb3: q("#cg21RugBub3"),
    pFlicken: q("#cg21P_flicken"), stitchGlow: q("#cg21StitchGlow"),
    pPolster: q("#cg21P_polster"), sofaMist: q("#cg21SofaMist"),
    pGarten:  q("#cg21P_garten"),  bushSway: q("#cg21BushSway"),
    pGebaeude:q("#cg21P_gebaeude"),stairSpark: q("#cg21StairSpark"),
    pZebra:   q("#cg21P_zebra"),   zSlats: q("#cg21ZSlats"), zSpark: q("#cg21ZSpark"),
    pBuero:   q("#cg21P_buero"),   deskSpark: q("#cg21DeskSpark"),
    pWinter:  q("#cg21P_winter"),  snowCart: q("#cg21SnowCart"), cartWheel: q("#cg21CartWheel"), sf1: q("#cg21SnowF1"), sf2: q("#cg21SnowF2"), sf3: q("#cg21SnowF3"),
    tTeppich: q("#cg21T_teppich"), rugShaft: q("#cg21RugShaft"), rugGrip: q("#cg21RugGrip"),
    tGebaeude:q("#cg21T_gebaeude"),broomStick: q("#cg21BroomStick"), broomHead: q("#cg21BroomHead"),
    tWinter:  q("#cg21T_winter"),  cartBar: q("#cg21CartBar"), cartGrip: q("#cg21CartGrip"),
    tGarten:  q("#cg21T_garten"),  canGrp: q("#cg21CanGrp"), wd1: q("#cg21WDrop1"), wd2: q("#cg21WDrop2"), wd3: q("#cg21WDrop3"),
    tPolster: q("#cg21T_polster"), nozHose: q("#cg21NozHose"), nozTube: q("#cg21NozTube"), nozHead: q("#cg21NozHead"),
    tFlicken: q("#cg21T_flicken"), needleThread: q("#cg21NeedleThread"), needleLine: q("#cg21NeedleLine"),
    tZebra:   q("#cg21T_zebra"),   zebraStick: q("#cg21ZebraStick"), zebraPad: q("#cg21ZebraPad"),
    tBuero:   q("#cg21T_buero"),   clothGrp: q("#cg21ClothGrp"), pEntruempelung: q("#cg21P_entruempelung"), pGebWin: q("#cg21P_gebaeude_win"), winSpark: q("#cg21WinSpark"), winSheen: q("#cg21WinSheen"), pWinSand: q("#cg21P_winter_sand"), pGarLeaves: q("#cg21P_garten_leaves"), leaf1: q("#cg21Leaf1"), leaf2: q("#cg21Leaf2"), leaf3: q("#cg21Leaf3"), tWinSand: q("#cg21T_winter_sand"), scoopGrp: q("#cg21ScoopGrp"), grit1: q("#cg21Grit1"), grit2: q("#cg21Grit2"), grit3: q("#cg21Grit3"), grit4: q("#cg21Grit4"), tGarTrim: q("#cg21T_garten_trim"), shearGrp: q("#cg21ShearGrp"), shearTop: q("#cg21ShearTop"), shearBot: q("#cg21ShearBot"), tGebWin: q("#cg21T_gebaeude_win"), sqHandGrp: q("#cg21SqHandGrp"), pTepSchaum: q("#cg21P_teppich_schaum"), foamPad1: q("#cg21FoamPad1"), foamPad2: q("#cg21FoamPad2"), foamSpark: q("#cg21FoamSpark"), tTepSchaum: q("#cg21T_teppich_schaum"), lanceBar: q("#cg21LanceBar"), lanceJet: q("#cg21LanceJet"), pPolDampf: q("#cg21P_polster_dampf"), steam1: q("#cg21Steam1"), steam2: q("#cg21Steam2"), steam3: q("#cg21Steam3"), tPolDampf: q("#cg21T_polster_dampf"), steamHose: q("#cg21SteamHose"), steamWand: q("#cg21SteamWand"), steamTip: q("#cg21SteamTip"), pBueSauger: q("#cg21P_buero_sauger"), vacBody: q("#cg21VacBody"), dust1: q("#cg21Dust1"), dust2: q("#cg21Dust2"), dust3: q("#cg21Dust3"), tBueSauger: q("#cg21T_buero_sauger"), vacHose: q("#cg21VacHose"), vacTube: q("#cg21VacTube"), vacHead: q("#cg21VacHead"), pEntKarre: q("#cg21P_entruempelung_karre"), trolleyGrp: q("#cg21TrolleyGrp"), trolleyWheel: q("#cg21TrolleyWheel"), tEntKarre: q("#cg21T_entruempelung_karre"), trolleyBar: q("#cg21TrolleyBar"), trolleyGrip: q("#cg21TrolleyGrip"), pTepRoll: q("#cg21P_teppich_ausrollen"), rollClipPoly: q("#cg21RollRevealPoly"), rugRollCyl: q("#cg21RugRollCyl"), rollSpiral: q("#cg21RollSpiral"), rollSpark: q("#cg21RollSpark"), tTepRoll: q("#cg21T_teppich_ausrollen"), rollHandArcs: q("#cg21RollHandArcs"), pZebPlissee: q("#cg21P_zebra_plissee"), plisseeFolds: q("#cg21PlisseeFolds"), plisseeSpark: q("#cg21PlisseeSpark"), tZebPlissee: q("#cg21T_zebra_plissee"), plBrushGrp: q("#cg21PlBrushGrp"), pGarLaub: q("#cg21P_garten_laub"), windLines: q("#cg21WindLines"), bLeaf1: q("#cg21BLeaf1"), bLeaf2: q("#cg21BLeaf2"), bLeaf3: q("#cg21BLeaf3"), bLeaf4: q("#cg21BLeaf4"), tGarLaub: q("#cg21T_garten_laub"), blowerGrp: q("#cg21BlowerGrp"), blowerJet: q("#cg21BlowerJet"), pWinSchaufel: q("#cg21P_winter_schaufel"), snowHeap: q("#cg21SnowHeap"), shovSnow1: q("#cg21ShovSnow1"), shovSnow2: q("#cg21ShovSnow2"), shovSnow3: q("#cg21ShovSnow3"), tWinSchaufel: q("#cg21T_winter_schaufel"), shovShaft: q("#cg21ShovShaft"), shovBlade: q("#cg21ShovBlade")
  };

  function syncThemeSvg(){
    var lt = isLightTheme();
    rig.podRim.setAttribute("fill",   lt ? "url(#cg21PodLight)" : "url(#cg21PodDark)");
    rig.podRim.setAttribute("stroke", lt ? "#c8962e" : "#e8c474");
    rig.podUnder.setAttribute("fill", lt ? "rgba(15,23,42,0.16)" : "rgba(2,6,23,0.72)");
    rig.podInner.setAttribute("stroke", lt ? "rgba(180,132,34,0.34)" : "rgba(253,230,138,0.36)");
    rig.podSpot.setAttribute("fill",  lt ? "url(#cg21SpotLight)" : "url(#cg21SpotDark)");
    rig.ambShadow.setAttribute("fill", lt ? "url(#cg21AmbLight)" : "url(#cg21AmbDark)");
    rig.footShL.setAttribute("fill",  lt ? "url(#cg21FootLight)" : "url(#cg21FootDark)");
    rig.footShR.setAttribute("fill",  lt ? "url(#cg21FootLight)" : "url(#cg21FootDark)");
  }

  var cachedVw = window.innerWidth || 1024;
  window.addEventListener("resize", function(){ cachedVw = window.innerWidth || 1024; }, { passive: true });

      /* v375: Exakter 3-Phasen-Ablauf fuer Teppich ausrollen (Ausrollen -> Warten -> Zurueckrollen -> Fertig) */
  function unrollPhase375(tp){
    var sm = function(x){ x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    if (tp < 2.3) return { u: sm(tp / 2.3), phase: "unroll", bend: sm(Math.min(1, tp / 0.55)) };
    if (tp < 5.5) return { u: 1, phase: "hold", bend: 0.14 + (1 - sm((tp - 2.3) / 0.55)) * 0.86 };
    if (tp < 8.0) return { u: 1 - sm((tp - 5.5) / 2.5), phase: "reroll", bend: sm(Math.min(1, (tp - 5.5) / 0.50)) };
    return { u: 0, phase: "done", bend: 1 - sm((tp - 8.0) / 0.45) };
  }
  var recentHist372 = [];
  try {
    var savedH = JSON.parse(sessionStorage.getItem("cg_v372_cleany_hist") || "[]");
    if (Array.isArray(savedH)) recentHist372 = savedH.slice(-10);
  } catch (_) {}
  function recordScene372(id){
    if (!id) return;
    recentHist372 = recentHist372.filter(function(x){ return x !== id; });
    recentHist372.push(id);
    if (recentHist372.length > 10) recentHist372 = recentHist372.slice(-10);
    try { sessionStorage.setItem("cg_v372_cleany_hist", JSON.stringify(recentHist372)); } catch (_) {}
  }
  function pickNextRandomScene372(){
    var pool = SCENE_ORDER.filter(function(id){ return recentHist372.indexOf(id) === -1; });
    if (!pool.length) pool = SCENE_ORDER.slice();
    var chosen = pool[Math.floor(Math.random() * pool.length)];
    recordScene372(chosen);
    return chosen;
  }
  var cornerIdx = 0, sceneIdx = 0, extraTipIdx = -1, showingExtraTip = false; window.__cgV361MidSaid = false;
  var activeScene = "teppich", animMode = "idle", modeStart = 0, facingDir = 1;
  var curX = -270, fromX = -270, targetX = 16, entryX = -270, nextTimer = 0, rafId = 0, lastTs = 0, walkPhase = 0, reactPulseUntil = 0;
  var curStageDx = 0, workStepPhase = 0, exitStartDx = 0, lastUserScrollTs = 0;
  var wasGroundedL = true, wasGroundedR = true, stepImpL = { ts: -9999, x: -30 }, stepImpR = { ts: -9999, x: -54 };

  window.addEventListener("scroll", function(){ lastUserScrollTs = Date.now(); }, { passive: true });

  function easeInOut(t){ return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2; }
  function easeOut(t){ return 1 - Math.pow(1 - t, 3); }
  function clamp01(t){ return t < 0 ? 0 : (t > 1 ? 1 : t); }
  function stopLoop(){ if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }
  function ensureLoop(){ if (!rafId) { lastTs = 0; rafId = requestAnimationFrame(tick); } }
  function rotAt(deg, px, py, tx, ty, skX){
    var s = ""; if (tx || ty) s += "translate(" + (tx||0).toFixed(1) + "," + (ty||0).toFixed(1) + ") ";
    s += "rotate(" + (deg||0).toFixed(2) + " " + px + " " + py + ")";
    if (skX) s += " translate(" + px + "," + py + ") skewX(" + skX.toFixed(2) + ") translate(" + (-px) + "," + (-py) + ")";
    return s;
  }

  /* ================= 5) KINEMATIK: HAND -> WERKZEUG & STIEFEL -> WEICHE SCHATTEN ================= */
  function armPngToStage(px, py, p, charDx){
var aK = (animMode === "talk") ? 1.0 : 0.54, eK = (animMode === "talk") ? 1.0 : 0.34, sK = (animMode === "talk") ? 1.0 : 0.24;
var r0 = ((p.lElbR || 0) * eK) * Math.PI / 180, c0 = Math.cos(r0), s0 = Math.sin(r0);
var x1 = 75 + (px - 75) * c0 - (py - 177) * s0, y1 = 177 + (px - 75) * s0 + (py - 177) * c0;
var r1 = ((p.lArmR || 0) * aK) * Math.PI / 180, c1 = Math.cos(r1), s1 = Math.sin(r1);
var x2 = 102 + (x1 - 102) * c1 - (y1 - 174) * s1 + (p.shLX || 0) * sK, y2 = 174 + (x1 - 102) * s1 + (y1 - 174) * c1 + (p.shLY || 0) * sK;
var r2 = (p.torsoR || 0) * Math.PI / 180, c2 = Math.cos(r2), s2 = Math.sin(r2);
var x3 = 154 + (x2 - 154) * c2 - (y2 - 250) * s2, y3 = 250 + (x2 - 154) * s2 + (y2 - 250) * c2 + (p.breathY || 0) + (p.bodyY || 0);
return { x: (14 + (charDx || 0)) - x3 * 0.37, y: CHAR_BASE_Y + y3 * 0.37 };
}

  function footPngToStage(px, py, hipX, hipY, legR, kneeX, kneeY, kneeR, legY, bodyY, charDx){
    var rk = (kneeR || 0) * Math.PI / 180, ck = Math.cos(rk), sk = Math.sin(rk);
    var x1 = kneeX + (px - kneeX) * ck - (py - kneeY) * sk, y1 = kneeY + (px - kneeX) * sk + (py - kneeY) * ck;
    var rl = (legR || 0) * Math.PI / 180, cl = Math.cos(rl), sl = Math.sin(rl);
    var x2 = hipX + (x1 - hipX) * cl - (y1 - hipY) * sl, y2 = hipY + (x1 - hipX) * sl + (y1 - hipY) * cl + (legY || 0) + (bodyY || 0);
    return { x: (14 + (charDx || 0)) - x2 * 0.37, y: CHAR_BASE_Y + y2 * 0.37 };
  }

  function updateSoftFloorShadows(ts, p, charDx, canTriggerStep){
    var fL = footPngToStage(118, 390, 132, 260, p.lLegR, 120, 321, p.lKneeR, p.lLegY, p.bodyY, charDx);
    var fR = footPngToStage(184, 390, 174, 260, p.rLegR, 180, 321, p.rKneeR, p.rLegY, p.bodyY, charDx);
    var gL = clamp01(1 - Math.max(0, FLOOR_Y - fL.y) / 4.8), gR = clamp01(1 - Math.max(0, FLOOR_Y - fR.y) / 4.8);
    var midX = (fL.x + fR.x) * 0.5, avgG = (gL + gR) * 0.5;

    rig.ambShadow.setAttribute("cx", midX.toFixed(1));
    rig.ambShadow.setAttribute("rx", (28 + avgG * 7.5).toFixed(1));
    rig.ambShadow.setAttribute("opacity", (0.45 + avgG * 0.40).toFixed(2));
    rig.footShL.setAttribute("cx", fL.x.toFixed(1)); rig.footShL.setAttribute("rx", (10.5 + gL * 6.5).toFixed(1)); rig.footShL.setAttribute("ry", (2.6 + gL * 1.7).toFixed(1)); rig.footShL.setAttribute("opacity", (0.14 + gL * 0.72).toFixed(2));
    rig.footShR.setAttribute("cx", fR.x.toFixed(1)); rig.footShR.setAttribute("rx", (10.5 + gR * 6.5).toFixed(1)); rig.footShR.setAttribute("ry", (2.6 + gR * 1.7).toFixed(1)); rig.footShR.setAttribute("opacity", (0.14 + gR * 0.72).toFixed(2));
    rig.moonGlow.setAttribute("cx", midX.toFixed(1));

    var nowGL = (gL >= 0.78), nowGR = (gR >= 0.78);
    if (canTriggerStep) {
      if (nowGL && !wasGroundedL) { stepImpL.ts = ts; stepImpL.x = fL.x; }
      if (nowGR && !wasGroundedR) { stepImpR.ts = ts; stepImpR.x = fR.x; }
    }
    wasGroundedL = nowGL; wasGroundedR = nowGR;

    var ageL = (ts - stepImpL.ts) / 420;
    if (ageL >= 0 && ageL < 1) { var eL = easeOut(ageL); rig.stepImpL.setAttribute("cx", stepImpL.x.toFixed(1)); rig.stepImpL.setAttribute("rx", (11 + eL * 11).toFixed(1)); rig.stepImpL.setAttribute("ry", (2.8 + eL * 2.6).toFixed(1)); rig.stepImpL.setAttribute("opacity", (Math.min(1, ageL * 3.8) * (1 - eL) * 0.85).toFixed(2)); }
    else rig.stepImpL.setAttribute("opacity", "0");

    var ageR = (ts - stepImpR.ts) / 420;
    if (ageR >= 0 && ageR < 1) { var eR = easeOut(ageR); rig.stepImpR.setAttribute("cx", stepImpR.x.toFixed(1)); rig.stepImpR.setAttribute("rx", (11 + eR * 11).toFixed(1)); rig.stepImpR.setAttribute("ry", (2.8 + eR * 2.6).toFixed(1)); rig.stepImpR.setAttribute("opacity", (Math.min(1, ageR * 3.8) * (1 - eR) * 0.85).toFixed(2)); }
    else rig.stepImpR.setAttribute("opacity", "0");
  }

  function setRigPose(ts, p, charDx, canTriggerStep){
    var fL0 = footPngToStage(118, 390, 132, 260, p.lLegR, 120, 321, p.lKneeR, p.lLegY, p.bodyY, charDx);
    var fR0 = footPngToStage(184, 390, 174, 260, p.rLegR, 180, 321, p.rKneeR, p.rLegY, p.bodyY, charDx);
    var lowestFootY = Math.max(fL0.y, fR0.y);
    if (!p.allowAir && lowestFootY < FLOOR_Y) p.bodyY = (p.bodyY || 0) + (FLOOR_Y - lowestFootY) / 0.37;

    rig.charWrap.setAttribute("transform", "translate(" + (14 + (charDx || 0)).toFixed(1) + ", " + CHAR_BASE_Y + ") scale(-0.37, 0.37)");
    rig.body.setAttribute("transform", "translate(0," + (p.bodyY||0).toFixed(1) + ")");
    rig.upper.setAttribute("transform", rotAt(p.torsoR||0, 154, 250, 0, p.breathY||0, 0));
    var csx = (1 + (p.chestExp||0)).toFixed(3), csy = (1 - (p.chestExp||0) * 0.52).toFixed(3);
var tSk = (p.torsoTw || 0).toFixed(2);
rig.torso.setAttribute("transform", "translate(154,208) skewX(" + tSk + ") scale(" + csx + "," + csy + ") translate(-154,-208)");
var hyaw = Math.max(-1, Math.min(1, p.headYaw || 0));
var hsx = (1 - Math.abs(hyaw) * 0.085).toFixed(3), hsy = (1 + Math.abs(hyaw) * 0.018).toFixed(3);
var hdx = ((p.headX || 0) + hyaw * 4.2).toFixed(2), hdy = (p.headY || 0).toFixed(2), hrot = (p.headR || 0).toFixed(2);
rig.head.setAttribute("transform", "translate(" + hdx + "," + hdy + ") translate(154,152) rotate(" + hrot + ") scale(" + hsx + "," + hsy + ") translate(-154,-152)");
    rig.tail.setAttribute("transform", rotAt(p.tailR||0, 206, 286, 0, 0, 0));
    var v360Walk = (animMode === "walk" || animMode === "moonwalk");
var v360LegK = v360Walk ? 0.68 : 0.24;
var v360KnK  = v360Walk ? 0.48 : 0.16;
var v360LyK  = v360Walk ? 0.50 : 0.18;
var v360Piv  = window.__cgV360CleanyPiv || { lx: 124, rx: 176, lkx: 120, rkx: 180 };
window.__cgV362LastPose = Object.assign({}, p);
var v362ArmK = (animMode === "talk") ? 1.0 : 0.54;
var v362ElbK = (animMode === "talk") ? 1.0 : 0.34;
var v362ShK  = (animMode === "talk") ? 1.0 : 0.24;
rig.lArm.setAttribute("transform", rotAt((p.lArmR||0)*v362ArmK, 102, 174, (p.shLX||0)*v362ShK, (p.shLY||0)*v362ShK, 0));
rig.lFore.setAttribute("transform", rotAt((p.lElbR||0)*v362ElbK, 75, 177, 0, 0, 0));
rig.rArm.setAttribute("transform", rotAt((p.rArmR||0)*v362ArmK, 204, 178, (p.shRX||0)*v362ShK, (p.shRY||0)*v362ShK, 0));
rig.rFore.setAttribute("transform", rotAt((p.rElbR||0)*v362ElbK, 231, 177, 0, 0, 0));
rig.lLeg.setAttribute("transform", rotAt((p.lLegR||0)*v360LegK, v360Piv.lx, 256, 0, (p.lLegY||0)*v360LyK, 0));
rig.lShin.setAttribute("transform", rotAt((p.lKneeR||0)*v360KnK, v360Piv.lkx, 321, 0, 0, 0));
rig.rLeg.setAttribute("transform", rotAt((p.rLegR||0)*v360LegK, v360Piv.rx, 256, 0, (p.rLegY||0)*v360LyK, 0));
rig.rShin.setAttribute("transform", rotAt((p.rKneeR||0)*v360KnK, v360Piv.rkx, 321, 0, 0, 0));
    var bTf = "translate(0," + (p.boxY || 0).toFixed(1) + ") rotate(" + (p.boxR || 0).toFixed(2) + " 150 220)";
    rig.hugBoxWrap.setAttribute("transform", bTf); rig.boxFistsWrap.setAttribute("transform", bTf);
    updateSoftFloorShadows(ts, p, charDx || 0, canTriggerStep);
  }

  function setLine(el, x1, y1, x2, y2){ el.setAttribute("x1", x1.toFixed(1)); el.setAttribute("y1", y1.toFixed(1)); el.setAttribute("x2", x2.toFixed(1)); el.setAttribute("y2", y2.toFixed(1)); }
  function setClosedFist(wrist, fist, gripAngDeg, show){
if (rig.gripBack) rig.gripBack.setAttribute("opacity", show ? "1" : "0");
if (rig.gripFront) rig.gripFront.setAttribute("opacity", show ? "1" : "0");
if (!show) return;
var dxA = fist.x - wrist.x, dyA = fist.y - wrist.y;
var armAng = Math.atan2(dyA, dxA) * 180 / Math.PI;
if (rig.wristBridge) setLine(rig.wristBridge, wrist.x, wrist.y, fist.x, fist.y);
if (rig.cuffRing) { rig.cuffRing.setAttribute("cx", wrist.x.toFixed(1)); rig.cuffRing.setAttribute("cy", wrist.y.toFixed(1)); }
var diff = ((gripAngDeg - armAng + 540) % 360) - 180;
var palmAng = armAng + Math.max(-34, Math.min(34, diff));
if (rig.palmPos) rig.palmPos.setAttribute("transform", "translate(" + fist.x.toFixed(1) + "," + fist.y.toFixed(1) + ") rotate(" + palmAng.toFixed(1) + ")");
if (rig.fingersPos) rig.fingersPos.setAttribute("transform", "translate(" + fist.x.toFixed(1) + "," + fist.y.toFixed(1) + ") rotate(" + gripAngDeg.toFixed(1) + ")");
}

  function setSceneVis(sc, show){
var op = function(el, on){ if (el) el.setAttribute("opacity", on ? "1" : "0"); };
var useBoxFists = show && sc === "entruempelung";
var useSingleFist = show && sc !== "entruempelung";
var spG = document.getElementById("cg21StageProps"), atG = document.getElementById("cg21ActiveTools");
if (show && sc === "entruempelung") { if (spG) spG.setAttribute("opacity", "1"); if (atG) atG.setAttribute("opacity", "1"); }
if (rig.lArm) rig.lArm.setAttribute("opacity", useBoxFists ? "0" : "1");
if (rig.rArm) rig.rArm.setAttribute("opacity", useBoxFists ? "0" : "1");
if (rig.lForeImg) rig.lForeImg.setAttribute("clip-path", useSingleFist ? "url(#cg21CLForeWrist)" : "url(#cg21CLForeFull)");
if (rig.rForeImg) rig.rForeImg.setAttribute("clip-path", "url(#cg21CRForeFull)");

op(rig.pTeppich, show && (sc === "teppich" || sc === "teppich_schaum"));
op(rig.scrubHead, show && sc === "teppich");
op(rig.tTeppich, show && sc === "teppich");
op(rig.pTepSchaum, show && sc === "teppich_schaum"); op(rig.tTepSchaum, show && sc === "teppich_schaum");

op(rig.pFlicken, show && sc === "flicken"); op(rig.tFlicken, show && sc === "flicken");
op(rig.pTepRoll, show && sc === "teppich_ausrollen"); op(rig.tTepRoll, show && sc === "teppich_ausrollen");

op(rig.pPolster, show && (sc === "polster" || sc === "polster_dampf"));
op(rig.tPolster, show && sc === "polster");
op(rig.pPolDampf, show && sc === "polster_dampf"); op(rig.tPolDampf, show && sc === "polster_dampf");

op(rig.pZebra, show && sc === "zebra"); op(rig.tZebra, show && sc === "zebra");
op(rig.pZebPlissee, show && sc === "zebra_plissee"); op(rig.tZebPlissee, show && sc === "zebra_plissee");

op(rig.pGarten, show && (sc === "garten" || sc === "garten_hecke"));
op(rig.tGarten, show && sc === "garten");
op(rig.tGarTrim, show && sc === "garten_hecke"); op(rig.pGarLeaves, show && sc === "garten_hecke");
op(rig.pGarLaub, show && sc === "garten_laub"); op(rig.tGarLaub, show && sc === "garten_laub");

op(rig.pGebaeude, show && sc === "gebaeude"); op(rig.tGebaeude, show && sc === "gebaeude");
op(rig.pGebWin, show && sc === "gebaeude_fenster"); op(rig.tGebWin, show && sc === "gebaeude_fenster");

op(rig.pBuero, show && (sc === "buero" || sc === "buero_sauger"));
op(rig.tBuero, show && sc === "buero");
op(rig.pBueSauger, show && sc === "buero_sauger"); op(rig.tBueSauger, show && sc === "buero_sauger");

op(rig.pWinter, show && sc === "winter"); op(rig.tWinter, show && sc === "winter");
op(rig.pWinSand, show && sc === "winter_streu"); op(rig.tWinSand, show && sc === "winter_streu");
op(rig.pWinSchaufel, show && sc === "winter_schaufel"); op(rig.tWinSchaufel, show && sc === "winter_schaufel");

op(rig.pEntruempelung, show && sc === "entruempelung");
op(rig.hugBox, useBoxFists); op(rig.boxFists, useBoxFists);
op(rig.pEntKarre, show && sc === "entruempelung_karre"); op(rig.tEntKarre, show && sc === "entruempelung_karre");

if (!useSingleFist) { op(rig.gripBack, false); op(rig.gripFront, false); }
}

  function updateToolsAndGrip(tp, pose, charDx){
    if (activeScene === "entruempelung") return;
    var w1 = Math.sin(tp * 3.0), w2 = Math.cos(tp * 2.4);
    var wrist = armPngToStage(67, 171, pose, charDx), fist = armPngToStage(49, 166, pose, charDx), gripAng = 0;

    if (activeScene === "teppich") {
      var bx = 48 + charDx * 1.12 + w1 * 9, by = 2;
      rig.scrubHead.setAttribute("transform", "translate(" + bx.toFixed(1) + "," + by.toFixed(1) + ")");
      rig.brushSpin.setAttribute("transform", "rotate(" + ((tp * 260) % 360).toFixed(0) + ")");
      rig.rb1.setAttribute("transform", "translate(0," + (-((tp * 22) % 24)).toFixed(1) + ")");
      rig.rb2.setAttribute("transform", "translate(0," + (-(((tp * 26) + 8) % 28)).toFixed(1) + ")");
      rig.rb3.setAttribute("transform", "translate(0," + (-(((tp * 20) + 14) % 22)).toFixed(1) + ")");
      var dx = bx - fist.x, dy = (by - 10) - fist.y, len = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / len, uy = dy / len;
      setLine(rig.rugShaft, fist.x - ux * 8, fist.y - uy * 8, bx, by - 10);
      setLine(rig.rugGrip,  fist.x - ux * 9, fist.y - uy * 9, fist.x + ux * 9, fist.y + uy * 9);
      gripAng = Math.atan2(uy, ux) * 180 / Math.PI;
    } else if (activeScene === "gebaeude") {
      var gx = 42 + charDx * 0.9 + w1 * 15, gy = -2 - Math.max(0, w1) * 14;
      var dxB = gx - fist.x, dyB = gy - fist.y, lenB = Math.sqrt(dxB * dxB + dyB * dyB) || 1, uxB = dxB / lenB, uyB = dyB / lenB;
      setLine(rig.broomStick, fist.x - uxB * 18, fist.y - uyB * 18, gx, gy);
      var bAng = Math.atan2(uyB, uxB) * 180 / Math.PI;
      rig.broomHead.setAttribute("transform", "translate(" + gx.toFixed(1) + "," + gy.toFixed(1) + ") rotate(" + (bAng - 82).toFixed(1) + ")");
      rig.stairSpark.setAttribute("opacity", (0.3 + 0.7 * Math.abs(w1)).toFixed(2));
      gripAng = bAng;
    } else if (activeScene === "winter") {
      var cx = charDx;
      rig.snowCart.setAttribute("transform", "translate(" + cx.toFixed(1) + ",0)");
      rig.cartWheel.setAttribute("transform", "translate(100,-2) rotate(" + (cx * 6.5).toFixed(1) + ")");
      var tx = 40 + cx, ty = -28, dxW = tx - fist.x, dyW = ty - fist.y, lenW = Math.sqrt(dxW * dxW + dyW * dyW) || 1, uxW = dxW / lenW, uyW = dyW / lenW;
      setLine(rig.cartBar, fist.x - uxW * 5, fist.y - uyW * 5, tx, ty);
      setLine(rig.cartGrip, fist.x - uxW * 6, fist.y - uyW * 6, fist.x + uxW * 9, fist.y + uyW * 9);
      var s1 = (tp * 34) % 30, s2 = ((tp * 40) + 10) % 32, s3 = ((tp * 30) + 18) % 28;
      rig.sf1.setAttribute("transform", "translate(" + (s1 * 0.5).toFixed(1) + "," + (-s1 * 0.6).toFixed(1) + ")");
      rig.sf2.setAttribute("transform", "translate(" + (s2 * 0.6).toFixed(1) + "," + (-s2 * 0.5).toFixed(1) + ")");
      rig.sf3.setAttribute("transform", "translate(" + (s3 * 0.4).toFixed(1) + "," + (-s3 * 0.6).toFixed(1) + ")");
      gripAng = Math.atan2(uyW, uxW) * 180 / Math.PI;
    } else if (activeScene === "garten") {
      var tilt = 14 + Math.sin(tp * 2.2) * 12;
      rig.canGrp.setAttribute("transform", "translate(" + fist.x.toFixed(1) + "," + fist.y.toFixed(1) + ") rotate(" + tilt.toFixed(1) + ")");
      var trRad = tilt * Math.PI / 180, spX = fist.x + 53 * Math.cos(trRad), spY = fist.y + 53 * Math.sin(trRad);
      var d1 = (tp * 42) % 34, d2 = ((tp * 42) + 11) % 34, d3 = ((tp * 42) + 22) % 34;
      setLine(rig.wd1, spX + d1 * 0.35, spY + d1, spX + d1 * 0.35 + 4, spY + d1 + 10);
      setLine(rig.wd2, spX + 5 + d2 * 0.4, spY + 3 + d2, spX + 9 + d2 * 0.4, spY + 13 + d2);
      setLine(rig.wd3, spX + 9 + d3 * 0.35, spY - 2 + d3, spX + 13 + d3 * 0.35, spY + 8 + d3);
      rig.bushSway.setAttribute("transform", "translate(86,10) rotate(" + (w1 * 3.4).toFixed(1) + ")");
      gripAng = tilt + 78;
    } else if (activeScene === "polster") {
      var nx = 46 + charDx * 0.8 + w1 * 12, ny = -36 + w2 * 5, dxP = nx - fist.x, dyP = ny - fist.y, lenP = Math.sqrt(dxP * dxP + dyP * dyP) || 1, uxP = dxP / lenP, uyP = dyP / lenP;
      setLine(rig.nozTube, fist.x - uxP * 6, fist.y - uyP * 6, nx, ny);
      var pAng = Math.atan2(uyP, uxP) * 180 / Math.PI;
      rig.nozHead.setAttribute("transform", "translate(" + nx.toFixed(1) + "," + ny.toFixed(1) + ") rotate(" + pAng.toFixed(1) + ")");
      rig.nozHose.setAttribute("d", "M" + (-26 + charDx * 0.4).toFixed(1) + ",4 Q" + (-16 + charDx * 0.6).toFixed(1) + ",-34 " + (fist.x - uxP * 6).toFixed(1) + "," + (fist.y - uyP * 6).toFixed(1));
      rig.sofaMist.setAttribute("transform", "translate(" + (w1 * 8).toFixed(1) + "," + (-Math.abs(w2) * 7).toFixed(1) + ")");
      rig.sofaMist.setAttribute("opacity", (0.35 + 0.65 * Math.abs(w1)).toFixed(2));
      gripAng = pAng;
    } else if (activeScene === "flicken") {
      var txF = 34 + Math.sin(tp * 4.2) * 5, tyF = -36 + Math.cos(tp * 4.2) * 8, dxF = txF - fist.x, dyF = tyF - fist.y, lenF = Math.sqrt(dxF * dxF + dyF * dyF) || 1, uxF = dxF / lenF, uyF = dyF / lenF;
      setLine(rig.needleLine, fist.x - uxF * 7, fist.y - uyF * 7, txF, tyF);
      rig.needleThread.setAttribute("d", "M34,-30 Q" + ((fist.x + 16).toFixed(1)) + "," + ((fist.y - 24).toFixed(1)) + " " + (fist.x - uxF * 7).toFixed(1) + "," + (fist.y - uyF * 7).toFixed(1));
      rig.stitchGlow.setAttribute("opacity", (0.45 + 0.55 * Math.abs(Math.sin(tp * 4.2))).toFixed(2));
      gripAng = Math.atan2(uyF, uxF) * 180 / Math.PI;
    } else if (activeScene === "zebra") {
      var zx = 64 + w2 * 8, zy = -66 + w1 * 18, dxZ = zx - fist.x, dyZ = zy - fist.y, lenZ = Math.sqrt(dxZ * dxZ + dyZ * dyZ) || 1, uxZ = dxZ / lenZ, uyZ = dyZ / lenZ;
      setLine(rig.zebraStick, fist.x - uxZ * 6, fist.y - uyZ * 6, zx, zy);
      var zAng = Math.atan2(uyZ, uxZ) * 180 / Math.PI;
      rig.zebraPad.setAttribute("cx", zx.toFixed(1)); rig.zebraPad.setAttribute("cy", zy.toFixed(1));
      rig.zebraPad.setAttribute("transform", "rotate(" + zAng.toFixed(1) + " " + zx.toFixed(1) + " " + zy.toFixed(1) + ")");
      rig.zSlats.setAttribute("transform", "translate(0," + (Math.sin(tp * 2.1) * 4.5).toFixed(1) + ")");
      rig.zSpark.setAttribute("opacity", (0.3 + 0.7 * Math.abs(w2)).toFixed(2));
      gripAng = zAng;
    } else if (activeScene === "gebaeude_fenster" && rig.sqHandGrp) {
  var sqAng = -10 + Math.sin(tp * 2.8) * 16;
  rig.sqHandGrp.setAttribute("transform", "translate(" + fist.x.toFixed(1) + "," + fist.y.toFixed(1) + ") rotate(" + sqAng.toFixed(1) + ")");
  if (rig.winSheen) rig.winSheen.setAttribute("transform", "translate(" + (Math.sin(tp * 1.9) * 16).toFixed(1) + "," + (Math.cos(tp * 2.8) * 8).toFixed(1) + ")");
  if (rig.winSpark) rig.winSpark.setAttribute("opacity", (0.35 + 0.65 * Math.abs(w1)).toFixed(2));
  gripAng = sqAng;
} else if (activeScene === "winter_streu" && rig.scoopGrp) {
  var sw = Math.sin(tp * 3.4); var scAng = -14 + sw * 28;
  rig.scoopGrp.setAttribute("transform", "translate(" + fist.x.toFixed(1) + "," + fist.y.toFixed(1) + ") rotate(" + scAng.toFixed(1) + ")");
  var radS = scAng * Math.PI / 180, tipX = fist.x + 28 * Math.cos(radS), tipY = fist.y + 28 * Math.sin(radS);
  var gT = function(off){ return ((tp * 1.6) + off) % 1; };
  var setG = function(el, t, spread){ if (!el) return; var gx = tipX + t * (44 + spread * 14), gy = tipY - Math.sin(t * Math.PI) * 14 + t * t * 62; el.setAttribute("cx", gx.toFixed(1)); el.setAttribute("cy", gy.toFixed(1)); el.setAttribute("opacity", (t > 0.04 && t < 0.96 ? 1 : 0).toString()); };
  setG(rig.grit1, gT(0.0), 0.2); setG(rig.grit2, gT(0.25), 0.7); setG(rig.grit3, gT(0.5), 1.1); setG(rig.grit4, gT(0.75), 0.5);
  gripAng = scAng;
} else if (activeScene === "garten_hecke" && rig.shearGrp) {
  var trA = -6 + Math.sin(tp * 2.6) * 16, snip = Math.abs(Math.sin(tp * 6.2));
  rig.shearGrp.setAttribute("transform", "translate(" + fist.x.toFixed(1) + "," + fist.y.toFixed(1) + ") rotate(" + trA.toFixed(1) + ")");
  if (rig.shearTop) rig.shearTop.setAttribute("transform", "rotate(" + (-12 * snip).toFixed(1) + " 7.5 0)");
  if (rig.shearBot) rig.shearBot.setAttribute("transform", "rotate(" + (12 * snip).toFixed(1) + " 7.5 0)");
  if (rig.bushSway) rig.bushSway.setAttribute("transform", "translate(86,10) rotate(" + (Math.sin(tp * 6.2) * 3.8).toFixed(1) + ")");
  var lf = function(el, off, x0){ if (!el) return; var t = ((tp * 0.95) + off) % 1; el.setAttribute("transform", "translate(" + (Math.sin(t * 7) * 6).toFixed(1) + "," + (t * 50).toFixed(1) + ") rotate(" + (t * 210).toFixed(0) + " " + x0 + " -40)"); el.setAttribute("opacity", (1 - t * 0.85).toFixed(2)); };
  lf(rig.leaf1, 0, 70); lf(rig.leaf2, 0.34, 92); lf(rig.leaf3, 0.67, 80);
  gripAng = trA;
} else if (activeScene === "teppich_schaum" && rig.lanceBar && rig.lanceJet) {
  var lx = 54 + charDx * 0.8 + w1 * 18, ly = -4 + Math.sin(tp * 4.5) * 4;
  var dxL = lx - fist.x, dyL = ly - fist.y, lenL = Math.sqrt(dxL*dxL + dyL*dyL) || 1, uxL = dxL/lenL, uyL = dyL/lenL;
  setLine(rig.lanceBar, fist.x - uxL * 8, fist.y - uyL * 8, lx, ly);
  var lAng = Math.atan2(uyL, uxL) * 180 / Math.PI;
  rig.lanceJet.setAttribute("d", "M" + lx.toFixed(1) + "," + ly.toFixed(1) + " L" + (lx + 18).toFixed(1) + "," + (ly + 16).toFixed(1) + " L" + (lx - 14).toFixed(1) + "," + (ly + 16).toFixed(1) + " Z");
  if (rig.foamPad1) rig.foamPad1.setAttribute("transform", "scale(" + (0.94 + 0.08 * Math.abs(w1)).toFixed(3) + ")");
  if (rig.foamPad2) rig.foamPad2.setAttribute("transform", "translate(" + (w1 * 6).toFixed(1) + "," + (-Math.abs(w2) * 5).toFixed(1) + ")");
  if (rig.foamSpark) rig.foamSpark.setAttribute("opacity", (0.35 + 0.65 * Math.abs(w2)).toFixed(2));
  gripAng = lAng;
} else if (activeScene === "polster_dampf" && rig.steamWand && rig.steamTip) {
  var sxP = 50 + charDx * 0.6 + w1 * 14, syP = -38 + w2 * 7;
  var dxS = sxP - fist.x, dyS = syP - fist.y, lenS = Math.sqrt(dxS*dxS + dyS*dyS) || 1, uxS = dxS/lenS, uyS = dyS/lenS;
  setLine(rig.steamWand, fist.x - uxS * 6, fist.y - uyS * 6, sxP, syP);
  var sAng = Math.atan2(uyS, uxS) * 180 / Math.PI;
  rig.steamTip.setAttribute("transform", "translate(" + sxP.toFixed(1) + "," + syP.toFixed(1) + ") rotate(" + sAng.toFixed(1) + ")");
  if (rig.steamHose) rig.steamHose.setAttribute("d", "M" + (-24 + charDx * 0.4).toFixed(1) + ",6 Q" + (-14 + charDx * 0.5).toFixed(1) + ",-32 " + (fist.x - uxS * 6).toFixed(1) + "," + (fist.y - uyS * 6).toFixed(1));
  var stRise = function(el, off){ if (!el) return; var t = ((tp * 0.85) + off) % 1; el.setAttribute("transform", "translate(" + (Math.sin(t * 6) * 5).toFixed(1) + "," + (-t * 22).toFixed(1) + ")"); el.setAttribute("opacity", (Math.sin(t * Math.PI) * 0.86).toFixed(2)); };
  stRise(rig.steam1, 0); stRise(rig.steam2, 0.33); stRise(rig.steam3, 0.66);
  gripAng = sAng;
} else if (activeScene === "buero_sauger" && rig.vacTube && rig.vacHead) {
  var vxB = 54 + charDx * 0.85 + w1 * 18, vyB = 3;
  var dxV = vxB - fist.x, dyV = vyB - fist.y, lenV = Math.sqrt(dxV*dxV + dyV*dyV) || 1, uxV = dxV/lenV, uyV = dyV/lenV;
  setLine(rig.vacTube, fist.x - uxV * 10, fist.y - uyV * 10, vxB, vyB);
  if (rig.vacHead) rig.vacHead.setAttribute("transform", "translate(" + vxB.toFixed(1) + "," + vyB.toFixed(1) + ")");
  if (rig.vacBody) rig.vacBody.setAttribute("transform", "translate(" + (-44 + charDx * 0.45).toFixed(1) + ",-4)");
  if (rig.vacHose) rig.vacHose.setAttribute("d", "M" + (-36 + charDx * 0.45).toFixed(1) + ",-4 Q" + (-16 + charDx * 0.5).toFixed(1) + ",-46 " + (fist.x - uxV * 8).toFixed(1) + "," + (fist.y - uyV * 8).toFixed(1));
  var pullD = function(el, off, ox){ if (!el) return; var t = ((tp * 1.4) + off) % 1; el.setAttribute("cx", (ox + (vxB - ox) * t).toFixed(1)); el.setAttribute("cy", (8 - Math.sin(t * Math.PI) * 6).toFixed(1)); el.setAttribute("opacity", (1 - t).toFixed(2)); };
  pullD(rig.dust1, 0, 88); pullD(rig.dust2, 0.33, 96); pullD(rig.dust3, 0.66, 78);
  gripAng = Math.atan2(uyV, uxV) * 180 / Math.PI;
} else if (activeScene === "entruempelung_karre" && rig.trolleyGrp && rig.trolleyBar) {
  var kx = charDx;
  rig.trolleyGrp.setAttribute("transform", "translate(" + kx.toFixed(1) + ",0)");
  if (rig.trolleyWheel) rig.trolleyWheel.setAttribute("transform", "translate(64,6) rotate(" + (kx * 6.8).toFixed(1) + ")");
  var txK = 48 + kx, tyK = -54, dxK = txK - fist.x, dyK = tyK - fist.y, lenK = Math.sqrt(dxK*dxK + dyK*dyK) || 1, uxK = dxK/lenK, uyK = dyK/lenK;
  setLine(rig.trolleyBar, fist.x - uxK * 5, fist.y - uyK * 5, txK, tyK);
  if (rig.trolleyGrip) setLine(rig.trolleyGrip, fist.x - uxK * 6, fist.y - uyK * 6, fist.x + uxK * 8, fist.y + uyK * 8);
  gripAng = Math.atan2(uyK, uxK) * 180 / Math.PI;
} else if (activeScene === "teppich_ausrollen" && rig.rugRollCyl && rig.rollClipPoly) {
  var ur = unrollPhase375(tp);
  var uRoll = ur.u;
  var rollX = 24 + uRoll * 92;
  var rollScale = 1.08 - uRoll * 0.46;
  rig.rollClipPoly.setAttribute("points", "-24,24 28,-18 " + (rollX + 24).toFixed(1) + ",-18 " + (rollX - 10).toFixed(1) + ",24");
  rig.rugRollCyl.setAttribute("transform", "translate(" + rollX.toFixed(1) + ",1) scale(" + rollScale.toFixed(3) + ")");
  /* Wenn ganz ausgerollt (hold): Rolle am Ende fast flach ausblenden, beim Zurueckrollen wieder voll sichtbar */
  var cylOp = (uRoll > 0.94) ? (1 - ((uRoll - 0.94) / 0.06) * 0.82) : 1;
  rig.rugRollCyl.setAttribute("opacity", cylOp.toFixed(2));
  if (rig.rollSpiral) rig.rollSpiral.setAttribute("transform", "rotate(" + (uRoll * 560).toFixed(0) + " -17 17)");
  if (rig.rollSpark) rig.rollSpark.setAttribute("opacity", (ur.phase === "hold" ? (0.65 + 0.35 * Math.sin(tp * 7)) : (0.25 + 0.55 * uRoll)).toFixed(2));
  if (rig.rollHandArcs) {
    rig.rollHandArcs.setAttribute("transform", "translate(" + (fist.x + 4).toFixed(1) + "," + (fist.y - 4).toFixed(1) + ")");
    rig.rollHandArcs.setAttribute("opacity", (ur.phase === "unroll" || ur.phase === "reroll" ? "0.82" : "0"));
  }
  gripAng = (ur.phase === "hold" || ur.phase === "done") ? -10 : (ur.phase === "reroll" ? 32 : 20);
} else if (activeScene === "zebra_plissee" && rig.plBrushGrp) {
  var pbAng = -8 + Math.sin(tp * 3.0) * 18;
  rig.plBrushGrp.setAttribute("transform", "translate(" + fist.x.toFixed(1) + "," + fist.y.toFixed(1) + ") rotate(" + pbAng.toFixed(1) + ")");
  if (rig.plisseeFolds) rig.plisseeFolds.setAttribute("transform", "scale(1," + (0.96 + 0.05 * Math.sin(tp * 2.4)).toFixed(3) + ")");
  if (rig.plisseeSpark) rig.plisseeSpark.setAttribute("opacity", (0.35 + 0.65 * Math.abs(w1)).toFixed(2));
  gripAng = pbAng;
} else if (activeScene === "garten_laub" && rig.blowerGrp) {
  var blAng = 8 + Math.sin(tp * 2.8) * 14;
  rig.blowerGrp.setAttribute("transform", "translate(" + fist.x.toFixed(1) + "," + fist.y.toFixed(1) + ") rotate(" + blAng.toFixed(1) + ")");
  if (rig.blowerJet) rig.blowerJet.setAttribute("opacity", (0.32 + 0.35 * Math.abs(Math.sin(tp * 9))).toFixed(2));
  if (rig.windLines) rig.windLines.setAttribute("transform", "translate(" + ((tp * 44) % 28).toFixed(1) + ",0)");
  var blowL = function(el, off, y0){ if (!el) return; var t = ((tp * 1.25) + off) % 1; el.setAttribute("cx", (36 + t * 92).toFixed(1)); el.setAttribute("cy", (y0 - Math.sin(t * Math.PI * 2) * 12).toFixed(1)); el.setAttribute("opacity", (Math.sin(t * Math.PI)).toFixed(2)); };
  blowL(rig.bLeaf1, 0.0, -24); blowL(rig.bLeaf2, 0.25, -34); blowL(rig.bLeaf3, 0.5, -14); blowL(rig.bLeaf4, 0.75, -6);
  gripAng = blAng;
} else if (activeScene === "winter_schaufel" && rig.shovShaft && rig.shovBlade) {
  var sxW = 50 + charDx * 0.9 + w1 * 18, syW = -4 - Math.max(0, w1) * 16;
  var dxSw = sxW - fist.x, dySw = syW - fist.y, lenSw = Math.sqrt(dxSw*dxSw + dySw*dySw) || 1, uxSw = dxSw/lenSw, uySw = dySw/lenSw;
  setLine(rig.shovShaft, fist.x - uxSw * 14, fist.y - uySw * 14, sxW, syW);
  var shAng = Math.atan2(uySw, uxSw) * 180 / Math.PI;
  rig.shovBlade.setAttribute("transform", "translate(" + sxW.toFixed(1) + "," + syW.toFixed(1) + ") rotate(" + (shAng - 76).toFixed(1) + ")");
  var tossS = function(el, off, ox){ if (!el) return; var t = ((tp * 1.45) + off) % 1; el.setAttribute("cx", (ox + t * 40).toFixed(1)); el.setAttribute("cy", (-10 - Math.sin(t * Math.PI) * 30).toFixed(1)); el.setAttribute("opacity", (Math.sin(t * Math.PI)).toFixed(2)); };
  tossS(rig.shovSnow1, 0, 62); tossS(rig.shovSnow2, 0.33, 74); tossS(rig.shovSnow3, 0.66, 84);
  gripAng = shAng;
} else if (activeScene === "buero") {
      var cAng = Math.sin(tp * 4.2) * 18;
      rig.clothGrp.setAttribute("transform", "translate(" + (fist.x + 4).toFixed(1) + "," + (fist.y + 1).toFixed(1) + ") rotate(" + cAng.toFixed(1) + ")");
      rig.deskSpark.setAttribute("opacity", (0.3 + 0.7 * Math.abs(w1)).toFixed(2));
      gripAng = cAng;
    }
    setClosedFist(wrist, fist, gripAng, true);
  }

  /* ================= 6) ORB / MINI-TAB / EINSTELLUNGEN STEUERUNG ================= */
  function syncDockAndOrb(){
    var blk = isAnyBlockingModalOpen() || isSplashRunning();
    var live = (animMode !== "idle");
    var docked = isDocked();
    stage.classList.toggle("is-modal-hidden", blk);
    var showOrb = (!blk && !live && !docked);
    var showTab = (!blk && !live && docked);
    orbWrap.classList.toggle("is-hidden", !showOrb);
    orbWrap.style.display = showOrb ? "flex" : "none";
    dockTab.classList.toggle("is-show", showTab);
    dockTab.classList.toggle("is-hidden", !showTab);
    dockTab.style.display = showTab ? "flex" : "none";
    if (blk) setBox.classList.remove("is-open");
  }

    var V372_EXTRA_I18N = {
    de: {
      teppich_schaum:      { tag: "Teppich \u00B7 Bio-Schaum",         line: "Aktiv-Bio-Schaum dringt tief in die Faser \u2013 sanft zu Farben, stark gegen Flecken!", mid: "Sehen Sie den feinen Bio-Schaum? Bald duftet Ihr Teppich wieder herrlich frisch!" },
      teppich_ausrollen:   { tag: "Teppich \u00B7 Ausrollen & Liefern", line: "Frisch gewaschen & duftend geliefert \u2013 wir rollen Ihren Teppich direkt wieder f\u00FCr Sie aus!", mid: "Liegt perfekt wie neu \u2013 genie\u00DFen Sie die frischen Farben und den weichen Flor!" },
      polster_dampf:       { tag: "Polster \u00B7 Hei\u00DFdampf",     line: "Hygienische Hei\u00DFdampf-Tiefenreinigung f\u00FCr Sofa, Sessel & Matratzen!", mid: "99 % hygienisch frisch \u2013 ideal f\u00FCr Familien, Kinder und Allergiker!" },
      zebra_plissee:       { tag: "Rollos \u00B7 Plissee-Pflege",      line: "Schonende Falten- & Plissee-Reinigung ohne Knicke \u2013 wieder wie neu!", mid: "Falte f\u00FCr Falte staubfrei \u2013 klares Tageslicht im ganzen Raum!" },
      garten_hecke:        { tag: "Garten \u00B7 Heckenschnitt",       line: "Pr\u00E4ziser Hecken- & Strauchschnitt in ganz Berlin inkl. Abtransport!", mid: "Hecke perfekt in Form \u2013 wir nehmen den Gr\u00FCnschnitt direkt mit!" },
      garten_laub:         { tag: "Garten \u00B7 Laubentfernung",      line: "Rasen, Wege & Hof blitzschnell laubfrei \u2013 sauber in jeder Jahreszeit!", mid: "Alles Laub geb\u00FCndelt und entsorgt \u2013 Ihr Grundst\u00FCck gl\u00E4nzt!" },
      gebaeude_fenster:    { tag: "Geb\u00E4ude \u00B7 Glas & Fenster",line: "Streifenfreie Glas-, Fenster- & Eingangsbereich-Reinigung!", mid: "Klares Licht und gl\u00E4nzende Scheiben f\u00FCr einen Top-Eindruck!" },
      buero_sauger:        { tag: "B\u00FCro \u00B7 Staubsauger",      line: "Fl\u00FCsterleise Profi-B\u00FCroreinigung \u2013 auch au\u00DFerhalb Ihrer Gesch\u00E4ftszeiten!", mid: "Staubfrei unter jedem Schreibtisch \u2013 perfekter Start f\u00FCr Ihr Team!" },
      winter_streu:        { tag: "Winter \u00B7 Streudienst",         line: "Bei Frost & Glatteis streuen wir rechtzeitig umweltfreundliches Streugut!", mid: "Streugut & Sand gleichm\u00E4\u00DFig verteilt \u2013 sicherer Tritt auf allen Wegen!" },
      winter_schaufel:     { tag: "Winter \u00B7 Schneer\u00E4umung",  line: "Fr\u00FCh am Morgen ger\u00E4umt \u2013 zuverl\u00E4ssiger Berliner Winterdienst f\u00FCr Haus & Hof!", mid: "Alle Gehwege frei geschaufelt \u2013 sicher durch jeden Wintertag!" },
      entruempelung_karre: { tag: "Entr\u00FCmpelung \u00B7 Sackkarre",line: "Schwere Kartons & Keller? Mit unserer Sackkarre r\u00E4umen wir blitzschnell!", mid: "Alles sauber gestapelt und abtransportiert \u2013 besenrein garantiert!" }
    },
    tr: {
      teppich_schaum:      { tag: "Hal\u0131 \u00B7 Bio K\u00F6p\u00FCk", line: "Organik aktif k\u00F6p\u00FCk hal\u0131 liflerine derinlemesine i\u015Fler!", mid: "Renkler canlan\u0131r, lekeler zahmetsizce \u00E7\u0131kar!" },
      teppich_ausrollen:   { tag: "Hal\u0131 \u00B7 Serme & Teslim", line: "Taptaze y\u0131kan\u0131p teslim edildi \u2013 hal\u0131n\u0131z\u0131 evinizde \u00F6zenle yeniden seriyoruz!", mid: "\u0130lk g\u00FCnk\u00FC gibi capcanl\u0131 renkler ve yumu\u015Fac\u0131k doku!" },
      polster_dampf:       { tag: "Koltuk \u00B7 Buhar",          line: "Koltuk ve yataklar i\u00E7in hijyenik s\u0131cak buharl\u0131 temizlik!", mid: "Aileler ve alerjisi olanlar i\u00E7in maksimum hijyen!" },
      zebra_plissee:       { tag: "Perde \u00B7 Plise Bak\u0131m\u0131", line: "Plise ve jaluzi perdeler k\u0131r\u0131\u015Fmadan \u00F6zenle temizlenir!", mid: "Her kat tozsuz ve p\u0131r\u0131l p\u0131r\u0131l!" },
      garten_hecke:        { tag: "Bah\u00E7e \u00B7 \u00C7it Budama", line: "Berlin genelinde profesyonel \u00E7it ve a\u011Fa\u00E7 budama!", mid: "Bah\u00E7e at\u0131klar\u0131n\u0131 da beraberinde al\u0131yoruz!" },
      garten_laub:         { tag: "Bah\u00E7e \u00B7 Yaprak Temizli\u011Fi", line: "Bah\u00E7e ve avlunuz yapraklardan h\u0131zla temizlenir!", mid: "Her k\u00F6\u015Fe tertemiz ve bak\u0131ml\u0131!" },
      gebaeude_fenster:    { tag: "Bina \u00B7 Cam Temizli\u011Fi", line: "Cam ve pencerelerde iz b\u0131rakmayan parlak temizlik!", mid: "P\u0131r\u0131l p\u0131r\u0131l camlar ve ferah giri\u015Fler!" },
      buero_sauger:        { tag: "Ofis \u00B7 S\u00FCp\u00FCrme", line: "Sessiz profesyonel ofis temizli\u011Fi \u2013 mesai d\u0131\u015F\u0131nda da hizmetinizde!", mid: "Her k\u00F6\u015Fe tozsuz ve tertemiz!" },
      winter_streu:        { tag: "K\u0131\u015F \u00B7 Kumlama", line: "Buzlanmaya kar\u015F\u0131 zaman\u0131nda kum ve tuz serimi!", mid: "G\u00FCvenli ve kaymaz y\u00FCr\u00FCy\u00FC\u015F yollar\u0131!" },
      winter_schaufel:     { tag: "K\u0131\u015F \u00B7 Kar K\u00FCreme", line: "Sabah erkenden kar temizli\u011Fi \u2013 g\u00FCvenilir Berlin k\u0131\u015F hizmeti!", mid: "T\u00FCm kald\u0131r\u0131mlar a\u00E7\u0131k ve g\u00FCvenli!" },
      entruempelung_karre: { tag: "Bo\u015Faltma \u00B7 Ta\u015F\u0131ma", line: "A\u011F\u0131r koliler ve bodrum bo\u015Faltma i\u015Fleri h\u0131zla hallolur!", mid: "Her \u015Fey d\u00FCzenli ta\u015F\u0131n\u0131r ve s\u00FCp\u00FCr\u00FCl\u00FCr!" }
    },
    en: {
      teppich_schaum:      { tag: "Rug \u00B7 Bio Foam",        line: "Active organic foam penetrates deep into rug fibers!", mid: "Tough on stains, gentle on colors \u2013 fresh like new!" },
      teppich_ausrollen:   { tag: "Rug \u00B7 Unroll & Deliver", line: "Freshly washed and delivered \u2013 we unroll your rug right back in place!", mid: "Crisp colors and soft pile \u2013 ready to enjoy like brand new!" },
      polster_dampf:       { tag: "Upholstery \u00B7 Steam",    line: "Hygienic hot-steam deep cleaning for sofas and mattresses!", mid: "Deep hygiene \u2013 ideal for families and allergy sufferers!" },
      zebra_plissee:       { tag: "Blinds \u00B7 Pleated Care", line: "Gentle pleated-blind cleaning without creases!", mid: "Every fold dust-free \u2013 bright natural light returns!" },
      garten_hecke:        { tag: "Garden \u00B7 Hedge Trim",   line: "Precision hedge and shrub trimming across Berlin!", mid: "Clean lines \u2013 and we haul away all green waste!" },
      garten_laub:         { tag: "Garden \u00B7 Leaf Blower",  line: "Lawns, paths and courtyards cleared of leaves in no time!", mid: "Every corner spotless and tidy!" },
      gebaeude_fenster:    { tag: "Building \u00B7 Windows",    line: "Streak-free window, glass and entrance cleaning!", mid: "Crystal-clear shine for a great first impression!" },
      buero_sauger:        { tag: "Office \u00B7 Vacuum",       line: "Whisper-quiet professional office cleaning on your schedule!", mid: "Dust-free under every desk \u2013 spotless workspace!" },
      winter_streu:        { tag: "Winter \u00B7 Gritting",     line: "Eco-friendly grit & sand spread on time against black ice!", mid: "Even coverage for safe pathways all winter!" },
      winter_schaufel:     { tag: "Winter \u00B7 Snow Shovel",  line: "Early-morning snow shoveling for Berlin walkways and yards!", mid: "Every path cleared safely for winter!" },
      entruempelung_karre: { tag: "Clearance \u00B7 Trolley",   line: "Heavy boxes or basement clearance? Fast with our hand-truck!", mid: "Stacked, hauled and broom-clean guaranteed!" }
    }
  };
  try {
    if (typeof UI_I18N === "object" && UI_I18N) {
      ["de", "tr", "en"].forEach(function(lg){
        var tgt = UI_I18N[lg] && (UI_I18N[lg].scenes || UI_I18N[lg].sc);
        if (!tgt || !V372_EXTRA_I18N[lg]) return;
        Object.keys(V372_EXTRA_I18N[lg]).forEach(function(k){
          var base = tgt[k.split("_")[0]] || tgt.teppich || {};
          tgt[k] = Object.assign({}, base, V372_EXTRA_I18N[lg][k]);
        });
      });
    }
  } catch (_) {}
function updateAllTexts(){ try { if (typeof syncStudioLang373 === "function") syncStudioLang373(); } catch (_) {}
    var tr = UI_I18N[getPageLang()] || UI_I18N.de;
    rig.hello.textContent  = tr.cleanyHello;
    rig.tbadge.textContent = tr.tipBadge;
    rig.stag.textContent   = (tr.sceneTag && tr.sceneTag[activeScene]) || "";
    if (showingExtraTip && extraTipIdx >= 0) {
      rig.line.textContent = tr.extraTips[extraTipIdx % tr.extraTips.length];
    } else {
      rig.line.textContent = (tr.sceneLines && tr.sceneLines[activeScene]) || tr.sceneLines.teppich;
    }
    rig.ctaBtn.textContent  = (activeScene === "teppich" || activeScene === "flicken") ? tr.btnActionPrices : tr.btnActionWa;
    rig.tipBtn.textContent  = tr.btnTip;
    rig.moonBtn.textContent = tr.btnMoon;

    var orbBtn = orbWrap.querySelector("#cgCl21OrbBtn"); if (orbBtn) orbBtn.title = tr.orbTip;
    var dockBtn = orbWrap.querySelector("#cgCl21OrbDockBtn"); if (dockBtn) dockBtn.title = tr.dockTip;
    dockTab.title = tr.tabTip;

    setBox.querySelector("#cgClsTitle").textContent   = tr.setTitle;
    setBox.querySelector("#cgClsAutoLbl").textContent = tr.setAuto;
    setBox.querySelector("#cgClsIntLbl").textContent  = tr.setIntLbl;
    setBox.querySelector("#cgClsI30").textContent     = tr.setInt30;
    setBox.querySelector("#cgClsI120").textContent    = tr.setInt120;
    setBox.querySelector("#cgClsI300").textContent    = tr.setInt300;
    setBox.querySelector("#cgClsDockLbl").textContent = tr.setDock;
    setBox.querySelector("#cgClsMobLbl").textContent  = tr.setMob;
    setBox.querySelector("#cgClsMuteBtn").textContent = isTemporarilyMuted() ? tr.setUnmute : tr.setMute1h;
    setBox.querySelector("#cgClsSaveBtn").textContent = tr.setSave;
    setBox.querySelector("#cgClsCallBtn").textContent = tr.setCallNow;

    setBox.querySelector("#cgClsAutoChk").checked = !isDisabled();
    setBox.querySelector("#cgClsDockChk").checked = isDocked();
    setBox.querySelector("#cgClsMobChk").checked  = isMobileAutoOn();
    var curInt = getIntervalMs();
    setBox.querySelectorAll("[data-cint]").forEach(function(b){ b.classList.toggle("is-on", Number(b.getAttribute("data-cint")) === curInt); });
  }

  function setDockedNow(flag){
    dockedMem = !!flag;
    writeBool(PREF_DOCK_KEY, dockedMem);
    if (dockedMem) {
      if (nextTimer) { clearTimeout(nextTimer); nextTimer = 0; }
      if (animMode !== "idle") {
        animMode = "idle";
        stopLoop();
        curStageDx = 0; workStepPhase = 0;
        setSceneVis(activeScene, false);
        rig.moonSparks.setAttribute("opacity", "0");
        rig.stepImpL.setAttribute("opacity", "0");
        rig.stepImpR.setAttribute("opacity", "0");
        actor.classList.remove("is-live", "is-say");
      }
      setBox.classList.remove("is-open");
    } else if (animMode === "idle" && !isDisabled()) {
      scheduleAuto(getIntervalMs());
    }
    syncDockAndOrb();
    updateAllTexts();
  }

  function scheduleAuto(delayMs){
    if (nextTimer) { clearTimeout(nextTimer); nextTimer = 0; }
    if (isDocked() || isDisabled()) return;
    nextTimer = setTimeout(function(){
      if (isDocked() || isDisabled()) return;
      if (isTemporarilyMuted() || (isMobileView() && !isMobileAutoOn())) { scheduleAuto(30000); return; }
      if (isSplashRunning() || Date.now() - lastUserScrollTs < 4500) { scheduleAuto(5000); return; }
      startCorner("", false);
    }, delayMs || getIntervalMs());
  }

  function pickContextScene(){
    try {
      var preise = document.getElementById("preise");
      if (preise) {
        var r = preise.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.75 && r.bottom > 80) return "teppich";
      }
    } catch (_) {}
    var sc = SCENE_ORDER[sceneIdx % SCENE_ORDER.length];
    sceneIdx++;
    return sc;
  }

  function triggerReact(){ reactPulseUntil = performance.now() + 520; }

  function finishAndSchedule(){
    animMode = "idle"; stopLoop(); curStageDx = 0; workStepPhase = 0;
    setSceneVis(activeScene, false); rig.moonSparks.setAttribute("opacity", "0"); var spR362=document.getElementById("cg21StageProps"), atR362=document.getElementById("cg21ActiveTools"); if(spR362)spR362.setAttribute("opacity","1"); if(atR362)atR362.setAttribute("opacity","1");
    rig.stepImpL.setAttribute("opacity", "0"); rig.stepImpR.setAttribute("opacity", "0");
    actor.classList.remove("is-live", "is-say");
    syncDockAndOrb();
    scheduleAuto(getIntervalMs());
  }

  function beginMoonwalk(nowTs){
    setSceneVis(activeScene, false); actor.classList.remove("is-say");
    rig.moonSparks.setAttribute("opacity", "1"); exitStartDx = curStageDx;
    animMode = "capTip"; modeStart = nowTs; fromX = curX; ensureLoop();
  }

  function startCorner(forcedScene, isManual){
    if (!isManual && (isDocked() || isSplashRunning() || document.hidden || isAnyBlockingModalOpen())) {
      if (!isDocked()) scheduleAuto(8000);
      return;
    }
    if (nextTimer) { clearTimeout(nextTimer); nextTimer = 0; }
    setBox.classList.remove("is-open");
    syncThemeSvg();

    var vw = cachedVw, vh362 = window.innerHeight || 768, actW = (vw <= 640) ? 142 : 252, actH = (vw <= 640) ? 118 : 208;
var pickPinFreeCorner362 = function(){
  var pinSels = ["#cgWpMultiDock", "#cgV250MiniPinOrb", "#cgV245SessionDock", "#cgFlowStackMenu", "#cgHolMiniTab", ".flow-dock-mobile", "#cgLiveBar", ".cg-live-pill", "#cgV238LivePill"];
  var pinRects = [];
  for (var pi = 0; pi < pinSels.length; pi++) {
    var pel = document.querySelector(pinSels[pi]);
    if (!pel) continue;
    var pcs = window.getComputedStyle(pel);
    if (pcs.display === "none" || pcs.visibility === "hidden" || parseFloat(pcs.opacity) < 0.05) continue;
    var pr = pel.getBoundingClientRect();
    if (pr.width > 12 && pr.height > 12) pinRects.push(pr);
  }
  var ovArea = function(a, b, pad){
    var ox = Math.max(0, Math.min(a.right + pad, b.right) - Math.max(a.left - pad, b.left));
    var oy = Math.max(0, Math.min(a.bottom + pad, b.bottom) - Math.max(a.top - pad, b.top));
    return ox * oy;
  };
  var bestIdx = cornerIdx % CORNERS.length, bestScore = Infinity;
  var bubW = (vw <= 640) ? 132 : 215;
  for (var k = 0; k < CORNERS.length; k++) {
    var idx = (cornerIdx + k) % CORNERS.length;
    var cand = CORNERS[idx];
    var isL = (cand.side === "left"), isT = (cand.v === "top");
    var tx = isL ? (vw <= 640 ? 2 : 18) : (vw - actW - (vw <= 640 ? 2 : 18));
    var ty = isT ? (vw <= 640 ? 64 : 76) : (vh362 - actH - (vw <= 640 ? 8 : 10));
    var actorBox = { left: tx, top: ty, right: tx + actW, bottom: ty + actH };
    var bubBox   = isL
      ? { left: tx + actW - 10, top: ty + 6, right: Math.min(vw, tx + actW + bubW), bottom: ty + actH - 6 }
      : { left: Math.max(0, tx - bubW), top: ty + 6, right: tx + 10, bottom: ty + actH - 6 };
    var score = 0;
    for (var j = 0; j < pinRects.length; j++) {
      score += ovArea(actorBox, pinRects[j], 14) * 12;
      score += ovArea(bubBox, pinRects[j], 8);
    }
    if (score === 0) { bestIdx = idx; bestScore = 0; break; }
    if (score < bestScore) { bestScore = score; bestIdx = idx; }
  }
  cornerIdx = (bestIdx + 1) % CORNERS.length;
  return CORNERS[bestIdx];
};
var c = pickPinFreeCorner362();
var spG362 = document.getElementById("cg21StageProps"), atG362 = document.getElementById("cg21ActiveTools");
if (spG362 && activeScene !== "entruempelung") spG362.setAttribute("opacity", "0");
if (atG362) atG362.setAttribute("opacity", activeScene === "entruempelung" ? "1" : "0");
    activeScene = forcedScene || pickNextRandomScene372(); if (forcedScene) recordScene372(forcedScene); var spInit372 = document.getElementById("cg21StageProps"), atInit372 = document.getElementById("cg21ActiveTools"); if (activeScene === "entruempelung") { if (spInit372) spInit372.setAttribute("opacity", "1"); if (atInit372) atInit372.setAttribute("opacity", "1"); if (rig.pEntruempelung) rig.pEntruempelung.setAttribute("opacity", "1"); if (rig.lArm) rig.lArm.setAttribute("opacity", "0"); if (rig.rArm) rig.rArm.setAttribute("opacity", "0"); if (rig.hugBox) rig.hugBox.setAttribute("opacity", "1"); if (rig.boxFists) rig.boxFists.setAttribute("opacity", "1"); }
    showingExtraTip = false; window.__cgV361MidSaid = false;
    updateAllTexts();
    setSceneVis(activeScene, activeScene === "entruempelung");
    rig.moonSparks.setAttribute("opacity", "0"); wasGroundedL = true; wasGroundedR = true;
    stepImpL.ts = -9999; stepImpR.ts = -9999;

    var fromLeft = (c.side === "left"); facingDir = fromLeft ? 1 : -1;
    entryX  = fromLeft ? (-actW - 32) : (vw + 32);
    targetX = fromLeft ? (vw <= 640 ? 2 : 18) : (vw - actW - (vw <= 640 ? 2 : 18));
    fromX = entryX; curX = entryX; curStageDx = 0; workStepPhase = 0;
    actor.classList.toggle("is-top", c.v === "top"); actor.classList.toggle("is-bottom", c.v === "bottom");
    actor.classList.toggle("is-edge-left", fromLeft); actor.classList.toggle("is-edge-right", !fromLeft);
    actor.classList.remove("is-say"); actor.classList.add("is-live");
    animMode = "walk"; modeStart = performance.now(); walkPhase = 0;
    syncDockAndOrb();
    ensureLoop();
  }

  function summonScene(sc){
    if (isDocked()) setDockedNow(false);
    if (animMode === "talk") {
      activeScene = sc; showingExtraTip = false; window.__cgV361MidSaid = false; updateAllTexts(); setSceneVis(activeScene, true);
      modeStart = performance.now(); workStepPhase = 0; triggerReact(); ensureLoop();
      return;
    }
    startCorner(sc, true);
  }
  window.cgSummonCleany = summonScene;
  /* ================= 10) SUPERVISOR CLEANY ACTION-STUDIO (20 AKTIONEN, DE/TR/EN, 100% STILL FUER NICHT-SUPERVISOR) ================= */
  var V373_STUDIO_UI = {
    de: { title: "\uD83E\uDD81 Cleany Action-Studio (20 Aktionen)", sub: "Supervisor-Test \u00B7 Zufall: mind. 10 Intervall-Sperre \u00B7 Strg+Alt+C", next: "\u25B6 N\u00E4chste Aktion", exit: "\uD83D\uDC4B Wegschicken", badge: "NEU", pill: "Studio 20" },
    tr: { title: "\uD83E\uDD81 Cleany Aksiyon St\u00FCdyosu (20 Aksiyon)", sub: "Supervisor Testi \u00B7 Rastgele: en az 10 aral\u0131k \u00B7 Ctrl+Alt+C", next: "\u25B6 Sonraki Aksiyon", exit: "\uD83D\uDC4B G\u00F6nder", badge: "YEN\u0130", pill: "St\u00FCdyo 20" },
    en: { title: "\uD83E\uDD81 Cleany Action Studio (20 Actions)", sub: "Supervisor Test \u00B7 Random: min. 10-step cooldown \u00B7 Ctrl+Alt+C", next: "\u25B6 Next Action", exit: "\uD83D\uDC4B Send Away", badge: "NEW", pill: "Studio 20" }
  };
  var V373_ACTIONS_LIST = [
    { id: "teppich",             isNew: false, de: "Teppich (B\u00FCrste)",        tr: "Hal\u0131 (F\u0131r\u00E7a)",       en: "Rug (Brush)" },
    { id: "teppich_schaum",      isNew: true,  de: "Teppich (Bio-Schaum)",         tr: "Hal\u0131 (Bio K\u00F6p\u00FCk)",   en: "Rug (Bio Foam)" },
    { id: "flicken",             isNew: false, de: "Teppich Flicken",              tr: "Hal\u0131 Tamiri",                  en: "Rug Repair" },
    { id: "teppich_ausrollen",   isNew: true,  de: "Teppich (Ausrollen)",          tr: "Hal\u0131 (Serme & Teslim)",        en: "Rug (Unroll & Deliver)" },
    { id: "polster",             isNew: false, de: "Polster (D\u00FCse)",          tr: "Koltuk (Ba\u015Fl\u0131k)",         en: "Upholstery (Nozzle)" },
    { id: "polster_dampf",       isNew: true,  de: "Polster (Hei\u00DFdampf)",     tr: "Koltuk (S\u0131cak Buhar)",         en: "Upholstery (Hot Steam)" },
    { id: "zebra",               isNew: false, de: "Zebra-Rollos",                 tr: "Zebra Perde",                       en: "Zebra Blinds" },
    { id: "zebra_plissee",       isNew: true,  de: "Plissee-Pflege",               tr: "Plise Perde",                       en: "Pleated Blinds" },
    { id: "garten",              isNew: false, de: "Garten (Gie\u00DFen)",         tr: "Bah\u00E7e (Sulama)",               en: "Garden (Watering)" },
    { id: "garten_hecke",        isNew: true,  de: "Garten (3D-Heckenschere)",     tr: "Bah\u00E7e (3D \u00C7it Makas\u0131)", en: "Garden (3D Hedge Shears)" },
    { id: "garten_laub",         isNew: true,  de: "Garten (Laubbl\u00E4ser)",     tr: "Bah\u00E7e (Yaprak \u00DCfleme)",   en: "Garden (Leaf Blower)" },
    { id: "gebaeude",            isNew: false, de: "Geb\u00E4ude (Besen)",         tr: "Bina (S\u00FCp\u00FCrge)",          en: "Building (Broom)" },
    { id: "gebaeude_fenster",    isNew: true,  de: "Geb\u00E4ude (3D-Fenster)",    tr: "Bina (3D Cam Silme)",               en: "Building (3D Window)" },
    { id: "buero",               isNew: false, de: "B\u00FCro (Wischen)",          tr: "Ofis (Silme)",                      en: "Office (Wiping)" },
    { id: "buero_sauger",        isNew: true,  de: "B\u00FCro (Staubsauger)",      tr: "Ofis (S\u00FCp\u00FCrge)",          en: "Office (Vacuum)" },
    { id: "winter",              isNew: false, de: "Winter (Schneekarre)",         tr: "K\u0131\u015F (Kar Arabas\u0131)",  en: "Winter (Snow Cart)" },
    { id: "winter_streu",        isNew: true,  de: "Winter (Sand streuen)",        tr: "K\u0131\u015F (Kum Serme)",         en: "Winter (Gritting)" },
    { id: "winter_schaufel",     isNew: true,  de: "Winter (Schneeschaufel)",      tr: "K\u0131\u015F (Kar K\u00FCre\u011Fi)", en: "Winter (Snow Shovel)" },
    { id: "entruempelung",       isNew: false, de: "Entr\u00FCmpelung (Kartons)",  tr: "Bo\u015Faltma (Koliler)",           en: "Clearance (Boxes)" },
    { id: "entruempelung_karre", isNew: true,  de: "Entr\u00FCmpelung (Sackkarre)",tr: "Bo\u015Faltma (El Arabas\u0131)",   en: "Clearance (Hand Truck)" }
  ];
  window.cgCleanyActions = V373_ACTIONS_LIST;
  var curTestIdx373 = 0;

  /* v374: STRIKT NUR ECHTER AKTIVER SUPERVISOR (keine veralteten localStorage-Reste, 0ms Logout-Sync!) */
  function isSupervisorOnly373(){
    try {
      if (document.body && (document.body.classList.contains("is-supervisor") || document.body.classList.contains("cg-edit-mode"))) return true;
      if (document.documentElement && document.documentElement.classList.contains("is-supervisor")) return true;
      var outBtn = document.getElementById("cgLogoutSupBtn");
      if (outBtn) {
        var cs = window.getComputedStyle(outBtn);
        if (cs.display !== "none" && cs.visibility !== "hidden" && parseFloat(cs.opacity) > 0.1 && outBtn.offsetParent !== null) return true;
      }
      var supBars = document.querySelectorAll(".sup-inline-media-bar, .cg-fp-supbar");
      for (var i = 0; i < supBars.length; i++) {
        var bcs = window.getComputedStyle(supBars[i]);
        if (bcs.display !== "none" && bcs.visibility !== "hidden" && parseFloat(bcs.opacity) > 0.1 && supBars[i].offsetParent !== null) return true;
      }
    } catch (_) {}
    return false;
  }
  function forceHideStudioIfNotSup374(){
    if (isSupervisorOnly373()) return;
    var pan = document.getElementById("cgV370CleanyStudio");
    var pill = document.getElementById("cgV371StudioPill");
    if (pan)  pan.classList.remove("is-open");
    if (pill) pill.classList.remove("is-show");
  }

  function syncStudioLang373(){
    var lg = getPageLang();
    var ui = V373_STUDIO_UI[lg] || V373_STUDIO_UI.de;
    var pan = document.getElementById("cgV370CleanyStudio");
    var pill = document.getElementById("cgV371StudioPill");
    if (pan) {
      var st = pan.querySelector("#cgV373STit"), sb = pan.querySelector("#cgV373SSub");
      if (st) st.textContent = ui.title;
      if (sb) sb.textContent = ui.sub;
      var bn = pan.querySelector("#cgV370SNext"), be = pan.querySelector("#cgV370SExit");
      if (bn) bn.textContent = ui.next;
      if (be) be.textContent = ui.exit;
      pan.querySelectorAll(".cg-v370-sbtn").forEach(function(btn, idx){
        var a = V373_ACTIONS_LIST[idx];
        if (!a) return;
        var sp = btn.querySelector("span"), em = btn.querySelector("em");
        if (sp) sp.textContent = (idx + 1) + ". " + (a[lg] || a.de);
        if (em) em.textContent = ui.badge;
      });
    }
    if (pill) {
      var lbl = pill.querySelector(".cg-v371-plbl");
      var curA = V373_ACTIONS_LIST.find(function(x){ return x.id === activeScene; });
      if (lbl) lbl.textContent = curA ? (curA[lg] || curA.de) : ui.pill;
    }
  }

  function triggerStudioAction373(scId, pan, pill){
    if (isDocked()) setDockedNow(false);
    startCorner(scId, true);
    if (pan) pan.querySelectorAll(".cg-v370-sbtn").forEach(function(b){ b.classList.toggle("is-act", b.getAttribute("data-sc") === scId); });
    syncStudioLang373();
    if (window.innerWidth <= 680 && pan && pill) { pan.classList.remove("is-open"); pill.classList.add("is-show"); }
  }

  function ensureStudioElements373(){
    var pan = document.getElementById("cgV370CleanyStudio");
    var pill = document.getElementById("cgV371StudioPill");
    if (pan && pill) { syncStudioLang373(); return { pan: pan, pill: pill }; }

    pill = document.createElement("div");
    pill.id = "cgV371StudioPill";
    pill.className = "cg-v371-spill";
    pill.innerHTML =
      '<button type="button" class="cg-v371-pmax" id="cgV371PMax">\uD83E\uDD81 <span class="cg-v371-plbl">Studio 20</span> \u2922</button>' +
      '<button type="button" class="cg-v371-pnext" id="cgV371PNext">\u25B6</button>' +
      '<button type="button" class="cg-v371-pclose" id="cgV371PClose">\u2715</button>';
    document.body.appendChild(pill);

    pan = document.createElement("div");
    pan.id = "cgV370CleanyStudio";
    pan.className = "cg-v370-studio";
    var btnsHtml = V373_ACTIONS_LIST.map(function(a, i){
      return '<button type="button" class="cg-v370-sbtn' + (a.isNew ? ' is-new' : '') + '" data-sc="' + a.id + '">' +
        '<span>' + (i + 1) + '. ' + a.de + '</span>' + (a.isNew ? '<em>NEU</em>' : '') +
      '</button>';
    }).join("");
    pan.innerHTML =
      '<div class="cg-v370-shd">' +
        '<div><strong id="cgV373STit"></strong><small id="cgV373SSub"></small></div>' +
        '<div class="cg-v371-hacts">' +
          '<button type="button" class="cg-v370-smin" id="cgV371SMin">\u2212</button>' +
          '<button type="button" class="cg-v370-sclose" id="cgV370SClose">\u2715</button>' +
        '</div>' +
      '</div>' +
      '<div class="cg-v370-sgrid">' + btnsHtml + '</div>' +
      '<div class="cg-v370-sfoot">' +
        '<button type="button" id="cgV370SNext"></button>' +
        '<button type="button" id="cgV370SExit"></button>' +
      '</div>';
    document.body.appendChild(pan);

    var runNext = function(){
      var it = V373_ACTIONS_LIST[curTestIdx373 % V373_ACTIONS_LIST.length];
      curTestIdx373++;
      triggerStudioAction373(it.id, pan, pill);
    };
    pan.querySelector("#cgV371SMin").addEventListener("click", function(){ pan.classList.remove("is-open"); pill.classList.add("is-show"); });
    pan.querySelector("#cgV370SClose").addEventListener("click", function(){ pan.classList.remove("is-open"); pill.classList.remove("is-show"); });
    pan.querySelector("#cgV370SExit").addEventListener("click", function(){ if (animMode === "walk" || animMode === "talk") beginMoonwalk(performance.now()); });
    pan.querySelector("#cgV370SNext").addEventListener("click", runNext);
    pan.querySelectorAll(".cg-v370-sbtn").forEach(function(btn, idx){
      btn.addEventListener("click", function(){ curTestIdx373 = (idx + 1) % V373_ACTIONS_LIST.length; triggerStudioAction373(btn.getAttribute("data-sc"), pan, pill); });
    });
    pill.querySelector("#cgV371PMax").addEventListener("click", function(){ pill.classList.remove("is-show"); pan.classList.add("is-open"); syncStudioLang373(); });
    pill.querySelector("#cgV371PNext").addEventListener("click", runNext);
    pill.querySelector("#cgV371PClose").addEventListener("click", function(){ pill.classList.remove("is-show"); pan.classList.remove("is-open"); });
    syncStudioLang373();
    return { pan: pan, pill: pill };
  }

  function toggleSupervisorCleanyStudio(){
    /* 100% STILL: Kein Hinweis, kein Toast, keine Info fuer Kunden oder Mitarbeiter! */
    if (!isSupervisorOnly373()) return;
    var els = ensureStudioElements373();
    if (els.pan.classList.contains("is-open")) { els.pan.classList.remove("is-open"); els.pill.classList.add("is-show"); }
    else { els.pill.classList.remove("is-show"); els.pan.classList.add("is-open"); }
  }

  /* v374: 0ms Instant-Logout-Ueberwachung (Klassenwechsel + Klick auf Abmelde-Buttons) */
  try {
    var supClsMo = new MutationObserver(forceHideStudioIfNotSup374);
    if (document.body) supClsMo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    supClsMo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  } catch (_) {}
  document.addEventListener("click", function(ev){
    var el = ev.target && ev.target.closest ? ev.target.closest("#cgLogoutSupBtn, #supModalLogoutBtn, [data-auth-act='out-s'], [data-pin-act='out-s'], [data-pin='out-s']") : null;
    if (el) {
      var pan = document.getElementById("cgV370CleanyStudio"), pill = document.getElementById("cgV371StudioPill");
      if (pan) pan.classList.remove("is-open");
      if (pill) pill.classList.remove("is-show");
      setTimeout(forceHideStudioIfNotSup374, 80);
      setTimeout(forceHideStudioIfNotSup374, 350);
    }
  }, true);
  setInterval(forceHideStudioIfNotSup374, 2500);

  window.addEventListener("keydown", function(e){
    if (e.ctrlKey && e.altKey && !e.shiftKey && !e.metaKey && (e.key === "c" || e.key === "C" || e.code === "KeyC")) {
      if (!isSupervisorOnly373()) return;
      e.preventDefault();
      toggleSupervisorCleanyStudio();
    } else if (e.key === "Escape") {
      var p = document.getElementById("cgV370CleanyStudio");
      if (p && p.classList.contains("is-open")) { p.classList.remove("is-open"); var pl = document.getElementById("cgV371StudioPill"); if (pl && isSupervisorOnly373()) pl.classList.add("is-show"); }
    }
  });

  function workWalkTarget(sc, tp){
    if (sc === "entruempelung" || sc === "entruempelung_karre") return 34 * (0.5 - 0.5 * Math.cos(tp * 1.40)); if (sc === "teppich_schaum" || sc === "polster_dampf" || sc === "buero_sauger" || sc === "winter_schaufel") return 18 * (0.5 - 0.5 * Math.cos(tp * 1.55)); if (sc === "teppich_ausrollen") return 46 * unrollPhase375(tp).u; if (sc === "winter_streu" || sc === "garten_hecke" || sc === "garten_laub" || sc === "gebaeude_fenster" || sc === "zebra_plissee") return 12 * (0.5 - 0.5 * Math.cos(tp * 1.45));
    if (sc === "winter")        return 24 * (0.5 - 0.5 * Math.cos(tp * 1.65));
    if (sc === "teppich")       return 20 * (0.5 - 0.5 * Math.cos(tp * 1.60));
    if (sc === "gebaeude")      return 16 * (0.5 - 0.5 * Math.cos(tp * 1.70));
    if (sc === "polster")       return 14 * (0.5 - 0.5 * Math.cos(tp * 1.50));
    if (sc === "buero")         return 16 * (0.5 - 0.5 * Math.cos(tp * 1.50));
    if (sc === "garten")        return 12 * (0.5 - 0.5 * Math.cos(tp * 1.35));
    if (sc === "zebra")         return 10 * (0.5 - 0.5 * Math.cos(tp * 1.40));
    if (sc === "flicken")       return 8  * (0.5 - 0.5 * Math.cos(tp * 1.30));
    return 0;
  }

  /* ================= 7) 60 FPS ANIMATIONS-LOOP ================= */
  function tick(ts){ try {
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (animMode === "idle") { rafId = 0; return; }
    syncDockAndOrb();

    var elapsed = ts - modeStart; if (isNaN(elapsed) || elapsed < -500 || elapsed > 14000) { finishAndSchedule(); return; }
    var reactAmt = (ts < reactPulseUntil) ? Math.sin(((reactPulseUntil - ts) / 520) * Math.PI) : 0;

    if (animMode === "walk") {
      var p = clamp01(elapsed / WALK_IN_MS); curX = fromX + (targetX - fromX) * easeOut(p); curStageDx = 0;
      walkPhase += dt * 8.0; var s = Math.sin(walkPhase), c = Math.cos(walkPhase), lLiftW = Math.max(0, c), rLiftW = Math.max(0, -c), hug = (activeScene === "entruempelung");
      setRigPose(ts, {
        bodyY: (1 - Math.abs(c)) * 2.2, breathY: Math.sin(walkPhase * 2 - 0.5) * 1.8, chestExp: 0.018 * Math.sin(walkPhase * 2),
        torsoR: -2.6 + s * 2.6, headR: 2.0 + Math.sin(walkPhase * 2 - 0.7) * 2.6, headY: (1 - Math.abs(c)) * 1.8, tailR: Math.sin(walkPhase * 2.0 - 0.6) * 18,
        shLX: -s * 2.4, shLY: Math.max(0, -s) * -2.2, shRX: s * 2.4, shRY: Math.max(0, s) * -2.2,
        lLegR: s * 16.0, lLegY: -lLiftW * 9.0, lLegSk: lLiftW * 3.0, lKneeR: -lLiftW * 24 - 1,
        rLegR: -s * 16.0, rLegY: -rLiftW * 9.0, rLegSk: -rLiftW * 3.0, rKneeR: -rLiftW * 24 - 1,
        lArmR: hug ? (-44 + s * 3.0) : (-s * 17), lElbR: hug ? (12 + c * 3) : (10 + Math.max(0, -s) * 16),
        rArmR: hug ? (30 - s * 3.0) : (s * 16), rElbR: hug ? (-12 - c * 3) : (-10 - Math.max(0, s) * 16),
        boxY: hug ? ((1 - Math.abs(c)) * 3.0) : 0, boxR: hug ? (s * 2.2) : 0
      }, 0, true);
      if (p >= 1) {
  var lp362 = window.__cgV362LastPose || {};
  window.__cgV362WalkEndPose = {
    bodyY: lp362.bodyY || 0, breathY: lp362.breathY || 0, chestExp: lp362.chestExp || 0,
    torsoR: lp362.torsoR || 0, torsoTw: 0, headR: lp362.headR || 0, headX: lp362.headX || 0, headY: lp362.headY || 0, headYaw: 0,
    tailR: lp362.tailR || 0,
    shLX: (lp362.shLX || 0) * 0.24, shLY: (lp362.shLY || 0) * 0.24,
    shRX: (lp362.shRX || 0) * 0.24, shRY: (lp362.shRY || 0) * 0.24,
    lArmR: (lp362.lArmR || 0) * 0.54, lElbR: (lp362.lElbR || 0) * 0.34,
    rArmR: (lp362.rArmR || 0) * 0.54, rElbR: (lp362.rElbR || 0) * 0.34,
    lLegR: lp362.lLegR || 0, lLegY: lp362.lLegY || 0, lKneeR: lp362.lKneeR || 0,
    rLegR: lp362.rLegR || 0, rLegY: lp362.rLegY || 0, rKneeR: lp362.rKneeR || 0,
    boxY: lp362.boxY || 0, boxR: lp362.boxR || 0
  };
  animMode = "talk"; modeStart = ts; workStepPhase = 0;
  setSceneVis(activeScene, true);
  actor.classList.add("is-say");
}
    } else if (animMode === "talk") {
      var tp = elapsed / 1000, w1 = Math.sin(tp * 3.0), w2 = Math.cos(tp * 2.4), w3 = Math.sin(tp * 1.8), w1Lag = Math.sin(tp * 3.0 - 0.55);
      var targetDx = workWalkTarget(activeScene, tp), prevDx = curStageDx;
      curStageDx += (targetDx - curStageDx) * Math.min(1, dt * 6.5);
      var dDx = curStageDx - prevDx, vel = dt > 0.0001 ? (dDx / dt) : 0;
      workStepPhase += dDx * 0.34;
      var stepAmp = Math.min(1, Math.abs(vel) / 10), stS = Math.sin(workStepPhase) * stepAmp, stC = Math.cos(workStepPhase) * stepAmp;
      var lLift = Math.max(0, stC), rLift = Math.max(0, -stC), dirLean = Math.max(-1, Math.min(1, vel / 18));

      var pose = {
        allowAir: reactAmt > 0.05, bodyY: (1 - (lLift + rLift)) * 1.8 * stepAmp - reactAmt * 9, breathY: Math.sin(tp * 2.8 - 0.4) * 1.8,
        chestExp: 0.022 * Math.sin(tp * 2.8) + reactAmt * 0.02, torsoR: w2 * 2.2 - dirLean * 3.0,
        headR: Math.sin(tp * 2.6 - 0.5) * 6.0 - dirLean * 2.4 - reactAmt * 5.5, headX: -w2 * 1.6, headY: Math.sin(tp * 5.2) * 1.8 - reactAmt * 2.8,
        tailR: Math.sin(tp * 4.2 - 0.5) * 18 + stS * 8, shLX: -w1 * 2.6, shLY: -Math.abs(w1) * 2.4 - reactAmt * 4.0, shRX: w2 * 2.4, shRY: -Math.abs(w2) * 2.2 - reactAmt * 4.0,
        lLegR: stS * 15.5, lLegY: -lLift * 9.5, lLegSk: lLift * 3.2, lKneeR: -lLift * 24 - Math.abs(w1) * 3,
        rLegR: -stS * 15.5, rLegY: -rLift * 9.5, rLegSk: -rLift * 3.2, rKneeR: -rLift * 24 - Math.abs(w1) * 3,
        lArmR: -14 + w1 * 12, lElbR: 8 + w1Lag * 14, rArmR: 8 - w2 * 10, rElbR: -10 - w2 * 14, boxY: 0, boxR: 0
      };
      if (activeScene === "teppich") { pose.torsoR = -5.8 + w1 * 3.6 - dirLean * 2.5; pose.shLX = -3.2 - w1 * 3.5; pose.shLY = -2.0 + w1 * 2.5; pose.lArmR = -20 + w1 * 14; pose.lElbR = 6 - w1Lag * 16; pose.rArmR = 10 - w1 * 9; pose.rElbR = -12 + w1 * 12; pose.headR = -3.5 + w1Lag * 4.8; }
      else if (activeScene === "flicken") { var stc = Math.sin(tp * 4.4), stcC = Math.cos(tp * 4.4); pose.torsoR = -4.5 + stcC * 1.8; pose.headR = -8.0 + stcC * 3.8; pose.headY = 2.2 + Math.abs(stc) * 1.4; pose.shLX = -2.5 - stc * 2.2; pose.shLY = -2.5 + stcC * 2.0; pose.lArmR = -24 + stc * 11; pose.lElbR = 14 + stcC * 16; pose.rArmR = 16 + w3 * 5; pose.rElbR = -16 - w3 * 8; }
      else if (activeScene === "polster") { pose.torsoR = -4.8 + w3 * 2.8 - dirLean * 2.2; pose.shLX = -2.8 - w1 * 3.2; pose.shLY = -2.2 + w2 * 2.5; pose.lArmR = -22 + w1 * 14; pose.lElbR = 8 + w2 * 16; pose.rArmR = 10 - w2 * 9; pose.rElbR = -14 + w1 * 12; pose.headR = -3.0 + w1 * 4.5; }
      else if (activeScene === "zebra") { var zw = Math.sin(tp * 2.8), zwC = Math.cos(tp * 2.8); pose.torsoR = -1.5 + zw * 2.6; pose.headR = 6.0 + zw * 5.0; pose.headY = -2.2 - zw * 1.8; pose.shLY = -4.5 - zw * 3.5; pose.shLX = -2.0; pose.lArmR = -4 + zw * 16; pose.lElbR = 10 + zwC * 18; pose.rArmR = 8 + w3 * 7; pose.rElbR = -12 - w3 * 10; }
      else if (activeScene === "garten") { var gw = Math.sin(tp * 2.2), gwC = Math.cos(tp * 2.2); pose.torsoR = -5.5 - gw * 2.4; pose.headR = -5.5 - gw * 3.6; pose.shLX = -2.6; pose.shLY = -3.0 - gw * 2.6; pose.lArmR = -20 + gw * 10; pose.lElbR = 12 - gw * 16; pose.rArmR = 10 + gwC * 7; pose.rElbR = -14 + gw * 10; }
      else if (activeScene === "gebaeude") { pose.torsoR = -6.2 + w1 * 4.2 - dirLean * 2.4; pose.shLX = -3.4 - w1 * 4.0; pose.shLY = -2.0 + Math.abs(w1) * 2.2; pose.lArmR = -18 + w1 * 16; pose.lElbR = 8 - w1Lag * 18; pose.rArmR = 11 - w1 * 10; pose.rElbR = -14 + w1 * 14; pose.headR = -4.0 + w1Lag * 5.2; }
      else if (activeScene === "buero") { var bw = Math.sin(tp * 4.2), bwC = Math.cos(tp * 4.2); pose.torsoR = -4.2 + bwC * 2.4; pose.headR = -3.0 + bw * 4.5; pose.shLX = -3.0 - bw * 3.0; pose.shLY = -2.4 + bwC * 2.6; pose.lArmR = -24 + bw * 13; pose.lElbR = 12 + bwC * 18; pose.rArmR = 12 + w2 * 7; pose.rElbR = -15 - w2 * 11; }
      else if (activeScene === "winter") { pose.torsoR = -7.8 - dirLean * 4.8; pose.chestExp = 0.03 * Math.abs(dirLean) + 0.015 * Math.sin(tp * 3.4); pose.headR = -4.5 - dirLean * 3.6; pose.shLX = -4.2 - dirLean * 3.8; pose.shLY = -2.5; pose.lArmR = -24 - dirLean * 12; pose.lElbR = -6 + dirLean * 16; pose.rArmR = 14 + stS * 10; pose.rElbR = -14 - stS * 14; pose.lKneeR -= 5; pose.rKneeR -= 5; }
      else if (activeScene === "entruempelung") { pose.bodyY = (1 - (lLift + rLift)) * 2.6 * stepAmp - reactAmt * 8; pose.chestExp = 0.026 * Math.sin(tp * 3.2) + 0.012; pose.torsoR = 3.8 + stS * 3.0 - dirLean * 2.4; pose.headR = -2.5 + stS * 4.6 - dirLean * 2.5; pose.headY = (1 - (lLift + rLift)) * 2.0 * stepAmp; pose.shLY = -3.2 - (lLift + rLift) * 1.8; pose.shRY = -3.2 - (lLift + rLift) * 1.8; pose.lArmR = -44 + stS * 3.6; pose.lElbR = 14 + stC * 4.0; pose.rArmR = 30 - stS * 3.6; pose.rElbR = -14 - stC * 4.0; pose.lKneeR = -lLift * 26 - 5; pose.rKneeR = -rLift * 26 - 5; pose.boxY = (1 - (lLift + rLift)) * 3.5 * stepAmp; pose.boxR = stS * 2.6; }

      /* v361 3D-Charakter-Dynamik: Blick wechselt natuerlich zwischen Arbeit & Kunde + passender 2. Satz */
var gazeWave361 = Math.sin(tp * 1.15 - 0.55);
var lookAtCust361 = Math.max(0, Math.min(1, (gazeWave361 + 0.15) * 1.15));
pose.headYaw = (lookAtCust361 * 0.78) - ((1 - lookAtCust361) * 0.62);
pose.headR = (pose.headR || 0) + (lookAtCust361 * 3.8) + Math.sin(tp * 6.8) * (1.2 * lookAtCust361);
pose.headY = (pose.headY || 0) - (lookAtCust361 * 1.6) + Math.sin(tp * 6.8) * (0.8 * lookAtCust361);
pose.torsoTw = (lookAtCust361 * 2.2) - ((1 - lookAtCust361) * 2.0) + Math.sin(tp * 2.4) * 0.9;
pose.chestExp = (pose.chestExp || 0) + 0.016 * Math.sin(tp * 2.6) + (lookAtCust361 * 0.012);
if (!showingExtraTip && !window.__cgV361MidSaid && elapsed >= 4100 && lookAtCust361 > 0.55) {
  window.__cgV361MidSaid = true;
  try {
    var lg361 = getPageLang();
    var mMap361 = {
      de: {
        teppich: "Schauen Sie, wie tief der Schaum arbeitet \u2013 bald gl\u00E4nzt Ihr Teppich wieder wie neu!",
        flicken: "Stich f\u00FCr Stich in Handarbeit \u2013 Fransen und Kanten halten wieder viele Jahre!",
        polster: "Direkt bei Ihnen vor Ort: Flecken raus, Frische rein \u2013 schnell wieder trocken!",
        zebra: "Streifen f\u00FCr Streifen staubfrei \u2013 gleich kommt wieder klares Licht ins Zimmer!",
        garten: "Alles ordentlich getrimmt und gegossen \u2013 Ihr Garten sieht sofort gepflegt aus!",
        gebaeude: "Treppenhaus & Flur gr\u00FCndlich gereinigt \u2013 sauberer erster Eindruck f\u00FCr jeden Gast!",
        buero: "Hygienisch reine Arbeitspl\u00E4tze \u2013 so startet Ihr Team entspannt in den Tag!",
        winter: "Gehwege rechtzeitig ger\u00E4umt und gestreut \u2013 sicher durch den Berliner Winter!",
        entruempelung: "Alles z\u00FCgig verstaut und besenrein \u2013 Sie m\u00FCssen keinen Finger r\u00FChren!"
      },
      tr: {
        teppich: "Bak\u0131n k\u00F6p\u00FCk nas\u0131l derinlemesine temizliyor \u2013 hal\u0131n\u0131z ilk g\u00FCnk\u00FC gibi parlayacak!",
        flicken: "El i\u015F\u00E7ili\u011Fiyle sa\u00E7ak ve kenar onar\u0131m\u0131 \u2013 y\u0131llarca sa\u011Flam kal\u0131r!",
        polster: "Yerinde derin temizlik \u2013 koltuklar\u0131n\u0131z lekesiz ve ferah olur!",
        zebra: "Her \u015Ferit \u00F6zenle temizleniyor \u2013 odan\u0131z yeniden p\u0131r\u0131l p\u0131r\u0131l!",
        garten: "\u00C7itler ve bah\u00E7e d\u00FCzenlendi \u2013 tertemiz ve bak\u0131ml\u0131 g\u00F6r\u00FCn\u00FCm!",
        gebaeude: "Merdiven ve bina alanlar\u0131 tertemiz \u2013 her giri\u015Fte ferah bir izlenim!",
        buero: "Hijyenik ofis ortam\u0131 \u2013 ekibiniz g\u00FCne tertemiz ba\u015Flar!",
        winter: "Kar ve buz zaman\u0131nda temizlendi \u2013 g\u00FCvenli y\u00FCr\u00FCy\u00FC\u015F yollar\u0131!",
        entruempelung: "E\u015Fyalar h\u0131zla bo\u015Falt\u0131l\u0131p s\u00FCp\u00FCr\u00FCl\u00FCyor \u2013 hi\u00E7 yorulmay\u0131n!"
      },
      en: {
        teppich: "See how deep the foam works? Your rug will look fresh and vibrant again!",
        flicken: "Hand-stitched fringe and edge repair \u2013 built to last for years!",
        polster: "Cleaned right on site \u2013 stains out, freshness back in!",
        zebra: "Every slat gently cleaned \u2013 crisp light back in your room!",
        garten: "Trimmed, watered and tidy \u2013 your garden looks great immediately!",
        gebaeude: "Stairwells and hallways spotless \u2013 a great impression for every visitor!",
        buero: "Hygienic desks and surfaces \u2013 ready for a productive workday!",
        winter: "Paths cleared and gritted on time \u2013 safe all winter long!",
        entruempelung: "Fast, broom-clean clearance \u2013 sit back while we handle everything!"
      }
    };
    var lineEl361 = actor.querySelector(".cg-cl21-line");
    var ex372Mid = (V372_EXTRA_I18N[lg361] || V372_EXTRA_I18N.de)[activeScene]; var txt361 = (ex372Mid && ex372Mid.mid) ? ex372Mid.mid : (mMap361[lg361] || mMap361.de)[activeScene.split("_")[0]];
    if (lineEl361 && txt361) lineEl361.textContent = txt361;
  } catch (_) {}
}
/* v362 Realistische Arbeitsarm-Kinetik (Schulter -> Oberarm -> Unterarm-Verzoegerung) + sanfter Uebergang */
var inBlend362  = easeInOut(clamp01(elapsed / 720));
var outBlend362 = (elapsed > TALK_MS - 420) ? easeInOut(clamp01((TALK_MS - elapsed) / 420)) : 1;
var workK362    = inBlend362 * outBlend362;
var liftArc362  = Math.sin(Math.min(1, elapsed / 680) * Math.PI);

/* Feine Arbeitsarm-Choreografie mit organischem Phasenversatz pro Dienstleistung */
var armLag362 = Math.sin(tp * 3.0 - 0.65);
if (activeScene === "teppich") {
  pose.shLX = -2.8 - w1 * 2.8; pose.shLY = -1.8 + w2 * 1.8;
  pose.lArmR = -21 + w1 * 12; pose.lElbR = 8 - armLag362 * 14;
  pose.rArmR = 8 - w1 * 7;    pose.rElbR = -9 + armLag362 * 9;
} else if (activeScene === "flicken") {
  var fs362 = Math.sin(tp * 4.4), fc362 = Math.cos(tp * 4.4);
  pose.shLX = -2.2 - fs362 * 2.0; pose.shLY = -2.2 + fc362 * 1.6;
  pose.lArmR = -22 + fs362 * 8;   pose.lElbR = 12 + fc362 * 13;
  pose.rArmR = 10 - fs362 * 5;    pose.rElbR = -11 - fc362 * 8;
} else if (activeScene === "polster") {
  pose.shLX = -2.4 - w1 * 2.6; pose.shLY = -2.0 + w2 * 2.0;
  pose.lArmR = -20 + w1 * 11;  pose.lElbR = 10 + w2 * 13;
  pose.rArmR = 9 - w2 * 7;     pose.rElbR = -10 + w1 * 9;
} else if (activeScene === "zebra") {
  var zs362 = Math.sin(tp * 2.8), zc362 = Math.cos(tp * 2.8);
  pose.shLX = -1.8; pose.shLY = -3.8 - zs362 * 2.4;
  pose.lArmR = -10 + zs362 * 13; pose.lElbR = 10 + zc362 * 14;
  pose.rArmR = 7 - zs362 * 6;    pose.rElbR = -8 + zc362 * 7;
} else if (activeScene === "garten") {
  var gs362 = Math.sin(tp * 2.2), gc362 = Math.cos(tp * 2.2);
  pose.shLX = -2.2; pose.shLY = -2.6 - gs362 * 2.0;
  pose.lArmR = -18 + gs362 * 9;  pose.lElbR = 11 - gc362 * 12;
  pose.rArmR = 8 + gc362 * 6;    pose.rElbR = -9 - gs362 * 7;
} else if (activeScene === "gebaeude") {
  pose.shLX = -3.0 - w1 * 3.0; pose.shLY = -1.8 + Math.abs(w1) * 1.8;
  pose.lArmR = -19 + w1 * 13;  pose.lElbR = 8 - armLag362 * 15;
  pose.rArmR = 10 - w1 * 8;    pose.rElbR = -10 + armLag362 * 10;
} else if (activeScene === "buero") {
  var bs362 = Math.sin(tp * 4.2), bc362 = Math.cos(tp * 4.2);
  pose.shLX = -2.6 - bs362 * 2.4; pose.shLY = -2.2 + bc362 * 2.0;
  pose.lArmR = -21 + bs362 * 10;  pose.lElbR = 11 + bc362 * 14;
  pose.rArmR = 9 - bs362 * 6;     pose.rElbR = -10 - bc362 * 8;
} else if (activeScene === "winter") {
  pose.shLX = -3.4 - dirLean * 2.8; pose.shLY = -2.2;
  pose.lArmR = -22 - dirLean * 10;  pose.lElbR = -4 - w1 * 10;
  pose.rArmR = 11 - dirLean * 6;    pose.rElbR = -9 + w1 * 8;
} else if (activeScene === "entruempelung") {
  pose.shLX = -1.8; pose.shLY = -1.5;
  pose.lArmR = -26 + stS * 3.5; pose.lElbR = 12 + stC * 4;
  pose.rArmR = 20 - stS * 3.5;  pose.rElbR = -12 - stC * 4;
}

/* v372: Volle Arm- & Koerper-Choreografie fuer alle 11 neuen Aktionen */
if (activeScene === "teppich_schaum") {
  pose.torsoR = -5.2 + w1 * 3.0; pose.shLX = -2.8 - w1 * 2.6; pose.shLY = -2.2 + w2 * 1.8;
  pose.lArmR = -20 + w1 * 13; pose.lElbR = 9 - armLag362 * 12; pose.rArmR = 8 - w1 * 6; pose.rElbR = -8 + w2 * 7;
} else if (activeScene === "polster_dampf") {
  pose.torsoR = -4.6 + w2 * 2.6; pose.shLX = -2.4 - w1 * 2.5; pose.shLY = -2.2 + w2 * 2.2;
  pose.lArmR = -21 + w1 * 12; pose.lElbR = 11 + w2 * 14; pose.rArmR = 9 - w2 * 6; pose.rElbR = -9 + w1 * 8;
} else if (activeScene === "buero_sauger") {
  pose.torsoR = -5.6 + w1 * 3.4; pose.shLX = -3.0 - w1 * 3.2; pose.shLY = -1.8 + Math.abs(w1) * 1.6;
  pose.lArmR = -19 + w1 * 14; pose.lElbR = 7 - armLag362 * 13; pose.rArmR = 10 - w1 * 7; pose.rElbR = -10 + w1 * 8;
} else if (activeScene === "entruempelung_karre") {
  pose.torsoR = -6.8 - dirLean * 4.2; pose.shLX = -3.4 - dirLean * 2.6; pose.shLY = -2.2;
  pose.lArmR = -22 - dirLean * 9; pose.lElbR = -4 - w1 * 8; pose.rArmR = 11 - dirLean * 6; pose.rElbR = -9 + w1 * 7;
} else if (activeScene === "winter_streu") {
  var sw372 = Math.sin(tp * 3.4);
  pose.torsoR = -5.0 + sw372 * 4.0; pose.shLX = -2.6 - sw372 * 3.0; pose.shLY = -2.0;
  pose.lArmR = -18 + sw372 * 15; pose.lElbR = 10 + Math.cos(tp * 3.4) * 14; pose.rArmR = 9 - sw372 * 7; pose.rElbR = -10 + sw372 * 8;
} else if (activeScene === "garten_hecke") {
  var hs372 = Math.sin(tp * 2.6);
  pose.torsoR = -4.2 + hs372 * 2.8; pose.shLX = -2.4; pose.shLY = -3.0 - hs372 * 2.2;
  pose.lArmR = -16 + hs372 * 11; pose.lElbR = 12 - Math.cos(tp * 2.6) * 12; pose.rArmR = 8 + hs372 * 6; pose.rElbR = -9 - hs372 * 6;
} else if (activeScene === "gebaeude_fenster") {
  pose.torsoR = -2.4 + w2 * 2.4; pose.shLX = -1.8; pose.shLY = -4.6 - w1 * 3.4;
  pose.lArmR = -14 + w1 * 18; pose.lElbR = 12 + w2 * 16; pose.rArmR = 8 - w1 * 5; pose.rElbR = -8 + w2 * 6;
} else if (activeScene === "teppich_ausrollen") {
  var up375 = unrollPhase375(tp), b = up375.bend, u = up375.u;
  pose.bodyY  = b * 31;
  pose.lLegR  = -b * 24; pose.lKneeR = b * 48; pose.lLegY = -b * 10;
  pose.rLegR  = -b * 16; pose.rKneeR = b * 35; pose.rLegY = -b * 8;
  pose.torsoR = -b * 37 + (1 - b) * (Math.sin(tp * 2.4) * 2.2);
  pose.headR  = b * 13 + (1 - b) * (-3 + Math.sin(tp * 2.4) * 3.2);
  pose.shLX   = -b * (6 + u * 3); pose.shLY = b * 7;
  pose.lArmR  = -b * (68 + u * 10) + (1 - b) * (-14 + Math.sin(tp * 2.4) * 5);
  pose.lElbR  = -b * 24 + (1 - b) * 10;
  pose.rArmR  = b * 20 + (1 - b) * 8; pose.rElbR = -b * 16;
} else if (activeScene === "zebra_plissee") {
  pose.torsoR = -2.2 + w2 * 2.4; pose.shLX = -2.0; pose.shLY = -4.2 - w1 * 3.0;
  pose.lArmR = -12 + w1 * 16; pose.lElbR = 11 + w2 * 15; pose.rArmR = 8 - w1 * 5; pose.rElbR = -8;
} else if (activeScene === "garten_laub") {
  pose.torsoR = -5.4 + w1 * 3.2; pose.shLX = -3.0 - w1 * 2.4; pose.shLY = -2.0;
  pose.lArmR = -22 + w1 * 10; pose.lElbR = 10 + w2 * 9; pose.rArmR = 9 - w1 * 6; pose.rElbR = -9;
} else if (activeScene === "winter_schaufel") {
  pose.torsoR = -6.4 + w1 * 4.6; pose.shLX = -3.4 - w1 * 3.4; pose.shLY = -1.8 + Math.max(0, w1) * -2.8;
  pose.lArmR = -20 + w1 * 16; pose.lElbR = 8 - armLag362 * 14; pose.rArmR = 11 - w1 * 8; pose.rElbR = -10 + w1 * 9;
}
/* Sanftes Hochheben der Arbeitsarme beim Einsetzen der Arbeit */
if (activeScene !== "entruempelung" && liftArc362 > 0.01) {
  pose.shLY  = (pose.shLY  || 0) - liftArc362 * 2.2;
  pose.lArmR = (pose.lArmR || 0) - liftArc362 * 6.0;
  pose.lElbR = (pose.lElbR || 0) + liftArc362 * 5.5;
}

/* Butterweiche 720ms-Interpolation von der letzten Geh-Pose in die Arbeits-Pose */
if (inBlend362 < 0.999 && window.__cgV362WalkEndPose) {
  var wp362 = window.__cgV362WalkEndPose;
  var lerpK = function(k){
    var a = wp362[k] || 0, b = pose[k] || 0;
    pose[k] = a + (b - a) * inBlend362;
  };
  ["bodyY","breathY","chestExp","torsoR","torsoTw","headR","headX","headY","headYaw","tailR",
   "shLX","shLY","shRX","shRY","lArmR","lElbR","rArmR","rElbR",
   "lLegR","lLegY","lKneeR","rLegR","rLegY","rKneeR"].forEach(lerpK);
}

/* Sanftes Absenken in die neutrale Position vor dem Hut-Gruss */
if (outBlend362 < 0.999 && activeScene !== "entruempelung") {
  pose.lArmR = (pose.lArmR || 0) * outBlend362;
  pose.lElbR = (pose.lElbR || 0) * outBlend362;
  pose.rArmR = (pose.rArmR || 0) * outBlend362;
  pose.rElbR = (pose.rElbR || 0) * outBlend362;
  pose.shLX  = (pose.shLX  || 0) * outBlend362;
  pose.shLY  = (pose.shLY  || 0) * outBlend362;
}

setRigPose(ts, pose, curStageDx, stepAmp > 0.25);
updateToolsAndGrip(tp, pose, curStageDx);

/* Werkzeuge, Requisiten & Griff sanft ein- und ausblenden statt hartem 1-Frame-Sprung */
if (activeScene !== "entruempelung") {
  var visIn362  = easeOut(clamp01(elapsed / 480));
  var visOut362 = (elapsed > TALK_MS - 360) ? clamp01((TALK_MS - elapsed) / 360) : 1;
  var visStr362 = (visIn362 * visOut362).toFixed(3);
  var spEl362 = document.getElementById("cg21StageProps"), atEl362 = document.getElementById("cg21ActiveTools");
  if (spEl362) spEl362.setAttribute("opacity", visStr362);
  if (atEl362) atEl362.setAttribute("opacity", visStr362);
  if (rig.gripBack)  rig.gripBack.setAttribute("opacity", "1");
  if (rig.gripFront) rig.gripFront.setAttribute("opacity", "1");
}

if (elapsed >= TALK_MS) beginMoonwalk(ts);
    } else if (animMode === "capTip") {
      var cp = clamp01(elapsed / CAPTIP_MS), ce = easeInOut(cp); curStageDx = exitStartDx * (1 - ce * 0.35);
      setRigPose(ts, { bodyY: 0, breathY: -ce * 1.5, chestExp: ce * 0.02, torsoR: -ce * 5.2, headR: -ce * 8.5, tailR: -12 * ce, shRY: -ce * 4.5, lLegR: -10 * ce, lLegSk: 6 * ce, lKneeR: -ce * 18, rLegR: 8 * ce, rKneeR: -ce * 6, lArmR: 12 * ce, lElbR: -ce * 14, rArmR: -22 * ce, rElbR: -ce * 22 }, curStageDx, false);
      if (cp >= 1) { animMode = "moonwalk"; modeStart = ts; fromX = curX; exitStartDx = curStageDx; walkPhase = 0; }
    } else if (animMode === "moonwalk") {
      var mp = clamp01(elapsed / MOONWALK_MS); curX = fromX + (entryX - fromX) * easeInOut(mp); curStageDx = exitStartDx * (1 - easeInOut(mp));
      walkPhase += dt * 7.6; var cyc = walkPhase % (Math.PI * 2), lPop = cyc < Math.PI ? Math.sin(cyc) : 0, rPop = cyc >= Math.PI ? Math.sin(cyc - Math.PI) : 0, sl = Math.cos(walkPhase);
      setRigPose(ts, { bodyY: 0.8 * Math.sin(walkPhase * 2), breathY: Math.sin(walkPhase * 2) * 1.4, chestExp: 0.015, torsoR: -5.0 + sl * 2.4, headR: -7.5 - sl * 2.8, tailR: -14 + sl * 15, shLY: sl * 2.5, shRY: -4.0 - sl * 2.5, lLegR: (-12 * lPop) + (14 * (1 - lPop) * Math.max(0, -sl)), lLegY: -7.5 * lPop, lLegSk: 8.5 * lPop - 3.0 * (1 - lPop), lKneeR: -26 * lPop - 1, rLegR: (-12 * rPop) + (14 * (1 - rPop) * Math.max(0, sl)), rLegY: -7.5 * rPop, rLegSk: 8.5 * rPop - 3.0 * (1 - rPop), rKneeR: -26 * rPop - 1, lArmR: 14 + sl * 12, lElbR: -8 + sl * 16, rArmR: -20 - sl * 10, rElbR: -20 - sl * 12 }, curStageDx, true);
      var spShift = (walkPhase * 8) % 24;
      rig.ms1.setAttribute("transform", "translate(" + spShift.toFixed(1) + ",0)");
      rig.ms2.setAttribute("transform", "translate(" + ((spShift + 8) % 24).toFixed(1) + ",0)");
      rig.ms3.setAttribute("transform", "translate(" + ((spShift + 16) % 24).toFixed(1) + ",0)");
      if (mp >= 1) { finishAndSchedule(); return; }
    }

    var lt = isLightTheme();
    rig.podRim.setAttribute("stroke", (reactAmt > 0.1 || animMode === "moonwalk") ? (lt ? "#f59e0b" : "#fef08a") : (lt ? "#c8962e" : "#e8c474"));
    actor.style.transform = "translate3d(" + curX.toFixed(1) + "px,0,0)";
    rig.turn.style.transform = "scaleX(" + facingDir + ")";
    rafId = requestAnimationFrame(tick); } catch (_err372) { try { finishAndSchedule(); } catch (_) {} }
  }

  /* ================= 8) EVENTS: SPRECHBLASE, ZIEHBARER ORB, MINI-TAB & EINSTELLUNGEN ================= */
  function runPrimaryCta(){
    if (activeScene === "teppich" || activeScene === "flicken") {
      var preise = document.getElementById("preise");
      if (preise) {
        var bar = document.getElementById("cgPriceAccBar");
        if (bar && bar.getAttribute("aria-expanded") !== "true") bar.click();
        preise.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.open("https://wa.me/4917687450322", "_blank", "noopener,noreferrer");
  }

  rig.close.addEventListener("click", function(e){ e.stopPropagation(); if (animMode === "walk" || animMode === "talk") beginMoonwalk(performance.now()); });
  /* TIPP-BUTTON: Wechselt NUR durch den allgemeinen Tipp-Pool (ohne die aktuelle Animation zu wechseln!) */
  rig.tipBtn.addEventListener("click", function(e){
    e.stopPropagation();
    var tr = UI_I18N[getPageLang()] || UI_I18N.de;
    extraTipIdx = (extraTipIdx + 1) % tr.extraTips.length;
    showingExtraTip = true;
    rig.line.textContent = tr.extraTips[extraTipIdx];
    modeStart = performance.now();
    triggerReact();
  });
  rig.moonBtn.addEventListener("click", function(e){ e.stopPropagation(); if (animMode === "walk" || animMode === "talk") beginMoonwalk(performance.now()); });
  rig.ctaBtn.addEventListener("click", function(e){ e.stopPropagation(); runPrimaryCta(); });
  rig.line.addEventListener("click", function(e){ e.stopPropagation(); runPrimaryCta(); });
  rig.bubSetBtn.addEventListener("click", function(e){ e.stopPropagation(); updateAllTexts(); setBox.classList.toggle("is-open"); });
  actor.querySelector("#cgCl21RigBox").addEventListener("click", function(){
    if (animMode === "talk") {
      if (performance.now() < reactPulseUntil + 900) beginMoonwalk(performance.now());
      else triggerReact();
    }
  });

  function clampOrbPos(x, y){
    var w = orbWrap.offsetWidth || 48, h = orbWrap.offsetHeight || 48;
    var vw = window.innerWidth || 1024, vh = window.innerHeight || 768;
    return { x: Math.max(8, Math.min(vw - w - 8, x)), y: Math.max(60, Math.min(vh - h - 8, y)) };
  }
  function applyOrbPos(x, y){
    var c = clampOrbPos(x, y);
    orbWrap.style.left = c.x + "px"; orbWrap.style.top = c.y + "px";
    orbWrap.style.right = "auto"; orbWrap.style.bottom = "auto";
  }
  function restoreOrbPos(){
    try {
      var raw = localStorage.getItem(PREF_ORB_POS_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p.x === "number" && typeof p.y === "number") { applyOrbPos(p.x, p.y); return; }
      }
    } catch (_) {}
    applyOrbPos(isMobileView() ? 10 : 14, isMobileView() ? 64 : 76);
  }

  var orbBtn = orbWrap.querySelector("#cgCl21OrbBtn");
  var dragSt = { down: false, moved: false, sx: 0, sy: 0, ox: 0, oy: 0 };
  orbBtn.addEventListener("pointerdown", function(e){
    if (e.button && e.button !== 0) return;
    var rect = orbWrap.getBoundingClientRect();
    dragSt = { down: true, moved: false, sx: e.clientX, sy: e.clientY, ox: rect.left, oy: rect.top };
    try { orbBtn.setPointerCapture(e.pointerId); } catch (_) {}
  });
  orbBtn.addEventListener("pointermove", function(e){
    if (!dragSt.down) return;
    var dx = e.clientX - dragSt.sx, dy = e.clientY - dragSt.sy;
    if (!dragSt.moved && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) dragSt.moved = true;
    if (dragSt.moved) applyOrbPos(dragSt.ox + dx, dragSt.oy + dy);
  });
  function endOrbDrag(e){
    if (!dragSt.down) return;
    var wasDrag = dragSt.moved;
    dragSt.down = false; dragSt.moved = false;
    try { if (e && e.pointerId != null) orbBtn.releasePointerCapture(e.pointerId); } catch (_) {}
    if (wasDrag) {
      var r = orbWrap.getBoundingClientRect();
      try { localStorage.setItem(PREF_ORB_POS_KEY, JSON.stringify({ x: Math.round(r.left), y: Math.round(r.top) })); } catch (_) {}
    } else {
      startCorner("", true);
    }
  }
  orbBtn.addEventListener("pointerup", endOrbDrag);
  orbBtn.addEventListener("pointercancel", endOrbDrag);
orbBtn.addEventListener("lostpointercapture", endOrbDrag);

  var orbDockBtn = orbWrap.querySelector("#cgCl21OrbDockBtn");
  orbDockBtn.addEventListener("pointerdown", function(e){ e.stopPropagation(); });
  orbDockBtn.addEventListener("click", function(e){ e.stopPropagation(); setDockedNow(true); });

  var orbSetBtn = orbWrap.querySelector("#cgCl21OrbSetBtn");
  orbSetBtn.addEventListener("pointerdown", function(e){ e.stopPropagation(); });
  orbSetBtn.addEventListener("click", function(e){ e.stopPropagation(); updateAllTexts(); setBox.classList.toggle("is-open"); });

  dockTab.addEventListener("click", function(e){ e.stopPropagation(); setDockedNow(false); startCorner("", true); });
  dockTab.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setDockedNow(false); startCorner("", true); } });

  setBox.querySelector("#cgClsClose").addEventListener("click", function(){ setBox.classList.remove("is-open"); });
  setBox.querySelectorAll("[data-cint]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); var ms = Number(b.getAttribute("data-cint") || 120000); setIntervalMs(ms); updateAllTexts(); if (!isDocked() && !isDisabled() && animMode === "idle") scheduleAuto(ms); }); });
  setBox.querySelector("#cgClsMuteBtn").addEventListener("click", function(){
    try {
      if (isTemporarilyMuted()) localStorage.removeItem(PREF_MUTE_TEMP_KEY);
      else localStorage.setItem(PREF_MUTE_TEMP_KEY, String(Date.now() + 3600000));
    } catch (_) {}
    updateAllTexts();
  });
  setBox.querySelector("#cgClsSaveBtn").addEventListener("click", function(){
    var autoOn = !!setBox.querySelector("#cgClsAutoChk").checked;
    var dockOn = !!setBox.querySelector("#cgClsDockChk").checked;
    var mobOn  = !!setBox.querySelector("#cgClsMobChk").checked;
    writeBool(PREF_OFF_KEY, !autoOn);
    writeBool(PREF_MOBILE_AUTO, mobOn);
    setDockedNow(dockOn);
    if (autoOn && !dockOn && animMode === "idle") scheduleAuto(getIntervalMs());
    else if ((!autoOn || dockOn) && nextTimer) { clearTimeout(nextTimer); nextTimer = 0; }
    var sb = setBox.querySelector("#cgClsSaveBtn");
    if (sb) sb.textContent = (UI_I18N[getPageLang()] || UI_I18N.de).setSaved;
    setTimeout(function(){ setBox.classList.remove("is-open"); updateAllTexts(); }, 550);
  });
  setBox.querySelector("#cgClsCallBtn").addEventListener("click", function(){
    setBox.classList.remove("is-open");
    if (isDocked()) setDockedNow(false);
    startCorner("", true);
  });
  document.addEventListener("click", function(e){
    if (!setBox.classList.contains("is-open")) return;
    if (e.target && e.target.closest && (e.target.closest("#cgCl21Settings") || e.target.closest("#cgCl21OrbSetBtn") || e.target.closest("#cgCl21BubSetBtn"))) return;
    setBox.classList.remove("is-open");
  });

  function mount(){
    if (!document.body) return;
    document.body.appendChild(stage);
    document.body.appendChild(orbWrap);
    document.body.appendChild(dockTab);
    document.body.appendChild(setBox);
    restoreOrbPos();
  function calibrateCleanyLegClips(){
    try {
      if (!CLEANY_PNG_URL || CLEANY_PNG_URL.indexOf("data:") !== 0) return;
      var im = new Image();
      im.onload = function(){
        try {
          var cv = document.createElement("canvas");
          cv.width = 300; cv.height = 400;
          var cx = cv.getContext("2d", { willReadFrequently: true });
          if (!cx) return;
          cx.drawImage(im, 0, 0, 300, 400);
          var imgd = cx.getImageData(0, 0, 300, 400).data;
          var alphaAt = function(x, y){
            if (x < 0 || x >= 300 || y < 0 || y >= 400) return 0;
            return imgd[(y * 300 + x) * 4 + 3];
          };
          var ys = [262, 272, 282, 292, 302, 312, 320, 328, 338, 350, 362, 374, 386, 398];
          var gaps = [];
          var firstKnownX = null;
          for (var i = 0; i < ys.length; i++) {
            var y = ys[i];
            var bestStart = -1, bestLen = 0, curStart = -1, curLen = 0;
            for (var x = 122; x <= 184; x++) {
              if (alphaAt(x, y) < 42) {
                if (curStart < 0) { curStart = x; curLen = 1; } else curLen++;
                if (curLen > bestLen) { bestLen = curLen; bestStart = curStart; }
              } else { curStart = -1; curLen = 0; }
            }
            if (bestLen >= 2) {
              var mx = Math.round(bestStart + bestLen * 0.5);
              if (firstKnownX === null) firstKnownX = mx;
              gaps.push({ y: y, x: mx });
            } else {
              gaps.push({ y: y, x: null });
            }
          }
          if (firstKnownX === null) return;
          /* Luecken oberhalb/unterhalb sauber interpolieren */
          var lastX = firstKnownX;
          for (var k = 0; k < gaps.length; k++) {
            if (gaps[k].x === null) gaps[k].x = lastX;
            else lastX = gaps[k].x;
          }
          /* Knie-Mittelpunkte der echten Beine bei y = 320 messen */
          var gap320 = gaps.filter(function(g){ return g.y === 320; })[0].x;
          var findCenterX = function(yRow, xFrom, xTo){
            var sum = 0, cnt = 0;
            for (var xx = xFrom; xx <= xTo; xx++) { if (alphaAt(xx, yRow) > 100) { sum += xx; cnt++; } }
            return cnt > 4 ? Math.round(sum / cnt) : Math.round((xFrom + xTo) / 2);
          };
          window.__cgV360CleanyPiv = {
            lx:  findCenterX(268, 70, gap320 - 1),
            rx:  findCenterX(268, gap320 + 1, 212),
            lkx: findCenterX(320, 70, gap320 - 1),
            rkx: findCenterX(320, gap320 + 1, 212)
          };

          var thighGaps = gaps.filter(function(g){ return g.y <= 328; });
          var shinGaps  = gaps.filter(function(g){ return g.y >= 312; });

          var pLT = ["54,246", (thighGaps[0].x + ",246")]
            .concat(thighGaps.map(function(g){ return g.x + "," + g.y; }))
            .concat(["54,328"]).join(" ");

          var pLS = ["54,312"]
            .concat(shinGaps.map(function(g){ return g.x + "," + g.y; }))
            .concat(["54,400"]).join(" ");

          var pRT = [(thighGaps[0].x + 1) + ",246", "210,246", "210,328"]
            .concat(thighGaps.slice().reverse().map(function(g){ return (g.x + 1) + "," + g.y; })).join(" ");

          var pRS = [(shinGaps[0].x + 1) + ",312", "206,312", "206,326", "242,326", "242,400"]
            .concat(shinGaps.slice().reverse().map(function(g){ return (g.x + 1) + "," + g.y; })).join(" ");

          var eLT = document.getElementById("cg21PolyLThigh");
          var eLS = document.getElementById("cg21PolyLShin");
          var eRT = document.getElementById("cg21PolyRThigh");
          var eRS = document.getElementById("cg21PolyRShin");
          if (eLT) eLT.setAttribute("points", pLT);
          if (eLS) eLS.setAttribute("points", pLS);
          if (eRT) eRT.setAttribute("points", pRT);
          if (eRS) eRS.setAttribute("points", pRS);
        } catch (_) {}
      };
      im.src = CLEANY_PNG_URL;
    } catch (_) {}
  }
  calibrateCleanyLegClips();
    syncThemeSvg();
    updateAllTexts();
    syncDockAndOrb();

    window.addEventListener("resize", function(){
      if (orbWrap.style.top && orbWrap.style.top !== "auto") {
        var r = orbWrap.getBoundingClientRect();
        applyOrbPos(r.left, r.top);
      }
    }, { passive: true });

    try {
      var rootObs = new MutationObserver(function(){ syncThemeSvg(); updateAllTexts(); });
      rootObs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });
    } catch (_) {}

    setInterval(syncDockAndOrb, 1800);
    if (!isDocked() && !isDisabled()) scheduleAuto(12000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();

;/* === MODULE: cleango-suite-bundle.js === */
/* Clean&Go Berlin - JS Bundle: cleango-suite-bundle.js (v363) | 20 Module */

/* === MODULE: cleango-v315-stability.js === */
/* Clean&Go Berlin - v320 Zero-Flicker Album, Instant Hero Smart-Poster & Offline+Online Downloader */
(function(){
  "use strict";
  if (window.__cgV315Fixes) return;
  window.__cgV315Fixes = true;

  var isFileProto = (window.location && window.location.protocol === "file:");
  var offlineBundlePromise = null;
  var albumObserver = null;
  var observedGrid = null;
  var organizeTimer = 0;

  var HERO_POSTER_MAP = {
    "teppichreinigung_hero.mp4":   { poster: "./assets/posters/teppichreinigung_poster.webp?v=320",   dur: "0:58" },
    "polsterreinigung_hero.mp4":   { poster: "./assets/posters/polsterreinigung_poster.webp?v=430",   dur: "1:00" },
    "weitere_leistungen_hero.mp4": { poster: "./assets/posters/weitere_leistungen_poster.webp?v=430", dur: "0:59" }
  };

  function getLang(){
    var l = String((window.CG_I18N_V190 && window.CG_I18N_V190.getLang ? window.CG_I18N_V190.getLang() : document.documentElement.getAttribute("lang")) || "de").toLowerCase().slice(0, 2);
    return (l === "tr" || l === "en") ? l : "de";
  }

  function toastSaved(){
    var l = getLang();
    var msg = l === "tr" ? "\u2B07\uFE0F Foto\u011Fraf indirildi"
            : l === "en" ? "\u2B07\uFE0F Photo downloaded"
            : "\u2B07\uFE0F Bild heruntergeladen";
    if (typeof window.showToast === "function") {
      try { window.showToast(msg); return; } catch (_) {}
    }
    var old = document.getElementById("cgV315Toast");
    if (old) old.remove();
    var el = document.createElement("div");
    el.id = "cgV315Toast";
    el.textContent = msg;
    el.style.cssText = "position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147483647;padding:9px 16px;border-radius:999px;background:#0f172a;color:#f8fafc;border:1.5px solid rgba(232,196,116,0.65);box-shadow:0 12px 30px rgba(0,0,0,0.45);font-size:12.5px;font-weight:800;max-width:92vw;text-align:center;";
    document.body.appendChild(el);
    setTimeout(function(){ if (el && el.parentNode) el.parentNode.removeChild(el); }, 2400);
  }

  /* ================= 1) DESKTOP SCROLL-STABILISATOR ================= */
  var scrollIdleTimer = 0;
  function onScrollStabilize(){
    if (!window.__cgV315Scrolling) {
      window.__cgV315Scrolling = true;
      document.documentElement.classList.add("cg-v315-scrolling");
    }
    if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(function(){
      window.__cgV315Scrolling = false;
      document.documentElement.classList.remove("cg-v315-scrolling");
      scrollIdleTimer = 0;
    }, 180);
  }
  window.addEventListener("scroll", onScrollStabilize, { passive: true });

  /* ================= 2) HERO 1. VIDEO SMART-VORSCHAU SOFORT BEIM ERSTEN BESUCH ================= */
  function lookupHeroPoster(rawSrc){
    var clean = String(rawSrc || "").trim().split("#")[0].split("?")[0];
    var file  = clean.split("/").pop().toLowerCase();
    if (file && HERO_POSTER_MAP[file]) return HERO_POSTER_MAP[file];
    try {
      var raw = localStorage.getItem("cg_v288_smart_poster_cache_v1");
      if (raw) {
        var c = JSON.parse(raw);
        if (c && c[clean] && c[clean].poster) return { poster: c[clean].poster, dur: "" };
      }
    } catch (_) {}
    if (!file) return HERO_POSTER_MAP["teppichreinigung_hero.mp4"];
    return null;
  }

  function applyInstantHeroSmartPoster(){
    var hv = document.getElementById("hvVideo");
    if (!hv) return;
    if ((window.innerWidth || 1024) > 768 && !hv.style.transform) hv.style.transform = "translate3d(0,0,0)";

    /* Nur solange das Video noch nicht gestartet wurde und am Anfang steht -> NIEMALS laufendes Video stoeren! */
    if (!hv.paused || hv.currentTime > 0.1) return;

    var curSrc = hv.getAttribute("src") || hv.currentSrc || "";
    var activeChip = document.querySelector("#hvPlaylistRow .hv-pl-chip.is-active, #hvPlaylistRow .hv-pl-chip");
    var chipSrc = activeChip ? (activeChip.getAttribute("data-hvsrc") || "") : "";
    var srcKey = curSrc || chipSrc || "./assets/teppichreinigung_hero.mp4";
    var hit = lookupHeroPoster(srcKey);
    if (!hit || !hit.poster) return;

    var curPoster = hv.getAttribute("poster") || "";
    if (!curPoster || /og-preview\.jpg/i.test(curPoster) || curPoster.split("?")[0] !== hit.poster.split("?")[0]) {
      hv.setAttribute("poster", hit.poster);
    }

    var emptyEl = document.getElementById("hvEmptyState");
    if (emptyEl && (curSrc || chipSrc)) {
      emptyEl.style.display = "none";
      emptyEl.classList.remove("is-show", "is-visible");
    }

    var badgeEl = document.getElementById("hvPosterBadge");
    if (badgeEl) {
      badgeEl.classList.add("is-show", "is-visible");
      badgeEl.style.opacity = "1";
      badgeEl.style.visibility = "visible";
    }

    var durEl = document.getElementById("hvDurTime");
    if (durEl && hit.dur && (durEl.textContent === "0:00" || !durEl.textContent.trim())) {
      durEl.textContent = hit.dur;
    }
  }

  function bindHeroPosterWatcher(){
    var hv = document.getElementById("hvVideo");
    if (!hv || hv.__cgV320PosterWatched) return;
    hv.__cgV320PosterWatched = true;

    hv.addEventListener("play", function(){
      var badgeEl = document.getElementById("hvPosterBadge");
      if (badgeEl) { badgeEl.style.opacity = ""; badgeEl.style.visibility = ""; }
    });
    hv.addEventListener("ended", function(){
      setTimeout(applyInstantHeroSmartPoster, 60);
    });
    hv.addEventListener("loadedmetadata", function(){
      if (hv.paused && hv.currentTime < 0.1) applyInstantHeroSmartPoster();
    });

    if (typeof MutationObserver !== "undefined") {
      var hvMo = new MutationObserver(function(){
        if (hv.paused && hv.currentTime < 0.1) applyInstantHeroSmartPoster();
      });
      hvMo.observe(hv, { attributes: true, attributeFilter: ["src", "poster"] });
    }
  }

  /* ================= 3) FLACKERFREIE FOTOALBUM-SORTIERUNG (01, 02, 03...) & FARB-GRUPPEN NUR BEI "ALLE" ================= */
  var CAT_CFG = {
    firma:       { order: 1, cls: "is-firma",       de: "Firma",       tr: "Firma",       en: "Company" },
    firmenwagen: { order: 2, cls: "is-firmenwagen", de: "Firmenwagen", tr: "Ara\u00E7lar", en: "Company Vans" },
    maschinen:   { order: 3, cls: "is-maschinen",   de: "Maschinen",   tr: "Makineler",   en: "Machines" },
    flyer:       { order: 4, cls: "is-flyer",       de: "Flyer",       tr: "Bro\u015F\u00FCrler", en: "Flyers" }
  };

  function getCardTitleText(card){
    var hd = card.querySelector("h3, h4, .fp-title, .card-title, .photo-title, .album-title, header, .card-head");
    if (hd) return String(hd.textContent || "").replace(/\s+/g, " ").trim();
    return String(card.textContent || "").split(/\r?\n/)[0].replace(/\s+/g, " ").trim();
  }

  function getCardFileBase(card){
    var img = card.querySelector("img[src]");
    if (!img) return "";
    return (img.getAttribute("src") || "").split("?")[0].split("#")[0].split("/").pop().toLowerCase();
  }

  function detectCardCategory(card){
    var dc = String(card.getAttribute("data-cat") || card.getAttribute("data-category") || card.getAttribute("data-group") || "").toLowerCase().trim();
    if (dc) {
      if (/wagen|van|fleet|fahrzeug|flotte/.test(dc)) return "firmenwagen";
      if (/maschin|machine/.test(dc)) return "maschinen";
      if (/flyer|plakat/.test(dc)) return "flyer";
      if (/firma|company|halle/.test(dc)) return "firma";
    }
    var fb = getCardFileBase(card);
    if (/^firmenwagen|wagen/.test(fb)) return "firmenwagen";
    if (/^maschinen|^maschine|teppichwaschmaschine/.test(fb)) return "maschinen";
    if (/^flyer/.test(fb)) return "flyer";
    if (/^firma/.test(fb)) return "firma";

    var title = getCardTitleText(card).toLowerCase();
    if (/(firmenwagen|ara\u00E7|company\s*van)/.test(title)) return "firmenwagen";
    if (/(maschinen|maschine|makine|machine)/.test(title)) return "maschinen";
    if (/(flyer|bro\u015F\u00FCr)/.test(title)) return "flyer";
    return "firma";
  }

  function detectCardNumber(card){
    var title = getCardTitleText(card);
    var m = title.match(/\b(?:Firma|Firmenwagen|Maschinen|Maschine|Flyer|Company(?:\s*Van)?|Ara\u00E7|Makine)\s*0?(\d{1,2})\b/i);
    if (m) return parseInt(m[1], 10);
    var fb = getCardFileBase(card);
    if (/teppichwaschmaschine_waschhalle/.test(fb)) return 1;
    m = fb.match(/(?:^|[_-])0?(\d{1,2})(?:[_.-]|$)/);
    if (m) return parseInt(m[1], 10);
    return 999;
  }

  function isCardVisible(card){
    if (!card || card.hidden || card.classList.contains("cg-v313-season-hidden")) return false;
    if (card.style && card.style.display === "none") return false;
    try {
      var cs = window.getComputedStyle(card);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
    } catch (_) {}
    return true;
  }

  function isAllTabActive(grid){
    var section = grid.closest("section, .fp-wrap, .cg-fp-wrap, .album-wrap") || grid.parentElement;
    if (!section) return false;
    var activeBtn = section.querySelector("button.is-active, button.active, button[aria-pressed='true'], button[aria-selected='true']");
    if (!activeBtn) return true;
    var dc = String(activeBtn.getAttribute("data-cat") || activeBtn.getAttribute("data-subcat") || activeBtn.getAttribute("data-filter") || "").toLowerCase().trim();
    if (dc) return (dc === "all" || dc === "alle");
    var txt = String(activeBtn.textContent || "").trim();
    return /^(?:[\u2022\u25CF]|\s)*(?:Alle|All|T\u00FCm\u00FC)\b/i.test(txt);
  }

  function updateCardFotoBadge(card, idx1){
    var l = getLang();
    var prefix = (l === "en") ? "Photo " : "Foto ";
    var next = prefix + idx1;
    var badge = card.__cgBadgeEl;
    if (!badge || !card.contains(badge)) {
      var cands = card.querySelectorAll("span, small, em, div, strong");
      for (var i = 0; i < cands.length; i++) {
        var el = cands[i];
        if (el.children && el.children.length > 0) continue;
        if (/^(?:Foto|Photo|Foto\u011Fraf)\s+\d{1,3}$/i.test(String(el.textContent || "").trim())) {
          badge = el; card.__cgBadgeEl = el; break;
        }
      }
    }
    if (badge && badge.textContent !== next) badge.textContent = next;
  }

  function findAlbumGrid(){
    var imgs = document.querySelectorAll("img[src*='firmenfotos' i]");
    if (!imgs.length) return null;
    var map = [];
    function getBucket(grid){
      for (var j = 0; j < map.length; j++) if (map[j].grid === grid) return map[j];
      var nb = { grid: grid, cards: [] }; map.push(nb); return nb;
    }
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.closest("#cgFpLightbox, #cgPoLightbox, #cgZbLightbox, .lightbox, .modal")) continue;
      var el = img.parentElement, card = null;
      while (el && el !== document.body) {
        if (el.querySelector("a, button") && el.parentElement) {
          if (el.parentElement.querySelectorAll("img[src*='firmenfotos' i]").length >= 2) { card = el; break; }
        }
        el = el.parentElement;
      }
      if (card && card.parentElement) {
        var b = getBucket(card.parentElement);
        if (b.cards.indexOf(card) === -1) b.cards.push(card);
      }
    }
    var best = null;
    for (var k = 0; k < map.length; k++) {
      if (!best || map[k].cards.length > best.cards.length) best = map[k];
    }
    return best;
  }

  function bindGridObserver(grid){
    if (!grid || observedGrid === grid || typeof MutationObserver === "undefined") return;
    if (albumObserver) { try { albumObserver.disconnect(); } catch (_) {} }
    observedGrid = grid;
    albumObserver = new MutationObserver(function(){ scheduleOrganize(25); });
    albumObserver.observe(grid, { childList: true });
  }

  function organizeFotoalbumNow(){
    var found = findAlbumGrid();
    if (!found || !found.grid || found.cards.length < 2) return;
    var grid = found.grid;
    bindGridObserver(grid);

    var cards = found.cards.slice();
    var metaList = cards.map(function(c){
      var cat = detectCardCategory(c);
      var num = detectCardNumber(c);
      var vis = isCardVisible(c);
      return { card: c, cat: cat, catOrder: (CAT_CFG[cat] ? CAT_CFG[cat].order : 9), num: num, vis: vis };
    });

    metaList.sort(function(a, b){
      if (a.catOrder !== b.catOrder) return a.catOrder - b.catOrder;
      if (a.num !== b.num) return a.num - b.num;
      return getCardTitleText(a.card).localeCompare(getCardTitleText(b.card), "de");
    });

    var visCounts = { firma: 0, firmenwagen: 0, maschinen: 0, flyer: 0 };
    var activeCats = 0;
    for (var vi = 0; vi < metaList.length; vi++) {
      if (metaList[vi].vis) {
        if (!visCounts[metaList[vi].cat]) activeCats++;
        visCounts[metaList[vi].cat] = (visCounts[metaList[vi].cat] || 0) + 1;
      }
    }

    /* Gruppen-Ueberschriften STRIKT NUR wenn der Tab "Alle" aktiv ist UND >= 2 Kategorien sichtbar sind! */
    var showGroupHeaders = isAllTabActive(grid) && (activeCats >= 2);
    var lang = getLang();
    var fotoUnit = lang === "tr" ? "Foto\u011Fraf" : (lang === "en" ? "Photos" : "Fotos");

    var existingHds = {};
    var oldHdNodes = grid.querySelectorAll(":scope > .cg-v318-group-hd");
    for (var hi = 0; hi < oldHdNodes.length; hi++) {
      var gk = oldHdNodes[hi].getAttribute("data-cg-group");
      if (gk) existingHds[gk] = oldHdNodes[hi];
    }

    var desiredNodes = [];
    var lastCat = "";
    var visSeq = 0;

    for (var i = 0; i < metaList.length; i++) {
      var item = metaList[i];
      if (showGroupHeaders && item.vis && item.cat !== lastCat) {
        lastCat = item.cat;
        var cfg = CAT_CFG[item.cat] || CAT_CFG.firma;
        var labelTxt = cfg[lang] || cfg.de;
        var countTxt = visCounts[item.cat] + " " + fotoUnit;
        var hd = existingHds[item.cat];
        if (!hd) {
          hd = document.createElement("div");
          hd.className = "cg-v318-group-hd " + cfg.cls;
          hd.setAttribute("data-cg-group", item.cat);
          hd.innerHTML =
            "<span class=\"cg-v318-group-left\"><span class=\"cg-v318-group-dot\" aria-hidden=\"true\"></span><span class=\"cg-v318-grp-lbl\"></span></span>" +
            "<span class=\"cg-v318-group-cnt\"></span>";
        }
        var lblEl = hd.querySelector(".cg-v318-grp-lbl");
        var cntEl = hd.querySelector(".cg-v318-group-cnt");
        if (lblEl && lblEl.textContent !== labelTxt) lblEl.textContent = labelTxt;
        if (cntEl && cntEl.textContent !== countTxt) cntEl.textContent = countTxt;
        desiredNodes.push(hd);
      }
      if (item.vis) {
        visSeq++;
        updateCardFotoBadge(item.card, visSeq);
      }
      desiredNodes.push(item.card);
    }

    var curChildren = grid.children;
    var alreadyIdentical = (curChildren.length === desiredNodes.length);
    if (alreadyIdentical) {
      for (var ci = 0; ci < curChildren.length; ci++) {
        if (curChildren[ci] !== desiredNodes[ci]) { alreadyIdentical = false; break; }
      }
    }
    if (alreadyIdentical) return;

    if (albumObserver) albumObserver.disconnect();
    try {
      for (var ri = 0; ri < oldHdNodes.length; ri++) {
        if (desiredNodes.indexOf(oldHdNodes[ri]) === -1) oldHdNodes[ri].remove();
      }
      var frag = document.createDocumentFragment();
      for (var di = 0; di < desiredNodes.length; di++) frag.appendChild(desiredNodes[di]);
      grid.appendChild(frag);
    } finally {
      if (albumObserver && observedGrid) albumObserver.observe(observedGrid, { childList: true });
    }
  }

  function scheduleOrganize(delayMs){
    if (organizeTimer) clearTimeout(organizeTimer);
    organizeTimer = setTimeout(function(){
      organizeTimer = 0;
      organizeFotoalbumNow();
    }, delayMs || 25);
  }

  /* ================= 4) OFFLINE (file://) + ONLINE (https://) 1-KLICK-DOWNLOAD ================= */
  function loadOfflineBundle(){
    if (!isFileProto) return Promise.resolve(null);
    if (window.__cgOfflinePhotos) return Promise.resolve(window.__cgOfflinePhotos);
    if (offlineBundlePromise) return offlineBundlePromise;
    offlineBundlePromise = new Promise(function(resolve){
      var s = document.createElement("script");
      s.src = "./core/cleango-v318-offline-bundle.js?v=320";
      s.async = true;
      s.onload  = function(){ resolve(window.__cgOfflinePhotos || null); };
      s.onerror = function(){ resolve(null); };
      document.head.appendChild(s);
    });
    return offlineBundlePromise;
  }

  function base64ToBlob(b64, filename){
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var mime = /\.png$/i.test(filename) ? "image/png" : (/\.jpe?g$/i.test(filename) ? "image/jpeg" : "image/webp");
    return new Blob([bytes], { type: mime });
  }

  function triggerBlobDownload(blob, filename){
    var objUrl = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = objUrl;
    a.download = filename;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(function(){
      if (a.parentNode) a.parentNode.removeChild(a);
      try { URL.revokeObjectURL(objUrl); } catch (_) {}
    }, 1800);
  }

  function isSaveTrigger(el){
    if (!el || el.nodeType !== 1) return false;
    if (el.closest("#cgCleanyEditorModal, #cgCleanyTestModal, #cgSupervisorModal, #cgWpPngModal, form")) return false;
    var txt = String(el.textContent || "").replace(/\s+/g, " ").trim();
    var aria = String(el.getAttribute("aria-label") || el.getAttribute("title") || "").trim();
    var looksLikeSaveText = /^(?:[\u2193\u2B07\uFE0F\uD83D\uDCBE\uD83D\uDCE5\u2913]|\s)*(?:speichern|herunterladen|download|save|indir|kaydet)(?:\s*)$/i.test(txt) ||
                            /(?:foto|bild|flyer|image).*(?:speichern|download|save|indir)|(?:speichern|download|save|indir).*(?:foto|bild|flyer|image)/i.test(aria);
    var hasDlAttr = el.hasAttribute("download") || el.hasAttribute("data-download") || el.hasAttribute("data-download-src") ||
                    el.matches(".fp-save, .fp-dl, .cg-fp-save, .cg-fp-dl, .album-save, [data-action='download'], [data-action='save']");
    if (!looksLikeSaveText && !hasDlAttr) return false;
    var href = el.getAttribute("href") || el.getAttribute("data-download-src") || el.getAttribute("data-src") || "";
    if (/\.(webp|png|jpe?g|gif|avif)(\?|$)/i.test(href)) return true;
    var card = el.closest("article, figure, li, .photo-card, .album-card, .cg-fp-card, .gallery-item, .card, .lightbox, #cgFpLightbox, #cgPoLightbox, #cgZbLightbox, [data-cat]");
    return !!(card && card.querySelector("img[src]"));
  }

  function resolvePhotoInfo(btn){
    var url = btn.getAttribute("data-download-src") || btn.getAttribute("data-src") || "";
    var href = btn.getAttribute("href") || "";
    if (!url && /\.(webp|png|jpe?g|gif|avif)(\?|$)/i.test(href)) url = href;
    var card = btn.closest("article, figure, li, .photo-card, .album-card, .cg-fp-card, .gallery-item, .card, #cgFpLightbox, #cgPoLightbox, #cgZbLightbox, [data-cat]");
    var imgEl = card ? card.querySelector("img[src]") : null;
    if (!url && imgEl) url = imgEl.getAttribute("data-full") || imgEl.getAttribute("src") || imgEl.currentSrc || "";
    if (!url) return null;

    var cleanPath = url.split("?")[0].split("#")[0];
    var fileKey   = cleanPath.split("/").pop().toLowerCase();
    var extMatch  = cleanPath.match(/\.(webp|png|jpe?g|gif|avif)$/i);
    var ext       = extMatch ? extMatch[0].toLowerCase() : ".webp";
    var dlName    = String(btn.getAttribute("download") || btn.getAttribute("data-filename") || "").split("?")[0].split("#")[0].split("/").pop();

    if (!dlName || dlName === "true" || dlName === "download") {
      var titleEl = card ? card.querySelector("h3, h4, strong, .title, .fp-title, .card-title") : null;
      var rawBase = (titleEl && titleEl.textContent) || (imgEl && imgEl.alt) || fileKey.replace(/\.[^.]+$/, "") || "CleanGo-Foto";
      rawBase = String(rawBase)
        .replace(/^(?:Foto|Photo)\s+\d+\s*/i, "")
        .replace(/\u00E4/gi, "ae").replace(/\u00F6/gi, "oe").replace(/\u00FC/gi, "ue").replace(/\u00DF/g, "ss")
        .replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 64);
      if (!/^cleango/i.test(rawBase)) rawBase = "CleanGo-Berlin-" + rawBase;
      dlName = rawBase + ext;
    } else if (!/\.(webp|png|jpe?g|gif|avif)$/i.test(dlName)) {
      dlName += ext;
    }
    return { url: url, fileKey: fileKey, imgEl: imgEl, filename: dlName };
  }

  function tryCanvasFallback(imgEl, filename){
    return new Promise(function(resolve){
      if (!imgEl || !imgEl.complete || !imgEl.naturalWidth) { resolve(false); return; }
      try {
        var cv = document.createElement("canvas");
        cv.width = imgEl.naturalWidth; cv.height = imgEl.naturalHeight;
        cv.getContext("2d").drawImage(imgEl, 0, 0);
        var mime = /\.png$/i.test(filename) ? "image/png" : (/\.jpe?g$/i.test(filename) ? "image/jpeg" : "image/webp");
        if (typeof cv.toBlob === "function") {
          cv.toBlob(function(blob){
            if (blob) { triggerBlobDownload(blob, filename); resolve(true); } else resolve(false);
          }, mime, 0.94);
        } else resolve(false);
      } catch (_) { resolve(false); }
    });
  }

  async function downloadPhotoNow(btn){
    var info = resolvePhotoInfo(btn);
    if (!info) return;
    btn.classList.add("cg-v315-dl-busy");
    try {
      if (isFileProto) {
        var bundle = window.__cgOfflinePhotos || await loadOfflineBundle();
        if (bundle && bundle[info.fileKey]) {
          triggerBlobDownload(base64ToBlob(bundle[info.fileKey], info.filename), info.filename);
          toastSaved();
          return;
        }
      }
      try {
        var resp = await fetch(info.url, { cache: "no-store" });
        if (resp && resp.ok) {
          var blob = await resp.blob();
          if (blob && blob.size > 0) {
            triggerBlobDownload(blob, info.filename);
            toastSaved();
            return;
          }
        }
      } catch (_) {}
      if (await tryCanvasFallback(info.imgEl, info.filename)) { toastSaved(); return; }
      var a = document.createElement("a");
      a.href = info.url; a.download = info.filename; a.rel = "noopener"; a.style.display = "none";
      document.body.appendChild(a); a.click();
      setTimeout(function(){ if (a.parentNode) a.parentNode.removeChild(a); }, 800);
    } finally {
      setTimeout(function(){ btn.classList.remove("cg-v315-dl-busy"); }, 300);
    }
  }

  document.addEventListener("click", function(e){
    var target = e.target && e.target.closest ? e.target.closest("a, button") : null;
    if (!target) return;
    if (isSaveTrigger(target)) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      downloadPhotoNow(target);
      return;
    }
    var txt = String(target.textContent || "").trim();
    if (/^(?:[\u2022\u25CF]|\s)*(?:Alle|Firma|Firmenwagen|Maschinen|Flyer|All|Company|Machines|Flyers|T\u00FCm\u00FC|Ara\u00E7lar|Makineler|Firmenfotos)\b/i.test(txt)) {
      scheduleOrganize(25);
      scheduleOrganize(140);
    }
    if (target.closest && target.closest("#hvPlaylistRow")) {
      setTimeout(applyInstantHeroSmartPoster, 60);
      setTimeout(applyInstantHeroSmartPoster, 240);
    }
  }, true);

  function cleanSaveLinkTargets(){
    var links = document.querySelectorAll("a[download], a.fp-save, a.cg-fp-save");
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute("target") === "_blank") links[i].removeAttribute("target");
    }
  }

  function boot(){
    cleanSaveLinkTargets();
    bindHeroPosterWatcher();
    applyInstantHeroSmartPoster();
    organizeFotoalbumNow();

    setTimeout(function(){ applyInstantHeroSmartPoster(); organizeFotoalbumNow(); }, 250);
    setTimeout(function(){ applyInstantHeroSmartPoster(); organizeFotoalbumNow(); }, 900);
    setTimeout(applyInstantHeroSmartPoster, 2000);

    if (isFileProto) setTimeout(loadOfflineBundle, 900);

    if (typeof MutationObserver !== "undefined") {
      var htmlMo = new MutationObserver(function(muts){
        for (var i = 0; i < muts.length; i++) {
          if (muts[i].attributeName === "lang") {
            scheduleOrganize(40);
          } else if (muts[i].attributeName === "class") {
            if (!document.documentElement.classList.contains("cg-splash-active")) {
              setTimeout(applyInstantHeroSmartPoster, 80);
            }
          }
        }
      });
      htmlMo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "class"] });
    }
  }

  window.addEventListener("load", function(){ applyInstantHeroSmartPoster(); organizeFotoalbumNow(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
;

/* === MODULE: cleango-v326-firebase-appts.js === */
/* Clean&Go Berlin - v328 Geschuetzte Mitarbeiter-Datenbank (Geraet merken + Auto-Refresh, DSGVO-konform) */
(function(){
  "use strict";
  if (window.CG_STAFF_DB && window.CG_STAFF_DB.__v328) return;

  var COLL = "cg_staff_appointments";
  var SESSION_AUTH_KEY = "cg_v326_fb_staff_auth";
  var LOCAL_AUTH_KEY   = "cg_v328_staff_auth_persist";
  var EMAIL_HINT_KEY   = "cg_v328_staff_email_hint";
  var restAuth = null;
  var authListeners = [];

  function notifyAuthChange(){
    var st = getAuthStatus();
    for (var i = 0; i < authListeners.length; i++) {
      try { authListeners[i](st); } catch (_) {}
    }
  }

  function loadStoredRestAuth(){
    try {
      var rawL = localStorage.getItem(LOCAL_AUTH_KEY);
      if (rawL) {
        var pl = JSON.parse(rawL);
        if (pl && (pl.refreshToken || (pl.idToken && pl.expiresAt > Date.now() + 30000))) {
          pl.remember = true;
          return pl;
        }
      }
    } catch (_) {}
    try {
      var rawS = sessionStorage.getItem(SESSION_AUTH_KEY);
      if (rawS) {
        var ps = JSON.parse(rawS);
        if (ps && (ps.refreshToken || (ps.idToken && ps.expiresAt > Date.now() + 30000))) {
          ps.remember = false;
          return ps;
        }
      }
    } catch (_) {}
    return null;
  }

  function persistRestAuth(obj){
    restAuth = obj;
    try { localStorage.removeItem(LOCAL_AUTH_KEY); } catch (_) {}
    try { sessionStorage.removeItem(SESSION_AUTH_KEY); } catch (_) {}
    if (!obj) return;
    try {
      if (obj.remember) {
        localStorage.setItem(LOCAL_AUTH_KEY, JSON.stringify(obj));
        if (obj.email) localStorage.setItem(EMAIL_HINT_KEY, obj.email);
      } else {
        sessionStorage.setItem(SESSION_AUTH_KEY, JSON.stringify(obj));
      }
    } catch (_) {}
  }

  restAuth = loadStoredRestAuth();
  window.__cgV336AdoptStaffAuth = function(raw){
    if (!raw || (!raw.idToken && !raw.refreshToken)) return getAuthStatus();
    var expMs = raw.expiresAt || (Date.now() + Math.max(300, Number(raw.expiresIn || 3500)) * 1000);
    persistRestAuth({
      email: String(raw.email || getRememberedEmail() || "Mitarbeiter"),
      uid: String(raw.uid || raw.localId || ""),
      idToken: String(raw.idToken || ""),
      refreshToken: String(raw.refreshToken || ""),
      expiresAt: expMs,
      remember: raw.remember !== false
    });
    notifyAuthChange();
    return getAuthStatus();
  };

  function readDbConfig(){
    try {
      if (window.firebase && window.firebase.apps && window.firebase.apps.length && window.firebase.apps[0].options) {
        var opts = window.firebase.apps[0].options;
        if (opts && opts.projectId && opts.apiKey) return opts;
      }
    } catch (_) {}
    var cands = [
      window.CG_FIREBASE_CONFIG,
      window.cgFirebaseConfig,
      window.firebaseConfig,
      window.__CG_FIREBASE_CONFIG__,
      window.FIREBASE_CONFIG
    ];
    for (var i = 0; i < cands.length; i++) {
      var c = cands[i];
      if (c && typeof c === "object" && c.projectId && c.apiKey) return c;
    }
    return null;
  }

  function hasCompatSdk(){
    try {
      return !!(window.firebase && typeof window.firebase.firestore === "function" && typeof window.firebase.auth === "function" && window.firebase.apps && window.firebase.apps.length > 0);
    } catch (_) { return false; }
  }

  function getCompatUser(){
    try {
      if (hasCompatSdk()) return window.firebase.auth().currentUser || null;
    } catch (_) {}
    return null;
  }

  /* Compat-SDK Auth-Status beobachten (fuer automatische Wiederherstellung nach Neustart) */
  function bindSdkWatcher(){
    if (!hasCompatSdk() || window.__cgV328SdkAuthBound) return;
    window.__cgV328SdkAuthBound = true;
    try {
      window.firebase.auth().onAuthStateChanged(function(){ notifyAuthChange(); });
    } catch (_) {}
  }
  setTimeout(bindSdkWatcher, 200);
  setTimeout(bindSdkWatcher, 1200);

  function getRememberedEmail(){
    try { return String(localStorage.getItem(EMAIL_HINT_KEY) || ""); } catch (_) { return ""; }
  }

  function getAuthStatus(){
    var cfg = readDbConfig();
    var u = getCompatUser();
    if (u) {
      return { configured: true, signedIn: true, mode: "sdk", email: u.email || "Mitarbeiter", uid: u.uid || "", remembered: true };
    }
    if (restAuth && (restAuth.refreshToken || (restAuth.idToken && restAuth.expiresAt > Date.now() + 30000))) {
      return { configured: !!cfg, signedIn: true, mode: "rest", email: restAuth.email || "Mitarbeiter", uid: restAuth.uid || "", remembered: !!restAuth.remember };
    }
    return { configured: !!cfg, signedIn: false, mode: hasCompatSdk() ? "sdk" : "rest", email: "", uid: "", remembered: false };
  }

  /* Stille automatische Token-Verlaengerung fuer gemerkte Geraete */
  async function ensureFreshRestToken(){
    if (!restAuth) throw new Error("AUTH_REQUIRED");
    if (restAuth.idToken && restAuth.expiresAt && restAuth.expiresAt > Date.now() + 180000) {
      return restAuth.idToken;
    }
    if (!restAuth.refreshToken) {
      persistRestAuth(null);
      notifyAuthChange();
      throw new Error("AUTH_REQUIRED");
    }
    var cfg = readDbConfig();
    if (!cfg || !cfg.apiKey) throw new Error("Datenbank-Konfiguration nicht gefunden.");

    var resp = await fetch("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(cfg.apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(restAuth.refreshToken)
    });
    var data = await resp.json().catch(function(){ return {}; });
    if (!resp.ok || !data.id_token) {
      persistRestAuth(null);
      notifyAuthChange();
      throw new Error("AUTH_REQUIRED");
    }
    persistRestAuth({
      idToken: data.id_token,
      refreshToken: data.refresh_token || restAuth.refreshToken,
      email: restAuth.email || "",
      uid: data.user_id || restAuth.uid || "",
      expiresAt: Date.now() + (Math.max(300, parseInt(data.expires_in || "3600", 10)) * 1000),
      remember: !!restAuth.remember
    });
    return restAuth.idToken;
  }

  async function signIn(email, password, rememberDevice){
    email = String(email || "").trim();
    password = String(password || "");
    var persist = (rememberDevice !== false);
    if (!email || !password) throw new Error("Bitte E-Mail und Passwort eingeben.");

    if (hasCompatSdk()) {
      try {
        var authObj = window.firebase.auth();
        var P = window.firebase.auth.Auth && window.firebase.auth.Auth.Persistence;
        if (P && typeof authObj.setPersistence === "function") {
          await authObj.setPersistence(persist ? P.LOCAL : P.SESSION);
        }
        var cred = await authObj.signInWithEmailAndPassword(email, password);
        if (persist) { try { localStorage.setItem(EMAIL_HINT_KEY, email); } catch (_) {} }
        notifyAuthChange();
        return { email: (cred.user && cred.user.email) || email, uid: (cred.user && cred.user.uid) || "" };
      } catch (_) {
        throw new Error("Anmeldung fehlgeschlagen. Bitte Zugangsdaten pr\u00FCfen.");
      }
    }

    var cfg = readDbConfig();
    if (!cfg || !cfg.apiKey || !cfg.projectId) {
      throw new Error("Datenbank-Konfiguration nicht gefunden.");
    }

    var resp = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + encodeURIComponent(cfg.apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password, returnSecureToken: true })
    });
    var data = await resp.json().catch(function(){ return {}; });
    if (!resp.ok || !data.idToken) {
      throw new Error("Anmeldung fehlgeschlagen. Bitte Zugangsdaten pr\u00FCfen.");
    }
    persistRestAuth({
      idToken: data.idToken,
      refreshToken: data.refreshToken || "",
      email: data.email || email,
      uid: data.localId || "",
      expiresAt: Date.now() + (Math.max(300, parseInt(data.expiresIn || "3600", 10)) * 1000),
      remember: persist
    });
    notifyAuthChange();
    return { email: restAuth.email, uid: restAuth.uid };
  }

  async function signOut(){
    persistRestAuth(null);
    if (hasCompatSdk() && getCompatUser()) {
      try { await window.firebase.auth().signOut(); } catch (_) {}
    }
    notifyAuthChange();
  }

  function toFsValue(v){
    if (v === null || v === undefined) return { nullValue: null };
    if (typeof v === "boolean") return { booleanValue: v };
    if (typeof v === "number") return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
    return { stringValue: String(v) };
  }
  function toFsFields(obj){
    var out = {};
    Object.keys(obj || {}).forEach(function(k){
      if (k === "id") return;
      out[k] = toFsValue(obj[k]);
    });
    return out;
  }
  function fromFsFields(fields){
    var out = {};
    if (!fields || typeof fields !== "object") return out;
    Object.keys(fields).forEach(function(k){
      var f = fields[k];
      if (!f || typeof f !== "object") return;
      if ("stringValue" in f) out[k] = f.stringValue;
      else if ("booleanValue" in f) out[k] = !!f.booleanValue;
      else if ("integerValue" in f) out[k] = parseInt(f.integerValue, 10);
      else if ("doubleValue" in f) out[k] = Number(f.doubleValue);
      else out[k] = "";
    });
    return out;
  }

  async function restRequest(method, docId, bodyObj, querySuffix){
    var cfg = readDbConfig();
    if (!cfg || !cfg.projectId) throw new Error("Datenbank-Konfiguration unvollst\u00E4ndig.");
    var token = await ensureFreshRestToken();
    var base = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(cfg.projectId) + "/databases/(default)/documents/" + COLL;
    var url  = docId ? (base + "/" + encodeURIComponent(docId) + (querySuffix || "")) : (base + "?pageSize=300");
    var opts = {
      method: method,
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json"
      }
    };
    if (bodyObj) opts.body = JSON.stringify(bodyObj);
    var resp = await fetch(url, opts);
    if (resp.status === 401 && restAuth && restAuth.refreshToken) {
      restAuth.expiresAt = 0;
      token = await ensureFreshRestToken();
      opts.headers.Authorization = "Bearer " + token;
      resp = await fetch(url, opts);
    }
    if (resp.status === 401 || resp.status === 403) {
      throw new Error("Zugriff verweigert. Bitte erneut in der Datenbank anmelden.");
    }
    if (method === "DELETE") {
      if (!resp.ok && resp.status !== 404) throw new Error("L\u00F6schen fehlgeschlagen.");
      return true;
    }
    var data = await resp.json().catch(function(){ return {}; });
    if (!resp.ok) throw new Error("Datenbank-Fehler (" + resp.status + ").");
    return data;
  }

  function sanitizeAppointment(rec){
    var now = Date.now();
    return {
      docType: "appointment",
      apptType: String(rec.apptType || "pickup"),
      lang: String(rec.lang || "de"),
      includeDate: !!rec.includeDate,
      dateIso: String(rec.dateIso || ""),
      includeTime: !!rec.includeTime,
      slot: String(rec.slot || ""),
      includeDelivery: !!rec.includeDelivery,
      delivWithDate: !!rec.delivWithDate,
      delivDateIso: String(rec.delivDateIso || ""),
      delivWithTime: !!rec.delivWithTime,
      delivSlot: String(rec.delivSlot || ""),
      customer: String(rec.customer || "").trim(),
      firstName: String(rec.firstName || "").trim(),
      lastName: String(rec.lastName || "").trim(),
      whatsapp: String(rec.whatsapp || "").trim(),
      street: String(rec.street || "").trim(),
      zip: String(rec.zip || "").trim(),
      city: String(rec.city || "").trim(),
      email: String(rec.email || "").trim(),
      customerNo: String(rec.customerNo || "").trim(),
      phone: String(rec.phone || "").trim(),
      address: String(rec.address || "").trim(),
      scopeText: String(rec.scopeText || "").trim(),
      includeScope: !!rec.includeScope,
      priceStr: String(rec.priceStr || "").trim(),
      includePrice: !!rec.includePrice,
      includePrepInfo: !!rec.includePrepInfo,
      includeCleany: !!rec.includeCleany,
      done: !!rec.done,
      createdAt: Number(rec.createdAt) || now,
      updatedAt: now
    };
  }

  function makeCustomerDocId(rec){
    if (rec && rec.id && String(rec.id).indexOf("cust_") === 0) return String(rec.id).trim();
    var digits = String((rec && rec.phone) || "").replace(/\D/g, "");
    if (digits.length >= 7) return "cust_p_" + digits.slice(-11);
    var slug = String((rec && rec.customer) || "").toLowerCase()
      .replace(/\u00E4/g, "ae").replace(/\u00F6/g, "oe").replace(/\u00FC/g, "ue").replace(/\u00DF/g, "ss")
      .replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 32);
    if (slug) return "cust_n_" + slug;
    return "cust_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
  }

  function sanitizeCustomer(rec){
    var now = Date.now();
    return {
      docType: "customer",
      customer: String(rec.customer || "").trim(),
      firstName: String(rec.firstName || "").trim(),
      lastName: String(rec.lastName || "").trim(),
      whatsapp: String(rec.whatsapp || "").trim(),
      street: String(rec.street || "").trim(),
      zip: String(rec.zip || "").trim(),
      city: String(rec.city || "").trim(),
      email: String(rec.email || "").trim(),
      customerNo: String(rec.customerNo || "").trim(),
      phone: String(rec.phone || "").trim(),
      address: String(rec.address || "").trim(),
      lang: String(rec.lang || "de"),
      note: String(rec.note || "").trim(),
      lastPrice: String(rec.lastPrice || rec.priceStr || "").trim(),
      lastScope: String(rec.lastScope || rec.scopeText || "").trim(),
      createdAt: Number(rec.createdAt) || now,
      updatedAt: now
    };
  }

  async function listAll(){
    var st = getAuthStatus();
    if (!st.signedIn) throw new Error("AUTH_REQUIRED");
    var raw = [];

    if (st.mode === "sdk" && hasCompatSdk()) {
      var snap = await window.firebase.firestore().collection(COLL).get();
      snap.forEach(function(doc){
        var d = doc.data() || {};
        d.id = doc.id;
        raw.push(d);
      });
    } else {
      var data = await restRequest("GET", "", null);
      var docs = (data && Array.isArray(data.documents)) ? data.documents : [];
      docs.forEach(function(doc){
        var obj = fromFsFields(doc.fields);
        obj.id = String(doc.name || "").split("/").pop();
        raw.push(obj);
      });
    }

    var appointments = [];
    var customers = [];
    raw.forEach(function(it){
      if (it.docType === "customer" || String(it.id || "").indexOf("cust_") === 0) customers.push(it);
      else appointments.push(it);
    });

    appointments.sort(function(a, b){
      if (!!a.done !== !!b.done) return a.done ? 1 : -1;
      var da = a.dateIso || "9999-99-99", db = b.dateIso || "9999-99-99";
      if (da !== db) return da.localeCompare(db);
      return (Number(b.updatedAt || b.createdAt) || 0) - (Number(a.updatedAt || a.createdAt) || 0);
    });
    customers.sort(function(a, b){
      return (Number(b.updatedAt || b.createdAt) || 0) - (Number(a.updatedAt || a.createdAt) || 0);
    });

    return { appointments: appointments, customers: customers };
  }

  async function saveDoc(docId, cleanObj){
    var st = getAuthStatus();
    if (!st.signedIn) throw new Error("AUTH_REQUIRED");
    if (st.mode === "sdk" && hasCompatSdk()) {
      await window.firebase.firestore().collection(COLL).doc(docId).set(cleanObj, { merge: true });
      cleanObj.id = docId;
      return cleanObj;
    }
    await restRequest("PATCH", docId, { fields: toFsFields(cleanObj) });
    cleanObj.id = docId;
    return cleanObj;
  }

  async function saveAppointment(rec){
    var clean = sanitizeAppointment(rec);
    var docId = (rec && rec.id && String(rec.id).indexOf("cust_") !== 0)
      ? String(rec.id).trim()
      : ("appt_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7));
    return await saveDoc(docId, clean);
  }

  async function saveCustomer(rec){
    if (!rec) return null;
    if (!String(rec.customer || "").trim() && !String(rec.phone || "").trim()) return null;
    var clean = sanitizeCustomer(rec);
    var docId = makeCustomerDocId(rec);
    return await saveDoc(docId, clean);
  }

  async function toggleDone(docId, doneVal){
    var st = getAuthStatus();
    if (!st.signedIn) throw new Error("AUTH_REQUIRED");
    if (!docId) return;
    var now = Date.now();

    if (st.mode === "sdk" && hasCompatSdk()) {
      await window.firebase.firestore().collection(COLL).doc(docId).set({ done: !!doneVal, updatedAt: now }, { merge: true });
      return true;
    }
    await restRequest(
      "PATCH",
      docId,
      { fields: { done: { booleanValue: !!doneVal }, updatedAt: { integerValue: String(now) } } },
      "?updateMask.fieldPaths=done&updateMask.fieldPaths=updatedAt"
    );
    return true;
  }

  async function deleteRecord(docId){
    var st = getAuthStatus();
    if (!st.signedIn) throw new Error("AUTH_REQUIRED");
    if (!docId) return;
    if (st.mode === "sdk" && hasCompatSdk()) {
      await window.firebase.firestore().collection(COLL).doc(docId).delete();
      return true;
    }
    return await restRequest("DELETE", docId, null);
  }

  var api = {
    __v328: true,
    getAuthStatus: getAuthStatus,
    getRememberedEmail: getRememberedEmail,
    onAuthChange: function(fn){ if (typeof fn === "function") authListeners.push(fn); },
    signIn: signIn,
    signOut: signOut,
    listAll: listAll,
    listAppointments: async function(){ return (await listAll()).appointments; },
    listCustomers: async function(){ return (await listAll()).customers; },
    saveAppointment: saveAppointment,
    saveCustomer: saveCustomer,
    toggleDone: toggleDone,
    deleteRecord: deleteRecord,
    deleteAppointment: deleteRecord
  };

  window.CG_STAFF_DB = api;
  window.CG_FIREBASE_APPTS = api;
})();
;

/* === CG_V452_CUST_TOOLS_START === */
(function(){
  if (window.__cgV452CustTools) return;
  var SEQ_KEY = "cg_v452_cust_seq_v1";
  var STATUS_LIST = [
    { id: "normal",    ico: "\u25CF", cls: "st-normal",    lbl: { de: "Standard",      tr: "Standart",      en: "Standard" } },
    { id: "stamm",     ico: "\u2B50", cls: "st-stamm",     lbl: { de: "Stammkunde",    tr: "Daimi M\u00FC\u015Fteri", en: "Regular" } },
    { id: "vip",       ico: "\uD83D\uDC51", cls: "st-vip", lbl: { de: "VIP",           tr: "VIP",           en: "VIP" } },
    { id: "gewerbe",   ico: "\uD83C\uDFE2", cls: "st-gewerbe", lbl: { de: "Gewerbe",   tr: "Kurumsal",      en: "Business" } },
    { id: "kita",      ico: "\uD83E\uDDF8", cls: "st-kita", lbl: { de: "Kita / Schule",tr: "Kre\u015F / Okul", en: "Daycare" } },
    { id: "blacklist", ico: "\u26D4", cls: "st-blacklist", lbl: { de: "Blacklist",     tr: "Kara Liste",    en: "Blacklist" } }
  ];
  var STATUS_MAP = {};
  STATUS_LIST.forEach(function(it){ STATUS_MAP[it.id] = it; });

  function normStatus(s){
    var k = String(s || "normal").toLowerCase().trim();
    return STATUS_MAP[k] ? k : "normal";
  }
  function getStatusMeta(s, lg){
    var it = STATUS_MAP[normStatus(s)] || STATUS_MAP.normal;
    return { id: it.id, ico: it.ico, cls: it.cls, label: (it.lbl[lg] || it.lbl.de) };
  }
  function parseSeq(cno){
    var m = /CG-B\s*(\d{3})-(\d{3})-(\d{3})/i.exec(String(cno || ""));
    if (!m) return 0;
    return parseInt(m[1] + m[2] + m[3], 10) || 0;
  }
  function formatNo(n){
    var s = String(Math.max(1, parseInt(n, 10) || 1)).padStart(9, "0");
    return "CG-B " + s.slice(0, 3) + "-" + s.slice(3, 6) + "-" + s.slice(6, 9);
  }
  function readSavedSeq(){
    try { return parseInt(localStorage.getItem(SEQ_KEY) || "0", 10) || 0; } catch (_) { return 0; }
  }
  function writeSavedSeq(n){
    try { if (n > readSavedSeq()) localStorage.setItem(SEQ_KEY, String(n)); } catch (_) {}
  }
  function computeMaxSeq(list){
    var maxN = readSavedSeq();
    if (Array.isArray(list)) {
      for (var i = 0; i < list.length; i++) {
        var n = parseSeq(list[i] && list[i].customerNo);
        if (n > maxN) maxN = n;
      }
    }
    return maxN;
  }
  function peekNextNo(list){
    return formatNo(computeMaxSeq(list) + 1);
  }
  function allocateNextNo(list){
    var nextN = computeMaxSeq(list) + 1;
    writeSavedSeq(nextN);
    return formatNo(nextN);
  }
  function ensureAllNumbers(list){
    if (!Array.isArray(list) || !list.length) return false;
    var changed = false;
    var maxN = computeMaxSeq(list);
    // Chronologisch sortierte Kopie fuer konsistente Erst-Vergabe ab CG-B 000-000-001
    var missing = list.filter(function(c){ return c && !String(c.customerNo || "").trim(); });
    missing.sort(function(a, b){ return Number(a.createdAt || a.updatedAt || 0) - Number(b.createdAt || b.updatedAt || 0); });
    for (var i = 0; i < missing.length; i++) {
      maxN++;
      missing[i].customerNo = formatNo(maxN);
      changed = true;
    }
    if (maxN > readSavedSeq()) writeSavedSeq(maxN);
    for (var j = 0; j < list.length; j++) {
      if (list[j] && !list[j].customerStatus) list[j].customerStatus = "normal";
    }
    return changed;
  }
  function avatarSvg(status){
    var st = normStatus(status);
    var cls = "cg-v452-av is-" + st;
    if (st === "blacklist") {
      return '<span class="' + cls + '" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="6.3" y1="6.3" x2="17.7" y2="17.7"/></svg></span>';
    }
    if (st === "vip") {
      return '<span class="' + cls + '" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18l-1.5-9-4.5 4-3-6-3 6-4.5-4z"/><line x1="4" y1="20" x2="20" y2="20"/></svg></span>';
    }
    if (st === "stamm") {
      return '<span class="' + cls + '" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg></span>';
    }
    if (st === "gewerbe") {
      return '<span class="' + cls + '" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-5h4v5"/></svg></span>';
    }
    if (st === "kita") {
      return '<span class="' + cls + '" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 4l9 6.5"/><path d="M5 9.5V20h14V9.5"/><circle cx="12" cy="14" r="2.2"/></svg></span>';
    }
    return '<span class="' + cls + '" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg></span>';
  }
  function buildStatusOptions(selected, lg, includeAll){
    var allLbl = lg === "tr" ? "T\u00FCm Durumlar" : (lg === "en" ? "All Statuses" : "Alle Status");
    var html = includeAll ? ('<option value="all"' + (!selected || selected === "all" ? ' selected' : '') + '>' + allLbl + '</option>') : '';
    STATUS_LIST.forEach(function(it){
      var isSel = (selected === it.id);
      html += '<option value="' + it.id + '"' + (isSel ? ' selected' : '') + '>' + it.ico + ' ' + (it.lbl[lg] || it.lbl.de) + '</option>';
    });
    return html;
  }

  window.__cgV452CustTools = {
    STATUS_LIST: STATUS_LIST,
    normStatus: normStatus,
    getStatusMeta: getStatusMeta,
    parseSeq: parseSeq,
    formatNo: formatNo,
    peekNextNo: peekNextNo,
    allocateNextNo: allocateNextNo,
    ensureAllNumbers: ensureAllNumbers,
    avatarSvg: avatarSvg,
    buildStatusOptions: buildStatusOptions
  };
})();
/* === CG_V452_CUST_TOOLS_END === */
/* === CG_V455_CUST_HISTORY_START === */
(function(){
  if (window.__cgV455CustHistory) return;

  function normPhoneTail(p){
    var d = String(p || "").replace(/\D/g, "");
    if (!d) return "";
    if (d.indexOf("0049") === 0) d = d.slice(4);
    else if (d.indexOf("49") === 0 && d.length > 9) d = d.slice(2);
    if (d.indexOf("0") === 0) d = d.slice(1);
    return d.length >= 7 ? d : "";
  }
  function normCno(s){
    return String(s || "").toUpperCase().replace(/\s+/g, "").trim();
  }
  function normName(s){
    return String(s || "").toLowerCase().replace(/\s+/g, " ").trim();
  }
  function parseEuro(raw){
    var s = String(raw || "").trim();
    if (!s) return 0;
    var m = s.match(/(\d[\d.,]*)/);
    if (!m) return 0;
    var num = m[1];
    var lastComma = num.lastIndexOf(",");
    var lastDot   = num.lastIndexOf(".");
    if (lastComma > -1 && lastDot > -1) {
      if (lastComma > lastDot) num = num.replace(/\./g, "").replace(",", ".");
      else num = num.replace(/,/g, "");
    } else if (lastComma > -1) {
      num = num.replace(",", ".");
    }
    var v = parseFloat(num);
    return (isFinite(v) && v > 0) ? v : 0;
  }
  function fmtEuro(val, lg){
    var n = Number(val || 0);
    var fixed = (isFinite(n) ? n : 0).toFixed(2);
    return (lg === "en" ? fixed : fixed.replace(".", ",")) + " \u20AC";
  }
  function fmtDateShort(iso){
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || "").trim());
    return m ? (m[3] + "." + m[2] + "." + m[1]) : "";
  }
  function localizeScope(raw, lg){
    var s = String(raw || "").trim();
    if (!s) return "";
    if (lg === "tr") {
      return s.replace(/\bTeppiche\b/gi, "Hal\u0131").replace(/\bTeppich\b/gi, "Hal\u0131")
              .replace(/\bCarpets\b/gi, "Hal\u0131").replace(/\bCarpet\b/gi, "Hal\u0131")
              .replace(/\bPolster\b/gi, "Koltuk").replace(/\bUpholstery\b/gi, "Koltuk")
              .replace(/\bPos\./gi, "Kalem").replace(/\bItems\b/gi, "Kalem");
    }
    if (lg === "en") {
      return s.replace(/\bTeppiche\b/gi, "Carpets").replace(/\bTeppich\b/gi, "Carpet")
              .replace(/\bHal\u0131lar\b/gi, "Carpets").replace(/\bHal\u0131\b/gi, "Carpet")
              .replace(/\bPolster\b/gi, "Upholstery").replace(/\bKoltuk\b/gi, "Upholstery")
              .replace(/\bPos\./gi, "Items").replace(/\bKalem\b/gi, "Items");
    }
    return s.replace(/\bHal\u0131lar\b/gi, "Teppiche").replace(/\bHal\u0131\b/gi, "Teppiche")
            .replace(/\bCarpets\b/gi, "Teppiche").replace(/\bCarpet\b/gi, "Teppich")
            .replace(/\bKoltuk\b/gi, "Polster").replace(/\bUpholstery\b/gi, "Polster");
  }
  function getLabels(lg){
    if (lg === "tr") return {
      toggleHist: "Y\u0131kama ge\u00E7mi\u015Fi ve has\u0131lat\u0131 g\u00F6ster",
      btnShowOne: "Y\u0131kama ge\u00E7mi\u015Fi & has\u0131lat",
      btnHideOne: "Ge\u00E7mi\u015Fi gizle",
      kpiCount: "Toplam \u0130\u015Flem",
      kpiRev: "Toplam Has\u0131lat",
      kpiLast: "Son Tarih",
      emptyHist: "Bu m\u00FC\u015Fteri i\u00E7in hen\u00FCz kay\u0131tl\u0131 randevu/y\u0131kama yok.",
      colCnt: "Y\u0131kama",
      colHist: "Tarihler & Kapsam",
      colRev: "Has\u0131lat",
      pdfToggle: "Toplam y\u0131kama ve has\u0131lat\u0131 yazd\u0131r",
      sumTotalLbl: "GENEL TOPLAM",
      ordersWord: "i\u015Flem"
    };
    if (lg === "en") return {
      toggleHist: "Show wash history & total revenue",
      btnShowOne: "Wash history & revenue",
      btnHideOne: "Hide history",
      kpiCount: "Total Orders",
      kpiRev: "Total Revenue",
      kpiLast: "Last Date",
      emptyHist: "No recorded appointments or washes for this customer yet.",
      colCnt: "Orders",
      colHist: "Dates & Scope",
      colRev: "Revenue",
      pdfToggle: "Include total washes & revenue in print",
      sumTotalLbl: "GRAND TOTAL",
      ordersWord: "orders"
    };
    return {
      toggleHist: "Wasch-Historie & Gesamt-Umsatz anzeigen",
      btnShowOne: "Wasch-Historie & Umsatz",
      btnHideOne: "Historie ausblenden",
      kpiCount: "Gesamt-Auftr\u00E4ge",
      kpiRev: "Gesamt-Umsatz",
      kpiLast: "Letzter Termin",
      emptyHist: "F\u00FCr diesen Kunden sind noch keine Termine/Waschungen hinterlegt.",
      colCnt: "Auftr\u00E4ge",
      colHist: "Termine & Umfang",
      colRev: "Umsatz",
      pdfToggle: "Gesamt-Waschungen & Umsatz mitdrucken",
      sumTotalLbl: "GESAMTSUMME",
      ordersWord: "Auftr\u00E4ge"
    };
  }

  function matchAppointment(c, a){
    if (!c || !a) return false;
    var cNo = normCno(c.customerNo), aNo = normCno(a.customerNo);
    if (cNo && aNo && cNo === aNo) return true;

    var cP1 = normPhoneTail(c.phone), cP2 = normPhoneTail(c.whatsapp);
    var aP1 = normPhoneTail(a.phone), aP2 = normPhoneTail(a.whatsapp);
    if (cP1 && (cP1 === aP1 || cP1 === aP2)) return true;
    if (cP2 && (cP2 === aP1 || cP2 === aP2)) return true;

    var cNm = normName(c.customer), aNm = normName(a.customer);
    if (cNm && aNm && cNm.length >= 3 && cNm === aNm) return true;
    return false;
  }

  function computeForCustomer(c, appts, lg){
    var list = Array.isArray(appts) ? appts : [];
    var hits = [];
    for (var i = 0; i < list.length; i++) {
      if (matchAppointment(c, list[i])) hits.push(list[i]);
    }
    hits.sort(function(x, y){
      var dx = String(x.dateIso || ""), dy = String(y.dateIso || "");
      if (dx !== dy) return dx > dy ? -1 : 1;
      return Number(y.updatedAt || y.createdAt || 0) - Number(x.updatedAt || x.createdAt || 0);
    });

    var revenue = 0;
    var dates = [];
    var scopes = [];
    var entries = [];
    for (var j = 0; j < hits.length; j++) {
      var a = hits[j];
      var pNum = parseEuro(a.priceStr);
      revenue += pNum;
      var dStr = fmtDateShort(a.dateIso);
      if (!dStr && a.createdAt) {
        try {
          var dt = new Date(Number(a.createdAt));
          if (!isNaN(dt.getTime())) {
            dStr = String(dt.getDate()).padStart(2, "0") + "." + String(dt.getMonth() + 1).padStart(2, "0") + "." + dt.getFullYear();
          }
        } catch (_) {}
      }
      if (dStr && dates.indexOf(dStr) === -1) dates.push(dStr);
      var sc = localizeScope(a.scopeText, lg);
      if (sc) scopes.push(sc);
      entries.push({
        date: dStr || "\u2014",
        scope: sc || "\u2014",
        price: pNum > 0 ? fmtEuro(pNum, lg) : (String(a.priceStr || "").trim() || "\u2014"),
        priceNum: pNum,
        done: !!a.done
      });
    }

    return {
      count: entries.length,
      revenue: revenue,
      revenueStr: fmtEuro(revenue, lg),
      dates: dates,
      lastDate: dates.length ? dates[0] : "\u2014",
      datesLine: dates.slice(0, 4).join(", ") + (dates.length > 4 ? (" (+" + (dates.length - 4) + ")") : ""),
      scopesLine: scopes.slice(0, 3).join(" \u00B7 ") + (scopes.length > 3 ? (" (+" + (scopes.length - 3) + ")") : ""),
      entries: entries
    };
  }

  window.__cgV455CustHistory = {
    parseEuro: parseEuro,
    fmtEuro: fmtEuro,
    getLabels: getLabels,
    computeForCustomer: computeForCustomer
  };
})();
/* === CG_V455_CUST_HISTORY_END === */
/* === MODULE: cleango-v338-mega.js === */
/* Clean&Go Berlin - v338 Mega-Update JS:
   1) EINZIGER kugelsicherer DB-Layer fuer Kundenliste & Alle Termine (RAM + localStorage + IndexedDB + Firebase-Sync)
   2) "Typische Groessen" auf Mobil als kompaktes aufklappbares Dropdown (3D-Kundenrechner & Mitarbeiterrechner)
   3) Minimiertes Kunden-Popup (Bild 2) pixelgenau so breit & linksbuendig wie die untere Haupt-PIN-Karte */
(function(){
  "use strict";
  if (window.__cgV338MegaActive) return;
  window.__cgV338MegaActive = true;
  window.__cgV338OwnsDb = true;

  var STORE_CUST_KEYS = ["cg_v338_customers_v1", "cg_v337_customers_v1", "cg_v336_local_customers_v1", "cg_v335_cust_v1", "cg_v333_local_customers_v1"];
  var STORE_APPT_KEYS = ["cg_v338_appointments_v1", "cg_v337_appointments_v1", "cg_v336_local_appointments_v1", "cg_v335_appt_v1", "cg_v333_local_appointments_v1"];
  var IDB_NAME = "CleanGo_StaffDb_v338";
  var IDB_STORE = "kv";

  function getLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }

  /* ================= 1) RAM + LOCALSTORAGE + INDEXEDDB + FIREBASE SINGLE-LOGIN DB ================= */
  var memCust = [];
  var memAppt = [];
  var idbReady = false;

  function normTel(p){ return String(p || "").replace(/[^0-9+]/g, "").replace(/^0049/, "+49").replace(/^0/, "+49"); }
  function mergeArr(a, b){
    var map = new Map();
    var add = function(list){
      if (!Array.isArray(list)) return;
      for (var i = 0; i < list.length; i++) {
        var it = list[i];
        if (!it || typeof it !== "object" || !it.id) continue;
        var prev = map.get(it.id);
        if (!prev || Number(it.updatedAt || 0) >= Number(prev.updatedAt || 0)) map.set(it.id, it);
      }
    };
    add(a); add(b);
    return Array.from(map.values()).sort(function(x, y){
      return Number(y.updatedAt || y.createdAt || 0) - Number(x.updatedAt || x.createdAt || 0);
    });
  }

  function loadAllFromLocalStorage(){
    var c = [], a = [];
    STORE_CUST_KEYS.forEach(function(k){
      try { var raw = localStorage.getItem(k); if (raw) c = mergeArr(c, JSON.parse(raw)); } catch (_) {}
    });
    STORE_APPT_KEYS.forEach(function(k){
      try { var raw = localStorage.getItem(k); if (raw) a = mergeArr(a, JSON.parse(raw)); } catch (_) {}
    });
    memCust = mergeArr(memCust, c);
    memAppt = mergeArr(memAppt, a);
  }
  loadAllFromLocalStorage();

  function openIdb(){
    return new Promise(function(resolve){
      try {
        if (!window.indexedDB) { resolve(null); return; }
        var req = window.indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function(ev){
          var db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = function(){ resolve(req.result); };
        req.onerror = function(){ resolve(null); };
      } catch (_) { resolve(null); }
    });
  }

  async function idbGet(key){
    var db = await openIdb();
    if (!db) return null;
    return new Promise(function(resolve){
      try {
        var tx = db.transaction(IDB_STORE, "readonly");
        var req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = function(){ resolve(req.result || null); };
        req.onerror = function(){ resolve(null); };
      } catch (_) { resolve(null); }
    });
  }

  async function idbPut(key, val){
    var db = await openIdb();
    if (!db) return;
    return new Promise(function(resolve){
      try {
        var tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(val, key);
        tx.oncomplete = function(){ resolve(); };
        tx.onerror = function(){ resolve(); };
      } catch (_) { resolve(); }
    });
  }

  async function hydrateFromIdb(){
    if (idbReady) return;
    idbReady = true;
    try {
      var ic = await idbGet("customers");
      var ia = await idbGet("appointments");
      if (Array.isArray(ic)) memCust = mergeArr(memCust, ic);
      if (Array.isArray(ia)) memAppt = mergeArr(memAppt, ia);
    } catch (_) {}
  }
  hydrateFromIdb();

  function persistLocalNow(){
    try { localStorage.setItem(STORE_CUST_KEYS[0], JSON.stringify(memCust)); } catch (_) {}
    try { localStorage.setItem(STORE_APPT_KEYS[0], JSON.stringify(memAppt)); } catch (_) {}
    try { sessionStorage.setItem(STORE_CUST_KEYS[0], JSON.stringify(memCust)); } catch (_) {}
    try { sessionStorage.setItem(STORE_APPT_KEYS[0], JSON.stringify(memAppt)); } catch (_) {}
    idbPut("customers", memCust);
    idbPut("appointments", memAppt);
  }

  function isStaffUnlocked(){
    try {
      if (window.__cgV242WorkerBridge && window.__cgV242WorkerBridge.isUnlocked && window.__cgV242WorkerBridge.isUnlocked()) return true;
      if (window.__cgV242SupBridge && window.__cgV242SupBridge.isUnlocked && window.__cgV242SupBridge.isUnlocked()) return true;
      if (localStorage.getItem("cg_v208_worker_unlocked") === "1" || sessionStorage.getItem("cg_v208_worker_unlocked") === "1") return true;
      if (sessionStorage.getItem("cg_v242_wrk_idtok") || sessionStorage.getItem("cg_v242_sup_idtok")) return true;
      if (window.CG_AUTH_BRIDGE && window.CG_AUTH_BRIDGE.isUnlocked && window.CG_AUTH_BRIDGE.isUnlocked()) return true;
    } catch (_) {}
    return false;
  }

  function makeCustId(rec){
    if (rec && rec.id) return String(rec.id);
    var d = String((rec && rec.phone) || "").replace(/\D/g, "");
    if (d.length >= 7) return "cust_p_" + d.slice(-11);
    return "cust_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
  }

  function upsertCustomerMem(rec){
    if (!rec || typeof rec !== "object") return null;
    var now = Date.now();
    var pKey = normTel(rec.phone || rec.customerPhone || "");
    var nKey = String(rec.customer || rec.customerName || "").trim().toLowerCase();
    var idx = -1;
    for (var i = 0; i < memCust.length; i++) {
      var it = memCust[i];
      if (!it) continue;
      if (rec.id && it.id === rec.id) { idx = i; break; }
      if (pKey && normTel(it.phone || "") === pKey) { idx = i; break; }
      if (!pKey && nKey && String(it.customer || "").trim().toLowerCase() === nKey) { idx = i; break; }
    }
    var prev = idx >= 0 ? memCust[idx] : {};
    var item = Object.assign({}, prev, rec, {
      id: prev.id || makeCustId(rec),
      docType: "customer",
      customer: String(rec.customer || rec.customerName || prev.customer || rec.phone || "").trim(),
      firstName: String(rec.firstName !== undefined ? rec.firstName : (prev.firstName || "")).trim(),
      lastName: String(rec.lastName !== undefined ? rec.lastName : (prev.lastName || "")).trim(),
      phone: String(rec.phone || rec.customerPhone || prev.phone || "").trim(),
      whatsapp: String(rec.whatsapp !== undefined ? rec.whatsapp : (prev.whatsapp || "")).trim(),
      street: String(rec.street !== undefined ? rec.street : (prev.street || "")).trim(),
      zip: String(rec.zip !== undefined ? rec.zip : (prev.zip || "")).trim(),
      city: String(rec.city !== undefined ? rec.city : (prev.city || "")).trim(),
      address: String(rec.address !== undefined ? rec.address : (prev.address || "")).trim(),
      email: String(rec.email !== undefined ? rec.email : (prev.email || "")).trim(),
      note: String(rec.note !== undefined ? rec.note : (prev.note || "")).trim(),
      customerNo: String(rec.customerNo !== undefined ? rec.customerNo : (prev.customerNo || "")).trim(),
      lastPrice: String(rec.lastPrice || rec.priceStr || prev.lastPrice || "").trim(),
      lastScope: String(rec.lastScope || rec.scopeText || prev.lastScope || "").trim(),
      createdAt: Number(prev.createdAt || rec.createdAt || now),
      updatedAt: now
    });
    if (idx >= 0) memCust[idx] = item; else memCust.unshift(item);
    persistLocalNow();
    return item;
  }

  function upsertApptMem(rec){
    if (!rec || typeof rec !== "object") return null;
    var now = Date.now();
    var id = String(rec.id || ("appt_" + now + "_" + Math.random().toString(36).slice(2, 6)));
    var idx = memAppt.findIndex(function(x){ return x && x.id === id; });
    var prev = idx >= 0 ? memAppt[idx] : {};
    var item = Object.assign({ done: false }, prev, rec, {
      id: id,
      docType: "appointment",
      createdAt: Number(prev.createdAt || rec.createdAt || now),
      updatedAt: now
    });
    if (idx >= 0) memAppt[idx] = item; else memAppt.unshift(item);
    persistLocalNow();
    return item;
  }

  function installUnifiedDb(db){
    if (!db || db.__v338Unified) return;
    db.__v338Unified = true;

    var rawAuth    = db.getAuthStatus.bind(db);
    var rawListAll = db.listAll.bind(db);
    var rawSaveC   = db.saveCustomer.bind(db);
    var rawSaveA   = db.saveAppointment.bind(db);
    var rawTog     = db.toggleDone.bind(db);
    var rawDel     = db.deleteRecord.bind(db);
    var rawOut     = db.signOut.bind(db);

    function hasLiveCloudAuth(){
      try {
        var r = rawAuth();
        return !!(r && r.signedIn && r.mode !== "local-sso");
      } catch (_) { return false; }
    }

    db.getAuthStatus = function(){
      if (window.__cgV336LastFbAuth && typeof window.__cgV336AdoptStaffAuth === "function" && !hasLiveCloudAuth()) {
        try { window.__cgV336AdoptStaffAuth(window.__cgV336LastFbAuth); } catch (_) {}
      }
      var r = rawAuth();
      if (r && r.signedIn) return r;
      if (isStaffUnlocked()) {
        var mail = "Mitarbeiter";
        try { mail = localStorage.getItem("cg_v328_staff_email_hint") || "Mitarbeiter"; } catch (_) {}
        return { configured: true, signedIn: true, mode: "local-sso", email: mail, uid: "staff-sso", remembered: true };
      }
      return r;
    };

    db.listAll = async function(){
      await hydrateFromIdb();
      loadAllFromLocalStorage();
      if (hasLiveCloudAuth()) {
        try {
          var cloud = await rawListAll();
          if (cloud && Array.isArray(cloud.customers))    memCust = mergeArr(memCust, cloud.customers);
          if (cloud && Array.isArray(cloud.appointments)) memAppt = mergeArr(memAppt, cloud.appointments);
          persistLocalNow();
        } catch (_) {}
      }
      if (window.__cgV452CustTools && window.__cgV452CustTools.ensureAllNumbers(memCust)) { persistLocalNow(); } return { customers: memCust.slice(), appointments: memAppt.slice() };
    };
    db.listCustomers    = async function(){ return (await db.listAll()).customers; };
    db.listAppointments = async function(){ return (await db.listAll()).appointments; };

    db.saveCustomer = async function(rec){
      await hydrateFromIdb();
      /* Fallback: Falls rec leer kam, live aus Mitarbeiter-Rechner-Session lesen! */
      var src = Object.assign({}, rec || {});
      if (!String(src.customer || "").trim() && !String(src.phone || "").trim()) {
        var nEl = document.getElementById("cgWpCustName"), pEl = document.getElementById("cgWpCustPhone");
        if (nEl && nEl.value) src.customer = nEl.value.trim();
        if (pEl && pEl.value) src.phone = pEl.value.trim();
      }
      var savedCloud = null;
      if (hasLiveCloudAuth()) {
        try { savedCloud = await rawSaveC(src); } catch (_) {}
      }
      if (window.__cgV452CustTools) {
        var ncStEl = document.getElementById("cgV327NcStatus");
        var ncNoEl = document.getElementById("cgV327NcCustNo");
        if (!src.customerStatus && ncStEl && ncStEl.offsetParent !== null) src.customerStatus = ncStEl.value;
        if (!String(src.customerNo || "").trim() && ncNoEl && ncNoEl.offsetParent !== null && ncNoEl.value.trim()) src.customerNo = ncNoEl.value.trim();
        // Bestehenden Datensatz per ID oder Telefon pruefen, damit vorhandene Nummer/Status erhalten bleibt
        var existingRec = null;
        for (var xi = 0; xi < memCust.length; xi++) {
          if ((src.id && memCust[xi].id === src.id) || (src.phone && normTel(memCust[xi].phone) && normTel(memCust[xi].phone) === normTel(src.phone))) {
            existingRec = memCust[xi];
            break;
          }
        }
        if (!String(src.customerNo || "").trim()) {
          src.customerNo = (existingRec && String(existingRec.customerNo || "").trim())
            ? existingRec.customerNo
            : window.__cgV452CustTools.allocateNextNo(memCust);
        } else {
          var parsedN = window.__cgV452CustTools.parseSeq(src.customerNo);
          if (parsedN > 0) window.__cgV452CustTools.ensureAllNumbers([{ customerNo: src.customerNo }]);
        }
        src.customerStatus = window.__cgV452CustTools.normStatus(src.customerStatus || (existingRec && existingRec.customerStatus) || "normal");
      }
      var savedLocal = upsertCustomerMem(Object.assign({}, src, savedCloud && savedCloud.id ? { id: savedCloud.id } : {}));
      if (savedLocal && window.__cgV452CustTools) {
        savedLocal.customerNo = src.customerNo || savedLocal.customerNo || window.__cgV452CustTools.allocateNextNo(memCust);
        savedLocal.customerStatus = window.__cgV452CustTools.normStatus(src.customerStatus || savedLocal.customerStatus || "normal");
        persistLocalNow();
      }
      return savedLocal;
    };

    db.saveAppointment = async function(rec){
      await hydrateFromIdb();
      var savedCloud = null;
      if (hasLiveCloudAuth()) {
        try { savedCloud = await rawSaveA(rec); } catch (_) {}
      }
      var savedLocal = upsertApptMem(Object.assign({}, rec, savedCloud && savedCloud.id ? { id: savedCloud.id } : {}));
      return savedLocal;
    };

    db.toggleDone = async function(id, done){
      await hydrateFromIdb();
      if (hasLiveCloudAuth()) {
        try { await rawTog(id, done); } catch (_) {}
      }
      memAppt = memAppt.map(function(x){
        if (x && x.id === id) { x.done = !!done; x.updatedAt = Date.now(); }
        return x;
      });
      persistLocalNow();
      return true;
    };

    db.deleteRecord = async function(id){
      await hydrateFromIdb();
      if (hasLiveCloudAuth()) {
        try { await rawDel(id); } catch (_) {}
      }
      memCust = memCust.filter(function(x){ return x && x.id !== id; });
      memAppt = memAppt.filter(function(x){ return x && x.id !== id; });
      persistLocalNow();
      return true;
    };
    db.deleteAppointment = db.deleteRecord;

    db.signOut = async function(){
      try { await rawOut(); } catch (_) {}
    };
  }

  /* SOFORT SYNCHRON INSTALLIEREN (direkt nach v326, noch vor v323!) */
  if (window.CG_STAFF_DB) installUnifiedDb(window.CG_STAFF_DB);
  if (window.CG_FIREBASE_APPTS && window.CG_FIREBASE_APPTS !== window.CG_STAFF_DB) installUnifiedDb(window.CG_FIREBASE_APPTS);

  /* ================= 2) "TYPISCHE GROESSEN" AUF MOBIL ALS KOMPAKTES DROPDOWN (BILD 1 & BILD 3) ================= */
  var preOpen = {};
  function getPresetDimsText(isWorker){
    var lEl = document.getElementById(isWorker ? "cgWpLen" : "cgCsLenNum");
    var wEl = document.getElementById(isWorker ? "cgWpWid" : "cgCsWidNum");
    var l = lEl ? String(lEl.value || "").replace(".", ",") : "";
    var w = wEl ? String(wEl.value || "").replace(".", ",") : "";
    var wVisible = wEl && wEl.offsetParent !== null;
    if (l && w && wVisible) return l + " \u00D7 " + w + " m";
    if (l) return "\u00D8 " + l + " m";
    return "2,5 \u00D7 1,8 m";
  }

  function findPresetContainers(){
    var out = [];
    var c1 = document.getElementById("cgCsPresets");
    if (c1) out.push({ el: c1, key: "cs", isWorker: false });
    var c2 = document.getElementById("cgWpPresets");
    if (c2) out.push({ el: c2, key: "wp", isWorker: true });
    if (!c2) {
      var wm = document.getElementById("cgWorkerProModal");
      if (wm) {
        var firstBtn = wm.querySelector(".cg-cs-preset, [data-wppre], [data-pre]");
        if (firstBtn && firstBtn.parentElement && firstBtn.parentElement.querySelectorAll("button").length >= 4) {
          out.push({ el: firstBtn.parentElement, key: "wp_auto", isWorker: true });
        }
      }
    }
    return out;
  }

  function syncMobilePresetsDropdowns(){ if (window.__cgV339OwnsPresets) return;
    var lg = getLang();
    var lblTxt = lg === "tr" ? "Standart \u00D6l\u00E7\u00FCler" : (lg === "en" ? "Common Sizes" : "Typische Gr\u00F6\u00DFen");

    findPresetContainers().forEach(function(entry){
      var box = entry.el, key = entry.key;
      if (!box || !box.parentElement) return;
      var btnId = "cgV338PreDd_" + key;
      var btn = document.getElementById(btnId);

      /* Vorangehendes Label ("Typische Groessen:") auf Mobil ausblenden, da im Balken */
      var prev = box.previousElementSibling;
      if (prev && !prev.classList.contains("cg-v338-pre-dd") && /gr\u00F6\u00DFen|size|\u00F6l\u00E7\u00FC/i.test(prev.textContent || "")) {
        prev.classList.add("cg-v338-pre-lbl-hide");
      }

      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.id = btnId;
        btn.className = "cg-v337-mob-dd-btn cg-v338-pre-dd";
        box.parentElement.insertBefore(btn, box);
        btn.addEventListener("click", function(e){
          e.stopPropagation();
          preOpen[key] = !preOpen[key];
          syncMobilePresetsDropdowns();
        });
        box.addEventListener("click", function(e){
          if (e.target && e.target.closest && e.target.closest("button")) {
            preOpen[key] = false;
            setTimeout(syncMobilePresetsDropdowns, 40);
          }
        });
      }

      var isOpen = !!preOpen[key];
      box.classList.toggle("cg-v338-pre-collapsed", !isOpen);
      box.classList.toggle("cg-v338-pre-open", isOpen);

      var dims = getPresetDimsText(entry.isWorker);
      var want = '<span class="dd-left">\uD83D\uDCD0 <span>' + dims + '</span></span>' +
                 '<span class="dd-right"><span>' + lblTxt + '</span><span>' + (isOpen ? "\u25B4" : "\u25BE") + '</span></span>';
      if (btn.innerHTML !== want) btn.innerHTML = want;
    });
  }

  /* ================= 3) MINIMIERTES KUNDEN-DOCK POPUP (BILD 2): EXAKTE PIXELBREITE & RAND DER UNTEREN PIN-KARTE! ================= */
  function syncExactMiniDockWidth(){ if (window.__cgV339OwnsDock) return;
    var dock = document.getElementById("cgWpMultiDock");
    if (!dock || dock.children.length === 0) return;

    /* Direkte Kinder von #cgWpMultiDock untersuchen:
       - mainCard = das untere Element mit dem Loewen-Logo (img.cg-logo-img)
       - popups   = alle anderen Elemente (z. B. das obere KUNDEN (1/10) Menue) */
    var kids = Array.from(dock.children);
    var mainCard = null;
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].querySelector && kids[i].querySelector("img.cg-logo-img, img[src*='logo']")) {
        mainCard = kids[i];
        break;
      }
    }
    if (!mainCard) mainCard = kids[kids.length - 1];
    if (!mainCard) return;

    var mr = mainCard.getBoundingClientRect();
    var targetW = Math.round(mr.width);
    if (targetW < 150) return;

    var dockRect = dock.getBoundingClientRect();
    var leftOff = Math.round(mr.left - dockRect.left);

    kids.forEach(function(el){
      if (el === mainCard) return;
      var txt = (el.textContent || "");
      /* Nur das aufgeklappte Kunden-Menue anpassen (nicht kleine Service-Submenues ohne Kundenliste) */
      if (!/kunden|m\u00FC\u015Fteri|customer|\+ neu|\+ yeni|\+ new/i.test(txt)) return;

      el.classList.add("cg-v338-dock-pop");
      el.style.setProperty("width",     targetW + "px", "important");
      el.style.setProperty("min-width", targetW + "px", "important");
      el.style.setProperty("max-width", targetW + "px", "important");
      el.style.setProperty("left",      leftOff + "px", "important");
      el.style.setProperty("right",     "auto",         "important");
      el.style.setProperty("transform", "none",         "important");

      /* Header-Zeile ("KUNDEN (1/10) + Neu Sperren") markieren */
      var firstChild = el.firstElementChild;
      if (firstChild && firstChild.querySelector && firstChild.querySelector("button")) {
        firstChild.classList.add("cg-v338-pop-head");
      }

      /* Kunden-Zeilen kompakt umbrechen: Name/Badge oben, Offen + Pin + X darunter */
      var allButtons = Array.from(el.querySelectorAll("button"));
      var rowSet = new Set();
      allButtons.forEach(function(b){
        if (firstChild && firstChild.contains(b)) return;
        var row = b.parentElement;
        if (row && row !== el && row !== firstChild) {
          /* Falls Buttons in einer Unter-Gruppe sitzen, eine Ebene hoeher zur eigentlichen Kunden-Zeile gehen */
          if (row.parentElement && row.parentElement !== el && !row.parentElement.classList.contains("cg-v338-dock-pop") && row.parentElement.children.length >= 2) {
            var cand = row.parentElement;
            if (cand.parentElement && (cand.parentElement === el || cand.parentElement.parentElement === el)) row = cand;
          }
          rowSet.add(row);
        }
      });

      rowSet.forEach(function(row){
        if (row.dataset.v338RowOk === "1") return;
        row.classList.add("cg-v338-pop-row");
        var children = Array.from(row.children);
        var actNodes = [];
        var topNodes = [];
        children.forEach(function(ch){
          var isAct = (ch.tagName === "BUTTON") ||
                      (ch.querySelector && ch.querySelector("button")) ||
                      /^(offen|a\u00E7\u0131k|open|entwurf)$/i.test((ch.textContent || "").trim());
          if (isAct) actNodes.push(ch); else topNodes.push(ch);
        });
        if (actNodes.length > 0 && topNodes.length > 0) {
          var topWrap = document.createElement("div");
          topWrap.className = "cg-v338-pop-top";
          topNodes.forEach(function(n){ topWrap.appendChild(n); });
          var actWrap = document.createElement("div");
          actWrap.className = "cg-v338-pop-acts";
          actNodes.forEach(function(n){ actWrap.appendChild(n); });
          row.innerHTML = "";
          row.appendChild(topWrap);
          row.appendChild(actWrap);
        }
        row.dataset.v338RowOk = "1";
      });
    });
  }

  function runAll(){
    if (window.CG_STAFF_DB) installUnifiedDb(window.CG_STAFF_DB);
    if (window.CG_FIREBASE_APPTS && window.CG_FIREBASE_APPTS !== window.CG_STAFF_DB) installUnifiedDb(window.CG_FIREBASE_APPTS);
    syncMobilePresetsDropdowns();
    syncExactMiniDockWidth();
  }

  function boot(){
    runAll();
    var v340T338=0, v340B338=false; var mo = new MutationObserver(function(){ if(v340B338||v340T338) return; v340T338=setTimeout(function(){ v340T338=0; v340B338=true; try{ runAll(); } finally { v340B338=false; } }, 120); });
    mo.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("input", function(e){
      if (e.target && /^(cgCsLenNum|cgCsWidNum|cgWpLen|cgWpWid)$/.test(e.target.id || "")) {
        syncMobilePresetsDropdowns();
      }
    });
    window.addEventListener("resize", syncExactMiniDockWidth, { passive: true });
    setInterval(runAll, 2200);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v339-mega.js === */
/* Clean&Go Berlin - v340 Freeze-Free Core (Top-Layer Confirm, Typische-Groessen-Dropdown & 1-zeiliges Dock-Popup) */
(function(){
  "use strict";
  if (window.__cgV339MegaActive) return;
  window.__cgV339MegaActive = true;
  window.__cgV339OwnsDock    = true;
  window.__cgV339OwnsPresets = true;
  window.__cgV339OwnsConfirm = true;

  function getLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }

  /* 1) TOP-LAYER BESTAETIGUNGSFENSTER (<DIALOG>.showModal()) */
  var oldBd = document.getElementById("cgV337ConfirmBackdrop");
  if (oldBd && oldBd.parentElement) oldBd.parentElement.removeChild(oldBd);

  var cfResolver = null;
  function ensureTopDialog(){
    var dlg = document.getElementById("cgV339ConfirmDlg");
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.id = "cgV339ConfirmDlg";
    dlg.setAttribute("aria-modal", "true");
    dlg.innerHTML =
      '<div class="cg-v337-cf-card">' +
        '<div class="cg-v337-cf-head">' +
          '<span class="cg-v337-cf-title" id="cgV339CfTitle"></span>' +
          '<button type="button" class="cg-v337-cf-x" id="cgV339CfX" aria-label="Close">&times;</button>' +
        '</div>' +
        '<div class="cg-v337-cf-msg" id="cgV339CfMsg"></div>' +
        '<div class="cg-v337-cf-acts">' +
          '<button type="button" class="cg-v337-cf-btn" id="cgV339CfNo"></button>' +
          '<button type="button" class="cg-v337-cf-btn is-ok" id="cgV339CfYes"></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(dlg);

    function finish(val){
      try { if (dlg.open && typeof dlg.close === "function") dlg.close(); } catch (_) {}
      dlg.classList.remove("is-fallback-open");
      dlg.removeAttribute("open");
      var r = cfResolver; cfResolver = null;
      if (typeof r === "function") r(!!val);
    }
    dlg.addEventListener("cancel", function(e){ e.preventDefault(); e.stopPropagation(); finish(false); });
    dlg.addEventListener("click", function(e){
      var card = dlg.querySelector(".cg-v337-cf-card");
      if (e.target === dlg || (card && !card.contains(e.target))) { e.stopPropagation(); finish(false); }
    });
    dlg.querySelector("#cgV339CfX").addEventListener("click", function(e){ e.stopPropagation(); finish(false); });
    dlg.querySelector("#cgV339CfNo").addEventListener("click", function(e){ e.stopPropagation(); finish(false); });
    dlg.querySelector("#cgV339CfYes").addEventListener("click", function(e){ e.stopPropagation(); finish(true); });
    dlg.addEventListener("keydown", function(e){
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); finish(false); }
    });
    return dlg;
  }

  window.cgConfirmDialog = function(message){
    return new Promise(function(resolve){
      var dlg = ensureTopDialog();
      var lg = getLang();
      var L = lg === "tr"
        ? { title: "\u26A0\uFE0F Onay Gerekli", yes: "Evet, Sil", no: "Hay\u0131r" }
        : (lg === "en"
          ? { title: "\u26A0\uFE0F Please Confirm", yes: "Yes, Confirm", no: "Cancel" }
          : { title: "\u26A0\uFE0F Bitte best\u00E4tigen", yes: "Ja, best\u00E4tigen", no: "Abbrechen" });
      dlg.querySelector("#cgV339CfTitle").textContent = L.title;
      dlg.querySelector("#cgV339CfMsg").textContent   = String(message || "");
      dlg.querySelector("#cgV339CfYes").textContent   = L.yes;
      dlg.querySelector("#cgV339CfNo").textContent    = L.no;
      cfResolver = resolve;

      try { if (dlg.parentElement !== document.body || document.body.lastElementChild !== dlg) document.body.appendChild(dlg); } catch (_) {}
      try {
        if (typeof dlg.showModal === "function") {
          if (dlg.open) dlg.close();
          dlg.showModal();
          return;
        }
      } catch (_) {}
      dlg.classList.add("is-fallback-open");
      dlg.setAttribute("open", "");
    });
  };

  /* 2) "TYPISCHE GROESSEN" MOBIL 100% EIN- & AUSKLAPPBAR (OHNE INNERHTML-LOOP!) */
  var preOpen = { cs: false, wp: false, wp_auto: false };
  function isMobPre(){ return (window.innerWidth || 1024) <= 720; }

  function getDimsLabel(isWorker){
    var lEl = document.getElementById(isWorker ? "cgWpLen" : "cgCsLenNum");
    var wEl = document.getElementById(isWorker ? "cgWpWid" : "cgCsWidNum");
    var l = lEl ? String(lEl.value || "").replace(".", ",") : "";
    var w = wEl ? String(wEl.value || "").replace(".", ",") : "";
    var wVis = wEl && wEl.offsetParent !== null;
    if (l && w && wVis) return l + " \u00D7 " + w + " m";
    if (l) return "\u00D8 " + l + " m";
    return "2,5 \u00D7 1,8 m";
  }

  function findPresetTargets(){
    var res = [];
    var c1 = document.getElementById("cgCsPresets");
    if (c1) res.push({ el: c1, key: "cs", isWorker: false });
    var c2 = document.getElementById("cgWpPresets");
    if (c2) res.push({ el: c2, key: "wp", isWorker: true });
    if (!c2) {
      var wm = document.getElementById("cgWorkerProModal");
      if (wm) {
        var b0 = wm.querySelector(".cg-cs-preset, [data-wppre], [data-pre]");
        if (b0 && b0.parentElement && b0.parentElement.querySelectorAll("button").length >= 4) {
          res.push({ el: b0.parentElement, key: "wp_auto", isWorker: true });
        }
      }
    }
    return res;
  }

  function syncPresetsDropdown(){ if (window.__cgV343OwnsAccordions) return;
    var mob = isMobPre();
    var lg = getLang();
    var lblTxt = lg === "tr" ? "Standart \u00D6l\u00E7\u00FCler" : (lg === "en" ? "Common Sizes" : "Typische Gr\u00F6\u00DFen");

    findPresetTargets().forEach(function(t){
      var box = t.el, key = t.key;
      if (!box || !box.parentElement) return;
      if (box.getAttribute("data-v339-pre-box") !== "1") box.setAttribute("data-v339-pre-box", "1");

      var prev = box.previousElementSibling;
      if (prev && !prev.classList.contains("cg-v339-pre-dd") && !prev.classList.contains("cg-v339-pre-lbl-hide") && /gr\u00F6\u00DFen|size|\u00F6l\u00E7\u00FC/i.test(prev.textContent || "")) {
        prev.classList.add("cg-v339-pre-lbl-hide");
      }

      var btnId = "cgV339PreDd_" + key;
      var btn = document.getElementById(btnId);
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.id = btnId;
        btn.className = "cg-v337-mob-dd-btn cg-v339-pre-dd";
        btn.innerHTML = '<span class="dd-left">\uD83D\uDCD0 <span class="dd-dims"></span></span><span class="dd-right"><span class="dd-lbl"></span><span class="dd-arw"></span></span>';
        box.parentElement.insertBefore(btn, box);
        btn.addEventListener("click", function(e){
          e.stopPropagation();
          preOpen[key] = !preOpen[key];
          scheduleRun(10);
        });
      }

      if (box.dataset.v339Bound !== "1") {
        box.dataset.v339Bound = "1";
        box.addEventListener("click", function(e){
          if (e.target && e.target.closest && e.target.closest("button")) {
            preOpen[key] = false;
            scheduleRun(20);
            scheduleRun(90);
          }
        });
      }

      var isOpen = !!preOpen[key];
      if (mob) {
        if (box.classList.contains("cg-v339-pre-collapsed") === isOpen) box.classList.toggle("cg-v339-pre-collapsed", !isOpen);
        if (box.classList.contains("cg-v339-pre-open") !== isOpen) box.classList.toggle("cg-v339-pre-open", isOpen);
        var wantDisp = isOpen ? "grid" : "none";
        if (box.style.getPropertyValue("display") !== wantDisp) box.style.setProperty("display", wantDisp, "important");
        if (btn.style.getPropertyValue("display") !== "flex") btn.style.setProperty("display", "flex", "important");
      } else {
        if (box.classList.contains("cg-v339-pre-collapsed")) box.classList.remove("cg-v339-pre-collapsed");
        if (box.classList.contains("cg-v339-pre-open")) box.classList.remove("cg-v339-pre-open");
        if (box.style.getPropertyValue("display")) box.style.removeProperty("display");
        if (btn.style.getPropertyValue("display") !== "none") btn.style.setProperty("display", "none", "important");
      }

      var dims = getDimsLabel(t.isWorker);
      var sig = dims + "|" + lblTxt + "|" + (isOpen ? "1" : "0");
      if (btn.dataset.v340Sig !== sig) {
        btn.dataset.v340Sig = sig;
        var dEl = btn.querySelector(".dd-dims"), lEl = btn.querySelector(".dd-lbl"), aEl = btn.querySelector(".dd-arw");
        if (dEl) dEl.textContent = dims;
        if (lEl) lEl.textContent = lblTxt;
        if (aEl) aEl.textContent = isOpen ? "\u25B4" : "\u25BE";
      }
    });
  }

  /* 3) MINIMIERTES KUNDEN-DOCK POPUP (1-ZEILIG, EXAKTE PIN-BREITE, 0% ENDLOSSCHLEIFE!) */
  function formatCompactDockPopup(){ if (window.__cgV341OwnsDock) return;
    var dock = document.getElementById("cgWpMultiDock");
    if (!dock || dock.children.length === 0) return;

    var kids = Array.from(dock.children);
    var mainCard = null;
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].querySelector && kids[i].querySelector("img.cg-logo-img, img[src*='logo']")) {
        mainCard = kids[i]; break;
      }
    }
    if (!mainCard) mainCard = kids[kids.length - 1];
    if (!mainCard) return;

    var mr = mainCard.getBoundingClientRect();
    var targetW = Math.round(mr.width);
    if (targetW < 150) return;
    var dockRect = dock.getBoundingClientRect();
    var leftOff = Math.round(mr.left - dockRect.left);

    kids.forEach(function(el){
      if (el === mainCard) return;
      var txt = el.textContent || "";
      if (!/kunden|m\u00FC\u015Fteri|customer|\+ neu|\+ yeni|\+ new/i.test(txt)) return;

      if (!el.classList.contains("cg-v339-dock-pop")) {
        el.classList.remove("cg-v338-dock-pop", "cg-v337-dock-popup");
        el.classList.add("cg-v339-dock-pop");
      }
      var wStr = targetW + "px", lStr = leftOff + "px";
      if (el.dataset.v340Geom !== (wStr + "|" + lStr)) {
        el.dataset.v340Geom = wStr + "|" + lStr;
        el.style.setProperty("width",     wStr,   "important");
        el.style.setProperty("min-width", wStr,   "important");
        el.style.setProperty("max-width", wStr,   "important");
        el.style.setProperty("left",      lStr,   "important");
        el.style.setProperty("right",     "auto", "important");
        el.style.setProperty("transform", "none", "important");
      }

      var head = el.firstElementChild;
      if (head && head.querySelector && head.querySelector("button")) {
        if (!head.classList.contains("cg-v339-dock-head")) {
          head.classList.remove("cg-v338-pop-head");
          head.classList.add("cg-v339-dock-head");
        }
        Array.from(head.querySelectorAll("button")).forEach(function(hb){
          if (hb.dataset.v340Lock === "1") return;
          var ht = (hb.textContent || "").trim();
          if (/sperr|kilit|lock/i.test(ht) || ht.indexOf("\uD83D\uDD12") !== -1) {
            hb.dataset.v340Lock = "1";
            var cleanTitle = ht.replace(/\uD83D\uDD12/g, "").trim() || "Sperren";
            if (hb.title !== cleanTitle) hb.title = cleanTitle;
            if (hb.textContent !== "\uD83D\uDD12") hb.textContent = "\uD83D\uDD12";
            hb.style.setProperty("width", "24px", "important");
            hb.style.setProperty("padding", "0", "important");
          }
        });
        Array.from(head.children).forEach(function(ch){
          if (ch.tagName !== "BUTTON" && !ch.querySelector("button") && !ch.classList.contains("cg-v339-dh-title")) {
            ch.classList.add("cg-v339-dh-title");
          }
        });
      }

      var rows = Array.from(el.children).filter(function(ch){ return ch !== head; });
      if (rows.length === 1 && rows[0].children.length >= 1 && rows[0].querySelectorAll("button").length >= 2) {
        rows = Array.from(rows[0].children);
      }

      rows.forEach(function(row){
        if (row.dataset.v339Done === "1") return;
        row.dataset.v339Done = "1";
        row.classList.remove("cg-v338-pop-row", "cg-v337-laid");
        row.classList.add("cg-v339-dock-row");

        var allCh = Array.from(row.children);
        var leftEls = [], rightEls = [];
        allCh.forEach(function(ch){
          var t = (ch.textContent || "").trim();
          var isBtn = (ch.tagName === "BUTTON");
          var hasBtn = !!(ch.querySelector && ch.querySelector("button"));
          var isOffen = /^(offen|a\u00E7\u0131k|open)$/i.test(t);
          if (isBtn || isOffen) rightEls.push(ch);
          else if (hasBtn) {
            Array.from(ch.children).forEach(function(sub){ rightEls.push(sub); });
            ch.style.display = "none";
          } else {
            leftEls.push(ch);
          }
        });

        if (rightEls.length > 0 && !row.querySelector(".cg-v339-row-r")) {
          var lWrap = document.createElement("div"); lWrap.className = "cg-v339-row-l";
          leftEls.forEach(function(n){ lWrap.appendChild(n); });
          var rWrap = document.createElement("div"); rWrap.className = "cg-v339-row-r";
          rightEls.forEach(function(n){ rWrap.appendChild(n); });
          Array.from(row.children).forEach(function(rem){
            if (rem !== lWrap && rem !== rWrap && rem.children.length === 0 && !(rem.textContent || "").trim()) {
              row.removeChild(rem);
            }
          });
          row.appendChild(lWrap);
          row.appendChild(rWrap);
        }
      });
    });
  }

  /* GEDROSSELTER RUNNER (NEVER FREEZES MAIN THREAD!) */
  var runTimer = 0, isRunning = false;
  function runAllNow(){
    if (isRunning) return;
    isRunning = true;
    try {
      syncPresetsDropdown();
      formatCompactDockPopup();
    } finally {
      isRunning = false;
    }
  }
  function scheduleRun(delayMs){
    if (isRunning) return;
    if (runTimer) return;
    runTimer = setTimeout(function(){
      runTimer = 0;
      runAllNow();
    }, typeof delayMs === "number" ? delayMs : 95);
  }

  function boot(){
    runAllNow();
    var mo = new MutationObserver(function(){ scheduleRun(95); });
    mo.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("input", function(e){
      if (e.target && /^(cgCsLenNum|cgCsWidNum|cgWpLen|cgWpWid)$/.test(e.target.id || "")) {
        scheduleRun(40);
      }
    });
    window.addEventListener("resize", function(){ scheduleRun(80); }, { passive: true });
    setInterval(function(){ scheduleRun(20); }, 2600);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v341-mega.js === */
/* Clean&Go Berlin - v341 Mega-Polish JS (100% freeze-frei, gedrosselt):
   1) Minimiertes Dock-Popup: Status-Punkt (Rot/Gruen) statt "Offen", kleinere Symbole, voller Name
   2) Mobil 3D-Teppich-Skizze einklappbar in Kunden- & Mitarbeiterrechner (inkl. Live-m2-Hinweis)
   3) Adress-Panel (#cgWpAddrPanel) fest in .cg-modal-fixed-top verankern (scrollt nicht mit!)
   4) Cleany-Sprechblase beim Scrollen sanft transparent (Flow), bei Stillstand wieder deckend */
(function(){
  "use strict";
  if (window.__cgV341MegaActive) return;
  window.__cgV341MegaActive = true;
  window.__cgV341OwnsDock   = true;

  function getLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }
  function isMob(){ return (window.innerWidth || 1024) <= 720; }

  /* ================= 1) CLEANY-TEXTBLASE FLOW-TRANSPARENZ BEIM SCROLLEN ================= */
  var scrollFlowTimer = 0;
  function onAnyScroll(){
    var bub = document.getElementById("cgCl21Bub");
    if (!bub) return;
    if (!bub.classList.contains("is-scroll-flow")) bub.classList.add("is-scroll-flow");
    if (scrollFlowTimer) clearTimeout(scrollFlowTimer);
    scrollFlowTimer = setTimeout(function(){
      scrollFlowTimer = 0;
      var b2 = document.getElementById("cgCl21Bub");
      if (b2) b2.classList.remove("is-scroll-flow");
    }, 360);
  }
  window.addEventListener("scroll", onAnyScroll, { passive: true });
  document.addEventListener("wheel", onAnyScroll, { passive: true });
  document.addEventListener("touchmove", onAnyScroll, { passive: true });

  /* ================= 2) ADRESS-PANEL FEST IN .CG-MODAL-FIXED-TOP VERANKERN ================= */
  function pinAddressPanelToHeader(){
    var modal = document.getElementById("cgWorkerProModal");
    if (!modal) return;
    var fixedTop = modal.querySelector(".cg-modal-fixed-top");
    var addrPanel = document.getElementById("cgWpAddrPanel");
    if (!fixedTop || !addrPanel) return;
    if (addrPanel.parentElement !== fixedTop) {
      fixedTop.appendChild(addrPanel);
    }
  }

  /* ================= 3) MOBIL 3D-TEPPICH-KARTE EINKLAPPBAR (KUNDEN- & MITARBEITERRECHNER) ================= */
  var view3dOpen = { cs: false, wp: false };

  function find3dCardContainer(stageId, resetBtnId, forbiddenInputId){
    var st = document.getElementById(stageId);
    if (!st) return null;
    var cur = st;
    for (var depth = 0; depth < 4; depth++) {
      var p = cur.parentElement;
      if (!p || p === document.body) break;
      if (p.querySelector && p.querySelector("#" + forbiddenInputId)) break;
      cur = p;
      if (cur.querySelector && cur.querySelector("#" + resetBtnId)) {
        /* Falls direkt umschlossen mit Reset-Button und Rahmen -> perfekte 3D-Card gefunden! */
        if (cur.offsetHeight > 100 || cur.classList.contains("cg-v341-3d-collapsed")) return cur;
      }
    }
    return cur;
  }

  function readLiveM2(box){
    if (!box) return "";
    var txt = box.textContent || "";
    var m = txt.match(/=\s*([0-9]+(?:[.,][0-9]+)?\s*m\u00B2)/i) || txt.match(/([0-9]+(?:[.,][0-9]+)?\s*m\u00B2)/i);
    return m ? m[1].trim() : "";
  }

  function sync3dCollapsible(key, stageId, resetBtnId, forbiddenInputId){ if (window.__cgV343OwnsAccordions) return;
    var box = find3dCardContainer(stageId, resetBtnId, forbiddenInputId);
    if (!box || !box.parentElement) return;
    if (box.getAttribute("data-v341-3d-box") !== "1") box.setAttribute("data-v341-3d-box", "1");

    var btnId = "cgV341_3dTog_" + key;
    var btn = document.getElementById(btnId);
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = btnId;
      btn.className = "cg-v341-3d-toggle";
      btn.innerHTML =
        '<span class="cg-v341-3d-l">\uD83E\uDDCA <span class="t-lbl"></span> <span class="cg-v341-3d-m2"></span></span>' +
        '<span class="cg-v341-3d-r"><span class="t-hint"></span><span class="t-arw"></span></span>';
      box.parentElement.insertBefore(btn, box);
      btn.addEventListener("click", function(e){
        e.stopPropagation();
        view3dOpen[key] = !view3dOpen[key];
        scheduleRun(10);
      });
    }

    var mob = isMob();
    var isOpen = !!view3dOpen[key];
    if (mob) {
      if (box.classList.contains("cg-v341-3d-collapsed") === isOpen) {
        box.classList.toggle("cg-v341-3d-collapsed", !isOpen);
      }
      var wantDisp = isOpen ? "" : "none";
      if (wantDisp === "none") {
        if (box.style.getPropertyValue("display") !== "none") box.style.setProperty("display", "none", "important");
      } else {
        if (box.style.getPropertyValue("display") === "none") box.style.removeProperty("display");
      }
      if (btn.style.getPropertyValue("display") !== "flex") btn.style.setProperty("display", "flex", "important");
    } else {
      if (box.classList.contains("cg-v341-3d-collapsed")) box.classList.remove("cg-v341-3d-collapsed");
      if (box.style.getPropertyValue("display") === "none") box.style.removeProperty("display");
      if (btn.style.getPropertyValue("display") !== "none") btn.style.setProperty("display", "none", "important");
    }

    var lg = getLang();
    var L = lg === "tr"
      ? { lbl: "3D Hal\u0131", open: "G\u00F6rmek i\u00E7in dokun", close: "Gizle" }
      : (lg === "en"
        ? { lbl: "3D Rug View", open: "Tap to preview", close: "Hide" }
        : { lbl: "3D-Darstellung", open: "Tippen zum Ansehen", close: "Einklappen" });
    var m2 = readLiveM2(box);
    var sig = L.lbl + "|" + m2 + "|" + (isOpen ? "1" : "0");
    if (btn.dataset.v341Sig !== sig) {
      btn.dataset.v341Sig = sig;
      var lEl = btn.querySelector(".t-lbl"), mEl = btn.querySelector(".cg-v341-3d-m2"), hEl = btn.querySelector(".t-hint"), aEl = btn.querySelector(".t-arw");
      if (lEl) lEl.textContent = L.lbl;
      if (mEl) { mEl.textContent = m2; mEl.style.display = m2 ? "inline-block" : "none"; }
      if (hEl) hEl.textContent = isOpen ? L.close : L.open;
      if (aEl) aEl.textContent = isOpen ? "\u25B4" : "\u25BE";
    }
  }

  /* ================= 4) MINIMIERTES KUNDEN-DOCK POPUP: PUNKT STATT "OFFEN", VOLLER NAME ================= */
  function syncDockPopupV341(){
    var dock = document.getElementById("cgWpMultiDock");
    if (!dock || dock.children.length === 0) return;

    var kids = Array.from(dock.children);
    var mainCard = null;
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].querySelector && kids[i].querySelector("img.cg-logo-img, img[src*='logo']")) { mainCard = kids[i]; break; }
    }
    if (!mainCard) mainCard = kids[kids.length - 1];
    if (!mainCard) return;

    var mr = mainCard.getBoundingClientRect();
    var targetW = Math.round(mr.width);
    if (targetW < 150) return;
    var dockRect = dock.getBoundingClientRect();
    var leftOff = Math.round(mr.left - dockRect.left);

    kids.forEach(function(el){
      if (el === mainCard) return;
      var txt = el.textContent || "";
      if (!/kunden|m\u00FC\u015Fteri|customer|\+ neu|\+ yeni|\+ new/i.test(txt)) return;

      if (!el.classList.contains("cg-v341-dock-pop")) {
        el.classList.remove("cg-v339-dock-pop", "cg-v338-dock-pop", "cg-v337-dock-popup");
        el.classList.add("cg-v341-dock-pop");
      }
      var wStr = targetW + "px", lStr = leftOff + "px";
      if (el.dataset.v341Geom !== (wStr + "|" + lStr)) {
        el.dataset.v341Geom = wStr + "|" + lStr;
        el.style.setProperty("width",     wStr,   "important");
        el.style.setProperty("min-width", wStr,   "important");
        el.style.setProperty("max-width", wStr,   "important");
        el.style.setProperty("left",      lStr,   "important");
        el.style.setProperty("right",     "auto", "important");
        el.style.setProperty("transform", "none", "important");
      }

      var head = el.firstElementChild;
      if (head && head.querySelector && head.querySelector("button")) {
        if (!head.classList.contains("cg-v341-dock-head")) {
          head.classList.remove("cg-v339-dock-head", "cg-v338-pop-head");
          head.classList.add("cg-v341-dock-head");
        }
        Array.from(head.querySelectorAll("button")).forEach(function(hb){
          if (hb.dataset.v341Lock === "1") return;
          var ht = (hb.textContent || "").trim();
          if (/sperr|kilit|lock/i.test(ht) || ht.indexOf("\uD83D\uDD12") !== -1) {
            hb.dataset.v341Lock = "1";
            hb.title = ht.replace(/\uD83D\uDD12/g, "").trim() || "Sperren";
            hb.textContent = "\uD83D\uDD12";
            hb.style.setProperty("width", "22px", "important");
            hb.style.setProperty("padding", "0", "important");
          }
        });
        Array.from(head.children).forEach(function(ch){
          if (ch.tagName !== "BUTTON" && !ch.querySelector("button") && !ch.classList.contains("cg-v341-dh-title")) {
            ch.classList.add("cg-v341-dh-title");
          }
        });
      }

      var rows = Array.from(el.children).filter(function(ch){ return ch !== head; });
      if (rows.length === 1 && rows[0].children.length >= 1 && rows[0].querySelectorAll("button").length >= 2) {
        rows = Array.from(rows[0].children);
      }

      rows.forEach(function(row){ if (document.getElementById("cgFlowStackMenu") && document.getElementById("cgFlowStackMenu").classList.contains("cg-fs447-pro")) return; 
        if (row.dataset.v341Done === "1") return;
        row.dataset.v341Done = "1";
        row.classList.remove("cg-v339-dock-row", "cg-v338-pop-row", "cg-v337-laid");
        row.classList.add("cg-v341-dock-row");

        var allCh = Array.from(row.children);
        var leftEls = [], rightEls = [];
        var isDoneStatus = false;
        var statusTitle = "Offen";

        function inspectNodeForRight(node){
          var t = (node.textContent || "").trim();
          if (node.tagName === "BUTTON") { rightEls.push(node); return true; }
          if (/^(offen|a\u00E7\u0131k|open|erledigt|bitti|done|fertig|gespeichert)$/i.test(t)) {
            isDoneStatus = /^(erledigt|bitti|done|fertig|gespeichert)$/i.test(t);
            statusTitle = t;
            node.style.display = "none";
            return true;
          }
          return false;
        }

        allCh.forEach(function(ch){
          if (inspectNodeForRight(ch)) return;
          if (ch.querySelector && ch.querySelector("button")) {
            Array.from(ch.children).forEach(function(sub){
              if (!inspectNodeForRight(sub)) leftEls.push(sub);
            });
            ch.style.display = "none";
          } else {
            leftEls.push(ch);
          }
        });

        /* Auch innerhalb von leftEls pruefen, ob ein verstecktes "Offen"-Label mit drin war */
        var lWrap = document.createElement("div"); lWrap.className = "cg-v341-row-l";
        leftEls.forEach(function(n){ lWrap.appendChild(n); });

        var rWrap = document.createElement("div"); rWrap.className = "cg-v341-row-r";
        var dot = document.createElement("span");
        dot.className = "cg-v341-st-dot" + (isDoneStatus ? " is-done" : "");
        dot.title = statusTitle;
        dot.setAttribute("aria-label", statusTitle);
        rWrap.appendChild(dot);
        rightEls.forEach(function(n){ rWrap.appendChild(n); });

        Array.from(row.children).forEach(function(rem){
          if (rem !== lWrap && rem !== rWrap && rem.style.display === "none") {
            /* verstecktes Alt-Element sauber belassen oder entfernen wenn leer */
            if (rem.children.length === 0) row.removeChild(rem);
          }
        });
        row.appendChild(lWrap);
        row.appendChild(rWrap);
      });
    });
  }

  /* ================= GEDROSSELTER RUNNER (0% FREEZE) ================= */
  var runT = 0, running = false;
  function runNow(){
    if (running) return;
    running = true;
    try {
      pinAddressPanelToHeader();
      sync3dCollapsible("cs", "cgCsModalStage", "cgCsReset3D", "cgCsLenNum");
      sync3dCollapsible("wp", "cgWp3DStage",    "cgWpReset3D", "cgWpLen");
      syncDockPopupV341();
    } finally {
      running = false;
    }
  }
  function scheduleRun(ms){
    if (running || runT) return;
    runT = setTimeout(function(){ runT = 0; runNow(); }, typeof ms === "number" ? ms : 90);
  }

  function boot(){
    runNow();
    var mo = new MutationObserver(function(){ scheduleRun(90); });
    mo.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("input", function(e){
      if (e.target && /^(cgCsLenNum|cgCsWidNum|cgWpLen|cgWpWid)$/.test(e.target.id || "")) scheduleRun(50);
    });
    window.addEventListener("resize", function(){ scheduleRun(80); }, { passive: true });
    setInterval(function(){ scheduleRun(20); }, 2900);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v342-mega.js === */
/* Clean&Go Berlin - v342 Mega-Polish JS:
   Extras / Zusatzleistungen (Fleckenschutz, Geruch & Haare, Milbenschutz, Fransenpflege, Mottenschutz, Desinfektion)
   auf Mobil einklappbar mit auffaelligem Hinweis-Balken + Live-Zaehler & Preis in Kunden- & Mitarbeiterrechner (DE/TR/EN). */
(function(){
  "use strict";
  if (window.__cgV342MegaActive) return;
  window.__cgV342MegaActive = true;

  function getLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }
  function isMob(){ return (window.innerWidth || 1024) <= 720; }

  var exOpen = { cs: false, wp: false };

  function findExtrasContainer(modalId){
    var m = document.getElementById(modalId);
    if (!m) return null;
    /* Direkte Suche nach Checkboxen fuer Zusatzleistungen (Fleckenschutz / Mottenschutz / data-extra) */
    var chks = Array.from(m.querySelectorAll("input[type='checkbox']")).filter(function(inp){
      var lb = inp.closest("label") || inp.parentElement;
      var tx = (lb ? lb.textContent : "") || "";
      return /flecken|motten|milben|fransen|desinfek|leke|g\u00FCve|stain|moth|\+\s*1[58]\s*\u20AC|\+\s*20\s*\u20AC/i.test(tx);
    });
    if (chks.length < 3) return null;
    /* Gemeinsamen direkten Listen-Container der 6 Extras finden */
    var firstItem = chks[0].closest("label") || chks[0].parentElement;
    var box = firstItem ? firstItem.parentElement : null;
    if (!box || box === m) return null;
    return { box: box, chks: chks };
  }

  function summarizeExtras(chks, lg){
    var count = 0, sumEur = 0;
    chks.forEach(function(inp){
      if (!inp.checked) return;
      count++;
      var lb = inp.closest("label") || inp.parentElement;
      var m = ((lb ? lb.textContent : "") || "").match(/\+\s*(\d+)/);
      if (m) sumEur += Number(m[1] || 0);
    });
    if (lg === "tr") {
      return {
        hasSel: count > 0,
        left: count > 0 ? (count + " Ek Hizmet (+" + sumEur + " \u20AC)") : "Ek Hizmetler (Leke, G\u00FCve\u2026)",
        rightClosed: count > 0 ? "De\u011Fi\u015Ftir" : "Se\u00E7",
        rightOpen: "Kapat"
      };
    }
    if (lg === "en") {
      return {
        hasSel: count > 0,
        left: count > 0 ? (count + " Extras (+\u20AC" + sumEur + ")") : "Extras (Stain, Moth Guard\u2026)",
        rightClosed: count > 0 ? "Edit" : "Select",
        rightOpen: "Hide"
      };
    }
    return {
      hasSel: count > 0,
      left: count > 0 ? (count + " Extras (+" + sumEur + " \u20AC)") : "Extras (Fleckenschutz, Motten\u2026)",
      rightClosed: count > 0 ? "\u00C4ndern" : "W\u00E4hlen",
      rightOpen: "Einklappen"
    };
  }

  function syncExtrasModal(key, modalId){ if (window.__cgV343OwnsAccordions) return;
    var found = findExtrasContainer(modalId);
    if (!found || !found.box || !found.box.parentElement) return;
    var box = found.box, chks = found.chks;
    if (box.getAttribute("data-v342-ex-box") !== "1") box.setAttribute("data-v342-ex-box", "1");

    /* Vorangehendes Label ("Zusatzleistungen:") auf Mobil ausblenden */
    var prev = box.previousElementSibling;
    if (prev && !prev.classList.contains("cg-v342-ex-toggle") && !prev.classList.contains("cg-v342-ex-lbl-hide") && /zusatz|extra|ek hizmet/i.test(prev.textContent || "")) {
      prev.classList.add("cg-v342-ex-lbl-hide");
    }

    var btnId = "cgV342ExTog_" + key;
    var btn = document.getElementById(btnId);
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = btnId;
      btn.className = "cg-v342-ex-toggle";
      btn.innerHTML =
        '<span class="cg-v342-ex-l">\u2728 <span class="ex-l-txt"></span></span>' +
        '<span class="cg-v342-ex-r"><span class="ex-r-txt"></span><span class="ex-r-arw"></span></span>';
      box.parentElement.insertBefore(btn, box);
      btn.addEventListener("click", function(e){
        e.stopPropagation();
        exOpen[key] = !exOpen[key];
        scheduleRun(10);
      });
    }

    if (box.dataset.v342Bound !== "1") {
      box.dataset.v342Bound = "1";
      box.addEventListener("change", function(){ scheduleRun(20); });
    }

    var mob = isMob(), isOpen = !!exOpen[key];
    if (mob) {
      if (box.classList.contains("cg-v342-ex-collapsed") === isOpen) box.classList.toggle("cg-v342-ex-collapsed", !isOpen);
      if (box.classList.contains("cg-v342-ex-open") !== isOpen) box.classList.toggle("cg-v342-ex-open", isOpen);
      var wantDisp = isOpen ? "" : "none";
      if (wantDisp === "none") {
        if (box.style.getPropertyValue("display") !== "none") box.style.setProperty("display", "none", "important");
      } else {
        if (box.style.getPropertyValue("display") === "none") box.style.removeProperty("display");
      }
      if (btn.style.getPropertyValue("display") !== "flex") btn.style.setProperty("display", "flex", "important");
    } else {
      if (box.classList.contains("cg-v342-ex-collapsed")) box.classList.remove("cg-v342-ex-collapsed");
      if (box.classList.contains("cg-v342-ex-open")) box.classList.remove("cg-v342-ex-open");
      if (box.style.getPropertyValue("display") === "none") box.style.removeProperty("display");
      if (btn.style.getPropertyValue("display") !== "none") btn.style.setProperty("display", "none", "important");
    }

    var info = summarizeExtras(chks, getLang());
    var sig = info.left + "|" + (info.hasSel ? "1" : "0") + "|" + (isOpen ? "1" : "0");
    if (btn.dataset.v342Sig !== sig) {
      btn.dataset.v342Sig = sig;
      btn.classList.toggle("has-sel", info.hasSel);
      var lEl = btn.querySelector(".ex-l-txt"), rEl = btn.querySelector(".ex-r-txt"), aEl = btn.querySelector(".ex-r-arw");
      if (lEl) lEl.textContent = info.left;
      if (rEl) rEl.textContent = isOpen ? info.rightOpen : info.rightClosed;
      if (aEl) aEl.textContent = isOpen ? "\u25B4" : "\u25BE";
    }
  }

  var runT = 0, running = false;
  function runNow(){
    if (running) return;
    running = true;
    try {
      syncExtrasModal("cs", "cgCarpetSketchModal");
      syncExtrasModal("wp", "cgWorkerProModal");
    } finally {
      running = false;
    }
  }
  function scheduleRun(ms){
    if (running || runT) return;
    runT = setTimeout(function(){ runT = 0; runNow(); }, typeof ms === "number" ? ms : 95);
  }

  function boot(){
    runNow();
    var mo = new MutationObserver(function(){ scheduleRun(95); });
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", function(){ scheduleRun(80); }, { passive: true });
    setInterval(function(){ scheduleRun(20); }, 2900);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v343-mega.js === */
/* Clean&Go Berlin - v343 Unified Mobile Accordion Controller (0% Freeze, 0% Springen):
   Steuert alle 4 Mobil-Balken in exakter Reihenfolge fuer Kunden- & Multi-Angebotsrechner:
   1) Teppichart (#cgCsTypePills / #cgWpTypePills)
   2) 3D-Darstellung (.cg-cs-stage-wrap / #cgWp3DStage-Card)
   3) Typische Groessen (#cgCsPresets / #cgWpPresets)
   4) Extras (#cgCsExtrasGrid / #cgWpExtrasGrid) -> garantiert DIREKT UNTER Typische Groessen! */
(function(){
  "use strict";
  if (window.__cgV343MegaActive) return;
  window.__cgV343MegaActive       = true;
  window.__cgV343OwnsAccordions   = true;

  function getLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }

  var openSt = {
    cs_type: false, wp_type: false,
    cs_3d:   false, wp_3d:   false,
    cs_pre:  false, wp_pre:  false,
    cs_ex:   false, wp_ex:   false
  };

  /* Alte ueberfluessige Toggle-Buttons aus v337/v339/v341/v342 einmalig aufraeumen */
  function cleanupLegacyToggles(){
    var sels = [
      "#cgCsTypePills_v337MobDd", "#cgWpTypePills_v337MobDd",
      ".cg-v338-pre-dd", ".cg-v339-pre-dd",
      ".cg-v341-3d-toggle", ".cg-v342-ex-toggle"
    ];
    document.querySelectorAll(sels.join(",")).forEach(function(el){
      if (el.parentElement) el.parentElement.removeChild(el);
    });
  }

  function ensureBtn(id, parent, beforeNode, onClick, extraCls){
    var btn = document.getElementById(id);
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = id;
      btn.className = "cg-v343-acc-btn" + (extraCls ? (" " + extraCls) : "");
      btn.innerHTML =
        '<span class="cg-v343-acc-l"><span class="a-ico"></span><span class="a-ltxt"></span><span class="cg-v343-acc-badge" style="display:none"></span></span>' +
        '<span class="cg-v343-acc-r"><span class="a-rtxt"></span><span class="a-arw"></span></span>';
      btn.addEventListener("click", function(e){ e.stopPropagation(); onClick(); });
    }
    if (parent && (btn.parentElement !== parent || btn.nextElementSibling !== beforeNode)) {
      parent.insertBefore(btn, beforeNode);
    }
    return btn;
  }

  function setBtnState(btn, ico, ltxt, badge, rtxt, isOpen, hasSel){
    var sig = ico + "|" + ltxt + "|" + badge + "|" + rtxt + "|" + (isOpen ? "1" : "0") + "|" + (hasSel ? "1" : "0");
    if (btn.dataset.v343Sig === sig) return;
    btn.dataset.v343Sig = sig;
    btn.classList.toggle("has-sel", !!hasSel);
    var iE = btn.querySelector(".a-ico"), lE = btn.querySelector(".a-ltxt"), bE = btn.querySelector(".cg-v343-acc-badge"),
        rE = btn.querySelector(".a-rtxt"), aE = btn.querySelector(".a-arw");
    if (iE) iE.textContent = ico;
    if (lE) lE.textContent = ltxt;
    if (bE) { bE.textContent = badge || ""; bE.style.display = badge ? "inline-block" : "none"; }
    if (rE) rE.textContent = rtxt;
    if (aE) aE.textContent = isOpen ? "\u25B4" : "\u25BE";
  }

  /* 1) TEPPICHART */
  function syncType(key, pillsId){
    var pills = document.getElementById(pillsId);
    if (!pills || !pills.parentElement) return;
    var act = pills.querySelector(".cg-cs-tpill.is-active") || pills.querySelector(".cg-cs-tpill");
    if (!act) return;
    var btn = ensureBtn("cgV343Type_" + key, pills.parentElement, pills, function(){
      openSt[key] = !openSt[key];
      runNow();
    });
    if (pills.dataset.v343Bound !== "1") {
      pills.dataset.v343Bound = "1";
      pills.addEventListener("click", function(e){
        if (e.target && e.target.closest && e.target.closest(".cg-cs-tpill")) {
          openSt[key] = false;
          setTimeout(runNow, 25);
        }
      });
    }
    var isOpen = !!openSt[key];
    pills.classList.toggle("cg-v343-open", isOpen);
    pills.classList.remove("cg-v337-mob-collapsed");
    var lg = getLang();
    var rLbl = lg === "tr" ? "Hal\u0131 T\u00FCr\u00FC" : (lg === "en" ? "Carpet Type" : "Teppichart");
    setBtnState(btn, "\uD83E\uDDF6", (act.textContent || "").trim(), "", rLbl, isOpen, false);
  }

  /* 2) 3D-DARSTELLUNG */
  function find3dBox(stageId, resetId, forbidId){
    var st = document.getElementById(stageId);
    if (!st) return null;
    var wrap = st.closest(".cg-cs-stage-wrap");
    if (wrap) return wrap;
    var cur = st;
    for (var i = 0; i < 4; i++) {
      var p = cur.parentElement;
      if (!p || p === document.body) break;
      if (p.querySelector && p.querySelector("#" + forbidId)) break;
      cur = p;
      if (cur.querySelector && cur.querySelector("#" + resetId)) return cur;
    }
    return cur;
  }

  function sync3d(key, stageId, resetId, forbidId){
    var box = find3dBox(stageId, resetId, forbidId);
    if (!box || !box.parentElement) return;
    if (box.getAttribute("data-v343-3d") !== "1") box.setAttribute("data-v343-3d", "1");
    box.classList.remove("cg-v341-3d-collapsed");
    if (box.style.getPropertyValue("display") === "none") box.style.removeProperty("display");

    /* MULTI-ANGEBOTSRECHNER (wp_3d): Auf Mobil DIREKT UNTER Maschinenteppich (#cgWpTypePills) platzieren,
       auf Desktop sauber am urspruenglichen Platz (Home-Marker) belassen! */
    if (key === "wp_3d") {
      var home = document.getElementById("cgV344Wp3dHome");
      if (!home) {
        home = document.createElement("span");
        home.id = "cgV344Wp3dHome";
        home.style.display = "none";
        box.parentElement.insertBefore(home, box);
      }
      var mobNow = (window.innerWidth || 1024) <= 720;
      var wpPills = document.getElementById("cgWpTypePills");
      if (mobNow && wpPills && wpPills.parentElement) {
        if (box.parentElement !== wpPills.parentElement || wpPills.nextElementSibling !== document.getElementById("cgV343_3d_wp_3d")) {
          var afterPills = wpPills.nextSibling;
          wpPills.parentElement.insertBefore(box, afterPills);
        }
      } else if (!mobNow && home.parentElement) {
        if (box.parentElement !== home.parentElement) {
          home.parentElement.insertBefore(box, home.nextSibling);
        }
      }
    }

    var btn = ensureBtn("cgV343_3d_" + key, box.parentElement, box, function(){
      openSt[key] = !openSt[key];
      runNow();
    }, "is-accent");
    var isOpen = !!openSt[key];
    box.classList.toggle("cg-v343-open", isOpen);

    var m = (box.textContent || "").match(/=\s*([0-9]+(?:[.,][0-9]+)?\s*m\u00B2)/i) || (box.textContent || "").match(/([0-9]+(?:[.,][0-9]+)?\s*m\u00B2)/i);
    var m2 = m ? m[1].trim() : "";
    var lg = getLang();
    var L = lg === "tr" ? { l: "3D Hal\u0131", o: "G\u00F6rmek i\u00E7in dokun", c: "Gizle" }
          : (lg === "en" ? { l: "3D Rug View", o: "Tap to preview", c: "Hide" }
                         : { l: "3D-Darstellung", o: "Tippen zum Ansehen", c: "Einklappen" });
    setBtnState(btn, "\uD83E\uDDCA", L.l, m2, isOpen ? L.c : L.o, isOpen, false);
  }

  /* 3) TYPISCHE GROESSEN */
  function readDims(isWorker){
    var lE = document.getElementById(isWorker ? "cgWpLen" : "cgCsLenNum");
    var wE = document.getElementById(isWorker ? "cgWpWid" : "cgCsWidNum");
    var l = lE ? String(lE.value || "").replace(".", ",") : "";
    var w = wE ? String(wE.value || "").replace(".", ",") : "";
    var wVis = wE && wE.offsetParent !== null;
    if (l && w && wVis) return l + " \u00D7 " + w + " m";
    if (l) return "\u00D8 " + l + " m";
    return "2,5 \u00D7 1,8 m";
  }

  function syncPresets(key, presetsId, isWorker){
    var box = document.getElementById(presetsId);
    if (!box || !box.parentElement) return;
    box.classList.remove("cg-v339-pre-collapsed", "cg-v339-pre-open", "cg-v338-pre-collapsed", "cg-v338-pre-open");
    if (box.style.getPropertyValue("display")) box.style.removeProperty("display");

    var btn = ensureBtn("cgV343Pre_" + key, box.parentElement, box, function(){
      openSt[key] = !openSt[key];
      runNow();
    });
    if (box.dataset.v343Bound !== "1") {
      box.dataset.v343Bound = "1";
      box.addEventListener("click", function(e){
        if (e.target && e.target.closest && e.target.closest("button")) {
          openSt[key] = false;
          setTimeout(runNow, 25);
          setTimeout(runNow, 80);
        }
      });
    }
    var isOpen = !!openSt[key];
    box.classList.toggle("cg-v343-open", isOpen);
    var lg = getLang();
    var rLbl = lg === "tr" ? "Standart \u00D6l\u00E7\u00FCler" : (lg === "en" ? "Common Sizes" : "Typische Gr\u00F6\u00DFen");
    setBtnState(btn, "\uD83D\uDCD0", readDims(isWorker), "", rLbl, isOpen, false);
  }

  /* 4) EXTRAS / ZUSATZLEISTUNGEN (EXAKT DIREKT UEBER #cgCsExtrasGrid & #cgWpExtrasGrid -> IMMER UNTER TYPISCHE GROESSEN!) */
  function syncExtras(key, gridId){
    var grid = document.getElementById(gridId);
    if (!grid || !grid.parentElement) return;
    grid.classList.remove("cg-v342-ex-collapsed", "cg-v342-ex-open");
    if (grid.style.getPropertyValue("display")) grid.style.removeProperty("display");
    if (grid.parentElement.classList.contains("cg-cs-dim-card")) {
      grid.parentElement.classList.add("cg-v343-ex-card");
    }

    var btn = ensureBtn("cgV343Ex_" + key, grid.parentElement, grid, function(){
      openSt[key] = !openSt[key];
      runNow();
    });
    if (grid.dataset.v343Bound !== "1") {
      grid.dataset.v343Bound = "1";
      grid.addEventListener("change", function(){ setTimeout(runNow, 20); });
    }

    var isOpen = !!openSt[key];
    grid.classList.toggle("cg-v343-open", isOpen);

    var chks = Array.from(grid.querySelectorAll("input[type='checkbox']"));
    var cnt = 0, sum = 0;
    chks.forEach(function(inp){
      if (!inp.checked) return;
      cnt++;
      var lb = inp.closest("label") || inp.parentElement;
      var m = ((lb ? lb.textContent : "") || "").match(/\+\s*(\d+)/);
      if (m) sum += Number(m[1] || 0);
    });
    var lg = getLang();
    var lTxt, rTxt;
    if (lg === "tr") {
      lTxt = cnt > 0 ? (cnt + " Ek Hizmet (+" + sum + " \u20AC)") : "Extras (Leke, G\u00FCve\u2026)";
      rTxt = isOpen ? "Kapat" : (cnt > 0 ? "De\u011Fi\u015Ftir" : "Se\u00E7");
    } else if (lg === "en") {
      lTxt = cnt > 0 ? (cnt + " Extras (+\u20AC" + sum + ")") : "Extras (Stain, Moth Guard\u2026)";
      rTxt = isOpen ? "Hide" : (cnt > 0 ? "Edit" : "Select");
    } else {
      lTxt = cnt > 0 ? (cnt + " Extras (+" + sum + " \u20AC)") : "Extras (Fleckenschutz, Motten\u2026)";
      rTxt = isOpen ? "Einklappen" : (cnt > 0 ? "\u00C4ndern" : "W\u00E4hlen");
    }
    setBtnState(btn, "\u2728", lTxt, "", rTxt, isOpen, cnt > 0);
  }

  /* GEDROSSELTER + SOFORT-SYNCHRONER RUNNER (0% FREEZE, 0% SPRINGEN!) */
  var tId = 0, busy = false;
  function runNow(){
    if (busy) return;
    busy = true;
    try {
      cleanupLegacyToggles();
      syncType("cs_type", "cgCsTypePills");
      syncType("wp_type", "cgWpTypePills");
      sync3d("cs_3d", "cgCsModalStage", "cgCsReset3D", "cgCsLenNum");
      sync3d("wp_3d", "cgWp3DStage",    "cgWpReset3D", "cgWpLen");
      syncPresets("cs_pre", "cgCsPresets", false);
      syncPresets("wp_pre", "cgWpPresets", true);
      syncExtras("cs_ex", "cgCsExtrasGrid");
      syncExtras("wp_ex", "cgWpExtrasGrid");
    } finally {
      busy = false;
    }
  }
  function scheduleRun(ms){
    if (busy || tId) return;
    tId = setTimeout(function(){ tId = 0; runNow(); }, typeof ms === "number" ? ms : 60);
  }

  function boot(){
    runNow();
    var mo = new MutationObserver(function(){ scheduleRun(60); });
    mo.observe(document.body, { childList: true, subtree: true });
    /* Sofort synchron laufen, wenn Rechner geoeffnet wird (kein 100ms-Sprung!) */
    document.addEventListener("click", function(e){
      if (e.target && e.target.closest && e.target.closest(".cg-cs-row-btn, #cgFlowLogoOpen, #cgFlowMaxBtn, [data-fs-open]")) {
        setTimeout(runNow, 0);
        requestAnimationFrame(runNow);
      }
    }, true);
    document.addEventListener("input", function(e){
      if (e.target && /^(cgCsLenNum|cgCsWidNum|cgWpLen|cgWpWid)$/.test(e.target.id || "")) scheduleRun(30);
    });
    window.addEventListener("resize", function(){ scheduleRun(60); }, { passive: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v344-mega.js === */
/* Clean&Go Berlin - v347 Kundenliste PDF / Echte A4-Druckvorschau:
   - Werkzeugleiste (Suche, Drucken/PDF, Schliessen) liegt KOMPLETT AUSSERHALB des Papierblatts!
   - Darunter: echtes helles A4-Querformat-Blatt mit reinem Clean&Go-Design (1 Kunde = 1 Zeile, keine Buttons im Blatt!)
   - IMMER helles Papier-Design (unabhaengig vom Dunkelmodus der Hauptseite), DE / TR / EN, Popup-Blocker-Fallback */
(function(){
  "use strict";
  if (window.__cgV344MegaActive) return;
  window.__cgV344MegaActive = true;

  var PDF_I18N = {
    de: {
      docTitle: "Clean&Go Berlin \u2013 Kundenliste",
      sub: "Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 Berlin",
      previewTag: "A4-Querformat \u00B7 Druckvorschau",
      countLbl: "Kunden",
      createdLbl: "Stand",
      filterLbl: "Filter",
      btnPrint: "\uD83D\uDDA8\uFE0F Drucken / PDF",
      btnClose: "\u2715 Schlie\u00DFen",
      searchPh: "Liste filtern...",
      empty: "Keine Kunden zum Drucken vorhanden.",
      foot: "Clean&Go Berlin \u00B7 www.cleanandgo-berlin.de \u00B7 Interne Kunden\u00FCbersicht",
      cols: { nr: "#", name: "Kunde", phone: "Telefon / WA", addr: "Adresse", info: "Auftrag / Notiz", price: "Preis" }
    },
    tr: {
      docTitle: "Clean&Go Berlin \u2013 M\u00FC\u015Fteri Listesi",
      sub: "Sahibi Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 Berlin",
      previewTag: "A4 Yatay \u00B7 Bask\u0131 \u00D6nizleme",
      countLbl: "M\u00FC\u015Fteri",
      createdLbl: "Tarih",
      filterLbl: "Filtre",
      btnPrint: "\uD83D\uDDA8\uFE0F Yazd\u0131r / PDF",
      btnClose: "\u2715 Kapat",
      searchPh: "Listede ara...",
      empty: "Yazd\u0131r\u0131lacak m\u00FC\u015Fteri bulunamad\u0131.",
      foot: "Clean&Go Berlin \u00B7 www.cleanandgo-berlin.de \u00B7 \u0130\u00E7 M\u00FC\u015Fteri \u00D6zeti",
      cols: { nr: "#", name: "M\u00FC\u015Fteri", phone: "Telefon / WA", addr: "Adres", info: "\u0130\u015F / Not", price: "Fiyat" }
    },
    en: {
      docTitle: "Clean&Go Berlin \u2013 Customer List",
      sub: "Owner Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 Berlin",
      previewTag: "A4 Landscape \u00B7 Print Preview",
      countLbl: "Customers",
      createdLbl: "Generated",
      filterLbl: "Filter",
      btnPrint: "\uD83D\uDDA8\uFE0F Print / Save PDF",
      btnClose: "\u2715 Close",
      searchPh: "Filter list...",
      empty: "No customers available to print.",
      foot: "Clean&Go Berlin \u00B7 www.cleanandgo-berlin.de \u00B7 Internal Customer Overview",
      cols: { nr: "#", name: "Customer", phone: "Phone / WA", addr: "Address", info: "Order / Note", price: "Price" }
    }
  };

  function esc(s){
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function getLogoAbs(){
    try {
      var img = document.querySelector("#cgAufbauSplash img, header img[src*='logo'], img.cg-logo-img");
      if (img && img.src) return img.src;
      return new URL("./assets/logo.png?v=427", window.location.href).href;
    } catch (_) { return ""; }
  }

  function formatStamp(lg){
    try {
      var loc = lg === "tr" ? "tr-TR" : (lg === "en" ? "en-GB" : "de-DE");
      return new Date().toLocaleString(loc, { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch (_) { return ""; }
  }

  function buildCustomerPdfHtml(list, lang, queryText, isFallback){
    var lg = (lang === "tr" || lang === "en") ? lang : "de";
    var tr = PDF_I18N[lg] || PDF_I18N.de;
    var logoUrl = getLogoAbs();
    var arr = Array.isArray(list) ? list : [];

    var rowsHtml = arr.map(function(c, idx){
      var nm = String(c.customer || [c.firstName, c.lastName].filter(Boolean).join(" ") || "\u2014").trim();
      if (c.customerNo) nm += " (" + c.customerNo + ")";
      var p1 = String(c.phone || "").trim();
      var p2 = String(c.whatsapp || "").trim();
      var ph = p1;
      if (p2 && p2.replace(/\D/g, "") !== p1.replace(/\D/g, "")) ph = p1 ? (p1 + " / WA: " + p2) : ("WA: " + p2);
      var addr = String(c.address || [c.street, [c.zip, c.city].filter(Boolean).join(" ")].filter(Boolean).join(", ") || "\u2014").trim();
      var infoParts = [];
      if (c.lastScope) infoParts.push(c.lastScope);
      if (c.email) infoParts.push(c.email);
      if (c.note) infoParts.push(c.note);
      var info = infoParts.join(" \u00B7 ") || "\u2014";
      var price = String(c.lastPrice || "\u2014").trim();
      var hay = [nm, ph, addr, info, price].join(" ").toLowerCase();
      return '<tr data-hay="' + esc(hay) + '">' +
        '<td class="c-nr">' + (idx + 1) + '</td>' +
        '<td class="c-name" title="' + esc(nm) + '">' + esc(nm) + '</td>' +
        '<td class="c-ph" title="' + esc(ph || "\u2014") + '">' + esc(ph || "\u2014") + '</td>' +
        '<td class="c-addr" title="' + esc(addr) + '">' + esc(addr) + '</td>' +
        '<td class="c-info" title="' + esc(info) + '">' + esc(info) + '</td>' +
        '<td class="c-price">' + esc(price) + '</td>' +
      '</tr>';
    }).join("");

    var closeAction = isFallback
      ? "try{window.parent.postMessage('cg_v344_close_pdf','*');}catch(_){}"
      : "window.close();";

    return '<!DOCTYPE html><html lang="' + lg + '" data-theme="light" style="color-scheme:light only!important"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<meta name="color-scheme" content="light only">' +
      '<title>' + esc(tr.docTitle) + '</title><style>' +
      '@page{size:A4 landscape;margin:8mm}' +
      '*{box-sizing:border-box;margin:0;padding:0}' +
      ':root,html,body{color-scheme:light only!important;background:#e2e8f0!important;color:#0f172a!important}' +
      'body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;min-height:100vh;display:flex;flex-direction:column}' +
      /* EXTERNE STEUERLEISTE (NICHT IM BLATT, WIRD NIE GEDRUCKT!) */
      '.ctrl-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:9px 14px;background:#ffffff;border-bottom:1.5px solid #cbd5e1;box-shadow:0 2px 10px rgba(15,23,42,.08)}' +
      '.ctrl-left{display:flex;align-items:center;gap:8px;flex:1 1 220px;min-width:0}' +
      '.pv-tag{padding:3px 9px;border-radius:999px;background:#fef3c7;border:1px solid #d4a03a;color:#78350f;font-size:.70rem;font-weight:800;white-space:nowrap}' +
      '.ctrl-left input{flex:1 1 160px;min-width:120px;max-width:290px;height:31px;padding:0 10px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:.77rem;outline:none}' +
      '.ctrl-left input:focus{border-color:#c98a1c;background:#ffffff}' +
      '.ctrl-acts{display:flex;align-items:center;gap:6px;flex-wrap:wrap}' +
      '.btn{height:31px;padding:0 12px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:.75rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap}' +
      '.btn.is-pri{background:#b45309;color:#ffffff;border-color:#92400e}' +
      '.btn.is-pri:hover{background:#92400e}' +
      /* PAPIER-SCHREIBTISCH + ECHTES A4-QUERFORMAT-BLATT (OHNE BUTTONS!) */
      '.desk{flex:1 1 auto;padding:18px 14px 28px;overflow-x:auto;-webkit-overflow-scrolling:touch;display:flex;justify-content:center;align-items:flex-start}' +
      '.paper{width:277mm;min-width:680px;max-width:100%;min-height:178mm;background:#ffffff;border:1px solid #cbd5e1;border-radius:4px;box-shadow:0 12px 34px rgba(15,23,42,.18);display:flex;flex-direction:column;overflow:hidden}' +
      '.p-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 16px 9px;background:#fffdf8;border-bottom:2px solid #c98a1c}' +
      '.brand{display:flex;align-items:center;gap:10px;min-width:0}' +
      '.brand img{width:36px;height:36px;object-fit:contain;border-radius:50%;background:#ffffff;padding:2px;border:1.5px solid #d4a03a;flex-shrink:0}' +
      '.brand h1{font-size:1.06rem;font-weight:900;letter-spacing:.01em;line-height:1.15;color:#991b1b}' +
      '.brand p{font-size:.72rem;color:#475569;font-weight:600;margin-top:2px}' +
      '.meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:.70rem;font-weight:800}' +
      '.chip{padding:2.5px 8px;border-radius:999px;background:#fef3c7;border:1px solid #d4a03a;color:#78350f;white-space:nowrap}' +
      '.p-body{flex:1 1 auto;padding:8px 12px 10px;background:#ffffff}' +
      'table{width:100%;border-collapse:collapse;table-layout:fixed;background:#ffffff}' +
      'th,td{padding:4.8px 6px;border-bottom:0.8px solid #e2e8f0;font-size:.73rem;line-height:1.14;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left;vertical-align:middle;color:#0f172a}' +
      'th{font-size:.67rem;font-weight:900;text-transform:uppercase;letter-spacing:.04em;color:#78350f;background:#fef9e7;border-bottom:1.5px solid #c98a1c}' +
      'tbody tr:nth-child(even){background:#f8fafc}' +
      'th.c-nr,td.c-nr{width:32px;text-align:center;color:#64748b;font-weight:800}' +
      'th.c-name,td.c-name{width:19%;font-weight:800}' +
      'th.c-ph,td.c-ph{width:19%}' +
      'th.c-addr,td.c-addr{width:25%}' +
      'th.c-info,td.c-info{width:23%;color:#475569}' +
      'th.c-price,td.c-price{width:80px;text-align:right;font-weight:900;color:#78350f}' +
      '.empty{padding:32px 16px;text-align:center;color:#64748b;font-weight:700;font-size:.84rem}' +
      '.p-foot{padding:7px 14px;border-top:1px solid #e2e8f0;background:#fffdf8;display:flex;align-items:center;justify-content:space-between;font-size:.65rem;color:#64748b;font-weight:700}' +
      '@media(max-width:720px){.ctrl-bar{padding:7px 9px}.pv-tag{display:none}.desk{padding:10px 8px 18px;justify-content:flex-start}.paper{width:760px;min-width:760px;min-height:auto}}' +
      '@media print{' +
        'html,body{background:#ffffff!important;color:#0f172a!important;padding:0!important;margin:0!important;display:block!important;color-scheme:light only!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
        '.ctrl-bar{display:none!important}' +
        '.desk{display:block!important;padding:0!important;margin:0!important;overflow:visible!important;background:#ffffff!important}' +
        '.paper{width:100%!important;min-width:0!important;max-width:none!important;min-height:0!important;border:none!important;border-radius:0!important;box-shadow:none!important;margin:0!important}' +
        '.p-head{padding:5px 8px 6px!important;background:#ffffff!important;border-bottom:1.5px solid #c98a1c!important}' +
        '.brand img{width:26px!important;height:26px!important}.brand h1{font-size:12pt!important;color:#991b1b!important}.brand p{font-size:7.5pt!important;color:#475569!important}' +
        '.chip{background:#fffdf6!important;border:0.8px solid #c98a1c!important;color:#78350f!important;font-size:7pt!important}' +
        '.p-body{padding:4px 6px 6px!important}' +
        'th,td{padding:3.2px 4.5px!important;font-size:7.8pt!important;line-height:1.1!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;color:#0f172a!important;border-bottom:0.6px solid #cbd5e1!important}' +
        'th{background:#fef9e7!important;color:#78350f!important;border-bottom:1.2px solid #c98a1c!important;font-size:7.2pt!important}' +
        'tbody tr:nth-child(even){background:#f8fafc!important}' +
        'td.c-info{color:#475569!important}td.c-price{color:#78350f!important}' +
        '.p-foot{background:#ffffff!important;border-top:0.8px solid #cbd5e1!important;font-size:6.8pt!important;padding:4px 8px!important}' +
        'tr{page-break-inside:avoid!important;break-inside:avoid!important}' +
      '}' +
      '</style><style id=\"cg-print-rubin-431\">.brand-sub,.sub-brand{color:#157A96!important;}.owner,.inhaber{color:#9F1239!important;font-weight:700!important;}</style></head><body>' +
        '<div class="ctrl-bar" role="toolbar">' +
          '<div class="ctrl-left">' +
            '<span class="pv-tag">' + esc(tr.previewTag) + '</span>' +
            '<input type="search" id="fIn" placeholder="' + esc(tr.searchPh) + '">' +
          '</div>' +
          '<div class="ctrl-acts">' +
            '<button type="button" class="btn is-pri" onclick="window.print()">' + esc(tr.btnPrint) + '</button>' +
            '<button type="button" class="btn" onclick="' + closeAction + '">' + esc(tr.btnClose) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="desk">' +
          '<article class="paper">' +
            '<header class="p-head">' +
              '<div class="brand">' + (logoUrl ? ('<img src="' + esc(logoUrl) + '" alt="Clean&Go">') : '') +
                '<div><h1>' + esc(tr.docTitle) + '</h1><p>' + esc(tr.sub) + '</p></div></div>' +
              '<div class="meta">' +
                '<span class="chip" id="cntChip">' + arr.length + ' ' + esc(tr.countLbl) + '</span>' +
                '<span class="chip">' + esc(tr.createdLbl) + ': ' + esc(formatStamp(lg)) + '</span>' +
                (queryText ? ('<span class="chip">' + esc(tr.filterLbl) + ': ' + esc(queryText) + '</span>') : '') +
              '</div>' +
            '</header>' +
            '<div class="p-body">' +
              (arr.length
                ? ('<table><thead><tr>' +
                    '<th class="c-nr">' + esc(tr.cols.nr) + '</th>' +
                    '<th class="c-name">' + esc(tr.cols.name) + '</th>' +
                    '<th class="c-ph">' + esc(tr.cols.phone) + '</th>' +
                    '<th class="c-addr">' + esc(tr.cols.addr) + '</th>' +
                    '<th class="c-info">' + esc(tr.cols.info) + '</th>' +
                    '<th class="c-price">' + esc(tr.cols.price) + '</th>' +
                  '</tr></thead><tbody id="tb">' + rowsHtml + '</tbody></table>')
                : ('<div class="empty">' + esc(tr.empty) + '</div>')) +
            '</div>' +
            '<footer class="p-foot"><span>' + esc(tr.foot) + '</span><span>' + esc(formatStamp(lg)) + '</span></footer>' +
          '</article>' +
        '</div>' +
      '<script>' +
        'var fIn=document.getElementById("fIn");if(fIn){fIn.addEventListener("input",function(){var q=fIn.value.trim().toLowerCase(),rows=document.querySelectorAll("#tb tr"),vis=0;rows.forEach(function(r){var ok=!q||(r.getAttribute("data-hay")||"").indexOf(q)!==-1;r.style.display=ok?"":"none";if(ok)vis++;});var c=document.getElementById("cntChip");if(c)c.textContent=vis+" ' + esc(tr.countLbl) + '";});}' +
      '<\/script></body></html>';
  }

  function openFallbackPreview(htmlDoc){ if(typeof window.__cgV466EnhancePdfHtml==='function') htmlDoc=window.__cgV466EnhancePdfHtml(htmlDoc);
    var dlg = document.getElementById("cgV344PdfFallbackDlg");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "cgV344PdfFallbackDlg";
      dlg.innerHTML = '<div class="cg-v344-fb-shell"><iframe id="cgV344PdfFrame"></iframe></div>';
      document.body.appendChild(dlg);
      window.addEventListener("message", function(ev){
        if (ev && ev.data === "cg_v344_close_pdf") {
          try { if (dlg.open) dlg.close(); } catch (_) {}
          dlg.removeAttribute("open");
        }
      });
      dlg.addEventListener("click", function(e){ if (e.target === dlg) { try { dlg.close(); } catch (_) {} } });
    }
    var fr = dlg.querySelector("#cgV344PdfFrame");
    if (fr) fr.srcdoc = htmlDoc;
    try { if (typeof dlg.showModal === "function") { if (dlg.open) dlg.close(); dlg.showModal(); return; } } catch (_) {}
    dlg.setAttribute("open", "");
  }

  /* === CG_V453_XLS_START === */
  window.cgExportCustomersExcel = async function(customers, lang, includeStats, appointments){
    var list = Array.isArray(customers) ? customers.slice() : [];
    var appts = Array.isArray(appointments) ? appointments.slice() : [];
    if (window.CG_STAFF_DB) {
      if (!list.length && typeof window.CG_STAFF_DB.listCustomers === "function") {
        try { list = await window.CG_STAFF_DB.listCustomers(); } catch (_) {}
      }
      if (includeStats && !appts.length && typeof window.CG_STAFF_DB.listAppointments === "function") {
        try { appts = await window.CG_STAFF_DB.listAppointments(); } catch (_) {}
      }
    }
    if (window.__cgV452CustTools && list.length) window.__cgV452CustTools.ensureAllNumbers(list);
    var lg = (lang || document.documentElement.getAttribute("lang") || "de").slice(0, 2).toLowerCase();
    if (lg !== "tr" && lg !== "en") lg = "de";
    var withStats = !!includeStats;
    var hLbl = window.__cgV455CustHistory ? window.__cgV455CustHistory.getLabels(lg) : { colCnt: "Auftr\u00E4ge", colHist: "Termine & Umfang", colRev: "Umsatz", sumTotalLbl: "GESAMTSUMME" };

    var t = {
      de: {
        file: withStats ? "CleanGo_Kunden_Umsatz_" : "CleanGo_Kundenliste_",
        title: "Clean&Go Berlin \u2013 Firmen-Kundenliste",
        baseCols: ["Kunden-Nr.", "Status", "Kunde", "Telefon", "WhatsApp", "Adresse", "E-Mail", "Notiz"]
      },
      tr: {
        file: withStats ? "CleanGo_Musteri_Hasilat_" : "CleanGo_Musteri_Listesi_",
        title: "Clean&Go Berlin \u2013 Firma M\u00FC\u015Fteri Listesi",
        baseCols: ["M\u00FC\u015Fteri No", "Durum", "M\u00FC\u015Fteri", "Telefon", "WhatsApp", "Adres", "E-Posta", "Not"]
      },
      en: {
        file: withStats ? "CleanGo_Customers_Revenue_" : "CleanGo_Customer_List_",
        title: "Clean&Go Berlin \u2013 Company Customer List",
        baseCols: ["Customer No.", "Status", "Customer", "Phone", "WhatsApp", "Address", "Email", "Note"]
      }
    }[lg];

    var cols = withStats ? t.baseCols.concat([hLbl.colCnt, hLbl.colHist, hLbl.colRev]) : t.baseCols;
    function xEsc(s){ return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\x22/g, "&quot;"); }

    var sorted = list.slice().sort(function(a, b){
      var na = window.__cgV452CustTools ? window.__cgV452CustTools.parseSeq(a.customerNo) : 0;
      var nb = window.__cgV452CustTools ? window.__cgV452CustTools.parseSeq(b.customerNo) : 0;
      if (na && nb && na !== nb) return na - nb;
      return String(a.customer || "").localeCompare(String(b.customer || ""));
    });

    var totOrders = 0, totRev = 0;
    var rowsHtml = sorted.map(function(c, idx){
      var stMeta = window.__cgV452CustTools ? window.__cgV452CustTools.getStatusMeta(c.customerStatus, lg) : { id: "normal", label: "Standard" };
      var isBl = (stMeta.id === "blacklist");
      var bg = isBl ? "#fee2e2" : (idx % 2 === 1 ? "#f8fafc" : "#ffffff");
      var stColor = isBl ? "#b91c1c" : (stMeta.id === "stamm" ? "#b45309" : (stMeta.id === "vip" ? "#7e22ce" : "#0f172a"));
      var tel = String(c.phone || "").trim();
      var wa  = String(c.whatsapp || "").trim();
      if (wa && wa.replace(/\D/g, "") === tel.replace(/\D/g, "")) wa = "";

      var extraCells = "";
      if (withStats) {
        var h = window.__cgV455CustHistory ? window.__cgV455CustHistory.computeForCustomer(c, appts, lg) : { count: 0, revenue: 0, revenueStr: "0,00 \u20AC", datesLine: "", scopesLine: "" };
        totOrders += h.count;
        totRev += h.revenue;
        var histInfo = [h.datesLine, h.scopesLine].filter(Boolean).join(" | ");
        extraCells =
          '<td style="text-align:center;font-weight:bold;white-space:nowrap">' + h.count + '</td>' +
          '<td style="white-space:nowrap">' + xEsc(histInfo) + '</td>' +
          '<td style="text-align:right;font-weight:bold;color:#0e7490;white-space:nowrap">' + xEsc(h.revenueStr) + '</td>';
      }

      return '<tr style="background:' + bg + '">' +
        '<td style="mso-number-format:\'\\@\';font-weight:bold;color:#0e7490;white-space:nowrap">' + xEsc(c.customerNo || "") + '</td>' +
        '<td style="font-weight:bold;color:' + stColor + ';white-space:nowrap">' + xEsc(stMeta.label) + '</td>' +
        '<td style="font-weight:bold;white-space:nowrap">' + xEsc(c.customer || "") + '</td>' +
        '<td style="mso-number-format:\'\\@\';white-space:nowrap">' + xEsc(tel) + '</td>' +
        '<td style="mso-number-format:\'\\@\';white-space:nowrap">' + xEsc(wa) + '</td>' +
        '<td style="white-space:nowrap">' + xEsc(c.address || "") + '</td>' +
        '<td style="white-space:nowrap">' + xEsc(c.email || "") + '</td>' +
        '<td style="white-space:nowrap">' + xEsc(c.note || "") + '</td>' +
        extraCells +
      '</tr>';
    }).join("");

    var sumRow = "";
    if (withStats) {
      var totRevStr = window.__cgV455CustHistory ? window.__cgV455CustHistory.fmtEuro(totRev, lg) : (totRev.toFixed(2) + " \u20AC");
      sumRow = '<tr style="background:#e0f2fe;font-weight:bold">' +
        '<td colspan="8" style="text-align:right">' + xEsc(hLbl.sumTotalLbl) + '</td>' +
        '<td style="text-align:center">' + totOrders + '</td>' +
        '<td></td>' +
        '<td style="text-align:right;color:#0c4a6e">' + xEsc(totRevStr) + '</td>' +
      '</tr>';
    }

    var xlsDoc =
      '\uFEFF<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">' +
      '<head><meta charset="utf-8"><style>' +
      'table{border-collapse:collapse;font-family:Calibri,Arial,sans-serif;font-size:10.5pt}' +
      'th,td{border:1px solid #cbd5e1;padding:5px 8px;white-space:nowrap;vertical-align:middle}' +
      'th{background:#0e7490;color:#ffffff;font-weight:bold;text-align:left}' +
      '</style></head><body>' +
      '<table>' +
        '<tr><td colspan="' + cols.length + '" style="background:#0f172a;color:#ffffff;font-size:13pt;font-weight:bold;padding:8px 10px">' + xEsc(t.title) + ' (' + sorted.length + ')</td></tr>' +
        '<tr>' + cols.map(function(col){ return '<th>' + xEsc(col) + '</th>'; }).join("") + '</tr>' +
        rowsHtml + sumRow +
      '</table></body></html>';

    var now = new Date();
    var stamp = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    var blob = new Blob([xlsDoc], { type: "application/vnd.ms-excel;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = t.file + stamp + ".xls";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(function(){ if (a.parentNode) a.remove(); try { URL.revokeObjectURL(url); } catch (_) {} }, 600);
    try { if (typeof window.showToast === "function") window.showToast("\uD83D\uDCCA Excel: " + a.download); } catch (_) {}
  };
/* === CG_V453_XLS_END === */

  window.cgOpenCustomerPdfWindow = async function(customers, lang, queryText, appointments){
    var list = Array.isArray(customers) ? customers.slice() : [];
    var appts = Array.isArray(appointments) ? appointments.slice() : [];
    if (window.CG_STAFF_DB) {
      if (!list.length && typeof window.CG_STAFF_DB.listCustomers === "function") {
        try { list = await window.CG_STAFF_DB.listCustomers(); } catch (_) {}
      }
      if (!appts.length && typeof window.CG_STAFF_DB.listAppointments === "function") {
        try { appts = await window.CG_STAFF_DB.listAppointments(); } catch (_) {}
      }
    }
    if (window.__cgV452CustTools && list.length) window.__cgV452CustTools.ensureAllNumbers(list);
    var lg = (lang || document.documentElement.getAttribute("lang") || "de").slice(0, 2).toLowerCase();
    if (lg !== "tr" && lg !== "en") lg = "de";
    var hLbl = window.__cgV455CustHistory ? window.__cgV455CustHistory.getLabels(lg) : { colCnt: "Auftr\u00E4ge", colHist: "Termine & Umfang", colRev: "Umsatz", pdfToggle: "Gesamt-Waschungen & Umsatz mitdrucken", sumTotalLbl: "GESAMTSUMME", ordersWord: "Auftr\u00E4ge" };

    var tr = {
      de: {
        docTitle: "Clean&Go Berlin \u2013 Firmen-Kundenliste",
        sub: "Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 \u00B7 WA 0176 87450322 \u00B7 Berlin (Stammdaten)",
        pvTag: "A4-Querformat \u00B7 Kunden-Stammdaten",
        searchPh: "Kunden filtern (Name, CG-B Nr., Status, PLZ)...",
        btnPrint: "\uD83D\uDDA8\uFE0F Drucken / PDF",
        btnExcel: "\uD83D\uDCCA Excel",
        btnClose: "\u2715 Schlie\u00DFen",
        countLbl: "Kunden", createdLbl: "Stand",
        foot: "Clean&Go Berlin \u00B7 www.cleanandgo-berlin.de \u00B7 Interne Firmen-Kundenliste",
        cols: { cno: "Kunden-Nr.", st: "Status", name: "Kunde", tel: "Telefon / WA", addr: "Adresse", mail: "E-Mail", note: "Notiz" }
      },
      tr: {
        docTitle: "Clean&Go Berlin \u2013 Firma M\u00FC\u015Fteri Listesi",
        sub: "Sahibi Nuri Ispirli \u00B7 Tel. 0176 64179293 \u00B7 WA 0176 87450322 \u00B7 Berlin (M\u00FC\u015Fteri Kay\u0131tlar\u0131)",
        pvTag: "A4 Yatay \u00B7 M\u00FC\u015Fteri Listesi",
        searchPh: "M\u00FC\u015Fteri filtrele (\u0130sim, CG-B No, Durum, PLZ)...",
        btnPrint: "\uD83D\uDDA8\uFE0F Yazd\u0131r / PDF",
        btnExcel: "\uD83D\uDCCA Excel",
        btnClose: "\u2715 Kapat",
        countLbl: "M\u00FC\u015Fteri", createdLbl: "Tarih",
        foot: "Clean&Go Berlin \u00B7 www.cleanandgo-berlin.de \u00B7 Firma \u0130\u00E7i M\u00FC\u015Fteri Listesi",
        cols: { cno: "M\u00FC\u015Fteri No", st: "Durum", name: "M\u00FC\u015Fteri", tel: "Telefon / WA", addr: "Adres", mail: "E-Posta", note: "Not" }
      },
      en: {
        docTitle: "Clean&Go Berlin \u2013 Company Customer List",
        sub: "Owner Nuri Ispirli \u00B7 Tel. 0176 64179293 \u00B7 WA 0176 87450322 \u00B7 Berlin (Master Data)",
        pvTag: "A4 Landscape \u00B7 Customer Master List",
        searchPh: "Filter customers (Name, CG-B No., Status, ZIP)...",
        btnPrint: "\uD83D\uDDA8\uFE0F Print / PDF",
        btnExcel: "\uD83D\uDCCA Excel",
        btnClose: "\u2715 Close",
        countLbl: "Customers", createdLbl: "Generated",
        foot: "Clean&Go Berlin \u00B7 www.cleanandgo-berlin.de \u00B7 Internal Customer List",
        cols: { cno: "Customer No.", st: "Status", name: "Customer", tel: "Phone / WA", addr: "Address", mail: "Email", note: "Note" }
      }
    }[lg];

    function pEsc(s){ return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\x22/g, "&quot;"); }
    var logoUrl = "";
    try {
      var im = document.querySelector("#cgAufbauSplash img, header img[src*='logo'], img.cg-logo-img");
      logoUrl = (im && im.src) ? im.src : new URL("./assets/logo.png?v=427", window.location.href).href;
    } catch (_) {}

    var sorted = list.slice().sort(function(a, b){
      var na = window.__cgV452CustTools ? window.__cgV452CustTools.parseSeq(a.customerNo) : 0;
      var nb = window.__cgV452CustTools ? window.__cgV452CustTools.parseSeq(b.customerNo) : 0;
      if (na && nb && na !== nb) return na - nb;
      return String(a.customer || "").localeCompare(String(b.customer || ""));
    });

    var stamp = "";
    try { stamp = new Date().toLocaleString(lg === "tr" ? "tr-TR" : (lg === "en" ? "en-GB" : "de-DE"), { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }); } catch (_) {}

    var rowsHtml = sorted.map(function(c){
      var stMeta = window.__cgV452CustTools ? window.__cgV452CustTools.getStatusMeta(c.customerStatus, lg) : { id: "normal", cls: "st-normal", label: "Standard" };
      var h = window.__cgV455CustHistory ? window.__cgV455CustHistory.computeForCustomer(c, appts, lg) : { count: 0, revenue: 0, revenueStr: "0,00 \u20AC", datesLine: "", scopesLine: "" };
      var tel = String(c.phone || "").trim();
      var wa  = String(c.whatsapp || "").trim();
      var phTxt = tel;
      if (wa && wa.replace(/\D/g, "") !== tel.replace(/\D/g, "")) phTxt = tel ? (tel + " / WA " + wa) : ("WA " + wa);
      var histTxt = [h.datesLine, h.scopesLine].filter(Boolean).join(" \u00B7 ") || "\u2014";
      var hay = [c.customerNo, stMeta.label, c.customer, phTxt, c.address, c.email, c.note].join(" ").toLowerCase();
      return '<tr class="c-row' + (stMeta.id === "blacklist" ? " is-bl" : "") + '" data-hay="' + pEsc(hay) + '" data-cnt="' + h.count + '" data-rev="' + h.revenue.toFixed(2) + '">' +
        '<td class="c-no" title="' + pEsc(c.customerNo || "") + '">' + pEsc(c.customerNo || "\u2014") + '</td>' +
        '<td class="c-st"><span class="st-pill ' + pEsc(stMeta.cls) + '">' + pEsc(stMeta.label) + '</span></td>' +
        '<td class="c-nm" title="' + pEsc(c.customer || "") + '">' + pEsc(c.customer || "\u2014") + '</td>' +
        '<td class="c-ph" title="' + pEsc(phTxt) + '">' + pEsc(phTxt || "\u2014") + '</td>' +
        '<td class="c-ad" title="' + pEsc(c.address || "") + '">' + pEsc(c.address || "\u2014") + '</td>' +
        '<td class="c-em" title="' + pEsc(c.email || "") + '">' + pEsc(c.email || "\u2014") + '</td>' +
        '<td class="c-nt" title="' + pEsc(c.note || "") + '">' + pEsc(c.note || "\u2014") + '</td>' +
        '<td class="c-hcnt col-stat">' + h.count + '</td>' +
        '<td class="c-hinf col-stat" title="' + pEsc(histTxt) + '">' + pEsc(histTxt) + '</td>' +
        '<td class="c-hrev col-stat">' + pEsc(h.revenueStr) + '</td>' +
      '</tr>';
    }).join("");

    window.__cgV455LastPdfCtx = { list: sorted, appts: appts, lg: lg };

    function makeDoc(isFb){
      var closeAct = isFb ? "try{window.parent.postMessage('cg_v344_close_pdf','*');}catch(_){}" : "window.close();";
      var xlsAct   = isFb
        ? "try{window.parent.postMessage({type:'cg_v455_export_cust_xls',withStats:!!document.getElementById('cgPdfStatsChk').checked},'*');}catch(_){}"
        : "try{var ck=!!document.getElementById('cgPdfStatsChk').checked;if(window.opener&&window.opener.cgExportCustomersExcel){var ctx=window.opener.__cgV455LastPdfCtx||{};window.opener.cgExportCustomersExcel(ctx.list||null,'" + lg + "',ck,ctx.appts||null);}}catch(_){}";
      var decSep = (lg === "en") ? "." : ",";

      return '<!DOCTYPE html><html lang="' + lg + '" data-theme="light" style="color-scheme:light only"><head><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width,initial-scale=1"><title>' + pEsc(tr.docTitle) + '</title><style>' +
        '@page{size:A4 landscape;margin:7mm}' +
        '*{box-sizing:border-box;margin:0;padding:0}' +
        'html,body{background:#e2e8f0;color:#0f172a;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
        '.ctrl-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:9px 14px;background:#ffffff;border-bottom:1.5px solid #cbd5e1}' +
        '.ctrl-left{display:flex;align-items:center;gap:8px;flex:1 1 280px;min-width:0;flex-wrap:wrap}' +
        '.pv-tag{padding:3px 9px;border-radius:999px;background:#e0f2fe;border:1px solid #2CA4BE;color:#0c4a6e;font-size:.70rem;font-weight:800;white-space:nowrap}' +
        '.ctrl-left input[type="search"]{flex:1 1 150px;min-width:120px;max-width:250px;height:31px;padding:0 10px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:.77rem;outline:none}' +
        '.stat-tog{display:inline-flex;align-items:center;gap:6px;height:31px;padding:0 10px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;font-size:.74rem;font-weight:800;color:#0f172a;cursor:pointer;user-select:none;white-space:nowrap}' +
        '.stat-tog input{width:14px;height:14px;accent-color:#0e7490;cursor:pointer}' +
        '.ctrl-acts{display:flex;align-items:center;gap:6px;flex-wrap:wrap}' +
        '.btn{height:31px;padding:0 11px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:.74rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}' +
        '.btn.is-xls{background:#15803d;color:#ffffff;border-color:#166534}' +
        '.btn.is-pri{background:#0f172a;color:#ffffff;border-color:#0f172a}' +
        '.desk{padding:16px 12px 26px;overflow-x:auto;display:flex;justify-content:center}' +
        '.paper{width:281mm;min-width:860px;max-width:100%;min-height:178mm;background:#ffffff;border:1px solid #cbd5e1;border-radius:6px;box-shadow:0 12px 34px rgba(15,23,42,.15);display:flex;flex-direction:column;overflow:hidden}' +
        '.p-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px 8px;background:#f8fafc;border-bottom:2px solid #2CA4BE}' +
        '.brand{display:flex;align-items:center;gap:10px}.brand img{width:34px;height:34px;object-fit:contain;border-radius:50%;background:#ffffff;padding:2px;border:1.5px solid #2CA4BE}' +
        '.brand h1{font-size:1.02rem;font-weight:900;color:#0f172a}.brand p{font-size:.70rem;color:#475569;font-weight:600;margin-top:1px}' +
        '.meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap}' +
        '.chip{padding:3px 9px;border-radius:999px;background:#0f172a;color:#ffffff;font-size:.72rem;font-weight:800;white-space:nowrap}' +
        '.chip.is-rev{background:#0e7490;display:none}' +
        '.p-body{flex:1 1 auto;padding:8px 10px 10px;background:#ffffff}' +
        'table{width:100%;border-collapse:collapse;table-layout:fixed}' +
        'th,td{padding:4.5px 5px;border-bottom:0.8px solid #e2e8f0;font-size:.68rem;line-height:1.15;text-align:left;vertical-align:middle;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        'th{font-size:.61rem;font-weight:900;text-transform:uppercase;letter-spacing:.03em;color:#0c4a6e;background:#f0f9ff;border-bottom:1.5px solid #2CA4BE}' +
        'tr.c-row:nth-child(even){background:#f8fafc}' +
        'tr.c-row.is-bl{background:#fee2e2}' +
        '.col-stat{display:none}' +
        'body.with-stats .col-stat{display:table-cell}' +
        'body.with-stats .chip.is-rev{display:inline-block}' +
        'body.with-stats .c-em,body.with-stats .c-nt{display:none}' +
        'th.c-no,td.c-no{width:13%;font-weight:800;color:#0e7490}th.c-st,td.c-st{width:9%}' +
        'th.c-nm,td.c-nm{width:15%;font-weight:800}th.c-ph,td.c-ph{width:16%}' +
        'th.c-ad,td.c-ad{width:23%}th.c-em,td.c-em{width:12%}th.c-nt,td.c-nt{width:12%}' +
        'body.with-stats th.c-no,body.with-stats td.c-no{width:12%}body.with-stats th.c-st,body.with-stats td.c-st{width:8%}' +
        'body.with-stats th.c-nm,body.with-stats td.c-nm{width:14%}body.with-stats th.c-ph,body.with-stats td.c-ph{width:14%}body.with-stats th.c-ad,body.with-stats td.c-ad{width:21%}' +
        'th.c-hcnt,td.c-hcnt{width:6%;text-align:center;font-weight:900}' +
        'th.c-hinf,td.c-hinf{width:16%}' +
        'th.c-hrev,td.c-hrev{width:9%;text-align:right;font-weight:900;color:#0e7490}' +
        'tfoot{display:none}body.with-stats tfoot{display:table-footer-group}' +
        'tfoot td{background:#f0f9ff;border-top:1.5px solid #2CA4BE;font-weight:900;color:#0c4a6e;padding:5.5px 5px}' +
        '.st-pill{display:inline-block;padding:1px 5px;border-radius:999px;font-size:.61rem;font-weight:800;border:1px solid #cbd5e1;background:#f1f5f9;color:#334155}' +
        '.st-pill.st-stamm{background:#fef3c7;border-color:#fcd34d;color:#92400e}' +
        '.st-pill.st-vip{background:#f3e8ff;border-color:#d8b4fe;color:#6b21a8}' +
        '.st-pill.st-gewerbe{background:#dbeafe;border-color:#93c5fd;color:#1e40af}' +
        '.st-pill.st-kita{background:#d1fae5;border-color:#6ee7b7;color:#065f46}' +
        '.st-pill.st-blacklist{background:#dc2626;border-color:#991b1b;color:#ffffff}' +
        '.p-foot{padding:6px 14px;background:#f8fafc;border-top:1px solid #cbd5e1;display:flex;justify-content:space-between;font-size:.65rem;color:#475569;font-weight:700}' +
        '@media print{html,body{background:#ffffff}.ctrl-bar{display:none}.desk{padding:0;display:block}.paper{width:100%;min-width:0;min-height:0;border:none;border-radius:0;box-shadow:none}thead{display:table-header-group}tr{break-inside:avoid}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}' +
        '</style></head><body>' +
        '<div class="ctrl-bar">' +
          '<div class="ctrl-left">' +
            '<span class="pv-tag">' + pEsc(tr.pvTag) + '</span>' +
            '<input id="cgCustFilt" type="search" placeholder="' + pEsc(tr.searchPh) + '" value="' + pEsc(queryText || "") + '">' +
            '<label class="stat-tog"><input type="checkbox" id="cgPdfStatsChk"><span>\uD83D\uDCCA ' + pEsc(hLbl.pdfToggle) + '</span></label>' +
          '</div>' +
          '<div class="ctrl-acts">' +
            '<button type="button" class="btn is-xls" onclick="' + xlsAct + '">' + pEsc(tr.btnExcel) + '</button>' +
            '<button type="button" class="btn is-pri" onclick="window.print()">' + pEsc(tr.btnPrint) + '</button>' +
            '<button type="button" class="btn" onclick="' + closeAct + '">' + pEsc(tr.btnClose) + '</button>' +
          '</div>' +
        '</div>' +
        '<main class="desk"><section class="paper">' +
          '<header class="p-head">' +
            '<div class="brand">' + (logoUrl ? ('<img src="' + pEsc(logoUrl) + '" alt="Clean&amp;Go">') : '') + '<div><h1>' + pEsc(tr.docTitle) + '</h1><p>' + pEsc(tr.sub) + '</p></div></div>' +
            '<div class="meta"><span class="chip" id="cntChip">' + sorted.length + ' ' + pEsc(tr.countLbl) + '</span><span class="chip is-rev" id="revChip"></span></div>' +
          '</header>' +
          '<div class="p-body"><table><thead><tr>' +
            '<th class="c-no">' + pEsc(tr.cols.cno) + '</th><th class="c-st">' + pEsc(tr.cols.st) + '</th><th class="c-nm">' + pEsc(tr.cols.name) + '</th>' +
            '<th class="c-ph">' + pEsc(tr.cols.tel) + '</th><th class="c-ad">' + pEsc(tr.cols.addr) + '</th>' +
            '<th class="c-em">' + pEsc(tr.cols.mail) + '</th><th class="c-nt">' + pEsc(tr.cols.note) + '</th>' +
            '<th class="c-hcnt col-stat">' + pEsc(hLbl.colCnt) + '</th><th class="c-hinf col-stat">' + pEsc(hLbl.colHist) + '</th><th class="c-hrev col-stat">' + pEsc(hLbl.colRev) + '</th>' +
          '</tr></thead><tbody>' + rowsHtml + '</tbody>' +
          '<tfoot><tr><td colspan="5" style="text-align:right">' + pEsc(hLbl.sumTotalLbl) + '</td><td class="c-hcnt col-stat" id="sumCntCell">0</td><td class="c-hinf col-stat"></td><td class="c-hrev col-stat" id="sumRevCell">0,00 \u20AC</td></tr></tfoot>' +
          '</table></div>' +
          '<footer class="p-foot"><span>' + pEsc(tr.foot) + '</span><span>' + pEsc(tr.createdLbl) + ': ' + pEsc(stamp) + '</span></footer>' +
        '</section></main>' +
        '<script>(function(){' +
          'var inp=document.getElementById("cgCustFilt"),chk=document.getElementById("cgPdfStatsChk"),rows=document.querySelectorAll("tr.c-row");' +
          'var cntEl=document.getElementById("cntChip"),revEl=document.getElementById("revChip"),scEl=document.getElementById("sumCntCell"),srEl=document.getElementById("sumRevCell");' +
          'function fmtE(n){return n.toFixed(2).replace(".", "' + decSep + '")+" \u20AC";}' +
          'function run(){' +
            'var q=String((inp&&inp.value)||"").trim().toLowerCase(),vis=0,totC=0,totR=0;' +
            'for(var i=0;i<rows.length;i++){' +
              'var ok=!q||String(rows[i].getAttribute("data-hay")||"").indexOf(q)!==-1;' +
              'rows[i].style.display=ok?"":"none";' +
              'if(ok){vis++;totC+=parseInt(rows[i].getAttribute("data-cnt")||"0",10)||0;totR+=parseFloat(rows[i].getAttribute("data-rev")||"0")||0;}' +
            '}' +
            'if(cntEl)cntEl.textContent=vis+" ' + pEsc(tr.countLbl) + '";' +
            'if(scEl)scEl.textContent=String(totC);' +
            'if(srEl)srEl.textContent=fmtE(totR);' +
            'if(revEl)revEl.textContent=totC+" ' + pEsc(hLbl.ordersWord) + ' \u00B7 "+fmtE(totR);' +
          '}' +
          'if(chk)chk.addEventListener("change",function(){document.body.classList.toggle("with-stats",!!chk.checked);});' +
          'if(inp)inp.addEventListener("input",run);' +
          'run();' +
        '})();<\/script></body></html>';
    }

    if (!window.__cgV455XlsMsgBound) {
      window.__cgV455XlsMsgBound = true;
      window.addEventListener("message", function(ev){
        if (ev && ev.data && ev.data.type === "cg_v455_export_cust_xls" && typeof window.cgExportCustomersExcel === "function") {
          var ctx = window.__cgV455LastPdfCtx || {};
          window.cgExportCustomersExcel(ctx.list || null, ctx.lg || (document.documentElement.getAttribute("lang") || "de").slice(0, 2), !!ev.data.withStats, ctx.appts || null);
        }
      });
    }

    var win = null;
    try { win = window.open("", "cg_cust_pdf_v455", "width=1220,height=790,scrollbars=yes,resizable=yes"); } catch (_) { win = null; }
    if (win && !win.closed) {
      try { win.document.open(); win.document.write((window.__cgV466EnhancePdfHtml||function(x){return x;})(makeDoc(false))); win.document.close(); win.focus(); return; } catch (_) {}
    }
    openFallbackPreview(makeDoc(true));
  };
})();
;

/* === MODULE: cleango-v346-mega.js === */
/* Clean&Go Berlin - v346 JS:
   1) Synchronisiert html.cg-v346-splash-lock exakt mit #cgAufbauSplash (ohne v345 Blend/Fade anzufassen!)
   2) Kompakte WhatsApp-Select- & Nummern-Zeile in #cgWpAddrPanel, Termin-Tab & Kundenliste (+ Neu) */
(function(){
  "use strict";
  if (window.__cgV346MegaActive) return;
  window.__cgV346MegaActive = true;

  var WA_STORE_KEY = "cg_v346_wa_by_cust_v1";
  var CC_LIST = [
    { val: "same",  lbl: { de: "WA = Tel.", tr: "WA = Tel", en: "WA = Tel" } },
    { val: "49",    lbl: { de: "+49 DE",    tr: "+49 DE",   en: "+49 DE" } },
    { val: "90",    lbl: { de: "+90 TR",    tr: "+90 TR",   en: "+90 TR" } },
    { val: "43",    lbl: { de: "+43 AT",    tr: "+43 AT",   en: "+43 AT" } },
    { val: "41",    lbl: { de: "+41 CH",    tr: "+41 CH",   en: "+41 CH" } },
    { val: "44",    lbl: { de: "+44 GB",    tr: "+44 GB",   en: "+44 GB" } },
    { val: "31",    lbl: { de: "+31 NL",    tr: "+31 NL",   en: "+31 NL" } },
    { val: "48",    lbl: { de: "+48 PL",    tr: "+48 PL",   en: "+48 PL" } },
    { val: "33",    lbl: { de: "+33 FR",    tr: "+33 FR",   en: "+33 FR" } },
    { val: "other", lbl: { de: "\uD83C\uDF10 Frei", tr: "\uD83C\uDF10 Serbest", en: "\uD83C\uDF10 Other" } }
  ];

  function getLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }

  /* ================= 1) SPLASH-LOCK OBSERVER (NUR #cgAufbauSplash CLASS, ZERO IMPACT AUF V345!) ================= */
  function unlockSplashScroll(){
    document.documentElement.classList.remove("cg-v346-splash-lock");
  }
  function lockSplashScroll(){
    if (!document.documentElement.classList.contains("cg-v158-no-splash")) {
      document.documentElement.classList.add("cg-v346-splash-lock");
    }
  }
  function watchSplashState(){
    var sp = document.getElementById("cgAufbauSplash");
    if (!sp || document.documentElement.classList.contains("cg-v158-no-splash")) {
      unlockSplashScroll();
      return;
    }
    if (sp.classList.contains("is-gone") || window.getComputedStyle(sp).display === "none") {
      unlockSplashScroll();
    }
    if (typeof MutationObserver !== "undefined" && sp.dataset.v346Obs !== "1") {
      sp.dataset.v346Obs = "1";
      new MutationObserver(function(){
        if (sp.classList.contains("is-gone") || document.documentElement.classList.contains("cg-v158-no-splash")) {
          unlockSplashScroll();
        } else if (!sp.classList.contains("is-hidden")) {
          lockSplashScroll();
        }
      }).observe(sp, { attributes: true, attributeFilter: ["class"] });
    }
    /* Sicherheits-Freigabe nach Ablauf des v345-Max-Timers */
    setTimeout(function(){
      var s2 = document.getElementById("cgAufbauSplash");
      if (!s2 || s2.classList.contains("is-gone") || s2.classList.contains("is-hidden") || window.getComputedStyle(s2).display === "none") {
        unlockSplashScroll();
      }
    }, 3400);
  }

  /* ================= 2) WHATSAPP-NORMALISIERUNG & SPEICHER ================= */
  function readWaMap(){
    try { var o = JSON.parse(localStorage.getItem(WA_STORE_KEY) || "{}"); return (o && typeof o === "object") ? o : {}; }
    catch (_) { return {}; }
  }
  function writeWaMap(map){
    try { localStorage.setItem(WA_STORE_KEY, JSON.stringify(map || {})); } catch (_) {}
  }
  function normWaDigits(cc, raw){
    var s = String(raw || "").trim();
    if (!s) return "";
    var hasPlus = s.charAt(0) === "+";
    var d = s.replace(/\D/g, "");
    if (!d) return "";
    if (hasPlus) return d;
    if (d.indexOf("00") === 0) return d.slice(2);
    if (cc && cc !== "same" && cc !== "other") {
      if (d.indexOf(cc) === 0 && d.length >= cc.length + 7) return d;
      if (d.charAt(0) === "0") d = d.slice(1);
      return cc + d;
    }
    /* Standard DE-Fallback */
    if (d.charAt(0) === "0") return "49" + d.slice(1);
    return d;
  }

  function buildCcOptions(sel, lg, includeSame){
    var sig = lg + "|" + (includeSame ? "1" : "0");
    if (sel.dataset.v346Sig === sig) return;
    var prev = sel.value || (includeSame ? "same" : "49");
    sel.dataset.v346Sig = sig;
    sel.innerHTML = "";
    CC_LIST.forEach(function(item){
      if (!includeSame && item.val === "same") return;
      var opt = document.createElement("option");
      opt.value = item.val;
      opt.textContent = item.lbl[lg] || item.lbl.de;
      sel.appendChild(opt);
    });
    sel.value = Array.from(sel.options).some(function(o){ return o.value === prev; }) ? prev : (includeSame ? "same" : "49");
  }

  function activeWorkerKey(){
    var nm = (document.getElementById("cgWpCustName") || {}).value || "";
    var ph = (document.getElementById("cgWpCustPhone") || {}).value || "";
    var k = (nm.trim() + "|" + ph.replace(/\D/g, "")).toLowerCase();
    return k && k !== "|" ? k : "__default__";
  }

  /* ================= 3) MITARBEITER-RECHNER (#cgWpAddrPanel): WHATSAPP-SELECT ZEILE ================= */
  var lastWpKey = "";
  function getWpWaDigits(){
    var sel = document.getElementById("cgV346WpWaSel");
    var inp = document.getElementById("cgV346WpWaIn");
    if (!sel || !inp) return "";
    if (sel.value === "same") {
      var tel = (document.getElementById("cgWpCustPhone") || {}).value || "";
      return normWaDigits("49", tel);
    }
    return normWaDigits(sel.value, inp.value);
  }
  window.cgGetActiveWaNumber = getWpWaDigits;

  function syncWorkerWaRow(){ if (window.__cgV347OwnsWorkerPhones) { var oldR=document.getElementById("cgV346WpWaRow"); if(oldR&&oldR.parentElement)oldR.parentElement.removeChild(oldR); return; }
    var panel = document.getElementById("cgWpAddrPanel");
    if (!panel) return;
    var lg = getLang();
    var phTxt = lg === "tr" ? "WhatsApp numaras\u0131 girin..." : (lg === "en" ? "Enter WhatsApp number..." : "WhatsApp-Nummer eingeben...");
    var openTip = lg === "tr" ? "WhatsApp\u2019ta a\u00E7" : (lg === "en" ? "Open in WhatsApp" : "In WhatsApp \u00F6ffnen");

    var row = document.getElementById("cgV346WpWaRow");
    if (!row) {
      row = document.createElement("div");
      row.id = "cgV346WpWaRow";
      row.className = "cg-v346-wa-row";
      row.innerHTML =
        '<select id="cgV346WpWaSel" class="cg-v346-wa-sel" aria-label="WhatsApp"></select>' +
        '<input type="tel" id="cgV346WpWaIn" class="cg-v346-wa-in" inputmode="tel">' +
        '<button type="button" id="cgV346WpWaOpen" class="cg-v346-wa-open">\uD83D\uDCAC</button>';
      panel.appendChild(row);

      var sel = row.querySelector("#cgV346WpWaSel");
      var inp = row.querySelector("#cgV346WpWaIn");
      var btn = row.querySelector("#cgV346WpWaOpen");

      var persistWpWa = function(){
        var map = readWaMap();
        map[activeWorkerKey()] = { cc: sel.value, num: inp.value.trim() };
        writeWaMap(map);
      };
      sel.addEventListener("change", function(){
        var isSame = (sel.value === "same");
        inp.disabled = isSame;
        if (isSame) inp.value = (document.getElementById("cgWpCustPhone") || {}).value || "";
        else inp.focus();
        persistWpWa();
      });
      inp.addEventListener("input", persistWpWa);
      btn.addEventListener("click", function(e){
        e.stopPropagation();
        var digits = getWpWaDigits();
        if (digits) window.open("https://wa.me/" + digits, "_blank", "noopener,noreferrer");
        else if (sel.value !== "same") inp.focus();
      });
    }

    var selEl = document.getElementById("cgV346WpWaSel");
    var inpEl = document.getElementById("cgV346WpWaIn");
    var btnEl = document.getElementById("cgV346WpWaOpen");
    buildCcOptions(selEl, lg, true);
    if (inpEl.placeholder !== phTxt) inpEl.placeholder = phTxt;
    if (btnEl.title !== openTip) btnEl.title = openTip;

    var curKey = activeWorkerKey();
    if (curKey !== lastWpKey) {
      lastWpKey = curKey;
      var saved = readWaMap()[curKey];
      if (saved && saved.cc) {
        selEl.value = saved.cc;
        inpEl.disabled = (saved.cc === "same");
        inpEl.value = (saved.cc === "same") ? ((document.getElementById("cgWpCustPhone") || {}).value || "") : (saved.num || "");
      } else {
        selEl.value = "same";
        inpEl.disabled = true;
        inpEl.value = (document.getElementById("cgWpCustPhone") || {}).value || "";
      }
    } else if (selEl.value === "same") {
      var telNow = (document.getElementById("cgWpCustPhone") || {}).value || "";
      if (inpEl.value !== telNow) inpEl.value = telNow;
    }
  }

  /* Wenn eine abweichende WA-Nummer gesetzt ist, uebernimmt der normale Footer-WA-Button sie automatisch (inkl. ?text=!) */
  var waHookBound = false;
  function bindWorkerWaIntercept(){ if (window.__cgV347OwnsWorkerPhones) return;
    if (waHookBound) return;
    waHookBound = true;
    document.addEventListener("click", function(e){
      var trg = e.target && e.target.closest && e.target.closest("#cgWpWaBtn");
      if (!trg) return;
      var sel = document.getElementById("cgV346WpWaSel");
      if (!sel || sel.value === "same") return;
      var customDigits = getWpWaDigits();
      if (!customDigits) return;
      var origOpen = window.open;
      var restored = false;
      var restore = function(){ if (!restored) { restored = true; window.open = origOpen; } };
      window.open = function(url, name, feats){
        var u = String(url || "");
        if (/^https?:\/\/wa\.me\//i.test(u)) {
          u = u.replace(/^(https?:\/\/wa\.me\/)\d*/i, "$1" + customDigits);
        } else if (/^https?:\/\/api\.whatsapp\.com\/send/i.test(u) && /[?&]phone=\d*/i.test(u)) {
          u = u.replace(/([?&]phone=)\d*/i, "$1" + customDigits);
        }
        restore();
        return origOpen.call(window, u, name, feats);
      };
      setTimeout(restore, 350);
    }, true);
  }

  /* ================= 4) KUNDENLISTE (+ NEU): VORWAHL-SELECT VOR #cgV327NcWa ================= */
  function syncNewCustWaSelect(){
    var waIn = document.getElementById("cgV327NcWa");
    if (!waIn || !waIn.parentElement) return;
    var lg = getLang();
    var wrap = waIn.parentElement;
    if (!wrap.classList.contains("cg-v346-nc-wa-wrap")) {
      wrap = document.createElement("div");
      wrap.className = "cg-v346-nc-wa-wrap";
      waIn.parentElement.insertBefore(wrap, waIn);
      var sel = document.createElement("select");
      sel.id = "cgV346NcWaSel";
      sel.className = "cg-v346-wa-sel";
      sel.setAttribute("aria-label", "WhatsApp Vorwahl");
      wrap.appendChild(sel);
      wrap.appendChild(waIn);
    }
    var selEl = document.getElementById("cgV346NcWaSel");
    if (selEl) buildCcOptions(selEl, lg, false);
  }

  /* ================= 5) TERMIN-TAB (#cgV323ApptModal): WHATSAPP-SELECT ZEILE ================= */
  function syncApptTabWaRow(){
    var modal = document.getElementById("cgV323ApptModal");
    if (!modal) return;
    var telIn = Array.from(modal.querySelectorAll("input[type='tel']")).find(function(inp){
      if (inp.closest("#cgV327CustPane") || inp.closest("#cgV326SavedPane")) return false;
      if (inp.id === "cgV346ApptWaIn" || inp.id === "cgV327NcWa" || inp.id === "cgV327NcPhone") return false;
      return true;
    });
    if (!telIn || !telIn.parentElement) return;
    var lg = getLang();
    var phTxt = lg === "tr" ? "WhatsApp numaras\u0131..." : (lg === "en" ? "WhatsApp number..." : "WhatsApp-Nr. (falls abweichend)...");
    var row = document.getElementById("cgV346ApptWaRow");
    if (!row) {
      row = document.createElement("div");
      row.id = "cgV346ApptWaRow";
      row.className = "cg-v346-wa-row";
      row.innerHTML =
        '<select id="cgV346ApptWaSel" class="cg-v346-wa-sel" aria-label="WhatsApp"></select>' +
        '<input type="tel" id="cgV346ApptWaIn" class="cg-v346-wa-in" inputmode="tel">' +
        '<button type="button" id="cgV346ApptWaOpen" class="cg-v346-wa-open">\uD83D\uDCAC</button>';
      var anchor = telIn.closest(".cg-v323-row2") || telIn;
      anchor.parentElement.insertBefore(row, anchor.nextSibling);

      var sel = row.querySelector("#cgV346ApptWaSel");
      var inp = row.querySelector("#cgV346ApptWaIn");
      var btn = row.querySelector("#cgV346ApptWaOpen");
      sel.addEventListener("change", function(){
        var isSame = (sel.value === "same");
        inp.disabled = isSame;
        if (isSame) inp.value = telIn.value || "";
        else inp.focus();
      });
      btn.addEventListener("click", function(e){
        e.stopPropagation();
        var raw = (sel.value === "same") ? (telIn.value || "") : (inp.value || "");
        var d = normWaDigits(sel.value === "same" ? "49" : sel.value, raw);
        if (d) window.open("https://wa.me/" + d, "_blank", "noopener,noreferrer");
        else if (sel.value !== "same") inp.focus();
      });
    }
    var selA = document.getElementById("cgV346ApptWaSel");
    var inpA = document.getElementById("cgV346ApptWaIn");
    buildCcOptions(selA, lg, true);
    if (inpA.placeholder !== phTxt) inpA.placeholder = phTxt;
    if (selA.value === "same") {
      inpA.disabled = true;
      if (inpA.value !== (telIn.value || "")) inpA.value = telIn.value || "";
    }
  }

  /* Vorwahl beim Klick auf "Speichern" im +Neu-Kundenformular sauber vor die WA-Nummer setzen */
  document.addEventListener("click", function(e){
    var saveBtn = e.target && e.target.closest && e.target.closest("#cgV327NcSave");
    if (!saveBtn) return;
    var sel = document.getElementById("cgV346NcWaSel");
    var waIn = document.getElementById("cgV327NcWa");
    if (!sel || !waIn) return;
    var raw = String(waIn.value || "").trim();
    if (!raw) return;
    var d = normWaDigits(sel.value, raw);
    if (d) waIn.value = "+" + d;
  }, true);

  /* ================= 6) GEDROSSELTER RUNNER (0 FREEZE) ================= */
  var waTimer = 0, waBusy = false;
  function runAll(){
    if (waBusy) return;
    waBusy = true;
    try {
      watchSplashState();
      syncWorkerWaRow();
      syncNewCustWaSelect();
      syncApptTabWaRow();
    } finally {
      waBusy = false;
    }
  }
  function schedule(){
    if (waBusy || waTimer) return;
    waTimer = setTimeout(function(){ waTimer = 0; runAll(); }, 110);
  }

  watchSplashState();
  bindWorkerWaIntercept();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){
    runAll();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  }); else {
    runAll();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  }
})();
;

/* === MODULE: cleango-v347-mega.js === */
/* Clean&Go Berlin - v347 JS:
   1) Telefon/WhatsApp Icon-Select + "+" Zweitnummer direkt oben in .cg-wp-cust-bar (inkl. Carrier-Badge & DB/WA-Sync)
   2) Unwraps versehentliche .cg-sel-wrap Wrapper um v346-Vorwahl-Selects im Termin/+Neu-Formular */
(function(){
  "use strict";
  if (window.__cgV347MegaActive) return;
  window.__cgV347MegaActive = true;
  window.__cgV347OwnsWorkerPhones = true;

  var STORE_KEY = "cg_v347_phones_by_cust_v1";

  var SVG_PHONE = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var SVG_WA    = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.98-1.52A9.94 9.94 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.95.9.9-2.88-.2-.31a8.2 8.2 0 1 1 6.73 3.62Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8s-.39-.12-.56.12-.64.8-.78.96-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.36 7.36 0 0 1-1.36-1.7c-.14-.24-.01-.37.1-.49.11-.11.25-.29.37-.43s.17-.25.25-.41.04-.31-.02-.43-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.82 4.82 0 0 0 1.01 2.56 11.02 11.02 0 0 0 4.23 3.74 14.2 14.2 0 0 0 1.41.52 3.4 3.4 0 0 0 1.56.1 2.56 2.56 0 0 0 1.67-1.18 2.06 2.06 0 0 0 .14-1.18c-.06-.11-.22-.17-.47-.29Z"/></svg>';
  var SVG_BOTH  = '<span class="cg-v348-dual-ico">' + SVG_PHONE + SVG_WA + '</span>';

  var I18N = {
    de: { both: "Tel. + WhatsApp", phone: "Telefon", wa: "WhatsApp", addTip: "Zweite Nummer (z. B. WhatsApp) hinzuf\u00FCgen", ph2Wa: "2. Nummer (WhatsApp)...", ph2Tel: "2. Nummer (Telefon)...", waShort: "Bitte vollst\u00E4ndige WhatsApp-Nummer eingeben (mind. 8 Ziffern).", openWa: "In WhatsApp \u00F6ffnen", del2: "Zweite Nummer entfernen", phTel: "Telefonnummer", phWa: "WhatsApp-Nummer" },
    tr: { both: "Tel. + WhatsApp", phone: "Telefon", wa: "WhatsApp", addTip: "2. numara ekle (\u00F6rn. WhatsApp)", ph2Wa: "2. Numara (WhatsApp)...", ph2Tel: "2. Numara (Telefon)...", waShort: "L\u00FCtfen ge\u00E7erli bir WhatsApp numaras\u0131 girin (en az 8 rakam).", openWa: "WhatsApp\u2019ta a\u00E7", del2: "2. numaray\u0131 kald\u0131r", phTel: "Telefon", phWa: "WhatsApp" },
    en: { both: "Phone + WhatsApp", phone: "Phone", wa: "WhatsApp", addTip: "Add second number (e.g. WhatsApp)", ph2Wa: "2nd number (WhatsApp)...", ph2Tel: "2nd number (Phone)...", waShort: "Please enter a valid WhatsApp number (at least 8 digits).", openWa: "Open in WhatsApp", del2: "Remove 2nd number", phTel: "Phone number", phWa: "WhatsApp number" }
  };

  function getLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }
  function trNow(){ return I18N[getLang()] || I18N.de; }

  function readStore(){
    try { var o = JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); return (o && typeof o === "object") ? o : {}; }
    catch (_) { return {}; }
  }
  function writeStore(obj){
    try { localStorage.setItem(STORE_KEY, JSON.stringify(obj || {})); } catch (_) {}
  }

  function normDigits(raw){
    var s = String(raw || "").trim().replace(/[^\d+]/g, "");
    if (!s) return "";
    if (s.charAt(0) === "+") return s.slice(1);
    if (s.indexOf("00") === 0) return s.slice(2);
    if (s.charAt(0) === "0") return "49" + s.slice(1);
    return s;
  }

  function detectCarrier(raw){
    var d = normDigits(raw);
    if (d.indexOf("49") === 0) d = "0" + d.slice(2);
    if (/^(0151|0160|0170|0171|0175)/.test(d)) return { label: "Telekom", cls: "is-telekom" };
    if (/^(0152|0162|0172|0173|0174)/.test(d)) return { label: "Vodafone", cls: "is-vodafone" };
    if (/^(0157|0159|0163|0176|0177|0178|0179)/.test(d)) return { label: "O\u2082", cls: "is-o2" };
    if (/^(0155)/.test(d)) return { label: "E-Plus", cls: "is-eplus" };
    return null;
  }

  function activeCustSlotKey(){
    var tabs = document.querySelectorAll("#cgWpCustTabs button, #cgWpCustTabs [role='tab']");
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].classList.contains("is-active") || tabs[i].getAttribute("aria-selected") === "true") {
        return "slot_" + i;
      }
    }
    var nm = ((document.getElementById("cgWpCustName") || {}).value || "").trim().toLowerCase();
    return nm ? ("name_" + nm) : "slot_0";
  }

  function getSlotData(){
    var key = activeCustSlotKey();
    var st = readStore()[key];
    return {
      key: key,
      m1: (st && (st.m1 === "phone" || st.m1 === "wa" || st.m1 === "both")) ? st.m1 : "both",
      m2: (st && (st.m2 === "phone" || st.m2 === "wa")) ? st.m2 : "wa",
      num2: (st && typeof st.num2 === "string") ? st.num2 : "",
      open2: !!(st && st.open2)
    };
  }
  function saveSlotData(patch){
    var map = readStore();
    var cur = getSlotData();
    var next = { m1: cur.m1, m2: cur.m2, num2: cur.num2, open2: cur.open2 };
    Object.keys(patch).forEach(function(k){ next[k] = patch[k]; });
    map[cur.key] = next;
    writeStore(map);
    return next;
  }

  function getResolvedPhones(){
    var d = getSlotData();
    var p1 = String((document.getElementById("cgWpCustPhone") || {}).value || "").trim();
    var p2 = String(d.num2 || "").trim();
    var phoneOut = p1, waOut = "";
    if (d.m1 === "wa") { waOut = p1; phoneOut = (d.m2 === "phone" && p2) ? p2 : p1; }
    else if (d.m1 === "phone") { phoneOut = p1; waOut = (d.m2 === "wa" && p2) ? p2 : ""; }
    else { phoneOut = p1; waOut = (d.m2 === "wa" && p2) ? p2 : p1; }
    return { phone: phoneOut, wa: waOut, slot1Mode: d.m1, slot2Mode: d.m2, num1: p1, num2: p2 };
  }
  window.cgV347GetResolvedPhones = getResolvedPhones;

  function showMiniToast(msg){
    if (typeof window.showToast === "function") { try { window.showToast(msg); return; } catch (_) {} }
    var el = document.getElementById("cgV347Toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "cgV347Toast";
      el.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;padding:8px 14px;border-radius:10px;background:#0f172a;color:#fde68a;border:1px solid #d4a03a;font-size:12px;font-weight:800;box-shadow:0 10px 24px rgba(0,0,0,.35);pointer-events:none;";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.display = "block";
    clearTimeout(el.__t);
    el.__t = setTimeout(function(){ el.style.display = "none"; }, 2600);
  }

  /* Schwebendes Icon-Auswahl-Popover (Telefon / WhatsApp / Tel. + WA) */
  var activePopTarget = null;
  function closeModePop(){
    var pop = document.getElementById("cgV347PhModePop");
    if (pop) pop.classList.remove("is-open");
    activePopTarget = null;
  }
  function openModePop(anchorBtn, slotNum){ if (window.__cgV351OwnsPhoneUi) return;
    var pop = document.getElementById("cgV347PhModePop");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "cgV347PhModePop";
      document.body.appendChild(pop);
      document.addEventListener("click", function(e){ if (!pop.classList.contains("is-open")) return; if (e.target && e.target.closest && (e.target.closest("#cgV347PhModePop") || e.target.closest(".cg-v347-ph-mode-btn"))) return; closeModePop(); }, true);
      document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeModePop(); });
    }
    if (pop.classList.contains("is-open") && activePopTarget === slotNum) { closeModePop(); return; }
    activePopTarget = slotNum;
    var t = trNow(), d = getSlotData();
    var opts = slotNum === 1
      ? [
          { val: "both",  lbl: t.both,  ico: SVG_BOTH,  cls: "is-both" },
          { val: "phone", lbl: t.phone, ico: SVG_PHONE, cls: "is-tel" },
          { val: "wa",    lbl: t.wa,    ico: SVG_WA,    cls: "is-wa"  }
        ]
      : [
          { val: "wa",    lbl: t.wa,    ico: SVG_WA,    cls: "is-wa"  },
          { val: "phone", lbl: t.phone, ico: SVG_PHONE, cls: "is-tel" }
        ];
    var curVal = slotNum === 1 ? d.m1 : d.m2;
    pop.innerHTML = opts.map(function(o){
      return '<button type="button" class="cg-v347-pop-opt ' + (o.val === curVal ? "is-active" : "") + '" data-v347-pick="' + o.val + '">' +
        '<span class="cg-v347-pop-ico ' + o.cls + '">' + o.ico + '</span><span>' + o.lbl + '</span></button>';
    }).join("");
    pop.querySelectorAll("[data-v347-pick]").forEach(function(b){
      b.addEventListener("click", function(e){
        e.stopPropagation();
        var picked = b.getAttribute("data-v347-pick");
        if (slotNum === 1) {
          var nextM2 = (picked === "wa") ? "phone" : "wa";
          saveSlotData({ m1: picked, m2: (getSlotData().num2 ? getSlotData().m2 : nextM2) });
        } else {
          saveSlotData({ m2: picked });
        }
        closeModePop();
        syncWorkerPhonesNow();
      });
    });
    var r = anchorBtn.getBoundingClientRect();
    pop.classList.add("is-open");
    var left = Math.max(8, Math.min((window.innerWidth || 1024) - 160, r.left));
    var top  = Math.min((window.innerHeight || 768) - 132, r.bottom + 5);
    pop.style.left = Math.round(left) + "px";
    pop.style.top  = Math.round(top)  + "px";
  }

  function applyModeBtnVisual(btn, mode){
    var t = trNow();
    var sig = mode + "|" + getLang();
    if (btn.dataset.v347Sig === sig) return;
    btn.dataset.v347Sig = sig;
    btn.classList.toggle("is-wa",   mode === "wa");
    btn.classList.toggle("is-both", mode === "both");
    btn.innerHTML = (mode === "phone") ? SVG_PHONE : ((mode === "both") ? SVG_BOTH : SVG_WA);
    btn.title = (mode === "wa") ? t.wa : (mode === "phone" ? t.phone : t.both);
  }

  function syncPh2Carrier(){
    var wrap = document.getElementById("cgV347Ph2Wrap");
    var inp  = document.getElementById("cgV347Ph2Input");
    var bdg  = document.getElementById("cgV347Ph2Net");
    if (!wrap || !inp || !bdg) return;
    var c = detectCarrier(inp.value);
    if (c) {
      bdg.textContent = c.label;
      bdg.className = "cg-net-badge is-show " + c.cls;
      wrap.classList.add("has-net-badge");
    } else {
      bdg.textContent = "";
      bdg.className = "cg-net-badge";
      wrap.classList.remove("has-net-badge");
    }
  }

  var lastLoadedSlot = "";
  function syncWorkerPhonesNow(){ if (window.__cgV351OwnsPhoneUi) return;
    var bar = document.querySelector("#cgWorkerProModal .cg-wp-cust-bar");
    var phWrap = bar ? bar.querySelector(".cg-wp-phone-wrap") : null;
    var ph1In  = document.getElementById("cgWpCustPhone");
    var addrBtn = document.getElementById("cgWpAddrTog");
    if (!bar || !phWrap || !ph1In || !addrBtn) return;

    /* Alte untere v346-Zeile sicher entfernen */
    var oldV346 = document.getElementById("cgV346WpWaRow");
    if (oldV346 && oldV346.parentElement) oldV346.parentElement.removeChild(oldV346);

    /* Net-Badge Klasse synchronisieren (damit Padding nur bei sichtbarem Badge Platz reserviert) */
    var net1 = document.getElementById("cgWpPhoneNetBadge");
    if (net1) phWrap.classList.toggle("has-net-badge", net1.classList.contains("is-show"));

    /* 1) Linker Telefon-/WhatsApp-Umschalter direkt in .cg-wp-phone-wrap */
    var m1Btn = document.getElementById("cgV347Ph1Mode");
    if (!m1Btn) {
      m1Btn = document.createElement("button");
      m1Btn.type = "button";
      m1Btn.id = "cgV347Ph1Mode";
      m1Btn.className = "cg-v347-ph-mode-btn";
      phWrap.insertBefore(m1Btn, ph1In);
      m1Btn.addEventListener("click", function(e){ e.stopPropagation(); openModePop(m1Btn, 1); });
    }

    /* 2) Kompakter "+" Button fuer 2. Nummer direkt zwischen Tel./WA & Standort */
    var addBtn = document.getElementById("cgV347AddPh2Btn");
    if (!addBtn) {
      addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.id = "cgV347AddPh2Btn";
      addBtn.textContent = "+";
      bar.insertBefore(addBtn, addrBtn);
      addBtn.addEventListener("click", function(e){
        e.stopPropagation();
        var cur = getSlotData();
        var nextOpen = !cur.open2;
        saveSlotData({ open2: nextOpen });
        syncWorkerPhonesNow();
        if (nextOpen) {
          var i2 = document.getElementById("cgV347Ph2Input");
          if (i2) setTimeout(function(){ try { i2.focus(); } catch (_) {} }, 25);
        }
      });
    }

    /* 3) Zweite Telefon-/WhatsApp-Zeile direkt unter .cg-wp-cust-bar */
    var row2 = document.getElementById("cgV347Ph2Row");
    if (!row2 && bar.parentElement) {
      row2 = document.createElement("div");
      row2.id = "cgV347Ph2Row";
      row2.innerHTML =
        '<div id="cgV347Ph2Wrap">' +
          '<button type="button" id="cgV347Ph2Mode" class="cg-v347-ph-mode-btn"></button>' +
          '<input type="tel" id="cgV347Ph2Input" inputmode="tel">' +
          '<span class="cg-net-badge" id="cgV347Ph2Net"></span>' +
        '</div>' +
        '<button type="button" id="cgV347Ph2WaBtn">' + SVG_WA + '</button>' +
        '<button type="button" id="cgV347Ph2Del">&times;</button>';
      bar.parentElement.insertBefore(row2, bar.nextSibling);

      var m2B = row2.querySelector("#cgV347Ph2Mode");
      var i2E = row2.querySelector("#cgV347Ph2Input");
      var w2B = row2.querySelector("#cgV347Ph2WaBtn");
      var d2B = row2.querySelector("#cgV347Ph2Del");

      m2B.addEventListener("click", function(e){ e.stopPropagation(); openModePop(m2B, 2); });
      i2E.addEventListener("input", function(){ saveSlotData({ num2: i2E.value, open2: true }); syncPh2Carrier(); });
      w2B.addEventListener("click", function(e){
        e.stopPropagation();
        var d = normDigits(i2E.value);
        if (d.replace(/\D/g, "").length < 8) { showMiniToast(trNow().waShort); i2E.focus(); return; }
        window.open("https://wa.me/" + d, "_blank", "noopener,noreferrer");
      });
      d2B.addEventListener("click", function(e){
        e.stopPropagation();
        i2E.value = "";
        saveSlotData({ num2: "", open2: false });
        syncPh2Carrier();
        syncWorkerPhonesNow();
      });
    }

    var t = trNow(), data = getSlotData();
    if (data.key !== lastLoadedSlot) {
      lastLoadedSlot = data.key;
      var inp2 = document.getElementById("cgV347Ph2Input");
      if (inp2 && inp2.value !== data.num2) inp2.value = data.num2 || "";
      syncPh2Carrier();
    }

    applyModeBtnVisual(m1Btn, data.m1);
    var m2Btn = document.getElementById("cgV347Ph2Mode");
    if (m2Btn) applyModeBtnVisual(m2Btn, data.m2);

    var showRow2 = !!(data.open2 || (data.num2 && data.num2.trim()));
    if (row2) { row2.classList.toggle("is-open", showRow2); row2.style.setProperty("display", showRow2 ? "flex" : "none", "important"); }
    addBtn.classList.toggle("is-open", showRow2);
    addBtn.classList.toggle("has-data", !!(data.num2 && data.num2.trim()));
    addBtn.title = t.addTip;
    var addTxt = showRow2 ? "\u2212" : "+";
    if (addBtn.textContent !== addTxt) addBtn.textContent = addTxt;

    var inp2El = document.getElementById("cgV347Ph2Input");
    if (inp2El) {
      var ph2 = (data.m2 === "phone") ? t.ph2Tel : t.ph2Wa;
      if (inp2El.placeholder !== ph2) inp2El.placeholder = ph2;
    }
    var w2Btn = document.getElementById("cgV347Ph2WaBtn");
    if (w2Btn) { w2Btn.title = t.openWa; w2Btn.style.display = (data.m2 === "wa") ? "inline-flex" : "none"; }
    var d2Btn = document.getElementById("cgV347Ph2Del");
    if (d2Btn) d2Btn.title = t.del2;
  }

  /* Falls cleango-core.js v346-Vorwahl-Selects im Termin/+Neu-Formular ummantelt hat, sauber entpacken */
  function unwrapV346Selects(){
    ["cgV346NcWaSel", "cgV346ApptWaSel"].forEach(function(id){
      var sel = document.getElementById(id);
      if (!sel || !sel.parentElement) return;
      sel.setAttribute("data-cg-sel-bound", "1");
      sel.classList.remove("cg-native-sel-hidden");
      var wrap = sel.parentElement;
      if (wrap.classList.contains("cg-sel-wrap") && wrap.parentElement) {
        wrap.parentElement.insertBefore(sel, wrap);
        wrap.parentElement.removeChild(wrap);
      }
    });
  }

  /* Footer-WA-Button (#cgWpWaBtn) verwendet immer die erkannte WhatsApp-Nummer inkl. Angebotstext! */
  document.addEventListener("click", function(e){
    var trg = e.target && e.target.closest && e.target.closest("#cgWpWaBtn");
    if (!trg) return;
    var resolved = getResolvedPhones();
    var digits = normDigits(resolved.wa || resolved.phone);
    if (!digits || digits.replace(/\D/g, "").length < 8) return;
    var origOpen = window.open, restored = false;
    var restore = function(){ if (!restored) { restored = true; window.open = origOpen; } };
    window.open = function(url, name, feats){
      var u = String(url || "");
      if (/^https?:\/\/wa\.me\//i.test(u)) u = u.replace(/^(https?:\/\/wa\.me\/)\d*/i, "$1" + digits);
      else if (/^https?:\/\/api\.whatsapp\.com\/send/i.test(u) && /[?&]phone=\d*/i.test(u)) u = u.replace(/([?&]phone=)\d*/i, "$1" + digits);
      restore();
      return origOpen.call(window, u, name, feats);
    };
    setTimeout(restore, 350);
  }, true);

  /* Speichern in Kundenliste uebernimmt automatisch beide Nummern (phone + whatsapp) */
  function wrapDbSaveCustomer(db){
    if (!db || db.__v347SaveWrapped || typeof db.saveCustomer !== "function") return;
    db.__v347SaveWrapped = true;
    var origSave = db.saveCustomer.bind(db);
    db.saveCustomer = async function(rec){
      var src = Object.assign({}, rec || {});
      var wm = document.getElementById("cgWorkerProModal");
      var am = document.getElementById("cgV323ApptModal");
      if (wm && wm.classList.contains("is-open") && !(am && am.classList.contains("is-open"))) {
        var r = getResolvedPhones();
        if (r.phone) src.phone = r.phone;
        if (r.wa)    src.whatsapp = r.wa;
      }
      return await origSave(src);
    };
  }

  var tId = 0, busy = false;
  function runAll(){
    if (busy) return;
    busy = true;
    try {
      if (window.CG_STAFF_DB) wrapDbSaveCustomer(window.CG_STAFF_DB);
      if (window.CG_FIREBASE_APPTS) wrapDbSaveCustomer(window.CG_FIREBASE_APPTS);
      syncWorkerPhonesNow();
      unwrapV346Selects();
    } finally {
      busy = false;
    }
  }
  function schedule(ms){
    if (busy || tId) return;
    tId = setTimeout(function(){ tId = 0; runAll(); }, typeof ms === "number" ? ms : 120);
  }

  function boot(){
    runAll();
    new MutationObserver(function(){ schedule(120); }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("click", function(e){
      if (e.target && e.target.closest && e.target.closest("#cgWpCustTabs button, #cgWpCustTabs [role='tab']")) {
        setTimeout(function(){ lastLoadedSlot = ""; runAll(); }, 35);
      }
    }, true);
    try { new MutationObserver(function(){ schedule(80); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] }); } catch (_) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v349-mega.js === */
/* Clean&Go Berlin - v349 JS:
   1) Versteckt Cleany sofort bei geoeffneter Mitarbeiter-Anmeldung / PIN-Modal / Rechner
   2) Richtet Cleany (Orb, Mini-Tab & 3D-Figur) automatisch am geoeffneten PIN / Multi-Dock aus (0% Ueberlappen/Unterlappen!) */
(function(){
  "use strict";
  if (window.__cgV349MegaActive) return;
  window.__cgV349MegaActive = true;

  var BLOCKING_SELS = [
    "#cgV242WorkerModal.is-open",
    "#cgV242SupModal.is-open",
    "#cgPinModal.is-open",
    "#cgCalcPinModal.is-open",
    "#cgWorkerProModal.is-open",
    "#cgV323ApptModal.is-open",
    "#cgCarpetSketchModal.is-open",
    "#cgSupervisorModal.is-open",
    "#cgWpPngModal.is-open",
    ".cg-auth-modal.is-open"
  ].join(",");

  function isRectVisible(el){
    if (!el) return false;
    var cs = window.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.05) return false;
    var r = el.getBoundingClientRect();
    return r.width > 12 && r.height > 12;
  }

  function getUnionPinRect(){
    var targets = [
      document.getElementById("cgWpMultiDock"),
      document.getElementById("cgFlowStackMenu"),
      document.getElementById("cgV250MiniPinOrb")
    ];
    var left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity, found = false;
    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      if (!isRectVisible(el)) continue;
      var r = el.getBoundingClientRect();
      if (r.left < left) left = r.left;
      if (r.top < top) top = r.top;
      if (r.right > right) right = r.right;
      if (r.bottom > bottom) bottom = r.bottom;
      found = true;
    }
    if (!found) return null;
    return { left: left, top: top, right: right, bottom: bottom, width: right - left, height: bottom - top };
  }

  function overlaps(a, b, pad){
    var p = pad || 10;
    return !(a.right + p <= b.left || a.left - p >= b.right || a.bottom + p <= b.top || a.top - p >= b.bottom);
  }

  function arrangeCleanyAroundPin(){
    var blocked = !!document.querySelector(BLOCKING_SELS);
    document.documentElement.classList.toggle("cg-v349-cleany-hide", blocked);
    if (blocked) return;

    if (window.__cgV350PinOnlyArrange) return; var pinR = getUnionPinRect();
    var vw = window.innerWidth || 1024;
    var vh = window.innerHeight || 768;

    /* 1) Cleany-Orb (#cgCl21OrbWrap) sauber am PIN ausrichten */
    var orb = document.getElementById("cgCl21OrbWrap");
    if (pinR && isRectVisible(orb)) {
      var or = orb.getBoundingClientRect();
      if (overlaps(or, pinR, 10)) {
        var newTop = Math.round(pinR.top - or.height - 12);
        var newLeft = Math.round(pinR.left);
        if (newTop < 64) {
          /* Kein Platz darueber -> rechts neben den PIN setzen oder nach oben-links ausweichen */
          if (pinR.right + 12 + or.width < vw - 8) {
            newLeft = Math.round(pinR.right + 12);
            newTop = Math.max(64, Math.min(vh - or.height - 10, Math.round(pinR.top)));
          } else {
            newLeft = (pinR.left > vw * 0.4) ? 12 : Math.max(10, vw - or.width - 12);
            newTop = 68;
          }
        }
        newLeft = Math.max(8, Math.min(vw - or.width - 8, newLeft));
        orb.style.left = newLeft + "px";
        orb.style.top  = newTop + "px";
        orb.style.right = "auto";
        orb.style.bottom = "auto";
      }
    }

    /* 2) Cleany Mini-Tab (#cgCl21DockTab) am linken Rand nicht vom PIN ueberdecken lassen */
    var tab = document.getElementById("cgCl21DockTab");
    if (pinR && isRectVisible(tab)) {
      var tr = tab.getBoundingClientRect();
      if (overlaps(tr, pinR, 8)) {
        var tabTop = Math.round(pinR.top - tr.height - 14);
        if (tabTop < 68) tabTop = Math.min(vh - tr.height - 12, Math.round(pinR.bottom + 14));
        tab.style.top = Math.max(68, tabTop) + "px";
        tab.style.transform = "none";
      }
    }

    /* 3) Aktive 3D-Cleany-Figur (.cg-cl21-actor.is-live) ueber dem PIN anordnen statt dahinter/darueber */
    var actor = document.querySelector("#cgCl21Stage .cg-cl21-actor.is-live");
    if (actor) {
      if (pinR) {
        var ar = actor.getBoundingClientRect();
        if (overlaps(ar, pinR, 8)) {
          var neededBottom = Math.max(12, Math.round(vh - pinR.top + 12));
          if (neededBottom + ar.height < vh - 60) {
            actor.style.bottom = neededBottom + "px";
            actor.style.top = "auto";
          } else {
            actor.style.top = "72px";
            actor.style.bottom = "auto";
          }
        }
      } else {
        if (actor.style.bottom) actor.style.removeProperty("bottom");
        if (actor.style.top) actor.style.removeProperty("top");
      }
    }
  }

  function boot(){
    arrangeCleanyAroundPin();
    window.addEventListener("resize", arrangeCleanyAroundPin, { passive: true });
    document.addEventListener("pointerup", function(){ setTimeout(arrangeCleanyAroundPin, 60); }, { passive: true });
    document.addEventListener("click", function(){ setTimeout(arrangeCleanyAroundPin, 80); }, true);
    setInterval(arrangeCleanyAroundPin, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v350-mega.js === */
/* Clean&Go Berlin - v350 JS:
   1) PIN positioniert sich EINMALIG beim Starten dort, wo Cleany NICHT ist (Cleany wird nie bewegt!)
   2) Bulletproof Telefon / WhatsApp / Tel.+WA Auswahl-Menue fuer Feld 1 & Feld 2 + sauberer Placeholder */
(function(){
  "use strict";
  if (window.__cgV350MegaActive) return;
  window.__cgV350MegaActive = true;
  window.__cgV350PinOnlyArrange = true;

  var STORE_KEY = "cg_v347_phones_by_cust_v1";
  var SVG_PHONE = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var SVG_WA    = '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.98-1.52A9.94 9.94 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.95.9.9-2.88-.2-.31a8.2 8.2 0 1 1 6.73 3.62Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8s-.39-.12-.56.12-.64.8-.78.96-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.36 7.36 0 0 1-1.36-1.7c-.14-.24-.01-.37.1-.49.11-.11.25-.29.37-.43s.17-.25.25-.41.04-.31-.02-.43-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.82 4.82 0 0 0 1.01 2.56 11.02 11.02 0 0 0 4.23 3.74 14.2 14.2 0 0 0 1.41.52 3.4 3.4 0 0 0 1.56.1 2.56 2.56 0 0 0 1.67-1.18 2.06 2.06 0 0 0 .14-1.18c-.06-.11-.22-.17-.47-.29Z"/></svg>';
  var SVG_BOTH  = '<span class="cg-v348-dual-ico">' + SVG_PHONE + SVG_WA + '</span>';

  var I18N = {
    de: { both: "Tel. + WhatsApp", phone: "Nur Telefon", wa: "Nur WhatsApp", phBoth: "Tel. / WhatsApp", phPhone: "Telefonnummer", phWa: "WhatsApp-Nummer" },
    tr: { both: "Tel. + WhatsApp", phone: "Sadece Telefon", wa: "Sadece WhatsApp", phBoth: "Tel. / WhatsApp", phPhone: "Telefon", phWa: "WhatsApp" },
    en: { both: "Phone + WhatsApp", phone: "Phone only", wa: "WhatsApp only", phBoth: "Phone / WhatsApp", phPhone: "Phone number", phWa: "WhatsApp number" }
  };

  function getLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }
  function trNow(){ return I18N[getLang()] || I18N.de; }

  /* ================= 1) PIN NUR BEIM STARTEN ABSEITS VON CLEANY POSITIONIEREN ================= */
  var pinPositionedOnce = false;
  function isVis(el){
    if (!el) return false;
    var cs = window.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.05) return false;
    var r = el.getBoundingClientRect();
    return r.width > 12 && r.height > 12;
  }
  function rectsOverlap(a, b, pad){
    var p = pad || 12;
    return !(a.right + p <= b.left || a.left - p >= b.right || a.bottom + p <= b.top || a.top - p >= b.bottom);
  }
  function getCleanyRects(){
    var out = [];
    ["cgCl21OrbWrap", "cgCl21DockTab"].forEach(function(id){
      var el = document.getElementById(id);
      if (isVis(el)) out.push(el.getBoundingClientRect());
    });
    var act = document.querySelector("#cgCl21Stage .cg-cl21-actor.is-live");
    if (isVis(act)) out.push(act.getBoundingClientRect());
    return out;
  }

  function positionPinOnceOnStart(){
    var dock = document.getElementById("cgWpMultiDock");
    var orb  = document.getElementById("cgV250MiniPinOrb");
    var pinEl = isVis(dock) ? dock : (isVis(orb) ? orb : null);
    if (!pinEl) {
      /* Wenn PIN abgemeldet/geschlossen wurde, beim naechsten Start wieder einmalig pruefen */
      pinPositionedOnce = false;
      return;
    }
    if (pinPositionedOnce) return;
    pinPositionedOnce = true;

    var cRects = getCleanyRects();
    if (!cRects.length) return;
    var pr = pinEl.getBoundingClientRect();
    var hit = cRects.some(function(cr){ return rectsOverlap(pr, cr, 12); });
    if (!hit) return;

    var vw = window.innerWidth || 1024;
    var vh = window.innerHeight || 768;
    var candidates = [
      { x: Math.max(10, vw - pr.width - 14), y: Math.max(70, vh - pr.height - 16) },
      { x: 14, y: Math.max(70, vh - pr.height - 16) },
      { x: Math.max(10, vw - pr.width - 14), y: 76 },
      { x: Math.round((vw - pr.width) / 2), y: Math.max(70, vh - pr.height - 16) }
    ];
    for (var i = 0; i < candidates.length; i++) {
      var cand = candidates[i];
      var testR = { left: cand.x, top: cand.y, right: cand.x + pr.width, bottom: cand.y + pr.height };
      if (!cRects.some(function(cr){ return rectsOverlap(testR, cr, 10); })) {
        pinEl.style.setProperty("left", cand.x + "px", "important");
        pinEl.style.setProperty("top",  cand.y + "px", "important");
        pinEl.style.setProperty("right", "auto", "important");
        pinEl.style.setProperty("bottom", "auto", "important");
        break;
      }
    }
  }

  /* ================= 2) BULLETPROOF TELEFON / WHATSAPP AUSWAHLMENUE ================= */
  function readStore(){
    try { var o = JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); return (o && typeof o === "object") ? o : {}; }
    catch (_) { return {}; }
  }
  function writeStore(obj){
    try { localStorage.setItem(STORE_KEY, JSON.stringify(obj || {})); } catch (_) {}
  }
  function activeSlotKey(){
    var tabs = document.querySelectorAll("#cgWpCustTabs button, #cgWpCustTabs [role='tab']");
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].classList.contains("is-active") || tabs[i].getAttribute("aria-selected") === "true") return "slot_" + i;
    }
    return "slot_0";
  }
  function getSlot(){
    var k = activeSlotKey(), st = readStore()[k];
    return {
      key: k,
      m1: (st && (st.m1 === "phone" || st.m1 === "wa" || st.m1 === "both")) ? st.m1 : "both",
      m2: (st && (st.m2 === "phone" || st.m2 === "wa")) ? st.m2 : "wa",
      num2: (st && typeof st.num2 === "string") ? st.num2 : "",
      open2: !!(st && st.open2)
    };
  }
  function saveSlot(patch){
    var map = readStore(), cur = getSlot();
    var next = { m1: cur.m1, m2: cur.m2, num2: cur.num2, open2: cur.open2 };
    Object.keys(patch).forEach(function(k){ next[k] = patch[k]; });
    map[cur.key] = next;
    writeStore(map);
    return next;
  }

  function applyBtnVisual(btn, mode){
    if (!btn) return;
    var t = trNow();
    btn.classList.toggle("is-wa",   mode === "wa");
    btn.classList.toggle("is-both", mode === "both");
    btn.innerHTML = (mode === "phone") ? SVG_PHONE : ((mode === "both") ? SVG_BOTH : SVG_WA);
    btn.title = (mode === "wa") ? t.wa : (mode === "phone" ? t.phone : t.both);
    btn.dataset.v347Sig = mode + "|" + getLang();
  }

  function syncCleanPlaceholders(){ if (window.__cgV351OwnsPhoneUi) return;
    var ph1 = document.getElementById("cgWpCustPhone");
    if (!ph1) return;
    var d = getSlot(), t = trNow();
    var want = (d.m1 === "phone") ? t.phPhone : ((d.m1 === "wa") ? t.phWa : t.phBoth);
    if (ph1.placeholder !== want) ph1.placeholder = want;
  }

  var openSlotNum = 0;
  function closePop(){
    var p = document.getElementById("cgV350PhPop");
    if (p) p.classList.remove("is-open");
    openSlotNum = 0;
  }

  function openPop(anchorBtn, slotNum){ if (window.__cgV351OwnsPhoneUi) return;
    var pop = document.getElementById("cgV350PhPop");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "cgV350PhPop";
      document.body.appendChild(pop);
    }
    if (pop.classList.contains("is-open") && openSlotNum === slotNum) {
      closePop();
      return;
    }
    openSlotNum = slotNum;
    var t = trNow(), d = getSlot();
    var curVal = (slotNum === 1) ? d.m1 : d.m2;
    var opts = (slotNum === 1)
      ? [
          { val: "both",  lbl: t.both,  ico: SVG_BOTH,  cls: "is-both" },
          { val: "phone", lbl: t.phone, ico: SVG_PHONE, cls: "is-tel"  },
          { val: "wa",    lbl: t.wa,    ico: SVG_WA,    cls: "is-wa"   }
        ]
      : [
          { val: "wa",    lbl: t.wa,    ico: SVG_WA,    cls: "is-wa"   },
          { val: "phone", lbl: t.phone, ico: SVG_PHONE, cls: "is-tel"  }
        ];

    pop.innerHTML = opts.map(function(o){
      return '<button type="button" class="cg-v350-opt' + (o.val === curVal ? " is-active" : "") + '" data-v350-val="' + o.val + '">' +
        '<span class="cg-v350-ico ' + o.cls + '">' + o.ico + '</span><span>' + o.lbl + '</span></button>';
    }).join("");

    var r = anchorBtn.getBoundingClientRect();
    var vw = window.innerWidth || 1024, vh = window.innerHeight || 768;
    var left = Math.max(8, Math.min(vw - 170, Math.round(r.left)));
    var top  = Math.min(vh - 140, Math.round(r.bottom + 5));
    pop.style.left = left + "px";
    pop.style.top  = top  + "px";
    pop.classList.add("is-open");
  }

  /* Capture-Phase Delegation: faengt Klicks auf Icon-Buttons & Popover-Optionen 100% vor v347 ab! */
  document.addEventListener("click", function(e){ if (window.__cgV351OwnsPhoneUi) return; var opt = e.target && e.target.closest && e.target.closest("#cgV350PhPop .cg-v350-opt");
    if (opt) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      var val = opt.getAttribute("data-v350-val");
      if (openSlotNum === 1) {
        var nextM2 = (val === "wa") ? "phone" : "wa";
        saveSlot({ m1: val, m2: (getSlot().num2 ? getSlot().m2 : nextM2) });
        applyBtnVisual(document.getElementById("cgV347Ph1Mode"), val);
        applyBtnVisual(document.getElementById("cgV347Ph2Mode"), getSlot().m2);
      } else if (openSlotNum === 2) {
        saveSlot({ m2: val });
        applyBtnVisual(document.getElementById("cgV347Ph2Mode"), val);
        var w2Btn = document.getElementById("cgV347Ph2WaBtn");
        if (w2Btn) w2Btn.style.display = (val === "wa") ? "inline-flex" : "none";
      }
      syncCleanPlaceholders();
      closePop();
      return;
    }

    var m1 = e.target && e.target.closest && e.target.closest("#cgV347Ph1Mode");
    if (m1) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      openPop(m1, 1);
      return;
    }

    var m2 = e.target && e.target.closest && e.target.closest("#cgV347Ph2Mode");
    if (m2) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      openPop(m2, 2);
      return;
    }

    if (openSlotNum && !(e.target && e.target.closest && e.target.closest("#cgV350PhPop"))) {
      closePop();
    }
  }, true);

  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && openSlotNum) closePop();
  }, true);

  function boot(){
    positionPinOnceOnStart();
    syncCleanPlaceholders();
    setInterval(function(){
      positionPinOnceOnStart();
      syncCleanPlaceholders();
    }, 450);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v351-mega.js === */
/* Clean&Go Berlin - v352 Unified Phone/WA Controller:
   - In-Memory-State + localStorage (funktioniert auch unter file:// zu 100%)
   - Direkte Event-Listener auf den Menue-Optionen -> sofortiger Wechsel von Icon, Farbe, Rahmen & Placeholder!
   - "+" Button oeffnet 2. Nummern-Zeile direkt darunter mit eigenem Modus, Netz-Badge, WA-Button & X */
(function(){
  "use strict";
  if (window.__cgV352PhoneActive) return;
  window.__cgV352PhoneActive = true;
  window.__cgV351MegaActive  = true;
  window.__cgV351OwnsPhoneUi = true;

  var STORE_KEY = "cg_v352_phones_v1";
  var memStore  = {};
  try {
    var saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    if (saved && typeof saved === "object") memStore = saved;
  } catch (_) {}

  var SVG_PHONE = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var SVG_WA    = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.98-1.52A9.94 9.94 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.95.9.9-2.88-.2-.31a8.2 8.2 0 1 1 6.73 3.62Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8s-.39-.12-.56.12-.64.8-.78.96-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.36 7.36 0 0 1-1.36-1.7c-.14-.24-.01-.37.1-.49.11-.11.25-.29.37-.43s.17-.25.25-.41.04-.31-.02-.43-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.82 4.82 0 0 0 1.01 2.56 11.02 11.02 0 0 0 4.23 3.74 14.2 14.2 0 0 0 1.41.52 3.4 3.4 0 0 0 1.56.1 2.56 2.56 0 0 0 1.67-1.18 2.06 2.06 0 0 0 .14-1.18c-.06-.11-.22-.17-.47-.29Z"/></svg>';
  var SVG_BOTH  = '<span class="cg-v348-dual-ico">' + SVG_PHONE + SVG_WA + '</span>';

  var I18N = {
    de: { both: "Tel. + WhatsApp", phone: "Nur Telefon", wa: "Nur WhatsApp", phBoth: "Tel. / WhatsApp", phPhone: "Nur Telefonnummer", phWa: "Nur WhatsApp-Nummer", addTip: "2. Nummer hinzuf\u00FCgen", ph2Wa: "2. Nummer (WhatsApp)...", ph2Tel: "2. Nummer (Telefon)...", waShort: "Bitte vollst\u00E4ndige WhatsApp-Nummer eingeben (mind. 8 Ziffern).", openWa: "In WhatsApp \u00F6ffnen", del2: "2. Nummer entfernen" },
    tr: { both: "Tel. + WhatsApp", phone: "Sadece Telefon", wa: "Sadece WhatsApp", phBoth: "Tel. / WhatsApp", phPhone: "Sadece Telefon", phWa: "Sadece WhatsApp", addTip: "2. numara ekle", ph2Wa: "2. Numara (WhatsApp)...", ph2Tel: "2. Numara (Telefon)...", waShort: "L\u00FCtfen ge\u00E7erli bir WhatsApp numaras\u0131 girin (en az 8 rakam).", openWa: "WhatsApp\u2019ta a\u00E7", del2: "2. numaray\u0131 kald\u0131r" },
    en: { both: "Phone + WhatsApp", phone: "Phone only", wa: "WhatsApp only", phBoth: "Phone / WhatsApp", phPhone: "Phone number only", phWa: "WhatsApp number only", addTip: "Add 2nd number", ph2Wa: "2nd number (WhatsApp)...", ph2Tel: "2nd number (Phone)...", waShort: "Please enter a valid WhatsApp number (at least 8 digits).", openWa: "Open in WhatsApp", del2: "Remove 2nd number" }
  };

  function getLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }
  function trNow(){ return I18N[getLang()] || I18N.de; }

  function normDigits(raw){
    var s = String(raw || "").trim().replace(/[^\d+]/g, "");
    if (!s) return "";
    if (s.charAt(0) === "+") return s.slice(1);
    if (s.indexOf("00") === 0) return s.slice(2);
    if (s.charAt(0) === "0") return "49" + s.slice(1);
    return s;
  }

  function detectCarrier(raw){
    var d = normDigits(raw);
    if (d.indexOf("49") === 0) d = "0" + d.slice(2);
    if (/^(0151|0160|0170|0171|0175)/.test(d)) return { label: "Telekom", cls: "is-telekom" };
    if (/^(0152|0162|0172|0173|0174)/.test(d)) return { label: "Vodafone", cls: "is-vodafone" };
    if (/^(0157|0159|0163|0176|0177|0178|0179)/.test(d)) return { label: "O\u2082", cls: "is-o2" };
    if (/^(0155)/.test(d)) return { label: "E-Plus", cls: "is-eplus" };
    return null;
  }

  function activeSlotKey(){
    var tabs = document.querySelectorAll("#cgWpCustTabs button, #cgWpCustTabs [role='tab']");
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].classList.contains("is-active") || tabs[i].getAttribute("aria-selected") === "true") return "slot_" + i;
    }
    return "slot_0";
  }

  function getSlot(){
    var key = activeSlotKey();
    var st = memStore[key];
    return {
      key: key,
      m1: (st && (st.m1 === "phone" || st.m1 === "wa" || st.m1 === "both")) ? st.m1 : "both",
      m2: (st && (st.m2 === "phone" || st.m2 === "wa")) ? st.m2 : "wa",
      num2: (st && typeof st.num2 === "string") ? st.num2 : "",
      open2: !!(st && st.open2)
    };
  }

  function saveSlot(patch){
    var cur = getSlot();
    var next = { m1: cur.m1, m2: cur.m2, num2: cur.num2, open2: cur.open2 };
    Object.keys(patch).forEach(function(k){ next[k] = patch[k]; });
    memStore[cur.key] = next;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(memStore)); } catch (_) {}
    return next;
  }

  function getResolvedPhones(){
    var d = getSlot();
    var p1 = String((document.getElementById("cgWpCustPhone") || {}).value || "").trim();
    var p2 = String(d.num2 || "").trim();
    var phoneOut = p1, waOut = "";
    if (d.m1 === "wa") { waOut = p1; phoneOut = (d.m2 === "phone" && p2) ? p2 : p1; }
    else if (d.m1 === "phone") { phoneOut = p1; waOut = (d.m2 === "wa" && p2) ? p2 : ""; }
    else { phoneOut = p1; waOut = (d.m2 === "wa" && p2) ? p2 : p1; }
    return { phone: phoneOut, wa: waOut, slot1Mode: d.m1, slot2Mode: d.m2, num1: p1, num2: p2 };
  }
  window.cgV347GetResolvedPhones = getResolvedPhones;

  function applyBtnStyle(btn, mode){
    if (!btn) return;
    var t = trNow();
    btn.classList.remove("is-wa", "is-both", "is-phone");
    if (mode === "wa") btn.classList.add("is-wa");
    else if (mode === "both") btn.classList.add("is-both");
    else btn.classList.add("is-phone");
    btn.innerHTML = (mode === "phone") ? SVG_PHONE : ((mode === "both") ? SVG_BOTH : SVG_WA);
    btn.title = (mode === "wa") ? t.wa : (mode === "phone" ? t.phone : t.both);
  }

  function syncPh2Carrier(){
    var wrap = document.getElementById("cgV347Ph2Wrap");
    var inp  = document.getElementById("cgV347Ph2Input");
    var bdg  = document.getElementById("cgV347Ph2Net");
    if (!wrap || !inp || !bdg) return;
    var c = detectCarrier(inp.value);
    if (c) {
      bdg.textContent = c.label;
      bdg.className = "cg-net-badge is-show " + c.cls;
      wrap.classList.add("has-net-badge");
    } else {
      bdg.textContent = "";
      bdg.className = "cg-net-badge";
      wrap.classList.remove("has-net-badge");
    }
  }

  var openSlot = 0;
  function closePop(){
    var p = document.getElementById("cgV351Pop");
    if (p) p.classList.remove("is-open");
    openSlot = 0;
  }

  function selectMode(slotNum, val){
    if (slotNum === 1) {
      var cur = getSlot();
      var nextM2 = (val === "wa") ? "phone" : "wa";
      saveSlot({ m1: val, m2: (cur.num2 ? cur.m2 : nextM2) });
    } else if (slotNum === 2) {
      saveSlot({ m2: val });
    }
    closePop();
    renderPhoneUi();
  }

  function openPop(btn, slotNum){
    var pop = document.getElementById("cgV351Pop");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "cgV351Pop";
      document.body.appendChild(pop);
    }
    if (pop.classList.contains("is-open") && openSlot === slotNum) {
      closePop();
      return;
    }
    openSlot = slotNum;
    var t = trNow(), d = getSlot();
    var cur = (slotNum === 1) ? d.m1 : d.m2;
    var opts = (slotNum === 1)
      ? [
          { val: "both",  lbl: t.both,  ico: SVG_BOTH,  cls: "is-both" },
          { val: "phone", lbl: t.phone, ico: SVG_PHONE, cls: "is-tel"  },
          { val: "wa",    lbl: t.wa,    ico: SVG_WA,    cls: "is-wa"   }
        ]
      : [
          { val: "wa",    lbl: t.wa,    ico: SVG_WA,    cls: "is-wa"   },
          { val: "phone", lbl: t.phone, ico: SVG_PHONE, cls: "is-tel"  }
        ];

    pop.innerHTML = "";
    opts.forEach(function(o){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "cg-v351-opt" + (o.val === cur ? " is-active" : "");
      b.innerHTML = '<span class="cg-v351-ico ' + o.cls + '">' + o.ico + '</span><span>' + o.lbl + '</span>';
      b.addEventListener("pointerdown", function(ev){
        ev.preventDefault();
        ev.stopPropagation();
        selectMode(slotNum, o.val);
      });
      b.addEventListener("click", function(ev){
        ev.preventDefault();
        ev.stopPropagation();
        selectMode(slotNum, o.val);
      });
      pop.appendChild(b);
    });

    var r = btn.getBoundingClientRect();
    var vw = window.innerWidth || 1024, vh = window.innerHeight || 768;
    pop.style.left = Math.max(8, Math.min(vw - 178, Math.round(r.left))) + "px";
    pop.style.top  = Math.min(vh - 144, Math.round(r.bottom + 5)) + "px";
    pop.classList.add("is-open");
  }

  var lastSlot = "";
  function renderPhoneUi(){
    var bar = document.querySelector("#cgWorkerProModal .cg-wp-cust-bar");
    var phWrap = bar ? bar.querySelector(".cg-wp-phone-wrap") : null;
    var ph1In  = document.getElementById("cgWpCustPhone");
    var addrBtn = document.getElementById("cgWpAddrTog");
    if (!bar || !phWrap || !ph1In || !addrBtn) return;

    var net1 = document.getElementById("cgWpPhoneNetBadge");
    if (net1) phWrap.classList.toggle("has-net-badge", net1.classList.contains("is-show"));

    var m1Btn = document.getElementById("cgV347Ph1Mode");
    if (!m1Btn) {
      m1Btn = document.createElement("button");
      m1Btn.type = "button";
      m1Btn.id = "cgV347Ph1Mode";
      m1Btn.className = "cg-v347-ph-mode-btn";
      phWrap.insertBefore(m1Btn, ph1In);
    }
    if (m1Btn.dataset.v352Bound !== "1") {
      m1Btn.dataset.v352Bound = "1";
      m1Btn.addEventListener("click", function(ev){
        ev.preventDefault(); ev.stopPropagation();
        openPop(m1Btn, 1);
      });
    }

    var addBtn = document.getElementById("cgV347AddPh2Btn");
    if (!addBtn) {
      addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.id = "cgV347AddPh2Btn";
      bar.insertBefore(addBtn, addrBtn);
    }
    if (addBtn.dataset.v352Bound !== "1") {
      addBtn.dataset.v352Bound = "1";
      addBtn.addEventListener("click", function(ev){
        ev.preventDefault(); ev.stopPropagation();
        var nextOpen = !getSlot().open2;
        saveSlot({ open2: nextOpen });
        renderPhoneUi();
        if (nextOpen) {
          var i2 = document.getElementById("cgV347Ph2Input");
          if (i2) setTimeout(function(){ try { i2.focus(); } catch (_) {} }, 20);
        }
      });
    }

    var row2 = document.getElementById("cgV347Ph2Row");
    if (!row2 && bar.parentElement) {
      row2 = document.createElement("div");
      row2.id = "cgV347Ph2Row";
      row2.innerHTML =
        '<div id="cgV347Ph2Wrap">' +
          '<button type="button" id="cgV347Ph2Mode" class="cg-v347-ph-mode-btn"></button>' +
          '<input type="tel" id="cgV347Ph2Input" inputmode="tel">' +
          '<span class="cg-net-badge" id="cgV347Ph2Net"></span>' +
        '</div>' +
        '<button type="button" id="cgV347Ph2WaBtn">' + SVG_WA + '</button>' +
        '<button type="button" id="cgV347Ph2Del">&times;</button>';
      bar.parentElement.insertBefore(row2, bar.nextSibling);
    }
    if (row2 && row2.dataset.v352Bound !== "1") {
      row2.dataset.v352Bound = "1";
      var m2B = row2.querySelector("#cgV347Ph2Mode");
      var i2E = row2.querySelector("#cgV347Ph2Input");
      var w2B = row2.querySelector("#cgV347Ph2WaBtn");
      var d2B = row2.querySelector("#cgV347Ph2Del");
      if (m2B) m2B.addEventListener("click", function(ev){ ev.preventDefault(); ev.stopPropagation(); openPop(m2B, 2); });
      if (i2E) i2E.addEventListener("input", function(){ saveSlot({ num2: i2E.value, open2: true }); syncPh2Carrier(); });
      if (w2B) w2B.addEventListener("click", function(ev){
        ev.preventDefault(); ev.stopPropagation();
        var d = normDigits(i2E ? i2E.value : "");
        if (d.replace(/\D/g, "").length < 8) {
          if (typeof window.showToast === "function") window.showToast(trNow().waShort);
          if (i2E) i2E.focus();
          return;
        }
        window.open("https://wa.me/" + d, "_blank", "noopener,noreferrer");
      });
      if (d2B) d2B.addEventListener("click", function(ev){
        ev.preventDefault(); ev.stopPropagation();
        if (i2E) i2E.value = "";
        saveSlot({ num2: "", open2: false });
        syncPh2Carrier();
        renderPhoneUi();
      });
    }

    var t = trNow(), d = getSlot();
    if (d.key !== lastSlot) {
      lastSlot = d.key;
      var i2El = document.getElementById("cgV347Ph2Input");
      if (i2El && i2El.value !== d.num2) i2El.value = d.num2 || "";
      syncPh2Carrier();
    }

    applyBtnStyle(m1Btn, d.m1);
    applyBtnStyle(document.getElementById("cgV347Ph2Mode"), d.m2);

    /* Input-Rahmen & Placeholder direkt an den gewaehlten Modus anpassen */
    ph1In.setAttribute("data-v352-mode", d.m1);
    var ph1Want = (d.m1 === "phone") ? t.phPhone : ((d.m1 === "wa") ? t.phWa : t.phBoth);
    if (ph1In.placeholder !== ph1Want) ph1In.placeholder = ph1Want;

    var show2 = !!(d.open2 || (d.num2 && d.num2.trim()));
    if (row2) {
      row2.classList.toggle("is-open", show2);
      row2.style.setProperty("display", show2 ? "flex" : "none", "important");
    }
    addBtn.classList.toggle("is-open", show2);
    addBtn.classList.toggle("has-data", !!(d.num2 && d.num2.trim()));
    addBtn.title = t.addTip;
    addBtn.textContent = show2 ? "\u2212" : "+";

    var inp2 = document.getElementById("cgV347Ph2Input");
    if (inp2) {
      inp2.setAttribute("data-v352-mode", d.m2);
      var ph2Want = (d.m2 === "phone") ? t.ph2Tel : t.ph2Wa;
      if (inp2.placeholder !== ph2Want) inp2.placeholder = ph2Want;
    }
    var w2 = document.getElementById("cgV347Ph2WaBtn");
    if (w2) { w2.title = t.openWa; w2.style.display = (d.m2 === "wa") ? "inline-flex" : "none"; }
    var d2 = document.getElementById("cgV347Ph2Del");
    if (d2) d2.title = t.del2;
  }

  /* Klick ausserhalb schliesst das Popover */
  document.addEventListener("pointerdown", function(e){
    if (!openSlot) return;
    var trg = e.target;
    if (trg && trg.closest && (trg.closest("#cgV351Pop") || trg.closest("#cgV347Ph1Mode") || trg.closest("#cgV347Ph2Mode"))) return;
    closePop();
  });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && openSlot) closePop();
  });

  function boot(){
    renderPhoneUi();
    setInterval(function(){ var _m411=document.querySelector("#cgWorkerProModal,#cgV323ApptModal,#cgApptModal");if(_m411&&(_m411.classList.contains("is-open")||_m411.classList.contains("open")||_m411.classList.contains("show")||_m411.style.display==="flex"||_m411.style.display==="block")) renderPhoneUi(); }, 1250);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v353-mega.js === */
/* Clean&Go Berlin - v358 Dual-Phone Summary & Standard-Formatierung:
   - WhatsApp-Zeile uebernimmt 1:1 Schriftgroesse, Gewicht & Struktur der Telefon-Zeile
   - Live-Formatierung mit Standard-Leerzeichen nach deutscher Vorwahl (z.B. 0179 5534534, 0175 25424355, 030 1234567) */
(function(){
  "use strict";
  if (window.__cgV353MegaActive) return;
  window.__cgV353MegaActive = true;

  var SVG_WA = '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true" style="flex-shrink:0"><path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.98-1.52A9.94 9.94 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.95.9.9-2.88-.2-.31a8.2 8.2 0 1 1 6.73 3.62Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8s-.39-.12-.56.12-.64.8-.78.96-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.36 7.36 0 0 1-1.36-1.7c-.14-.24-.01-.37.1-.49.11-.11.25-.29.37-.43s.17-.25.25-.41.04-.31-.02-.43-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.82 4.82 0 0 0 1.01 2.56 11.02 11.02 0 0 0 4.23 3.74 14.2 14.2 0 0 0 1.41.52 3.4 3.4 0 0 0 1.56.1 2.56 2.56 0 0 0 1.67-1.18 2.06 2.06 0 0 0 .14-1.18c-.06-.11-.22-.17-.47-.29Z"/></svg>';
  var SVG_PH = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';

  function formatPhonePretty(raw){
    var s = String(raw || "").trim();
    if (!s) return "";
    var hasPlus = s.charAt(0) === "+";
    var d = s.replace(/\D/g, "");
    if (!d) return s;
    if (hasPlus && d.indexOf("49") === 0) {
      var r = d.slice(2);
      if (/^(15|16|17)\d/.test(r) && r.length > 3) return "+49 " + r.slice(0, 3) + " " + r.slice(3);
      if (r.indexOf("30") === 0 && r.length > 2) return "+49 30 " + r.slice(2);
      return "+49 " + r;
    }
    if (hasPlus && d.length > 4) return "+" + d.slice(0, 2) + " " + d.slice(2, 5) + " " + d.slice(5);
    if (d.indexOf("0049") === 0) {
      var r2 = d.slice(4);
      if (/^(15|16|17)\d/.test(r2) && r2.length > 3) return "0" + r2.slice(0, 3) + " " + r2.slice(3);
    }
    if (/^(015|016|017)\d/.test(d) && d.length > 4) return d.slice(0, 4) + " " + d.slice(4);
    if (d.indexOf("030") === 0 && d.length > 3) return "030 " + d.slice(3);
    if (d.charAt(0) === "0" && d.length > 5) return d.slice(0, 4) + " " + d.slice(4);
    return s;
  }

  function detectCarrier(raw){
    var d = String(raw || "").replace(/\D/g, "");
    if (d.indexOf("00") === 0) d = d.slice(2);
    if (d.indexOf("49") === 0) d = "0" + d.slice(2);
    if (/^(0151|0160|0170|0171|0175)/.test(d)) return { label: "Telekom", cls: "is-telekom" };
    if (/^(0152|0162|0172|0173|0174)/.test(d)) return { label: "Vodafone", cls: "is-vodafone" };
    if (/^(0157|0159|0163|0176|0177|0178|0179)/.test(d)) return { label: "O\u2082", cls: "is-o2" };
    if (/^(0155)/.test(d)) return { label: "E-Plus", cls: "is-eplus" };
    return null;
  }

  function esc(s){
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function reformatPh2Input(el){
    if (!el) return;
    var val = el.value || "";
    var fmt = formatPhonePretty(val);
    if (fmt && fmt !== val) {
      var atEnd = (el.selectionStart === val.length);
      el.value = fmt;
      if (atEnd) { try { el.setSelectionRange(fmt.length, fmt.length); } catch (_) {} }
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }
  document.addEventListener("input", function(e){
    if (e.target && e.target.id === "cgV347Ph2Input") reformatPh2Input(e.target);
  }, true);
  document.addEventListener("blur", function(e){
    if (e.target && e.target.id === "cgV347Ph2Input") reformatPh2Input(e.target);
  }, true);

  function syncSummaryDualPhone(){
    var modal = document.getElementById("cgWorkerProModal");
    if (!modal || !modal.classList.contains("is-open")) return;
    if (typeof window.cgV347GetResolvedPhones !== "function") return;

    var info = window.cgV347GetResolvedPhones();
    var num2 = formatPhonePretty(info.num2 || "");

    var sumBox = modal.querySelector(".cg-wp-totals-box, #cgWpTotalsBox, .cg-wp-summary-box") || modal;
    var rows = Array.from(sumBox.querySelectorAll("div"));
    var telRow = null;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (r.id === "cgV353SumRow2" || r.children.length < 2 || r.children.length > 3) continue;
      var firstTxt = (r.children[0].textContent || "").trim();
      if (/^(\uD83D\uDCDE\s*)?(Telefon|Phone|Tel\.?|WhatsApp)$/i.test(firstTxt)) {
        telRow = r;
        break;
      }
    }

    var existing = document.getElementById("cgV353SumRow2");
    if (!telRow) {
      if (existing && existing.parentElement) existing.parentElement.removeChild(existing);
      return;
    }

    var refLblCs = window.getComputedStyle(telRow.children[0]);
    var refValCs = window.getComputedStyle(telRow.children[telRow.children.length - 1]);
    var lblSize   = refLblCs.fontSize   || "12px";
    var lblWeight = refLblCs.fontWeight || "500";
    var valSize   = refValCs.fontSize   || lblSize;
    var valWeight = refValCs.fontWeight || "600";

    var lbl0 = telRow.children[0];
    if (lbl0) {
      if (info.slot1Mode === "wa" && lbl0.dataset.v353Mode !== "wa") {
        lbl0.dataset.v353Mode = "wa";
        lbl0.innerHTML = '<span style="color:#4ade80;display:inline-flex;align-items:center;gap:5px;font-size:' + lblSize + ';font-weight:' + lblWeight + '">' + SVG_WA + ' WhatsApp</span>';
      } else if (info.slot1Mode === "both" && lbl0.dataset.v353Mode !== "both") {
        lbl0.dataset.v353Mode = "both";
        lbl0.innerHTML = '<span style="display:inline-flex;align-items:center;gap:5px;font-size:' + lblSize + ';font-weight:' + lblWeight + '">\uD83D\uDCDE Tel. / <span style="color:#4ade80;display:inline-flex;align-items:center">' + SVG_WA + '</span></span>';
      } else if (info.slot1Mode === "phone" && lbl0.dataset.v353Mode !== "phone") {
        lbl0.dataset.v353Mode = "phone";
        lbl0.textContent = "\uD83D\uDCDE Telefon";
      }
    }

    if (!num2) {
      if (existing && existing.parentElement) existing.parentElement.removeChild(existing);
      return;
    }

    var isWa2 = (info.slot2Mode !== "phone");
    var c2 = detectCarrier(num2);
    var sig = (isWa2 ? "wa" : "ph") + "|" + num2 + "|" + (c2 ? c2.label : "") + "|" + lblSize + "|" + valSize;
    if (!existing) {
      existing = document.createElement("div");
      existing.id = "cgV353SumRow2";
      existing.className = (telRow.className ? (telRow.className + " ") : "") + "cg-v353-sum-wa-row";
      telRow.parentElement.insertBefore(existing, telRow.nextSibling);
    } else if (existing.previousElementSibling !== telRow) {
      telRow.parentElement.insertBefore(existing, telRow.nextSibling);
    }

    if (existing.dataset.v353Sig !== sig) {
      existing.dataset.v353Sig = sig;
      var badgeHtml = c2 ? ('<span class="cg-v353-sum-badge ' + c2.cls + '">' + esc(c2.label) + '</span>') : "";
      existing.innerHTML =
        '<span class="cg-v353-sum-wa-lbl' + (isWa2 ? "" : " is-tel") + '" style="font-size:' + lblSize + '!important;font-weight:' + lblWeight + '!important;line-height:1.35!important">' +
          (isWa2 ? (SVG_WA + ' WhatsApp') : (SVG_PH + ' Telefon')) +
        '</span>' +
        '<span class="cg-v353-sum-wa-val" style="font-size:' + valSize + '!important;font-weight:' + valWeight + '!important;line-height:1.35!important">' + esc(num2) + badgeHtml + '</span>';
    }
  }

  function boot(){
    syncSummaryDualPhone();
    setInterval(function(){ var _m411=document.querySelector("#cgWorkerProModal,#cgV323ApptModal,#cgApptModal");if(_m411&&(_m411.classList.contains("is-open")||_m411.classList.contains("open")||_m411.classList.contains("show")||_m411.style.display==="flex"||_m411.style.display==="block")) syncSummaryDualPhone(); }, 1300);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v360-mega.js === */
/* Clean&Go Berlin - v360 Init */
(function(){
  "use strict";
  window.__cgV360CustAccordion = true;
})();
;

/* === MODULE: cleango-v361-mega.js === */
/* Clean&Go Berlin - v361 Master JS:
   1) Pille beim Erststart sauber UNTER dem Header-Logo positionieren (zwischen Header & "Berlin Privat/Gewerbe",
      Desktop & Mobil, nie ueber dem Logo; danach jederzeit frei ziehbar!)
   2) A4-Druckvorschau-Engine fuer ALLE Termine (sortiert Datum -> Zeit -> PLZ, gruppiert nach Tagen, 0 Buttons im Druck)
   3) A4-Druckvorschau-Engine fuer EINZELNE Termin-Karte + WhatsApp-Formatter (einzeln & Gesamtliste) */
(function(){
  "use strict";
  if (window.__cgV361MegaActive) return;
  window.__cgV361MegaActive = true;

  /* ================= 1) PILLE STARTPOSITION UNTER HEADER-LOGO ================= */
  var PILL_IDS = ["cgV245SessionDock", "cgWpMultiDock", "cgV250MiniPinOrb"];
  var dragWatch = { el: null, sx: 0, sy: 0 };

  document.addEventListener("pointerdown", function(e){
    if (!e.target || !e.target.closest) return;
    for (var i = 0; i < PILL_IDS.length; i++) {
      var el = document.getElementById(PILL_IDS[i]);
      if (el && el.contains(e.target)) {
        dragWatch.el = el; dragWatch.sx = e.clientX || 0; dragWatch.sy = e.clientY || 0;
        return;
      }
    }
  }, true);
  document.addEventListener("pointermove", function(e){
    if (!dragWatch.el) return;
    if (Math.hypot((e.clientX || 0) - dragWatch.sx, (e.clientY || 0) - dragWatch.sy) > 6) {
      dragWatch.el.dataset.v361UserMoved = "1";
    }
  }, true);
  document.addEventListener("pointerup", function(){ dragWatch.el = null; }, true);

  function isPillVis(el){
    if (!el) return false;
    var cs = window.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.05) return false;
    var r = el.getBoundingClientRect();
    return r.width > 18 && r.height > 14;
  }

  function placePillsUnderHeaderOnce(){
    var hdr = document.querySelector("header.site-header, header");
    var hdrR = hdr ? hdr.getBoundingClientRect() : null;
    var hdrBottom = (hdrR && hdrR.bottom > 36 && hdrR.bottom < 160) ? hdrR.bottom : 62;
    var logo = hdr ? hdr.querySelector(".brand, .logo, a, img") : null;
    var logoLeft = (logo && logo.getBoundingClientRect().left >= 4 && logo.getBoundingClientRect().left < 120)
      ? logo.getBoundingClientRect().left : 12;
    var vw = window.innerWidth || 1024;

    for (var i = 0; i < PILL_IDS.length; i++) {
      var el = document.getElementById(PILL_IDS[i]);
      if (!isPillVis(el)) {
        if (el) delete el.dataset.v361StartPlaced;
        continue;
      }
      if (el.dataset.v361UserMoved === "1" || el.dataset.v361StartPlaced === "1") continue;
      el.dataset.v361StartPlaced = "1";

      var r = el.getBoundingClientRect();
      /* Nur versetzen, wenn Pille ueber dem Logo/Header liegt oder ganz oben links/rechts im Kopfbereich klebt */
      if (r.top < hdrBottom + 2) {
        var targetTop = Math.round(hdrBottom + 6);
        var targetLeft = Math.max(10, Math.min(vw - Math.ceil(r.width) - 10, Math.round(logoLeft)));
        el.style.setProperty("top", targetTop + "px", "important");
        el.style.setProperty("left", targetLeft + "px", "important");
        el.style.setProperty("right", "auto", "important");
        el.style.setProperty("bottom", "auto", "important");
      }
    }
  }

  /* ================= 2) GEMEINSAME SORTIER- & FORMATIER-HELFER FUER TERMINE ================= */
  var APPT_I18N = {
    de: {
      docAll: "Clean&Go Berlin \u2013 Terminplan",
      docOne: "Clean&Go Berlin \u2013 Terminkarte",
      sub: "Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 Berlin",
      pvAll: "A4-Querformat \u00B7 Termin-Druckvorschau (Datum \u2192 Zeit \u2192 PLZ)",
      pvOne: "A4-Hochformat \u00B7 Einzeltermin-Vorschau",
      btnPrint: "\uD83D\uDDA8\uFE0F Drucken / PDF",
      btnClose: "\u2715 Schlie\u00DFen",
      searchPh: "Termine filtern...",
      countLbl: "Termine",
      createdLbl: "Stand",
      filterLbl: "Filter",
      empty: "Keine Termine zum Drucken vorhanden.",
      noDate: "Ohne Datum",
      today: "Heute",
      tomorrow: "Morgen",
      open: "Offen",
      done: "Erledigt",
      foot: "Clean&Go Berlin \u00B7 www.cleanandgo-berlin.de \u00B7 Interner Terminplan",
      cols: { time: "Uhrzeit", cust: "Kunde", phone: "Telefon / WA", addr: "PLZ & Adresse", scope: "Auftrag / Lieferung", price: "Preis", status: "Status" },
      f: { type: "Terminart", status: "Status", date: "Datum", time: "Uhrzeit", cust: "Kunde", cno: "Kunden-Nr.", phone: "Telefon", wa: "WhatsApp", addr: "Adresse", scope: "Auftrag / Umfang", deliv: "R\u00FCckgabe / Lieferung", price: "Preis", note: "Notiz" },
      types: { abholung: "Abholung", lieferung: "Lieferung", vorort: "Vor-Ort-Termin", besichtigung: "Besichtigung", rueckgabe: "R\u00FCckgabe" }
    },
    tr: {
      docAll: "Clean&Go Berlin \u2013 Randevu Plan\u0131",
      docOne: "Clean&Go Berlin \u2013 Randevu Kart\u0131",
      sub: "Sahibi Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 Berlin",
      pvAll: "A4 Yatay \u00B7 Randevu Bask\u0131 \u00D6nizleme (Tarih \u2192 Saat \u2192 PLZ)",
      pvOne: "A4 Dikey \u00B7 Tek Randevu \u00D6nizleme",
      btnPrint: "\uD83D\uDDA8\uFE0F Yazd\u0131r / PDF",
      btnClose: "\u2715 Kapat",
      searchPh: "Randevularda ara...",
      countLbl: "Randevu",
      createdLbl: "Tarih",
      filterLbl: "Filtre",
      empty: "Yazd\u0131r\u0131lacak randevu bulunamad\u0131.",
      noDate: "Tarih belirtilmedi",
      today: "Bug\u00FCn",
      tomorrow: "Yar\u0131n",
      open: "A\u00E7\u0131k",
      done: "Tamamland\u0131",
      foot: "Clean&Go Berlin \u00B7 www.cleanandgo-berlin.de \u00B7 \u0130\u00E7 Randevu Plan\u0131",
      cols: { time: "Saat", cust: "M\u00FC\u015Fteri", phone: "Telefon / WA", addr: "PLZ & Adres", scope: "\u0130\u015F / Teslimat", price: "Fiyat", status: "Durum" },
      f: { type: "T\u00FCr", status: "Durum", date: "Tarih", time: "Saat", cust: "M\u00FC\u015Fteri", cno: "M\u00FC\u015Fteri No", phone: "Telefon", wa: "WhatsApp", addr: "Adres", scope: "\u0130\u015F / Kapsam", deliv: "Teslimat", price: "Fiyat", note: "Not" },
      types: { abholung: "Al\u0131m", lieferung: "Teslimat", vorort: "Yerinde Hizmet", besichtigung: "Ke\u015Fif", rueckgabe: "Geri Teslimat" }
    },
    en: {
      docAll: "Clean&Go Berlin \u2013 Appointment Schedule",
      docOne: "Clean&Go Berlin \u2013 Appointment Card",
      sub: "Owner Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 Berlin",
      pvAll: "A4 Landscape \u00B7 Schedule Preview (Date \u2192 Time \u2192 ZIP)",
      pvOne: "A4 Portrait \u00B7 Single Appointment Preview",
      btnPrint: "\uD83D\uDDA8\uFE0F Print / Save PDF",
      btnClose: "\u2715 Close",
      searchPh: "Filter appointments...",
      countLbl: "Appointments",
      createdLbl: "Generated",
      filterLbl: "Filter",
      empty: "No appointments available to print.",
      noDate: "No date set",
      today: "Today",
      tomorrow: "Tomorrow",
      open: "Open",
      done: "Done",
      foot: "Clean&Go Berlin \u00B7 www.cleanandgo-berlin.de \u00B7 Internal Schedule",
      cols: { time: "Time", cust: "Customer", phone: "Phone / WA", addr: "ZIP & Address", scope: "Order / Delivery", price: "Price", status: "Status" },
      f: { type: "Type", status: "Status", date: "Date", time: "Time", cust: "Customer", cno: "Customer No.", phone: "Phone", wa: "WhatsApp", addr: "Address", scope: "Order / Scope", deliv: "Delivery", price: "Price", note: "Note" },
      types: { abholung: "Pickup", lieferung: "Delivery", vorort: "On-site Service", besichtigung: "Inspection", rueckgabe: "Return" }
    }
  };

  function esc(s){
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function getLogoAbs(){
    try {
      var img = document.querySelector("#cgAufbauSplash img, header img[src*='logo'], img.cg-logo-img");
      if (img && img.src) return img.src;
      return new URL("./assets/logo.png?v=427", window.location.href).href;
    } catch (_) { return ""; }
  }
  function fmtStamp(lg){
    try {
      var loc = lg === "tr" ? "tr-TR" : (lg === "en" ? "en-GB" : "de-DE");
      return new Date().toLocaleString(loc, { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch (_) { return ""; }
  }
  function fmtPhone(raw){
    var s = String(raw || "").trim(); if (!s) return "";
    var d = s.replace(/\D/g, ""); if (!d) return s;
    if (s.indexOf("+49") === 0) { var r = d.slice(2); return (/^(15|16|17)\d/.test(r) && r.length > 3) ? ("+49 " + r.slice(0,3) + " " + r.slice(3)) : ("+49 " + r); }
    if (/^(015|016|017)\d/.test(d) && d.length > 4) return d.slice(0,4) + " " + d.slice(4);
    if (d.indexOf("030") === 0 && d.length > 3) return "030 " + d.slice(3);
    return s;
  }
  function extractZip(it){
    var z = String((it && it.zip) || "").trim();
    if (/^\d{5}$/.test(z)) return z;
    var mt = String((it && it.address) || "").match(/\b(\d{5})\b/);
    return mt ? mt[1] : "";
  }
  function timeMinutes(it){
    var s = (it && it.includeTime === false) ? "" : String((it && it.slot) || "").trim();
    var mt = s.match(/(\d{1,2})\s*[:.]\s*(\d{2})/);
    if (mt) return (parseInt(mt[1], 10) * 60) + parseInt(mt[2], 10);
    var mt2 = s.match(/\b(\d{1,2})\s*(?:uhr|h)\b/i);
    if (mt2) return parseInt(mt2[1], 10) * 60;
    return 9999;
  }
  function dateKey(it){
    var d = (it && it.includeDate === false) ? "" : String((it && it.dateIso) || "").trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : "9999-99-99";
  }
  /* === CG_V451_BERLIN_ROUTE_SORT === */
  function getBerlinDistrictInfo451(it){
    var zStr = extractZip(it);
    var z = zStr ? parseInt(zStr, 10) : 0;
    var addrLow = String((it && it.address) || "").toLowerCase();

    function mk(zone, order, name){
      return { zone: zone, order: order, name: name, zip: zStr || "" };
    }

    // 1) Exakte Berliner PLZ -> geografisch benachbarte Touren-Zonen (Sued-Kern -> Sued-West -> West -> Mitte/NW -> Nord/NO -> Ost -> Umland)
    if (z >= 10000 && z <= 19999) {
      if ((z >= 12043 && z <= 12059) || (z >= 12347 && z <= 12359)) return mk(1, 101, "Neuk\u00F6lln");
      if (z >= 10961 && z <= 10999) return mk(1, 102, "Kreuzberg");
      if (z === 12099 || (z >= 12101 && z <= 12109) || (z >= 12277 && z <= 12279) || (z >= 12305 && z <= 12309)) return mk(1, 103, "Tempelhof");

      if ((z >= 10777 && z <= 10789 && z !== 10785 && z !== 10787) || (z >= 10823 && z <= 10829) || (z >= 12157 && z <= 12161)) return mk(2, 201, "Sch\u00F6neberg");
      if ((z >= 12163 && z <= 12169) || (z >= 12203 && z <= 12209) || (z >= 12247 && z <= 12249)) return mk(2, 202, "Steglitz-Lichterfelde");
      if (z === 14109 || z === 14129 || (z >= 14163 && z <= 14169) || z === 14195) return mk(2, 203, "Zehlendorf");

      if ((z >= 10707 && z <= 10719) || z === 14193 || (z >= 14197 && z <= 14199)) return mk(3, 301, "Wilmersdorf");
      if ((z >= 10585 && z <= 10629) || (z >= 14050 && z <= 14059)) return mk(3, 302, "Charlottenburg");
      if ((z >= 13581 && z <= 13599) || (z >= 13627 && z <= 13629) || z === 14089) return mk(3, 303, "Spandau");

      if ((z >= 10551 && z <= 10559) || z === 10785 || z === 10787) return mk(4, 401, "Tiergarten-Moabit");
      if (z >= 10115 && z <= 10179) return mk(4, 402, "Mitte");
      if (z >= 13347 && z <= 13359) return mk(4, 403, "Wedding");
      if (z >= 13403 && z <= 13469) return mk(4, 404, "Reinickendorf");

      if (z >= 10405 && z <= 10439) return mk(5, 501, "Prenzlauer Berg");
      if (z >= 13125 && z <= 13189) return mk(5, 502, "Pankow");
      if (z >= 13051 && z <= 13089) return mk(5, 503, "Wei\u00DFensee-Hohensch.");
      if (z >= 10243 && z <= 10249) return mk(5, 504, "Friedrichshain");
      if (z >= 10315 && z <= 10369) return mk(5, 505, "Lichtenberg");

      if (z >= 12619 && z <= 12689) return mk(6, 601, "Marzahn-Hellersdorf");
      if (z >= 12435 && z <= 12489) return mk(6, 602, "Treptow");
      if (z >= 12524 && z <= 12589 && z !== 12529) return mk(6, 603, "K\u00F6penick");

      if (z === 12529 || (z >= 14513 && z <= 14558) || (z >= 14943 && z <= 14979) || (z >= 15806 && z <= 15838)) return mk(7, 701, "S\u00FCd-Umland / Luckenwalde");
      if (z >= 14467 && z <= 14482) return mk(7, 702, "Potsdam");
      if (z >= 14000 && z <= 16999) return mk(7, 703, "Brandenburg");
    }

    // 2) Fallback ueber Bezirksnamen im Adresstext, falls noch keine PLZ eingetragen
    var nameRules = [
      [/neuk\u00F6lln|neukoelln|britz|buckow|rudow/, 1, 101, "Neuk\u00F6lln"],
      [/kreuzberg/, 1, 102, "Kreuzberg"],
      [/tempelhof|mariendorf|marienfelde|lichtenrade/, 1, 103, "Tempelhof"],
      [/sch\u00F6neberg|schoeneberg|friedenau/, 2, 201, "Sch\u00F6neberg"],
      [/steglitz|lankwitz|lichterfelde/, 2, 202, "Steglitz-Lichterfelde"],
      [/zehlendorf|dahlem|wannsee|nikolassee/, 2, 203, "Zehlendorf"],
      [/wilmersdorf|grunewald|schmargendorf/, 3, 301, "Wilmersdorf"],
      [/charlottenburg|westend/, 3, 302, "Charlottenburg"],
      [/spandau|gatow|kladow|staaken/, 3, 303, "Spandau"],
      [/tiergarten|moabit|hansaviertel/, 4, 401, "Tiergarten-Moabit"],
      [/\bmitte\b/, 4, 402, "Mitte"],
      [/wedding|gesundbrunnen/, 4, 403, "Wedding"],
      [/reinickendorf|tegel|wittenau|frohnau|hermsdorf/, 4, 404, "Reinickendorf"],
      [/prenzlauer/, 5, 501, "Prenzlauer Berg"],
      [/pankow|niedersch\u00F6nhausen|buch\b|karow/, 5, 502, "Pankow"],
      [/wei\u00DFensee|weissensee|hohensch\u00F6nhausen|hohenschoenhausen/, 5, 503, "Wei\u00DFensee-Hohensch."],
      [/friedrichshain/, 5, 504, "Friedrichshain"],
      [/lichtenberg|karlshorst|rummelsburg/, 5, 505, "Lichtenberg"],
      [/marzahn|hellersdorf|biesdorf|kaulsdorf|mahlsdorf/, 6, 601, "Marzahn-Hellersdorf"],
      [/treptow|adlershof|johannisthal|baumschulenweg|altglienicke/, 6, 602, "Treptow"],
      [/k\u00F6penick|koepenick|friedrichshagen|gr\u00FCnau|gruenau|m\u00FCggelheim/, 6, 603, "K\u00F6penick"],
      [/luckenwalde|teltow|kleinmachnow|sch\u00F6nefeld|blankenfelde/, 7, 701, "S\u00FCd-Umland / Luckenwalde"],
      [/potsdam/, 7, 702, "Potsdam"]
    ];
    for (var i = 0; i < nameRules.length; i++) {
      if (nameRules[i][0].test(addrLow)) return mk(nameRules[i][1], nameRules[i][2], nameRules[i][3]);
    }
    return mk(9, 999, zStr ? ("PLZ " + zStr) : "Sonstiges");
  }

  function sortAppts(list, mode){
    var sortMode = (mode === "time") ? "time" : "route";
    return (Array.isArray(list) ? list.slice() : []).sort(function(a, b){
      var da = dateKey(a), dbK = dateKey(b);
      if (da !== dbK) return da < dbK ? -1 : 1;
      if (sortMode === "time") {
        var ta0 = timeMinutes(a), tb0 = timeMinutes(b);
        if (ta0 !== tb0) return ta0 - tb0;
      }
      var ga = getBerlinDistrictInfo451(a), gb = getBerlinDistrictInfo451(b);
      if (ga.order !== gb.order) return ga.order - gb.order;
      var za = extractZip(a) || "99999", zb = extractZip(b) || "99999";
      if (za !== zb) return za < zb ? -1 : 1;
      var ta = timeMinutes(a), tb = timeMinutes(b);
      if (ta !== tb) return ta - tb;
      return String(a.customer || "").localeCompare(String(b.customer || ""));
    });
  }
  function dayLabel(iso, lg){
    var tr = APPT_I18N[lg] || APPT_I18N.de;
    if (!iso || iso === "9999-99-99") return tr.noDate;
    var p = iso.split("-");
    var dt = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
    var now = new Date();
    var todayIso = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    var tmr = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    var tmrIso = tmr.getFullYear() + "-" + String(tmr.getMonth() + 1).padStart(2, "0") + "-" + String(tmr.getDate()).padStart(2, "0");
    var loc = lg === "tr" ? "tr-TR" : (lg === "en" ? "en-GB" : "de-DE");
    var txt = iso;
    try { txt = dt.toLocaleDateString(loc, { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" }); } catch (_) {}
    if (iso === todayIso) txt += " (" + tr.today + ")";
    else if (iso === tmrIso) txt += " (" + tr.tomorrow + ")";
    return txt;
  }

  function openFallbackPreview(htmlDoc){ if(typeof window.__cgV466EnhancePdfHtml==='function') htmlDoc=window.__cgV466EnhancePdfHtml(htmlDoc);
    var dlg = document.getElementById("cgV361PdfFallbackDlg");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "cgV361PdfFallbackDlg";
      dlg.style.cssText = "padding:0;border:none;border-radius:12px;width:min(96vw,1220px);height:min(92vh,840px);max-width:none;max-height:none;background:#e2e8f0;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.45)";
      dlg.innerHTML = '<iframe id="cgV361PdfFrame" style="width:100%;height:100%;border:0;display:block"></iframe>';
      document.body.appendChild(dlg);
      window.addEventListener("message", function(ev){
        if (ev && ev.data === "cg_v361_close_pdf") {
          try { if (dlg.open) dlg.close(); } catch (_) {}
          dlg.removeAttribute("open");
        }
      });
      dlg.addEventListener("click", function(e){ if (e.target === dlg) { try { dlg.close(); } catch (_) {} } });
    }
    var fr = dlg.querySelector("#cgV361PdfFrame");
    if (fr) fr.srcdoc = htmlDoc;
    try { if (typeof dlg.showModal === "function") { if (dlg.open) dlg.close(); dlg.showModal(); return; } } catch (_) {}
    dlg.setAttribute("open", "");
  }

  /* ================= 3) A4-DRUCKVORSCHAU FUER ALLE TERMINE (SORTIERT & NACH TAGEN GRUPPIERT) ================= */
  window.cgOpenAppointmentsPdfWindow = function(list, lang, queryText){
    var lg = (lang === "tr" || lang === "en") ? lang : "de";
    var tr = APPT_I18N[lg] || APPT_I18N.de;
    var rawList = (function(arr){ var out = [], seen = {}; for (var i = 0; i < arr.length; i++) { var x = arr[i]; if (!x) continue; var k = x.id ? ("id:" + x.id) : [x.dateIso||"", x.slot||"", x.customer||"", x.phone||""].join("|"); if (seen[k]) continue; seen[k] = true; out.push(x); } return out; })(Array.isArray(list) ? list : []);
    var logoUrl = getLogoAbs();

    var uiTxt = {
      de: {
        pvTag: "A4-Querformat \u00B7 1 Seite pro Tag \u00B7 Nachbar-Bezirke & PLZ",
        sortRoute: "\uD83D\uDDFA\uFE0F Nachbar-Bezirke & PLZ",
        sortTime: "\uD83D\uDD52 Nach Uhrzeit",
        colDist: "Bezirk / PLZ",
        routeLbl: "Tour:",
        pageLbl: "Seite"
      },
      tr: {
        pvTag: "A4 Yatay \u00B7 Her G\u00FCn Yeni Sayfa \u00B7 Yak\u0131n B\u00F6lge & PLZ",
        sortRoute: "\uD83D\uDDFA\uFE0F Yak\u0131n B\u00F6lge & PLZ",
        sortTime: "\uD83D\uDD52 Saate G\u00F6re",
        colDist: "B\u00F6lge / PLZ",
        routeLbl: "Rota:",
        pageLbl: "Sayfa"
      },
      en: {
        pvTag: "A4 Landscape \u00B7 1 Page per Day \u00B7 Neighbor Districts & ZIP",
        sortRoute: "\uD83D\uDDFA\uFE0F Neighbor Districts & ZIP",
        sortTime: "\uD83D\uDD52 By Time",
        colDist: "District / ZIP",
        routeLbl: "Route:",
        pageLbl: "Page"
      }
    }[lg];

    function buildSheetsHtml(mode){
      var sorted = sortAppts(rawList, mode);
      var groups = [], gMap = {};
      sorted.forEach(function(it){
        var dk = dateKey(it);
        if (!gMap[dk]) { gMap[dk] = { key: dk, items: [] }; groups.push(gMap[dk]); }
        gMap[dk].items.push(it);
      });

      if (!groups.length) {
        return '<section class="paper day-sheet"><div class="p-body" style="padding:34px;text-align:center;color:#64748b;font-weight:700">' + esc(tr.empty) + '</div></section>';
      }

      var totalDays = groups.length;
      return groups.map(function(grp, gIdx){
        var dLbl = dayLabel(grp.key, lg);

        // Bezirks-Route fuer diesen Tag zusammenfassen (in exakter Nachbarschafts-Reihenfolge!)
        var distOrder = [], distCount = {};
        grp.items.forEach(function(it){
          var di = getBerlinDistrictInfo451(it);
          if (!distCount[di.name]) { distCount[di.name] = 0; distOrder.push(di.name); }
          distCount[di.name]++;
        });
        var routeSummary = distOrder.map(function(dn){ return dn + " (" + distCount[dn] + ")"; }).join(" \u2192 ");

        var rows = "";
        var prevZone = -1;
        grp.items.forEach(function(it){
          var di = getBerlinDistrictInfo451(it);
          var tm = (it.includeTime !== false && it.slot) ? it.slot : "\u2014";
          var nm = String(it.customer || "\u2014").trim() + (it.customerNo ? (" (" + it.customerNo + ")") : "");
          var p1 = fmtPhone(it.phone), p2 = fmtPhone(it.whatsapp);
          var ph = p1;
          if (p2 && p2.replace(/\D/g, "") !== p1.replace(/\D/g, "")) ph = p1 ? (p1 + " / WA: " + p2) : ("WA: " + p2);
          var addr = String(it.address || "\u2014").trim();
          var typeW = (tr.types && tr.types[it.apptType]) || it.apptType || "";
          var scParts = [typeW, it.scopeText, it.note].filter(Boolean);
          var scope = scParts.join(" \u00B7 ") || "\u2014";
          var price = String(it.priceStr || "\u2014").trim();
          var stLbl = it.done ? tr.done : tr.open;
          var hay = [dLbl, di.name, di.zip, tm, nm, ph, addr, scope, price, stLbl].join(" ").toLowerCase();
          var zoneSplitCls = (mode !== "time" && prevZone !== -1 && prevZone !== di.zone) ? " is-zone-split" : "";
          prevZone = di.zone;

          rows += '<tr class="appt-row' + zoneSplitCls + '" data-day="' + esc(grp.key) + '" data-hay="' + esc(hay) + '">' +
            '<td class="c-dist" title="' + esc(di.name + (di.zip ? (' ' + di.zip) : '')) + '"><span class="dist-pill z-' + di.zone + '">' + esc(di.name) + (di.zip ? (' \u00B7 ' + esc(di.zip)) : '') + '</span></td>' +
            '<td class="c-tm">' + esc(tm) + '</td>' +
            '<td class="c-nm">' + esc(nm) + '</td>' +
            '<td class="c-ph">' + esc(ph || "\u2014") + '</td>' +
            '<td class="c-ad">' + esc(addr) + '</td>' +
            '<td class="c-sc">' + esc(scope) + '</td>' +
            '<td class="c-pr">' + esc(price) + '</td>' +
            '<td class="c-st' + (it.done ? " is-done" : "") + '">' + esc(stLbl) + '</td>' +
          '</tr>';
        });

        return '<section class="paper day-sheet' + (gIdx > 0 ? ' has-break' : '') + '" data-day="' + esc(grp.key) + '">' +
          '<header class="p-head">' +
            '<div class="brand">' +
              (logoUrl ? ('<img src="' + esc(logoUrl) + '" alt="Clean&amp;Go">') : '') +
              '<div><h1>' + esc(tr.docAll) + '</h1><p>' + esc(tr.sub) + '</p></div>' +
            '</div>' +
            '<div class="meta">' +
              '<span class="chip is-day">\uD83D\uDCC5 ' + esc(dLbl) + '</span>' +
              '<span class="chip is-cnt"><span class="day-vis-cnt">' + grp.items.length + '</span> ' + esc(tr.countLbl) + '</span>' +
              '<span class="chip is-pg">' + esc(uiTxt.pageLbl) + ' <span class="pg-num">' + (gIdx + 1) + '</span> / <span class="pg-tot">' + totalDays + '</span></span>' +
            '</div>' +
          '</header>' +
          '<div class="route-strip"><strong>\uD83D\uDDFA\uFE0F ' + esc(uiTxt.routeLbl) + '</strong> <span>' + esc(routeSummary) + '</span></div>' +
          '<div class="p-body">' +
            '<table><thead><tr>' +
              '<th class="c-dist">' + esc(uiTxt.colDist) + '</th>' +
              '<th class="c-tm">' + esc(tr.cols.time) + '</th>' +
              '<th class="c-nm">' + esc(tr.cols.cust) + '</th>' +
              '<th class="c-ph">' + esc(tr.cols.phone) + '</th>' +
              '<th class="c-ad">' + esc(tr.cols.addr) + '</th>' +
              '<th class="c-sc">' + esc(tr.cols.scope) + '</th>' +
              '<th class="c-pr">' + esc(tr.cols.price) + '</th>' +
              '<th class="c-st">' + esc(tr.cols.status) + '</th>' +
            '</tr></thead><tbody>' + rows + '</tbody></table>' +
          '</div>' +
          '<footer class="p-foot"><span>' + esc(tr.foot) + '</span><span>' + esc(tr.createdLbl) + ': ' + esc(fmtStamp(lg)) + '</span></footer>' +
        '</section>';
      }).join("");
    }

    var sheetsRouteHtml = buildSheetsHtml("route");
    var sheetsTimeHtml  = buildSheetsHtml("time");

    var buildDoc = function(isFb){
      var closeAct = isFb ? "try{window.parent.postMessage('cg_v361_close_pdf','*');}catch(_){}" : "window.close();";
      return '<!DOCTYPE html><html lang="' + lg + '" data-theme="light" style="color-scheme:light only"><head><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only">' +
        '<title>' + esc(tr.docAll) + '</title><style>' +
        '@page{size:A4 landscape;margin:8mm}' +
        '*{box-sizing:border-box;margin:0;padding:0}' +
        ':root,html,body{color-scheme:light only;background:#e2e8f0;color:#0f172a}' +
        'body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;min-height:100vh;display:flex;flex-direction:column}' +
        '.ctrl-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:9px 14px;background:#ffffff;border-bottom:1.5px solid #cbd5e1;box-shadow:0 2px 10px rgba(15,23,42,.08)}' +
        '.ctrl-left{display:flex;align-items:center;gap:8px;flex:1 1 240px;min-width:0;flex-wrap:wrap}' +
        '.pv-tag{padding:3px 9px;border-radius:999px;background:#e0f2fe;border:1px solid #2CA4BE;color:#0c4a6e;font-size:.70rem;font-weight:800;white-space:nowrap}' +
        '.ctrl-left input{flex:1 1 150px;min-width:120px;max-width:260px;height:31px;padding:0 10px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:.77rem;outline:none}' +
        '.ctrl-acts{display:flex;align-items:center;gap:6px;flex-wrap:wrap}' +
        '.btn{height:31px;padding:0 11px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:.74rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}' +
        '.btn.is-on{background:#0e7490;color:#ffffff;border-color:#0e7490}' +
        '.btn.is-pri{background:#0f172a;color:#ffffff;border-color:#0f172a}' +
        '.desk{flex:1 1 auto;padding:18px 14px 28px;overflow-x:auto;display:flex;flex-direction:column;align-items:center;gap:18px}' +
        '.paper{width:279mm;min-width:760px;max-width:100%;min-height:178mm;background:#ffffff;border:1px solid #cbd5e1;border-radius:6px;box-shadow:0 12px 34px rgba(15,23,42,.16);display:flex;flex-direction:column;overflow:hidden}' +
        '.p-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px 8px;background:#f8fafc;border-bottom:2px solid #2CA4BE}' +
        '.brand{display:flex;align-items:center;gap:10px}.brand img{width:34px;height:34px;object-fit:contain;border-radius:50%;background:#ffffff;padding:2px;border:1.5px solid #2CA4BE}' +
        '.brand h1{font-size:1.02rem;font-weight:900;color:#0f172a}.brand p{font-size:.70rem;color:#475569;font-weight:600;margin-top:1px}' +
        '.meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:.70rem;font-weight:800}' +
        '.chip{padding:3px 9px;border-radius:999px;background:#e0f2fe;border:1px solid #7dd3fc;color:#0c4a6e;white-space:nowrap}' +
        '.chip.is-day{background:#0f172a;border-color:#0f172a;color:#ffffff;font-size:.74rem}' +
        '.chip.is-pg{background:#f1f5f9;border-color:#cbd5e1;color:#334155}' +
        '.route-strip{padding:5px 14px;background:#ecfeff;border-bottom:1px solid #bae6fd;font-size:.72rem;color:#155e75;font-weight:700;display:flex;align-items:center;gap:6px;flex-wrap:wrap}' +
        '.route-strip strong{color:#0e7490;font-weight:900}' +
        '.p-body{flex:1 1 auto;padding:8px 12px 10px;background:#ffffff}' +
        'table{width:100%;border-collapse:collapse;table-layout:fixed}' +
        'th,td{padding:4.5px 5px;border-bottom:0.8px solid #e2e8f0;font-size:.69rem;line-height:1.15;text-align:left;vertical-align:middle;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        'th{font-size:.64rem;font-weight:900;text-transform:uppercase;letter-spacing:.04em;color:#0c4a6e;background:#f0f9ff;border-bottom:1.5px solid #2CA4BE}' +
        'tr.appt-row:nth-child(even){background:#f8fafc}' +
        'tr.appt-row.is-zone-split td{border-top:2px solid #94a3b8}' +
        'th.c-dist,td.c-dist{width:13%}th.c-tm,td.c-tm{width:9%;font-weight:800;white-space:nowrap}' +
        'th.c-nm,td.c-nm{width:14%;font-weight:800}th.c-ph,td.c-ph{width:13%}th.c-ad,td.c-ad{width:20%}' +
        'th.c-sc,td.c-sc{width:17%}th.c-pr,td.c-pr{width:8%;text-align:right;font-weight:900;white-space:nowrap}' +
        'th.c-st,td.c-st{width:6%;text-align:center;font-weight:800}' +
        'td.c-st.is-done{color:#15803d}' +
        '.dist-pill{display:inline-block;padding:1.5px 6px;border-radius:6px;font-size:.66rem;font-weight:800;line-height:1.2;border:1px solid #cbd5e1;background:#f1f5f9;color:#0f172a}' +
        '.dist-pill.z-1{background:#e0f2fe;border-color:#7dd3fc;color:#075985}' +
        '.dist-pill.z-2{background:#ede9fe;border-color:#c4b5fd;color:#5b21b6}' +
        '.dist-pill.z-3{background:#fef3c7;border-color:#fcd34d;color:#92400e}' +
        '.dist-pill.z-4{background:#dcfce7;border-color:#86efac;color:#166534}' +
        '.dist-pill.z-5{background:#ffe4e6;border-color:#fda4af;color:#9f1239}' +
        '.dist-pill.z-6{background:#ffedd5;border-color:#fdba74;color:#9a3412}' +
        '.dist-pill.z-7{background:#f1f5f9;border-color:#94a3b8;color:#334155}' +
        '.zip-sub{font-size:.64rem;font-weight:800;color:#475569;margin-top:2px}' +
        '.p-foot{padding:6px 14px;background:#f8fafc;border-top:1px solid #cbd5e1;display:flex;justify-content:space-between;font-size:.66rem;color:#475569;font-weight:700}' +
        '.is-hidden{display:none}' +
        '@media print{' +
          'html,body{background:#ffffff}' +
          '.ctrl-bar{display:none}' +
          '.desk{padding:0;gap:0;display:block}' +
          '.paper{width:100%;min-width:0;min-height:0;border:none;border-radius:0;box-shadow:none;overflow:visible}' +
          '.day-sheet.has-break{break-before:page;page-break-before:always}' +
          'thead{display:table-header-group}tr{break-inside:avoid;page-break-inside:avoid}' +
          '*{-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
        '}' +
        '</style></head><body>' +
        '<div class="ctrl-bar">' +
          '<div class="ctrl-left">' +
            '<span class="pv-tag">' + esc(uiTxt.pvTag) + '</span>' +
            '<input id="cgApptFilterInp" type="search" placeholder="' + esc(tr.searchPh) + '" value="' + esc(queryText || "") + '">' +
          '</div>' +
          '<div class="ctrl-acts">' +
            '<button type="button" class="btn is-on" id="cgBtnModeRoute">' + esc(uiTxt.sortRoute) + '</button>' +
            '<button type="button" class="btn" id="cgBtnModeTime">' + esc(uiTxt.sortTime) + '</button>' +
            '<button type="button" class="btn is-pri" onclick="window.print()">' + esc(tr.btnPrint) + '</button>' +
            '<button type="button" class="btn" onclick="' + closeAct + '">' + esc(tr.btnClose) + '</button>' +
          '</div>' +
        '</div>' +
        '<main class="desk" id="cgDeskRoute">' + sheetsRouteHtml + '</main>' +
        '<main class="desk is-hidden" id="cgDeskTime">' + sheetsTimeHtml + '</main>' +
        '<script>(function(){' +
          'var curMode="route";' +
          'var dR=document.getElementById("cgDeskRoute"),dT=document.getElementById("cgDeskTime");' +
          'var bR=document.getElementById("cgBtnModeRoute"),bT=document.getElementById("cgBtnModeTime");' +
          'var inp=document.getElementById("cgApptFilterInp");' +
          'function applyFilter(){' +
            'var q=String((inp&&inp.value)||"").trim().toLowerCase();' +
            'var desk=(curMode==="time")?dT:dR;' +
            'var sheets=desk.querySelectorAll(".day-sheet");' +
            'var visSheets=[];' +
            'for(var s=0;s<sheets.length;s++){' +
              'var rows=sheets[s].querySelectorAll("tr.appt-row");' +
              'var visRows=0;' +
              'for(var r=0;r<rows.length;r++){' +
                'var ok=!q||String(rows[r].getAttribute("data-hay")||"").indexOf(q)!==-1;' +
                'rows[r].style.display=ok?"":"none";' +
                'if(ok) visRows++;' +
              '}' +
              'var cntEl=sheets[s].querySelector(".day-vis-cnt"); if(cntEl) cntEl.textContent=String(visRows);' +
              'var showSheet=(visRows>0||rows.length===0);' +
              'sheets[s].style.display=showSheet?"":"none";' +
              'sheets[s].classList.remove("has-break");' +
              'if(showSheet) visSheets.push(sheets[s]);' +
            '}' +
            'for(var v=0;v<visSheets.length;v++){' +
              'if(v>0) visSheets[v].classList.add("has-break");' +
              'var pn=visSheets[v].querySelector(".pg-num"); if(pn) pn.textContent=String(v+1);' +
              'var pt=visSheets[v].querySelector(".pg-tot"); if(pt) pt.textContent=String(visSheets.length);' +
            '}' +
          '}' +
          'function setMode(m){' +
            'curMode=m;' +
            'dR.classList.toggle("is-hidden",m!=="route");' +
            'dT.classList.toggle("is-hidden",m!=="time");' +
            'bR.classList.toggle("is-on",m==="route");' +
            'bT.classList.toggle("is-on",m==="time");' +
            'applyFilter();' +
          '}' +
          'if(bR) bR.addEventListener("click",function(){setMode("route");});' +
          'if(bT) bT.addEventListener("click",function(){setMode("time");});' +
          'if(inp) inp.addEventListener("input",applyFilter);' +
          'applyFilter();' +
        '})();<\/script></body></html>';
    };

    try {
      var w = window.open("", "_blank");
      if (w && w.document) {
        w.document.open();
        w.document.write((window.__cgV466EnhancePdfHtml||function(x){return x;})(buildDoc(false)));
        w.document.close();
        try { w.focus(); } catch (_) {}
        return;
      }
    } catch (_) {}
    openFallbackPreview(buildDoc(true));
  };

  /* ================= 4) A4-DRUCKVORSCHAU FUER EINEN EINZELNEN TERMIN ================= */
  window.cgOpenSingleApptPdfWindow = function(rec, lang){
    if (!rec) return;
    var lg = (lang === "tr" || lang === "en") ? lang : "de";
    var tr = APPT_I18N[lg] || APPT_I18N.de;
    var logoUrl = getLogoAbs();
    var typeW = (tr.types && tr.types[rec.apptType]) || rec.apptType || "\u2014";
    var dLbl = (rec.includeDate !== false && rec.dateIso) ? dayLabel(rec.dateIso, lg) : tr.noDate;
    var tm = (rec.includeTime !== false && rec.slot) ? rec.slot : "\u2014";
    var p1 = fmtPhone(rec.phone), p2 = fmtPhone(rec.whatsapp);
    var rows = [
      [tr.f.type, typeW],
      [tr.f.status, rec.done ? tr.done : tr.open],
      [tr.f.date, dLbl],
      [tr.f.time, tm],
      [tr.f.cust, rec.customer || "\u2014"],
      [tr.f.cno, rec.customerNo || ""],
      [tr.f.phone, p1],
      [tr.f.wa, (p2 && p2.replace(/\D/g, "") !== p1.replace(/\D/g, "")) ? p2 : ""],
      [tr.f.addr, rec.address || ""],
      [tr.f.scope, rec.scopeText || ""],
      [tr.f.price, rec.priceStr || ""],
      [tr.f.note, rec.note || ""]
    ].filter(function(x){ return !!String(x[1] || "").trim(); });

    var rowsHtml = rows.map(function(r){
      return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>';
    }).join("");

    var buildOne = function(isFb){
      var closeAct = isFb ? "try{window.parent.postMessage('cg_v361_close_pdf','*');}catch(_){}" : "window.close();";
      return '<!DOCTYPE html><html lang="' + lg + '" data-theme="light" style="color-scheme:light only!important"><head><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only">' +
        '<title>' + esc(tr.docOne + " \u2013 " + (rec.customer || "")) + '</title><style>' +
        '@page{size:A4 portrait;margin:12mm}' +
        '*{box-sizing:border-box;margin:0;padding:0}' +
        ':root,html,body{color-scheme:light only!important;background:#e2e8f0!important;color:#0f172a!important}' +
        'body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;min-height:100vh;display:flex;flex-direction:column}' +
        '.ctrl-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 14px;background:#ffffff;border-bottom:1.5px solid #cbd5e1}' +
        '.pv-tag{padding:3px 9px;border-radius:999px;background:#fef3c7;border:1px solid #d4a03a;color:#78350f;font-size:.72rem;font-weight:800}' +
        '.ctrl-acts{display:flex;gap:6px}.btn{height:31px;padding:0 12px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:.75rem;font-weight:800;cursor:pointer}' +
        '.btn.is-pri{background:#b45309;color:#ffffff;border-color:#92400e}' +
        '.desk{flex:1 1 auto;padding:20px 14px;display:flex;justify-content:center;align-items:flex-start}' +
        '.paper{width:190mm;max-width:100%;background:#ffffff;border:1px solid #cbd5e1;border-radius:6px;box-shadow:0 12px 32px rgba(15,23,42,.16);overflow:hidden}' +
        '.p-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;background:#fffdf8;border-bottom:2px solid #c98a1c}' +
        '.brand{display:flex;align-items:center;gap:10px}.brand img{width:42px;height:42px;object-fit:contain;border-radius:50%;background:#ffffff;padding:2px;border:1.5px solid #d4a03a}' +
        '.brand h1{font-size:1.15rem;font-weight:900;color:#991b1b}.brand p{font-size:.76rem;color:#475569;font-weight:600;margin-top:2px}' +
        '.hero-strip{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 18px;background:#0f172a;color:#fde68a;font-weight:900;font-size:.92rem}' +
        '.p-body{padding:16px 18px}table{width:100%;border-collapse:collapse}' +
        'th,td{padding:9px 10px;border-bottom:1px solid #e2e8f0;font-size:.86rem;text-align:left;vertical-align:top}' +
        'th{width:34%;color:#64748b;font-weight:800;text-transform:uppercase;font-size:.74rem;letter-spacing:.03em;background:#f8fafc}' +
        'td{color:#0f172a;font-weight:700}' +
        '.p-foot{padding:10px 18px;border-top:1px solid #e2e8f0;background:#fffdf8;display:flex;justify-content:space-between;font-size:.70rem;color:#64748b;font-weight:700}' +
        '@media print{html,body{background:#ffffff!important;display:block!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ctrl-bar{display:none!important}.desk{display:block!important;padding:0!important}.paper{width:100%!important;border:none!important;box-shadow:none!important}}' +
        '</style><style id=\"cg-print-rubin-431\">.brand-sub,.sub-brand{color:#157A96!important;}.owner,.inhaber{color:#9F1239!important;font-weight:700!important;}</style></head><body>' +
        '<div class="ctrl-bar"><span class="pv-tag">' + esc(tr.pvOne) + '</span><div class="ctrl-acts"><button type="button" class="btn is-pri" onclick="window.print()">' + esc(tr.btnPrint) + '</button><button type="button" class="btn" onclick="' + closeAct + '">' + esc(tr.btnClose) + '</button></div></div>' +
        '<div class="desk"><article class="paper">' +
          '<header class="p-head"><div class="brand">' + (logoUrl ? ('<img src="' + esc(logoUrl) + '" alt="Clean&Go">') : '') + '<div><h1>' + esc(tr.docOne) + '</h1><p>' + esc(tr.sub) + '</p></div></div></header>' +
          '<div class="hero-strip"><span>\uD83D\uDCC5 ' + esc(dLbl) + '</span><span>\uD83D\uDD52 ' + esc(tm) + '</span></div>' +
          '<div class="p-body"><table>' + rowsHtml + '</table></div>' +
          '<footer class="p-foot"><span>' + esc(tr.foot) + '</span><span>' + esc(fmtStamp(lg)) + '</span></footer>' +
        '</article></div></body></html>';
    };

    var win = null;
    try { win = window.open("", "cg_appt_one_pdf_v361", "width=920,height=780,scrollbars=yes,resizable=yes"); } catch (_) { win = null; }
    if (win && !win.closed) {
      try { win.document.open(); win.document.write((window.__cgV466EnhancePdfHtml||function(x){return x;})(buildOne(false))); win.document.close(); win.focus(); return; } catch (_) {}
    }
    openFallbackPreview(buildOne(true));
  };

  /* ================= 5) WHATSAPP-FORMATTER (EINZELTERMIN & GESAMTE SORTIERTE TERMINLISTE) ================= */
  window.cgBuildSingleApptWaText = function(rec, lang){
    if (!rec) return "";
    var lg = (lang === "tr" || lang === "en") ? lang : "de";
    var tr = APPT_I18N[lg] || APPT_I18N.de;
    var typeW = (tr.types && tr.types[rec.apptType]) || rec.apptType || "";
    var dLbl = (rec.includeDate !== false && rec.dateIso) ? dayLabel(rec.dateIso, lg) : "";
    var tm = (rec.includeTime !== false && rec.slot) ? rec.slot : "";
    var p1 = fmtPhone(rec.phone), p2 = fmtPhone(rec.whatsapp);
    var lines = [
      "\uD83E\uDD81 *CLEAN&GO BERLIN*",
      "_" + tr.docOne + (typeW ? (" \u00B7 " + typeW) : "") + "_",
      "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501"
    ];
    if (dLbl) lines.push("\uD83D\uDCC5 *" + tr.f.date + ":* " + dLbl);
    if (tm) lines.push("\uD83D\uDD52 *" + tr.f.time + ":* " + tm);
    if (rec.customer) lines.push("\uD83D\uDC64 *" + tr.f.cust + ":* " + rec.customer + (rec.customerNo ? (" (" + rec.customerNo + ")") : ""));
    if (p1) lines.push("\uD83D\uDCDE *" + tr.f.phone + ":* " + p1);
    if (p2 && p2.replace(/\D/g, "") !== p1.replace(/\D/g, "")) lines.push("\uD83D\uDCAC *" + tr.f.wa + ":* " + p2);
    if (rec.address) lines.push("\uD83D\uDCCD *" + tr.f.addr + ":* " + rec.address);
    if (rec.scopeText) lines.push("\uD83E\uDDF6 *" + tr.f.scope + ":* " + rec.scopeText);
    if (rec.priceStr) lines.push("\uD83D\uDCB6 *" + tr.f.price + ":* " + rec.priceStr);
    if (rec.note) lines.push("\uD83D\uDCDD *" + tr.f.note + ":* " + rec.note);
    lines.push("\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501");
    lines.push("\u260E\uFE0F Tel. 0176 64179293 \u00B7 WA 0176 87450322 \u00B7 www.cleanandgo-berlin.de");
    return lines.join("\n");
  };

  window.cgBuildApptWhatsAppListText = function(list, lang){
    var lg = (lang === "tr" || lang === "en") ? lang : "de";
    var tr = APPT_I18N[lg] || APPT_I18N.de;
    var sorted = sortAppts(list);
    var lines = [
      "\uD83E\uDD81 *CLEAN&GO BERLIN \u2013 " + tr.docAll.replace(/^Clean&Go Berlin\s*[\u2013-]\s*/i, "") + "*",
      "(" + sorted.length + " " + tr.countLbl + " \u00B7 " + fmtStamp(lg) + ")"
    ];
    var lastDay = "";
    sorted.forEach(function(it, idx){
      var dk = dateKey(it);
      if (dk !== lastDay) {
        lastDay = dk;
        lines.push("", "\uD83D\uDCC5 *" + dayLabel(dk, lg) + "*", "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501");
      }
      var tm = (it.includeTime !== false && it.slot) ? it.slot : "\u2014";
      var typeW = (tr.types && tr.types[it.apptType]) || it.apptType || "";
      var head = (idx + 1) + ". *" + tm + "* \u00B7 *" + (it.customer || "\u2014") + "*" + (typeW ? (" (" + typeW + ")") : "") + (it.done ? " \u2705" : "");
      lines.push(head);
      if (it.address) lines.push("   \uD83D\uDCCD " + it.address);
      var p1 = fmtPhone(it.phone);
      if (p1) lines.push("   \uD83D\uDCDE " + p1);
      var sc = [it.scopeText, it.priceStr].filter(Boolean).join(" \u00B7 ");
      if (sc) lines.push("   \uD83E\uDDF6 " + sc);
    });
    return lines.join("\n");
  };

  function boot(){
    placePillsUnderHeaderOnce();
    setInterval(placePillsUnderHeaderOnce, 2500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v359-mega.js === */
/* Clean&Go Berlin - v359 Pro Controller:
   1) DOM-Level Anti-Jitter-Schutz fuer Footer-Buttons (#cgWpWaBtn etc.):
      renderWorkerTotals() kann beim Tippen die Icons/Spans nicht mehr ueberschreiben -> 0% Flackern & 0% Zittern!
   2) Exakte 1:1 Typografie fuer WhatsApp-Zeile in der Zusammenfassung + Live-Vorwahl-Leerzeichen
   3) Zeigt in der gespeicherten Kundenliste beide Nummern (Telefon + gruenes WhatsApp-Symbol & Nummer) an */
(function(){
  "use strict";
  if (window.__cgV359MegaActive) return;
  window.__cgV359MegaActive = true;
  window.__cgV353MegaActive = true; /* uebernimmt v353 sauber allein */

  var SVG_WA = '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true" style="flex-shrink:0"><path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.98-1.52A9.94 9.94 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.95.9.9-2.88-.2-.31a8.2 8.2 0 1 1 6.73 3.62Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8s-.39-.12-.56.12-.64.8-.78.96-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.36 7.36 0 0 1-1.36-1.7c-.14-.24-.01-.37.1-.49.11-.11.25-.29.37-.43s.17-.25.25-.41.04-.31-.02-.43-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.82 4.82 0 0 0 1.01 2.56 11.02 11.02 0 0 0 4.23 3.74 14.2 14.2 0 0 0 1.41.52 3.4 3.4 0 0 0 1.56.1 2.56 2.56 0 0 0 1.67-1.18 2.06 2.06 0 0 0 .14-1.18c-.06-.11-.22-.17-.47-.29Z"/></svg>';
  var SVG_PH = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';

  /* ================= 1) DOM-LEVEL ANTI-JITTER GUARD FUER FOOTER-BUTTONS ================= */
  var tcDesc = Object.getOwnPropertyDescriptor(Node.prototype, "textContent");
  var ihDesc = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");

  function cleanLabelOnly(raw){
    var s = String(raw == null ? "" : raw).replace(/<[^>]*>/g, " ");
    /* Fuehrende Emojis / Sonderzeichen entfernen, damit nur das reine Label in .cg-hf-txt landet */
    s = s.replace(/^[\s\uD800-\uDBFF\uDC00-\uDFFF\u2600-\u27BF\uFE0F\u200D]+/, "").replace(/\s+/g, " ").trim();
    return s;
  }

  function guardFooterButtons(){
    var ft = document.querySelector("#cgWorkerProModal .cg-v336-fixed-footer");
    if (!ft || !tcDesc || !ihDesc) return;
    var btns = ft.querySelectorAll("button.cg-v336-hfbtn");
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      if (btn.__cgV359Guarded) continue;
      if (!btn.querySelector(".cg-hf-ico") || !btn.querySelector(".cg-hf-txt")) continue;
      btn.__cgV359Guarded = true;
      (function(b){
        try {
          Object.defineProperty(b, "textContent", {
            configurable: true,
            get: function(){ return tcDesc.get.call(b); },
            set: function(v){
              var ico = b.querySelector(".cg-hf-ico");
              var txt = b.querySelector(".cg-hf-txt");
              if (ico && txt) {
                var clean = cleanLabelOnly(v);
                if (clean && tcDesc.get.call(txt) !== clean) tcDesc.set.call(txt, clean);
                return;
              }
              tcDesc.set.call(b, v);
            }
          });
          Object.defineProperty(b, "innerHTML", {
            configurable: true,
            get: function(){ return ihDesc.get.call(b); },
            set: function(v){
              var s = String(v == null ? "" : v);
              if (s.indexOf("cg-hf-ico") !== -1) {
                ihDesc.set.call(b, s);
                return;
              }
              var ico = b.querySelector(".cg-hf-ico");
              var txt = b.querySelector(".cg-hf-txt");
              if (ico && txt) {
                var clean = cleanLabelOnly(s);
                if (clean && tcDesc.get.call(txt) !== clean) tcDesc.set.call(txt, clean);
                return;
              }
              ihDesc.set.call(b, s);
            }
          });
        } catch (_) {}
      })(btn);
    }
  }

  /* ================= 2) STANDARD-TELEFONFORMATIERUNG (LEERZEICHEN NACH VORWAHL) ================= */
  function formatPhonePretty(raw){
    var s = String(raw || "").trim();
    if (!s) return "";
    var hasPlus = s.charAt(0) === "+";
    var d = s.replace(/\D/g, "");
    if (!d) return s;
    if (hasPlus && d.indexOf("49") === 0) {
      var r = d.slice(2);
      if (/^(15|16|17)\d/.test(r) && r.length > 3) return "+49 " + r.slice(0, 3) + " " + r.slice(3);
      if (r.indexOf("30") === 0 && r.length > 2) return "+49 30 " + r.slice(2);
      return "+49 " + r;
    }
    if (hasPlus && d.length > 4) return "+" + d.slice(0, 2) + " " + d.slice(2, 5) + " " + d.slice(5);
    if (d.indexOf("0049") === 0) {
      var r2 = d.slice(4);
      if (/^(15|16|17)\d/.test(r2) && r2.length > 3) return "0" + r2.slice(0, 3) + " " + r2.slice(3);
    }
    if (/^(015|016|017)\d/.test(d) && d.length > 4) return d.slice(0, 4) + " " + d.slice(4);
    if (d.indexOf("030") === 0 && d.length > 3) return "030 " + d.slice(3);
    if (d.charAt(0) === "0" && d.length > 5) return d.slice(0, 4) + " " + d.slice(4);
    return s;
  }

  function detectCarrier(raw){
    var d = String(raw || "").replace(/\D/g, "");
    if (d.indexOf("00") === 0) d = d.slice(2);
    if (d.indexOf("49") === 0) d = "0" + d.slice(2);
    if (/^(0151|0160|0170|0171|0175)/.test(d)) return { label: "Telekom", cls: "is-telekom" };
    if (/^(0152|0162|0172|0173|0174)/.test(d)) return { label: "Vodafone", cls: "is-vodafone" };
    if (/^(0157|0159|0163|0176|0177|0178|0179)/.test(d)) return { label: "O\u2082", cls: "is-o2" };
    if (/^(0155)/.test(d)) return { label: "E-Plus", cls: "is-eplus" };
    return null;
  }

  function esc(s){
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function reformatPh2(el){
    if (!el) return;
    var val = el.value || "";
    var fmt = formatPhonePretty(val);
    if (fmt && fmt !== val) {
      var atEnd = (el.selectionStart === val.length);
      el.value = fmt;
      if (atEnd) { try { el.setSelectionRange(fmt.length, fmt.length); } catch (_) {} }
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }
  document.addEventListener("input", function(e){
    if (e.target && e.target.id === "cgV347Ph2Input") reformatPh2(e.target);
  }, true);
  document.addEventListener("blur", function(e){
    if (e.target && e.target.id === "cgV347Ph2Input") reformatPh2(e.target);
  }, true);

  /* ================= 3) ZUSAMMENFASSUNG: EXAKTE 1:1 GROESSE & FORMATIERUNG ================= */
  function syncSummaryDualPhone(){
    var modal = document.getElementById("cgWorkerProModal");
    if (!modal || !modal.classList.contains("is-open")) return;
    if (typeof window.cgV347GetResolvedPhones !== "function") return;

    var info = window.cgV347GetResolvedPhones();
    var num2 = formatPhonePretty(info.num2 || "");

    var sumBox = modal.querySelector(".cg-wp-totals-box, #cgWpTotalsBox, .cg-wp-summary-box") || modal;
    var rows = Array.from(sumBox.querySelectorAll("div"));
    var telRow = null;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (r.id === "cgV353SumRow2" || r.children.length < 2 || r.children.length > 3) continue;
      var firstTxt = (r.children[0].textContent || "").trim();
      if (/^(\uD83D\uDCDE\s*)?(Telefon|Phone|Tel\.?|WhatsApp)$/i.test(firstTxt)) {
        telRow = r;
        break;
      }
    }

    var existing = document.getElementById("cgV353SumRow2");
    if (!telRow) {
      if (existing && existing.parentElement) existing.parentElement.removeChild(existing);
      return;
    }

    var refRowCs = window.getComputedStyle(telRow);
    var refLblCs = window.getComputedStyle(telRow.children[0]);
    var refValCs = window.getComputedStyle(telRow.children[telRow.children.length - 1]);
    var lblSize   = refLblCs.fontSize   || "12px";
    var lblWeight = refLblCs.fontWeight || "500";
    var valSize   = refValCs.fontSize   || lblSize;
    var valWeight = refValCs.fontWeight || "600";
    var rowLh     = refRowCs.lineHeight || "1.35";

    /* Label der 1. Zeile an gewaehlten Modus anpassen */
    var lbl0 = telRow.children[0];
    if (lbl0) {
      var sig0 = info.slot1Mode + "|" + lblSize + "|" + lblWeight;
      if (lbl0.dataset.v359Sig !== sig0) {
        lbl0.dataset.v359Sig = sig0;
        if (info.slot1Mode === "wa") {
          lbl0.innerHTML = '<span style="color:#4ade80;display:inline-flex;align-items:center;gap:5px;font-size:' + lblSize + ';font-weight:' + lblWeight + '">' + SVG_WA + ' WhatsApp</span>';
        } else if (info.slot1Mode === "both") {
          lbl0.innerHTML = '<span style="display:inline-flex;align-items:center;gap:5px;font-size:' + lblSize + ';font-weight:' + lblWeight + '">\uD83D\uDCDE Tel. / <span style="color:#4ade80;display:inline-flex;align-items:center">' + SVG_WA + '</span></span>';
        } else {
          lbl0.textContent = "\uD83D\uDCDE Telefon";
        }
      }
    }

    if (!num2) {
      if (existing && existing.parentElement) existing.parentElement.removeChild(existing);
      return;
    }

    var isWa2 = (info.slot2Mode !== "phone");
    var c2 = detectCarrier(num2);
    var sig2 = (isWa2 ? "wa" : "ph") + "|" + num2 + "|" + (c2 ? c2.label : "") + "|" + lblSize + "|" + valSize + "|" + valWeight;
    if (!existing) {
      existing = document.createElement("div");
      existing.id = "cgV353SumRow2";
      existing.className = (telRow.className ? (telRow.className + " ") : "") + "cg-v353-sum-wa-row";
      telRow.parentElement.insertBefore(existing, telRow.nextSibling);
    } else if (existing.previousElementSibling !== telRow) {
      telRow.parentElement.insertBefore(existing, telRow.nextSibling);
    }

    if (existing.dataset.v359Sig !== sig2) {
      existing.dataset.v359Sig = sig2;
      existing.style.setProperty("font-size", lblSize, "important");
      existing.style.setProperty("font-weight", lblWeight, "important");
      existing.style.setProperty("line-height", rowLh, "important");
      existing.style.setProperty("padding", refRowCs.padding, "important");
      var badgeHtml = c2 ? ('<span class="cg-v353-sum-badge ' + c2.cls + '">' + esc(c2.label) + '</span>') : "";
      existing.innerHTML =
        '<span class="cg-v353-sum-wa-lbl' + (isWa2 ? "" : " is-tel") + '">' +
          (isWa2 ? (SVG_WA + ' WhatsApp') : (SVG_PH + ' Telefon')) +
        '</span>' +
        '<span class="cg-v353-sum-wa-val">' + esc(num2) + badgeHtml + '</span>';
      var lSp = existing.querySelector(".cg-v353-sum-wa-lbl");
      var vSp = existing.querySelector(".cg-v353-sum-wa-val");
      if (lSp) {
        lSp.style.setProperty("font-size", lblSize, "important");
        lSp.style.setProperty("font-weight", lblWeight, "important");
      }
      if (vSp) {
        vSp.style.setProperty("font-size", valSize, "important");
        vSp.style.setProperty("font-weight", valWeight, "important");
      }
    }
  }

  /* ================= 4) KUNDENLISTE: ZWEITE NUMMER (WHATSAPP-SYMBOL + NUMMER) ANZEIGEN ================= */
  var custCache = null, custLoading = false, lastCustFetch = 0;
  function refreshCustCache(){
    if (custLoading || Date.now() - lastCustFetch < 2500) return;
    if (!window.CG_STAFF_DB || typeof window.CG_STAFF_DB.listCustomers !== "function") return;
    custLoading = true;
    lastCustFetch = Date.now();
    Promise.resolve(window.CG_STAFF_DB.listCustomers()).then(function(list){
      if (Array.isArray(list)) {
        var map = {};
        list.forEach(function(c){ if (c && c.id) map[String(c.id)] = c; });
        custCache = map;
      }
    }).catch(function(){}).finally(function(){ custLoading = false; });
  }

  function enhanceCustomerListDualPhones(){ if (window.__cgV360CustAccordion) return;
    var pane = document.getElementById("cgV327CustPane");
    if (!pane || pane.offsetParent === null) return;
    refreshCustCache();
    if (!custCache) return;
    var cards = pane.querySelectorAll(".cg-v339-citem[data-cid]");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var cid = card.getAttribute("data-cid");
      var rec = custCache[cid];
      if (!rec) continue;
      var p1 = String(rec.phone || "").replace(/\D/g, "");
      var waRaw = String(rec.whatsapp || "").trim();
      var p2 = waRaw.replace(/\D/g, "");
      var existingPill = card.querySelector(".cg-v359-cust-wa-pill");
      if (!p2 || p2 === p1) {
        if (existingPill && existingPill.parentElement) existingPill.parentElement.removeChild(existingPill);
        continue;
      }
      var fmtWa = formatPhonePretty(waRaw);
      if (existingPill && existingPill.dataset.v359Wa === fmtWa) continue;
      var infoEl = card.querySelector(".cg-v339-cmeta, .cg-v326-fb-meta, .cg-v339-cinfo");
      if (!infoEl) continue;
      if (!existingPill) {
        existingPill = document.createElement("span");
        existingPill.className = "cg-v359-cust-wa-pill";
        infoEl.appendChild(existingPill);
      }
      existingPill.dataset.v359Wa = fmtWa;
      existingPill.innerHTML = SVG_WA + ' <span>' + esc(fmtWa) + '</span>';
    }
  }

  /* Beim Speichern in Kundenliste Nummern immer sauber formatiert uebergeben */
  function wrapSavePretty(db){
    if (!db || db.__v359PrettyWrapped || typeof db.saveCustomer !== "function") return;
    db.__v359PrettyWrapped = true;
    var orig = db.saveCustomer.bind(db);
    db.saveCustomer = async function(rec){
      var s = Object.assign({}, rec || {});
      if (s.phone)    s.phone    = formatPhonePretty(s.phone);
      if (s.whatsapp) s.whatsapp = formatPhonePretty(s.whatsapp);
      var res = await orig(s);
      lastCustFetch = 0;
      return res;
    };
  }

  function tick(){
    guardFooterButtons();
    syncSummaryDualPhone();
    enhanceCustomerListDualPhones();
    if (window.CG_STAFF_DB) wrapSavePretty(window.CG_STAFF_DB);
    if (window.CG_FIREBASE_APPTS) wrapSavePretty(window.CG_FIREBASE_APPTS);
  }

  function boot(){
    tick();
    setTimeout(tick, 650);
    setTimeout(tick, 1800);
    setInterval(function(){
      if (document.hidden) return;
      if (document.querySelector("#cgWorkerProModal.is-open, #cgV323ApptModal.is-open, #cgApptModal.is-open")) tick();
    }, 900);
    try {
      var gfTmr404 = 0;
      new MutationObserver(function(){
        if (gfTmr404) return;
        gfTmr404 = setTimeout(function(){ gfTmr404 = 0; guardFooterButtons(); }, 140);
      }).observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v336-suite.js === */
/* Clean&Go Berlin - v336 Pro Suite JS:
   1) 8-Teppicharten I18N (DE/TR/EN) & 50/50 Full-Width Grid
   2) True Single-Login (Firebase Online + identischer lokaler Test-Modus fuer CG_STAFF_DB)
   3) Fester Mitarbeiter-Footer (Hover: Symbol -> Wort, 0 Flackern) & 3-in-1 PNG-Zeile */
(function(){
  "use strict";
  if (window.__cgV336SuiteActive) return;
  window.__cgV336SuiteActive = true;

  var LOC_CUST_KEY = "cg_v336_local_customers_v1";
  var LOC_APPT_KEY = "cg_v336_local_appointments_v1";

  var CARPET_LOC = {
    de: [
      { m: "maschinen",   title: "Maschinenteppich",           note: "Gr\u00FCndliche Bio-Tiefenw\u00E4sche inkl. Trocknung", unit: "pro m\u00B2" },
      { m: "schmutzfang", title: "Schmutzfangmatten",          note: "Porentiefe Schmutz- & Feinstaubw\u00E4sche f\u00FCr Privat & Gewerbe", unit: "pro m\u00B2" },
      { m: "hochflor",    title: "Hochflorteppich (Shaggy)",   note: "Schonende Tiefenreinigung f\u00FCr hohe, weiche Fasern", unit: "pro m\u00B2" },
      { m: "viskose",     title: "Viskoseteppich",             note: "Feuchtigkeitsarme Spezialpflege f\u00FCr feine Viskosefasern", unit: "pro m\u00B2" },
      { m: "wollteppich", title: "Wollteppich (100 % Wolle)",  note: "Faserschonende Naturwoll-Pflegew\u00E4sche mit R\u00FCckfettung", unit: "pro m\u00B2" },
      { m: "designer",    title: "Designerteppich",            note: "Pr\u00E4zise Spezialpflege f\u00FCr moderne Designer- & Mischfasern", unit: "pro m\u00B2" },
      { m: "perser",      title: "Perser- & Orientteppich",    note: "Handgekn\u00FCpfte Wertteppiche mit Farbschutz & Handfinish", unit: "pro m\u00B2" },
      { m: "seiden",      title: "Seidenteppich (Handw\u00E4sche)", note: "Schonende Handw\u00E4sche f\u00FCr edle Seiden- & Naturfasern", unit: "pro m\u00B2" }
    ],
    tr: [
      { m: "maschinen",   title: "Makine Hal\u0131s\u0131",         note: "Kurutma dahil derinlemesine bio hal\u0131 y\u0131kama", unit: "m\u00B2 ba\u015F\u0131na" },
      { m: "schmutzfang", title: "Paspas & Kir Hal\u0131",          note: "Ev ve i\u015F yerleri i\u00E7in derin kir ve toz y\u0131kama", unit: "m\u00B2 ba\u015F\u0131na" },
      { m: "hochflor",    title: "Shaggy Hal\u0131",                note: "Uzun ve yumu\u015Fak lifler i\u00E7in hassas temizlik", unit: "m\u00B2 ba\u015F\u0131na" },
      { m: "viskose",     title: "Viskon Hal\u0131",                note: "Hassas viskon lifler i\u00E7in d\u00FC\u015F\u00FCk nemli bak\u0131m", unit: "m\u00B2 ba\u015F\u0131na" },
      { m: "wollteppich", title: "Y\u00FCn Hal\u0131 (%100)",       note: "Do\u011Fal y\u00FCn korumal\u0131 bak\u0131m y\u0131kamas\u0131", unit: "m\u00B2 ba\u015F\u0131na" },
      { m: "designer",    title: "Tasar\u0131m Hal\u0131",          note: "Modern tasar\u0131m ve kar\u0131\u015F\u0131k lifler i\u00E7in bak\u0131m", unit: "m\u00B2 ba\u015F\u0131na" },
      { m: "perser",      title: "\u0130ran & El Dokuma",           note: "Renk korumal\u0131 de\u011Ferli hal\u0131 y\u0131kama", unit: "m\u00B2 ba\u015F\u0131na" },
      { m: "seiden",      title: "\u0130pek Hal\u0131 (Elde)",      note: "Hassas ipek lifler i\u00E7in \u00F6zel elde y\u0131kama", unit: "m\u00B2 ba\u015F\u0131na" }
    ],
    en: [
      { m: "maschinen",   title: "Machine Rug",             note: "Thorough bio deep wash including drying", unit: "per m\u00B2" },
      { m: "schmutzfang", title: "Entrance Mats",           note: "Deep dirt & fine-dust wash for home & business", unit: "per m\u00B2" },
      { m: "hochflor",    title: "Shaggy Rug",              note: "Gentle deep cleaning for tall, plush fibers", unit: "per m\u00B2" },
      { m: "viskose",     title: "Viscose Rug",             note: "Low-moisture specialty care for delicate viscose", unit: "per m\u00B2" },
      { m: "wollteppich", title: "Wool Rug (100% Wool)",    note: "Fiber-safe natural wool wash with lanolin care", unit: "per m\u00B2" },
      { m: "designer",    title: "Designer Rug",            note: "Precision care for modern designer & blended rugs", unit: "per m\u00B2" },
      { m: "perser",      title: "Persian & Oriental",      note: "Hand-knotted heirloom rugs with color protection", unit: "per m\u00B2" },
      { m: "seiden",      title: "Silk Rug (Hand Wash)",    note: "Delicate hand wash for fine silk & natural fibers", unit: "per m\u00B2" }
    ]
  };

  function getLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }
  function findLoc(row){
    if (!row || !row.title) return null;
    var s = String(row.title).toLowerCase(), a = CARPET_LOC[getLang()] || CARPET_LOC.de;
    for (var i = 0; i < a.length; i++) {
      if (s.indexOf(a[i].m) !== -1 || (i === 0 && s.indexOf("kunstfaser") !== -1)) return a[i];
    }
    return null;
  }

  var origRow = window.cgI18nPriceRow;
  window.cgI18nPriceRow = function(sid, idx, row){
    if (sid === "teppich") { var l = findLoc(row); if (l) return { title: l.title, note: l.note, unit: l.unit }; }
    return typeof origRow === "function" ? origRow(sid, idx, row) : row;
  };
  var origItem = window.cgI18nCarpetItem;
  window.cgI18nCarpetItem = function(item, idx){
    var l = findLoc(item);
    if (l) return Object.assign({}, item, { title: l.title, note: l.note, unit: l.unit });
    return typeof origItem === "function" ? origItem(item, idx) : item;
  };

  /* 1) 50/50 FULL-WIDTH PREISLISTE */
  function isCalcVisible(){
    var c = document.getElementById("cgCarpetCalc");
    if (!c) return false;
    var cs = window.getComputedStyle(c);
    return cs.display !== "none" && cs.visibility !== "hidden" && c.offsetWidth > 40;
  }
  function syncPriceGrid(){
    var list = document.getElementById("cgPriceList"), wrap = document.getElementById("cgPriceGridWrap");
    if (!list) return;
    var is8 = list.querySelectorAll(".price-row.has-carpet-sketch").length >= 6;
    list.classList.toggle("cg-v336-grid8", is8);
    if (wrap) {
      var cv = is8 && isCalcVisible();
      wrap.classList.toggle("cg-v336-full-carpet",  is8 && !cv);
      wrap.classList.toggle("cg-v336-split-carpet", is8 &&  cv);
    }
  }

  /* 2) TRUE SINGLE-LOGIN BRIDGE (FIREBASE ONLINE + IDENTISCHER LOKALER TEST-MODUS) */
  function isStaffSessionActive(){
    try {
      if (window.__cgV242WorkerBridge && window.__cgV242WorkerBridge.isUnlocked && window.__cgV242WorkerBridge.isUnlocked()) return true;
      if (window.__cgV242SupBridge && window.__cgV242SupBridge.isUnlocked && window.__cgV242SupBridge.isUnlocked()) return true;
      if (localStorage.getItem("cg_v208_worker_unlocked") === "1" || sessionStorage.getItem("cg_v208_worker_unlocked") === "1") return true;
      if (sessionStorage.getItem("cg_v242_wrk_idtok") || sessionStorage.getItem("cg_v242_sup_idtok")) return true;
      if (window.CG_AUTH_BRIDGE && window.CG_AUTH_BRIDGE.isUnlocked && window.CG_AUTH_BRIDGE.isUnlocked()) return true;
    } catch (_) {}
    return false;
  }
  function readArr(k){ try { var a = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(a) ? a : []; } catch (_) { return []; } }
  function writeArr(k, a){ try { localStorage.setItem(k, JSON.stringify(a || [])); } catch (_) {} }
  function normTel(p){ return String(p || "").replace(/[^0-9+]/g, "").replace(/^0049/, "+49").replace(/^0/, "+49"); }

  function upsertCustomerLocal(rec){
    var arr = readArr(LOC_CUST_KEY), now = Date.now();
    var pKey = normTel(rec.phone || "");
    var nKey = String(rec.customer || "").trim().toLowerCase();
    var idx = -1;
    for (var i = 0; i < arr.length; i++) {
      if (rec.id && arr[i].id === rec.id) { idx = i; break; }
      if (pKey && normTel(arr[i].phone || "") === pKey) { idx = i; break; }
      if (!pKey && nKey && String(arr[i].customer || "").trim().toLowerCase() === nKey) { idx = i; break; }
    }
    var item = Object.assign({}, idx >= 0 ? arr[idx] : {}, rec, {
      id: (idx >= 0 && arr[idx].id) ? arr[idx].id : (rec.id || ("c_" + now + "_" + Math.random().toString(36).slice(2,6))),
      updatedAt: now,
      createdAt: (idx >= 0 && arr[idx].createdAt) ? arr[idx].createdAt : now
    });
    if (idx >= 0) arr[idx] = item; else arr.unshift(item);
    writeArr(LOC_CUST_KEY, arr);
    return item;
  }

  function upsertApptLocal(rec){
    var arr = readArr(LOC_APPT_KEY), now = Date.now();
    var id = rec.id || ("a_" + now + "_" + Math.random().toString(36).slice(2,6));
    var idx = arr.findIndex(function(x){ return x && x.id === id; });
    var item = Object.assign({ done: false }, idx >= 0 ? arr[idx] : {}, rec, {
      id: id, updatedAt: now, createdAt: (idx >= 0 && arr[idx].createdAt) ? arr[idx].createdAt : now
    });
    if (idx >= 0) arr[idx] = item; else arr.unshift(item);
    writeArr(LOC_APPT_KEY, arr);
    return item;
  }

  function wrapStaffDb(db){ if (window.__cgV338OwnsDb) return;
    if (!db || db.__v336Wrapped) return;
    db.__v336Wrapped = true;

    var origAuth    = db.getAuthStatus.bind(db);
    var origListAll = db.listAll.bind(db);
    var origSaveC   = db.saveCustomer.bind(db);
    var origSaveA   = db.saveAppointment.bind(db);
    var origTog     = db.toggleDone.bind(db);
    var origDel     = db.deleteRecord.bind(db);
    var origOut     = db.signOut.bind(db);
    var listeners   = [];

    if (typeof db.onAuthChange === "function") {
      var origOn = db.onAuthChange.bind(db);
      db.onAuthChange = function(fn){ if (typeof fn === "function") listeners.push(fn); return origOn(fn); };
    }
    function emitAuth(){
      var st = db.getAuthStatus();
      listeners.forEach(function(fn){ try { fn(st); } catch (_) {} });
    }
    window.__cgV336EmitDbAuth = emitAuth;

    db.getAuthStatus = function(){
      if (window.__cgV336LastFbAuth && typeof window.__cgV336AdoptStaffAuth === "function") {
        var r0 = origAuth();
        if (!r0 || !r0.signedIn) { try { window.__cgV336AdoptStaffAuth(window.__cgV336LastFbAuth); } catch (_) {} }
      }
      var real = origAuth();
      if (real && real.signedIn) return real;
      if (isStaffSessionActive()) {
        var mail = "Mitarbeiter";
        try { mail = localStorage.getItem("cg_v328_staff_email_hint") || "Mitarbeiter"; } catch (_) {}
        return { configured: true, signedIn: true, mode: "local-sso", email: mail, uid: "staff-sso", remembered: true };
      }
      return real;
    };

    db.listAll = async function(){
      var real = origAuth();
      if (real && real.signedIn) {
        try { return await origListAll(); } catch (err) { if (!isStaffSessionActive()) throw err; }
      }
      return { customers: readArr(LOC_CUST_KEY), appointments: readArr(LOC_APPT_KEY) };
    };
    db.listCustomers    = async function(){ return (await db.listAll()).customers; };
    db.listAppointments = async function(){ return (await db.listAll()).appointments; };

    db.saveCustomer = async function(rec){
      var real = origAuth();
      if (real && real.signedIn) {
        try { return await origSaveC(rec); } catch (err) { if (!isStaffSessionActive()) throw err; }
      }
      return upsertCustomerLocal(rec);
    };
    db.saveAppointment = async function(rec){
      var real = origAuth();
      if (real && real.signedIn) {
        try { return await origSaveA(rec); } catch (err) { if (!isStaffSessionActive()) throw err; }
      }
      return upsertApptLocal(rec);
    };
    db.toggleDone = async function(id, done){
      var real = origAuth();
      if (real && real.signedIn) {
        try { return await origTog(id, done); } catch (err) { if (!isStaffSessionActive()) throw err; }
      }
      var arr = readArr(LOC_APPT_KEY).map(function(x){ if (x && x.id === id) { x.done = !!done; x.updatedAt = Date.now(); } return x; });
      writeArr(LOC_APPT_KEY, arr);
      return true;
    };
    db.deleteRecord = async function(id){
      var real = origAuth();
      if (real && real.signedIn) {
        try { return await origDel(id); } catch (err) { if (!isStaffSessionActive()) throw err; }
      }
      writeArr(LOC_CUST_KEY, readArr(LOC_CUST_KEY).filter(function(x){ return x && x.id !== id; }));
      writeArr(LOC_APPT_KEY, readArr(LOC_APPT_KEY).filter(function(x){ return x && x.id !== id; }));
      return true;
    };
    db.deleteAppointment = db.deleteRecord;

    db.signOut = async function(){
      try { await origOut(); } catch (_) {}
      emitAuth();
    };
  }

  /* 3) MITARBEITER-FOOTER FEST VERANKERN & HOVER-WORTWECHSEL (OHNE DOM-FLACKERN!) */
  var FOOT_LBL = {
    de: { wa: "WhatsApp", png: "PNG", appt: "Termin", cust: "Kunden", arch: "Archiv", copy: "Kopieren", lock: "Sperren" },
    tr: { wa: "WhatsApp", png: "PNG", appt: "Randevu", cust: "M\u00FC\u015Fteri", arch: "Ar\u015Fiv", copy: "Kopyala", lock: "Kilitle" },
    en: { wa: "WhatsApp", png: "PNG", appt: "Booking", cust: "Clients", arch: "Archive", copy: "Copy", lock: "Lock" }
  };
  var FOOT_ICO = { wa: "\uD83D\uDCAC", png: "\uD83D\uDDBC\uFE0F", appt: "\uD83D\uDCC5", cust: "\uD83D\uDC65", arch: "\uD83D\uDDC2\uFE0F", copy: "\uD83D\uDCCB", lock: "\uD83D\uDD12" };

  function detectKey(btn){
    var id = (btn.id || "").toLowerCase();
    var tx = ((btn.getAttribute("data-v336-k") || "") + " " + id + " " + (btn.title || "") + " " + (btn.textContent || "")).toLowerCase();
    if (id.indexOf("wa") !== -1 || tx.indexOf("whatsapp") !== -1) return "wa";
    if (id.indexOf("png") !== -1 || tx.indexOf("png") !== -1) return "png";
    if (id.indexOf("cust") !== -1 || tx.indexOf("kunden") !== -1 || tx.indexOf("m\u00FC\u015Fteri") !== -1 || tx.indexOf("client") !== -1) return "cust";
    if (id.indexOf("arch") !== -1 || tx.indexOf("archiv") !== -1 || tx.indexOf("termine") !== -1 || tx.indexOf("ar\u015Fiv") !== -1) return "arch";
    if (id.indexOf("appt") !== -1 || tx.indexOf("termin") !== -1 || tx.indexOf("randevu") !== -1 || tx.indexOf("book") !== -1) return "appt";
    if (id.indexOf("copy") !== -1 || tx.indexOf("kopier") !== -1 || tx.indexOf("kopya") !== -1 || tx.indexOf("copy") !== -1) return "copy";
    if (id.indexOf("lock") !== -1 || tx.indexOf("sperr") !== -1 || tx.indexOf("kilit") !== -1 || tx.indexOf("lock") !== -1) return "lock";
    return "";
  }

  function syncWorkerFooterAndPng(){
    var modal = document.getElementById("cgWorkerProModal");
    if (modal) {
      var card = modal.querySelector(".cg-wp-card");
      var waBtn = document.getElementById("cgWpWaBtn");
      if (card && waBtn && waBtn.parentElement) {
        var bar = waBtn.parentElement;
        if (!bar.classList.contains("cg-v336-fixed-footer")) bar.classList.add("cg-v336-fixed-footer");
        if (bar.parentElement !== card) card.appendChild(bar);
        var lg = getLang(), lbls = FOOT_LBL[lg] || FOOT_LBL.de;
        bar.querySelectorAll("button").forEach(function(b){
          var k = detectKey(b);
          if (!k) return;
          b.setAttribute("data-v336-k", k);
          if (!b.classList.contains("cg-v336-hfbtn")) b.classList.add("cg-v336-hfbtn");
          var word = lbls[k] || "";
          if (b.title !== word) b.title = word;
          var icoEl = b.querySelector(".cg-hf-ico"), txtEl = b.querySelector(".cg-hf-txt");
          if (!icoEl || !txtEl) {
            b.innerHTML = '<span class="cg-hf-ico" aria-hidden="true">' + FOOT_ICO[k] + '</span><span class="cg-hf-txt">' + word + '</span>';
          } else if (txtEl.textContent !== word) {
            txtEl.textContent = word;
          }
        });
      }
    }
    var dl = document.getElementById("cgPngDlBtn");
    if (dl && dl.parentElement && !dl.parentElement.classList.contains("cg-png-acts")) {
      dl.parentElement.classList.add("cg-png-acts");
    }
  }

  var lastStaffState = isStaffSessionActive();
  function tickSync(){
    if (window.CG_STAFF_DB) wrapStaffDb(window.CG_STAFF_DB);
    if (window.CG_FIREBASE_APPTS && window.CG_FIREBASE_APPTS !== window.CG_STAFF_DB) wrapStaffDb(window.CG_FIREBASE_APPTS);
    var nowStaff = isStaffSessionActive();
    if (nowStaff !== lastStaffState) {
      lastStaffState = nowStaff;
      if (typeof window.__cgV336EmitDbAuth === "function") window.__cgV336EmitDbAuth();
    }
    syncPriceGrid();
    syncWorkerFooterAndPng();
  }

  function boot(){
    tickSync();
    var v340T336=0, v340B336=false; var mo = new MutationObserver(function(){ if(v340B336||v340T336) return; v340T336=setTimeout(function(){ v340T336=0; v340B336=true; try{ syncPriceGrid(); syncWorkerFooterAndPng(); } finally { v340B336=false; } }, 110); });
    mo.observe(document.body, { childList: true, subtree: true });
    try { new MutationObserver(tickSync).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] }); } catch (_) {}
    window.addEventListener("resize", syncPriceGrid, { passive: true });
    setInterval(tickSync, 2000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v337-mega.js === */
/* Clean&Go Berlin - v337 Mega-Update JS:
   1) Sofortige & kugelsichere Kunden-/Termin-Datenbank (merge Online + Lokal -> 0 verlorene Eintraege!)
   2) Designpassendes, zentriertes Bestaetigungsfenster (window.cgConfirmDialog) in DE / TR / EN
   3) Mobil-kompaktes Teppich-Auswahl-Dropdown fuer 3D-Kunden- & Mitarbeiterrechner
   4) Exakte Breiten- & Layout-Synchronisation fuer das minimierte Kunden-Popup (Bild 4) */
(function(){
  "use strict";
  if (window.__cgV337MegaActive) return;
  window.__cgV337MegaActive = true;

  var LOC_CUST_KEY = "cg_v337_customers_v1";
  var LOC_APPT_KEY = "cg_v337_appointments_v1";
  var OLD_CUST_KEY = "cg_v336_local_customers_v1";
  var OLD_APPT_KEY = "cg_v336_local_appointments_v1";

  function getLang(){
    try { if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") return window.CG_I18N_V190.getLang() || "de"; } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }

  /* ================= 1) ZENTRIERTES DESIGN-BESTAETIGUNGSFENSTER ================= */
  var cfResolver = null;
  function ensureConfirmModal(){
    var bd = document.getElementById("cgV337ConfirmBackdrop");
    if (bd) return bd;
    bd = document.createElement("div");
    bd.id = "cgV337ConfirmBackdrop";
    bd.setAttribute("role", "alertdialog");
    bd.setAttribute("aria-modal", "true");
    bd.innerHTML =
      '<div class="cg-v337-cf-card">' +
        '<div class="cg-v337-cf-head">' +
          '<span class="cg-v337-cf-title" id="cgV337CfTitle"></span>' +
          '<button type="button" class="cg-v337-cf-x" id="cgV337CfX" aria-label="Close">&times;</button>' +
        '</div>' +
        '<div class="cg-v337-cf-msg" id="cgV337CfMsg"></div>' +
        '<div class="cg-v337-cf-acts">' +
          '<button type="button" class="cg-v337-cf-btn" id="cgV337CfNo"></button>' +
          '<button type="button" class="cg-v337-cf-btn is-ok" id="cgV337CfYes"></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(bd);

    function finish(val){
      bd.classList.remove("is-open");
      var r = cfResolver; cfResolver = null;
      if (typeof r === "function") r(!!val);
    }
    bd.addEventListener("click", function(e){ if (e.target === bd) finish(false); });
    bd.querySelector("#cgV337CfX").addEventListener("click", function(){ finish(false); });
    bd.querySelector("#cgV337CfNo").addEventListener("click", function(){ finish(false); });
    bd.querySelector("#cgV337CfYes").addEventListener("click", function(){ finish(true); });
    document.addEventListener("keydown", function(e){
      if (e.key === "Escape" && bd.classList.contains("is-open")) { e.stopPropagation(); finish(false); }
    });
    return bd;
  }

  if (!window.__cgV339OwnsConfirm) window.cgConfirmDialog = function(message){
    return new Promise(function(resolve){
      var bd = ensureConfirmModal();
      var lg = getLang();
      var L = lg === "tr"
        ? { title: "\u26A0\uFE0F Onay Gerekli", yes: "Evet, Sil", no: "Hay\u0131r" }
        : (lg === "en"
          ? { title: "\u26A0\uFE0F Please Confirm", yes: "Yes, Confirm", no: "Cancel" }
          : { title: "\u26A0\uFE0F Bitte best\u00E4tigen", yes: "Ja, best\u00E4tigen", no: "Abbrechen" });
      bd.querySelector("#cgV337CfTitle").textContent = L.title;
      bd.querySelector("#cgV337CfMsg").textContent   = String(message || "");
      bd.querySelector("#cgV337CfYes").textContent   = L.yes;
      bd.querySelector("#cgV337CfNo").textContent    = L.no;
      cfResolver = resolve;
      bd.classList.add("is-open");
    });
  };

  /* ================= 2) KUGELSICHERE DATENBANK-BRUECKE (SOFORT SYNCHRON + ONLINE/LOKAL MERGE!) ================= */
  function readArr(k, fallbackKey){
    try {
      var raw = localStorage.getItem(k) || (fallbackKey ? localStorage.getItem(fallbackKey) : "");
      if (raw) {
        var a = JSON.parse(raw);
        if (Array.isArray(a)) return a;
      }
    } catch (_) {}
    return [];
  }
  function writeArr(k, arr){
    try { localStorage.setItem(k, JSON.stringify(arr || [])); } catch (_) {}
  }
  function normTel(p){ return String(p || "").replace(/[^0-9+]/g, "").replace(/^0049/, "+49").replace(/^0/, "+49"); }
  function isStaffUnlocked(){
    try {
      if (window.__cgV242WorkerBridge && window.__cgV242WorkerBridge.isUnlocked && window.__cgV242WorkerBridge.isUnlocked()) return true;
      if (window.__cgV242SupBridge && window.__cgV242SupBridge.isUnlocked && window.__cgV242SupBridge.isUnlocked()) return true;
      if (localStorage.getItem("cg_v208_worker_unlocked") === "1" || sessionStorage.getItem("cg_v208_worker_unlocked") === "1") return true;
      if (sessionStorage.getItem("cg_v242_wrk_idtok") || sessionStorage.getItem("cg_v242_sup_idtok")) return true;
    } catch (_) {}
    return false;
  }

  function upsertCustomerLoc(rec){
    var arr = readArr(LOC_CUST_KEY, OLD_CUST_KEY), now = Date.now();
    var pKey = normTel(rec.phone || "");
    var nKey = String(rec.customer || "").trim().toLowerCase();
    var idx = -1;
    for (var i = 0; i < arr.length; i++) {
      if (rec.id && arr[i].id === rec.id) { idx = i; break; }
      if (pKey && normTel(arr[i].phone || "") === pKey) { idx = i; break; }
      if (!pKey && nKey && String(arr[i].customer || "").trim().toLowerCase() === nKey) { idx = i; break; }
    }
    var item = Object.assign({}, idx >= 0 ? arr[idx] : {}, rec, {
      id: (idx >= 0 && arr[idx].id) ? arr[idx].id : (rec.id || ("cust_loc_" + now + "_" + Math.random().toString(36).slice(2,6))),
      customer: String(rec.customer || (idx >= 0 ? arr[idx].customer : "") || "").trim(),
      phone: String(rec.phone || (idx >= 0 ? arr[idx].phone : "") || "").trim(),
      updatedAt: now,
      createdAt: (idx >= 0 && arr[idx].createdAt) ? arr[idx].createdAt : now
    });
    if (idx >= 0) arr[idx] = item; else arr.unshift(item);
    writeArr(LOC_CUST_KEY, arr);
    return item;
  }

  function upsertApptLoc(rec){
    var arr = readArr(LOC_APPT_KEY, OLD_APPT_KEY), now = Date.now();
    var id = rec.id || ("appt_loc_" + now + "_" + Math.random().toString(36).slice(2,6));
    var idx = arr.findIndex(function(x){ return x && x.id === id; });
    var item = Object.assign({ done: false }, idx >= 0 ? arr[idx] : {}, rec, {
      id: id, updatedAt: now, createdAt: (idx >= 0 && arr[idx].createdAt) ? arr[idx].createdAt : now
    });
    if (idx >= 0) arr[idx] = item; else arr.unshift(item);
    writeArr(LOC_APPT_KEY, arr);
    return item;
  }

  function mergeById(cloudArr, locArr){
    var map = new Map();
    (Array.isArray(locArr) ? locArr : []).forEach(function(it){ if (it && it.id) map.set(it.id, it); });
    (Array.isArray(cloudArr) ? cloudArr : []).forEach(function(it){
      if (!it || !it.id) return;
      var prev = map.get(it.id);
      if (!prev || Number(it.updatedAt || 0) >= Number(prev.updatedAt || 0)) map.set(it.id, it);
    });
    return Array.from(map.values()).sort(function(a, b){ return Number(b.updatedAt || b.createdAt || 0) - Number(a.updatedAt || a.createdAt || 0); });
  }

  function patchStaffDbNow(db){ if (window.__cgV338OwnsDb) return;
    if (!db || db.__v337Patched) return;
    db.__v337Patched = true;

    var origAuth    = db.getAuthStatus.bind(db);
    var origListAll = db.listAll.bind(db);
    var origSaveC   = db.saveCustomer.bind(db);
    var origSaveA   = db.saveAppointment.bind(db);
    var origTog     = db.toggleDone.bind(db);
    var origDel     = db.deleteRecord.bind(db);

    db.getAuthStatus = function(){
      var st = origAuth();
      if (st && st.signedIn) return st;
      if (isStaffUnlocked()) {
        var mail = "Mitarbeiter";
        try { mail = localStorage.getItem("cg_v328_staff_email_hint") || "Mitarbeiter"; } catch (_) {}
        return { configured: true, signedIn: true, mode: "local-sso", email: mail, uid: "staff-sso", remembered: true };
      }
      return st;
    };

    db.listAll = async function(){
      var locC = readArr(LOC_CUST_KEY, OLD_CUST_KEY);
      var locA = readArr(LOC_APPT_KEY, OLD_APPT_KEY);
      var real = origAuth();
      if (real && real.signedIn && real.mode !== "local-sso") {
        try {
          var cloud = await origListAll();
          var cList = mergeById(cloud && cloud.customers, locC);
          var aList = mergeById(cloud && cloud.appointments, locA);
          return { customers: cList, appointments: aList };
        } catch (_) {}
      }
      return { customers: locC, appointments: locA };
    };
    db.listCustomers    = async function(){ return (await db.listAll()).customers; };
    db.listAppointments = async function(){ return (await db.listAll()).appointments; };

    db.saveCustomer = async function(rec){
      var saved = null;
      var real = origAuth();
      if (real && real.signedIn && real.mode !== "local-sso") {
        try { saved = await origSaveC(rec); } catch (_) {}
      }
      var merged = upsertCustomerLoc(Object.assign({}, rec, saved && saved.id ? { id: saved.id } : {}));
      return saved || merged;
    };

    db.saveAppointment = async function(rec){
      var saved = null;
      var real = origAuth();
      if (real && real.signedIn && real.mode !== "local-sso") {
        try { saved = await origSaveA(rec); } catch (_) {}
      }
      var merged = upsertApptLoc(Object.assign({}, rec, saved && saved.id ? { id: saved.id } : {}));
      return saved || merged;
    };

    db.toggleDone = async function(id, done){
      var real = origAuth();
      if (real && real.signedIn && real.mode !== "local-sso") {
        try { await origTog(id, done); } catch (_) {}
      }
      var arr = readArr(LOC_APPT_KEY, OLD_APPT_KEY).map(function(x){
        if (x && x.id === id) { x.done = !!done; x.updatedAt = Date.now(); }
        return x;
      });
      writeArr(LOC_APPT_KEY, arr);
      return true;
    };

    db.deleteRecord = async function(id){
      var real = origAuth();
      if (real && real.signedIn && real.mode !== "local-sso") {
        try { await origDel(id); } catch (_) {}
      }
      writeArr(LOC_CUST_KEY, readArr(LOC_CUST_KEY, OLD_CUST_KEY).filter(function(x){ return x && x.id !== id; }));
      writeArr(LOC_APPT_KEY, readArr(LOC_APPT_KEY, OLD_APPT_KEY).filter(function(x){ return x && x.id !== id; }));
      return true;
    };
    db.deleteAppointment = db.deleteRecord;
  }

  /* SOFORT SYNCHRON PATCHEN, BEVOR V323 AUFRUFT! */
  if (window.CG_STAFF_DB) patchStaffDbNow(window.CG_STAFF_DB);
  if (window.CG_FIREBASE_APPTS) patchStaffDbNow(window.CG_FIREBASE_APPTS);

  /* ================= 3) MOBIL-KOMPAKTES TEPPICH-AUSWAHL-DROPDOWN (BILD 1) ================= */
  var ddState = { cgCsTypePills: false, cgWpTypePills: false };
  function syncMobileCarpetDropdown(pillsId){ if (window.__cgV343OwnsAccordions) return;
    var pills = document.getElementById(pillsId);
    if (!pills || !pills.parentElement) return;
    var btnId = pillsId + "_v337MobDd";
    var btn = document.getElementById(btnId);
    var activePill = pills.querySelector(".cg-cs-tpill.is-active") || pills.querySelector(".cg-cs-tpill");
    if (!activePill) return;

    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = btnId;
      btn.className = "cg-v337-mob-dd-btn";
      pills.parentElement.insertBefore(btn, pills);
      btn.addEventListener("click", function(e){
        e.stopPropagation();
        ddState[pillsId] = !ddState[pillsId];
        syncMobileCarpetDropdown(pillsId);
      });
      pills.addEventListener("click", function(e){
        if (e.target && e.target.closest && e.target.closest(".cg-cs-tpill")) {
          ddState[pillsId] = false;
          setTimeout(function(){ syncMobileCarpetDropdown(pillsId); }, 30);
        }
      });
    }

    var isOpen = !!ddState[pillsId];
    pills.classList.toggle("cg-v337-mob-collapsed", !isOpen);
    var lg = getLang();
    var chooseLbl = lg === "tr" ? "Hal\u0131 T\u00FCr\u00FC" : (lg === "en" ? "Carpet Type" : "Teppichart");
    var activeTxt = (activePill.textContent || "").trim();
        var sig = activeTxt + "|" + chooseLbl + "|" + (isOpen ? "1" : "0");
    if (btn.dataset.v340Sig !== sig) {
      btn.dataset.v340Sig = sig;
      var lSp = btn.querySelector(".dd-left-t"), rSp = btn.querySelector(".dd-right-t"), arw = btn.querySelector(".dd-right-a");
      if (!lSp || !rSp || !arw) {
        btn.innerHTML = '<span class="dd-left">\uD83E\uDDF6 <span class="dd-left-t"></span></span><span class="dd-right"><span class="dd-right-t"></span><span class="dd-right-a"></span></span>';
        lSp = btn.querySelector(".dd-left-t"); rSp = btn.querySelector(".dd-right-t"); arw = btn.querySelector(".dd-right-a");
      }
      lSp.textContent = activeTxt;
      rSp.textContent = chooseLbl;
      arw.textContent = isOpen ? "\u25B4" : "\u25BE";
    }
  }

  /* ================= 4) MINIMIERTES KUNDEN-DOCK POPUP: EXAKT SO BREIT WIE PIN-KARTE + SYMBOLE DARUNTER (BILD 4) ================= */
  function syncMiniDockPopupLayout(){ if (window.__cgV339OwnsDock) return;
    var dock = document.getElementById("cgWpMultiDock");
    if (!dock) return;
    /* Breite der unteren PIN-Karte messen und exakt als CSS-Variable auf dem Dock setzen */
    var triggerCard = dock.querySelector(".cg-md-bar, .cg-md-pill, .cg-md-trig, .cg-md-card") || dock.lastElementChild;
    if (triggerCard && triggerCard.offsetWidth > 140) {
      var wPx = Math.round(triggerCard.offsetWidth) + "px";
      if (dock.style.getPropertyValue("--cg-v337-dock-w") !== wPx) {
        dock.style.setProperty("--cg-v337-dock-w", wPx);
      }
    }
    var pop = dock.querySelector(".cg-md-stack");
    if (pop) {
      pop.classList.add("cg-v337-dock-popup");
      /* Sicherstellen, dass jede Kunden-Zeile ihre Aktions-Symbole (Offen, Pin, X) sauber darunter gruppiert */
      pop.querySelectorAll(".cg-md-row, .cg-md-item").forEach(function(row){
        if (row.dataset.v337Laid === "1") return;
        var btns = Array.from(row.children).filter(function(ch){
          return ch.tagName === "BUTTON" || ch.classList.contains("cg-md-acts") || ch.classList.contains("cg-md-r");
        });
        if (btns.length > 0 && !row.querySelector(".cg-v337-row-acts")) {
          var wrap = document.createElement("div");
          wrap.className = "cg-v337-row-acts";
          btns.forEach(function(b){ wrap.appendChild(b); });
          row.appendChild(wrap);
        }
        row.dataset.v337Laid = "1";
      });
    }
  }

  function runAll(){
    if (window.CG_STAFF_DB) patchStaffDbNow(window.CG_STAFF_DB);
    if (window.CG_FIREBASE_APPTS) patchStaffDbNow(window.CG_FIREBASE_APPTS);
    syncMobileCarpetDropdown("cgCsTypePills");
    syncMobileCarpetDropdown("cgWpTypePills");
    syncMiniDockPopupLayout();
  }

  function boot(){
    runAll();
    var v340T337=0, v340B337=false; var mo = new MutationObserver(function(){ if(v340B337||v340T337) return; v340T337=setTimeout(function(){ v340T337=0; v340B337=true; try{ runAll(); } finally { v340B337=false; } }, 110); });
    mo.observe(document.body, { childList: true, subtree: true });
    setInterval(runAll, 2400);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
;

/* === MODULE: cleango-v323-appt-confirm.js === */
/* Clean&Go Berlin - v328 Sticky-Icon-Footer, Adress-Kundenspeicher & Geraet-Merken-Suite (DE/TR/EN, Light/Dark, Mobil) */
(function(){
  "use strict";
  if (window.__cgV323ApptConfirmActive) return;
  window.__cgV323ApptConfirmActive = true;

  var I18N = {
    de: {
      btnAppt: "\uD83D\uDCC5 Termin",
      btnCustList: "\uD83D\uDC65 Kundenliste",
      btnArchive: "\uD83D\uDDC2\uFE0F Termine",
      addrSaveCustBtn: "\uD83D\uDCBE In Kundenliste speichern",
      addrSaveCustOk: "\u2713 In Kundenliste gespeichert",
      addrNeedData: "Bitte zuerst Name oder Telefonnummer eingeben.",
      modalTitle: "\uD83D\uDCC5 Termin & Kundendatenbank",
      tabForm: "\u270F\uFE0F Termin",
      tabCust: "\uD83D\uDC65 Kundenliste",
      tabSaved: "\uD83D\uDDC2\uFE0F Alle Termine",
      savedCustLbl: "Aktive Kunden im Rechner",
      typeLbl: "Termin-Art",
      types: { pickup: "\uD83D\uDE9A Abholung", delivery: "\uD83D\uDCE6 Lieferung", onsite: "\u2728 Vor-Ort" },
      typeWord: { pickup: "Abholung", delivery: "Lieferung", onsite: "Vor-Ort-Termin" },
      dateLbl: "Datum",
      withDate: "Datum",
      withTime: "Zeit",
      noTimeHint: "Ohne feste Uhrzeit",
      qToday: "Heute", qTomorrow: "Morgen", qDayAfter: "\u00DCberm.",
      slotLbl: "Zeitfenster",
      slotUnit: "Uhr",
      delivSection: "\uD83D\uDCE6 Optionale R\u00FCcklieferung (ca.)",
      delivDateLbl: "Ca.-Lieferdatum",
      delivTimeLbl: "Ca.-Zeitfenster",
      delivPlus2: "+2 T.", delivPlus3: "+3 T.", delivPlus4: "+4 T.",
      delivApproxDefault: "ca. 1\u20133 Werktage nach Abholung",
      delivApproxPrefix: "ca. ",
      custLbl: "Kunde", custNoLbl: "Kd.-Nr.", phoneLbl: "Telefon / WhatsApp", addrLbl: "Adresse",
      scopeLbl: "Teppich-Anzahl / Umfang",
      scopePh: "z. B. 3 Teppiche \u00B7 11,40 m\u00B2",
      withScope: "Anzeigen",
      inclPrice: "Richtpreis",
      inclCleany: "\uD83E\uDD81 Mit Cleany",
      inclPrepPickup: "\uD83D\uDCCB Abhol-Hinweis",
      inclPrepOther: "\uD83D\uDCCB Hinweis",
      autoCopyLbl: "\uD83D\uDCBE Kontroll-PNG automatisch laden",
      autoDbLbl: "\uD83D\uDDC4\uFE0F Beim Senden in Terminarchiv speichern",
      previewLbl: "WhatsApp-Nachricht (anpassbar):",
      waSend: "\uD83D\uDCAC WhatsApp",
      copyBtn: "\uD83D\uDCCB Kopieren",
      copied: "\u2713 Kopiert!",
      pngBtn: "\uD83D\uDDBC\uFE0F Vorschau-PNG",
      dbSaveBtn: "\uD83D\uDDC4\uFE0F Termin speichern",
      dbSavedOk: "\u2705 Termin im Terminarchiv gespeichert",
      custSavedOk: "\u2705 Kunde in Kundenliste gespeichert",
      dbDeletedOk: "\uD83D\uDDD1\uFE0F Eintrag gel\u00F6scht",
      autoCopyDone: "\uD83D\uDCBE Kontroll-PNG geladen: ",
      pngModalTitle: "\uD83D\uDDBC\uFE0F Terminbest\u00E4tigung (PNG)",
      pngCleanyToggle: "Cleany",
      pngPrepToggle: "Abhol-Info",
      pngPrepToggleOther: "Hinweis",
      pngScopeToggle: "Teppiche",
      pngAutoCopyShort: "Kopie laden",
      pngOpenBtn: "\uD83D\uDD0D \u00D6ffnen",
      pngSaveBtn: "\u2B07 PNG",
      pngShareBtn: "\uD83D\uDCE4 Teilen",
      pngSaved: "\u2705 Gespeichert: ",
      pngTapHint: "Bild antippen f\u00FCr Gro\u00DFansicht ohne Download",
      dbLoginTitle: "\uD83D\uDD12 Mitarbeiter-Anmeldung (Kundendatenbank)",
      dbLoginSub: "Gesch\u00FCtzte Datenbank f\u00FCr Kundenliste und gespeicherte Terminbest\u00E4tigungen.",
      dbEmailPh: "Mitarbeiter E-Mail",
      dbPassPh: "Zugangspasswort",
      dbRememberLbl: "Angemeldet bleiben (dieses Ger\u00E4t merken, bis ich mich abmelde)",
      dbLoginBtn: "\uD83D\uDD13 Anmelden",
      dbLogoutBtn: "Abmelden",
      dbRefreshBtn: "\uD83D\uDD04",
      dbSearchCustPh: "Kunde, Telefon oder Adresse suchen...",
      dbSearchApptPh: "Termin, Kunde oder Datum suchen...",
      custSaveActiveBtn: "+ Aktuellen Kunden speichern",
      custAddNewBtn: "+ Neu",
      custSaveNewBtn: "\u2713 Speichern",
      custEmpty: "Noch keine Kunden in der Kundenliste gespeichert.",
      custActAppt: "\uD83D\uDCC5 Termin",
      custActWa: "\uD83D\uDCAC WA",
      dbFilterAll: "Alle", dbFilterOpen: "Offen", dbFilterDone: "Erledigt",
      dbClearDoneBtn: "\uD83E\uDDF9 Erledigte",
      dbEmpty: "Noch keine Terminbest\u00E4tigungen gespeichert.",
      dbActLoad: "\uD83D\uDCCB Laden",
      dbActPng: "\uD83D\uDDBC\uFE0F PNG",
      dbActDone: "\u2705 Fertig",
      dbActReopen: "\u21A9\uFE0F Offen",
      dbActDel: "\uD83D\uDDD1\uFE0F",
      dbConfirmDelAppt: "Diesen Termin endg\u00FCltig aus der Datenbank l\u00F6schen?",
      dbConfirmDelCust: "Diesen Kunden endg\u00FCltig aus der Kundenliste l\u00F6schen?",
      dbConfirmClearDone: "Alle erledigten Termine endg\u00FCltig l\u00F6schen?",
      dbStatusDone: "Erledigt", dbStatusOpen: "Offen",
      dbLoadedToast: "\u2705 Daten in Termin \u00FCbernommen",
      carpetSing: "Teppich", carpetPlur: "Teppiche", posPlur: "Positionen",
      days: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
      greet: function(name){ return name ? ("Hallo " + name + ",") : "Hallo,"; },
      intro: "vielen Dank f\u00FCr Ihr Vertrauen! Hiermit best\u00E4tigen wir Ihren Termin:",
      fDate: "Datum", fSlot: "Zeitfenster", fScope: "Umfang", fDeliv: "Vorauss. R\u00FCcklieferung", fAddr: "Adresse", fPrice: "Richtpreis",
      telPfx: "Tel./WA:",
      waPickupHead: "\uD83D\uDCCB *Kurze Info zur Abholung:*",
      waPickupBullets: [
        "\u2022 Teppich(e) bitte locker einrollen & abholbereit bereithalten.",
        "\u2022 Eventuelle Flecken oder Vorsch\u00E4den bitte kurz vorab nennen (spart Zeit).",
        "\u2022 Jeder Teppich wird zu Ihrer Sicherheit gr\u00FCndlich gepr\u00FCft & fotografiert."
      ],
      noteDelivery: "Wir bringen Ihre frisch gereinigten Teppiche sauber verpackt & p\u00FCnktlich vorbei. Bei R\u00FCckfragen einfach kurz hier schreiben.",
      noteOnsite: "Unser Team kommt p\u00FCnktlich mit Profi-Technik zu Ihnen. Eventuelle Flecken gern kurz vorab nennen.",
      pngInfoHeadPickup: "KURZE INFO ZUR ABHOLUNG",
      pngInfoHeadOther: "KUNDEN-HINWEIS",
      pngPickupInfo: [
        "\u2022 Teppich(e) bitte locker einrollen & abholbereit bereithalten.",
        "\u2022 Flecken & Vorsch\u00E4den bitte kurz nennen \u2013 spart Zeit bei der \u00DCbergabe.",
        "\u2022 Jeder Teppich wird zu Ihrer Sicherheit gr\u00FCndlich gepr\u00FCft & fotografiert."
      ],
      pngDelivInfo: "\u2022 Ihre frisch gereinigten Teppiche kommen sauber verpackt & p\u00FCnktlich zu Ihnen.",
      pngOnsiteInfo: "\u2022 Unser Team kommt p\u00FCnktlich mit Profi-Technik \u2013 Flecken gern kurz vorab nennen.",
      cleanyWa: "\uD83E\uDD81 *Cleany sagt:* \u201EEine richtig gute Entscheidung! Bei Clean&Go Berlin sind Ihre Teppiche & Polster in den besten H\u00E4nden \u2013 wir freuen uns schon auf Sie!\u201C",
      pngHead: "TERMINBEST\u00C4TIGUNG",
      pngSub: "Clean&Go Berlin \u00B7 Zuverl\u00E4ssiger Service",
      pngCleanyKicker: "CLEANYS GRUSS",
      pngCleanyL1: "Eine richtig gute Entscheidung!",
      pngCleanyL2: "Ihre Teppiche sind bei uns in besten H\u00E4nden.",
      foot: "Clean&Go Berlin \u00B7 Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 www.cleanandgo-berlin.de",
      filePfx: "CleanGo_Termin_"
    },
    tr: {
      btnAppt: "\uD83D\uDCC5 Randevu",
      btnCustList: "\uD83D\uDC65 M\u00FC\u015Fteriler",
      btnArchive: "\uD83D\uDDC2\uFE0F Randevular",
      addrSaveCustBtn: "\uD83D\uDCBE M\u00FC\u015Fteri Listesine Kaydet",
      addrSaveCustOk: "\u2713 M\u00FC\u015Fteri listesine kaydedildi",
      addrNeedData: "L\u00FCtfen \u00F6nce ad veya telefon numaras\u0131 girin.",
      modalTitle: "\uD83D\uDCC5 Randevu & M\u00FC\u015Fteri Listesi",
      tabForm: "\u270F\uFE0F Randevu",
      tabCust: "\uD83D\uDC65 M\u00FC\u015Fteri Listesi",
      tabSaved: "\uD83D\uDDC2\uFE0F T\u00FCm Randevular",
      savedCustLbl: "Hesaplay\u0131c\u0131daki Aktif M\u00FC\u015Fteriler",
      typeLbl: "Randevu T\u00FCr\u00FC",
      types: { pickup: "\uD83D\uDE9A Al\u0131m", delivery: "\uD83D\uDCE6 Teslimat", onsite: "\u2728 Yerinde" },
      typeWord: { pickup: "Al\u0131m", delivery: "Teslimat", onsite: "Yerinde Hizmet" },
      dateLbl: "Tarih",
      withDate: "Tarih",
      withTime: "Saat",
      noTimeHint: "Sabit saat olmadan",
      qToday: "Bug\u00FCn", qTomorrow: "Yar\u0131n", qDayAfter: "\u00D6b\u00FCr G.",
      slotLbl: "Saat Aral\u0131\u011F\u0131",
      slotUnit: "",
      delivSection: "\uD83D\uDCE6 Opsiyonel Tahmini Teslimat",
      delivDateLbl: "Tahmini Tarih",
      delivTimeLbl: "Tahmini Saat",
      delivPlus2: "+2 G.", delivPlus3: "+3 G.", delivPlus4: "+4 G.",
      delivApproxDefault: "al\u0131mdan sonra yakl. 1\u20133 i\u015F g\u00FCn\u00FC",
      delivApproxPrefix: "yakl. ",
      custLbl: "M\u00FC\u015Fteri", custNoLbl: "M\u00FC\u015Ft. No", phoneLbl: "Telefon / WhatsApp", addrLbl: "Adres",
      scopeLbl: "Hal\u0131 Adedi / Kapsam",
      scopePh: "\u00F6rn. 3 Hal\u0131 \u00B7 11,40 m\u00B2",
      withScope: "G\u00F6ster",
      inclPrice: "Tutar",
      inclCleany: "\uD83E\uDD81 Cleany",
      inclPrepPickup: "\uD83D\uDCCB Al\u0131m Bilgisi",
      inclPrepOther: "\uD83D\uDCCB Not",
      autoCopyLbl: "\uD83D\uDCBE Kontrol PNG otomatik indir",
      autoDbLbl: "\uD83D\uDDC4\uFE0F G\u00F6nderirken ar\u015Five de kaydet",
      previewLbl: "WhatsApp Mesaj\u0131 (d\u00FCzenlenebilir):",
      waSend: "\uD83D\uDCAC WhatsApp",
      copyBtn: "\uD83D\uDCCB Kopyala",
      copied: "\u2713 Kopyaland\u0131!",
      pngBtn: "\uD83D\uDDBC\uFE0F PNG \u00D6nizle",
      dbSaveBtn: "\uD83D\uDDC4\uFE0F Kaydet",
      dbSavedOk: "\u2705 Randevu ar\u015Five kaydedildi",
      custSavedOk: "\u2705 M\u00FC\u015Fteri listeye kaydedildi",
      dbDeletedOk: "\uD83D\uDDD1\uFE0F Kay\u0131t silindi",
      autoCopyDone: "\uD83D\uDCBE Kontrol PNG indirildi: ",
      pngModalTitle: "\uD83D\uDDBC\uFE0F Randevu Onay\u0131 (PNG)",
      pngCleanyToggle: "Cleany",
      pngPrepToggle: "Al\u0131m bilgisi",
      pngPrepToggleOther: "Not",
      pngScopeToggle: "Hal\u0131lar",
      pngAutoCopyShort: "Kopya indir",
      pngOpenBtn: "\uD83D\uDD0D A\u00E7",
      pngSaveBtn: "\u2B07 PNG",
      pngShareBtn: "\uD83D\uDCE4 Payla\u015F",
      pngSaved: "\u2705 Kaydedildi: ",
      pngTapHint: "\u0130ndirmeden b\u00FCy\u00FCtmek i\u00E7in g\u00F6rsele dokunun",
      dbLoginTitle: "\uD83D\uDD12 Personel Giri\u015Fi (M\u00FC\u015Fteri Veritaban\u0131)",
      dbLoginSub: "M\u00FC\u015Fteri listesi ve kay\u0131tl\u0131 randevu onaylar\u0131 i\u00E7in korumal\u0131 veritaban\u0131.",
      dbEmailPh: "Personel E-Posta",
      dbPassPh: "Giri\u015F \u015Eifresi",
      dbRememberLbl: "Oturumu a\u00E7\u0131k tut (bu cihaz\u0131 hat\u0131rla, ben \u00E7\u0131k\u0131\u015F yapana kadar)",
      dbLoginBtn: "\uD83D\uDD13 Giri\u015F Yap",
      dbLogoutBtn: "\u00C7\u0131k\u0131\u015F",
      dbRefreshBtn: "\uD83D\uDD04",
      dbSearchCustPh: "M\u00FC\u015Fteri, telefon veya adres ara...",
      dbSearchApptPh: "Randevu, m\u00FC\u015Fteri veya tarih ara...",
      custSaveActiveBtn: "+ Mevcut M\u00FC\u015Fteriyi Kaydet",
      custAddNewBtn: "+ Yeni",
      custSaveNewBtn: "\u2713 Kaydet",
      custEmpty: "M\u00FC\u015Fteri listesinde hen\u00FCz kay\u0131t yok.",
      custActAppt: "\uD83D\uDCC5 Randevu",
      custActWa: "\uD83D\uDCAC WA",
      dbFilterAll: "T\u00FCm\u00FC", dbFilterOpen: "A\u00E7\u0131k", dbFilterDone: "Bitti",
      dbClearDoneBtn: "\uD83E\uDDF9 Bitenleri Sil",
      dbEmpty: "Hen\u00FCz kay\u0131tl\u0131 randevu onay\u0131 yok.",
      dbActLoad: "\uD83D\uDCCB Y\u00FCkle",
      dbActPng: "\uD83D\uDDBC\uFE0F PNG",
      dbActDone: "\u2705 Bitti",
      dbActReopen: "\u21A9\uFE0F A\u00E7\u0131k",
      dbActDel: "\uD83D\uDDD1\uFE0F",
      dbConfirmDelAppt: "Bu randevu veritaban\u0131ndan kal\u0131c\u0131 olarak silinsin mi?",
      dbConfirmDelCust: "Bu m\u00FC\u015Fteri listeden kal\u0131c\u0131 olarak silinsin mi?",
      dbConfirmClearDone: "Tamamlanan t\u00FCm randevular silinsin mi?",
      dbStatusDone: "Bitti", dbStatusOpen: "A\u00E7\u0131k",
      dbLoadedToast: "\u2705 Bilgiler randevuya y\u00FCklendi",
      carpetSing: "Hal\u0131", carpetPlur: "Hal\u0131", posPlur: "Kalem",
      days: ["Pazar", "Pazartesi", "Sal\u0131", "\u00C7ar\u015Famba", "Per\u015Fembe", "Cuma", "Cumartesi"],
      greet: function(name){ return name ? ("Merhaba " + name + ",") : "Merhaba,"; },
      intro: "g\u00FCveniniz i\u00E7in te\u015Fekk\u00FCr ederiz! Randevunuzu memnuniyetle onayl\u0131yoruz:",
      fDate: "Tarih", fSlot: "Saat", fScope: "Kapsam", fDeliv: "Tahmini Teslimat", fAddr: "Adres", fPrice: "Tahmini Tutar",
      telPfx: "Tel./WA:",
      waPickupHead: "\uD83D\uDCCB *Al\u0131m \u0130\u00E7in K\u0131sa Bilgi:*",
      waPickupBullets: [
        "\u2022 Hal\u0131(lar\u0131) l\u00FCtfen gev\u015Fek\u00E7e rulo yap\u0131p al\u0131ma haz\u0131r bulundurun.",
        "\u2022 Leke veya hasarlar\u0131 zaman kazanmak i\u00E7in \u00F6nceden k\u0131saca belirtin.",
        "\u2022 Her hal\u0131 g\u00FCvenli\u011Finiz i\u00E7in titizlikle kontrol edilir ve foto\u011Fraflan\u0131r."
      ],
      noteDelivery: "Tertemiz y\u0131kanan hal\u0131lar\u0131n\u0131z\u0131 \u00F6zenle paketleyip zaman\u0131nda teslim ediyoruz. Sorunuz olursa buradan yazabilirsiniz.",
      noteOnsite: "Ekibimiz profesyonel ekipmanla zaman\u0131nda adresinizde olacakt\u0131r. Lekeleri \u00F6nceden belirtmeniz zaman kazand\u0131r\u0131r.",
      pngInfoHeadPickup: "ALIM \u0130\u00C7\u0130N KISA B\u0130LG\u0130",
      pngInfoHeadOther: "M\u00DC\u015ETER\u0130 B\u0130LG\u0130S\u0130",
      pngPickupInfo: [
        "\u2022 Hal\u0131(lar\u0131) l\u00FCtfen gev\u015Fek\u00E7e rulo yap\u0131p al\u0131ma haz\u0131r bulundurun.",
        "\u2022 Leke & hasarlar\u0131 k\u0131saca belirtin \u2013 teslimatta zaman kazand\u0131r\u0131r.",
        "\u2022 Her hal\u0131 g\u00FCvenli\u011Finiz i\u00E7in titizlikle kontrol edilir & foto\u011Fraflan\u0131r."
      ],
      pngDelivInfo: "\u2022 Tertemiz y\u0131kanan hal\u0131lar\u0131n\u0131z \u00F6zenle paketlenip zaman\u0131nda teslim edilir.",
      pngOnsiteInfo: "\u2022 Ekibimiz zaman\u0131nda adresinizde \u2013 lekeleri \u00F6nceden belirtmeniz zaman kazand\u0131r\u0131r.",
      cleanyWa: "\uD83E\uDD81 *Cleany\u2019den Mesaj:* \u201EGer\u00E7ekten \u00E7ok do\u011Fru bir karar verdiniz! Clean&Go Berlin ile hal\u0131lar\u0131n\u0131z ve koltuklar\u0131n\u0131z emin ellerde \u2013 sizi memnun etmek i\u00E7in sab\u0131rs\u0131zlan\u0131yoruz!\u201C",
      pngHead: "RANDEVU ONAYI",
      pngSub: "Clean&Go Berlin \u00B7 G\u00FCvenilir Hizmet",
      pngCleanyKicker: "CLEANY\u2019DEN MESAJ",
      pngCleanyL1: "\u00C7ok do\u011Fru bir karar verdiniz!",
      pngCleanyL2: "Hal\u0131lar\u0131n\u0131z bizimle emin ellerde.",
      foot: "Clean&Go Berlin \u00B7 Sahibi Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 www.cleanandgo-berlin.de",
      filePfx: "CleanGo_Randevu_"
    },
    en: {
      btnAppt: "\uD83D\uDCC5 Appt.",
      btnCustList: "\uD83D\uDC65 Customers",
      btnArchive: "\uD83D\uDDC2\uFE0F All Appts",
      addrSaveCustBtn: "\uD83D\uDCBE Save to Customer List",
      addrSaveCustOk: "\u2713 Saved to Customer List",
      addrNeedData: "Please enter a name or phone number first.",
      modalTitle: "\uD83D\uDCC5 Appointments & Customer List",
      tabForm: "\u270F\uFE0F Create",
      tabCust: "\uD83D\uDC65 Customer List",
      tabSaved: "\uD83D\uDDC2\uFE0F All Appts",
      savedCustLbl: "Active Calculator Customers",
      typeLbl: "Type",
      types: { pickup: "\uD83D\uDE9A Pickup", delivery: "\uD83D\uDCE6 Delivery", onsite: "\u2728 On-Site" },
      typeWord: { pickup: "Pickup", delivery: "Delivery", onsite: "On-Site Service" },
      dateLbl: "Date",
      withDate: "Date",
      withTime: "Time",
      noTimeHint: "No fixed time",
      qToday: "Today", qTomorrow: "Tomorr.", qDayAfter: "+2 Days",
      slotLbl: "Time Window",
      slotUnit: "",
      delivSection: "\uD83D\uDCE6 Optional Return Delivery (est.)",
      delivDateLbl: "Est. Date",
      delivTimeLbl: "Est. Window",
      delivPlus2: "+2d", delivPlus3: "+3d", delivPlus4: "+4d",
      delivApproxDefault: "approx. 1\u20133 business days after pickup",
      delivApproxPrefix: "approx. ",
      custLbl: "Customer", custNoLbl: "Cust. No.", phoneLbl: "Phone / WhatsApp", addrLbl: "Address",
      scopeLbl: "Carpet Count / Scope",
      scopePh: "e.g. 3 Carpets \u00B7 11.40 m\u00B2",
      withScope: "Show",
      inclPrice: "Price",
      inclCleany: "\uD83E\uDD81 Cleany",
      inclPrepPickup: "\uD83D\uDCCB Pickup Info",
      inclPrepOther: "\uD83D\uDCCB Note",
      autoCopyLbl: "\uD83D\uDCBE Auto-download control PNG copy",
      autoDbLbl: "\uD83D\uDDC4\uFE0F Also archive on send",
      previewLbl: "WhatsApp Message (editable):",
      waSend: "\uD83D\uDCAC WhatsApp",
      copyBtn: "\uD83D\uDCCB Copy",
      copied: "\u2713 Copied!",
      pngBtn: "\uD83D\uDDBC\uFE0F Preview PNG",
      dbSaveBtn: "\uD83D\uDDC4\uFE0F Save Appt.",
      dbSavedOk: "\u2705 Appointment saved to archive",
      custSavedOk: "\u2705 Customer saved to Customer List",
      dbDeletedOk: "\uD83D\uDDD1\uFE0F Record deleted",
      autoCopyDone: "\uD83D\uDCBE Control PNG downloaded: ",
      pngModalTitle: "\uD83D\uDDBC\uFE0F Appointment Card (PNG)",
      pngCleanyToggle: "Cleany",
      pngPrepToggle: "Pickup info",
      pngPrepToggleOther: "Note",
      pngScopeToggle: "Carpets",
      pngAutoCopyShort: "Auto copy",
      pngOpenBtn: "\uD83D\uDD0D Open",
      pngSaveBtn: "\u2B07 PNG",
      pngShareBtn: "\uD83D\uDCE4 Share",
      pngSaved: "\u2705 Saved: ",
      pngTapHint: "Tap image for full screen without downloading",
      dbLoginTitle: "\uD83D\uDD12 Staff Sign-In (Customer Database)",
      dbLoginSub: "Protected database for Customer List and saved appointment confirmations.",
      dbEmailPh: "Staff Email",
      dbPassPh: "Access Password",
      dbRememberLbl: "Keep me signed in (remember this device until I sign out)",
      dbLoginBtn: "\uD83D\uDD13 Sign In",
      dbLogoutBtn: "Sign Out",
      dbRefreshBtn: "\uD83D\uDD04",
      dbSearchCustPh: "Search customer, phone or address...",
      dbSearchApptPh: "Search appointment, customer or date...",
      custSaveActiveBtn: "+ Save Current Customer",
      custAddNewBtn: "+ New",
      custSaveNewBtn: "\u2713 Save",
      custEmpty: "No customers saved in the Customer List yet.",
      custActAppt: "\uD83D\uDCC5 Appt.",
      custActWa: "\uD83D\uDCAC WA",
      dbFilterAll: "All", dbFilterOpen: "Open", dbFilterDone: "Done",
      dbClearDoneBtn: "\uD83E\uDDF9 Clear Done",
      dbEmpty: "No saved appointments yet.",
      dbActLoad: "\uD83D\uDCCB Load",
      dbActPng: "\uD83D\uDDBC\uFE0F PNG",
      dbActDone: "\u2705 Done",
      dbActReopen: "\u21A9\uFE0F Open",
      dbActDel: "\uD83D\uDDD1\uFE0F",
      dbConfirmDelAppt: "Permanently delete this appointment from the database?",
      dbConfirmDelCust: "Permanently delete this customer from the Customer List?",
      dbConfirmClearDone: "Permanently delete all completed appointments?",
      dbStatusDone: "Done", dbStatusOpen: "Open",
      dbLoadedToast: "\u2705 Loaded into appointment form",
      carpetSing: "Carpet", carpetPlur: "Carpets", posPlur: "Items",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      greet: function(name){ return name ? ("Hello " + name + ",") : "Hello,"; },
      intro: "thank you for your trust! We are happy to confirm your appointment:",
      fDate: "Date", fSlot: "Time Window", fScope: "Scope", fDeliv: "Est. Return Delivery", fAddr: "Address", fPrice: "Est. Price",
      telPfx: "Tel./WA:",
      waPickupHead: "\uD83D\uDCCB *Quick Pickup Info:*",
      waPickupBullets: [
        "\u2022 Please roll rug(s) loosely & keep ready for pickup.",
        "\u2022 Briefly mention any stains or prior damage upfront to save time.",
        "\u2022 Every rug is carefully inspected & photographed for your safety."
      ],
      noteDelivery: "We will deliver your freshly cleaned rugs neatly wrapped & right on time. Just reply here if anything changes.",
      noteOnsite: "Our team will arrive on time with pro equipment. Feel free to mention any stains upfront to save time.",
      pngInfoHeadPickup: "QUICK PICKUP INFO",
      pngInfoHeadOther: "CUSTOMER NOTE",
      pngPickupInfo: [
        "\u2022 Please roll rug(s) loosely & keep them ready for pickup.",
        "\u2022 Mention any stains or prior damage upfront \u2013 saves time at handover.",
        "\u2022 Every rug is carefully inspected & photographed for your safety."
      ],
      pngDelivInfo: "\u2022 Your freshly cleaned rugs arrive neatly wrapped & right on time.",
      pngOnsiteInfo: "\u2022 Our team arrives on time with pro gear \u2013 mention stains upfront to save time.",
      cleanyWa: "\uD83E\uDD81 *Cleany says:* \u201CYou made a great choice! With Clean&Go Berlin your carpets & upholstery are in the very best hands \u2013 we look forward to seeing you!\u201D",
      pngHead: "APPOINTMENT CONFIRMED",
      pngSub: "Clean&Go Berlin \u00B7 Reliable Care",
      pngCleanyKicker: "CLEANY\u2019S NOTE",
      pngCleanyL1: "You made a great choice!",
      pngCleanyL2: "Your carpets are in the very best hands.",
      foot: "Clean&Go Berlin \u00B7 Owner Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 www.cleanandgo-berlin.de",
      filePfx: "CleanGo_Appointment_"
    }
  };

  var TIME_SLOTS = [
    "07:00 \u2013 12:00",
    "08:00 \u2013 12:00",
    "09:00 \u2013 11:00",
    "11:00 \u2013 13:00",
    "13:00 \u2013 15:00",
    "15:00 \u2013 18:00",
    "10:00 \u2013 14:00"
  ];

  var st = {
    activeTab: "form",
    lang: "de",
    selectedSessId: "",
    editingDbId: "",
    apptType: "pickup",
    includeDate: true,
    dateIso: "",
    includeTime: true,
    slot: "08:00 \u2013 12:00",
    includeDelivery: false,
    delivWithDate: true,
    delivDateIso: "",
    delivWithTime: false,
    delivSlot: "08:00 \u2013 12:00",
    customer: "",
    customerNo: "",
    phone: "",
    address: "",
    scopeText: "",
    includeScope: true,
    priceStr: "",
    includePrice: true,
    includePrepInfo: true,
    includeCleany: true,
    includeCustNo: false,
    custStatusFilter: "all",
    autoDownloadCopy: true,
    autoSaveDb: false,
    rememberDevice: true,
    pendingSaveCustomerAfterLogin: false,
    dbFilter: "all",
    searchCust: "",
    searchAppt: "",
    showNewCustForm: false,
    dbAppointments: [],
    dbCustomers: [],
    dbLoading: false,
    dbError: ""
  };

  var lastApptPngUrl  = "";
  var lastApptPngBlob = null;
  var lastApptPngName = "CleanGo_Termin.png";
  var dockExpandTimer = 0;

  function getBridge(){ return window.__cgV323WpBridge || null; }
  function getDb(){ return window.CG_STAFF_DB || window.CG_FIREBASE_APPTS || null; }

  function detectLang(){
    var b = getBridge();
    var l = (b && typeof b.getLang === "function") ? b.getLang() : (document.documentElement.getAttribute("lang") || "de");
    l = String(l || "de").toLowerCase().slice(0, 2);
    return I18N[l] ? l : "de";
  }

  function isoOffset(days, baseIso){
    var d = new Date();
    if (baseIso && /^\d{4}-\d{2}-\d{2}$/.test(baseIso)) {
      var p = baseIso.split("-");
      d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
    }
    d.setDate(d.getDate() + (days || 0));
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function formatDateHuman(iso, lg){
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "";
    var p = iso.split("-");
    var d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
    var tr = I18N[lg] || I18N.de;
    return (tr.days[d.getDay()] || "") + ", " + p[2] + "." + p[1] + "." + p[0];
  }

  function escHtml(s){
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function fmtArea(n, lg){
    var s = Number(n || 0).toFixed(2);
    return (lg === "en" ? s : s.replace(".", ",")) + " m\u00B2";
  }

  function buildScopeFromSession(sess, sum, lg){
    if (!sum) return "";
    var tr = I18N[lg] || I18N.de;
    var items = (sess && Array.isArray(sess.items)) ? sess.items : [];
    var carpetQty = 0, otherQty = 0;
    items.forEach(function(it){
      if (!it || !it.svcId || it.svcId === "teppich") carpetQty += Math.max(1, parseInt(it.qty, 10) || 1);
      else otherQty += 1;
    });
    if (!items.length && sum.totCount > 0) {
      if (sum.hasCarpet) carpetQty = sum.totCount;
      else otherQty = sum.totCount;
    }
    var parts = [];
    if (carpetQty > 0) {
      parts.push(carpetQty + " " + (carpetQty === 1 ? tr.carpetSing : tr.carpetPlur) + (sum.totArea > 0 ? (" \u00B7 " + fmtArea(sum.totArea, lg)) : ""));
    }
    if (otherQty > 0) parts.push(otherQty + " " + tr.posPlur);
    return parts.join(" + ");
  }

  function analyzePhoneSafe(raw){
    var b = getBridge();
    if (b && typeof b.analyzePhone === "function") {
      try {
        var r = b.analyzePhone(raw);
        if (r && (r.formatted || r.carrier)) return r;
      } catch (_) {}
    }
    var cleaned = String(raw || "").replace(/[^\d+]/g, "");
    if (!cleaned) return { formatted: "", carrier: null };
    var nat = cleaned.replace(/^\+49/, "0").replace(/^0049/, "0");
    var carrier = null;
    if (/^0(151|160|170|171|175)/.test(nat)) carrier = { label: "Telekom", bg: "#e20074", fg: "#ffffff" };
    else if (/^0(152|162|172|173|174)/.test(nat)) carrier = { label: "Vodafone", bg: "#e60000", fg: "#ffffff" };
    else if (/^0(157|159|163|176|177|178|179)/.test(nat)) carrier = { label: "O\u2082", bg: "#0019a5", fg: "#ffffff" };
    else if (/^0155/.test(nat)) carrier = { label: "1&1", bg: "#003d8f", fg: "#ffffff" };
    else if (/^030/.test(nat)) carrier = { label: "Berlin", bg: "#0f766e", fg: "#ffffff" };
    else if (/^0[2-9]/.test(nat)) carrier = { label: "Festnetz", bg: "#475569", fg: "#ffffff" };
    return { formatted: String(raw || "").trim(), carrier: carrier };
  }

  function normalizeWaPhone(raw){
    var s = String(raw || "").replace(/[^\d+]/g, "");
    if (!s) return "";
    if (s.indexOf("+") === 0) s = s.slice(1);
    else if (s.indexOf("00") === 0) s = s.slice(2);
    else if (s.indexOf("0") === 0) s = "49" + s.slice(1);
    return (s.length >= 8) ? s : "";
  }

  function buildDeliveryDisplay(tr, src){
    var o = src || st;
    if (!o.includeDelivery) return "";
    var parts = [];
    if (o.delivWithDate && o.delivDateIso) {
      parts.push(tr.delivApproxPrefix + (formatDateHuman(o.delivDateIso, o.lang || st.lang) || o.delivDateIso));
    }
    if (o.delivWithTime && String(o.delivSlot || "").trim()) {
      parts.push(String(o.delivSlot).trim() + (tr.slotUnit && !/uhr/i.test(o.delivSlot) ? (" " + tr.slotUnit) : ""));
    }
    return parts.length ? parts.join(" \u00B7 ") : tr.delivApproxDefault;
  }

  function buildMessage(){
    var tr = I18N[st.lang] || I18N.de;
    var dateHuman = (st.includeDate && st.dateIso) ? (formatDateHuman(st.dateIso, st.lang) || st.dateIso) : "";
    var slotDisp  = (st.includeTime && st.slot.trim()) ? (st.slot.trim() + (tr.slotUnit && !/uhr/i.test(st.slot) ? (" " + tr.slotUnit) : "")) : "";
    var delivDisp = buildDeliveryDisplay(tr);
    var typeLabel = tr.typeWord[st.apptType] || tr.typeWord.pickup;
    var ph        = analyzePhoneSafe(st.phone);

    var lines = [
      "\uD83E\uDD81 *CLEAN&GO BERLIN*",
      "_" + tr.pngHead + " \u00B7 " + typeLabel + "_",
      "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501",
      tr.greet(st.customer.trim()),
      tr.intro,
      ""
    ];
    if (st.includeCustNo && String(st.customerNo || "").trim()) lines.push("\uD83C\uDD94 *" + (tr.custNoLbl || "Kunden-Nr.") + ":* " + String(st.customerNo).trim());
    if (ph.formatted) lines.push("\uD83D\uDCDE *" + tr.telPfx + "* " + ph.formatted + (ph.carrier ? (" _[" + ph.carrier.label + "]_") : ""));
    if (dateHuman) lines.push("\uD83D\uDCC5 *" + tr.fDate + ":* " + dateHuman);
    if (slotDisp)  lines.push("\uD83D\uDD52 *" + tr.fSlot + ":* " + slotDisp);
    if (st.includeScope && st.scopeText.trim()) lines.push("\uD83E\uDDF6 *" + tr.fScope + ":* " + st.scopeText.trim());
    if (delivDisp) lines.push("\uD83D\uDCE6 *" + tr.fDeliv + ":* " + delivDisp);
    if (st.address.trim()) lines.push("\uD83D\uDCCD *" + tr.fAddr + ":* " + st.address.trim());
    if (st.includePrice && st.priceStr) lines.push("\uD83D\uDCB6 *" + tr.fPrice + ":* *" + st.priceStr + "*");

    if (st.includePrepInfo) {
      lines.push("");
      if (st.apptType === "pickup") {
        lines.push(tr.waPickupHead);
        tr.waPickupBullets.forEach(function(b){ lines.push(b); });
      } else if (st.apptType === "delivery") {
        lines.push("\uD83D\uDCA1 _" + tr.noteDelivery + "_");
      } else {
        lines.push("\uD83D\uDCA1 _" + tr.noteOnsite + "_");
      }
    }

    if (st.includeCleany) {
      lines.push("");
      lines.push(tr.cleanyWa);
    }
    lines.push("\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501");
    lines.push("\uD83D\uDE9A _" + tr.foot + "_");
    return lines.join("\n");
  }

  function toast(msg){
    if (typeof window.showToast === "function") { try { window.showToast(msg); return; } catch (_) {} }
    var old = document.getElementById("cgV323Toast"); if (old) old.remove();
    var el = document.createElement("div");
    el.id = "cgV323Toast";
    el.textContent = msg;
    el.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:2147483647;padding:7px 14px;border-radius:999px;background:#0f172a;color:#f8fafc;border:1.5px solid rgba(232,196,116,0.65);box-shadow:0 10px 24px rgba(0,0,0,0.45);font-size:12px;font-weight:800;max-width:92vw;text-align:center;";
    document.body.appendChild(el);
    setTimeout(function(){ if (el && el.parentNode) el.remove(); }, 2500);
  }

  function triggerDataUrlDownload(dataUrl, filename){
    if (!dataUrl) return;
    var a = document.createElement("a");
    a.href = dataUrl;
    a.download = filename || "CleanGo_Termin_Kopie.png";
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(function(){ if (a.parentNode) a.remove(); }, 400);
  }

  async function autoDownloadControlCopyIfEnabled(preRendered){
    if (!st.autoDownloadCopy) return;
    try {
      var res = (preRendered && preRendered.dataUrl) ? preRendered : (await renderApptPngCard());
      if (!res || !res.dataUrl) return;
      var copyName = String(res.name || "CleanGo_Termin.png").replace(/\.png$/i, "") + "_Kopie.png";
      triggerDataUrlDownload(res.dataUrl, copyName);
      toast((I18N[st.lang] || I18N.de).autoCopyDone + copyName);
    } catch (_) {}
  }

  async function autoSyncCustomerToDb(explicitRec){
    var db = getDb();
    if (!db || !db.getAuthStatus().signedIn) return false;
    var src = explicitRec || {
      customer: st.customer,
      customerNo: st.customerNo,
      phone: st.phone,
      address: st.address,
      lang: st.lang,
      lastPrice: st.priceStr,
      lastScope: st.scopeText
    };
    if (!String(src.customer || "").trim() && !String(src.phone || "").trim()) return false;
    try { var resC = await db.saveCustomer(src); return !!resC; } catch (eC) { st.dbError = String((eC && eC.message) || eC); return false; }
  }

  async function autoSaveAfterSend(){
    var db = getDb();
    if (!db || !db.getAuthStatus().signedIn) return;
    try {
      await autoSyncCustomerToDb();
      if (st.autoSaveDb) {
        var saved = await db.saveAppointment(currentSnapshotForDb());
        if (saved && saved.id) st.editingDbId = saved.id;
      }
      await refreshDbLists(true);
    } catch (_) {}
  }

  function currentSnapshotForDb(){
    return {
      id: st.editingDbId || "",
      apptType: st.apptType,
      lang: st.lang,
      includeDate: st.includeDate,
      dateIso: st.dateIso,
      includeTime: st.includeTime,
      slot: st.slot,
      includeDelivery: st.includeDelivery,
      delivWithDate: st.delivWithDate,
      delivDateIso: st.delivDateIso,
      delivWithTime: st.delivWithTime,
      delivSlot: st.delivSlot,
      customer: st.customer,
      customerNo: st.customerNo,
      phone: st.phone,
      address: st.address,
      scopeText: st.scopeText,
      includeScope: st.includeScope,
      priceStr: st.priceStr,
      includePrice: st.includePrice,
      includePrepInfo: st.includePrepInfo,
      includeCleany: st.includeCleany,
      includeCustNo: !!st.includeCustNo,
      done: false
    };
  }

  function loadAppointmentIntoEditor(rec){
    if (!rec) return;
    st.editingDbId     = rec.id || "";
    st.apptType        = rec.apptType || "pickup";
    st.lang            = I18N[rec.lang] ? rec.lang : "de";
    st.includeDate     = rec.includeDate !== false;
    st.dateIso         = rec.dateIso || isoOffset(1);
    st.includeTime     = rec.includeTime !== false;
    st.slot            = rec.slot || "08:00 \u2013 12:00";
    st.includeDelivery = !!rec.includeDelivery;
    st.delivWithDate   = rec.delivWithDate !== false;
    st.delivDateIso    = rec.delivDateIso || "";
    st.delivWithTime   = !!rec.delivWithTime;
    st.delivSlot       = rec.delivSlot || "08:00 \u2013 12:00";
    st.customer        = rec.customer || "";
    st.customerNo      = rec.customerNo || "";
    st.phone           = rec.phone || "";
    st.address         = rec.address || "";
    st.scopeText       = rec.scopeText || "";
    st.includeScope    = rec.includeScope !== false;
    st.priceStr        = rec.priceStr || "";
    st.includePrice    = rec.includePrice !== false;
    st.includePrepInfo = rec.includePrepInfo !== false;
    st.includeCleany   = rec.includeCleany !== false;
    st.includeCustNo   = !!rec.includeCustNo;
    st.activeTab       = "form";
  }

  function loadCustomerIntoEditor(cust){
    if (!cust) return;
    st.editingDbId = "";
    st.lang        = I18N[cust.lang] ? cust.lang : st.lang;
    st.customer    = cust.customer || "";
    st.customerNo  = cust.customerNo || "";
    st.phone       = cust.phone || "";
    st.address     = cust.address || "";
    if (cust.lastScope) st.scopeText = cust.lastScope;
    if (cust.lastPrice) st.priceStr  = cust.lastPrice;
    st.activeTab   = "form";
  }

  /* ================= VOLLBILD DIRECT-OPEN VIEWER (OHNE DOWNLOAD) ================= */
  window.__cgOpenPngDirectView = function(dataUrl, title){
    if (!dataUrl) return;
    injectStyles();
    var lb = document.getElementById("cgV324DirectPngViewer");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "cgV324DirectPngViewer";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.innerHTML =
        "<div class=\"cg-v324-dv-bar\">" +
          "<strong id=\"cgV324DvTitle\"></strong>" +
          "<button type=\"button\" class=\"cg-v323-x\" id=\"cgV324DvClose\" aria-label=\"Close\">\u2715</button>" +
        "</div>" +
        "<div class=\"cg-v324-dv-stage\"><img id=\"cgV324DvImg\" alt=\"PNG\"></div>";
      document.body.appendChild(lb);
      var closeDv = function(){ lb.classList.remove("is-open"); };
      lb.addEventListener("click", function(e){ if (e.target === lb || e.target.classList.contains("cg-v324-dv-stage")) closeDv(); });
      lb.querySelector("#cgV324DvClose").addEventListener("click", closeDv);
      document.addEventListener("keydown", function(e){ if (e.key === "Escape" && lb.classList.contains("is-open")) { e.stopPropagation(); closeDv(); } });
    }
    lb.querySelector("#cgV324DvTitle").textContent = title || "Clean&Go Berlin \u00B7 PNG";
    lb.querySelector("#cgV324DvImg").src = dataUrl;
    lb.classList.add("is-open");
  };

  function injectStyles(){
    if (document.getElementById("cgV323ApptCss")) return;
    var s = document.createElement("style");
    s.id = "cgV323ApptCss";
    s.textContent = [
      /* 1) FESTSTEHENDE, EINZEILIGE SYMBOL-FOOTER-LEISTE IM MULTI-ANGEBOTS-RECHNER */
      ".cg-v328-icon-dock{position:sticky!important;bottom:0!important;z-index:45!important;display:flex!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:flex-start!important;gap:6px!important;width:100%!important;box-sizing:border-box!important;overflow-x:auto!important;overflow-y:hidden!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:none!important;padding:7px 8px!important;margin:8px 0 0!important;border-radius:14px!important;background:rgba(255,255,255,0.95)!important;backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;border:1.2px solid rgba(203,213,225,0.9)!important;box-shadow:0 -6px 20px rgba(15,23,42,0.13)!important}",
      ".cg-v328-icon-dock::-webkit-scrollbar{display:none!important;height:0!important}",
      "html[data-theme='dark'] .cg-v328-icon-dock{background:rgba(15,23,42,0.95)!important;border-color:rgba(71,85,105,0.85)!important;box-shadow:0 -8px 24px rgba(0,0,0,0.45)!important}",
      ".cg-v328-icon-dock > button{flex:0 0 auto!important;width:auto!important;min-width:38px!important;height:34px!important;padding:0 10px!important;margin:0!important;border-radius:10px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:0!important;font-size:12px!important;font-weight:800!important;line-height:1!important;white-space:nowrap!important;transition:padding .18s ease,transform .12s ease,filter .15s ease!important}",
      ".cg-v328-icon-dock > button .cg-dk-ico{font-size:15px!important;line-height:1!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;flex-shrink:0!important}",
      ".cg-v328-icon-dock > button .cg-dk-lbl{display:inline-block!important;max-width:0!important;opacity:0!important;margin-left:0!important;overflow:hidden!important;white-space:nowrap!important;font-size:11.6px!important;font-weight:800!important;transition:max-width .22s ease,opacity .18s ease,margin-left .18s ease!important}",
      ".cg-v328-icon-dock > button:hover,.cg-v328-icon-dock > button:focus-visible,.cg-v328-icon-dock > button.is-lbl-show{padding:0 11px!important}",
      ".cg-v328-icon-dock > button:hover .cg-dk-lbl,.cg-v328-icon-dock > button:focus-visible .cg-dk-lbl,.cg-v328-icon-dock > button.is-lbl-show .cg-dk-lbl{max-width:150px!important;opacity:1!important;margin-left:6px!important}",
      ".cg-v328-icon-dock > button:active{transform:scale(0.96)!important}",
      "@media(max-width:560px){",
        ".cg-v328-icon-dock{padding:6px 6px!important;gap:5px!important;border-radius:12px!important}",
        ".cg-v328-icon-dock > button{min-width:36px!important;height:32px!important;padding:0 9px!important;border-radius:9px!important}",
        ".cg-v328-icon-dock > button .cg-dk-ico{font-size:14.5px!important}",
        ".cg-v328-icon-dock > button .cg-dk-lbl{font-size:11px!important}",
      "}",
      /* Verhindern, dass uebergeordnete Boxen position:sticky blockieren */
      ".cg-v328-sticky-anc{overflow:visible!important}",

      /* 2) KOMPAKTER "IN KUNDENLISTE SPEICHERN"-BUTTON DIREKT IM ADRESSBEREICH */
      ".cg-v328-addr-save-row{grid-column:1 / -1;width:100%;display:flex;align-items:center;justify-content:flex-end;gap:6px;margin-top:6px;padding-top:6px;border-top:1px dashed rgba(148,163,184,0.35)}",
      ".cg-v328-addr-save-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:999px;border:1px solid rgba(15,118,110,0.35);background:linear-gradient(135deg,#0f766e,#0d9488);color:#ffffff;font-size:11.5px;font-weight:800;cursor:pointer;line-height:1.2;box-shadow:0 3px 10px rgba(15,118,110,0.20);transition:filter .15s,transform .12s}",
      ".cg-v328-addr-save-btn:hover{filter:brightness(1.07)}",
      ".cg-v328-addr-save-btn:active{transform:scale(0.97)}",
      ".cg-v328-addr-save-btn.is-done{background:linear-gradient(135deg,#15803d,#16a34a)!important}",

      /* Farben fuer die 3 Suite-Buttons im Dock */
      ".cg-v323-appt-btn{background:linear-gradient(135deg,#0f766e,#0d9488)!important;color:#fff!important;border:1px solid rgba(255,255,255,.22)!important}",
      ".cg-v327-cust-btn{background:linear-gradient(135deg,#1d4ed8,#2563eb)!important;color:#fff!important;border:1px solid rgba(255,255,255,.22)!important}",
      ".cg-v327-arch-btn{background:linear-gradient(135deg,#4338ca,#4f46e5)!important;color:#fff!important;border:1px solid rgba(255,255,255,.22)!important}",

      /* 3) MODALS (TERMIN / KUNDENLISTE / ARCHIV / PNG-VORSCHAU) */
      "#cgV323ApptModal,#cgV324ApptPngModal{position:fixed;inset:0;z-index:2147483600;display:none;align-items:center;justify-content:center;padding:10px;background:rgba(7,12,24,.68);backdrop-filter:blur(6px)}",
      "#cgV324ApptPngModal{z-index:2147483620}",
      "#cgV323ApptModal.is-open,#cgV324ApptPngModal.is-open{display:flex}",
      ".cg-v323-card{width:100%;max-width:600px;max-height:92vh;display:flex;flex-direction:column;overflow:hidden;border-radius:22px;background:#ffffff;color:#0f172a;border:1.5px solid rgba(212,168,78,.55);box-shadow:0 24px 60px rgba(0,0,0,.44);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}",
      "html[data-theme='dark'] .cg-v323-card{background:#0f172a;color:#f1f5f9;border-color:rgba(232,196,116,.45)}",
      ".cg-v323-hd{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;background:linear-gradient(135deg,#0b1122,#1e293b);color:#fff;border-bottom:2px solid #d4a84e}",
      ".cg-v323-hd strong{font-size:14px;letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".cg-v323-x{width:27px;height:27px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.12);color:#fff;font-size:13px;cursor:pointer;display:grid;place-items:center;flex-shrink:0}",
      ".cg-v326-tabs{flex:0 0 auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;padding:8px 12px 6px;background:#fff;border-bottom:1px solid rgba(148,163,184,.2)}",
      "html[data-theme='dark'] .cg-v326-tabs{background:#0f172a;border-bottom-color:rgba(71,85,105,.35)}",
      ".cg-v326-tab{padding:6px 6px;border-radius:10px;border:1.2px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:11.6px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      "html[data-theme='dark'] .cg-v326-tab{background:#162033;color:#cbd5e1;border-color:#2b3a55}",
      ".cg-v326-tab.is-on{background:#0f172a;color:#fde68a;border-color:#d4a84e}",
      "html[data-theme='dark'] .cg-v326-tab.is-on{background:#1e293b;color:#fde68a;border-color:#d4a84e}",
      ".cg-v323-bd{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:11px 13px;display:flex;flex-direction:column;gap:9px}",
      ".cg-v323-sec{padding:9px 10px;border-radius:14px;background:#f8fafc;border:1px solid #e2e8f0;display:flex;flex-direction:column;gap:7px}",
      "html[data-theme='dark'] .cg-v323-sec{background:#162033;border-color:#2b3a55}",
      ".cg-v323-row2{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
      "@media(max-width:520px){.cg-v323-row2{grid-template-columns:1fr;gap:7px}}",
      ".cg-v323-lbl-row{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:3px}",
      ".cg-v323-lbl{display:block;font-size:10.5px;font-weight:900;color:#64748b;text-transform:uppercase;letter-spacing:.04em}",
      "html[data-theme='dark'] .cg-v323-lbl{color:#94a3b8}",
      ".cg-v323-in,.cg-v323-ta{width:100%;box-sizing:border-box;padding:7px 9px;border-radius:10px;border:1.3px solid #cbd5e1;background:#fff;color:#0f172a;font-size:12.5px;font-weight:600;font-family:inherit}",
      "html[data-theme='dark'] .cg-v323-in,html[data-theme='dark'] .cg-v323-ta{background:#0f172a;color:#f8fafc;border-color:#334155}",
      ".cg-v323-in:disabled{opacity:.48;cursor:not-allowed}",
      ".cg-v323-ta{min-height:112px;resize:vertical;line-height:1.38;font-size:11.8px;font-weight:500}",
      ".cg-v323-pills{display:flex;flex-wrap:wrap;gap:4px}",
      ".cg-v323-pill{padding:4px 8px;border-radius:999px;border:1.2px solid #cbd5e1;background:#fff;color:#1e293b;font-size:11px;font-weight:800;cursor:pointer;transition:.12s;white-space:nowrap}",
      "html[data-theme='dark'] .cg-v323-pill{background:#1e293b;color:#e2e8f0;border-color:#334155}",
      ".cg-v323-pill.is-on{background:#c91926;color:#fff;border-color:#c91926}",
      ".cg-v323-pill.is-lang{padding:3px 7px;font-size:10.8px}",
      ".cg-v323-pill.is-lang.is-on{background:#0f172a;color:#fde68a;border-color:#d4a84e}",
      ".cg-v323-pill.is-cust.is-on{background:#0f766e;color:#fff;border-color:#0f766e}",
      ".cg-v323-pill:disabled{opacity:.42;cursor:not-allowed}",
      ".cg-v323-chk{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:800;cursor:pointer;user-select:none;color:inherit}",
      ".cg-v323-chk input{width:14px;height:14px;accent-color:#c91926;cursor:pointer;margin:0}",
      ".cg-v323-phone-wrap{position:relative;display:flex;align-items:center}",
      ".cg-v323-carrier-pill{position:absolute;right:7px;padding:1.5px 7px;border-radius:999px;font-size:10px;font-weight:900;pointer-events:none;line-height:1.3}",
      ".cg-v323-toggles{display:flex;flex-wrap:wrap;align-items:center;gap:7px 12px;padding:8px 10px;border-radius:12px;background:rgba(248,250,252,.95);border:1px solid rgba(203,213,225,.8)}",
      "html[data-theme='dark'] .cg-v323-toggles{background:rgba(30,41,59,.75);border-color:rgba(71,85,105,.75)}",
      ".cg-v323-cleany-strip{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:0 2px}",
      ".cg-v323-cleany-strip img{height:44px;width:auto;object-fit:contain;display:block;border:none;background:none;box-shadow:none}",
      ".cg-v323-cleany-txt{text-align:right;font-size:11px;line-height:1.22;color:#475569}",
      "html[data-theme='dark'] .cg-v323-cleany-txt{color:#cbd5e1}",
      ".cg-v323-cleany-txt b{color:#b91c1c;font-size:9.5px;text-transform:uppercase;letter-spacing:.05em;display:block}",
      "html[data-theme='dark'] .cg-v323-cleany-txt b{color:#fbbf24}",
      ".cg-v323-ft{flex:0 0 auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;padding:8px 12px;border-top:1px solid rgba(148,163,184,.25);background:rgba(255,255,255,.98)}",
      "html[data-theme='dark'] .cg-v323-ft{background:rgba(15,23,42,.98)}",
      ".cg-v323-ft.is-3col{grid-template-columns:repeat(3,minmax(0,1fr))}",
      ".cg-v323-act{padding:7px 8px;border-radius:10px;border:none;font-size:11.6px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap;line-height:1.15}",
      ".cg-v323-act.is-wa{background:#16a34a;color:#fff}",
      ".cg-v323-act.is-cp{background:#0f172a;color:#fff}",
      "html[data-theme='dark'] .cg-v323-act.is-cp{background:#334155}",
      ".cg-v323-act.is-png{background:#c2590a;color:#fff}",
      ".cg-v323-act.is-db{background:#4f46e5;color:#fff}",
      ".cg-v323-act.is-open{background:#1d4ed8;color:#fff}",
      "@media(max-width:560px){",
        "#cgV323ApptModal,#cgV324ApptPngModal{padding:6px}",
        ".cg-v323-card{max-height:95vh;border-radius:18px}",
        ".cg-v323-hd{padding:8px 10px}",
        ".cg-v323-hd strong{font-size:13px}",
        ".cg-v323-x{width:24px;height:24px;font-size:12px}",
        ".cg-v326-tabs{padding:6px 8px 5px;gap:4px}",
        ".cg-v326-tab{padding:5px 4px;font-size:10.6px;border-radius:8px}",
        ".cg-v323-bd{padding:8px 10px;gap:7px}",
        ".cg-v323-sec{padding:7px 8px;border-radius:12px;gap:6px}",
        ".cg-v323-in,.cg-v323-ta{padding:6px 8px;font-size:12px;border-radius:9px}",
        ".cg-v323-ta{min-height:96px;font-size:11.4px}",
        ".cg-v323-pill{padding:3.5px 6.5px;font-size:10.4px}",
        ".cg-v323-chk{font-size:11px;gap:4px}",
        ".cg-v323-toggles{padding:7px 8px;gap:5px 10px}",
        ".cg-v323-ft{grid-template-columns:repeat(2,minmax(0,1fr));padding:6px 8px;gap:5px}",
        ".cg-v323-ft.is-3col{grid-template-columns:repeat(3,minmax(0,1fr))}",
        ".cg-v323-act{padding:6px 6px;font-size:10.8px;border-radius:9px}",
      "}",
      ".cg-v324-png-body{flex:1 1 auto;overflow:auto;padding:10px 12px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;background:radial-gradient(circle at top,#e2e8f0,#f1f5f9)}",
      "html[data-theme='dark'] .cg-v324-png-body{background:radial-gradient(circle at top,#1e293b,#0b1122)}",
      ".cg-v324-png-body img{max-width:100%;max-height:58vh;width:auto;height:auto;display:block;cursor:zoom-in;filter:drop-shadow(0 10px 22px rgba(15,23,42,.22))}",
      ".cg-v324-tap-hint{font-size:10.5px;font-weight:700;color:#64748b;text-align:center}",
      "html[data-theme='dark'] .cg-v324-tap-hint{color:#94a3b8}",
      ".cg-v324-png-toggle{flex:0 0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 12px;padding:7px 10px;border-top:1px solid rgba(148,163,184,.25);background:#f8fafc}",
      "html[data-theme='dark'] .cg-v324-png-toggle{background:#162033;color:#f1f5f9}",
      ".cg-v326-fb-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px}",
      ".cg-v326-fb-list{display:flex;flex-direction:column;gap:7px}",
      ".cg-v326-fb-item{padding:9px 10px;border-radius:13px;border:1.2px solid #cbd5e1;background:#ffffff;display:flex;flex-direction:column;gap:5px}",
      "html[data-theme='dark'] .cg-v326-fb-item{background:#162033;border-color:#2b3a55}",
      ".cg-v326-fb-item.is-done{opacity:.72;border-style:dashed}",
      ".cg-v326-fb-top{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}",
      ".cg-v326-badge{padding:2px 7px;border-radius:999px;font-size:10px;font-weight:900;background:#0f766e;color:#fff}",
      ".cg-v326-badge.is-done{background:#475569}",
      ".cg-v326-fb-meta{font-size:11.6px;color:#475569;line-height:1.38}",
      "html[data-theme='dark'] .cg-v326-fb-meta{color:#cbd5e1}",
      ".cg-v326-fb-acts{display:flex;flex-wrap:wrap;gap:5px;margin-top:2px}",
      ".cg-v326-mini{padding:4px 8px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:11px;font-weight:800;cursor:pointer;line-height:1.2}",
      "html[data-theme='dark'] .cg-v326-mini{background:#0f172a;color:#e2e8f0;border-color:#334155}",
      ".cg-v326-mini.is-pri{background:#0f766e;color:#fff;border-color:#0f766e}",
      ".cg-v326-mini.is-del{color:#b91c1c;border-color:rgba(185,28,28,.35)}",
      "html[data-theme='dark'] .cg-v326-mini.is-del{color:#fca5a5;border-color:rgba(248,113,113,.4)}",
      ".cg-v326-err{padding:7px 10px;border-radius:10px;background:rgba(220,38,38,.10);border:1px solid rgba(220,38,38,.35);color:#b91c1c;font-size:11.5px;font-weight:700}",
      "html[data-theme='dark'] .cg-v326-err{color:#fca5a5}",
      "#cgV324DirectPngViewer{position:fixed;inset:0;z-index:2147483645;display:none;flex-direction:column;background:rgba(5,9,20,.92);backdrop-filter:blur(8px)}",
      "#cgV324DirectPngViewer.is-open{display:flex}",
      ".cg-v324-dv-bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;color:#fff;border-bottom:1px solid rgba(255,255,255,.12)}",
      ".cg-v324-dv-stage{flex:1;display:flex;align-items:center;justify-content:center;padding:12px;overflow:auto}",
      ".cg-v324-dv-stage img{max-width:96vw;max-height:86vh;object-fit:contain;display:block;filter:drop-shadow(0 20px 45px rgba(0,0,0,.55))}",
      "html[data-theme='dark'] .cg-png-cleany-bar{background:#162033!important;border-top-color:rgba(148,163,184,.25)!important}",
      "html[data-theme='dark'] .cg-png-cleany-bar label{color:#f1f5f9!important}",
      "#cgWpPngModal #cgPngPreviewImg{cursor:zoom-in;filter:drop-shadow(0 12px 24px rgba(15,23,42,.20))}",
      ".cg-v324-open-pill{background:#1d4ed8!important;color:#fff!important}",
      "@media(max-width:560px){#cgWpPngModal .cg-png-foot{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important;padding:7px 8px!important}#cgWpPngModal .cg-png-foot button{padding:7px 5px!important;font-size:10.6px!important;border-radius:9px!important}}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function roundRect(ctx, x, y, w, h, r){
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function loadImageSafe(src){
    return new Promise(function(resolve){
      if (!src) { resolve(null); return; }
      var im = new Image();
      im.onload = function(){
        if (src.indexOf("data:") === 0) { resolve(im); return; }
        try {
          var t = document.createElement("canvas"); t.width = 4; t.height = 4;
          t.getContext("2d").drawImage(im, 0, 0, 4, 4); t.toDataURL("image/png");
          resolve(im);
        } catch (_) { resolve(null); }
      };
      im.onerror = function(){ resolve(null); };
      im.src = src;
    });
  }

  /* ================= OVAL-ABGERUNDETE TERMINBESTAETIGUNGS-KARTE (PNG) ================= */
  async function renderApptPngCard(){
    var b = getBridge();
    var tr = I18N[st.lang] || I18N.de;
    var ph = analyzePhoneSafe(st.phone);
    var logoIm = (b && typeof b.loadLogo === "function") ? await b.loadLogo() : await loadImageSafe(window.__CG_CANVAS_LOGO_DATA__ || "");
    var cleanyIm = null;
    if (st.includeCleany) {
      if (b && typeof b.loadCleany === "function") cleanyIm = await b.loadCleany();
      if (!cleanyIm && window.__CG_CLEANY_STANDING_DATA__) cleanyIm = await loadImageSafe(window.__CG_CLEANY_STANDING_DATA__);
      if (!cleanyIm && window.location && window.location.protocol !== "file:") cleanyIm = await loadImageSafe("./assets/cleany_offer_standing.png?v=328");
    }

    var W = 1060, PAD = 24, M = 56, CW = W - M * 2;
    var rows = [];
    if (st.includeDate && st.dateIso) rows.push({ k: tr.fDate, v: formatDateHuman(st.dateIso, st.lang) || st.dateIso });
    if (st.includeTime && st.slot.trim()) {
      rows.push({ k: tr.fSlot, v: st.slot.trim() + (tr.slotUnit && !/uhr/i.test(st.slot) ? (" " + tr.slotUnit) : "") });
    }
    if (st.includeScope && st.scopeText.trim()) rows.push({ k: tr.fScope, v: st.scopeText.trim() });
    var delivDisp = buildDeliveryDisplay(tr);
    if (delivDisp) rows.push({ k: tr.fDeliv, v: delivDisp, soft: true });
    if (st.includePrice && st.priceStr) rows.push({ k: tr.fPrice, v: st.priceStr, accent: true });

    var dispCustNo452 = st.includeCustNo ? String(st.customerNo || "").trim() : "";
    var hasCustBlock = !!(st.customer.trim() || dispCustNo452 || ph.formatted || st.address.trim());
    var custBoxH     = hasCustBlock ? (86 + (ph.formatted ? 32 : 0) + (st.address.trim() ? 30 : 0)) : 0;
    var detailsBoxH  = rows.length ? (28 + rows.length * 64 + 14) : 0;

    var showInfoBox  = !!st.includePrepInfo;
    var infoHead     = (st.apptType === "pickup") ? tr.pngInfoHeadPickup : tr.pngInfoHeadOther;
    var infoLines    = (st.apptType === "pickup") ? tr.pngPickupInfo : (st.apptType === "delivery" ? [tr.pngDelivInfo] : [tr.pngOnsiteInfo]);
    var infoBoxH     = showInfoBox ? (40 + infoLines.length * 27 + 14) : 0;

    var H = 234
      + (custBoxH ? (custBoxH + 18) : 0)
      + (detailsBoxH ? (detailsBoxH + 16) : 0)
      + (infoBoxH ? (infoBoxH + 16) : 0)
      + (st.includeCleany ? 186 : 86);

    var cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    var ctx = cv.getContext("2d");

    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.shadowColor = "rgba(15,23,42,0.16)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    roundRect(ctx, PAD, PAD, W - PAD * 2, H - PAD * 2, 56);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundRect(ctx, PAD, PAD, W - PAD * 2, H - PAD * 2, 56);
    ctx.clip();

    var hg = ctx.createLinearGradient(PAD, PAD, W - PAD, 212);
    hg.addColorStop(0, "#0b1122"); hg.addColorStop(0.58, "#13203d"); hg.addColorStop(1, "#0f766e");
    ctx.fillStyle = hg; ctx.fillRect(PAD, PAD, W - PAD * 2, 188);
    ctx.fillStyle = "#2CA4BE"; ctx.fillRect(PAD, 206, W - PAD * 2, 6);

    roundRect(ctx, M, 50, 122, 122, 32);
    ctx.fillStyle = "rgba(255,255,255,0.97)"; ctx.fill(); ctx.strokeStyle = "#2CA4BE"; ctx.lineWidth = 3; ctx.stroke();
    if (logoIm) {
      var r = Math.min(104 / logoIm.width, 104 / logoIm.height);
      var dw = logoIm.width * r, dh = logoIm.height * r;
      ctx.drawImage(logoIm, M + (122 - dw) / 2, 50 + (122 - dh) / 2, dw, dh);
    } else {
      ctx.fillStyle = "#0f172a"; ctx.font = "900 36px \"Segoe UI\", Arial, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("C&G", M + 61, 124); ctx.textAlign = "left";
    }

    var hx = M + 144;
    ctx.fillStyle = "#fde68a"; ctx.font = "800 18px \"Segoe UI\", Arial, sans-serif";
    ctx.fillText(tr.pngHead + "  \u00B7  " + (tr.typeWord[st.apptType] || "").toUpperCase(), hx, 84);
    ctx.fillStyle = "#ffffff"; ctx.font = "900 40px \"Segoe UI\", Arial, sans-serif";
    ctx.fillText("Clean&Go Berlin", hx, 130);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "600 19px \"Segoe UI\", Arial, sans-serif";
    ctx.fillText(tr.pngSub, hx, 162);

    var y = 232;

    if (hasCustBlock) {
      ctx.save();
      roundRect(ctx, M, y, CW, custBoxH, 28);
      ctx.fillStyle = "#f8fafc"; ctx.fill();
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2; ctx.stroke();
      ctx.clip();
      ctx.fillStyle = "#0f766e"; ctx.fillRect(M, y, 10, custBoxH);
      ctx.restore();

      var cy = y + 32;
      ctx.fillStyle = "#64748b"; ctx.font = "800 15px \"Segoe UI\", Arial, sans-serif";
      ctx.fillText(tr.custLbl.toUpperCase() + (dispCustNo452 ? ("  \u00B7  " + tr.custNoLbl.toUpperCase() + ": " + dispCustNo452) : ""), M + 28, cy);

      cy += 34;
      ctx.fillStyle = "#0f172a"; ctx.font = "900 25px \"Segoe UI\", Arial, sans-serif";
      var custTitle = st.customer.trim() || (dispCustNo452 ? (tr.custNoLbl + " " + dispCustNo452) : "\u2014");
      if (custTitle.length > 36) custTitle = custTitle.slice(0, 35) + "\u2026";
      ctx.fillText(custTitle, M + 28, cy);

      if (ph.formatted) {
        cy += 27;
        var telTxt = tr.telPfx + " " + ph.formatted;
        ctx.fillStyle = "#475569"; ctx.font = "700 15.5px \"Segoe UI\", Arial, sans-serif";
        ctx.fillText(telTxt, M + 28, cy);
        if (ph.carrier) {
          var bx = M + 38 + ctx.measureText(telTxt).width;
          ctx.font = "900 12.5px \"Segoe UI\", Arial, sans-serif";
          var bw = Math.max(48, ctx.measureText(ph.carrier.label).width + 20);
          roundRect(ctx, bx, cy - 16, bw, 22, 11);
          ctx.fillStyle = ph.carrier.bg || "#0f172a"; ctx.fill();
          ctx.fillStyle = ph.carrier.fg || "#ffffff"; ctx.textAlign = "center";
          ctx.fillText(ph.carrier.label, bx + bw / 2, cy - 1);
          ctx.textAlign = "left";
        }
      }

      if (st.address.trim()) {
        cy += 28;
        var adrTxt = st.address.trim();
        ctx.fillStyle = "#334155"; ctx.font = "600 17.5px \"Segoe UI\", Arial, sans-serif";
        ctx.fillText(adrTxt.length > 56 ? (adrTxt.slice(0, 55) + "\u2026") : adrTxt, M + 28, cy);
      }
      y += custBoxH + 18;
    }

    if (rows.length) {
      roundRect(ctx, M, y, CW, detailsBoxH, 28);
      ctx.fillStyle = "#ffffff"; ctx.fill();
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.8; ctx.stroke();

      var ry = y + 52;
      rows.forEach(function(row, idx){
        ctx.fillStyle = "#64748b"; ctx.font = "800 16.5px \"Segoe UI\", Arial, sans-serif";
        ctx.fillText(row.k.toUpperCase(), M + 26, ry);
        ctx.fillStyle = row.accent ? "#b91c1c" : (row.soft ? "#0f766e" : "#0f172a");
        ctx.font = row.accent ? "900 28px \"Segoe UI\", Arial, sans-serif" : "800 22px \"Segoe UI\", Arial, sans-serif";
        var val = row.v.length > 44 ? (row.v.slice(0, 43) + "\u2026") : row.v;
        ctx.textAlign = "right";
        ctx.fillText(val, W - M - 26, ry + 2);
        ctx.textAlign = "left";
        if (idx < rows.length - 1) {
          ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(M + 24, ry + 20); ctx.lineTo(W - M - 24, ry + 20); ctx.stroke();
        }
        ry += 64;
      });
      y += detailsBoxH + 16;
    }

    if (showInfoBox) {
      ctx.save();
      roundRect(ctx, M, y, CW, infoBoxH, 24);
      ctx.fillStyle = "#fffdf5"; ctx.fill();
      ctx.strokeStyle = "rgba(212,168,78,0.62)"; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.clip();
      ctx.fillStyle = "#2CA4BE"; ctx.fillRect(M, y, 9, infoBoxH);
      ctx.restore();

      ctx.fillStyle = "#92400e";
      ctx.font = "900 14px \"Segoe UI\", Arial, sans-serif";
      ctx.fillText(infoHead, M + 26, y + 30);

      ctx.fillStyle = "#334155";
      ctx.font = "600 16.5px \"Segoe UI\", Arial, sans-serif";
      var iy = y + 58;
      for (var li = 0; li < infoLines.length; li++) {
        ctx.fillText(infoLines[li], M + 26, iy);
        iy += 27;
      }
      y += infoBoxH + 16;
    }

    if (st.includeCleany) {
      var figH = 114;
      var figW = cleanyIm ? Math.round(figH * (cleanyIm.width / Math.max(1, cleanyIm.height))) : 86;
      var figX = W - M - figW - 4;
      var figY = y + 4;
      if (cleanyIm) ctx.drawImage(cleanyIm, figX, figY, figW, figH);

      var txRight = figX - 14;
      ctx.textAlign = "right";
      ctx.fillStyle = "#b91c1c"; ctx.font = "900 13px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(tr.pngCleanyKicker, txRight, figY + 46);
      ctx.fillStyle = "#0f172a"; ctx.font = "800 16px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(tr.pngCleanyL1, txRight, figY + 70);
      ctx.fillStyle = "#475569"; ctx.font = "600 14.5px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(tr.pngCleanyL2, txRight, figY + 91);
      ctx.textAlign = "left";
    }

    ctx.fillStyle = "#64748b"; ctx.font = "700 16.5px \"Segoe UI\", Arial, sans-serif"; ctx.textAlign = "center";
    ctx.fillText(tr.foot, W / 2, H - 46);
    ctx.textAlign = "left";
    ctx.restore();

    roundRect(ctx, PAD, PAD, W - PAD * 2, H - PAD * 2, 56);
    ctx.strokeStyle = "rgba(203,213,225,0.9)"; ctx.lineWidth = 2; ctx.stroke();

    var safeName = (st.customer || "Kunde").replace(/[^a-zA-Z0-9\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC\u00DF_-]+/g, "_").slice(0, 24);
    var datePart = (st.includeDate && st.dateIso) ? st.dateIso : isoOffset(0);
    lastApptPngName = tr.filePfx + safeName + "_" + datePart + ".png";
    lastApptPngUrl  = cv.toDataURL("image/png");
    lastApptPngBlob = await new Promise(function(res){ cv.toBlob(function(bl){ res(bl); }, "image/png"); });
    return { dataUrl: lastApptPngUrl, blob: lastApptPngBlob, name: lastApptPngName };
  }

  function ensureApptPngPreviewModal(){
    injectStyles();
    var pm = document.getElementById("cgV324ApptPngModal");
    if (pm) return pm;
    pm = document.createElement("div");
    pm.id = "cgV324ApptPngModal";
    pm.setAttribute("role", "dialog");
    pm.setAttribute("aria-modal", "true");
    pm.innerHTML =
      "<div class=\"cg-v323-card\" style=\"max-width:540px\">" +
        "<div class=\"cg-v323-hd\">" +
          "<strong id=\"cgV324PngModalTitle\"></strong>" +
          "<button type=\"button\" class=\"cg-v323-x\" id=\"cgV324PngClose\" aria-label=\"Close\">\u2715</button>" +
        "</div>" +
        "<div class=\"cg-v324-png-body\">" +
          "<img id=\"cgV324PngPreviewImg\" alt=\"Terminbestaetigung PNG\">" +
          "<div class=\"cg-v324-tap-hint\" id=\"cgV324PngTapHint\"></div>" +
        "</div>" +
        "<div class=\"cg-v324-png-toggle\">" +
          "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV324PngCleanyChk\" checked><span>\uD83E\uDD81 <span id=\"cgV324PngCleanyLbl\"></span></span></label>" +
          "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV325PngPrepChk\" checked><span>\uD83D\uDCCB <span id=\"cgV325PngPrepLbl\"></span></span></label>" +
          "<label class=\"cg-v323-chk\" id=\"cgV327PngScopeWrap\"><input type=\"checkbox\" id=\"cgV327PngScopeChk\" checked><span>\uD83E\uDDF6 <span id=\"cgV327PngScopeLbl\"></span></span></label>" +
          "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV326PngAutoCopyChk\" checked><span>\uD83D\uDCBE <span id=\"cgV326PngAutoCopyLbl\"></span></span></label>" +
        "</div>" +
        "<div class=\"cg-v323-ft is-3col\">" +
          "<button type=\"button\" class=\"cg-v323-act is-open\" id=\"cgV324PngOpenBtn\"></button>" +
          "<button type=\"button\" class=\"cg-v323-act is-png\" id=\"cgV324PngSaveBtn\"></button>" +
          "<button type=\"button\" class=\"cg-v323-act is-wa\" id=\"cgV324PngShareBtn\"></button>" +
        "</div>" +
      "</div>";
    document.body.appendChild(pm);

    var closePm = function(){ pm.classList.remove("is-open"); };
    pm.addEventListener("click", function(e){ if (e.target === pm) closePm(); });
    pm.querySelector("#cgV324PngClose").addEventListener("click", closePm);
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && pm.classList.contains("is-open")) { e.stopPropagation(); closePm(); } });

    var openDirect = function(){
      if (!lastApptPngUrl) return;
      window.__cgOpenPngDirectView(lastApptPngUrl, (I18N[st.lang] || I18N.de).pngModalTitle);
    };
    pm.querySelector("#cgV324PngOpenBtn").addEventListener("click", openDirect);
    pm.querySelector("#cgV324PngPreviewImg").addEventListener("click", openDirect);

    pm.querySelector("#cgV324PngSaveBtn").addEventListener("click", function(){
      if (!lastApptPngUrl) return;
      triggerDataUrlDownload(lastApptPngUrl, lastApptPngName);
      toast((I18N[st.lang] || I18N.de).pngSaved + lastApptPngName);
    });

    pm.querySelector("#cgV324PngShareBtn").addEventListener("click", async function(){
      var msg = (document.getElementById("cgV323MsgTa") && document.getElementById("cgV323MsgTa").value) || buildMessage();
      autoDownloadControlCopyIfEnabled({ dataUrl: lastApptPngUrl, name: lastApptPngName });
      autoSaveAfterSend();
      try {
        if (lastApptPngBlob && navigator.share && navigator.canShare) {
          var file = new File([lastApptPngBlob], lastApptPngName, { type: "image/png" });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: "Clean&Go Berlin", text: msg });
            return;
          }
        }
      } catch (e) { if (e && e.name === "AbortError") return; }
      var ph = normalizeWaPhone(st.phone);
      var url = ph ? ("https://wa.me/" + ph + "?text=" + encodeURIComponent(msg)) : ("https://wa.me/?text=" + encodeURIComponent(msg));
      window.open(url, "_blank", "noopener,noreferrer");
    });

    async function refreshPngFromToggle(chkEl){
      chkEl.disabled = true;
      try {
        var fresh = await renderApptPngCard();
        if (fresh && fresh.dataUrl) pm.querySelector("#cgV324PngPreviewImg").src = fresh.dataUrl; syncCustNoTogglesInApptModals452();
        renderModalUi();
      } finally { chkEl.disabled = false; }
    }

    pm.querySelector("#cgV324PngCleanyChk").addEventListener("change", function(e){ st.includeCleany = !!e.target.checked; refreshPngFromToggle(e.target); });
    pm.querySelector("#cgV325PngPrepChk").addEventListener("change", function(e){ st.includePrepInfo = !!e.target.checked; refreshPngFromToggle(e.target); });
    pm.querySelector("#cgV327PngScopeChk").addEventListener("change", function(e){ st.includeScope = !!e.target.checked; refreshPngFromToggle(e.target); });
    pm.querySelector("#cgV326PngAutoCopyChk").addEventListener("change", function(e){ st.autoDownloadCopy = !!e.target.checked; renderModalUi(); });

    return pm;
  }

  async function openApptPngPreview(){
    var pm = ensureApptPngPreviewModal();
    var tr = I18N[st.lang] || I18N.de;
    pm.querySelector("#cgV324PngModalTitle").textContent  = tr.pngModalTitle;
    pm.querySelector("#cgV324PngTapHint").textContent     = tr.pngTapHint;
    pm.querySelector("#cgV324PngCleanyLbl").textContent   = tr.pngCleanyToggle;
    pm.querySelector("#cgV324PngCleanyChk").checked       = !!st.includeCleany;
    pm.querySelector("#cgV325PngPrepLbl").textContent     = (st.apptType === "pickup") ? tr.pngPrepToggle : tr.pngPrepToggleOther;
    pm.querySelector("#cgV325PngPrepChk").checked         = !!st.includePrepInfo;
    pm.querySelector("#cgV327PngScopeLbl").textContent    = tr.pngScopeToggle;
    pm.querySelector("#cgV327PngScopeChk").checked        = !!st.includeScope;
    pm.querySelector("#cgV327PngScopeWrap").style.display = st.scopeText.trim() ? "inline-flex" : "none";
    pm.querySelector("#cgV326PngAutoCopyLbl").textContent = tr.pngAutoCopyShort;
    pm.querySelector("#cgV326PngAutoCopyChk").checked     = !!st.autoDownloadCopy;
    pm.querySelector("#cgV324PngOpenBtn").textContent     = tr.pngOpenBtn;
    pm.querySelector("#cgV324PngSaveBtn").textContent     = tr.pngSaveBtn;
    pm.querySelector("#cgV324PngShareBtn").textContent    = tr.pngShareBtn;

    var res = await renderApptPngCard();
    if (res && res.dataUrl) pm.querySelector("#cgV324PngPreviewImg").src = res.dataUrl;
    pm.classList.add("is-open"); setTimeout(syncCustNoTogglesInApptModals452, 20);
  }

  /* ================= DATENBANK-SYNCHRONISIERUNG ================= */
  async function refreshDbLists(silent){
    var db = getDb();
    if (!db) return;
    var auth = db.getAuthStatus();
    if (!auth.signedIn) {
      st.dbAppointments = [];
      st.dbCustomers = [];
      st.dbError = "";
      renderActiveDbPane();
      updateTabCounts();
      return;
    }
    st.dbLoading = true;
    st.dbError = "";
    if (!silent) renderActiveDbPane();
    try {
      var res = await db.listAll();
      st.dbAppointments = (res && Array.isArray(res.appointments)) ? res.appointments : [];
      st.dbCustomers    = (res && Array.isArray(res.customers))    ? res.customers    : [];
    } catch (err) {
      var msg = String((err && err.message) || err || "Datenbank-Fehler");
      st.dbError = (msg === "AUTH_REQUIRED") ? "" : msg;
    } finally {
      st.dbLoading = false;
      renderActiveDbPane();
      updateTabCounts();
    }
  }

  function updateTabCounts(){
    var m = document.getElementById("cgV323ApptModal");
    if (!m) return;
    var tr = I18N[st.lang] || I18N.de;
    var cBtn = m.querySelector("#cgV327TabCust");
    var aBtn = m.querySelector("#cgV326TabSaved");
    if (cBtn) cBtn.textContent = tr.tabCust + (st.dbCustomers.length ? (" (" + st.dbCustomers.length + ")") : "");
    if (aBtn) {
      var openCnt = st.dbAppointments.filter(function(x){ return !x.done; }).length;
      aBtn.textContent = tr.tabSaved + (st.dbAppointments.length ? (" (" + openCnt + "/" + st.dbAppointments.length + ")") : "");
    }
  }

  function renderDbLoginBox(container, tr){
    var db = getDb();
    var hintEmail = (db && typeof db.getRememberedEmail === "function") ? db.getRememberedEmail() : "";
    container.innerHTML =
      "<div class=\"cg-v323-sec\">" +
        "<strong style=\"font-size:13.2px\">" + escHtml(tr.dbLoginTitle) + "</strong>" +
        "<div class=\"cg-v326-fb-meta\">" + escHtml(tr.dbLoginSub) + "</div>" +
        (st.dbError ? ("<div class=\"cg-v326-err\">" + escHtml(st.dbError) + "</div>") : "") +
        "<div class=\"cg-v323-row2\">" +
          "<input type=\"email\" class=\"cg-v323-in\" id=\"cgV327DbEmail\" value=\"" + escHtml(hintEmail) + "\" placeholder=\"" + escHtml(tr.dbEmailPh) + "\" autocomplete=\"username\">" +
          "<input type=\"password\" class=\"cg-v323-in\" id=\"cgV327DbPass\" placeholder=\"" + escHtml(tr.dbPassPh) + "\" autocomplete=\"current-password\">" +
        "</div>" +
        "<label class=\"cg-v323-chk\" style=\"padding:2px 0\">" +
          "<input type=\"checkbox\" id=\"cgV328RememberChk\"" + (st.rememberDevice ? " checked" : "") + ">" +
          "<span>" + escHtml(tr.dbRememberLbl) + "</span>" +
        "</label>" +
        "<button type=\"button\" class=\"cg-v323-act is-db\" id=\"cgV327DbLoginBtn\">" + escHtml(tr.dbLoginBtn) + "</button>" +
      "</div>";

    var remChk = container.querySelector("#cgV328RememberChk");
    if (remChk) remChk.addEventListener("change", function(e){ st.rememberDevice = !!e.target.checked; });

    var doLogin = async function(){
      var em = (container.querySelector("#cgV327DbEmail") || {}).value || "";
      var pw = (container.querySelector("#cgV327DbPass") || {}).value || "";
      var rem = !!(container.querySelector("#cgV328RememberChk") && container.querySelector("#cgV328RememberChk").checked);
      st.rememberDevice = rem;
      var btn = container.querySelector("#cgV327DbLoginBtn");
      if (btn) btn.disabled = true;
      st.dbError = "";
      try {
        await db.signIn(em, pw, rem);
        if (st.pendingSaveCustomerAfterLogin) {
          st.pendingSaveCustomerAfterLogin = false;
          var savedNow = await autoSyncCustomerToDb();
          if (savedNow) toast(tr.custSavedOk);
        } else {
          await autoSyncCustomerToDb();
        }
        await refreshDbLists(false);
      } catch (err) {
        st.dbError = String((err && err.message) || err);
        renderActiveDbPane();
      }
    };
    container.querySelector("#cgV327DbLoginBtn").addEventListener("click", doLogin);
    container.querySelector("#cgV327DbPass").addEventListener("keydown", function(e){ if (e.key === "Enter") doLogin(); });
  }

  /* === CG_V452_APPT_CUSTNO_CHK === */
  function syncCustNoTogglesInApptModals452(){
    var lblTxt = st.lang === "tr" ? "M\u00FC\u015Fteri No g\u00F6ster (iste\u011Fe ba\u011Fl\u0131)" : (st.lang === "en" ? "Show Customer No. (optional)" : "Kunden-Nr. anzeigen (optional)");

    // 1) Im Termin-Formular (#cgV323ApptModal) direkt nach dem Cleany-Toggle
    var formM = document.getElementById("cgV323ApptModal");
    if (formM) {
      var fChk = formM.querySelector("#cgV452ApptCustNoChk");
      if (!fChk) {
        var fCleany = formM.querySelector("#cgV323CleanyChk, input[id*='Cleany' i], input[data-chk='cleany']");
        var hostLbl = fCleany && fCleany.closest("label");
        if (hostLbl && hostLbl.parentElement) {
          var wrapL = document.createElement("label");
          wrapL.className = hostLbl.className || "cg-v323-chk";
          wrapL.innerHTML = '<input type="checkbox" id="cgV452ApptCustNoChk"> <span id="cgV452ApptCustNoLbl">\uD83C\uDD94 ' + escHtml(lblTxt) + '</span>';
          hostLbl.parentElement.insertBefore(wrapL, hostLbl.nextSibling);
          fChk = wrapL.querySelector("#cgV452ApptCustNoChk");
          fChk.addEventListener("change", function(){
            st.includeCustNo = !!fChk.checked;
            var ta = document.getElementById("cgV323MsgTa");
            if (ta) ta.value = buildMessage();
            var pChkSync = document.getElementById("cgV452PngCustNoChk");
            if (pChkSync) pChkSync.checked = st.includeCustNo;
          });
        }
      }
      if (fChk) fChk.checked = !!st.includeCustNo;
      var fLbl = formM.querySelector("#cgV452ApptCustNoLbl");
      if (fLbl) fLbl.textContent = "\uD83C\uDD94 " + lblTxt;
    }

    // 2) Im Termin-PNG-Vorschau-Modal (#cgV324ApptPngModal) direkt neben den PNG-Toggles (Live-Neuzeichnen!)
    var pngM = document.getElementById("cgV324ApptPngModal");
    if (pngM) {
      var pChk = pngM.querySelector("#cgV452PngCustNoChk");
      if (!pChk) {
        var pCleany = pngM.querySelector("input[type='checkbox']");
        var pHost = pCleany && pCleany.closest("label");
        if (pHost && pHost.parentElement) {
          var wrapP = document.createElement("label");
          wrapP.className = pHost.className || "";
          wrapP.innerHTML = '<input type="checkbox" id="cgV452PngCustNoChk"> <span id="cgV452PngCustNoLbl">\uD83C\uDD94 ' + escHtml(lblTxt) + '</span>';
          pHost.parentElement.appendChild(wrapP);
          pChk = wrapP.querySelector("#cgV452PngCustNoChk");
          pChk.addEventListener("change", async function(){
            st.includeCustNo = !!pChk.checked;
            var fChkSync = document.getElementById("cgV452ApptCustNoChk");
            if (fChkSync) fChkSync.checked = st.includeCustNo;
            var ta = document.getElementById("cgV323MsgTa");
            if (ta) ta.value = buildMessage();
            pChk.disabled = true;
            try {
              var fresh = await renderApptPngCard();
              var imEl = pngM.querySelector("#cgV324PngPreviewImg");
              if (imEl && fresh && fresh.dataUrl) imEl.src = fresh.dataUrl;
            } finally {
              pChk.disabled = false;
            }
          });
        }
      }
      if (pChk) pChk.checked = !!st.includeCustNo;
      var pLbl = pngM.querySelector("#cgV452PngCustNoLbl");
      if (pLbl) pLbl.textContent = "\uD83C\uDD94 " + lblTxt;
    }
  }
/* === /CG_V452_APPT_CUSTNO_CHK === */
  /* === CG_V454_APPT_I18N_SYNC === */
  function readLiveSiteLang454(){
    try {
      if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") {
        var l0 = String(window.CG_I18N_V190.getLang() || "").toLowerCase().slice(0, 2);
        if (I18N[l0]) return l0;
      }
    } catch (_) {}
    var h = String(document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0, 2);
    return I18N[h] ? h : "de";
  }
  function localizeScopeDisplay454(raw, lg){
    var s = String(raw || "").trim();
    if (!s) return "";
    if (lg === "tr") {
      s = s.replace(/\bTeppiche\b/gi, "Hal\u0131")
           .replace(/\bTeppich\b/gi, "Hal\u0131")
           .replace(/\bCarpets\b/gi, "Hal\u0131")
           .replace(/\bCarpet\b/gi, "Hal\u0131")
           .replace(/\bPolster\b/gi, "Koltuk")
           .replace(/\bUpholstery\b/gi, "Koltuk")
           .replace(/\bPos\./gi, "Kalem")
           .replace(/\bItems\b/gi, "Kalem")
           .replace(/\bStk\./gi, "Adet")
           .replace(/\bpcs\b/gi, "Adet");
    } else if (lg === "en") {
      s = s.replace(/\bTeppiche\b/gi, "Carpets")
           .replace(/\bTeppich\b/gi, "Carpet")
           .replace(/\bHal\u0131lar\b/gi, "Carpets")
           .replace(/\bHal\u0131\b/gi, "Carpet")
           .replace(/\bPolster\b/gi, "Upholstery")
           .replace(/\bKoltuk\b/gi, "Upholstery")
           .replace(/\bPos\./gi, "Items")
           .replace(/\bKalem\b/gi, "Items")
           .replace(/\bStk\./gi, "pcs")
           .replace(/\bAdet\b/gi, "pcs");
    } else {
      s = s.replace(/\bHal\u0131lar\b/gi, "Teppiche")
           .replace(/\bHal\u0131\b/gi, "Teppiche")
           .replace(/\bCarpets\b/gi, "Teppiche")
           .replace(/\bCarpet\b/gi, "Teppich")
           .replace(/\bKoltuk\b/gi, "Polster")
           .replace(/\bUpholstery\b/gi, "Polster");
    }
    return s;
  }
  function ensureApptSiteLangObserver454(){
    if (window.__cgV454ApptLangObs) return;
    window.__cgV454ApptLangObs = true;
    var lastHtmlLg = readLiveSiteLang454();
    try {
      new MutationObserver(function(){
        var nextLg = readLiveSiteLang454();
        if (nextLg !== lastHtmlLg) {
          lastHtmlLg = nextLg;
          st.lang = nextLg;
          try {
            var m = document.getElementById("cgV323ApptModal");
            if (m && m.classList.contains("is-open")) {
              if (typeof renderModalShell === "function") renderModalShell();
              else {
                if (typeof renderCustomersPane === "function") renderCustomersPane();
                if (typeof renderFormPane === "function") renderFormPane();
                if (typeof renderAppointmentsPane === "function") renderAppointmentsPane();
              }
            }
          } catch (_) {}
        }
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    } catch (_) {}
  }
/* === /CG_V454_APPT_I18N_SYNC === */
  function renderCustomersPane(){ ensureApptSiteLangObserver454();
    var m = document.getElementById("cgV323ApptModal");
    if (!m) return;
    var pane = m.querySelector("#cgV327CustPane");
    if (!pane) return;
    var tr = I18N[st.lang] || I18N.de;
    var db = getDb();
    var auth = db ? db.getAuthStatus() : { signedIn: false };

    if (!auth.signedIn) { renderDbLoginBox(pane, tr); return; }

    var q = st.searchCust.trim().toLowerCase();
    var stFilt452 = st.custStatusFilter || "all"; var filtered = st.dbCustomers.filter(function(c){ if (stFilt452 !== "all" && ((window.__cgV452CustTools ? window.__cgV452CustTools.normStatus(c.customerStatus) : (c.customerStatus || "normal")) !== stFilt452)) return false;
      if (!q) return true;
      var hay = [c.customer, c.firstName, c.lastName, c.customerNo, c.phone, c.whatsapp, c.address, c.zip, c.city, c.email, c.note, c.lastScope].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    var hasCurrentCust = !!(st.customer.trim() || st.phone.trim());
    var html =
      "<div class=\"cg-v326-fb-bar\">" +
        "<div class=\"cg-v323-pills\">" +
          (hasCurrentCust ? ("<button type=\"button\" class=\"cg-v326-mini is-pri\" id=\"cgV327SaveCurCust\">" + escHtml(tr.custSaveActiveBtn) + "</button>") : "") +
          "<button type=\"button\" class=\"cg-v326-mini\" id=\"cgV327ToggleNewCust\">" + escHtml(tr.custAddNewBtn) + "</button>" +
        "</div>" +
        "<div class=\"cg-v323-pills\">" +
          "<button type=\"button\" class=\"cg-v326-mini cg-v344-pdf-btn\" id=\"cgV344CustPdfBtn\" title=\"PDF\">\uD83D\uDDA8\uFE0F PDF</button><button type=\"button\" class=\"cg-v326-mini cg-v453-xls-btn\" id=\"cgV453CustExcelBtn\" title=\"Excel\">\uD83D\uDCCA Excel</button>" + "<button type=\"button\" class=\"cg-v326-mini\" id=\"cgV327CustRef\">" + escHtml(tr.dbRefreshBtn) + "</button>" +
          "<button type=\"button\" class=\"cg-v326-mini\" id=\"cgV327CustOut\">" + escHtml(tr.dbLogoutBtn) + "</button>" +
        "</div>" +
      "</div>" +
      "<div class=\"cg-v452-csearch-row\"><input type=\"search\" class=\"cg-v323-in\" id=\"cgV327CustSearch\" value=\"" + escHtml(st.searchCust) + "\" placeholder=\"" + escHtml(tr.dbSearchCustPh) + "\"><select class=\"cg-v323-in cg-v452-cstatus-filt\" id=\"cgV327CustStatusFilter\" data-cg-sel-bound=\"1\">" + (window.__cgV452CustTools ? window.__cgV452CustTools.buildStatusOptions(st.custStatusFilter || "all", st.lang, true) : "") + "</select></div>" + "<label class=\"cg-v455-hist-bar\"><input type=\"checkbox\" id=\"cgV455ShowCustStatsChk\"" + (st.showCustStats ? " checked" : "") + "><span>\uD83D\uDCCA " + escHtml(window.__cgV455CustHistory ? window.__cgV455CustHistory.getLabels(st.lang).toggleHist : "Wasch-Historie & Umsatz anzeigen") + "</span></label>";

    if (st.showNewCustForm) {
      var ncL = st.lang === "tr"
        ? { head: "\uD83D\uDC64 Yeni M\u00FC\u015Fteri Ekle", fn: "Ad *", ln: "Soyad", ph: "Telefon *", wa: "WhatsApp (farkl\u0131ysa)", st: "Cadde & Kap\u0131 No", zp: "Posta Kodu", ct: "\u015Eehir / Semt", em: "E-Posta", nt: "Not (Kat, zil, hal\u0131 bilgisi...)", can: "\u0130ptal" }
        : (st.lang === "en"
          ? { head: "\uD83D\uDC64 Add New Customer", fn: "First name *", ln: "Last name", ph: "Phone *", wa: "WhatsApp (if different)", st: "Street & House No.", zp: "ZIP Code", ct: "City / District", em: "Email", nt: "Note (Floor, bell, details...)", can: "Cancel" }
          : { head: "\uD83D\uDC64 Neuen Kunden anlegen", fn: "Vorname *", ln: "Nachname", ph: "Telefon *", wa: "WhatsApp (falls abweichend)", st: "Stra\u00DFe & Hausnr.", zp: "PLZ", ct: "Ort / Bezirk", em: "E-Mail", nt: "Notiz (Etage, Klingel, Hinweis...)", can: "Abbrechen" });
      html +=
        "<div class=\"cg-v323-sec cg-v336-nc-card\">" +
          "<div class=\"cg-v336-nc-head\"><strong>" + escHtml(ncL.head) + "</strong></div>" +
          "<div class=\"cg-v323-row2\">" +
            "<input type=\"text\" class=\"cg-v323-in\" id=\"cgV327NcFirst\" placeholder=\"" + escHtml(ncL.fn) + "\" autocomplete=\"given-name\">" +
            "<input type=\"text\" class=\"cg-v323-in\" id=\"cgV327NcLast\" placeholder=\"" + escHtml(ncL.ln) + "\" autocomplete=\"family-name\">" +
          "</div>" +
          "<div class=\"cg-v323-row2\">" +
            "<input type=\"tel\" class=\"cg-v323-in\" id=\"cgV327NcPhone\" placeholder=\"" + escHtml(ncL.ph) + "\" autocomplete=\"tel\">" +
            "<input type=\"tel\" class=\"cg-v323-in\" id=\"cgV327NcWa\" placeholder=\"" + escHtml(ncL.wa) + "\">" +
          "</div>" +
          "<input type=\"text\" class=\"cg-v323-in\" id=\"cgV327NcAddr\" placeholder=\"" + escHtml(ncL.st) + "\" autocomplete=\"street-address\">" +
          "<div class=\"cg-v323-row2\">" +
            "<input type=\"text\" class=\"cg-v323-in\" id=\"cgV327NcZip\" placeholder=\"" + escHtml(ncL.zp) + "\" inputmode=\"numeric\" maxlength=\"10\" autocomplete=\"postal-code\">" +
            "<input type=\"text\" class=\"cg-v323-in\" id=\"cgV327NcCity\" value=\"Berlin\" placeholder=\"" + escHtml(ncL.ct) + "\" autocomplete=\"address-level2\">" +
          "</div>" +
          "<div class=\"cg-v323-row2\">" +
            "<input type=\"text\" class=\"cg-v323-in\" id=\"cgV327NcCustNo\" value=\"" + escHtml(window.__cgV452CustTools ? window.__cgV452CustTools.peekNextNo(st.dbCustomers) : "CG-B 000-000-001") + "\" placeholder=\"CG-B 000-000-001\" title=\"Kunden-Nr. (automatisch laufend)\">" +
            "<select class=\"cg-v323-in\" id=\"cgV327NcStatus\" data-cg-sel-bound=\"1\">" + (window.__cgV452CustTools ? window.__cgV452CustTools.buildStatusOptions("normal", st.lang, false) : "") + "</select>" +
          "</div>" +
          "<div class=\"cg-v323-row2\">" +
            "<input type=\"email\" class=\"cg-v323-in\" id=\"cgV327NcEmail\" placeholder=\"" + escHtml(ncL.em) + "\" autocomplete=\"email\">" +
            "<input type=\"text\" class=\"cg-v323-in\" id=\"cgV327NcNote\" placeholder=\"" + escHtml(ncL.nt) + "\">" +
          "</div>" +
          "<div class=\"cg-v336-nc-acts\">" +
            "<button type=\"button\" class=\"cg-v326-mini\" id=\"cgV327NcCancel\">" + escHtml(ncL.can) + "</button>" +
            "<button type=\"button\" class=\"cg-v323-act is-wa\" id=\"cgV327NcSave\" style=\"padding:7px 14px\">" + escHtml(tr.custSaveNewBtn) + "</button>" +
          "</div>" +
        "</div>";
    }

    if (st.dbError) html += "<div class=\"cg-v326-err\">" + escHtml(st.dbError) + "</div>";
    if (st.dbLoading) {
      html += "<div class=\"cg-v323-sec\" style=\"text-align:center;font-weight:800;font-size:12px\">\u23F3 " + (st.lang === "tr" ? "M\u00FC\u015Fteri listesi y\u00FCkleniyor..." : (st.lang === "en" ? "Loading customer list..." : "Lade Kundenliste...")) + "</div>";
    } else if (!filtered.length) {
      html += "<div class=\"cg-v323-sec\" style=\"text-align:center;color:#64748b;font-weight:700;font-size:12px\">" + escHtml(tr.custEmpty) + "</div>";
    } else {
          var v360ExpMap = st.expandedCustIds || (st.expandedCustIds = {});
    var v360Lbl = (st.lang === "tr")
      ? { tel: "Telefon", wa: "WhatsApp", addr: "Adres", scope: "\u0130\u015F / Kapsam", cno: "M\u00FC\u015Fteri No", mail: "E-Posta", note: "Not", emptyDet: "Ek bilgi kaydedilmedi." }
      : ((st.lang === "en")
        ? { tel: "Phone", wa: "WhatsApp", addr: "Address", scope: "Order / Scope", cno: "Customer No.", mail: "Email", note: "Note", emptyDet: "No additional details stored." }
        : { tel: "Telefon", wa: "WhatsApp", addr: "Adresse", scope: "Auftrag / Umfang", cno: "Kunden-Nr.", mail: "E-Mail", note: "Notiz", emptyDet: "Keine weiteren Angaben hinterlegt." });
    var v360WaSvg = "<svg viewBox=\"0 0 24 24\" width=\"13\" height=\"13\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.98-1.52A9.94 9.94 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.95.9.9-2.88-.2-.31a8.2 8.2 0 1 1 6.73 3.62Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8s-.39-.12-.56.12-.64.8-.78.96-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.36 7.36 0 0 1-1.36-1.7c-.14-.24-.01-.37.1-.49.11-.11.25-.29.37-.43s.17-.25.25-.41.04-.31-.02-.43-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.82 4.82 0 0 0 1.01 2.56 11.02 11.02 0 0 0 4.23 3.74 14.2 14.2 0 0 0 1.41.52 3.4 3.4 0 0 0 1.56.1 2.56 2.56 0 0 0 1.67-1.18 2.06 2.06 0 0 0 .14-1.18c-.06-.11-.22-.17-.47-.29Z\"/></svg>";
    var fmtPh360 = function(raw){
      var s = String(raw || "").trim(); if (!s) return "";
      var d = s.replace(/\D/g, ""); if (!d) return s;
      if (s.indexOf("+49") === 0) { var r = d.slice(2); return (/^(15|16|17)\d/.test(r) && r.length > 3) ? ("+49 " + r.slice(0,3) + " " + r.slice(3)) : ("+49 " + r); }
      if (/^(015|016|017)\d/.test(d) && d.length > 4) return d.slice(0,4) + " " + d.slice(4);
      if (d.indexOf("030") === 0 && d.length > 3) return "030 " + d.slice(3);
      return s;
    };
    html += "<div class=\"cg-v326-fb-list\">";
    filtered.forEach(function(c){
      var ph = analyzePhoneSafe(c.phone);
      var waRaw346 = String(c.whatsapp || c.phone || "").trim();
      var waPh346 = analyzePhoneSafe(waRaw346);
      var phDisp = fmtPh360(ph.formatted || c.phone || "");
      var waDisp = fmtPh360(waPh346.formatted || c.whatsapp || "");
      var phDig  = String(c.phone || "").replace(/\D/g, "");
      var waDig  = String(c.whatsapp || "").replace(/\D/g, "");
      var hasDiffWa = !!(waDig && waDig !== phDig);
      var carrierHtml = (ph && ph.carrier) ? (" <span class=\"cg-v360-carr\" style=\"background:" + escHtml(ph.carrier.bg) + ";color:" + escHtml(ph.carrier.fg) + "\">" + escHtml(ph.carrier.label) + "</span>") : "";
      var waCarrHtml  = (waPh346 && waPh346.carrier) ? (" <span class=\"cg-v360-carr\" style=\"background:" + escHtml(waPh346.carrier.bg) + ";color:" + escHtml(waPh346.carrier.fg) + "\">" + escHtml(waPh346.carrier.label) + "</span>") : "";
      var isExp = !!v360ExpMap[c.id];
      var detRows = "";
      if (phDisp) {
        detRows += "<div class=\"cg-v360-drow\"><span class=\"cg-v360-dlbl\">\uD83D\uDCDE " + escHtml(v360Lbl.tel) + "</span><span class=\"cg-v360-dval\"><a class=\"cg-v360-tel-link\" href=\"tel:" + escHtml(String(c.phone || "").replace(/[^\d+]/g, "")) + "\">" + escHtml(phDisp) + "</a>" + carrierHtml + "</span></div>";
      }
      if (hasDiffWa || (!phDisp && waDisp)) {
        detRows += "<div class=\"cg-v360-drow\"><span class=\"cg-v360-dlbl is-wa\">" + v360WaSvg + " " + escHtml(v360Lbl.wa) + "</span><span class=\"cg-v360-dval\">" + escHtml(waDisp) + waCarrHtml + "</span></div>";
      }
      if (c.address) {
        detRows += "<div class=\"cg-v360-drow is-full\"><span class=\"cg-v360-dlbl\">\uD83D\uDCCD " + escHtml(v360Lbl.addr) + "</span><span class=\"cg-v360-dval\">" + escHtml(c.address) + "</span></div>";
      }
      
      if (c.customerNo) {
        detRows += "<div class=\"cg-v360-drow\"><span class=\"cg-v360-dlbl\">\uD83C\uDD94 " + escHtml(v360Lbl.cno) + "</span><span class=\"cg-v360-dval\">" + escHtml(c.customerNo) + "</span></div>";
      }
      if (c.email) {
        detRows += "<div class=\"cg-v360-drow\"><span class=\"cg-v360-dlbl\">\u2709\uFE0F " + escHtml(v360Lbl.mail) + "</span><span class=\"cg-v360-dval\">" + escHtml(c.email) + "</span></div>";
      }
      if (c.note) {
        detRows += "<div class=\"cg-v360-drow is-full\"><span class=\"cg-v360-dlbl\">\uD83D\uDCDD " + escHtml(v360Lbl.note) + "</span><span class=\"cg-v360-dval\">" + escHtml(c.note) + "</span></div>";
      }
      if (!detRows) {
        detRows = "<div class=\"cg-v360-dempty\">" + escHtml(v360Lbl.emptyDet) + "</div>";
      }
      var cHist455 = window.__cgV455CustHistory ? window.__cgV455CustHistory.computeForCustomer(c, st.dbAppointments, st.lang) : { count: 0, revenue: 0, revenueStr: "0,00 \u20AC", lastDate: "\u2014", entries: [] };
      var hLbl455 = window.__cgV455CustHistory ? window.__cgV455CustHistory.getLabels(st.lang) : { btnShowOne: "Historie", btnHideOne: "Ausblenden", kpiCount: "Auftr\u00E4ge", kpiRev: "Umsatz", kpiLast: "Letzter", emptyHist: "\u2014" };
      var oneHistMap455 = st.openCustHistIds || (st.openCustHistIds = {});
      var showThisHist455 = !!(st.showCustStats || oneHistMap455[c.id]);
      var histBoxHtml455 = "";
      if (showThisHist455) {
        var eRows455 = cHist455.entries.length
          ? cHist455.entries.map(function(en){
              return "<div class=\"cg-v455-hrow" + (en.done ? " is-done" : "") + "\"><span class=\"cg-v455-hdate\">" + escHtml(en.date) + "</span><span class=\"cg-v455-hscope\" title=\"" + escHtml(en.scope) + "\">" + escHtml(en.scope) + "</span><span class=\"cg-v455-hprice\">" + escHtml(en.price) + "</span></div>";
            }).join("")
          : ("<div class=\"cg-v455-hempty\">" + escHtml(hLbl455.emptyHist) + "</div>");
        histBoxHtml455 =
          "<div class=\"cg-v455-hbox\">" +
            "<div class=\"cg-v455-hkpis\">" +
              "<div class=\"cg-v455-hkpi\"><span>" + escHtml(hLbl455.kpiCount) + "</span><strong>" + cHist455.count + "</strong></div>" +
              "<div class=\"cg-v455-hkpi is-rev\"><span>" + escHtml(hLbl455.kpiRev) + "</span><strong>" + escHtml(cHist455.revenueStr) + "</strong></div>" +
              "<div class=\"cg-v455-hkpi\"><span>" + escHtml(hLbl455.kpiLast) + "</span><strong>" + escHtml(cHist455.lastDate) + "</strong></div>" +
            "</div>" +
            "<div class=\"cg-v455-hlist\">" + eRows455 + "</div>" +
          "</div>";
      }
      var histToggleBtn455 = !st.showCustStats
        ? ("<div class=\"cg-v455-hbtn-row\"><button type=\"button\" class=\"cg-v455-hbtn" + (oneHistMap455[c.id] ? " is-on" : "") + "\" data-chist-id=\"" + escHtml(c.id) + "\">\uD83D\uDCCA " + escHtml(oneHistMap455[c.id] ? hLbl455.btnHideOne : (hLbl455.btnShowOne + " (" + cHist455.count + ")")) + "</button></div>")
        : "";
      var cSt452 = window.__cgV452CustTools ? window.__cgV452CustTools.getStatusMeta(c.customerStatus, st.lang) : { id: "normal", ico: "", cls: "st-normal", label: "" }; var cAv452 = window.__cgV452CustTools ? window.__cgV452CustTools.avatarSvg(c.customerStatus) : ""; var cBdg452 = (cSt452.id !== "normal") ? (" <span class=\"cg-v452-stbdg " + cSt452.cls + "\">" + cSt452.ico + " " + escHtml(cSt452.label) + "</span>") : ""; var stEditLbl452 = st.lang === "tr" ? "M\u00FC\u015Fteri Durumu" : (st.lang === "en" ? "Customer Status" : "Kunden-Status"); detRows += "<div class=\"cg-v360-drow is-full\"><span class=\"cg-v360-dlbl\">\uD83C\uDFF7\uFE0F " + escHtml(stEditLbl452) + "</span><span class=\"cg-v360-dval\"><select class=\"cg-v452-cstatus-sel\" data-cg-sel-bound=\"1\" data-cstatus-id=\"" + escHtml(c.id) + "\">" + (window.__cgV452CustTools ? window.__cgV452CustTools.buildStatusOptions(cSt452.id, st.lang, false) : "") + "</select></span></div>"; html += "<div class=\"cg-v326-fb-item cg-v339-citem cg-v360-citem" + (isExp ? " is-exp" : "") + (cSt452.id === "blacklist" ? " is-blacklist-452" : "") + "\" data-cid=\"" + escHtml(c.id) + "\">" +
          "<div class=\"cg-v339-cmain cg-v360-chead\" role=\"button\" tabindex=\"0\" aria-expanded=\"" + (isExp ? "true" : "false") + "\">" +
            "<div class=\"cg-v339-cinfo cg-v360-cinfo\">" +
              "<span class=\"cg-v360-chev\" aria-hidden=\"true\">\u25B8</span>" +
              "<div class=\"cg-v360-ctext\">" +
                "<div class=\"cg-v339-cname cg-v452-cname\">" + cAv452 + "<span class=\"cg-v452-cnm-txt\">" + escHtml(c.customer || "\u2014") + "</span>" + cBdg452 + (c.customerNo ? (" <span class=\"cg-v339-cno\">" + escHtml(c.customerNo) + "</span>") : "") + "</div>" +
                
              "</div>" +
            "</div>" +
            "<div class=\"cg-v339-cright\">" +
              (st.showCustStats && cHist455 && cHist455.count > 0 ? ("<span class=\"cg-v326-badge cg-v455-hbadge\">" + cHist455.count + "\u00D7 \u00B7 " + escHtml(cHist455.revenueStr) + "</span>") : "") +
              "<button type=\"button\" class=\"cg-v326-mini is-pri cg-v339-cbtn\" data-cact=\"appt\">" + escHtml(tr.custActAppt) + "</button>" +
              ((waRaw346 || waPh346.formatted || ph.formatted) ? ("<button type=\"button\" class=\"cg-v326-mini cg-v339-cbtn cg-v339-cico cg-v347-cwa-btn" + (waRaw346.replace(/\D/g, "").length < 8 ? " is-incomplete" : "") + "\" data-cact=\"wa\" title=\"WhatsApp\" aria-label=\"WhatsApp\">" + v360WaSvg + "</button>") : "") +
              "<button type=\"button\" class=\"cg-v326-mini is-del cg-v339-cbtn cg-v339-cico\" data-cact=\"del\" title=\"" + escHtml(tr.dbActDel || "L\u00F6schen") + "\">" + escHtml(tr.dbActDel) + "</button>" +
            "</div>" +
          "</div>" +
          "<div class=\"cg-v360-cdetails\">" + detRows + histToggleBtn455 + histBoxHtml455 + "</div>" +
        "</div>";
    });
    html += "</div>";
    }

    pane.innerHTML = html;

    var sIn = pane.querySelector("#cgV327CustSearch");
    if (sIn) sIn.addEventListener("input", function(e){ st.searchCust = e.target.value; renderCustomersPane(); var el = pane.querySelector("#cgV327CustSearch"); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } });
    var saveCur = pane.querySelector("#cgV327SaveCurCust");
    if (saveCur) saveCur.addEventListener("click", async function(){
      saveCur.disabled = true;
      try { await autoSyncCustomerToDb(); toast(tr.custSavedOk); await refreshDbLists(false); }
      catch (err) { st.dbError = String((err && err.message) || err); renderCustomersPane(); }
    });
    var togNew = pane.querySelector("#cgV327ToggleNewCust");
    if (togNew) togNew.addEventListener("click", function(){ st.showNewCustForm = !st.showNewCustForm; renderCustomersPane(); });
    var ncCancel = pane.querySelector("#cgV327NcCancel");
    if (ncCancel) ncCancel.addEventListener("click", function(){ st.showNewCustForm = false; st.dbError = ""; renderCustomersPane(); });
    var ncSave = pane.querySelector("#cgV327NcSave");
    if (ncSave) ncSave.addEventListener("click", async function(){
      var fn = ((pane.querySelector("#cgV327NcFirst") || {}).value || "").trim();
      var ln = ((pane.querySelector("#cgV327NcLast")  || {}).value || "").trim();
      var nm = [fn, ln].filter(Boolean).join(" ");
      var ph = ((pane.querySelector("#cgV327NcPhone") || {}).value || "").trim();
      var wa = ((pane.querySelector("#cgV327NcWa")    || {}).value || "").trim() || ph;
      var stStr = ((pane.querySelector("#cgV327NcAddr") || {}).value || "").trim();
      var zp = ((pane.querySelector("#cgV327NcZip")   || {}).value || "").trim();
      var ct = ((pane.querySelector("#cgV327NcCity")  || {}).value || "").trim();
      var em = ((pane.querySelector("#cgV327NcEmail") || {}).value || "").trim();
      var nt = ((pane.querySelector("#cgV327NcNote")  || {}).value || "").trim();
      if (!nm && !ph) {
        st.dbError = tr.addrNeedData || "Bitte Name oder Telefonnummer eingeben.";
        renderCustomersPane();
        return;
      }
      var fullAddr = [stStr, [zp, ct].filter(Boolean).join(" ")].filter(Boolean).join(", ");
      ncSave.disabled = true;
      st.dbError = "";
      try {
        await db.saveCustomer({
          customer: nm || ph,
          firstName: fn,
          lastName: ln,
          phone: ph,
          whatsapp: wa,
          street: stStr,
          zip: zp,
          city: ct,
          address: fullAddr,
          email: em,
          note: nt,
          lang: st.lang
        });
        st.showNewCustForm = false;
        toast(tr.custSavedOk);
        await refreshDbLists(false);
      } catch (err) {
        ncSave.disabled = false;
        st.dbError = String((err && err.message) || err);
        renderCustomersPane();
      }
    });
    var pdfB = pane.querySelector("#cgV344CustPdfBtn");
    var xlsB = pane.querySelector("#cgV453CustExcelBtn");
    if (xlsB) xlsB.addEventListener("click", function(){
      if (typeof window.cgExportCustomersExcel === "function") {
        window.cgExportCustomersExcel(filtered.length ? filtered : st.dbCustomers, st.lang, !!st.showCustStats, st.dbAppointments);
      }
    });
    if (pdfB) pdfB.addEventListener("click", function(){
      if (typeof window.cgOpenCustomerPdfWindow === "function") {
        window.cgOpenCustomerPdfWindow(filtered.length ? filtered : st.dbCustomers, st.lang, st.searchCust, st.dbAppointments);
      }
    });
    var refB = pane.querySelector("#cgV327CustRef");
    if (refB) refB.addEventListener("click", function(){ refreshDbLists(false); });
    var outB = pane.querySelector("#cgV327CustOut");
    if (outB) outB.addEventListener("click", async function(){ await db.signOut(); st.dbCustomers = []; st.dbAppointments = []; renderActiveDbPane(); updateTabCounts(); });

    pane.querySelectorAll(".cg-v326-fb-item").forEach(function(card){
      var head360 = card.querySelector(".cg-v360-chead");
      if (head360) {
        var doToggle360 = function(ev){
          if (ev && ev.target && ev.target.closest && ev.target.closest("button, a")) return;
          var cid360 = card.getAttribute("data-cid");
          var expNow = !card.classList.contains("is-exp");
          card.classList.toggle("is-exp", expNow);
          head360.setAttribute("aria-expanded", expNow ? "true" : "false");
          st.expandedCustIds = st.expandedCustIds || {};
          if (expNow) st.expandedCustIds[cid360] = true; else delete st.expandedCustIds[cid360];
        };
        head360.addEventListener("click", doToggle360);
        head360.addEventListener("keydown", function(ev){ if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); doToggle360(ev); } });
      }
      var id = card.getAttribute("data-cid");
      var rec = st.dbCustomers.find(function(x){ return x.id === id; });
      if (!rec) return;
      card.querySelector("[data-cact='appt']").addEventListener("click", function(){
        loadCustomerIntoEditor(rec);
        renderModalUi();
        toast(tr.dbLoadedToast);
      });
      var waB = card.querySelector("[data-cact='wa']");
      if (waB) waB.addEventListener("click", function(){
        var rawWa347 = String(rec.whatsapp || rec.phone || "").trim();
        var p = normalizeWaPhone(rawWa347);
        var dig347 = String(p || "").replace(/\D/g, "");
        if (dig347.length < 8) {
          var waWarn = (st.lang === "tr")
            ? "L\u00FCtfen ge\u00E7erli bir WhatsApp/telefon numaras\u0131 girin (en az 8 rakam)."
            : ((st.lang === "en")
              ? "Please enter a valid WhatsApp/phone number (at least 8 digits)."
              : "Bitte vollst\u00E4ndige WhatsApp-/Telefonnummer eingeben (mind. 8 Ziffern).");
          toast(waWarn);
          return;
        }
        window.open("https://wa.me/" + p, "_blank", "noopener,noreferrer");
      });
      card.querySelector("[data-cact='del']").addEventListener("click", async function(){
        if (!(await window.cgConfirmDialog(tr.dbConfirmDelCust))) return;
        try { await db.deleteRecord(rec.id); toast(tr.dbDeletedOk); await refreshDbLists(false); }
        catch (err) { st.dbError = String((err && err.message) || err); renderCustomersPane(); }
      });
    });
  
    var hsChk455 = pane.querySelector("#cgV455ShowCustStatsChk");
    if (hsChk455) {
      hsChk455.addEventListener("change", function(){
        st.showCustStats = !!hsChk455.checked;
        renderCustomersPane();
      });
    }
    pane.querySelectorAll("[data-chist-id]").forEach(function(btn){
      btn.addEventListener("click", function(e){
        e.stopPropagation();
        var cidH = btn.getAttribute("data-chist-id") || "";
        st.openCustHistIds = st.openCustHistIds || {};
        if (st.openCustHistIds[cidH]) delete st.openCustHistIds[cidH];
        else st.openCustHistIds[cidH] = true;
        renderCustomersPane();
      });
    });
    var sf452 = pane.querySelector("#cgV327CustStatusFilter");
    if (sf452) {
      sf452.addEventListener("change", function(){
        st.custStatusFilter = sf452.value || "all";
        renderCustomersPane();
      });
    }
    pane.querySelectorAll(".cg-v452-cstatus-sel").forEach(function(sel){
      sel.addEventListener("click", function(e){ e.stopPropagation(); });
      sel.addEventListener("change", async function(e){
        e.stopPropagation();
        var cid = sel.getAttribute("data-cstatus-id") || "";
        var nextSt = sel.value || "normal";
        var targetRec = null;
        for (var ci = 0; ci < st.dbCustomers.length; ci++) {
          if (String(st.dbCustomers[ci].id) === String(cid)) { targetRec = st.dbCustomers[ci]; break; }
        }
        if (!targetRec) return;
        targetRec.customerStatus = nextSt;
        sel.disabled = true;
        try {
          if (db && typeof db.saveCustomer === "function") {
            await db.saveCustomer(Object.assign({}, targetRec, { customerStatus: nextSt }));
          }
          var metaMsg = window.__cgV452CustTools ? window.__cgV452CustTools.getStatusMeta(nextSt, st.lang) : { ico: "", label: nextSt };
          toast("\u2705 " + (targetRec.customer || "Kunde") + " \u2192 " + metaMsg.ico + " " + metaMsg.label);
        } finally {
          sel.disabled = false;
          renderCustomersPane();
        }
      });
    });
  }

  function renderSavedAppointmentsPane(){
    var m = document.getElementById("cgV323ApptModal");
    if (!m) return;
    var pane = m.querySelector("#cgV326SavedPane");
    if (!pane) return;
    var tr = I18N[st.lang] || I18N.de;
    var db = getDb();
    var auth = db ? db.getAuthStatus() : { signedIn: false };

    if (!auth.signedIn) { renderDbLoginBox(pane, tr); return; }

    var lg = (st.lang === "tr" || st.lang === "en") ? st.lang : "de";
    var ui361 = (lg === "tr")
      ? { pdfAll: "PDF", waAll: "Liste", waAllTip: "T\u00FCm listeyi WhatsApp ile g\u00F6nder", pdfAllTip: "T\u00FCm randevular\u0131 A4 yazd\u0131r / PDF", waOneTip: "Bu randevuyu WhatsApp ile g\u00F6nder", pdfOneTip: "Bu randevuyu yaz\u0131d\u0131r / PDF", loadTip: "D\u00FCzenleyiciye y\u00FCkle", pngTip: "PNG \u00F6nizleme", doneTip: "Tamamland\u0131 i\u015Faretle", reopenTip: "Tekrar a\u00E7", today: "Bug\u00FCn", tomorrow: "Yar\u0131n", noDate: "Tarih belirtilmedi", lblType: "T\u00FCr", lblDate: "Tarih & Saat", lblTel: "Telefon", lblWa: "WhatsApp", lblAddr: "Adres", lblScope: "\u0130\u015F / Kapsam", lblDeliv: "Teslimat", lblPrice: "Fiyat", lblCno: "M\u00FC\u015Fteri No", lblNote: "Not", waCopied: "Randevu listesi kopyaland\u0131 & WhatsApp a\u00E7\u0131l\u0131yor...", waOneCopied: "Randevu kopyaland\u0131 & WhatsApp a\u00E7\u0131l\u0131yor..." }
      : ((lg === "en")
        ? { pdfAll: "PDF", waAll: "List", waAllTip: "Send full appointment list via WhatsApp", pdfAllTip: "Print / Save all appointments as A4 PDF", waOneTip: "Send this appointment via WhatsApp", pdfOneTip: "Print / Save this appointment as PDF", loadTip: "Load into editor", pngTip: "PNG preview", doneTip: "Mark done", reopenTip: "Reopen", today: "Today", tomorrow: "Tomorrow", noDate: "No date set", lblType: "Type", lblDate: "Date & Time", lblTel: "Phone", lblWa: "WhatsApp", lblAddr: "Address", lblScope: "Order / Scope", lblDeliv: "Delivery", lblPrice: "Price", lblCno: "Customer No.", lblNote: "Note", waCopied: "Schedule copied & opening WhatsApp...", waOneCopied: "Appointment copied & opening WhatsApp..." }
        : { pdfAll: "PDF", waAll: "Liste", waAllTip: "Alle Termine sortiert per WhatsApp senden", pdfAllTip: "Alle Termine auf A4 drucken / PDF", waOneTip: "Diesen Termin per WhatsApp senden", pdfOneTip: "Diesen Termin drucken / PDF", loadTip: "In Editor laden", pngTip: "PNG-Vorschau", doneTip: "Als erledigt markieren", reopenTip: "Wieder \u00F6ffnen", today: "Heute", tomorrow: "Morgen", noDate: "Ohne Datum", lblType: "Terminart", lblDate: "Datum & Zeit", lblTel: "Telefon", lblWa: "WhatsApp", lblAddr: "Adresse", lblScope: "Auftrag / Umfang", lblDeliv: "R\u00FCckgabe / Lieferung", lblPrice: "Preis", lblCno: "Kunden-Nr.", lblNote: "Notiz", waCopied: "Terminliste kopiert & WhatsApp wird ge\u00F6ffnet...", waOneCopied: "Termin kopiert & WhatsApp wird ge\u00F6ffnet..." });

    var waSvg361 = "<svg viewBox=\"0 0 24 24\" width=\"13\" height=\"13\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.98-1.52A9.94 9.94 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.95.9.9-2.88-.2-.31a8.2 8.2 0 1 1 6.73 3.62Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8s-.39-.12-.56.12-.64.8-.78.96-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.36 7.36 0 0 1-1.36-1.7c-.14-.24-.01-.37.1-.49.11-.11.25-.29.37-.43s.17-.25.25-.41.04-.31-.02-.43-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.82 4.82 0 0 0 1.01 2.56 11.02 11.02 0 0 0 4.23 3.74 14.2 14.2 0 0 0 1.41.52 3.4 3.4 0 0 0 1.56.1 2.56 2.56 0 0 0 1.67-1.18 2.06 2.06 0 0 0 .14-1.18c-.06-.11-.22-.17-.47-.29Z\"/></svg>";

    var extractZip361 = function(it){
      var z = String(it.zip || "").trim();
      if (/^\d{5}$/.test(z)) return z;
      var mt = String(it.address || "").match(/\b(\d{5})\b/);
      return mt ? mt[1] : "";
    };
    var timeMin361 = function(it){
      var s = (it.includeTime === false) ? "" : String(it.slot || "").trim();
      var mt = s.match(/(\d{1,2})\s*[:.]\s*(\d{2})/);
      if (mt) return (parseInt(mt[1], 10) * 60) + parseInt(mt[2], 10);
      var mt2 = s.match(/\b(\d{1,2})\s*(?:uhr|h)\b/i);
      if (mt2) return parseInt(mt2[1], 10) * 60;
      return 9999;
    };
    var dateKey361 = function(it){
      var d = (it.includeDate === false) ? "" : String(it.dateIso || "").trim();
      return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : "9999-99-99";
    };
    var fmtPh361 = function(raw){
      var s = String(raw || "").trim(); if (!s) return "";
      var d = s.replace(/\D/g, ""); if (!d) return s;
      if (s.indexOf("+49") === 0) { var r = d.slice(2); return (/^(15|16|17)\d/.test(r) && r.length > 3) ? ("+49 " + r.slice(0,3) + " " + r.slice(3)) : ("+49 " + r); }
      if (/^(015|016|017)\d/.test(d) && d.length > 4) return d.slice(0,4) + " " + d.slice(4);
      if (d.indexOf("030") === 0 && d.length > 3) return "030 " + d.slice(3);
      return s;
    };
    var formatDayHeading361 = function(iso){
      if (!iso || iso === "9999-99-99") return { label: ui361.noDate, tag: "" };
      var p = iso.split("-");
      var dt = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
      var now = new Date();
      var todayIso = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
      var tmr = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      var tmrIso = tmr.getFullYear() + "-" + String(tmr.getMonth() + 1).padStart(2, "0") + "-" + String(tmr.getDate()).padStart(2, "0");
      var loc = lg === "tr" ? "tr-TR" : (lg === "en" ? "en-GB" : "de-DE");
      var lbl = iso;
      try {
        lbl = dt.toLocaleDateString(loc, { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" });
      } catch (_) {}
      var tag = (iso === todayIso) ? ui361.today : ((iso === tmrIso) ? ui361.tomorrow : "");
      return { label: lbl, tag: tag };
    };

    var q = st.searchAppt.trim().toLowerCase();
    var filtered = st.dbAppointments.filter(function(it){
      if (st.dbFilter === "open" && it.done) return false;
      if (st.dbFilter === "done" && !it.done) return false;
      if (!q) return true;
      var hay = [it.customer, it.customerNo, it.phone, it.whatsapp, it.address, it.dateIso, it.slot, it.scopeText].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    /* Automatische Sortierung: 1. Datum -> 2. Uhrzeit -> 3. Postleitzahl (PLZ) -> 4. Name */
    filtered.sort(function(a, b){
      var da = dateKey361(a), dbK = dateKey361(b);
      if (da !== dbK) return da < dbK ? -1 : 1;
      var ta = timeMin361(a), tb = timeMin361(b);
      if (ta !== tb) return ta - tb;
      var za = extractZip361(a) || "99999", zb = extractZip361(b) || "99999";
      if (za !== zb) return za < zb ? -1 : 1;
      return String(a.customer || "").localeCompare(String(b.customer || ""));
    });

    var doneCount = st.dbAppointments.filter(function(it){ return !!it.done; }).length;
    var expMap = st.expandedApptIds || (st.expandedApptIds = {});

    var html =
      "<div class=\"cg-v326-fb-bar\">" +
        "<div class=\"cg-v323-pills\">" +
          "<button type=\"button\" class=\"cg-v323-pill" + (st.dbFilter === "all" ? " is-on" : "") + "\" data-dbfilt=\"all\">" + escHtml(tr.dbFilterAll) + " (" + st.dbAppointments.length + ")</button>" +
          "<button type=\"button\" class=\"cg-v323-pill" + (st.dbFilter === "open" ? " is-on" : "") + "\" data-dbfilt=\"open\">" + escHtml(tr.dbFilterOpen) + "</button>" +
          "<button type=\"button\" class=\"cg-v323-pill" + (st.dbFilter === "done" ? " is-on" : "") + "\" data-dbfilt=\"done\">" + escHtml(tr.dbFilterDone) + " (" + doneCount + ")</button>" +
        "</div>" +
        "<div class=\"cg-v323-pills cg-v361-top-tools\">" +
          "<button type=\"button\" class=\"cg-v326-mini cg-v361-pdf-all\" id=\"cgV361ApptAllPdfBtn\" title=\"" + escHtml(ui361.pdfAllTip) + "\">\uD83D\uDDA8\uFE0F " + escHtml(ui361.pdfAll) + "</button>" +
          "<button type=\"button\" class=\"cg-v326-mini cg-v361-wa-all\" id=\"cgV361ApptAllWaBtn\" title=\"" + escHtml(ui361.waAllTip) + "\">" + waSvg361 + " " + escHtml(ui361.waAll) + "</button>" +
          "<button type=\"button\" class=\"cg-v326-mini\" id=\"cgV326DbRefresh\" title=\"" + escHtml(tr.dbRefreshBtn) + "\">" + escHtml(tr.dbRefreshBtn) + "</button>" +
          (doneCount > 0 ? ("<button type=\"button\" class=\"cg-v326-mini is-del\" id=\"cgV326DbClearDone\">" + escHtml(tr.dbClearDoneBtn) + "</button>") : "") +
          "<button type=\"button\" class=\"cg-v326-mini\" id=\"cgV326DbLogout\">" + escHtml(tr.dbLogoutBtn) + "</button>" +
        "</div>" +
      "</div>" +
      "<input type=\"search\" class=\"cg-v323-in\" id=\"cgV327ApptSearch\" value=\"" + escHtml(st.searchAppt) + "\" placeholder=\"" + escHtml(tr.dbSearchApptPh) + "\">";

    if (st.dbError) html += "<div class=\"cg-v326-err\">" + escHtml(st.dbError) + "</div>";
    if (st.dbLoading) {
      html += "<div class=\"cg-v323-sec\" style=\"text-align:center;font-weight:800;font-size:12px\">\u23F3 Lade Termine...</div>";
    } else if (!filtered.length) {
      html += "<div class=\"cg-v323-sec\" style=\"text-align:center;color:#64748b;font-weight:700;font-size:12px\">" + escHtml(tr.dbEmpty) + "</div>";
    } else {
      /* Nach Tag gruppieren (kompakte Tages-Kategorie) */
      var groups = [], gMap = {};
      filtered.forEach(function(it){
        var dk = dateKey361(it);
        if (!gMap[dk]) { gMap[dk] = { key: dk, items: [] }; groups.push(gMap[dk]); }
        gMap[dk].items.push(it);
      });

      html += "<div class=\"cg-v326-fb-list cg-v361-alist\">";
      groups.forEach(function(grp){
        var dh = formatDayHeading361(grp.key);
        html +=
          "<div class=\"cg-v361-day-hdr" + (dh.tag ? " is-hl" : "") + "\">" +
            "<span class=\"cg-v361-day-lbl\">\uD83D\uDCC5 " + escHtml(dh.label) +
              (dh.tag ? (" <span class=\"cg-v361-day-tag\">" + escHtml(dh.tag) + "</span>") : "") +
            "</span>" +
            "<span class=\"cg-v361-day-cnt\">" + grp.items.length + "</span>" +
          "</div>";

        grp.items.forEach(function(it){
          var ph = analyzePhoneSafe(it.phone);
          var waRaw = String(it.whatsapp || "").trim();
          var waPh = waRaw ? analyzePhoneSafe(waRaw) : null;
          var phDisp = fmtPh361((ph && ph.formatted) || it.phone || "");
          var waDisp = fmtPh361((waPh && waPh.formatted) || waRaw);
          var phDig = String(it.phone || "").replace(/\D/g, "");
          var waDig = waRaw.replace(/\D/g, "");
          var hasDiffWa = !!(waDig && waDig !== phDig);
          var dtStr = (it.includeDate !== false && it.dateIso) ? (formatDateHuman(it.dateIso, st.lang) || it.dateIso) : "";
          var tmStr = (it.includeTime !== false && it.slot) ? it.slot : "";
          var zipStr = extractZip361(it);
          var delivStr = buildDeliveryDisplay(tr, it);
          var typeW = (tr.types && tr.types[it.apptType]) || it.apptType || "";
          var carrierHtml = (ph && ph.carrier) ? (" <span class=\"cg-v360-carr\" style=\"background:" + escHtml(ph.carrier.bg) + ";color:" + escHtml(ph.carrier.fg) + "\">" + escHtml(ph.carrier.label) + "</span>") : "";
          var waCarrHtml  = (waPh && waPh.carrier) ? (" <span class=\"cg-v360-carr\" style=\"background:" + escHtml(waPh.carrier.bg) + ";color:" + escHtml(waPh.carrier.fg) + "\">" + escHtml(waPh.carrier.label) + "</span>") : "";
          var isExp = !!expMap[it.id];

          var detRows = "";
          if (typeW) detRows += "<div class=\"cg-v361-drow\"><span class=\"cg-v361-dlbl\">\uD83D\uDCCB " + escHtml(ui361.lblType) + "</span><span class=\"cg-v361-dval\">" + escHtml(typeW) + " \u00B7 <b style=\"color:" + (it.done ? "#64748b" : "#dc2626") + "\">" + escHtml(it.done ? tr.dbStatusDone : tr.dbStatusOpen) + "</b></span></div>";
          if (dtStr || tmStr) detRows += "<div class=\"cg-v361-drow\"><span class=\"cg-v361-dlbl\">\uD83D\uDCC5 " + escHtml(ui361.lblDate) + "</span><span class=\"cg-v361-dval\">" + escHtml([dtStr, tmStr].filter(Boolean).join(" \u00B7 ")) + "</span></div>";
          if (phDisp) detRows += "<div class=\"cg-v361-drow\"><span class=\"cg-v361-dlbl\">\uD83D\uDCDE " + escHtml(ui361.lblTel) + "</span><span class=\"cg-v361-dval\"><a class=\"cg-v360-tel-link\" href=\"tel:" + escHtml(String(it.phone || "").replace(/[^\d+]/g, "")) + "\">" + escHtml(phDisp) + "</a>" + carrierHtml + "</span></div>";
          if (hasDiffWa) detRows += "<div class=\"cg-v361-drow\"><span class=\"cg-v361-dlbl is-wa\">" + waSvg361 + " " + escHtml(ui361.lblWa) + "</span><span class=\"cg-v361-dval\">" + escHtml(waDisp) + waCarrHtml + "</span></div>";
          if (it.address) detRows += "<div class=\"cg-v361-drow is-full\"><span class=\"cg-v361-dlbl\">\uD83D\uDCCD " + escHtml(ui361.lblAddr) + "</span><span class=\"cg-v361-dval\">" + escHtml(it.address) + "</span></div>";
          if (it.scopeText) detRows += "<div class=\"cg-v361-drow is-full\"><span class=\"cg-v361-dlbl\">\uD83E\uDDF6 " + escHtml(ui361.lblScope) + "</span><span class=\"cg-v361-dval\">" + escHtml(it.scopeText) + "</span></div>";
          if (delivStr) detRows += "<div class=\"cg-v361-drow\"><span class=\"cg-v361-dlbl\">\uD83D\uDCE6 " + escHtml(ui361.lblDeliv) + "</span><span class=\"cg-v361-dval\">" + escHtml(delivStr) + "</span></div>";
          if (it.priceStr) detRows += "<div class=\"cg-v361-drow\"><span class=\"cg-v361-dlbl\">\uD83D\uDCB6 " + escHtml(ui361.lblPrice) + "</span><span class=\"cg-v361-dval\">" + escHtml(it.priceStr) + "</span></div>";
          if (it.customerNo) detRows += "<div class=\"cg-v361-drow\"><span class=\"cg-v361-dlbl\">\uD83C\uDD94 " + escHtml(ui361.lblCno) + "</span><span class=\"cg-v361-dval\">" + escHtml(it.customerNo) + "</span></div>";
          if (it.note) detRows += "<div class=\"cg-v361-drow is-full\"><span class=\"cg-v361-dlbl\">\uD83D\uDCDD " + escHtml(ui361.lblNote) + "</span><span class=\"cg-v361-dval\">" + escHtml(it.note) + "</span></div>";

          html +=
            "<div class=\"cg-v326-fb-item cg-v361-aitem" + (it.done ? " is-done" : "") + (isExp ? " is-exp" : "") + "\" data-dbid=\"" + escHtml(it.id) + "\">" +
              "<div class=\"cg-v361-ahead\" role=\"button\" tabindex=\"0\" aria-expanded=\"" + (isExp ? "true" : "false") + "\">" +
                "<div class=\"cg-v361-ainfo\">" +
                  "<span class=\"cg-v361-chev\" aria-hidden=\"true\">\u25B8</span>" +
                  (tmStr ? ("<span class=\"cg-v361-time\">\uD83D\uDD52 " + escHtml(tmStr) + "</span>") : "") +
                  "<span class=\"cg-v361-aname\">" + escHtml(it.customer || "\u2014") + "</span>" +
                  (zipStr ? ("<span class=\"cg-v361-zip\">" + escHtml(zipStr) + "</span>") : "") +
                  "<span class=\"cg-v361-dot" + (it.done ? " is-done" : "") + "\" title=\"" + escHtml(it.done ? tr.dbStatusDone : tr.dbStatusOpen) + "\"></span>" +
                "</div>" +
                "<div class=\"cg-v361-aacts\">" +
                  "<button type=\"button\" class=\"cg-v326-mini cg-v361-ibtn\" data-dbact=\"load\" title=\"" + escHtml(ui361.loadTip) + "\">\u270F\uFE0F</button>" +
                  "<button type=\"button\" class=\"cg-v326-mini cg-v361-ibtn\" data-dbact=\"png\" title=\"" + escHtml(ui361.pngTip) + "\">\uD83D\uDDBC\uFE0F</button>" +
                  "<button type=\"button\" class=\"cg-v326-mini cg-v361-ibtn is-wa\" data-dbact=\"wa\" title=\"" + escHtml(ui361.waOneTip) + "\" aria-label=\"WhatsApp\">" + waSvg361 + "</button>" +
                  "<button type=\"button\" class=\"cg-v326-mini cg-v361-ibtn is-pdf\" data-dbact=\"pdf\" title=\"" + escHtml(ui361.pdfOneTip) + "\" aria-label=\"PDF\">\uD83D\uDDA8\uFE0F</button>" +
                  "<button type=\"button\" class=\"cg-v326-mini cg-v361-ibtn" + (it.done ? " is-reopen" : " is-donebtn") + "\" data-dbact=\"done\" title=\"" + escHtml(it.done ? ui361.reopenTip : ui361.doneTip) + "\">" + (it.done ? "\u21BA" : "\u2713") + "</button>" +
                  "<button type=\"button\" class=\"cg-v326-mini is-del cg-v361-ibtn\" data-dbact=\"del\" title=\"" + escHtml(tr.dbActDel) + "\">\uD83D\uDDD1\uFE0F</button>" +
                "</div>" +
              "</div>" +
              "<div class=\"cg-v361-adetails\">" + detRows + "</div>" +
            "</div>";
        });
      });
      html += "</div>";
    }

    pane.innerHTML = html;

    var sIn = pane.querySelector("#cgV327ApptSearch");
    if (sIn) sIn.addEventListener("input", function(e){ st.searchAppt = e.target.value; renderSavedAppointmentsPane(); var el = pane.querySelector("#cgV327ApptSearch"); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } });
    pane.querySelectorAll("[data-dbfilt]").forEach(function(b){
      b.addEventListener("click", function(){ st.dbFilter = b.getAttribute("data-dbfilt"); renderSavedAppointmentsPane(); });
    });

    /* Oben: PDF fuer alle gefilterten & sortierten Termine */
    var allPdfBtn = pane.querySelector("#cgV361ApptAllPdfBtn");
    if (allPdfBtn) allPdfBtn.addEventListener("click", function(){
      if (typeof window.cgOpenAppointmentsPdfWindow === "function") {
        window.cgOpenAppointmentsPdfWindow(filtered, st.lang, st.searchAppt);
      }
    });

    /* Oben: WhatsApp fuer gesamte sortierte Terminliste */
    var allWaBtn = pane.querySelector("#cgV361ApptAllWaBtn");
    if (allWaBtn) allWaBtn.addEventListener("click", function(){
      if (typeof window.cgBuildApptWhatsAppListText === "function") {
        var txt = window.cgBuildApptWhatsAppListText(filtered, st.lang);
        try { navigator.clipboard.writeText(txt); } catch (_) {}
        toast(ui361.waCopied);
        window.open("https://wa.me/?text=" + encodeURIComponent(txt), "_blank", "noopener,noreferrer");
      }
    });

    var refBtn = pane.querySelector("#cgV326DbRefresh");
    if (refBtn) refBtn.addEventListener("click", function(){ refreshDbLists(false); });
    var outBtn = pane.querySelector("#cgV326DbLogout");
    if (outBtn) outBtn.addEventListener("click", async function(){ await db.signOut(); st.dbAppointments = []; st.dbCustomers = []; renderActiveDbPane(); updateTabCounts(); });
    var clrBtn = pane.querySelector("#cgV326DbClearDone");
    if (clrBtn) clrBtn.addEventListener("click", async function(){
      if (!(await window.cgConfirmDialog(tr.dbConfirmClearDone))) return;
      var doneItems = st.dbAppointments.filter(function(x){ return !!x.done; });
      for (var i = 0; i < doneItems.length; i++) { try { await db.deleteRecord(doneItems[i].id); } catch (_) {} }
      toast(tr.dbDeletedOk);
      await refreshDbLists(false);
    });

    pane.querySelectorAll(".cg-v361-aitem").forEach(function(card){
      var id = card.getAttribute("data-dbid");
      var rec = st.dbAppointments.find(function(x){ return x.id === id; });
      if (!rec) return;

      var headEl = card.querySelector(".cg-v361-ahead");
      if (headEl) {
        var toggleCard = function(ev){
          if (ev && ev.target && ev.target.closest && ev.target.closest("button, a")) return;
          var nowExp = !card.classList.contains("is-exp");
          card.classList.toggle("is-exp", nowExp);
          headEl.setAttribute("aria-expanded", nowExp ? "true" : "false");
          st.expandedApptIds = st.expandedApptIds || {};
          if (nowExp) st.expandedApptIds[id] = true; else delete st.expandedApptIds[id];
        };
        headEl.addEventListener("click", toggleCard);
        headEl.addEventListener("keydown", function(ev){ if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggleCard(ev); } });
      }

      card.querySelector("[data-dbact='load']").addEventListener("click", function(){
        loadAppointmentIntoEditor(rec);
        renderModalUi();
        toast(tr.dbLoadedToast);
      });
      card.querySelector("[data-dbact='png']").addEventListener("click", function(){
        loadAppointmentIntoEditor(rec);
        renderModalUi();
        openApptPngPreview();
      });
      card.querySelector("[data-dbact='wa']").addEventListener("click", function(){
        var txt = (typeof window.cgBuildSingleApptWaText === "function") ? window.cgBuildSingleApptWaText(rec, st.lang) : "";
        try { if (txt) navigator.clipboard.writeText(txt); } catch (_) {}
        var p = normalizeWaPhone(rec.whatsapp || rec.phone);
        var dig = String(p || "").replace(/\D/g, "");
        toast(ui361.waOneCopied);
        var url = (dig.length >= 8)
          ? ("https://api.whatsapp.com/send?phone=" + p + "&text=" + encodeURIComponent(txt))
          : ("https://wa.me/?text=" + encodeURIComponent(txt));
        window.open(url, "_blank", "noopener,noreferrer");
      });
      card.querySelector("[data-dbact='pdf']").addEventListener("click", function(){
        if (typeof window.cgOpenSingleApptPdfWindow === "function") {
          window.cgOpenSingleApptPdfWindow(rec, st.lang);
        }
      });
      card.querySelector("[data-dbact='done']").addEventListener("click", async function(){
        try { await db.toggleDone(rec.id, !rec.done); await refreshDbLists(false); }
        catch (err) { st.dbError = String((err && err.message) || err); renderSavedAppointmentsPane(); }
      });
      card.querySelector("[data-dbact='del']").addEventListener("click", async function(){
        if (!(await window.cgConfirmDialog(tr.dbConfirmDelAppt))) return;
        try { await db.deleteRecord(rec.id); toast(tr.dbDeletedOk); await refreshDbLists(false); }
        catch (err) { st.dbError = String((err && err.message) || err); renderSavedAppointmentsPane(); }
      });
    });
  }

  function renderActiveDbPane(){
    if (st.activeTab === "customers") renderCustomersPane();
    else if (st.activeTab === "saved") renderSavedAppointmentsPane();
  }

  function loadCustomerSessionIntoState(sess){
    if (!sess) return;
    var b = getBridge();
    st.editingDbId    = "";
    st.selectedSessId = String(sess.id || sess.customerName || "");
    st.lang           = (b && typeof b.getLang === "function") ? b.getLang(sess) : detectLang();
    if (!I18N[st.lang]) st.lang = "de";
    st.customer       = String(sess.customerName || "").trim();
    st.customerNo     = String(sess.customerNo || "").trim();
    st.phone          = String(sess.customerPhone || "").trim();
    st.address        = (b && typeof b.getAddress === "function") ? String(b.getAddress(sess) || "").trim() : "";
    st.priceStr       = "";
    st.scopeText      = "";
    if (b && typeof b.getSummary === "function") {
      try {
        var sum = b.getSummary(sess, st.lang);
        if (sum) {
          if (sum.grand > 0 && typeof b.fmtMoney === "function") st.priceStr = b.fmtMoney(sum.grand, st.lang);
          st.scopeText = buildScopeFromSession(sess, sum, st.lang);
        }
      } catch (_) {}
    }
  }

  function renderSavedCustomerPills(m){
    var wrap = m.querySelector("#cgV324SavedCustWrap");
    var row  = m.querySelector("#cgV324SavedCustRow");
    if (!wrap || !row) return;
    var b = getBridge();
    var list = (b && typeof b.getAllSessions === "function") ? (b.getAllSessions() || []) : [];
    if (!list.length && b && typeof b.getSession === "function") {
      var one = b.getSession(); if (one) list = [one];
    }
    if (list.length <= 1 && !(list[0] && list[0].customerName)) {
      wrap.style.display = "none";
      return;
    }
    wrap.style.display = "block";
    row.innerHTML = "";
    list.forEach(function(sess, idx){
      var sid = String(sess.id || sess.customerName || idx);
      var lbl = (sess.customerName && sess.customerName.trim()) ? sess.customerName.trim() : ((I18N[st.lang] || I18N.de).custLbl + " #" + (idx + 1));
      var cnt = Array.isArray(sess.items) ? sess.items.length : 0;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cg-v323-pill is-cust" + (sid === st.selectedSessId ? " is-on" : "");
      btn.textContent = "\uD83D\uDC64 " + lbl + (cnt ? (" (" + cnt + ")") : "");
      btn.addEventListener("click", function(){ loadCustomerSessionIntoState(sess); renderModalUi(); });
      row.appendChild(btn);
    });
  }

  function updatePhoneCarrierBadge(m){
    var pill = m.querySelector("#cgV324PhoneCarrier");
    if (!pill) return;
    var ph = analyzePhoneSafe(st.phone);
    if (ph && ph.carrier) {
      pill.textContent = ph.carrier.label;
      pill.style.background = ph.carrier.bg || "#0f172a";
      pill.style.color = ph.carrier.fg || "#ffffff";
      pill.style.display = "inline-block";
    } else {
      pill.style.display = "none";
    }
  }

  function renderModalUi(){
    var m = document.getElementById("cgV323ApptModal");
    if (!m) return;
    var tr = I18N[st.lang] || I18N.de;

    m.querySelector("#cgV323Title").textContent           = tr.modalTitle;
    m.querySelector("#cgV326TabForm").textContent         = tr.tabForm;
    updateTabCounts();

    m.querySelector("#cgV326TabForm").classList.toggle("is-on", st.activeTab === "form");
    m.querySelector("#cgV327TabCust").classList.toggle("is-on", st.activeTab === "customers");
    m.querySelector("#cgV326TabSaved").classList.toggle("is-on", st.activeTab === "saved");

    m.querySelector("#cgV326FormPane").style.display      = (st.activeTab === "form") ? "flex" : "none";
    m.querySelector("#cgV326FormFooter").style.display    = (st.activeTab === "form") ? "grid" : "none";
    m.querySelector("#cgV327CustPane").style.display      = (st.activeTab === "customers") ? "flex" : "none";
    m.querySelector("#cgV326SavedPane").style.display     = (st.activeTab === "saved") ? "flex" : "none";

    m.querySelector("#cgV324SavedCustLbl").textContent    = tr.savedCustLbl;
    m.querySelector("#cgV323TypeLbl").textContent         = tr.typeLbl;
    m.querySelector("#cgV323DateLbl").textContent         = tr.dateLbl;
    m.querySelector("#cgV324WithDateLbl").textContent     = tr.withDate;
    m.querySelector("#cgV323SlotLbl").textContent         = tr.slotLbl;
    m.querySelector("#cgV324WithTimeLbl").textContent     = tr.withTime;
    m.querySelector("#cgV324DelivSecLbl").textContent     = tr.delivSection;
    m.querySelector("#cgV324DelivDateLbl").textContent    = tr.delivDateLbl;
    m.querySelector("#cgV324DelivWithDateLbl").textContent = tr.withDate;
    m.querySelector("#cgV324DelivTimeLbl").textContent    = tr.delivTimeLbl;
    m.querySelector("#cgV324DelivWithTimeLbl").textContent = tr.withTime;
    m.querySelector("#cgV323CustLbl").textContent         = tr.custLbl;
    m.querySelector("#cgV323PhoneLbl").textContent        = tr.phoneLbl;
    m.querySelector("#cgV323AddrLbl").textContent         = tr.addrLbl;
    m.querySelector("#cgV327ScopeLbl").textContent        = tr.scopeLbl;
    m.querySelector("#cgV327WithScopeLbl").textContent    = tr.withScope;
    m.querySelector("#cgV327ScopeIn").placeholder         = tr.scopePh;
    m.querySelector("#cgV323PrevLbl").textContent         = tr.previewLbl;
    m.querySelector("#cgV323InclPriceLbl").textContent    = tr.inclPrice;
    m.querySelector("#cgV323InclCleanyLbl").textContent   = tr.inclCleany;
    m.querySelector("#cgV325PrepLbl").textContent         = (st.apptType === "pickup") ? tr.inclPrepPickup : tr.inclPrepOther;
    m.querySelector("#cgV326AutoCopyLbl").textContent     = tr.autoCopyLbl;
    m.querySelector("#cgV326AutoDbLbl").textContent       = tr.autoDbLbl;
    m.querySelector("#cgV323WaBtn").textContent           = tr.waSend;
    m.querySelector("#cgV323CpBtn").textContent           = tr.copyBtn;
    m.querySelector("#cgV323PngBtn").textContent          = tr.pngBtn;
    m.querySelector("#cgV326DbSaveBtn").textContent       = tr.dbSaveBtn;

    var qBtns = m.querySelectorAll("[data-qday]");
    qBtns[0].textContent = tr.qToday; qBtns[1].textContent = tr.qTomorrow; qBtns[2].textContent = tr.qDayAfter;
    qBtns.forEach(function(b){ b.disabled = !st.includeDate; });

    var dBtns = m.querySelectorAll("[data-dday]");
    dBtns[0].textContent = tr.delivPlus2; dBtns[1].textContent = tr.delivPlus3; dBtns[2].textContent = tr.delivPlus4;
    dBtns.forEach(function(b){ b.disabled = !st.delivWithDate; });

    m.querySelectorAll("[data-atype]").forEach(function(b){
      var k = b.getAttribute("data-atype");
      b.textContent = tr.types[k] || k;
      b.classList.toggle("is-on", k === st.apptType);
    });
    m.querySelectorAll("[data-alang]").forEach(function(b){ b.classList.toggle("is-on", b.getAttribute("data-alang") === st.lang); });
    m.querySelectorAll("[data-aslot]").forEach(function(b){
      b.classList.toggle("is-on", st.includeTime && b.getAttribute("data-aslot") === st.slot);
      b.disabled = !st.includeTime;
    });
    m.querySelectorAll("[data-dslot]").forEach(function(b){
      b.classList.toggle("is-on", st.delivWithTime && b.getAttribute("data-dslot") === st.delivSlot);
      b.disabled = !st.delivWithTime;
    });

    m.querySelector("#cgV324WithDateChk").checked      = !!st.includeDate;
    m.querySelector("#cgV323DateIn").value             = st.dateIso;
    m.querySelector("#cgV323DateIn").disabled          = !st.includeDate;
    m.querySelector("#cgV324WithTimeChk").checked      = !!st.includeTime;
    m.querySelector("#cgV323SlotIn").value             = st.slot;
    m.querySelector("#cgV323SlotIn").disabled          = !st.includeTime;
    m.querySelector("#cgV323SlotIn").placeholder       = st.includeTime ? "08:00 \u2013 12:00" : tr.noTimeHint;

    m.querySelector("#cgV324DelivChk").checked         = !!st.includeDelivery;
    m.querySelector("#cgV324DelivBody").style.display  = st.includeDelivery ? "grid" : "none";
    m.querySelector("#cgV324DelivWithDateChk").checked = !!st.delivWithDate;
    m.querySelector("#cgV324DelivDateIn").value        = st.delivDateIso;
    m.querySelector("#cgV324DelivDateIn").disabled     = !st.delivWithDate;
    m.querySelector("#cgV324DelivWithTimeChk").checked = !!st.delivWithTime;
    m.querySelector("#cgV324DelivSlotIn").value        = st.delivSlot;
    m.querySelector("#cgV324DelivSlotIn").disabled     = !st.delivWithTime;

    m.querySelector("#cgV323CustIn").value        = st.customer;
    m.querySelector("#cgV323PhoneIn").value       = st.phone;
    m.querySelector("#cgV323AddrIn").value        = st.address;
    m.querySelector("#cgV327ScopeIn").value       = st.scopeText;
    m.querySelector("#cgV327ScopeIn").disabled    = !st.includeScope;
    m.querySelector("#cgV327ScopeChk").checked    = !!st.includeScope;
    m.querySelector("#cgV323PriceChk").checked    = !!st.includePrice;
    m.querySelector("#cgV323CleanyChk").checked   = !!st.includeCleany;
    m.querySelector("#cgV325PrepChk").checked     = !!st.includePrepInfo;
    m.querySelector("#cgV326AutoCopyChk").checked = !!st.autoDownloadCopy;
    m.querySelector("#cgV326AutoDbChk").checked   = !!st.autoSaveDb;
    m.querySelector("#cgV323PriceWrap").style.display = st.priceStr ? "inline-flex" : "none";

    updatePhoneCarrierBadge(m);
    renderSavedCustomerPills(m);

    var strip = m.querySelector("#cgV323CleanyStrip");
    if (strip) {
      strip.style.display = st.includeCleany ? "flex" : "none";
      strip.querySelector("b").textContent = tr.pngCleanyKicker;
      strip.querySelector("span").textContent = tr.pngCleanyL1 + " " + tr.pngCleanyL2;
    }

    m.querySelector("#cgV323MsgTa").value = buildMessage();
    renderActiveDbPane();
  }

  function ensureModal(){
    injectStyles();
    var m = document.getElementById("cgV323ApptModal");
    if (m) return m;
    m = document.createElement("div");
    m.id = "cgV323ApptModal";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    var cleanySrc = window.__CG_CLEANY_STANDING_DATA__ || "./assets/cleany_offer_standing.png?v=328";

    var mainSlotsHtml  = TIME_SLOTS.map(function(sl){ return "<button type=\"button\" class=\"cg-v323-pill\" data-aslot=\"" + sl + "\">" + sl + "</button>"; }).join("");
    var delivSlotsHtml = TIME_SLOTS.map(function(sl){ return "<button type=\"button\" class=\"cg-v323-pill\" data-dslot=\"" + sl + "\">" + sl + "</button>"; }).join("");

    m.innerHTML =
      "<div class=\"cg-v323-card\">" +
        "<div class=\"cg-v323-hd\">" +
          "<strong id=\"cgV323Title\"></strong>" +
          "<div style=\"display:flex;align-items:center;gap:4px\">" +
            "<button type=\"button\" class=\"cg-v323-pill is-lang\" data-alang=\"de\">DE</button>" +
            "<button type=\"button\" class=\"cg-v323-pill is-lang\" data-alang=\"tr\">TR</button>" +
            "<button type=\"button\" class=\"cg-v323-pill is-lang\" data-alang=\"en\">EN</button>" +
            "<button type=\"button\" class=\"cg-v323-x\" id=\"cgV323Close\" aria-label=\"Close\">\u2715</button>" +
          "</div>" +
        "</div>" +
        "<div class=\"cg-v326-tabs\">" +
          "<button type=\"button\" class=\"cg-v326-tab is-on\" id=\"cgV326TabForm\"></button>" +
          "<button type=\"button\" class=\"cg-v326-tab\" id=\"cgV327TabCust\"></button>" +
          "<button type=\"button\" class=\"cg-v326-tab\" id=\"cgV326TabSaved\"></button>" +
        "</div>" +
        "<div class=\"cg-v323-bd\" id=\"cgV326FormPane\">" +
          "<div id=\"cgV324SavedCustWrap\" class=\"cg-v323-sec\">" +
            "<span class=\"cg-v323-lbl\" id=\"cgV324SavedCustLbl\"></span>" +
            "<div class=\"cg-v323-pills\" id=\"cgV324SavedCustRow\"></div>" +
          "</div>" +
          "<div><span class=\"cg-v323-lbl\" id=\"cgV323TypeLbl\" style=\"margin-bottom:4px\"></span>" +
            "<div class=\"cg-v323-pills\">" +
              "<button type=\"button\" class=\"cg-v323-pill\" data-atype=\"pickup\"></button>" +
              "<button type=\"button\" class=\"cg-v323-pill\" data-atype=\"delivery\"></button>" +
              "<button type=\"button\" class=\"cg-v323-pill\" data-atype=\"onsite\"></button>" +
            "</div>" +
          "</div>" +
          "<div class=\"cg-v323-sec\">" +
            "<div class=\"cg-v323-row2\">" +
              "<div>" +
                "<div class=\"cg-v323-lbl-row\"><label class=\"cg-v323-lbl\" id=\"cgV323DateLbl\" for=\"cgV323DateIn\"></label>" +
                "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV324WithDateChk\" checked><span id=\"cgV324WithDateLbl\"></span></label></div>" +
                "<input type=\"date\" class=\"cg-v323-in\" id=\"cgV323DateIn\">" +
                "<div class=\"cg-v323-pills\" style=\"margin-top:5px\">" +
                  "<button type=\"button\" class=\"cg-v323-pill\" data-qday=\"0\"></button>" +
                  "<button type=\"button\" class=\"cg-v323-pill\" data-qday=\"1\"></button>" +
                  "<button type=\"button\" class=\"cg-v323-pill\" data-qday=\"2\"></button>" +
                "</div>" +
              "</div>" +
              "<div>" +
                "<div class=\"cg-v323-lbl-row\"><label class=\"cg-v323-lbl\" id=\"cgV323SlotLbl\" for=\"cgV323SlotIn\"></label>" +
                "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV324WithTimeChk\" checked><span id=\"cgV324WithTimeLbl\"></span></label></div>" +
                "<input type=\"text\" class=\"cg-v323-in\" id=\"cgV323SlotIn\" placeholder=\"08:00 \u2013 12:00\">" +
                "<div class=\"cg-v323-pills\" style=\"margin-top:5px\">" + mainSlotsHtml + "</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
          "<div class=\"cg-v323-sec\">" +
            "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV324DelivChk\"><span id=\"cgV324DelivSecLbl\"></span></label>" +
            "<div class=\"cg-v323-row2\" id=\"cgV324DelivBody\" style=\"display:none;margin-top:3px\">" +
              "<div>" +
                "<div class=\"cg-v323-lbl-row\"><label class=\"cg-v323-lbl\" id=\"cgV324DelivDateLbl\" for=\"cgV324DelivDateIn\"></label>" +
                "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV324DelivWithDateChk\" checked><span id=\"cgV324DelivWithDateLbl\"></span></label></div>" +
                "<input type=\"date\" class=\"cg-v323-in\" id=\"cgV324DelivDateIn\">" +
                "<div class=\"cg-v323-pills\" style=\"margin-top:5px\">" +
                  "<button type=\"button\" class=\"cg-v323-pill\" data-dday=\"2\"></button>" +
                  "<button type=\"button\" class=\"cg-v323-pill\" data-dday=\"3\"></button>" +
                  "<button type=\"button\" class=\"cg-v323-pill\" data-dday=\"4\"></button>" +
                "</div>" +
              "</div>" +
              "<div>" +
                "<div class=\"cg-v323-lbl-row\"><label class=\"cg-v323-lbl\" id=\"cgV324DelivTimeLbl\" for=\"cgV324DelivSlotIn\"></label>" +
                "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV324DelivWithTimeChk\"><span id=\"cgV324DelivWithTimeLbl\"></span></label></div>" +
                "<input type=\"text\" class=\"cg-v323-in\" id=\"cgV324DelivSlotIn\" placeholder=\"08:00 \u2013 12:00\">" +
                "<div class=\"cg-v323-pills\" style=\"margin-top:5px\">" + delivSlotsHtml + "</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
          "<div class=\"cg-v323-row2\">" +
            "<div><label class=\"cg-v323-lbl\" id=\"cgV323CustLbl\" for=\"cgV323CustIn\" style=\"margin-bottom:3px\"></label><input type=\"text\" class=\"cg-v323-in\" id=\"cgV323CustIn\"></div>" +
            "<div><label class=\"cg-v323-lbl\" id=\"cgV323PhoneLbl\" for=\"cgV323PhoneIn\" style=\"margin-bottom:3px\"></label>" +
              "<div class=\"cg-v323-phone-wrap\"><input type=\"tel\" class=\"cg-v323-in\" id=\"cgV323PhoneIn\" style=\"padding-right:70px\"><span class=\"cg-v323-carrier-pill\" id=\"cgV324PhoneCarrier\" style=\"display:none\"></span></div>" +
            "</div>" +
          "</div>" +
          "<div class=\"cg-v323-row2\">" +
            "<div><label class=\"cg-v323-lbl\" id=\"cgV323AddrLbl\" for=\"cgV323AddrIn\" style=\"margin-bottom:3px\"></label><input type=\"text\" class=\"cg-v323-in\" id=\"cgV323AddrIn\"></div>" +
            "<div>" +
              "<div class=\"cg-v323-lbl-row\"><label class=\"cg-v323-lbl\" id=\"cgV327ScopeLbl\" for=\"cgV327ScopeIn\"></label>" +
              "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV327ScopeChk\" checked><span id=\"cgV327WithScopeLbl\"></span></label></div>" +
              "<input type=\"text\" class=\"cg-v323-in\" id=\"cgV327ScopeIn\">" +
            "</div>" +
          "</div>" +
          "<div class=\"cg-v323-toggles\">" +
            "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV325PrepChk\" checked><span id=\"cgV325PrepLbl\"></span></label>" +
            "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV323CleanyChk\" checked><span id=\"cgV323InclCleanyLbl\"></span></label>" +
            "<label class=\"cg-v323-chk\" id=\"cgV323PriceWrap\"><input type=\"checkbox\" id=\"cgV323PriceChk\" checked><span id=\"cgV323InclPriceLbl\"></span></label>" +
            "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV326AutoCopyChk\" checked><span id=\"cgV326AutoCopyLbl\"></span></label>" +
            "<label class=\"cg-v323-chk\"><input type=\"checkbox\" id=\"cgV326AutoDbChk\"><span id=\"cgV326AutoDbLbl\"></span></label>" +
          "</div>" +
          "<div class=\"cg-v323-cleany-strip\" id=\"cgV323CleanyStrip\">" +
            "<div class=\"cg-v323-cleany-txt\"><b></b><span></span></div>" +
            "<img src=\"" + cleanySrc + "\" alt=\"Cleany\" onerror=\"this.style.display='none'\">" +
          "</div>" +
          "<div><label class=\"cg-v323-lbl\" id=\"cgV323PrevLbl\" for=\"cgV323MsgTa\" style=\"margin-bottom:3px\"></label><textarea class=\"cg-v323-ta\" id=\"cgV323MsgTa\"></textarea></div>" +
        "</div>" +
        "<div class=\"cg-v323-bd\" id=\"cgV327CustPane\" style=\"display:none\"></div>" +
        "<div class=\"cg-v323-bd\" id=\"cgV326SavedPane\" style=\"display:none\"></div>" +
        "<div class=\"cg-v323-ft\" id=\"cgV326FormFooter\">" +
          "<button type=\"button\" class=\"cg-v323-act is-wa\" id=\"cgV323WaBtn\"></button>" +
          "<button type=\"button\" class=\"cg-v323-act is-png\" id=\"cgV323PngBtn\"></button>" +
          "<button type=\"button\" class=\"cg-v323-act is-db\" id=\"cgV326DbSaveBtn\"></button>" +
          "<button type=\"button\" class=\"cg-v323-act is-cp\" id=\"cgV323CpBtn\"></button>" +
        "</div>" +
      "</div>";

    document.body.appendChild(m);

    var closeModal = function(){ m.classList.remove("is-open"); };
    m.addEventListener("click", function(e){ if (e.target === m) closeModal(); });
    m.querySelector("#cgV323Close").addEventListener("click", closeModal);
    document.addEventListener("keydown", function(e){
      var pm = document.getElementById("cgV324ApptPngModal");
      var dv = document.getElementById("cgV324DirectPngViewer");
      if (e.key === "Escape" && m.classList.contains("is-open") && !(pm && pm.classList.contains("is-open")) && !(dv && dv.classList.contains("is-open"))) {
        e.stopPropagation(); closeModal();
      }
    });

    m.querySelector("#cgV326TabForm").addEventListener("click", function(){ st.activeTab = "form"; renderModalUi(); });
    m.querySelector("#cgV327TabCust").addEventListener("click", function(){ st.activeTab = "customers"; renderModalUi(); refreshDbLists(false); });
    m.querySelector("#cgV326TabSaved").addEventListener("click", function(){ st.activeTab = "saved"; renderModalUi(); refreshDbLists(false); });

    m.querySelectorAll("[data-alang]").forEach(function(b){ b.addEventListener("click", function(){ st.lang = b.getAttribute("data-alang"); renderModalUi(); }); });
    m.querySelectorAll("[data-atype]").forEach(function(b){ b.addEventListener("click", function(){ st.apptType = b.getAttribute("data-atype"); renderModalUi(); }); });
    m.querySelectorAll("[data-qday]").forEach(function(b){ b.addEventListener("click", function(){ st.includeDate = true; st.dateIso = isoOffset(parseInt(b.getAttribute("data-qday"), 10)); renderModalUi(); }); });
    m.querySelectorAll("[data-aslot]").forEach(function(b){ b.addEventListener("click", function(){ st.includeTime = true; st.slot = b.getAttribute("data-aslot"); renderModalUi(); }); });
    m.querySelectorAll("[data-dday]").forEach(function(b){ b.addEventListener("click", function(){ st.delivWithDate = true; st.delivDateIso = isoOffset(parseInt(b.getAttribute("data-dday"), 10), st.includeDate ? st.dateIso : ""); renderModalUi(); }); });
    m.querySelectorAll("[data-dslot]").forEach(function(b){ b.addEventListener("click", function(){ st.delivWithTime = true; st.delivSlot = b.getAttribute("data-dslot"); renderModalUi(); }); });

    m.querySelector("#cgV324WithDateChk").addEventListener("change", function(e){ st.includeDate = !!e.target.checked; renderModalUi(); });
    m.querySelector("#cgV324WithTimeChk").addEventListener("change", function(e){ st.includeTime = !!e.target.checked; renderModalUi(); });
    m.querySelector("#cgV324DelivChk").addEventListener("change", function(e){
      st.includeDelivery = !!e.target.checked;
      if (st.includeDelivery && !st.delivDateIso) st.delivDateIso = isoOffset(3, st.includeDate ? st.dateIso : "");
      renderModalUi();
    });
    m.querySelector("#cgV324DelivWithDateChk").addEventListener("change", function(e){ st.delivWithDate = !!e.target.checked; renderModalUi(); });
    m.querySelector("#cgV324DelivWithTimeChk").addEventListener("change", function(e){ st.delivWithTime = !!e.target.checked; renderModalUi(); });
    m.querySelector("#cgV327ScopeChk").addEventListener("change", function(e){ st.includeScope = !!e.target.checked; renderModalUi(); });

    m.querySelector("#cgV323DateIn").addEventListener("input", function(e){ st.dateIso = e.target.value; m.querySelector("#cgV323MsgTa").value = buildMessage(); });
    m.querySelector("#cgV323SlotIn").addEventListener("input", function(e){ st.slot = e.target.value; m.querySelector("#cgV323MsgTa").value = buildMessage(); });
    m.querySelector("#cgV324DelivDateIn").addEventListener("input", function(e){ st.delivDateIso = e.target.value; m.querySelector("#cgV323MsgTa").value = buildMessage(); });
    m.querySelector("#cgV324DelivSlotIn").addEventListener("input", function(e){ st.delivSlot = e.target.value; m.querySelector("#cgV323MsgTa").value = buildMessage(); });
    m.querySelector("#cgV323CustIn").addEventListener("input", function(e){ st.customer = e.target.value; m.querySelector("#cgV323MsgTa").value = buildMessage(); });
    m.querySelector("#cgV323PhoneIn").addEventListener("input", function(e){ st.phone = e.target.value; updatePhoneCarrierBadge(m); m.querySelector("#cgV323MsgTa").value = buildMessage(); });
    m.querySelector("#cgV323AddrIn").addEventListener("input", function(e){ st.address = e.target.value; m.querySelector("#cgV323MsgTa").value = buildMessage(); });
    m.querySelector("#cgV327ScopeIn").addEventListener("input", function(e){ st.scopeText = e.target.value; m.querySelector("#cgV323MsgTa").value = buildMessage(); });
    m.querySelector("#cgV323PriceChk").addEventListener("change", function(e){ st.includePrice = !!e.target.checked; m.querySelector("#cgV323MsgTa").value = buildMessage(); });
    m.querySelector("#cgV325PrepChk").addEventListener("change", function(e){ st.includePrepInfo = !!e.target.checked; m.querySelector("#cgV323MsgTa").value = buildMessage(); });
    m.querySelector("#cgV323CleanyChk").addEventListener("change", function(e){ st.includeCleany = !!e.target.checked; renderModalUi(); });
    m.querySelector("#cgV326AutoCopyChk").addEventListener("change", function(e){ st.autoDownloadCopy = !!e.target.checked; });
    m.querySelector("#cgV326AutoDbChk").addEventListener("change", function(e){ st.autoSaveDb = !!e.target.checked; });

    m.querySelector("#cgV323WaBtn").addEventListener("click", function(){
      var txt = m.querySelector("#cgV323MsgTa").value.trim();
      var ph = normalizeWaPhone(st.phone);
      var url = ph ? ("https://wa.me/" + ph + "?text=" + encodeURIComponent(txt)) : ("https://wa.me/?text=" + encodeURIComponent(txt));
      window.open(url, "_blank", "noopener,noreferrer");
      autoDownloadControlCopyIfEnabled(null);
      autoSaveAfterSend();
    });

    m.querySelector("#cgV323CpBtn").addEventListener("click", function(){
      var txt = m.querySelector("#cgV323MsgTa").value;
      var btn = m.querySelector("#cgV323CpBtn");
      var done = function(){
        var tr = I18N[st.lang] || I18N.de;
        btn.textContent = tr.copied; toast(tr.copied);
        setTimeout(function(){ btn.textContent = (I18N[st.lang] || I18N.de).copyBtn; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done).catch(function(){
          var ta = m.querySelector("#cgV323MsgTa"); ta.select(); try { document.execCommand("copy"); } catch (_) {} done();
        });
      } else {
        var ta = m.querySelector("#cgV323MsgTa"); ta.select(); try { document.execCommand("copy"); } catch (_) {} done();
      }
    });

    m.querySelector("#cgV323PngBtn").addEventListener("click", openApptPngPreview);

    m.querySelector("#cgV326DbSaveBtn").addEventListener("click", async function(){
      var db = getDb();
      var tr = I18N[st.lang] || I18N.de;
      if (!db) return;
      if (!db.getAuthStatus().signedIn) {
        st.activeTab = "saved";
        renderModalUi();
        return;
      }
      var btn = m.querySelector("#cgV326DbSaveBtn");
      btn.disabled = true;
      try {
        await autoSyncCustomerToDb();
        var saved = await db.saveAppointment(currentSnapshotForDb());
        if (saved && saved.id) st.editingDbId = saved.id;
        toast(tr.dbSavedOk);
        await refreshDbLists(true);
      } catch (err) {
        st.dbError = String((err && err.message) || err);
        st.activeTab = "saved";
        renderModalUi();
      } finally {
        btn.disabled = false;
      }
    });

    return m;
  }

  function openSuiteModal(startTab){
    var b = getBridge();
    var sess = (b && typeof b.getSession === "function") ? b.getSession() : null;
    st.activeTab = startTab || "form";
    st.dateIso = st.dateIso || isoOffset(1);
    if (!st.delivDateIso) st.delivDateIso = isoOffset(3, st.dateIso);
    if (sess) loadCustomerSessionIntoState(sess);
    else st.lang = detectLang();

    var m = ensureModal();
    renderModalUi();
    m.classList.add("is-open");
    refreshDbLists(startTab === "form");
  }

  /* ================= 1) KOMPAKTER "IN KUNDENLISTE SPEICHERN"-BUTTON DIREKT IM ADRESSBEREICH ================= */
  function findAddressContainerInCalculator(){
    var pngBtn = findOfferPngButton();
    if (!pngBtn) return null;
    var calcRoot = pngBtn.closest("[role='dialog'], .cg-wp-modal, .cg-wp-wrap, .cg-wp-card") || document.body;
    var labels = calcRoot.querySelectorAll("label, span, div");
    var cityInput = null;
    var inputs = calcRoot.querySelectorAll("input[type='text'], input:not([type])");
    for (var i = 0; i < inputs.length; i++) {
      var inp = inputs[i];
      if (inp.closest && inp.closest("#cgV323ApptModal")) continue;
      var meta = ((inp.id || "") + " " + (inp.name || "") + " " + (inp.placeholder || "") + " " + (inp.getAttribute("aria-label") || "")).toLowerCase();
      var prevTxt = (inp.previousElementSibling && inp.previousElementSibling.textContent || "").toLowerCase();
      var parTxt  = (inp.parentElement && inp.parentElement.textContent || "").toLowerCase();
      if (/city|ort|bezirk|semt|zip|plz|posta|street|stra\u00DFe|cadde/.test(meta + " " + prevTxt)) {
        if (/city|ort|bezirk|semt/.test(meta + " " + prevTxt)) { cityInput = inp; break; }
        if (!cityInput) cityInput = inp;
      } else if (/ort\s*\/\s*bezirk|postleitzahl|plz\b/.test(parTxt) && parTxt.length < 40) {
        cityInput = inp;
      }
    }
    if (!cityInput) return null;
    /* Den direkten Adress-Container (der PLZ + Ort/Bezirk umschliesst) finden */
    var box = cityInput.parentElement;
    for (var hop = 0; hop < 4 && box && box !== calcRoot; hop++) {
      var boxInputs = box.querySelectorAll("input");
      if (boxInputs.length >= 2 && boxInputs.length <= 6) {
        /* Falls Elternknoten noch die Adresszeile/Strasse mit einschliesst, einen Schritt hoch */
        if (box.parentElement && box.parentElement !== calcRoot) {
          var pInputs = box.parentElement.querySelectorAll("input");
          if (pInputs.length >= 3 && pInputs.length <= 6 && /stra|street|cadde|plz|zip|ort|bezirk|kd\.-nr/i.test(box.parentElement.textContent || "")) {
            box = box.parentElement;
          }
        }
        return box;
      }
      box = box.parentElement;
    }
    return cityInput.parentElement;
  }

  function ensureAddressSaveButton(){
    var addrBox = findAddressContainerInCalculator();
    if (!addrBox) return;
    var tr = I18N[detectLang()] || I18N.de;
    var existing = document.getElementById("cgV328AddrSaveCustBtn");
    if (existing) {
      if (!existing.classList.contains("is-done") && existing.textContent !== tr.addrSaveCustBtn) {
        existing.textContent = tr.addrSaveCustBtn;
      }
      return;
    }
    var row = document.createElement("div");
    row.className = "cg-v328-addr-save-row";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "cgV328AddrSaveCustBtn";
    btn.className = "cg-v328-addr-save-btn";
    btn.textContent = tr.addrSaveCustBtn;

    btn.addEventListener("click", async function(){
      var b = getBridge();
      var db = getDb();
      var lg = detectLang();
      var t = I18N[lg] || I18N.de;
      var sess = (b && typeof b.getSession === "function") ? b.getSession() : null;
      if (sess) loadCustomerSessionIntoState(sess);
      if (!st.customer.trim() && !st.phone.trim()) {
        toast(t.addrNeedData);
        return;
      }
      if (!db || !db.getAuthStatus().signedIn) {
        st.pendingSaveCustomerAfterLogin = true;
        openSuiteModal("customers");
        return;
      }
      btn.disabled = true;
      try {
        var ok = await autoSyncCustomerToDb();
        if (ok) {
          btn.classList.add("is-done");
          btn.textContent = t.addrSaveCustOk;
          toast(t.custSavedOk);
          refreshDbLists(true);
          setTimeout(function(){
            btn.classList.remove("is-done");
            btn.textContent = (I18N[detectLang()] || I18N.de).addrSaveCustBtn;
          }, 2000);
        }
      } finally {
        btn.disabled = false;
      }
    });

    row.appendChild(btn);
    addrBox.appendChild(row);
  }

  /* ================= 2) EINZEILIGE, FESTSTEHENDE SYMBOL-FOOTER-LEISTE (HOVER / HAND / KLICK) ================= */
  function splitIconAndLabel(rawTxt){
    var s = String(rawTxt || "").replace(/\s+/g, " ").trim();
    var m = s.match(/^((?:[\u2600-\u27BF\u2B00-\u2BFF\u2900-\u297F]|[\uD83C-\uDBFF][\uDC00-\uDFFF])(?:[\uFE0F\u200D]|[\uD83C-\uDBFF][\uDC00-\uDFFF])*)\s*(.*)$/);
    if (m && m[1]) {
      return { icon: m[1].trim(), label: (m[2] || "").trim() };
    }
    var sp = s.indexOf(" ");
    if (sp > 0 && sp <= 4) return { icon: s.slice(0, sp), label: s.slice(sp + 1).trim() };
    return { icon: s.slice(0, 2) || "\u2022", label: s };
  }

  function revealDockButtonLabel(dock, btn){
    if (!dock || !btn) return;
    var all = dock.querySelectorAll(":scope > button");
    for (var i = 0; i < all.length; i++) {
      if (all[i] !== btn) all[i].classList.remove("is-lbl-show");
    }
    btn.classList.add("is-lbl-show");
    try { btn.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" }); } catch (_) {}
    if (dockExpandTimer) clearTimeout(dockExpandTimer);
    dockExpandTimer = setTimeout(function(){
      btn.classList.remove("is-lbl-show");
    }, 2200);
  }

  function formatSingleDockButton(dock, btn){
    if (!btn || btn.tagName !== "BUTTON") return;
    var hasSpans = !!(btn.querySelector(":scope > .cg-dk-ico") && btn.querySelector(":scope > .cg-dk-lbl"));
    var fullTxt = "";
    if (hasSpans) {
      var ic = btn.querySelector(":scope > .cg-dk-ico").textContent || "";
      var lb = btn.querySelector(":scope > .cg-dk-lbl").textContent || "";
      /* Pruefen ob fremder Code textContent ueberschrieben hat -> sonst unveraendert lassen */
      if (btn.childNodes.length === 2 && ic && lb) {
        if (btn.getAttribute("title") !== lb) { btn.setAttribute("title", lb); btn.setAttribute("aria-label", lb); }
        return;
      }
      fullTxt = String(btn.textContent || "").trim();
    } else {
      fullTxt = String(btn.textContent || "").trim();
    }
    if (!fullTxt) return;
    var parts = splitIconAndLabel(fullTxt);
    var lblText = parts.label || fullTxt;
    btn.innerHTML = "<span class=\"cg-dk-ico\" aria-hidden=\"true\">" + escHtml(parts.icon) + "</span><span class=\"cg-dk-lbl\">" + escHtml(lblText) + "</span>";
    btn.setAttribute("title", lblText);
    btn.setAttribute("aria-label", lblText);
    if (!btn.__cgV328DockBound) {
      btn.__cgV328DockBound = true;
      btn.addEventListener("pointerdown", function(){ revealDockButtonLabel(dock, btn); });
      btn.addEventListener("click", function(){ revealDockButtonLabel(dock, btn); });
    }
  }

  function setDockButtonTextSafe(btn, fullText){
    if (!btn) return;
    var parts = splitIconAndLabel(fullText);
    var lblText = parts.label || fullText;
    var icoEl = btn.querySelector(":scope > .cg-dk-ico");
    var lblEl = btn.querySelector(":scope > .cg-dk-lbl");
    if (icoEl && lblEl) {
      if (icoEl.textContent !== parts.icon) icoEl.textContent = parts.icon;
      if (lblEl.textContent !== lblText) lblEl.textContent = lblText;
      btn.setAttribute("title", lblText);
      btn.setAttribute("aria-label", lblText);
    } else {
      btn.textContent = fullText;
    }
  }

  function upgradeActionBarToStickyIconDock(actBar){
    if (!actBar) return;
    if (!actBar.classList.contains("cg-v328-icon-dock")) {
      actBar.classList.add("cg-v328-icon-dock");
    }
    /* Zwischen-Container pruefen, damit position:sticky niemals durch overflow:hidden blockiert wird */
    var anc = actBar.parentElement;
    for (var i = 0; i < 4 && anc && anc !== document.body; i++) {
      try {
        var cs = window.getComputedStyle(anc);
        if (cs.overflowY === "auto" || cs.overflowY === "scroll") break;
        if (cs.overflow === "hidden" || cs.overflowY === "hidden") {
          anc.classList.add("cg-v328-sticky-anc");
        }
      } catch (_) {}
      anc = anc.parentElement;
    }

    var btns = actBar.querySelectorAll(":scope > button");
    for (var j = 0; j < btns.length; j++) {
      formatSingleDockButton(actBar, btns[j]);
    }
  }

  function findOfferPngButton(){
    var btns = document.querySelectorAll("button.cg-wp-btn.is-png, button.is-png");
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].id === "cgPngDlBtn" || (btns[i].closest && btns[i].closest("#cgWpPngModal"))) continue;
      return btns[i];
    }
    var all = document.querySelectorAll("button");
    for (var j = 0; j < all.length; j++) {
      if (all[j].id === "cgPngDlBtn" || (all[j].closest && all[j].closest("#cgWpPngModal"))) continue;
      if (/Angebot-PNG|Teklif-PNG|Quote PNG/i.test(String(all[j].textContent || ""))) return all[j];
    }
    return null;
  }

  function enhanceQuotePngModalDirectOpen(){
    var qm = document.getElementById("cgWpPngModal");
    if (!qm) return;
    var img = document.getElementById("cgPngPreviewImg");
    var openNow = function(){
      if (!img || !img.src) return;
      var ttl = (document.getElementById("cgPngHeadTitle") && document.getElementById("cgPngHeadTitle").textContent) || "Angebot PNG";
      window.__cgOpenPngDirectView(img.src, ttl);
    };
    if (img && !img.__cgV324DirectBound) {
      img.__cgV324DirectBound = true;
      img.addEventListener("click", openNow);
    }
    var foot = qm.querySelector(".cg-png-foot");
    if (foot) {
      var btn = document.getElementById("cgPngDirectOpenBtn");
      var lbl = (I18N[detectLang()] || I18N.de).pngOpenBtn;
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.id = "cgPngDirectOpenBtn";
        btn.className = "cg-wp-btn cg-v324-open-pill";
        btn.textContent = lbl;
        btn.addEventListener("click", openNow);
        foot.insertBefore(btn, foot.firstChild);
      } else if (btn.textContent !== lbl) {
        btn.textContent = lbl;
      }
    }
  }

  function ensureStaffSuiteButtons(){
    injectStyles();
    enhanceQuotePngModalDirectOpen();
    ensureAddressSaveButton();

    var pngBtn = findOfferPngButton();
    if (!pngBtn || !pngBtn.parentElement) return;
    var actBar = pngBtn.parentElement;
    var tr = I18N[detectLang()] || I18N.de;

    var apptBtn = document.getElementById("cgWpApptConfirmBtn");
    if (!apptBtn) {
      apptBtn = document.createElement("button");
      apptBtn.type = "button";
      apptBtn.id = "cgWpApptConfirmBtn";
      apptBtn.className = "cg-wp-btn cg-v323-appt-btn";
      apptBtn.textContent = tr.btnAppt;
      apptBtn.addEventListener("click", function(){ openSuiteModal("form"); });
      pngBtn.insertAdjacentElement("afterend", apptBtn);
    } else {
      setDockButtonTextSafe(apptBtn, tr.btnAppt);
    }

    var custBtn = document.getElementById("cgWpCustListBtn");
    if (!custBtn) {
      custBtn = document.createElement("button");
      custBtn.type = "button";
      custBtn.id = "cgWpCustListBtn";
      custBtn.className = "cg-wp-btn cg-v327-cust-btn";
      custBtn.textContent = tr.btnCustList;
      custBtn.addEventListener("click", function(){ openSuiteModal("customers"); });
      apptBtn.insertAdjacentElement("afterend", custBtn);
    } else {
      setDockButtonTextSafe(custBtn, tr.btnCustList);
    }

    var archBtn = document.getElementById("cgWpApptArchiveBtn");
    if (!archBtn) {
      archBtn = document.createElement("button");
      archBtn.type = "button";
      archBtn.id = "cgWpApptArchiveBtn";
      archBtn.className = "cg-wp-btn cg-v327-arch-btn";
      archBtn.textContent = tr.btnArchive;
      archBtn.addEventListener("click", function(){ openSuiteModal("saved"); });
      custBtn.insertAdjacentElement("afterend", archBtn);
    } else {
      setDockButtonTextSafe(archBtn, tr.btnArchive);
    }

    upgradeActionBarToStickyIconDock(actBar);
  }

  /* Auth-Status-Aenderungen (z. B. nach automatischem Wiederherstellen beim Seitenstart) live uebernehmen */
  var dbInit = getDb();
  if (dbInit && typeof dbInit.onAuthChange === "function") {
    dbInit.onAuthChange(function(authSt){
      var m = document.getElementById("cgV323ApptModal");
      if (m && m.classList.contains("is-open") && authSt && authSt.signedIn) {
        refreshDbLists(false);
      }
    });
  }

  document.addEventListener("click", function(){
    setTimeout(ensureStaffSuiteButtons, 60);
    setTimeout(ensureAddressSaveButton, 120);
    setTimeout(enhanceQuotePngModalDirectOpen, 180);
  }, true);

  function boot(){
    ensureStaffSuiteButtons();
    setTimeout(ensureStaffSuiteButtons, 500);
    setTimeout(ensureStaffSuiteButtons, 1400);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
;

/* === MODULE: v363-pwa-offline-indicator === */
(function(){
  "use strict";
  if (window.__cgV363PwaReady) return;
  window.__cgV363PwaReady = true;
  function updateNetPill(){
    var offline = (typeof navigator !== "undefined" && navigator.onLine === false);
    var el = document.getElementById("cgV363OfflinePill");
    if (!offline) { if (el) el.style.display = "none"; return; }
    if (!el && document.body) {
      el = document.createElement("div");
      el.id = "cgV363OfflinePill";
      el.style.cssText = "position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147482500;padding:6px 14px;border-radius:999px;background:#0f172a;color:#fde68a;border:1.5px solid #d4a03a;font:800 12px/1.2 system-ui,sans-serif;box-shadow:0 8px 22px rgba(0,0,0,.35);pointer-events:none;white-space:nowrap";
      document.body.appendChild(el);
    }
    if (el) {
      var lg = (document.documentElement.getAttribute("lang") || "de").slice(0,2).toLowerCase();
      el.textContent = (lg === "tr") ? "\u26A1 \u00C7evrimd\u0131\u015F\u0131 PWA Modu aktif" : ((lg === "en") ? "\u26A1 Offline PWA mode active" : "\u26A1 Offline-PWA-Modus aktiv");
      el.style.display = "block";
    }
  }
  window.addEventListener("offline", updateNetPill);
  window.addEventListener("online",  updateNetPill);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", updateNetPill); else updateNetPill();
})();

/* === V414 LIVE-AUTH-GUARD: KEIN OFFLINE-/TESTPHASE-LOGIN BEI MITARBEITER ODER SUPERVISOR === */
(function(){
  "use strict";
  if (window.__cgV414LiveAuthOnly) return;
  window.__cgV414LiveAuthOnly = true;

  function purgeOfflineLoginButtons(){
    try {
      var btns = document.querySelectorAll("button, a");
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        var txt = (b.textContent || "").trim();
        var idc = String(b.id || "") + " " + String(b.className || "");
        if (/lokal\s*\/\s*offline|offline\s*testen|nur testphase|yerel\s*\/\s*çevrimd|local\s*\/\s*offline|dev only/i.test(txt) ||
            (/offline/i.test(idc) && /login|auth|sup|worker|staff|test/i.test(idc))) {
          b.remove();
        }
      }
    } catch (_) {}
  }

  function bootAuthGuard(){
    purgeOfflineLoginButtons();
    try {
      new MutationObserver(function(){ purgeOfflineLoginButtons(); })
        .observe(document.body || document.documentElement, { childList: true, subtree: true });
    } catch (_) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootAuthGuard);
  else bootAuthGuard();
})();

/* === CG_V466_MOBILE_PDF_AND_SELECT_START === */
(function(){
  "use strict";

  /* -----------------------------------------------------------------------
     1) MOBILE PDF-VORSCHAU (Terminplan + Kundenliste) — v467 FIX (0 DUPLIKATE!)
        - Kein display:block !important auf .desk -> inaktive Sortieransicht bleibt
          garantiert display:none (2 Termine bleiben immer exakt 2, nie 4!).
        - Auf Handy (<= 860px): saubere Vollansicht + Button "A4" / "Handy".
        - Beim Drucken (@media print): immer sauberes A4-Querformat!
     ----------------------------------------------------------------------- */
  window.__cgV466EnhancePdfHtml = function(htmlStr){
    var s = String(htmlStr || "");
    if (!s || s.indexOf("CG_V468_PDF_PRINT_PRO") !== -1) return s;
    if (s.indexOf("</style>") === -1 || s.indexOf("</body>") === -1) return s;

    var proCss =
      "\n/* CG_V468_PDF_PRINT_PRO */\n" +
      ".desk{overflow-x:auto !important;-webkit-overflow-scrolling:touch;justify-content:flex-start !important;align-items:flex-start !important}\n" +
      ".desk[style*='display:none'],.desk[style*='display: none'],.desk.is-hidden,.desk[hidden]{display:none !important}\n" +
      ".paper{margin-left:auto !important;margin-right:auto !important}\n" +
      ".btn.cg-v466-viewtog{display:inline-flex !important;background:#e0f2fe;color:#0c4a6e;border-color:#2CA4BE;font-weight:900}\n" +
      ".btn.cg-v466-viewtog:hover{background:#bae6fd}\n" +
      "@media screen and (max-width:860px){\n" +
      "  .ctrl-bar{padding:8px 10px !important;gap:6px !important}\n" +
      "  .ctrl-left{flex:1 1 100% !important;gap:6px !important}\n" +
      "  .ctrl-left input[type='search']{max-width:none !important;flex:1 1 100% !important;width:100% !important}\n" +
      "  .pv-tag{font-size:.66rem !important;white-space:normal !important;line-height:1.2 !important}\n" +
      "  .stat-tog{width:100% !important;justify-content:flex-start !important;font-size:.72rem !important}\n" +
      "  .ctrl-acts{width:100% !important;display:flex !important;flex-wrap:wrap !important;gap:5px !important}\n" +
      "  .ctrl-acts .btn{flex:1 1 auto !important;justify-content:center !important;font-size:.72rem !important;padding:0 9px !important}\n" +
      "}\n" +
      "/* MOBIL / HOCHFORMAT-LAYOUT (GILT FUER BILDSCHIRM UND DRUCK!) */\n" +
      "body.cg-pdf-mode-mob .desk{padding:8px 7px 24px !important;overflow-x:hidden !important;flex-direction:column !important;align-items:stretch !important}\n" +
      "body.cg-pdf-mode-mob .paper{width:100% !important;min-width:0 !important;max-width:720px !important;min-height:0 !important;border-radius:12px !important;margin:0 auto 12px auto !important}\n" +
      "body.cg-pdf-mode-mob .p-head{flex-direction:column !important;align-items:flex-start !important;gap:7px !important;padding:10px 11px !important}\n" +
      "body.cg-pdf-mode-mob .brand{width:100% !important;min-width:0 !important}\n" +
      "body.cg-pdf-mode-mob .brand h1{font-size:.94rem !important;line-height:1.2 !important;white-space:normal !important}\n" +
      "body.cg-pdf-mode-mob .brand p{font-size:.68rem !important;line-height:1.28 !important;white-space:normal !important}\n" +
      "body.cg-pdf-mode-mob .meta{width:100% !important;justify-content:flex-start !important}\n" +
      "body.cg-pdf-mode-mob .p-body{padding:8px !important}\n" +
      "body.cg-pdf-mode-mob table,body.cg-pdf-mode-mob tbody,body.cg-pdf-mode-mob tfoot{display:block !important;width:100% !important}\n" +
      "body.cg-pdf-mode-mob thead{display:none !important}\n" +
      "body.cg-pdf-mode-mob tbody tr{display:flex !important;flex-direction:column !important;gap:2px !important;width:100% !important;padding:8px 10px !important;margin-bottom:8px !important;border:1px solid #cbd5e1 !important;border-radius:10px !important;background:#ffffff !important;box-shadow:0 2px 6px rgba(15,23,42,.06) !important;break-inside:avoid !important;page-break-inside:avoid !important}\n" +
      "body.cg-pdf-mode-mob tbody tr.is-bl{background:#fee2e2 !important;border-color:#fca5a5 !important}\n" +
      "body.cg-pdf-mode-mob tbody tr td{display:flex !important;align-items:flex-start !important;justify-content:space-between !important;gap:10px !important;width:100% !important;max-width:100% !important;padding:4px 0 !important;border-bottom:1px dashed #e2e8f0 !important;font-size:.77rem !important;line-height:1.32 !important;white-space:normal !important;overflow:visible !important;text-overflow:clip !important;text-align:right !important;word-break:break-word !important}\n" +
      "body.cg-pdf-mode-mob tbody tr td:last-child{border-bottom:none !important}\n" +
      "body.cg-pdf-mode-mob tbody tr td[data-mlbl]:not(.cg-m-span)::before{content:attr(data-mlbl);font-weight:800;font-size:.66rem;text-transform:uppercase;letter-spacing:.03em;color:#0c4a6e;text-align:left;flex:0 0 auto;max-width:44%;padding-top:1px}\n" +
      "body.cg-pdf-mode-mob tbody tr td.cg-m-span{justify-content:center !important;text-align:center !important;font-weight:800 !important}\n" +
      "body.cg-pdf-mode-mob:not(.with-stats) tbody tr td.col-stat{display:none !important}\n" +
      "body.cg-pdf-mode-mob.with-stats tbody tr td.c-em,body.cg-pdf-mode-mob.with-stats tbody tr td.c-nt{display:none !important}\n" +
      "body.cg-pdf-mode-mob tfoot tr{display:flex !important;flex-wrap:wrap !important;align-items:center !important;justify-content:space-between !important;gap:6px !important;padding:8px 10px !important;border-radius:10px !important;background:#e0f2fe !important;border:1.5px solid #2CA4BE !important}\n" +
      "body.cg-pdf-mode-mob tfoot td{display:inline-flex !important;width:auto !important;border:none !important;background:transparent !important;padding:0 !important;font-size:.78rem !important}\n" +
      "body.cg-pdf-mode-mob tfoot td:empty{display:none !important}\n" +
      "body.cg-pdf-mode-mob .p-foot{flex-direction:column !important;align-items:flex-start !important;gap:3px !important;padding:8px 10px !important}\n" +
      "/* BLUETENWEISSER DRUCK (0 GRAUE FLAECHE AUF SEITE 1 & 2!) */\n" +
      "@media print{\n" +
      "  :root,html,body,.desk,.paper,.day-sheet{background:#ffffff !important;background-color:#ffffff !important;box-shadow:none !important;min-height:0 !important;height:auto !important}\n" +
      "  html,body{display:block !important;margin:0 !important;padding:0 !important;width:100% !important}\n" +
      "  .ctrl-bar{display:none !important}\n" +
      "  .desk{padding:0 !important;margin:0 !important;overflow:visible !important}\n" +
      "  .desk[style*='display:none'],.desk[style*='display: none'],.desk.is-hidden,.desk[hidden]{display:none !important}\n" +
      "  .paper{border:none !important;border-radius:0 !important;margin:0 !important;width:100% !important;max-width:none !important}\n" +
      "  .paper.has-break{break-before:page !important;page-break-before:always !important}\n" +
      "  body.cg-pdf-mode-mob tbody tr{box-shadow:none !important;border-color:#94a3b8 !important}\n" +
      "}\n";

    var proJs =
      "\n<style id=\"cgV468PageRule\"></style>\n" +
      "<script>(function(){\n" +
      "  try{\n" +
      "    var tbls=document.querySelectorAll('table');\n" +
      "    for(var t=0;t<tbls.length;t++){\n" +
      "      var ths=tbls[t].querySelectorAll('thead th');\n" +
      "      var hdrs=[];\n" +
      "      for(var h=0;h<ths.length;h++) hdrs.push((ths[h].textContent||'').replace(/\\s+/g,' ').trim());\n" +
      "      var trs=tbls[t].querySelectorAll('tbody tr');\n" +
      "      for(var r=0;r<trs.length;r++){\n" +
      "        var tds=trs[r].children;\n" +
      "        for(var c=0;c<tds.length;c++){\n" +
      "          if(tds[c].hasAttribute('colspan')){ tds[c].classList.add('cg-m-span'); continue; }\n" +
      "          if(hdrs[c]) tds[c].setAttribute('data-mlbl', hdrs[c]);\n" +
      "        }\n" +
      "      }\n" +
      "    }\n" +
      "    var lg=(document.documentElement.getAttribute('lang')||'de').slice(0,2).toLowerCase();\n" +
      "    var txtA4=(lg==='tr')?'\\uD83D\\uDCC4 A4 Yatay':((lg==='en')?'\\uD83D\\uDCC4 A4 Landscape':'\\uD83D\\uDCC4 A4 Querformat');\n" +
      "    var txtMob=(lg==='tr')?'\\uD83D\\uDCF1 Mobil Dikey':((lg==='en')?'\\uD83D\\uDCF1 Mobile Portrait':'\\uD83D\\uDCF1 Mobil Hochformat');\n" +
      "    var pageRule=document.getElementById('cgV468PageRule');\n" +
      "    var pvTag=document.querySelector('.pv-tag');\n" +
      "    var origTag=pvTag?pvTag.textContent:'';\n" +
      "    function applyMode(isMobMode){\n" +
      "      document.body.classList.toggle('cg-pdf-mode-mob', !!isMobMode);\n" +
      "      document.body.classList.toggle('cg-pdf-mode-a4', !isMobMode);\n" +
      "      if(pageRule){\n" +
      "        pageRule.textContent = isMobMode ? '@page{size:A4 portrait;margin:7mm}' : '@page{size:A4 landscape;margin:8mm}';\n" +
      "      }\n" +
      "      var btn=document.getElementById('cgV466ViewTog');\n" +
      "      if(btn) btn.textContent = isMobMode ? txtA4 : txtMob;\n" +
      "      if(pvTag){\n" +
      "        if(isMobMode){\n" +
      "          pvTag.textContent = (lg==='tr') ? 'Mobil Dikey \\u00B7 Yazd\\u0131rmada Dikey A4' : ((lg==='en') ? 'Mobile Portrait \\u00B7 Prints Portrait A4' : 'Mobil Hochformat \\u00B7 Druckt Hochformat A4');\n" +
      "        } else if(origTag){\n" +
      "          pvTag.textContent = origTag;\n" +
      "        }\n" +
      "      }\n" +
      "    }\n" +
      "    var acts=document.querySelector('.ctrl-acts');\n" +
      "    if(acts && !document.getElementById('cgV466ViewTog')){\n" +
      "      var b=document.createElement('button');\n" +
      "      b.type='button'; b.id='cgV466ViewTog'; b.className='btn cg-v466-viewtog';\n" +
      "      b.addEventListener('click',function(){\n" +
      "        applyMode(!document.body.classList.contains('cg-pdf-mode-mob'));\n" +
      "      });\n" +
      "      acts.insertBefore(b, acts.firstChild);\n" +
      "    }\n" +
      "    applyMode((window.innerWidth||1024) <= 860);\n" +
      "  }catch(_){}\n" +
      "})();<" + "/script>\n";

    var styleIdx = s.lastIndexOf("</style>");
    s = s.slice(0, styleIdx) + proCss + s.slice(styleIdx);
    var bodyIdx = s.lastIndexOf("</body>");
    s = s.slice(0, bodyIdx) + proJs + s.slice(bodyIdx);
    return s;
  };
  window.__cgV467EnhancePdfHtml = window.__cgV466EnhancePdfHtml;
  window.__cgV468EnhancePdfHtml = window.__cgV466EnhancePdfHtml;

  /* -----------------------------------------------------------------------
     2) DESIGN-PASSENDES COMPACT-SELECT + CLEAN&GO MINI-KALENDER (v467)
        - Versteckt das native <select> 100% sicher (nie wieder 2 Zeilen oder OS-Popup!)
        - Bei "Datum waehlen..." oeffnet sich direkt im Popover ein kompakter
          Clean&Go Mini-Kalender (Hell & Dunkel, DE/TR/EN, Desktop/S26/iPhone 13 Pro)!
     ----------------------------------------------------------------------- */
  if (window.__cgV467CompactSelectInit) return;
  window.__cgV467CompactSelectInit = true;
  window.__cgV466CompactSelectInit = true;

  var SEL_QUERY = "select.cg-fs453-sel, select.cg-wp450-sel, select.cg-v452-cstatus-filt, select.cg-v452-cstatus-sel, select#cgV327NcStatus";
  var popEl = null;
  var activeSel = null;
  var activeBtn = null;

  function getLang2(){
    var lg = (document.documentElement.getAttribute("lang") || "de").slice(0, 2).toLowerCase();
    return (lg === "tr" || lg === "en") ? lg : "de";
  }

  function ensurePop(){
    if (popEl && document.body.contains(popEl)) return popEl;
    popEl = document.createElement("div");
    popEl.id = "cgV466SelPop";
    popEl.className = "cg-v466-selpop";
    popEl.setAttribute("role", "listbox");
    popEl.addEventListener("pointerdown", function(e){ e.stopPropagation(); }, false);
    popEl.addEventListener("click", function(e){ e.stopPropagation(); }, false);
    document.body.appendChild(popEl);
    return popEl;
  }

  function closePop(){
    if (popEl) {
      popEl.classList.remove("is-open", "is-cal");
    }
    if (activeBtn) activeBtn.classList.remove("is-open");
    activeSel = null;
    activeBtn = null;
  }

  function syncBtnLabel(sel, btn){
    if (!sel || !btn) return;
    var opt = sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex] : null;
    var txt = opt ? String(opt.textContent || "").trim() : "";
    var span = btn.querySelector(".cg-v466-seltxt");
    if (span && span.textContent !== txt) span.textContent = txt;
    btn.title = txt;
  }

  function positionPop(btn, forceWidth){
    var pop = ensurePop();
    var r = btn.getBoundingClientRect();
    var vw = window.innerWidth || 390;
    var vh = window.innerHeight || 780;
    var minW = forceWidth || Math.max(Math.round(r.width), 162);
    var maxW = Math.min(vw - 16, forceWidth ? Math.max(forceWidth, 238) : 265);
    var w = Math.min(Math.max(minW, Math.round(r.width)), maxW);
    var left = Math.round(r.left);
    if (left + w > vw - 8) left = Math.max(8, vw - w - 8);
    if (left < 8) left = 8;

    pop.style.width = w + "px";
    pop.style.left = left + "px";
    pop.style.top = "0px";
    pop.style.bottom = "auto";

    var ph = Math.min(pop.scrollHeight || 210, Math.round(vh * 0.48), 285);
    var spaceBelow = vh - r.bottom - 10;
    var spaceAbove = r.top - 10;
    if (spaceBelow >= ph || spaceBelow >= spaceAbove) {
      pop.style.top = Math.min(vh - ph - 8, Math.round(r.bottom + 4)) + "px";
    } else {
      pop.style.top = Math.max(8, Math.round(r.top - ph - 4)) + "px";
    }
  }

  function findDateInputForSelect(sel){
    var host = sel.closest("#cgFlowStackMenu, #cgWorkerProModal, #cgV323ApptModal, #cgWpMultiDock");
    if (host) {
      var inp = host.querySelector('input[type="date"]');
      if (inp) return inp;
    }
    var allDates = document.querySelectorAll('input[type="date"]');
    for (var i = 0; i < allDates.length; i++) {
      var id = String(allDates[i].id || "");
      if (/fs|wp|day|dock/i.test(id)) return allDates[i];
    }
    return null;
  }

  function isDatePickOption(opt){
    if (!opt) return false;
    var v = String(opt.value || "").trim();
    var t = String(opt.textContent || "").trim();
    return /^(?:__pick__|__date__|__custom__|pick|custom|pick_date|choose_date)$/i.test(v) ||
           /(?:datum\s+w\u00E4hlen|tarih\s+se\u00E7|choose\s+date|select\s+date|pick\s+date)/i.test(t);
  }

  function applyIsoDate(sel, btn, iso){
    var dateInp = findDateInputForSelect(sel);
    if (dateInp) {
      dateInp.value = iso;
      try { dateInp.dispatchEvent(new Event("input", { bubbles: true })); } catch (_) {}
      try { dateInp.dispatchEvent(new Event("change", { bubbles: true })); } catch (_) {}
      closePop();
      setTimeout(function(){ syncAllCompactSelects(); }, 70);
      return;
    }
    // Fallback: direkt auf das <select> anwenden
    var foundIdx = -1;
    for (var i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === iso) { foundIdx = i; break; }
    }
    if (foundIdx < 0) {
      var parts = iso.split("-");
      var lbl = parts.length === 3 ? (parts[2] + "." + parts[1] + "." + parts[0]) : iso;
      var newOpt = document.createElement("option");
      newOpt.value = iso;
      newOpt.textContent = lbl;
      sel.appendChild(newOpt);
      foundIdx = sel.options.length - 1;
    }
    sel.selectedIndex = foundIdx;
    sel.value = iso;
    syncBtnLabel(sel, btn);
    closePop();
    try { sel.dispatchEvent(new Event("change", { bubbles: true })); } catch (_) {}
  }

  function openMiniCalendar(sel, btn){
    var pop = ensurePop();
    pop.classList.add("is-open", "is-cal");
    var lg = getLang2();
    var MONTHS = {
      de: ["Januar","Februar","M\u00E4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],
      tr: ["Ocak","\u015Eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011Fustos","Eyl\u00FCl","Ekim","Kas\u0131m","Aral\u0131k"],
      en: ["January","February","March","April","May","June","July","August","September","October","November","December"]
    }[lg];
    var WDAYS = {
      de: ["Mo","Di","Mi","Do","Fr","Sa","So"],
      tr: ["Pt","Sa","\u00C7a","Pe","Cu","Ct","Pz"],
      en: ["Mo","Tu","We","Th","Fr","Sa","Su"]
    }[lg];
    var lblToday = (lg === "tr") ? "Bug\u00FCn" : ((lg === "en") ? "Today" : "Heute");
    var lblBack  = (lg === "tr") ? "\u2039 Liste" : ((lg === "en") ? "\u2039 List" : "\u2039 Liste");

    var now = new Date();
    var todayIso = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    var curIso = todayIso;
    var dInp = findDateInputForSelect(sel);
    if (dInp && /^\d{4}-\d{2}-\d{2}$/.test(String(dInp.value || ""))) curIso = dInp.value;
    else if (/^\d{4}-\d{2}-\d{2}$/.test(String(sel.value || ""))) curIso = sel.value;

    var cp = curIso.split("-");
    var viewY = parseInt(cp[0], 10) || now.getFullYear();
    var viewM = (parseInt(cp[1], 10) || (now.getMonth() + 1)) - 1;

    function drawCal(){
      pop.innerHTML = "";
      var wrap = document.createElement("div");
      wrap.className = "cg-v467-cal";

      var head = document.createElement("div");
      head.className = "cg-v467-cal-hd";
      head.innerHTML =
        '<button type="button" class="cg-v467-cnav" data-dir="-1" aria-label="Prev">\u25C2</button>' +
        '<span class="cg-v467-cmon">' + MONTHS[viewM] + ' ' + viewY + '</span>' +
        '<button type="button" class="cg-v467-cnav" data-dir="1" aria-label="Next">\u25B8</button>';
      head.querySelectorAll(".cg-v467-cnav").forEach(function(nb){
        nb.addEventListener("click", function(e){
          e.preventDefault(); e.stopPropagation();
          var dir = parseInt(nb.getAttribute("data-dir"), 10) || 0;
          viewM += dir;
          if (viewM < 0) { viewM = 11; viewY--; }
          if (viewM > 11) { viewM = 0; viewY++; }
          drawCal();
        });
      });
      wrap.appendChild(head);

      var wRow = document.createElement("div");
      wRow.className = "cg-v467-cal-wk";
      for (var w = 0; w < 7; w++) {
        var ws = document.createElement("span");
        ws.textContent = WDAYS[w];
        wRow.appendChild(ws);
      }
      wrap.appendChild(wRow);

      var grid = document.createElement("div");
      grid.className = "cg-v467-cal-grid";
      var firstDow = new Date(viewY, viewM, 1).getDay();
      var pad = (firstDow === 0) ? 6 : (firstDow - 1);
      var daysInMonth = new Date(viewY, viewM + 1, 0).getDate();

      for (var p = 0; p < pad; p++) {
        var emp = document.createElement("span");
        emp.className = "cg-v467-cemp";
        grid.appendChild(emp);
      }
      for (var d = 1; d <= daysInMonth; d++) {
        (function(dayNum){
          var iso = viewY + "-" + String(viewM + 1).padStart(2, "0") + "-" + String(dayNum).padStart(2, "0");
          var db = document.createElement("button");
          db.type = "button";
          db.className = "cg-v467-cday" + (iso === curIso ? " is-sel" : "") + (iso === todayIso ? " is-today" : "");
          db.textContent = String(dayNum);
          db.addEventListener("click", function(e){
            e.preventDefault(); e.stopPropagation();
            applyIsoDate(sel, btn, iso);
          });
          grid.appendChild(db);
        })(d);
      }
      wrap.appendChild(grid);

      var foot = document.createElement("div");
      foot.className = "cg-v467-cal-ft";
      var bBack = document.createElement("button");
      bBack.type = "button"; bBack.className = "cg-v467-cfbtn"; bBack.textContent = lblBack;
      bBack.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        pop.classList.remove("is-cal");
        openPop(sel, btn, true);
      });
      var bToday = document.createElement("button");
      bToday.type = "button"; bToday.className = "cg-v467-cfbtn is-pri"; bToday.textContent = lblToday;
      bToday.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        applyIsoDate(sel, btn, todayIso);
      });
      foot.appendChild(bBack);
      foot.appendChild(bToday);
      wrap.appendChild(foot);

      pop.appendChild(wrap);
      positionPop(btn, 224);
    }
    drawCal();
  }

  function openPop(sel, btn, forceReopen){
    if (!forceReopen && activeSel === sel && popEl && popEl.classList.contains("is-open")) {
      closePop();
      return;
    }
    var pop = ensurePop();
    pop.classList.remove("is-cal");
    activeSel = sel;
    activeBtn = btn;
    pop.innerHTML = "";

    var opts = sel.options || [];
    for (var i = 0; i < opts.length; i++) {
      (function(opt, idx){
        var item = document.createElement("button");
        item.type = "button";
        var isCur = (idx === sel.selectedIndex);
        var isPick = isDatePickOption(opt);
        item.className = "cg-v466-selopt" + (isCur ? " is-cur" : "") + (isPick ? " is-pick" : "");
        item.setAttribute("role", "option");
        item.setAttribute("aria-selected", isCur ? "true" : "false");
        item.innerHTML =
          '<span class="cg-v466-optlbl"></span>' +
          (isPick ? '<span class="cg-v466-optico" aria-hidden="true">\uD83D\uDCC5</span>' : (isCur ? '<span class="cg-v466-optchk" aria-hidden="true">\u2713</span>' : ''));
        item.querySelector(".cg-v466-optlbl").textContent = String(opt.textContent || "").trim();
        item.addEventListener("pointerdown", function(e){ e.stopPropagation(); }, false);
        item.addEventListener("click", function(e){
          e.preventDefault();
          e.stopPropagation();
          if (isPick) {
            openMiniCalendar(sel, btn);
            return;
          }
          var changed = (sel.selectedIndex !== idx);
          sel.selectedIndex = idx;
          sel.value = opt.value;
          syncBtnLabel(sel, btn);
          closePop();
          if (changed) {
            try { sel.dispatchEvent(new Event("change", { bubbles: true })); } catch (_) {}
          }
        }, false);
        pop.appendChild(item);
      })(opts[i], i);
    }

    pop.classList.add("is-open");
    btn.classList.add("is-open");
    positionPop(btn);
  }

  function enhanceOne(sel){
    if (!sel || !sel.parentElement) return;
    sel.setAttribute("data-cg-sel-bound", "1");

    var p = sel.parentElement;
    if (p.classList && p.classList.contains("cg-sel-wrap") && p.parentElement) {
      p.parentElement.insertBefore(sel, p);
      p.parentElement.removeChild(p);
    }

    // Natives <select> hart ausblenden (schlaegt JEDE Alt-CSS-Regel -> nie wieder doppelte Zeile!)
    sel.classList.add("cg-v466-sel-hidden");
    sel.style.setProperty("display", "none", "important");

    var next = sel.nextElementSibling;
    if (next && next.classList && next.classList.contains("cg-v466-selbtn")) {
      syncBtnLabel(sel, next);
      return;
    }

    var btn = document.createElement("button");
    btn.type = "button";
    var modeCls = sel.classList.contains("cg-fs453-sel") ? " is-dock" : (sel.classList.contains("cg-wp450-sel") ? " is-wp" : " is-modal");
    btn.className = "cg-v466-selbtn" + modeCls;
    btn.setAttribute("aria-haspopup", "listbox");
    btn.innerHTML = '<span class="cg-v466-seltxt"></span><span class="cg-v466-selarr" aria-hidden="true">\u25BE</span>';

    btn.addEventListener("pointerdown", function(e){ e.stopPropagation(); }, false);
    btn.addEventListener("click", function(e){
      e.preventDefault();
      e.stopPropagation();
      openPop(sel, btn, false);
    }, false);
    sel.addEventListener("change", function(){ syncBtnLabel(sel, btn); }, false);

    sel.parentElement.insertBefore(btn, sel.nextSibling);
    syncBtnLabel(sel, btn);
  }

  function syncAllCompactSelects(){
    var sels = document.querySelectorAll(SEL_QUERY);
    for (var i = 0; i < sels.length; i++) enhanceOne(sels[i]);
  }
  window.__cgV466SyncCompactSelects = syncAllCompactSelects;

  document.addEventListener("click", function(e){
    if (!popEl || !popEl.classList.contains("is-open")) return;
    if (e.target && e.target.closest && e.target.closest("#cgV466SelPop, .cg-v466-selbtn")) return;
    closePop();
  }, true);
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape") closePop();
  });
  window.addEventListener("orientationchange", closePop, { passive: true });

  var stmr = null;
  function schedSync(){
    if (stmr) clearTimeout(stmr);
    stmr = setTimeout(syncAllCompactSelects, 55);
  }

  document.addEventListener("click", function(e){
    if (e.target && e.target.closest && e.target.closest("#cgWpMultiDock, #cgWorkerProModal, #cgV323ApptModal, #cgV250MiniPinOrb")) {
      schedSync();
    }
  }, { passive: true, capture: true });

  try {
    var obs = new MutationObserver(function(muts){
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t && t.closest && t.closest("#cgWpMultiDock, #cgWorkerProModal, #cgV323ApptModal")) {
          schedSync();
          break;
        }
      }
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  } catch (_) {}

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function(){ syncAllCompactSelects(); setTimeout(syncAllCompactSelects, 500); });
  } else {
    syncAllCompactSelects();
    setTimeout(syncAllCompactSelects, 500);
  }
})();
/* === CG_V466_MOBILE_PDF_AND_SELECT_END === */
