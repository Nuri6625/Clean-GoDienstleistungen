/* Clean&Go Berlin - MEGA-CLEANY V21 (Randlose Hell-Dunkel-Fussschatten ohne Rahmen/Ringe, zarter Auftritt-Anschein, geerdete Buehne & 11-Gelenk-Rig) */
(function(){
  "use strict";
  if (window.__cgAufbauV21Active) return;
  window.__cgAufbauV21Active = true;

  var CLEANY_PNG_URL = "./assets/cleany_offer_standing.png?v=21";
  var LANG_KEY = "cg_aufbau_lang_v21";
  var curLang = "de";
  try {
    var sv = localStorage.getItem(LANG_KEY);
    if (sv === "de" || sv === "tr" || sv === "en") curLang = sv;
  } catch (_) {}

  var UI_I18N = {
    de: {
      sub: "DIENSTLEISTUNGEN", owner: "Inh. Nuri Ispirli", spOwner: "Inh. Nuri Ispirli \u00B7 Berlin",
      spKicker: "\u2605 ALLE SERVICES \u00B7 BERLIN", spSkip: "\u00DCberspringen \u203A",
      spSvcs: { s1: "Teppich & Flicken", s2: "Polsterreinigung", s3: "Zebra-Rollos", s4: "Gartenpflege", s5: "Geb\u00E4udereinigung", s6: "B\u00FCroreinigung", s7: "Winterdienst", s8: "Entr\u00FCmpelung" },
      pill: "IN K\u00DCRZE VERF\u00DCGBAR \u00B7 FINALE PHASE", h1: "Die Seite ist noch im Aufbau.",
      descHtml: "Feinschliff unseres neuen Online-Auftritts.<br>In K\u00FCrze wieder f\u00FCr Sie da \u2013 bis bald!",
      progHead: "\u2728 NEUER AUFTRITT \u00B7 FEINSCHLIFF", progNote: "\uD83D\uDE9A Abholung & Lieferung in 1\u20133 Werktagen in Berlin",
      waBtn: "WhatsApp 24/7", telBtn: "\uD83D\uDCDE Direkt anrufen", replayBtn: "\u21BA Animation wiederholen",
      foot: "CLEAN&GO DIENSTLEISTUNGEN \u00B7 INH. NURI ISPIRLI",
      audioReady: "Bereit zum Abspielen", audioPlaying: "L\u00E4uft \u00B7 Berlin im Takt", audioPaused: "Pausiert", audioErr: "Audio nicht verf\u00FCgbar",
      pills: { teppich: "Teppich", flicken: "Teppich flicken", polster: "Polsterreinigung", zebra: "Zebra-Rollos", garten: "Garten", gebaeude: "Geb\u00E4ude", buero: "B\u00FCro", winter: "Winterdienst", entruempelung: "Entr\u00FCmpelung" },
      cleanyHello: "Hallo, ich bin Cleany!", btnNext: "\u23ED\uFE0F N\u00E4chste", btnMoon: "\uD83D\uDD7A Moonwalk", btnCall: "\uD83E\uDD81 Cleany",
      sceneTag: { teppich: "\u2728 Bio-Teppichreinigung", flicken: "\uD83E\uDDF5 Teppich flicken", polster: "\uD83D\uDECB\uFE0F Polsterreinigung", zebra: "\uD83E\uDE9F Zebra-Rollos", garten: "\uD83C\uDF3F Gartenpflege", gebaeude: "\uD83C\uDFE2 Geb\u00E4udereinigung", buero: "\uD83D\uDCBC B\u00FCroreinigung", winter: "\u2744\uFE0F Winterdienst", entruempelung: "\uD83D\uDCE6 Entr\u00FCmpelung" },
      scenes: {
        teppich: "95 % fertig! Mit unserer Bio-B\u00FCrstenmaschine werden selbst gro\u00DFe Teppiche tiefenrein \u2013 Abholung & Lieferung in Berlin laufen.",
        flicken: "95 % geschafft! Fransen & Teppichkanten flicke ich pr\u00E4zise von Hand mit Nadel und Goldfaden.",
        polster: "Bald live (95 %)! Sofas & Polster reinige ich tiefenrein & faserschonend direkt bei Ihnen vor Ort.",
        zebra: "Neu & beliebt! Zebra-Rollos reinige ich streifenfrei, hygienisch und besonders schonend.",
        garten: "Schon 95 % fertig! Ich gie\u00DFe Geb\u00FCsch & Bl\u00FCten und halte Berliner G\u00E4rten gepflegt in Form.",
        gebaeude: "Nur noch 5 %! Treppenh\u00E4user, Stufen & Eing\u00E4nge fege ich gr\u00FCndlich bis in jede Ecke.",
        buero: "95 % erreicht! Schreibtische, Monitore & B\u00FCros wische ich diskret und absolut termintreu.",
        winter: "95 % stehen! Mit der Schneekarre r\u00E4ume ich Gehwege & Einfahrten zuverl\u00E4ssig frei.",
        entruempelung: "Gleich geht\u2019s los (95 %)! Ich packe mit beiden Armen an \u2013 schnelle Entr\u00FCmpelung besenrein."
      }
    },
    tr: {
      sub: "H\u0130ZMETLER", owner: "Sahibi Nuri Ispirli", spOwner: "Sahibi Nuri Ispirli \u00B7 Berlin",
      spKicker: "\u2605 T\u00DCM H\u0130ZMETLER \u00B7 BERL\u0130N", spSkip: "Ge\u00E7 \u203A",
      spSvcs: { s1: "Hal\u0131 & Tamir", s2: "Koltuk Y\u0131kama", s3: "Zebra Perde", s4: "Bah\u00E7e Bak\u0131m\u0131", s5: "Bina Temizli\u011Fi", s6: "Ofis Temizli\u011Fi", s7: "K\u0131\u015F Hizmeti", s8: "Tahliye" },
      pill: "\u00C7OK YAKINDA YAYINDA \u00B7 SON A\u015EAMA", h1: "Web sitemiz yap\u0131m a\u015Famas\u0131nda.",
      descHtml: "Yeni web sitemizin son r\u00F6tu\u015Flar\u0131n\u0131 yap\u0131yoruz.<br>\u00C7ok yak\u0131nda tekrar sizlerleyiz!",
      progHead: "\u2728 YEN\u0130 TASARIM \u00B7 SON DOKUNU\u015E", progNote: "\uD83D\uDE9A Berlin genelinde 1\u20133 i\u015F g\u00FCn\u00FCnde al\u0131m & teslimat",
      waBtn: "WhatsApp 7/24", telBtn: "\uD83D\uDCDE Hemen Ara", replayBtn: "\u21BA Animasyonu Tekrarla",
      foot: "CLEAN&GO H\u0130ZMETLER \u00B7 SAH\u0130B\u0130 NUR\u0130 ISP\u0130RL\u0130",
      audioReady: "Dinlemeye haz\u0131r", audioPlaying: "\u00C7al\u0131yor \u00B7 Berlin im Takt", audioPaused: "Duraklat\u0131ld\u0131", audioErr: "Ses y\u00FCklenemedi",
      pills: { teppich: "Hal\u0131", flicken: "Hal\u0131 Tamiri", polster: "Koltuk Y\u0131kama", zebra: "Zebra Perde", garten: "Bah\u00E7e", gebaeude: "Bina", buero: "Ofis", winter: "K\u0131\u015F Hizmeti", entruempelung: "Tahliye" },
      cleanyHello: "Merhaba, ben Cleany!", btnNext: "\u23ED\uFE0F Sonraki", btnMoon: "\uD83D\uDD7A Moonwalk", btnCall: "\uD83E\uDD81 Cleany",
      sceneTag: { teppich: "\u2728 Bio Hal\u0131 Y\u0131kama", flicken: "\uD83E\uDDF5 Hal\u0131 Tamiri", polster: "\uD83D\uDECB\uFE0F Koltuk Y\u0131kama", zebra: "\uD83E\uDE9F Zebra Perde", garten: "\uD83C\uDF3F Bah\u00E7e Bak\u0131m\u0131", gebaeude: "\uD83C\uDFE2 Bina Temizli\u011Fi", buero: "\uD83D\uDCBC Ofis Temizli\u011Fi", winter: "\u2744\uFE0F K\u0131\u015F Hizmeti", entruempelung: "\uD83D\uDCE6 Tahliye" },
      scenes: {
        teppich: "%95 haz\u0131r! Bio f\u0131r\u00E7a makinemizle b\u00FCy\u00FCk hal\u0131lar\u0131n\u0131z ilk g\u00FCnk\u00FC gibi \u2013 al\u0131m & teslimat s\u00FCr\u00FCyor.",
        flicken: "%95 tamam! Hal\u0131 sa\u00E7ak ve kenarlar\u0131n\u0131 i\u011Fne ve iplikle \u00F6zenle elde onar\u0131yorum.",
        polster: "Neredeyse yay\u0131nday\u0131z (%95)! Koltuk ve kanepeleri yerinde derinlemesine temizliyorum.",
        zebra: "Zebra stor perdeleri iz b\u0131rakmadan ve nazik\u00E7e temizliyorum.",
        garten: "%95 bitti! Sulama kab\u0131yla \u00E7al\u0131lar\u0131 ve \u00E7i\u00E7ekleri \u00F6zenle suluyorum.",
        gebaeude: "Sadece %5 kald\u0131! Bina merdivenlerini ve giri\u015Fleri tertemiz s\u00FCp\u00FCr\u00FCyorum.",
        buero: "%95 tamam! Ofis masalar\u0131n\u0131 ve ekranlar\u0131 p\u0131r\u0131l p\u0131r\u0131l siliyorum.",
        winter: "%95 haz\u0131r! Kar arabas\u0131yla Berlin yollar\u0131n\u0131 g\u00FCvenle a\u00E7\u0131yorum.",
        entruempelung: "\u00C7ok az kald\u0131 (%95)! Koliyi iki kolumla s\u0131k\u0131ca kavr\u0131yorum \u2013 h\u0131zl\u0131 tahliye!"
      }
    },
    en: {
      sub: "CLEANING & SERVICES", owner: "Owner Nuri Ispirli", spOwner: "Owner Nuri Ispirli \u00B7 Berlin",
      spKicker: "\u2605 ALL SERVICES \u00B7 BERLIN", spSkip: "Skip \u203A",
      spSvcs: { s1: "Carpets & Repair", s2: "Upholstery Care", s3: "Zebra Blinds", s4: "Garden Care", s5: "Building Care", s6: "Office Cleaning", s7: "Winter Service", s8: "Clearance" },
      pill: "LAUNCHING SOON \u00B7 FINAL POLISH", h1: "Our website is under construction.",
      descHtml: "Finishing touches on our new website.<br>We\u2019ll be back online very soon!",
      progHead: "\u2728 NEW WEBSITE \u00B7 FINAL POLISH", progNote: "\uD83D\uDE9A Pickup & delivery in 1\u20133 business days in Berlin",
      waBtn: "WhatsApp 24/7", telBtn: "\uD83D\uDCDE Call Now", replayBtn: "\u21BA Replay Animation",
      foot: "CLEAN&GO SERVICES \u00B7 OWNER NURI ISPIRLI",
      audioReady: "Ready to play", audioPlaying: "Playing \u00B7 Berlin im Takt", audioPaused: "Paused", audioErr: "Audio unavailable",
      pills: { teppich: "Carpets", flicken: "Rug Repair", polster: "Upholstery", zebra: "Zebra Blinds", garten: "Garden", gebaeude: "Building", buero: "Office", winter: "Winter Service", entruempelung: "Clearance" },
      cleanyHello: "Hello, I\u2019m Cleany!", btnNext: "\u23ED\uFE0F Next", btnMoon: "\uD83D\uDD7A Moonwalk", btnCall: "\uD83E\uDD81 Cleany",
      sceneTag: { teppich: "\u2728 Bio Carpet Care", flicken: "\uD83E\uDDF5 Rug Repair", polster: "\uD83D\uDECB\uFE0F Upholstery Care", zebra: "\uD83E\uDE9F Zebra Blinds", garten: "\uD83C\uDF3F Garden Care", gebaeude: "\uD83C\uDFE2 Building Care", buero: "\uD83D\uDCBC Office Cleaning", winter: "\u2744\uFE0F Winter Service", entruempelung: "\uD83D\uDCE6 Clearance" },
      scenes: {
        teppich: "95% ready! Deep-scrubbing large carpets with bio foam \u2013 Berlin pickup runs 100% as usual.",
        flicken: "95% done! Stitching carpet fringes and edges carefully by hand.",
        polster: "Almost live (95%)! Deep-cleaning sofas & upholstery right on site.",
        zebra: "Streak-free, gentle Zebra blinds cleaning for every room.",
        garten: "95% complete! Watering bushes & flowers for spotless Berlin gardens.",
        gebaeude: "Only 5% left! Sweeping staircases & entrances step by step.",
        buero: "95% ready! Wiping desks & monitors for spotless, punctual office care.",
        winter: "95% ready! Pushing the snow cart to keep Berlin walkways clear.",
        entruempelung: "Launching soon (95%)! Hugging the moving box with both arms \u2013 fast clearance!"
      }
    }
  };

  /* ================= 1) SPLASH & AUDIO ================= */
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
          nextTimer = setTimeout(function(){ startCorner(""); }, 700);
        }
      });
    }, 2500);
  }

  function initAudioPlayer(){
    var audio = document.getElementById("cgBgAudio"), playBtn = document.getElementById("cgAudioPlayBtn");
    var volEl = document.getElementById("cgAudioVol"), volTxt = document.getElementById("cgAudioVolTxt"), statEl = document.getElementById("cgAudioStatus");
    if (!audio || !playBtn) return;
    audio.volume = 0.5;
    if (volEl) volEl.addEventListener("input", function(){
      var v = Math.max(0, Math.min(100, parseInt(volEl.value, 10) || 0));
      audio.volume = v / 100;
      if (volTxt) volTxt.textContent = v + "%";
    });
    function syncAudioUi(){
      var tr = UI_I18N[curLang] || UI_I18N.de, playing = !audio.paused && !audio.ended;
      playBtn.classList.toggle("is-playing", playing);
      playBtn.innerHTML = playing ? "&#10074;&#10074;" : "&#9654;";
      if (statEl) statEl.textContent = playing ? tr.audioPlaying : (audio.currentTime > 0 ? tr.audioPaused : tr.audioReady);
    }
    playBtn.addEventListener("click", function(){
      if (audio.paused) { var pr = audio.play(); if (pr && pr.catch) pr.catch(function(){ if (statEl) statEl.textContent = (UI_I18N[curLang] || UI_I18N.de).audioErr; }); }
      else audio.pause();
    });
    audio.addEventListener("play", syncAudioUi); audio.addEventListener("pause", syncAudioUi); audio.addEventListener("ended", syncAudioUi);
    audio.addEventListener("error", function(){ if (statEl) statEl.textContent = (UI_I18N[curLang] || UI_I18N.de).audioErr; });
    window.__cgSyncAudioUi = syncAudioUi;
  }

  /* ================= 2) V21 CSS (60 FPS, ZERO FLACKERN, SAUBERE VIERECK-BLASE) ================= */
  var css = [
    "#cgCl21Stage{position:fixed;inset:0;z-index:9990;pointer-events:none;overflow:hidden;contain:layout style}",
    ".cg-cl21-actor{position:fixed;left:0;width:258px;height:212px;opacity:0;will-change:transform,opacity;backface-visibility:hidden;-webkit-backface-visibility:hidden;pointer-events:none;transition:opacity .30s ease}",
    ".cg-cl21-actor.is-live{opacity:1;pointer-events:auto}",
    ".cg-cl21-actor.is-bottom{bottom:8px;top:auto}",
    ".cg-cl21-actor.is-top{top:8px;bottom:auto}",
    ".cg-cl21-rig-box{width:258px;height:210px;cursor:pointer;position:relative;transform:translateZ(0)}",
    ".cg-cl21-turn{width:100%;height:100%;transform-origin:50% 84%;will-change:transform;backface-visibility:hidden}",
    ".cg-cl21-svg{width:100%;height:100%;overflow:visible;display:block}",

    ".cg-cl21-bubble{position:absolute;width:248px;max-width:calc(100vw - 158px);padding:9px 23px 8px 11px;border-radius:12px;background:linear-gradient(155deg,#141d33 0%,#0f172a 100%);color:#f8fafc;border:1.5px solid rgba(232,196,116,.84);box-shadow:0 12px 28px rgba(2,6,23,.74);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:left;opacity:0;pointer-events:none;backface-visibility:hidden;transition:opacity .26s ease,transform .28s cubic-bezier(.22,1,.36,1)}",
    ".cg-cl21-actor.is-bottom .cg-cl21-bubble{bottom:16px;top:auto}",
    ".cg-cl21-actor.is-top .cg-cl21-bubble{top:10px;bottom:auto}",
    ".cg-cl21-actor.is-edge-left .cg-cl21-bubble{left:calc(100% - 10px);right:auto;transform:translate3d(-8px,0,0) scale(.96)}",
    ".cg-cl21-actor.is-say.is-edge-left .cg-cl21-bubble{opacity:1;pointer-events:auto;transform:translate3d(0,0,0) scale(1)}",
    ".cg-cl21-actor.is-edge-left .cg-cl21-bubble::before{content:'';position:absolute;left:-7px;width:11px;height:11px;background:#131c31;border-left:1.5px solid rgba(232,196,116,.84);border-bottom:1.5px solid rgba(232,196,116,.84);transform:rotate(45deg)}",
    ".cg-cl21-actor.is-bottom.is-edge-left .cg-cl21-bubble::before{bottom:40px;top:auto}",
    ".cg-cl21-actor.is-top.is-edge-left .cg-cl21-bubble::before{top:22px;bottom:auto}",
    ".cg-cl21-actor.is-edge-right .cg-cl21-bubble{right:calc(100% - 10px);left:auto;transform:translate3d(8px,0,0) scale(.96)}",
    ".cg-cl21-actor.is-say.is-edge-right .cg-cl21-bubble{opacity:1;pointer-events:auto;transform:translate3d(0,0,0) scale(1)}",
    ".cg-cl21-actor.is-edge-right .cg-cl21-bubble::before{content:'';position:absolute;right:-7px;width:11px;height:11px;background:#11192c;border-right:1.5px solid rgba(232,196,116,.84);border-top:1.5px solid rgba(232,196,116,.84);transform:rotate(45deg)}",
    ".cg-cl21-actor.is-bottom.is-edge-right .cg-cl21-bubble::before{bottom:40px;top:auto}",
    ".cg-cl21-actor.is-top.is-edge-right .cg-cl21-bubble::before{top:22px;bottom:auto}",

    ".cg-cl21-hello{display:block;font-family:Georgia,'Palatino Linotype','Book Antiqua',Palatino,serif;font-style:italic;font-size:14.8px;font-weight:900;letter-spacing:.02em;line-height:1.15;margin-bottom:4px;padding-bottom:4px;border-bottom:1px solid rgba(232,196,116,.24);background:linear-gradient(90deg,#fef08a 0%,#fbbf24 52%,#fb923c 100%);-webkit-background-clip:text;background-clip:text;color:transparent}",
    ".cg-cl21-stag{display:inline-block;padding:1.5px 6px;margin-bottom:3px;border-radius:6px;background:rgba(220,38,38,.24);border:1px solid rgba(248,113,113,.40);color:#fde68a;font-size:9px;font-weight:800}",
    ".cg-cl21-line{display:block;font-size:10.3px;line-height:1.36;font-weight:500;color:#cbd5e1;cursor:pointer}",
    ".cg-cl21-acts{display:flex;align-items:center;gap:5px;margin-top:6px;padding-top:5px;border-top:1px solid rgba(148,163,184,.16)}",
    ".cg-cl21-mbtn{padding:2.5px 7px;border-radius:6px;border:1px solid rgba(232,196,116,.42);background:rgba(255,255,255,.05);color:#f1f5f9;font-size:9.6px;font-weight:800;cursor:pointer}",
    ".cg-cl21-mbtn:hover{background:rgba(232,196,116,.18);color:#fde68a}",
    ".cg-cl21-x{position:absolute;top:5px;right:5px;width:17px;height:17px;border-radius:5px;border:1px solid rgba(255,255,255,.20);background:rgba(255,255,255,.07);color:#e2e8f0;font-size:10.5px;font-weight:900;line-height:1;cursor:pointer;display:grid;place-items:center}",
    ".cg-cl21-x:hover{background:#dc2626;color:#fff;border-color:#dc2626}",

    "#cgCl21CallChip{position:fixed;right:12px;bottom:12px;z-index:9988;display:none;align-items:center;gap:5px;padding:6px 11px;border-radius:999px;background:#121827;color:#fde68a;border:1.2px solid rgba(232,196,116,.58);box-shadow:0 8px 20px rgba(2,6,23,.52);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:11px;font-weight:900;cursor:pointer}",
    "#cgCl21CallChip.is-show{display:inline-flex}",

    "@media(max-width:640px){",
      ".cg-cl21-actor{width:146px;height:122px}",
      ".cg-cl21-actor.is-bottom{bottom:6px}",
      ".cg-cl21-actor.is-top{top:6px}",
      ".cg-cl21-rig-box{width:146px;height:120px}",
      ".cg-cl21-bubble{width:200px;max-width:calc(100vw - 148px);padding:6.5px 19px 6px 8.5px;border-radius:10px}",
      ".cg-cl21-actor.is-bottom .cg-cl21-bubble{bottom:6px;top:auto}",
      ".cg-cl21-actor.is-top .cg-cl21-bubble{top:6px;bottom:auto}",
      ".cg-cl21-actor.is-edge-left .cg-cl21-bubble{left:calc(100% - 6px)}",
      ".cg-cl21-actor.is-edge-right .cg-cl21-bubble{right:calc(100% - 6px)}",
      ".cg-cl21-actor.is-bottom.is-edge-left .cg-cl21-bubble::before,.cg-cl21-actor.is-bottom.is-edge-right .cg-cl21-bubble::before{bottom:22px}",
      ".cg-cl21-actor.is-top.is-edge-left .cg-cl21-bubble::before,.cg-cl21-actor.is-top.is-edge-right .cg-cl21-bubble::before{top:16px}",
      ".cg-cl21-hello{font-size:11.6px;margin-bottom:3px;padding-bottom:3px}",
      ".cg-cl21-stag{font-size:7.8px;padding:1px 5px;margin-bottom:2px}",
      ".cg-cl21-line{font-size:8.9px;line-height:1.28}",
      ".cg-cl21-acts{margin-top:4px;padding-top:4px;gap:4px}",
      ".cg-cl21-mbtn{font-size:8.4px;padding:2px 5px}",
      ".cg-cl21-x{width:15px;height:15px;font-size:9.5px;top:4px;right:4px}",
      "#cgCl21CallChip{right:8px;bottom:8px;padding:4px 8.5px;font-size:9.6px}",
    "}",
    "@media(prefers-reduced-motion:reduce){#cgCl21Stage,#cgCl21CallChip{display:none!important}}"
  ].join("\n");

  var styleTag = document.createElement("style");
  styleTag.id = "cgAufbauV21Css";
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  /* ================= 3) MEGA-CLEANY V21 SVG:
     - 0 Rahmen / 0 kreisfoermige Ringe an den Fuessen
     - Weiche, mehrstufige Hell-Dunkel-Schatten (Kern + Halbschatten + randloser Auftritt-Anschein)
     - 11-Gelenk-Rig + geschlossene 3D-Finger vor jedem Werkzeug-Stiel ================= */
  var STAGE_SVG =
    '<svg class="cg-cl21-svg" viewBox="-96 -166 266 206" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<radialGradient id="cg21Pod" cx="50%" cy="42%" r="58%"><stop offset="0%" stop-color="#2563eb" stop-opacity="0.54"/><stop offset="56%" stop-color="#121827" stop-opacity="0.96"/><stop offset="100%" stop-color="#07090f"/></radialGradient>' +
        '<radialGradient id="cg21Spot" cx="50%" cy="100%" r="74%"><stop offset="0%" stop-color="#fde68a" stop-opacity="0.22"/><stop offset="100%" stop-color="#fde68a" stop-opacity="0"/></radialGradient>' +
        /* Weicher, randloser Hell-Dunkel-Umgebungsschatten unter dem Koerper */
        '<radialGradient id="cg21AmbShGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#0c1326" stop-opacity="0.34"/><stop offset="55%" stop-color="#263554" stop-opacity="0.16"/><stop offset="100%" stop-color="#64748b" stop-opacity="0"/></radialGradient>' +
        /* Mehrstufiger Hell-Dunkel-Fussschatten (nicht pechschwarz, sondern weicher Halbschatten-Verlauf ohne Rand!) */
        '<radialGradient id="cg21FootShGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#0b1224" stop-opacity="0.54"/><stop offset="44%" stop-color="#1e2d4d" stop-opacity="0.28"/><stop offset="76%" stop-color="#64748b" stop-opacity="0.10"/><stop offset="100%" stop-color="#94a3b8" stop-opacity="0"/></radialGradient>' +
        /* Zarter, komplett randloser Auftritt-Anschein (nur sanftes Hell-Dunkel-Aufleuchten beim Aufsetzen!) */
        '<radialGradient id="cg21StepSoftGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#cbd5e1" stop-opacity="0.24"/><stop offset="40%" stop-color="#fde68a" stop-opacity="0.13"/><stop offset="74%" stop-color="#1e293b" stop-opacity="0.08"/><stop offset="100%" stop-color="#0f172a" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="cg21Glove" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#7ec0ff"/><stop offset="45%" stop-color="#2563eb"/><stop offset="100%" stop-color="#112a78"/></linearGradient>' +
        '<linearGradient id="cg21GloveDk" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#3b82f6"/><stop offset="55%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#0d215c"/></linearGradient>' +
        '<linearGradient id="cg21Red" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f87171"/><stop offset="48%" stop-color="#dc2626"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient>' +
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
        '<clipPath id="cg21CLArmUp"><polygon points="75,126 103,138 103,225 75,225"/></clipPath>' +
        '<clipPath id="cg21CLForeFull"><polygon points="0,80 76,126 76,225 0,225"/></clipPath>' +
        '<clipPath id="cg21CLForeWrist"><polygon points="58,120 76,126 76,225 58,225"/></clipPath>' +
        '<clipPath id="cg21CRArmUp"><polygon points="204,132 232,132 232,226 204,226"/></clipPath>' +
        '<clipPath id="cg21CRForeFull"><polygon points="231,132 300,132 300,226 231,226"/></clipPath>' +
        '<clipPath id="cg21CRForeWrist"><polygon points="231,132 246,132 246,226 231,226"/></clipPath>' +
        '<clipPath id="cg21CTail"><polygon points="205,227 300,227 300,326 205,326"/></clipPath>' +
        '<clipPath id="cg21CLThigh"><polygon points="62,255 151,255 151,322 62,322"/></clipPath>' +
        '<clipPath id="cg21CLShin"><polygon points="62,320 151,320 151,400 62,400"/></clipPath>' +
        '<clipPath id="cg21CRThigh"><polygon points="151,255 205,255 205,322 151,322"/></clipPath>' +
        '<clipPath id="cg21CRShin"><polygon points="151,320 205,320 205,326 234,326 234,400 151,400"/></clipPath>' +
      '</defs>' +

      /* === 1) RUNDE 3D-GOLD-SPOTLIGHT-BUEHNE === */
      '<g id="cg21Podium">' +
        '<ellipse cx="30" cy="18" rx="124" ry="21" fill="rgba(2,6,23,0.74)"/>' +
        '<ellipse id="cg21PodRim" cx="30" cy="12" rx="122" ry="19" fill="url(#cg21Pod)" stroke="#e8c474" stroke-width="2.2"/>' +
        '<ellipse cx="30" cy="11" rx="106" ry="13.5" fill="none" stroke="rgba(253,230,138,0.36)" stroke-width="1"/>' +
        '<path d="M-70,6 L-50,-136 L112,-136 L128,6 Z" fill="url(#cg21Spot)"/>' +
      '</g>' +

      /* === 2) ALLE 9 3D-SZENEN AUF DER BODEN-EBENE === */
      '<g id="cg21StageProps">' +
        '<g id="cg21P_teppich" opacity="0">' +
          '<path d="M-12,16 L26,-14 L142,-14 L110,20 Z" fill="url(#cg21Rug)" stroke="#f6dca0" stroke-width="2.8"/>' +
          '<path d="M4,12 L34,-8 L126,-8 L100,14 Z" fill="none" stroke="#fde68a" stroke-width="1.6"/>' +
          '<polygon points="66,-4 86,3 66,10 46,3" fill="rgba(15,23,42,0.52)" stroke="#fde68a" stroke-width="1.4"/>' +
          '<ellipse cx="66" cy="3" rx="8" ry="3" fill="#f59e0b"/>' +
          '<path d="M142,-14 L150,-14 M137,-8 L145,-8 M131,-2 L139,-2 M125,4 L133,4 M119,10 L127,10 M113,16 L121,16" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M-12,16 L-20,16 M-6,10 L-14,10 M0,4 L-8,4 M6,-2 L-2,-2 M12,-8 L4,-8" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/>' +
          '<g id="cg21ScrubHead" transform="translate(52,2)">' +
            '<ellipse cx="0" cy="6" rx="23" ry="7.5" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>' +
            '<g transform="translate(0,3) scale(1,0.3)">' +
              '<g id="cg21BrushSpin">' +
                '<circle cx="0" cy="0" r="21" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>' +
                '<line x1="-19" y1="0" x2="19" y2="0" stroke="#b45309" stroke-width="3"/>' +
                '<line x1="0" y1="-19" x2="0" y2="19" stroke="#b45309" stroke-width="3"/>' +
                '<line x1="-13" y1="-13" x2="13" y2="13" stroke="#d97706" stroke-width="2.5"/>' +
                '<line x1="13" y1="-13" x2="-13" y2="13" stroke="#d97706" stroke-width="2.5"/>' +
              '</g>' +
            '</g>' +
            '<ellipse cx="0" cy="-1" rx="19" ry="5.8" fill="url(#cg21Red)" stroke="#fde68a" stroke-width="1.4"/>' +
            '<rect x="-8" y="-12" width="16" height="10" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<circle cx="0" cy="-7" r="3" fill="#fde68a"/>' +
            '<g fill="url(#cg21Bubble)" stroke="#e0f2fe" stroke-width="0.9">' +
              '<circle id="cg21RugBub1" cx="-18" cy="-10" r="5.2"/><circle id="cg21RugBub2" cx="4" cy="-18" r="6.4"/><circle id="cg21RugBub3" cx="20" cy="-11" r="4.6"/>' +
            '</g>' +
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
          '<ellipse cx="80" cy="12" rx="54" ry="8" fill="rgba(12,19,38,0.46)"/>' +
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
          '<ellipse cx="86" cy="12" rx="50" ry="8" fill="rgba(12,19,38,0.44)"/>' +
          '<g id="cg21BushSway" transform="translate(86,10)">' +
            '<circle cx="-26" cy="-24" r="24" fill="url(#cg21BushB)"/>' +
            '<circle cx="22" cy="-26" r="26" fill="url(#cg21BushB)"/>' +
            '<circle cx="0" cy="-44" r="26" fill="url(#cg21BushB)"/>' +
            '<circle cx="-18" cy="-18" r="20" fill="url(#cg21BushA)"/>' +
            '<circle cx="16" cy="-18" r="21" fill="url(#cg21BushA)"/>' +
            '<circle cx="-2" cy="-32" r="21" fill="url(#cg21BushA)"/>' +
            '<circle cx="-20" cy="-24" r="5.5" fill="#fde047" stroke="#f97316" stroke-width="1.3"/>' +
            '<circle cx="5" cy="-40" r="6" fill="#fb7185" stroke="#ffffff" stroke-width="1.2"/>' +
            '<circle cx="24" cy="-22" r="5.2" fill="#fde047" stroke="#f97316" stroke-width="1.3"/>' +
            '<circle cx="-4" cy="-15" r="4.8" fill="#f472b6" stroke="#ffffff" stroke-width="1.1"/>' +
          '</g>' +
        '</g>' +

        '<g id="cg21P_gebaeude" opacity="0">' +
          '<ellipse cx="84" cy="12" rx="50" ry="8" fill="rgba(12,19,38,0.44)"/>' +
          '<polygon points="32,12 32,-8 132,-8 132,12" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>' +
          '<polygon points="32,-8 50,-14 132,-14 132,-8" fill="url(#cg21Stone)"/>' +
          '<polygon points="50,-8 50,-28 132,-28 132,-8" fill="#3b4960" stroke="#94a3b8" stroke-width="1.2"/>' +
          '<polygon points="50,-28 68,-34 132,-34 132,-28" fill="url(#cg21Stone)"/>' +
          '<polygon points="68,-28 68,-48 132,-48 132,-28" fill="#475569" stroke="#94a3b8" stroke-width="1.2"/>' +
          '<polygon points="68,-48 86,-54 132,-54 132,-48" fill="url(#cg21Stone)"/>' +
          '<polygon points="86,-48 86,-68 132,-68 132,-48" fill="#52627a" stroke="#94a3b8" stroke-width="1.2"/>' +
          '<polygon points="86,-68 104,-74 132,-74 132,-68" fill="url(#cg21Stone)"/>' +
          '<line x1="38" y1="-9" x2="38" y2="-42" stroke="#cbd5e1" stroke-width="2.5"/>' +
          '<line x1="76" y1="-49" x2="76" y2="-82" stroke="#cbd5e1" stroke-width="2.5"/>' +
          '<line x1="114" y1="-70" x2="114" y2="-102" stroke="#cbd5e1" stroke-width="2.5"/>' +
          '<line x1="30" y1="-38" x2="124" y2="-106" stroke="#e8c474" stroke-width="3.8" stroke-linecap="round"/>' +
          '<g id="cg21StairSpark" fill="#fde68a"><circle cx="42" cy="-12" r="3.4"/><circle cx="62" cy="-32" r="3.8"/><circle cx="82" cy="-52" r="3"/></g>' +
        '</g>' +

        '<g id="cg21P_zebra" opacity="0">' +
          '<rect x="44" y="-114" width="82" height="11" rx="5" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>' +
          '<rect x="49" y="-103" width="72" height="100" rx="4" fill="#0f172a" stroke="#e2e8f0" stroke-width="2"/>' +
          '<g id="cg21ZSlats">' +
            '<rect x="51" y="-97" width="68" height="12" fill="#f8fafc"/><rect x="51" y="-76" width="68" height="12" fill="#f8fafc"/>' +
            '<rect x="51" y="-55" width="68" height="12" fill="#f8fafc"/><rect x="51" y="-34" width="68" height="12" fill="#f8fafc"/>' +
          '</g>' +
          '<rect x="48" y="-9" width="74" height="6" rx="3" fill="#cbd5e1"/>' +
          '<line x1="125" y1="-104" x2="125" y2="-34" stroke="#e2e8f0" stroke-width="1.6" stroke-dasharray="2 2"/>' +
          '<circle cx="125" cy="-30" r="3.5" fill="#e8c474"/>' +
          '<g id="cg21ZSpark" fill="#fde68a"><circle cx="64" cy="-86" r="3.4"/><circle cx="102" cy="-60" r="4"/><circle cx="76" cy="-30" r="3"/></g>' +
        '</g>' +

        '<g id="cg21P_buero" opacity="0">' +
          '<rect x="38" y="-48" width="84" height="9" rx="3" fill="url(#cg21Stone)"/>' +
          '<rect x="44" y="-39" width="6" height="51" fill="#475569"/><rect x="110" y="-39" width="6" height="51" fill="#475569"/>' +
          '<rect x="54" y="-90" width="52" height="34" rx="5" fill="#0284c7" stroke="#e2e8f0" stroke-width="2.2"/>' +
          '<rect x="76" y="-56" width="8" height="8" fill="#cbd5e1"/>' +
          '<rect x="58" y="-51" width="38" height="4" rx="2" fill="#334155"/>' +
          '<rect x="104" y="-58" width="10" height="10" rx="2" fill="#f8fafc" stroke="#dc2626" stroke-width="1.2"/>' +
          '<g id="cg21DeskSpark" fill="#fde68a"><circle cx="64" cy="-78" r="3.2"/><circle cx="96" cy="-66" r="3.8"/><circle cx="54" cy="-50" r="3"/></g>' +
        '</g>' +

        '<g id="cg21P_winter" opacity="0">' +
          '<path d="M4,14 Q68,-6 134,14 Z" fill="#e2e8f0" opacity="0.34"/>' +
          '<g id="cg21SnowCart" transform="translate(0,0)">' +
            '<path d="M32,-20 L28,11 L40,11" fill="none" stroke="#64748b" stroke-width="3.6" stroke-linecap="round"/>' +
            '<path d="M34,-38 Q68,-74 102,-40 Z" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>' +
            '<path d="M28,-40 L108,-42 L94,-10 L40,-10 Z" fill="url(#cg21Red)" stroke="#fde68a" stroke-width="2.2"/>' +
            '<line x1="94" y1="-10" x2="108" y2="-42" stroke="#f8fafc" stroke-width="2.5"/>' +
            '<g id="cg21CartWheel" transform="translate(100,-2)">' +
              '<circle cx="0" cy="0" r="14" fill="#1e293b" stroke="#020617" stroke-width="2.6"/>' +
              '<circle cx="0" cy="0" r="6.5" fill="#e8c474"/>' +
              '<line x1="-10" y1="0" x2="10" y2="0" stroke="#94a3b8" stroke-width="2"/>' +
              '<line x1="0" y1="-10" x2="0" y2="10" stroke="#94a3b8" stroke-width="2"/>' +
            '</g>' +
          '</g>' +
          '<g fill="#e0f2fe"><circle id="cg21SnowF1" cx="54" cy="-78" r="3.6"/><circle id="cg21SnowF2" cx="84" cy="-90" r="3"/><circle id="cg21SnowF3" cx="108" cy="-72" r="2.8"/></g>' +
        '</g>' +
      '</g>' +

      /* === 3) RANDLOSE HELL-DUNKEL-FUSSSCHATTEN & ZARTER AUFTRITT-ANSCHEIN (KEIN RAHMEN, KEINE KREIS-RINGE!) === */
      '<g id="cg21FloorEffects">' +
        /* Weicher Umgebungsschatten unter Cleany (verbindet beide Fuesse natuerlich mit dem Boden) */
        '<ellipse id="cg21AmbShadow" cx="-42" cy="13.2" rx="34" ry="7.4" fill="url(#cg21AmbShGrad)" opacity="0.82"/>' +
        /* Randloser, zarter Hell-Dunkel-Auftritt-Anschein (nur weicher Schimmer ohne Kontur/Rahmen!) */
        '<ellipse id="cg21StepImpR" cx="-54" cy="12.7" rx="14" ry="3.6" fill="url(#cg21StepSoftGrad)" opacity="0"/>' +
        '<ellipse id="cg21StepImpL" cx="-30" cy="12.7" rx="14" ry="3.6" fill="url(#cg21StepSoftGrad)" opacity="0"/>' +
        /* Weiche Hell-Dunkel-Schatten pro Stiefel (verblassen sanft beim Abheben, verdichten sich weich beim Auftreten) */
        '<ellipse id="cg21FootShR" cx="-54" cy="12.6" rx="16" ry="4.2" fill="url(#cg21FootShGrad)" opacity="0.84"/>' +
        '<ellipse id="cg21FootShL" cx="-30" cy="12.6" rx="16" ry="4.2" fill="url(#cg21FootShGrad)" opacity="0.84"/>' +
        /* Moonwalk-Gleitfunken direkt unter den Stiefeln */
        '<g id="cg21MoonSparks" opacity="0" fill="#fef08a">' +
          '<ellipse id="cg21MoonGlow" cx="-42" cy="12.6" rx="38" ry="7.5" fill="rgba(246,220,160,0.28)"/>' +
          '<circle id="cg21Ms1" cx="-10" cy="10" r="2.4"/><circle id="cg21Ms2" cx="4" cy="6" r="2.0"/><circle id="cg21Ms3" cx="-24" cy="14" r="2.1"/>' +
        '</g>' +
      '</g>' +

      /* === 4) ECHTER 3D-PIXAR-CLEANY (GEERDET AUF DER BUEHNE MIT 11 GELENKEN) === */
      '<g id="cg21CharWrap" transform="translate(14, -132) scale(-0.37, 0.37)">' +
        '<g id="cg21Body">' +
          '<g id="cg21Tail"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CTail)"/></g>' +
          '<ellipse cx="132" cy="258" rx="21" ry="18" fill="#1f293b"/>' +
          '<ellipse cx="174" cy="258" rx="21" ry="18" fill="#192233"/>' +

          '<g id="cg21RLeg">' +
            '<ellipse cx="180" cy="321" rx="18" ry="13" fill="#192233"/>' +
            '<image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CRThigh)"/>' +
            '<g id="cg21RShin"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CRShin)"/></g>' +
          '</g>' +

          '<g id="cg21LLeg">' +
            '<ellipse cx="120" cy="321" rx="19" ry="13" fill="#1f293b"/>' +
            '<image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CLThigh)"/>' +
            '<g id="cg21LShin"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CLShin)"/></g>' +
          '</g>' +

          '<g id="cg21Upper">' +
            '<circle cx="105" cy="176" r="18" fill="#222d40"/>' +
            '<circle cx="201" cy="178" r="17" fill="#1c2638"/>' +
            '<g id="cg21Torso"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CTorso)"/></g>' +
            '<g id="cg21Head"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CHead)"/></g>' +

            '<g id="cg21HugBoxWrap">' +
              '<g id="cg21HugBox" opacity="0" transform="translate(86, 174)">' +
                '<polygon points="0,22 64,0 128,22 64,44" fill="url(#cg21BoxT)" stroke="#78350f" stroke-width="3.2"/>' +
                '<rect x="0" y="22" width="128" height="86" rx="8" fill="url(#cg21BoxF)" stroke="#78350f" stroke-width="3.6"/>' +
                '<line x1="0" y1="50" x2="128" y2="50" stroke="#78350f" stroke-width="2.6"/>' +
                '<rect x="48" y="22" width="32" height="34" fill="rgba(255,255,255,.38)"/>' +
                '<rect x="74" y="64" width="38" height="24" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
                '<line x1="80" y1="73" x2="106" y2="73" stroke="#dc2626" stroke-width="3.2"/><line x1="80" y1="81" x2="100" y2="81" stroke="#64748b" stroke-width="2.4"/>' +
              '</g>' +
            '</g>' +

            '<g id="cg21RArm">' +
              '<ellipse cx="231" cy="177" rx="10" ry="9.5" fill="#b86e14"/>' +
              '<image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CRArmUp)"/>' +
              '<g id="cg21RFore"><image id="cg21RForeImg" href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CRForeFull)"/></g>' +
            '</g>' +

            '<g id="cg21LArm">' +
              '<ellipse cx="75" cy="177" rx="10.5" ry="9.5" fill="#ca7c18"/>' +
              '<image href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CLArmUp)"/>' +
              '<g id="cg21LFore"><image id="cg21LForeImg" href="' + CLEANY_PNG_URL + '" width="300" height="400" clip-path="url(#cg21CLForeFull)"/></g>' +
            '</g>' +

            '<g id="cg21BoxFistsWrap">' +
              '<g id="cg21BoxFists" opacity="0">' +
                '<g transform="translate(84,218)" fill="url(#cg21Glove)" stroke="#0d215c" stroke-width="2.4">' +
                  '<ellipse cx="-4" cy="0" rx="16" ry="15" fill="url(#cg21GloveDk)"/>' +
                  '<rect x="-4" y="-12" width="22" height="7" rx="3.5"/><rect x="-3" y="-4" width="23" height="7" rx="3.5"/><rect x="-4" y="4" width="21" height="7" rx="3.5"/>' +
                '</g>' +
                '<g transform="translate(216,218) scale(-1,1)" fill="url(#cg21Glove)" stroke="#0d215c" stroke-width="2.4">' +
                  '<ellipse cx="-4" cy="0" rx="16" ry="15" fill="url(#cg21GloveDk)"/>' +
                  '<rect x="-4" y="-12" width="22" height="7" rx="3.5"/><rect x="-3" y="-4" width="23" height="7" rx="3.5"/><rect x="-4" y="4" width="21" height="7" rx="3.5"/>' +
                '</g>' +
              '</g>' +
            '</g>' +
          '</g>' +
        '</g>' +
      '</g>' +

      /* === 5) HANDFLAECHE + MANSCHETTE DER GESCHLOSSENEN 3D-FAUST === */
      '<g id="cg21GripBack" opacity="0">' +
        '<line id="cg21WristBridge" x1="-8" y1="-70" x2="-3" y2="-70" stroke="url(#cg21GloveDk)" stroke-width="9.2" stroke-linecap="round"/>' +
        '<circle id="cg21CuffRing" cx="-8" cy="-70" r="4.8" fill="url(#cg21Glove)" stroke="#0d215c" stroke-width="0.9"/>' +
        '<g id="cg21PalmPos">' +
          '<ellipse cx="0" cy="0.5" rx="6.6" ry="6.8" fill="url(#cg21GloveDk)" stroke="#0d215c" stroke-width="1"/>' +
        '</g>' +
      '</g>' +

      /* === 6) ALLE WERKZEUG-STIELE & GRIFFE === */
      '<g id="cg21ActiveTools">' +
        '<g id="cg21T_teppich" opacity="0">' +
          '<line id="cg21RugShaft" x1="-3" y1="-70" x2="52" y2="-8" stroke="#e2e8f0" stroke-width="4.4" stroke-linecap="round"/>' +
          '<line id="cg21RugGrip"  x1="-8" y1="-76" x2="4" y2="-62" stroke="#dc2626" stroke-width="6.4" stroke-linecap="round"/>' +
        '</g>' +
        '<g id="cg21T_gebaeude" opacity="0">' +
          '<line id="cg21BroomStick" x1="-12" y1="-86" x2="46" y2="-2" stroke="url(#cg21Wood)" stroke-width="4.8" stroke-linecap="round"/>' +
          '<g id="cg21BroomHead" transform="translate(46,-2)">' +
            '<rect x="-17" y="-4" width="34" height="9" rx="3.5" fill="url(#cg21Red)" stroke="#fde68a" stroke-width="1.2"/>' +
            '<path d="M-16,4 L16,4 L20,17 L-20,17 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>' +
            '<path d="M-13,5 L-15,16 M-7,5 L-8,16 M0,5 L0,16 M7,5 L8,16 M13,5 L15,16" stroke="#d97706" stroke-width="1.1" stroke-linecap="round"/>' +
          '</g>' +
        '</g>' +
        '<g id="cg21T_winter" opacity="0">' +
          '<line id="cg21CartBar"  x1="-3" y1="-70" x2="44" y2="-28" stroke="#94a3b8" stroke-width="4.2" stroke-linecap="round"/>' +
          '<line id="cg21CartGrip" x1="-7" y1="-74" x2="6" y2="-61" stroke="#dc2626" stroke-width="6.2" stroke-linecap="round"/>' +
        '</g>' +
        '<g id="cg21T_garten" opacity="0">' +
          '<g id="cg21CanGrp" transform="translate(-3,-70)">' +
            '<path d="M-3,1 Q2,-11 14,-8 Q18,-4 16,5" fill="none" stroke="#065f46" stroke-width="3.6" stroke-linecap="round"/>' +
            '<rect x="6" y="-6" width="26" height="22" rx="6" fill="url(#cg21Can)" stroke="#064e3b" stroke-width="1.5"/>' +
            '<ellipse cx="19" cy="-6" rx="8" ry="2.8" fill="#047857"/>' +
            '<path d="M30,8 L50,-3 L53,3 L32,14 Z" fill="url(#cg21Can)" stroke="#064e3b" stroke-width="1.2"/>' +
            '<ellipse cx="52" cy="0" rx="3.8" ry="6.2" transform="rotate(26 52 0)" fill="#a7f3d0" stroke="#047857" stroke-width="1.1"/>' +
          '</g>' +
          '<g id="cg21WaterArc" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round">' +
            '<line id="cg21WDrop1" x1="50" y1="-56" x2="60" y2="-42"/>' +
            '<line id="cg21WDrop2" x1="58" y1="-52" x2="69" y2="-38"/>' +
            '<line id="cg21WDrop3" x1="66" y1="-58" x2="77" y2="-44"/>' +
          '</g>' +
        '</g>' +
        '<g id="cg21T_polster" opacity="0">' +
          '<path id="cg21NozHose" d="M-24,2 Q-16,-36 -3,-70" fill="none" stroke="#334155" stroke-width="3.4" stroke-linecap="round"/>' +
          '<line id="cg21NozTube" x1="-6" y1="-72" x2="42" y2="-36" stroke="#cbd5e1" stroke-width="4.2" stroke-linecap="round"/>' +
          '<g id="cg21NozHead" transform="translate(42,-36)">' +
            '<path d="M-4,-6 L14,-1 L10,11 L-8,6 Z" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1.2"/>' +
          '</g>' +
        '</g>' +
        '<g id="cg21T_flicken" opacity="0">' +
          '<path id="cg21NeedleThread" d="M34,-34 Q14,-74 -6,-68" fill="none" stroke="#fde68a" stroke-width="2.2" stroke-dasharray="4 3"/>' +
          '<line id="cg21NeedleLine" x1="-8" y1="-72" x2="32" y2="-42" stroke="#f8fafc" stroke-width="3.2" stroke-linecap="round"/>' +
        '</g>' +
        '<g id="cg21T_zebra" opacity="0">' +
          '<line id="cg21ZebraStick" x1="-6" y1="-68" x2="60" y2="-66" stroke="#cbd5e1" stroke-width="3.8" stroke-linecap="round"/>' +
          '<ellipse id="cg21ZebraPad" cx="62" cy="-66" rx="13" ry="6.8" fill="#fde68a" stroke="#f59e0b" stroke-width="1.4"/>' +
        '</g>' +
        '<g id="cg21T_buero" opacity="0">' +
          '<g id="cg21ClothGrp" transform="translate(2,-68)">' +
            '<path d="M-6,-6 Q12,-14 26,-4 Q28,8 18,16 Q4,18 -8,8 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5"/>' +
            '<path d="M2,1 Q12,-2 19,6 M1,8 Q11,7 17,12" fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="1.3" stroke-linecap="round"/>' +
          '</g>' +
        '</g>' +
      '</g>' +

      /* === 7) 4 GESCHLOSSENE 3D-FINGER + DAUMEN === */
      '<g id="cg21GripFront" opacity="0">' +
        '<g id="cg21FingersPos" fill="url(#cg21Glove)" stroke="#0d215c" stroke-width="0.9">' +
          '<rect x="-5.4" y="-4.0" width="2.8" height="8.2" rx="1.4"/>' +
          '<rect x="-2.4" y="-4.3" width="2.9" height="8.6" rx="1.4"/>' +
          '<rect x="0.7"  y="-4.3" width="2.9" height="8.6" rx="1.4"/>' +
          '<rect x="3.8"  y="-3.8" width="2.7" height="7.8" rx="1.3"/>' +
          '<ellipse cx="0.2" cy="-4.6" rx="4.6" ry="2.2" transform="rotate(-8 0.2 -4.6)"/>' +
          '<ellipse cx="-0.4" cy="-1.6" rx="4.2" ry="1.0" fill="rgba(255,255,255,0.34)" stroke="none"/>' +
        '</g>' +
      '</g>' +
    '</svg>';

  var PAUSE_MS = 30000, WALK_IN_MS = 2400, TALK_MS = 8600, CAPTIP_MS = 460, MOONWALK_MS = 2400;
  var CHAR_BASE_Y = -132;
  var FLOOR_Y = 12.6;
  var CORNERS = [{ v: "bottom", side: "left" }, { v: "top", side: "right" }, { v: "bottom", side: "right" }, { v: "top", side: "left" }];
  var SCENE_ORDER = ["teppich", "flicken", "polster", "zebra", "garten", "gebaeude", "buero", "winter", "entruempelung"];

  var stage = document.createElement("div"); stage.id = "cgCl21Stage"; stage.setAttribute("aria-live", "polite");
  var actor = document.createElement("div"); actor.className = "cg-cl21-actor is-bottom is-edge-left";
  actor.innerHTML =
    '<div class="cg-cl21-bubble" id="cgCl21Bub">' +
      '<button type="button" class="cg-cl21-x" id="cgCl21Close" aria-label="Schlie\u00DFen">&times;</button>' +
      '<span class="cg-cl21-hello" id="cgCl21Hello"></span>' +
      '<span class="cg-cl21-stag" id="cgCl21Stag"></span>' +
      '<span class="cg-cl21-line" id="cgCl21Line" title="WhatsApp"></span>' +
      '<div class="cg-cl21-acts"><button type="button" class="cg-cl21-mbtn" id="cgCl21NextBtn"></button><button type="button" class="cg-cl21-mbtn" id="cgCl21MoonBtn"></button></div>' +
    '</div>' +
    '<div class="cg-cl21-rig-box" id="cgCl21RigBox">' +
      '<div class="cg-cl21-turn" id="cgCl21Turn">' + STAGE_SVG + '</div>' +
    '</div>';
  stage.appendChild(actor);

  var callChip = document.createElement("button"); callChip.type = "button"; callChip.id = "cgCl21CallChip";
  var q = function(s){ return actor.querySelector(s); };
  var rig = {
    turn: q("#cgCl21Turn"), charWrap: q("#cg21CharWrap"),
    ambShadow: q("#cg21AmbShadow"),
    footShL: q("#cg21FootShL"), footShR: q("#cg21FootShR"),
    stepImpL: q("#cg21StepImpL"), stepImpR: q("#cg21StepImpR"),
    moonSparks: q("#cg21MoonSparks"), moonGlow: q("#cg21MoonGlow"), ms1: q("#cg21Ms1"), ms2: q("#cg21Ms2"), ms3: q("#cg21Ms3"),
    body: q("#cg21Body"), upper: q("#cg21Upper"), torso: q("#cg21Torso"), head: q("#cg21Head"), tail: q("#cg21Tail"),
    lArm: q("#cg21LArm"), lFore: q("#cg21LFore"), lForeImg: q("#cg21LForeImg"),
    rArm: q("#cg21RArm"), rFore: q("#cg21RFore"), rForeImg: q("#cg21RForeImg"),
    lLeg: q("#cg21LLeg"), lShin: q("#cg21LShin"), rLeg: q("#cg21RLeg"), rShin: q("#cg21RShin"),
    podRim: q("#cg21PodRim"),
    hugBoxWrap: q("#cg21HugBoxWrap"), hugBox: q("#cg21HugBox"), boxFistsWrap: q("#cg21BoxFistsWrap"), boxFists: q("#cg21BoxFists"),
    gripBack: q("#cg21GripBack"), wristBridge: q("#cg21WristBridge"), cuffRing: q("#cg21CuffRing"), palmPos: q("#cg21PalmPos"),
    gripFront: q("#cg21GripFront"), fingersPos: q("#cg21FingersPos"),
    hello: q("#cgCl21Hello"), stag: q("#cgCl21Stag"), line: q("#cgCl21Line"),
    nextBtn: q("#cgCl21NextBtn"), moonBtn: q("#cgCl21MoonBtn"), close: q("#cgCl21Close"),
    /* Stage Props */
    pTeppich: q("#cg21P_teppich"), scrubHead: q("#cg21ScrubHead"), brushSpin: q("#cg21BrushSpin"), rb1: q("#cg21RugBub1"), rb2: q("#cg21RugBub2"), rb3: q("#cg21RugBub3"),
    pFlicken: q("#cg21P_flicken"), stitchGlow: q("#cg21StitchGlow"),
    pPolster: q("#cg21P_polster"), sofaMist: q("#cg21SofaMist"),
    pGarten:  q("#cg21P_garten"),  bushSway: q("#cg21BushSway"),
    pGebaeude:q("#cg21P_gebaeude"),stairSpark: q("#cg21StairSpark"),
    pZebra:   q("#cg21P_zebra"),   zSlats: q("#cg21ZSlats"), zSpark: q("#cg21ZSpark"),
    pBuero:   q("#cg21P_buero"),   deskSpark: q("#cg21DeskSpark"),
    pWinter:  q("#cg21P_winter"),  snowCart: q("#cg21SnowCart"), cartWheel: q("#cg21CartWheel"), sf1: q("#cg21SnowF1"), sf2: q("#cg21SnowF2"), sf3: q("#cg21SnowF3"),
    /* Active Tools */
    tTeppich: q("#cg21T_teppich"), rugShaft: q("#cg21RugShaft"), rugGrip: q("#cg21RugGrip"),
    tGebaeude:q("#cg21T_gebaeude"),broomStick: q("#cg21BroomStick"), broomHead: q("#cg21BroomHead"),
    tWinter:  q("#cg21T_winter"),  cartBar: q("#cg21CartBar"), cartGrip: q("#cg21CartGrip"),
    tGarten:  q("#cg21T_garten"),  canGrp: q("#cg21CanGrp"), wd1: q("#cg21WDrop1"), wd2: q("#cg21WDrop2"), wd3: q("#cg21WDrop3"),
    tPolster: q("#cg21T_polster"), nozHose: q("#cg21NozHose"), nozTube: q("#cg21NozTube"), nozHead: q("#cg21NozHead"),
    tFlicken: q("#cg21T_flicken"), needleThread: q("#cg21NeedleThread"), needleLine: q("#cg21NeedleLine"),
    tZebra:   q("#cg21T_zebra"),   zebraStick: q("#cg21ZebraStick"), zebraPad: q("#cg21ZebraPad"),
    tBuero:   q("#cg21T_buero"),   clothGrp: q("#cg21ClothGrp")
  };

  var cachedVw = window.innerWidth || 1024;
  window.addEventListener("resize", function(){ cachedVw = window.innerWidth || 1024; }, { passive: true });
  var cornerIdx = 0, sceneIdx = 0, activeScene = "teppich", animMode = "idle", modeStart = 0, facingDir = 1;
  var curX = -274, fromX = -274, targetX = 16, entryX = -274, nextTimer = 0, rafId = 0, lastTs = 0, walkPhase = 0, reactPulseUntil = 0;
  var curStageDx = 0, workStepPhase = 0, exitStartDx = 0;

  var wasGroundedL = true, wasGroundedR = true;
  var stepImpL = { ts: -9999, x: -30 }, stepImpR = { ts: -9999, x: -54 };

  function easeInOut(t){ return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2; }
  function easeOut(t){ return 1 - Math.pow(1 - t, 3); }
  function clamp01(t){ return t < 0 ? 0 : (t > 1 ? 1 : t); }

  function stopLoop(){ if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }
  function ensureLoop(){ if (!rafId) { lastTs = 0; rafId = requestAnimationFrame(tick); } }

  function rotAt(deg, px, py, tx, ty, skX){
    var s = "";
    if (tx || ty) s += "translate(" + (tx||0).toFixed(1) + "," + (ty||0).toFixed(1) + ") ";
    s += "rotate(" + (deg||0).toFixed(2) + " " + px + " " + py + ")";
    if (skX) s += " translate(" + px + "," + py + ") skewX(" + skX.toFixed(2) + ") translate(" + (-px) + "," + (-py) + ")";
    return s;
  }

  function armPngToStage(px, py, p, charDx){
    var r0 = (p.lElbR || 0) * Math.PI / 180, c0 = Math.cos(r0), s0 = Math.sin(r0);
    var dx0 = px - 75, dy0 = py - 178;
    var x1 = 75  + dx0 * c0 - dy0 * s0;
    var y1 = 178 + dx0 * s0 + dy0 * c0;
    var r1 = (p.lArmR || 0) * Math.PI / 180, c1 = Math.cos(r1), s1 = Math.sin(r1);
    var dx1 = x1 - 102, dy1 = y1 - 174;
    var x2 = 102 + dx1 * c1 - dy1 * s1 + (p.shLX || 0);
    var y2 = 174 + dx1 * s1 + dy1 * c1 + (p.shLY || 0);
    var r2 = (p.torsoR || 0) * Math.PI / 180, c2 = Math.cos(r2), s2 = Math.sin(r2);
    var dx2 = x2 - 154, dy2 = y2 - 250;
    var x3 = 154 + dx2 * c2 - dy2 * s2;
    var y3 = 250 + dx2 * s2 + dy2 * c2 + (p.breathY || 0) + (p.bodyY || 0);
    return { x: (14 + (charDx || 0)) - x3 * 0.37, y: CHAR_BASE_Y + y3 * 0.37 };
  }

  function footPngToStage(px, py, hipX, hipY, legR, kneeX, kneeY, kneeR, legY, bodyY, charDx){
    var rk = (kneeR || 0) * Math.PI / 180, ck = Math.cos(rk), sk = Math.sin(rk);
    var x1 = kneeX + (px - kneeX) * ck - (py - kneeY) * sk;
    var y1 = kneeY + (px - kneeX) * sk + (py - kneeY) * ck;
    var rl = (legR || 0) * Math.PI / 180, cl = Math.cos(rl), sl = Math.sin(rl);
    var x2 = hipX + (x1 - hipX) * cl - (y1 - hipY) * sl;
    var y2 = hipY + (x1 - hipX) * sl + (y1 - hipY) * cl + (legY || 0) + (bodyY || 0);
    return { x: (14 + (charDx || 0)) - x2 * 0.37, y: CHAR_BASE_Y + y2 * 0.37 };
  }

  /* Randlose Hell-Dunkel-Fussschatten & zarter, rahmenloser Auftritt-Anschein */
  function updateSoftFloorShadows(ts, p, charDx, canTriggerStep){
    var fL = footPngToStage(118, 390, 132, 260, p.lLegR, 120, 321, p.lKneeR, p.lLegY, p.bodyY, charDx);
    var fR = footPngToStage(184, 390, 174, 260, p.rLegR, 180, 321, p.rKneeR, p.rLegY, p.bodyY, charDx);

    var hL = Math.max(0, FLOOR_Y - fL.y);
    var hR = Math.max(0, FLOOR_Y - fR.y);
    var gL = clamp01(1 - hL / 4.8);
    var gR = clamp01(1 - hR / 4.8);

    /* Weicher Umgebungsschatten wandert sanft unter dem Schwerpunkt mit */
    var midX = (fL.x + fR.x) * 0.5;
    var avgG = (gL + gR) * 0.5;
    rig.ambShadow.setAttribute("cx", midX.toFixed(1));
    rig.ambShadow.setAttribute("rx", (28 + avgG * 7.5).toFixed(1));
    rig.ambShadow.setAttribute("opacity", (0.45 + avgG * 0.40).toFixed(2));

    /* Hell-Dunkel-Kontakt-Schatten pro Stiefel (ohne harte Kante, weicher Halbschatten) */
    rig.footShL.setAttribute("cx", fL.x.toFixed(1));
    rig.footShL.setAttribute("rx", (10.5 + gL * 6.5).toFixed(1));
    rig.footShL.setAttribute("ry", (2.6 + gL * 1.7).toFixed(1));
    rig.footShL.setAttribute("opacity", (0.14 + gL * 0.72).toFixed(2));

    rig.footShR.setAttribute("cx", fR.x.toFixed(1));
    rig.footShR.setAttribute("rx", (10.5 + gR * 6.5).toFixed(1));
    rig.footShR.setAttribute("ry", (2.6 + gR * 1.7).toFixed(1));
    rig.footShR.setAttribute("opacity", (0.14 + gR * 0.72).toFixed(2));

    rig.moonGlow.setAttribute("cx", midX.toFixed(1));

    var nowGL = (gL >= 0.78), nowGR = (gR >= 0.78);
    if (canTriggerStep) {
      if (nowGL && !wasGroundedL) { stepImpL.ts = ts; stepImpL.x = fL.x; }
      if (nowGR && !wasGroundedR) { stepImpR.ts = ts; stepImpR.x = fR.x; }
    }
    wasGroundedL = nowGL;
    wasGroundedR = nowGR;

    /* Sanfter, komplett randloser Auftritt-Anschein (weiches Ein- & Ausblenden ueber 420 ms) */
    var ageL = (ts - stepImpL.ts) / 420;
    if (ageL >= 0 && ageL < 1) {
      var eL = easeOut(ageL);
      var fadeL = Math.min(1, ageL * 3.8) * (1 - eL);
      rig.stepImpL.setAttribute("cx", stepImpL.x.toFixed(1));
      rig.stepImpL.setAttribute("rx", (11 + eL * 11).toFixed(1));
      rig.stepImpL.setAttribute("ry", (2.8 + eL * 2.6).toFixed(1));
      rig.stepImpL.setAttribute("opacity", (fadeL * 0.85).toFixed(2));
    } else {
      rig.stepImpL.setAttribute("opacity", "0");
    }

    var ageR = (ts - stepImpR.ts) / 420;
    if (ageR >= 0 && ageR < 1) {
      var eR = easeOut(ageR);
      var fadeR = Math.min(1, ageR * 3.8) * (1 - eR);
      rig.stepImpR.setAttribute("cx", stepImpR.x.toFixed(1));
      rig.stepImpR.setAttribute("rx", (11 + eR * 11).toFixed(1));
      rig.stepImpR.setAttribute("ry", (2.8 + eR * 2.6).toFixed(1));
      rig.stepImpR.setAttribute("opacity", (fadeR * 0.85).toFixed(2));
    } else {
      rig.stepImpR.setAttribute("opacity", "0");
    }
  }

  function setRigPose(ts, p, charDx, canTriggerStep){
    var fL0 = footPngToStage(118, 390, 132, 260, p.lLegR, 120, 321, p.lKneeR, p.lLegY, p.bodyY, charDx);
    var fR0 = footPngToStage(184, 390, 174, 260, p.rLegR, 180, 321, p.rKneeR, p.rLegY, p.bodyY, charDx);
    var lowestFootY = Math.max(fL0.y, fR0.y);
    if (!p.allowAir && lowestFootY < FLOOR_Y) {
      p.bodyY = (p.bodyY || 0) + (FLOOR_Y - lowestFootY) / 0.37;
    }

    rig.charWrap.setAttribute("transform", "translate(" + (14 + (charDx || 0)).toFixed(1) + ", " + CHAR_BASE_Y + ") scale(-0.37, 0.37)");
    rig.body.setAttribute("transform",  "translate(0," + (p.bodyY||0).toFixed(1) + ")");
    rig.upper.setAttribute("transform", rotAt(p.torsoR||0, 154, 250, 0, p.breathY||0, 0));

    var csx = (1 + (p.chestExp||0)).toFixed(3), csy = (1 - (p.chestExp||0) * 0.55).toFixed(3);
    rig.torso.setAttribute("transform", "translate(154,208) scale(" + csx + "," + csy + ") translate(-154,-208)");

    rig.head.setAttribute("transform",  rotAt(p.headR||0, 154, 152, p.headX||0, p.headY||0, 0));
    rig.tail.setAttribute("transform",  rotAt(p.tailR||0, 206, 286, 0, 0, 0));

    rig.lArm.setAttribute("transform",  rotAt(p.lArmR||0, 102, 174, p.shLX||0, p.shLY||0, 0));
    rig.lFore.setAttribute("transform", rotAt(p.lElbR||0, 75,  178, 0, 0, 0));
    rig.rArm.setAttribute("transform",  rotAt(p.rArmR||0, 204, 178, p.shRX||0, p.shRY||0, 0));
    rig.rFore.setAttribute("transform", rotAt(p.rElbR||0, 232, 178, 0, 0, 0));

    rig.lLeg.setAttribute("transform",  rotAt(p.lLegR||0,  132, 260, 0, p.lLegY||0, p.lLegSk||0));
    rig.lShin.setAttribute("transform", rotAt(p.lKneeR||0, 120, 321, 0, 0, 0));
    rig.rLeg.setAttribute("transform",  rotAt(p.rLegR||0,  174, 260, 0, p.rLegY||0, p.rLegSk||0));
    rig.rShin.setAttribute("transform", rotAt(p.rKneeR||0, 180, 321, 0, 0, 0));

    var byB = (p.boxY || 0).toFixed(1), brB = (p.boxR || 0).toFixed(2);
    var bTf = "translate(0," + byB + ") rotate(" + brB + " 150 220)";
    rig.hugBoxWrap.setAttribute("transform", bTf);
    rig.boxFistsWrap.setAttribute("transform", bTf);

    updateSoftFloorShadows(ts, p, charDx || 0, canTriggerStep);
  }

  function setLine(el, x1, y1, x2, y2){
    el.setAttribute("x1", x1.toFixed(1)); el.setAttribute("y1", y1.toFixed(1));
    el.setAttribute("x2", x2.toFixed(1)); el.setAttribute("y2", y2.toFixed(1));
  }

  function setClosedFist(wrist, fist, gripAngDeg, show){
    rig.gripBack.setAttribute("opacity",  show ? "1" : "0");
    rig.gripFront.setAttribute("opacity", show ? "1" : "0");
    if (!show) return;
    setLine(rig.wristBridge, wrist.x, wrist.y, fist.x, fist.y);
    rig.cuffRing.setAttribute("cx", wrist.x.toFixed(1));
    rig.cuffRing.setAttribute("cy", wrist.y.toFixed(1));
    var tf = "translate(" + fist.x.toFixed(1) + "," + fist.y.toFixed(1) + ") rotate(" + gripAngDeg.toFixed(1) + ")";
    rig.palmPos.setAttribute("transform", tf);
    rig.fingersPos.setAttribute("transform", tf);
  }

  function setSceneVis(sc, show){
    var op = function(el, on){ if (el) el.setAttribute("opacity", on ? "1" : "0"); };
    var useSingleFist = show && sc !== "entruempelung";
    var useBoxFists   = show && sc === "entruempelung";

    rig.lForeImg.setAttribute("clip-path", (useSingleFist || useBoxFists) ? "url(#cg21CLForeWrist)" : "url(#cg21CLForeFull)");
    rig.rForeImg.setAttribute("clip-path", useBoxFists ? "url(#cg21CRForeWrist)" : "url(#cg21CRForeFull)");

    op(rig.pTeppich,  show && sc === "teppich");   op(rig.tTeppich,  show && sc === "teppich");
    op(rig.pFlicken,  show && sc === "flicken");   op(rig.tFlicken,  show && sc === "flicken");
    op(rig.pPolster,  show && sc === "polster");   op(rig.tPolster,  show && sc === "polster");
    op(rig.pZebra,    show && sc === "zebra");     op(rig.tZebra,    show && sc === "zebra");
    op(rig.pGarten,   show && sc === "garten");    op(rig.tGarten,   show && sc === "garten");
    op(rig.pGebaeude, show && sc === "gebaeude");  op(rig.tGebaeude, show && sc === "gebaeude");
    op(rig.pBuero,    show && sc === "buero");     op(rig.tBuero,    show && sc === "buero");
    op(rig.pWinter,   show && sc === "winter");    op(rig.tWinter,   show && sc === "winter");
    op(rig.hugBox,    useBoxFists);                op(rig.boxFists,  useBoxFists);
    if (!useSingleFist) {
      op(rig.gripBack, false);
      op(rig.gripFront, false);
    }
  }

  function updateToolsAndGrip(tp, pose, charDx){
    if (activeScene === "entruempelung") return;
    var w1 = Math.sin(tp * 3.0), w2 = Math.cos(tp * 2.4);
    var wrist = armPngToStage(60, 168, pose, charDx);
    var fist  = armPngToStage(47, 166, pose, charDx);
    var gripAng = 0;

    if (activeScene === "teppich") {
      var bx = 48 + charDx * 1.12 + w1 * 9, by = 2;
      rig.scrubHead.setAttribute("transform", "translate(" + bx.toFixed(1) + "," + by.toFixed(1) + ")");
      rig.brushSpin.setAttribute("transform", "rotate(" + ((tp * 260) % 360).toFixed(0) + ")");
      rig.rb1.setAttribute("transform", "translate(0," + (-((tp * 22) % 24)).toFixed(1) + ")");
      rig.rb2.setAttribute("transform", "translate(0," + (-(((tp * 26) + 8) % 28)).toFixed(1) + ")");
      rig.rb3.setAttribute("transform", "translate(0," + (-(((tp * 20) + 14) % 22)).toFixed(1) + ")");
      var dx = bx - fist.x, dy = (by - 10) - fist.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
      var ux = dx / len, uy = dy / len;
      setLine(rig.rugShaft, fist.x - ux * 8, fist.y - uy * 8, bx, by - 10);
      setLine(rig.rugGrip,  fist.x - ux * 9, fist.y - uy * 9, fist.x + ux * 9, fist.y + uy * 9);
      gripAng = Math.atan2(uy, ux) * 180 / Math.PI;
    } else if (activeScene === "gebaeude") {
      var gx = 42 + charDx * 0.9 + w1 * 15, gy = -2 - Math.max(0, w1) * 14;
      var dxB = gx - fist.x, dyB = gy - fist.y, lenB = Math.sqrt(dxB * dxB + dyB * dyB) || 1;
      var uxB = dxB / lenB, uyB = dyB / lenB;
      setLine(rig.broomStick, fist.x - uxB * 18, fist.y - uyB * 18, gx, gy);
      var bAng = Math.atan2(uyB, uxB) * 180 / Math.PI;
      rig.broomHead.setAttribute("transform", "translate(" + gx.toFixed(1) + "," + gy.toFixed(1) + ") rotate(" + (bAng - 82).toFixed(1) + ")");
      rig.stairSpark.setAttribute("opacity", (0.3 + 0.7 * Math.abs(w1)).toFixed(2));
      gripAng = bAng;
    } else if (activeScene === "winter") {
      var cx = charDx;
      rig.snowCart.setAttribute("transform", "translate(" + cx.toFixed(1) + ",0)");
      rig.cartWheel.setAttribute("transform", "translate(100,-2) rotate(" + (cx * 6.5).toFixed(1) + ")");
      var tx = 40 + cx, ty = -28;
      var dxW = tx - fist.x, dyW = ty - fist.y, lenW = Math.sqrt(dxW * dxW + dyW * dyW) || 1;
      var uxW = dxW / lenW, uyW = dyW / lenW;
      setLine(rig.cartBar,  fist.x - uxW * 5, fist.y - uyW * 5, tx, ty);
      setLine(rig.cartGrip, fist.x - uxW * 6, fist.y - uyW * 6, fist.x + uxW * 9, fist.y + uyW * 9);
      var s1 = (tp * 34) % 30, s2 = ((tp * 40) + 10) % 32, s3 = ((tp * 30) + 18) % 28;
      rig.sf1.setAttribute("transform", "translate(" + (s1 * 0.5).toFixed(1) + "," + (-s1 * 0.6).toFixed(1) + ")");
      rig.sf2.setAttribute("transform", "translate(" + (s2 * 0.6).toFixed(1) + "," + (-s2 * 0.5).toFixed(1) + ")");
      rig.sf3.setAttribute("transform", "translate(" + (s3 * 0.4).toFixed(1) + "," + (-s3 * 0.6).toFixed(1) + ")");
      gripAng = Math.atan2(uyW, uxW) * 180 / Math.PI;
    } else if (activeScene === "garten") {
      var tilt = 14 + Math.sin(tp * 2.2) * 12;
      rig.canGrp.setAttribute("transform", "translate(" + fist.x.toFixed(1) + "," + fist.y.toFixed(1) + ") rotate(" + tilt.toFixed(1) + ")");
      var trRad = tilt * Math.PI / 180;
      var spX = fist.x + 53 * Math.cos(trRad), spY = fist.y + 53 * Math.sin(trRad);
      var d1 = (tp * 42) % 34, d2 = ((tp * 42) + 11) % 34, d3 = ((tp * 42) + 22) % 34;
      setLine(rig.wd1, spX + d1 * 0.35, spY + d1, spX + d1 * 0.35 + 4, spY + d1 + 10);
      setLine(rig.wd2, spX + 5 + d2 * 0.4, spY + 3 + d2, spX + 9 + d2 * 0.4, spY + 13 + d2);
      setLine(rig.wd3, spX + 9 + d3 * 0.35, spY - 2 + d3, spX + 13 + d3 * 0.35, spY + 8 + d3);
      rig.bushSway.setAttribute("transform", "translate(86,10) rotate(" + (w1 * 3.4).toFixed(1) + ")");
      gripAng = tilt + 78;
    } else if (activeScene === "polster") {
      var nx = 46 + charDx * 0.8 + w1 * 12, ny = -36 + w2 * 5;
      var dxP = nx - fist.x, dyP = ny - fist.y, lenP = Math.sqrt(dxP * dxP + dyP * dyP) || 1;
      var uxP = dxP / lenP, uyP = dyP / lenP;
      setLine(rig.nozTube, fist.x - uxP * 6, fist.y - uyP * 6, nx, ny);
      var pAng = Math.atan2(uyP, uxP) * 180 / Math.PI;
      rig.nozHead.setAttribute("transform", "translate(" + nx.toFixed(1) + "," + ny.toFixed(1) + ") rotate(" + pAng.toFixed(1) + ")");
      rig.nozHose.setAttribute("d", "M" + (-26 + charDx * 0.4).toFixed(1) + ",4 Q" + (-16 + charDx * 0.6).toFixed(1) + ",-34 " + (fist.x - uxP * 6).toFixed(1) + "," + (fist.y - uyP * 6).toFixed(1));
      rig.sofaMist.setAttribute("transform", "translate(" + (w1 * 8).toFixed(1) + "," + (-Math.abs(w2) * 7).toFixed(1) + ")");
      rig.sofaMist.setAttribute("opacity", (0.35 + 0.65 * Math.abs(w1)).toFixed(2));
      gripAng = pAng;
    } else if (activeScene === "flicken") {
      var txF = 34 + Math.sin(tp * 4.2) * 5, tyF = -36 + Math.cos(tp * 4.2) * 8;
      var dxF = txF - fist.x, dyF = tyF - fist.y, lenF = Math.sqrt(dxF * dxF + dyF * dyF) || 1;
      var uxF = dxF / lenF, uyF = dyF / lenF;
      setLine(rig.needleLine, fist.x - uxF * 7, fist.y - uyF * 7, txF, tyF);
      rig.needleThread.setAttribute("d", "M34,-30 Q" + ((fist.x + 16).toFixed(1)) + "," + ((fist.y - 24).toFixed(1)) + " " + (fist.x - uxF * 7).toFixed(1) + "," + (fist.y - uyF * 7).toFixed(1));
      rig.stitchGlow.setAttribute("opacity", (0.45 + 0.55 * Math.abs(Math.sin(tp * 4.2))).toFixed(2));
      gripAng = Math.atan2(uyF, uxF) * 180 / Math.PI;
    } else if (activeScene === "zebra") {
      var zx = 64 + w2 * 8, zy = -66 + w1 * 18;
      var dxZ = zx - fist.x, dyZ = zy - fist.y, lenZ = Math.sqrt(dxZ * dxZ + dyZ * dyZ) || 1;
      var uxZ = dxZ / lenZ, uyZ = dyZ / lenZ;
      setLine(rig.zebraStick, fist.x - uxZ * 6, fist.y - uyZ * 6, zx, zy);
      var zAng = Math.atan2(uyZ, uxZ) * 180 / Math.PI;
      rig.zebraPad.setAttribute("cx", zx.toFixed(1)); rig.zebraPad.setAttribute("cy", zy.toFixed(1));
      rig.zebraPad.setAttribute("transform", "rotate(" + zAng.toFixed(1) + " " + zx.toFixed(1) + " " + zy.toFixed(1) + ")");
      rig.zSlats.setAttribute("transform", "translate(0," + (Math.sin(tp * 2.1) * 4.5).toFixed(1) + ")");
      rig.zSpark.setAttribute("opacity", (0.3 + 0.7 * Math.abs(w2)).toFixed(2));
      gripAng = zAng;
    } else if (activeScene === "buero") {
      var cAng = Math.sin(tp * 4.2) * 18;
      rig.clothGrp.setAttribute("transform", "translate(" + (fist.x + 4).toFixed(1) + "," + (fist.y + 1).toFixed(1) + ") rotate(" + cAng.toFixed(1) + ")");
      rig.deskSpark.setAttribute("opacity", (0.3 + 0.7 * Math.abs(w1)).toFixed(2));
      gripAng = cAng;
    }

    setClosedFist(wrist, fist, gripAng, true);
  }

  function updateBubble(){
    var tr = UI_I18N[curLang] || UI_I18N.de;
    rig.hello.textContent   = tr.cleanyHello;
    rig.stag.textContent    = (tr.sceneTag && tr.sceneTag[activeScene]) || "";
    rig.line.textContent    = (tr.scenes && tr.scenes[activeScene]) || tr.scenes.teppich;
    rig.nextBtn.textContent = tr.btnNext;
    rig.moonBtn.textContent = tr.btnMoon;
    callChip.textContent    = tr.btnCall;
  }

  function applyLanguage(lg){
    if (!UI_I18N[lg]) lg = "de"; curLang = lg;
    try { localStorage.setItem(LANG_KEY, lg); } catch (_) {}
    document.documentElement.setAttribute("lang", lg);
    var tr = UI_I18N[lg];
    document.querySelectorAll(".cg-lbtn").forEach(function(b){ b.classList.toggle("is-on", b.getAttribute("data-cglang") === lg); });
    document.querySelectorAll("[data-cg-i18n]").forEach(function(el){
      var k = el.getAttribute("data-cg-i18n");
      if (k === "desc") el.innerHTML = tr.descHtml; else if (tr[k]) el.textContent = tr[k];
    });
    document.querySelectorAll("[data-sp-svc]").forEach(function(el){ var k = el.getAttribute("data-sp-svc"); if (tr.spSvcs && tr.spSvcs[k]) el.textContent = tr.spSvcs[k]; });
    document.querySelectorAll("#cgAufbauSvcPills button[data-svc]").forEach(function(btn){ var k = btn.getAttribute("data-svc"); if (tr.pills[k]) btn.textContent = tr.pills[k]; });
    if (typeof window.__cgSyncAudioUi === "function") window.__cgSyncAudioUi();
    updateBubble();
  }

  function highlightPill(sc){
    document.querySelectorAll("#cgAufbauSvcPills button[data-svc]").forEach(function(b){ b.classList.toggle("is-active", b.getAttribute("data-svc") === sc); });
  }
  function triggerReact(){ reactPulseUntil = performance.now() + 520; }

  function finishAndSchedule(){
    animMode = "idle";
    stopLoop();
    curStageDx = 0; workStepPhase = 0;
    setSceneVis(activeScene, false);
    rig.moonSparks.setAttribute("opacity", "0");
    rig.stepImpL.setAttribute("opacity", "0");
    rig.stepImpR.setAttribute("opacity", "0");
    actor.classList.remove("is-live", "is-say");
    callChip.classList.add("is-show");
    if (nextTimer) clearTimeout(nextTimer);
    nextTimer = setTimeout(function(){ startCorner(""); }, PAUSE_MS);
  }

  function beginMoonwalk(nowTs){
    setSceneVis(activeScene, false);
    actor.classList.remove("is-say");
    rig.moonSparks.setAttribute("opacity", "1");
    exitStartDx = curStageDx;
    animMode = "capTip"; modeStart = nowTs; fromX = curX;
    ensureLoop();
  }

  function startCorner(forcedScene){
    if (!splashDone && !forcedScene) { nextTimer = setTimeout(function(){ startCorner(""); }, 800); return; }
    if (document.hidden && !forcedScene) { nextTimer = setTimeout(function(){ startCorner(""); }, 5000); return; }
    if (nextTimer) { clearTimeout(nextTimer); nextTimer = 0; }
    callChip.classList.remove("is-show");

    var vw = cachedVw, actW = (vw <= 640) ? 146 : 258, c = CORNERS[cornerIdx % CORNERS.length]; cornerIdx++;
    activeScene = forcedScene || SCENE_ORDER[sceneIdx % SCENE_ORDER.length];
    if (!forcedScene) sceneIdx++;
    highlightPill(activeScene); updateBubble();
    setSceneVis(activeScene, activeScene === "entruempelung");
    rig.moonSparks.setAttribute("opacity", "0");
    wasGroundedL = true; wasGroundedR = true;
    stepImpL.ts = -9999; stepImpR.ts = -9999;

    var fromLeft = (c.side === "left");
    facingDir = fromLeft ? 1 : -1;
    entryX  = fromLeft ? (-actW - 32) : (vw + 32);
    targetX = fromLeft ? (vw <= 640 ? 2 : 18) : (vw - actW - (vw <= 640 ? 2 : 18));
    fromX = entryX; curX = entryX;
    curStageDx = 0; workStepPhase = 0;

    actor.classList.toggle("is-top", c.v === "top"); actor.classList.toggle("is-bottom", c.v === "bottom");
    actor.classList.toggle("is-edge-left", fromLeft); actor.classList.toggle("is-edge-right", !fromLeft);
    actor.classList.remove("is-say"); actor.classList.add("is-live");
    animMode = "walk"; modeStart = performance.now(); walkPhase = 0;
    ensureLoop();
  }

  function summonScene(sc){
    highlightPill(sc);
    if (animMode === "talk") {
      activeScene = sc; updateBubble(); setSceneVis(activeScene, true);
      modeStart = performance.now(); workStepPhase = 0; triggerReact();
      ensureLoop();
      return;
    }
    startCorner(sc);
  }

  function workWalkTarget(sc, tp){
    if (sc === "entruempelung") return 56 * (0.5 - 0.5 * Math.cos(tp * 1.40));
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

  function tick(ts){
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (animMode === "idle") { rafId = 0; return; }

    var elapsed = ts - modeStart;
    var reactAmt = (ts < reactPulseUntil) ? Math.sin(((reactPulseUntil - ts) / 520) * Math.PI) : 0;

    if (animMode === "walk") {
      var p = clamp01(elapsed / WALK_IN_MS);
      curX = fromX + (targetX - fromX) * easeOut(p);
      curStageDx = 0;
      walkPhase += dt * 8.0;
      var s = Math.sin(walkPhase), c = Math.cos(walkPhase);
      var lLiftW = Math.max(0, c), rLiftW = Math.max(0, -c);
      var hug = (activeScene === "entruempelung");
      setRigPose(ts, {
        bodyY:    (1 - Math.abs(c)) * 2.2,
        breathY:  Math.sin(walkPhase * 2 - 0.5) * 1.8,
        chestExp: 0.018 * Math.sin(walkPhase * 2),
        torsoR:   -2.6 + s * 2.6,
        headR:    2.0 + Math.sin(walkPhase * 2 - 0.7) * 2.6,
        headY:    (1 - Math.abs(c)) * 1.8,
        tailR:    Math.sin(walkPhase * 2.0 - 0.6) * 18,
        shLX:     -s * 2.4, shLY: Math.max(0, -s) * -2.2,
        shRX:      s * 2.4, shRY: Math.max(0,  s) * -2.2,
        lLegR:    s * 16.0, lLegY: -lLiftW * 9.0, lLegSk: lLiftW * 3.0,  lKneeR: -lLiftW * 24 - 1,
        rLegR:   -s * 16.0, rLegY: -rLiftW * 9.0, rLegSk: -rLiftW * 3.0, rKneeR: -rLiftW * 24 - 1,
        lArmR:    hug ? (-44 + s * 3.0) : (-s * 17), lElbR: hug ? (12 + c * 3)  : (10 + Math.max(0, -s) * 16),
        rArmR:    hug ? (30 - s * 3.0)  : ( s * 16), rElbR: hug ? (-12 - c * 3) : (-10 - Math.max(0,  s) * 16),
        boxY:     hug ? ((1 - Math.abs(c)) * 3.0) : 0, boxR: hug ? (s * 2.2) : 0
      }, 0, true);
      if (p >= 1) { animMode = "talk"; modeStart = ts; workStepPhase = 0; setSceneVis(activeScene, true); actor.classList.add("is-say"); }
    } else if (animMode === "talk") {
      var tp = elapsed / 1000, w1 = Math.sin(tp * 3.0), w2 = Math.cos(tp * 2.4), w3 = Math.sin(tp * 1.8);
      var w1Lag = Math.sin(tp * 3.0 - 0.55);

      var targetDx = workWalkTarget(activeScene, tp);
      var prevDx = curStageDx;
      curStageDx += (targetDx - curStageDx) * Math.min(1, dt * 6.5);
      var dDx = curStageDx - prevDx;
      var vel = dt > 0.0001 ? (dDx / dt) : 0;

      workStepPhase += dDx * 0.34;
      var stepAmp = Math.min(1, Math.abs(vel) / 10);
      var stS = Math.sin(workStepPhase) * stepAmp;
      var stC = Math.cos(workStepPhase) * stepAmp;
      var lLift = Math.max(0,  stC), rLift = Math.max(0, -stC);
      var dirLean = Math.max(-1, Math.min(1, vel / 18));

      var pose = {
        allowAir: reactAmt > 0.05,
        bodyY:    (1 - (lLift + rLift)) * 1.8 * stepAmp - reactAmt * 9,
        breathY:  Math.sin(tp * 2.8 - 0.4) * 1.8,
        chestExp: 0.022 * Math.sin(tp * 2.8) + reactAmt * 0.02,
        torsoR:   w2 * 2.2 - dirLean * 3.0,
        headR:    Math.sin(tp * 2.6 - 0.5) * 6.0 - dirLean * 2.4 - reactAmt * 5.5,
        headX:   -w2 * 1.6,
        headY:    Math.sin(tp * 5.2) * 1.8 - reactAmt * 2.8,
        tailR:    Math.sin(tp * 4.2 - 0.5) * 18 + stS * 8,
        shLX:    -w1 * 2.6, shLY: -Math.abs(w1) * 2.4 - reactAmt * 4.0,
        shRX:     w2 * 2.4, shRY: -Math.abs(w2) * 2.2 - reactAmt * 4.0,
        lLegR:    stS * 15.5, lLegY: -lLift * 9.5, lLegSk: lLift * 3.2,  lKneeR: -lLift * 24 - Math.abs(w1) * 3,
        rLegR:   -stS * 15.5, rLegY: -rLift * 9.5, rLegSk: -rLift * 3.2, rKneeR: -rLift * 24 - Math.abs(w1) * 3,
        lArmR:   -14 + w1 * 12, lElbR: 8 + w1Lag * 14,
        rArmR:    8 - w2 * 10,  rElbR: -10 - w2 * 14,
        boxY:     0, boxR: 0
      };

      if (activeScene === "teppich") {
        pose.torsoR = -5.8 + w1 * 3.6 - dirLean * 2.5;
        pose.shLX = -3.2 - w1 * 3.5; pose.shLY = -2.0 + w1 * 2.5;
        pose.lArmR = -20 + w1 * 14;  pose.lElbR = 6 - w1Lag * 16;
        pose.rArmR = 10 - w1 * 9;    pose.rElbR = -12 + w1 * 12;
        pose.headR = -3.5 + w1Lag * 4.8;
      } else if (activeScene === "flicken") {
        var stc = Math.sin(tp * 4.4), stcC = Math.cos(tp * 4.4);
        pose.torsoR = -4.5 + stcC * 1.8;
        pose.headR  = -8.0 + stcC * 3.8; pose.headY = 2.2 + Math.abs(stc) * 1.4;
        pose.shLX   = -2.5 - stc * 2.2;  pose.shLY  = -2.5 + stcC * 2.0;
        pose.lArmR  = -24 + stc * 11;    pose.lElbR = 14 + stcC * 16;
        pose.rArmR  = 16 + w3 * 5;       pose.rElbR = -16 - w3 * 8;
      } else if (activeScene === "polster") {
        pose.torsoR = -4.8 + w3 * 2.8 - dirLean * 2.2;
        pose.shLX   = -2.8 - w1 * 3.2;   pose.shLY  = -2.2 + w2 * 2.5;
        pose.lArmR  = -22 + w1 * 14;     pose.lElbR = 8 + w2 * 16;
        pose.rArmR  = 10 - w2 * 9;       pose.rElbR = -14 + w1 * 12;
        pose.headR  = -3.0 + w1 * 4.5;
      } else if (activeScene === "zebra") {
        var zw = Math.sin(tp * 2.8), zwC = Math.cos(tp * 2.8);
        pose.torsoR = -1.5 + zw * 2.6;
        pose.headR  = 6.0 + zw * 5.0;    pose.headY = -2.2 - zw * 1.8;
        pose.shLY   = -4.5 - zw * 3.5;   pose.shLX  = -2.0;
        pose.lArmR  = -4 + zw * 16;      pose.lElbR = 10 + zwC * 18;
        pose.rArmR  = 8 + w3 * 7;        pose.rElbR = -12 - w3 * 10;
      } else if (activeScene === "garten") {
        var gw = Math.sin(tp * 2.2), gwC = Math.cos(tp * 2.2);
        pose.torsoR = -5.5 - gw * 2.4;
        pose.headR  = -5.5 - gw * 3.6;
        pose.shLX   = -2.6;              pose.shLY  = -3.0 - gw * 2.6;
        pose.lArmR  = -20 + gw * 10;     pose.lElbR = 12 - gw * 16;
        pose.rArmR  = 10 + gwC * 7;      pose.rElbR = -14 + gw * 10;
      } else if (activeScene === "gebaeude") {
        pose.torsoR = -6.2 + w1 * 4.2 - dirLean * 2.4;
        pose.shLX   = -3.4 - w1 * 4.0;   pose.shLY  = -2.0 + Math.abs(w1) * 2.2;
        pose.lArmR  = -18 + w1 * 16;     pose.lElbR = 8 - w1Lag * 18;
        pose.rArmR  = 11 - w1 * 10;      pose.rElbR = -14 + w1 * 14;
        pose.headR  = -4.0 + w1Lag * 5.2;
      } else if (activeScene === "buero") {
        var bw = Math.sin(tp * 4.2), bwC = Math.cos(tp * 4.2);
        pose.torsoR = -4.2 + bwC * 2.4;
        pose.headR  = -3.0 + bw * 4.5;
        pose.shLX   = -3.0 - bw * 3.0;   pose.shLY  = -2.4 + bwC * 2.6;
        pose.lArmR  = -24 + bw * 13;     pose.lElbR = 12 + bwC * 18;
        pose.rArmR  = 12 + w2 * 7;       pose.rElbR = -15 - w2 * 11;
      } else if (activeScene === "winter") {
        pose.torsoR   = -7.8 - dirLean * 4.8;
        pose.chestExp = 0.03 * Math.abs(dirLean) + 0.015 * Math.sin(tp * 3.4);
        pose.headR    = -4.5 - dirLean * 3.6;
        pose.shLX     = -4.2 - dirLean * 3.8; pose.shLY = -2.5;
        pose.lArmR    = -24 - dirLean * 12;   pose.lElbR = -6 + dirLean * 16;
        pose.rArmR    = 14 + stS * 10;        pose.rElbR = -14 - stS * 14;
        pose.lKneeR  -= 5; pose.rKneeR -= 5;
      } else if (activeScene === "entruempelung") {
        pose.bodyY    = (1 - (lLift + rLift)) * 2.6 * stepAmp - reactAmt * 8;
        pose.chestExp = 0.026 * Math.sin(tp * 3.2) + 0.012;
        pose.torsoR   = 3.8 + stS * 3.0 - dirLean * 2.4;
        pose.headR    = -2.5 + stS * 4.6 - dirLean * 2.5;
        pose.headY    = (1 - (lLift + rLift)) * 2.0 * stepAmp;
        pose.shLY     = -3.2 - (lLift + rLift) * 1.8; pose.shRY = -3.2 - (lLift + rLift) * 1.8;
        pose.lArmR    = -44 + stS * 3.6; pose.lElbR = 14 + stC * 4.0;
        pose.rArmR    =  30 - stS * 3.6; pose.rElbR = -14 - stC * 4.0;
        pose.lKneeR   = -lLift * 26 - 5;
        pose.rKneeR   = -rLift * 26 - 5;
        pose.boxY     = (1 - (lLift + rLift)) * 3.5 * stepAmp;
        pose.boxR     = stS * 2.6;
      }

      setRigPose(ts, pose, curStageDx, stepAmp > 0.25);
      updateToolsAndGrip(tp, pose, curStageDx);
      if (elapsed >= TALK_MS) beginMoonwalk(ts);
    } else if (animMode === "capTip") {
      var cp = clamp01(elapsed / CAPTIP_MS), ce = easeInOut(cp);
      curStageDx = exitStartDx * (1 - ce * 0.35);
      setRigPose(ts, {
        bodyY: 0, breathY: -ce * 1.5, chestExp: ce * 0.02,
        torsoR: -ce * 5.2, headR: -ce * 8.5, tailR: -12 * ce,
        shRY: -ce * 4.5,
        lLegR: -10 * ce, lLegSk: 6 * ce, lKneeR: -ce * 18,
        rLegR: 8 * ce,   rKneeR: -ce * 6,
        lArmR: 12 * ce,  lElbR: -ce * 14,
        rArmR: -22 * ce, rElbR: -ce * 22
      }, curStageDx, false);
      if (cp >= 1) { animMode = "moonwalk"; modeStart = ts; fromX = curX; exitStartDx = curStageDx; walkPhase = 0; }
    } else if (animMode === "moonwalk") {
      var mp = clamp01(elapsed / MOONWALK_MS);
      curX = fromX + (entryX - fromX) * easeInOut(mp);
      curStageDx = exitStartDx * (1 - easeInOut(mp));
      walkPhase += dt * 7.6;
      var cyc = walkPhase % (Math.PI * 2);
      var lPop = cyc < Math.PI ? Math.sin(cyc) : 0;
      var rPop = cyc >= Math.PI ? Math.sin(cyc - Math.PI) : 0;
      var sl = Math.cos(walkPhase);
      setRigPose(ts, {
        bodyY:  0.8 * Math.sin(walkPhase * 2), breathY: Math.sin(walkPhase * 2) * 1.4, chestExp: 0.015,
        torsoR: -5.0 + sl * 2.4, headR: -7.5 - sl * 2.8, tailR: -14 + sl * 15,
        shLY:   sl * 2.5, shRY: -4.0 - sl * 2.5,
        lLegR:  (-12 * lPop) + (14 * (1 - lPop) * Math.max(0, -sl)), lLegY: -7.5 * lPop, lLegSk: 8.5 * lPop - 3.0 * (1 - lPop), lKneeR: -26 * lPop - 1,
        rLegR:  (-12 * rPop) + (14 * (1 - rPop) * Math.max(0,  sl)), rLegY: -7.5 * rPop, rLegSk: 8.5 * rPop - 3.0 * (1 - rPop), rKneeR: -26 * rPop - 1,
        lArmR:  14 + sl * 12, lElbR: -8 + sl * 16,
        rArmR: -20 - sl * 10, rElbR: -20 - sl * 12
      }, curStageDx, true);
      var spShift = (walkPhase * 8) % 24;
      rig.ms1.setAttribute("transform", "translate(" + spShift.toFixed(1) + ",0)");
      rig.ms2.setAttribute("transform", "translate(" + ((spShift + 8) % 24).toFixed(1) + ",0)");
      rig.ms3.setAttribute("transform", "translate(" + ((spShift + 16) % 24).toFixed(1) + ",0)");
      if (mp >= 1) { finishAndSchedule(); return; }
    }

    rig.podRim.setAttribute("stroke", reactAmt > 0.1 || animMode === "moonwalk" ? "#fef08a" : "#e8c474");
    actor.style.transform = "translate3d(" + curX.toFixed(1) + "px,0,0)";
    rig.turn.style.transform = "scaleX(" + facingDir + ")";
    rafId = requestAnimationFrame(tick);
  }

  rig.close.addEventListener("click", function(e){ e.stopPropagation(); if (animMode === "walk" || animMode === "talk") beginMoonwalk(performance.now()); });
  rig.nextBtn.addEventListener("click", function(e){ e.stopPropagation(); sceneIdx = (SCENE_ORDER.indexOf(activeScene) + 1) % SCENE_ORDER.length; summonScene(SCENE_ORDER[sceneIdx]); });
  rig.moonBtn.addEventListener("click", function(e){ e.stopPropagation(); if (animMode === "walk" || animMode === "talk") beginMoonwalk(performance.now()); });
  rig.line.addEventListener("click", function(){ window.open("https://wa.me/4917664179293", "_blank", "noopener,noreferrer"); });
  actor.querySelector("#cgCl21RigBox").addEventListener("click", function(){
    if (animMode === "talk") {
      if (performance.now() < reactPulseUntil + 900) beginMoonwalk(performance.now());
      else triggerReact();
    }
  });
  callChip.addEventListener("click", function(){ startCorner(""); });

  function mount(){
    if (!document.body) return;
    initAudioPlayer();
    document.querySelectorAll(".cg-lbtn").forEach(function(b){ b.addEventListener("click", function(){ applyLanguage(b.getAttribute("data-cglang")); }); });
    document.querySelectorAll("#cgAufbauSvcPills button[data-svc]").forEach(function(b){ b.addEventListener("click", function(){ summonScene(b.getAttribute("data-svc")); }); });
    var skipBtn = document.getElementById("cgSplashSkipBtn"); if (skipBtn) skipBtn.addEventListener("click", function(){ hideSplash(function(){ if (animMode === "idle") { if (nextTimer) clearTimeout(nextTimer); nextTimer = setTimeout(function(){ startCorner(""); }, 600); } }); });
    var replayBtn = document.getElementById("cgReplaySplashBtn"); if (replayBtn) replayBtn.addEventListener("click", function(){ playSplash(true); });
    applyLanguage(curLang); document.body.appendChild(stage); document.body.appendChild(callChip);
    playSplash(false);
    setTimeout(function(){ if (!splashDone) hideSplash(function(){ if (animMode === "idle") startCorner(""); }); }, 3800);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();