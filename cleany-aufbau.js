/* Clean&Go Berlin - Aufbauseite v6 (Splash-Guard, Dunkelblau #07090f/#121827, 95%, DE/TR/EN, 3D-Hybrid-Cleany v6) */
(function(){
  "use strict";
  if (window.__cgAufbauV6Active) return;
  window.__cgAufbauV6Active = true;

  var CLEANY_PNG_URL = "./assets/cleany_offer_standing.png?v=6";
  var LANG_KEY = "cg_aufbau_lang_v6";
  var curLang = "de";
  try {
    var sv = localStorage.getItem(LANG_KEY);
    if (sv === "de" || sv === "tr" || sv === "en") curLang = sv;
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
      replayBtn: "\u21BA Animation wiederholen",
      foot: "CLEAN&GO DIENSTLEISTUNGEN \u00B7 INH. NURI ISPIRLI",
      pills: {
        teppich: "Teppich", flicken: "Teppich flicken", sofa: "Sofa & Polster",
        garten: "Garten", gebaeude: "Geb\u00E4ude", buero: "B\u00FCro",
        boden: "Geb\u00E4ude & B\u00FCro", schnee: "Winterdienst", entruempelung: "Entr\u00FCmpelung"
      },
      cleanyHello: "Hallo, ich bin Cleany!",
      cleanyKicker: "CLEANY 3D \u00B7 95 % FERTIG",
      btnNext: "\u23ED\uFE0F N\u00E4chste Szene",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCallCleany: "\uD83E\uDD81 Cleany rufen",
      scenes: {
        teppich:       "Unsere neue Seite ist schon zu 95 % fertig! Ich reinige Teppiche tiefenrein mit Bio-Schaum \u2013 Abholung & Lieferung in Berlin laufen 100 % weiter!",
        flicken:       "95 % geschafft! Ich flicke & repariere auch Teppichfransen und Kanten liebevoll von Hand \u2013 bald direkt online buchbar!",
        sofa:          "Bald sind wir live (95 %)! Auch Sofas & Polster reinige ich schonend bis in die Faser \u2013 jetzt schon per WhatsApp anfragen!",
        garten:        "Schon 95 % fertig! Bei der Gartenpflege gie\u00DFe, m\u00E4he und schneide ich Hecken sauber in Form \u2013 alles aus einer Hand!",
        boden:         "Nur noch 5 % bis zum Start! Geb\u00E4ude-, Treppenhaus- & B\u00FCroreinigung erledige ich gr\u00FCndlich, diskret und termintreu!",
        schnee:        "95 % stehen! Im Winterdienst r\u00E4ume ich Schnee und streue zuverl\u00E4ssig f\u00FCr sichere Wege in ganz Berlin!",
        entruempelung: "Gleich geht\u2019s los (95 %)! Auch schnelle, diskrete Entr\u00FCmpelungen \u00FCbernehme ich besenrein \u2013 WhatsApp 24/7: 0176 64179293!"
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
      replayBtn: "\u21BA Animasyonu Tekrarla",
      foot: "CLEAN&GO H\u0130ZMETLER \u00B7 SAH\u0130B\u0130 NUR\u0130 ISP\u0130RL\u0130",
      pills: {
        teppich: "Hal\u0131", flicken: "Hal\u0131 Tamiri", sofa: "Koltuk Y\u0131kama",
        garten: "Bah\u00E7e", gebaeude: "Bina", buero: "Ofis",
        boden: "Bina & Ofis", schnee: "K\u0131\u015F Hizmeti", entruempelung: "Tahliye"
      },
      cleanyHello: "Merhaba, ben Cleany!",
      cleanyKicker: "CLEANY 3D \u00B7 %95 HAZIR",
      btnNext: "\u23ED\uFE0F Sonraki Sahne",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCallCleany: "\uD83E\uDD81 Cleany\u2019yi \u00C7a\u011F\u0131r",
      scenes: {
        teppich:       "Yeni sitemiz %95 haz\u0131r! Bio derin hal\u0131 y\u0131kama, al\u0131m ve teslimat hizmetimiz Berlin genelinde kesintisiz devam ediyor!",
        flicken:       "%95 tamamland\u0131! Hal\u0131 sa\u00E7ak ve kenar tamirlerini de \u00F6zenle elde yap\u0131yorum \u2013 \u00E7ok yak\u0131nda online randevu ile!",
        sofa:          "Neredeyse yay\u0131nday\u0131z (%95)! Koltuk ve kanepe temizli\u011Fini de derinlemesine yap\u0131yorum \u2013 WhatsApp\u2019tan hemen ula\u015F\u0131n!",
        garten:        "%95 bitti! Bah\u00E7e bak\u0131m\u0131, sulama, \u00E7im bi\u00E7me ve \u00E7it budama i\u015Flerinizde Berlin\u2019de tek adresiniz!",
        boden:         "A\u00E7\u0131l\u0131\u015Fa sadece %5 kald\u0131! Bina, merdiven ve ofis temizli\u011Fini titizlikle ve zaman\u0131nda yap\u0131yorum!",
        schnee:        "%95 haz\u0131r! K\u0131\u015F hizmetinde kar k\u00FCreme ve tuzlama ile yollar\u0131n\u0131z\u0131 g\u00FCvenle a\u00E7\u0131k tutuyorum!",
        entruempelung: "\u00C7ok az kald\u0131 (%95)! H\u0131zl\u0131 ve g\u00FCvenilir ev/depo tahliye hizmeti i\u00E7in WhatsApp 7/24: 0176 64179293!"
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
      replayBtn: "\u21BA Replay Animation",
      foot: "CLEAN&GO SERVICES \u00B7 OWNER NURI ISPIRLI",
      pills: {
        teppich: "Carpets", flicken: "Rug Repair", sofa: "Sofa & Upholstery",
        garten: "Garden", gebaeude: "Building", buero: "Office",
        boden: "Building & Office", schnee: "Winter Service", entruempelung: "Clearance"
      },
      cleanyHello: "Hello, I\u2019m Cleany!",
      cleanyKicker: "CLEANY 3D \u00B7 95% READY",
      btnNext: "\u23ED\uFE0F Next Scene",
      btnMoon: "\uD83D\uDD7A Moonwalk",
      btnCallCleany: "\uD83E\uDD81 Call Cleany",
      scenes: {
        teppich:       "Our new website is 95% ready! I\u2019m deep-cleaning carpets with bio foam \u2013 Berlin pickup & delivery run 100% as usual!",
        flicken:       "95% done! I also carefully mend carpet fringes and edges by hand \u2013 launching online very soon!",
        sofa:          "Almost live (95%)! I also deep-clean sofas & upholstery gently and thoroughly \u2013 message us on WhatsApp anytime!",
        garten:        "95% complete! From watering plants to lawn & hedge care \u2013 everything from one trusted team in Berlin!",
        boden:         "Only 5% left until launch! I keep buildings, staircases & offices spotless, discreet and right on schedule!",
        schnee:        "95% ready! Our winter service clears snow and keeps Berlin walkways & driveways safe!",
        entruempelung: "Launching shortly (95%)! Fast, discreet property & cellar clearance \u2013 WhatsApp 24/7: 0176 64179293!"
      }
    }
  };

  /* ================= 1) STYLES: ORIGINAL-DUNKELBLAU + GOLD-HELLO + CLEANY V6 ================= */
  var css = [
    "html,body{background-color:#07090f!important;background-image:radial-gradient(900px 520px at 50% -110px,rgba(37,99,235,.19),transparent 68%),radial-gradient(680px 420px at 14% 16%,rgba(214,31,44,.14),transparent 66%),radial-gradient(680px 420px at 88% 84%,rgba(56,189,248,.12),transparent 68%)!important}",
    ".cg-v6-frame-blue{position:relative!important;background:linear-gradient(155deg,rgba(18,24,39,.95) 0%,rgba(13,18,31,.97) 58%,rgba(10,15,28,.98) 100%)!important;border:1.5px solid rgba(232,196,116,.50)!important;box-shadow:0 28px 86px rgba(2,6,23,.78),0 0 42px rgba(30,64,175,.18),inset 0 1px 0 rgba(148,163,184,.16)!important}",
    ".cg-v6-frame-blue .hero-box,.cg-v6-frame-blue .prog-box,.cg-v6-frame-blue [class*='box'],.cg-v6-frame-blue [class*='panel'],.cg-v6-frame-blue [class*='player']{background:rgba(24,33,53,.62)!important;border-color:rgba(148,163,184,.18)!important}",
    ".cg-v6-prog-shimmer{position:relative!important;overflow:hidden!important;width:95%!important}",
    ".cg-v6-prog-shimmer::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 28%,rgba(255,255,255,.46) 50%,transparent 72%);transform:translateX(-120%);animation:cgV6Shim 2.6s ease-in-out infinite}",
    "@keyframes cgV6Shim{to{transform:translateX(140%)}}",

    "img[src*='logo' i],img[alt*='Clean' i],.logo-box,.logo-wrap,.logo-tile,.logo-badge,.logo-inner,.logo-disc,.brand-logo-wrap,.brand-logo-inner,.splash-logo-wrap,.emblem-inner,.cg-splash-logo,*:has(> img[src*='logo' i]){background:transparent!important;background-color:transparent!important;background-image:none!important;box-shadow:none!important}",
    "img[src*='logo' i]{border:none!important;border-radius:0!important;outline:none!important;filter:drop-shadow(0 0 16px rgba(220,38,38,.40))!important}",

    ".cg-v6-lang-bar{position:absolute;top:14px;right:14px;z-index:30;display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;background:rgba(13,18,31,.86);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(232,196,116,.50);box-shadow:0 6px 20px rgba(2,6,23,.45)}",
    ".cg-v6-lbtn{padding:4px 9px;border-radius:999px;border:none;background:transparent;color:#cbd5e1;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:11px;font-weight:900;letter-spacing:.05em;cursor:pointer;transition:.16s}",
    ".cg-v6-lbtn:hover{color:#fff;background:rgba(255,255,255,.09)}",
    ".cg-v6-lbtn.is-on{background:linear-gradient(135deg,#dc2626,#b91c1c);color:#fde68a;box-shadow:0 2px 10px rgba(220,38,38,.45)}",
    "@media(max-width:520px){.cg-v6-lang-bar{top:10px;right:10px;padding:2.5px}.cg-v6-lbtn{padding:3.5px 7px;font-size:10px}}",

    "#cgCl6Stage{position:fixed;inset:0;z-index:9990;pointer-events:none;overflow:hidden}",
    ".cg-cl6-actor{position:fixed;left:0;width:158px;height:196px;opacity:0;will-change:transform,opacity;pointer-events:none;transition:opacity .35s ease}",
    ".cg-cl6-actor.is-live{opacity:1;pointer-events:auto}",
    ".cg-cl6-actor.is-bottom{bottom:10px;top:auto}",
    ".cg-cl6-actor.is-top{top:10px;bottom:auto}",
    ".cg-cl6-rig-box{width:158px;height:190px;perspective:900px;cursor:pointer;position:relative}",
    ".cg-cl6-turn{width:100%;height:100%;transform-style:preserve-3d;transform-origin:50% 78%}",
    ".cg-cl6-svg{width:100%;height:100%;overflow:visible;display:block;filter:drop-shadow(0 13px 20px rgba(2,6,23,.58))}",
    ".cg-cl6-shadow{position:absolute;left:50%;bottom:4px;width:92px;height:13px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at center,rgba(2,6,23,.62),transparent 72%);pointer-events:none}",
    ".cg-cl6-glint{position:absolute;bottom:7px;left:50%;width:110px;height:16px;transform:translateX(-50%);background:radial-gradient(ellipse at center,rgba(246,220,160,.72),transparent 72%);opacity:0;transition:opacity .25s ease;pointer-events:none}",
    ".cg-cl6-actor.is-moonwalk .cg-cl6-glint{opacity:1}",

    /* Sprechblase v6 mit eigener Gold-Bernstein-Farbe fuer "Hallo, ich bin Cleany!" & Mini-Aktionsleiste */
    ".cg-cl6-bubble{position:absolute;left:50%;width:286px;max-width:calc(100vw - 22px);padding:10px 26px 9px 13px;border-radius:18px;background:linear-gradient(145deg,rgba(15,23,42,.97),rgba(24,33,53,.97));color:#f8fafc;border:1.5px solid rgba(232,196,116,.78);box-shadow:0 16px 40px rgba(2,6,23,.72),0 0 24px rgba(59,130,246,.22);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:12px;line-height:1.4;font-weight:600;text-align:left;opacity:0;pointer-events:none;transition:opacity .34s cubic-bezier(.22,1,.36,1),transform .38s cubic-bezier(.22,1,.36,1)}",
    ".cg-cl6-actor.is-bottom .cg-cl6-bubble{bottom:calc(100% + 2px);top:auto;transform:translateX(-50%) translateY(10px) scale(.86)}",
    ".cg-cl6-actor.is-top .cg-cl6-bubble{top:calc(100% + 2px);bottom:auto;transform:translateX(-50%) translateY(-10px) scale(.86)}",
    ".cg-cl6-actor.is-say .cg-cl6-bubble{opacity:1;pointer-events:auto;transform:translateX(-50%) translateY(0) scale(1)}",
    ".cg-cl6-actor.is-edge-left .cg-cl6-bubble{left:0;transform:translateX(0) translateY(10px) scale(.86)}",
    ".cg-cl6-actor.is-top.is-edge-left .cg-cl6-bubble{transform:translateX(0) translateY(-10px) scale(.86)}",
    ".cg-cl6-actor.is-say.is-edge-left .cg-cl6-bubble{transform:translateX(0) translateY(0) scale(1)}",
    ".cg-cl6-actor.is-edge-right .cg-cl6-bubble{left:auto;right:0;transform:translateX(0) translateY(10px) scale(.86)}",
    ".cg-cl6-actor.is-top.is-edge-right .cg-cl6-bubble{transform:translateX(0) translateY(-10px) scale(.86)}",
    ".cg-cl6-actor.is-say.is-edge-right .cg-cl6-bubble{transform:translateX(0) translateY(0) scale(1)}",
    ".cg-cl6-kicker{display:flex;align-items:center;gap:6px;font-size:9px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:#93c5fd;margin-bottom:3px}",
    ".cg-cl6-eq{display:inline-flex;align-items:flex-end;gap:2px;height:9px}",
    ".cg-cl6-eq i{width:2px;height:3px;border-radius:99px;background:#ef4444;display:block}",
    ".cg-cl6-actor.is-say .cg-cl6-eq i:nth-child(1){animation:cgV6Eq .40s ease-in-out infinite alternate}",
    ".cg-cl6-actor.is-say .cg-cl6-eq i:nth-child(2){animation:cgV6Eq .32s .09s ease-in-out infinite alternate}",
    ".cg-cl6-actor.is-say .cg-cl6-eq i:nth-child(3){animation:cgV6Eq .46s .17s ease-in-out infinite alternate}",
    "@keyframes cgV6Eq{from{height:2px}to{height:9px}}",
    /* Schoene, eigenstaendige Gold-Bernstein-Farbe fuer "Hallo, ich bin Cleany!" */
    ".cg-cl6-hello{display:block;font-size:13.4px;font-weight:900;letter-spacing:.01em;margin-bottom:4px;background:linear-gradient(90deg,#fef08a 0%,#fbbf24 52%,#fb923c 100%);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none}",
    ".cg-cl6-line{display:block;font-size:11.8px;font-weight:600;color:#e2e8f0;cursor:pointer}",
    ".cg-cl6-mini-acts{display:flex;align-items:center;gap:6px;margin-top:7px;padding-top:6px;border-top:1px solid rgba(148,163,184,.18)}",
    ".cg-cl6-mbtn{padding:3.5px 8px;border-radius:999px;border:1px solid rgba(232,196,116,.42);background:rgba(255,255,255,.06);color:#f8fafc;font-size:10.5px;font-weight:800;cursor:pointer;transition:.15s}",
    ".cg-cl6-mbtn:hover{background:rgba(232,196,116,.20);color:#fde68a;border-color:#fde68a}",
    ".cg-cl6-x{position:absolute;top:6px;right:6px;width:19px;height:19px;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:#e2e8f0;font-size:11px;font-weight:900;line-height:1;cursor:pointer;display:grid;place-items:center}",
    ".cg-cl6-x:hover{background:#dc2626;color:#fff;border-color:#dc2626}",

    /* Dezenter Ruf-Chip unten rechts, wenn Cleany gerade Pause macht */
    "#cgCl6CallChip{position:fixed;right:14px;bottom:14px;z-index:9988;display:none;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:rgba(15,23,42,.92);color:#fde68a;border:1.3px solid rgba(232,196,116,.62);box-shadow:0 10px 28px rgba(2,6,23,.55);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:11.6px;font-weight:900;cursor:pointer;transition:transform .16s ease,filter .16s ease}",
    "#cgCl6CallChip.is-show{display:inline-flex}",
    "#cgCl6CallChip:hover{transform:translateY(-2px);filter:brightness(1.08)}",
    "@media(max-width:640px){.cg-cl6-actor{width:120px;height:152px}.cg-cl6-rig-box{width:120px;height:148px}.cg-cl6-bubble{width:244px;font-size:11.2px;padding:8px 24px 8px 10px}.cg-cl6-hello{font-size:12.4px}.cg-cl6-line{font-size:11px}#cgCl6CallChip{right:10px;bottom:10px;padding:6px 10px;font-size:10.8px}}",
    "@media(prefers-reduced-motion:reduce){#cgCl6Stage,#cgCl6CallChip{display:none!important}}"
  ].join("\n");

  var styleTag = document.createElement("style");
  styleTag.id = "cgAufbauV6Css";
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  /* ================= 2) SPLASH-NOTFALL-ENTSPERRER (SEITE KANN NIE WIEDER HAENGEN!) ================= */
  function releaseStuckSplashIfNeeded(){
    var cands = document.querySelectorAll("#splash, #cgSplash, .splash, .intro-overlay, [id*='splash' i], [class*='splash' i]");
    for (var i = 0; i < cands.length; i++) {
      var el = cands[i];
      try {
        var cs = window.getComputedStyle(el);
        if (cs.position === "fixed" && cs.display !== "none" && parseFloat(cs.opacity || "1") > 0.1) {
          el.style.transition = "opacity 0.45s ease";
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          (function(node){ setTimeout(function(){ node.style.display = "none"; }, 480); })(el);
        }
      } catch (_) {}
    }
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  }

  /* ================= 3) 95%-WAECHTER + RAHMEN + SPRACHE ================= */
  function findMainCard(){
    return document.getElementById("cgAufbauMainCard") ||
      document.querySelector("main.card, .card, .main-card, .aufbau-card, main > section, main") || document.body;
  }

  function enforce95Percent(){
    var card = findMainCard();
    if (!card) return;
    var w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (/\b94\s*%/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\b94\s*%/g, "95 %");
    }
    var fills = card.querySelectorAll(".prog-fill, [class*='progress'] > div, [style*='94%'], [style*='95%']");
    for (var i = 0; i < fills.length; i++) {
      var el = fills[i];
      if (el.classList.contains("prog-fill") || /9[45]%/.test(el.getAttribute("style") || "")) {
        el.style.width = "95%";
        el.classList.add("cg-v6-prog-shimmer");
      }
    }
  }

  function detectSvcKey(txt){
    var s = String(txt || "").toLowerCase();
    if (/flicken|repar|tamir|repair/.test(s)) return "flicken";
    if (/sofa|polster|koltuk|upholster/.test(s)) return "sofa";
    if (/garten|bah\u00E7e|garden/.test(s)) return "garten";
    if (/geb\u00E4ude|bina|building/.test(s) && /b\u00FCro|ofis|office/.test(s)) return "boden";
    if (/geb\u00E4ude|bina|building/.test(s)) return "gebaeude";
    if (/b\u00FCro|ofis|office/.test(s)) return "buero";
    if (/winter|schnee|k\u0131\u015F/.test(s)) return "schnee";
    if (/entr\u00FCmp|tahliye|clear/.test(s)) return "entruempelung";
    if (/teppich|hal\u0131|carpet/.test(s)) return "teppich";
    return "";
  }
  function toScene(k){ return (k === "gebaeude" || k === "buero" || k === "boden") ? "boden" : (UI_I18N.de.scenes[k] ? k : "teppich"); }

  function upgradeFrame(){
    var card = findMainCard();
    if (!card) return;
    card.classList.add("cg-v6-frame-blue");
    enforce95Percent();

    card.querySelectorAll("*").forEach(function(e){
      if (e.children.length > 0) return;
      var t = String(e.textContent || "").trim();
      if (/Audiodatei fehlt auf GitHub/i.test(t)) e.textContent = "Clean&Go Berlin \u00B7 Lounge Preview";
      var sk = e.getAttribute("data-svc") || detectSvcKey(t);
      if (sk && t.length <= 24 && (e.tagName === "BUTTON" || e.tagName === "SPAN")) {
        e.setAttribute("data-svc", sk);
        if (!e.__cgV6SvcBound) {
          e.__cgV6SvcBound = true;
          e.style.cursor = "pointer";
          e.addEventListener("click", function(){ summonScene(toScene(sk)); });
        }
      }
    });

    if (!document.getElementById("cgV6LangBar")) {
      var bar = document.createElement("div");
      bar.id = "cgV6LangBar";
      bar.className = "cg-v6-lang-bar";
      bar.setAttribute("role", "group");
      bar.innerHTML =
        '<button type="button" class="cg-v6-lbtn" data-cglang="de">DE</button>' +
        '<button type="button" class="cg-v6-lbtn" data-cglang="tr">TR</button>' +
        '<button type="button" class="cg-v6-lbtn" data-cglang="en">EN</button>';
      card.appendChild(bar);
      bar.querySelectorAll(".cg-v6-lbtn").forEach(function(b){
        b.addEventListener("click", function(){ applyLanguage(b.getAttribute("data-cglang")); });
      });
    }
  }

  function applyLanguage(lg){
    if (!UI_I18N[lg]) lg = "de";
    curLang = lg;
    try { localStorage.setItem(LANG_KEY, lg); } catch (_) {}
    document.documentElement.setAttribute("lang", lg);
    var tr = UI_I18N[lg];

    document.querySelectorAll(".cg-v6-lbtn").forEach(function(b){ b.classList.toggle("is-on", b.getAttribute("data-cglang") === lg); });

    var card = findMainCard();
    if (card) {
      var byK = function(k){ return card.querySelector("[data-cg-i18n='" + k + "']"); };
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

      var h1 = card.querySelector("h1");
      if (h1 && !h1.hasAttribute("data-cg-i18n")) h1.textContent = tr.h1;

      card.querySelectorAll("div, span, p, button, a").forEach(function(el){
        if ((el.closest && el.closest("#cgV6LangBar")) || el.hasAttribute("data-cg-i18n")) return;
        var sv = el.getAttribute("data-svc");
        if (sv && tr.pills[sv]) { el.textContent = tr.pills[sv]; return; }
        if (el.children.length > 0 && el.tagName !== "P") return;
        var tx = String(el.textContent || "").trim();
        if (/^(DIENSTLEISTUNGEN|H\u0130ZMETLER|CLEANING & SERVICES)$/i.test(tx)) el.textContent = tr.sub;
        else if (/^(Inh\. Nuri Ispirli|Sahibi Nuri Ispirli|Owner Nuri Ispirli)$/i.test(tx)) el.textContent = tr.owner;
        else if (/FINALE PHASE|SON A\u015EAMA|FINAL POLISH|IN K\u00DCRZE VERF\u00DCGBAR|\u00C7OK YAKINDA/i.test(tx)) el.textContent = tr.pill;
        else if (/Feinschliff unseres neuen|son r\u00F6tu\u015Flar|finishing touches/i.test(tx)) el.innerHTML = tr.descHtml;
        else if (/NEUER AUFTRITT|YEN\u0130 TASARIM|NEW WEBSITE/i.test(tx)) el.textContent = tr.progHead;
        else if (/Abholung & Lieferung|al\u0131m & teslimat|Pickup & delivery|Neues Premium-Design|Yeni premium tasar|Brand-new premium/i.test(tx)) el.textContent = tr.progNote;
        else if (/Animation wiederholen|Animasyonu Tekrarla|Replay Animation/i.test(tx)) el.textContent = tr.replayBtn;
        else if (/CLEAN&GO DIENSTLEISTUNGEN|CLEAN&GO H\u0130ZMETLER|CLEAN&GO SERVICES/i.test(tx)) el.textContent = tr.foot;
      });
    }
    enforce95Percent();
    updateCleanyBubble();
  }

  /* ================= 4) 3D-HYBRID-CLEANY V6 (7 WEICHE GELENKE + 7 SZENEN + GLANZ-FUNKEN + MJ-MOONWALK + RUF-CHIP) ================= */
  var HYBRID_SVG =
    '<svg class="cg-cl6-svg" viewBox="-52 -10 420 426" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs>' +
        '<filter id="cg6Soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.8"/></filter>' +
        '<mask id="cg6MTail"><rect width="300" height="400" fill="#000"/><polygon points="200,222 300,222 300,332 200,332" fill="#fff" filter="url(#cg6Soft)"/></mask>' +
        '<mask id="cg6MLLeg"><rect width="300" height="400" fill="#000"/><polygon points="76,244 164,244 165,310 170,400 76,400" fill="#fff" filter="url(#cg6Soft)"/></mask>' +
        '<mask id="cg6MRLeg"><rect width="300" height="400" fill="#000"/><polygon points="161,244 218,244 258,400 162,400" fill="#fff" filter="url(#cg6Soft)"/></mask>' +
        '<mask id="cg6MLArm"><rect width="300" height="400" fill="#000"/><polygon points="0,102 128,146 122,212 86,234 0,228" fill="#fff" filter="url(#cg6Soft)"/></mask>' +
        '<mask id="cg6MRArm"><rect width="300" height="400" fill="#000"/><polygon points="202,150 300,116 300,244 212,244 200,206" fill="#fff" filter="url(#cg6Soft)"/></mask>' +
        '<mask id="cg6MTorso"><rect width="300" height="400" fill="#000"/><polygon points="106,142 218,142 218,268 184,278 140,278 108,268" fill="#fff" filter="url(#cg6Soft)"/></mask>' +
        '<mask id="cg6MHead"><rect width="300" height="400" fill="#000"/><polygon points="80,2 266,2 258,156 216,180 156,196 108,172 84,132" fill="#fff" filter="url(#cg6Soft)"/></mask>' +
        '<linearGradient id="cg6Carpet" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#991b1b"/><stop offset="50%" stop-color="#dc2626"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient>' +
        '<linearGradient id="cg6Sofa" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#64748b"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>' +
        '<linearGradient id="cg6Can" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#047857"/></linearGradient>' +
        '<linearGradient id="cg6Box" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f3c07a"/><stop offset="100%" stop-color="#a86a28"/></linearGradient>' +
      '</defs>' +

      '<g id="cg6SceneProps">' +
        '<g id="cg6PTeppich" opacity="0">' +
          '<ellipse cx="52" cy="382" rx="84" ry="20" fill="url(#cg6Carpet)" stroke="#f6dca0" stroke-width="3.5"/>' +
          '<ellipse cx="52" cy="382" rx="54" ry="11" fill="none" stroke="rgba(253,230,138,.72)" stroke-width="2"/>' +
          '<g fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"><circle id="cg6Bt1" cx="14" cy="360" r="10"/><circle id="cg6Bt2" cx="48" cy="342" r="12"/><circle id="cg6Bt3" cx="84" cy="356" r="9"/></g>' +
        '</g>' +
        '<g id="cg6PFlicken" opacity="0">' +
          '<path d="M-24,376 L92,356 L112,388 L-6,404 Z" fill="url(#cg6Carpet)" stroke="#f6dca0" stroke-width="3.5"/>' +
          '<path d="M92,356 L112,352 M97,366 L118,362 M103,376 L124,372 M108,386 L129,382" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>' +
          '<path id="cg6Thread" d="M24,296 Q58,266 78,364" fill="none" stroke="#fde68a" stroke-width="3.6" stroke-dasharray="7 5"/>' +
          '<line id="cg6Needle" x1="16" y1="296" x2="62" y2="322" stroke="#f1f5f9" stroke-width="5" stroke-linecap="round"/>' +
        '</g>' +
        '<g id="cg6PSofa" opacity="0">' +
          '<rect x="-26" y="302" width="114" height="58" rx="16" fill="url(#cg6Sofa)" stroke="#94a3b8" stroke-width="2.5"/>' +
          '<rect x="-34" y="330" width="22" height="42" rx="9" fill="#475569"/><rect x="74" y="330" width="22" height="42" rx="9" fill="#475569"/>' +
          '<rect x="-14" y="332" width="90" height="32" rx="10" fill="#94a3b8"/>' +
          '<g id="cg6Mist" fill="#bae6fd" opacity="0.88"><circle cx="10" cy="312" r="6"/><circle cx="34" cy="304" r="8"/><circle cx="58" cy="314" r="5.5"/></g>' +
        '</g>' +
        '<g id="cg6PGarten" opacity="0">' +
          '<ellipse cx="26" cy="386" rx="40" ry="11" fill="#166534"/>' +
          '<g id="cg6Plant" transform="translate(26,382)"><path d="M0,0 Q-6,-40 -26,-60" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/><path d="M0,0 Q10,-44 30,-56" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/><path d="M0,0 L0,-72" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="-78" r="15" fill="#facc15" stroke="#f97316" stroke-width="3.5"/><circle cx="0" cy="-78" r="6" fill="#b45309"/></g>' +
          '<g stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"><line id="cg6Wd1" x1="8" y1="262" x2="18" y2="282"/><line id="cg6Wd2" x1="22" y1="272" x2="32" y2="292"/><line id="cg6Wd3" x1="36" y1="258" x2="44" y2="278"/></g>' +
        '</g>' +
        '<g id="cg6PBoden" opacity="0">' +
          '<ellipse cx="48" cy="386" rx="74" ry="12" fill="rgba(148,163,184,.28)"/>' +
          '<g id="cg6Spark" fill="#fde68a"><circle cx="18" cy="368" r="6"/><circle cx="56" cy="360" r="7.5"/><circle cx="88" cy="374" r="5"/></g>' +
        '</g>' +
        '<g id="cg6PSchnee" opacity="0">' +
          '<path d="M-24,390 Q32,334 94,390 Z" fill="#f8fafc" stroke="#bae6fd" stroke-width="3"/>' +
          '<g fill="#e0f2fe"><circle id="cg6Sf1" cx="24" cy="316" r="7"/><circle id="cg6Sf2" cx="56" cy="292" r="6"/><circle id="cg6Sf3" cx="78" cy="322" r="5.5"/></g>' +
        '</g>' +
      '</g>' +

      '<g id="cg6Body">' +
        '<g id="cg6Tail"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" mask="url(#cg6MTail)"/></g>' +
        '<g id="cg6LLeg"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" mask="url(#cg6MLLeg)"/></g>' +
        '<g id="cg6RLeg"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" mask="url(#cg6MRLeg)"/></g>' +
        '<g id="cg6Upper">' +
          '<g id="cg6LArm">' +
            '<image href="' + CLEANY_PNG_URL + '" width="300" height="400" mask="url(#cg6MLArm)"/>' +
            '<g id="cg6TTeppich" opacity="0" transform="translate(42,162)"><line x1="0" y1="0" x2="10" y2="210" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/><ellipse cx="12" cy="214" rx="34" ry="12" fill="#dc2626" stroke="#f6dca0" stroke-width="3.5"/></g>' +
            '<g id="cg6TSofa" opacity="0" transform="translate(40,164)"><line x1="0" y1="0" x2="-24" y2="128" stroke="#94a3b8" stroke-width="7.5" stroke-linecap="round"/><path d="M-42,122 L-4,126 L-12,146 L-48,140 Z" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="2.5"/></g>' +
            '<g id="cg6TGarten" opacity="0" transform="translate(-8,144)"><rect x="0" y="0" width="54" height="40" rx="10" fill="url(#cg6Can)" stroke="#064e3b" stroke-width="3"/><path d="M4,24 L-32,46 L-26,56 L10,34 Z" fill="#10b981"/><ellipse cx="-32" cy="52" rx="7" ry="11" transform="rotate(-24 -32 52)" fill="#6ee7b7"/></g>' +
            '<g id="cg6TBoden" opacity="0" transform="translate(44,160)"><line x1="8" y1="-64" x2="-12" y2="218" stroke="#d97706" stroke-width="8.5" stroke-linecap="round"/><rect x="-46" y="206" width="66" height="19" rx="7" fill="#dc2626" stroke="#f6dca0" stroke-width="2.5"/><rect x="-43" y="222" width="60" height="12" rx="4" fill="#fef3c7"/></g>' +
            '<g id="cg6TSchnee" opacity="0" transform="translate(42,162)"><line x1="12" y1="-44" x2="-14" y2="196" stroke="#cbd5e1" stroke-width="8.5" stroke-linecap="round"/><path d="M-48,186 L12,178 L20,218 L-44,224 Z" fill="#dc2626" stroke="#e2e8f0" stroke-width="3.5"/></g>' +
          '</g>' +
          '<g id="cg6RArm"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" mask="url(#cg6MRArm)"/></g>' +
          '<g id="cg6Torso"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" mask="url(#cg6MTorso)"/></g>' +
          '<g id="cg6Head"><image href="' + CLEANY_PNG_URL + '" width="300" height="400" mask="url(#cg6MHead)"/></g>' +
          '<g id="cg6TBox" opacity="0" transform="translate(86,184)"><rect x="0" y="0" width="128" height="82" rx="11" fill="url(#cg6Box)" stroke="#78350f" stroke-width="3.5"/><line x1="0" y1="24" x2="128" y2="24" stroke="#92400e" stroke-width="3"/><rect x="48" y="0" width="32" height="30" fill="rgba(255,255,255,.35)"/></g>' +
        '</g>' +
      '</g>' +

      /* v6 Glanz-Funken um Cleany beim Arbeiten */
      '<g id="cg6AuraSparks" opacity="0" fill="#fde68a">' +
        '<path id="cg6Sp1" d="M266,90 L270,102 L282,106 L270,110 L266,122 L262,110 L250,106 L262,102 Z"/>' +
        '<path id="cg6Sp2" d="M48,74 L51,83 L60,86 L51,89 L48,98 L45,89 L36,86 L45,83 Z" fill="#93c5fd"/>' +
      '</g>' +
    '</svg>';

  var PAUSE_MS = 30000, FIRST_DELAY = 2400, WALK_IN_MS = 3000, TALK_MS = 7800, CAPTIP_MS = 540, MOONWALK_MS = 2900;
  var CORNERS = [
    { v: "bottom", side: "left"  },
    { v: "top",    side: "right" },
    { v: "bottom", side: "right" },
    { v: "top",    side: "left"  }
  ];
  var SCENE_ORDER = ["teppich", "flicken", "sofa", "garten", "boden", "schnee", "entruempelung"];

  var stage = document.createElement("div");
  stage.id = "cgCl6Stage";
  stage.setAttribute("aria-live", "polite");

  var actor = document.createElement("div");
  actor.className = "cg-cl6-actor is-bottom";
  actor.innerHTML =
    '<div class="cg-cl6-bubble" id="cgCl6Bub">' +
      '<button type="button" class="cg-cl6-x" id="cgCl6Close" aria-label="Close">&times;</button>' +
      '<span class="cg-cl6-kicker"><span id="cgCl6Kicker"></span><span class="cg-cl6-eq" aria-hidden="true"><i></i><i></i><i></i></span></span>' +
      '<span class="cg-cl6-hello" id="cgCl6Hello"></span>' +
      '<span class="cg-cl6-line" id="cgCl6Line" title="WhatsApp"></span>' +
      '<div class="cg-cl6-mini-acts">' +
        '<button type="button" class="cg-cl6-mbtn" id="cgCl6NextBtn"></button>' +
        '<button type="button" class="cg-cl6-mbtn" id="cgCl6MoonBtn"></button>' +
      '</div>' +
    '</div>' +
    '<div class="cg-cl6-rig-box" id="cgCl6RigBox">' +
      '<div class="cg-cl6-glint" aria-hidden="true"></div>' +
      '<div class="cg-cl6-shadow" aria-hidden="true"></div>' +
      '<div class="cg-cl6-turn" id="cgCl6Turn">' + HYBRID_SVG + '</div>' +
    '</div>';
  stage.appendChild(actor);

  var callChip = document.createElement("button");
  callChip.type = "button";
  callChip.id = "cgCl6CallChip";

  var q = function(sel){ return actor.querySelector(sel); };
  var rig = {
    turn: q("#cgCl6Turn"), body: q("#cg6Body"), upper: q("#cg6Upper"),
    head: q("#cg6Head"), torso: q("#cg6Torso"), tail: q("#cg6Tail"),
    lArm: q("#cg6LArm"), rArm: q("#cg6RArm"), lLeg: q("#cg6LLeg"), rLeg: q("#cg6RLeg"),
    kicker: q("#cgCl6Kicker"), hello: q("#cgCl6Hello"), line: q("#cgCl6Line"),
    nextBtn: q("#cgCl6NextBtn"), moonBtn: q("#cgCl6MoonBtn"), close: q("#cgCl6Close"),
    aura: q("#cg6AuraSparks"), sp1: q("#cg6Sp1"), sp2: q("#cg6Sp2"),
    pTeppich: q("#cg6PTeppich"), pFlicken: q("#cg6PFlicken"), pSofa: q("#cg6PSofa"),
    pGarten: q("#cg6PGarten"), pBoden: q("#cg6PBoden"), pSchnee: q("#cg6PSchnee"),
    tTeppich: q("#cg6TTeppich"), tSofa: q("#cg6TSofa"), tGarten: q("#cg6TGarten"),
    tBoden: q("#cg6TBoden"), tSchnee: q("#cg6TSchnee"), tBox: q("#cg6TBox"),
    bt1: q("#cg6Bt1"), bt2: q("#cg6Bt2"), bt3: q("#cg6Bt3"),
    needle: q("#cg6Needle"), thread: q("#cg6Thread"), mist: q("#cg6Mist"),
    plant: q("#cg6Plant"), wd1: q("#cg6Wd1"), wd2: q("#cg6Wd2"), wd3: q("#cg6Wd3"),
    spark: q("#cg6Spark"), sf1: q("#cg6Sf1"), sf2: q("#cg6Sf2"), sf3: q("#cg6Sf3")
  };

  var cornerIdx = 0, sceneIdx = 0, activeScene = "teppich", animMode = "idle", modeStart = 0, facingDir = 1;
  var curX = -180, fromX = -180, targetX = 120, entryX = -180, nextTimer = 0, rafId = 0, lastTs = 0, walkPhase = 0;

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

  function setRigPose(p){
    rig.body.setAttribute("transform",  "translate(0," + (p.bodyY||0).toFixed(2) + ")");
    rig.upper.setAttribute("transform", rotAt(p.torsoR||0, 162, 248, 0, p.breathY||0, 0));
    rig.head.setAttribute("transform",  rotAt(p.headR||0,  166, 152, 0, p.headY||0, 0));
    rig.tail.setAttribute("transform",  rotAt(p.tailR||0,  206, 278, 0, 0, 0));
    rig.lArm.setAttribute("transform",  rotAt(p.lArmR||0,  114, 174, 0, p.lArmY||0, 0));
    rig.rArm.setAttribute("transform",  rotAt(p.rArmR||0,  208, 178, 0, p.rArmY||0, 0));
    rig.lLeg.setAttribute("transform",  rotAt(p.lLegR||0,  140, 258, p.lLegX||0, p.lLegY||0, p.lLegSk||0));
    rig.rLeg.setAttribute("transform",  rotAt(p.rLegR||0,  184, 258, p.rLegX||0, p.rLegY||0, p.rLegSk||0));
  }

  function setPropsVis(sc, show){
    var op = function(el, on){ if (el) el.setAttribute("opacity", on ? "1" : "0"); };
    op(rig.pTeppich, show && sc === "teppich"); op(rig.tTeppich, show && sc === "teppich");
    op(rig.pFlicken, show && sc === "flicken");
    op(rig.pSofa,    show && sc === "sofa");    op(rig.tSofa,    show && sc === "sofa");
    op(rig.pGarten,  show && sc === "garten");  op(rig.tGarten,  show && sc === "garten");
    op(rig.pBoden,   show && sc === "boden");   op(rig.tBoden,   show && sc === "boden");
    op(rig.pSchnee,  show && sc === "schnee");  op(rig.tSchnee,  show && sc === "schnee");
    op(rig.tBox,     show && sc === "entruempelung");
    op(rig.aura,     show);
  }

  function updateCleanyBubble(){
    var tr = UI_I18N[curLang] || UI_I18N.de;
    rig.kicker.textContent  = tr.cleanyKicker;
    rig.hello.textContent   = tr.cleanyHello;
    rig.line.textContent    = (tr.scenes && tr.scenes[activeScene]) || tr.scenes.teppich;
    rig.nextBtn.textContent = tr.btnNext;
    rig.moonBtn.textContent = tr.btnMoon;
    callChip.textContent    = tr.btnCallCleany;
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

  function startCorner(forcedScene){
    if (document.hidden && !forcedScene) { nextTimer = setTimeout(function(){ startCorner(""); }, 5000); return; }
    if (nextTimer) { clearTimeout(nextTimer); nextTimer = 0; }
    callChip.classList.remove("is-show");

    var vw = window.innerWidth || 1024, actW = (vw <= 640) ? 120 : 158;
    var c = CORNERS[cornerIdx % CORNERS.length]; cornerIdx++;

    activeScene = forcedScene || SCENE_ORDER[sceneIdx % SCENE_ORDER.length];
    if (!forcedScene) sceneIdx++;
    updateCleanyBubble();
    setPropsVis(activeScene, false);

    var fromLeft = (c.side === "left");
    facingDir = fromLeft ? -1 : 1;
    entryX = fromLeft ? (-actW - 36) : (vw + 36);
    var stopRatio = (vw <= 640) ? (fromLeft ? 0.08 : 0.92) : (fromLeft ? 0.19 : 0.81);
    targetX = Math.max(8, Math.min(vw - actW - 8, Math.round(vw * stopRatio - (fromLeft ? 0 : actW))));
    fromX = entryX; curX = entryX;

    actor.classList.toggle("is-top", c.v === "top");
    actor.classList.toggle("is-bottom", c.v === "bottom");
    actor.classList.toggle("is-edge-left", fromLeft);
    actor.classList.toggle("is-edge-right", !fromLeft);
    actor.classList.remove("is-say", "is-moonwalk");
    actor.classList.add("is-live");
    animMode = "walk"; modeStart = performance.now(); walkPhase = 0;
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  function summonScene(sc){
    if (animMode === "talk") {
      activeScene = sc; updateCleanyBubble(); setPropsVis(activeScene, true); modeStart = performance.now();
      return;
    }
    startCorner(sc);
  }

  function animProps(tp){
    var w1 = Math.sin(tp * 4.2), w2 = Math.cos(tp * 3.4);
    rig.sp1.setAttribute("opacity", (0.3 + 0.7 * Math.abs(Math.sin(tp * 3.6))).toFixed(2));
    rig.sp2.setAttribute("opacity", (0.3 + 0.7 * Math.abs(Math.cos(tp * 3.1))).toFixed(2));
    if (activeScene === "teppich") {
      var b1 = (tp * 44) % 60, b2 = ((tp * 52) + 20) % 64, b3 = ((tp * 40) + 34) % 56;
      rig.bt1.setAttribute("transform", "translate(" + (w1*7).toFixed(1) + "," + (-b1).toFixed(1) + ")");
      rig.bt2.setAttribute("transform", "translate(" + (-w2*7).toFixed(1) + "," + (-b2).toFixed(1) + ")");
      rig.bt3.setAttribute("transform", "translate(" + (w2*6).toFixed(1) + "," + (-b3).toFixed(1) + ")");
    } else if (activeScene === "flicken") {
      rig.needle.setAttribute("transform", "translate(" + (w2*12).toFixed(1) + "," + (Math.sin(tp*5.4)*18).toFixed(1) + ") rotate(" + (w1*16).toFixed(1) + " 38 308)");
      rig.thread.setAttribute("opacity", (0.5 + 0.5*Math.abs(w1)).toFixed(2));
    } else if (activeScene === "sofa") {
      rig.mist.setAttribute("transform", "translate(" + (w1*15).toFixed(1) + "," + (-Math.abs(w2)*14).toFixed(1) + ")");
      rig.mist.setAttribute("opacity", (0.35 + 0.65*Math.abs(Math.sin(tp*5.2))).toFixed(2));
    } else if (activeScene === "garten") {
      rig.plant.setAttribute("transform", "translate(26,382) rotate(" + (w1*6.5).toFixed(1) + ")");
      var d1 = (tp * 78) % 62, d2 = ((tp * 78) + 20) % 62, d3 = ((tp * 78) + 40) % 62;
      rig.wd1.setAttribute("transform", "translate(0," + d1.toFixed(1) + ")");
      rig.wd2.setAttribute("transform", "translate(0," + d2.toFixed(1) + ")");
      rig.wd3.setAttribute("transform", "translate(0," + d3.toFixed(1) + ")");
    } else if (activeScene === "boden") {
      rig.spark.setAttribute("opacity", (0.25 + 0.75*Math.abs(w1)).toFixed(2));
      rig.spark.setAttribute("transform", "translate(" + (w2*14).toFixed(1) + ",0)");
    } else if (activeScene === "schnee") {
      var s1 = (tp * 66) % 58, s2 = ((tp * 74) + 22) % 62, s3 = ((tp * 60) + 38) % 52;
      rig.sf1.setAttribute("transform", "translate(" + (-s1*0.6).toFixed(1) + "," + (-s1*0.8).toFixed(1) + ")");
      rig.sf2.setAttribute("transform", "translate(" + (-s2*0.7).toFixed(1) + "," + (-s2*0.6).toFixed(1) + ")");
      rig.sf3.setAttribute("transform", "translate(" + (-s3*0.5).toFixed(1) + "," + (-s3*0.7).toFixed(1) + ")");
    }
  }

  function tick(ts){
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (animMode === "idle") { rafId = 0; return; }

    var elapsed = ts - modeStart, rotY = 0;

    if (animMode === "walk") {
      var p = clamp01(elapsed / WALK_IN_MS);
      curX = fromX + (targetX - fromX) * easeOut(p);
      walkPhase += dt * 7.8;
      var s = Math.sin(walkPhase), c = Math.cos(walkPhase);
      setRigPose({
        bodyY: Math.abs(c) * -3.8, breathY: Math.sin(walkPhase * 2) * 1.2,
        torsoR: -2.0 + s * 2.2, headR: 1.6 + Math.sin(walkPhase * 2) * 1.8, tailR: Math.sin(walkPhase * 1.6) * 17,
        lLegR: s * 15.5, lLegY: Math.max(0, c) * -7,  lLegSk: Math.max(0, c) * 5,
        rLegR: -s * 15.5, rLegY: Math.max(0, -c) * -7, rLegSk: Math.max(0, -c) * -5,
        lArmR: -s * 14, rArmR: s * 13
      });
      if (p >= 1) {
        animMode = "talk"; modeStart = ts;
        setPropsVis(activeScene, true);
        actor.classList.add("is-say");
      }
    } else if (animMode === "talk") {
      var tp = elapsed / 1000;
      if (tp < 0.78) rotY = Math.sin((tp / 0.78) * Math.PI) * 24;
      var g1 = Math.sin(tp * 3.9), g2 = Math.cos(tp * 2.9);
      animProps(tp);

      var pose = {
        bodyY: Math.sin(tp * 2.2) * 2.2, breathY: Math.sin(tp * 3.2) * 1.4,
        torsoR: g2 * 2.4, headR: Math.sin(tp * 3.1) * 5.2, headY: Math.sin(tp * 6.2) * 1.6,
        tailR: Math.sin(tp * 4.2) * 19, lLegR: 0, rLegR: 0,
        lArmR: -10 + g1 * 15, rArmR: 8 - g2 * 13
      };
      if (activeScene === "teppich" || activeScene === "boden") {
        pose.torsoR = -3.5 + g1 * 2.8; pose.lArmR = -16 + g1 * 16; pose.rArmR = 6 - g1 * 9;
      } else if (activeScene === "garten") {
        pose.torsoR = -3; pose.lArmR = -12 + Math.sin(tp * 2.4) * 10; pose.rArmR = 10 + g2 * 8;
      } else if (activeScene === "sofa") {
        pose.lArmR = -14 + g1 * 14; pose.rArmR = 12 - g2 * 10;
      } else if (activeScene === "schnee") {
        pose.torsoR = -4 - g1 * 4.5; pose.lArmR = -6 - g1 * 20; pose.rArmR = 10 + g1 * 10;
      } else if (activeScene === "flicken") {
        pose.headR = -6 + g2 * 3; pose.lArmR = -12 + Math.sin(tp * 5.4) * 11; pose.rArmR = 8;
      } else if (activeScene === "entruempelung") {
        pose.bodyY = Math.sin(tp * 3.4) * -5; pose.lArmR = -18 + g2 * 5; pose.rArmR = 18 - g2 * 5;
      }
      setRigPose(pose);
      if (elapsed >= TALK_MS) beginMoonwalk(ts);
    } else if (animMode === "capTip") {
      var cp = clamp01(elapsed / CAPTIP_MS), ce = easeInOut(cp);
      rotY = Math.sin(cp * Math.PI) * 16;
      setRigPose({
        bodyY: 0, torsoR: -ce * 4.5, headR: -ce * 7, tailR: -10 * ce,
        lLegR: -10 * ce, lLegSk: 7 * ce, rLegR: 8 * ce,
        lArmR: 12 * ce, rArmR: -24 * ce, rArmY: -8 * ce
      });
      if (cp >= 1) { animMode = "moonwalk"; modeStart = ts; fromX = curX; walkPhase = 0; }
    } else if (animMode === "moonwalk") {
      var mp = clamp01(elapsed / MOONWALK_MS);
      curX = fromX + (entryX - fromX) * easeInOut(mp);
      walkPhase += dt * 7.4;
      var cyc = walkPhase % (Math.PI * 2);
      var lPop = cyc < Math.PI ? Math.sin(cyc) : 0;
      var rPop = cyc >= Math.PI ? Math.sin(cyc - Math.PI) : 0;
      var sl = Math.cos(walkPhase);
      setRigPose({
        bodyY:  1.0 * Math.sin(walkPhase * 2), torsoR: -4.5 + sl * 2.0, headR: -6.5 - sl * 2.0, tailR: -14 + sl * 14,
        lLegR:  (-14 * lPop) + (13 * (1 - lPop) * Math.max(0, -sl)), lLegY: -6 * lPop, lLegSk: 9 * lPop - 4 * (1 - lPop),
        rLegR:  (-14 * rPop) + (13 * (1 - rPop) * Math.max(0,  sl)), rLegY: -6 * rPop, rLegSk: 9 * rPop - 4 * (1 - rPop),
        lArmR:  14 + sl * 12, rArmR: -20 - sl * 10, rArmY: -6
      });
      if (mp >= 1) finishAndSchedule();
    }

    actor.style.transform = "translate3d(" + curX.toFixed(1) + "px,0,0)";
    rig.turn.style.transform = "scaleX(" + facingDir + ") rotateY(" + rotY.toFixed(1) + "deg)";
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
  actor.querySelector("#cgCl6RigBox").addEventListener("click", function(){ if (animMode === "talk") beginMoonwalk(performance.now()); });
  callChip.addEventListener("click", function(){ startCorner(""); });

  function mount(){
    if (!document.body) return;
    upgradeFrame();
    applyLanguage(curLang);
    setTimeout(enforce95Percent, 450);
    setTimeout(enforce95Percent, 1600);
    setTimeout(releaseStuckSplashIfNeeded, 3200);
    document.body.appendChild(stage);
    document.body.appendChild(callChip);
    nextTimer = setTimeout(function(){ startCorner(""); }, FIRST_DELAY);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();