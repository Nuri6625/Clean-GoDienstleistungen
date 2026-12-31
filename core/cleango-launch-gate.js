/* Clean&Go Berlin - Silvester Launch Countdown Gate (v415 - Final Production)
   Startzeitpunkt: 31.12.2026 12:00:00 MEZ (Berlin) = 11:00:00 GMT (London) = 14:00:00 TRT (Istanbul) = 2026-12-31T11:00:00Z
   Audio: ./Berlin_im_Takt.mp3 (Anzeigename: Clean&Go Berlin)
   Test-URLs: ?preview=launch&demo=10 | ?preview=launch | ?open=cleanandgo | ?lock=1
*/
(function(){
  "use strict";
  if (window.__cgV415LaunchGateInit) return;
  window.__cgV415LaunchGateInit = true;

  var LAUNCH_UTC = Date.UTC(2026, 11, 31, 11, 0, 0);
  var LOGO_SRC   = "./assets/logo.png?v=427";
  var CLEANY_FALLBACK_IMG = "./assets/cleany_offer_standing.png";
  var qs = "";
  try { qs = String(location.search || ""); } catch (_) {}

  var forceOpen = /[?&]open=cleanandgo(?:&|$)/i.test(qs);
  var forceLock = /[?&]lock=1(?:&|$)/i.test(qs);
  var isPreview = /[?&]preview=launch(?:&|$)/i.test(qs);
  var demoMatch = qs.match(/[?&]demo=(\d+)/i);
  var demoSec   = demoMatch ? Math.max(3, Math.min(300, parseInt(demoMatch[1], 10) || 10)) : 0;

  try {
    if (forceLock) sessionStorage.removeItem("cg_v414_bypass");
    if (forceOpen) sessionStorage.setItem("cg_v414_bypass", "1");
  } catch (_) {}

  var hasBypass = false;
  try { hasBypass = (sessionStorage.getItem("cg_v414_bypass") === "1") && !isPreview; } catch (_) {}

  var targetTs = (isPreview && demoSec > 0)
    ? (Date.now() + demoSec * 1000)
    : ((isPreview && Date.now() >= LAUNCH_UTC) ? (Date.now() + 12 * 1000) : LAUNCH_UTC);

  function unlockPageImmediate(){
    document.documentElement.classList.remove("cg-launch-locked");
    var st = document.getElementById("cgLaunchLockCss");
    if (st && st.parentNode) st.parentNode.removeChild(st);
  }

  if (hasBypass || (!isPreview && Date.now() >= LAUNCH_UTC)) {
    unlockPageImmediate();
    return;
  }

  var TR = {
    de: {
      brandSub: "DIENSTLEISTUNGEN \u00B7 BERLIN",
      brandOwner: "Inh. Nuri Ispirli",
      badge: "SILVESTER-PREMIERE \u00B7 31.12.2026",
      titleHtml: 'Etwas Besonderes startet gleich in\u00A0<span class="cgl-berlin">Berlin</span>',
      sub: "Die neue digitale Welt von Clean&Go\u00A0Berlin \u00F6ffnet p\u00FCnktlich um\u00A012:00\u00A0Uhr \u2013 moderner, schneller und pers\u00F6nlicher.",
      hrs: "STUNDEN", min: "MINUTEN", sec: "SEKUNDEN",
      tzDe: "Berlin 12:00",
      tzEn: "London 11:00",
      tzTr: "\u0130stanbul 14:00",
      musicOff: "\uD83C\uDFB5 Clean&Go Berlin",
      musicOn:  "Clean&Go Berlin",
      wa: "Schon jetzt per WhatsApp anfragen",
      imp: "Impressum",
      liveTitle: "Wir sind LIVE!",
      liveSub: "Willkommen beim neuen Clean&Go Berlin.",
      impHead: "Impressum \u00B7 Clean&Go Berlin",
      impClose: "Schlie\u00DFen",
      cleanyIdle: [
        "12:00 Uhr geht\u2019s los! \u2728",
        "Tipp mich f\u00FCr Funken! \uD83C\uDF86",
        "Musik an \u2013 ich tanze! \uD83C\uDFB5",
        "Gleich zeigen wir alles! \uD83D\uDC4B"
      ],
      cleanyDance: [
        "Tanzen im Berlin-Takt! \uD83C\uDFB5",
        "Silvester-Stimmung! \u2728",
        "Tipp f\u00FCr Extra-Funken! \uD83C\uDF86",
        "Gleich sind wir LIVE! \uD83C\uDF89"
      ],
      cleanyTap: "Frohes neues Jahr! \uD83C\uDF86",
      cleanyLive: "3\u2026 2\u2026 1\u2026 T\u00DCREN AUF! \uD83C\uDF89"
    },
    tr: {
      brandSub: "H\u0130ZMETLER \u00B7 BERL\u0130N",
      brandOwner: "Sahibi: Nuri Ispirli",
      badge: "YILBA\u015EI A\u00C7ILI\u015EI \u00B7 31.12.2026",
      titleHtml: '<span class="cgl-berlin">Berlin\u2019de</span> \u00E7ok \u00F6zel bir yenilik birazdan\u00A0ba\u015Fl\u0131yor',
      sub: "Clean&Go\u00A0Berlin\u2019in yepyeni dijital d\u00FCnyas\u0131 tam saatinde a\u00E7\u0131l\u0131yor \u2013 daha modern ve daha\u00A0h\u0131zl\u0131.",
      hrs: "SAAT", min: "DAK\u0130KA", sec: "SAN\u0130YE",
      tzDe: "Berlin 12:00",
      tzEn: "Londra 11:00",
      tzTr: "\u0130stanbul 14:00",
      musicOff: "\uD83C\uDFB5 Clean&Go Berlin",
      musicOn:  "Clean&Go Berlin",
      wa: "\u015Eimdiden WhatsApp ile ula\u015F\u0131n",
      imp: "K\u00FCnye / Impressum",
      liveTitle: "Yay\u0131nday\u0131z!",
      liveSub: "Yeni Clean&Go Berlin\u2019e ho\u015F geldiniz.",
      impHead: "Impressum \u00B7 Clean&Go Berlin",
      impClose: "Kapat",
      cleanyIdle: [
        "A\u00E7\u0131l\u0131\u015Fa \u00E7ok az kald\u0131! \u2728",
        "Fi\u015Fek i\u00E7in dokun! \uD83C\uDF86",
        "M\u00FCzi\u011Fi a\u00E7, dans edelim! \uD83C\uDFB5",
        "Birazdan yay\u0131nday\u0131z! \uD83D\uDC4B"
      ],
      cleanyDance: [
        "Ritimle dans zaman\u0131! \uD83C\uDFB5",
        "Y\u0131lba\u015F\u0131 enerjisi! \u2728",
        "Ekstra fi\u015Fek i\u00E7in dokun! \uD83C\uDF86",
        "Kap\u0131lar a\u00E7\u0131l\u0131yor! \uD83C\uDF89"
      ],
      cleanyTap: "Mutlu y\u0131llar Berlin! \uD83C\uDF86",
      cleanyLive: "3\u2026 2\u2026 1\u2026 A\u00C7ILDIK! \uD83C\uDF89"
    },
    en: {
      brandSub: "SERVICES \u00B7 BERLIN",
      brandOwner: "Owner: Nuri Ispirli",
      badge: "NEW YEAR\u2019S EVE LAUNCH \u00B7 31.12.2026",
      titleHtml: 'Something special is launching in\u00A0<span class="cgl-berlin">Berlin</span>',
      sub: "The brand-new Clean&Go\u00A0Berlin experience opens right on time \u2013 sleeker, faster and built around\u00A0you.",
      hrs: "HOURS", min: "MINUTES", sec: "SECONDS",
      tzDe: "Berlin 12:00 CET",
      tzEn: "London 11:00 GMT",
      tzTr: "Istanbul 14:00 TRT",
      musicOff: "\uD83C\uDFB5 Clean&Go Berlin",
      musicOn:  "Clean&Go Berlin",
      wa: "Message us on WhatsApp now",
      imp: "Legal Notice / Impressum",
      liveTitle: "We are LIVE!",
      liveSub: "Welcome to the new Clean&Go Berlin.",
      impHead: "Legal Notice \u00B7 Clean&Go Berlin",
      impClose: "Close",
      cleanyIdle: [
        "Launch time is near! \u2728",
        "Tap for fireworks! \uD83C\uDF86",
        "Hit play & watch me! \uD83C\uDFB5",
        "Big reveal soon! \uD83D\uDC4B"
      ],
      cleanyDance: [
        "Dancing to the beat! \uD83C\uDFB5",
        "Berlin NYE vibes! \u2728",
        "Tap for extra sparks! \uD83C\uDF86",
        "Doors open soon! \uD83C\uDF89"
      ],
      cleanyTap: "Happy New Year! \uD83C\uDF86",
      cleanyLive: "3\u2026 2\u2026 1\u2026 WE\u2019RE LIVE! \uD83C\uDF89"
    }
  };

  function detectLang(){
    try {
      var m = qs.match(/[?&]lang=(de|tr|en)/i);
      if (m) return m[1].toLowerCase();
      var saved = localStorage.getItem("cg_lang") || localStorage.getItem("cleango_lang");
      if (saved && TR[saved.toLowerCase().slice(0, 2)]) return saved.toLowerCase().slice(0, 2);
      var nav = String(navigator.language || "de").toLowerCase().slice(0, 2);
      if (TR[nav]) return nav;
    } catch (_) {}
    return "de";
  }

    var CGL_FLAG_DE = '<svg class="cgl-flag" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.4" fill="#111"/><rect y="5.3" width="24" height="5.4" fill="#dd0000"/><rect y="10.6" width="24" height="5.4" fill="#ffce00"/></svg>';
  var CGL_FLAG_GB = '<svg class="cgl-flag" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#012169"/><path d="M0 0L24 16M24 0L0 16" stroke="#fff" stroke-width="3.2"/><path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.6"/><path d="M12 0V16M0 8H24" stroke="#fff" stroke-width="5"/><path d="M12 0V16M0 8H24" stroke="#C8102E" stroke-width="3"/></svg>';
  var CGL_FLAG_TR = '<svg class="cgl-flag" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#E30A17"/><circle cx="9.5" cy="8" r="4.1" fill="#fff"/><circle cx="10.8" cy="8" r="3.3" fill="#E30A17"/><polygon points="13.4,8 14.63,7.59 14.64,6.29 15.42,7.33 16.66,6.94 15.9,8 16.66,9.06 15.42,8.67 14.64,9.71 14.63,8.41" fill="#fff"/></svg>';
  var curLang = detectLang();

  /* ===== MUSIK: ECHTE BERLIN_IM_TAKT.MP3 (ANZEIGENAME: Clean&Go Berlin) ===== */
  var mp3Sources = [
    "./Berlin_im_Takt.mp3",
    "./assets/Berlin_im_Takt.mp3",
    "https://www.cleanandgo-berlin.de/Berlin_im_Takt.mp3",
    "https://raw.githubusercontent.com/Nuri6625/Clean-GoDienstleistungen/main/Berlin_im_Takt.mp3"
  ];
  var bgAudio = null;
  var musicPlaying = false;

  function tryPlayIndex(idx, onFailAll){
    if (!musicPlaying) return;
    if (idx >= mp3Sources.length) {
      if (onFailAll) onFailAll();
      return;
    }
    if (!bgAudio) {
      bgAudio = new Audio();
      bgAudio.loop = true;
      bgAudio.preload = "auto";
      bgAudio.volume = 0.78;
    }
    bgAudio.onerror = function(){
      if (musicPlaying) tryPlayIndex(idx + 1, onFailAll);
    };
    bgAudio.src = mp3Sources[idx];
    try {
      var p = bgAudio.play();
      if (p && typeof p.catch === "function") {
        p.catch(function(){
          if (musicPlaying) tryPlayIndex(idx + 1, onFailAll);
        });
      }
    } catch (_) {
      tryPlayIndex(idx + 1, onFailAll);
    }
  }

  function startMusic(onStateChange){
    musicPlaying = true;
    if (onStateChange) onStateChange(true);
    tryPlayIndex(0, function(){
      musicPlaying = false;
      if (onStateChange) onStateChange(false);
    });
  }

  function stopMusic(fadeOut){
    musicPlaying = false;
    if (bgAudio) {
      bgAudio.onerror = null;
      if (fadeOut && !bgAudio.paused) {
        var fadeIv = setInterval(function(){
          if (!bgAudio || bgAudio.volume <= 0.08) {
            clearInterval(fadeIv);
            try { if (bgAudio) { bgAudio.pause(); bgAudio.volume = 0.78; } } catch (_) {}
            return;
          }
          bgAudio.volume = Math.max(0, bgAudio.volume - 0.10);
        }, 55);
      } else {
        try { bgAudio.pause(); } catch (_) {}
      }
    }
  }

  function findRealCleanySrc(){
    try {
      var sels = [
        ".cg-cl21-rig-box img",
        ".cg-cl21-actor img",
        "img[src*='cleany' i]",
        "#cgCl21OrbWrap img",
        "img[alt*='cleany' i]"
      ];
      for (var i = 0; i < sels.length; i++) {
        var el = document.querySelector(sels[i]);
        if (el && el.id !== "cglCleanyImg" && el.getAttribute("src") && el.getAttribute("src").length > 4) {
          return el.getAttribute("src");
        }
      }
    } catch (_) {}
    return CLEANY_FALLBACK_IMG;
  }

  function mountGate(){
    if (document.getElementById("cgLaunchGate")) return;

    var css = document.createElement("style");
    css.id = "cgLaunchGateStyle";
    css.textContent = [
      "html body #cgLaunchGate,html body #cgLaunchGate *{-webkit-tap-highlight-color:transparent !important;-webkit-touch-callout:none;}","html body #cgLaunchGate *:focus,html body #cgLaunchGate *:focus-visible,html body #cgLaunchGate *:active{outline:none !important;}","html body #cgLaunchGate #cglLogoRing,html body #cgLaunchGate #cgLaunchCleany,html body #cgLaunchGate button,html body #cgLaunchGate a{user-select:none;-webkit-user-select:none;}","html body #cgLaunchGate{position:fixed;inset:0;z-index:2147483646;display:flex;flex-direction:column;justify-content:space-between;align-items:center;min-height:100dvh;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:calc(12px + env(safe-area-inset-top,0px)) 16px calc(16px + env(safe-area-inset-bottom,0px));background:radial-gradient(circle at 50% 16%,#1a1530 0%,#0a0f1f 58%,#050710 100%);color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;transition:opacity 0.75s ease,transform 0.75s ease;box-sizing:border-box;}",
      "html body #cgLaunchGate.is-revealing{opacity:0;transform:scale(1.02);pointer-events:none;}",
      "html body #cgLaunchGate #cgLaunchFx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;}",
      "html body #cgLaunchGate .cgl-top,html body #cgLaunchGate .cgl-mid,html body #cgLaunchGate .cgl-bot{position:relative;z-index:2;width:100%;max-width:660px;}",
      "html body #cgLaunchGate .cgl-top{display:flex;align-items:center;justify-content:space-between;gap:10px;}",
      "html body #cgLaunchGate .cgl-langs{display:inline-flex;gap:3px;padding:3px;border-radius:999px;background:rgba(15,23,42,0.88);border:1px solid rgba(44,164,190,0.32);}",
      "html body #cgLaunchGate .cgl-lbtn{appearance:none;border:0;background:transparent;color:#cbd5e1;font-size:11.5px;font-weight:700;padding:5px 10px;border-radius:999px;cursor:pointer;transition:background .18s,color .18s;}",
      "html body #cgLaunchGate .cgl-lbtn.is-act{background:linear-gradient(135deg,#5CC8DF,#0F6D87);color:#0b0f1e;}",
      "html body #cgLaunchGate .cgl-music{appearance:none;display:inline-flex;align-items:center;gap:7px;border:1px solid rgba(44,164,190,0.48);background:rgba(15,23,42,0.90);color:#E0F2FE;font-size:12px;font-weight:700;padding:7px 13px;border-radius:999px;cursor:pointer;transition:transform .16s,background .2s,box-shadow .2s;}",
      "html body #cgLaunchGate .cgl-music:active{transform:scale(0.96);}",
      "html body #cgLaunchGate .cgl-music.is-on{background:rgba(184,134,32,0.34);border-color:#7DD3FC;box-shadow:0 0 18px rgba(44,164,190,0.36);}",
      "html body #cgLaunchGate .cgl-eq{display:none;align-items:flex-end;gap:2px;height:11px;}",
      "html body #cgLaunchGate .cgl-music.is-on .cgl-eq{display:inline-flex;}",
      "html body #cgLaunchGate .cgl-eq i{display:block;width:2.5px;border-radius:2px;background:#E0F2FE;animation:cglEq 0.62s ease-in-out infinite alternate;}",
      "html body #cgLaunchGate .cgl-eq i:nth-child(2){animation-delay:0.16s;}",
      "html body #cgLaunchGate .cgl-eq i:nth-child(3){animation-delay:0.32s;}",
      "@keyframes cglEq{0%{height:3px;}100%{height:11px;}}",

      "html body #cgLaunchGate .cgl-mid{display:flex;flex-direction:column;align-items:center;text-align:center;margin:auto 0;padding:8px 4px;}",
      "html body #cgLaunchGate .cgl-brand-hero{display:flex;flex-direction:column;align-items:center;margin-bottom:14px;}",
      "html body #cgLaunchGate .cgl-logo-ring{position:relative;width:clamp(84px,21vw,106px);height:clamp(84px,21vw,106px);border-radius:50%;padding:3.5px;margin-bottom:11px;cursor:pointer;transform:translateZ(0);}",
      "html body #cgLaunchGate .cgl-logo-halo{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,#7DD3FC,#157A96,#E0F2FE,#0F6D87,#7DD3FC);animation:cglRingSpin 8s linear infinite;box-shadow:0 10px 28px rgba(0,0,0,0.5),0 0 28px rgba(44,164,190,0.30);}",
      "@keyframes cglRingSpin{0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}",
      "html body #cgLaunchGate .cgl-logo-stage{position:relative;z-index:2;width:100%;height:100%;border-radius:50%;overflow:hidden;background:#ffffff;border:2px solid #0b1020;}",
      "html body #cgLaunchGate .cgl-logo-stage img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;}",

      "html body #cgLaunchGate .cgl-wordmark{display:inline-flex;align-items:baseline;justify-content:center;font-size:clamp(1.72rem,6.6vw,2.52rem);font-weight:900;letter-spacing:0.06em;line-height:1;color:#ffffff;perspective:420px;text-shadow:0 4px 16px rgba(0,0,0,0.48);}",
      "html body #cgLaunchGate .cgl-ch{display:inline-block;transform-style:preserve-3d;will-change:transform;}",
      "html body #cgLaunchGate .cgl-ch.cgl-amp{color:#2CA4BE;margin:0 2px;font-weight:900;text-shadow:0 0 12px rgba(239,68,68,0.42);}",
      "html body #cgLaunchGate .cgl-wordmark.is-anim .cgl-ch{animation:cglLetterWave 1.15s cubic-bezier(0.22,1,0.36,1) both;animation-delay:calc(var(--ci,0) * 52ms);}",
      "html body #cgLaunchGate .cgl-wordmark.is-anim .cgl-ch.is-spin-e{animation:cglSpinE 1.35s cubic-bezier(0.22,1,0.36,1) 0.10s both;}",
      "html body #cgLaunchGate .cgl-wordmark.is-anim .cgl-ch.is-spin-o{animation:cglSpinO 1.35s cubic-bezier(0.22,1,0.36,1) 0.34s both;}",
      "html body #cgLaunchGate .cgl-wordmark.is-anim .cgl-ch.cgl-amp{animation:cglAmpPop 1.15s ease 0.24s both;}",
      "@keyframes cglLetterWave{0%{transform:translateY(0) rotateY(0deg);}35%{transform:translateY(-5px) rotateY(22deg);color:#E0F2FE;}70%{transform:translateY(1px) rotateY(-8deg);}100%{transform:translateY(0) rotateY(0deg);}}",
      "@keyframes cglSpinE{0%{transform:rotateY(0deg) scale(1);}45%{transform:rotateY(180deg) scale(1.12);color:#E0F2FE;}100%{transform:rotateY(360deg) scale(1);}}",
      "@keyframes cglSpinO{0%{transform:rotateY(0deg) scale(1);}45%{transform:rotateY(-180deg) scale(1.12);color:#E0F2FE;}100%{transform:rotateY(-360deg) scale(1);}}",
      "@keyframes cglAmpPop{0%,100%{transform:scale(1) rotate(0deg);}45%{transform:scale(1.22) rotate(-10deg);}75%{transform:scale(1.06) rotate(5deg);}}",

      "html body #cgLaunchGate .cgl-sub-rot{position:relative;height:20px;width:270px;max-width:88vw;margin-top:6px;overflow:hidden;}",
      "html body #cgLaunchGate .cgl-sub-item{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transition:opacity 0.55s ease,transform 0.55s ease;white-space:nowrap;}",
      "html body #cgLaunchGate .cgl-sub-item.is-svc{font-size:clamp(0.66rem,2.1vw,0.80rem);font-weight:800;letter-spacing:0.24em;color:#2CA4BE;text-transform:uppercase;opacity:1;transform:translateY(0);}",
      "html body #cgLaunchGate .cgl-sub-item.is-own{font-size:11.5px;font-weight:700;letter-spacing:0.12em;color:#cbd5e1;opacity:0;transform:translateY(12px);}",
      "html body #cgLaunchGate .cgl-sub-rot.is-owner .cgl-sub-item.is-svc{opacity:0;transform:translateY(-12px);}",
      "html body #cgLaunchGate .cgl-sub-rot.is-owner .cgl-sub-item.is-own{opacity:1;transform:translateY(0);}",

      "html body #cgLaunchGate .cgl-badge{display:inline-flex;align-items:center;gap:7px;padding:5px 13px;border-radius:999px;font-size:10.5px;font-weight:800;letter-spacing:0.11em;color:#E0F2FE;background:rgba(212,160,58,0.14);border:1px solid rgba(44,164,190,0.38);margin-bottom:10px;}",
      "html body #cgLaunchGate .cgl-bdot{width:7px;height:7px;border-radius:50%;background:#2CA4BE;box-shadow:0 0 9px #2CA4BE;animation:cglDotPulse 1.5s ease-in-out infinite;}",
      "@keyframes cglDotPulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:0.42;transform:scale(0.72);}}",
      "html body #cgLaunchGate .cgl-title{margin:0 0 8px;font-size:clamp(1.24rem,4.3vw,1.98rem);line-height:1.18;font-weight:800;color:#f8fafc;text-wrap:balance;}",
      "html body #cgLaunchGate .cgl-berlin{display:inline-block;white-space:nowrap;font-size:1.30em;font-weight:900;letter-spacing:0.02em;background:linear-gradient(180deg,#ffffff 12%,#E0F2FE 58%,#e8a938 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 12px rgba(44,164,190,0.40));}",
      "html body #cgLaunchGate .cgl-sub{margin:0 0 16px;max-width:460px;font-size:clamp(0.84rem,2.4vw,0.96rem);line-height:1.45;color:#cbd5e1;text-wrap:balance;}",
      "html body #cgLaunchGate .cgl-grid{display:grid;grid-template-columns:repeat(3,minmax(82px,124px));gap:10px;justify-content:center;width:100%;margin-bottom:14px;}",
      "html body #cgLaunchGate .cgl-box{position:relative;overflow:hidden;padding:13px 6px 11px;border-radius:16px;background:linear-gradient(180deg,rgba(19,29,52,0.94),rgba(10,16,32,0.95));border:1px solid rgba(44,164,190,0.40);box-shadow:0 10px 26px rgba(0,0,0,0.44),inset 0 1px 0 rgba(255,255,255,0.10);}",
      "html body #cgLaunchGate .cgl-box::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#E0F2FE,#2CA4BE,#E0F2FE,transparent);opacity:0.82;}",
      "html body #cgLaunchGate .cgl-num{font-size:clamp(1.88rem,7.2vw,2.88rem);font-weight:900;line-height:1;letter-spacing:0.03em;color:#fff7e0;font-variant-numeric:tabular-nums;}",
      "html body #cgLaunchGate .cgl-num.is-tick{animation:cglTickPop 0.22s ease;}",
      "@keyframes cglTickPop{0%{transform:scale(1.05);}100%{transform:scale(1);}}",
      "html body #cgLaunchGate .cgl-lbl{margin-top:5px;font-size:10px;font-weight:700;letter-spacing:0.13em;color:#2CA4BE;}",
      "html body #cgLaunchGate .cgl-tzs{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;margin-bottom:6px;}",
      "html body #cgLaunchGate .cgl-tz{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;white-space:nowrap;border-radius:999px;font-size:11px;font-weight:600;color:#e2e8f0;background:rgba(15,23,42,0.84);border:1px solid rgba(44,164,190,0.20);}","html body #cgLaunchGate .cgl-flag{width:16px;height:11px;border-radius:2px;flex-shrink:0;display:inline-block;box-shadow:0 0 0 1px rgba(255,255,255,0.22);}",
      "html body #cgLaunchGate .cgl-bot{display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:8px;}",
      "html body #cgLaunchGate .cgl-wa{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 21px;border-radius:999px;background:linear-gradient(135deg,#22c55e,#15803d);color:#ffffff;font-size:13px;font-weight:700;text-decoration:none;box-shadow:0 8px 22px rgba(22,163,74,0.34);}",
      "html body #cgLaunchGate .cgl-foot{display:flex;align-items:center;gap:14px;font-size:12px;color:#94a3b8;}",
      "html body #cgLaunchGate .cgl-imp-btn{appearance:none;border:0;background:transparent;color:#e2e8f0;text-decoration:underline;cursor:pointer;font-size:12px;padding:4px;}",

      /* ===== CLEANY FREISTEHEND + 100% EINZEILIGE SPRECHBLASE INKL. SYMBOL (DESKTOP & MOBIL) ===== */
      "html body #cgLaunchGate #cgLaunchCleany{position:fixed;top:56%;left:14px;z-index:5;display:inline-flex;align-items:center;gap:9px;width:auto;max-width:calc(100vw - 24px);opacity:0;pointer-events:none;transform:translate3d(-125%,-50%,0);transition:transform 0.52s cubic-bezier(0.22,1,0.36,1),opacity 0.36s ease;cursor:pointer;will-change:transform,opacity;}",
      "html body #cgLaunchGate #cgLaunchCleany.is-right{left:auto;right:14px;flex-direction:row-reverse;transform:translate3d(125%,-50%,0);}",
      "html body #cgLaunchGate #cgLaunchCleany.is-show{opacity:1;pointer-events:auto;transform:translate3d(0,-50%,0);}",
      "html body #cgLaunchGate #cgLaunchCleany .cgl-cl-fig{position:relative;flex-shrink:0;width:72px;height:80px;display:flex;align-items:flex-end;justify-content:center;background:transparent;border:none;border-radius:0;overflow:visible;}",
      "html body #cgLaunchGate #cgLaunchCleany .cgl-cl-fig img{width:100%;height:100%;object-fit:contain;display:block;background:transparent;border:none;border-radius:0;filter:drop-shadow(0 8px 16px rgba(0,0,0,0.58)) drop-shadow(0 0 12px rgba(44,164,190,0.28));transform-origin:50% 90%;animation:cglCleanyIdle 2.1s ease-in-out infinite;}",
      "html body #cgLaunchGate #cgLaunchCleany .cgl-cl-fig img.is-round-fb{border-radius:50%;object-fit:cover;width:62px;height:62px;}",
      "@keyframes cglCleanyIdle{0%,100%{transform:translateY(0) rotate(-3deg);}50%{transform:translateY(-5px) rotate(3deg);}}",
      "html body #cgLaunchGate.is-music-on #cgLaunchCleany .cgl-cl-fig img{animation:cglCleanyGroove 0.62s ease-in-out infinite;}",
      "@keyframes cglCleanyGroove{0%,100%{transform:translateY(0) rotate(-7deg) scale(1,1);}25%{transform:translateY(-8px) rotate(2deg) scale(1.04,0.97);}50%{transform:translateY(-1px) rotate(8deg) scale(0.98,1.04);}75%{transform:translateY(-7px) rotate(-2deg) scale(1.04,0.97);}}",
      "html body #cgLaunchGate #cgLaunchCleany .cgl-notes{position:absolute;top:-13px;left:50%;transform:translateX(-50%);display:none;gap:5px;pointer-events:none;font-size:13px;color:#E0F2FE;text-shadow:0 2px 8px rgba(0,0,0,0.65);}",
      "html body #cgLaunchGate.is-music-on #cgLaunchCleany.is-show .cgl-notes{display:flex;}",
      "html body #cgLaunchGate #cgLaunchCleany .cgl-notes span{display:inline-block;animation:cglNoteFloat 1.3s ease-in-out infinite;}",
      "html body #cgLaunchGate #cgLaunchCleany .cgl-notes span:nth-child(2){animation-delay:0.42s;color:#7DD3FC;}",
      "@keyframes cglNoteFloat{0%{opacity:0;transform:translateY(6px) scale(0.8);}40%{opacity:1;transform:translateY(-4px) scale(1.05);}100%{opacity:0;transform:translateY(-15px) scale(0.9);}}",
      "html body #cgLaunchGate #cgLaunchCleany .cgl-cl-bub{display:inline-flex;align-items:center;white-space:nowrap;width:max-content;max-width:calc(100vw - 110px);overflow:hidden;text-overflow:ellipsis;padding:7px 12px;border-radius:999px;background:rgba(13,20,38,0.94);border:1px solid rgba(44,164,190,0.50);color:#fff7e0;font-size:12px;font-weight:700;line-height:1.2;box-shadow:0 8px 20px rgba(0,0,0,0.46);}",

      "@media (max-width: 768px){",
      "  html body #cgLaunchGate #cgLaunchCleany{top:auto;bottom:calc(112px + env(safe-area-inset-bottom,0px));left:8px;gap:6px;max-width:calc(100vw - 16px);transform:translate3d(-125%,0,0);}",
      "  html body #cgLaunchGate #cgLaunchCleany.is-right{left:auto;right:8px;transform:translate3d(125%,0,0);}",
      "  html body #cgLaunchGate #cgLaunchCleany.is-show{transform:translate3d(0,0,0);}",
      "  html body #cgLaunchGate #cgLaunchCleany .cgl-cl-fig{width:46px;height:52px;}",
      "  html body #cgLaunchGate #cgLaunchCleany .cgl-cl-fig img.is-round-fb{width:42px;height:42px;}",
      "  html body #cgLaunchGate #cgLaunchCleany .cgl-cl-bub{max-width:calc(100vw - 72px);padding:5px 10px;font-size:10.6px;line-height:1.18;}",
      "  html body #cgLaunchGate #cgLaunchCleany .cgl-notes{top:-10px;font-size:11px;}",
      "}"
    ].join("\n");
    document.head.appendChild(css);

    var gate = document.createElement("div");
    gate.id = "cgLaunchGate";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.innerHTML =
      '<canvas id="cgLaunchFx" aria-hidden="true"></canvas>' +
      '<div class="cgl-top">' +
        '<div class="cgl-langs" role="group" aria-label="Language">' +
          '<button type="button" class="cgl-lbtn" data-cgl-lang="de">DE</button>' +
          '<button type="button" class="cgl-lbtn" data-cgl-lang="tr">TR</button>' +
          '<button type="button" class="cgl-lbtn" data-cgl-lang="en">EN</button>' +
        '</div>' +
        '<button type="button" class="cgl-music" id="cgLaunchMusicBtn">' +
          '<span class="cgl-eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
          '<span id="cglMusicTxt"></span>' +
        '</button>' +
      '</div>' +
      '<div class="cgl-mid">' +
        '<div class="cgl-brand-hero">' +
          '<div class="cgl-logo-ring" id="cglLogoRing" title="Clean&Go Berlin">' +
            '<div class="cgl-logo-halo" aria-hidden="true"></div>' +
            '<div class="cgl-logo-stage"><img src="' + LOGO_SRC + '" alt="Clean&Go Berlin Logo"></div>' +
          '</div>' +
          '<div class="cgl-wordmark" id="cglWordmark" aria-label="Clean&Go">' +
            '<span class="cgl-ch" style="--ci:0">C</span>' +
            '<span class="cgl-ch" style="--ci:1">L</span>' +
            '<span class="cgl-ch is-spin-e" style="--ci:2">E</span>' +
            '<span class="cgl-ch" style="--ci:3">A</span>' +
            '<span class="cgl-ch" style="--ci:4">N</span>' +
            '<span class="cgl-ch cgl-amp" style="--ci:5">&amp;</span>' +
            '<span class="cgl-ch" style="--ci:6">G</span>' +
            '<span class="cgl-ch is-spin-o" style="--ci:7">O</span>' +
          '</div>' +
          '<div class="cgl-sub-rot" id="cglSubRot">' +
            '<span class="cgl-sub-item is-svc" id="cglBrandSub"></span>' +
            '<span class="cgl-sub-item is-own" id="cglBrandOwner"></span>' +
          '</div>' +
        '</div>' +
        '<div class="cgl-badge"><span class="cgl-bdot" aria-hidden="true"></span><span id="cglBadge"></span></div>' +
        '<h1 class="cgl-title" id="cglTitle"></h1>' +
        '<p class="cgl-sub" id="cglSub"></p>' +
        '<div class="cgl-grid">' +
          '<div class="cgl-box"><div class="cgl-num" id="cglH">--</div><div class="cgl-lbl" id="cglHLbl"></div></div>' +
          '<div class="cgl-box"><div class="cgl-num" id="cglM">--</div><div class="cgl-lbl" id="cglMLbl"></div></div>' +
          '<div class="cgl-box"><div class="cgl-num" id="cglS">--</div><div class="cgl-lbl" id="cglSLbl"></div></div>' +
        '</div>' +
        '<div class="cgl-tzs">' +
          '<span class="cgl-tz" id="cglTzDe"></span>' +
          '<span class="cgl-tz" id="cglTzEn"></span>' +
          '<span class="cgl-tz" id="cglTzTr"></span>' +
        '</div>' +
      '</div>' +
      '<div class="cgl-bot">' +
        '<a class="cgl-wa" id="cglWa" href="https://wa.me/4917687450322" target="_blank" rel="noopener noreferrer"></a>' +
        '<div class="cgl-foot">' +
          '<span>&copy; 2027 Clean&amp;Go Berlin</span>' +
          '<button type="button" class="cgl-imp-btn" id="cglImpBtn"></button>' +
        '</div>' +
      '</div>' +
      '<div id="cgLaunchCleany" role="button" tabindex="0" aria-label="Cleany">' +
        '<div class="cgl-cl-fig">' +
          '<div class="cgl-notes" aria-hidden="true"><span>\u266A</span><span>\u266B</span></div>' +
          '<img id="cglCleanyImg" src="' + CLEANY_FALLBACK_IMG + '" alt="Cleany">' +
        '</div>' +
        '<div class="cgl-cl-bub" id="cglCleanyBub"></div>' +
      '</div>';

    /* Shadow-DOM Impressum: 100% immun gegen Hell-Modus-CSS der Hauptseite */
    var legalHost = document.createElement("div");
    legalHost.id = "cgLaunchLegalHost";
    gate.appendChild(legalHost);
    var legalRoot = legalHost.attachShadow ? legalHost.attachShadow({ mode: "open" }) : legalHost;
    legalRoot.innerHTML =
      '<style>' +
        '.wrap{position:fixed;inset:0;z-index:2147483647;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(3,7,18,0.88);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-sizing:border-box;}' +
        '.wrap.open{display:flex;}' +
        '.box{width:100%;max-width:440px;padding:22px 24px;border-radius:20px;background:#0b1120;border:1.5px solid rgba(44,164,190,0.58);color:#f8fafc;font-size:14px;line-height:1.68;box-shadow:0 24px 60px rgba(0,0,0,0.75);text-align:left;box-sizing:border-box;}' +
        'h3{margin:0 0 12px;color:#E0F2FE;font-size:17px;font-weight:800;}' +
        '.txt{color:#e2e8f0;}' +
        '.txt strong{color:#ffffff;font-weight:800;}' +
        '.txt a{color:#E0F2FE;text-decoration:underline;}' +
        '.cls{margin-top:16px;padding:9px 22px;border-radius:999px;border:0;background:linear-gradient(135deg,#5CC8DF,#d4a03a);color:#0b0f1e;font-size:13.5px;font-weight:800;cursor:pointer;}' +
      '</style>' +
      '<div class="wrap" id="legWrap">' +
        '<div class="box">' +
          '<h3 id="legHead"></h3>' +
          '<div class="txt"><strong>Clean&amp;Go Berlin Dienstleistungen</strong><br>Inhaber: Nuri Ispirli<br>Potsdamer Stra\u00DFe 37, 14943 Luckenwalde<br>Tel.: <a href="tel:+4917664179293">+49 176 64179293</a> &middot; WhatsApp: <a href="https://wa.me/4917687450322" target="_blank" rel="noopener">+49 176 87450322</a><br>E-Mail: <a href="mailto:info@cleanandgo-berlin.de">info@cleanandgo-berlin.de</a></div>' +
          '<button type="button" class="cls" id="legClose"></button>' +
        '</div>' +
      '</div>';

    var legWrap  = legalRoot.getElementById("legWrap");
    var legHead  = legalRoot.getElementById("legHead");
    var legClose = legalRoot.getElementById("legClose");
    legWrap.addEventListener("click", function(ev){
      if (ev.target === legWrap || ev.target === legClose) legWrap.classList.remove("open");
    });

    document.body.appendChild(gate);

    var musicBtn   = document.getElementById("cgLaunchMusicBtn");
    var musicTxt   = document.getElementById("cglMusicTxt");
    var wordmark   = document.getElementById("cglWordmark");
    var subRot     = document.getElementById("cglSubRot");
    var cleanyEl   = document.getElementById("cgLaunchCleany");
    var cleanyImg  = document.getElementById("cglCleanyImg");
    var cleanyBub  = document.getElementById("cglCleanyBub");

    function fitCleanyOneLine(){
      if (!cleanyBub) return;
      cleanyBub.style.fontSize = "";
      var mob = window.innerWidth <= 768;
      var fs = mob ? 10.6 : 12.0;
      var minFs = mob ? 8.6 : 10.0;
      var tries = 0;
      while (cleanyBub.scrollWidth > cleanyBub.clientWidth + 1 && fs > minFs && tries < 8) {
        fs -= 0.35;
        cleanyBub.style.fontSize = fs.toFixed(2) + "px";
        tries++;
      }
    }

    var cvs = document.getElementById("cgLaunchFx");
    var ctx = cvs && cvs.getContext ? cvs.getContext("2d", { alpha: false }) : null;
    var particles = [];
    var rafId = 0;
    var alive = true;
    var isMob = window.innerWidth <= 768;
    var minFrameMs = isMob ? 34 : 18;
    var lastFrameTs = 0;
    var lastBurst = 0;
    var colors = ["#7DD3FC", "#E0F2FE", "#2CA4BE", "#ffffff", "#fb923c"];

    function resizeCvs(){
      if (!cvs) return;
      isMob = window.innerWidth <= 768;
      minFrameMs = isMob ? 34 : 18;
      cvs.width  = Math.min(window.innerWidth, 1280);
      cvs.height = Math.min(window.innerHeight, 900);
      fitCleanyOneLine();
    }
    resizeCvs();
    window.addEventListener("resize", resizeCvs, { passive: true });

    function spawnBurst(cx, cy, count){
      if (!cvs) return;
      var maxP = isMob ? 64 : 110;
      if (particles.length > maxP) particles.splice(0, particles.length - Math.floor(maxP * 0.5));
      var col = colors[Math.floor(Math.random() * colors.length)];
      var n = isMob ? Math.min(count, 20) : count;
      for (var i = 0; i < n; i++) {
        var ang = (Math.PI * 2 * i) / n + (Math.random() * 0.25);
        var spd = 1.0 + Math.random() * 3.0;
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          alpha: 1, decay: 0.017 + Math.random() * 0.014,
          r: 1.4 + Math.random() * 1.8, col: (i % 3 === 0 ? "#ffffff" : col)
        });
      }
    }

    function drawFx(ts){
      if (!alive || !ctx) return;
      rafId = requestAnimationFrame(drawFx);
      if (document.hidden) return;
      if (ts - lastFrameTs < minFrameMs) return;
      lastFrameTs = ts;

      ctx.fillStyle = "rgba(8, 12, 24, 0.30)";
      ctx.fillRect(0, 0, cvs.width, cvs.height);
      var burstGap = musicPlaying ? (isMob ? 1500 : 1200) : (isMob ? 2300 : 1900);
      if (!lastBurst || (ts - lastBurst) > burstGap) {
        lastBurst = ts;
        spawnBurst(cvs.width * (0.16 + Math.random() * 0.68), cvs.height * (0.10 + Math.random() * 0.30), 22);
      }
      for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.036; p.vx *= 0.985; p.alpha -= p.decay;
        if (p.alpha <= 0.03) { particles.splice(i, 1); continue; }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.col;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }
      ctx.globalAlpha = 1;
    }
    if (ctx) {
      ctx.fillStyle = "#080c18";
      ctx.fillRect(0, 0, cvs.width, cvs.height);
      spawnBurst(cvs.width * 0.5, cvs.height * 0.22, 24);
      rafId = requestAnimationFrame(drawFx);
    }

    var cleanyStep = 0;
    var cleanyShowTmr = 0;
    var cleanyHideTmr = 0;
    var brandCycleIv = 0;
    var brandPhase = 0;
    var unlocked = false;

    function syncCleanyAvatar(){
      var realSrc = findRealCleanySrc();
      if (realSrc && cleanyImg) {
        if (cleanyImg.getAttribute("src") !== realSrc) cleanyImg.setAttribute("src", realSrc);
        cleanyImg.classList.toggle("is-round-fb", realSrc === LOGO_SRC);
      }
    }
    syncCleanyAvatar();
    setTimeout(syncCleanyAvatar, 700);
    setTimeout(syncCleanyAvatar, 2000);

    function triggerWordmarkSpin(){
      if (!wordmark) return;
      wordmark.classList.remove("is-anim");
      void wordmark.offsetWidth;
      wordmark.classList.add("is-anim");
    }
    setTimeout(triggerWordmarkSpin, 550);

    brandCycleIv = setInterval(function(){
      if (!alive || document.hidden) return;
      syncCleanyAvatar();
      brandPhase = (brandPhase + 1) % 3;
      triggerWordmarkSpin();
      if (subRot) subRot.classList.toggle("is-owner", (brandPhase === 2));
    }, 4800);

    function showCleanySide(customText, holdMs){
      if (!alive || !cleanyEl) return;
      syncCleanyAvatar();
      var t = TR[curLang] || TR.de;
      var pool = musicPlaying ? (t.cleanyDance || []) : (t.cleanyIdle || []);
      cleanyBub.textContent = customText || pool[cleanyStep % pool.length] || "";
      var goRight = (cleanyStep % 2) === 1;
      cleanyEl.classList.toggle("is-right", goRight);
      cleanyEl.classList.add("is-show");
      fitCleanyOneLine();
      cleanyStep++;
      if (cvs) {
        spawnBurst(goRight ? (cvs.width * 0.78) : (cvs.width * 0.22), cvs.height * 0.26, 16);
      }
      clearTimeout(cleanyHideTmr);
      cleanyHideTmr = setTimeout(function(){
        if (!unlocked && cleanyEl) cleanyEl.classList.remove("is-show");
      }, holdMs || (musicPlaying ? 6200 : 4400));
    }

    function scheduleCleanyLoop(){
      clearTimeout(cleanyShowTmr);
      var gap = musicPlaying ? 8800 : 11200;
      cleanyShowTmr = setTimeout(function(){
        if (!alive || unlocked) return;
        if (!document.hidden) showCleanySide(null, musicPlaying ? 6200 : 4400);
        scheduleCleanyLoop();
      }, gap);
    }

    setTimeout(function(){
      if (!alive || unlocked) return;
      showCleanySide(null, 4400);
      scheduleCleanyLoop();
    }, 2600);

    function applyLang(lg){
      curLang = TR[lg] ? lg : "de";
      var t = TR[curLang];
      try { localStorage.setItem("cg_lang", curLang); } catch (_) {}
      document.getElementById("cglBrandSub").textContent   = t.brandSub;
      document.getElementById("cglBrandOwner").textContent = t.brandOwner;
      document.getElementById("cglBadge").textContent      = t.badge;
      document.getElementById("cglTitle").innerHTML        = t.titleHtml;
      document.getElementById("cglSub").textContent        = t.sub;
      document.getElementById("cglHLbl").textContent       = t.hrs;
      document.getElementById("cglMLbl").textContent       = t.min;
      document.getElementById("cglSLbl").textContent       = t.sec;
      document.getElementById("cglTzDe").innerHTML = CGL_FLAG_DE + "<span>" + t.tzDe + "</span>";
      document.getElementById("cglTzEn").innerHTML = CGL_FLAG_GB + "<span>" + t.tzEn + "</span>";
      document.getElementById("cglTzTr").innerHTML = CGL_FLAG_TR + "<span>" + t.tzTr + "</span>";
      document.getElementById("cglWa").textContent         = "\uD83D\uDCAC " + t.wa;
      document.getElementById("cglImpBtn").textContent     = t.imp;
      legHead.textContent  = t.impHead;
      legClose.textContent = t.impClose;
      musicTxt.textContent = musicPlaying ? t.musicOn : t.musicOff;
      var lbtns = gate.querySelectorAll("[data-cgl-lang]");
      for (var i = 0; i < lbtns.length; i++) {
        lbtns[i].classList.toggle("is-act", lbtns[i].getAttribute("data-cgl-lang") === curLang);
      }
      fitCleanyOneLine();
    }

    gate.addEventListener("click", function(ev){
      var lb = ev.target && ev.target.closest ? ev.target.closest("[data-cgl-lang]") : null;
      if (lb) { applyLang(lb.getAttribute("data-cgl-lang")); return; }
      if (ev.target && ev.target.closest && ev.target.closest("#cglLogoRing")) {
        triggerWordmarkSpin();
        if (cvs) spawnBurst(cvs.width * 0.5, cvs.height * 0.22, 22);
        return;
      }
      if (ev.target && ev.target.closest && ev.target.closest("#cgLaunchMusicBtn")) {
        if (musicPlaying) {
          stopMusic(false);
          gate.classList.remove("is-music-on");
          musicBtn.classList.remove("is-on");
          musicTxt.textContent = TR[curLang].musicOff;
          scheduleCleanyLoop();
        } else {
          startMusic(function(on){
            gate.classList.toggle("is-music-on", on);
            musicBtn.classList.toggle("is-on", on);
            musicTxt.textContent = on ? TR[curLang].musicOn : TR[curLang].musicOff;
            if (on) {
              showCleanySide(null, 6500);
              scheduleCleanyLoop();
            }
          });
        }
        return;
      }
      if (ev.target && ev.target.closest && ev.target.closest("#cgLaunchCleany")) {
        var t = TR[curLang] || TR.de;
        cleanyBub.textContent = t.cleanyTap;
        fitCleanyOneLine();
        triggerWordmarkSpin();
        if (cvs) {
          spawnBurst(cvs.width * 0.30, cvs.height * 0.24, 22);
          spawnBurst(cvs.width * 0.70, cvs.height * 0.26, 22);
        }
        clearTimeout(cleanyHideTmr);
        cleanyHideTmr = setTimeout(function(){ if (!unlocked && cleanyEl) cleanyEl.classList.remove("is-show"); }, 3800);
        return;
      }
      if (ev.target && ev.target.id === "cglImpBtn") { legWrap.classList.add("open"); return; }
    });
    applyLang(curLang);

    var lastSecStr = "";
    function pad2(n){ return n < 10 ? "0" + n : String(n); }

    function runUnlockReveal(){
      if (unlocked) return;
      unlocked = true;
      clearTimeout(cleanyShowTmr);
      clearTimeout(cleanyHideTmr);
      clearInterval(brandCycleIv);
      legWrap.classList.remove("open");

      document.getElementById("cglH").textContent = "00";
      document.getElementById("cglM").textContent = "00";
      document.getElementById("cglS").textContent = "00";
      document.getElementById("cglTitle").textContent = "\uD83C\uDF89 " + TR[curLang].liveTitle;
      document.getElementById("cglSub").textContent   = TR[curLang].liveSub;
      triggerWordmarkSpin();
      showCleanySide(TR[curLang].cleanyLive, 2600);

      if (cvs) {
        spawnBurst(cvs.width * 0.24, cvs.height * 0.24, 30);
        spawnBurst(cvs.width * 0.50, cvs.height * 0.20, 36);
        spawnBurst(cvs.width * 0.76, cvs.height * 0.26, 30);
        setTimeout(function(){
          if (!alive || !cvs) return;
          spawnBurst(cvs.width * 0.35, cvs.height * 0.28, 28);
          spawnBurst(cvs.width * 0.65, cvs.height * 0.22, 28);
        }, 420);
      }

      setTimeout(function(){
        stopMusic(true);
        try { window.scrollTo(0, 0); } catch (_) {}
        unlockPageImmediate();
        try {
          window.dispatchEvent(new Event("resize"));
          window.dispatchEvent(new Event("scroll"));
        } catch (_) {}
        gate.classList.add("is-revealing");
        setTimeout(function(){
          alive = false;
          cancelAnimationFrame(rafId);
          if (gate.parentNode) gate.parentNode.removeChild(gate);
          if (css.parentNode) css.parentNode.removeChild(css);
          try { window.dispatchEvent(new Event("resize")); } catch (_) {}
        }, 820);
      }, 1500);
    }

    function updateCountdown(){
      if (unlocked) return;
      var diff = targetTs - Date.now();
      if (diff <= 0) {
        runUnlockReveal();
        return;
      }
      var totalSec = Math.floor(diff / 1000);
      var h = Math.floor(totalSec / 3600);
      var m = Math.floor((totalSec % 3600) / 60);
      var s = totalSec % 60;
      var sStr = pad2(s);
      document.getElementById("cglH").textContent = pad2(h);
      document.getElementById("cglM").textContent = pad2(m);
      var sEl = document.getElementById("cglS");
      if (sStr !== lastSecStr) {
        lastSecStr = sStr;
        sEl.textContent = sStr;
        sEl.classList.remove("is-tick");
        void sEl.offsetWidth;
        sEl.classList.add("is-tick");
      }
      setTimeout(updateCountdown, 250);
    }

    document.addEventListener("visibilitychange", function(){ if (!document.hidden) updateCountdown(); });
    window.addEventListener("focus", function(){ updateCountdown(); });
    updateCountdown();
  }

  if (document.body) mountGate();
  else document.addEventListener("DOMContentLoaded", mountGate);
})();