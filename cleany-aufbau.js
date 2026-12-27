/* Clean&Go Berlin - Mini-Cleany v8 (Splash-Intro Steuerung, Zero-Flicker GPU, Perfekte Mobile-Blase oben/unten, 7 Szenen, Reaktionen & MJ-Moonwalk) */
(function(){
  "use strict";
  if (window.__cgAufbauV8Active) return;
  window.__cgAufbauV8Active = true;

  var CLEANY_PNG_URL = "./assets/cleany_offer_standing.png?v=8";
  var LANG_KEY = "cg_aufbau_lang_v8";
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
      spOwner: "Inh. Nuri Ispirli \u00B7 Berlin",
      spKicker: "\u2605 ALLE SERVICES \u00B7 BERLIN",
      spSkip: "\u00DCberspringen \u203A",
      spSvcs: { s1: "Teppichreinigung", s2: "Gartenpflege", s3: "Geb\u00E4udereinigung", s4: "B\u00FCroreinigung", s5: "Winterdienst", s6: "Entr\u00FCmpelung" },
      pill: "IN K\u00DCRZE VERF\u00DCGBAR \u00B7 FINALE PHASE",
      h1: "Die Seite ist noch im Aufbau.",
      descHtml: "Feinschliff unseres neuen Online-Auftritts.<br>In K\u00FCrze wieder f\u00FCr Sie da \u2013 bis bald!",
      progHead: "\u2728 NEUER AUFTRITT \u00B7 FEINSCHLIFF",
      progNote: "\uD83D\uDE9A Abholung & Lieferung in 1\u20133 Werktagen in Berlin",
      waBtn: "\uD83D\uDCAC WhatsApp 24/7",
      telBtn: "\uD83D\uDCDE Direkt anrufen",
      replayBtn: "\u21BA Animation wiederholen",
      foot: "CLEAN&GO DIENSTLEISTUNGEN \u00B7 INH. NURI ISPIRLI",
      audioReady: "Bereit zum Abspielen",
      audioPlaying: "L\u00E4uft \u00B7 Berlin im Takt",
      audioPaused: "Pausiert",
      audioErr: "Audio nicht verf\u00FCgbar",
      pills: {
        teppich: "Teppich", flicken: "Teppich flicken", sofa: "Sofa & Polster",
        garten: "Garten", boden: "Geb\u00E4ude & B\u00FCro", schnee: "Winterdienst", entruempelung: "Entr\u00FCmpelung"
      },
      cleanyHello: "Hallo, ich bin Cleany!",
      btnNext: "\u23ED\uFE0F N\u00E4chste",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCall: "\uD83E\uDD81 Cleany",
      sceneIco: { teppich: "\u2728", flicken: "\uD83E\uDDF5", sofa: "\uD83D\uDECB\uFE0F", garten: "\uD83C\uDF3F", boden: "\uD83C\uDFE2", schnee: "\u2744\uFE0F", entruempelung: "\uD83D\uDCE6" },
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
        teppich:       "95 % fertig! Teppich-Abholung & Bio-Tiefenw\u00E4sche laufen in Berlin zu 100 % weiter.",
        flicken:       "95 % geschafft! Ich flicke & repariere auch Teppichfransen und Kanten von Hand.",
        sofa:          "Bald live (95 %)! Auch Sofas & Polster reinige ich schonend bis in die Faser.",
        garten:        "Schon 95 % fertig! Bei der Gartenpflege gie\u00DFe, m\u00E4he und schneide ich sauber in Form.",
        boden:         "Nur noch 5 %! Geb\u00E4ude-, Treppenhaus- & B\u00FCroreinigung gr\u00FCndlich & termintreu.",
        schnee:        "95 % stehen! Im Winterdienst r\u00E4ume ich Schnee und streue f\u00FCr sichere Wege.",
        entruempelung: "Gleich geht\u2019s los (95 %)! Schnelle, besenreine Entr\u00FCmpelung \u2013 WA 24/7: 0176 64179293."
      }
    },
    tr: {
      sub: "H\u0130ZMETLER",
      owner: "Sahibi Nuri Ispirli",
      spOwner: "Sahibi Nuri Ispirli \u00B7 Berlin",
      spKicker: "\u2605 T\u00DCM H\u0130ZMETLER \u00B7 BERL\u0130N",
      spSkip: "Ge\u00E7 \u203A",
      spSvcs: { s1: "Hal\u0131 Y\u0131kama", s2: "Bah\u00E7e Bak\u0131m\u0131", s3: "Bina Temizli\u011Fi", s4: "Ofis Temizli\u011Fi", s5: "K\u0131\u015F Hizmeti", s6: "Tahliye" },
      pill: "\u00C7OK YAKINDA YAYINDA \u00B7 SON A\u015EAMA",
      h1: "Web sitemiz yap\u0131m a\u015Famas\u0131nda.",
      descHtml: "Yeni web sitemizin son r\u00F6tu\u015Flar\u0131n\u0131 yap\u0131yoruz.<br>\u00C7ok yak\u0131nda tekrar sizlerleyiz!",
      progHead: "\u2728 YEN\u0130 TASARIM \u00B7 SON DOKUNU\u015E",
      progNote: "\uD83D\uDE9A Berlin genelinde 1\u20133 i\u015F g\u00FCn\u00FCnde al\u0131m & teslimat",
      waBtn: "\uD83D\uDCAC WhatsApp 7/24",
      telBtn: "\uD83D\uDCDE Hemen Ara",
      replayBtn: "\u21BA Animasyonu Tekrarla",
      foot: "CLEAN&GO H\u0130ZMETLER \u00B7 SAH\u0130B\u0130 NUR\u0130 ISP\u0130RL\u0130",
      audioReady: "Dinlemeye haz\u0131r",
      audioPlaying: "\u00C7al\u0131yor \u00B7 Berlin im Takt",
      audioPaused: "Duraklat\u0131ld\u0131",
      audioErr: "Ses y\u00FCklenemedi",
      pills: {
        teppich: "Hal\u0131", flicken: "Hal\u0131 Tamiri", sofa: "Koltuk Y\u0131kama",
        garten: "Bah\u00E7e", boden: "Bina & Ofis", schnee: "K\u0131\u015F Hizmeti", entruempelung: "Tahliye"
      },
      cleanyHello: "Merhaba, ben Cleany!",
      btnNext: "\u23ED\uFE0F Sonraki",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCall: "\uD83E\uDD81 Cleany",
      sceneIco: { teppich: "\u2728", flicken: "\uD83E\uDDF5", sofa: "\uD83D\uDECB\uFE0F", garten: "\uD83C\uDF3F", boden: "\uD83C\uDFE2", schnee: "\u2744\uFE0F", entruempelung: "\uD83D\uDCE6" },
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
        teppich:       "%95 haz\u0131r! Berlin genelinde bio hal\u0131 y\u0131kama ve al\u0131m-teslimat kesintisiz s\u00FCr\u00FCyor.",
        flicken:       "%95 tamam! Hal\u0131 sa\u00E7ak ve kenar tamirlerini de \u00F6zenle elde yap\u0131yorum.",
        sofa:          "Neredeyse yay\u0131nday\u0131z (%95)! Koltuk ve kanepeleri derinlemesine temizliyorum.",
        garten:        "%95 bitti! Bah\u00E7e sulama, \u00E7im bi\u00E7me ve \u00E7it budamada Berlin\u2019de yan\u0131n\u0131zday\u0131z.",
        boden:         "Sadece %5 kald\u0131! Bina, merdiven ve ofis temizli\u011Fini titizlikle yap\u0131yorum.",
        schnee:        "%95 haz\u0131r! K\u0131\u015F hizmetinde kar k\u00FCreme ve tuzlama ile yollar\u0131n\u0131z g\u00FCvende.",
        entruempelung: "\u00C7ok az kald\u0131 (%95)! H\u0131zl\u0131 ev ve depo tahliye \u2013 WA 7/24: 0176 64179293."
      }
    },
    en: {
      sub: "CLEANING & SERVICES",
      owner: "Owner Nuri Ispirli",
      spOwner: "Owner Nuri Ispirli \u00B7 Berlin",
      spKicker: "\u2605 ALL SERVICES \u00B7 BERLIN",
      spSkip: "Skip \u203A",
      spSvcs: { s1: "Carpet Cleaning", s2: "Garden Care", s3: "Building Care", s4: "Office Cleaning", s5: "Winter Service", s6: "Clearance" },
      pill: "LAUNCHING SOON \u00B7 FINAL POLISH",
      h1: "Our website is under construction.",
      descHtml: "Finishing touches on our new website.<br>We\u2019ll be back online very soon!",
      progHead: "\u2728 NEW WEBSITE \u00B7 FINAL POLISH",
      progNote: "\uD83D\uDE9A Pickup & delivery in 1\u20133 business days in Berlin",
      waBtn: "\uD83D\uDCAC WhatsApp 24/7",
      telBtn: "\uD83D\uDCDE Call Now",
      replayBtn: "\u21BA Replay Animation",
      foot: "CLEAN&GO SERVICES \u00B7 OWNER NURI ISPIRLI",
      audioReady: "Ready to play",
      audioPlaying: "Playing \u00B7 Berlin im Takt",
      audioPaused: "Paused",
      audioErr: "Audio unavailable",
      pills: {
        teppich: "Carpets", flicken: "Rug Repair", sofa: "Sofa & Upholstery",
        garten: "Garden", boden: "Building & Office", schnee: "Winter Service", entruempelung: "Clearance"
      },
      cleanyHello: "Hello, I\u2019m Cleany!",
      btnNext: "\u23ED\uFE0F Next",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCall: "\uD83E\uDD81 Cleany",
      sceneIco: { teppich: "\u2728", flicken: "\uD83E\uDDF5", sofa: "\uD83D\uDECB\uFE0F", garten: "\uD83C\uDF3F", boden: "\uD83C\uDFE2", schnee: "\u2744\uFE0F", entruempelung: "\uD83D\uDCE6" },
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
        teppich:       "95% ready! Berlin carpet pickup & bio deep cleaning run 100% as usual.",
        flicken:       "95% done! I also carefully mend carpet fringes and edges by hand.",
        sofa:          "Almost live (95%)! I gently deep-clean sofas & upholstery to the fiber.",
        garten:        "95% complete! Watering, lawn care & hedge trimming from one Berlin team.",
        boden:         "Only 5% left! Building, staircase & office cleaning right on schedule.",
        schnee:        "95% ready! Reliable snow clearing & gritting for safe Berlin paths.",
        entruempelung: "Launching soon (95%)! Fast, discreet clearance \u2013 WA 24/7: 0176 64179293."
      }
    }
  };

  /* ================= 1) SPLASH-INTRO STEUERUNG (ZUVERLAESSIG, KEIN HAENGEN, WIEDERHOLBAR) ================= */
  var splashTimer = 0;
  var splashDone = false;

  function hideSplash(onDone){
    var sp = document.getElementById("cgAufbauSplash");
    if (splashTimer) { clearTimeout(splashTimer); splashTimer = 0; }
    splashDone = true;
    if (sp) {
      sp.classList.add("is-hidden");
      sp.classList.remove("is-playing");
    }
    if (typeof onDone === "function") onDone();
  }

  function playSplash(isReplay){
    var sp = document.getElementById("cgAufbauSplash");
    if (!sp) { splashDone = true; return; }
    if (splashTimer) clearTimeout(splashTimer);
    splashDone = false;
    sp.classList.remove("is-hidden", "is-playing");
    /* Animation sauber neu starten */
    void sp.offsetWidth;
    sp.classList.add("is-playing");
    splashTimer = setTimeout(function(){
      hideSplash(function(){
        if (!isReplay && animMode === "idle") {
          if (nextTimer) clearTimeout(nextTimer);
          nextTimer = setTimeout(function(){ startCorner(""); }, 900);
        }
      });
    }, 2500);
  }

  /* ================= 2) AUDIO-PLAYER (RUCKELFREI) ================= */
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

  /* ================= 3) MINI-CLEANY V8 CSS (PERFEKTE MOBILE-BLASE OBEN/UNTEN, ZERO-CLIPPING, KLEINER RUF-CHIP) ================= */
  var css = [
    "#cgCl8Stage{position:fixed;inset:0;z-index:9990;pointer-events:none;overflow:hidden;contain:layout style}",
    ".cg-cl8-actor{position:fixed;left:0;width:138px;height:168px;opacity:0;will-change:transform,opacity;backface-visibility:hidden;-webkit-backface-visibility:hidden;pointer-events:none;transition:opacity .32s ease}",
    ".cg-cl8-actor.is-live{opacity:1;pointer-events:auto}",
    ".cg-cl8-actor.is-bottom{bottom:10px;top:auto}",
    ".cg-cl8-actor.is-top{top:10px;bottom:auto}",
    ".cg-cl8-rig-box{width:138px;height:164px;cursor:pointer;position:relative;transform:translateZ(0)}",
    ".cg-cl8-turn{width:100%;height:100%;transform-origin:50% 80%;will-change:transform;backface-visibility:hidden}",
    ".cg-cl8-svg{width:100%;height:100%;overflow:visible;display:block}",
    ".cg-cl8-mob-img{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;user-select:none;-webkit-user-drag:none;transform-origin:50% 88%;will-change:transform}",
    ".cg-cl8-mob-badge{position:absolute;top:16px;right:2px;width:24px;height:24px;border-radius:50%;background:#121827;border:1.4px solid rgba(232,196,116,.8);display:none;place-items:center;font-size:12px;box-shadow:0 4px 10px rgba(0,0,0,.45);transform:scale(.6);opacity:0;transition:transform .28s cubic-bezier(.22,1,.36,1),opacity .25s ease}",
    ".cg-cl8-actor.is-say .cg-cl8-mob-badge{display:grid;transform:scale(1);opacity:1}",
    ".cg-cl8-shadow{position:absolute;left:50%;bottom:3px;width:78px;height:11px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at center,rgba(2,6,23,.56),transparent 72%);pointer-events:none}",
    ".cg-cl8-glint{position:absolute;bottom:6px;left:50%;width:94px;height:14px;transform:translateX(-50%);background:radial-gradient(ellipse at center,rgba(246,220,160,.70),transparent 72%);opacity:0;transition:opacity .22s ease;pointer-events:none}",
    ".cg-cl8-actor.is-moonwalk .cg-cl8-glint{opacity:1}",

    /* VIERECK-SPRECHBLASE: bei UNTEN nach oben ausgerichtet (bottom:4px), bei OBEN nach unten ausgerichtet (top:4px) -> 0 UNTERLAPPEN! */
    ".cg-cl8-bubble{position:absolute;width:248px;max-width:calc(100vw - 118px);padding:9px 23px 8px 11px;border-radius:12px;background:linear-gradient(155deg,#141d33 0%,#0f172a 100%);color:#f8fafc;border:1.5px solid rgba(232,196,116,.78);box-shadow:0 12px 26px rgba(2,6,23,.68);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:left;opacity:0;pointer-events:none;backface-visibility:hidden;transition:opacity .26s ease,transform .30s cubic-bezier(.22,1,.36,1)}",
    ".cg-cl8-actor.is-bottom .cg-cl8-bubble{bottom:6px;top:auto}",
    ".cg-cl8-actor.is-top .cg-cl8-bubble{top:6px;bottom:auto}",

    ".cg-cl8-actor.is-edge-left .cg-cl8-bubble{left:calc(100% + 6px);right:auto;transform:translate3d(-10px,0,0) scale(.94)}",
    ".cg-cl8-actor.is-say.is-edge-left .cg-cl8-bubble{opacity:1;pointer-events:auto;transform:translate3d(0,0,0) scale(1)}",
    ".cg-cl8-actor.is-edge-left .cg-cl8-bubble::before{content:'';position:absolute;left:-7px;width:11px;height:11px;background:#131c31;border-left:1.5px solid rgba(232,196,116,.78);border-bottom:1.5px solid rgba(232,196,116,.78);transform:rotate(45deg)}",
    ".cg-cl8-actor.is-bottom.is-edge-left .cg-cl8-bubble::before{bottom:34px;top:auto}",
    ".cg-cl8-actor.is-top.is-edge-left .cg-cl8-bubble::before{top:22px;bottom:auto}",

    ".cg-cl8-actor.is-edge-right .cg-cl8-bubble{right:calc(100% + 6px);left:auto;transform:translate3d(10px,0,0) scale(.94)}",
    ".cg-cl8-actor.is-say.is-edge-right .cg-cl8-bubble{opacity:1;pointer-events:auto;transform:translate3d(0,0,0) scale(1)}",
    ".cg-cl8-actor.is-edge-right .cg-cl8-bubble::before{content:'';position:absolute;right:-7px;width:11px;height:11px;background:#11192c;border-right:1.5px solid rgba(232,196,116,.78);border-top:1.5px solid rgba(232,196,116,.78);transform:rotate(45deg)}",
    ".cg-cl8-actor.is-bottom.is-edge-right .cg-cl8-bubble::before{bottom:34px;top:auto}",
    ".cg-cl8-actor.is-top.is-edge-right .cg-cl8-bubble::before{top:22px;bottom:auto}",

    /* Edle eigene Schriftart & Gold-Bernstein-Farbe fuer "Hallo, ich bin Cleany!" */
    ".cg-cl8-hello{display:block;font-family:Georgia,'Palatino Linotype','Book Antiqua',Palatino,serif;font-style:italic;font-size:14.6px;font-weight:900;letter-spacing:.02em;line-height:1.15;margin-bottom:4px;padding-bottom:4px;border-bottom:1px solid rgba(232,196,116,.24);background:linear-gradient(90deg,#fef08a 0%,#fbbf24 52%,#fb923c 100%);-webkit-background-clip:text;background-clip:text;color:transparent}",
    ".cg-cl8-stag{display:inline-block;padding:1.5px 6px;margin-bottom:3px;border-radius:6px;background:rgba(220,38,38,.22);border:1px solid rgba(248,113,113,.38);color:#fde68a;font-size:9px;font-weight:800;letter-spacing:.02em}",
    ".cg-cl8-line{display:block;font-size:10.4px;line-height:1.36;font-weight:500;color:#cbd5e1;cursor:pointer}",
    ".cg-cl8-acts{display:flex;align-items:center;gap:5px;margin-top:6px;padding-top:5px;border-top:1px solid rgba(148,163,184,.16)}",
    ".cg-cl8-mbtn{padding:2.5px 7px;border-radius:6px;border:1px solid rgba(232,196,116,.40);background:rgba(255,255,255,.05);color:#f1f5f9;font-size:9.6px;font-weight:800;cursor:pointer}",
    ".cg-cl8-mbtn:hover{background:rgba(232,196,116,.18);color:#fde68a}",
    ".cg-cl8-x{position:absolute;top:5px;right:5px;width:17px;height:17px;border-radius:5px;border:1px solid rgba(255,255,255,.20);background:rgba(255,255,255,.07);color:#e2e8f0;font-size:10.5px;font-weight:900;line-height:1;cursor:pointer;display:grid;place-items:center}",
    ".cg-cl8-x:hover{background:#dc2626;color:#fff;border-color:#dc2626}",

    /* Dezenter Ruf-Chip in den 30s-Pausen (auf Handy noch kleiner & kompakter!) */
    "#cgCl8CallChip{position:fixed;right:12px;bottom:12px;z-index:9988;display:none;align-items:center;gap:5px;padding:6px 11px;border-radius:999px;background:#121827;color:#fde68a;border:1.2px solid rgba(232,196,116,.58);box-shadow:0 8px 20px rgba(2,6,23,.52);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:11px;font-weight:900;cursor:pointer}",
    "#cgCl8CallChip.is-show{display:inline-flex}",

    /* MOBILE-FEINTUNING: kleinerer Cleany, kleinere Blase, bei UNTEN nach oben gerueckt, bei OBEN nach unten gerueckt! */
    "@media(max-width:640px){",
      ".cg-cl8-actor{width:76px;height:96px}",
      ".cg-cl8-actor.is-bottom{bottom:6px}",
      ".cg-cl8-actor.is-top{top:6px}",
      ".cg-cl8-rig-box{width:76px;height:94px}",
      ".cg-cl8-shadow{width:46px;height:7px}",
      ".cg-cl8-mob-badge{width:20px;height:20px;font-size:10px;top:10px;right:0}",
      ".cg-cl8-bubble{width:214px;max-width:calc(100vw - 98px);padding:6.5px 20px 6px 8.5px;border-radius:10px}",
      ".cg-cl8-actor.is-bottom .cg-cl8-bubble{bottom:8px;top:auto}",
      ".cg-cl8-actor.is-top .cg-cl8-bubble{top:8px;bottom:auto}",
      ".cg-cl8-actor.is-bottom.is-edge-left .cg-cl8-bubble::before,.cg-cl8-actor.is-bottom.is-edge-right .cg-cl8-bubble::before{bottom:22px}",
      ".cg-cl8-actor.is-top.is-edge-left .cg-cl8-bubble::before,.cg-cl8-actor.is-top.is-edge-right .cg-cl8-bubble::before{top:16px}",
      ".cg-cl8-hello{font-size:12.2px;margin-bottom:3px;padding-bottom:3px}",
      ".cg-cl8-stag{font-size:8.2px;padding:1px 5px;margin-bottom:2px}",
      ".cg-cl8-line{font-size:9.3px;line-height:1.3}",
      ".cg-cl8-acts{margin-top:4px;padding-top:4px;gap:4px}",
      ".cg-cl8-mbtn{font-size:8.8px;padding:2px 5.5px}",
      ".cg-cl8-x{width:15px;height:15px;font-size:9.5px;top:4px;right:4px}",
      "#cgCl8CallChip{right:8px;bottom:8px;padding:4px 8.5px;font-size:9.6px}",
    "}",
    "@media(prefers-reduced-motion:reduce){#cgCl8Stage,#cgCl8CallChip{display:none!important}}"
  ].join("\n");

  var styleTag = document.createElement("style");
  styleTag.id = "cgAufbauV8Css";
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  /* ================= 4) DESKTOP 7-ZONEN-HYBRID + ALLE 7 WERKZEUGE (OHNE HEAVY-BLUR) | MOBIL: PURE GPU 3D-PNG ================= */
  var DESKTOP_SVG =
    '<svg class="cg-cl8-svg" viewBox="-52 -10 420 426" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<clipPath id="cg8CTail"><polygon points="200,222 300,222 300,332 200,332"/></clipPath>' +
        '<clipPath id="cg8CLLeg"><polygon points="74,244 164,244 166,310 170,400 74,400"/></clipPath>' +
        '<clipPath id="cg8CRLeg"><polygon points="161,244 218,244 260,400 162,400"/></clipPath>' +
        '<clipPath id="cg8CLArm"><polygon points="0,100 128,146 122,212 86,236 0,228"/></clipPath>' +
        '<clipPath id="cg8CRArm"><polygon points="202,150 300,114 300,244 212,244 200,206"/></clipPath>' +
        '<clipPath id="cg8CTorso"><polygon points="106,142 218,142 218,268 184,278 140,278 108,268"/></clipPath>' +
        '<clipPath id="cg8CHead"><polygon points="80,0 266,0 258,158 216,182 156,196 108,172 84,132"/></clipPath>' +
        '<linearGradient id="cg8Carpet" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#991b1b"/><stop offset="50%" stop-color="#dc2626"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient>' +
        '<linearGradient id="cg8Sofa" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#64748b"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>' +
        '<linearGradient id="cg8Can" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#047857"/></linearGradient>' +
        '<linearGradient id="cg8Box" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f3c07a"/><stop offset="100%" stop-color="#a86a28"/></linearGradient>' +
      '</defs>' +
      '<g id="cg8SceneProps">' +
        '<g id="cg8PTeppich" opacity="0"><ellipse cx="52" cy="382" rx="84" ry="20" fill="url(#cg8Carpet)" stroke="#f6dca0" stroke-width="3.5"/><g fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"><circle id="cg8Bt1" cx="14" cy="360" r="10"/><circle id="cg8Bt2" cx="48" cy="342" r="12"/><circle id="cg8Bt3" cx="84" cy="356" r="9"/></g></g>' +
        '<g id="cg8PFlicken" opacity="0"><path d="M-24,376 L92,356 L112,388 L-6,404 Z" fill="url(#cg8Carpet)" stroke="#f6dca0" stroke-width="3.5"/><path d="M92,356 L112,352 M97,366 L118,362 M103,376 L124,372" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/><path id="cg8Thread" d="M24,296 Q58,266 78,364" fill="none" stroke="#fde68a" stroke-width="3.6" stroke-dasharray="7 5"/><line id="cg8Needle" x1="16" y1="296" x2="62" y2="322" stroke="#f1f5f9" stroke-width="5" stroke-linecap="round"/></g>' +
        '<g id="cg8PSofa" opacity="0"><rect x="-26" y="302" width="114" height="58" rx="16" fill="url(#cg8Sofa)" stroke="#94a3b8" stroke-width="2.5"/><rect x="-34" y="330" width="22" height="42" rx="9" fill="#475569"/><rect x="74" y="330" width="22" height="42" rx="9" fill="#475569"/><rect x="-14" y="332" width="90" height="32" rx="10" fill="#94a3b8"/><g id="cg8Mist" fill="#bae6fd" opacity="0.88"><circle cx="10" cy="312" r="6"/><circle cx="34" cy="304" r="8"/><circle cx="58" cy="314" r="5.5"/></g></g>' +
        '<g id="cg8PGarten" opacity="0"><ellipse cx="26" cy="386" rx="40" ry="11" fill="#166534"/><g id="cg8Plant" transform="translate(26,382)"><path d="M0,0 Q-6,-40 -26,-60" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/><path d="M0,0 Q10,-44 30,-56" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/><path d="M0,0 L0,-72" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="-78" r="15" fill="#facc15" stroke="#f97316" stroke-width="3.5"/></g><g stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"><line id="cg8Wd1" x1="8" y1="262" x2="18" y2="282"/><line id="cg8Wd2" x1="22" y1="272" x2="32" y2="292"/><line id="cg8Wd3" x1="36" y1="258" x2="44" y2="278"/></g></g>' +
        '<g id="cg8PBoden" opacity="0"><ellipse cx="48" cy="386" rx="74" ry="12" fill="rgba(148,163,184,.28)"/><g id="cg8Spark" fill="#fde68a"><circle cx="18" cy="368" r="6"/><circle cx="56" cy="360" r="7.5"/><circle cx="88" cy="374" r="5"/></g></g>' +
        '<g id="cg8PSchnee" opacity="0"><path d="M-24,390 Q32,334 94,390 Z" fill="#f8fafc" stroke="#bae6fd" stroke-width="3"/><g fill="#e0f2fe"><circle id="cg8Sf1" cx="24" cy="316" r="7"/><circle id="cg8Sf2" cx="56" cy="292" r="6"/><circle id="cg8Sf3" cx="78" cy="322" r="5.5"/></g></g>' +
      '</g>' +
      '<g id="cg8Body">' +
        '<g id="cg8Tail"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg8CTail)"/></g>' +
        '<g id="cg8LLeg"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg8CLLeg)"/></g>' +
        '<g id="cg8RLeg"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg8CRLeg)"/></g>' +
        '<g id="cg8Upper">' +
          '<g id="cg8LArm">' +
            '<image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg8CLArm)"/>' +
            '<g id="cg8TTeppich" opacity="0" transform="translate(42,162)"><line x1="0" y1="0" x2="10" y2="210" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/><ellipse cx="12" cy="214" rx="34" ry="12" fill="#dc2626" stroke="#f6dca0" stroke-width="3.5"/></g>' +
            '<g id="cg8TSofa" opacity="0" transform="translate(40,164)"><line x1="0" y1="0" x2="-24" y2="128" stroke="#94a3b8" stroke-width="7.5" stroke-linecap="round"/><path d="M-42,122 L-4,126 L-12,146 L-48,140 Z" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="2.5"/></g>' +
            '<g id="cg8TGarten" opacity="0" transform="translate(-8,144)"><rect x="0" y="0" width="54" height="40" rx="10" fill="url(#cg8Can)" stroke="#064e3b" stroke-width="3"/><path d="M4,24 L-32,46 L-26,56 L10,34 Z" fill="#10b981"/></g>' +
            '<g id="cg8TBoden" opacity="0" transform="translate(44,160)"><line x1="8" y1="-64" x2="-12" y2="218" stroke="#d97706" stroke-width="8.5" stroke-linecap="round"/><rect x="-46" y="206" width="66" height="19" rx="7" fill="#dc2626" stroke="#f6dca0" stroke-width="2.5"/><rect x="-43" y="222" width="60" height="12" rx="4" fill="#fef3c7"/></g>' +
            '<g id="cg8TSchnee" opacity="0" transform="translate(42,162)"><line x1="12" y1="-44" x2="-14" y2="196" stroke="#cbd5e1" stroke-width="8.5" stroke-linecap="round"/><path d="M-48,186 L12,178 L20,218 L-44,224 Z" fill="#dc2626" stroke="#e2e8f0" stroke-width="3.5"/></g>' +
          '</g>' +
          '<g id="cg8RArm"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg8CRArm)"/></g>' +
          '<g id="cg8Torso"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg8CTorso)"/></g>' +
          '<g id="cg8Head"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg8CHead)"/></g>' +
          '<g id="cg8TBox" opacity="0" transform="translate(86,184)"><rect x="0" y="0" width="128" height="82" rx="11" fill="url(#cg8Box)" stroke="#78350f" stroke-width="3.5"/><line x1="0" y1="24" x2="128" y2="24" stroke="#92400e" stroke-width="3"/></g>' +
        '</g>' +
      '</g>' +
    '</svg>';

  var MOBILE_IMG_HTML = '<img class="cg-cl8-mob-img" id="cg8MobImg" src="' + CLEANY_PNG_URL + '" alt="Cleany 3D">';

  var PAUSE_MS = 30000, WALK_IN_MS = 2500, TALK_MS = 7800, CAPTIP_MS = 460, MOONWALK_MS = 2400;
  var CORNERS = [
    { v: "bottom", side: "left"  },
    { v: "top",    side: "right" },
    { v: "bottom", side: "right" },
    { v: "top",    side: "left"  }
  ];
  var SCENE_ORDER = ["teppich", "flicken", "sofa", "garten", "boden", "schnee", "entruempelung"];

  var stage = document.createElement("div");
  stage.id = "cgCl8Stage";
  stage.setAttribute("aria-live", "polite");

  var actor = document.createElement("div");
  actor.className = "cg-cl8-actor is-bottom is-edge-left";
  actor.innerHTML =
    '<div class="cg-cl8-bubble" id="cgCl8Bub">' +
      '<button type="button" class="cg-cl8-x" id="cgCl8Close" aria-label="Schlie\u00DFen">&times;</button>' +
      '<span class="cg-cl8-hello" id="cgCl8Hello"></span>' +
      '<span class="cg-cl8-stag" id="cgCl8Stag"></span>' +
      '<span class="cg-cl8-line" id="cgCl8Line" title="WhatsApp"></span>' +
      '<div class="cg-cl8-acts">' +
        '<button type="button" class="cg-cl8-mbtn" id="cgCl8NextBtn"></button>' +
        '<button type="button" class="cg-cl8-mbtn" id="cgCl8MoonBtn"></button>' +
      '</div>' +
    '</div>' +
    '<div class="cg-cl8-rig-box" id="cgCl8RigBox">' +
      '<div class="cg-cl8-glint" aria-hidden="true"></div>' +
      '<div class="cg-cl8-shadow" aria-hidden="true"></div>' +
      '<div class="cg-cl8-turn" id="cgCl8Turn">' + (isMobileGpu ? MOBILE_IMG_HTML : DESKTOP_SVG) + '</div>' +
      (isMobileGpu ? '<span class="cg-cl8-mob-badge" id="cg8MobBadge" aria-hidden="true"></span>' : '') +
    '</div>';
  stage.appendChild(actor);

  var callChip = document.createElement("button");
  callChip.type = "button";
  callChip.id = "cgCl8CallChip";

  var q = function(sel){ return actor.querySelector(sel); };
  var rig = {
    turn: q("#cgCl8Turn"), mobImg: q("#cg8MobImg"), mobBadge: q("#cg8MobBadge"),
    body: q("#cg8Body"), upper: q("#cg8Upper"), head: q("#cg8Head"), tail: q("#cg8Tail"),
    lArm: q("#cg8LArm"), rArm: q("#cg8RArm"), lLeg: q("#cg8LLeg"), rLeg: q("#cg8RLeg"),
    hello: q("#cgCl8Hello"), stag: q("#cgCl8Stag"), line: q("#cgCl8Line"),
    nextBtn: q("#cgCl8NextBtn"), moonBtn: q("#cgCl8MoonBtn"), close: q("#cgCl8Close"),
    pTeppich: q("#cg8PTeppich"), pFlicken: q("#cg8PFlicken"), pSofa: q("#cg8PSofa"),
    pGarten: q("#cg8PGarten"), pBoden: q("#cg8PBoden"), pSchnee: q("#cg8PSchnee"),
    tTeppich: q("#cg8TTeppich"), tSofa: q("#cg8TSofa"), tGarten: q("#cg8TGarten"),
    tBoden: q("#cg8TBoden"), tSchnee: q("#cg8TSchnee"), tBox: q("#cg8TBox"),
    bt1: q("#cg8Bt1"), bt2: q("#cg8Bt2"), bt3: q("#cg8Bt3"),
    needle: q("#cg8Needle"), thread: q("#cg8Thread"), mist: q("#cg8Mist"),
    plant: q("#cg8Plant"), wd1: q("#cg8Wd1"), wd2: q("#cg8Wd2"), wd3: q("#cg8Wd3"),
    spark: q("#cg8Spark"), sf1: q("#cg8Sf1"), sf2: q("#cg8Sf2"), sf3: q("#cg8Sf3")
  };

  var cachedVw = window.innerWidth || 1024;
  window.addEventListener("resize", function(){ cachedVw = window.innerWidth || 1024; }, { passive: true });

  var cornerIdx = 0, sceneIdx = 0, activeScene = "teppich", animMode = "idle", modeStart = 0, facingDir = -1;
  var curX = -150, fromX = -150, targetX = 14, entryX = -150, nextTimer = 0, rafId = 0, lastTs = 0, walkPhase = 0;
  var reactPulseUntil = 0;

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

  function setPropsVis(sc, show){
    if (isMobileGpu) return;
    var op = function(el, on){ if (el) el.setAttribute("opacity", on ? "1" : "0"); };
    op(rig.pTeppich, show && sc === "teppich"); op(rig.tTeppich, show && sc === "teppich");
    op(rig.pFlicken, show && sc === "flicken");
    op(rig.pSofa,    show && sc === "sofa");    op(rig.tSofa,    show && sc === "sofa");
    op(rig.pGarten,  show && sc === "garten");  op(rig.tGarten,  show && sc === "garten");
    op(rig.pBoden,   show && sc === "boden");   op(rig.tBoden,   show && sc === "boden");
    op(rig.pSchnee,  show && sc === "schnee");  op(rig.tSchnee,  show && sc === "schnee");
    op(rig.tBox,     show && sc === "entruempelung");
  }

  function animDesktopProps(tp){
    if (isMobileGpu || !rig.bt1) return;
    var w1 = Math.sin(tp * 4.2), w2 = Math.cos(tp * 3.4);
    if (activeScene === "teppich") {
      rig.bt1.setAttribute("transform", "translate(" + (w1*6).toFixed(1) + "," + (-((tp*44)%58)).toFixed(1) + ")");
      rig.bt2.setAttribute("transform", "translate(" + (-w2*6).toFixed(1) + "," + (-(((tp*52)+20)%62)).toFixed(1) + ")");
      rig.bt3.setAttribute("transform", "translate(" + (w2*5).toFixed(1) + "," + (-(((tp*40)+34)%54)).toFixed(1) + ")");
    } else if (activeScene === "flicken") {
      rig.needle.setAttribute("transform", "translate(" + (w2*10).toFixed(1) + "," + (Math.sin(tp*5.2)*16).toFixed(1) + ") rotate(" + (w1*14).toFixed(1) + " 38 308)");
    } else if (activeScene === "sofa") {
      rig.mist.setAttribute("transform", "translate(" + (w1*14).toFixed(1) + "," + (-Math.abs(w2)*12).toFixed(1) + ")");
    } else if (activeScene === "garten") {
      rig.plant.setAttribute("transform", "translate(26,382) rotate(" + (w1*6).toFixed(1) + ")");
      rig.wd1.setAttribute("transform", "translate(0," + ((tp*76)%60).toFixed(1) + ")");
      rig.wd2.setAttribute("transform", "translate(0," + (((tp*76)+20)%60).toFixed(1) + ")");
      rig.wd3.setAttribute("transform", "translate(0," + (((tp*76)+40)%60).toFixed(1) + ")");
    } else if (activeScene === "boden") {
      rig.spark.setAttribute("transform", "translate(" + (w2*12).toFixed(1) + ",0)");
    } else if (activeScene === "schnee") {
      var s1 = (tp*62)%54, s2 = ((tp*70)+22)%58, s3 = ((tp*56)+36)%50;
      rig.sf1.setAttribute("transform", "translate(" + (-s1*0.6).toFixed(1) + "," + (-s1*0.8).toFixed(1) + ")");
      rig.sf2.setAttribute("transform", "translate(" + (-s2*0.7).toFixed(1) + "," + (-s2*0.6).toFixed(1) + ")");
      rig.sf3.setAttribute("transform", "translate(" + (-s3*0.5).toFixed(1) + "," + (-s3*0.7).toFixed(1) + ")");
    }
  }

  function updateCleanyBubble(){
    var tr = UI_I18N[curLang] || UI_I18N.de;
    rig.hello.textContent   = tr.cleanyHello;
    rig.stag.textContent    = (tr.sceneTag && tr.sceneTag[activeScene]) || "";
    rig.line.textContent    = (tr.scenes && tr.scenes[activeScene]) || tr.scenes.teppich;
    rig.nextBtn.textContent = tr.btnNext;
    rig.moonBtn.textContent = tr.btnMoon;
    callChip.textContent    = tr.btnCall;
    if (rig.mobBadge) rig.mobBadge.textContent = (tr.sceneIco && tr.sceneIco[activeScene]) || "\u2728";
  }

  function applyLanguage(lg){
    if (!UI_I18N[lg]) lg = "de";
    curLang = lg;
    try { localStorage.setItem(LANG_KEY, lg); } catch (_) {}
    document.documentElement.setAttribute("lang", lg);
    var tr = UI_I18N[lg];

    document.querySelectorAll(".cg-lbtn").forEach(function(b){ b.classList.toggle("is-on", b.getAttribute("data-cglang") === lg); });
    document.querySelectorAll("[data-cg-i18n]").forEach(function(el){
      var k = el.getAttribute("data-cg-i18n");
      if (k === "desc") el.innerHTML = tr.descHtml;
      else if (tr[k]) el.textContent = tr[k];
    });
    document.querySelectorAll("[data-sp-svc]").forEach(function(el){
      var k = el.getAttribute("data-sp-svc");
      if (tr.spSvcs && tr.spSvcs[k]) el.textContent = tr.spSvcs[k];
    });
    document.querySelectorAll("#cgAufbauSvcPills button[data-svc]").forEach(function(btn){
      var k = btn.getAttribute("data-svc");
      if (tr.pills[k]) btn.textContent = tr.pills[k];
    });
    if (typeof window.__cgSyncAudioUi === "function") window.__cgSyncAudioUi();
    updateCleanyBubble();
  }

  function triggerHappyReaction(){
    reactPulseUntil = performance.now() + 520;
  }

  function finishAndSchedule(){
    animMode = "idle";
    setPropsVis(activeScene, false);
    actor.classList.remove("is-live", "is-say", "is-moonwalk");
    callChip.classList.add("is-show");
    if (nextTimer) clearTimeout(nextTimer);
    nextTimer = setTimeout(function(){ startCorner(""); }, PAUSE_MS);
  }

  function beginMoonwalk(nowTs){
    setPropsVis(activeScene, false);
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
    if (!splashDone && !forcedScene) { nextTimer = setTimeout(function(){ startCorner(""); }, 800); return; }
    if (document.hidden && !forcedScene) { nextTimer = setTimeout(function(){ startCorner(""); }, 5000); return; }
    if (nextTimer) { clearTimeout(nextTimer); nextTimer = 0; }
    callChip.classList.remove("is-show");

    var vw = cachedVw;
    var actW = (vw <= 640) ? 76 : 138;
    var c = CORNERS[cornerIdx % CORNERS.length]; cornerIdx++;

    activeScene = forcedScene || SCENE_ORDER[sceneIdx % SCENE_ORDER.length];
    if (!forcedScene) sceneIdx++;
    highlightActivePill(activeScene);
    updateCleanyBubble();
    setPropsVis(activeScene, false);

    var fromLeft = (c.side === "left");
    facingDir = fromLeft ? -1 : 1;
    entryX = fromLeft ? (-actW - 26) : (vw + 26);
    targetX = fromLeft ? (vw <= 640 ? 6 : 24) : (vw - actW - (vw <= 640 ? 6 : 24));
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
      activeScene = sc; updateCleanyBubble(); setPropsVis(activeScene, true);
      modeStart = performance.now();
      triggerHappyReaction();
      return;
    }
    startCorner(sc);
  }

  function tick(ts){
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (animMode === "idle") { rafId = 0; return; }

    var elapsed = ts - modeStart;
    var mobY = 0, mobRot = 0, mobSkX = 0, mobScale = 1;
    var reactAmt = (ts < reactPulseUntil) ? Math.sin(((reactPulseUntil - ts) / 520) * Math.PI) : 0;

    if (animMode === "walk") {
      var p = clamp01(elapsed / WALK_IN_MS);
      curX = fromX + (targetX - fromX) * easeOut(p);
      walkPhase += dt * 7.8;
      var s = Math.sin(walkPhase), c = Math.cos(walkPhase);
      if (isMobileGpu) {
        mobY = Math.abs(c) * -2.6;
        mobRot = -1.6 + s * 3.2;
      } else {
        setDesktopPose({
          bodyY: Math.abs(c) * -3.4, breathY: Math.sin(walkPhase * 2) * 1.1,
          torsoR: -1.8 + s * 2.0, headR: 1.6 + Math.sin(walkPhase * 2) * 1.6, tailR: Math.sin(walkPhase * 1.6) * 16,
          lLegR: s * 15, lLegY: Math.max(0, c) * -6.5, lLegSk: Math.max(0, c) * 4.5,
          rLegR: -s * 15, rLegY: Math.max(0, -c) * -6.5, rLegSk: Math.max(0, -c) * -4.5,
          lArmR: -s * 13.5, rArmR: s * 12.5
        });
      }
      if (p >= 1) {
        animMode = "talk"; modeStart = ts;
        setPropsVis(activeScene, true);
        actor.classList.add("is-say");
        triggerHappyReaction();
      }
    } else if (animMode === "talk") {
      var tp = elapsed / 1000;
      var g1 = Math.sin(tp * 3.9), g2 = Math.cos(tp * 2.8);
      if (isMobileGpu) {
        mobY = Math.sin(tp * 2.6) * 1.8 - reactAmt * 7.5;
        mobRot = g2 * 2.8 + reactAmt * 6.0;
        mobScale = 1 + reactAmt * 0.08;
      } else {
        animDesktopProps(tp);
        var pose = {
          bodyY: Math.sin(tp * 2.3) * 2.0 - reactAmt * 12, breathY: Math.sin(tp * 3.1) * 1.4,
          torsoR: g2 * 2.4 + reactAmt * 4.5, headR: Math.sin(tp * 3.2) * 5.0 - reactAmt * 5, headY: Math.sin(tp * 6.4) * 1.5,
          tailR: Math.sin(tp * 4.3) * 19, lLegR: 0, rLegR: 0,
          lArmR: -10 + g1 * 15 - reactAmt * 14, rArmR: 8 - g2 * 13 + reactAmt * 14
        };
        if (activeScene === "teppich" || activeScene === "boden") { pose.torsoR = -3.4 + g1 * 2.8; pose.lArmR = -16 + g1 * 16; }
        else if (activeScene === "garten") { pose.torsoR = -3; pose.lArmR = -12 + Math.sin(tp * 2.4) * 10; }
        else if (activeScene === "schnee") { pose.torsoR = -4 - g1 * 4.5; pose.lArmR = -6 - g1 * 20; }
        else if (activeScene === "entruempelung") { pose.bodyY = Math.sin(tp * 3.4) * -5; pose.lArmR = -18 + g2 * 5; pose.rArmR = 18 - g2 * 5; }
        setDesktopPose(pose);
      }
      if (elapsed >= TALK_MS) beginMoonwalk(ts);
    } else if (animMode === "capTip") {
      var cp = clamp01(elapsed / CAPTIP_MS), ce = easeInOut(cp);
      if (isMobileGpu) {
        mobRot = -ce * 6.5; mobSkX = ce * 3.5;
      } else {
        setDesktopPose({
          bodyY: 0, torsoR: -ce * 4.4, headR: -ce * 6.8, tailR: -10 * ce,
          lLegR: -9 * ce, lLegSk: 6 * ce, rLegR: 7 * ce,
          lArmR: 11 * ce, rArmR: -23 * ce, rArmY: -7 * ce
        });
      }
      if (cp >= 1) { animMode = "moonwalk"; modeStart = ts; fromX = curX; walkPhase = 0; }
    } else if (animMode === "moonwalk") {
      var mp = clamp01(elapsed / MOONWALK_MS);
      curX = fromX + (entryX - fromX) * easeInOut(mp);
      walkPhase += dt * 7.6;
      var sl = Math.cos(walkPhase);
      if (isMobileGpu) {
        mobY = 0.7 * Math.sin(walkPhase * 2);
        mobRot = -5.5 + sl * 2.4;
        mobSkX = 4.5 + sl * 3.4;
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
      rig.mobImg.style.transform = "translate3d(0," + mobY.toFixed(1) + "px,0) rotate(" + mobRot.toFixed(1) + "deg) skewX(" + mobSkX.toFixed(1) + "deg) scale(" + mobScale.toFixed(3) + ")";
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
  actor.querySelector("#cgCl8RigBox").addEventListener("click", function(){
    if (animMode === "talk") {
      if (performance.now() < reactPulseUntil + 900) beginMoonwalk(performance.now());
      else triggerHappyReaction();
    }
  });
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
    var skipBtn = document.getElementById("cgSplashSkipBtn");
    if (skipBtn) skipBtn.addEventListener("click", function(){
      hideSplash(function(){ if (animMode === "idle") { if (nextTimer) clearTimeout(nextTimer); nextTimer = setTimeout(function(){ startCorner(""); }, 700); } });
    });
    var replayBtn = document.getElementById("cgReplaySplashBtn");
    if (replayBtn) replayBtn.addEventListener("click", function(){ playSplash(true); });

    applyLanguage(curLang);
    document.body.appendChild(stage);
    document.body.appendChild(callChip);

    /* Splash-Intro abspielen (mit garantierter Notfall-Abschaltung nach 3.8s) */
    playSplash(false);
    setTimeout(function(){ if (!splashDone) hideSplash(function(){ if (animMode === "idle") startCorner(""); }); }, 3800);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();