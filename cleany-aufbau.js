/* Clean&Go Berlin - Cleany v7 (Zero-Flicker Mobile-GPU, Viereck-Sprechblase neben Mund, Edle Hallo-Schrift, 7 Szenen, MJ-Moonwalk, 30s) */
(function(){
  "use strict";
  if (window.__cgAufbauV7Active) return;
  window.__cgAufbauV7Active = true;

  var CLEANY_PNG_URL = "./assets/cleany_offer_standing.png?v=7";
  var LANG_KEY = "cg_aufbau_lang_v7";
  var curLang = "de";
  try {
    var sv = localStorage.getItem(LANG_KEY);
    if (sv === "de" || sv === "tr" || sv === "en") curLang = sv;
  } catch (_) {}

  var isMobileGpu = false;
  try {
    isMobileGpu = window.matchMedia("(max-width: 768px)").matches || window.matchMedia("(pointer: coarse)").matches;
  } catch (_) {}

  var UI_I18N = {
    de: {
      sub: "DIENSTLEISTUNGEN",
      owner: "Inh. Nuri Ispirli",
      pill: "IN K\u00DCRZE VERF\u00DCGBAR \u00B7 FINALE PHASE",
      h1: "Die Seite ist noch im Aufbau.",
      descHtml: "Wir arbeiten am letzten Feinschliff unseres neuen Online-Auftritts.<br>In K\u00FCrze sind wir wieder f\u00FCr Sie verf\u00FCgbar \u2013 bis bald!",
      progHead: "\u2728 NEUER AUFTRITT \u00B7 FEINSCHLIFF",
      progNote: "\uD83D\uDE9A Abholung & Lieferung in 1\u20133 Werktagen in ganz Berlin",
      waBtn: "\uD83D\uDCAC WhatsApp 24/7: 0176 64179293",
      telBtn: "\uD83D\uDCDE Direkt anrufen",
      foot: "CLEAN&GO DIENSTLEISTUNGEN \u00B7 INH. NURI ISPIRLI",
      audioReady: "Bereit zum Abspielen",
      audioPlaying: "L\u00E4uft \u00B7 Berlin im Takt",
      audioPaused: "Pausiert",
      audioErr: "Audio auf diesem Ger\u00E4t nicht verf\u00FCgbar",
      pills: {
        teppich: "Teppich", flicken: "Teppich flicken", sofa: "Sofa & Polster",
        garten: "Garten", boden: "Geb\u00E4ude & B\u00FCro", schnee: "Winterdienst", entruempelung: "Entr\u00FCmpelung"
      },
      cleanyHello: "Hallo, ich bin Cleany!",
      btnNext: "\u23ED\uFE0F N\u00E4chste",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCall: "\uD83E\uDD81 Cleany rufen",
      sceneTag: {
        teppich: "\u2728 Bio-Teppichreinigung",
        flicken: "\uD83E\uDDF5 Teppich flicken",
        sofa: "\uD83D\uDECB\uFE0F Sofa & Polster",
        garten: "\uD83C\uDF3F Gartenpflege",
        boden: "\uD83C\uDFE2 Geb\u00E4ude & B\u00FCro",
        schnee: "\u2744\uFE0F Winterdienst",
        entruempelung: "\uD83D\uDCE6 Entr\u00FCmpelung"
      },
      scenes: {
        teppich:       "Unsere neue Seite ist schon zu 95 % fertig! Teppich-Abholung & Bio-Tiefenw\u00E4sche laufen in Berlin zu 100 % weiter.",
        flicken:       "95 % geschafft! Ich flicke & repariere auch Teppichfransen und Kanten liebevoll von Hand.",
        sofa:          "Bald live (95 %)! Auch Sofas & Polster reinige ich schonend bis in die Faser \u2013 einfach per WhatsApp anfragen.",
        garten:        "Schon 95 % fertig! Bei der Gartenpflege gie\u00DFe, m\u00E4he und schneide ich Hecken sauber in Form.",
        boden:         "Nur noch 5 % bis zum Start! Geb\u00E4ude-, Treppenhaus- & B\u00FCroreinigung erledige ich gr\u00FCndlich & termintreu.",
        schnee:        "95 % stehen! Im Winterdienst r\u00E4ume ich Schnee und streue zuverl\u00E4ssig f\u00FCr sichere Wege in Berlin.",
        entruempelung: "Gleich geht\u2019s los (95 %)! Schnelle, diskrete Entr\u00FCmpelungen besenrein \u2013 WhatsApp 24/7: 0176 64179293."
      }
    },
    tr: {
      sub: "H\u0130ZMETLER",
      owner: "Sahibi Nuri Ispirli",
      pill: "\u00C7OK YAKINDA YAYINDA \u00B7 SON A\u015EAMA",
      h1: "Web sitemiz yap\u0131m a\u015Famas\u0131nda.",
      descHtml: "Yeni web sitemizin son r\u00F6tu\u015Flar\u0131n\u0131 tamamlyoruz.<br>\u00C7ok yak\u0131nda yepyeni halimizle tekrar sizlerleyiz!",
      progHead: "\u2728 YEN\u0130 TASARIM \u00B7 SON DOKUNU\u015E",
      progNote: "\uD83D\uDE9A Berlin genelinde 1\u20133 i\u015F g\u00FCn\u00FCnde al\u0131m & teslimat",
      waBtn: "\uD83D\uDCAC WhatsApp 7/24: 0176 64179293",
      telBtn: "\uD83D\uDCDE Hemen Ara",
      foot: "CLEAN&GO H\u0130ZMETLER \u00B7 SAH\u0130B\u0130 NUR\u0130 ISP\u0130RL\u0130",
      audioReady: "Dinlemeye haz\u0131r",
      audioPlaying: "\u00C7al\u0131yor \u00B7 Berlin im Takt",
      audioPaused: "Duraklat\u0131ld\u0131",
      audioErr: "Ses dosyas\u0131 y\u00FCklenemedi",
      pills: {
        teppich: "Hal\u0131", flicken: "Hal\u0131 Tamiri", sofa: "Koltuk Y\u0131kama",
        garten: "Bah\u00E7e", boden: "Bina & Ofis", schnee: "K\u0131\u015F Hizmeti", entruempelung: "Tahliye"
      },
      cleanyHello: "Merhaba, ben Cleany!",
      btnNext: "\u23ED\uFE0F Sonraki",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCall: "\uD83E\uDD81 Cleany\u2019yi \u00C7a\u011F\u0131r",
      sceneTag: {
        teppich: "\u2728 Bio Hal\u0131 Y\u0131kama",
        flicken: "\uD83E\uDDF5 Hal\u0131 Tamiri",
        sofa: "\uD83D\uDECB\uFE0F Koltuk Y\u0131kama",
        garten: "\uD83C\uDF3F Bah\u00E7e Bak\u0131m\u0131",
        boden: "\uD83C\uDFE2 Bina & Ofis",
        schnee: "\u2744\uFE0F K\u0131\u015F Hizmeti",
        entruempelung: "\uD83D\uDCE6 Tahliye"
      },
      scenes: {
        teppich:       "Yeni sitemiz %95 haz\u0131r! Berlin genelinde bio hal\u0131 y\u0131kama, al\u0131m ve teslimat kesintisiz devam ediyor.",
        flicken:       "%95 tamamland\u0131! Hal\u0131 sa\u00E7ak ve kenar tamirlerini de \u00F6zenle elde yap\u0131yorum.",
        sofa:          "Neredeyse yay\u0131nday\u0131z (%95)! Koltuk ve kanepeleri derinlemesine temizliyorum \u2013 WhatsApp\u2019tan yaz\u0131n.",
        garten:        "%95 bitti! Bah\u00E7e sulama, \u00E7im bi\u00E7me ve \u00E7it budama i\u015Flerinizde Berlin\u2019de tek adresiniz.",
        boden:         "A\u00E7\u0131l\u0131\u015Fa sadece %5 kald\u0131! Bina, merdiven ve ofis temizli\u011Fini titizlikle yap\u0131yorum.",
        schnee:        "%95 haz\u0131r! K\u0131\u015F hizmetinde kar k\u00FCreme ve tuzlama ile yollar\u0131n\u0131z\u0131 g\u00FCvenle a\u00E7\u0131k tutuyorum.",
        entruempelung: "\u00C7ok az kald\u0131 (%95)! H\u0131zl\u0131 ev ve depo tahliye hizmeti \u2013 WhatsApp 7/24: 0176 64179293."
      }
    },
    en: {
      sub: "CLEANING & SERVICES",
      owner: "Owner Nuri Ispirli",
      pill: "LAUNCHING SOON \u00B7 FINAL POLISH",
      h1: "Our website is under construction.",
      descHtml: "We are putting the finishing touches on our brand-new online presence.<br>We will be back online very soon \u2013 see you shortly!",
      progHead: "\u2728 NEW WEBSITE \u00B7 FINAL POLISH",
      progNote: "\uD83D\uDE9A Pickup & delivery in 1\u20133 business days across Berlin",
      waBtn: "\uD83D\uDCAC WhatsApp 24/7: 0176 64179293",
      telBtn: "\uD83D\uDCDE Call Directly",
      foot: "CLEAN&GO SERVICES \u00B7 OWNER NURI ISPIRLI",
      audioReady: "Ready to play",
      audioPlaying: "Playing \u00B7 Berlin im Takt",
      audioPaused: "Paused",
      audioErr: "Audio unavailable on this device",
      pills: {
        teppich: "Carpets", flicken: "Rug Repair", sofa: "Sofa & Upholstery",
        garten: "Garden", boden: "Building & Office", schnee: "Winter Service", entruempelung: "Clearance"
      },
      cleanyHello: "Hello, I\u2019m Cleany!",
      btnNext: "\u23ED\uFE0F Next",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCall: "\uD83E\uDD81 Call Cleany",
      sceneTag: {
        teppich: "\u2728 Bio Carpet Care",
        flicken: "\uD83E\uDDF5 Rug Repair",
        sofa: "\uD83D\uDECB\uFE0F Sofa & Upholstery",
        garten: "\uD83C\uDF3F Garden Care",
        boden: "\uD83C\uDFE2 Building & Office",
        schnee: "\u2744\uFE0F Winter Service",
        entruempelung: "\uD83D\uDCE6 Clearance"
      },
      scenes: {
        teppich:       "Our new website is 95% ready! Berlin carpet pickup & bio deep cleaning run 100% as usual.",
        flicken:       "95% done! I also carefully mend carpet fringes and edges by hand.",
        sofa:          "Almost live (95%)! I gently deep-clean sofas & upholstery \u2013 message us on WhatsApp anytime.",
        garten:        "95% complete! Watering, lawn care & hedge trimming from one trusted team in Berlin.",
        boden:         "Only 5% left! I keep buildings, staircases & offices spotless and right on schedule.",
        schnee:        "95% ready! Reliable snow clearing & gritting for safe Berlin walkways.",
        entruempelung: "Launching shortly (95%)! Fast, discreet property & cellar clearance \u2013 WhatsApp 24/7: 0176 64179293."
      }
    }
  };

  /* ================= 1) AUDIO PLAYER (ZERO-FLICKER) ================= */
  function initAudioPlayer(){
    var audio = document.getElementById("cgBgAudio");
    var playBtn = document.getElementById("cgAudioPlayBtn");
    var volEl = document.getElementById("cgAudioVol");
    var volTxt = document.getElementById("cgAudioVolTxt");
    var statEl = document.getElementById("cgAudioStatus");
    if (!audio || !playBtn) return;

    audio.volume = 0.5;
    if (volEl) {
      volEl.addEventListener("input", function(){
        var v = Math.max(0, Math.min(100, parseInt(volEl.value, 10) || 0));
        audio.volume = v / 100;
        if (volTxt) volTxt.textContent = v + "%";
      });
    }

    function syncAudioUi(){
      var tr = UI_I18N[curLang] || UI_I18N.de;
      var playing = !audio.paused && !audio.ended;
      playBtn.classList.toggle("is-playing", playing);
      playBtn.innerHTML = playing ? "&#10074;&#10074;" : "&#9654;";
      if (statEl) statEl.textContent = playing ? tr.audioPlaying : (audio.currentTime > 0 ? tr.audioPaused : tr.audioReady);
    }

    playBtn.addEventListener("click", function(){
      if (audio.paused) {
        var pr = audio.play();
        if (pr && typeof pr.catch === "function") {
          pr.catch(function(){
            var tr = UI_I18N[curLang] || UI_I18N.de;
            if (statEl) statEl.textContent = tr.audioErr;
          });
        }
      } else {
        audio.pause();
      }
    });
    audio.addEventListener("play", syncAudioUi);
    audio.addEventListener("pause", syncAudioUi);
    audio.addEventListener("ended", syncAudioUi);
    audio.addEventListener("error", function(){
      var tr = UI_I18N[curLang] || UI_I18N.de;
      if (statEl) statEl.textContent = tr.audioErr;
    });
    window.__cgSyncAudioUi = syncAudioUi;
  }

  /* ================= 2) STYLES: VIERECK-SPRECHBLASE NEBEN MUND + EDLE HALLO-SCHRIFT + MOBILE-GPU ================= */
  var css = [
    "#cgCl7Stage{position:fixed;inset:0;z-index:9990;pointer-events:none;overflow:hidden;contain:layout style}",
    ".cg-cl7-actor{position:fixed;left:0;width:136px;height:166px;opacity:0;will-change:transform,opacity;backface-visibility:hidden;-webkit-backface-visibility:hidden;pointer-events:none;transition:opacity .32s ease}",
    ".cg-cl7-actor.is-live{opacity:1;pointer-events:auto}",
    ".cg-cl7-actor.is-bottom{bottom:10px;top:auto}",
    ".cg-cl7-actor.is-top{top:10px;bottom:auto}",
    ".cg-cl7-rig-box{width:136px;height:162px;cursor:pointer;position:relative;transform:translateZ(0)}",
    ".cg-cl7-turn{width:100%;height:100%;transform-origin:50% 78%;will-change:transform;backface-visibility:hidden}",
    ".cg-cl7-svg{width:100%;height:100%;overflow:visible;display:block}",
    ".cg-cl7-mob-img{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;user-select:none;-webkit-user-drag:none;transform-origin:50% 88%;will-change:transform}",
    ".cg-cl7-shadow{position:absolute;left:50%;bottom:3px;width:78px;height:11px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at center,rgba(2,6,23,.56),transparent 72%);pointer-events:none}",
    ".cg-cl7-glint{position:absolute;bottom:6px;left:50%;width:94px;height:14px;transform:translateX(-50%);background:radial-gradient(ellipse at center,rgba(246,220,160,.68),transparent 72%);opacity:0;transition:opacity .22s ease;pointer-events:none}",
    ".cg-cl7-actor.is-moonwalk .cg-cl7-glint{opacity:1}",

    /* VIERECKIGE SPRECHBLASE DIREKT NEBEN CLEANY (RECHTS ODER LINKS AM KOPF, MIT ZEIGER ZUM MUND!) */
    ".cg-cl7-bubble{position:absolute;top:6px;width:254px;max-width:calc(100vw - 122px);padding:10px 24px 9px 12px;border-radius:12px;background:linear-gradient(155deg,#141d33 0%,#0f172a 100%);color:#f8fafc;border:1.5px solid rgba(232,196,116,.78);box-shadow:0 12px 28px rgba(2,6,23,.68);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:left;opacity:0;pointer-events:none;backface-visibility:hidden;transition:opacity .28s ease,transform .32s cubic-bezier(.22,1,.36,1)}",
    /* Wenn Cleany links steht -> Viereck-Blase direkt RECHTS neben seinem Kopf, Pfeil zeigt nach links */
    ".cg-cl7-actor.is-edge-left .cg-cl7-bubble{left:calc(100% + 6px);right:auto;transform:translate3d(-10px,0,0) scale(.94)}",
    ".cg-cl7-actor.is-say.is-edge-left .cg-cl7-bubble{opacity:1;pointer-events:auto;transform:translate3d(0,0,0) scale(1)}",
    ".cg-cl7-actor.is-edge-left .cg-cl7-bubble::before{content:'';position:absolute;left:-7px;top:24px;width:12px;height:12px;background:#131c31;border-left:1.5px solid rgba(232,196,116,.78);border-bottom:1.5px solid rgba(232,196,116,.78);transform:rotate(45deg)}",
    /* Wenn Cleany rechts steht -> Viereck-Blase direkt LINKS neben seinem Kopf, Pfeil zeigt nach rechts */
    ".cg-cl7-actor.is-edge-right .cg-cl7-bubble{right:calc(100% + 6px);left:auto;transform:translate3d(10px,0,0) scale(.94)}",
    ".cg-cl7-actor.is-say.is-edge-right .cg-cl7-bubble{opacity:1;pointer-events:auto;transform:translate3d(0,0,0) scale(1)}",
    ".cg-cl7-actor.is-edge-right .cg-cl7-bubble::before{content:'';position:absolute;right:-7px;top:24px;width:12px;height:12px;background:#11192c;border-right:1.5px solid rgba(232,196,116,.78);border-top:1.5px solid rgba(232,196,116,.78);transform:rotate(45deg)}",

    /* Edle eigene Schriftart & Gold-Bernstein-Farbe fuer "Hallo, ich bin Cleany!" */
    ".cg-cl7-hello{display:block;font-family:Georgia,'Palatino Linotype','Book Antiqua',Palatino,serif;font-style:italic;font-size:15px;font-weight:900;letter-spacing:.02em;line-height:1.18;margin-bottom:5px;padding-bottom:5px;border-bottom:1px solid rgba(232,196,116,.24);background:linear-gradient(90deg,#fef08a 0%,#fbbf24 52%,#fb923c 100%);-webkit-background-clip:text;background-clip:text;color:transparent}",
    /* Kleines Dienstleistungs-Etikett */
    ".cg-cl7-stag{display:inline-block;padding:2px 7px;margin-bottom:4px;border-radius:6px;background:rgba(220,38,38,.22);border:1px solid rgba(248,113,113,.38);color:#fde68a;font-size:9.4px;font-weight:800;letter-spacing:.03em}",
    /* Info-Text bewusst kleiner, ruhiger & edler als die Begruessung */
    ".cg-cl7-line{display:block;font-size:10.6px;line-height:1.38;font-weight:500;color:#cbd5e1;cursor:pointer}",
    ".cg-cl7-acts{display:flex;align-items:center;gap:5px;margin-top:7px;padding-top:6px;border-top:1px solid rgba(148,163,184,.16)}",
    ".cg-cl7-mbtn{padding:3px 7px;border-radius:7px;border:1px solid rgba(232,196,116,.40);background:rgba(255,255,255,.05);color:#f1f5f9;font-size:9.8px;font-weight:800;cursor:pointer}",
    ".cg-cl7-mbtn:hover{background:rgba(232,196,116,.18);color:#fde68a}",
    ".cg-cl7-x{position:absolute;top:6px;right:6px;width:18px;height:18px;border-radius:6px;border:1px solid rgba(255,255,255,.20);background:rgba(255,255,255,.07);color:#e2e8f0;font-size:11px;font-weight:900;line-height:1;cursor:pointer;display:grid;place-items:center}",
    ".cg-cl7-x:hover{background:#dc2626;color:#fff;border-color:#dc2626}",

    /* Dezenter Ruf-Chip unten rechts in den 30s-Pausen */
    "#cgCl7CallChip{position:fixed;right:12px;bottom:12px;z-index:9988;display:none;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:#121827;color:#fde68a;border:1.3px solid rgba(232,196,116,.62);box-shadow:0 8px 22px rgba(2,6,23,.55);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:11.4px;font-weight:900;cursor:pointer}",
    "#cgCl7CallChip.is-show{display:inline-flex}",

    /* Mobile-Abmessungen: passt auch auf 360px Handy perfekt nebeneinander ohne Abschneiden! */
    "@media(max-width:640px){.cg-cl7-actor{width:92px;height:118px}.cg-cl7-rig-box{width:92px;height:114px}.cg-cl7-shadow{width:54px;height:8px}.cg-cl7-bubble{top:2px;width:224px;max-width:calc(100vw - 110px);padding:8px 22px 7px 10px;border-radius:11px}.cg-cl7-hello{font-size:13.2px;margin-bottom:4px;padding-bottom:4px}.cg-cl7-stag{font-size:8.8px;padding:1.5px 6px}.cg-cl7-line{font-size:9.8px;line-height:1.34}.cg-cl7-mbtn{font-size:9.2px;padding:2.5px 6px}#cgCl7CallChip{right:10px;bottom:10px;padding:6px 10px;font-size:10.6px}}",
    "@media(prefers-reduced-motion:reduce){#cgCl7Stage,#cgCl7CallChip{display:none!important}}"
  ].join("\n");

  var styleTag = document.createElement("style");
  styleTag.id = "cgAufbauV7Css";
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  /* ================= 3) DESKTOP: 7-ZONEN-HYBRID-SVG OHNE HEAVY-BLUR | MOBIL: PURE GPU 3D-PNG ================= */
  var DESKTOP_SVG =
    '<svg class="cg-cl7-svg" viewBox="-46 -6 392 418" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<clipPath id="cg7CTail"><polygon points="200,222 300,222 300,332 200,332"/></clipPath>' +
        '<clipPath id="cg7CLLeg"><polygon points="74,244 164,244 166,310 170,400 74,400"/></clipPath>' +
        '<clipPath id="cg7CRLeg"><polygon points="161,244 218,244 260,400 162,400"/></clipPath>' +
        '<clipPath id="cg7CLArm"><polygon points="0,100 128,146 122,212 86,236 0,228"/></clipPath>' +
        '<clipPath id="cg7CRArm"><polygon points="202,150 300,114 300,244 212,244 200,206"/></clipPath>' +
        '<clipPath id="cg7CTorso"><polygon points="106,142 218,142 218,268 184,278 140,278 108,268"/></clipPath>' +
        '<clipPath id="cg7CHead"><polygon points="80,0 266,0 258,158 216,182 156,196 108,172 84,132"/></clipPath>' +
      '</defs>' +
      '<g id="cg7Body">' +
        '<g id="cg7Tail"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg7CTail)"/></g>' +
        '<g id="cg7LLeg"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg7CLLeg)"/></g>' +
        '<g id="cg7RLeg"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg7CRLeg)"/></g>' +
        '<g id="cg7Upper">' +
          '<g id="cg7LArm"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg7CLArm)"/></g>' +
          '<g id="cg7RArm"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg7CRArm)"/></g>' +
          '<g id="cg7Torso"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg7CTorso)"/></g>' +
          '<g id="cg7Head"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg7CHead)"/></g>' +
        '</g>' +
      '</g>' +
    '</svg>';

  var MOBILE_IMG_HTML = '<img class="cg-cl7-mob-img" id="cg7MobImg" src="' + CLEANY_PNG_URL + '" alt="Cleany 3D">';

  var PAUSE_MS = 30000, FIRST_DELAY = 1800, WALK_IN_MS = 2600, TALK_MS = 7800, CAPTIP_MS = 460, MOONWALK_MS = 2500;
  var CORNERS = [
    { v: "bottom", side: "left"  },
    { v: "top",    side: "right" },
    { v: "bottom", side: "right" },
    { v: "top",    side: "left"  }
  ];
  var SCENE_ORDER = ["teppich", "flicken", "sofa", "garten", "boden", "schnee", "entruempelung"];

  var stage = document.createElement("div");
  stage.id = "cgCl7Stage";
  stage.setAttribute("aria-live", "polite");

  var actor = document.createElement("div");
  actor.className = "cg-cl7-actor is-bottom is-edge-left";
  actor.innerHTML =
    '<div class="cg-cl7-bubble" id="cgCl7Bub">' +
      '<button type="button" class="cg-cl7-x" id="cgCl7Close" aria-label="Schlie\u00DFen">&times;</button>' +
      '<span class="cg-cl7-hello" id="cgCl7Hello"></span>' +
      '<span class="cg-cl7-stag" id="cgCl7Stag"></span>' +
      '<span class="cg-cl7-line" id="cgCl7Line" title="WhatsApp"></span>' +
      '<div class="cg-cl7-acts">' +
        '<button type="button" class="cg-cl7-mbtn" id="cgCl7NextBtn"></button>' +
        '<button type="button" class="cg-cl7-mbtn" id="cgCl7MoonBtn"></button>' +
      '</div>' +
    '</div>' +
    '<div class="cg-cl7-rig-box" id="cgCl7RigBox">' +
      '<div class="cg-cl7-glint" aria-hidden="true"></div>' +
      '<div class="cg-cl7-shadow" aria-hidden="true"></div>' +
      '<div class="cg-cl7-turn" id="cgCl7Turn">' + (isMobileGpu ? MOBILE_IMG_HTML : DESKTOP_SVG) + '</div>' +
    '</div>';
  stage.appendChild(actor);

  var callChip = document.createElement("button");
  callChip.type = "button";
  callChip.id = "cgCl7CallChip";

  var q = function(sel){ return actor.querySelector(sel); };
  var rig = {
    turn: q("#cgCl7Turn"),
    mobImg: q("#cg7MobImg"),
    body: q("#cg7Body"), upper: q("#cg7Upper"), head: q("#cg7Head"), tail: q("#cg7Tail"),
    lArm: q("#cg7LArm"), rArm: q("#cg7RArm"), lLeg: q("#cg7LLeg"), rLeg: q("#cg7RLeg"),
    hello: q("#cgCl7Hello"), stag: q("#cgCl7Stag"), line: q("#cgCl7Line"),
    nextBtn: q("#cgCl7NextBtn"), moonBtn: q("#cgCl7MoonBtn"), close: q("#cgCl7Close")
  };

  /* Gecachte Viewport-Breite -> 0 Layout-Reads im requestAnimationFrame-Loop! */
  var cachedVw = window.innerWidth || 1024;
  window.addEventListener("resize", function(){ cachedVw = window.innerWidth || 1024; }, { passive: true });

  var cornerIdx = 0, sceneIdx = 0, activeScene = "teppich", animMode = "idle", modeStart = 0, facingDir = -1;
  var curX = -160, fromX = -160, targetX = 16, entryX = -160, nextTimer = 0, rafId = 0, lastTs = 0, walkPhase = 0;

  function easeInOut(t){ return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2; }
  function easeOut(t){ return 1 - Math.pow(1 - t, 3); }
  function clamp01(t){ return t < 0 ? 0 : (t > 1 ? 1 : t); }

  function rotAt(deg, px, py, tx, ty, skX){
    var s = "";
    if (tx || ty) s += "translate(" + (tx||0).toFixed(1) + "," + (ty||0).toFixed(1) + ") ";
    s += "rotate(" + (deg||0).toFixed(2) + " " + px + " " + py + ")";
    if (skX) s += " translate(" + px + "," + py + ") skewX(" + skX.toFixed(2) + ") translate(" + (-px) + "," + (-py) + ")";
    return s;
  }

  function setDesktopPose(p){
    if (!rig.body) return;
    rig.body.setAttribute("transform",  "translate(0," + (p.bodyY||0).toFixed(1) + ")");
    rig.upper.setAttribute("transform", rotAt(p.torsoR||0, 162, 248, 0, p.breathY||0, 0));
    rig.head.setAttribute("transform",  rotAt(p.headR||0,  166, 152, 0, p.headY||0, 0));
    rig.tail.setAttribute("transform",  rotAt(p.tailR||0,  206, 278, 0, 0, 0));
    rig.lArm.setAttribute("transform",  rotAt(p.lArmR||0,  114, 174, 0, p.lArmY||0, 0));
    rig.rArm.setAttribute("transform",  rotAt(p.rArmR||0,  208, 178, 0, p.rArmY||0, 0));
    rig.lLeg.setAttribute("transform",  rotAt(p.lLegR||0,  140, 258, 0, p.lLegY||0, p.lLegSk||0));
    rig.rLeg.setAttribute("transform",  rotAt(p.rLegR||0,  184, 258, 0, p.rLegY||0, p.rLegSk||0));
  }

  function updateCleanyBubble(){
    var tr = UI_I18N[curLang] || UI_I18N.de;
    rig.hello.textContent   = tr.cleanyHello;
    rig.stag.textContent    = (tr.sceneTag && tr.sceneTag[activeScene]) || "";
    rig.line.textContent    = (tr.scenes && tr.scenes[activeScene]) || tr.scenes.teppich;
    rig.nextBtn.textContent = tr.btnNext;
    rig.moonBtn.textContent = tr.btnMoon;
    callChip.textContent    = tr.btnCall;
  }

  function applyLanguage(lg){
    if (!UI_I18N[lg]) lg = "de";
    curLang = lg;
    try { localStorage.setItem(LANG_KEY, lg); } catch (_) {}
    document.documentElement.setAttribute("lang", lg);
    var tr = UI_I18N[lg];

    document.querySelectorAll(".cg-lbtn").forEach(function(b){ b.classList.toggle("is-on", b.getAttribute("data-cglang") === lg); });

    var byK = function(k){ return document.querySelector("[data-cg-i18n='" + k + "']"); };
    if (byK("sub"))      byK("sub").textContent = tr.sub;
    if (byK("owner"))    byK("owner").textContent = tr.owner;
    if (byK("pill"))     byK("pill").textContent = tr.pill;
    if (byK("h1"))       byK("h1").textContent = tr.h1;
    if (byK("desc"))     byK("desc").innerHTML = tr.descHtml;
    if (byK("progHead")) byK("progHead").textContent = tr.progHead;
    if (byK("progNote")) byK("progNote").textContent = tr.progNote;
    if (byK("waBtn"))    byK("waBtn").textContent = tr.waBtn;
    if (byK("telBtn"))   byK("telBtn").textContent = tr.telBtn;
    if (byK("foot"))     byK("foot").textContent = tr.foot;

    document.querySelectorAll("#cgAufbauSvcPills button[data-svc]").forEach(function(btn){
      var k = btn.getAttribute("data-svc");
      if (tr.pills[k]) btn.textContent = tr.pills[k];
    });
    if (typeof window.__cgSyncAudioUi === "function") window.__cgSyncAudioUi();
    updateCleanyBubble();
  }

  function finishAndSchedule(){
    animMode = "idle";
    actor.classList.remove("is-live", "is-say", "is-moonwalk");
    callChip.classList.add("is-show");
    if (nextTimer) clearTimeout(nextTimer);
    nextTimer = setTimeout(function(){ startCorner(""); }, PAUSE_MS);
  }

  function beginMoonwalk(nowTs){
    actor.classList.remove("is-say");
    actor.classList.add("is-moonwalk");
    animMode = "capTip"; modeStart = nowTs; fromX = curX;
  }

  function highlightActivePill(sc){
    document.querySelectorAll("#cgAufbauSvcPills button[data-svc]").forEach(function(b){
      b.classList.toggle("is-active", b.getAttribute("data-svc") === sc);
    });
  }

  function startCorner(forcedScene){
    if (document.hidden && !forcedScene) { nextTimer = setTimeout(function(){ startCorner(""); }, 5000); return; }
    if (nextTimer) { clearTimeout(nextTimer); nextTimer = 0; }
    callChip.classList.remove("is-show");

    var vw = cachedVw;
    var actW = (vw <= 640) ? 92 : 136;
    var c = CORNERS[cornerIdx % CORNERS.length]; cornerIdx++;

    activeScene = forcedScene || SCENE_ORDER[sceneIdx % SCENE_ORDER.length];
    if (!forcedScene) sceneIdx++;
    highlightActivePill(activeScene);
    updateCleanyBubble();

    var fromLeft = (c.side === "left");
    facingDir = fromLeft ? -1 : 1;
    entryX = fromLeft ? (-actW - 28) : (vw + 28);
    /* Cleany steht nahe am Rand -> Viereck-Sprechblase passt rechts/links direkt neben seinen Kopf! */
    targetX = fromLeft ? (vw <= 640 ? 8 : 26) : (vw - actW - (vw <= 640 ? 8 : 26));
    fromX = entryX; curX = entryX;

    actor.classList.toggle("is-top", c.v === "top");
    actor.classList.toggle("is-bottom", c.v === "bottom");
    actor.classList.toggle("is-edge-left", fromLeft);
    actor.classList.toggle("is-edge-right", !fromLeft);
    actor.classList.remove("is-say", "is-moonwalk");
    actor.classList.add("is-live");
    animMode = "walk"; modeStart = performance.now(); walkPhase = 0; lastTs = 0;
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  function summonScene(sc){
    highlightActivePill(sc);
    if (animMode === "talk") {
      activeScene = sc; updateCleanyBubble(); modeStart = performance.now();
      return;
    }
    startCorner(sc);
  }

  function tick(ts){
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (animMode === "idle") { rafId = 0; return; }

    var elapsed = ts - modeStart;
    var mobY = 0, mobRot = 0, mobSkX = 0;

    if (animMode === "walk") {
      var p = clamp01(elapsed / WALK_IN_MS);
      curX = fromX + (targetX - fromX) * easeOut(p);
      walkPhase += dt * 7.6;
      var s = Math.sin(walkPhase), c = Math.cos(walkPhase);
      if (isMobileGpu) {
        mobY = Math.abs(c) * -2.8;
        mobRot = -1.8 + s * 3.0;
      } else {
        setDesktopPose({
          bodyY: Math.abs(c) * -3.2, breathY: Math.sin(walkPhase * 2) * 1.1,
          torsoR: -1.8 + s * 2.0, headR: 1.5 + Math.sin(walkPhase * 2) * 1.6, tailR: Math.sin(walkPhase * 1.6) * 15,
          lLegR: s * 14, lLegY: Math.max(0, c) * -6, lLegSk: Math.max(0, c) * 4,
          rLegR: -s * 14, rLegY: Math.max(0, -c) * -6, rLegSk: Math.max(0, -c) * -4,
          lArmR: -s * 13, rArmR: s * 12
        });
      }
      if (p >= 1) { animMode = "talk"; modeStart = ts; actor.classList.add("is-say"); }
    } else if (animMode === "talk") {
      var tp = elapsed / 1000;
      var g1 = Math.sin(tp * 3.6), g2 = Math.cos(tp * 2.6);
      if (isMobileGpu) {
        mobY = Math.sin(tp * 2.4) * 2.0;
        mobRot = g2 * 2.4;
      } else {
        setDesktopPose({
          bodyY: Math.sin(tp * 2.2) * 2.0, breathY: Math.sin(tp * 3.0) * 1.3,
          torsoR: g2 * 2.2, headR: Math.sin(tp * 3.0) * 4.8, headY: Math.sin(tp * 6.0) * 1.4,
          tailR: Math.sin(tp * 4.0) * 17, lLegR: 0, rLegR: 0,
          lArmR: -10 + g1 * 14, rArmR: 8 - g2 * 12
        });
      }
      if (elapsed >= TALK_MS) beginMoonwalk(ts);
    } else if (animMode === "capTip") {
      var cp = clamp01(elapsed / CAPTIP_MS), ce = easeInOut(cp);
      if (isMobileGpu) {
        mobRot = -ce * 6.5;
        mobSkX = ce * 3.5;
      } else {
        setDesktopPose({
          bodyY: 0, torsoR: -ce * 4.2, headR: -ce * 6.5, tailR: -10 * ce,
          lLegR: -9 * ce, lLegSk: 6 * ce, rLegR: 7 * ce,
          lArmR: 11 * ce, rArmR: -22 * ce, rArmY: -7 * ce
        });
      }
      if (cp >= 1) { animMode = "moonwalk"; modeStart = ts; fromX = curX; walkPhase = 0; }
    } else if (animMode === "moonwalk") {
      var mp = clamp01(elapsed / MOONWALK_MS);
      curX = fromX + (entryX - fromX) * easeInOut(mp);
      walkPhase += dt * 7.4;
      var sl = Math.cos(walkPhase);
      if (isMobileGpu) {
        mobY = 0.8 * Math.sin(walkPhase * 2);
        mobRot = -5.5 + sl * 2.2;
        mobSkX = 4.5 + sl * 3.2;
      } else {
        var cyc = walkPhase % (Math.PI * 2);
        var lPop = cyc < Math.PI ? Math.sin(cyc) : 0;
        var rPop = cyc >= Math.PI ? Math.sin(cyc - Math.PI) : 0;
        setDesktopPose({
          bodyY: 0.9 * Math.sin(walkPhase * 2), torsoR: -4.2 + sl * 1.8, headR: -6.0 - sl * 1.8, tailR: -13 + sl * 13,
          lLegR: (-13 * lPop) + (12 * (1 - lPop) * Math.max(0, -sl)), lLegY: -5.5 * lPop, lLegSk: 8 * lPop - 3.5 * (1 - lPop),
          rLegR: (-13 * rPop) + (12 * (1 - rPop) * Math.max(0,  sl)), rLegY: -5.5 * rPop, rLegSk: 8 * rPop - 3.5 * (1 - rPop),
          lArmR: 13 + sl * 11, rArmR: -19 - sl * 9, rArmY: -5
        });
      }
      if (mp >= 1) finishAndSchedule();
    }

    actor.style.transform = "translate3d(" + curX.toFixed(1) + "px,0,0)";
    if (isMobileGpu && rig.mobImg) {
      rig.turn.style.transform = "scaleX(" + facingDir + ")";
      rig.mobImg.style.transform = "translate3d(0," + mobY.toFixed(1) + "px,0) rotate(" + mobRot.toFixed(1) + "deg) skewX(" + mobSkX.toFixed(1) + "deg)";
    } else {
      rig.turn.style.transform = "scaleX(" + facingDir + ")";
    }
    rafId = requestAnimationFrame(tick);
  }

  rig.close.addEventListener("click", function(e){ e.stopPropagation(); if (animMode === "walk" || animMode === "talk") beginMoonwalk(performance.now()); });
  rig.nextBtn.addEventListener("click", function(e){
    e.stopPropagation();
    sceneIdx = (SCENE_ORDER.indexOf(activeScene) + 1) % SCENE_ORDER.length;
    summonScene(SCENE_ORDER[sceneIdx]);
  });
  rig.moonBtn.addEventListener("click", function(e){
    e.stopPropagation();
    if (animMode === "walk" || animMode === "talk") beginMoonwalk(performance.now());
  });
  rig.line.addEventListener("click", function(){ window.open("https://wa.me/4917664179293", "_blank", "noopener,noreferrer"); });
  actor.querySelector("#cgCl7RigBox").addEventListener("click", function(){ if (animMode === "talk") beginMoonwalk(performance.now()); });
  callChip.addEventListener("click", function(){ startCorner(""); });

  function mount(){
    if (!document.body) return;
    initAudioPlayer();
    document.querySelectorAll(".cg-lbtn").forEach(function(b){
      b.addEventListener("click", function(){ applyLanguage(b.getAttribute("data-cglang")); });
    });
    document.querySelectorAll("#cgAufbauSvcPills button[data-svc]").forEach(function(b){
      b.addEventListener("click", function(){ summonScene(b.getAttribute("data-svc")); });
    });
    applyLanguage(curLang);
    document.body.appendChild(stage);
    document.body.appendChild(callChip);
    nextTimer = setTimeout(function(){ startCorner(""); }, FIRST_DELAY);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();