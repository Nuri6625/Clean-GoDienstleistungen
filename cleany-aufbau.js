/* Clean&Go Berlin - CLEANY V9 (500%-Upgrade: 7-Zonen-GPU-Rig fuer Handy & Desktop, Beine+Haende+Kopf+Schwanz, 9 Szenen inkl. Zebra-Rollos & MJ-Moonwalk) */
(function(){
  "use strict";
  if (window.__cgAufbauV9Active) return;
  window.__cgAufbauV9Active = true;

  var CLEANY_PNG_URL = "./assets/cleany_offer_standing.png?v=9";
  var LANG_KEY = "cg_aufbau_lang_v9";
  var curLang = "de";
  try {
    var sv = localStorage.getItem(LANG_KEY);
    if (sv === "de" || sv === "tr" || sv === "en") curLang = sv;
  } catch (_) {}

  var UI_I18N = {
    de: {
      sub: "DIENSTLEISTUNGEN",
      owner: "Inh. Nuri Ispirli",
      spOwner: "Inh. Nuri Ispirli \u00B7 Berlin",
      spKicker: "\u2605 ALLE SERVICES \u00B7 BERLIN",
      spSkip: "\u00DCberspringen \u203A",
      spSvcs: {
        s1: "Teppich & Flicken", s2: "Polsterreinigung", s3: "Zebra-Rollos", s4: "Gartenpflege",
        s5: "Geb\u00E4udereinigung", s6: "B\u00FCroreinigung", s7: "Winterdienst", s8: "Entr\u00FCmpelung"
      },
      pill: "IN K\u00DCRZE VERF\u00DCGBAR \u00B7 FINALE PHASE",
      h1: "Die Seite ist noch im Aufbau.",
      descHtml: "Feinschliff unseres neuen Online-Auftritts.<br>In K\u00FCrze wieder f\u00FCr Sie da \u2013 bis bald!",
      progHead: "\u2728 NEUER AUFTRITT \u00B7 FEINSCHLIFF",
      progNote: "\uD83D\uDE9A Abholung & Lieferung in 1\u20133 Werktagen in Berlin",
      waBtn: "WhatsApp 24/7",
      telBtn: "\uD83D\uDCDE Direkt anrufen",
      replayBtn: "\u21BA Animation wiederholen",
      foot: "CLEAN&GO DIENSTLEISTUNGEN \u00B7 INH. NURI ISPIRLI",
      audioReady: "Bereit zum Abspielen",
      audioPlaying: "L\u00E4uft \u00B7 Berlin im Takt",
      audioPaused: "Pausiert",
      audioErr: "Audio nicht verf\u00FCgbar",
      pills: {
        teppich: "Teppich", flicken: "Teppich flicken", polster: "Polsterreinigung", zebra: "Zebra-Rollos",
        garten: "Garten", gebaeude: "Geb\u00E4ude", buero: "B\u00FCro", winter: "Winterdienst", entruempelung: "Entr\u00FCmpelung"
      },
      cleanyHello: "Hallo, ich bin Cleany!",
      btnNext: "\u23ED\uFE0F N\u00E4chste",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCall: "\uD83E\uDD81 Cleany",
      sceneTag: {
        teppich: "\u2728 Bio-Teppichreinigung",
        flicken: "\uD83E\uDDF5 Teppich flicken",
        polster: "\uD83D\uDECB\uFE0F Polsterreinigung",
        zebra:   "\uD83E\uDE9F Zebra-Rollos Reinigung",
        garten:  "\uD83C\uDF3F Gartenpflege",
        gebaeude:"\uD83C\uDFE2 Geb\u00E4udereinigung",
        buero:   "\uD83D\uDCBC B\u00FCroreinigung",
        winter:  "\u2744\uFE0F Winterdienst",
        entruempelung: "\uD83D\uDCE6 Entr\u00FCmpelung"
      },
      scenes: {
        teppich:       "95 % fertig! Teppich-Abholung & Bio-Tiefenw\u00E4sche laufen in Berlin zu 100 % weiter.",
        flicken:       "95 % geschafft! Ich flicke & repariere auch Teppichfransen und Kanten liebevoll von Hand.",
        polster:       "Bald live (95 %)! Sofas, Sessel & Polster reinige ich tiefenrein & faserschonend vor Ort.",
        zebra:         "Neu & besonders beliebt! Auch Zebra-Rollos reinige ich streifenfrei, hygienisch & schonend.",
        garten:        "Schon 95 % fertig! Bei der Gartenpflege gie\u00DFe, m\u00E4he und schneide ich sauber in Form.",
        gebaeude:      "Nur noch 5 %! Treppenh\u00E4user, Glasfl\u00E4chen & Geb\u00E4ude halte ich gr\u00FCndlich sauber.",
        buero:         "95 % erreicht! B\u00FCros, Praxen & Kitas reinige ich diskret, hygienisch & absolut termintreu.",
        winter:        "95 % stehen! Im Winterdienst r\u00E4ume ich Schnee und streue f\u00FCr sichere Wege in Berlin.",
        entruempelung: "Gleich geht\u2019s los (95 %)! Schnelle, besenreine Entr\u00FCmpelung \u2013 WA 24/7: 0176 64179293."
      }
    },
    tr: {
      sub: "H\u0130ZMETLER",
      owner: "Sahibi Nuri Ispirli",
      spOwner: "Sahibi Nuri Ispirli \u00B7 Berlin",
      spKicker: "\u2605 T\u00DCM H\u0130ZMETLER \u00B7 BERL\u0130N",
      spSkip: "Ge\u00E7 \u203A",
      spSvcs: {
        s1: "Hal\u0131 & Tamir", s2: "Koltuk Y\u0131kama", s3: "Zebra Perde", s4: "Bah\u00E7e Bak\u0131m\u0131",
        s5: "Bina Temizli\u011Fi", s6: "Ofis Temizli\u011Fi", s7: "K\u0131\u015F Hizmeti", s8: "Tahliye"
      },
      pill: "\u00C7OK YAKINDA YAYINDA \u00B7 SON A\u015EAMA",
      h1: "Web sitemiz yap\u0131m a\u015Famas\u0131nda.",
      descHtml: "Yeni web sitemizin son r\u00F6tu\u015Flar\u0131n\u0131 yap\u0131yoruz.<br>\u00C7ok yak\u0131nda tekrar sizlerleyiz!",
      progHead: "\u2728 YEN\u0130 TASARIM \u00B7 SON DOKUNU\u015E",
      progNote: "\uD83D\uDE9A Berlin genelinde 1\u20133 i\u015F g\u00FCn\u00FCnde al\u0131m & teslimat",
      waBtn: "WhatsApp 7/24",
      telBtn: "\uD83D\uDCDE Hemen Ara",
      replayBtn: "\u21BA Animasyonu Tekrarla",
      foot: "CLEAN&GO H\u0130ZMETLER \u00B7 SAH\u0130B\u0130 NUR\u0130 ISP\u0130RL\u0130",
      audioReady: "Dinlemeye haz\u0131r",
      audioPlaying: "\u00C7al\u0131yor \u00B7 Berlin im Takt",
      audioPaused: "Duraklat\u0131ld\u0131",
      audioErr: "Ses y\u00FCklenemedi",
      pills: {
        teppich: "Hal\u0131", flicken: "Hal\u0131 Tamiri", polster: "Koltuk Y\u0131kama", zebra: "Zebra Perde",
        garten: "Bah\u00E7e", gebaeude: "Bina", buero: "Ofis", winter: "K\u0131\u015F Hizmeti", entruempelung: "Tahliye"
      },
      cleanyHello: "Merhaba, ben Cleany!",
      btnNext: "\u23ED\uFE0F Sonraki",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCall: "\uD83E\uDD81 Cleany",
      sceneTag: {
        teppich: "\u2728 Bio Hal\u0131 Y\u0131kama",
        flicken: "\uD83E\uDDF5 Hal\u0131 Tamiri",
        polster: "\uD83D\uDECB\uFE0F Koltuk Y\u0131kama",
        zebra:   "\uD83E\uDE9F Zebra Perde Y\u0131kama",
        garten:  "\uD83C\uDF3F Bah\u00E7e Bak\u0131m\u0131",
        gebaeude:"\uD83C\uDFE2 Bina Temizli\u011Fi",
        buero:   "\uD83D\uDCBC Ofis Temizli\u011Fi",
        winter:  "\u2744\uFE0F K\u0131\u015F Hizmeti",
        entruempelung: "\uD83D\uDCE6 Tahliye"
      },
      scenes: {
        teppich:       "%95 haz\u0131r! Berlin genelinde bio hal\u0131 y\u0131kama ve al\u0131m-teslimat kesintisiz s\u00FCr\u00FCyor.",
        flicken:       "%95 tamam! Hal\u0131 sa\u00E7ak ve kenar tamirlerini de \u00F6zenle elde yap\u0131yorum.",
        polster:       "Neredeyse yay\u0131nday\u0131z (%95)! Koltuk ve kanepeleri yerinde derinlemesine temizliyorum.",
        zebra:         "Zebra stor perdelerinizi de iz b\u0131rakmadan, hijyenik ve nazik\u00E7e y\u0131k\u0131yorum!",
        garten:        "%95 bitti! Bah\u00E7e sulama, \u00E7im bi\u00E7me ve \u00E7it budamada Berlin\u2019de yan\u0131n\u0131zday\u0131z.",
        gebaeude:      "Sadece %5 kald\u0131! Merdiven, cam ve bina temizli\u011Fini titizlikle yap\u0131yorum.",
        buero:         "%95 tamamland\u0131! Ofis, muayenehane ve kre\u015F temizli\u011Finde g\u00FCvenilir ekip!",
        winter:        "%95 haz\u0131r! K\u0131\u015F hizmetinde kar k\u00FCreme ve tuzlama ile yollar\u0131n\u0131z g\u00FCvende.",
        entruempelung: "\u00C7ok az kald\u0131 (%95)! H\u0131zl\u0131 ev ve depo tahliye \u2013 WA 7/24: 0176 64179293."
      }
    },
    en: {
      sub: "CLEANING & SERVICES",
      owner: "Owner Nuri Ispirli",
      spOwner: "Owner Nuri Ispirli \u00B7 Berlin",
      spKicker: "\u2605 ALL SERVICES \u00B7 BERLIN",
      spSkip: "Skip \u203A",
      spSvcs: {
        s1: "Carpets & Repair", s2: "Upholstery Care", s3: "Zebra Blinds", s4: "Garden Care",
        s5: "Building Care", s6: "Office Cleaning", s7: "Winter Service", s8: "Clearance"
      },
      pill: "LAUNCHING SOON \u00B7 FINAL POLISH",
      h1: "Our website is under construction.",
      descHtml: "Finishing touches on our new website.<br>We\u2019ll be back online very soon!",
      progHead: "\u2728 NEW WEBSITE \u00B7 FINAL POLISH",
      progNote: "\uD83D\uDE9A Pickup & delivery in 1\u20133 business days in Berlin",
      waBtn: "WhatsApp 24/7",
      telBtn: "\uD83D\uDCDE Call Now",
      replayBtn: "\u21BA Replay Animation",
      foot: "CLEAN&GO SERVICES \u00B7 OWNER NURI ISPIRLI",
      audioReady: "Ready to play",
      audioPlaying: "Playing \u00B7 Berlin im Takt",
      audioPaused: "Paused",
      audioErr: "Audio unavailable",
      pills: {
        teppich: "Carpets", flicken: "Rug Repair", polster: "Upholstery", zebra: "Zebra Blinds",
        garten: "Garden", gebaeude: "Building", buero: "Office", winter: "Winter Service", entruempelung: "Clearance"
      },
      cleanyHello: "Hello, I\u2019m Cleany!",
      btnNext: "\u23ED\uFE0F Next",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCall: "\uD83E\uDD81 Cleany",
      sceneTag: {
        teppich: "\u2728 Bio Carpet Care",
        flicken: "\uD83E\uDDF5 Rug Repair",
        polster: "\uD83D\uDECB\uFE0F Upholstery Care",
        zebra:   "\uD83E\uDE9F Zebra Blinds Care",
        garten:  "\uD83C\uDF3F Garden Care",
        gebaeude:"\uD83C\uDFE2 Building Cleaning",
        buero:   "\uD83D\uDCBC Office Cleaning",
        winter:  "\u2744\uFE0F Winter Service",
        entruempelung: "\uD83D\uDCE6 Clearance"
      },
      scenes: {
        teppich:       "95% ready! Berlin carpet pickup & bio deep cleaning run 100% as usual.",
        flicken:       "95% done! I also carefully mend carpet fringes and edges by hand.",
        polster:       "Almost live (95%)! Deep, gentle on-site cleaning for sofas & upholstery.",
        zebra:         "Sparkling clean Zebra blinds too \u2013 gentle, streak-free & hygienic!",
        garten:        "95% complete! Watering, lawn care & hedge trimming from one Berlin team.",
        gebaeude:      "Only 5% left! Spotless staircases, windows & building maintenance.",
        buero:         "95% ready! Discreet, reliable cleaning for offices, clinics & daycares.",
        winter:        "95% ready! Reliable snow clearing & gritting for safe Berlin paths.",
        entruempelung: "Launching soon (95%)! Fast, discreet clearance \u2013 WA 24/7: 0176 64179293."
      }
    }
  };

  /* ================= 1) SPLASH-INTRO STEUERUNG ================= */
  var splashTimer = 0, splashDone = false;

  function hideSplash(onDone){
    var sp = document.getElementById("cgAufbauSplash");
    if (splashTimer) { clearTimeout(splashTimer); splashTimer = 0; }
    splashDone = true;
    if (sp) { sp.classList.add("is-hidden"); sp.classList.remove("is-playing"); }
    if (typeof onDone === "function") onDone();
  }

  function playSplash(isReplay){
    var sp = document.getElementById("cgAufbauSplash");
    if (!sp) { splashDone = true; return; }
    if (splashTimer) clearTimeout(splashTimer);
    splashDone = false;
    sp.classList.remove("is-hidden", "is-playing");
    void sp.offsetWidth;
    sp.classList.add("is-playing");
    splashTimer = setTimeout(function(){
      hideSplash(function(){
        if (!isReplay && animMode === "idle") {
          if (nextTimer) clearTimeout(nextTimer);
          nextTimer = setTimeout(function(){ startCorner(""); }, 850);
        }
      });
    }, 2500);
  }

  /* ================= 2) AUDIO-PLAYER ================= */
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
        if (pr && typeof pr.catch === "function") pr.catch(function(){ if (statEl) statEl.textContent = (UI_I18N[curLang] || UI_I18N.de).audioErr; });
      } else { audio.pause(); }
    });
    audio.addEventListener("play", syncAudioUi);
    audio.addEventListener("pause", syncAudioUi);
    audio.addEventListener("ended", syncAudioUi);
    audio.addEventListener("error", function(){ if (statEl) statEl.textContent = (UI_I18N[curLang] || UI_I18N.de).audioErr; });
    window.__cgSyncAudioUi = syncAudioUi;
  }

  /* ================= 3) CLEANY V9 CSS (PURE GPU 7-ZONEN-RIG FUER HANDY & DESKTOP -> 0 FLACKERN!) ================= */
  var css = [
    "#cgCl9Stage{position:fixed;inset:0;z-index:9990;pointer-events:none;overflow:hidden;contain:layout style}",
    ".cg-cl9-actor{position:fixed;left:0;width:136px;height:176px;opacity:0;will-change:transform,opacity;backface-visibility:hidden;-webkit-backface-visibility:hidden;pointer-events:none;transition:opacity .32s ease}",
    ".cg-cl9-actor.is-live{opacity:1;pointer-events:auto}",
    ".cg-cl9-actor.is-bottom{bottom:10px;top:auto}",
    ".cg-cl9-actor.is-top{top:10px;bottom:auto}",
    ".cg-cl9-rig-box{width:136px;height:172px;cursor:pointer;position:relative;transform:translateZ(0)}",
    ".cg-cl9-turn{position:relative;width:100%;height:100%;transform-origin:50% 80%;will-change:transform;backface-visibility:hidden}",

    /* 7-ZONEN PURE-GPU LAYER-PUPPET (100% Hardware-beschleunigt auf Handy & Desktop!) */
    ".cg9-body{position:absolute;inset:0;will-change:transform;backface-visibility:hidden}",
    ".cg9-upper{position:absolute;inset:0;transform-origin:54% 62%;will-change:transform;backface-visibility:hidden}",
    ".cg9-part{position:absolute;inset:0;will-change:transform;backface-visibility:hidden;-webkit-backface-visibility:hidden;pointer-events:none}",
    ".cg9-part img{width:100%;height:100%;object-fit:contain;display:block;user-select:none;-webkit-user-drag:none}",
    /* Exakte Ueberlappungs-Polygone + Gelenk-Drehpunkte fuer die echte 3D-Cleany-Figur */
    ".cg9-tail{clip-path:polygon(66% 54%,100% 54%,100% 86%,66% 86%);-webkit-clip-path:polygon(66% 54%,100% 54%,100% 86%,66% 86%);transform-origin:68% 70%}",
    ".cg9-lleg{clip-path:polygon(22% 60%,55% 60%,57% 100%,22% 100%);-webkit-clip-path:polygon(22% 60%,55% 60%,57% 100%,22% 100%);transform-origin:46% 64%}",
    ".cg9-rleg{clip-path:polygon(52% 60%,76% 60%,90% 100%,52% 100%);-webkit-clip-path:polygon(52% 60%,76% 60%,90% 100%,52% 100%);transform-origin:61% 64%}",
    ".cg9-larm{clip-path:polygon(0% 22%,44% 35%,42% 55%,28% 60%,0% 59%);-webkit-clip-path:polygon(0% 22%,44% 35%,42% 55%,28% 60%,0% 59%);transform-origin:38% 43%}",
    ".cg9-rarm{clip-path:polygon(66% 36%,100% 26%,100% 63%,69% 63%,65% 51%);-webkit-clip-path:polygon(66% 36%,100% 26%,100% 63%,69% 63%,65% 51%);transform-origin:69% 44%}",
    ".cg9-torso{clip-path:polygon(34% 34%,74% 34%,74% 68%,61% 71%,45% 71%,35% 68%);-webkit-clip-path:polygon(34% 34%,74% 34%,74% 68%,61% 71%,45% 71%,35% 68%)}",
    ".cg9-head{clip-path:polygon(24% 0%,90% 0%,88% 41%,73% 47%,52% 50%,34% 44%,26% 33%);-webkit-clip-path:polygon(24% 0%,90% 0%,88% 41%,73% 47%,52% 50%,34% 44%,26% 33%);transform-origin:55% 38%}",

    /* Leichtes 9-Szenen Requisiten-SVG neben Cleany (0 Blur-Filter!) */
    ".cg9-prop-svg{position:absolute;inset:-8% -24% -6% -24%;width:148%;height:114%;pointer-events:none;overflow:visible}",

    ".cg-cl9-shadow{position:absolute;left:50%;bottom:2px;width:78px;height:11px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at center,rgba(2,6,23,.56),transparent 72%);pointer-events:none}",
    ".cg-cl9-glint{position:absolute;bottom:5px;left:50%;width:96px;height:14px;transform:translateX(-50%);background:radial-gradient(ellipse at center,rgba(246,220,160,.74),transparent 72%);opacity:0;transition:opacity .22s ease;pointer-events:none}",
    ".cg-cl9-actor.is-moonwalk .cg-cl9-glint{opacity:1}",

    /* VIERECK-SPRECHBLASE: unten nach oben ausgerichtet, oben nach unten ausgerichtet -> 0 Abschneiden! */
    ".cg-cl9-bubble{position:absolute;width:250px;max-width:calc(100vw - 118px);padding:9px 23px 8px 11px;border-radius:12px;background:linear-gradient(155deg,#141d33 0%,#0f172a 100%);color:#f8fafc;border:1.5px solid rgba(232,196,116,.78);box-shadow:0 12px 26px rgba(2,6,23,.68);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:left;opacity:0;pointer-events:none;backface-visibility:hidden;transition:opacity .26s ease,transform .30s cubic-bezier(.22,1,.36,1)}",
    ".cg-cl9-actor.is-bottom .cg-cl9-bubble{bottom:6px;top:auto}",
    ".cg-cl9-actor.is-top .cg-cl9-bubble{top:6px;bottom:auto}",
    ".cg-cl9-actor.is-edge-left .cg-cl9-bubble{left:calc(100% + 6px);right:auto;transform:translate3d(-10px,0,0) scale(.94)}",
    ".cg-cl9-actor.is-say.is-edge-left .cg-cl9-bubble{opacity:1;pointer-events:auto;transform:translate3d(0,0,0) scale(1)}",
    ".cg-cl9-actor.is-edge-left .cg-cl9-bubble::before{content:'';position:absolute;left:-7px;width:11px;height:11px;background:#131c31;border-left:1.5px solid rgba(232,196,116,.78);border-bottom:1.5px solid rgba(232,196,116,.78);transform:rotate(45deg)}",
    ".cg-cl9-actor.is-bottom.is-edge-left .cg-cl9-bubble::before{bottom:34px;top:auto}",
    ".cg-cl9-actor.is-top.is-edge-left .cg-cl9-bubble::before{top:22px;bottom:auto}",
    ".cg-cl9-actor.is-edge-right .cg-cl9-bubble{right:calc(100% + 6px);left:auto;transform:translate3d(10px,0,0) scale(.94)}",
    ".cg-cl9-actor.is-say.is-edge-right .cg-cl9-bubble{opacity:1;pointer-events:auto;transform:translate3d(0,0,0) scale(1)}",
    ".cg-cl9-actor.is-edge-right .cg-cl9-bubble::before{content:'';position:absolute;right:-7px;width:11px;height:11px;background:#11192c;border-right:1.5px solid rgba(232,196,116,.78);border-top:1.5px solid rgba(232,196,116,.78);transform:rotate(45deg)}",
    ".cg-cl9-actor.is-bottom.is-edge-right .cg-cl9-bubble::before{bottom:34px;top:auto}",
    ".cg-cl9-actor.is-top.is-edge-right .cg-cl9-bubble::before{top:22px;bottom:auto}",

    ".cg-cl9-hello{display:block;font-family:Georgia,'Palatino Linotype','Book Antiqua',Palatino,serif;font-style:italic;font-size:14.8px;font-weight:900;letter-spacing:.02em;line-height:1.15;margin-bottom:4px;padding-bottom:4px;border-bottom:1px solid rgba(232,196,116,.24);background:linear-gradient(90deg,#fef08a 0%,#fbbf24 52%,#fb923c 100%);-webkit-background-clip:text;background-clip:text;color:transparent}",
    ".cg-cl9-stag{display:inline-block;padding:1.5px 6px;margin-bottom:3px;border-radius:6px;background:rgba(220,38,38,.22);border:1px solid rgba(248,113,113,.38);color:#fde68a;font-size:9px;font-weight:800;letter-spacing:.02em}",
    ".cg-cl9-line{display:block;font-size:10.4px;line-height:1.36;font-weight:500;color:#cbd5e1;cursor:pointer}",
    ".cg-cl9-acts{display:flex;align-items:center;gap:5px;margin-top:6px;padding-top:5px;border-top:1px solid rgba(148,163,184,.16)}",
    ".cg-cl9-mbtn{padding:2.5px 7px;border-radius:6px;border:1px solid rgba(232,196,116,.40);background:rgba(255,255,255,.05);color:#f1f5f9;font-size:9.6px;font-weight:800;cursor:pointer}",
    ".cg-cl9-mbtn:hover{background:rgba(232,196,116,.18);color:#fde68a}",
    ".cg-cl9-x{position:absolute;top:5px;right:5px;width:17px;height:17px;border-radius:5px;border:1px solid rgba(255,255,255,.20);background:rgba(255,255,255,.07);color:#e2e8f0;font-size:10.5px;font-weight:900;line-height:1;cursor:pointer;display:grid;place-items:center}",
    ".cg-cl9-x:hover{background:#dc2626;color:#fff;border-color:#dc2626}",

    "#cgCl9CallChip{position:fixed;right:12px;bottom:12px;z-index:9988;display:none;align-items:center;gap:5px;padding:6px 11px;border-radius:999px;background:#121827;color:#fde68a;border:1.2px solid rgba(232,196,116,.58);box-shadow:0 8px 20px rgba(2,6,23,.52);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:11px;font-weight:900;cursor:pointer}",
    "#cgCl9CallChip.is-show{display:inline-flex}",

    "@media(max-width:640px){",
      ".cg-cl9-actor{width:80px;height:104px}",
      ".cg-cl9-actor.is-bottom{bottom:6px}",
      ".cg-cl9-actor.is-top{top:6px}",
      ".cg-cl9-rig-box{width:80px;height:102px}",
      ".cg-cl9-shadow{width:48px;height:7px}",
      ".cg-cl9-bubble{width:214px;max-width:calc(100vw - 102px);padding:6.5px 20px 6px 8.5px;border-radius:10px}",
      ".cg-cl9-actor.is-bottom .cg-cl9-bubble{bottom:8px;top:auto}",
      ".cg-cl9-actor.is-top .cg-cl9-bubble{top:8px;bottom:auto}",
      ".cg-cl9-actor.is-bottom.is-edge-left .cg-cl9-bubble::before,.cg-cl9-actor.is-bottom.is-edge-right .cg-cl9-bubble::before{bottom:22px}",
      ".cg-cl9-actor.is-top.is-edge-left .cg-cl9-bubble::before,.cg-cl9-actor.is-top.is-edge-right .cg-cl9-bubble::before{top:16px}",
      ".cg-cl9-hello{font-size:12.2px;margin-bottom:3px;padding-bottom:3px}",
      ".cg-cl9-stag{font-size:8.2px;padding:1px 5px;margin-bottom:2px}",
      ".cg-cl9-line{font-size:9.3px;line-height:1.3}",
      ".cg-cl9-acts{margin-top:4px;padding-top:4px;gap:4px}",
      ".cg-cl9-mbtn{font-size:8.8px;padding:2px 5.5px}",
      ".cg-cl9-x{width:15px;height:15px;font-size:9.5px;top:4px;right:4px}",
      "#cgCl9CallChip{right:8px;bottom:8px;padding:4px 8.5px;font-size:9.6px}",
    "}",
    "@media(prefers-reduced-motion:reduce){#cgCl9Stage,#cgCl9CallChip{display:none!important}}"
  ].join("\n");

  var styleTag = document.createElement("style");
  styleTag.id = "cgAufbauV9Css";
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  /* ================= 4) 9 LEICHTGEWICHTIGE REQUISITEN (INKL. ZEBRA-ROLLO & BUERO) ================= */
  var PROPS_SVG =
    '<svg class="cg9-prop-svg" viewBox="-70 -10 440 426" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      /* 1) Teppich + Bio-Schaum */
      '<g id="cg9PTeppich" opacity="0">' +
        '<ellipse cx="28" cy="382" rx="76" ry="18" fill="#b91c1c" stroke="#f6dca0" stroke-width="3.5"/>' +
        '<g fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"><circle id="cg9Bt1" cx="-4" cy="362" r="9"/><circle id="cg9Bt2" cx="28" cy="346" r="11"/><circle id="cg9Bt3" cx="60" cy="360" r="8"/></g>' +
      '</g>' +
      /* 2) Teppich flicken: Fransen + Nadel & Goldfaden */
      '<g id="cg9PFlicken" opacity="0">' +
        '<path d="M-38,376 L72,356 L92,388 L-20,404 Z" fill="#b91c1c" stroke="#f6dca0" stroke-width="3.5"/>' +
        '<path d="M72,356 L92,352 M77,366 L98,362 M83,376 L104,372" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>' +
        '<path id="cg9Thread" d="M6,298 Q40,270 58,364" fill="none" stroke="#fde68a" stroke-width="3.5" stroke-dasharray="7 5"/>' +
        '<line id="cg9Needle" x1="-2" y1="298" x2="44" y2="322" stroke="#f1f5f9" stroke-width="5" stroke-linecap="round"/>' +
      '</g>' +
      /* 3) Polsterreinigung: Mini-Sofa + Nebel */
      '<g id="cg9PPolster" opacity="0">' +
        '<rect x="-42" y="302" width="108" height="56" rx="15" fill="#475569" stroke="#94a3b8" stroke-width="2.5"/>' +
        '<rect x="-48" y="328" width="20" height="40" rx="8" fill="#334155"/><rect x="52" y="328" width="20" height="40" rx="8" fill="#334155"/>' +
        '<rect x="-30" y="330" width="84" height="30" rx="9" fill="#94a3b8"/>' +
        '<g id="cg9Mist" fill="#bae6fd" opacity="0.9"><circle cx="-6" cy="312" r="6"/><circle cx="16" cy="302" r="8"/><circle cx="38" cy="314" r="5.5"/></g>' +
      '</g>' +
      /* 4) NEU: Zebra-Rollos Reinigung (gestreifte Doppelrollo-Lamellen + Glanz-Wisch-Effekt!) */
      '<g id="cg9PZebra" opacity="0">' +
        '<rect x="-48" y="132" width="94" height="14" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
        '<rect x="-42" y="146" width="82" height="126" rx="6" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/>' +
        '<g id="cg9ZebraStripes">' +
          '<rect x="-40" y="152" width="78" height="16" fill="#f8fafc"/>' +
          '<rect x="-40" y="182" width="78" height="16" fill="#f8fafc"/>' +
          '<rect x="-40" y="212" width="78" height="16" fill="#f8fafc"/>' +
          '<rect x="-40" y="242" width="78" height="16" fill="#f8fafc"/>' +
        '</g>' +
        '<g id="cg9ZebraSpark" fill="#fde68a"><circle cx="-18" cy="176" r="6"/><circle cx="18" cy="218" r="7.5"/><circle cx="-4" cy="250" r="5"/></g>' +
      '</g>' +
      /* 5) Gartenpflege: Pflanze + Wassertropfen */
      '<g id="cg9PGarten" opacity="0">' +
        '<ellipse cx="8" cy="386" rx="38" ry="10" fill="#166534"/>' +
        '<g id="cg9Plant" transform="translate(8,382)"><path d="M0,0 Q-6,-38 -24,-58" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/><path d="M0,0 Q10,-42 28,-54" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/><path d="M0,0 L0,-70" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="-76" r="14" fill="#facc15" stroke="#f97316" stroke-width="3.5"/></g>' +
        '<g stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"><line id="cg9Wd1" x1="-10" y1="262" x2="0" y2="282"/><line id="cg9Wd2" x1="4" y1="272" x2="14" y2="292"/><line id="cg9Wd3" x1="18" y1="258" x2="26" y2="278"/></g>' +
      '</g>' +
      /* 6) Gebaeudereinigung: Glanz-Boden + Funken */
      '<g id="cg9PGebaeude" opacity="0">' +
        '<ellipse cx="26" cy="386" rx="70" ry="12" fill="rgba(148,163,184,.30)"/>' +
        '<g id="cg9GSpark" fill="#fde68a"><circle cx="-4" cy="368" r="6"/><circle cx="30" cy="358" r="8"/><circle cx="62" cy="372" r="5.5"/></g>' +
      '</g>' +
      /* 7) Buero: Moderner Schreibtisch + Monitor-Glanz */
      '<g id="cg9PBuero" opacity="0">' +
        '<rect x="-44" y="294" width="96" height="12" rx="4" fill="#94a3b8"/>' +
        '<rect x="-36" y="306" width="10" height="72" fill="#475569"/><rect x="34" y="306" width="10" height="72" fill="#475569"/>' +
        '<rect x="-26" y="242" width="60" height="42" rx="6" fill="#0ea5e9" stroke="#e2e8f0" stroke-width="3"/>' +
        '<rect x="-2" y="284" width="12" height="10" fill="#cbd5e1"/>' +
        '<g id="cg9BSpark" fill="#fde68a"><circle cx="-12" cy="254" r="5.5"/><circle cx="20" cy="268" r="6.5"/></g>' +
      '</g>' +
      /* 8) Winterdienst: Schneehuegel + Flocken */
      '<g id="cg9PWinter" opacity="0">' +
        '<path d="M-40,390 Q14,334 76,390 Z" fill="#f8fafc" stroke="#bae6fd" stroke-width="3"/>' +
        '<g fill="#e0f2fe"><circle id="cg9Sf1" cx="4" cy="316" r="7"/><circle id="cg9Sf2" cx="36" cy="292" r="6"/><circle id="cg9Sf3" cx="58" cy="322" r="5.5"/></g>' +
      '</g>' +
      /* 9) Entruempelung: Umzugskarton */
      '<g id="cg9PEntruemp" opacity="0">' +
        '<rect x="-34" y="292" width="92" height="78" rx="10" fill="#d99a4e" stroke="#78350f" stroke-width="3.5"/>' +
        '<line x1="-34" y1="316" x2="58" y2="316" stroke="#92400e" stroke-width="3"/>' +
        '<rect x="2" y="292" width="22" height="28" fill="rgba(255,255,255,.35)"/>' +
      '</g>' +
    '</svg>';

  var PAUSE_MS = 30000, WALK_IN_MS = 2500, TALK_MS = 7800, CAPTIP_MS = 460, MOONWALK_MS = 2400;
  var CORNERS = [
    { v: "bottom", side: "left"  },
    { v: "top",    side: "right" },
    { v: "bottom", side: "right" },
    { v: "top",    side: "left"  }
  ];
  var SCENE_ORDER = ["teppich", "flicken", "polster", "zebra", "garten", "gebaeude", "buero", "winter", "entruempelung"];

  var stage = document.createElement("div");
  stage.id = "cgCl9Stage";
  stage.setAttribute("aria-live", "polite");

  var actor = document.createElement("div");
  actor.className = "cg-cl9-actor is-bottom is-edge-left";
  var imgTag = '<img src="' + CLEANY_PNG_URL + '" alt="" draggable="false">';
  actor.innerHTML =
    '<div class="cg-cl9-bubble" id="cgCl9Bub">' +
      '<button type="button" class="cg-cl9-x" id="cgCl9Close" aria-label="Schlie\u00DFen">&times;</button>' +
      '<span class="cg-cl9-hello" id="cgCl9Hello"></span>' +
      '<span class="cg-cl9-stag" id="cgCl9Stag"></span>' +
      '<span class="cg-cl9-line" id="cgCl9Line" title="WhatsApp"></span>' +
      '<div class="cg-cl9-acts">' +
        '<button type="button" class="cg-cl9-mbtn" id="cgCl9NextBtn"></button>' +
        '<button type="button" class="cg-cl9-mbtn" id="cgCl9MoonBtn"></button>' +
      '</div>' +
    '</div>' +
    '<div class="cg-cl9-rig-box" id="cgCl9RigBox">' +
      '<div class="cg-cl9-glint" aria-hidden="true"></div>' +
      '<div class="cg-cl9-shadow" aria-hidden="true"></div>' +
      '<div class="cg-cl9-turn" id="cgCl9Turn">' +
        PROPS_SVG +
        '<div class="cg9-body" id="cg9Body">' +
          '<div class="cg9-part cg9-tail" id="cg9Tail">' + imgTag + '</div>' +
          '<div class="cg9-part cg9-lleg" id="cg9LLeg">' + imgTag + '</div>' +
          '<div class="cg9-part cg9-rleg" id="cg9RLeg">' + imgTag + '</div>' +
          '<div class="cg9-upper" id="cg9Upper">' +
            '<div class="cg9-part cg9-larm" id="cg9LArm">' + imgTag + '</div>' +
            '<div class="cg9-part cg9-rarm" id="cg9RArm">' + imgTag + '</div>' +
            '<div class="cg9-part cg9-torso" id="cg9Torso">' + imgTag + '</div>' +
            '<div class="cg9-part cg9-head" id="cg9Head">' + imgTag + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  stage.appendChild(actor);

  var callChip = document.createElement("button");
  callChip.type = "button";
  callChip.id = "cgCl9CallChip";

  var q = function(sel){ return actor.querySelector(sel); };
  var rig = {
    turn: q("#cgCl9Turn"), body: q("#cg9Body"), upper: q("#cg9Upper"),
    head: q("#cg9Head"), tail: q("#cg9Tail"), lArm: q("#cg9LArm"), rArm: q("#cg9RArm"),
    lLeg: q("#cg9LLeg"), rLeg: q("#cg9RLeg"),
    hello: q("#cgCl9Hello"), stag: q("#cgCl9Stag"), line: q("#cgCl9Line"),
    nextBtn: q("#cgCl9NextBtn"), moonBtn: q("#cgCl9MoonBtn"), close: q("#cgCl9Close"),
    /* 9 Props */
    props: {
      teppich: q("#cg9PTeppich"), flicken: q("#cg9PFlicken"), polster: q("#cg9PPolster"),
      zebra: q("#cg9PZebra"), garten: q("#cg9PGarten"), gebaeude: q("#cg9PGebaeude"),
      buero: q("#cg9PBuero"), winter: q("#cg9PWinter"), entruempelung: q("#cg9PEntruemp")
    },
    bt1: q("#cg9Bt1"), bt2: q("#cg9Bt2"), bt3: q("#cg9Bt3"),
    needle: q("#cg9Needle"), mist: q("#cg9Mist"),
    zStripes: q("#cg9ZebraStripes"), zSpark: q("#cg9ZebraSpark"),
    plant: q("#cg9Plant"), wd1: q("#cg9Wd1"), wd2: q("#cg9Wd2"), wd3: q("#cg9Wd3"),
    gSpark: q("#cg9GSpark"), bSpark: q("#cg9BSpark"),
    sf1: q("#cg9Sf1"), sf2: q("#cg9Sf2"), sf3: q("#cg9Sf3")
  };

  var cachedVw = window.innerWidth || 1024;
  window.addEventListener("resize", function(){ cachedVw = window.innerWidth || 1024; }, { passive: true });

  var cornerIdx = 0, sceneIdx = 0, activeScene = "teppich", animMode = "idle", modeStart = 0, facingDir = -1;
  var curX = -150, fromX = -150, targetX = 14, entryX = -150, nextTimer = 0, rafId = 0, lastTs = 0, walkPhase = 0;
  var reactPulseUntil = 0;

  function easeInOut(t){ return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2; }
  function easeOut(t){ return 1 - Math.pow(1 - t, 3); }
  function clamp01(t){ return t < 0 ? 0 : (t > 1 ? 1 : t); }

  /* 100% GPU-Compositor Transforms fuer alle 7 Koerperteile (Beine, Haende, Kopf, Schwanz & Torso) auf Handy & Desktop! */
  function setGpuRigPose(p){
    rig.body.style.transform  = "translate3d(0," + (p.bodyY||0).toFixed(1) + "px,0) scale(" + (p.scale||1).toFixed(3) + ")";
    rig.upper.style.transform = "translate3d(0," + (p.breathY||0).toFixed(1) + "px,0) rotate(" + (p.torsoR||0).toFixed(2) + "deg)";
    rig.head.style.transform  = "translate3d(0," + (p.headY||0).toFixed(1) + "px,0) rotate(" + (p.headR||0).toFixed(2) + "deg)";
    rig.tail.style.transform  = "rotate(" + (p.tailR||0).toFixed(2) + "deg)";
    rig.lArm.style.transform  = "translate3d(0," + (p.lArmY||0).toFixed(1) + "px,0) rotate(" + (p.lArmR||0).toFixed(2) + "deg)";
    rig.rArm.style.transform  = "translate3d(0," + (p.rArmY||0).toFixed(1) + "px,0) rotate(" + (p.rArmR||0).toFixed(2) + "deg)";
    rig.lLeg.style.transform  = "translate3d(0," + (p.lLegY||0).toFixed(1) + "px,0) rotate(" + (p.lLegR||0).toFixed(2) + "deg) skewX(" + (p.lLegSk||0).toFixed(2) + "deg)";
    rig.rLeg.style.transform  = "translate3d(0," + (p.rLegY||0).toFixed(1) + "px,0) rotate(" + (p.rLegR||0).toFixed(2) + "deg) skewX(" + (p.rLegSk||0).toFixed(2) + "deg)";
  }

  function setPropsVis(sc, show){
    Object.keys(rig.props).forEach(function(k){
      if (rig.props[k]) rig.props[k].setAttribute("opacity", (show && k === sc) ? "1" : "0");
    });
  }

  function animProps(tp){
    var w1 = Math.sin(tp * 4.2), w2 = Math.cos(tp * 3.4);
    if (activeScene === "teppich") {
      rig.bt1.setAttribute("transform", "translate(" + (w1*6).toFixed(1) + "," + (-((tp*44)%54)).toFixed(1) + ")");
      rig.bt2.setAttribute("transform", "translate(" + (-w2*6).toFixed(1) + "," + (-(((tp*52)+20)%58)).toFixed(1) + ")");
      rig.bt3.setAttribute("transform", "translate(" + (w2*5).toFixed(1) + "," + (-(((tp*40)+34)%50)).toFixed(1) + ")");
    } else if (activeScene === "flicken") {
      rig.needle.setAttribute("transform", "translate(" + (w2*10).toFixed(1) + "," + (Math.sin(tp*5.2)*15).toFixed(1) + ") rotate(" + (w1*14).toFixed(1) + " 22 310)");
    } else if (activeScene === "polster") {
      rig.mist.setAttribute("transform", "translate(" + (w1*12).toFixed(1) + "," + (-Math.abs(w2)*12).toFixed(1) + ")");
    } else if (activeScene === "zebra") {
      rig.zStripes.setAttribute("transform", "translate(0," + (Math.sin(tp*2.4)*7).toFixed(1) + ")");
      rig.zSpark.setAttribute("opacity", (0.25 + 0.75*Math.abs(w1)).toFixed(2));
    } else if (activeScene === "garten") {
      rig.plant.setAttribute("transform", "translate(8,382) rotate(" + (w1*6).toFixed(1) + ")");
      rig.wd1.setAttribute("transform", "translate(0," + ((tp*74)%58).toFixed(1) + ")");
      rig.wd2.setAttribute("transform", "translate(0," + (((tp*74)+20)%58).toFixed(1) + ")");
      rig.wd3.setAttribute("transform", "translate(0," + (((tp*74)+40)%58).toFixed(1) + ")");
    } else if (activeScene === "gebaeude") {
      rig.gSpark.setAttribute("opacity", (0.25 + 0.75*Math.abs(w1)).toFixed(2));
    } else if (activeScene === "buero") {
      rig.bSpark.setAttribute("opacity", (0.25 + 0.75*Math.abs(w2)).toFixed(2));
    } else if (activeScene === "winter") {
      var s1 = (tp*62)%52, s2 = ((tp*70)+22)%56, s3 = ((tp*56)+36)%48;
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

  function triggerHappyReaction(){ reactPulseUntil = performance.now() + 540; }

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
    var actW = (vw <= 640) ? 80 : 136;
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
    var reactAmt = (ts < reactPulseUntil) ? Math.sin(((reactPulseUntil - ts) / 540) * Math.PI) : 0;

    if (animMode === "walk") {
      var p = clamp01(elapsed / WALK_IN_MS);
      curX = fromX + (targetX - fromX) * easeOut(p);
      walkPhase += dt * 8.2;
      var s = Math.sin(walkPhase), c = Math.cos(walkPhase);
      /* Echter 500%-Schritt: Beine abwechselnd, Arme im Gegenschwung, Kopf nickt, Schwanz wedelt! */
      setGpuRigPose({
        bodyY:   Math.abs(c) * -2.6,
        breathY: Math.sin(walkPhase * 2) * 0.8,
        torsoR:  -2.2 + s * 2.4,
        headR:   2.0 + Math.sin(walkPhase * 2) * 2.2,
        tailR:   Math.sin(walkPhase * 2.0) * 22,
        lLegR:   s * 16.5, lLegY: Math.max(0, c) * -3.2,  lLegSk: Math.max(0, c) * 4.8,
        rLegR:   -s * 16.5, rLegY: Math.max(0, -c) * -3.2, rLegSk: Math.max(0, -c) * -4.8,
        lArmR:   -s * 16.0, rArmR: s * 15.0
      });
      if (p >= 1) {
        animMode = "talk"; modeStart = ts;
        setPropsVis(activeScene, true);
        actor.classList.add("is-say");
        triggerHappyReaction();
      }
    } else if (animMode === "talk") {
      var tp = elapsed / 1000;
      var g1 = Math.sin(tp * 4.2), g2 = Math.cos(tp * 3.1);
      animProps(tp);

      /* Lebendige Hand-Gestik, neigender Kopf, froehlich wackelnder Schwanz + Szenen-Bewegung! */
      var pose = {
        bodyY:   Math.sin(tp * 2.5) * 1.6 - reactAmt * 6.5,
        scale:   1 + reactAmt * 0.05,
        breathY: Math.sin(tp * 3.2) * 1.0,
        torsoR:  g2 * 2.8 + reactAmt * 4.0,
        headR:   Math.sin(tp * 3.3) * 6.5 - reactAmt * 5.0,
        headY:   Math.sin(tp * 6.6) * 1.1,
        tailR:   Math.sin(tp * 5.2) * 24,
        lLegR:   Math.sin(tp * 2.1) * 1.8, rLegR: -Math.sin(tp * 2.1) * 1.8,
        lArmR:   -14 + g1 * 18 - reactAmt * 14,
        rArmR:   12 - g2 * 16 + reactAmt * 14
      };
      if (activeScene === "teppich" || activeScene === "gebaeude" || activeScene === "buero") {
        pose.torsoR = -3.8 + g1 * 3.2; pose.lArmR = -20 + g1 * 18; pose.rArmR = 8 - g1 * 10;
      } else if (activeScene === "zebra") {
        pose.headR = -5 + g2 * 5; pose.lArmR = -24 + Math.sin(tp * 4.6) * 18; pose.rArmR = 14 + g2 * 10;
      } else if (activeScene === "garten") {
        pose.torsoR = -3.2; pose.lArmR = -15 + Math.sin(tp * 2.6) * 12; pose.rArmR = 12 + g2 * 9;
      } else if (activeScene === "winter") {
        pose.torsoR = -4.5 - g1 * 5.0; pose.lArmR = -8 - g1 * 22; pose.rArmR = 12 + g1 * 12;
      } else if (activeScene === "flicken") {
        pose.headR = -7 + g2 * 3.5; pose.lArmR = -16 + Math.sin(tp * 5.6) * 12; pose.rArmR = 10;
      } else if (activeScene === "entruempelung") {
        pose.bodyY = Math.sin(tp * 3.6) * -3.5; pose.lArmR = -22 + g2 * 6; pose.rArmR = 22 - g2 * 6;
      }
      setGpuRigPose(pose);
      if (elapsed >= TALK_MS) beginMoonwalk(ts);
    } else if (animMode === "capTip") {
      var cp = clamp01(elapsed / CAPTIP_MS), ce = easeInOut(cp);
      setGpuRigPose({
        bodyY: 0, torsoR: -ce * 5.0, headR: -ce * 8.0, tailR: -14 * ce,
        lLegR: -11 * ce, lLegSk: 7 * ce, rLegR: 8 * ce,
        lArmR: 13 * ce, rArmR: -26 * ce, rArmY: -4 * ce
      });
      if (cp >= 1) { animMode = "moonwalk"; modeStart = ts; fromX = curX; walkPhase = 0; }
    } else if (animMode === "moonwalk") {
      var mp = clamp01(elapsed / MOONWALK_MS);
      curX = fromX + (entryX - fromX) * easeInOut(mp);
      walkPhase += dt * 7.8;
      var cyc = walkPhase % (Math.PI * 2);
      var lPop = cyc < Math.PI ? Math.sin(cyc) : 0;
      var rPop = cyc >= Math.PI ? Math.sin(cyc - Math.PI) : 0;
      var sl = Math.cos(walkPhase);
      /* Echter Michael-Jackson-Moonwalk auf Handy & Desktop: gleitende Beine, Cap-Arm & wackelnder Schwanz! */
      setGpuRigPose({
        bodyY:  0.7 * Math.sin(walkPhase * 2),
        torsoR: -4.8 + sl * 2.2,
        headR:  -7.0 - sl * 2.2,
        tailR:  -16 + sl * 18,
        lLegR:  (-15 * lPop) + (13 * (1 - lPop) * Math.max(0, -sl)), lLegY: -3.2 * lPop, lLegSk: 9 * lPop - 4 * (1 - lPop),
        rLegR:  (-15 * rPop) + (13 * (1 - rPop) * Math.max(0,  sl)), rLegY: -3.2 * rPop, rLegSk: 9 * rPop - 4 * (1 - rPop),
        lArmR:  15 + sl * 13, rArmR: -22 - sl * 11, rArmY: -3
      });
      if (mp >= 1) finishAndSchedule();
    }

    actor.style.transform = "translate3d(" + curX.toFixed(1) + "px,0,0)";
    rig.turn.style.transform = "scaleX(" + facingDir + ")";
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
  actor.querySelector("#cgCl9RigBox").addEventListener("click", function(){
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
      hideSplash(function(){ if (animMode === "idle") { if (nextTimer) clearTimeout(nextTimer); nextTimer = setTimeout(function(){ startCorner(""); }, 650); } });
    });
    var replayBtn = document.getElementById("cgReplaySplashBtn");
    if (replayBtn) replayBtn.addEventListener("click", function(){ playSplash(true); });

    applyLanguage(curLang);
    document.body.appendChild(stage);
    document.body.appendChild(callChip);

    playSplash(false);
    setTimeout(function(){ if (!splashDone) hideSplash(function(){ if (animMode === "idle") startCorner(""); }); }, 3800);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();