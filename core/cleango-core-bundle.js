/* Clean&Go Berlin - JS Bundle: cleango-core-bundle.js (v363) | 3 Module */

/* === MODULE: cleango-v269-upgrade.js === */
/* Clean&Go Berlin - Upgrade Runtime v269 (Klappbarer Rechner + Merinos Nr.1 + Exakte Breite) */
(function(){
  "use strict";
  if (window.__cgV269UpgradeActive) return;
  window.__cgV269UpgradeActive = true;

  /* ================= 1) 7 VORHER/NACHHER-TEPPICHE (NR.1 = MERINOS MASCHINELL) ================= */
  var SEVEN_SETS = [
    {
      title: "Maschineller Teppich (Merinos)",
      caption: "Maschineller Teppich (Merinos) \u00b7 Bio-Tiefenw\u00e4sche: Kaffeeflecken, Laufspuren & Grauschleier faserschonend entfernt \u2013 klare Creme-Bord\u00fcre und leuchtende Farben.",
      before: "./assets/ba/maschinell_vorher.webp?v=269",
      after:  "./assets/ba/maschinell_nachher.webp?v=269"
    },
    {
      title: "Perser- & Orientteppich",
      caption: "Perser- & Orientteppich \u00b7 Bio-Tiefenw\u00e4sche: Kaffeeflecken, Grauschleier & dunkle Laufspuren faserschonend entfernt \u2013 strahlende Farben und helle Fransen.",
      before: "./assets/ba/perser_vorher.webp",
      after:  "./assets/ba/perser_nachher.webp"
    },
    {
      title: "Hochflor- & Shaggyteppich",
      caption: "Hochflor- & Shaggyteppich \u00b7 Tiefenreinigung: Eingetretene Laufspuren & Schmutzflecken porentief beseitigt \u2013 der Hochflor ist wieder flauschig weich.",
      before: "./assets/ba/hochflor_vorher.webp",
      after:  "./assets/ba/hochflor_nachher.webp"
    },
    {
      title: "Designer- & Seidenteppich",
      caption: "Designer- & Seidenteppich \u00b7 Spezialpflege: Gro\u00dfe Flecken aus empfindlichen Seiden- und Designerfasern r\u00fcckstandslos gel\u00f6st \u2013 feiner Glanz und klare Struktur.",
      before: "./assets/ba/designer_vorher.webp",
      after:  "./assets/ba/designer_nachher.webp"
    },
    {
      title: "Wollteppich (100 % Wolle)",
      caption: "Wollteppich (100 % Wolle) \u00b7 Naturwoll-Pflegew\u00e4sche: Kaffee-, Rotweinflecken & Grauschleier faserschonend gel\u00f6st \u2013 geschmeidiger Flor mit nat\u00fcrlicher R\u00fcckfettung.",
      before: "./assets/ba/wolle_vorher.webp",
      after:  "./assets/ba/wolle_nachher.webp"
    },
    {
      title: "Berber- & Naturteppich",
      caption: "Berber- & Naturteppich \u00b7 Tiefenw\u00e4sche: Kaffeeflecken, Laufstra\u00dfen & graue Stellen porentief entfernt \u2013 heller, weicher Naturflor und saubere Fransen.",
      before: "./assets/ba/berber_vorher.webp",
      after:  "./assets/ba/berber_nachher.webp"
    },
    {
      title: "Kelim- & Flachgewebe",
      caption: "Kelim- & Flachgewebe \u00b7 Handw\u00e4sche mit Farbschutz: Grauschleier & Getr\u00e4nkeflecken sanft entfernt \u2013 leuchtende Naturfarben und frische Fransen.",
      before: "./assets/ba/kelim_vorher.webp",
      after:  "./assets/ba/kelim_nachher.webp"
    }
  ];

  /* Vor Core-Boot: localStorage auf neue Merinos-URLs (?v=269) & 7er-Reihenfolge synchronisieren */
  (function syncStoredBaSets7(){
    try {
      var norm = function(u){ return String(u || "").split("?")[0]; };
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        var raw = localStorage.getItem(k);
        if (!raw || raw.indexOf("\"baSets\"") === -1) continue;
        var obj = JSON.parse(raw);
        if (!obj || !Array.isArray(obj.baSets)) continue;
        var customExtra = obj.baSets.filter(function(x){
          if (!x || !x.before) return false;
          var nx = norm(x.before);
          return !SEVEN_SETS.some(function(s){ return norm(s.before) === nx; });
        });
        obj.baSets = SEVEN_SETS.slice().concat(customExtra);
        localStorage.setItem(k, JSON.stringify(obj));
      }
    } catch (_) {}
  })();

  var LABELS = {
    de: [
      { d: "Maschinell",        m: "Masch.",  cap: SEVEN_SETS[0].caption },
      { d: "Perser & Orient",   m: "Perser",  cap: SEVEN_SETS[1].caption },
      { d: "Hochflor & Shaggy", m: "Shaggy",  cap: SEVEN_SETS[2].caption },
      { d: "Designer & Seide",  m: "Seide",   cap: SEVEN_SETS[3].caption },
      { d: "Wollteppich",       m: "Wolle",   cap: SEVEN_SETS[4].caption },
      { d: "Berberteppich",     m: "Berber",  cap: SEVEN_SETS[5].caption },
      { d: "Kelim & Gewebe",    m: "Kelim",   cap: SEVEN_SETS[6].caption }
    ],
    tr: [
      { d: "Makine Hal\u0131s\u0131",     m: "Makine",  cap: "Makine Hal\u0131s\u0131 (Merinos) \u00b7 Bio derin y\u0131kama: Kahve lekeleri, y\u00fcr\u00fcme izleri ve gri toz tabakas\u0131 nazik\u00e7e ar\u0131nd\u0131r\u0131ld\u0131 \u2013 parlak krem kenarlar ve canl\u0131 renkler." },
      { d: "\u0130ran & El Dokuma", m: "\u0130ran",    cap: "\u0130ran & El Dokuma Hal\u0131 \u00b7 Bio derin y\u0131kama: Kahve lekeleri ve gri tabaka nazik\u00e7e temizlendi \u2013 canl\u0131 renkler ve parlak sa\u00e7aklar." },
      { d: "Shaggy Hal\u0131",       m: "Shaggy",  cap: "Shaggy & Uzun T\u00fcyl\u00fc Hal\u0131 \u00b7 Derin temizlik: Ayak izleri ve kirler tamamen giderildi \u2013 t\u00fcyler yeniden yumu\u015fac\u0131k." },
      { d: "\u0130pek & Tasar\u0131m",    m: "\u0130pek",    cap: "\u0130pek & Tasar\u0131m Hal\u0131 \u00b7 \u00d6zel bak\u0131m: Hassas liflerdeki lekeler iz b\u0131rakmadan temizlendi \u2013 do\u011fal parlakl\u0131k geri geldi." },
      { d: "Y\u00fcn Hal\u0131",          m: "Y\u00fcn",     cap: "Y\u00fcn Hal\u0131 (%100 Y\u00fcn) \u00b7 Do\u011fal y\u00fcn bak\u0131m y\u0131kamas\u0131: Kahve ve \u015farap lekeleri liflere zarar vermeden \u00e7\u00f6z\u00fcld\u00fc." },
      { d: "Berber Hal\u0131",       m: "Berber",  cap: "Berber & Do\u011fal Hal\u0131 \u00b7 Derin y\u0131kama: Kahve lekeleri ve koyu y\u00fcr\u00fcme izleri tamamen ar\u0131nd\u0131r\u0131ld\u0131, sa\u00e7aklar ayd\u0131nland\u0131." },
      { d: "Kilim & D\u00fcz Dokuma",  m: "Kilim",   cap: "Kilim & D\u00fcz Dokuma \u00b7 Renk korumal\u0131 el y\u0131kamas\u0131: Gri toz tabakas\u0131 ve lekeler giderildi, canl\u0131 renkler ortaya \u00e7\u0131kt\u0131." }
    ],
    en: [
      { d: "Machine-Woven",     m: "Mach.",   cap: "Machine-Woven Rug (Merinos) \u00b7 Bio deep wash: Coffee spills, traffic grime & grey haze gently lifted \u2013 bright ivory border and vivid colors restored." },
      { d: "Persian & Orient",  m: "Persian", cap: "Persian & Oriental Rug \u00b7 Bio deep wash: Coffee stains, grey haze & traffic marks gently removed \u2013 vivid colors and bright fringes." },
      { d: "Shaggy & High-Pile",m: "Shaggy",  cap: "High-Pile & Shaggy Rug \u00b7 Deep cleaning: Ground-in dirt & traffic lanes lifted from the base \u2013 plush, soft fibers restored." },
      { d: "Designer & Silk",   m: "Silk",    cap: "Designer & Silk Rug \u00b7 Specialist hand care: Tough stains removed safely from delicate fibers \u2013 fine sheen restored." },
      { d: "Wool Rug",          m: "Wool",    cap: "100% Pure Wool Rug \u00b7 Natural wool care wash: Coffee, red wine & dull traffic grime removed while keeping fibers supple." },
      { d: "Berber Rug",        m: "Berber",  cap: "Moroccan Berber Rug \u00b7 Deep wash: Spilled coffee, footprints & dingy areas thoroughly cleaned with bright white fringes." },
      { d: "Kilim & Flatweave", m: "Kilim",   cap: "Handwoven Kilim Rug \u00b7 Color-safe hand wash: Grey dust film & drink stains lifted \u2013 rich geometric colors refreshed." }
    ]
  };

  function getLangShort(){
    var l = String(document.documentElement.getAttribute("lang") || window.__cgCurrentLang || "de").toLowerCase().slice(0, 2);
    return (l === "tr" || l === "en") ? l : "de";
  }

  var baAnimTimer = 0;
  function triggerSmoothBaTransition(){
    var stage = document.getElementById("cgBaStage");
    var cap   = document.getElementById("cgBaCaption");
    if (!stage) return;
    if (baAnimTimer) clearTimeout(baAnimTimer);
    stage.classList.remove("cg-ba-entering");
    stage.classList.add("cg-ba-switching");
    if (cap) cap.classList.add("cg-ba-cap-out");
    baAnimTimer = setTimeout(function(){
      stage.classList.remove("cg-ba-switching");
      void stage.offsetWidth;
      stage.classList.add("cg-ba-entering");
      if (cap) cap.classList.remove("cg-ba-cap-out");
      baAnimTimer = setTimeout(function(){
        stage.classList.remove("cg-ba-entering");
        baAnimTimer = 0;
      }, 560);
    }, 115);
  }

  function wireBaSmoothAnim(){
    var wrap = document.getElementById("cgBaTabs");
    if (!wrap || wrap.dataset.v269AnimWired === "1") return;
    wrap.dataset.v269AnimWired = "1";
    wrap.addEventListener("click", function(e){
      var btn = e.target && e.target.closest ? e.target.closest("button.cat-tab[data-baidx]") : null;
      if (!btn || btn.classList.contains("is-active")) return;
      triggerSmoothBaTransition();
    }, true);
  }

  var patchingTabs = false;
  function formatBaTabsAndCaption(){
    if (patchingTabs) return;
    var wrap = document.getElementById("cgBaTabs");
    if (!wrap) return;
    var btns = wrap.querySelectorAll("button.cat-tab[data-baidx]");
    if (!btns.length) return;
    var lang = getLangShort();
    var list = LABELS[lang] || LABELS.de;
    patchingTabs = true;
    try {
      var activeIdx = 0;
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        var idx = parseInt(b.getAttribute("data-baidx"), 10);
        if (b.classList.contains("is-active")) activeIdx = idx;
        var entry = list[idx];
        if (!entry) continue;
        var curDesk = b.querySelector(".cg-ba-lbl-desk");
        var curMob  = b.querySelector(".cg-ba-lbl-mob");
        if (!curDesk || !curMob || curDesk.textContent !== entry.d || curMob.textContent !== entry.m) {
          b.innerHTML = "<span class=\"cg-ba-lbl-desk\">" + entry.d + "</span><span class=\"cg-ba-lbl-mob\">" + entry.m + "</span>";
        }
        b.title = entry.d;
      }
      var activeEntry = list[activeIdx];
      var capEl = document.getElementById("cgBaCaption");
      if (activeEntry && capEl) {
        if (capEl.textContent !== activeEntry.cap || capEl.children.length > 0) {
          capEl.textContent = activeEntry.cap;
        }
      }
    } finally {
      patchingTabs = false;
    }
  }

  function cleanContractHeadBreaks(){
    var brs = document.querySelectorAll(".cg-pt-doc-head br");
    for (var i = 0; i < brs.length; i++) { try { brs[i].remove(); } catch (_) {} }
  }

  /* ================= 2) ZEBRA-ROLLOS & JALOUSIEN (KLAPPBARER RECHNER + EXAKTE BREITE) ================= */
  var ZB_STORE_KEY = "cg_v267_zebra_cfg";
  var calcIsOpen = false;

  var ZEBRA_I18N = {
    de: {
      badge: "BALD VERF\u00dcGBAR \u00b7 BERLIN",
      title: "Zebra-Rollos, Jalousien & Plissees",
      sub: "Schonende Ultraschall- & Bio-Spezialreinigung gegen Staub, Pollen, K\u00fcchenfett & Nikotin \u2013 inklusive Abholung und Lieferung in ganz Berlin.",
      p1: "Zebra-Rollos \u00b7 streifenfrei",
      p2: "Jalousien & Plissees \u00b7 rein",
      perks: ["\u2728 Ultraschall", "\ud83d\ude90 Abholung Berlin", "\ud83d\udce6 Selbst-Abbau"],
      note: "Hinweis: Aus versicherungstechnischen Gr\u00fcnden erfolgt der Aus- und Einbau durch den Kunden \u2013 wir holen die abmontierten Rollos/Jalousien bequem ab und liefern sie frisch gereinigt zur\u00fcck.",
      calcTitle: "Ma\u00df- & Anfragerechner",
      calcTag: "Bald verf\u00fcgbar",
      btnOpen: "\u00d6ffnen", btnClose: "Schlie\u00dfen",
      lblType: "Rollo- / Jalousie-Art",
      types: [
        { id: "zebra",   name: "Zebra- / Doppelrollo",       rate: 0 },
        { id: "alu",     name: "Alu- / Kunststoff-Jalousie", rate: 0 },
        { id: "plissee", name: "Plissee / Faltstore",        rate: 0 },
        { id: "holz",    name: "Holz- / Lamellenjalousie",   rate: 0 }
      ],
      lblW: "Breite (cm)", lblH: "H\u00f6he (cm)", lblQty: "St\u00fcck",
      phW: "cm", phH: "cm", phQty: "Stk.",
      resNoPriceMeta: "Preise folgen zum Start",
      resNoPriceVal:  "Preis auf Anfrage",
      resEnterPrompt: "Ma\u00dfe eingeben f\u00fcr Richtpreis",
      resMetaPrice:   "Unverbindlicher Richtpreis",
      cta: "Unverbindlich per WhatsApp vormerken",
      waIntro: "Hallo Clean&Go Berlin Team, ich m\u00f6chte mich f\u00fcr die bald verf\u00fcgbare Zebra-Rollo / Jalousien-Reinigung vormerken (abmontiert \u00fcbergeben):"
    },
    tr: {
      badge: "YAKINDA H\u0130ZMETTE \u00b7 BERL\u0130N",
      title: "Zebra Perde, Jaluzi & Plise",
      sub: "Toz, polen, mutfak ya\u011f\u0131 ve nikotine kar\u015f\u0131 hassas ultrasonik & bio y\u0131kama \u2013 Berlin genelinde kap\u0131dan al\u0131m ve teslimat.",
      p1: "Zebra & Stor \u00b7 izsiz",
      p2: "Jaluzi & Plise \u00b7 tertemiz",
      perks: ["\u2728 Ultrasonik", "\ud83d\ude90 Berlin Al\u0131m", "\ud83d\udce6 S\u00f6k\u00fcl\u00fc Teslim"],
      note: "Bilgi: Sigorta ko\u015fullar\u0131 gere\u011fi s\u00f6kme ve geri takma i\u015flemi m\u00fc\u015fteri taraf\u0131ndan yap\u0131l\u0131r \u2013 s\u00f6k\u00fclm\u00fc\u015f perdelerinizi kap\u0131n\u0131zdan al\u0131p tertemiz teslim ediyoruz.",
      calcTitle: "\u00d6l\u00e7\u00fc & Talep Hesaplay\u0131c\u0131",
      calcTag: "Yak\u0131nda",
      btnOpen: "A\u00e7", btnClose: "Kapat",
      lblType: "Perde / Jaluzi T\u00fcr\u00fc",
      types: [
        { id: "zebra",   name: "Zebra / Stor Perde",       rate: 0 },
        { id: "alu",     name: "Al\u00fcminyum / PVC Jaluzi", rate: 0 },
        { id: "plissee", name: "Plise Perde",              rate: 0 },
        { id: "holz",    name: "Ah\u015fap / Dikey Jaluzi",   rate: 0 }
      ],
      lblW: "Geni\u015flik (cm)", lblH: "Y\u00fckseklik (cm)", lblQty: "Adet",
      phW: "cm", phH: "cm", phQty: "Adet",
      resNoPriceMeta: "Fiyatlar a\u00e7\u0131l\u0131\u015fta a\u00e7\u0131klanacak",
      resNoPriceVal:  "Fiyat teklif ile",
      resEnterPrompt: "Fiyat i\u00e7in \u00f6l\u00e7\u00fc girin",
      resMetaPrice:   "Tahmini \u00f6n fiyat",
      cta: "WhatsApp ile \u00f6n kay\u0131t olu\u015ftur",
      waIntro: "Merhaba Clean&Go Berlin, yak\u0131nda ba\u015flayacak Zebra Perde / Jaluzi y\u0131kama hizmeti i\u00e7in \u00f6n kay\u0131t yapt\u0131rmak istiyorum (s\u00f6k\u00fclm\u00fc\u015f teslim):"
    },
    en: {
      badge: "AVAILABLE SOON \u00b7 BERLIN",
      title: "Zebra Blinds, Venetian & Plissees",
      sub: "Gentle ultrasonic & bio specialist cleaning against dust, pollen, grease & nicotine \u2013 including pickup and delivery across Berlin.",
      p1: "Zebra Blinds \u00b7 streak-free",
      p2: "Venetian & Plissee \u00b7 spotless",
      perks: ["\u2728 Ultrasonic", "\ud83d\ude90 Berlin Pickup", "\ud83d\udce6 Self-Unmount"],
      note: "Note: For insurance reasons, removal and re-hanging are carried out by the customer \u2013 we collect your unmounted blinds and return them freshly cleaned.",
      calcTitle: "Size & Inquiry Calculator",
      calcTag: "Available soon",
      btnOpen: "Open", btnClose: "Close",
      lblType: "Blind / Shade Type",
      types: [
        { id: "zebra",   name: "Zebra / Dual Roller Blind", rate: 0 },
        { id: "alu",     name: "Alu / PVC Venetian Blind",  rate: 0 },
        { id: "plissee", name: "Pleated Shade / Plissee",   rate: 0 },
        { id: "holz",    name: "Wood / Vertical Blinds",    rate: 0 }
      ],
      lblW: "Width (cm)", lblH: "Height (cm)", lblQty: "Qty",
      phW: "cm", phH: "cm", phQty: "Pcs",
      resNoPriceMeta: "Pricing follows at launch",
      resNoPriceVal:  "Price on request",
      resEnterPrompt: "Enter size for estimate",
      resMetaPrice:   "Estimated price",
      cta: "Pre-register via WhatsApp",
      waIntro: "Hello Clean&Go Berlin, I would like to pre-register for the upcoming Zebra Blinds / Venetian cleaning service (handed over unmounted):"
    }
  };

  function loadZebraOverride(){
    try {
      var raw = localStorage.getItem(ZB_STORE_KEY);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      return (obj && typeof obj === "object") ? obj : null;
    } catch (_) { return null; }
  }
  function saveZebraOverride(obj){
    try { localStorage.setItem(ZB_STORE_KEY, JSON.stringify(obj)); } catch (_) {}
  }

  function getActiveZebraConfig(){
    var lang = getLangShort();
    var base = ZEBRA_I18N[lang] || ZEBRA_I18N.de;
    var ov   = loadZebraOverride() || {};
    var useTextOv = (lang === "de") || !!ov.applyTextsAllLangs;
    var types = base.types.map(function(bt, i){
      var ot = (Array.isArray(ov.types) && ov.types[i]) ? ov.types[i] : null;
      var rate = (ot && !isNaN(parseFloat(ot.rate))) ? Math.max(0, parseFloat(ot.rate)) : 0;
      var nm   = (useTextOv && ot && ot.name && ot.name.trim()) ? ot.name.trim() : bt.name;
      return { id: bt.id, name: nm, rate: rate };
    });
    var perks = base.perks.slice();
    if (useTextOv && Array.isArray(ov.perks)) {
      for (var p = 0; p < 3; p++) { if (ov.perks[p] && ov.perks[p].trim()) perks[p] = ov.perks[p].trim(); }
    }
    return {
      visible: ov.visible !== false,
      showPrices: !!ov.showPrices,
      minArea: (!isNaN(parseFloat(ov.minArea)) && parseFloat(ov.minArea) > 0) ? parseFloat(ov.minArea) : 1.0,
      badge: (useTextOv && ov.badge) ? ov.badge : base.badge,
      title: (useTextOv && ov.title) ? ov.title : base.title,
      sub:   (useTextOv && ov.sub)   ? ov.sub   : base.sub,
      note:  (useTextOv && ov.note)  ? ov.note  : base.note,
      p1:    (useTextOv && ov.p1)    ? ov.p1    : base.p1,
      p2:    (useTextOv && ov.p2)    ? ov.p2    : base.p2,
      img1:  (ov.img1 && ov.img1.trim()) ? ov.img1.trim() : "./assets/services/zebra_rollo.webp?v=430",
      img2:  (ov.img2 && ov.img2.trim()) ? ov.img2.trim() : "./assets/services/jalousie_plissee.webp?v=269",
      perks: perks,
      calcTitle: (useTextOv && ov.calcTitle) ? ov.calcTitle : base.calcTitle,
      calcTag:   (useTextOv && ov.calcTag)   ? ov.calcTag   : base.calcTag,
      btnOpen: base.btnOpen, btnClose: base.btnClose,
      lblType: base.lblType, lblW: base.lblW, lblH: base.lblH, lblQty: base.lblQty,
      phW: base.phW, phH: base.phH, phQty: base.phQty,
      types: types,
      resNoPriceMeta: base.resNoPriceMeta,
      resNoPriceVal:  base.resNoPriceVal,
      resEnterPrompt: base.resEnterPrompt,
      resMetaPrice:   base.resMetaPrice,
      cta: (useTextOv && ov.cta) ? ov.cta : base.cta,
      waIntro: base.waIntro
    };
  }

  /* Exakte Rahmenbreite & Eckenradius der echten Vorher/Nachher-Box darueber uebernehmen */
  function findUpperBaFrame(){
    var stage = document.getElementById("cgBaStage");
    if (!stage) return null;
    var sec  = stage.closest("section");
    var tabs = document.getElementById("cgBaTabs");
    var cap  = document.getElementById("cgBaCaption");
    var vw   = document.documentElement.clientWidth || window.innerWidth || 1200;
    var bestBordered = null;
    var bestNarrow   = null;
    var el = stage.parentElement;
    while (el && el !== sec && el !== document.body && el !== document.documentElement) {
      var rect = el.getBoundingClientRect();
      var cs   = window.getComputedStyle(el);
      var hasCap = (!cap || el.contains(cap));
      var hasTabs = (!tabs || el.contains(tabs));
      if (hasCap && rect.width >= 240) {
        var bw = (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.borderRightWidth) || 0);
        var br = parseFloat(cs.borderTopLeftRadius) || 0;
        if (rect.width < vw - 6) bestNarrow = el;
        if (hasTabs && (bw > 0 || br >= 10) && rect.width < vw - 2) bestBordered = el;
      }
      el = el.parentElement;
    }
    return bestBordered || bestNarrow || stage.parentElement;
  }
  var zbRoAttached = false;
  function syncZebraWidthToUpperFrame(){
    var sec = document.getElementById("cgZebraPromoSec");
    if (!sec) return;
    var shell = sec.querySelector(".cg-zb-shell");
    var card  = sec.querySelector(".cg-zb-card");
    var refFrame = findUpperBaFrame();
    if (!shell || !refFrame) return;
    var rect = refFrame.getBoundingClientRect();
    var vw   = document.documentElement.clientWidth || window.innerWidth || 1200;
    var w    = Math.round(rect.width);
    if (w >= 240 && w <= vw) {
      shell.style.setProperty("width", w + "px", "important");
      shell.style.setProperty("max-width", w + "px", "important");
      shell.style.setProperty("margin-left", "auto", "important");
      shell.style.setProperty("margin-right", "auto", "important");
    }
    if (card) {
      var br = window.getComputedStyle(refFrame).borderRadius;
      if (br && br !== "0px") card.style.borderRadius = br;
    }
    if (!zbRoAttached && typeof ResizeObserver !== "undefined") {
      zbRoAttached = true;
      try { new ResizeObserver(syncZebraWidthToUpperFrame).observe(refFrame); } catch (_) {}
    }
  }

  function syncCalcToggleUi(){
    var box = document.getElementById("cgZbCalcBox");
    var trig = document.getElementById("cgZbCalcTrigger");
    var lbl = document.getElementById("cgZbToggleTxt");
    var cfg = getActiveZebraConfig();
    if (box) box.classList.toggle("is-open", calcIsOpen);
    if (trig) trig.setAttribute("aria-expanded", calcIsOpen ? "true" : "false");
    if (lbl) lbl.textContent = calcIsOpen ? cfg.btnClose : cfg.btnOpen;
  }

  function calcZebraNow(){
    var sec = document.getElementById("cgZebraPromoSec");
    if (!sec) return;
    var cfg = getActiveZebraConfig();
    var typeSel = document.getElementById("cgZbType");
    var wIn     = document.getElementById("cgZbW");
    var hIn     = document.getElementById("cgZbH");
    var qtyIn   = document.getElementById("cgZbQty");
    var metaEl  = document.getElementById("cgZbAreaTxt");
    var valEl   = document.getElementById("cgZbPriceTxt");
    var waBtn   = document.getElementById("cgZbWaBtn");
    if (!typeSel || !wIn || !hIn || !qtyIn) return;

    var typeIdx = parseInt(typeSel.value, 10) || 0;
    var tObj = cfg.types[typeIdx] || cfg.types[0];
    var rawW = parseFloat(wIn.value);
    var rawH = parseFloat(hIn.value);
    var rawQ = parseInt(qtyIn.value, 10);
    var hasDims = (!isNaN(rawW) && rawW > 0 && !isNaN(rawH) && rawH > 0);
    var qty = (!isNaN(rawQ) && rawQ > 0) ? Math.min(30, rawQ) : 1;
    var hasPrice = cfg.showPrices && tObj.rate > 0;

    if (hasPrice) {
      if (hasDims) {
        var w = Math.max(20, Math.min(600, rawW));
        var h = Math.max(20, Math.min(450, rawH));
        var totalArea = Math.max(cfg.minArea, (w / 100) * (h / 100)) * qty;
        var totalPrice = Math.round(totalArea * tObj.rate * 100) / 100;
        var priceStr = totalPrice.toFixed(2).replace(".", ",") + " \u20ac";
        if (metaEl) metaEl.textContent = cfg.resMetaPrice;
        if (valEl)  valEl.textContent  = "ca. " + priceStr;
        if (waBtn) {
          var msgP = cfg.waIntro + "\n\u2022 " + tObj.name + "\n\u2022 " + qty + "x (" + w + " \u00d7 " + h + " cm)\n\u2022 Richtpreis: ca. " + priceStr;
          waBtn.href = "https://wa.me/4917687450322?text=" + encodeURIComponent(msgP);
        }
      } else {
        if (metaEl) metaEl.textContent = cfg.resEnterPrompt;
        if (valEl)  valEl.textContent  = String(tObj.rate).replace(".", ",") + " \u20ac/m\u00b2";
        if (waBtn) {
          waBtn.href = "https://wa.me/4917687450322?text=" + encodeURIComponent(cfg.waIntro + "\n\u2022 " + tObj.name);
        }
      }
    } else {
      if (metaEl) metaEl.textContent = cfg.resNoPriceMeta;
      if (valEl)  valEl.textContent  = cfg.resNoPriceVal;
      if (waBtn) {
        var lines = [cfg.waIntro, "\u2022 " + tObj.name];
        if (hasDims) lines.push("\u2022 " + qty + "x (" + Math.round(rawW) + " \u00d7 " + Math.round(rawH) + " cm)");
        else if (!isNaN(rawQ) && rawQ > 0) lines.push("\u2022 Menge: " + qty + " Stk.");
        waBtn.href = "https://wa.me/4917687450322?text=" + encodeURIComponent(lines.join("\n"));
      }
    }
  }

  function renderZebraSection(){
    var sec = document.getElementById("cgZebraPromoSec");
    if (!sec) return;
    var cfg = getActiveZebraConfig();
    sec.classList.toggle("is-sup-hidden", !cfg.visible && !isSupervisorActive());
    sec.style.opacity = (!cfg.visible && isSupervisorActive()) ? "0.52" : "";

    var setT = function(id, val){ var e = document.getElementById(id); if (e) e.textContent = val; };
    setT("cgZbBadgeTxt", cfg.badge);
    setT("cgZbTitle", cfg.title);
    setT("cgZbSub", cfg.sub);
    setT("cgZbNote", cfg.note);
    setT("cgZbCap1", cfg.p1);
    setT("cgZbCap2", cfg.p2);
    setT("cgZbCalcTitle", cfg.calcTitle);
    setT("cgZbCalcTag", cfg.calcTag);
    setT("cgZbLblType", cfg.lblType);
    setT("cgZbLblW", cfg.lblW);
    setT("cgZbLblH", cfg.lblH);
    setT("cgZbLblQty", cfg.lblQty);
    setT("cgZbWaTxt", cfg.cta);
    syncCalcToggleUi();

    var wIn = document.getElementById("cgZbW"), hIn = document.getElementById("cgZbH"), qIn = document.getElementById("cgZbQty");
    if (wIn) wIn.placeholder = cfg.phW;
    if (hIn) hIn.placeholder = cfg.phH;
    if (qIn) qIn.placeholder = cfg.phQty;

    var wireImg = function(imgId, src){
      var im = document.getElementById(imgId);
      if (!im) return;
      var box = im.parentElement;
      if (im.getAttribute("src") !== src) {
        if (box) box.classList.remove("is-fallback");
        im.src = src;
      }
      im.onerror = function(){ if (box) box.classList.add("is-fallback"); };
      im.onload  = function(){ if (box) box.classList.remove("is-fallback"); };
      if (im.complete && im.naturalWidth === 0 && box) box.classList.add("is-fallback");
    };
    wireImg("cgZbImg1", cfg.img1);
    wireImg("cgZbImg2", cfg.img2);

    var perksEl = document.getElementById("cgZbPerks");
    if (perksEl) {
      perksEl.innerHTML = cfg.perks.slice(0, 3).map(function(p){ return "<span class=\"cg-zb-perk\" title=\"" + p.replace(/"/g, "&quot;") + "\">" + p + "</span>"; }).join("");
    }
    var sel = document.getElementById("cgZbType");
    if (sel) {
      var keep = sel.value || "0";
      sel.innerHTML = cfg.types.map(function(t, idx){
        var lbl = (cfg.showPrices && t.rate > 0) ? (t.name + " (" + String(t.rate).replace(".", ",") + " \u20ac/m\u00b2)") : t.name;
        return "<option value=\"" + idx + "\">" + lbl + "</option>";
      }).join("");
      sel.value = keep;
    }
    calcZebraNow();
    syncZebraWidthToUpperFrame();
  }

  function mountZebraSection(){
    if (document.getElementById("cgZebraPromoSec")) { renderZebraSection(); return; }
    var baStage = document.getElementById("cgBaStage") || document.getElementById("cgBaCaption");
    if (!baStage) return;
    var baSection = baStage.closest("section") || baStage.closest("[id*=\"ergebnisse\" i], [id*=\"vorher\" i]") || baStage.parentElement;
    if (!baSection || !baSection.parentNode) return;

    var sec = document.createElement("section");
    sec.id = "cgZebraPromoSec";
    sec.className = "cg-zebra-standalone";
    sec.setAttribute("aria-labelledby", "cgZbTitle");
    sec.innerHTML = "" +
      "<div class=\"cg-zb-shell\">" +
        "<div class=\"cg-zb-card\">" +
          "<div class=\"cg-zb-toprow\">" +
            "<span class=\"cg-zb-badge\"><span class=\"cg-zb-dot\"></span><span id=\"cgZbBadgeTxt\"></span></span>" +
            "<button type=\"button\" class=\"cg-zb-sup-btn\" id=\"cgZbSupEditBtn\">\u270f\ufe0f Bereich &amp; Preise bearbeiten</button>" +
          "</div>" +
          "<h2 class=\"cg-zb-title\" id=\"cgZbTitle\"></h2>" +
          "<p class=\"cg-zb-sub\" id=\"cgZbSub\"></p>" +
          "<div class=\"cg-zb-stack\">" +
            "<div class=\"cg-zb-photos\">" +
              "<figure class=\"cg-zb-fig\"><div class=\"cg-zb-imgbox\"><img id=\"cgZbImg1\" src=\"./assets/services/zebra_rollo.webp?v=430\" alt=\"Zebra-Rollo Reinigung Berlin\" loading=\"lazy\" decoding=\"async\"><div class=\"cg-zb-img-ph\"><span style=\"font-size:22px\">\ud83e\ude9f</span><span>Zebra-Rollos</span></div></div><figcaption class=\"cg-zb-figcap\" id=\"cgZbCap1\"></figcaption></figure>" +
              "<figure class=\"cg-zb-fig\"><div class=\"cg-zb-imgbox\"><img id=\"cgZbImg2\" src=\"./assets/services/jalousie_plissee.webp?v=269\" alt=\"Jalousien und Plissee Reinigung Berlin\" loading=\"lazy\" decoding=\"async\"><div class=\"cg-zb-img-ph\"><span style=\"font-size:22px\">\u2728</span><span>Jalousien &amp; Plissees</span></div></div><figcaption class=\"cg-zb-figcap\" id=\"cgZbCap2\"></figcaption></figure>" +
            "</div>" +
            "<div class=\"cg-zb-perks\" id=\"cgZbPerks\"></div>" +
            "<div class=\"cg-zb-note\" id=\"cgZbNote\"></div>" +
            "<div class=\"cg-zb-calc\" id=\"cgZbCalcBox\">" +
              "<button type=\"button\" class=\"cg-zb-calc-trigger\" id=\"cgZbCalcTrigger\" aria-expanded=\"false\" aria-controls=\"cgZbCalcBody\">" +
                "<span class=\"cg-zb-trig-left\"><span class=\"cg-zb-trig-ico\">\ud83d\udcd0</span><span class=\"cg-zb-trig-title\" id=\"cgZbCalcTitle\"></span></span>" +
                "<span class=\"cg-zb-trig-right\"><span class=\"cg-zb-calc-tag\" id=\"cgZbCalcTag\"></span><span class=\"cg-zb-toggle-pill\"><span id=\"cgZbToggleTxt\"></span><span class=\"cg-zb-chev\">\u25be</span></span></span>" +
              "</button>" +
              "<div class=\"cg-zb-calc-body\" id=\"cgZbCalcBody\"><div class=\"cg-zb-calc-inner\"><div class=\"cg-zb-calc-pad\">" +
                "<div class=\"cg-zb-form-grid\">" +
                  "<div class=\"cg-zb-fld cg-zb-fld-type\"><label for=\"cgZbType\" id=\"cgZbLblType\"></label><select id=\"cgZbType\"></select></div>" +
                  "<div class=\"cg-zb-fld\"><label for=\"cgZbW\" id=\"cgZbLblW\"></label><input id=\"cgZbW\" type=\"number\" min=\"20\" max=\"600\" step=\"5\" value=\"\" placeholder=\"cm\"></div>" +
                  "<div class=\"cg-zb-fld\"><label for=\"cgZbH\" id=\"cgZbLblH\"></label><input id=\"cgZbH\" type=\"number\" min=\"20\" max=\"450\" step=\"5\" value=\"\" placeholder=\"cm\"></div>" +
                  "<div class=\"cg-zb-fld\"><label for=\"cgZbQty\" id=\"cgZbLblQty\"></label><input id=\"cgZbQty\" type=\"number\" min=\"1\" max=\"30\" step=\"1\" value=\"\" placeholder=\"Stk.\"></div>" +
                "</div>" +
                "<div class=\"cg-zb-foot-grid\">" +
                  "<div class=\"cg-zb-res\"><div class=\"cg-zb-res-meta\" id=\"cgZbAreaTxt\"></div><div class=\"cg-zb-res-val\" id=\"cgZbPriceTxt\"></div></div>" +
                  "<a id=\"cgZbWaBtn\" class=\"cg-zb-cta\" href=\"https://wa.me/4917687450322\" target=\"_blank\" rel=\"noopener noreferrer\"><span>\ud83d\udcac</span><span id=\"cgZbWaTxt\"></span></a>" +
                "</div>" +
              "</div></div></div>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>";

    baSection.parentNode.insertBefore(sec, baSection.nextSibling);
    var trig = document.getElementById("cgZbCalcTrigger");
    if (trig) {
      trig.addEventListener("click", function(){
        calcIsOpen = !calcIsOpen;
        syncCalcToggleUi();
      });
    }
    ["cgZbType", "cgZbW", "cgZbH", "cgZbQty"].forEach(function(id){
      var el = document.getElementById(id);
      if (el) { el.addEventListener("input", calcZebraNow); el.addEventListener("change", calcZebraNow); }
    });
    var supBtn = document.getElementById("cgZbSupEditBtn");
    if (supBtn) supBtn.addEventListener("click", openZebraSupervisorModal);
    renderZebraSection();
  }

  /* ================= 3) SUPERVISOR-STATUS & VOLLER EDITOR FUER ZEBRA-BEREICH ================= */
  function isSupervisorActive(){
    try {
      if (document.body.classList.contains("cg-edit-mode") || document.body.classList.contains("is-supervisor")) return true;
      var lb = document.getElementById("cgLiveBar");
      if (lb && window.getComputedStyle(lb).display !== "none" && window.getComputedStyle(lb).visibility !== "hidden" && lb.getBoundingClientRect().width > 0) return true;
      var sm = document.getElementById("cgSupervisorModal");
      if (sm && (sm.classList.contains("is-open") || sm.classList.contains("open"))) return true;
      if (window.__cgSupLoggedIn === true || window.__cgRole === "supervisor") return true;
    } catch (_) {}
    return false;
  }

  function syncSupervisorUi(){
    var active = isSupervisorActive();
    document.documentElement.classList.toggle("cg-v269-sup-active", active);
    var sec = document.getElementById("cgZebraPromoSec");
    if (sec) {
      var cfg = getActiveZebraConfig();
      sec.classList.toggle("is-sup-hidden", !cfg.visible && !active);
      sec.style.opacity = (!cfg.visible && active) ? "0.52" : "";
    }
    var sm = document.getElementById("cgSupervisorModal");
    if (sm && !document.getElementById("cgZbSupModalEntry")) {
      var host = sm.querySelector(".modal-body, .sup-body, .cg-modal-body, .modal-box, .modal-content") || sm;
      if (host) {
        var bar = document.createElement("div");
        bar.id = "cgZbSupModalEntry";
        bar.className = "cg-zbs-sup-entry";
        bar.innerHTML = "<div><strong>\ud83e\ude9f Zebra-Rollos, Jalousien &amp; Plissees</strong><span>Texte, Fotos, Vorteile, Sichtbarkeit &amp; m\u00b2-Preise verwalten</span></div>" +
                        "<button type=\"button\" class=\"cg-zbs-btn cg-zbs-btn-save\" id=\"cgZbSupOpenFromModal\">Bearbeiten</button>";
        host.insertBefore(bar, host.firstChild);
        var ob = document.getElementById("cgZbSupOpenFromModal");
        if (ob) ob.addEventListener("click", openZebraSupervisorModal);
      }
    }
  }

  function ensureZebraSupervisorModal(){
    var m = document.getElementById("cgZbSupModal");
    if (m) return m;
    m = document.createElement("div");
    m.id = "cgZbSupModal";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML = "" +
      "<div class=\"cg-zbs-box\">" +
        "<div class=\"cg-zbs-hd\"><h4>\ud83e\ude9f Supervisor-Editor: Zebra-Rollos &amp; Jalousien</h4><button type=\"button\" class=\"cg-zbs-close\" id=\"cgZbsClose\">&times;</button></div>" +
        "<div class=\"cg-zbs-grid\">" +
          "<label class=\"cg-zbs-chk\"><input type=\"checkbox\" id=\"cgZbsVisible\"> Bereich f\u00fcr Besucher sichtbar</label>" +
          "<label class=\"cg-zbs-chk\"><input type=\"checkbox\" id=\"cgZbsShowPrices\"> Preise im Rechner anzeigen (ab > 0 \u20ac)</label>" +
          "<div class=\"cg-zbs-fld\"><label>Badge</label><input id=\"cgZbsBadge\" type=\"text\"></div>" +
          "<div class=\"cg-zbs-fld\"><label>Rechner-Badge</label><input id=\"cgZbsCalcTag\" type=\"text\"></div>" +
          "<div class=\"cg-zbs-fld cg-zbs-full\"><label>\u00dcberschrift (einzeilig)</label><input id=\"cgZbsTitle\" type=\"text\"></div>" +
          "<div class=\"cg-zbs-fld cg-zbs-full\"><label>Beschreibung</label><textarea id=\"cgZbsSub\" rows=\"2\"></textarea></div>" +
          "<div class=\"cg-zbs-fld cg-zbs-full\"><label>Hinweis-Zeile (Selbst-Abbau)</label><textarea id=\"cgZbsNote\" rows=\"2\"></textarea></div>" +
          "<div class=\"cg-zbs-fld\"><label>Vorteil 1</label><input id=\"cgZbsPerk1\" type=\"text\"></div>" +
          "<div class=\"cg-zbs-fld\"><label>Vorteil 2</label><input id=\"cgZbsPerk2\" type=\"text\"></div>" +
          "<div class=\"cg-zbs-fld\"><label>Vorteil 3</label><input id=\"cgZbsPerk3\" type=\"text\"></div>" +
          "<div class=\"cg-zbs-fld\"><label>Mindestfl\u00e4che/Stk. (m\u00b2)</label><input id=\"cgZbsMinArea\" type=\"number\" step=\"0.1\" min=\"0.5\" max=\"5\"></div>" +
          "<div class=\"cg-zbs-fld\"><label>Foto 1 Pfad / URL + Upload</label><input id=\"cgZbsImg1\" type=\"text\"><input id=\"cgZbsFile1\" type=\"file\" accept=\"image/*\"></div>" +
          "<div class=\"cg-zbs-fld\"><label>Foto 2 Pfad / URL + Upload</label><input id=\"cgZbsImg2\" type=\"text\"><input id=\"cgZbsFile2\" type=\"file\" accept=\"image/*\"></div>" +
          "<div class=\"cg-zbs-fld\"><label>Bildtext Foto 1</label><input id=\"cgZbsCap1\" type=\"text\"></div>" +
          "<div class=\"cg-zbs-fld\"><label>Bildtext Foto 2</label><input id=\"cgZbsCap2\" type=\"text\"></div>" +
          "<div class=\"cg-zbs-fld cg-zbs-full\"><label>Typen &amp; m\u00b2-Preise (\u20ac/m\u00b2 \u2013 0 = kein Preis):</label><div id=\"cgZbsTypesHost\"></div></div>" +
          "<div class=\"cg-zbs-fld\"><label>Rechner-Titel</label><input id=\"cgZbsCalcTitle\" type=\"text\"></div>" +
          "<div class=\"cg-zbs-fld\"><label>WhatsApp-Button-Text</label><input id=\"cgZbsCta\" type=\"text\"></div>" +
        "</div>" +
        "<div class=\"cg-zbs-acts\">" +
          "<button type=\"button\" class=\"cg-zbs-btn cg-zbs-btn-reset\" id=\"cgZbsReset\">Standard wiederherstellen</button>" +
          "<button type=\"button\" class=\"cg-zbs-btn cg-zbs-btn-cancel\" id=\"cgZbsCancel\">Abbrechen</button>" +
          "<button type=\"button\" class=\"cg-zbs-btn cg-zbs-btn-save\" id=\"cgZbsSave\">Speichern &amp; \u00dcbernehmen</button>" +
        "</div>" +
      "</div>";
    document.body.appendChild(m);

    var closeFn = function(){ m.classList.remove("is-open"); };
    document.getElementById("cgZbsClose").addEventListener("click", closeFn);
    document.getElementById("cgZbsCancel").addEventListener("click", closeFn);
    m.addEventListener("click", function(e){ if (e.target === m) closeFn(); });

    var wireFile = function(fileId, inputId){
      var fi = document.getElementById(fileId);
      if (!fi) return;
      fi.addEventListener("change", function(){
        var f = fi.files && fi.files[0];
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function(){ var ti = document.getElementById(inputId); if (ti) ti.value = String(reader.result || ""); };
        reader.readAsDataURL(f);
      });
    };
    wireFile("cgZbsFile1", "cgZbsImg1");
    wireFile("cgZbsFile2", "cgZbsImg2");

    document.getElementById("cgZbsReset").addEventListener("click", function(){
      try { localStorage.removeItem(ZB_STORE_KEY); } catch (_) {}
      renderZebraSection();
      closeFn();
      if (typeof window.showToast === "function") window.showToast("Zebra-Bereich auf Standard zur\u00fcckgesetzt");
    });

    document.getElementById("cgZbsSave").addEventListener("click", function(){
      var types = [];
      for (var i = 0; i < 4; i++) {
        var nEl = document.getElementById("cgZbsTypeName_" + i);
        var rEl = document.getElementById("cgZbsTypeRate_" + i);
        types.push({ name: nEl ? nEl.value.trim() : "", rate: rEl ? (parseFloat(rEl.value) || 0) : 0 });
      }
      var ov = {
        visible: document.getElementById("cgZbsVisible").checked,
        showPrices: document.getElementById("cgZbsShowPrices").checked,
        minArea: parseFloat(document.getElementById("cgZbsMinArea").value) || 1.0,
        badge: document.getElementById("cgZbsBadge").value.trim(),
        calcTag: document.getElementById("cgZbsCalcTag").value.trim(),
        title: document.getElementById("cgZbsTitle").value.trim(),
        sub: document.getElementById("cgZbsSub").value.trim(),
        note: document.getElementById("cgZbsNote").value.trim(),
        perks: [
          document.getElementById("cgZbsPerk1").value.trim(),
          document.getElementById("cgZbsPerk2").value.trim(),
          document.getElementById("cgZbsPerk3").value.trim()
        ],
        img1: document.getElementById("cgZbsImg1").value.trim(),
        img2: document.getElementById("cgZbsImg2").value.trim(),
        p1: document.getElementById("cgZbsCap1").value.trim(),
        p2: document.getElementById("cgZbsCap2").value.trim(),
        calcTitle: document.getElementById("cgZbsCalcTitle").value.trim(),
        cta: document.getElementById("cgZbsCta").value.trim(),
        types: types
      };
      saveZebraOverride(ov);
      renderZebraSection();
      closeFn();
      if (typeof window.showToast === "function") window.showToast("Zebra-Rollos Bereich & Preise gespeichert!");
    });
    return m;
  }

  function openZebraSupervisorModal(){
    var m = ensureZebraSupervisorModal();
    var cfg = getActiveZebraConfig();
    document.getElementById("cgZbsVisible").checked    = cfg.visible;
    document.getElementById("cgZbsShowPrices").checked = cfg.showPrices;
    document.getElementById("cgZbsMinArea").value      = cfg.minArea;
    document.getElementById("cgZbsBadge").value        = cfg.badge;
    document.getElementById("cgZbsCalcTag").value      = cfg.calcTag;
    document.getElementById("cgZbsTitle").value        = cfg.title;
    document.getElementById("cgZbsSub").value          = cfg.sub;
    document.getElementById("cgZbsNote").value         = cfg.note;
    document.getElementById("cgZbsPerk1").value        = cfg.perks[0] || "";
    document.getElementById("cgZbsPerk2").value        = cfg.perks[1] || "";
    document.getElementById("cgZbsPerk3").value        = cfg.perks[2] || "";
    document.getElementById("cgZbsImg1").value         = cfg.img1;
    document.getElementById("cgZbsImg2").value         = cfg.img2;
    document.getElementById("cgZbsCap1").value         = cfg.p1;
    document.getElementById("cgZbsCap2").value         = cfg.p2;
    document.getElementById("cgZbsCalcTitle").value    = cfg.calcTitle;
    document.getElementById("cgZbsCta").value          = cfg.cta;

    var host = document.getElementById("cgZbsTypesHost");
    host.innerHTML = cfg.types.map(function(t, i){
      return "<div class=\"cg-zbs-type-row\">" +
               "<input id=\"cgZbsTypeName_" + i + "\" type=\"text\" value=\"" + t.name.replace(/"/g, "&quot;") + "\" placeholder=\"Typ-Bezeichnung\">" +
               "<input id=\"cgZbsTypeRate_" + i + "\" type=\"number\" step=\"0.5\" min=\"0\" value=\"" + (t.rate || 0) + "\" placeholder=\"\u20ac/m\u00b2\">" +
             "</div>";
    }).join("");
    m.classList.add("is-open");
  }
  window.__cgOpenZebraSupervisorEditor = openZebraSupervisorModal;

  /* ================= 4) BOOT & RESIZE-SYNC ================= */
  function bootV269(){
    cleanContractHeadBreaks();
    wireBaSmoothAnim();
    formatBaTabsAndCaption();
    mountZebraSection();
    syncSupervisorUi();
    syncZebraWidthToUpperFrame();

    setTimeout(function(){ cleanContractHeadBreaks(); wireBaSmoothAnim(); formatBaTabsAndCaption(); mountZebraSection(); syncSupervisorUi(); syncZebraWidthToUpperFrame(); }, 320);
    setTimeout(function(){ formatBaTabsAndCaption(); syncSupervisorUi(); syncZebraWidthToUpperFrame(); }, 1200);
    window.addEventListener("resize", syncZebraWidthToUpperFrame, { passive: true });

    var wrap = document.getElementById("cgBaTabs");
    if (wrap && typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){ wireBaSmoothAnim(); formatBaTabsAndCaption(); }).observe(wrap, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    }
    var capEl = document.getElementById("cgBaCaption");
    if (capEl && typeof MutationObserver !== "undefined") {
      new MutationObserver(formatBaTabsAndCaption).observe(capEl, { childList: true, characterData: true, subtree: true });
    }
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){
        setTimeout(function(){ formatBaTabsAndCaption(); renderZebraSection(); }, 50);
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
      new MutationObserver(syncSupervisorUi).observe(document.body, { attributes: true, attributeFilter: ["class"] });
      var lb = document.getElementById("cgLiveBar");
      if (lb) new MutationObserver(syncSupervisorUi).observe(lb, { attributes: true, attributeFilter: ["class", "style"] });
      var sm = document.getElementById("cgSupervisorModal");
      if (sm) new MutationObserver(syncSupervisorUi).observe(sm, { attributes: true, attributeFilter: ["class", "style"] });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV269);
  else bootV269();
})();
;

/* === MODULE: cleango-v280-zebra6-herovid.js === */
/* Clean&Go Berlin - Zebra 6-Foto-Galerie (Zero-Flicker Preload) & 3 Hero-Videos Sync (v284) */
(function(){
  "use strict";
  if (window.__cgV280Active) return;
  window.__cgV280Active = true;

  /* ================= A) 3 EINDEUTIGE HERO-VIDEOS VOR CORE-BOOT SYNCHRONISIEREN ================= */
  /* v288: Sofortiger Static- & Cache-Poster-Provider fuer Hero & Firmenvideos (laedt vor cleango-core.js!) */
  var V288_STATIC_POSTER_META = 
{"./assets/weitere_leistungen_hero.mp4":{"duration":59,"poster":"./assets/posters/weitere_leistungen_poster.webp?v=430"},"./assets/polsterreinigung_hero.mp4":{"duration":60,"poster":"./assets/posters/polsterreinigung_poster.webp?v=430"},"./assets/teppichreinigung_hero.mp4":{"duration":58,"poster":"./assets/posters/teppichreinigung_poster.webp?v=288"}}
;
  window.__cgV288StaticPosterFor = function(rawSrc){
    var k = String(rawSrc || "").trim().split("#")[0].split("?")[0];
    if (!k) return null;
    if (V288_STATIC_POSTER_META[k]) return V288_STATIC_POSTER_META[k];
    try {
      var raw = localStorage.getItem("cg_v288_smart_poster_cache_v1");
      if (raw) {
        var obj = JSON.parse(raw);
        if (obj && obj[k]) {
          if (typeof obj[k] === "string") return { poster: obj[k], duration: 0 };
          if (obj[k].poster) return obj[k];
        }
      }
    } catch (_) {}
    return null;
  };
  var V1_SRC = "./assets/teppichreinigung_hero.mp4";
  var V2_SRC = "./assets/weitere_leistungen_hero.mp4";
  var V3_SRC = "./assets/polsterreinigung_hero.mp4";

  (function syncThreeCleanVideosBeforeCore(){
    try {
      var norm = function(u){ return String(u || "").trim().split("?")[0]; };
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        var raw = localStorage.getItem(k);
        if (!raw) continue;
        /* 1) Gespeicherte State-Objekte mit media[] bereinigen */
        if (raw.indexOf("\"media\"") !== -1) {
          try {
            var obj = JSON.parse(raw);
            if (obj && Array.isArray(obj.media)) {
              var nonV = obj.media.filter(function(m){ return m && m.type !== "video"; });
              var rawV = obj.media.filter(function(m){ return m && m.type === "video"; });
              var seen = {};
              var cleanV = [
                { type: "video", title: "Clean&Go \u00B7 Teppichreinigung",   src: V1_SRC },
                { type: "video", title: "Clean&Go \u00B7 Weitere Leistungen", src: V2_SRC },
                { type: "video", title: "Clean&Go \u00B7 Polsterreinigung",   src: V3_SRC }
              ];
              seen[V1_SRC] = seen[V2_SRC] = seen[V3_SRC] = true;
              rawV.forEach(function(m){
                var s = norm(m.src), t = String(m.title || "").trim();
                if (!s || seen[s]) return;
                var sl = s.toLowerCase(), tl = t.toLowerCase(); if (sl.indexOf("8k cleanandgo") !== -1 || sl.indexOf("teppichreinigung c&g") !== -1 || sl.indexOf("c&g berlin - weitere") !== -1 || sl.indexOf("clean&go video") !== -1 || (s.indexOf("./") === 0 && s.indexOf("/", 2) === -1 && sl.slice(-4) === ".mp4") || tl === "clean&go video" || tl === "video 2" || tl.indexOf("c&g berlin -") === 0 || tl.indexOf("unternehmens-einblick") !== -1) return;
                seen[s] = true;
                cleanV.push(m);
              });
              obj.media = nonV.concat(cleanV);
              if (obj.brand && obj.brand.heroVideo) {
                obj.brand.heroVideo.src = V1_SRC;
                obj.brand.heroVideo.title = "Clean&Go \u00B7 Teppichreinigung";
              }
              localStorage.setItem(k, JSON.stringify(obj));
            }
          } catch (_) {}
        }
        /* 2) Hero-Publish-Map (cg_v225_hero_pub_v1) freischalten */
        if (k === "cg_v225_hero_pub_v1") {
          try {
            var pubObj = JSON.parse(raw);
            if (pubObj && typeof pubObj === "object" && !Array.isArray(pubObj)) {
              pubObj[V1_SRC] = true;
              pubObj[V2_SRC] = true;
              pubObj[V3_SRC] = true;
              localStorage.setItem(k, JSON.stringify(pubObj));
            }
          } catch (_) {}
        }
      }
    } catch (_) {}
  })();

  /* ================= B) 6 ZEBRA-, JALOUSIEN- & ROLLO-FOTOS (MIT BACKGROUND-PRELOAD & ZERO-FLICKER) ================= */
  var ZB_PHOTOS = [
    {
      num: "1",
      src: "./assets/services/zebra_01_doppelrollo.webp?v=430",
      dlName: "CleanGo_01_Zebra_Doppelrollo.webp",
      t: { de: "Zebra- & Doppelrollos", tr: "Zebra & Stor Perdeler", en: "Zebra & Dual Blinds" },
      c: {
        de: "Streifenfreie Ultraschall- & Bio-Pflege f\u00fcr Doppelrollos.",
        tr: "Zebra perdeler i\u00e7in izsiz ultrasonik & bio \u00f6zel y\u0131kama.",
        en: "Streak-free ultrasonic & bio care for dual roller blinds."
      }
    },
    {
      num: "2",
      src: "./assets/services/zebra_02_jalousie.webp?v=430",
      dlName: "CleanGo_02_Alu_Kuechenjalousien.webp",
      t: { de: "Alu- & K\u00fcchenjalousien", tr: "Al\u00fcminyum & Mutfak Jaluzi", en: "Alu & Kitchen Blinds" },
      c: {
        de: "L\u00f6st K\u00fcchenfett, Staub & Nikotin auf jeder Lamelle.",
        tr: "Her \u015feritte mutfak ya\u011f\u0131, toz & nikotini derinlemesine \u00e7\u00f6zer.",
        en: "Removes kitchen grease, dust & nicotine on every slat."
      }
    },
    {
      num: "3",
      src: "./assets/services/zebra_03_plissee.webp?v=430",
      dlName: "CleanGo_03_Plissees_Faltstores.webp",
      t: { de: "Plissees & Faltstores", tr: "Plise & Katlamal\u0131 Perde", en: "Plissees & Pleated Shades" },
      c: {
        de: "Formstabile Tiefenw\u00e4sche ohne Knicke f\u00fcr feine Stoffe.",
        tr: "Hassas kuma\u015flarda form korumal\u0131 & k\u0131r\u0131\u015fmas\u0131z derin y\u0131kama.",
        en: "Shape-safe deep cleaning without creases for fine fabrics."
      }
    },
    {
      num: "4",
      src: "./assets/services/zebra_04_stoffrollo.webp?v=430",
      dlName: "CleanGo_04_Stoff_Verdunkelungsrollo.webp",
      t: { de: "Stoff- & Verdunkelungsrollos", tr: "Kuma\u015f & Karartma Stor", en: "Fabric & Blackout Blinds" },
      c: {
        de: "Schonende Flecken- & Staubpflege bei vollem Sichtschutz.",
        tr: "I\u015f\u0131k korumas\u0131n\u0131 bozmadan nazik leke & toz temizli\u011fi.",
        en: "Gentle stain & dust removal preserving blackout coating."
      }
    },
    {
      num: "5",
      src: "./assets/services/zebra_05_lamelle.webp?v=430",
      dlName: "CleanGo_05_Lamellenvorhang_Vertikal.webp",
      t: { de: "Lamellenvorh\u00e4nge (Vertikal)", tr: "Dikey Jaluzi & Perde", en: "Vertical Blinds" },
      c: {
        de: "Hygienisch reine Vertikallamellen f\u00fcr Wohnung & B\u00fcro.",
        tr: "Ev & ofisler i\u00e7in hijyenik ve parlak dikey perdeler.",
        en: "Hygienically clean vertical slats for home & office."
      }
    },
    {
      num: "6",
      src: "./assets/services/zebra_06_raffrollo.webp?v=430",
      dlName: "CleanGo_06_Raffrollos_Faltrollos.webp",
      t: { de: "Raffrollos & Faltrollos", tr: "Katlamal\u0131 & Keten Perde", en: "Roman & Linen Shades" },
      c: {
        de: "Sanfte Bio-Textilw\u00e4sche f\u00fcr frische, glatte Naturstoffe.",
        tr: "Do\u011fal keten kuma\u015flar i\u00e7in nazik & ferah bio y\u0131kama.",
        en: "Gentle bio textile wash for fresh, crisp natural fabrics."
      }
    }
  ];

  /* Hintergrund-Vorladen & Dekodieren aller 6 Zebra-Bilder, damit Tab 2 beim 1. Klick sofort komplett da ist! */
  var preloadedZebra = [];
  function preloadZebraImages(){
    if (preloadedZebra.length) return;
    ZB_PHOTOS.forEach(function(item){
      var im = new Image();
      im.decoding = "async";
      im.src = item.src;
      if (typeof im.decode === "function") { im.decode().catch(function(){}); }
      preloadedZebra.push(im);
    });
  }

  var ZB_UI = {
    de: {
      nr: "Nr.", btnDl: "\u2b07 Bild herunterladen", btnWa: "\ud83d\udcac Per WhatsApp teilen",
      types: ["Zebra- / Doppelrollo", "Alu- / K\u00fcchenjalousie", "Plissee / Faltstore", "Stoff- / Verdunkelungsrollo", "Lamellenvorhang (Vertikal)", "Raffrollo / Faltrollo"],
      waShare: function(ttl, cap){ return "Clean&Go Berlin Rollos & Jalousien (" + ttl + "):" + (cap ? ("\n" + cap) : "") + "\n\ud83d\udcde Tel./WhatsApp: 0176 87450322\n\ud83c\udf10 https://www.cleanandgo-berlin.de"; }
    },
    tr: {
      nr: "No", btnDl: "\u2b07 Foto\u011fraf\u0131 \u0130ndir", btnWa: "\ud83d\udcac WhatsApp ile Payla\u015f",
      types: ["Zebra / Stor Perde", "Al\u00fcminyum / Mutfak Jaluzi", "Plise Perde", "Kuma\u015f / Karartma Stor", "Dikey Jaluzi", "Katlamal\u0131 / Keten Perde"],
      waShare: function(ttl, cap){ return "Clean&Go Berlin Perde & Jaluzi (" + ttl + "):" + (cap ? ("\n" + cap) : "") + "\n\ud83d\udcde Tel./WhatsApp: 0176 87450322\n\ud83c\udf10 https://www.cleanandgo-berlin.de"; }
    },
    en: {
      nr: "No.", btnDl: "\u2b07 Download Image", btnWa: "\ud83d\udcac Share via WhatsApp",
      types: ["Zebra / Dual Roller Blind", "Alu / Kitchen Venetian Blind", "Plissee / Pleated Shade", "Fabric / Blackout Blind", "Vertical Blinds", "Roman / Linen Shade"],
      waShare: function(ttl, cap){ return "Clean&Go Berlin Blinds & Shades (" + ttl + "):" + (cap ? ("\n" + cap) : "") + "\n\ud83d\udcde Tel./WhatsApp: 0176 87450322\n\ud83c\udf10 https://www.cleanandgo-berlin.de"; }
    }
  };

  var zbLbIdx = 0;
  var zbTouchX = 0;
  var zbRenderedLang = "";

  function getLang(){
    var l = String((window.CG_I18N_V190 && window.CG_I18N_V190.getLang ? window.CG_I18N_V190.getLang() : document.documentElement.getAttribute("lang")) || "de").toLowerCase().slice(0, 2);
    return ZB_UI[l] ? l : "de";
  }
  function esc(s){ return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function glue(s){ return (typeof window.__cgGlueTypography === "function") ? window.__cgGlueTypography(s) : String(s || ""); }
  function toast(msg){ if (typeof window.showToast === "function") { try { window.showToast(msg); } catch (_) {} } }

  function downloadZbImg(item){
    var a = document.createElement("a");
    a.href = item.src; a.download = item.dlName || "CleanGo_Rollo.webp"; a.rel = "noopener";
    document.body.appendChild(a); a.click();
    setTimeout(function(){ try { a.remove(); } catch (_) {} }, 120);
    toast("Download gestartet: " + a.download);
  }
  function shareZbImg(item){
    var lg = getLang(), ui = ZB_UI[lg] || ZB_UI.de;
    var ttl = item.t[lg] || item.t.de, cap = item.c[lg] || item.c.de;
    var msg = ui.waShare(ttl, cap);
    var waFallback = function(){ window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer"); };
    if (navigator.share && navigator.canShare) {
      fetch(item.src).then(function(r){ return r.blob(); }).then(function(blob){
        var f = new File([blob], item.dlName || "CleanGo_Rollo.webp", { type: blob.type || "image/webp" });
        if (navigator.canShare({ files: [f] })) return navigator.share({ files: [f], title: "Clean&Go Berlin \u2013 " + ttl, text: msg });
        waFallback();
      }).catch(function(e){ if (!e || e.name !== "AbortError") waFallback(); });
    } else { waFallback(); }
  }

  function renderZbLightbox(){
    var lb = document.getElementById("cgZbLightbox");
    if (!lb) return;
    zbLbIdx = ((zbLbIdx % ZB_PHOTOS.length) + ZB_PHOTOS.length) % ZB_PHOTOS.length;
    var item = ZB_PHOTOS[zbLbIdx];
    var lg = getLang(), ui = ZB_UI[lg] || ZB_UI.de;
    var ttl = glue(item.t[lg] || item.t.de);
    var cap = glue(item.c[lg] || item.c.de);
    var numEl = document.getElementById("cgZblNum"), tEl = document.getElementById("cgZblTitle");
    var imgEl = document.getElementById("cgZblImg"), cEl = document.getElementById("cgZblCap");
    var dlEl  = document.getElementById("cgZblDl"),  wEl = document.getElementById("cgZblWa");
    if (numEl) numEl.textContent = ui.nr + " " + item.num + " (" + (zbLbIdx + 1) + "/" + ZB_PHOTOS.length + ")";
    if (tEl)   tEl.textContent = ttl;
    if (imgEl) { imgEl.src = item.src; imgEl.alt = ttl; }
    if (cEl)   cEl.textContent = cap;
    if (dlEl)  dlEl.textContent = ui.btnDl;
    if (wEl)   wEl.textContent = ui.btnWa;
  }

  function openZbLightbox(idx){
    zbLbIdx = idx || 0;
    var lb = document.getElementById("cgZbLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "cgZbLightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
      lb.innerHTML = "" +
        "<div class=\"cg-fpl-top\">" +
          "<div class=\"cg-fpl-meta\"><span class=\"cg-zb-step\" id=\"cgZblNum\"></span><span class=\"cg-fpl-title\" id=\"cgZblTitle\"></span></div>" +
          "<button type=\"button\" class=\"cg-fpl-close\" id=\"cgZblClose\" aria-label=\"Schlie\u00dfen\">&times;</button>" +
        "</div>" +
        "<div class=\"cg-fpl-stage\">" +
          "<button type=\"button\" class=\"cg-fpl-nav cg-fpl-prev\" id=\"cgZblPrev\">\u2039</button>" +
          "<img id=\"cgZblImg\" src=\"\" alt=\"\">" +
          "<button type=\"button\" class=\"cg-fpl-nav cg-fpl-next\" id=\"cgZblNext\">\u203a</button>" +
        "</div>" +
        "<div class=\"cg-fpl-cap\" id=\"cgZblCap\"></div>" +
        "<div class=\"cg-fpl-foot\">" +
          "<button type=\"button\" class=\"cg-fp-abtn cg-fp-abtn-dl\" id=\"cgZblDl\"></button>" +
          "<button type=\"button\" class=\"cg-fp-abtn cg-fp-abtn-wa\" id=\"cgZblWa\"></button>" +
        "</div>";
      document.body.appendChild(lb);
      var closeFn = function(){ lb.classList.remove("is-open"); };
      document.getElementById("cgZblClose").onclick = closeFn;
      lb.addEventListener("click", function(e){ if (e.target === lb) closeFn(); });
      document.getElementById("cgZblPrev").onclick = function(e){ e.stopPropagation(); zbLbIdx--; renderZbLightbox(); };
      document.getElementById("cgZblNext").onclick = function(e){ e.stopPropagation(); zbLbIdx++; renderZbLightbox(); };
      document.getElementById("cgZblDl").onclick   = function(e){ e.stopPropagation(); downloadZbImg(ZB_PHOTOS[zbLbIdx]); };
      document.getElementById("cgZblWa").onclick   = function(e){ e.stopPropagation(); shareZbImg(ZB_PHOTOS[zbLbIdx]); };
      lb.addEventListener("touchstart", function(e){ if (e.touches && e.touches[0]) zbTouchX = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", function(e){
        if (!e.changedTouches || !e.changedTouches[0]) return;
        var dx = e.changedTouches[0].clientX - zbTouchX;
        if (Math.abs(dx) > 45) { zbLbIdx += (dx < 0 ? 1 : -1); renderZbLightbox(); }
      }, { passive: true });
      document.addEventListener("keydown", function(e){
        if (!lb.classList.contains("is-open")) return;
        if (e.key === "Escape") closeFn();
        else if (e.key === "ArrowLeft")  { zbLbIdx--; renderZbLightbox(); }
        else if (e.key === "ArrowRight") { zbLbIdx++; renderZbLightbox(); }
      });
    }
    renderZbLightbox();
    lb.classList.add("is-open");
  }

  function syncZebraCalc6Types(){
    var sel = document.getElementById("cgZbType");
    if (!sel) return;
    var lg = getLang(), ui = ZB_UI[lg] || ZB_UI.de;
    if (sel.options.length === 6 && sel.dataset.v284Lang === lg) return;
    sel.dataset.v284Lang = lg;
    var keep = sel.value || "0";
    var ov = null;
    try { ov = JSON.parse(localStorage.getItem("cg_v267_zebra_cfg") || "null"); } catch (_) {}
    var showPrices = !!(ov && ov.showPrices);
    sel.innerHTML = ui.types.map(function(nm, idx){
      var rate = (ov && Array.isArray(ov.types) && ov.types[idx] && parseFloat(ov.types[idx].rate) > 0) ? parseFloat(ov.types[idx].rate) : 0;
      var lbl = (showPrices && rate > 0) ? (nm + " (" + String(rate).replace(".", ",") + " \u20ac/m\u00b2)") : nm;
      return "<option value=\"" + idx + "\">" + esc(lbl) + "</option>";
    }).join("");
    sel.value = keep;
  }

  /* WICHTIG: DOM-Karten nur EINMAL erzeugen (nie innerHTML neu schreiben!) -> 0 Nachladen, 0 Flackern! */
  function updateZebra6TextsOnly(gal){
    var lg = getLang(), ui = ZB_UI[lg] || ZB_UI.de;
    if (zbRenderedLang === lg && gal.children.length === 6) return;
    zbRenderedLang = lg;
    var figs = gal.querySelectorAll(".cg-zb-gfig");
    for (var i = 0; i < figs.length && i < ZB_PHOTOS.length; i++) {
      var item = ZB_PHOTOS[i];
      var ttl = glue(item.t[lg] || item.t.de);
      var cap = glue(item.c[lg] || item.c.de);
      var stEl = figs[i].querySelector(".cg-zb-step");
      var ttEl = figs[i].querySelector(".cg-zb-ftitle");
      var btEl = figs[i].querySelector(".cg-zb-imgbtn");
      var imEl = figs[i].querySelector("img");
      var cpEl = figs[i].querySelector(".cg-zb-gcap");
      if (stEl) stEl.textContent = ui.nr + " " + item.num;
      if (ttEl) { ttEl.textContent = ttl; ttEl.title = ttl; }
      if (btEl) btEl.setAttribute("aria-label", ttl);
      if (imEl) imEl.alt = ttl;
      if (cpEl) { cpEl.textContent = cap; cpEl.title = cap; }
    }
  }

  function renderZebra6Gallery(){
    var pane = document.getElementById("cgExtraPaneZebra") || document.getElementById("cgZebraPromoSec");
    if (!pane) return;
    var oldPhotos = pane.querySelector(".cg-zb-photos");
    var gal = document.getElementById("cgZbGallery");
    if (!gal) {
      gal = document.createElement("div");
      gal.id = "cgZbGallery";
      gal.className = "cg-zb-gallery";
      if (oldPhotos && oldPhotos.parentNode) {
        oldPhotos.parentNode.replaceChild(gal, oldPhotos);
      } else {
        var stack = pane.querySelector(".cg-zb-stack");
        if (stack) stack.insertBefore(gal, stack.firstChild);
        else return;
      }
      var lg = getLang(), ui = ZB_UI[lg] || ZB_UI.de;
      gal.innerHTML = ZB_PHOTOS.map(function(item, i){
        var ttl = glue(item.t[lg] || item.t.de);
        var cap = glue(item.c[lg] || item.c.de);
        return "<figure class=\"cg-zb-gfig\">" +
                 "<div class=\"cg-zb-fhead\"><span class=\"cg-zb-step\">" + esc(ui.nr + " " + item.num) + "</span><span class=\"cg-zb-ftitle\" title=\"" + esc(ttl) + "\">" + esc(ttl) + "</span></div>" +
                 "<button type=\"button\" class=\"cg-zb-imgbtn\" data-zbopen=\"" + i + "\" aria-label=\"" + esc(ttl) + "\"><img class=\"cg-v284-smooth-img\" src=\"" + esc(item.src) + "\" alt=\"" + esc(ttl) + "\" loading=\"eager\" decoding=\"async\"></button>" +
                 "<figcaption class=\"cg-zb-gcap\" title=\"" + esc(cap) + "\">" + esc(cap) + "</figcaption>" +
               "</figure>";
      }).join("");
      zbRenderedLang = lg;

      /* Sanfter Fade-In sobald dekodiert */
      var imgs = gal.querySelectorAll("img.cg-v284-smooth-img");
      for (var m = 0; m < imgs.length; m++) {
        (function(img){
          var markReady = function(){ img.classList.add("is-loaded"); };
          if (img.complete && img.naturalWidth > 0) markReady();
          else {
            img.addEventListener("load", markReady, { once: true });
            img.addEventListener("error", markReady, { once: true });
          }
        })(imgs[m]);
      }

      gal.addEventListener("click", function(e){
        var b = e.target && e.target.closest ? e.target.closest("[data-zbopen]") : null;
        if (!b) return;
        openZbLightbox(parseInt(b.getAttribute("data-zbopen"), 10) || 0);
      });
    } else {
      updateZebra6TextsOnly(gal);
    }
    syncZebraCalc6Types();
  }

  function bootV284Zebra(){
    preloadZebraImages();
    renderZebra6Gallery();
    setTimeout(renderZebra6Gallery, 380);
    setTimeout(renderZebra6Gallery, 1250);
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){
        setTimeout(renderZebra6Gallery, 80);
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV284Zebra);
  else bootV284Zebra();
})();
;

/* === MODULE: cleango-core.js === */
(() => {
    "use strict";

    const STORAGE_KEY = "cleango_berlin_v74_state";
    const SUP_AUTH_KEY = "cleango_v72_sup_auth";
    const THEME_KEY = "cleango_v72_theme";
    const TICKER_MIN_KEY = "cleango_v72_ticker_min";
    const IDB_NAME = "cleango_berlin_v60_media";
    const IDB_STORE = "blobs";
    const getSupPin = () => (state.settings?.supervisorPin || "2026").trim();
    const getOwnerCalcPin = () => (state.settings?.ownerCalcPin || "101296").trim();
    window.__cgGetActiveOwnerPin = getOwnerCalcPin;

    const SVG_ICONS = {
      carpet: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2"/><rect x="8" y="8.5" width="8" height="7" rx="1"/><path d="M2 8h2M2 12h2M2 16h2M20 8h2M20 12h2M20 16h2"/></svg>',
      leaf: '<svg viewBox="0 0 24 24"><path d="M11 20A7 7 0 0 1 4 13c0-5 7-9 16-9 0 9-4 16-9 16z"/><path d="M4 20c4-4 8-7 13-11"/></svg>',
      building: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="10" height="18" rx="1"/><path d="M14 9h6v12h-6M8 7h2M8 11h2M8 15h2M17 13h1M17 17h1"/></svg>',
      office: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
      snow: '<svg viewBox="0 0 24 24"><path d="M12 2v20M4.93 7l14.14 10M19.07 7 4.93 17"/><circle cx="12" cy="12" r="2.5"/></svg>',
      box: '<svg viewBox="0 0 24 24"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v9"/></svg>'
    };

    const SOCIAL_SVGS = {
      instagram: '<svg viewBox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-2.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z"/></svg>',
      facebook:  '<svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V4.95A21.5 21.5 0 0 0 14.27 4.8c-2.3 0-3.87 1.4-3.87 3.98V11H7.7v3h2.7v8h3.1z"/></svg>',
      tiktok:    '<svg viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.88-2.89c.27 0 .54.04.79.11V9.36a6.34 6.34 0 1 0 5.54 6.31V8.81a8.28 8.28 0 0 0 4.77 1.52V6.87a4.9 4.9 0 0 1-1-.18z"/></svg>',
      youtube:   '<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
      whatsapp:  '<svg viewBox="0 0 24 24"><path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.87L2 22l5.28-1.39A9.9 9.9 0 1 0 12.04 2zm0 18a8.06 8.06 0 0 1-4.12-1.13l-.3-.18-3.13.82.84-3.05-.2-.31A8.08 8.08 0 1 1 12.04 20zm4.43-6.05c-.24-.12-1.43-.7-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.95-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-1.94-1.2 7.2 7.2 0 0 1-1.34-1.67c-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.11 3.64 2.42 1.04 2.42.69 2.86.65.44-.04 1.43-.58 1.63-1.15.2-.56.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28z"/></svg>'
    };

    const DEFAULT_LOGO_SVG = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
      '<defs><radialGradient id="g" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="#ef4444"/><stop offset="100%" stop-color="#991b1b"/></radialGradient></defs>' +
      '<circle cx="60" cy="60" r="54" fill="url(#g)" stroke="#e8c474" stroke-width="3"/>' +
      '<text x="60" y="72" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="34" fill="#fff">C&amp;G</text>' +
      '</svg>'
    );

    const makePlaceholderSvg = (label, bg1, bg2, accent) =>
      "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800">` +
        `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs>` +
        `<rect width="1280" height="800" fill="url(#bg)"/>` +
        `<rect x="64" y="64" width="1152" height="672" rx="28" fill="none" stroke="${accent}" stroke-width="3" stroke-opacity="0.45"/>` +
        `<text x="640" y="385" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="52" fill="#f8fafc">${label}</text>` +
        `<text x="640" y="446" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" fill="${accent}">Clean&amp;Go Berlin · Im Supervisor-Modus eigenes Foto hochladen</text>` +
        `</svg>`
      );

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const clone = (o) => JSON.parse(JSON.stringify(o));

    const BASE_CONFIG = (() => {
      try { return JSON.parse($("#cg-config").textContent); } catch (_) { return {}; }
    })();

    const loadState = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return clone(BASE_CONFIG);
        const saved = JSON.parse(raw);
        return {
          ...clone(BASE_CONFIG),
          ...saved,
          brand: {
            ...BASE_CONFIG.brand,
            ...(saved.brand || {}),
            socials: { ...(BASE_CONFIG.brand?.socials || {}), ...(saved.brand?.socials || {}) },
            heroVideo: (() => { const merged = { ...(BASE_CONFIG.brand?.heroVideo || {}), ...(saved.brand?.heroVideo || {}) }; const delSet = new Set(Array.isArray(saved.deletedMediaSrcs) ? saved.deletedMediaSrcs : []); if (saved.brand && saved.brand.heroVideo && Object.prototype.hasOwnProperty.call(saved.brand.heroVideo, "src")) merged.src = saved.brand.heroVideo.src; if (merged.src && delSet.has(String(merged.src).trim())) merged.src = ""; return merged; })()
          },
          tariffs: Array.isArray(saved.tariffs) && saved.tariffs.length ? saved.tariffs : clone(BASE_CONFIG.tariffs),
          services: (Array.isArray(saved.services) && saved.services.length ? saved.services : clone(BASE_CONFIG.services)).map((s) => {
            const baseSvc = (BASE_CONFIG.services || []).find((b) => b.id === s.id);
            const usePhoto = (s.photo && !s.photo.includes("perser_nachher") && s.photo.startsWith("idb:"))
              ? s.photo
              : (baseSvc?.photo || (s.photo && !s.photo.includes("perser_nachher") ? s.photo : ""));
            return { ...s, photo: usePhoto };
          }),
          baSets: (Array.isArray(saved.baSets) && saved.baSets.length ? saved.baSets : clone(BASE_CONFIG.baSets)).map((s, idx) => ({
            ...s,
            before: s.before || (BASE_CONFIG.baSets?.[idx]?.before || ""),
            after:  s.after  || (BASE_CONFIG.baSets?.[idx]?.after  || "")
          })),
          media: (() => { const delSet = new Set(Array.isArray(saved.deletedMediaSrcs) ? saved.deletedMediaSrcs : []); const arr = Array.isArray(saved.media) ? saved.media : clone(BASE_CONFIG.media); return arr.filter((m) => !(m && m.src && delSet.has(String(m.src).trim()))); })(),
          deletedMediaSrcs: Array.isArray(saved.deletedMediaSrcs) ? saved.deletedMediaSrcs : [],
          overrides: { ...(BASE_CONFIG.overrides || {}), ...(saved.overrides || {}) },
          layout: {
            sectionOrder: Array.isArray(saved.layout?.sectionOrder) && saved.layout.sectionOrder.length ? saved.layout.sectionOrder : clone(BASE_CONFIG.layout.sectionOrder),
            hiddenSections: Array.isArray(saved.layout?.hiddenSections) ? saved.layout.hiddenSections : [],
            customBlocks: Array.isArray(saved.layout?.customBlocks) ? saved.layout.customBlocks : [],
            frameMap: (saved.layout && saved.layout.frameMap && typeof saved.layout.frameMap === "object") ? saved.layout.frameMap : {},
            stepOrder: Array.isArray(saved.layout?.stepOrder) && saved.layout.stepOrder.length ? saved.layout.stepOrder : clone(BASE_CONFIG.layout.stepOrder)
          },
          settings: { ...(BASE_CONFIG.settings || {}), ...(saved.settings || {}) },
          navTabs: Array.isArray(saved.navTabs) && saved.navTabs.length ? saved.navTabs : clone(BASE_CONFIG.navTabs),
          reviews: Array.isArray(saved.reviews) && saved.reviews.length ? saved.reviews : clone(BASE_CONFIG.reviews)
        };
      } catch (_) {
        return clone(BASE_CONFIG);
      }
    };

    let state = loadState();
    // Einmalige v87-Synchronisierung: neue Servicezeiten sowie Facebook- & TikTok-Links automatisch uebernehmen & speichern!
    if (!state.v87SyncDone) {
      state.brand = state.brand || {};
      state.brand.socials = state.brand.socials || {};
      const curFb = String(state.brand.socials.facebook || "").trim();
      if (!curFb || /^https?:\/\/(www\.)?facebook\.com\/?$/i.test(curFb)) {
        state.brand.socials.facebook = "https://www.facebook.com/share/1EYBBp6fSz/";
      }
      const curTt = String(state.brand.socials.tiktok || "").trim();
      if (!curTt || /^https?:\/\/(www\.)?tiktok\.com\/?$/i.test(curTt)) {
        state.brand.socials.tiktok = "https://www.tiktok.com/@haliyikama25";
      }
      if (!state.brand.serviceHoursPhone) {
        state.brand.serviceHoursPhone = "Mo–Fr 09:00–18:00 · Sa 10:00–15:00 Uhr";
      }
      if (!state.brand.serviceHoursWa) {
        state.brand.serviceHoursWa = "24/7";
      }
      state.v87SyncDone = true;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    }
    if (!state.v90SyncDone) {
      state.brand = state.brand || {};
      const curWaHrs = String(state.brand.serviceHoursWa || "").trim();
      if (!curWaHrs || /24h\s*\/\s*7\s*tage/i.test(curWaHrs)) {
        state.brand.serviceHoursWa = "24/7";
      }
      if (Array.isArray(state.brand.tickerItems)) {
        state.brand.tickerItems = state.brand.tickerItems.map((t) =>
          String(t || "").replace(/24h\s*\/\s*7\s*Tage/gi, "24/7")
        );
      }
      if (Array.isArray(state.brand.tickerEntries)) {
        state.brand.tickerEntries = state.brand.tickerEntries.map((e) =>
          e && e.text ? { ...e, text: String(e.text).replace(/24h\s*\/\s*7\s*Tage/gi, "24/7") } : e
        );
      }
      state.v90SyncDone = true;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    }
    let activePriceCat = state.services[0]?.id || "teppich";
    let activeTariffId = state.tariffs[0]?.id || "basic";
    let activeBaIdx = 0;
    let activeMediaFilter = "video";
    let supervisorUnlocked = false;
    let liveEditActive = false;
    let currentEditEl = null;
    const blobUrlCache = new Map();

    const saveState = () => {
      const buildLeanCopy = () => {
        const copy = { ...state };
        if (copy.brand) {
          copy.brand = { ...copy.brand };
          if (copy.brand.heroVideo) {
            const hvCopy = { ...copy.brand.heroVideo };
            delete hvCopy.autoPosters;
            copy.brand.heroVideo = hvCopy;
          }
        }
        return copy;
      };
      const lean = buildLeanCopy();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lean));
        return true;
      } catch (_) {
        /* Falls noch grosse Base64-Medien im State stecken: automatisch in IndexedDB auslagern! */
        try {
          const offloadIfBig = (val, prefix) => {
            if (typeof val === "string" && val.startsWith("data:") && val.length > 24000 && typeof idbPut === "function") {
              const k = prefix + "_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
              try {
                const parts = val.split(",");
                const mime = (parts[0].match(/:(.*?);/) || [])[1] || "application/octet-stream";
                const bin = atob(parts[1] || "");
                const arr = new Uint8Array(bin.length);
                for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
                idbPut(k, new Blob([arr], { type: mime })).catch(() => {});
                return "idb:" + k;
              } catch (_e) { return val; }
            }
            return val;
          };
          if (state.brand) state.brand.logo = offloadIfBig(state.brand.logo, "auto_logo");
          if (Array.isArray(state.services)) state.services.forEach((s, i) => { if (s && s.photo) s.photo = offloadIfBig(s.photo, "auto_svc_" + i); });
          if (Array.isArray(state.baSets)) state.baSets.forEach((b, i) => { if (b) { b.before = offloadIfBig(b.before, "auto_bab_" + i); b.after = offloadIfBig(b.after, "auto_baa_" + i); } });
          if (Array.isArray(state.media)) state.media.forEach((m, i) => { if (m && m.src) m.src = offloadIfBig(m.src, "auto_med_" + i); });
          const lean2 = buildLeanCopy();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(lean2));
          return true;
        } catch (_e2) {
          /* Stille Sicherheitskopie in IndexedDB statt stoerendem Speicher-voll-Hinweis */
          try {
            if (typeof idbPut === "function") {
              idbPut("__cg_v197_state_backup__", new Blob([JSON.stringify(lean)], { type: "application/json" })).catch(() => {});
            }
          } catch (_e3) {}
          return false;
        }
      }
    };


    /* === V194_VIDEO_VAULT_START === */
    const VIDEO_VAULT_KEY = "cleango_v194_video_vault";
    const VIDEO_VAULT_IDB = "__cg_v194_video_vault__";
    const readVideoVaultLS = () => {
      try {
        const raw = localStorage.getItem(VIDEO_VAULT_KEY);
        if (!raw) return null;
        const obj = JSON.parse(raw);
        return (obj && typeof obj === "object") ? obj : null;
      } catch (_) { return null; }
    };
    const applyVideoVaultToState = (st, vault) => {
      if (!st || !vault || !vault.managed) return st;
      const delSet = new Set(Array.isArray(vault.deletedSrcs) ? vault.deletedSrcs : []);
      const curDel = Array.isArray(st.deletedMediaSrcs) ? st.deletedMediaSrcs : [];
      curDel.forEach((d) => delSet.add(String(d).trim()));
      st.deletedMediaSrcs = Array.from(delSet);
      const nonVideos = (Array.isArray(st.media) ? st.media : []).filter((m) => m && m.type !== "video");
      const vaultVideos = (Array.isArray(vault.videos) ? vault.videos : []).filter((v) => v && v.src && !delSet.has(String(v.src).trim()));
      st.media = [...vaultVideos, ...nonVideos];
      st.brand = st.brand || {};
      st.brand.heroVideo = st.brand.heroVideo || {};
      if (vault.heroVideo && typeof vault.heroVideo === "object") {
        const hvSrc = String(vault.heroVideo.src || "").trim();
        st.brand.heroVideo.src = (hvSrc && !delSet.has(hvSrc)) ? hvSrc : "";
        if (vault.heroVideo.title !== undefined) st.brand.heroVideo.title = vault.heroVideo.title;
        if (vault.heroVideo.frame) st.brand.heroVideo.frame = vault.heroVideo.frame;
        if (vault.heroVideo.quality) st.brand.heroVideo.quality = vault.heroVideo.quality;
    ensureV282PolsterVideo(st);
      }
      st.videoUserManaged = true;
      return st;
    };
    const saveVideoVault = () => {
      try {
        const delSet = new Set(Array.isArray(state.deletedMediaSrcs) ? state.deletedMediaSrcs.map((x) => String(x).trim()).filter(Boolean) : []);
        const vids = (Array.isArray(state.media) ? state.media : [])
          .filter((m) => m && m.type === "video" && m.src && !delSet.has(String(m.src).trim()))
          .map((m) => ({ id: m.id || "", type: "video", title: m.title || "Video", src: String(m.src).trim() }));
        const hv = state.brand?.heroVideo || {};
        const hvSrc = String(hv.src || "").trim();
        const payload = {
          managed: true,
          updatedAt: Date.now(),
          deletedSrcs: Array.from(delSet),
          videos: vids,
          heroVideo: {
            src: (hvSrc && !delSet.has(hvSrc)) ? hvSrc : "",
            title: hv.title || "Clean&Go Berlin \u00b7 Video-Einblick",
            frame: hv.frame || "film",
            quality: hv.quality || "Full HD"
          }
        };
        try { localStorage.setItem(VIDEO_VAULT_KEY, JSON.stringify(payload)); } catch (_) {}
        if (typeof idbPut === "function") {
          try { idbPut(VIDEO_VAULT_IDB, new Blob([JSON.stringify(payload)], { type: "application/json" })).catch(() => {}); } catch (_) {}
        }
      } catch (_) {}
    };
    const removeVideoCompletely = async (targetSrc) => {
      const s = String(targetSrc || "").trim();
      if (!s) return;
      if (s.startsWith("idb:")) {
        try { await idbDelete(s.slice(4)); } catch (_) {}
        if (typeof blobUrlCache !== "undefined") blobUrlCache.delete(s);
      }
      state.deletedMediaSrcs = Array.isArray(state.deletedMediaSrcs) ? state.deletedMediaSrcs : [];
      if (!state.deletedMediaSrcs.includes(s)) state.deletedMediaSrcs.push(s);
      state.media = (state.media || []).filter((m) => !(m && m.type === "video" && String(m.src || "").trim() === s));
      if (state.brand?.heroVideo && String(state.brand.heroVideo.src || "").trim() === s) {
        const nextVid = (state.media || []).find((m) => m && m.type === "video" && m.src);
        state.brand.heroVideo.src = nextVid ? nextVid.src : "";
        if (nextVid && nextVid.title) state.brand.heroVideo.title = nextVid.title;
      }
      state.videoUserManaged = true;
      saveVideoVault();
      saveState();
    };
    /* Sofort beim Laden synchron aus Video-Tresor anwenden */
    (() => {
      const v = readVideoVaultLS();
      if (v && v.managed) applyVideoVaultToState(state, v);
    })();
    /* Sekundaere Absicherung aus IndexedDB (falls localStorage je geleert wurde) */
    setTimeout(async () => {
      try {
        if (typeof idbGet !== "function") return;
        const blob = await idbGet(VIDEO_VAULT_IDB);
        if (!blob || typeof blob.text !== "function") return;
        const txt = await blob.text();
        const idbVault = JSON.parse(txt);
        const lsVault = readVideoVaultLS();
        if (idbVault && idbVault.managed && (!lsVault || (idbVault.updatedAt || 0) > (lsVault.updatedAt || 0))) {
          applyVideoVaultToState(state, idbVault);
          try { localStorage.setItem(VIDEO_VAULT_KEY, JSON.stringify(idbVault)); } catch (_) {}
          saveState();
          if (typeof initHeroVideoPlayer === "function") await initHeroVideoPlayer();
          if (typeof renderVideoSwitcher === "function") await renderVideoSwitcher();
          if (typeof renderGallery === "function") await renderGallery();
          if (typeof renderSupervisorUI === "function") renderSupervisorUI();
        }
      } catch (_) {}
    }, 260);
    /* === V194_VIDEO_VAULT_END === */

    // ================= HELL- / DUNKELMODUS (STANDARD: HELL!) =================
    const applyTheme = (mode) => {
      const theme = mode === "dark" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", theme);
      $("#cgThemeColor")?.setAttribute("content", theme === "light" ? "#f6f7fb" : "#07090f");
      if ($("#cgThemeLbl")) {
        const lg = document.documentElement.getAttribute("lang") || "de";
        const lbls = { de: ["Dunkel", "Hell"], tr: ["Koyu", "Açık"], en: ["Dark", "Light"] };
        const pair = lbls[lg] || lbls.de;
        $("#cgThemeLbl").textContent = theme === "light" ? pair[0] : pair[1];
      }
      try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
    };
    const toggleTheme = () => {
      const cur = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(cur === "light" ? "dark" : "light");
    };
    ["cgThemeToggle"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", toggleTheme);
    });

    // ================= SCHWEBENDER LIVE-TICKER (MINIMIEREN / MAXIMIEREN) =================
    const setTickerMin = (min) => {
  const ft = $("#cgFloatingTicker");
  const btn = $("#cgTickerMinBtn");
  const isMin = !!min;
  if (ft) ft.classList.toggle("is-minimized", isMin);
  if (btn) btn.title = isMin ? "Ticker maximieren" : "Ticker minimieren";
  if (!isMin) {
    const trk = $("#cgTickerTrack");
    if (trk) {
      trk.style.animationDelay = "0s";
      trk.style.animationPlayState = "running";
      if (!trk.innerHTML.trim()) renderTicker();
    }
  }
  try { localStorage.setItem(TICKER_MIN_KEY, isMin ? "1" : "0"); } catch (_) {}
};
    const toggleTicker = () => setTickerMin(!$("#cgFloatingTicker").classList.contains("is-minimized"));
    $("#cgTickerMinBtn").addEventListener("click", toggleTicker);
    $("#cgTickerBadge").addEventListener("click", toggleTicker);

    const getTickerEntries = () => {
      if (Array.isArray(state.brand.tickerEntries) && state.brand.tickerEntries.length) {
        return state.brand.tickerEntries;
      }
      const fallback = (state.brand.tickerItems && state.brand.tickerItems.length)
        ? state.brand.tickerItems
        : ["Clean&Go Berlin · Alles aus einer Hand · WhatsApp: 0176 87450322"];
      return fallback.map((t) => ({ badge: "", color: "red", text: t }));
    };

    const buildTickerMarkup = (entries) => {
      const one = entries.map((e) => {
        const bHtml = e.badge ? `<span class="tk-pill c-${e.color || "red"}">${e.badge}</span>` : "";
        return `<span>${bHtml}${e.text || ""}</span><span class="ticker-sep">✦</span>`;
      }).join("");
      return one + one;
    };

    const renderTicker = () => {
      const rawEntries = getTickerEntries();
      const langNow = window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de");
      const entries = (window.CG_I18N_V190 && window.CG_I18N_V190.translateTickerEntries)
        ? window.CG_I18N_V190.translateTickerEntries(rawEntries, langNow, () => { renderTicker(); })
        : rawEntries;
      const track = $("#cgTickerTrack");
      if (!track) return;
      track.innerHTML = buildTickerMarkup(entries);
      const st = state.brand.tickerStyle || {};
      track.style.fontFamily = st.font || "";
      track.style.fontSize = (Number(st.size) || 13) + "px";
      track.style.animationDuration = (Number(st.speed) || 34) + "s";
      const liveSpan = $("#cgTickerBadge span:last-child");
      if (liveSpan) liveSpan.textContent = (langNow === "tr") ? "CANLI" : "LIVE";
    };

    // ================= INDEXEDDB MEDIA =================
    const openDB = () => new Promise((resolve, reject) => {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    const idbPut = async (k, b) => {
      const db = await openDB();
      return new Promise((res, rej) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(b, k);
        tx.oncomplete = () => res();
        tx.onerror = () => rej(tx.error);
      });
    };
    const idbGet = async (k) => {
      const db = await openDB();
      return new Promise((res, rej) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const r = tx.objectStore(IDB_STORE).get(k);
        r.onsuccess = () => res(r.result || null);
        r.onerror = () => rej(r.error);
      });
    };
    const idbDelete = async (k) => {
      const db = await openDB();
      return new Promise((res, rej) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(k);
        tx.oncomplete = () => res();
        tx.onerror = () => rej(tx.error);
      });
    };
    const resolveMediaSrc = async (src) => {
      if (!src) return "";
      if (src.startsWith("idb:")) {
        if (blobUrlCache.has(src)) return blobUrlCache.get(src);
        try {
          const blob = await idbGet(src.slice(4));
          if (!blob) return "";
          const u = URL.createObjectURL(blob);
          blobUrlCache.set(src, u);
          return u;
        } catch (_) { return ""; }
      }
      return src;
    };

    // ================= HELPERS =================
    const fmtEur = (n) => Number(n || 0).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
    const intlPhoneDigits = () => {
      const digits = (state.brand.whatsappDisplay || "0176 87450322").replace(/[^0-9]/g, "");
      return digits.startsWith("0") ? "49" + digits.slice(1) : digits;
    };
    const telHref = () => `tel:+${intlPhoneDigits()}`;
    const waHref = (msg = "") => {
      const intl = intlPhoneDigits();
      return `https://wa.me/${intl}` + (msg ? `?text=${encodeURIComponent(msg)}` : "");
    };
    let toastTimer = null;
    const showToast = (txt, warn = false) => {
      const el = $("#cgToast");
      el.textContent = txt;
      el.style.background = warn ? "#d97706" : "#16a34a";
      el.classList.add("is-show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove("is-show"), 2500);
    };

    // ================= SCHNELLER 1-DURCHLAUF INTRO-SPLASH (LOEWE + 3D-TEPPICH + 2x3 MINI-PUNKTE) =================
    let spTimers = [];
    const clearSplashTimers = () => { spTimers.forEach(clearTimeout); spTimers = []; };
    const hideSplash = (instant = false) => {
      clearSplashTimers();
      const sp = $("#cgSplash");
      if (!sp) return;
      if (instant) {
        sp.classList.remove("is-exiting");
        sp.classList.add("is-hidden");
        return;
      }
      sp.classList.add("is-exiting");
      spTimers.push(setTimeout(() => {
        sp.classList.add("is-hidden");
        sp.classList.remove("is-exiting");
      }, 520));
    };
    const playSplash = (isReplay = false) => {
      clearSplashTimers();
      const sp = $("#cgSplash");
      if (!sp) return;
      document.documentElement.classList.remove("cg-v158-no-splash");
      sp.classList.remove("is-hidden", "is-exiting", "phase-logo", "splash-done", "hidden", "cg-sp-play");
      sp.style.removeProperty("display");
      sp.style.removeProperty("opacity");
      sp.style.removeProperty("visibility");
      sp.style.removeProperty("pointer-events");
      const startAnim = () => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            sp.classList.add("phase-logo", "cg-sp-play");
            spTimers.push(setTimeout(() => hideSplash(false), 3850));
          });
        });
      };
      if (isReplay) {
        void sp.offsetWidth;
        spTimers.push(setTimeout(startAnim, 45));
      } else {
        const logoImg = sp.querySelector(".splash-logo-wrap img");
        let started = false;
        const goOnce = () => { if (started) return; started = true; startAnim(); };
        const settleMs = 170;
        if (logoImg && typeof logoImg.decode === "function") {
          logoImg.decode().catch(() => {}).finally(() => { spTimers.push(setTimeout(goOnce, settleMs)); });
          spTimers.push(setTimeout(goOnce, 320));
        } else {
          spTimers.push(setTimeout(goOnce, settleMs));
        }
      }
    };
    const initSplash = () => { if (document.getElementById("cgAufbauSplash")) { try { document.documentElement.classList.remove("cg-splash-active"); document.body.classList.remove("splash-lock"); } catch(_){} return; }
      $("#cgSplashSkip")?.addEventListener("click", () => hideSplash(false));
      if (state.settings?.enableSplash === false || window.__cgSkipSplashReturn) {
        hideSplash(true);
      } else {
        playSplash();
      }
      $("#cgReplayIntroBtn")?.addEventListener("click", () => { window.__cgSkipSplashReturn = false; playSplash(true); });
    };

    // ================= SCROLL PROGRESS, ROT AUFLADENDE DOCK-RAHMEN & REIHENFOLGE-SICHERER SCROLL-SPY =================
    let scrollIdleT = null;

    const updateActiveNavByScroll = () => {
      // Ermittelt die tatsaechliche aktuelle Reihenfolge aller sichtbaren Bereiche (auch nach Verschieben/Tauschen!)
      const secs = $$("[data-section]").filter((el) => el.style.display !== "none" && el.offsetHeight > 0);
      if (!secs.length) return;
      const probeY = window.scrollY + (window.innerHeight * 0.32);
      const sorted = secs
        .map((el) => ({ id: el.dataset.section, top: el.getBoundingClientRect().top + window.scrollY }))
        .sort((a, b) => a.top - b.top);
      let activeId = sorted[0].id;
      for (const s of sorted) {
        if (probeY >= s.top - 40) activeId = s.id;
      }
      // Ganz unten auf der Seite automatisch den untersten sichtbaren Bereich aktivieren
      if ((window.scrollY + window.innerHeight) >= (document.documentElement.scrollHeight - 24)) {
        activeId = sorted[sorted.length - 1].id;
      }
      $$("[data-nav]").forEach((el) => el.classList.toggle("is-active", el.dataset.nav === activeId));
    };

    const updateDockScrollRings = (pct01, st = 0) => {
      // Desktop: 3 Buttons laden sich beim Runterscrollen nacheinander rot auf (0-33% WhatsApp, 33-66% Rechner, 66-100% Pfeil)
      const b1 = $("#cgDockWa");
      const b2 = $("#cgOpenCustCalcBtn");
      const b3 = $("#cgTopBtn");
      const segs = [
        [b1, Math.max(0, Math.min(1, pct01 / 0.3333))],
        [b2, Math.max(0, Math.min(1, (pct01 - 0.3333) / 0.3333))],
        [b3, Math.max(0, Math.min(1, (pct01 - 0.6666) / 0.3334))]
      ];
      segs.forEach(([el, frac]) => {
        if (!el) return;
        el.style.setProperty("--charge", (frac * 360).toFixed(1) + "deg");
        el.classList.toggle("is-charged", frac >= 0.98);
      });
      // Mobil: kompakter schwebender Flow-Kreis "Nach oben" laedt sich 0-100% rot auf!
      const mobOrb = $("#cgMobTopBtn");
      if (mobOrb) {
        mobOrb.style.setProperty("--charge", (pct01 * 360).toFixed(1) + "deg");
        mobOrb.classList.toggle("is-charged", pct01 >= 0.98);
        mobOrb.classList.toggle("is-visible", st >= 140);
      }
    };

    let cgV383Scrolled = false;
let cgV383ScrolledDown = false;
let cgV383HdrLockUntil = 0;
let cgV383ScrollRaf = 0;

const runScrollFrameV383 = () => {
  cgV383ScrollRaf = 0;
  const st = window.scrollY || 0;
  const now = Date.now();
  const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct01 = Math.max(0, Math.min(1, st / docH));
  const sBar = $("#cgScrollBar");
  if (sBar) sBar.style.width = `${pct01 * 100}%`;

  /* v383 Anti-Jitter Hysterese (74px / 100px Totzone + 320ms Lock gegen Scroll-Bounce!) */
  if (now >= cgV383HdrLockUntil) {
    let changed = false;
    if (!cgV383Scrolled && st > 90) { cgV383Scrolled = true; changed = true; }
    else if (cgV383Scrolled && st < 16) { cgV383Scrolled = false; changed = true; }
    if (!cgV383ScrolledDown && st > 140) { cgV383ScrolledDown = true; changed = true; }
    else if (cgV383ScrolledDown && st < 40) { cgV383ScrolledDown = false; changed = true; }
    if (changed) {
      cgV383HdrLockUntil = now + 320;
      const hdr = $("#cgHeader");
      if (hdr) hdr.classList.toggle("is-scrolled", cgV383Scrolled);
      document.body.classList.toggle("is-scrolled-down", cgV383ScrolledDown);
    }
  }

  if (!document.body.classList.contains("is-actively-scrolling")) {
    document.body.classList.add("is-actively-scrolling");
  }
  clearTimeout(scrollIdleT);
  scrollIdleT = setTimeout(() => document.body.classList.remove("is-actively-scrolling"), 380);
  updateDockScrollRings(pct01, st);
  updateActiveNavByScroll();
};

const onScroll = () => {
  if (!cgV383ScrollRaf) cgV383ScrollRaf = requestAnimationFrame(runScrollFrameV383);
};
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    $("#cgTopBtn")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    $("#cgMobTopBtn")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Navigation wird dynamisch durch renderNavTabs() verwaltet (inkl. Supervisor-Verknuepfung!)

    const initScrollSpy = () => { updateActiveNavByScroll(); };

    // ================= SINGLE MODAL MANAGER (+ HANDY ZURUECK-TASTE & RECHTS-WISCH!) =================
    let cgModalHistActive = false;
    let cgIgnoreNextPop = false;
    let cgClosingFromPop = false;
    let cgPopCleanupTimer = null;

    const hasAnyOpenOverlay = () => !!(
      document.querySelector(".cg-modal.is-open") ||
      $("#cgFloatCalc")?.classList.contains("is-open") ||
      $("#cgStyleInspector")?.classList.contains("is-open") ||
      $("#cgMusicDock")?.classList.contains("is-open")
    );

    const ensureModalHistory = () => {
      if (cgPopCleanupTimer) {
        clearTimeout(cgPopCleanupTimer);
        cgPopCleanupTimer = null;
      }
      if (!cgModalHistActive) {
        try {
          history.pushState({ cgOverlay: true, ts: Date.now() }, "");
          cgModalHistActive = true;
        } catch (_) {}
      }
    };

    const releaseModalHistoryIfEmpty = () => {
      if (cgClosingFromPop || !cgModalHistActive) return;
      if (cgPopCleanupTimer) clearTimeout(cgPopCleanupTimer);
      cgPopCleanupTimer = setTimeout(() => {
        cgPopCleanupTimer = null;
        if (!hasAnyOpenOverlay() && cgModalHistActive) {
          cgModalHistActive = false;
          cgIgnoreNextPop = true;
          try { history.back(); } catch (_) { cgIgnoreNextPop = false; }
          setTimeout(() => { cgIgnoreNextPop = false; }, 220);
        }
      }, 90);
    };

    const openModal = (id) => {
      const m = document.getElementById(id);
      if (!m) return;
      const box = m.querySelector(".cg-modal-box");
      if (box) {
        box.style.transition = "";
        box.style.transform = "";
        box.style.opacity = "";
      }
      m.classList.add("is-open");
      m.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      ensureModalHistory();
    };
    const closeAllModals = () => {
      $$(".cg-modal.is-open").forEach((m) => {
        m.classList.remove("is-open");
        m.setAttribute("aria-hidden", "true");
        const box = m.querySelector(".cg-modal-box");
        if (box) {
          box.style.transition = "";
          box.style.transform = "";
          box.style.opacity = "";
        }
        $$("video", m).forEach((v) => { try { v.pause(); } catch (_) {} });
      });
      document.body.classList.remove("modal-open");
      releaseModalHistoryIfEmpty();
    };

    // Handy Zurueck-Taste / Edge-Back-Wisch schliesst geoeffnete Fenster statt die Seite zu verlassen!
    window.addEventListener("popstate", () => {
      if (cgIgnoreNextPop) {
        cgIgnoreNextPop = false;
        return;
      }
      if (!hasAnyOpenOverlay()) {
        cgModalHistActive = false;
        return;
      }
      cgClosingFromPop = true;
      cgModalHistActive = false;
      if (document.querySelector(".cg-modal.is-open")) {
        closeAllModals();
      } else if ($("#cgFloatCalc")?.classList.contains("is-open")) {
        $("#cgFloatCalc").classList.remove("is-open");
      } else if ($("#cgMusicDock")?.classList.contains("is-open")) {
        if (typeof window.__cgCloseMusicPopover === "function") window.__cgCloseMusicPopover();
      } else if ($("#cgStyleInspector")?.classList.contains("is-open")) {
        $("#cgStyleInspector").classList.remove("is-open");
      }
      cgClosingFromPop = false;
      if (hasAnyOpenOverlay()) ensureModalHistory();
    });

    // Rechts-Wischen (Swipe-Right) direkt auf jedem geoeffneten Fenster schliesst es weich!
    (() => {
      let swModal = null, swBox = null, sx = 0, sy = 0, st = 0, locked = false, canceled = false;
      const isHorizScrollable = (el, stopAt) => {
        let cur = el;
        while (cur && cur !== stopAt && cur !== document.body) {
          if (cur.scrollWidth > cur.clientWidth + 6) {
            const ov = getComputedStyle(cur).overflowX;
            if (ov === "auto" || ov === "scroll") return true;
          }
          cur = cur.parentElement;
        }
        return false;
      };
      document.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        const m = e.target.closest(".cg-modal.is-open");
        if (!m) return;
        if (e.target.closest("input, textarea, select, [type='range'], .ba-stage")) return;
        const box = m.querySelector(".cg-modal-box");
        if (!box || isHorizScrollable(e.target, box)) return;
        swModal = m;
        swBox = box;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
        st = Date.now();
        locked = false;
        canceled = false;
      }, { passive: true });

      document.addEventListener("touchmove", (e) => {
        if (!swBox || canceled || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - sx;
        const dy = e.touches[0].clientY - sy;
        if (!locked) {
          if (Math.abs(dy) > 14 && Math.abs(dy) >= Math.abs(dx)) {
            canceled = true;
            return;
          }
          if (dx > 16 && dx > Math.abs(dy) * 1.45) {
            locked = true;
            swBox.style.transition = "none";
          } else {
            return;
          }
        }
        const shift = Math.max(0, dx);
        swBox.style.transform = `translateX(${shift}px)`;
        swBox.style.opacity = String(Math.max(0.45, 1 - shift / 360));
      }, { passive: true });

      const finishSwipe = (e) => {
        if (!swBox) return;
        const box = swBox;
        const wasLocked = locked;
        const dx = (e.changedTouches && e.changedTouches[0]) ? (e.changedTouches[0].clientX - sx) : 0;
        const dt = Date.now() - st;
        swModal = null; swBox = null; locked = false; canceled = false;
        if (!wasLocked) return;

        if (dx > 82 || (dx > 46 && dt < 260)) {
          box.style.transition = "transform 0.19s ease-out, opacity 0.19s ease-out";
          box.style.transform = "translateX(110%)";
          box.style.opacity = "0";
          setTimeout(() => closeAllModals(), 185);
        } else {
          box.style.transition = "transform 0.22s ease, opacity 0.22s ease";
          box.style.transform = "translateX(0)";
          box.style.opacity = "1";
          setTimeout(() => {
            box.style.transition = "";
            box.style.transform = "";
            box.style.opacity = "";
          }, 230);
        }
      };
      document.addEventListener("touchend", finishSwipe, { passive: true });
      document.addEventListener("touchcancel", finishSwipe, { passive: true });
    })();

    document.addEventListener("click", (e) => {
      const ob = e.target.closest("[data-open-modal]");
      if (ob) { openModal(ob.dataset.openModal); return; }
      if (e.target.closest("[data-close-modal]") || e.target.classList.contains("cg-modal")) closeAllModals();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if ($("#cgMusicDock")?.classList.contains("is-open") && typeof window.__cgCloseMusicPopover === "function") {
          window.__cgCloseMusicPopover();
        }
        closeAllModals();
      }
    });

    // ================= LIVE IN-PAGE OVERRIDES ANWENDEN =================
    const applyAllOverrides = () => {
      const ovs = state.overrides || {};
      Object.entries(ovs).forEach(([id, cfg]) => {
        const el = document.querySelector(`[data-edit-id="${CSS.escape(id)}"]`);
        if (!el || !cfg) return;
        const curLangCode = document.documentElement.getAttribute("lang") || "de";
        if (curLangCode === "de" && typeof cfg.text === "string" && el.children.length === 0) {
          el.textContent = cfg.text;
        }
        const s = cfg.style || {};
        if (s.fontFamily !== undefined) el.style.fontFamily = s.fontFamily;
        if (s.fontSize !== undefined) el.style.fontSize = s.fontSize;
        if (s.fontWeight !== undefined) el.style.fontWeight = s.fontWeight;
        if (s.fontStyle !== undefined) el.style.fontStyle = s.fontStyle;
        if (s.textDecoration !== undefined) el.style.textDecoration = s.textDecoration;
        if (s.textTransform !== undefined) el.style.textTransform = s.textTransform;
        if (s.textAlign !== undefined) el.style.textAlign = s.textAlign;
        if (s.color !== undefined) el.style.color = s.color;
        if (s.backgroundColor !== undefined) el.style.backgroundColor = s.backgroundColor;
        if (s.border !== undefined) el.style.border = s.border;
        if (s.borderRadius !== undefined) el.style.borderRadius = s.borderRadius;
      });
    };

    // ================= SOCIAL MEDIA ICONS IM FOOTER & KONTAKT =================
    const normalizeTikTokUrl = (val) => {
      const v = String(val || "").trim();
      if (!v) return "";
      if (v.startsWith("@")) return "https://www.tiktok.com/" + v;
      if (!/^https?:\/\//i.test(v) && !v.includes("/")) return "https://www.tiktok.com/@" + v;
      return v;
    };
    const renderSocials = () => {
      const s = state.brand.socials || {};
      const ttUrl = normalizeTikTokUrl(s.tiktok);
      const ttHandle = ttUrl.match(/@[A-Za-z0-9._-]+/)?.[0] || "";
      const list = [
        { key: "instagram", cls: "s-ig", label: "Instagram", url: s.instagram },
        { key: "facebook",  cls: "s-fb", label: "Facebook",  url: s.facebook },
        { key: "tiktok",    cls: "s-tt", label: ttHandle ? `TikTok (${ttHandle})` : "TikTok", url: ttUrl },
        { key: "youtube",   cls: "s-yt", label: "YouTube",   url: s.youtube },
        { key: "whatsapp",  cls: "s-wa", label: "WhatsApp (24/7)", url: waHref("Hallo Clean&Go Berlin!") }
      ].filter((x) => x.url && x.url.trim());

      const htmlStr = list.map((x) => `
        <a class="social-btn ${x.cls}" href="${escHtml(x.url)}" target="_blank" rel="noopener" title="${escHtml(x.label)}" aria-label="${escHtml(x.label)}">
          ${SOCIAL_SVGS[x.key]}
        </a>
      `).join("");
      if ($("#cgSocialRow")) $("#cgSocialRow").innerHTML = htmlStr;
      if ($("#cgContactSocialRow")) $("#cgContactSocialRow").innerHTML = htmlStr;
    };

    // ================= BRANDING =================
    const applyBranding = async () => {
      const b = state.brand;
      const map = {
        subtitle: b.subtitle,
        owner: b.owner,
        companyOwner: `${b.company} · Inh. ${b.owner}`,
        whatsappDisplay: b.whatsappDisplay,
        email: b.email,
        website: b.website,
        address: b.address || "Potsdamer Straße 37, 14943 Luckenwalde",
        serviceHoursPhone: b.serviceHoursPhone || "Mo–Fr 09:00–18:00 · Sa 10:00–15:00 Uhr",
        serviceHoursWa: b.serviceHoursWa || "24/7",
        deliveryNote: b.deliveryNote || "Abholung & Lieferung: 1–3 Werktage",
        copyrightText: b.copyrightText || `© 2027 ${b.company} · Inh. ${b.owner}`,
        heroHeadline: b.heroHeadline,
        heroAccent: b.heroAccent,
        heroDesc: b.heroDesc
      };
      if (window.cgI18nBrandingMap) window.cgI18nBrandingMap(b, map);
      $$("[data-bind]").forEach((el) => {
        if (map[el.dataset.bind] !== undefined) el.textContent = map[el.dataset.bind];
      });
      $$(".cg-wa-link").forEach((a) => {
        a.href = waHref(typeof getLangWaGreeting === "function" ? getLangWaGreeting() : "Hallo Clean&Go Berlin, ich interessiere mich für eine Dienstleistung.");
      });
      $$(".cg-tel-link").forEach((a) => {
        a.href = telHref();
      });
      ["cgMailLink", "cgFooterMail"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.href = `mailto:${b.email}`;
      });
      // Footer Google-Maps Mini-Ansicht dynamisch mit Firmenadresse synchronisieren
      const mapAddr = (b.address || "Potsdamer Straße 37, 14943 Luckenwalde").trim();
      const mapQuery = encodeURIComponent(mapAddr);
      const mapLink = $("#cgFooterMapLink");
      const mapFrame = $("#cgFooterMapFrame");
      if (mapLink) mapLink.href = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
      if (mapFrame) {
        const nextEmbed = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
        if (mapFrame.dataset.lastAddr !== mapAddr) {
          mapFrame.dataset.lastAddr = mapAddr;
          mapFrame.src = nextEmbed;
        }
      }
      /* V190_LOGO_SYNC_START */
      b.headerLine3 = "";
      if (!localStorage.getItem("cg_logo_v190_synced")) {
        b.logoSrc = "./assets/logo.png?v=427";
        try { localStorage.setItem("cg_logo_v190_synced", "1"); } catch (_) {}
      }
      if (!localStorage.getItem("cg_prices_v190_synced")) {
        try {
          var cgZeroCats = { garten: 1, gebaeude: 1, buero: 1, winter: 1, entruemp: 1 };
          if (typeof state !== "undefined" && state && Array.isArray(state.services)) {
            state.services.forEach(function(svc) {
              if (svc && cgZeroCats[svc.id] && Array.isArray(svc.prices)) {
                svc.prices.forEach(function(p) {
                  if (p && typeof p === "object") p.price = 0;
                });
              }
            });
          }
          for (var cgKi = 0; cgKi < localStorage.length; cgKi++) {
            var cgKey = localStorage.key(cgKi);
            if (!cgKey || cgKey === "cg_prices_v190_synced") continue;
            var cgRaw = localStorage.getItem(cgKey);
            if (cgRaw && cgRaw.charAt(0) === "{" && cgRaw.indexOf("\"services\"") !== -1 && cgRaw.indexOf("\"garten\"") !== -1) {
              try {
                var cgObj = JSON.parse(cgRaw);
                if (cgObj && Array.isArray(cgObj.services)) {
                  var cgDid = false;
                  cgObj.services.forEach(function(svc) {
                    if (svc && cgZeroCats[svc.id] && Array.isArray(svc.prices)) {
                      svc.prices.forEach(function(p) {
                        if (p && Number(p.price || 0) !== 0) {
                          p.price = 0;
                          cgDid = true;
                        }
                      });
                    }
                  });
                  if (cgDid) localStorage.setItem(cgKey, JSON.stringify(cgObj));
                }
              } catch (_) {}
            }
          }
          localStorage.setItem("cg_prices_v190_synced", "1");
        } catch (_) {}
      }
      const rawLogoSrc = (await resolveMediaSrc(b.logoSrc)) || "./assets/logo.png?v=427";
      const logoSrc = /^\.\/assets\/logo(?:-premium)?\.png(\?v=\d+)?/i.test(rawLogoSrc) ? "./assets/logo.png?v=427" : rawLogoSrc;
      /* V190_LOGO_SYNC_END */
      $$(".cg-logo-img").forEach((img) => {
        img.onerror = () => { img.onerror = null; img.src = DEFAULT_LOGO_SVG; };
        img.src = logoSrc;
      });
      if ($("#cgFavicon")) $("#cgFavicon").href = logoSrc;
      // Optionale 3. Zeile im Header & Footer (Header weitet sich sanft nur bei 3. Zeile!)
      const hl3 = (b.headerLine3 || "").trim();
      const fl3 = (b.footerLine3 || "").trim();
      const hl3El = $("#cgHeaderLine3");
      const fl3El = $("#cgFooterLine3");
      if (hl3El) hl3El.textContent = hl3;
      document.documentElement.classList.toggle("has-header-line3", hl3.length > 0);
      if (fl3El) {
        fl3El.textContent = fl3;
        fl3El.classList.toggle("is-visible", fl3.length > 0);
      }
      renderTicker();
      renderSocials();
      applyAllOverrides();
    };

    // ================= 6 DIENSTLEISTUNGEN (MIT INTEGRIERTER KURZ-INFO & HAND-DRAG!) =================
    const openSvcInfoSet = new Set();

    const renderServices = () => {
      const ui = (k, fb) => (window.cgI18nUI ? window.cgI18nUI(k, fb) : fb);
      const getLoc = (s) => (window.cgI18nSvc ? window.cgI18nSvc(s) : s);
      $("#cgServicesGrid").innerHTML = state.services.map((s, idx) => {
        const loc = getLoc(s);
        const bullets = (loc.quickBullets && loc.quickBullets.length) ? loc.quickBullets : [loc.desc || s.desc];
        const isOpen = openSvcInfoSet.has(s.id);
        const waMsg = window.cgI18nWaSvc ? window.cgI18nWaSvc(s) : `Hallo Clean&Go Berlin, ich interessiere mich f\u00FCr: ${s.name}.`;
        return `
        <article class="service-card ${idx === 0 ? "is-first" : ""}" data-svc-idx="${idx}" data-edit-id="svc-card-${s.id}">
          <div class="card-move-bar">
            <span class="cg-drag-handle" data-hand-drag="service" data-drag-idx="${idx}" title="${ui("dragTitle", "Gedr\u00FCckt halten & auf andere Karte ziehen")}">${ui("dragLbl", "\u270B Ziehen")}</span>
            <button type="button" class="cm-btn" data-svc-move="${idx}" data-dir="-1" title="${ui("swapLeft", "Nach links/oben tauschen")}">\u25C0</button>
            <button type="button" class="cm-btn" data-svc-move="${idx}" data-dir="1" title="${ui("swapRight", "Nach rechts/unten tauschen")}">\u25B6</button>
          </div>
          <div class="service-top">
            <span class="service-badge">${String(idx + 1).padStart(2, "0")}${idx === 0 ? ui("coreBadge", " \u00B7 KERNKOMPETENZ") : ""}</span>
            <span class="svc-icon-box" aria-hidden="true">${SVG_ICONS[s.icon] || SVG_ICONS.carpet}</span>
          </div>
          <h3 data-edit-id="svc-title-${s.id}">${loc.name || s.name}</h3>
          <p data-edit-id="svc-desc-${s.id}">${loc.desc || s.desc}</p>
          <ul class="svc-bullets ${isOpen ? "is-open" : ""}" data-svc-bullets="${s.id}">
            ${bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <div class="service-actions" style="flex-wrap:wrap">
            <button type="button" class="btn btn-outline btn-sm" data-svc-info="${s.id}">${isOpen ? ui("svcBtnLess", "\u25B4 Weniger") : ui("svcBtnInfo", "\u2139 Kurz-Info")}</button>
            <button type="button" class="btn btn-outline btn-sm" data-jump-cat="${s.id}">${ui("svcBtnPrices", "\uD83D\uDCB6 Preise")}</button>
            <a class="btn btn-wa btn-sm" href="${waHref(waMsg)}" target="_blank" rel="noopener">${ui("svcBtnAsk", "Anfragen")}</a>
          </div>
        </article>`;
      }).join("");

      const qf = $("#qfService");
      if (qf) {
        const prevVal = qf.value;
        qf.innerHTML = state.services.map((s) => {
          const loc = getLoc(s);
          return `<option value="${s.name}">${loc.name || s.name}</option>`;
        }).join("");
        if (prevVal) qf.value = prevVal;
      }

      $$("[data-svc-info]").forEach((btn) => btn.addEventListener("click", (e) => {
        if (liveEditActive) return;
        e.stopPropagation();
        const id = btn.dataset.svcInfo;
        if (openSvcInfoSet.has(id)) openSvcInfoSet.delete(id);
        else openSvcInfoSet.add(id);
        const ul = document.querySelector(`[data-svc-bullets="${CSS.escape(id)}"]`);
        const nowOpen = openSvcInfoSet.has(id);
        if (ul) {
          if (nowOpen) {
            ul.style.maxHeight = "0px";
            ul.classList.add("is-open");
            const targetH = Math.max(120, ul.scrollHeight + 28);
            requestAnimationFrame(() => { ul.style.maxHeight = targetH + "px"; });
          } else {
            ul.style.maxHeight = (ul.scrollHeight + 12) + "px";
            void ul.offsetHeight;
            requestAnimationFrame(() => {
              ul.classList.remove("is-open");
              ul.style.maxHeight = "0px";
            });
          }
        }
        btn.classList.toggle("is-info-open", nowOpen);
        btn.setAttribute("aria-expanded", nowOpen ? "true" : "false");
        btn.textContent = nowOpen ? ui("svcBtnLess", "\u25B4 Weniger") : ui("svcBtnInfo", "\u2139 Kurz-Info");
      }));
      $$(".svc-bullets.is-open").forEach((ul) => { ul.style.maxHeight = Math.max(140, ul.scrollHeight + 32) + "px"; });

      $$("[data-svc-move]").forEach((b) => b.addEventListener("click", (e) => {
        e.stopPropagation();
        const i = Number(b.dataset.svcMove);
        const dir = Number(b.dataset.dir);
        const j = i + dir;
        if (j < 0 || j >= state.services.length) return;
        [state.services[i], state.services[j]] = [state.services[j], state.services[i]];
        saveState();
        renderServices();
        setPriceAccordion(false);
        showToast(ui("swappedToast", "Dienstleistungs-Karten getauscht"));
      }));

      $$("[data-jump-cat]").forEach((btn) => btn.addEventListener("click", () => {
        if (liveEditActive) return;
        activePriceCat = btn.dataset.jumpCat;
        setPriceAccordion(true);
        renderPrices();
        document.getElementById("preise")?.scrollIntoView({ behavior: "smooth" });
      }));

      wireHandDragHandles();
      applyAllOverrides();
      if (window.CG_I18N_V190) window.CG_I18N_V190.syncServiceDom();
    };

    // ================= EINKLAPPBARE PREISLISTE & LIVE-TARIFRECHNER (STANDARD: EINGEKLAPPT!) =================
    let priceAccordionOpen = false;
    const setPriceAccordion = (open) => {
      priceAccordionOpen = !!open;
      const bar = $("#cgPriceAccBar");
      const wrap = $("#cgPriceShellWrap");
      const lbl = $("#cgPriceToggleLbl");
      bar?.classList.toggle("is-open", priceAccordionOpen);
      bar?.setAttribute("aria-expanded", String(priceAccordionOpen));
      wrap?.classList.toggle("is-open", priceAccordionOpen);
      if (lbl) lbl.textContent = priceAccordionOpen ? (window.cgI18nUI ? window.cgI18nUI("accClose", "Schlie\u00DFen") : "Schlie\u00DFen") : (window.cgI18nUI ? window.cgI18nUI("accOpen", "\u00D6ffnen") : "\u00D6ffnen");
      if (priceAccordionOpen) {
        renderPrices();
      }
      setTimeout(updateActiveNavByScroll, 60);
    };

    $("#cgPriceAccBar")?.addEventListener("click", (e) => {
      if (liveEditActive && e.target.closest("[data-edit-id]")) return;
      setPriceAccordion(!priceAccordionOpen);
    });
    $("#cgPriceAccBar")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setPriceAccordion(!priceAccordionOpen);
      }
    });

    // ================= v89: 4 EINKLAPPBARE KONTAKT-KARTEN IM 2x2 RASTER (ALLE STANDARD: EINGEKLAPPT!) =================
    const kontaktAccState = { steps: false, plz: false, info: false, form: false };
    const setKontaktAccordion = (key, open) => {
      const cfgMap = {
        steps: { bar: "#cgStepsAccBar", wrap: "#cgStepsCollapseWrap", lbl: "#cgStepsToggleLbl", closed: "Öffnen" },
        plz:   { bar: "#cgPlzAccBar",   wrap: "#cgPlzCollapseWrap",   lbl: "#cgPlzToggleLbl",   closed: "Öffnen" },
        info:  { bar: "#cgInfoAccBar",  wrap: "#cgInfoCollapseWrap",  lbl: "#cgInfoToggleLbl",  closed: "Öffnen" },
        form:  { bar: "#cgFormAccBar",  wrap: "#cgFormCollapseWrap",  lbl: "#cgFormToggleLbl",  closed: "Öffnen" }
      };
      const c = cfgMap[key];
      if (!c) return;
      kontaktAccState[key] = !!open;
      const bar = $(c.bar);
      const wrap = $(c.wrap);
      const lbl = $(c.lbl);
      const card = bar?.closest(".ct-acc-card");
      bar?.classList.toggle("is-open", kontaktAccState[key]);
      bar?.setAttribute("aria-expanded", String(kontaktAccState[key]));
      wrap?.classList.toggle("is-open", kontaktAccState[key]);
      card?.classList.toggle("is-open", kontaktAccState[key]);
      if (lbl) lbl.textContent = kontaktAccState[key] ? (window.cgI18nUI ? window.cgI18nUI("accClose", "Schlie\u00DFen") : "Schlie\u00DFen") : (window.cgI18nUI ? window.cgI18nUI("accOpen", c.closed) : c.closed);
      if (key === "steps" && kontaktAccState[key]) {
        $$("#cgStepsCollapseWrap .step-card").forEach((el) => el.classList.add("cg-inview"));
      }
      setTimeout(updateActiveNavByScroll, 60);
    };
    const setStepsAccordion = (open) => setKontaktAccordion("steps", open);
    const setPlzAccordion = (open) => setKontaktAccordion("plz", open);

    [["steps", "#cgStepsAccBar"], ["plz", "#cgPlzAccBar"], ["info", "#cgInfoAccBar"], ["form", "#cgFormAccBar"]].forEach(([key, sel]) => {
      const bar = $(sel);
      if (!bar) return;
      bar.addEventListener("click", (e) => {
        if (liveEditActive && e.target.closest("[data-edit-id]")) return;
        setKontaktAccordion(key, !kontaktAccState[key]);
      });
      bar.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setKontaktAccordion(key, !kontaktAccState[key]);
        }
      });
    });
    // Hero-Button "Preise & Tarife berechnen" klappt die Preisliste direkt mit auf!
    document.querySelector('[data-edit-id="hero-cta-price"]')?.addEventListener("click", () => {
      if (liveEditActive) return;
      setPriceAccordion(true);
    });

    // ================= PREISLISTE & TARIFRECHNER =================
    const getActiveService = () => state.services.find((s) => s.id === activePriceCat) || state.services[0];
    const getActiveTariff = () => state.tariffs.find((t) => t.id === activeTariffId) || state.tariffs[0];

    const getPricedCarpetItems = () => {
      const tep = state.services.find((s) => s.id === "teppich") || state.services[0];
      return (tep?.prices || []).filter((p) => Number(p.price || 0) > 0);
    };

    const updateCarpetCalc = () => {
      const items = getPricedCarpetItems();
      if (!items.length) return;
      const ui = (k, fb) => (window.cgI18nUI ? window.cgI18nUI(k, fb) : fb);
      const itemIdx = Math.max(0, Math.min(items.length - 1, Number($("#calcType").value || 0)));
      const item = items[itemIdx];
      const itemLoc = window.cgI18nCarpetItem ? window.cgI18nCarpetItem(item, itemIdx) : item;
      const len = Math.max(0.5, Number($("#calcLen").value || 0));
      const wid = Math.max(0.5, Number($("#calcWid").value || 0));
      const area = len * wid;
      const checkedEx = $$("#calcExtrasChecks input:checked");
      const extra = checkedEx.reduce((sum, el) => sum + Number(el.value || 0), 0);
      const extraNames = checkedEx.map((el) => (window.cgI18nExtraLabel ? window.cgI18nExtraLabel(el) : el.dataset.exLbl)).filter(Boolean);
      const tariff = getActiveTariff();
      const tLoc = window.cgI18nTariff ? window.cgI18nTariff(tariff) : tariff;
      const mult = Number(tariff.factor || 1);
      const isSqm = (item?.unit || "").includes("m\u00B2");
      const total = (isSqm ? Number(item.price) * mult * area : Number(item.price) * mult) + extra;
      const langNow = window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : "de";
      const areaTxt = langNow === "en" ? area.toFixed(2) + " m\u00B2" : area.toFixed(2).replace(".", ",") + " m\u00B2";

      $("#calcMeta").textContent = `${isSqm ? areaTxt : ui("flatRate", "Pauschale")} \u00B7 ${tLoc.name || tariff.name}`;
      $("#calcTotal").textContent = fmtEur(total);
      $("#calcWaBtn").dataset.msg =
        ui("waCalcIntro", "Hallo Clean&Go Berlin, ich m\u00F6chte eine Teppichreinigung anfragen:\n") +
        ui("waCalcType", "\u2022 Art: ") + `${itemLoc.title || item.title}\n` +
        ui("waCalcSize", "\u2022 Ma\u00DFe: ") + `${len} m \u00D7 ${wid} m (${areaTxt})\n` +
        ui("waCalcTariff", "\u2022 Tarif: ") + `${tLoc.name || tariff.name} (${tLoc.meta || tariff.meta})\n` +
        (extraNames.length ? ui("waCalcExtras", "\u2022 Extras: ") + `${extraNames.join(", ")}\n` : "") +
        ui("waCalcTotal", "\u2022 Richtpreis: ca. ") + `${fmtEur(total)}`;
    };

    const renderPrices = () => {
      const svc = getActiveService();
      const isCarpet = svc.id === "teppich";
      const tariff = getActiveTariff();
      const mult = isCarpet ? Number(tariff.factor || 1) : 1;
      const ui = (k, fb) => (window.cgI18nUI ? window.cgI18nUI(k, fb) : fb);

      const cgTabShort = (id, fullTxt) => {
        const lg = window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de");
        const map = {
          de: { teppich: "Teppich", garten: "Garten", gebaeude: "Geb\u00E4ude", buero: "B\u00FCro", fenster: "Fenster", entruempelung: "Entr\u00FCmpelung", winterdienst: "Winterdienst" },
          tr: { teppich: "Hal\u0131", garten: "Bah\u00E7e", gebaeude: "Bina", buero: "Ofis", fenster: "Cam", entruempelung: "Tahliye", winterdienst: "K\u0131\u015F" },
          en: { teppich: "Carpet", garten: "Garden", gebaeude: "Building", buero: "Office", fenster: "Window", entruempelung: "Clearance", winterdienst: "Winter" }
        };
        const hit = (map[lg] || map.de)[String(id || "").toLowerCase()];
        if (hit) return hit;
        return String(fullTxt || "").trim().split(/[\s&/]+/)[0] || String(fullTxt || "").trim();
      };
      $("#cgPriceTabs").innerHTML = state.services.map((s) => {
        const sLoc = window.cgI18nSvc ? window.cgI18nSvc(s) : s;
        const full = sLoc.name || s.name;
        const shrt = cgTabShort(s.id, full);
        return `<button type="button" class="cat-tab ${s.id === activePriceCat ? "is-active" : ""}" data-pcat="${s.id}" title="${full}"><span class="cg-ptab-full">${full}</span><span class="cg-ptab-short">${shrt}</span></button>`;
      }).join("") + `<button type="button" class="cg-tabs-lion-btn" id="cgPriceTabsLionBtn" title="Clean&amp;Go Berlin" aria-label="Clean&amp;Go Berlin"><img class="cg-logo-img" src="./assets/logo.png?v=427" alt="Clean&amp;Go" decoding="async"></button>`;
      $("#cgPriceTabsLionBtn")?.addEventListener("click", (e) => {
        e.stopPropagation();
        if (typeof window.__cgV203LionTap === "function") { window.__cgV203LionTap(); return; }
        const origTrig = document.querySelector("[data-owner-calc-trigger]");
        if (origTrig) origTrig.click();
      });
      $$("[data-pcat]").forEach((b) => b.addEventListener("click", () => {
        activePriceCat = b.dataset.pcat;
        renderPrices();
      }));

      const tBar = $("#cgTariffBar");
      tBar.classList.toggle("is-hidden", !isCarpet);
      if (isCarpet) {
        tBar.innerHTML = state.tariffs.map((t) => {
          const tLoc = window.cgI18nTariff ? window.cgI18nTariff(t) : t;
          return `<button type="button" class="tariff-btn ${t.id === activeTariffId ? "is-active" : ""}" data-tid="${t.id}">
            <span class="tariff-name">${tLoc.name || t.name}</span>
            <span class="tariff-meta">${tLoc.meta || t.meta}</span>
          </button>`;
        }).join("");
        $$("[data-tid]").forEach((b) => b.addEventListener("click", () => {
          activeTariffId = b.dataset.tid;
          renderPrices();
        }));
      }

      const csLang = window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de");
      const csBtnTxt = csLang === "tr" ? "\u00D6l\u00E7\u00FC & m\u00B2 \u00C7izimi" : (csLang === "en" ? "Size & m\u00B2 Sketch" : "Ma\u00DFe & m\u00B2-Skizze");
      $("#cgPriceList").innerHTML = (svc.prices || []).map((r, ri) => {
        const val = Number(r.price || 0);
        const pLoc = window.cgI18nPriceRow ? window.cgI18nPriceRow(svc.id, ri, r) : r;
        const unitTxt = pLoc.unit || (window.cgI18nUnit ? window.cgI18nUnit(r.unit || "") : (r.unit || ""));
        const sketchBtn = isCarpet ? `<button type="button" class="cg-cs-row-btn" data-cs-open="${ri}" title="${csBtnTxt}"><span class="cg-cs-ico" aria-hidden="true">\uD83D\uDCD0</span><span>${csBtnTxt}</span></button>` : "";
        return `
          <div class="price-row ${isCarpet ? "has-carpet-sketch" : ""}" data-edit-id="pr-${svc.id}-${ri}">
            <div class="price-row-main">
              <div class="price-row-title">${pLoc.title || r.title}</div>
              <div class="price-row-sub">${pLoc.note || r.note || ""}</div>
              ${sketchBtn}
            </div>
            <div class="price-row-val">
              <div class="price-amount">${val > 0 ? fmtEur(val * mult) : ui("onRequest", "Auf Anfrage")}</div>
              <span class="price-unit">${unitTxt}</span>
            </div>
          </div>
        `;
      }).join("");
      window.__cgV198CarpetBridge = { getAllServices: () => (state.services || []).map((s) => { const sl = window.cgI18nSvc ? window.cgI18nSvc(s) : s; return { id: s.id, name: sl.name || s.name, rawName: s.name, prices: (s.prices || []).map((r, ri) => { const pl = window.cgI18nPriceRow ? window.cgI18nPriceRow(s.id, ri, r) : r; return { idx: ri, rawTitle: r.title || "", title: pl.title || r.title || "", note: pl.note || r.note || "", price: Number(r.price || 0), unit: pl.unit || r.unit || "" }; }) }; }),
        getCarpets: () => {
          const tSvc = (state.services || []).find((s) => s.id === "teppich") || state.services[0];
          return (tSvc && Array.isArray(tSvc.prices)) ? tSvc.prices.map((r, idx) => {
            const loc = window.cgI18nPriceRow ? window.cgI18nPriceRow("teppich", idx, r) : r;
            return { idx, rawTitle: r.title || "", title: loc.title || r.title || "", note: loc.note || r.note || "", basePrice: Number(r.price || 0) };
          }) : [];
        },
        getTariff: () => {
          const t = getActiveTariff();
          const loc = window.cgI18nTariff ? window.cgI18nTariff(t) : t;
          return { id: t.id, name: loc.name || t.name || "Standard", factor: Number(t.factor || 1) };
        },
        getTariffs: () => (state.tariffs || []).map((t) => {
          const loc = window.cgI18nTariff ? window.cgI18nTariff(t) : t;
          return { id: t.id, name: loc.name || t.name, factor: Number(t.factor || 1), active: t.id === activeTariffId };
        }),
        setTariff: (tid) => { if (!tid) return; activeTariffId = tid; renderPrices(); },
        fmtEur: (n) => fmtEur(n),
        waHref: (msg) => waHref(msg)
      };
      $$("[data-cs-open]", $("#cgPriceList")).forEach((btn) => btn.addEventListener("click", (e) => {
        if (liveEditActive) return;
        e.stopPropagation();
        if (typeof window.cgOpenCarpetSketchModal === "function") {
          window.cgOpenCarpetSketchModal(Number(btn.dataset.csOpen || 0));
        }
      }));
      if (typeof window.__cgV198RefreshSketch === "function") { setTimeout(() => window.__cgV198RefreshSketch(), 0); }

      $("#cgCarpetCalc").classList.toggle("is-hidden", !isCarpet);
      $("#cgPriceGridWrap").classList.toggle("no-calc", !isCarpet);

      if (isCarpet) {
        const items = getPricedCarpetItems();
        const sel = $("#calcType");
        const prev = sel.value;
        sel.innerHTML = items.map((r, i) => {
          const cLoc = window.cgI18nCarpetItem ? window.cgI18nCarpetItem(r, i) : r;
          return `<option value="${i}">${cLoc.title || r.title}</option>`;
        }).join("");
        if (prev && Number(prev) < items.length) sel.value = prev;
        if (window.CG_I18N_V190) window.CG_I18N_V190.localizeCalcExtras();
        updateCarpetCalc();
      }
      applyAllOverrides();
      if (window.CG_I18N_V190) window.CG_I18N_V190.normalizePriceRowStyles();
    };

    ["calcType", "calcLen", "calcWid"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", updateCarpetCalc);
    });
    $$("#calcExtrasChecks input").forEach((c) => c.addEventListener("change", updateCarpetCalc));
    $("#calcWaBtn").addEventListener("click", (e) => window.open(waHref(e.currentTarget.dataset.msg || ""), "_blank", "noopener"));

    // ================= VORHER / NACHHER SLIDER =================
    let baPos = 50;
    const setBaPos = (pct) => {
      baPos = Math.max(2, Math.min(98, pct));
      $("#cgBaBeforeWrap").style.clipPath = `inset(0 ${100 - baPos}% 0 0)`;
      $("#cgBaDivider").style.left = `${baPos}%`;
      $("#cgBaHandle").style.left = `${baPos}%`;

      // Nur den Button zeigen, dessen Foto auch wirklich im Bild ist!
      const tagBef = $("#cgBaTagBefore");
      const tagAft = $("#cgBaTagAfter");
      const showBefore = baPos > 40;
      const showAfter  = baPos < 60;
      if (tagBef) tagBef.classList.toggle("is-hidden-tag", !showBefore);
      if (tagAft) tagAft.classList.toggle("is-hidden-tag", !showAfter);

      // Kompakter Umschalter [Vorher | Vergleich | Nachher] synchron halten
      const activeMode = baPos >= 65 ? "before" : baPos <= 35 ? "after" : "split";
      $$("[data-baview]").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.baview === activeMode));
    };

    const renderBa = async () => {
      const sets = state.baSets || [];
      if (!sets.length) return;
      if (activeBaIdx >= sets.length) activeBaIdx = 0;
      const ui = (k, fb) => (window.cgI18nUI ? window.cgI18nUI(k, fb) : fb);
      $("#cgBaTabs").innerHTML = sets.map((s, i) => {
        const bLoc = window.cgI18nBa ? window.cgI18nBa(i, s) : s;
        return `<button type="button" class="cat-tab ${i === activeBaIdx ? "is-active" : ""}" data-baidx="${i}" data-edit-id="ba-tab-${i}">${bLoc.title || s.title}</button>`;
      }).join("");
      $$("[data-baidx]").forEach((b) => b.addEventListener("click", () => {
        if (liveEditActive) return;
        activeBaIdx = Number(b.dataset.baidx);
        renderBa();
      }));
      const cur = sets[activeBaIdx];
      const curLoc = window.cgI18nBa ? window.cgI18nBa(activeBaIdx, cur) : cur;
      $("#cgBaBefore").src = (await resolveMediaSrc(cur.before)) || makePlaceholderSvg(ui("baPhBefore", "VORHER \u00B7 ") + (curLoc.title || cur.title), "#261519", "#12131c", "#f87171");
      $("#cgBaAfter").src  = (await resolveMediaSrc(cur.after))  || makePlaceholderSvg(ui("baPhAfter", "NACHHER \u00B7 ") + (curLoc.title || cur.title), "#10231b", "#0f172a", "#4ade80");
      $("#cgBaCaption").textContent = curLoc.caption || curLoc.title || cur.caption || cur.title;
      setBaPos(50);
      applyAllOverrides();
    };

    $$("[data-baview]").forEach((btn) => btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const m = btn.dataset.baview;
      if (m === "before") setBaPos(98);
      else if (m === "after") setBaPos(2);
      else setBaPos(50);
    }));
    $("#cgBaTagBefore")?.addEventListener("pointerdown", (e) => e.stopPropagation());
    $("#cgBaTagAfter")?.addEventListener("pointerdown", (e) => e.stopPropagation());
    $("#cgBaTagBefore")?.addEventListener("click", (e) => { e.stopPropagation(); setBaPos(98); });
    $("#cgBaTagAfter")?.addEventListener("click", (e) => { e.stopPropagation(); setBaPos(2); });

    const baStage = $("#cgBaStage");
    let baDrag = false;
    const moveBa = (x) => {
      const r = baStage.getBoundingClientRect();
      setBaPos(((x - r.left) / r.width) * 100);
    };
    baStage.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".ba-tag")) return;
      baDrag = true;
      baStage.setPointerCapture(e.pointerId);
      moveBa(e.clientX);
    });
    baStage.addEventListener("pointermove", (e) => { if (baDrag) moveBa(e.clientX); });
    baStage.addEventListener("pointerup", () => { baDrag = false; });
    baStage.addEventListener("pointercancel", () => { baDrag = false; });

    // ================= GALERIE =================
    const renderGallery = async () => {
      const grid = $("#cgMediaGrid");
      if (!grid) return;
      const mode = activeMediaFilter === "image" ? "image" : "video";
      const lg = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
      const GL = {
        de: { vH: "Videos", fH: "Fotogalerie", vS: "Alle Videos \u00FCber die volle Breite ansehen", fS: "Alle Reinigungs-Fotos \u00FCber die volle Breite ansehen", vE: "Noch keine Videos vorhanden. Im Supervisor-Modus jederzeit hochladen.", fE: "Noch keine Fotos vorhanden. Im Supervisor-Modus jederzeit hochladen.", vTag: "Video", fTag: "Foto", mTag: "Musik" },
        tr: { vH: "Videolar", fH: "Foto\u011Fraf Galerisi", vS: "T\u00FCm videolar\u0131 tam geni\u015Flikte izleyin", fS: "T\u00FCm temizlik foto\u011Fraflar\u0131n\u0131 tam geni\u015Flikte g\u00F6r\u00FCn", vE: "Hen\u00FCz video yok. Supervisor modunda istedi\u011Finiz zaman y\u00FCkleyebilirsiniz.", fE: "Hen\u00FCz foto\u011Fraf yok. Supervisor modunda istedi\u011Finiz zaman y\u00FCkleyebilirsiniz.", vTag: "Video", fTag: "Foto\u011Fraf", mTag: "M\u00FCzik" },
        en: { vH: "Videos", fH: "Photo Gallery", vS: "Watch all videos in full width", fS: "Browse all cleaning photos in full width", vE: "No videos yet. Upload anytime in Supervisor mode.", fE: "No photos yet. Upload anytime in Supervisor mode.", vTag: "Video", fTag: "Photo", mTag: "Music" }
      }[lg] || { vH: "Videos", fH: "Fotogalerie", vS: "Alle Videos \u00FCber die volle Breite ansehen", fS: "Alle Reinigungs-Fotos \u00FCber die volle Breite ansehen", vE: "Noch keine Videos vorhanden.", fE: "Noch keine Fotos vorhanden.", vTag: "Video", fTag: "Foto", mTag: "Musik" };

      const items = (() => {
        if (mode !== "video") return (state.media || []).filter((m) => m.type === "image" && m.src);
        const out = [];
        const seen = new Set();
        const pushVid = (src, title, id) => {
          const k = String(src || "").trim();
          if (!k || seen.has(k)) return;
          seen.add(k);
          out.push({ id: id || ("vid-" + out.length), type: "video", title: String(title || ("Clean&Go Berlin \u00B7 Video " + (out.length + 1))).trim(), src: k });
        };
        if (typeof getAvailableHeroVideos === "function") {
          try { getAvailableHeroVideos().forEach((v, i) => pushVid(v.src, v.title, "hv-lib-" + i)); } catch (_) {}
        } else if (state.brand?.heroVideo?.src) {
          pushVid(state.brand.heroVideo.src, state.brand.heroVideo.title, "hv-main");
        }
        (state.media || []).filter((m) => m.type === "video" && m.src).forEach((m, i) => pushVid(m.src, m.title, m.id || ("med-v-" + i)));
        return out;
      })();

      const pill = $("#cgGalCountPill");
      const heading = $("#cgGalAccHeading");
      const ico = $("#cgGalAccIco");
      const sub = $("#cgGalAccSub");
      if (heading) heading.textContent = mode === "video" ? GL.vH : GL.fH;
      if (ico) ico.textContent = mode === "video" ? "\uD83C\uDFAC" : "\uD83D\uDCF8";
      if (sub) sub.textContent = mode === "video" ? GL.vS : GL.fS;
      if (pill) pill.textContent = `${items.length}`;

      $$("[data-mfilter]").forEach((x) => {
        x.classList.toggle("is-active", x.dataset.mfilter === mode && galAccordionOpen);
      });

      if (!items.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;padding:24px;text-align:center;color:var(--muted);font-size:0.88rem">${mode === "video" ? GL.vE : GL.fE}</div>`;
        return;
      }
      const resolved = await Promise.all(items.map(async (m) => ({ ...m, url: await resolveMediaSrc(m.src) })));
      grid.innerHTML = resolved.map((m, idx) => `
        <article class="media-card cg-v234-mcard ${m.type === "video" ? "is-vid" : ""}" data-midx="${idx}">
          <div class="media-thumb">
            ${m.type === "video"
              ? `<video src="${m.url}" muted playsinline preload="metadata" class="cg-v234-vthumb"></video><span class="cg-v234-vdur" style="display:none"></span><div class="media-play cg-v234-playbadge"><span>\u25B6</span></div>`
              : `<img src="${m.url}" alt="${escHtml(m.title)}" loading="lazy" decoding="async">`}
          </div>
          <div class="media-body">
            <div class="media-title">${escHtml(m.title)}</div>
            <span class="media-type">${m.type === "video" ? (GL.vTag + " " + (idx + 1)) : (m.type === "audio" ? GL.mTag : GL.fTag)}</span>
          </div>
        </article>
      `).join("");

      /* Helle Vorschau-Szene & Laufzeit fuer jedes Galerie-Video laden */
      $$(".cg-v234-vthumb", grid).forEach((vEl) => {
        vEl.addEventListener("loadedmetadata", () => {
          const dur = vEl.duration || 0;
          const badge = vEl.parentElement && vEl.parentElement.querySelector(".cg-v234-vdur");
          if (badge && dur > 0 && isFinite(dur)) {
            const mm = Math.floor(dur / 60), ss = String(Math.floor(dur % 60)).padStart(2, "0");
            badge.textContent = mm + ":" + ss;
            badge.style.display = "inline-flex";
          }
          try { if (dur > 0.4) vEl.currentTime = Math.min(0.8, dur * 0.14); } catch (_) {}
        }, { once: true });
      });

      $$(".media-card", grid).forEach((card) => card.addEventListener("click", () => {
        const idx = Number(card.dataset.midx);
        const it = resolved[idx];
        if (!it) return;
        if (it.type === "video" && typeof window.__cgV234OpenVideoLightbox === "function") {
          window.__cgV234OpenVideoLightbox(resolved, idx);
          openModal("cgLightboxModal");
          return;
        }
        $("#cgLightboxTitle").textContent = it.title;
        $("#cgLightboxBody").innerHTML = it.type === "video"
          ? `<video src="${it.url}" controls autoplay playsinline style="width:100%;max-height:70vh;border-radius:12px;background:#000"></video>`
          : `<img src="${it.url}" alt="${escHtml(it.title)}" style="max-height:72vh;border-radius:12px" decoding="async" loading="lazy">`;
        openModal("cgLightboxModal");
      }));
    };
    window.__cgRenderGalleryNow = renderGallery;

    // ================= VOLLBREIT EINKLAPPBARE VIDEOS & FOTOGALERIE (NUR VIDEOS ODER FOTOS!) =================
    let galAccordionOpen = false;
    const setGalAccordion = (open) => {
      galAccordionOpen = !!open;
      const bar = $("#cgGalAccBar");
      const wrap = $("#cgGalCollapseWrap");
      const lbl = $("#cgGalToggleLbl");
      bar?.classList.toggle("is-open", galAccordionOpen);
      bar?.setAttribute("aria-expanded", String(galAccordionOpen));
      wrap?.classList.toggle("is-open", galAccordionOpen);
      if (lbl) lbl.textContent = galAccordionOpen ? "Einklappen" : "Aufklappen";
      $$("[data-mfilter]").forEach((x) => {
        x.classList.toggle("is-active", x.dataset.mfilter === activeMediaFilter && galAccordionOpen);
      });
      setTimeout(updateActiveNavByScroll, 60);
    };

    $("#cgGalAccBar")?.addEventListener("click", () => setGalAccordion(!galAccordionOpen));
    $("#cgGalAccBar")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setGalAccordion(!galAccordionOpen);
      }
    });

    $$("[data-mfilter]").forEach((b) => b.addEventListener("click", () => {
      const next = b.dataset.mfilter === "image" ? "image" : "video";
      if (galAccordionOpen && activeMediaFilter === next) {
        setGalAccordion(false);
        return;
      }
      activeMediaFilter = next;
      setGalAccordion(true);
      renderGallery();
      if (window.innerWidth <= 980) {
        $("#cgGalAccBar")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }));

    // ================= KONTAKT-FORMULAR =================
    $("#cgQuickForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const text = `Hallo Clean&Go Berlin!\n• Name: ${$("#qfName").value.trim()}\n• Bezirk: ${$("#qfDistrict").value.trim() || "Berlin"}\n• Leistung: ${$("#qfService").value}\n• Nachricht: ${$("#qfMsg").value.trim() || "Bitte um kurze Rückmeldung."}`;
      window.open(waHref(text), "_blank", "noopener");
    });

    // ================= DESIGN-OPTIMIERTE UPLOAD-BOX LABELS =================
    const wireUploadBox = (inputId, labelId, boxId) => {
      const inp = document.getElementById(inputId);
      const lbl = document.getElementById(labelId);
      const box = document.getElementById(boxId);
      if (!inp || !lbl || !box) return;
      inp.addEventListener("change", () => {
        const fs = Array.from(inp.files || []);
        lbl.textContent = fs.length ? (fs.length === 1 ? "✓ " + fs[0].name : `✓ ${fs.length} Dateien ausgewählt`) : "Keine Datei gewählt";
      });
      box.addEventListener("dragover", (e) => { e.preventDefault(); box.classList.add("is-drag"); });
      box.addEventListener("dragleave", () => box.classList.remove("is-drag"));
      box.addEventListener("drop", () => box.classList.remove("is-drag"));
    };
    wireUploadBox("supMediaFile", "upNameMedia", "upBoxMedia");
    wireUploadBox("supBaBeforeFile", "upNameBaBef", "upBoxBaBef");
    wireUploadBox("supBaAfterFile", "upNameBaAft", "upBoxBaAft");
    wireUploadBox("supLogoFile", "upNameLogo", "upBoxLogo");
    wireUploadBox("supMusicFile", "upNameMusic", "upBoxMusic");

    // ================= LIVE IN-PAGE STIFT-EDITOR (UEBERALL AUF DER SEITE!) =================
    const rgbToHex = (rgb) => {
      const m = (rgb || "").match(/\d+/g);
      if (!m || m.length < 3) return "#ffffff";
      return "#" + m.slice(0, 3).map((x) => Number(x).toString(16).padStart(2, "0")).join("");
    };

    const closeInspector = () => {
      if (currentEditEl) currentEditEl.classList.remove("is-editing");
      currentEditEl = null;
      $("#cgStyleInspector").classList.remove("is-open");
      releaseModalHistoryIfEmpty();
    };

    const forceHeroAndVisibleReveal = () => {
      const topSec = $("#top");
      if (topSec && topSec.style.display === "none" && !(state.layout?.hiddenSections || []).includes("top")) {
        topSec.style.display = "";
      }
      $$("#top .cg-slot, #top .hv-card, #top [data-cg-reveal]").forEach((el) => {
        el.removeAttribute("data-cg-reveal");
        el.classList.add("cg-inview");
        el.style.opacity = "";
        el.style.transform = "";
      });
      $$("[data-cg-reveal]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.15 && r.bottom > -80) {
          el.classList.add("cg-inview");
        }
      });
    };

    const setLiveEdit = (on) => {
      liveEditActive = !!on;
      document.body.classList.toggle("cg-edit-mode", liveEditActive);
      const btn = $("#cgToggleEditBtn");
      if (btn) {
        btn.classList.toggle("is-on", liveEditActive);
        btn.textContent = liveEditActive ? "✎ Stift: AN" : "✎ Stift: AUS";
      }
      if (!liveEditActive) closeInspector();
      requestAnimationFrame(() => {
        forceHeroAndVisibleReveal();
        if (hvVideo && activeHeroVideoSrc && !hvVideo.getAttribute("src")) {
          initHeroVideoPlayer();
        }
      });
    };

    const openInspectorFor = (el) => {
      if (currentEditEl) currentEditEl.classList.remove("is-editing");
      currentEditEl = el;
      el.classList.add("is-editing");

      const id = el.dataset.editId;
      const cs = window.getComputedStyle(el);
      const canEditText = el.children.length === 0;

      const INSP_NICE_NAMES = {
        "header-name": "Firmenname (Header)",
        "header-tagline": "Untertitel (Header)",
        "header-line3": "3. Zeile (Header)",
        "hero-eyebrow": "Start-Badge",
        "hero-h1": "Hauptüberschrift",
        "hero-desc": "Start-Beschreibung",
        "hero-cta-wa": "WhatsApp-Button",
        "hero-cta-price": "Preise-Button",
        "hero-video-box": "Video-Player Rahmen",
        "hv-title": "Video-Titel",
        "sec-price-kicker": "Preise · Oberzeile",
        "sec-price-title": "Preise · Überschrift",
        "sec-price-desc": "Preise · Unterzeile",
        "sec-ct-kicker": "Ablauf · Oberzeile",
        "sec-ct-title": "Ablauf · Überschrift"
      };
      $("#inspElemLabel").textContent = `✎ ${INSP_NICE_NAMES[id] || id}`;
      $("#inspText").style.display = canEditText ? "block" : "none";
      $("#inspText").value = canEditText ? el.textContent.trim() : "";

      $("#inspFont").value = "";
      $("#inspSize").value = Math.round(parseFloat(cs.fontSize) || 16);
      $("#inspBold").classList.toggle("is-on", Number(cs.fontWeight) >= 700 || cs.fontWeight === "bold");
      $("#inspItalic").classList.toggle("is-on", cs.fontStyle === "italic");
      $("#inspUnderline").classList.toggle("is-on", (cs.textDecorationLine || "").includes("underline"));
      $("#inspUpper").classList.toggle("is-on", cs.textTransform === "uppercase");
      $("#inspColor").value = rgbToHex(cs.color);
      $("#inspBg").value = rgbToHex(cs.backgroundColor);
      $("#inspBorderW").value = Math.round(parseFloat(cs.borderTopWidth) || 0);
      $("#inspBorderStyle").value = ["solid", "dashed", "dotted", "double"].includes(cs.borderTopStyle) ? cs.borderTopStyle : "solid";
      $("#inspBorderColor").value = rgbToHex(cs.borderTopColor);
      $("#inspRadius").value = Math.round(parseFloat(cs.borderTopLeftRadius) || 0);

      const navBindRow = $("#inspNavBindRow");
      if (navBindRow) {
        if (id && id.startsWith("navtab-")) {
          const tid = id.replace("navtab-", "");
          const nt = (state.navTabs || []).find((x) => x.id === tid);
          navBindRow.style.display = "flex";
          const sel = $("#inspNavTarget");
          if (sel) {
            sel.innerHTML = buildNavTargetOptions(nt?.target || "top");
            sel.dataset.navId = tid;
          }
        } else {
          navBindRow.style.display = "none";
        }
      }
      $("#cgStyleInspector").classList.add("is-open"); ensureModalHistory();
    };

    const mutateCurrentOverride = (fn) => {
      if (!currentEditEl) return;
      const id = currentEditEl.dataset.editId;
      state.overrides = state.overrides || {};
      state.overrides[id] = state.overrides[id] || { style: {} };
      state.overrides[id].style = state.overrides[id].style || {};
      fn(state.overrides[id], currentEditEl);
      saveState();
    };

    document.addEventListener("click", (e) => {
      if (!liveEditActive) return;
      // WICHTIG: Direkt-Upload-Leisten, Dateiauswahl, Player-Steuerung, Schieberegler & Werkzeugleisten NIEMALS abfangen!
      if (
        e.target.closest("#cgLiveBar") ||
        e.target.closest("#cgStyleInspector") ||
        e.target.closest(".cg-modal") ||
        e.target.closest(".sup-inline-media-bar") ||
        e.target.closest(".svc-photo-up") ||
        e.target.closest(".sup-logo-quick-up") ||
        e.target.closest(".frame-swap-bar") ||
        e.target.closest(".pano-toolbar") ||
        e.target.closest(".card-move-bar") ||
        e.target.closest(".cg-drag-handle") ||
        e.target.closest(".nav-sup-add-btn") ||
        e.target.closest(".nav-sup-mgr-btn") ||
        e.target.closest(".hv-frame-bar") ||
        e.target.closest(".hv-controls") ||
        e.target.closest(".hv-seek-row") ||
        e.target.closest(".hv-playlist-row") ||
        e.target.closest(".hv-center-play") ||
        e.target.closest("#hvVideo") ||
        e.target.closest("#cgBaStage") ||
        e.target.closest(".ba-view-switch") ||
        e.target.closest("#cgPlzInput") ||
        e.target.closest("#cgPlzBtn") ||
        e.target.closest(".cg-ms-controls") ||
        e.target.closest(".cg-ms-seek-row") ||
        e.target.closest(".cg-ms-track-actions") ||
        e.target.closest(".cg-ms-pl-pills") ||
        e.target.closest(".cg-ms-track-play") ||
        e.target.closest(".cg-vinyl-wrap") ||
        e.target.closest(".cg-morb") ||
        e.target.closest(".cg-mpop-close") ||
        e.target.closest(".cg-ms-empty-actions") ||
        e.target.closest(".cg-ms-controls") ||
        e.target.closest(".cg-ms-vol-row") ||
        e.target.matches('input[type="file"]')
      ) return;
      const target = e.target.closest("[data-edit-id]");
      if (target) {
        e.preventDefault();
        e.stopPropagation();
        openInspectorFor(target);
      }
    }, true);

    // Extra Schutz: Klicks auf Upload-Leisten blubbern nie zum aeusseren Rahmen oder Akkordeon durch
    $$(".sup-inline-media-bar, .sup-logo-quick-up").forEach((bar) => {
      bar.addEventListener("click", (e) => e.stopPropagation());
    });

    $("#inspText").addEventListener("input", (e) => {
      const val = e.target.value;
      mutateCurrentOverride((ov, el) => {
        ov.text = val;
        el.textContent = val;
        // Wenn BA-Tab oder BA-Caption direkt bearbeitet wird, auch im Datenmodell synchronisieren!
        const id = el.dataset.editId;
        if (id.startsWith("ba-tab-")) {
          const i = Number(id.replace("ba-tab-", ""));
          if (state.baSets[i]) state.baSets[i].title = val;
        } else if (id === "ba-active-caption" && state.baSets[activeBaIdx]) {
          state.baSets[activeBaIdx].caption = val;
        } else if (id === "header-line3") {
          state.brand.headerLine3 = val.trim();
          document.documentElement.classList.toggle("has-header-line3", val.trim().length > 0);
        } else if (id === "footer-line3") {
          state.brand.footerLine3 = val.trim();
          el.classList.toggle("is-visible", val.trim().length > 0);
        } else if (id === "footer-owner-val") {
          state.brand.owner = val.trim() || state.brand.owner;
        } else if (id === "footer-addr-val") {
          state.brand.address = val.trim() || state.brand.address;
        } else if (id === "footer-wa-val") {
          state.brand.whatsappDisplay = val.trim() || state.brand.whatsappDisplay;
        } else if (id === "footer-mail-val") {
          state.brand.email = val.trim() || state.brand.email;
        } else if (id === "footer-web-val") {
          state.brand.website = val.trim() || state.brand.website;
        } else if (id === "footer-delivery-val") {
          state.brand.deliveryNote = val.trim() || state.brand.deliveryNote;
        } else if (id === "footer-copyright") {
          state.brand.copyrightText = val.trim() || state.brand.copyrightText;
        } else if (id.startsWith("navtab-")) {
          const tid = id.replace("navtab-", "");
          const nt = (state.navTabs || []).find((x) => x.id === tid);
          if (nt) {
            nt.label = val;
            syncMobileDockLabels();
          }
        }
      });
    });
    $("#inspFont").addEventListener("change", (e) => mutateCurrentOverride((ov, el) => { ov.style.fontFamily = e.target.value; el.style.fontFamily = e.target.value; }));
    $("#inspSize").addEventListener("input", (e) => mutateCurrentOverride((ov, el) => { const v = e.target.value ? e.target.value + "px" : ""; ov.style.fontSize = v; el.style.fontSize = v; }));
    $("#inspBold").addEventListener("click", (e) => {
      const on = e.currentTarget.classList.toggle("is-on");
      mutateCurrentOverride((ov, el) => { ov.style.fontWeight = on ? "900" : "400"; el.style.fontWeight = ov.style.fontWeight; });
    });
    $("#inspItalic").addEventListener("click", (e) => {
      const on = e.currentTarget.classList.toggle("is-on");
      mutateCurrentOverride((ov, el) => { ov.style.fontStyle = on ? "italic" : "normal"; el.style.fontStyle = ov.style.fontStyle; });
    });
    $("#inspUnderline").addEventListener("click", (e) => {
      const on = e.currentTarget.classList.toggle("is-on");
      mutateCurrentOverride((ov, el) => { ov.style.textDecoration = on ? "underline" : "none"; el.style.textDecoration = ov.style.textDecoration; });
    });
    $("#inspUpper").addEventListener("click", (e) => {
      const on = e.currentTarget.classList.toggle("is-on");
      mutateCurrentOverride((ov, el) => { ov.style.textTransform = on ? "uppercase" : "none"; el.style.textTransform = ov.style.textTransform; });
    });
    $$("[data-align]").forEach((b) => b.addEventListener("click", () => {
      const al = b.dataset.align;
      mutateCurrentOverride((ov, el) => { ov.style.textAlign = al; el.style.textAlign = al; });
    }));
    $("#inspColor").addEventListener("input", (e) => mutateCurrentOverride((ov, el) => { ov.style.color = e.target.value; el.style.color = e.target.value; }));
    $("#inspBg").addEventListener("input", (e) => mutateCurrentOverride((ov, el) => { ov.style.backgroundColor = e.target.value; el.style.backgroundColor = e.target.value; }));
    $("#inspBgClear").addEventListener("click", () => mutateCurrentOverride((ov, el) => { ov.style.backgroundColor = "transparent"; el.style.backgroundColor = "transparent"; }));

    const updateBorder = () => {
      const w = Number($("#inspBorderW").value || 0);
      const st = $("#inspBorderStyle").value || "solid";
      const col = $("#inspBorderColor").value || "#e8c474";
      const val = w > 0 ? `${w}px ${st} ${col}` : "none";
      mutateCurrentOverride((ov, el) => { ov.style.border = val; el.style.border = val; });
    };
    ["inspBorderW", "inspBorderStyle", "inspBorderColor"].forEach((id) => document.getElementById(id).addEventListener("input", updateBorder));
    $("#inspRadius").addEventListener("input", (e) => mutateCurrentOverride((ov, el) => { const v = e.target.value + "px"; ov.style.borderRadius = v; el.style.borderRadius = v; }));

    $("#inspResetOne").addEventListener("click", () => {
      if (!currentEditEl) return;
      const id = currentEditEl.dataset.editId;
      delete state.overrides[id];
      currentEditEl.removeAttribute("style");
      saveState();
      showToast("Element-Stil zurückgesetzt");
      closeInspector();
    });
    $("#inspCloseBtn").addEventListener("click", () => { closeInspector(); showToast("Änderung gespeichert"); });

    // ================= SUPERVISOR-ZUGANG (V242 GETRENNT VIA FIREBASE AUTH) =================
    const activateSupervisorSession = (openDashboard = false) => {
      supervisorUnlocked = true;
      try { localStorage.setItem(SUP_AUTH_KEY, "1"); } catch (_) {}
      $("#cgLiveBar")?.classList.add("is-active");
      setLiveEdit(true);
      if (typeof window.__cgOnSupervisorChange === "function") window.__cgOnSupervisorChange();
      if (openDashboard) {
        renderSupervisorUI();
        openModal("cgSupervisorModal");
      }
    };

    const logoutSupervisorSession = () => {
      supervisorUnlocked = false;
      try { localStorage.removeItem(SUP_AUTH_KEY); localStorage.removeItem("cleango_v71_sup_auth"); localStorage.removeItem("cleango_v70_sup_auth"); localStorage.removeItem("cleango_v69_sup_auth"); } catch (_) {}
      setLiveEdit(false);
      closeAllModals();
      $("#cgLiveBar")?.classList.remove("is-active");
      document.body.classList.remove("cg-sup-bar-open", "cg-sup-bar-min");
      if (typeof window.__cgOnSupervisorChange === "function") window.__cgOnSupervisorChange();
      // Sicherstellen, dass Startbereich & Hero-Video nach dem Abmelden 100% sichtbar sind!
      if (state.layout && Array.isArray(state.layout.hiddenSections) && state.layout.hiddenSections.includes("top")) {
        state.layout.hiddenSections = state.layout.hiddenSections.filter((x) => x !== "top");
        saveState();
        renderLayoutPanos();
      }
      forceHeroAndVisibleReveal();
      setTimeout(() => {
        forceHeroAndVisibleReveal();
        updateActiveNavByScroll();
      }, 120);
      showToast("Supervisor abgemeldet");
    };

    window.__cgV242SupBridge = {
      activate: function(openDash){ activateSupervisorSession(!!openDash); },
      logout: function(){ logoutSupervisorSession(); },
      isUnlocked: function(){ return !!supervisorUnlocked; },
      openDashboard: function(){ renderSupervisorUI(); openModal("cgSupervisorModal"); },
      closeAll: function(){ closeAllModals(); },
      toast: function(msg, isErr){ if (typeof showToast === "function") showToast(msg, !!isErr); }
    };
    $("#cgPinForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (typeof window.__cgV242OpenSupervisorLogin === "function") window.__cgV242OpenSupervisorLogin();
    });

    $("#cgToggleEditBtn").addEventListener("click", () => setLiveEdit(!liveEditActive));
    $("#cgOpenSupPanelBtn").addEventListener("click", () => { closeInspector(); renderSupervisorUI(); openModal("cgSupervisorModal"); });
    $("#cgQuickLine3Btn").addEventListener("click", () => {
      const defVal = state.brand.headerLine3 || `Inh. ${state.brand.owner} · Berlin`;
      const entered = prompt("3. Zeile für Header & Footer eingeben (z. B. Inhaber oder Adresse · leer lassen zum Ausblenden):", defVal);
      if (entered === null) return;
      state.brand.headerLine3 = entered.trim();
      state.brand.footerLine3 = entered.trim();
      saveState();
      applyBranding();
      showToast(entered.trim() ? "3. Zeile im Header & Footer aktiviert" : "3. Zeile ausgeblendet (2-Zeilen-Modus)");
    });
    $("#supStartLiveEditBtn").addEventListener("click", () => { closeAllModals(); setLiveEdit(true); showToast("Tippe jetzt auf ein beliebiges Element mit ✎"); });
    $("#cgLogoutSupBtn")?.addEventListener("click", logoutSupervisorSession);
    $("#supModalLogoutBtn")?.addEventListener("click", logoutSupervisorSession);

    // ================= SUPERVISOR ZENTRALE TABS & CRUD =================
    $$("[data-suptab]").forEach((btn) => btn.addEventListener("click", () => {
      const t = btn.dataset.suptab;
      $$("[data-suptab]").forEach((b) => b.classList.toggle("is-active", b === btn));
      $$("[data-suppane]").forEach((p) => p.classList.toggle("is-active", p.dataset.suppane === t));
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      const mb = $("#cgSupervisorModal .cg-modal-body");
      if (mb) mb.scrollTop = 0;
    }));

    const renderSupervisorPriceRows = () => {
      const svc = state.services.find((s) => s.id === ($("#supPriceCat").value || state.services[0].id)) || state.services[0];
      $("#supPriceRows").innerHTML = (svc.prices || []).map((r, i) => `
        <div class="sup-row is-price-row">
          <input type="text" class="sr-title" value="${(r.title || "").replace(/"/g, "&quot;")}" placeholder="Bezeichnung">
          <input type="text" class="sr-note" value="${(r.note || "").replace(/"/g, "&quot;")}" placeholder="Beschreibung">
          <input type="number" step="0.5" class="sr-price" value="${r.price || 0}" placeholder="€">
          <input type="text" class="sr-unit" value="${(r.unit || "").replace(/"/g, "&quot;")}" placeholder="Einheit">
          <button type="button" class="sup-del" data-del-pr="${i}" title="Zeile löschen">✕</button>
        </div>
      `).join("");
      $$("[data-del-pr]").forEach((b) => b.addEventListener("click", () => {
        svc.prices.splice(Number(b.dataset.delPr), 1);
        renderSupervisorPriceRows();
      }));
    };

    const renderSupervisorUI = () => {
      const sel = $("#supPriceCat");
      sel.innerHTML = state.services.map((s) => `<option value="${s.id}">${s.name}</option>`).join("");
      sel.value = activePriceCat;
      sel.onchange = renderSupervisorPriceRows;
      renderSupervisorPriceRows();

      $("#supTariffRows").innerHTML = state.tariffs.map((t) => `
        <div class="sup-row is-tariff-row">
          <input type="text" class="st-name" value="${t.name}" placeholder="Tarif">
          <input type="text" class="st-meta" value="${t.meta}" placeholder="Details">
          <input type="number" step="0.05" min="0.5" class="st-factor" value="${t.factor}" placeholder="Faktor">
        </div>
      `).join("");

      $("#supMediaList").innerHTML = (state.media || []).map((m, i) => `
        <div class="contact-line">
          <div><strong>${m.title}</strong><br><span>${m.type.toUpperCase()} · ${m.src.startsWith("idb:") ? "IndexedDB" : m.src}</span></div>
          <button type="button" class="sup-del" style="padding:0 11px" data-del-media="${i}">Löschen</button>
        </div>
      `).join("");
      $$("[data-del-media]").forEach((b) => b.addEventListener("click", async () => {
        const idx = Number(b.dataset.delMedia);
        const it = state.media[idx];
        if (it?.type === "video") {
          await removeVideoCompletely(it.src);
        } else {
          if (it?.src?.startsWith("idb:")) { try { await idbDelete(it.src.slice(4)); } catch (_) {} blobUrlCache.delete(it.src); }
          state.media.splice(idx, 1);
          if (it?.type === "audio") state.musicUserManaged = true;
          saveState();
        }
        renderSupervisorUI(); renderGallery(); if (typeof renderVideoSwitcher === "function") await renderVideoSwitcher(); await initHeroVideoPlayer(); showToast("Medium dauerhaft gel\u00F6scht");
      }));

      // Vorher/Nachher: Ueberschrift & Beschreibung fuer JEDES Set direkt editierbar!
      $("#supBaList").innerHTML = (state.baSets || []).map((s, i) => `
        <div class="sup-row is-ba-row">
          <input type="text" class="sba-title" data-bai="${i}" value="${(s.title || "").replace(/"/g, "&quot;")}" placeholder="Überschrift">
          <input type="text" class="sba-cap" data-bai="${i}" value="${(s.caption || "").replace(/"/g, "&quot;")}" placeholder="Beschreibung">
          <div class="sup-ba-btns">
            <button type="button" class="btn btn-wa btn-sm" data-save-ba="${i}" title="Speichern">✓</button>
            <button type="button" class="sup-del" data-del-ba="${i}" title="Löschen">✕</button>
          </div>
        </div>
      `).join("");
      $$("[data-save-ba]").forEach((b) => b.addEventListener("click", () => {
        const i = Number(b.dataset.saveBa);
        const row = b.closest(".sup-row");
        if (state.baSets[i]) {
          state.baSets[i].title = $(".sba-title", row).value.trim() || state.baSets[i].title;
          state.baSets[i].caption = $(".sba-cap", row).value.trim();
          saveState(); renderBa(); showToast("Vorher/Nachher-Überschrift gespeichert");
        }
      }));
      $$("[data-del-ba]").forEach((b) => b.addEventListener("click", async () => {
        const idx = Number(b.dataset.delBa);
        const it = state.baSets[idx];
        if (it) {
          for (const src of [it.before, it.after]) {
            if (src?.startsWith("idb:")) { try { await idbDelete(src.slice(4)); } catch (_) {} }
          }
        }
        state.baSets.splice(idx, 1);
        saveState(); renderSupervisorUI(); renderBa(); showToast("Vergleich entfernt");
      }));

      $("#supOwner").value = state.brand.owner || "";
      $("#supSubtitle").value = state.brand.subtitle || "";
      $("#supHeaderLine3").value = state.brand.headerLine3 || "";
      $("#supFooterLine3").value = state.brand.footerLine3 || "";
      $("#supWa").value = state.brand.whatsappDisplay || "";
      $("#supEmail").value = state.brand.email || "";
      $("#supAddress").value = state.brand.address || "Potsdamer Straße 37, 14943 Luckenwalde";
      if ($("#supHoursPhone")) $("#supHoursPhone").value = state.brand.serviceHoursPhone || "Mo–Fr 09:00–18:00 · Sa 10:00–15:00 Uhr";
      if ($("#supHoursWa")) $("#supHoursWa").value = state.brand.serviceHoursWa || "24/7";
      $("#supWeb").value = state.brand.website || "";
      $("#supIg").value = state.brand.socials?.instagram || "";
      $("#supFb").value = state.brand.socials?.facebook || "";
      $("#supTt").value = state.brand.socials?.tiktok || "";
      $("#supYt").value = state.brand.socials?.youtube || "";
      if ($("#supHeroVidTitle")) $("#supHeroVidTitle").value = state.brand.heroVideo?.title || "";
      if ($("#supHeroVidFrame")) $("#supHeroVidFrame").value = state.brand.heroVideo?.frame || "film";
      renderNavManagerUI();
      renderTickerStudioUI();
      renderSettingsUI();
      renderHiddenPanosUI();
      if (typeof window.__cgRenderSupMusicUI === "function") window.__cgRenderSupMusicUI();
    };

    $("#supAddPriceRow").addEventListener("click", () => {
      const svc = state.services.find((s) => s.id === $("#supPriceCat").value);
      if (!svc) return;
      svc.prices.push({ title: "Neue Leistung", note: "Beschreibung", price: 0, unit: "pro m²" });
      renderSupervisorPriceRows();
    });

    $("#supSavePricesBtn").addEventListener("click", () => {
      const svc = state.services.find((s) => s.id === $("#supPriceCat").value);
      if (svc) {
        svc.prices = $$("#supPriceRows .sup-row").map((row) => ({
          title: $(".sr-title", row).value.trim() || "Leistung",
          note: $(".sr-note", row).value.trim(),
          price: Number($(".sr-price", row).value || 0),
          unit: $(".sr-unit", row).value.trim()
        }));
      }
      $$("#supTariffRows .sup-row").forEach((row, i) => {
        if (state.tariffs[i]) {
          state.tariffs[i].name = $(".st-name", row).value.trim();
          state.tariffs[i].meta = $(".st-meta", row).value.trim();
          state.tariffs[i].factor = Math.max(0.5, Number($(".st-factor", row).value || 1));
        }
      });
      saveState(); renderPrices(); showToast("Preise & Tarife gespeichert");
    });

    $("#supUploadMediaBtn").addEventListener("click", async () => {
      const files = Array.from($("#supMediaFile").files || []);
      if (!files.length) { showToast("Bitte zuerst Datei(en) wählen", true); return; }
      const baseTitle = $("#supMediaTitle").value.trim();
      for (const f of files) {
        const key = "m_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
        await idbPut(key, f);
        const isAud = f.type.startsWith("audio/") || /\.(mp3|m4a|ogg|wav|aac|flac)$/i.test(f.name);
        state.media.unshift({
          type: f.type.startsWith("video/") ? "video" : (isAud ? "audio" : "image"),
          title: baseTitle || f.name.replace(/\.[^.]+$/, ""),
          ...(isAud ? { playlistId: state.musicPlaylists?.[0]?.id || "pl_default", scope: "live", fileName: f.name } : {}),
          src: "idb:" + key
        });
      }
      $("#supMediaFile").value = ""; $("#supMediaTitle").value = ""; $("#upNameMedia").textContent = "MP4, WebM, JPG, PNG, MP3 · unbegrenzt über IndexedDB";
      saveVideoVault(); saveState(); renderSupervisorUI(); renderGallery(); if (typeof renderVideoSwitcher === "function") await renderVideoSwitcher(); await initHeroVideoPlayer(); if (typeof window.__cgRenderMusicAll === "function") window.__cgRenderMusicAll(); showToast(`${files.length} Medium(e) gespeichert`);
    });

    $("#supAddBaBtn").addEventListener("click", async () => {
      const title = $("#supBaTitle").value.trim() || "Neuer Vergleich";
      const caption = $("#supBaCaption").value.trim() || title;
      const bf = $("#supBaBeforeFile").files[0], af = $("#supBaAfterFile").files[0];
      if (!bf || !af) { showToast("Bitte Vorher- und Nachher-Foto wählen", true); return; }
      const kb = "ba_b_" + Date.now(), ka = "ba_a_" + Date.now();
      await idbPut(kb, bf); await idbPut(ka, af);
      state.baSets.unshift({ title, caption, before: "idb:" + kb, after: "idb:" + ka });
      $("#supBaTitle").value = ""; $("#supBaCaption").value = "";
      $("#supBaBeforeFile").value = ""; $("#supBaAfterFile").value = "";
      $("#upNameBaBef").textContent = "Keine Datei gewählt"; $("#upNameBaAft").textContent = "Keine Datei gewählt";
      saveState(); activeBaIdx = 0; renderSupervisorUI(); renderBa(); showToast("Vorher/Nachher hinzugefügt");
    });

    $("#supSaveBrandBtn").addEventListener("click", async () => {
      state.brand.owner = $("#supOwner").value.trim() || "Nuri Ispirli";
      state.brand.subtitle = $("#supSubtitle").value.trim() || "DIENSTLEISTUNGEN";
      state.brand.headerLine3 = $("#supHeaderLine3").value.trim();
      state.brand.footerLine3 = $("#supFooterLine3").value.trim();
      state.brand.whatsappDisplay = $("#supWa").value.trim() || "0176 87450322";
      state.brand.email = $("#supEmail").value.trim() || "info@cleanandgo-berlin.de";
      state.brand.address = $("#supAddress").value.trim() || "Potsdamer Straße 37, 14943 Luckenwalde";
      state.brand.serviceHoursPhone = ($("#supHoursPhone")?.value || "").trim() || "Mo–Fr 09:00–18:00 · Sa 10:00–15:00 Uhr";
      state.brand.serviceHoursWa = ($("#supHoursWa")?.value || "").trim() || "24/7";
      state.brand.website = $("#supWeb").value.trim() || "www.cleanandgo-berlin.de";
      state.brand.socials = {
        instagram: $("#supIg").value.trim(),
        facebook:  $("#supFb").value.trim(),
        tiktok:    normalizeTikTokUrl($("#supTt").value.trim()),
        youtube:   $("#supYt").value.trim()
      };

      const lf = $("#supLogoFile").files[0];
      if (lf) {
        const lk = "brand_logo_" + Date.now();
        await idbPut(lk, lf);
        state.brand.logoSrc = "idb:" + lk;
        $("#supLogoFile").value = ""; $("#upNameLogo").textContent = "Logo aktualisiert";
      }
      saveState(); await applyBranding(); showToast("Marke, Socials & Ticker gespeichert");
    });

    const exportStandaloneHtml = async () => {
      const exportState = clone(state);
      // Veroeffentlichte lokale Audios (bis 15 MB) beim Export direkt einbetten, damit sie ueberall abspielen!
      if (Array.isArray(exportState.media)) {
        for (const m of exportState.media) {
          if (m && m.type === "audio" && m.scope === "live" && String(m.src || "").startsWith("idb:")) {
            try {
              const blob = await idbGet(m.src.slice(4));
              if (blob && blob.size <= 15 * 1024 * 1024) {
                m.src = await new Promise((res, rej) => {
                  const r = new FileReader();
                  r.onload = () => res(String(r.result || ""));
                  r.onerror = () => rej(r.error);
                  r.readAsDataURL(blob);
                });
              }
            } catch (_) {}
          }
        }
      }
      const docClone = document.documentElement.cloneNode(true);
      docClone.querySelector("body")?.classList.remove("cg-edit-mode", "modal-open");
      docClone.querySelectorAll(".is-editing").forEach((el) => el.classList.remove("is-editing"));
      docClone.querySelector("#cgLiveBar")?.classList.remove("is-active");
      docClone.querySelector("#cgStyleInspector")?.classList.remove("is-open");
      docClone.querySelectorAll(".cg-modal.is-open").forEach((m) => m.classList.remove("is-open"));
      docClone.querySelector("#cgLangMenu")?.classList.remove("is-open");
      docClone.querySelector("#cgSplash")?.classList.remove("is-hidden", "phase-logo");
      docClone.querySelectorAll(".pano-toolbar, .frame-swap-bar, .step-drag-pos, #cgSelectPopover").forEach((tb) => tb.remove());
      docClone.querySelectorAll(".cg-sel-wrap").forEach((w) => {
        const sel = w.querySelector("select");
        if (sel) {
          sel.classList.remove("cg-native-sel-hidden");
          delete sel.dataset.cgSelBound;
          w.replaceWith(sel);
        }
      });
      docClone.querySelector("#cgFloatCalc")?.classList.remove("is-open");
      const cfg = docClone.querySelector("#cg-config");
      if (cfg) cfg.textContent = "\n" + JSON.stringify(exportState, null, 2) + "\n";
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["<!DOCTYPE html>\n" + docClone.outerHTML], { type: "text/html;charset=utf-8" }));
      a.download = "index.html";
      a.click();
      showToast("Fertige index.html (inkl. veröffentlichter Audios) gespeichert!");
    };
    $("#supExportHtmlBtn").addEventListener("click", exportStandaloneHtml);
    $("#cgLiveExportBtn").addEventListener("click", exportStandaloneHtml);

    $("#supExportJsonBtn").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
      a.download = "CleanGo_Backup_v74.json";
      a.click();
      showToast("JSON-Backup gespeichert");
    });

    $("#supImportJsonFile").addEventListener("change", async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        state = { ...clone(BASE_CONFIG), ...JSON.parse(await f.text()) };
        saveState(); await applyBranding(); renderNavTabs(); renderServices(); renderReviews(); renderPrices(); renderBa(); renderGallery(); renderLayoutPanos(); renderSupervisorUI();
        showToast("Backup geladen");
      } catch (_) { showToast("Ungültige JSON-Datei", true); }
      e.target.value = "";
    });

    $("#supResetBtn").addEventListener("click", () => {
      if (!confirm("Alle lokalen Änderungen inkl. Live-Stift-Anpassungen zurücksetzen?")) return;
      localStorage.removeItem(STORAGE_KEY); localStorage.removeItem(VIDEO_VAULT_KEY); if (typeof idbDelete === "function") idbDelete(VIDEO_VAULT_IDB).catch(() => {});
      state = clone(BASE_CONFIG);
      $$("[data-edit-id]").forEach((el) => el.removeAttribute("style"));
      applyBranding(); renderNavTabs(); renderServices(); renderReviews(); renderPrices(); renderBa(); renderGallery(); renderLayoutPanos(); renderSupervisorUI();
      showToast("Werkseinstellungen aktiv");
    });

    // ================= UNIVERSAL DRAG HELPER (MAUS + TOUCH, IMMER IM VIEWPORT) =================
    const makeDraggable = (boxEl, handleEl) => {
      if (!boxEl || !handleEl) return;
      let dragging = false, sx = 0, sy = 0, bl = 0, bt = 0;
      handleEl.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button, input, select")) return;
        dragging = true;
        handleEl.setPointerCapture(e.pointerId);
        const r = boxEl.getBoundingClientRect();
        boxEl.style.left = r.left + "px";
        boxEl.style.top = r.top + "px";
        boxEl.style.right = "auto";
        boxEl.style.bottom = "auto";
        boxEl.style.transform = "none";
        sx = e.clientX; sy = e.clientY;
        bl = r.left; bt = r.top;
        boxEl.classList.add("is-dragging");
      });
      handleEl.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const maxX = Math.max(8, window.innerWidth - boxEl.offsetWidth - 8);
        const maxY = Math.max(8, window.innerHeight - 54);
        const nx = Math.max(8, Math.min(maxX, bl + (e.clientX - sx)));
        const ny = Math.max(8, Math.min(maxY, bt + (e.clientY - sy)));
        boxEl.style.left = nx + "px";
        boxEl.style.top = ny + "px";
      });
      const stopDrag = () => { dragging = false; boxEl.classList.remove("is-dragging"); };
      handleEl.addEventListener("pointerup", stopDrag);
      handleEl.addEventListener("pointercancel", stopDrag);
    };

    // ================= FREI BEWEGLICHER MULTI-RECHNER (KUNDEN & BERATER, FREIE PREISE & ZUSATZLEISTUNGEN) =================
    const floatCalc = $("#cgFloatCalc");
    makeDraggable(floatCalc, $("#cgFloatCalcDrag"));
    makeDraggable($("#cgStyleInspector"), $("#cgStyleInspector .insp-head"));

    let fcMode = "area";
    let fcExtras = [
      { on: false, name: "Fleckenschutz / Imprägnierung", price: 15 },
      { on: false, name: "Geruchs- / Tierhaarentfernung", price: 20 },
      { on: false, name: "Abholung / Anfahrt", price: 0 }
    ];

    const populateFcPresets = () => {
      const sel = $("#fcPreset");
      const opts = ['<option value="custom">✎ Freie Eingabe (eigener Preis)</option>'];
      state.services.forEach((s) => {
        (s.prices || []).forEach((p, idx) => {
          if (Number(p.price) > 0) {
            opts.push(`<option value="${s.id}:${idx}">${s.name} · ${p.title} (${fmtEur(p.price)} / ${p.unit || ""})</option>`);
          }
        });
      });
      sel.innerHTML = opts.join("");
    };

    const renderFcExtras = () => {
      $("#fcExtrasList").innerHTML = fcExtras.map((ex, i) => `
        <div class="fc-extra-item">
          <input type="checkbox" ${ex.on ? "checked" : ""} data-ex-chk="${i}" title="Aktivieren">
          <input type="text" value="${(ex.name || "").replace(/"/g, "&quot;")}" data-ex-name="${i}" placeholder="Zusatzleistung">
          <input type="number" step="1" value="${ex.price}" data-ex-price="${i}" placeholder="€">
          <button type="button" class="fc-extra-del" data-ex-del="${i}" title="Entfernen">✕</button>
        </div>
      `).join("");
      $$("[data-ex-chk]").forEach((el) => el.addEventListener("change", () => { fcExtras[Number(el.dataset.exChk)].on = el.checked; computeFloatCalc(); }));
      $$("[data-ex-name]").forEach((el) => el.addEventListener("input", () => { fcExtras[Number(el.dataset.exName)].name = el.value; computeFloatCalc(); }));
      $$("[data-ex-price]").forEach((el) => el.addEventListener("input", () => { fcExtras[Number(el.dataset.exPrice)].price = Number(el.value || 0); computeFloatCalc(); }));
      $$("[data-ex-del]").forEach((el) => el.addEventListener("click", () => { fcExtras.splice(Number(el.dataset.exDel), 1); renderFcExtras(); computeFloatCalc(); }));
    };

    let lastFcSummaryText = "";
    const computeFloatCalc = () => {
      const unitPrice = Math.max(0, Number($("#fcPrice").value || 0));
      const factor = Math.max(0.5, Number($("#fcTariff").value || 1));
      const discPct = Math.max(0, Math.min(90, Number($("#fcDiscount").value || 0)));
      let qty = 0, qtyDesc = "";
      if (fcMode === "area") {
        const l = Math.max(0, Number($("#fcLen").value || 0));
        const w = Math.max(0, Number($("#fcWid").value || 0));
        qty = l * w;
        qtyDesc = `${l}×${w} m (${qty.toFixed(2).replace(".", ",")} m²)`;
      } else {
        qty = Math.max(0, Number($("#fcQty").value || 0));
        qtyDesc = `${qty} ${$("#fcUnitLbl").value.trim() || "Einheit(en)"}`;
      }
      const baseSum = qty * unitPrice * factor;
      const activeExtras = fcExtras.filter((e) => e.on);
      const extrasSum = activeExtras.reduce((a, e) => a + Number(e.price || 0), 0);
      const subTotal = baseSum + extrasSum;
      const total = subTotal * (1 - discPct / 100);

      $("#fcSummaryLine").textContent = `${qtyDesc} × ${fmtEur(unitPrice * factor)}` + (discPct > 0 ? ` (−${discPct}%)` : "");
      $("#fcTotalVal").textContent = fmtEur(total);
      $("#fcMiniSum").textContent = "· " + fmtEur(total);

      const exLines = activeExtras.length
        ? "\n• Extras: " + activeExtras.map((e) => `${e.name} (+${fmtEur(e.price)})`).join(", ")
        : "";
      lastFcSummaryText =
        `Clean&Go Berlin – Kalkulation:\n` +
        `• Umfang: ${qtyDesc}\n` +
        `• Einzelpreis: ${fmtEur(unitPrice)} (Faktor ${factor}×)` +
        exLines +
        (discPct > 0 ? `\n• Rabatt: ${discPct}%` : "") +
        `\n• Gesamt: ca. ${fmtEur(total)}`;
    };

    const clampFloatCalcToViewport = (centerOnMobile = false) => {
      if (!floatCalc || !floatCalc.classList.contains("is-open")) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMob = vw <= 640;
      const minTop = isMob ? 62 : 68;
      const safeBottom = isMob ? 88 : 14;
      const pad = isMob ? 8 : 12;
      const rect = floatCalc.getBoundingClientRect();
      const w = rect.width || (floatCalc.classList.contains("is-minimized") ? 185 : Math.min(312, vw - 16));
      const h = rect.height || (floatCalc.classList.contains("is-minimized") ? 32 : 380);
      const maxX = Math.max(pad, vw - w - pad);
      const maxY = Math.max(minTop, vh - safeBottom - h);
      if (centerOnMobile && isMob) {
        floatCalc.style.left = Math.max(pad, Math.round((vw - w) / 2)) + "px";
        floatCalc.style.top = minTop + "px";
        floatCalc.style.right = "auto";
        floatCalc.style.bottom = "auto";
        return;
      }
      if (floatCalc.style.left) {
        const curL = parseFloat(floatCalc.style.left) || pad;
        const curT = parseFloat(floatCalc.style.top) || minTop;
        floatCalc.style.left = Math.max(pad, Math.min(maxX, curL)) + "px";
        floatCalc.style.top = Math.max(minTop, Math.min(maxY, curT)) + "px";
      } else {
        // Standardposition rechts oben sauber im Rahmen halten
        const clampedT = Math.max(minTop, Math.min(maxY, rect.top || (isMob ? 66 : 84)));
        floatCalc.style.top = clampedT + "px";
      }
    };
    window.addEventListener("resize", () => clampFloatCalcToViewport(false));

    const openFloatCalc = () => {
      populateFcPresets();
      floatCalc.classList.add("is-open");
      ensureModalHistory();
      floatCalc.classList.remove("is-minimized");
      $("#fcMinBtn").textContent = "−";
      $("#fcMiniSum").style.display = "none";
      computeFloatCalc();
      requestAnimationFrame(() => clampFloatCalcToViewport(true));
    };
    // ================= KUNDEN LIVE-PREISRECHNER POPUP (NORMALER KLICK) + GEHEIMER 3x-LOEWEN-KLICK (INHABER-MULTI-RECHNER) =================
    let ccTariffId = state.tariffs[0]?.id || "basic";
    const updateCustCalcModal = () => {
      const items = getPricedCarpetItems();
      if (!items.length) return;
      const tariff = state.tariffs.find((t) => t.id === ccTariffId) || state.tariffs[0];
      const itemIdx = Math.max(0, Math.min(items.length - 1, Number($("#ccType").value || 0)));
      const item = items[itemIdx];
      const len = Math.max(0.5, Number($("#ccLen").value || 0));
      const wid = Math.max(0.5, Number($("#ccWid").value || 0));
      const area = len * wid;
      const checkedEx = $$("#ccExtrasChecks input:checked");
      const extra = checkedEx.reduce((sum, el) => sum + Number(el.value || 0), 0);
      const extraNames = checkedEx.map((el) => el.dataset.exLbl).filter(Boolean);
      const mult = Number(tariff.factor || 1);
      const isSqm = (item?.unit || "").includes("m²");
      const total = (isSqm ? Number(item.price) * mult * area : Number(item.price) * mult) + extra;

      $("#ccMeta").textContent = `${isSqm ? area.toFixed(2).replace(".", ",") + " m²" : "Pauschale"} · ${tariff.name}`;
      $("#ccTotal").textContent = fmtEur(total);
      $("#ccWaBtn").dataset.msg =
        `Hallo Clean&Go Berlin, ich möchte eine Teppichreinigung anfragen:\n` +
        `• Art: ${item.title}\n` +
        `• Maße: ${len} m × ${wid} m (${area.toFixed(2)} m²)\n` +
        `• Tarif: ${tariff.name} (${tariff.meta})\n` +
        (extraNames.length ? `• Extras: ${extraNames.join(", ")}\n` : "") + `• Richtpreis: ca. ${fmtEur(total)}`;
    };

    const renderCustCalcModal = () => {
      const items = getPricedCarpetItems();
      $("#ccTariffBar").innerHTML = state.tariffs.map((t) => `
        <button type="button" class="tariff-btn ${t.id === ccTariffId ? "is-active" : ""}" data-cctid="${t.id}">
          <span class="tariff-name">${t.name}</span>
          <span class="tariff-meta">${t.meta}</span>
        </button>
      `).join("");
      $$("[data-cctid]").forEach((b) => b.addEventListener("click", () => {
        ccTariffId = b.dataset.cctid;
        renderCustCalcModal();
      }));
      const sel = $("#ccType");
      const prev = sel.value;
      sel.innerHTML = items.map((r, i) => `<option value="${i}">${r.title} (${fmtEur(r.price)} ${r.unit || ""})</option>`).join("");
      if (prev && Number(prev) < items.length) sel.value = prev;
      updateCustCalcModal();
    };

    ["ccType", "ccLen", "ccWid"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", updateCustCalcModal);
    });
    $$("#ccExtrasChecks input").forEach((c) => c.addEventListener("change", updateCustCalcModal));
    $("#ccWaBtn").addEventListener("click", (e) => window.open(waHref(e.currentTarget.dataset.msg || ""), "_blank", "noopener"));

    // Klick auf Rechner-Symbol (Desktop Dock oder Mobile Header) -> oeffnet immer den KUNDEN Live-Preisrechner (Teppich)!
    ["cgOpenCustCalcBtn", "cgHdrCalcBtn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => {
        ccTariffId = activeTariffId;
        renderCustCalcModal();
        openModal("cgCustCalcModal");
      });
    });

    // GEHEIMER INHABER-AUSLOESER: 3x Klick auf das kleine Loewen-Logo -> oeffnet kompakte Code-Box (101296) -> danach Multi-Rechner!
    let ownerCalcUnlocked = false;
    let lionTaps = 0, lionTapTimer = null;

    let unlockingNow = false;
    const openWorkerDirectly = () => {
      try { document.getElementById("cgCalcPinInput")?.blur(); } catch (_) {}
      try { if (typeof closeAllModals === "function") closeAllModals(); } catch (_) {}
      try {
        const pm = document.getElementById("cgCalcPinModal");
        if (pm) { pm.classList.remove("is-open"); pm.setAttribute("aria-hidden", "true"); }
        const fc = document.getElementById("cgFloatCalc");
        if (fc) fc.classList.remove("is-open");
      } catch (_) {}
      if (typeof window.__cgV207OpenWorker === "function") { window.__cgV207OpenWorker(); } else if (typeof window.cgOpenWorkerProCalc === "function") { window.cgOpenWorkerProCalc(); }
      setTimeout(() => {
        const wm = document.getElementById("cgWorkerProModal");
        if ((!wm || !wm.classList.contains("is-open")) && typeof window.cgOpenWorkerProCalc === "function") {
          window.cgOpenWorkerProCalc();
        }
      }, 80);
    };

    const unlockOwnerCalc = () => {
      if (unlockingNow) return;
      unlockingNow = true;
      ownerCalcUnlocked = true;
      openWorkerDirectly();
      try { if (typeof showToast === "function") showToast("\uD83E\uDD81 Mitarbeiter-Rechner ge\u00F6ffnet"); } catch (_) {}
      setTimeout(() => { unlockingNow = false; }, 450);
    };

    const handleLionTap = () => {
      lionTaps++;
      clearTimeout(lionTapTimer);
      lionTapTimer = setTimeout(() => { lionTaps = 0; }, 1600);
      if (lionTaps >= 3) {
        lionTaps = 0;
        if (ownerCalcUnlocked) {
          openWorkerDirectly();
        } else {
          try { if (typeof closeAllModals === "function") closeAllModals(); } catch (_) {}
          const inp = document.getElementById("cgCalcPinInput");
          const err = document.getElementById("cgCalcPinErr");
          if (inp) inp.value = "";
          if (err) err.style.display = "none";
          openModal("cgCalcPinModal");
          setTimeout(() => { document.getElementById("cgCalcPinInput")?.focus(); }, 70);
        }
      }
    };
    window.__cgV203LionTap = handleLionTap;

    $$("[data-owner-calc-trigger]").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); handleLionTap(); });
    });

    // Automatisches Oeffnen, sobald exakt der PIN eingegeben wurde (oder per Enter/Button)
    $("#cgCalcPinInput")?.addEventListener("input", (e) => {
      const err = $("#cgCalcPinErr"); if (err) err.style.display = "none";
      if (String(e.target.value || "").trim() === getOwnerCalcPin()) {
        unlockOwnerCalc();
      }
    });

    $("#cgCalcPinForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (String($("#cgCalcPinInput")?.value || "").trim() === getOwnerCalcPin()) {
        unlockOwnerCalc();
      } else {
        const err = $("#cgCalcPinErr"); if (err) err.style.display = "block";
        const box = $("#cgCalcPinBox");
        if (box) { box.classList.remove("is-shake"); void box.offsetWidth; box.classList.add("is-shake"); }
        $("#cgCalcPinInput")?.select();
      }
    });

    // 1-Klick Sperren & Schliessen direkt am Inhaber-Multi-Rechner
    $("#fcLockBtn")?.addEventListener("click", () => {
      ownerCalcUnlocked = false;
      floatCalc.classList.remove("is-open", "is-minimized");
      showToast("🔒 Multi-Rechner gesperrt");
    });
    $("#fcMinBtn").addEventListener("click", () => {
      const min = floatCalc.classList.toggle("is-minimized");
      $("#fcMinBtn").textContent = min ? "+" : "−";
      $("#fcMiniSum").style.display = min ? "inline" : "none";
      requestAnimationFrame(() => clampFloatCalcToViewport(false));
    });
    $("#fcCloseBtn").addEventListener("click", () => { floatCalc.classList.remove("is-open"); releaseModalHistoryIfEmpty(); });

    $$("[data-fcmode]").forEach((btn) => btn.addEventListener("click", () => {
      fcMode = btn.dataset.fcmode;
      $$("[data-fcmode]").forEach((b) => b.classList.toggle("is-active", b === btn));
      $("#fcAreaInputs").style.display = fcMode === "area" ? "grid" : "none";
      $("#fcQtyInputs").style.display = fcMode === "unit" ? "grid" : "none";
      computeFloatCalc();
    }));

    $("#fcPreset").addEventListener("change", (e) => {
      const v = e.target.value;
      if (v === "custom") return;
      const [sid, pidx] = v.split(":");
      const svc = state.services.find((s) => s.id === sid);
      const item = svc?.prices?.[Number(pidx)];
      if (!item) return;
      $("#fcPrice").value = Number(item.price || 0);
      const isSqm = (item.unit || "").includes("m²");
      fcMode = isSqm ? "area" : "unit";
      $$("[data-fcmode]").forEach((b) => b.classList.toggle("is-active", b.dataset.fcmode === fcMode));
      $("#fcAreaInputs").style.display = isSqm ? "grid" : "none";
      $("#fcQtyInputs").style.display = isSqm ? "none" : "grid";
      if (!isSqm) $("#fcUnitLbl").value = (item.unit || "Einheit").replace(/^pro\s+/i, "");
      computeFloatCalc();
    });

    ["fcLen", "fcWid", "fcQty", "fcUnitLbl", "fcPrice", "fcTariff", "fcDiscount"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", computeFloatCalc);
    });
    $("#fcAddExtraBtn").addEventListener("click", () => {
      fcExtras.push({ on: true, name: "Neue Zusatzleistung", price: 10 });
      renderFcExtras();
      computeFloatCalc();
    });
    $("#fcSendWaBtn").addEventListener("click", () => window.open(waHref(lastFcSummaryText), "_blank", "noopener"));
    $("#fcCopyBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(lastFcSummaryText);
        showToast("Kalkulation in Zwischenablage kopiert");
      } catch (_) {
        prompt("Kalkulation kopieren:", lastFcSummaryText);
      }
    });

    // ================= SUPERVISOR PANO-BUILDER (VERSCHIEBEN, PLAETZE TAUSCHEN, LOESCHEN, NEUE PANOS MIT TABS/BUTTONS) =================
    const mainEl = document.querySelector("main#top");

    const buildCustomPanoElement = (blk) => {
      const sec = document.createElement("section");
      sec.className = "cg-custom-pano";
      sec.id = blk.id;
      sec.dataset.panoId = blk.id;
      sec.dataset.panoLabel = blk.title || "Eigenes Pano";
      sec.dataset.customPano = "1";

      let innerBody = "";
      if (blk.type === "video") {
        innerBody = `
          <div style="border-radius:14px;overflow:hidden;background:#000;border:1px solid var(--border)">
            <video data-custom-video="${blk.id}" controls playsinline style="width:100%;max-height:480px;display:block"></video>
          </div>
          ${blk.text ? `<p style="margin:0;color:var(--muted)" data-edit-id="${blk.id}-txt">${blk.text}</p>` : ""}
        `;
      } else if (blk.type === "tabs" && Array.isArray(blk.tabs) && blk.tabs.length) {
        const tabsBtns = blk.tabs.map((t, ti) =>
          `<button type="button" class="cat-tab ${ti === 0 ? "is-active" : ""}" data-ctab="${ti}" data-edit-id="${blk.id}-tb-${ti}">${t.label}</button>`
        ).join("");
        innerBody = `
          <div class="cg-custom-tabs-bar">${tabsBtns}</div>
          <div class="cg-custom-tab-body" data-ctab-body data-edit-id="${blk.id}-tbody">${blk.tabs[0].body}</div>
        `;
      } else if (blk.text) {
        innerBody = `<p style="margin:0;color:var(--muted)" data-edit-id="${blk.id}-txt">${blk.text}</p>`;
      }

      let btnHtml = "";
      if (blk.btnLabel) {
        const rawHref = (blk.btnHref || "").trim();
        const isWa = rawHref.toLowerCase() === "whatsapp" || !rawHref;
        const href = isWa ? waHref(`Hallo Clean&Go Berlin – Anfrage zu: ${blk.title}`) : rawHref;
        const ext = href.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
        btnHtml = `<div class="cg-custom-btn-row"><a class="btn ${isWa ? "btn-wa" : "btn-primary"}" href="${href}"${ext} data-edit-id="${blk.id}-btn">${blk.btnLabel}</a></div>`;
      }

      sec.innerHTML = `
        <div class="container">
          <div class="cg-custom-card ${blk.type === "banner" ? "is-banner" : ""}" data-edit-id="${blk.id}-card">
            <h2 class="sec-title" style="font-size:clamp(1.3rem,2.5vw,1.8rem)" data-edit-id="${blk.id}-title">${blk.title}</h2>
            ${innerBody}
            ${btnHtml}
          </div>
        </div>
      `;

      if (blk.type === "tabs" && Array.isArray(blk.tabs)) {
        const bodyEl = $("[data-ctab-body]", sec);
        $$("[data-ctab]", sec).forEach((tb) => tb.addEventListener("click", () => {
          if (liveEditActive) return;
          const idx = Number(tb.dataset.ctab);
          $$("[data-ctab]", sec).forEach((x) => x.classList.toggle("is-active", x === tb));
          if (bodyEl && blk.tabs[idx]) bodyEl.textContent = blk.tabs[idx].body;
        }));
      }
      if (blk.type === "video" && blk.videoSrc) {
        const vEl = sec.querySelector(`[data-custom-video="${blk.id}"]`);
        if (vEl) {
          resolveMediaSrc(blk.videoSrc).then((url) => { if (url) vEl.src = url; });
        }
      }
      return sec;
    };

    const attachPanoToolbar = (sec) => {
      sec.querySelector(".pano-toolbar")?.remove();
      const pid = sec.dataset.panoId;
      const isCustom = sec.dataset.customPano === "1";
      const tb = document.createElement("div");
      tb.className = "pano-toolbar";
      tb.innerHTML = `
        <span class="cg-drag-handle" data-hand-drag="pano" data-drag-id="${pid}" title="Mit der Hand gedrückt halten &amp; Pano woanders ablegen">✋ ${sec.dataset.panoLabel || pid}</span>
        <button type="button" class="pano-tb-btn" data-pmove="-1" title="Nach oben tauschen">↑</button>
        <button type="button" class="pano-tb-btn" data-pmove="1" title="Nach unten tauschen">↓</button>
        <button type="button" class="pano-tb-btn is-del" data-pdel title="${isCustom ? "Pano löschen" : "Pano ausblenden"}">${isCustom ? "🗑 Löschen" : "✕ Ausblenden"}</button>
      `;

      $$("[data-pmove]", tb).forEach((b) => b.addEventListener("click", (e) => {
        e.stopPropagation();
        movePano(pid, Number(b.dataset.pmove));
      }));
      $("[data-pdel]", tb).addEventListener("click", (e) => {
        e.stopPropagation();
        if (isCustom) {
          if (!confirm(`Eigenes Pano „${sec.dataset.panoLabel}“ wirklich löschen?`)) return;
          state.layout.customBlocks = (state.layout.customBlocks || []).filter((x) => x.id !== pid);
          state.layout.sectionOrder = (state.layout.sectionOrder || []).filter((x) => x !== pid);
        } else {
          if (pid === "top") {
            if (!confirm("Startbereich inkl. Videoplayer wirklich ausblenden? (Kann unter Export & Backup wieder eingeblendet werden)")) return;
          }
          state.layout.hiddenSections = Array.from(new Set([...(state.layout.hiddenSections || []), pid]));
        }
        saveState();
        renderLayoutPanos();
        renderHiddenPanosUI();
        showToast(isCustom ? "Pano gelöscht" : "Pano ausgeblendet (unter Export/Backup wiederherstellbar)");
      });

      sec.prepend(tb);
    };

    const getOrderedPanoIds = () => {
      const domIds = $$("section[data-pano-id]", mainEl).map((s) => s.dataset.panoId);
      const order = (state.layout?.sectionOrder || []).filter((id) => domIds.includes(id));
      domIds.forEach((id) => { if (!order.includes(id)) order.push(id); });
      state.layout.sectionOrder = order;
      return order;
    };

    const movePano = (pid, dir) => {
      const order = getOrderedPanoIds();
      const visible = order.filter((id) => !(state.layout.hiddenSections || []).includes(id));
      const vi = visible.indexOf(pid);
      const vj = vi + dir;
      if (vi < 0 || vj < 0 || vj >= visible.length) return;
      swapPanos(visible[vi], visible[vj]);
    };

    const swapPanos = (idA, idB) => {
      const order = getOrderedPanoIds();
      const ia = order.indexOf(idA), ib = order.indexOf(idB);
      if (ia < 0 || ib < 0) return;
      [order[ia], order[ib]] = [order[ib], order[ia]];
      state.layout.sectionOrder = order;
      saveState();
      renderLayoutPanos();
      updateActiveNavByScroll();
      showToast("Pano-Plätze getauscht");
    };

    const renderHiddenPanosUI = () => {
      const wrap = $("#supHiddenPanosWrap");
      const list = $("#supHiddenPanosList");
      const hid = state.layout?.hiddenSections || [];
      if (!wrap || !list) return;
      wrap.style.display = hid.length ? "block" : "none";
      list.innerHTML = hid.map((id) => `<button type="button" class="btn btn-outline btn-sm" data-restore-pano="${id}">↺ ${id} einblenden</button>`).join("");
      $$("[data-restore-pano]", list).forEach((b) => b.addEventListener("click", () => {
        const id = b.dataset.restorePano;
        state.layout.hiddenSections = (state.layout.hiddenSections || []).filter((x) => x !== id);
        saveState();
        renderLayoutPanos();
        renderHiddenPanosUI();
        showToast("Pano wieder eingeblendet");
      }));
    };

    const renderLayoutPanos = () => {
      $$("section[data-custom-pano='1']", mainEl).forEach((el) => el.remove());
      (state.layout?.customBlocks || []).forEach((blk) => {
        mainEl.appendChild(buildCustomPanoElement(blk));
      });
      const order = getOrderedPanoIds();
      const hidden = new Set(state.layout?.hiddenSections || []);
      order.forEach((id) => {
        const el = mainEl.querySelector(`section[data-pano-id="${CSS.escape(id)}"]`);
        if (!el) return;
        mainEl.appendChild(el);
        el.style.display = hidden.has(id) ? "none" : "";
        attachPanoToolbar(el);
      });
      wireHandDragHandles();
      applyAllOverrides();
      updateActiveNavByScroll();
    };

    $("#cgAddPanoBtn").addEventListener("click", () => openModal("cgAddPanoModal"));
    wireUploadBox("apVideoFile", "upNameApVideo", "upBoxApVideo");
    $("#apType").addEventListener("change", (e) => {
      const v = e.target.value;
      $("#apTabsWrap").style.display = v === "tabs" ? "flex" : "none";
      $("#apVideoWrap").style.display = v === "video" ? "flex" : "none";
      $("#apTextWrap").style.display = v === "tabs" ? "none" : "flex";
    });
    $("#cgAddPanoForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const type = $("#apType").value;
      const pos = $("#apPos").value;
      const title = $("#apTitle").value.trim() || "Neuer Bereich";
      const text = $("#apText").value.trim();
      const btnLabel = $("#apBtnLabel").value.trim();
      const btnHref = $("#apBtnHref").value.trim();
      const tabs = type === "tabs"
        ? $("#apTabsInput").value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) => {
            const parts = l.split("|");
            return { label: (parts[0] || "Tab").trim(), body: (parts.slice(1).join("|") || "Inhalt bearbeiten...").trim() };
          })
        : [];
      let videoSrc = "";
      if (type === "video") {
        const vf = $("#apVideoFile").files[0];
        if (vf) {
          const vk = "cpv_" + Date.now();
          await idbPut(vk, vf);
          videoSrc = "idb:" + vk;
        } else {
          videoSrc = $("#apVideoUrl").value.trim();
        }
      }
      const newId = "custom-pano-" + Date.now();
      state.layout.customBlocks = state.layout.customBlocks || [];
      state.layout.customBlocks.push({ id: newId, type, title, text, tabs, btnLabel, btnHref, videoSrc });

      const order = getOrderedPanoIds();
      if (pos === "top") {
        order.unshift(newId);
      } else {
        const insertAfterMap = { "after-hero": "sec-hero", "after-services": "leistungen", "after-prices": "preise" };
        const anchor = insertAfterMap[pos];
        const idx = anchor ? order.indexOf(anchor) : -1;
        if (idx >= 0) order.splice(idx + 1, 0, newId);
        else order.push(newId);
      }
      state.layout.sectionOrder = order;

      saveState();
      renderLayoutPanos();
      updateActiveNavByScroll();
      closeAllModals();
      $("#cgAddPanoForm").reset();
      $("#apTabsWrap").style.display = "none";
      $("#apVideoWrap").style.display = "none";
      $("#apTextWrap").style.display = "flex";
      $("#upNameApVideo").textContent = "Oder unten einen lokalen Dateinamen eingeben";
      document.getElementById(newId)?.scrollIntoView({ behavior: "smooth" });
      showToast("Neues Pano eingefügt – direkt mit ✎ bearbeitbar & frei verschiebbar!");
    });

    // ================= EINZELNE RAHMEN, KARTEN & PANOS: ECHTES HALTEN & ZIEHEN MIT DER HAND (MAUS + FINGER!) =================
    let pickedFrameId = null;

    const getAllSlots = () => $$(".cg-slot[data-slot-id]");
    const getAllFrames = () => $$(".cg-frame[data-frame-id]");

    const saveCurrentFrameMap = () => {
      const map = {};
      getAllSlots().forEach((slot) => {
        const fr = slot.querySelector(":scope > .cg-frame[data-frame-id]");
        if (fr) map[slot.dataset.slotId] = fr.dataset.frameId;
      });
      state.layout.frameMap = map;
      saveState();
    };

    const swapTwoFrames = (idA, idB) => {
      if (!idA || !idB || idA === idB) return;
      const frA = document.querySelector(`.cg-frame[data-frame-id="${CSS.escape(idA)}"]`);
      const frB = document.querySelector(`.cg-frame[data-frame-id="${CSS.escape(idB)}"]`);
      if (!frA || !frB) return;
      const slotA = frA.parentElement;
      const slotB = frB.parentElement;
      if (!slotA || !slotB) return;
      slotA.appendChild(frB);
      slotB.appendChild(frA);
      pickedFrameId = null;
      getAllFrames().forEach((f) => f.classList.remove("is-swap-selected", "cg-drop-hover"));
      $$(".fsb-btn").forEach((b) => { b.classList.remove("is-picked"); b.textContent = "⇄ Tauschen"; });
      saveCurrentFrameMap();
      updateActiveNavByScroll();
      showToast("Rahmen-Plätze getauscht!");
    };

    const applySavedFrameMap = () => {
      const map = state.layout?.frameMap || {};
      const entries = Object.entries(map);
      if (!entries.length) return;
      const frameById = {};
      getAllFrames().forEach((f) => { frameById[f.dataset.frameId] = f; });
      entries.forEach(([slotId, frameId]) => {
        const slot = document.querySelector(`.cg-slot[data-slot-id="${CSS.escape(slotId)}"]`);
        const fr = frameById[frameId];
        if (slot && fr) slot.appendChild(fr);
      });
    };

    const applySavedStepOrder = () => {
      const strip = $(".steps-strip");
      if (!strip) return;
      const order = state.layout?.stepOrder || [];
      order.forEach((sid) => {
        const el = strip.querySelector(`[data-step-id="${CSS.escape(sid)}"]`);
        if (el) strip.appendChild(el);
      });
      $$(".step-card[data-step-id]", strip).forEach((card) => {
        card.querySelector(".step-drag-pos")?.remove();
        const sid = card.dataset.stepId;
        const h = document.createElement("span");
        h.className = "cg-drag-handle step-drag-pos";
        h.dataset.handDrag = "step";
        h.dataset.dragId = sid;
        h.title = "Mit der Hand gedrückt halten & Platz tauschen";
        h.textContent = "✋";
        card.prepend(h);
      });
    };

    const swapTwoSteps = (idA, idB) => {
      if (!idA || !idB || idA === idB) return;
      const strip = $(".steps-strip");
      if (!strip) return;
      const ids = $$(".step-card[data-step-id]", strip).map((x) => x.dataset.stepId);
      const ia = ids.indexOf(idA), ib = ids.indexOf(idB);
      if (ia < 0 || ib < 0) return;
      [ids[ia], ids[ib]] = [ids[ib], ids[ia]];
      state.layout.stepOrder = ids;
      saveState();
      applySavedStepOrder();
      wireHandDragHandles();
      showToast("Ablauf-Karten getauscht!");
    };

    const initIndividualFrameSwapping = () => {
      applySavedFrameMap();
      getAllFrames().forEach((fr) => {
        fr.querySelector(":scope > .frame-swap-bar")?.remove();
        const fid = fr.dataset.frameId;
        const bar = document.createElement("div");
        bar.className = "frame-swap-bar";
        bar.innerHTML = `
          <span class="cg-drag-handle" data-hand-drag="frame" data-drag-id="${fid}" title="Gedrückt halten &amp; auf anderen Rahmen ziehen">✋ ${fr.dataset.frameLabel || fid}</span>
          <button type="button" class="fsb-btn" data-fswap="${fid}">⇄ Tauschen</button>
        `;
        const swapBtn = bar.querySelector("[data-fswap]");
        swapBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (!pickedFrameId) {
            pickedFrameId = fid;
            fr.classList.add("is-swap-selected");
            swapBtn.classList.add("is-picked");
            swapBtn.textContent = "✓ Ziel wählen...";
            showToast("Jetzt Ziel-Rahmen anklicken oder direkt mit ✋ dorthin ziehen!");
          } else if (pickedFrameId === fid) {
            pickedFrameId = null;
            fr.classList.remove("is-swap-selected");
            swapBtn.classList.remove("is-picked");
            swapBtn.textContent = "⇄ Tauschen";
          } else {
            swapTwoFrames(pickedFrameId, fid);
          }
        });
        fr.prepend(bar);
      });
      applySavedStepOrder();
      wireHandDragHandles();
    };

    // Echte Pointer-Drag-Engine (100% zuverlaessig auf Maus & Handy-Touch — kein kaputtes HTML5 Drag!)
    let activeHandDrag = null;
    const wireHandDragHandles = () => {
      $$("[data-hand-drag]").forEach((handle) => {
        if (handle.dataset.handWired === "1") return;
        handle.dataset.handWired = "1";
        handle.addEventListener("pointerdown", (e) => {
          if (!liveEditActive) return;
          e.preventDefault();
          e.stopPropagation();
          const kind = handle.dataset.handDrag;
          const id = handle.dataset.dragId || handle.dataset.dragIdx;
          const srcEl = kind === "frame"
            ? handle.closest(".cg-frame")
            : kind === "service"
              ? handle.closest(".service-card")
              : kind === "step"
                ? handle.closest(".step-card")
                : handle.closest("section[data-pano-id]");
          if (!srcEl) return;

          const ghost = document.createElement("div");
          ghost.className = "cg-drag-ghost";
          ghost.textContent = `✋ ${handle.textContent.replace(/^✋\s*/, "") || "Rahmen"} – auf Ziel loslassen`;
          ghost.style.left = e.clientX + "px";
          ghost.style.top = e.clientY + "px";
          document.body.appendChild(ghost);
          srcEl.classList.add("cg-drag-source");

          const targetSel = kind === "frame"
            ? ".cg-frame[data-frame-id]"
            : kind === "service"
              ? ".service-card[data-svc-idx]"
              : kind === "step"
                ? ".step-card[data-step-id]"
                : "section[data-pano-id]";

          activeHandDrag = { kind, id, srcEl, ghost, targetSel, currentTarget: null };
          try { handle.setPointerCapture(e.pointerId); } catch (_) {}

          const onMove = (ev) => {
            if (!activeHandDrag) return;
            ghost.style.left = ev.clientX + "px";
            ghost.style.top = ev.clientY + "px";

            // Auto-Scroll nahe oberem/unterem Bildschirmrand beim Ziehen!
            if (ev.clientY < 85) window.scrollBy(0, -14);
            else if (ev.clientY > window.innerHeight - 85) window.scrollBy(0, 14);

            const hit = document.elementsFromPoint(ev.clientX, ev.clientY)
              .map((el) => el.closest(targetSel))
              .find((el) => el && el !== srcEl && el.style.display !== "none");

            if (activeHandDrag.currentTarget && activeHandDrag.currentTarget !== hit) {
              activeHandDrag.currentTarget.classList.remove("cg-drop-hover");
            }
            activeHandDrag.currentTarget = hit || null;
            if (hit) hit.classList.add("cg-drop-hover");
          };

          const onUp = () => {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
            window.removeEventListener("pointercancel", onUp);
            if (!activeHandDrag) return;
            const { kind: k, id: srcId, srcEl: sEl, ghost: g, currentTarget: tgt } = activeHandDrag;
            activeHandDrag = null;
            g.remove();
            sEl.classList.remove("cg-drag-source");
            if (tgt) {
              tgt.classList.remove("cg-drop-hover");
              if (k === "frame") {
                swapTwoFrames(srcId, tgt.dataset.frameId);
              } else if (k === "service") {
                const i = Number(srcId), j = Number(tgt.dataset.svcIdx);
                if (!Number.isNaN(i) && !Number.isNaN(j) && i !== j) {
                  [state.services[i], state.services[j]] = [state.services[j], state.services[i]];
                  saveState();
                  renderServices();
                  renderPrices();
                  showToast("Dienstleistungs-Karten getauscht!");
                }
              } else if (k === "step") {
                swapTwoSteps(srcId, tgt.dataset.stepId);
              } else if (k === "pano") {
                swapPanos(srcId, tgt.dataset.panoId);
              }
            }
          };

          window.addEventListener("pointermove", onMove, { passive: true });
          window.addEventListener("pointerup", onUp);
          window.addEventListener("pointercancel", onUp);
        });
      });
    };

    // ================= 30 PROFI-TIPPS & SPRUECHE IM HEADER-LOGO (DE / TR / EN · V163) =================
    const LOGO_TIP_UI = {
      de: {
        mini: 'CLEAN<span style="color:var(--red-bright)">&amp;</span>GO \u00b7 PROFI-TIPP',
        next: '\u21bb N\u00e4chster Tipp',
        wa: '\ud83d\udcac Direkt beraten lassen',
        btnTitle: 'Clean&Go Profi-Tipp anzeigen'
      },
      tr: {
        mini: 'CLEAN<span style="color:var(--red-bright)">&amp;</span>GO \u00b7 UZMAN \u0130PUCU',
        next: '\u21bb Sonraki \u0130pucu',
        wa: '\ud83d\udcac \u00dccretsiz Dan\u0131\u015f\u0131n',
        btnTitle: 'Clean&Go Uzman \u0130pucunu g\u00f6ster'
      },
      en: {
        mini: 'CLEAN<span style="color:var(--red-bright)">&amp;</span>GO \u00b7 PRO TIP',
        next: '\u21bb Next Tip',
        wa: '\ud83d\udcac Get Free Advice',
        btnTitle: 'Show Clean&Go Pro Tip'
      }
    };

    const LOGO_TIPS_I18N = {
      de: [
        { cat: "Teppichreinigung", ico: "\ud83e\uddfc", title: "Tupfen statt Reiben", text: "Bei frischen Rotwein- oder Kaffeeflecken niemals kr\u00e4ftig reiben \u2013 immer vorsichtig mit einem hellen Tuch von au\u00dfen nach innen tupfen, damit die Faser geschont bleibt." },
        { cat: "Teppichreinigung", ico: "\ud83c\udf3f", title: "Bio-Tiefenw\u00e4sche f\u00fcr Allergiker", text: "Eine gr\u00fcndliche Tiefenw\u00e4sche entfernt bis zu 95 % tiefsitzenden Hausstaub, Pollen und Milben \u2013 ideal f\u00fcr Familien mit Kindern und Haustieren." },
        { cat: "Teppichreinigung", ico: "\u2728", title: "Teppich einmal im Jahr drehen", text: "Drehen Sie handgekn\u00fcpfte oder stark belaufene Teppiche alle 12 Monate um 180\u00b0 \u2013 so nutzen sich Flor und Farben gleichm\u00e4\u00dfig ab." },
        { cat: "Teppichreinigung", ico: "\ud83d\udee1\ufe0f", title: "Fleckenschutz verl\u00e4ngert die Lebensdauer", text: "Nach der W\u00e4sche sch\u00fctzt eine sanfte Impr\u00e4gnierung die Fasern wie ein unsichtbarer Mantel: Fl\u00fcssigkeiten perlen einfach ab." },
        { cat: "Teppichreinigung", ico: "\ud83d\ude9a", title: "Schonende Trocknung statt Heizungsluft", text: "Ein professionell gewaschener Teppich trocknet kontrolliert und flach \u2013 so bleibt er dauerhaft wellenfrei und formstabil." },

        { cat: "Gartenpflege", ico: "\ud83c\udf31", title: "Rasen nie zu kurz m\u00e4hen", text: "Im Hochsommer sch\u00fctzt eine Schnitth\u00f6he von 4 bis 5 cm die Graswurzeln vor dem Austrocknen und h\u00e4lt Moos sowie Unkraut fern." },
        { cat: "Gartenpflege", ico: "\u2702\ufe0f", title: "Der richtige Heckenschnitt", text: "Ein leichter Trapez-Schnitt \u2013 unten minimal breiter als oben \u2013 sorgt daf\u00fcr, dass auch die unteren Zweige genug Sonnenlicht bekommen." },
        { cat: "Gartenpflege", ico: "\ud83c\udf42", title: "Herbstlaub rechtzeitig entfernen", text: "Liegt nasses Laub zu lange auf dem Rasen, entstehen kahle Faulstellen. Regelm\u00e4\u00dfiges Harken h\u00e4lt die Grasnarbe gesund." },
        { cat: "Gartenpflege", ico: "\ud83d\udca7", title: "Morgens gie\u00dfen spart Wasser", text: "Fr\u00fch am Morgen verdunstet kaum Wasser und die Pflanzen gehen gut gest\u00e4rkt durch den warmen Tag." },
        { cat: "Gartenpflege", ico: "\ud83c\udfe1", title: "Gepflegte Au\u00dfenanlagen z\u00e4hlen", text: "Ein sauber geschnittener Vorgarten und unkrautfreie Wege sind die erste Visitenkarte jeder Wohnanlage und jedes Hauses." },

        { cat: "Geb\u00e4udereinigung", ico: "\ud83c\udfe2", title: "Der erste Eindruck im Treppenhaus", text: "Saubere Eingangst\u00fcren, gl\u00e4nzende Handl\u00e4ufe und staubfreie Briefk\u00e4sten steigern das Wohlgef\u00fchl von Bewohnern und Besuchern sofort." },
        { cat: "Geb\u00e4udereinigung", ico: "\ud83e\ude9f", title: "Streifenfreie Fenster ohne pralle Sonne", text: "Glasfl\u00e4chen werden am saubersten bei mildem Licht gereinigt \u2013 in direkter Mittagssonne trocknet Wasser zu schnell und hinterl\u00e4sst Schlieren." },
        { cat: "Geb\u00e4udereinigung", ico: "\ud83e\uddf1", title: "Naturstein braucht neutrale Pflege", text: "Marmor, Granit und Terrazzo im Treppenhaus vertragen keine aggressiven S\u00e4uren \u2013 pH-neutrale Profi-Reiniger bewahren den edlen Glanz." },
        { cat: "Geb\u00e4udereinigung", ico: "\ud83d\udd11", title: "Werterhalt durch feste Intervalle", text: "Regelm\u00e4\u00dfige Objektpflege verhindert, dass sich Sand und Streusalz tief in Bodenbel\u00e4ge einlaufen und teure Sanierungen n\u00f6tig werden." },
        { cat: "Geb\u00e4udereinigung", ico: "\u2728", title: "Sauberkeit in jedem Detail", text: "Lichtschalter, Gel\u00e4nder und Sockelleisten werden im Alltag oft \u00fcbersehen \u2013 genau dort erkennt man echte Profi-Qualit\u00e4t." },

        { cat: "B\u00fcroreinigung", ico: "\ud83d\udcbc", title: "Saubere Arbeitspl\u00e4tze f\u00f6rdern Fokus", text: "Ein aufger\u00e4umtes, staubfreies B\u00fcro reduziert Ablenkung und sorgt bei Kunden und Mitarbeitern f\u00fcr einen professionellen Eindruck." },
        { cat: "B\u00fcroreinigung", ico: "\ud83d\udda5\ufe0f", title: "Hygiene an Griffen & Tastaturen", text: "T\u00fcrklinken, Kaffeek\u00fcchen und Konferenztische sind die h\u00e4ufigsten Kontaktpunkte im B\u00fcro \u2013 regelm\u00e4\u00dfige Pflege senkt Ausfallzeiten." },
        { cat: "B\u00fcroreinigung", ico: "\ud83c\udf19", title: "Diskret au\u00dferhalb der Gesch\u00e4ftszeiten", text: "Wenn die Reinigung morgens fr\u00fch oder nach Feierabend stattfindet, startet Ihr Team jeden Tag in perfekt frische R\u00e4ume." },
        { cat: "B\u00fcroreinigung", ico: "\ud83e\ude7a", title: "Sorgfalt f\u00fcr Praxen & Kitas", text: "Farbcodierte T\u00fccher und klare Hygienepl\u00e4ne stellen sicher, dass Sanit\u00e4r-, K\u00fcchen- und Empfangsbereiche strikt getrennt gepflegt werden." },
        { cat: "B\u00fcroreinigung", ico: "\ud83c\udf2c\ufe0f", title: "Bessere Raumluft durch Staubbindung", text: "Professionelle Mikrofaser-Technik bindet Feinstaub zuverl\u00e4ssig, statt ihn im B\u00fcro nur aufzuwirbeln." },

        { cat: "Winterdienst", ico: "\u2744\ufe0f", title: "Verkehrssicherheit bei Eis & Schnee", text: "Ger\u00e4umte und abgestumpfte Gehwege ab dem fr\u00fchen Morgen sch\u00fctzen Passanten und bewahren Eigent\u00fcmer vor Haftungsrisiken." },
        { cat: "Winterdienst", ico: "\ud83e\udde4", title: "Umweltschonendes Streugut in Berlin", text: "Abstumpfende Mittel wie Splitt oder Sand bieten sicheren Halt auf glatten Wegen und schonen gleichzeitig Stra\u00dfenb\u00e4ume und Hundepfoten." },
        { cat: "Winterdienst", ico: "\u23f0", title: "Rechtzeitig vor dem Berufsverkehr", text: "Ein verl\u00e4sslicher Winterdienst mit Rufbereitschaft r\u00fcckt automatisch aus, sobald es nachts schneit oder \u00fcberfriert." },
        { cat: "Winterdienst", ico: "\ud83d\udeaa", title: "Hauseing\u00e4nge & M\u00fcllwege nicht vergessen", text: "Neben dem \u00f6ffentlichen Gehweg m\u00fcssen auch Hofzufahrten, Stufen und der Weg zu den Tonnen sicher begehbar bleiben." },
        { cat: "Winterdienst", ico: "\ud83d\udcc5", title: "Saison-Planung spart Stress", text: "Wer den Winterdienst schon vor dem ersten Frost fest bucht, muss bei pl\u00f6tzlichem Wintereinbruch nicht spontan nach Hilfe suchen." },

        { cat: "Entr\u00fcmpelung", ico: "\ud83d\udce6", title: "Neuer Raum schafft neue Freiheit", text: "Ein entr\u00fcmpelter Keller, Dachboden oder eine freie Wohnung bringt sofort \u00dcbersicht und wertvolle Quadratmeter zur\u00fcck." },
        { cat: "Entr\u00fcmpelung", ico: "\u267b\ufe0f", title: "Sauber trennen & fachgerecht entsorgen", text: "Holz, Metall, Elektroger\u00e4te und Restm\u00fcll geh\u00f6ren sauber getrennt \u2013 wir k\u00fcmmern uns komplett um Abtransport und Entsorgung." },
        { cat: "Entr\u00fcmpelung", ico: "\ud83e\uddf9", title: "Besenrein fertig zur \u00dcbergabe", text: "Nach der R\u00e4umung wird sauber gefegt, sodass Wohnungen oder Gewerbefl\u00e4chen direkt an Vermieter oder Nachfolger \u00fcbergeben werden k\u00f6nnen." },
        { cat: "Entr\u00fcmpelung", ico: "\ud83e\udd1d", title: "Diskret & respektvoll bei Haushaltsaufl\u00f6sungen", text: "Gerade bei sensiblen Wohnungsaufl\u00f6sungen z\u00e4hlen Zuverl\u00e4ssigkeit, Fingerspitzengef\u00fchl und klare Absprachen ohne versteckte Kosten." },
        { cat: "Entr\u00fcmpelung", ico: "\u26a1", title: "In Stunden erledigt statt in Wochen", text: "Was allein viele Wochenenden kostet, schafft ein eingespieltes Team oft an einem einzigen Tag \u2013 stressfrei und zum Festpreis." }
      ],
      tr: [
        { cat: "Hal\u0131 Y\u0131kama", ico: "\ud83e\uddfc", title: "Ovmak yerine tampon yap\u0131n", text: "Taze kahve veya \u015farap lekelerini asla sert\u00e7e ovmay\u0131n \u2013 lifleri korumak i\u00e7in a\u00e7\u0131k renkli temiz bir bezle d\u0131\u015ftan i\u00e7e do\u011fru hafif\u00e7e tampon yap\u0131n." },
        { cat: "Hal\u0131 Y\u0131kama", ico: "\ud83c\udf3f", title: "Alerjisi olanlar i\u00e7in Bio derin y\u0131kama", text: "Profesyonel derin y\u0131kama, hal\u0131 dibindeki ev tozu, polen ve akarlar\u0131n %95\u2019e kadar\u0131n\u0131 temizler \u2013 \u00e7ocuklu ve evcil hayvanl\u0131 aileler i\u00e7in idealdir." },
        { cat: "Hal\u0131 Y\u0131kama", ico: "\u2728", title: "Hal\u0131n\u0131z\u0131 y\u0131lda bir kez \u00e7evirin", text: "El dokumas\u0131 veya yo\u011fun kullan\u0131lan hal\u0131lar\u0131 12 ayda bir 180\u00b0 d\u00f6nd\u00fcr\u00fcn \u2013 b\u00f6ylece hav ve renkler her b\u00f6lgede e\u015fit kal\u0131r." },
        { cat: "Hal\u0131 Y\u0131kama", ico: "\ud83d\udee1\ufe0f", title: "Leke koruma hal\u0131n\u0131n \u00f6mr\u00fcn\u00fc uzat\u0131r", text: "Y\u0131kama sonras\u0131 uygulanan hassas koruma lifleri g\u00f6r\u00fcnmez bir kalkan gibi sarar; d\u00f6k\u00fclen s\u0131v\u0131lar hemen i\u00e7ine i\u015flemez." },
        { cat: "Hal\u0131 Y\u0131kama", ico: "\ud83d\ude9a", title: "Kalorifer yerine kontroll\u00fc kurutma", text: "Profesyonel y\u0131kanan hal\u0131lar d\u00fcz ve kontroll\u00fc ortamda kurutulur \u2013 b\u00f6ylece dalgalanma yapmaz ve formunu korur." },

        { cat: "Bah\u00e7e Bak\u0131m\u0131", ico: "\ud83c\udf31", title: "\u00c7imleri \u00e7ok k\u0131sa bi\u00e7meyin", text: "Yaz s\u0131caklar\u0131nda 4\u20135 cm bi\u00e7me y\u00fcksekli\u011fi \u00e7im k\u00f6klerini kurumaktan korur, yosun ve yabani otlar\u0131 uzak tutar." },
        { cat: "Bah\u00e7e Bak\u0131m\u0131", ico: "\u2702\ufe0f", title: "Do\u011fru \u00e7it budama tekni\u011fi", text: "Alttan hafif\u00e7e daha geni\u015f yap\u0131lan trapez kesim sayesinde alt dallar da yeterince g\u00fcne\u015f \u0131\u015f\u0131\u011f\u0131 al\u0131r." },
        { cat: "Bah\u00e7e Bak\u0131m\u0131", ico: "\ud83c\udf42", title: "Sonbahar yapraklar\u0131n\u0131 zaman\u0131nda toplay\u0131n", text: "Islak yapraklar \u00e7imin \u00fczerinde uzun s\u00fcre kal\u0131rsa \u00e7\u00fcr\u00fcme ve kel lekeler olu\u015fur. D\u00fczenli t\u0131rm\u0131klama \u00e7imi sa\u011fl\u0131kl\u0131 tutar." },
        { cat: "Bah\u00e7e Bak\u0131m\u0131", ico: "\ud83d\udca7", title: "Sabah sulama su tasarrufu sa\u011flar", text: "Sabah erken saatlerde buharla\u015fma en az d\u00fczeydedir; bitkiler s\u0131cak g\u00fcne g\u00fc\u00e7l\u00fc ba\u015flar." },
        { cat: "Bah\u00e7e Bak\u0131m\u0131", ico: "\ud83c\udfe1", title: "Bak\u0131ml\u0131 d\u0131\u015f alan ilk izlenimdir", text: "D\u00fczenli kesilmi\u015f bir \u00f6n bah\u00e7e ve yabani otsuz y\u00fcr\u00fcy\u00fc\u015f yollar\u0131 her binan\u0131n ve evin kartvizitidir." },

        { cat: "Bina Temizli\u011fi", ico: "\ud83c\udfe2", title: "Merdiven bo\u015flu\u011funda ilk izlenim", text: "Temiz giri\u015f kap\u0131lar\u0131, parlak korkuluklar ve tozsuz posta kutular\u0131 bina sakinlerinin ve misafirlerin konforunu hemen art\u0131r\u0131r." },
        { cat: "Bina Temizli\u011fi", ico: "\ud83e\ude9f", title: "G\u00fcne\u015f alt\u0131nda de\u011fil, izsiz cam temizli\u011fi", text: "Camlar en iyi yumu\u015fak \u0131\u015f\u0131kta temizlenir \u2013 dik \u00f6\u011fle g\u00fcne\u015finde su \u00e7abuk kuruyarak iz b\u0131rak\u0131r." },
        { cat: "Bina Temizli\u011fi", ico: "\ud83e\uddf1", title: "Do\u011fal ta\u015f n\u00f6tr bak\u0131m ister", text: "Mermer, granit ve mozaik zeminler asitli \u00fcr\u00fcnlere dayanmaz \u2013 pH n\u00f6tr profesyonel temizleyiciler do\u011fal parlakl\u0131\u011f\u0131 korur." },
        { cat: "Bina Temizli\u011fi", ico: "\ud83d\udd11", title: "D\u00fczenli bak\u0131m de\u011feri korur", text: "Belirli aral\u0131klarla yap\u0131lan bina bak\u0131m\u0131, kum ve tuzun zeminleri a\u015f\u0131nd\u0131r\u0131p masrafl\u0131 tadilatlara yol a\u00e7mas\u0131n\u0131 \u00f6nler." },
        { cat: "Bina Temizli\u011fi", ico: "\u2728", title: "Her detayda ger\u00e7ek temizlik", text: "Elektrik anahtarlar\u0131, korkuluklar ve s\u00fcp\u00fcrgelikler g\u00fcnl\u00fck temizlikte s\u0131k unutulur \u2013 profesyonel kalite tam bu ayr\u0131nt\u0131larda belli olur." },

        { cat: "Ofis Temizli\u011fi", ico: "\ud83d\udcbc", title: "Temiz ofis odaklanmay\u0131 art\u0131r\u0131r", text: "D\u00fczenli ve tozsuz bir \u00e7al\u0131\u015fma alan\u0131 dikkat da\u011f\u0131n\u0131kl\u0131\u011f\u0131n\u0131 azalt\u0131r, m\u00fc\u015fteri ve ekip \u00fczerinde g\u00fc\u00e7l\u00fc izlenim b\u0131rak\u0131r." },
        { cat: "Ofis Temizli\u011fi", ico: "\ud83d\udda5\ufe0f", title: "Kap\u0131 kollar\u0131 ve klavyelerde hijyen", text: "Kap\u0131 kollar\u0131, mutfak ve toplant\u0131 masalar\u0131 en \u00e7ok temas edilen noktalard\u0131r \u2013 d\u00fczenli hijyen hastal\u0131k izinlerini azalt\u0131r." },
        { cat: "Ofis Temizli\u011fi", ico: "\ud83c\udf19", title: "Mesai d\u0131\u015f\u0131nda sessiz hizmet", text: "Sabah erken veya mesai sonras\u0131 yap\u0131lan temizlik sayesinde ekibiniz her g\u00fcne tertemiz ve ferah odalarda ba\u015flar." },
        { cat: "Ofis Temizli\u011fi", ico: "\ud83e\ude7a", title: "Muayenehane ve kre\u015flerde \u00f6zen", text: "Renk kodlu bezler ve net hijyen planlar\u0131 sayesinde tuvalet, mutfak ve kar\u015f\u0131lama alanlar\u0131 kesinlikle ayr\u0131 temizlenir." },
        { cat: "Ofis Temizli\u011fi", ico: "\ud83c\udf2c\ufe0f", title: "Tozu hapseden temiz hava", text: "Profesyonel mikrofiber bezler ince tozu havaya kald\u0131rmak yerine g\u00fcvenle hapsederek i\u00e7 ortam havas\u0131n\u0131 iyile\u015ftirir." },

        { cat: "K\u0131\u015f Hizmeti", ico: "\u2744\ufe0f", title: "Kar ve buzda yaya g\u00fcvenli\u011fi", text: "Sabah erken saatte k\u00fcrenen ve kaymaya kar\u015f\u0131 g\u00fcvenli hale getirilen kald\u0131r\u0131mlar yayalar\u0131 korur, m\u00fclk sahiplerini riskten kurtar\u0131r." },
        { cat: "K\u0131\u015f Hizmeti", ico: "\ud83e\udde4", title: "Berlin\u2019de \u00e7evre dostu serpme malzemesi", text: "Kum ve ince \u00e7ak\u0131l gibi \u00e7evre dostu malzemeler buzlu yollarda g\u00fcvenli tutu\u015f sa\u011flarken a\u011fa\u00e7lar\u0131 ve hayvan patilerini korur." },
        { cat: "K\u0131\u015f Hizmeti", ico: "\u23f0", title: "\u0130\u015fe gidi\u015f saatinden \u00f6nce haz\u0131r", text: "N\u00f6bet sistemli g\u00fcvenilir k\u0131\u015f hizmeti, gece kar ya\u011fd\u0131\u011f\u0131nda veya don oldu\u011funda otomatik olarak devreye girer." },
        { cat: "K\u0131\u015f Hizmeti", ico: "\ud83d\udeaa", title: "Bina giri\u015fleri ve \u00e7\u00f6p yollar\u0131n\u0131 unutmay\u0131n", text: "Ana kald\u0131r\u0131m\u0131n yan\u0131 s\u0131ra avlu giri\u015fleri, basamaklar ve \u00e7\u00f6p konteyneri yollar\u0131 da g\u00fcvenle y\u00fcr\u00fcnebilir kalmal\u0131d\u0131r." },
        { cat: "K\u0131\u015f Hizmeti", ico: "\ud83d\udcc5", title: "Sezonluk planlama stres \u00f6nler", text: "K\u0131\u015f hizmetini ilk don ba\u015flamadan planlayanlar, ani kar ya\u011f\u0131\u015flar\u0131nda son dakika ekip aramak zorunda kalmaz." },

        { cat: "Ev & E\u015fya Bo\u015faltma", ico: "\ud83d\udce6", title: "Yeni alan, yeni ferahl\u0131k", text: "Bo\u015falt\u0131lan bir bodrum, \u00e7at\u0131 kat\u0131 veya daire an\u0131nda d\u00fczen ve de\u011ferli ya\u015fam alan\u0131 kazand\u0131r\u0131r." },
        { cat: "Ev & E\u015fya Bo\u015faltma", ico: "\u267b\ufe0f", title: "Do\u011fru ayr\u0131\u015ft\u0131rma ve yasal bertaraf", text: "Ah\u015fap, metal, elektronik ve evsel at\u0131klar \u00f6zenle ayr\u0131\u015ft\u0131r\u0131l\u0131r \u2013 ta\u015f\u0131ma ve bertaraf\u0131n tamam\u0131n\u0131 biz \u00fcstleniyoruz." },
        { cat: "Ev & E\u015fya Bo\u015faltma", ico: "\ud83e\uddf9", title: "Teslime haz\u0131r tertemiz teslimat", text: "Bo\u015faltma sonras\u0131 t\u00fcm alan s\u00fcp\u00fcr\u00fcl\u00fcp temizlenir; daire veya i\u015f yeri ev sahibine do\u011frudan teslim edilebilir." },
        { cat: "Ev & E\u015fya Bo\u015faltma", ico: "\ud83e\udd1d", title: "Hassas s\u00fcre\u00e7lerde gizlilik ve sayg\u0131", text: "\u00d6zellikle hassas ev bo\u015faltma i\u015flemlerinde g\u00fcvenilirlik, anlay\u0131\u015f ve gizli masraf olmadan net fiyatland\u0131rma \u00f6nemlidir." },
        { cat: "Ev & E\u015fya Bo\u015faltma", ico: "\u26a1", title: "Haftalar yerine birka\u00e7 saatte", text: "Tek ba\u015f\u0131na haftalar s\u00fcrecek i\u015fi deneyimli bir ekip \u00e7o\u011funlukla tek g\u00fcnde, stressiz ve sabit fiyatla tamamlar." }
      ],
      en: [
        { cat: "Carpet Cleaning", ico: "\ud83e\uddfc", title: "Blot instead of rubbing", text: "Never rub fresh coffee or red wine stains vigorously \u2013 gently blot from the outside in with a clean light cloth to protect the fibers." },
        { cat: "Carpet Cleaning", ico: "\ud83c\udf3f", title: "Organic deep wash for allergy relief", text: "A thorough deep wash removes up to 95% of embedded dust, pollen, and dust mites \u2013 ideal for families with children and pets." },
        { cat: "Carpet Cleaning", ico: "\u2728", title: "Rotate your rug once a year", text: "Turn hand-knotted or high-traffic rugs 180\u00b0 every 12 months so the pile and colors wear evenly over time." },
        { cat: "Carpet Cleaning", ico: "\ud83d\udee1\ufe0f", title: "Stain protection extends carpet life", text: "After washing, a gentle protective finish shields fibers like an invisible layer so spills bead up instead of soaking in." },
        { cat: "Carpet Cleaning", ico: "\ud83d\ude9a", title: "Gentle flat drying instead of radiator heat", text: "A professionally washed carpet dries flat in a controlled climate, staying wave-free and keeping its original shape." },

        { cat: "Garden Care", ico: "\ud83c\udf31", title: "Never mow your lawn too short", text: "In midsummer, a cutting height of 4 to 5 cm shields grass roots from drying out and helps keep moss and weeds away." },
        { cat: "Garden Care", ico: "\u2702\ufe0f", title: "The right hedge trim", text: "A slight trapezoid cut \u2013 marginally wider at the bottom than at the top \u2013 lets lower branches receive enough sunlight." },
        { cat: "Garden Care", ico: "\ud83c\udf42", title: "Clear autumn leaves on time", text: "Wet leaves left too long on grass create bare, rotting patches. Regular raking keeps the turf healthy and dense." },
        { cat: "Garden Care", ico: "\ud83d\udca7", title: "Morning watering saves water", text: "Early in the morning very little water evaporates, giving plants strength for the warm day ahead." },
        { cat: "Garden Care", ico: "\ud83c\udfe1", title: "Well-kept grounds make a difference", text: "A neatly trimmed front garden and weed-free walkways are the first calling card of every home and residential building." },

        { cat: "Building Cleaning", ico: "\ud83c\udfe2", title: "First impressions start in the stairwell", text: "Clean entry doors, gleaming handrails, and dust-free mailboxes immediately boost comfort for residents and visitors." },
        { cat: "Building Cleaning", ico: "\ud83e\ude9f", title: "Streak-free windows out of harsh sun", text: "Glass cleans best in mild light \u2013 direct midday sun dries water too quickly and leaves streaks behind." },
        { cat: "Building Cleaning", ico: "\ud83e\uddf1", title: "Natural stone needs pH-neutral care", text: "Marble, granite, and terrazzo stairwells cannot handle harsh acids \u2013 pH-neutral professional cleaners preserve their natural sheen." },
        { cat: "Building Cleaning", ico: "\ud83d\udd11", title: "Regular intervals preserve property value", text: "Scheduled building care stops grit and winter salt from grinding into floors and causing costly renovations." },
        { cat: "Building Cleaning", ico: "\u2728", title: "Cleanliness in every detail", text: "Light switches, railings, and baseboards are often overlooked \u2013 that is exactly where true professional quality shows." },

        { cat: "Office Cleaning", ico: "\ud83d\udcbc", title: "Clean workspaces boost focus", text: "A tidy, dust-free office minimizes distractions and leaves a strong professional impression on both clients and staff." },
        { cat: "Office Cleaning", ico: "\ud83d\udda5\ufe0f", title: "Hygiene for handles & keyboards", text: "Door handles, break rooms, and conference tables are the most touched spots in any office \u2013 regular sanitization cuts sick days." },
        { cat: "Office Cleaning", ico: "\ud83c\udf19", title: "Discreet cleaning outside business hours", text: "When cleaning takes place early in the morning or after hours, your team starts every day in fresh, spotless rooms." },
        { cat: "Office Cleaning", ico: "\ud83e\ude7a", title: "Extra care for clinics & daycares", text: "Color-coded cloths and strict hygiene schedules keep restrooms, kitchens, and reception areas completely separate." },
        { cat: "Office Cleaning", ico: "\ud83c\udf2c\ufe0f", title: "Cleaner air by trapping fine dust", text: "Professional microfiber systems trap fine dust reliably instead of just stirring it back into the office air." },

        { cat: "Winter Service", ico: "\u2744\ufe0f", title: "Safe walkways in snow and ice", text: "Cleared and gritted paths from early morning protect pedestrians and shield property owners from liability risks." },
        { cat: "Winter Service", ico: "\ud83e\udde4", title: "Eco-friendly gritting in Berlin", text: "Salt-free grit and sand provide reliable traction on icy walkways while protecting street trees and dog paws." },
        { cat: "Winter Service", ico: "\u23f0", title: "Cleared before rush hour", text: "A dependable on-call winter team deploys automatically whenever snow or black ice arrives overnight." },
        { cat: "Winter Service", ico: "\ud83d\udeaa", title: "Do not forget entrances & bin paths", text: "Alongside public sidewalks, courtyard entries, steps, and paths to waste bins must also remain safely walkable." },
        { cat: "Winter Service", ico: "\ud83d\udcc5", title: "Seasonal planning avoids stress", text: "Booking winter service before the first frost means you never have to scramble for help during sudden snowfall." },

        { cat: "Clearance Service", ico: "\ud83d\udce6", title: "New space brings new freedom", text: "A cleared basement, attic, or apartment immediately restores order and gives you back valuable square meters." },
        { cat: "Clearance Service", ico: "\u267b\ufe0f", title: "Sorted cleanly & disposed properly", text: "Wood, metal, electronics, and household waste are separated properly \u2013 we handle removal and disposal from start to finish." },
        { cat: "Clearance Service", ico: "\ud83e\uddf9", title: "Broom-clean and ready for handover", text: "After clearance, every area is swept clean so apartments or commercial units can be handed over right away." },
        { cat: "Clearance Service", ico: "\ud83e\udd1d", title: "Discreet & respectful estate clearances", text: "Especially for sensitive household clearances, reliability, care, and clear fixed pricing without hidden costs matter most." },
        { cat: "Clearance Service", ico: "\u26a1", title: "Done in hours instead of weeks", text: "What takes many weekends alone is often completed by an experienced team in a single day \u2013 stress-free at a fixed price." }
      ]
    };

    const getLogoTipLang = () => {
      const l = (window.__cgCurrentLang || document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0, 2);
      return LOGO_TIPS_I18N[l] ? l : "de";
    };

    let tipQueue = [];
    let currentTipIdx = 0;

    const nextShuffledTipIdx = () => {
      const len = LOGO_TIPS_I18N.de.length;
      if (!tipQueue.length) {
        tipQueue = Array.from({ length: len }, (_, i) => i);
        for (let i = tipQueue.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [tipQueue[i], tipQueue[j]] = [tipQueue[j], tipQueue[i]];
        }
      }
      currentTipIdx = tipQueue.pop();
      return currentTipIdx;
    };

    const renderLogoTipByIdx = (idx, langOverride) => {
      const lang = (langOverride && LOGO_TIPS_I18N[langOverride]) ? langOverride : getLogoTipLang();
      const list = LOGO_TIPS_I18N[lang] || LOGO_TIPS_I18N.de;
      const ui = LOGO_TIP_UI[lang] || LOGO_TIP_UI.de;
      const safeIdx = ((idx % list.length) + list.length) % list.length;
      const t = list[safeIdx];
      if ($("#cgTipCategory")) $("#cgTipCategory").textContent = t.cat;
      if ($("#cgTipIcon")) $("#cgTipIcon").textContent = t.ico;
      if ($("#cgTipTitle")) $("#cgTipTitle").textContent = t.title;
      if ($("#cgTipText")) $("#cgTipText").textContent = t.text;
      const mini = $("#cgLogoTipModal .tip-brand-mini");
      if (mini) mini.innerHTML = ui.mini;
      if ($("#cgNextTipBtn")) $("#cgNextTipBtn").textContent = ui.next;
      const waBtn = $("#cgLogoTipModal .tip-actions .btn-wa");
      if (waBtn) waBtn.textContent = ui.wa;
      if ($("#cgLogoTipBtn")) $("#cgLogoTipBtn").title = ui.btnTitle;
    };

    const showLogoTip = (animate = false) => {
      const wrap = $("#cgTipContentWrap");
      const applyTip = () => {
        const idx = nextShuffledTipIdx();
        renderLogoTipByIdx(idx);
      };
      if (animate && wrap) {
        wrap.classList.add("is-switching");
        setTimeout(() => {
          applyTip();
          wrap.classList.remove("is-switching");
        }, 180);
      } else {
        applyTip();
      }
    };

    window.__cgSyncLogoTipLang = (lang) => {
      renderLogoTipByIdx(currentTipIdx, lang);
    };

    $("#cgLogoTipBtn")?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      showLogoTip(false);
      openModal("cgLogoTipModal");
    });
    $("#cgNextTipBtn")?.addEventListener("click", () => showLogoTip(true));

    // ================= LIVE-TICKER PROFI-STUDIO IM SUPERVISOR =================
    const TS_BADGES = [
      { label: "🔥 AKTION",           color: "red" },
      { label: "💥 -10% RABATT",      color: "red" },
      { label: "💥 -15% RABATT",      color: "red" },
      { label: "🎁 -20% DEAL",        color: "red" },
      { label: "⚡ 24h EXPRESS",      color: "gold" },
      { label: "🚚 GRATIS ABHOLUNG",  color: "green" },
      { label: "🌿 100% BIO",         color: "green" },
      { label: "⭐ TOP BEWERTET",     color: "gold" },
      { label: "🏆 TESTSIEGER-QUAL.", color: "gold" },
      { label: "❄️ WINTERDIENST",     color: "blue" },
      { label: "🌸 FRÜHLINGS-FIT",    color: "green" },
      { label: "☀️ SOMMER-AKTION",    color: "gold" },
      { label: "🍂 HERBST-PFLEGE",    color: "gold" },
      { label: "🆕 NEU IN BERLIN",    color: "purple" },
      { label: "📞 SOFORT-TERMIN",    color: "green" },
      { label: "✅ FESTPREIS",        color: "green" },
      { label: "💎 PREMIUM",          color: "purple" },
      { label: "📦 BESENREIN",        color: "gold" },
      { label: "💼 GEWERBE-TARIF",    color: "blue" },
      { label: "👨‍👩‍👧‍👦 FAMILIEN-BONUS", color: "teal" },
      { label: "🛡️ ALLERGIKER-BIO",  color: "teal" },
      { label: "🎉 NEUKUNDEN-BONUS",  color: "red" },
      { label: "🕒 SAMSTAGS-SERVICE", color: "blue" },
      { label: "📍 Berlin",  color: "purple" }
    ];

    const TS_SYMBOL_CATS = {
      market:  ["🔥","⭐","🌟","✨","💎","⚡","🚀","🎯","💥","🎉","🎊","🏆","🥇","👑","✅","☑️","💯","❤️","💚","💙","💜","🧡","💛","🔴","🟢","🔵","🟡","🟣","🆕","🆗","🔝","🔥"],
      service: ["🧼","🧺","🧽","🧴","🪣","🧹","🫧","💧","💦","✨","🛡️","🪟","🛋️","🛏️","🏠","🏡","🏢","🏬","💼","🖥️","🩺","🏫","🔑","🚪"],
      season:  ["🌿","🌱","🌳","🌲","🍀","🌻","🌷","🌸","🍂","🍁","✂️","🪴","❄️","⛄","🌨️","🧊","🧤","☀️","🌈","☂️","📦","🚛","🚚","♻️"],
      offer:   ["💶","💰","🏷️","🎁","🎈","📉","💎","🧾","🕒","⏰","📅","📆","📍","📞","☎️","💬","📲","✉️","🌐","👉","➡️","🔔","📢","📣","🤝","👍","👌","✔️"],
      signs:   ["★","☆","✦","✧","◆","◇","●","•","│","┃","—","–","✓","✔","➤","➜","➔","⇒","▶","»","«","§","€","%","±","×","∞","♥"],
      numbers: ["0 €","10 €","12 €","15 €","20 €","25 €","30 €","60 €","-10%","-15%","-20%","24h","48h","1–3 Tage","100%","①","②","③","④","⑤","⑥","24/7","Nr. 1","AB 10 €/m²"]
    };

    const TS_TEMPLATES = [
      { name: "+ Teppich ab 10 €/m²",  badge: "🔥 AKTION",          color: "red",    text: "Standard-Teppichreinigung ab 10 €/m² · Hochflor 12 € · Wolle 20 € · Perser 25 €!" },
      { name: "+ Gratis Abholung",     badge: "🚚 GRATIS ABHOLUNG", color: "green",  text: "Abholung & hygienisch verpackte Lieferung ab 60 € in vielen Berliner Bezirken!" },
      { name: "+ 24h Blitz-Service",   badge: "⚡ 24h EXPRESS",     color: "gold",   text: "Ihr Teppich auf Wunsch schon am nächsten Werktag strahlend sauber zurück!" },
      { name: "+ Bio Allergiker",      badge: "🛡️ ALLERGIKER-BIO",  color: "teal",   text: "100 % Bio-Tiefenwäsche – entfernt tiefsitzenden Staub, Flecken & Milben!" },
      { name: "+ Winterdienst",        badge: "❄️ WINTERDIENST",    color: "blue",   text: "Winterdienst Berlin: Räumen & Streuen für Privat & Gewerbe!" },
      { name: "+ Büro & Praxen",       badge: "💼 GEWERBE-TARIF",   color: "purple", text: "Diskrete Büro-, Praxis- & Kitareinigung zu festen Zeiten & klaren Konditionen!" },
      { name: "+ Entrümpelung",        badge: "📦 BESENREIN",       color: "gold",   text: "Schnelle Entrümpelung & Haushaltsauflösung inkl. Entsorgung · Besenrein!" },
      { name: "+ Gartenpflege",        badge: "🌿 GARTENPFLEGE",    color: "green",  text: "Rasen, Hecken & Grünanlagenpflege in Berlin · Jetzt Termin sichern!" },
      { name: "+ Neukunden-Bonus",     badge: "🎉 NEUKUNDEN-BONUS", color: "red",    text: "Jetzt per WhatsApp anfragen (0176 87450322) & schnelles Festpreis-Angebot erhalten!" },
      { name: "+ Standort Hinweis",    badge: "📍 Berlin", color: "purple", text: "Clean&Go · Potsdamer Straße 37, 14943 Luckenwalde · Im Einsatz in ganz Berlin!" }
    ];

    let tsDraft = [];
    let tsActiveInput = null;
    let tsActiveRowIdx = 0;
    let tsActiveEmojiCat = "market";

    const updateTsPreview = () => {
      const tr = $("#tsPreviewTrack");
      if (!tr) return;
      tr.innerHTML = buildTickerMarkup(tsDraft.length ? tsDraft : [{ badge: "★ INFO", color: "red", text: "Neue Meldung eingeben..." }]);
      tr.style.fontFamily = $("#tsFont")?.value || "";
      tr.style.fontSize = (Number($("#tsSize")?.value) || 13) + "px";
      tr.style.animationDuration = (Number($("#tsSpeed")?.value) || 34) + "s";
    };

    const renderTsSymbols = () => {
      const list = TS_SYMBOL_CATS[tsActiveEmojiCat] || TS_SYMBOL_CATS.market;
      $("#tsSymbolChips").innerHTML = list.map((sym) => `<button type="button" class="ts-sym-tile" data-ins-sym="${sym}" title="Einfügen: ${sym}">${sym}</button>`).join("");
      $$("[data-ins-sym]").forEach((b) => b.addEventListener("click", () => {
        const sym = b.dataset.insSym;
        const activeRow = $(`#tsRowsList .ts-row[data-tsidx="${tsActiveRowIdx}"]`);
        const inp = (tsActiveInput && document.body.contains(tsActiveInput)) ? tsActiveInput : (activeRow ? $(".ts-txt", activeRow) : $("#tsRowsList .ts-txt"));
        if (!inp) return;
        const start = inp.selectionStart ?? inp.value.length;
        const end = inp.selectionEnd ?? inp.value.length;
        inp.value = inp.value.slice(0, start) + sym + " " + inp.value.slice(end);
        inp.focus();
        inp.dispatchEvent(new Event("input"));
        b.classList.add("is-picked");
        setTimeout(() => b.classList.remove("is-picked"), 420);
      }));
    };

    const syncTsSelectionUI = () => {
      const idx = Math.max(0, Math.min(Math.max(0, tsDraft.length - 1), tsActiveRowIdx));
      const cur = tsDraft[idx];
      const pill = $("#tsTargetPill");
      if (pill) {
        pill.textContent = cur ? `🎯 Meldung #${idx + 1} · ${(cur.badge || "Etikett").slice(0, 16)}` : "🎯 Neue Meldung";
      }
      $$("[data-pick-badge]").forEach((btn) => {
        const b = TS_BADGES[Number(btn.dataset.pickBadge)];
        const isMatch = !!(cur && b && (cur.badge || "").trim() === b.label.trim());
        btn.classList.toggle("is-selected", isMatch);
      });
    };

    const renderTsRows = () => {
      const wrap = $("#tsRowsList");
      if (!wrap) return;
      wrap.innerHTML = tsDraft.map((item, idx) => `
        <div class="ts-row ${idx === tsActiveRowIdx ? "is-focused" : ""}" data-tsidx="${idx}">
          <div class="ts-row-head">
            <div class="ts-row-id">
              <span class="ts-row-num">#${idx + 1}</span>
              <span class="ts-row-active-lbl">${idx === tsActiveRowIdx ? "✓ Aktiv ausgewählt" : "Antippen zum Auswählen"}</span>
            </div>
            <div class="ts-row-actions">
              <button type="button" class="ts-move-btn" data-tsmove="-1" title="Nach oben"><svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg></button>
              <button type="button" class="ts-move-btn" data-tsmove="1" title="Nach unten"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></button>
              <button type="button" class="sup-del ts-del-btn" data-tsdel title="Löschen">✕</button>
            </div>
          </div>
          <div class="ts-row-fields">
            <input type="text" class="ts-badge" value="${(item.badge || "").replace(/"/g, "&quot;")}" placeholder="Etikett (z. B. 🔥 AKTION)">
            <select class="ts-col" title="Etikett-Farbe">
              <option value="red" ${item.color === "red" ? "selected" : ""}>🔴 Rot</option>
              <option value="gold" ${item.color === "gold" ? "selected" : ""}>🟡 Gold</option>
              <option value="green" ${item.color === "green" ? "selected" : ""}>🟢 Grün</option>
              <option value="blue" ${item.color === "blue" ? "selected" : ""}>🔵 Blau</option>
              <option value="purple" ${item.color === "purple" ? "selected" : ""}>🟣 Violett</option>
              <option value="teal" ${item.color === "teal" ? "selected" : ""}>🩵 Türkis</option>
            </select>
            <input type="text" class="ts-txt" value="${(item.text || "").replace(/"/g, "&quot;")}" placeholder="Ticker-Text eingeben...">
          </div>
        </div>
      `).join("");

      $$(".ts-row", wrap).forEach((row) => {
        const idx = Number(row.dataset.tsidx);
        const bInp = $(".ts-badge", row);
        const cSel = $(".ts-col", row);
        const tInp = $(".ts-txt", row);

        const setFocused = () => {
          tsActiveRowIdx = idx;
          $$(".ts-row", wrap).forEach((r) => {
            const on = r === row;
            r.classList.toggle("is-focused", on);
            const lbl = $(".ts-row-active-lbl", r);
            if (lbl) lbl.textContent = on ? "✓ Aktiv ausgewählt" : "Antippen zum Auswählen";
          });
          syncTsSelectionUI();
        };

        row.addEventListener("click", (e) => {
          if (e.target.closest("button")) return;
          setFocused();
        });
        [bInp, tInp].forEach((el) => el.addEventListener("focus", () => {
          tsActiveInput = el;
          setFocused();
        }));
        bInp.addEventListener("input", () => { tsDraft[idx].badge = bInp.value; updateTsPreview(); syncTsSelectionUI(); });
        cSel.addEventListener("change", () => { tsDraft[idx].color = cSel.value; updateTsPreview(); });
        tInp.addEventListener("input", () => { tsDraft[idx].text = tInp.value; updateTsPreview(); });

        $$("[data-tsmove]", row).forEach((btn) => btn.addEventListener("click", () => {
          const dir = Number(btn.dataset.tsmove);
          const to = idx + dir;
          if (to < 0 || to >= tsDraft.length) return;
          const [moved] = tsDraft.splice(idx, 1);
          tsDraft.splice(to, 0, moved);
          tsActiveRowIdx = to;
          renderTsRows();
        }));
        $("[data-tsdel]", row).addEventListener("click", () => {
          tsDraft.splice(idx, 1);
          tsActiveRowIdx = Math.max(0, Math.min(tsActiveRowIdx, tsDraft.length - 1));
          renderTsRows();
        });
      });

      if (window.__cgEnhanceSelects) window.__cgEnhanceSelects(wrap);
      updateTsPreview();
      syncTsSelectionUI();
    };

    const renderTickerStudioUI = () => {
      tsDraft = clone(getTickerEntries());
      const st = state.brand.tickerStyle || {};
      if ($("#tsFont")) $("#tsFont").value = st.font || "";
      if ($("#tsSize")) $("#tsSize").value = Number(st.size) || 13;
      if ($("#tsSpeed")) $("#tsSpeed").value = Number(st.speed) || 34;

      $("#tsBadgeChips").innerHTML = TS_BADGES.map((b, i) =>
        `<button type="button" class="ts-chip ts-badge-chip is-col-${b.color}" data-pick-badge="${i}"><span class="ts-bdot"></span><span>${b.label}</span></button>`
      ).join("");
      $$("[data-pick-badge]").forEach((btn) => btn.addEventListener("click", () => {
        const b = TS_BADGES[Number(btn.dataset.pickBadge)];
        if (!tsDraft.length) tsDraft.push({ badge: b.label, color: b.color, text: "Neues Angebot in Berlin!" });
        else {
          const idx = Math.max(0, Math.min(tsDraft.length - 1, tsActiveRowIdx));
          tsDraft[idx].badge = b.label;
          tsDraft[idx].color = b.color;
        }
        renderTsRows();
        showToast(`Etikett „${b.label}“ für Meldung #${tsActiveRowIdx + 1} gesetzt`);
      }));

      $("#tsTemplateCards").innerHTML = TS_TEMPLATES.map((tp, i) =>
        `<button type="button" class="ts-tpl-card" data-pick-tpl="${i}">
          <span class="ts-tpl-badge is-col-${tp.color}">${tp.badge}</span>
          <span class="ts-tpl-txt">${tp.text}</span>
          <span class="ts-tpl-add">+ Übernehmen</span>
        </button>`
      ).join("");
      $$("[data-pick-tpl]").forEach((btn) => btn.addEventListener("click", () => {
        const tp = TS_TEMPLATES[Number(btn.dataset.pickTpl)];
        tsDraft.push({ badge: tp.badge, color: tp.color, text: tp.text });
        tsActiveRowIdx = tsDraft.length - 1;
        renderTsRows();
        showToast(`Vorlage „${tp.name}“ hinzugefügt`);
      }));

      $$("[data-tspal]").forEach((tab) => {
        if (tab.dataset.boundPal) return;
        tab.dataset.boundPal = "1";
        tab.addEventListener("click", () => {
          const p = tab.dataset.tspal;
          $$("[data-tspal]").forEach((t) => t.classList.toggle("is-active", t === tab));
          $$("[data-tspalpane]").forEach((pane) => pane.classList.toggle("is-active", pane.dataset.tspalpane === p));
        });
      });

      renderTsSymbols();
      renderTsRows();
    };

    $$("[data-ecat]").forEach((btn) => btn.addEventListener("click", () => {
      tsActiveEmojiCat = btn.dataset.ecat;
      $$("[data-ecat]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderTsSymbols();
    }));
    ["tsFont", "tsSize", "tsSpeed"].forEach((id) => document.getElementById(id)?.addEventListener("input", updateTsPreview));
    $("#tsAddRowBtn")?.addEventListener("click", () => {
      tsDraft.push({ badge: "✨ HINWEIS", color: "gold", text: "Neue Meldung hier eingeben..." });
      tsActiveRowIdx = tsDraft.length - 1;
      renderTsRows();
    });
    $("#tsSaveTickerBtn")?.addEventListener("click", () => {
      state.brand.tickerEntries = tsDraft.filter((x) => (x.text || "").trim() || (x.badge || "").trim());
      state.brand.tickerStyle = {
        font: $("#tsFont").value,
        size: Math.max(11, Math.min(20, Number($("#tsSize").value || 13))),
        speed: Math.max(12, Math.min(70, Number($("#tsSpeed").value || 34)))
      };
      if (window.CG_I18N_V190 && window.CG_I18N_V190.prepareTickerEntries) {
        window.CG_I18N_V190.prepareTickerEntries(state.brand.tickerEntries, () => { renderTicker(); });
      }
      saveState();
      renderTicker();
      showToast("Live-Ticker gespeichert & automatisch f\u00FCr DE/TR/EN \u00FCbersetzt!");
    });

    // ================= INTERAKTIVER HERO VIDEO-PLAYER (PLAY/PAUSE, VOR/ZURUECK, MUTE, VOL-/+, SPEED, SD..8K, 5 RAHMEN!) =================
    const hvVideo = $("#hvVideo");
    const hvStage = $("#hvStage");
    const hvScreenWrap = $("#hvScreenWrap");
    const hvSeek = $("#hvSeek");
    const hvPlayBtn = $("#hvPlayBtn");
    const hvCenterPlay = $("#hvCenterPlay");
    const hvMuteBtn = $("#hvMuteBtn");
    const hvVolReadout = $("#hvVolReadout");
    const hvSpeedSel = $("#hvSpeedSel");
    const hvQualSel = $("#hvQualSel");
    const hvOsd = $("#hvOsd");
    const HV_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

    let hvOsdTimer = null;
    const flashHvOsd = (txt) => {
      if (!hvOsd) return;
      hvOsd.textContent = txt;
      hvOsd.classList.add("is-show");
      clearTimeout(hvOsdTimer);
      hvOsdTimer = setTimeout(() => hvOsd.classList.remove("is-show"), 1150);
    };

    const fmtVideoTime = (sec) => {
      if (!Number.isFinite(sec) || sec < 0) return "0:00";
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${String(s).padStart(2, "0")}`;
    };

    const applyHvFrame = (frameName) => {
      const valid = ["film","gold","cinema","phone","polaroid","obsidian","marble","emerald","sapphire","rosegold","copper","champagne","midnight","carbon","neonruby","neoncyan","neongold","velvet","walnut","oak","chrome","titanium","frostglass","ivoryluxe","berlinnight","sunsetglow","royalnavy","pearlwhite","vintage8mm","minimalclean"];
      const f = valid.includes(frameName) ? frameName : "film";
      document.querySelectorAll("#hvStage, .hv-stage").forEach((st) => {
        Array.from(st.classList).forEach((cl) => { if (cl.startsWith("hv-style-")) st.classList.remove(cl); });
        st.classList.add("hv-style-" + f);
      });
      $$("[data-hvframe]").forEach((b) => b.classList.toggle("is-active", b.dataset.hvframe === f));
    };
    window.__cgApplyHvFrame = applyHvFrame;

    const applyHvQuality = (q) => {
      const map = { "SD": "q-sd", "HD": "q-hd", "Full HD": "q-fullhd", "4K": "q-4k", "8K": "q-8k" };
      const cls = map[q] || "q-fullhd";
      Object.values(map).forEach((c) => hvScreenWrap?.classList.remove(c));
      hvScreenWrap?.classList.add(cls);
      if ($("#hvQualBadge")) $("#hvQualBadge").textContent = q;
      if (hvQualSel) hvQualSel.value = q;
    };

    const applyHvSpeed = (spd) => {
      const val = Number(spd) || 1;
      if (hvVideo) hvVideo.playbackRate = val;
      if (hvSpeedSel) hvSpeedSel.value = String(val);
      if ($("#hvSpeedBadge")) $("#hvSpeedBadge").textContent = val.toFixed(val % 1 === 0 ? 1 : 2).replace(/0$/, "") + "×";
    };

    const syncHvVolumeUI = () => {
      if (!hvVideo) return;
      const muted = hvVideo.muted || hvVideo.volume <= 0.001;
      if (hvMuteBtn) hvMuteBtn.textContent = muted ? "🔇" : "🔊";
      if (hvVolReadout) hvVolReadout.textContent = muted ? "0%" : Math.round(hvVideo.volume * 100) + "%";
    };

    const syncHvPlayUI = () => {
      if (!hvVideo) return;
      const paused = hvVideo.paused;
      if (hvPlayBtn) hvPlayBtn.textContent = paused ? "▶" : "⏸";
      hvCenterPlay?.classList.toggle("is-hidden", !paused || !hvVideo.getAttribute("src"));
      if ($("#hvPosterBadge")) {
        const hasPoster = Boolean(hvVideo.getAttribute("poster"));
        $("#hvPosterBadge").classList.toggle("is-show", paused && hasPoster && (hvVideo.currentTime || 0) < 0.15);
      }
    };

    const getAvailableHeroVideos = () => {
      const list = [];
      const hv = state.brand.heroVideo || {};
      if (hv.src) list.push({ title: hv.title || "Hero-Video", src: hv.src });
      (state.media || []).filter((m) => m.type === "video" && m.src).forEach((m) => {
        if (!list.some((x) => x.src === m.src)) list.push({ title: m.title, src: m.src });
      });
      return list;
    };

    // ================= v99.0 ULTRA: KI-SMART-POSTER (AUTOMATISCHE BEST-SZENEN-ERKENNUNG) =================
    let activeHeroVideoSrc = "";
    let activeHeroVideoUrl = "";
    let smartPosterJobId = 0;

    const updateSupPosterPreviewUI = (dataUrl, infoTxt) => {
      const th = $("#supPosterThumb");
      const st = $("#supPosterStatus");
      if (th) {
        if (dataUrl) { th.src = dataUrl; th.style.display = "block"; }
        else { th.removeAttribute("src"); th.style.display = "none"; }
      }
      if (st && infoTxt) st.textContent = infoTxt;
    };

    const scoreVideoFrameCanvas = (ctx, w, h) => {
      const data = ctx.getImageData(0, 0, w, h).data;
      const total = w * h;
      const lumas = new Float32Array(total);
      let sumLuma = 0;
      let sumSat = 0;
      let centerLumaSum = 0;
      let centerCount = 0;

      const cx0 = Math.floor(w * 0.2);
      const cx1 = Math.ceil(w * 0.8);
      const cy0 = Math.floor(h * 0.2);
      const cy1 = Math.ceil(h * 0.8);

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const p = i * 4;
          const r = data[p], g = data[p + 1], b = data[p + 2];
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;
          lumas[i] = luma;
          sumLuma += luma;
          const mx = r > g ? (r > b ? r : b) : (g > b ? g : b);
          const mn = r < g ? (r < b ? r : b) : (g < b ? g : b);
          sumSat += (mx - mn);
          if (x >= cx0 && x <= cx1 && y >= cy0 && y <= cy1) {
            centerLumaSum += luma;
            centerCount++;
          }
        }
      }

      const meanLuma = sumLuma / total;
      const centerLuma = centerCount ? (centerLumaSum / centerCount) : meanLuma;
      // Schwarze Einblendungen oder weiss ueberstrahlte Frames hart abwerten
      if (meanLuma < 22 || meanLuma > 240) return -1000 + meanLuma;

      // Kontrast (Standardabweichung) + Schaerfe (Gradienten-Energie)
      let varSum = 0;
      let edgeSum = 0;
      let centerEdgeSum = 0;
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x;
          const d = lumas[i] - meanLuma;
          varSum += d * d;
          const gx = Math.abs(lumas[i + 1] - lumas[i - 1]);
          const gy = Math.abs(lumas[i + w] - lumas[i - w]);
          const edge = gx + gy;
          edgeSum += edge;
          if (x >= cx0 && x <= cx1 && y >= cy0 && y <= cy1) centerEdgeSum += edge;
        }
      }

      const stdContrast = Math.sqrt(varSum / total);
      const sharpness = edgeSum / total;
      const centerSharpness = centerCount ? (centerEdgeSum / centerCount) : sharpness;
      const vibrancy = sumSat / total;

      // Ideal belichtete Szene liegt um Luma ~115..170 (angenehm hell & klar)
      const exposureScore = Math.max(0, 100 - Math.abs(meanLuma - 132) * 0.95)
        + Math.max(0, 35 - Math.abs(centerLuma - 138) * 0.45);
      // Gesamtscore: Schaerfe + Kontrast + Belichtung + Farbbrillanz
      return exposureScore * 1.15 + stdContrast * 1.65 + sharpness * 2.15 + centerSharpness * 1.25 + vibrancy * 1.05;
    };

    const analyzeBestHeroPoster = async (videoUrl) => {
      return new Promise((resolve) => {
        if (!videoUrl) { resolve(null); return; }
        const probe = document.createElement("video");
        probe.muted = true;
        probe.playsInline = true;
        probe.preload = "auto";
        if (/^https?:/i.test(videoUrl)) probe.crossOrigin = "anonymous";

        let finished = false;
        const done = (res) => {
          if (finished) return;
          finished = true;
          clearTimeout(hardTimer);
          try { probe.pause(); probe.removeAttribute("src"); probe.load(); } catch (_) {}
          resolve(res);
        };
        const hardTimer = setTimeout(() => done(null), 9500);

        const seekTo = (t) => new Promise((res) => {
          let settled = false;
          const ok = () => { if (!settled) { settled = true; probe.removeEventListener("seeked", ok); res(true); } };
          probe.addEventListener("seeked", ok);
          setTimeout(ok, 1100);
          try { probe.currentTime = t; } catch (_) { ok(); }
        });

        probe.addEventListener("error", () => done(null), { once: true });
        probe.addEventListener("loadedmetadata", async () => {
          const dur = Number(probe.duration || 0);
          const vw = probe.videoWidth || 640;
          const vh = probe.videoHeight || 360;
          if (!dur || !Number.isFinite(dur) || dur < 0.3 || !vw || !vh) { done(null); return; }

          // 8 intelligente Zeitpunkte quer durch das Video (egal ob 10s, 40s oder 60s+ – meidet Schwarzblenden!)
          const ratios = [0.12, 0.22, 0.34, 0.46, 0.58, 0.70, 0.80, 0.88];
          const times = ratios
            .map((r) => Math.max(0.45, Math.min(dur - 0.35, dur * r)))
            .filter((t, idx, arr) => idx === 0 || Math.abs(t - arr[idx - 1]) > 0.25);

          const aw = 160;
          const ah = Math.max(60, Math.round((vh / vw) * aw));
          const aCanvas = document.createElement("canvas");
          aCanvas.width = aw;
          aCanvas.height = ah;
          const aCtx = aCanvas.getContext("2d", { willReadFrequently: true });

          const ow = Math.min(768, vw);
          const oh = Math.max(180, Math.round((vh / vw) * ow));
          const oCanvas = document.createElement("canvas");
          oCanvas.width = ow;
          oCanvas.height = oh;
          const oCtx = oCanvas.getContext("2d");

          let bestScore = -Infinity;
          let bestDataUrl = "";
          let bestTime = times[0] || 1;

          for (const t of times) {
            await seekTo(t);
            try {
              aCtx.drawImage(probe, 0, 0, aw, ah);
              const sc = scoreVideoFrameCanvas(aCtx, aw, ah);
              if (sc > bestScore) {
                oCtx.drawImage(probe, 0, 0, ow, oh);
                const jpg = oCanvas.toDataURL("image/jpeg", 0.85);
                if (jpg && jpg.length > 1200) {
                  bestScore = sc;
                  bestDataUrl = jpg;
                  bestTime = t;
                }
              }
            } catch (_) {
              // Tainted canvas (z. B. lokale file:// Sicherheitsregel) -> Fallback signalisieren
              done({ tainted: true, bestTime: Math.min(3.0, Math.max(1.0, dur * 0.22)) });
              return;
            }
          }

          if (bestDataUrl) done({ dataUrl: bestDataUrl, timeSec: bestTime, score: Math.round(bestScore) });
          else done(null);
        }, { once: true });

        probe.src = videoUrl;
      });
    };

    
    /* === V197_POSTER_IDB_CACHE_START === */
    const POSTER_IDB_PREFIX = "__cg_v197_poster__";
    const posterMemCache = new Map();
    const posterPendingJobs = new Set();
    const makePosterIdbKey = (srcKey) => POSTER_IDB_PREFIX + String(srcKey || "").trim();
    const getCachedVideoPoster = (srcKey) => {
      const k = String(srcKey || "").trim();
      if (!k) return null;
      if (posterMemCache.has(k)) return posterMemCache.get(k);
      const legacy = state.brand?.heroVideo?.autoPosters?.[k];
      if (legacy && legacy.dataUrl) {
        posterMemCache.set(k, legacy);
        return legacy;
      }
      return null;
    };
    const saveVideoPosterToIdb = async (srcKey, posterObj) => {
      const k = String(srcKey || "").trim();
      if (!k || !posterObj || !posterObj.dataUrl) return;
      const clean = { dataUrl: posterObj.dataUrl, timeSec: Number(posterObj.timeSec || 0), score: Number(posterObj.score || 0) };
      posterMemCache.set(k, clean);
      if (typeof idbPut === "function") {
        try {
          await idbPut(makePosterIdbKey(k), new Blob([JSON.stringify(clean)], { type: "application/json" }));
        } catch (_) {}
      }
    };
    const loadVideoPosterFromIdb = async (srcKey) => {
      const k = String(srcKey || "").trim();
      if (!k) return null;
      if (posterMemCache.has(k)) return posterMemCache.get(k);
      if (typeof idbGet === "function") {
        try {
          const blob = await idbGet(makePosterIdbKey(k));
          if (blob && typeof blob.text === "function") {
            const obj = JSON.parse(await blob.text());
            if (obj && obj.dataUrl) {
              posterMemCache.set(k, obj);
              return obj;
            }
          }
        } catch (_) {}
      }
      const legacy = state.brand?.heroVideo?.autoPosters?.[k];
      if (legacy && legacy.dataUrl) {
        await saveVideoPosterToIdb(k, legacy);
        return legacy;
      }
      return null;
    };
    const prewarmSingleVideoPoster = async (srcKey) => {
      const k = String(srcKey || "").trim();
      if (!k || posterPendingJobs.has(k)) return;
      posterPendingJobs.add(k);
      try {
        const existing = await loadVideoPosterFromIdb(k);
        if (existing && existing.dataUrl) return;
        if (typeof resolveMediaSrc !== "function" || typeof analyzeBestHeroPoster !== "function") return;
        const url = await resolveMediaSrc(k);
        if (!url) return;
        const res = await analyzeBestHeroPoster(url);
        if (res && res.dataUrl) {
          await saveVideoPosterToIdb(k, res);
          if (typeof activeHeroVideoSrc !== "undefined" && activeHeroVideoSrc === k && hvVideo && hvVideo.paused) {
            hvVideo.poster = res.dataUrl;
            if ($("#hvPosterBadge")) $("#hvPosterBadge").classList.toggle("is-show", true);
          }
        }
      } catch (_) {}
      finally { posterPendingJobs.delete(k); }
    };
    const prewarmAllVideoPosters = async () => {
      try {
        /* Alte Base64-Poster aus localStorage in IndexedDB migrieren & Speicher sofort befreien! */
        const oldMap = state.brand?.heroVideo?.autoPosters;
        if (oldMap && typeof oldMap === "object" && Object.keys(oldMap).length) {
          for (const k of Object.keys(oldMap)) {
            if (oldMap[k] && oldMap[k].dataUrl) await saveVideoPosterToIdb(k, oldMap[k]);
          }
          state.brand.heroVideo.autoPosters = {};
          saveState();
        }
        const vids = (typeof getAvailableHeroVideos === "function") ? getAvailableHeroVideos() : [];
        for (const v of vids) { if (v && v.src) await loadVideoPosterFromIdb(v.src); }
        for (const v of vids) {
          if (v && v.src && !posterMemCache.has(String(v.src).trim())) {
            await prewarmSingleVideoPoster(v.src);
          }
        }
      } catch (_) {}
    };
    setTimeout(() => { prewarmAllVideoPosters(); }, 350);
    /* === V197_POSTER_IDB_CACHE_END === */

    const runSmartHeroPoster = async (videoUrl, srcKey, forceRescan = false) => {
      if (!hvVideo || !videoUrl || !srcKey) return;
      const cached = forceRescan ? null : (getCachedVideoPoster(srcKey) || await loadVideoPosterFromIdb(srcKey));
      if (!forceRescan && cached && cached.dataUrl) {
        if (activeHeroVideoSrc === srcKey) {
          hvVideo.poster = cached.dataUrl;
          delete hvVideo.dataset.previewSeeked;
          if ($("#hvPosterBadge")) $("#hvPosterBadge").classList.toggle("is-show", hvVideo.paused);
          updateSupPosterPreviewUI(cached.dataUrl, `\u2728 Smart-Poster aktiv (Szene bei ${fmtVideoTime(cached.timeSec || 0)})`);
        }
        return;
      }
      const myJob = ++smartPosterJobId;
      updateSupPosterPreviewUI("", "\uD83D\uDD0D KI-Smart-Poster analysiert beste Szene im Video \u2026");
      const res = await analyzeBestHeroPoster(videoUrl);
      if (res && res.dataUrl) {
        await saveVideoPosterToIdb(srcKey, res);
      }
      if (myJob !== smartPosterJobId || activeHeroVideoSrc !== srcKey) return;
      if (res && res.dataUrl) {
        hvVideo.poster = res.dataUrl;
        delete hvVideo.dataset.previewSeeked;
        if ($("#hvPosterBadge")) $("#hvPosterBadge").classList.toggle("is-show", hvVideo.paused);
        updateSupPosterPreviewUI(res.dataUrl, `\u2728 KI-Smart-Poster gespeichert (Szene bei ${fmtVideoTime(res.timeSec)})`);
        if (forceRescan) showToast(`\u2728 Bestes Vorschaubild gespeichert (${fmtVideoTime(res.timeSec)})!`);
      } else if (res && res.tainted) {
        const seekPreview = () => {
          if (!hvVideo.paused) return;
          const dur = Number(hvVideo.duration || 0);
          const targetT = dur > 1 ? Math.min(3.2, Math.max(0.8, dur * 0.22)) : 0.8;
          try { hvVideo.currentTime = targetT; hvVideo.dataset.previewSeeked = "1"; } catch (_) {}
        };
        if (hvVideo.readyState >= 1) seekPreview();
        else hvVideo.addEventListener("loadedmetadata", seekPreview, { once: true });
        updateSupPosterPreviewUI("", "\u2728 Smart-Vorschau aktiv (Live-Szene im Player eingeblendet)");
      } else {
        updateSupPosterPreviewUI("", "\u2139 Poster wird nach dem Laden des Videos automatisch erkannt.");
      }
    };

    const loadHeroVideoSource = async (src, title) => {
      if (!hvVideo) return;
      const url = await resolveMediaSrc(src);
      activeHeroVideoSrc = src || "";
      activeHeroVideoUrl = url || "";
      if (title && $("#hvTitle")) $("#hvTitle").textContent = title;
      delete hvVideo.dataset.previewSeeked;
      if (url) {
        // Zwischengespeichertes Smart-Poster sofort vorladen (nie schwarz!)
        const cached = getCachedVideoPoster(activeHeroVideoSrc) || await loadVideoPosterFromIdb(activeHeroVideoSrc);
        if (cached && cached.dataUrl) {
          hvVideo.poster = cached.dataUrl;
          updateSupPosterPreviewUI(cached.dataUrl, `✨ Smart-Poster aktiv (Szene bei ${fmtVideoTime(cached.timeSec || 0)})`);
        } else {
          hvVideo.removeAttribute("poster");
        }
        hvVideo.src = url;
        hvVideo.volume = 0.8;
        hvVideo.playbackRate = Number(hvSpeedSel?.value || 1);
        $("#hvEmptyState")?.classList.remove("is-show");
        runSmartHeroPoster(url, activeHeroVideoSrc, false);
      } else {
        hvVideo.removeAttribute("src");
        hvVideo.removeAttribute("poster");
        $("#hvEmptyState")?.classList.add("is-show");
        $("#hvPosterBadge")?.classList.remove("is-show");
        updateSupPosterPreviewUI("", "Noch kein Hero-Video geladen.");
      }
      syncHvVolumeUI();
      syncHvPlayUI();
      $$(".hv-pl-chip").forEach((c) => c.classList.toggle("is-active", c.dataset.hvsrc === activeHeroVideoSrc));
    };

    const initHeroVideoPlayer = async () => {
      const hv = state.brand.heroVideo || {};
      applyHvQuality(hv.quality || "Full HD");
      applyHvSpeed(1);

      const allVideos = getAvailableHeroVideos();
      const readHeroPubMap = () => {
        try { const r = localStorage.getItem("cg_v225_hero_pub_v1"); if (r) { const o = JSON.parse(r); if (o && typeof o === "object") return o; } } catch (_) {}
        return {};
      };
      const pubMap = readHeroPubMap();
      const videos = allVideos.filter((v) => {
        const k = String(v.src || "").trim();
        if (!k) return false;
        return pubMap[k] !== false;
      });

      const plRow = $("#hvPlaylistRow");
      if (plRow) {
        if (videos.length > 1) {
          plRow.style.display = "flex";
          plRow.classList.add("cg-v219-vid-grid");
          plRow.innerHTML = videos.slice(0, 12).map((v) =>
            `<button type="button" class="hv-pl-chip" data-hvsrc="${String(v.src || "").replace(/"/g, "&quot;")}" data-hvtitle="${String(v.title || "").replace(/"/g, "&quot;")}">🎬 ${v.title}</button>`
          ).join("");
          $$(".hv-pl-chip", plRow).forEach((btn) => btn.addEventListener("click", async () => {
            await loadHeroVideoSource(btn.dataset.hvsrc, btn.dataset.hvtitle);
            if (typeof window.__cgV225OnVideoSwitch === "function") window.__cgV225OnVideoSwitch(btn.dataset.hvsrc, btn.dataset.hvtitle);
          }));
        } else {
          plRow.style.display = "none";
          plRow.innerHTML = "";
        }
      }

      if (videos.length) {
        const keep = videos.find((v) => v.src === activeHeroVideoSrc);
        const pick = keep || videos[0];
        const pickTitle = (pick.src === hv.src && hv.title) ? hv.title : (pick.title || hv.title || "Clean&Go Berlin · Video");
        await loadHeroVideoSource(pick.src, pickTitle);
        if (typeof window.__cgV225OnVideoSwitch === "function") window.__cgV225OnVideoSwitch(pick.src, pickTitle);
        else applyHvFrame(hv.frame || "film");
      } else {
        await loadHeroVideoSource("", hv.title || "Clean&Go Berlin · Video-Einblick");
        if (typeof window.__cgV225OnVideoSwitch === "function") window.__cgV225OnVideoSwitch("", "");
        else applyHvFrame(hv.frame || "film");
      }
    };
    window.__cgV225Bridge = {
      getLibrary: () => {
        try { return getAvailableHeroVideos().map((v) => ({ src: String(v.src || "").trim(), title: String(v.title || "Video") })); } catch (_) { return []; }
      },
      getActiveSrc: () => String(activeHeroVideoSrc || "").trim(),
      loadSrc: async (src, title) => {
        await loadHeroVideoSource(src, title);
        if (typeof window.__cgV225OnVideoSwitch === "function") window.__cgV225OnVideoSwitch(src, title);
      },
      refreshHero: async () => { await initHeroVideoPlayer(); },
      refreshGallery: async () => { if (typeof renderGallery === "function") await renderGallery(); }
    };

    const toggleHvPlay = () => {
      if (!hvVideo || !hvVideo.getAttribute("src")) {
        showToast("Noch kein Video geladen – im Supervisor hochladen", true);
        return;
      }
      if (hvVideo.paused) {
        if (hvVideo.dataset.previewSeeked === "1") {
          delete hvVideo.dataset.previewSeeked;
          try { hvVideo.currentTime = 0; } catch (_) {}
        }
        hvVideo.play().catch(() => {});
      } else {
        hvVideo.pause();
      }
    };

    hvPlayBtn?.addEventListener("click", toggleHvPlay);
    hvCenterPlay?.addEventListener("click", toggleHvPlay);
    hvVideo?.addEventListener("click", toggleHvPlay);
    hvVideo?.addEventListener("play", syncHvPlayUI);
    hvVideo?.addEventListener("pause", syncHvPlayUI);
    hvVideo?.addEventListener("ended", syncHvPlayUI);
    hvVideo?.addEventListener("loadedmetadata", () => {
      if ($("#hvDurTime")) $("#hvDurTime").textContent = fmtVideoTime(hvVideo.duration);
    });
    hvVideo?.addEventListener("timeupdate", () => {
      if (!hvVideo.duration) return;
      if ($("#hvCurTime")) $("#hvCurTime").textContent = fmtVideoTime(hvVideo.currentTime);
      if (hvSeek) hvSeek.value = String((hvVideo.currentTime / hvVideo.duration) * 100);
    });
    hvSeek?.addEventListener("input", () => {
      if (hvVideo && hvVideo.duration) {
        hvVideo.currentTime = (Number(hvSeek.value) / 100) * hvVideo.duration;
      }
    });

    $("#hvBackBtn")?.addEventListener("click", () => {
      if (!hvVideo) return;
      hvVideo.currentTime = Math.max(0, (hvVideo.currentTime || 0) - 5);
      flashHvOsd("⏪ −5s");
    });
    $("#hvFwdBtn")?.addEventListener("click", () => {
      if (!hvVideo) return;
      const dur = hvVideo.duration || 9999;
      hvVideo.currentTime = Math.min(dur, (hvVideo.currentTime || 0) + 5);
      flashHvOsd("⏩ +5s");
    });

    hvMuteBtn?.addEventListener("click", () => {
      if (!hvVideo) return;
      hvVideo.muted = !hvVideo.muted;
      syncHvVolumeUI();
      flashHvOsd(hvVideo.muted ? "🔇 Ton aus" : "🔊 Ton an");
    });
    $("#hvVolDownBtn")?.addEventListener("click", () => {
      if (!hvVideo) return;
      hvVideo.muted = false;
      hvVideo.volume = Math.max(0, Math.round((hvVideo.volume - 0.1) * 10) / 10);
      syncHvVolumeUI();
      flashHvOsd("🔉 " + Math.round(hvVideo.volume * 100) + "%");
    });
    $("#hvVolUpBtn")?.addEventListener("click", () => {
      if (!hvVideo) return;
      hvVideo.muted = false;
      hvVideo.volume = Math.min(1, Math.round((hvVideo.volume + 0.1) * 10) / 10);
      syncHvVolumeUI();
      flashHvOsd("🔊 " + Math.round(hvVideo.volume * 100) + "%");
    });

    hvSpeedSel?.addEventListener("change", () => {
      applyHvSpeed(hvSpeedSel.value);
      flashHvOsd("Tempo " + hvSpeedSel.value + "×");
    });
    $("#hvSlowerBtn")?.addEventListener("click", () => {
      const cur = Number(hvSpeedSel?.value || 1);
      const idx = Math.max(0, HV_SPEEDS.indexOf(cur) - 1);
      applyHvSpeed(HV_SPEEDS[idx]);
      flashHvOsd("🐢 " + HV_SPEEDS[idx] + "×");
    });
    $("#hvFasterBtn")?.addEventListener("click", () => {
      const cur = Number(hvSpeedSel?.value || 1);
      const idx = Math.min(HV_SPEEDS.length - 1, HV_SPEEDS.indexOf(cur) + 1);
      applyHvSpeed(HV_SPEEDS[idx]);
      flashHvOsd("⚡ " + HV_SPEEDS[idx] + "×");
    });

    hvQualSel?.addEventListener("change", () => {
      applyHvQuality(hvQualSel.value);
      flashHvOsd("Qualität: " + hvQualSel.value);
    });
    $("#hvFsBtn")?.addEventListener("click", () => {
      const target = hvVideo;
      if (!target) return;
      if (document.fullscreenElement) document.exitFullscreen?.();
      else if (target.requestFullscreen) target.requestFullscreen();
      else if (target.webkitEnterFullscreen) target.webkitEnterFullscreen();
    });

    $$("[data-hvframe]").forEach((btn) => btn.addEventListener("click", () => {
      const f = btn.dataset.hvframe;
      applyHvFrame(f);
      flashHvOsd("Rahmen: " + btn.textContent.trim());
    }));

    // Supervisor Hero-Video Einstellungen & Upload
    wireUploadBox("supHeroVidFile", "upNameHeroVid", "upBoxHeroVid");
    $("#supSaveHeroVidBtn")?.addEventListener("click", async () => {
      state.brand.heroVideo = state.brand.heroVideo || {};
      state.brand.heroVideo.title = $("#supHeroVidTitle").value.trim() || "Clean&Go Berlin · Video-Einblick";
      state.brand.heroVideo.frame = $("#supHeroVidFrame").value || "film";
      const f = $("#supHeroVidFile").files[0];
      if (f) {
        const key = "hero_vid_" + Date.now();
        await idbPut(key, f);
        state.brand.heroVideo.src = "idb:" + key;
        $("#supHeroVidFile").value = "";
        $("#upNameHeroVid").textContent = "✓ Hero-Video gespeichert · KI-Poster wird erkannt…";
      }
      state.videoUserManaged = true; saveVideoVault();
      saveState();
      await initHeroVideoPlayer();
      showToast(f ? "Hero-Video gespeichert · KI-Smart-Poster wird erkannt…" : "Hero-Video & Rahmenformat gespeichert!");
    });

    $("#supRescanPosterBtn")?.addEventListener("click", async () => {
      if (!activeHeroVideoUrl || !activeHeroVideoSrc) {
        showToast("Bitte zuerst ein Hero-Video laden", true);
        return;
      }
      await runSmartHeroPoster(activeHeroVideoUrl, activeHeroVideoSrc, true);
    });

    $("#supCaptureFrameBtn")?.addEventListener("click", () => {
      if (!hvVideo || !hvVideo.videoWidth || !activeHeroVideoSrc) {
        showToast("Video erst kurz anspielen & an der Wunschstelle pausieren", true);
        return;
      }
      try {
        const ow = Math.min(768, hvVideo.videoWidth);
        const oh = Math.max(180, Math.round((hvVideo.videoHeight / hvVideo.videoWidth) * ow));
        const c = document.createElement("canvas");
        c.width = ow; c.height = oh;
        c.getContext("2d").drawImage(hvVideo, 0, 0, ow, oh);
        const jpg = c.toDataURL("image/jpeg", 0.86);
        state.brand.heroVideo = state.brand.heroVideo || {};
        state.brand.heroVideo.autoPosters = state.brand.heroVideo.autoPosters || {};
        saveVideoPosterToIdb(activeHeroVideoSrc, { dataUrl: jpg, timeSec: hvVideo.currentTime || 0, score: 999 });
        if (false) state.brand.heroVideo.autoPosters[activeHeroVideoSrc] = {
          dataUrl: jpg,
          timeSec: hvVideo.currentTime || 0,
          score: 999
        };
        hvVideo.poster = jpg;
        delete hvVideo.dataset.previewSeeked;
        saveState();
        updateSupPosterPreviewUI(jpg, `📸 Manuelles Poster gespeichert (Stelle ${fmtVideoTime(hvVideo.currentTime || 0)})`);
        showToast(`📸 Aktuelle Stelle (${fmtVideoTime(hvVideo.currentTime || 0)}) als Poster gespeichert!`);
      } catch (_) {
        showToast("Lokales Dateiformat erlaubt keinen Canvas-Schnappschuss – per Datei-Upload funktioniert es 100%!", true);
      }
    });

    // ================= CUSTOM DESIGN-STEPPER FUER ALLE ZAHLENFELDER (ERSETZT HAESSLICHE BROWSER-PFEILE!) =================
    const enhanceNumberSteppers = (ids) => {
      ids.forEach((id) => {
        const inp = document.getElementById(id);
        if (!inp || inp.parentElement?.classList.contains("cg-stepper")) return;
        const wrap = document.createElement("div");
        wrap.className = "cg-stepper";
        inp.parentNode.insertBefore(wrap, inp);

        const btnMinus = document.createElement("button");
        btnMinus.type = "button";
        btnMinus.className = "cg-step-btn";
        btnMinus.title = "Weniger";
        btnMinus.innerHTML = '<svg viewBox="0 0 24 24"><line x1="6" y1="12" x2="18" y2="12"/></svg>';

        const btnPlus = document.createElement("button");
        btnPlus.type = "button";
        btnPlus.className = "cg-step-btn";
        btnPlus.title = "Mehr";
        btnPlus.innerHTML = '<svg viewBox="0 0 24 24"><line x1="12" y1="6" x2="12" y2="18"/><line x1="6" y1="12" x2="18" y2="12"/></svg>';

        wrap.appendChild(btnMinus);
        wrap.appendChild(inp);
        wrap.appendChild(btnPlus);

        const nudge = (dir) => {
          const step = parseFloat(inp.step) || 1;
          const min = inp.min !== "" ? parseFloat(inp.min) : -Infinity;
          const max = inp.max !== "" ? parseFloat(inp.max) : Infinity;
          const cur = parseFloat(inp.value) || 0;
          const dec = (String(step).split(".")[1] || "").length;
          const next = Math.max(min, Math.min(max, Number((cur + dir * step).toFixed(dec))));
          inp.value = String(next);
          inp.dispatchEvent(new Event("input", { bubbles: true }));
          inp.dispatchEvent(new Event("change", { bubbles: true }));
        };
        btnMinus.addEventListener("click", () => nudge(-1));
        btnPlus.addEventListener("click", () => nudge(1));
      });
    };

    // ================= DIREKT-UPLOAD IM STIFT-MODUS (NUR SUPERVISOR, DIREKT AM PLAYER / RAHMEN!) =================
    $("#inlineHeroVidUp")?.addEventListener("change", async (e) => {
      const f = e.target.files[0];
      if (!f || !supervisorUnlocked) return;
      const key = "hero_vid_" + Date.now();
      await idbPut(key, f);
      state.brand.heroVideo = state.brand.heroVideo || {};
      const prevHvSrc = String(state.brand.heroVideo.src || "").trim();
      if (prevHvSrc.startsWith("idb:")) { try { await idbDelete(prevHvSrc.slice(4)); } catch (_) {} blobUrlCache.delete(prevHvSrc); }
      state.brand.heroVideo.src = "idb:" + key;
      state.brand.heroVideo.title = f.name.replace(/\.[^.]+$/, "") || state.brand.heroVideo.title;
      state.videoUserManaged = true;
      saveVideoVault();
      saveState();
      if (typeof renderSupervisorUI === "function") renderSupervisorUI();
      await initHeroVideoPlayer();
      e.target.value = "";
      showToast("📹 Video direkt in den Hero-Player geladen!");
    });
    $("#inlineHeroVidClear")?.addEventListener("click", async () => {
      if (!supervisorUnlocked) return;
      state.brand.heroVideo = state.brand.heroVideo || {};
      const oldSrc = String(state.brand.heroVideo.src || "").trim();
      if (oldSrc) {
        if (oldSrc.startsWith("idb:")) { try { await idbDelete(oldSrc.slice(4)); } catch (_) {} blobUrlCache.delete(oldSrc); }
        state.deletedMediaSrcs = Array.isArray(state.deletedMediaSrcs) ? state.deletedMediaSrcs : [];
        if (!state.deletedMediaSrcs.includes(oldSrc)) state.deletedMediaSrcs.push(oldSrc);
        state.media = (state.media || []).filter((m) => !(m && m.type === "video" && String(m.src || "").trim() === oldSrc));
      }
      const nextVid = (state.media || []).find((m) => m && m.type === "video" && m.src);
      state.brand.heroVideo.src = nextVid ? nextVid.src : "";
      state.videoUserManaged = true;
      saveVideoVault();
      saveState();
      if (typeof renderSupervisorUI === "function") renderSupervisorUI();
      await initHeroVideoPlayer();
      showToast("Altes Hero-Video dauerhaft entfernt");
    });

    $("#inlineBaBefUp")?.addEventListener("change", async (e) => {
      const f = e.target.files[0];
      if (!f || !supervisorUnlocked || !state.baSets[activeBaIdx]) return;
      const key = "ba_b_" + Date.now();
      await idbPut(key, f);
      state.baSets[activeBaIdx].before = "idb:" + key;
      saveState();
      await renderBa();
      e.target.value = "";
      showToast("📷 Vorher-Foto direkt aktualisiert!");
    });
    $("#inlineBaAftUp")?.addEventListener("change", async (e) => {
      const f = e.target.files[0];
      if (!f || !supervisorUnlocked || !state.baSets[activeBaIdx]) return;
      const key = "ba_a_" + Date.now();
      await idbPut(key, f);
      state.baSets[activeBaIdx].after = "idb:" + key;
      saveState();
      await renderBa();
      e.target.value = "";
      showToast("📷 Nachher-Foto direkt aktualisiert!");
    });
    $("#inlineBaNewSet")?.addEventListener("click", () => {
      if (!supervisorUnlocked) return;
      const title = prompt("Überschrift für das neue Vorher/Nachher-Set:", "Neuer Vergleich");
      if (!title || !title.trim()) return;
      state.baSets.unshift({ title: title.trim(), caption: title.trim(), before: "", after: "" });
      activeBaIdx = 0;
      saveState();
      renderBa();
      showToast("Neues Vorher/Nachher-Set erstellt – jetzt direkt Fotos laden!");
    });

    $("#inlineGalUp")?.addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length || !supervisorUnlocked) return;
      for (const f of files) {
        const key = "m_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
        await idbPut(key, f);
        state.media.unshift({
          type: f.type.startsWith("video/") ? "video" : "image",
          title: f.name.replace(/\.[^.]+$/, ""),
          src: "idb:" + key
        });
      }
      if (files[0]) activeMediaFilter = files[0].type.startsWith("video/") ? "video" : "image";
      saveState();
      setGalAccordion(true);
      await renderGallery();
      await initHeroVideoPlayer();
      e.target.value = "";
      showToast(`📤 ${files.length} Datei(en) direkt in Galerie hochgeladen!`);
    });

    $("#inlineLogoUp")?.addEventListener("change", async (e) => {
      const f = e.target.files[0];
      if (!f || !supervisorUnlocked) return;
      const key = "brand_logo_" + Date.now();
      await idbPut(key, f);
      state.brand.logoSrc = "idb:" + key;
      saveState();
      await applyBranding();
      e.target.value = "";
      showToast("📷 Firmen-Logo direkt aktualisiert!");
    });

    // ================= ERWEITERTE SUPERVISOR-EINSTELLUNGEN ANWENDEN & SPEICHERN =================
    const applySettings = () => {
      const st = state.settings || {};
      document.documentElement.classList.toggle("cg-hide-ticker", st.showTicker === false);
      document.documentElement.classList.toggle("cg-hide-headerfx", st.showHeaderFx === false);
      document.documentElement.classList.toggle("cg-hide-docks", st.showDocks === false);

      if (st.accentRed) {
        document.documentElement.style.setProperty("--red", st.accentRed);
        document.documentElement.style.setProperty("--red-bright", st.accentRed);
      } else {
        document.documentElement.style.removeProperty("--red");
        document.documentElement.style.removeProperty("--red-bright");
      }
      if (st.accentGold) {
        document.documentElement.style.setProperty("--gold", st.accentGold);
        document.documentElement.style.setProperty("--gold-text", st.accentGold);
      } else {
        document.documentElement.style.removeProperty("--gold");
        document.documentElement.style.removeProperty("--gold-text");
      }
    };

    const renderSettingsUI = () => {
      const st = state.settings || {};
      if ($("#setDefaultTheme")) $("#setDefaultTheme").value = st.defaultTheme || "light";
      if ($("#setPricesOpen")) $("#setPricesOpen").value = st.pricesOpenDefault ? "1" : "0";
      if ($("#setEnableSplash")) $("#setEnableSplash").checked = st.enableSplash !== false;
      if ($("#setShowTicker")) $("#setShowTicker").checked = st.showTicker !== false;
      if ($("#setShowHeaderFx")) $("#setShowHeaderFx").checked = st.showHeaderFx !== false;
      if ($("#setShowDocks")) $("#setShowDocks").checked = st.showDocks !== false;
      if ($("#setAccentRed")) $("#setAccentRed").value = st.accentRed || "#c91926";
      if ($("#setAccentGold")) $("#setAccentGold").value = st.accentGold || "#c6922c";
      if ($("#setDeliveryNote")) $("#setDeliveryNote").value = state.brand.deliveryNote || "Abholung & Lieferung: 1–3 Werktage";
      if ($("#setCopyright")) $("#setCopyright").value = state.brand.copyrightText || `© 2027 ${state.brand.company} · Inh. ${state.brand.owner}`;
      if ($("#setSupPin")) $("#setSupPin").value = st.supervisorPin || "2026";
      if ($("#setCalcPin")) $("#setCalcPin").value = st.ownerCalcPin || "101296";
    };

    $("#setResetColorsBtn")?.addEventListener("click", () => {
      state.settings.accentRed = "";
      state.settings.accentGold = "";
      $("#setAccentRed").value = "#c91926";
      $("#setAccentGold").value = "#c6922c";
      saveState();
      applySettings();
      showToast("Standardfarben wiederhergestellt");
    });

    $("#supSaveSettingsBtn")?.addEventListener("click", async () => {
      state.settings = state.settings || {};
      state.settings.defaultTheme = $("#setDefaultTheme").value || "light";
      state.settings.pricesOpenDefault = $("#setPricesOpen").value === "1";
      state.settings.enableSplash = $("#setEnableSplash").checked;
      state.settings.showTicker = $("#setShowTicker").checked;
      state.settings.showHeaderFx = $("#setShowHeaderFx").checked;
      state.settings.showDocks = $("#setShowDocks").checked;
      const rVal = $("#setAccentRed").value;
      const gVal = $("#setAccentGold").value;
      state.settings.accentRed = rVal === "#c91926" ? "" : rVal;
      state.settings.accentGold = gVal === "#c6922c" ? "" : gVal;
      const newSupPin = $("#setSupPin").value.trim();
      const newCalcPin = $("#setCalcPin").value.trim();
      if (newSupPin.length >= 4) state.settings.supervisorPin = newSupPin;
      if (newCalcPin.length >= 4) state.settings.ownerCalcPin = newCalcPin;

      state.brand.deliveryNote = $("#setDeliveryNote").value.trim() || "Abholung & Lieferung: 1–3 Werktage";
      state.brand.copyrightText = $("#setCopyright").value.trim() || `© 2027 ${state.brand.company} · Inh. ${state.brand.owner}`;

      saveState();
      applySettings();
      await applyBranding();
      setPriceAccordion(state.settings.pricesOpenDefault);
      showToast("Alle Einstellungen gespeichert!");
    });

    // ================= v71.0 ULTRA: DYNAMISCHE NAVIGATION & TAB-VERKNUEPFUNG (UMBENENNEN, + TAB, AN KARTEN BINDEN!) =================
    const getAvailableNavTargets = () => {
      const opts = [
        { val: "top",         label: "🏠 Bereich: Start / Hero" },
        { val: "leistungen",  label: "✨ Bereich: Unsere Dienstleistungen" },
        { val: "preise",      label: "💶 Bereich: Preisliste & Live-Rechner" },
        { val: "ergebnisse",  label: "🖼️ Bereich: Vorher / Nachher & Medien" },
        { val: "bewertungen", label: "⭐ Bereich: Kundenbewertungen" },
        { val: "kontakt",     label: "📞 Bereich: Ablauf & Kontakt" },
        { val: "plz-check",   label: "📍 Bereich: Bezirks- & PLZ-Check" }
      ];
      (state.services || []).forEach((s) => {
        opts.push({ val: "card:svc-card-" + s.id, label: `🎴 Karte: ${s.name}` });
      });
      (state.layout?.customBlocks || []).forEach((blk) => {
        opts.push({ val: blk.id, label: `🧩 Eigenes Pano: ${blk.title}` });
      });
      opts.push({ val: "modal:calc", label: "🧮 Aktion: Live-Preisrechner öffnen" });
      opts.push({ val: "action:whatsapp", label: "💬 Aktion: WhatsApp direkt öffnen" });
      return opts;
    };

    const buildNavTargetOptions = (selectedVal) => {
      const opts = getAvailableNavTargets();
      const exists = opts.some((o) => o.val === selectedVal);
      if (selectedVal && !exists) {
        opts.push({ val: selectedVal, label: `🔗 Eigener Link: ${selectedVal}` });
      }
      return opts.map((o) => `<option value="${o.val.replace(/"/g, "&quot;")}" ${o.val === selectedVal ? "selected" : ""}>${o.label}</option>`).join("");
    };

    const navigateToBoundTarget = (target) => {
      if (!target || target === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (target === "action:whatsapp") {
        window.open(waHref("Hallo Clean&Go Berlin!"), "_blank", "noopener");
        return;
      }
      if (target === "modal:calc") {
        ccTariffId = activeTariffId;
        renderCustCalcModal();
        openModal("cgCustCalcModal");
        return;
      }
      if (target.startsWith("http://") || target.startsWith("https://")) {
        window.open(target, "_blank", "noopener");
        return;
      }
      if (target.startsWith("card:")) {
        const editId = target.slice(5);
        const card = document.querySelector(`[data-edit-id="${CSS.escape(editId)}"]`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.remove("cg-card-flash");
          void card.offsetWidth;
          card.classList.add("cg-card-flash");
          return;
        }
      }
      if (target === "plz-check") {
        setPlzAccordion(true);
        const box = $(".plz-check-card");
        if (box) { box.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => $("#cgPlzInput")?.focus(), 180); return; }
      }
      if (target === "preise") setPriceAccordion(true);
      const sec = document.getElementById(target);
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const MOBILE_TAB_SHORT = {
      top: "Start",
      leistungen: "Service",
      preise: "Preise",
      ergebnisse: "Ergebnis",
      bewertungen: "Stimmen",
      kontakt: "Kontakt"
    };
    const syncMobileDockLabels = () => {
      const tabs = state.navTabs || [];
      const mobLinks = $$("#cgMobileDock a[data-nav]");
      mobLinks.forEach((a, i) => {
        if (tabs[i]) {
          a.dataset.nav = tabs[i].target;
          a.setAttribute("href", tabs[i].target.startsWith("http") ? tabs[i].target : "#" + tabs[i].target);
          const sp = a.querySelector("span");
          if (sp) {
            const raw = (tabs[i].label || "").trim();
            const low = raw.toLowerCase();
            let lbl = raw;
            if (low === "leistungen") lbl = "Service";
            else if (low.includes("vorher") || low.includes("nachher")) lbl = "Ergebnis";
            else if (low === "bewertungen") lbl = "Stimmen";
            else if (raw.length > 9 && MOBILE_TAB_SHORT[tabs[i].target]) lbl = MOBILE_TAB_SHORT[tabs[i].target];
            sp.textContent = lbl;
            sp.classList.toggle("is-compact-lbl", lbl.length >= 9);
          }
        }
      });
    };

    const renderNavTabs = () => {
      const nav = $("#cgDesktopNav");
      if (!nav) return;
      const tabs = (state.navTabs && state.navTabs.length) ? state.navTabs : clone(BASE_CONFIG.navTabs);
      state.navTabs = tabs;
      nav.innerHTML = tabs.map((t, idx) => `
        <a href="${t.target.startsWith("http") ? t.target : "#" + t.target}" data-nav="${t.target}" data-nav-id="${t.id}" data-edit-id="navtab-${t.id}" class="${idx === 0 ? "is-active" : ""}">${t.label}</a>
      `).join("");

      $$("a[data-nav-id]", nav).forEach((a) => a.addEventListener("click", (e) => {
        if (liveEditActive) return;
        e.preventDefault();
        navigateToBoundTarget(a.dataset.nav);
      }));

      syncMobileDockLabels();
      $$("#cgMobileDock a[data-nav]").forEach((a) => {
        if (a.dataset.mobWired === "1") return;
        a.dataset.mobWired = "1";
        a.addEventListener("click", (e) => {
          e.preventDefault();
          navigateToBoundTarget(a.dataset.nav);
        });
      });

      applyAllOverrides();
      updateActiveNavByScroll();
    };

    // Inspector Tab-Binding Controls (Ziel aendern, links/rechts schieben, loeschen)
    $("#inspNavTarget")?.addEventListener("change", (e) => {
      const tid = e.target.dataset.navId;
      const nt = (state.navTabs || []).find((x) => x.id === tid);
      if (!nt) return;
      nt.target = e.target.value;
      saveState();
      renderNavTabs();
      showToast("Tab-Verknüpfung gespeichert!");
    });
    const moveNavTabById = (tid, dir) => {
      const idx = (state.navTabs || []).findIndex((x) => x.id === tid);
      const j = idx + dir;
      if (idx < 0 || j < 0 || j >= state.navTabs.length) return;
      [state.navTabs[idx], state.navTabs[j]] = [state.navTabs[j], state.navTabs[idx]];
      saveState();
      renderNavTabs();
      showToast("Tab verschoben");
    };
    $("#inspNavLeft")?.addEventListener("click", () => moveNavTabById($("#inspNavTarget")?.dataset.navId, -1));
    $("#inspNavRight")?.addEventListener("click", () => moveNavTabById($("#inspNavTarget")?.dataset.navId, 1));
    $("#inspNavDel")?.addEventListener("click", () => {
      const tid = $("#inspNavTarget")?.dataset.navId;
      if (!tid || (state.navTabs || []).length <= 1) { showToast("Mindestens 1 Tab muss bleiben", true); return; }
      state.navTabs = state.navTabs.filter((x) => x.id !== tid);
      saveState();
      closeInspector();
      renderNavTabs();
      showToast("Tab entfernt");
    });

    $("#cgQuickAddNavBtn")?.addEventListener("click", () => {
      const label = prompt("Name für den neuen Header-Tab (z. B. Bewertungen, Teppich, Winterdienst):", "Bewertungen");
      if (!label || !label.trim()) return;
      const newTab = { id: "nav-" + Date.now(), label: label.trim(), target: "bewertungen" };
      state.navTabs.push(newTab);
      saveState();
      renderNavTabs();
      const newEl = document.querySelector(`[data-edit-id="navtab-${newTab.id}"]`);
      if (newEl) openInspectorFor(newEl);
      showToast("Neuer Tab erstellt – unten direkt Ziel-Karte wählen!");
    });
    $("#cgOpenNavMgrBtn")?.addEventListener("click", () => {
      closeInspector();
      renderSupervisorUI();
      openModal("cgSupervisorModal");
      document.querySelector('[data-suptab="nav"]')?.click();
    });

    // Supervisor Navigation Manager Pane
    let navDraft = [];
    const renderNavManagerUI = () => {
      const wrap = $("#supNavRowsList");
      if (!wrap) return;
      navDraft = clone(state.navTabs || BASE_CONFIG.navTabs);
      const renderRows = () => {
        wrap.innerHTML = navDraft.map((t, idx) => `
          <div class="nav-sup-row" data-nidx="${idx}">
            <input type="text" class="ns-lbl" value="${(t.label || "").replace(/"/g, "&quot;")}" placeholder="Tab-Name">
            <select class="ns-tgt" title="Verknüpftes Ziel">${buildNavTargetOptions(t.target)}</select>
            <button type="button" class="ts-move-btn" data-nmove="-1" title="Nach links"><svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg></button>
            <button type="button" class="ts-move-btn" data-nmove="1" title="Nach rechts"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></button>
            <button type="button" class="sup-del" style="height:28px;width:28px;padding:0" data-ndel title="Tab löschen">✕</button>
          </div>
        `).join("");
        $$(".nav-sup-row", wrap).forEach((row) => {
          const i = Number(row.dataset.nidx);
          $(".ns-lbl", row).addEventListener("input", (e) => { navDraft[i].label = e.target.value; });
          $(".ns-tgt", row).addEventListener("change", (e) => { navDraft[i].target = e.target.value; });
          $$("[data-nmove]", row).forEach((b) => b.addEventListener("click", () => {
            const j = i + Number(b.dataset.nmove);
            if (j < 0 || j >= navDraft.length) return;
            [navDraft[i], navDraft[j]] = [navDraft[j], navDraft[i]];
            renderRows();
          }));
          $("[data-ndel]", row).addEventListener("click", () => {
            if (navDraft.length <= 1) return;
            navDraft.splice(i, 1);
            renderRows();
          });
        });
      };
      renderRows();
      $("#supAddNavTabBtn").onclick = () => {
        navDraft.push({ id: "nav-" + Date.now(), label: "Neuer Tab", target: "bewertungen" });
        renderRows();
      };
      $("#supSaveNavBtn").onclick = () => {
        state.navTabs = navDraft.filter((x) => (x.label || "").trim());
        saveState();
        renderNavTabs();
        showToast("Navigation & Tab-Verknüpfungen gespeichert!");
      };
    };

    // ================= v71.0 ULTRA: NEUERUNG 1 — 5,0 ★ KUNDENSTIMMEN RENDERER =================
    const renderReviews = () => {
      const grid = $("#cgReviewsGrid");
      if (!grid) return;
      const ui = (k, fb) => (window.cgI18nUI ? window.cgI18nUI(k, fb) : fb);
      const list = (state.reviews && state.reviews.length) ? state.reviews : clone(BASE_CONFIG.reviews);
      grid.innerHTML = list.map((r, i) => {
        const rLoc = window.cgI18nReview ? window.cgI18nReview(r, i) : r;
        const quote = rLoc.text || r.text || "";
        const lNow = window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : "de";
        const qOpen = lNow === "de" ? "\u201E" : "\u201C";
        const qClose = lNow === "de" ? "\u201C" : "\u201D";
        return `
        <article class="review-card" data-edit-id="rev-card-${i}">
          <div class="rev-top">
            <span class="rev-stars" aria-label="${ui("starsAria", "5 von 5 Sternen")}">\u2605\u2605\u2605\u2605\u2605</span>
            <span class="rev-svc-tag" data-edit-id="rev-svc-${i}">${rLoc.service || r.service}</span>
          </div>
          <p class="rev-quote" data-edit-id="rev-txt-${i}">${qOpen}${quote}${qClose}</p>
          <div class="rev-author">
            <strong data-edit-id="rev-name-${i}">${r.name}</strong>
            <span data-edit-id="rev-dist-${i}">\uD83D\uDCCD ${r.district}</span>
          </div>
        </article>`;
      }).join("");
      applyAllOverrides();
    };

    // ================= v71.0 ULTRA: NEUERUNG 2 — BERLINER BEZIRKS- & PLZ-SCHNELLCHECK =================
    const BERLIN_ZONES = [
      "mitte","tiergarten","wedding","kreuzberg","friedrichshain","pankow","prenzlauer berg","weißensee",
      "charlottenburg","wilmersdorf","spandau","steglitz","zehlendorf","tempelhof","schöneberg",
      "neukölln","britz","buckow","rudow","treptow","köpenick","marzahn","hellersdorf","lichtenberg",
      "reinickendorf","tegel","luckenwalde","potsdam","teltow","kleinmachnow","stahnsdorf","schönefeld",
      "königs wusterhausen","blankenfelde","mahlow","ludwigsfelde","zossen","jüterbog","brandenburg"
    ];
    const escHtml = (str) => String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\x22/g, "&quot;")
      .replace(/\x27/g, "&#39;");
    // Intelligente Berliner Werktag- & Feiertags-Pruefung fuer ALLE PLZ & Bezirke (nie Sonntag / nie Feiertag!)
    const getBerlinHolidayMapPlz = (year) => {
      const map = {};
      const put = (m, d, name) => { map[`${year}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`] = name; };
      put(1, 1, "Neujahr");
      put(3, 8, "Internationaler Frauentag");
      put(5, 1, "Tag der Arbeit");
      put(10, 3, "Tag der Deutschen Einheit");
      put(12, 25, "1. Weihnachtstag");
      put(12, 26, "2. Weihnachtstag");
      const a = year % 19, b = Math.floor(year / 100), c = year % 100;
      const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
      const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
      const i = Math.floor(c / 4), k = c % 4;
      const l = (32 + 2 * e + 2 * i - h - k) % 7;
      const m = Math.floor((a + 11 * h + 22 * l) / 451);
      const eMonth = Math.floor((h + l - 7 * m + 114) / 31);
      const eDay = ((h + l - 7 * m + 114) % 31) + 1;
      const addOff = (off, label) => {
        const dt = new Date(Date.UTC(year, eMonth - 1, eDay + off));
        put(dt.getUTCMonth() + 1, dt.getUTCDate(), label);
      };
      addOff(-2, "Karfreitag");
      addOff(1, "Ostermontag");
      addOff(39, "Christi Himmelfahrt");
      addOff(50, "Pfingstmontag");
      return map;
    };
    const getNextPickupSlotText = (lang = "de") => {
      const p = {};
      new Intl.DateTimeFormat("de-DE", {
        timeZone: "Europe/Berlin",
        year: "numeric", month: "2-digit", day: "2-digit"
      }).formatToParts(new Date()).forEach((x) => { p[x.type] = x.value; });
      const baseY = Number(p.year), baseM = Number(p.month), baseD = Number(p.day);
      const todayUtc = new Date(Date.UTC(baseY, baseM - 1, baseD));
      const holCache = {};
      const isClosedDay = (dt) => {
        if (dt.getUTCDay() === 0) return true; // Sonntag geschlossen
        const y = dt.getUTCFullYear();
        if (!holCache[y]) holCache[y] = getBerlinHolidayMapPlz(y);
        const key = `${y}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(dt.getUTCDate()).padStart(2, "0")}`;
        return Boolean(holCache[y][key]);
      };
      const openSlots = [];
      for (let off = 1; off <= 14 && openSlots.length < 2; off++) {
        const dt = new Date(Date.UTC(baseY, baseM - 1, baseD + off));
        if (!isClosedDay(dt)) {
          openSlots.push({ off, dow: dt.getUTCDay(), day: dt.getUTCDate(), month: dt.getUTCMonth() + 1 });
        }
      }
      const s1 = openSlots[0];
      const s2 = openSlots[1];
      const L = (lang === "tr" || lang === "en") ? lang : "de";
      const DAYS = {
        de: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
        tr: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],
        en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
      };
      const DAYS_SHORT = {
        de: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
        tr: ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"],
        en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
      };
      const TR_FROM = [
        "Pazar'dan itibaren",
        "Pazartesi'den itibaren",
        "Salı'dan itibaren",
        "Çarşamba'dan itibaren",
        "Perşembe'den itibaren",
        "Cuma'dan itibaren",
        "Cumartesi'den itibaren"
      ];
      if (!s1) return L === "tr" ? "Talep üzerine" : (L === "en" ? "On request" : "Auf Anfrage");
      if (s1.off >= 2 || isClosedDay(todayUtc)) {
        const dStr = s1.off >= 4 ? ` (${String(s1.day).padStart(2, "0")}.${String(s1.month).padStart(2, "0")}.)` : "";
        if (L === "tr") return `${TR_FROM[s1.dow]}${dStr}`;
        if (L === "en") return `from ${DAYS[L][s1.dow]}${dStr}`;
        return `ab ${DAYS[L][s1.dow]}${dStr}`;
      }
      if (s2 && s2.off > 2) {
        if (L === "tr") return `Yarın (${DAYS_SHORT[L][s1.dow]}) / ${DAYS[L][s2.dow]}`;
        if (L === "en") return `Tomorrow (${DAYS_SHORT[L][s1.dow]}) / ${DAYS[L][s2.dow]}`;
        return `Morgen (${DAYS_SHORT[L][s1.dow]}) / ${DAYS[L][s2.dow]}`;
      }
      if (L === "tr") return "Yarın / Ertesi Gün";
      if (L === "en") return "Tomorrow / Day After";
      return "Morgen / Übermorgen";
    };
    window.__cgGetNextPickupSlotText = getNextPickupSlotText;

    const runPlzCheck = () => {
      const raw = ($("#cgPlzInput")?.value || "").trim();
      const box = $("#cgPlzResult");
      if (!box) return;
      if (!raw) {
        box.classList.remove("is-show");
        return;
      }
      const lang = (window.__cgCurrentLang === "tr" || window.__cgCurrentLang === "en") ? window.__cgCurrentLang : "de";
      const safeRaw = escHtml(raw);
      const low = raw.toLowerCase();
      const isBerlinPlz = /^(10|12|13|14)\d{3}$/.test(raw.replace(/\s+/g, ""));
      const isKnownZone = BERLIN_ZONES.some((z) => low.includes(z));
      const isCore = isBerlinPlz || isKnownZone;
      const slotWhen = getNextPickupSlotText(lang);
      const TXT = {
        de: {
          core1: "liegt im Einsatzgebiet!",
          core2: "🚚 Gratis Abholung ab 60 € · Termin:",
          out1: "– Tour auf Anfrage",
          out2: "Kurz per WhatsApp anfragen &amp; freien Termin sichern.",
          cta: "💬 Termin reservieren",
          wa: `Hallo Clean&Go Berlin, ich frage für das Gebiet "${raw}" einen freien Termin (${slotWhen}) an.`
        },
        tr: {
          core1: "hizmet bölgemizdedir!",
          core2: "🚚 60 € üzeri ücretsiz alım · Randevu:",
          out1: "– Talep üzerine rota",
          out2: "WhatsApp'tan kısaca yazın, uygun randevuyu ayıralım.",
          cta: "💬 Randevu Ayır",
          wa: `Merhaba Clean&Go Berlin, "${raw}" bölgesi için uygun randevu (${slotWhen}) sormak istiyorum.`
        },
        en: {
          core1: "is in our service area!",
          core2: "🚚 Free pickup from €60 · Slot:",
          out1: "– Route on request",
          out2: "Send a quick WhatsApp message to book a free slot.",
          cta: "💬 Reserve Slot",
          wa: `Hello Clean&Go Berlin, I would like to request a pickup slot (${slotWhen}) for "${raw}".`
        }
      }[lang];
      const msgHtml = isCore
        ? `<div class="plz-res-text">
            <div class="plz-res-line1">✅ <strong>${safeRaw}</strong> ${TXT.core1}</div>
            <div class="plz-res-line2">${TXT.core2} <span class="plz-nowrap"><strong>${escHtml(slotWhen)}</strong></span></div>
          </div>`
        : `<div class="plz-res-text">
            <div class="plz-res-line1">📍 <strong>${safeRaw}</strong> ${TXT.out1}</div>
            <div class="plz-res-line2">${TXT.out2}</div>
          </div>`;
      box.innerHTML = `
        ${msgHtml}
        <a class="btn btn-wa btn-sm plz-res-cta" href="${waHref(TXT.wa)}" target="_blank" rel="noopener">${TXT.cta}</a>
      `;
      box.classList.add("is-show");
      // Auch direkt ins Kontaktformular uebernehmen!
      if ($("#qfDistrict") && !$("#qfDistrict").value.trim()) $("#qfDistrict").value = raw;
    };
    window.__cgRunPlzCheck = runPlzCheck;
    $("#cgPlzBtn")?.addEventListener("click", runPlzCheck);
    $("#cgPlzInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); runPlzCheck(); } });

    // ================= v71.0 ULTRA: NEUERUNG 3 — 1-KLICK DRUCK- & PDF-KOSTENVORANSCHLAG =================
    const openPrintableQuote = ({ title, lines, totalStr, note }) => {
      const b = state.brand;
      const today = new Date().toLocaleDateString("de-DE");
      const w = window.open("", "_blank", "width=820,height=780");
      if (!w) { showToast("Bitte Pop-up für Druckansicht erlauben", true); return; }
      const rowsHtml = lines.map(([k, v]) => `<tr><td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#475569;font-weight:700">${k}</td><td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:800;color:#0f172a">${v}</td></tr>`).join("");
      w.document.write(`<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><title>Angebot · Clean&amp;Go Berlin</title>
        <style>
body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;margin:0;padding:34px;color:#0f172a;background:#f8fafc}
.sheet{max-width:720px;margin:0 auto;background:#fff;border:1px solid #e2e8f0;border-top:5px solid #c91926;border-radius:16px;padding:30px;box-shadow:0 12px 30px rgba(15,23,42,.08)}
.head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding-bottom:18px;border-bottom:2px solid #f1f5f9}
.brand{font-size:1.55rem;font-weight:900;letter-spacing:.03em}.brand span{color:#c91926}
.sub{font-size:.72rem;letter-spacing:.25em;color:#9a6b13;font-weight:800;text-transform:uppercase}
table{width:100%;border-collapse:collapse;margin:18px 0}
.total-box{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-radius:12px;background:#fff5f6;border:1.5px solid #c91926;margin-top:12px}
.total-val{font-size:1.65rem;font-weight:900;color:#9a6b13;white-space:nowrap}
.foot{margin-top:22px;padding-top:14px;border-top:1px solid #e2e8f0;font-size:.78rem;color:#64748b;line-height:1.55}
.noprint{margin-top:20px;display:flex;gap:10px;justify-content:flex-end}
.pbtn{padding:10px 18px;border-radius:999px;border:none;background:#c91926;color:#fff;font-weight:800;cursor:pointer}
@media print{body{background:#fff;padding:0}.sheet{box-shadow:none;border:none}.noprint{display:none}}
</style><style id=\"cg-print-rubin-431\">.brand-sub,.sub-brand{color:#157A96!important;}.owner,.inhaber{color:#9F1239!important;font-weight:700!important;}</style></head><body>
        <div class="sheet">
          <div class="head">
            <div style="display:flex;align-items:center;gap:14px"><img src="${new URL("./assets/logo.png?v=427", location.href).href}" alt="Clean&amp;Go Berlin Logo" style="width:64px;height:64px;object-fit:contain;flex-shrink:0;filter:drop-shadow(0 2px 5px rgba(15,23,42,0.16))"><div>
              <div class="brand">CLEAN<span>&amp;</span>GO BERLIN</div>
              <div class="sub">${b.subtitle || "DIENSTLEISTUNGEN"}</div>
              <div style="font-size:.82rem;color:#475569;margin-top:6px">Inh. ${b.owner} · ${b.address || "Potsdamer Straße 37, 14943 Luckenwalde"}<br>WhatsApp/Tel: ${b.whatsappDisplay} · ${b.email}</div>
            </div></div>
            <div style="text-align:right;font-size:.82rem;color:#475569">
              <strong style="color:#0f172a;font-size:.95rem">Unverbindliches Angebot</strong><br>
              Datum: ${today}
            </div>
          </div>
          <h2 style="margin:20px 0 6px;font-size:1.15rem">${title}</h2>
          <table>${rowsHtml}</table>
          <div class="total-box">
            <div><strong>Geschätzter Gesamtpreis</strong><div style="font-size:.76rem;color:#64748b">${note || "Unverbindliche Übersicht zum Nachschauen · Endpreis nach Sichtprüfung"}</div></div>
            <div class="total-val">${totalStr}</div>
          </div>
          <div id="cgPrintCleanyWrap" style="display:flex;justify-content:flex-end;align-items:flex-end;gap:12px;margin-top:12px;page-break-inside:avoid"><div style="text-align:right;line-height:1.3;padding-bottom:10px"><div style="font-size:10px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#b91c1c">Cleanys Tipp</div><div style="font-size:11.5px;font-weight:700;color:#1e293b">Top-Preis f&uuml;r echte Qualit&auml;t &ndash;</div><div style="font-size:11px;font-weight:600;color:#475569">am besten gleich Termin sichern!</div></div><img src="${window.__CG_CLEANY_STANDING_DATA__ || new URL("./assets/cleany_offer_standing.png?v=321", location.href).href}" alt="Cleany" style="height:88px;width:auto;object-fit:contain;display:block;border:none;background:none;box-shadow:none" onerror="this.style.display='none'"></div>
          <div class="foot">
            * Abhol- &amp; Lieferservice ab 60 € Auftragswert in vielen Berliner Bezirken kostenlos – je nach Bezirk/Entfernung kann eine kleine Anfahrtspauschale anfallen.<br>
            Bitte Teppiche zur Abholung locker einrollen und bereitlegen.<br>
            Web: ${b.website} · Direkt-Kontakt per WhatsApp: ${b.whatsappDisplay}
          </div>
          <div class="noprint">
            <label style="display:inline-flex;align-items:center;gap:7px;margin-right:auto;font-size:.84rem;font-weight:700;color:#0f172a;cursor:pointer;user-select:none"><input type="checkbox" id="cgPrintCleanyToggle" checked onchange="document.getElementById('cgPrintCleanyWrap').style.display=this.checked?'flex':'none'" style="width:16px;height:16px;accent-color:#c91926;cursor:pointer">🦁 Mit Cleany-Figur drucken</label>
            <button class="pbtn" onclick="window.print()">🖨️ Jetzt drucken / Als PDF speichern</button>
          </div>
        </div></body></html>`);
      w.document.close();
    };

    const buildCarpetQuoteFrom = (typeId, lenId, widId, exSel, tariffObj, totalId) => {
      const items = getPricedCarpetItems();
      const idx = Math.max(0, Math.min(items.length - 1, Number(document.getElementById(typeId)?.value || 0)));
      const item = items[idx] || { title: "Teppichreinigung", price: 10, unit: "pro m²" };
      const len = Math.max(0.5, Number(document.getElementById(lenId)?.value || 2.5));
      const wid = Math.max(0.5, Number(document.getElementById(widId)?.value || 2.0));
      const area = (len * wid).toFixed(2).replace(".", ",");
      const exList = $$(exSel + " input:checked").map((el) => `${el.dataset.exLbl} (+${el.value} €)`);
      openPrintableQuote({
        title: "Teppichreinigung · Bio-Tiefenwäsche",
        lines: [
          ["Teppichart", `${item.title} (${fmtEur(item.price)} ${item.unit || ""})`],
          ["Maße & Fläche", `${len} m × ${wid} m (${area} m²)`],
          ["Gewählter Tarif", `${tariffObj.name} (${tariffObj.meta})`],
          ["Zusatzleistungen", exList.length ? exList.join(", ") : "Keine Zusatzleistungen"]
        ],
        totalStr: document.getElementById(totalId)?.textContent || "0,00 €"
      });
    };

    $("#calcPrintBtn")?.addEventListener("click", () => buildCarpetQuoteFrom("calcType", "calcLen", "calcWid", "#calcExtrasChecks", getActiveTariff(), "calcTotal"));
    $("#ccPrintBtn")?.addEventListener("click", () => {
      const t = state.tariffs.find((x) => x.id === ccTariffId) || state.tariffs[0];
      buildCarpetQuoteFrom("ccType", "ccLen", "ccWid", "#ccExtrasChecks", t, "ccTotal");
    });
    $("#fcPrintBtn")?.addEventListener("click", () => {
      const exList = fcExtras.filter((e) => e.on).map((e) => `${e.name} (+${fmtEur(e.price)})`);
      const disc = Number($("#fcDiscount")?.value || 0);
      openPrintableQuote({
        title: "Clean&Go Berlin · Individuelle Preiskalkulation",
        lines: [
          ["Berechnungs-Umfang", $("#fcSummaryLine")?.textContent || "Individuell"],
          ["Zusatzleistungen", exList.length ? exList.join(", ") : "Keine"],
          ["Rabatt", disc > 0 ? `−${disc} %` : "0 %"]
        ],
        totalStr: $("#fcTotalVal")?.textContent || "0,00 €",
        note: "Erstellt mit dem Clean&Go Kalkulator"
      });
    });

    // ================= INITIALIZE =================
    applySettings();
    applyTheme(window.__cgSavedThemePref || sessionStorage.getItem("cg_v230_user_theme") || localStorage.getItem("cg_v230_user_theme") || localStorage.getItem(THEME_KEY) || state.settings?.defaultTheme || state.brand.defaultTheme || "light");
    // Live-Ticker startet standardmaessig immer kompakt eingeklappt (oeffnet sich beim Klick auf +)
    setTickerMin(true);
    initSplash();
    applyBranding();
    renderNavTabs();
    renderServices();
    renderReviews();
    setPriceAccordion(!!state.settings?.pricesOpenDefault);
    renderPrices();
    renderBa();
    setGalAccordion(false);
    setStepsAccordion(false);
    renderGallery();
    initHeroVideoPlayer();
    renderFcExtras();
    computeFloatCalc();
    renderLayoutPanos();
    initIndividualFrameSwapping();
    renderHiddenPanosUI();
    enhanceNumberSteppers(["tsSize", "tsSpeed", "calcLen", "calcWid", "ccLen", "ccWid", "fcLen", "fcWid", "fcQty", "fcPrice", "fcDiscount"]);
    // Dauerhafter Supervisor-Login: bleibt angemeldet bis explizit "Abmelden" geklickt wird!
    try {
      if (localStorage.getItem(SUP_AUTH_KEY) === "1" || localStorage.getItem("cleango_v71_sup_auth") === "1" || localStorage.getItem("cleango_v70_sup_auth") === "1" || localStorage.getItem("cleango_v69_sup_auth") === "1") {
        activateSupervisorSession(false);
      }
    } catch (_) {}
    initScrollSpy();
    onScroll();
    /* ================= v99.0 ULTRA LOGIK (SAUBER IM CORE-JS, KEIN HEAD-CRASH!) ================= */
    (() => {
      // 1. Kompakte Supervisor-Leiste + Einklapp-Button (verdeckt Header nie mehr!)
      const liveBar = $("#cgLiveBar");
      if (liveBar) {
        const badge = liveBar.querySelector(".live-badge");
        if (badge) badge.textContent = "SUP";
        const bAdd = $("#cgAddPanoBtn"); if (bAdd) bAdd.textContent = "+ Pano";
        const bL3  = $("#cgQuickLine3Btn"); if (bL3) bL3.textContent = "+ 3.Z";
        const bPan = $("#cgOpenSupPanelBtn"); if (bPan) bPan.textContent = "⚙ Zentrale";
        const bExp = $("#cgLiveExportBtn"); if (bExp) bExp.textContent = "⬇ HTML";
        const bOut = $("#cgLogoutSupBtn"); if (bOut) { bOut.textContent = "🚪"; bOut.title = "Supervisor abmelden"; }

        if (!$("#cgSupMinBtn")) {
          const minBtn = document.createElement("button");
          minBtn.type = "button";
          minBtn.id = "cgSupMinBtn";
          minBtn.className = "live-btn";
          minBtn.title = "Leiste ein-/ausklappen";
          minBtn.textContent = "▲";
          minBtn.addEventListener("click", () => {
            const m = liveBar.classList.toggle("is-minimized");
            document.body.classList.toggle("cg-sup-bar-min", m);
            minBtn.textContent = m ? "⚙ SUP ▼" : "▲";
          });
          liveBar.appendChild(minBtn);
        }

        const syncBarClass = () => {
          const active = liveBar.classList.contains("is-active");
          document.body.classList.toggle("cg-sup-bar-open", active);
        };
        new MutationObserver(syncBarClass).observe(liveBar, { attributes: true, attributeFilter: ["class"] });
        syncBarClass();
      }

      // 2. Impressum & Datenschutz: alle Inhalte innen mit data-edit-id ausstatten + Stift-Inspektor
      const tagLegalModal = (modalId, prefix) => {
        const mod = document.getElementById(modalId);
        if (!mod) return;
        const h2 = mod.querySelector(".cg-modal-head h2");
        if (h2 && !h2.dataset.editId) h2.dataset.editId = prefix + "-title";
        const body = mod.querySelector(".cg-modal-body");
        if (body) {
          Array.from(body.querySelectorAll("p, strong, li, h3")).forEach((el, idx) => {
            if (!el.dataset.editId && el.children.length === 0) {
              el.dataset.editId = `${prefix}-txt-${idx}`;
            } else if (el.tagName === "P" && !el.dataset.editId) {
              let tIdx = 0;
              Array.from(el.childNodes).forEach((node) => {
                if (node.nodeType === 3 && node.textContent.trim().length > 0) {
                  const sp = document.createElement("span");
                  sp.dataset.editId = `${prefix}-p${idx}-t${tIdx++}`;
                  sp.textContent = node.textContent;
                  node.replaceWith(sp);
                } else if (node.nodeType === 1 && !node.dataset.editId && node.tagName !== "BR" && node.children.length === 0) {
                  node.dataset.editId = `${prefix}-p${idx}-e${tIdx++}`;
                }
              });
            }
          });
          if (!body.querySelector(".legal-sup-hint")) {
            const bar = document.createElement("div");
            bar.className = "sup-inline-media-bar legal-sup-hint";
            bar.style.marginBottom = "4px";
            bar.innerHTML = `<span style="font-size:0.72rem;color:#f6dca0;font-weight:800">✎ Jede Zeile unten direkt anklicken zum Bearbeiten</span><button type="button" class="sim-btn is-sec" data-add-legal="${prefix}">+ Absatz</button>`;
            bar.querySelector("[data-add-legal]")?.addEventListener("click", (ev) => {
              ev.stopPropagation();
              const newTxt = prompt("Neuer Text-Absatz:", "Zusätzlicher Hinweis...");
              if (!newTxt || !newTxt.trim()) return;
              const p = document.createElement("p");
              const eid = `${prefix}-custom-${Date.now()}`;
              p.dataset.editId = eid;
              p.textContent = newTxt.trim();
              body.appendChild(p);
              state.overrides = state.overrides || {};
              state.overrides[eid] = { text: newTxt.trim(), style: {} };
              saveState();
              openInspectorFor(p);
              showToast("Absatz hinzugefügt");
            });
            body.prepend(bar);
          }
        }
      };
      tagLegalModal("cgImpressumModal", "imp");
      tagLegalModal("cgDatenschutzModal", "dsg");

      document.addEventListener("click", (e) => {
        if (!liveEditActive) return;
        const legalBtn = e.target.closest('[data-edit-id="footer-btn-impressum"], [data-edit-id="footer-btn-datenschutz"]');
        if (legalBtn && legalBtn.dataset.openModal) {
          setTimeout(() => openModal(legalBtn.dataset.openModal), 20);
          return;
        }
        const insideLegal = e.target.closest("#cgImpressumModal, #cgDatenschutzModal");
        if (insideLegal && !e.target.closest(".cg-close, [data-close-modal], .sup-inline-media-bar")) {
          const editTarget = e.target.closest("[data-edit-id]");
          if (editTarget) {
            e.preventDefault();
            e.stopPropagation();
            openInspectorFor(editTarget);
          }
        }
      }, true);

      // 3. v99.0 ULTRA: ERGEBNISSE = SAUBERER SWITCH (VORHER/NACHHER FOTOS <-> FIRMENVIDEOS, SPART PLATZ!)
      let activeMediaTabMode = "photos";
      let activeVidTabIdx = 0;

      const mediaFilterBar = $("#cgMediaFilter");
      const baPanel = document.querySelector('#ergebnisse [data-frame-id="frame-ba"]');
      if (mediaFilterBar && baPanel) {
        mediaFilterBar.innerHTML = `
          <button type="button" class="cat-tab is-active" data-v74mode="photos">📸 Vorher / Nachher</button>
          <button type="button" class="cat-tab" data-v74mode="videos">🎬 Firmenvideos</button>
        `;

        if (!$("#cgPhotosView")) {
          const photosWrap = document.createElement("div");
          photosWrap.id = "cgPhotosView";
          photosWrap.style.display = "flex";
          photosWrap.style.flexDirection = "column";
          photosWrap.style.gap = "11px";
          Array.from(baPanel.children).forEach((ch) => {
            if (!ch.classList.contains("frame-swap-bar")) photosWrap.appendChild(ch);
          });
          baPanel.appendChild(photosWrap);
        }

        if (!$("#cgVideosView")) {
          const videosWrap = document.createElement("div");
          videosWrap.id = "cgVideosView";
          videosWrap.className = "is-hidden";
          videosWrap.innerHTML = `
            <div class="sup-inline-media-bar cg-v236-supbar" aria-label="Supervisor Videobibliothek">
              <label class="sim-btn">
                <input type="file" id="v74VidDirectUp" accept="video/*,.mp4,.webm,.mov" multiple style="display:none">
                \uD83D\uDCF9 Video hochladen
              </label>
              <input type="file" id="v236VidReplaceUp" accept="video/*,.mp4,.webm,.mov" style="display:none">
              <span class="cg-v236-suphint">Supervisor-Modus: Videos direkt an den K\u00E4stchen verwalten</span>
              <button type="button" id="v74VidRenameBtn" style="display:none" aria-hidden="true"></button>
              <button type="button" id="v74VidDelBtn" style="display:none" aria-hidden="true"></button>
            </div>
            <div class="vid-block-head">
              <div class="vid-block-head-text">
                <div class="vid-block-kicker" data-edit-id="vid-block-kicker">FIRMENVIDEOS</div>
                <h3 class="vid-block-title" data-edit-id="vid-block-title">Clean&amp;Go im Einsatz</h3>
              </div>
              <span class="vid-count-badge" id="cgVidCountBadge">0 Videos</span>
            </div>
            <div class="cg-vlib-grid" id="cgVidLibGrid"></div>
          `;
          baPanel.appendChild(videosWrap);
          videosWrap.querySelector(".cg-v236-supbar")?.addEventListener("click", (ev) => ev.stopPropagation());
        }

        const VLIB_ICO_PLAY  = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><polygon points=\"7,4 20,12 7,20\"/></svg>";
        const VLIB_ICO_PAUSE = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><rect x=\"6\" y=\"4\" width=\"4.5\" height=\"16\" rx=\"1.2\"/><rect x=\"13.5\" y=\"4\" width=\"4.5\" height=\"16\" rx=\"1.2\"/></svg>";
        const VLIB_ICO_VOL   = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7\"/><path d=\"M18.8 5.5a9.5 9.5 0 0 1 0 13\"/></svg>";
        const VLIB_ICO_MUTE  = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><line x1=\"22\" y1=\"9\" x2=\"16\" y2=\"15\"/><line x1=\"16\" y1=\"9\" x2=\"22\" y2=\"15\"/></svg>";
        const VLIB_ICO_FS    = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/><line x1=\"21\" y1=\"3\" x2=\"14\" y2=\"10\"/><line x1=\"3\" y1=\"21\" x2=\"10\" y2=\"14\"/></svg>";
        const vlibFmtTime = (s) => { if (!isFinite(s) || s < 0) return "0:00"; return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0"); };
        const vlibHash = (str) => {
          const s = String(str || "");
          const sample = s.length > 500 ? (s.slice(0, 250) + "|" + s.length + "|" + s.slice(-180)) : s;
          let h = 2166136261;
          for (let i = 0; i < sample.length; i++) { h ^= sample.charCodeAt(i); h = Math.imul(h, 16777619); }
          return "vp_" + (h >>> 0).toString(36);
        };
        window.__cgV236PosterMem = window.__cgV236PosterMem || {};
        let vlibQueue = Promise.resolve();
        let vlibWired = false;
        let vlibReplaceTarget = null;
        let vlibOsdTimer = null;

        const vlibReadHeroPub = () => {
          try { const r = localStorage.getItem("cg_v225_hero_pub_v1"); if (r) { const o = JSON.parse(r); if (o && typeof o === "object") return o; } } catch (_) {}
          return {};
        };
        const vlibSaveHeroPub = (m) => {
          try { localStorage.setItem("cg_v225_hero_pub_v1", JSON.stringify(m)); } catch (_) {}
        };

        /* Alle gespeicherten Videos (Hero + Media) ohne Duplikate dauerhaft in der Bibliothek */
                    /* v288: Exakt 3 Standard-Videos (inkl. Bereinigung alter IndexedDB-Altlasten "C&G Berlin - ...") + volle Speicherbarkeit fuer neue Supervisor-Videos */
  const ensureV282PolsterVideo = (targetState) => {
    try {
      const stObj = targetState || state;
      if (!stObj) return;
      const v1Src = "./assets/teppichreinigung_hero.mp4";
      const v2Src = "./assets/weitere_leistungen_hero.mp4";
      const v3Src = "./assets/polsterreinigung_hero.mp4";
      const norm = (u) => String(u || "").trim().split("#")[0].split("?")[0];
      const isLegacyEntry = (src, title) => {
        const rawN = norm(src);
        const s = rawN.toLowerCase();
        const t = String(title || "").trim().toLowerCase().replace(/\s+/g, " ");
        /* 1) Alte Root-Dateipfade */
        if (s.indexOf("8k cleanandgo") !== -1 || s.indexOf("teppichreinigung c&g") !== -1 || s.indexOf("c&g berlin - weitere") !== -1 || s.indexOf("clean&go video") !== -1 || s.indexOf("455579") !== -1) return true;
        if (rawN.indexOf("./") === 0 && rawN.indexOf("/", 2) === -1 && s.slice(-4) === ".mp4") return true;
        /* 2) Alte IndexedDB-Eintraege ("C&G Berlin - Teppichreinigung" / "C&G Berlin - Weitere Leistungen" etc.) */
        if (/^c&g berlin\s*[-\u2013\u00B7]\s*(teppichreinigung|weitere leistungen|polsterreinigung|video\s*\d*)$/i.test(t)) return true;
        if (t === "clean&go video" || t === "video 1" || t === "video 2" || t === "video 3" || t.indexOf("unternehmens-einblick") !== -1 || t.indexOf("video-einblick") !== -1) return true;
        return false;
      };

      const delSet = new Set(Array.isArray(stObj.deletedMediaSrcs) ? stObj.deletedMediaSrcs.map(norm) : []);
      stObj.brand = stObj.brand || {};
      stObj.brand.heroVideo = stObj.brand.heroVideo || {};
      const curHvSrc = norm(stObj.brand.heroVideo.src);
      const curHvTitle = String(stObj.brand.heroVideo.title || "").trim();
      if (!curHvSrc || curHvSrc === v1Src || isLegacyEntry(curHvSrc, curHvTitle)) {
        stObj.brand.heroVideo.src = v1Src;
        stObj.brand.heroVideo.title = "Clean&Go \u00B7 Teppichreinigung";
      }

      const oldMedia = Array.isArray(stObj.media) ? stObj.media : [];
      const nonVids = oldMedia.filter((m) => m && m.type !== "video");
      const rawVids = oldMedia.filter((m) => m && m.type === "video");
      const builtVids = [];
      const seenSrc = new Set();
      const seenTitle = new Set();

      const pushFixed = (src, title) => {
        const k = norm(src);
        if (!k || delSet.has(k) || seenSrc.has(k)) return;
        seenSrc.add(k);
        seenTitle.add(title.toLowerCase());
        builtVids.push({ type: "video", title, src: k });
      };

      pushFixed(v1Src, "Clean&Go \u00B7 Teppichreinigung");
      pushFixed(v2Src, "Clean&Go \u00B7 Weitere Leistungen");
      pushFixed(v3Src, "Clean&Go \u00B7 Polsterreinigung");

      /* Alle zukuenftigen neuen Supervisor-Videos behalten & dauerhaft speichern */
      rawVids.forEach((m) => {
        const k = norm(m.src);
        const t = String(m.title || "").trim();
        const tl = t.toLowerCase();
        if (!k || seenSrc.has(k) || delSet.has(k)) return;
        if (isLegacyEntry(k, t)) return;
        if (tl && seenTitle.has(tl)) return;
        seenSrc.add(k);
        if (tl) seenTitle.add(tl);
        builtVids.push(m);
      });

      stObj.media = nonVids.concat(builtVids);
    } catch (_) {}
  };
const getVideoEntries = () => {
  ensureV282PolsterVideo(state);
          const list = [];
          const seen = new Set();
          const delSet = new Set(Array.isArray(state.deletedMediaSrcs) ? state.deletedMediaSrcs : []);
          const hv = state.brand?.heroVideo || {};
          const hvSrc = String(hv.src || "").trim();
          if (hvSrc && !delSet.has(hvSrc)) {
            seen.add(hvSrc);
            const matchIdx = (state.media || []).findIndex((m) => m && m.type === "video" && String(m.src || "").trim() === hvSrc);
            list.push({
              m: { type: "video", title: hv.title || (matchIdx >= 0 ? state.media[matchIdx].title : "") || "C&G Berlin - Video 1", src: hvSrc },
              origIdx: matchIdx,
              isHeroMain: true
            });
          }
          (state.media || []).forEach((m, origIdx) => {
            if (!m || m.type !== "video") return;
            const k = String(m.src || "").trim();
            if (!k || delSet.has(k) || seen.has(k)) return;
            seen.add(k);
            list.push({ m, origIdx, isHeroMain: false });
          });
          return list;
        };

        /* SMART-VORSCHAU: Findet automatisch die hellste, schaerfste & farbstarkste Szene (kein schwarzes Intro!) */
        const scoreSmartCanvas = (ctx, w, h) => {
          const d = ctx.getImageData(0, 0, w, h).data;
          const total = w * h;
          const lumas = new Float32Array(total);
          let sumL = 0, sumSat = 0, brightPx = 0;
          for (let i = 0, p = 0; i < total; i++, p += 4) {
            const r = d[p], g = d[p + 1], b = d[p + 2];
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            lumas[i] = l;
            sumL += l;
            if (l > 45 && l < 235) brightPx++;
            const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
            sumSat += mx > 0 ? ((mx - mn) / mx) : 0;
          }
          const avgL = sumL / total;
          const avgSat = sumSat / total;
          const goodRatio = brightPx / total;
          let edgeSum = 0, edgeCnt = 0;
          for (let y = 2; y < h - 2; y += 2) {
            const row = y * w;
            for (let x = 2; x < w - 2; x += 2) {
              const c = lumas[row + x];
              edgeSum += Math.abs(c - lumas[row + x + 1]) + Math.abs(c - lumas[row + w + x]);
              edgeCnt++;
            }
          }
          const sharpness = edgeCnt ? (edgeSum / edgeCnt) : 0;
          const lumaScore = (avgL < 36) ? (avgL * 0.25) : (avgL > 235 ? 25 : (100 - Math.abs(avgL - 138) * 0.62));
          return (lumaScore * 1.35) + (sharpness * 2.2) + (avgSat * 55) + (goodRatio * 42);
        };

        const extractSmartPosterQueued = (url, cacheKey) => {
          if (window.__cgV236PosterMem[cacheKey]) return Promise.resolve(window.__cgV236PosterMem[cacheKey]);
          try {
            const ss = sessionStorage.getItem("cg_v236_sp_" + cacheKey);
            if (ss) {
              const parsed = JSON.parse(ss);
              if (parsed && parsed.poster) { window.__cgV236PosterMem[cacheKey] = parsed; return Promise.resolve(parsed); }
            }
          } catch (_) {}

          const job = () => new Promise((resolve) => {
            if (window.__cgV236PosterMem[cacheKey]) { resolve(window.__cgV236PosterMem[cacheKey]); return; }
            const v = document.createElement("video");
            v.muted = true; v.playsInline = true; v.preload = "auto"; v.crossOrigin = "anonymous";
            let settled = false;
            const done = (res) => {
              if (settled) return;
              settled = true;
              clearTimeout(hardTimer);
              try { v.pause(); v.removeAttribute("src"); v.load(); } catch (_) {}
              if (res && res.poster) {
                window.__cgV236PosterMem[cacheKey] = res;
                try { sessionStorage.setItem("cg_v236_sp_" + cacheKey, JSON.stringify(res)); } catch (_) {}
              }
              resolve(res || { poster: "", duration: 0 });
            };
            const hardTimer = setTimeout(() => done(null), 9000);
            v.addEventListener("error", () => done(null), { once: true });
            v.addEventListener("loadedmetadata", async () => {
              const dur = (isFinite(v.duration) && v.duration > 0) ? v.duration : 0;
              if (!dur) { done({ poster: "", duration: 0 }); return; }
              const pts = dur > 5
                ? [0.22, 0.36, 0.52, 0.68, 0.82].map((r) => Math.max(0.5, Math.min(dur - 0.25, dur * r)))
                : [Math.min(dur * 0.45, Math.max(0.1, dur - 0.1))];
              const sc = document.createElement("canvas"); sc.width = 160; sc.height = 90;
              const sctx = sc.getContext("2d", { willReadFrequently: true });
              const outC = document.createElement("canvas"); outC.width = 480; outC.height = 270;
              const octx = outC.getContext("2d");
              let bestScore = -1, bestData = "";
              for (let i = 0; i < pts.length; i++) {
                const ok = await new Promise((rSeek) => {
                  let tOut = setTimeout(() => rSeek(false), 1600);
                  const onSeeked = () => { clearTimeout(tOut); rSeek(true); };
                  v.addEventListener("seeked", onSeeked, { once: true });
                  try { v.currentTime = pts[i]; } catch (_) { clearTimeout(tOut); rSeek(false); }
                });
                if (!ok || !v.videoWidth || !v.videoHeight) continue;
                try {
                  sctx.drawImage(v, 0, 0, sc.width, sc.height);
                  const scVal = scoreSmartCanvas(sctx, sc.width, sc.height);
                  if (scVal > bestScore) {
                    bestScore = scVal;
                    const vw = v.videoWidth, vh = v.videoHeight;
                    const scale = Math.max(outC.width / vw, outC.height / vh);
                    const dw = vw * scale, dh = vh * scale;
                    octx.fillStyle = "#0b1120";
                    octx.fillRect(0, 0, outC.width, outC.height);
                    octx.drawImage(v, (outC.width - dw) / 2, (outC.height - dh) / 2, dw, dh);
                    bestData = outC.toDataURL("image/jpeg", 0.82);
                  }
                } catch (_) {}
              }
              done({ poster: bestData, duration: dur });
            }, { once: true });
            v.src = url;
          });
          const next = vlibQueue.then(job, job);
          vlibQueue = next.catch(() => {});
          return next;
        };

        /* EDLER CLEAN&GO MEDIA-PLAYER IM MODAL (MIT SMART-VORSCHAU & BIBLIOTHEK-SCHNELLWECHSEL) */
        const openVlibMediaPlayer = (resolvedList, startIdx) => {
          if (!resolvedList.length) return;
          let curIdx = Math.max(0, Math.min(resolvedList.length - 1, Number(startIdx) || 0));
          const lg = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
          const PL = {
            de: { play: "Play / Pause", mute: "Ton an / aus", dn: "Leiser", up: "Lauter", spd: "Tempo", fs: "Vollbild", muted: "\uD83D\uDD07 Stumm" },
            tr: { play: "Oynat / Duraklat", mute: "Ses a\u00E7 / kapat", dn: "Sesi azalt", up: "Sesi art\u0131r", spd: "H\u0131z", fs: "Tam ekran", muted: "\uD83D\uDD07 Sessiz" },
            en: { play: "Play / Pause", mute: "Mute / Unmute", dn: "Volume down", up: "Volume up", spd: "Speed", fs: "Fullscreen", muted: "\uD83D\uDD07 Muted" }
          }[lg] || { play: "Play / Pause", mute: "Ton an / aus", dn: "Leiser", up: "Lauter", spd: "Tempo", fs: "Vollbild", muted: "\uD83D\uDD07 Stumm" };

          const pauseOthers = () => {
            const hv = $("#hvVideo"); if (hv && !hv.paused) { try { hv.pause(); } catch (_) {} }
            const ma = $("#cgMusicAudioEl"); if (ma && !ma.paused) { try { ma.pause(); } catch (_) {} }
          };
          pauseOthers();

          const titleEl = $("#cgLightboxTitle");
          const bodyEl  = $("#cgLightboxBody");
          if (!bodyEl) return;
          if (titleEl) titleEl.textContent = resolvedList[curIdx].title || "Clean&Go Video";

          const stripHtml = resolvedList.length > 1
            ? `<div class="cg-vlib-pstrip" id="cgVlibPStrip">${resolvedList.map((v, i) => `
                <button type="button" class="cg-vlib-pmini ${i === curIdx ? "is-active" : ""}" data-vpidx="${i}">
                  <span class="cg-vlib-pmthumb">${v.poster ? `<img src="${v.poster}" alt="">` : `<span class="cg-vlib-pmph">\uD83C\uDFAC</span>`}</span>
                  <span class="cg-vlib-pmtxt">${escHtml(v.title || ("Video " + (i + 1)))}</span>
                </button>
              `).join("")}</div>`
            : "";

          bodyEl.innerHTML = `
            <div class="cg-lbp-wrap" id="cgLbPlayer">
              <div class="cg-lbp-stage" id="cgLbStage">
                <video id="cgLbVid" playsinline preload="auto"></video>
                <button type="button" class="cg-lbp-cplay" id="cgLbCPlay" aria-label="Play">${VLIB_ICO_PLAY}</button>
                <div class="cg-lbp-osd" id="cgLbOsd"></div>
              </div>
              <div class="cg-lbp-ctrl">
                <div class="cg-lbp-seekrow">
                  <span class="cg-lbp-time" id="cgLbCur">0:00</span>
                  <input type="range" class="cg-lbp-seek" id="cgLbSeek" min="0" max="100" step="0.1" value="0" aria-label="Position">
                  <span class="cg-lbp-time is-r" id="cgLbDur">0:00</span>
                </div>
                <div class="cg-lbp-btnrow">
                  <div class="cg-lbp-grp">
                    <button type="button" class="cg-lbp-btn" id="cgLbBack" data-cg-tip="\u22125s">\u23EA</button>
                    <button type="button" class="cg-lbp-btn is-play" id="cgLbPlay" data-cg-tip="${PL.play}">${VLIB_ICO_PLAY}</button>
                    <button type="button" class="cg-lbp-btn" id="cgLbFwd" data-cg-tip="+5s">\u23E9</button>
                  </div>
                  <div class="cg-lbp-volbox">
                    <button type="button" class="cg-lbp-btn" id="cgLbMute" data-cg-tip="${PL.mute}">${VLIB_ICO_VOL}</button>
                    <button type="button" class="cg-lbp-btn" id="cgLbVolDn" data-cg-tip="${PL.dn}">\u2212</button>
                    <div class="cg-lbp-volstat"><span class="cg-lbp-volpct" id="cgLbVolPct">80%</span><span class="cg-lbp-volbar"><i id="cgLbVolFill" style="width:80%"></i></span></div>
                    <button type="button" class="cg-lbp-btn" id="cgLbVolUp" data-cg-tip="${PL.up}">+</button>
                  </div>
                  <div class="cg-lbp-grp">
                    <button type="button" class="cg-lbp-btn" id="cgLbSpd" data-cg-tip="${PL.spd}">1.0\u00D7</button>
                    <button type="button" class="cg-lbp-btn" id="cgLbFs" data-cg-tip="${PL.fs}">${VLIB_ICO_FS}</button>
                  </div>
                </div>
              </div>
              ${stripHtml}
            </div>
          `;

          const stage = $("#cgLbStage"), vid = $("#cgLbVid"), cplay = $("#cgLbCPlay"), playB = $("#cgLbPlay");
          const seek = $("#cgLbSeek"), curEl = $("#cgLbCur"), durEl = $("#cgLbDur");
          const muteB = $("#cgLbMute"), pctEl = $("#cgLbVolPct"), fillE = $("#cgLbVolFill"), spdB = $("#cgLbSpd"), osd = $("#cgLbOsd");
          const speeds = [1, 1.25, 1.5, 0.75]; let spdIdx = 0;

          const flashOsd = (txt) => {
            if (!osd) return;
            osd.textContent = txt; osd.classList.add("is-show");
            if (vlibOsdTimer) clearTimeout(vlibOsdTimer);
            vlibOsdTimer = setTimeout(() => osd.classList.remove("is-show"), 850);
          };
          const syncPlay = () => {
            const playing = !!(vid && !vid.paused && !vid.ended);
            stage?.classList.toggle("is-playing", playing);
            if (playB) playB.innerHTML = playing ? VLIB_ICO_PAUSE : VLIB_ICO_PLAY;
            if (cplay) cplay.innerHTML = playing ? VLIB_ICO_PAUSE : VLIB_ICO_PLAY;
          };
          const syncVol = () => {
            const pct = (!vid || vid.muted) ? 0 : Math.round((vid.volume || 0) * 100);
            if (pctEl) pctEl.textContent = pct + "%";
            if (fillE) fillE.style.width = pct + "%";
            if (muteB) muteB.innerHTML = (pct === 0) ? VLIB_ICO_MUTE : VLIB_ICO_VOL;
          };
          const loadPlayerIdx = (i, autoplay) => {
            curIdx = i;
            const it = resolvedList[curIdx];
            if (!it || !vid) return;
            if (titleEl) titleEl.textContent = it.title || "Clean&Go Video";
            const cached = window.__cgV236PosterMem[it.cacheKey];
            const pUrl = (cached && cached.poster) || it.poster || "";
            if (pUrl) vid.setAttribute("poster", pUrl); else vid.removeAttribute("poster");
            vid.src = it.url;
            vid.volume = (vid.volume > 0 ? vid.volume : 0.8);
            vid.playbackRate = speeds[spdIdx];
            if (seek) { seek.value = "0"; seek.style.setProperty("--p", "0%"); }
            if (curEl) curEl.textContent = "0:00";
            if (durEl) durEl.textContent = (cached && cached.duration) ? vlibFmtTime(cached.duration) : "0:00";
            $$("#cgVlibPStrip .cg-vlib-pmini").forEach((b) => b.classList.toggle("is-active", Number(b.dataset.vpidx) === curIdx));
            syncVol(); syncPlay();
            if (autoplay) { pauseOthers(); vid.play().catch(() => {}); }
          };
          const togglePlay = () => {
            if (!vid) return;
            if (vid.paused || vid.ended) { pauseOthers(); vid.play().catch(() => {}); }
            else vid.pause();
          };

          vid.volume = 0.8;
          vid.addEventListener("play", () => { pauseOthers(); syncPlay(); });
          vid.addEventListener("pause", syncPlay);
          vid.addEventListener("ended", syncPlay);
          vid.addEventListener("loadedmetadata", () => { if (durEl) durEl.textContent = vlibFmtTime(vid.duration); });
          vid.addEventListener("timeupdate", () => {
            if (!vid.duration) return;
            const p = (vid.currentTime / vid.duration) * 100;
            if (curEl) curEl.textContent = vlibFmtTime(vid.currentTime);
            if (seek) { seek.value = String(p); seek.style.setProperty("--p", p.toFixed(1) + "%"); }
          });
          vid.addEventListener("click", togglePlay);
          cplay?.addEventListener("click", (e) => { e.stopPropagation(); togglePlay(); });
          playB?.addEventListener("click", togglePlay);
          seek?.addEventListener("input", () => { if (vid.duration) { vid.currentTime = (Number(seek.value) / 100) * vid.duration; seek.style.setProperty("--p", Number(seek.value).toFixed(1) + "%"); } });
          $("#cgLbBack")?.addEventListener("click", () => { vid.currentTime = Math.max(0, (vid.currentTime || 0) - 5); flashOsd("\u23EA \u22125s"); });
          $("#cgLbFwd")?.addEventListener("click",  () => { vid.currentTime = Math.min(vid.duration || 9999, (vid.currentTime || 0) + 5); flashOsd("\u23E9 +5s"); });
          muteB?.addEventListener("click", () => { vid.muted = !vid.muted; if (!vid.muted && vid.volume === 0) vid.volume = 0.6; syncVol(); flashOsd(vid.muted ? PL.muted : ("\uD83D\uDD0A " + Math.round(vid.volume * 100) + "%")); });
          $("#cgLbVolDn")?.addEventListener("click", () => { vid.muted = false; vid.volume = Math.max(0, Math.round((vid.volume - 0.1) * 10) / 10); if (vid.volume === 0) vid.muted = true; syncVol(); flashOsd("\uD83D\uDD09 " + Math.round(vid.volume * 100) + "%"); });
          $("#cgLbVolUp")?.addEventListener("click", () => { vid.muted = false; vid.volume = Math.min(1, Math.round((vid.volume + 0.1) * 10) / 10); syncVol(); flashOsd("\uD83D\uDD0A " + Math.round(vid.volume * 100) + "%"); });
          spdB?.addEventListener("click", () => { spdIdx = (spdIdx + 1) % speeds.length; vid.playbackRate = speeds[spdIdx]; spdB.textContent = speeds[spdIdx].toFixed(2).replace(/\.00$/, ".0") + "\u00D7"; flashOsd("\u26A1 " + spdB.textContent); });
          $("#cgLbFs")?.addEventListener("click", () => {
            if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
            else if (stage && stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
            else if (vid.webkitEnterFullscreen) { try { vid.webkitEnterFullscreen(); } catch (_) {} }
          });
          $$("#cgVlibPStrip .cg-vlib-pmini").forEach((b) => b.addEventListener("click", () => loadPlayerIdx(Number(b.dataset.vpidx) || 0, true)));
          loadPlayerIdx(curIdx, true);
          openModal("cgLightboxModal");
        };

        const wireVlibSupervisorOnce = () => {
          if (vlibWired) return;
          vlibWired = true;
          $("#v74VidDirectUp")?.addEventListener("change", () => {
            setTimeout(async () => {
              await renderVideoSwitcher();
              if (typeof initHeroVideoPlayer === "function") await initHeroVideoPlayer();
              if (typeof renderGallery === "function") await renderGallery();
            }, 700);
          });
          $("#v236VidReplaceUp")?.addEventListener("change", (ev) => {
            const file = ev.target.files && ev.target.files[0];
            ev.target.value = "";
            const cur = vlibReplaceTarget;
            vlibReplaceTarget = null;
            const upIn = $("#v74VidDirectUp");
            if (!file || !cur || !upIn) return;
            const prevCount = (state.media || []).length;
            const oldSrc = cur.m.src, wasHeroMain = cur.isHeroMain, oldOrigIdx = cur.origIdx, oldTitle = cur.m.title;
            try {
              const dt = new DataTransfer(); dt.items.add(file); upIn.files = dt.files;
              upIn.dispatchEvent(new Event("change", { bubbles: true }));
            } catch (_) { return; }
            let tries = 0;
            const poll = setInterval(async () => {
              tries++;
              if ((state.media || []).length > prevCount || tries > 35) {
                clearInterval(poll);
                if ((state.media || []).length > prevCount) {
                  const added = state.media.pop();
                  if (added && added.src) {
                    if (wasHeroMain && state.brand?.heroVideo) { state.brand.heroVideo.src = added.src; state.brand.heroVideo.title = oldTitle || added.title; }
                    if (oldOrigIdx >= 0 && state.media[oldOrigIdx]) state.media[oldOrigIdx].src = added.src;
                    else if (!wasHeroMain) state.media.push({ ...added, title: oldTitle || added.title });
                    if (oldSrc) {
                      state.deletedMediaSrcs = Array.isArray(state.deletedMediaSrcs) ? state.deletedMediaSrcs : [];
                      if (!state.deletedMediaSrcs.includes(oldSrc)) state.deletedMediaSrcs.push(oldSrc);
                    }
                    saveVideoVault(); saveState();
                    await renderVideoSwitcher();
                    if (typeof initHeroVideoPlayer === "function") await initHeroVideoPlayer();
                    if (typeof renderGallery === "function") await renderGallery();
                    if (typeof showToast === "function") showToast("\u2705 Video erfolgreich ersetzt!");
                  }
                }
              }
            }, 180);
          });
        };

        const renderVideoSwitcher = async () => {
          wireVlibSupervisorOnce();
          const vids = getVideoEntries();
          const gridEl = $("#cgVidLibGrid");
          const cntEl  = $("#cgVidCountBadge");
          if (!gridEl) return;

          const lg = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
          const VL = {
            de: { cnt: (n) => n === 1 ? "1 Video" : `${n} Videos`, tag: (i) => `Video ${i + 1}`, empty: "Noch keine Firmenvideos vorhanden.", playHint: "Im Media Player abspielen" },
            tr: { cnt: (n) => `${n} Video`, tag: (i) => `Video ${i + 1}`, empty: "Hen\u00FCz tan\u0131t\u0131m videosu yok.", playHint: "Oynat\u0131c\u0131da izle" },
            en: { cnt: (n) => n === 1 ? "1 Video" : `${n} Videos`, tag: (i) => `Video ${i + 1}`, empty: "No company videos available yet.", playHint: "Play in Media Player" }
          }[lg] || { cnt: (n) => n === 1 ? "1 Video" : `${n} Videos`, tag: (i) => `Video ${i + 1}`, empty: "Noch keine Firmenvideos vorhanden.", playHint: "Im Media Player abspielen" };

          if (cntEl) cntEl.textContent = VL.cnt(vids.length);

          if (!vids.length) {
            gridEl.innerHTML = `<div class="vid-empty-box" style="grid-column:1/-1">${VL.empty}</div>`;
            return;
          }

          const pubMap = vlibReadHeroPub();
          const resolved = await Promise.all(vids.map(async (entry, idx) => {
            const url = await resolveMediaSrc(entry.m.src);
            const cacheKey = vlibHash(entry.m.src);
            const cached = window.__cgV236PosterMem[cacheKey] || (typeof window.__cgV288StaticPosterFor === "function" ? window.__cgV288StaticPosterFor(entry.m.src) : null); if (cached && !window.__cgV236PosterMem[cacheKey]) window.__cgV236PosterMem[cacheKey] = cached;
            return {
              entry, idx, url, cacheKey,
              title: entry.m.title || ("Video " + (idx + 1)),
              inHero: pubMap[entry.m.src] !== false,
              poster: cached ? cached.poster : "",
              duration: cached ? cached.duration : 0
            };
          }));

          gridEl.innerHTML = resolved.map((it) => `
            <article class="cg-vlib-card" data-vlidx="${it.idx}" data-cg-tip="${escHtml(VL.playHint)}">
              <div class="cg-vlib-thumb ${it.poster ? "is-ready" : "is-loading"}">
                <img class="cg-vlib-poster" src="${it.poster || ""}" alt="${escHtml(it.title)}" ${it.poster ? "" : "style=\"opacity:0\""}>
                <span class="cg-vlib-dur" ${it.duration ? "" : "style=\"display:none\""}>${it.duration ? vlibFmtTime(it.duration) : ""}</span>
                <span class="cg-vlib-play" aria-hidden="true">${VLIB_ICO_PLAY}</span>
              </div>
              <div class="cg-vlib-body">
                <div class="cg-vlib-title">${escHtml(it.title)}</div>
                <div class="cg-vlib-sub"><span class="cg-vlib-tag">${VL.tag(it.idx)}</span></div>
              </div>
              <div class="cg-v236-card-sup" aria-label="Supervisor Aktionen">
                <button type="button" class="cg-vlib-sbtn ${it.inHero ? "is-on" : ""}" data-sup-act="hero" data-vlidx="${it.idx}" title="Im Hero ein-/ausblenden">\uD83D\uDCFA ${it.inHero ? "Hero" : "Nur hier"}</button>
                <button type="button" class="cg-vlib-sbtn" data-sup-act="replace" data-vlidx="${it.idx}" title="Video ersetzen">\uD83D\uDD04</button>
                <button type="button" class="cg-vlib-sbtn" data-sup-act="rename" data-vlidx="${it.idx}" title="Name \u00E4ndern">\u270E</button>
                <button type="button" class="cg-vlib-sbtn is-del" data-sup-act="delete" data-vlidx="${it.idx}" title="Dauerhaft l\u00F6schen">\uD83D\uDDD1\uFE0F</button>
              </div>
            </article>
          `).join("");

          /* Klick auf Minikaestchen -> oeffnet direkt im Clean&Go Media-Player */
          $$(".cg-vlib-card", gridEl).forEach((card) => {
            card.addEventListener("click", (e) => {
              if (e.target.closest(".cg-v236-card-sup")) return;
              const i = Number(card.dataset.vlidx) || 0;
              openVlibMediaPlayer(resolved, i);
            });
          });

          /* Supervisor-Aktionen pro Minikaestchen (nur sichtbar im Supervisor-Modus!) */
          $$("[data-sup-act]", gridEl).forEach((btn) => {
            btn.addEventListener("click", async (e) => {
              e.preventDefault(); e.stopPropagation();
              const act = btn.dataset.supAct;
              const it = resolved[Number(btn.dataset.vlidx)];
              if (!it) return;
              const cur = it.entry;
              if (act === "hero") {
                const m = vlibReadHeroPub();
                const nextOn = (m[cur.m.src] === false) ? true : false;
                m[cur.m.src] = nextOn; vlibSaveHeroPub(m);
                if (typeof initHeroVideoPlayer === "function") await initHeroVideoPlayer();
                await renderVideoSwitcher();
                if (typeof showToast === "function") showToast(nextOn ? "\u2705 Video l\u00E4uft jetzt auch oben im Hero" : "\uD83D\uDCDA Video bleibt nur in der Videobibliothek");
              } else if (act === "replace") {
                vlibReplaceTarget = cur;
                $("#v236VidReplaceUp")?.click();
              } else if (act === "rename") {
                const nextName = prompt("Neuer Videoname:", cur.m.title || "");
                if (nextName === null || !nextName.trim()) return;
                const clean = nextName.trim();
                if (cur.isHeroMain && state.brand?.heroVideo) state.brand.heroVideo.title = clean;
                if (cur.origIdx >= 0 && state.media?.[cur.origIdx]) state.media[cur.origIdx].title = clean;
                saveVideoVault(); saveState();
                await renderVideoSwitcher();
                if (typeof initHeroVideoPlayer === "function") await initHeroVideoPlayer();
                if (typeof renderGallery === "function") await renderGallery();
                if (typeof showToast === "function") showToast("\u2705 Videoname ge\u00E4ndert: " + clean);
              } else if (act === "delete") {
                if (!confirm("Video \u201E" + (cur.m.title || "Video") + "\u201C dauerhaft aus der Bibliothek l\u00F6schen?")) return;
                const delSrc = cur.m.src;
                state.deletedMediaSrcs = Array.isArray(state.deletedMediaSrcs) ? state.deletedMediaSrcs : [];
                if (delSrc && !state.deletedMediaSrcs.includes(delSrc)) state.deletedMediaSrcs.push(delSrc);
                if (cur.isHeroMain && state.brand?.heroVideo) state.brand.heroVideo.src = "";
                state.media = (state.media || []).filter((x) => !(x && x.type === "video" && String(x.src || "").trim() === delSrc));
                saveVideoVault(); saveState();
                if (typeof renderSupervisorUI === "function") renderSupervisorUI();
                await renderVideoSwitcher();
                if (typeof renderGallery === "function") await renderGallery();
                if (typeof initHeroVideoPlayer === "function") await initHeroVideoPlayer();
                if (typeof showToast === "function") showToast("\uD83D\uDDD1\uFE0F Video dauerhaft gel\u00F6scht");
              }
            });
          });

          /* Smart-Vorschau asynchron & ressourcenschonend fuer alle noch nicht gecachten Videos laden */
          resolved.forEach((it) => {
            if (!it.url || it.poster) return;
            extractSmartPosterQueued(it.url, it.cacheKey).then((res) => {
              if (!res) return;
              it.poster = res.poster || "";
              it.duration = res.duration || 0;
              const card = gridEl.querySelector(`.cg-vlib-card[data-vlidx="${it.idx}"]`);
              if (!card) return;
              const th = card.querySelector(".cg-vlib-thumb");
              const img = card.querySelector(".cg-vlib-poster");
              const dur = card.querySelector(".cg-vlib-dur");
              if (img && res.poster) { img.src = res.poster; img.style.opacity = "1"; }
              if (th) { th.classList.remove("is-loading"); th.classList.add("is-ready"); }
              if (dur && res.duration > 0) { dur.textContent = vlibFmtTime(res.duration); dur.style.display = "inline-flex"; }
            });
          });
        };
        window.__cgRenderFirmVideos = renderVideoSwitcher;

        const switchErgebnisseMode = (mode) => {
          activeMediaTabMode = (mode === "videos") ? "videos" : "photos";
          $$("[data-v74mode]", mediaFilterBar).forEach((b) => {
            b.classList.toggle("is-active", b.dataset.v74mode === activeMediaTabMode);
          });
          $("#cgPhotosView")?.classList.toggle("is-hidden", activeMediaTabMode !== "photos");
          $("#cgVideosView")?.classList.toggle("is-hidden", activeMediaTabMode !== "videos");
          if (activeMediaTabMode === "videos") {
            renderVideoSwitcher();
          } else {
            const vidEl = $("#cgMainVidPlayer");
            if (vidEl) { try { vidEl.pause(); } catch (_) {} }
          }
        };

        $$("[data-v74mode]", mediaFilterBar).forEach((btn) => btn.addEventListener("click", () => {
          switchErgebnisseMode(btn.dataset.v74mode);
        }));

        // ================= v99.0 ULTRA: SCHWEBENDER TRANSPARENTER MINI-MUSIK-KREIS + HYBRID CLOUD =================
        const CLOUD_SECRETS_KEY = "cg_cloud_secrets_v84";
        const PILL_POS_KEY = "cg_music_orb_pos_v85";

        const loadCloudSecrets = () => {
          try { return JSON.parse(localStorage.getItem(CLOUD_SECRETS_KEY) || "{}"); }
          catch (_) { return {}; }
        };
        const saveCloudSecrets = (obj) => {
          try { localStorage.setItem(CLOUD_SECRETS_KEY, JSON.stringify(obj || {})); } catch (_) {}
        };

        const ensureMusicPlaylistsInit = () => {
          state.media = state.media || [];
          // Einmalige Bereinigung v86: Alten Standard-Platzhalter "Berlin_im_Takt.mp3" entfernen, damit kein Audio ohne Supervisor-Upload steht!
          if (!state.musicCleanV86) {
            state.media = state.media.filter((m) => !(m && m.type === "audio" && /^\.?\/?(assets\/audio\/|audio\/)?Berlin[_%20 ]*im[_%20 ]*Takt\.mp3$/i.test(String(m.src || "").trim())));
            state.musicCleanV86 = true;
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
          }
          if (!Array.isArray(state.musicPlaylists) || !state.musicPlaylists.length) {
            state.musicPlaylists = [{ id: "pl_default", name: "Clean&Go Berlin" }];
          }
          state.musicSettings = Object.assign({
            publicVisible: true,
            cloudProvider: "github",
            github: { owner: "", repo: "", branch: "main", folder: "assets/audio" },
            firebase: { bucket: "", folder: "cleango-music" }
          }, state.musicSettings || {});
          state.musicSettings.github = Object.assign({ owner: "", repo: "", branch: "main", folder: "assets/audio" }, state.musicSettings.github || {});
          state.musicSettings.firebase = Object.assign({ bucket: "", folder: "cleango-music" }, state.musicSettings.firebase || {});

          const defPlId = state.musicPlaylists[0].id;
          const validIds = new Set(state.musicPlaylists.map((p) => p.id));
          state.media.forEach((m) => {
            if (m && m.type === "audio") {
              if (!m.playlistId || !validIds.has(m.playlistId)) m.playlistId = defPlId;
              if (!m.scope) {
                m.scope = String(m.src || "").startsWith("idb:") ? "preview" : "live";
              }
            }
          });
        };
        ensureMusicPlaylistsInit();

        const isTrackLive = (m) => !!(m && m.type === "audio" && m.src && m.scope === "live");

        let activeMusicPlId = state.musicPlaylists[0].id;
        let activeMusicTabIdx = 0;
        let musicSrcQueue = [];
        let musicSrcQueueIdx = 0;
        let musicPlayMode = "playlist"; // "playlist" | "one" | "shuffle" | "off"

        const getAudioEntries = (plId = activeMusicPlId, onlyLive = !supervisorUnlocked) => {
          ensureMusicPlaylistsInit();
          const list = [];
          (state.media || []).forEach((m, origIdx) => {
            if (!m || m.type !== "audio" || !m.src) return;
            if (onlyLive && !isTrackLive(m)) return;
            if (plId && m.playlistId !== plId) return;
            list.push({ m, origIdx });
          });
          return list;
        };

        const getAllAudioEntries = (onlyLive = !supervisorUnlocked) => getAudioEntries(null, onlyLive);

        const musicDock = $("#cgMusicDock");
        const musicOrb = $("#cgMusicOrb");
        const musicPopover = $("#cgMusicPopover");
        const musicEl = $("#cgMusicAudioEl");
        const musicStudio = $("#cgMusicStudio");
        const musicPlayBtn = $("#cgMusicPlayBtn");
        const musicSeek = $("#cgMusicSeek");
        const musicVol = $("#cgMusicVol");
        const musicMuteBtn = $("#cgMusicMuteBtn");
        const musicLoopBtn = $("#cgMusicLoopBtn");
        const musicStateLbl = $("#cgMusicStateLbl");
        const musicCurTime = $("#cgMusicCurTime");
        const musicDurTime = $("#cgMusicDurTime");
        const musicScopeBadge = $("#cgMusicScopeBadge");
        const musicPreviewDot = $("#cgMusicPillPreviewDot");

        const paintRangeFill = (inp, pct) => {
          if (!inp) return;
          const p = Math.max(0, Math.min(100, Number(pct) || 0));
          inp.style.setProperty("--ms-fill", p.toFixed(1) + "%");
        };

        const positionMusicPopover = () => {
          if (!musicDock || !musicOrb || !musicPopover) return;
          const rect = musicOrb.getBoundingClientRect();
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const openUp = rect.top > vh * 0.44;
          const openRight = rect.left < vw * 0.5;
          musicDock.classList.toggle("pop-up", openUp);
          musicDock.classList.toggle("pop-down", !openUp);
          musicDock.classList.toggle("pop-right", openRight);
          musicDock.classList.toggle("pop-left", !openRight);
        };

        const openMusicPopover = () => {
          if (!musicDock || !musicPopover) return;
          positionMusicPopover();
          musicDock.classList.add("is-open");
          musicPopover.setAttribute("aria-hidden", "false");
          ensureModalHistory();
        };

        const closeMusicPopover = () => {
          if (!musicDock || !musicPopover) return;
          if (!musicDock.classList.contains("is-open")) return;
          musicDock.classList.remove("is-open");
          musicPopover.setAttribute("aria-hidden", "true");
          releaseModalHistoryIfEmpty();
        };
        window.__cgCloseMusicPopover = closeMusicPopover;

        // Sichtbarkeit: Besucher sehen den Mini-Kreis nur wenn Supervisor mind. 1 Live-Song bereitgestellt & aktiviert hat; Supervisor immer!
        const updateMusicDockVisibility = () => {
          ensureMusicPlaylistsInit();
          if (!musicDock) return;
          const liveTracks = getAllAudioEntries(true);
          const allTracks = getAllAudioEntries(false);
          const hasPreview = allTracks.some((e) => !isTrackLive(e.m));
          const showDock = supervisorUnlocked
            ? true
            : (state.musicSettings.publicVisible !== false && liveTracks.length > 0);
          musicDock.classList.toggle("is-hidden", !showDock);
          if (!showDock) {
            musicDock.classList.remove("is-open");
            if (musicEl && !musicEl.paused) { try { musicEl.pause(); } catch (_) {} }
          }
          if (musicPreviewDot) {
            musicPreviewDot.classList.toggle("is-on", supervisorUnlocked && hasPreview);
          }
        };

        // ---- DRAG & EDGE-SNAP FUER DEN MINI-KREIS (100% KLICKBAR + KEIN UEBERLAPPEN BEIM START!) ----
        const applySavedOrbPos = () => {
          if (!musicDock) return;
          let saved = null;
          try { saved = JSON.parse(localStorage.getItem(PILL_POS_KEY) || "null"); } catch (_) {}
          if (!saved || typeof saved.topRatio !== "number") {
            // Standard-Startposition rein ueber CSS (exaktes Spiegelbild zu .mob-top-orb rechts -> 0% Ueberlappung mit Flow-Dock!)
            musicDock.dataset.side = "left";
            musicDock.style.left = "";
            musicDock.style.right = "";
            musicDock.style.top = "";
            musicDock.style.bottom = "";
            return;
          }
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const isMob = vw <= 768;
          const minTop = isMob ? 66 : 78;
          const safeBottom = isMob ? 116 : 58;
          const side = saved.side === "right" ? "right" : "left";
          const topPx = Math.max(minTop, Math.min(vh - safeBottom, Math.round(saved.topRatio * vh)));
          musicDock.dataset.side = side;
          musicDock.style.top = topPx + "px";
          musicDock.style.bottom = "auto";
          if (side === "left") {
            musicDock.style.left = (isMob ? 12 : 16) + "px";
            musicDock.style.right = "auto";
          } else {
            musicDock.style.right = (isMob ? 12 : 16) + "px";
            musicDock.style.left = "auto";
          }
        };
        applySavedOrbPos();
        window.addEventListener("resize", () => {
          applySavedOrbPos();
          if (musicDock?.classList.contains("is-open")) positionMusicPopover();
        });

        let orbSuppressClick = false;
        if (musicOrb && musicDock) {
          let activePid = null;
          let moved = false;
          let startX = 0, startY = 0, origLeft = 0, origTop = 0;

          const onWinMove = (ev) => {
            if (activePid === null || ev.pointerId !== activePid) return;
            const dx = ev.clientX - startX;
            const dy = ev.clientY - startY;
            if (!moved && Math.hypot(dx, dy) < 8) return;
            if (!moved) {
              moved = true;
              musicDock.classList.add("is-dragging");
              if (musicDock.classList.contains("is-open")) closeMusicPopover();
            }
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const isMob = vw <= 768;
            const sz = musicOrb.offsetWidth || 38;
            const minTop = isMob ? 64 : 74;
            const maxTop = vh - (isMob ? 114 : 20) - sz;
            const nx = Math.max(8, Math.min(vw - sz - 8, origLeft + dx));
            const ny = Math.max(minTop, Math.min(maxTop, origTop + dy));
            musicDock.style.left = nx + "px";
            musicDock.style.right = "auto";
            musicDock.style.top = ny + "px";
            musicDock.style.bottom = "auto";
          };

          const onWinUp = (ev) => {
            if (activePid === null || ev.pointerId !== activePid) return;
            activePid = null;
            window.removeEventListener("pointermove", onWinMove);
            window.removeEventListener("pointerup", onWinUp);
            window.removeEventListener("pointercancel", onWinUp);
            musicDock.classList.remove("is-dragging");
            if (moved) {
              orbSuppressClick = true;
              setTimeout(() => { orbSuppressClick = false; }, 180);
              const r = musicDock.getBoundingClientRect();
              const vw = window.innerWidth;
              const vh = window.innerHeight;
              const isMob = vw <= 768;
              const side = (r.left + r.width / 2) < (vw / 2) ? "left" : "right";
              const edge = isMob ? 12 : 16;
              musicDock.dataset.side = side;
              if (side === "left") {
                musicDock.style.left = edge + "px";
                musicDock.style.right = "auto";
              } else {
                musicDock.style.right = edge + "px";
                musicDock.style.left = "auto";
              }
              try {
                localStorage.setItem(PILL_POS_KEY, JSON.stringify({
                  side,
                  topRatio: Math.max(0.08, Math.min(0.88, r.top / vh))
                }));
              } catch (_) {}
            }
          };

          musicOrb.addEventListener("pointerdown", (ev) => {
            if (ev.button !== undefined && ev.button !== 0) return;
            activePid = ev.pointerId;
            moved = false;
            const r = musicDock.getBoundingClientRect();
            startX = ev.clientX;
            startY = ev.clientY;
            origLeft = r.left;
            origTop = r.top;
            window.addEventListener("pointermove", onWinMove, { passive: true });
            window.addEventListener("pointerup", onWinUp);
            window.addEventListener("pointercancel", onWinUp);
          });

          musicOrb.addEventListener("click", (ev) => {
            ev.stopPropagation();
            if (orbSuppressClick) return;
            if (musicDock.classList.contains("is-open")) closeMusicPopover();
            else openMusicPopover();
          });
        }

        $("#cgMusicPopClose")?.addEventListener("click", (e) => { e.stopPropagation(); closeMusicPopover(); });
        $("#cgMusicPopCloseEmpty")?.addEventListener("click", (e) => { e.stopPropagation(); closeMusicPopover(); });
        $("#cgMusicEmptyCloudBtn")?.addEventListener("click", (e) => {
          e.stopPropagation();
          $("#v83MusicOpenMgrBtn")?.click();
        });
        const musicVolToggleBtn = $("#cgMusicVolToggleBtn");
        const musicVolRow = $("#cgMusicVolRow");
        musicVolToggleBtn?.addEventListener("click", (e) => {
          e.stopPropagation();
          const isOpen = musicVolRow?.classList.toggle("is-open");
          musicVolToggleBtn.classList.toggle("is-on", !!isOpen);
        });
        document.addEventListener("click", (e) => {
          if (!musicDock?.classList.contains("is-open")) return;
          if (e.target.closest("#cgMusicDock") || e.target.closest("#cgStyleInspector") || e.target.closest(".cg-modal")) return;
          closeMusicPopover();
        });

        const SVG_PLAY = `<svg viewBox="0 0 24 24" class="cg-ms-play-svg"><polygon points="7 4 20 12 7 20 7 4" fill="currentColor" stroke="none"/></svg>`;
        const SVG_PAUSE = `<svg viewBox="0 0 24 24" class="cg-ms-play-svg"><rect x="6" y="4" width="4" height="16" rx="1.2" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1.2" fill="currentColor" stroke="none"/></svg>`;
        const SVG_VOL_ON = `<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4"/></svg>`;
        const SVG_VOL_OFF = `<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`;
        const modeIconMap = {
          playlist: `<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
          one: `<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/><path d="M11 10.5l1.5-1v5"/></svg>`,
          shuffle: `<svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
          off: `<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>`
        };
        const modeTitleMap = {
          playlist: "Playlist-Schleife aktiv",
          one: "Einzelner Titel wiederholen",
          shuffle: "Zufallswiedergabe aktiv",
          off: "Ohne Wiederholung"
        };

        const syncMusicUI = () => {
          if (!musicEl) return;
          const tracks = getAudioEntries(activeMusicPlId);
          const hasTrack = tracks.length > 0 && !!musicEl.getAttribute("src");
          const playing = hasTrack && !musicEl.paused && !musicEl.ended;
          musicStudio?.classList.toggle("is-playing", playing);
          musicDock?.classList.toggle("is-playing", playing);
          musicStudio?.classList.toggle("is-empty-pl", !tracks.length);
          if (musicPlayBtn) {
            musicPlayBtn.innerHTML = playing ? SVG_PAUSE : SVG_PLAY;
            musicPlayBtn.disabled = !tracks.length;
          }
          if (musicLoopBtn) {
            musicLoopBtn.innerHTML = modeIconMap[musicPlayMode] || modeIconMap.playlist;
            musicLoopBtn.title = modeTitleMap[musicPlayMode] || "Wiedergabemodus";
            musicLoopBtn.classList.toggle("is-on", musicPlayMode !== "off");
          }
          const isMuted = (musicEl.muted || musicEl.volume === 0);
          if (musicMuteBtn) musicMuteBtn.innerHTML = isMuted ? SVG_VOL_OFF : SVG_VOL_ON;
          if (musicVolToggleBtn) musicVolToggleBtn.innerHTML = isMuted ? SVG_VOL_OFF : SVG_VOL_ON;
          const pct = Math.round((musicEl.muted ? 0 : musicEl.volume) * 100);
          if (musicVol) { musicVol.value = String(pct); paintRangeFill(musicVol, pct); }
          if (musicStateLbl && !musicStateLbl.dataset.err) {
            if (!tracks.length) {
              musicStateLbl.textContent = supervisorUnlocked ? "Noch keine Musik · Upload nutzen" : "Keine Musik";
            } else {
              musicStateLbl.textContent = playing
                ? (musicPlayMode === "one" ? "Läuft · Titel-Schleife" : (musicPlayMode === "shuffle" ? "Läuft · Zufall" : "Läuft"))
                : (musicEl.currentTime > 0 ? "Pausiert" : "Bereit");
            }
          }
          $$(".cg-ms-track", $("#cgMusicTabs")).forEach((row) => {
            const isCur = Number(row.dataset.mtab) === activeMusicTabIdx;
            row.classList.toggle("is-active", isCur);
            row.classList.toggle("is-playing", isCur && playing);
          });
          const activeTrack = tracks[activeMusicTabIdx];
          const liveToggleInline = $("#v87MusicToggleLiveBtn");
          if (musicScopeBadge) {
            if (supervisorUnlocked && activeTrack) {
              const live = isTrackLive(activeTrack.m);
              musicScopeBadge.textContent = live ? "🌐 LIVE" : "👁 VORSCHAU";
              musicScopeBadge.className = "cg-mpop-scope-badge " + (live ? "is-live" : "is-preview");
              if (liveToggleInline) {
                liveToggleInline.disabled = false;
                liveToggleInline.classList.toggle("is-is-live", live);
                liveToggleInline.textContent = live ? "✓ Live" : "🚀 Live";
                liveToggleInline.title = live ? "Veröffentlicht (klicken für Vorschau)" : "Dieses Audio jetzt veröffentlichen";
              }
            } else {
              musicScopeBadge.textContent = "";
              musicScopeBadge.className = "cg-mpop-scope-badge";
              if (liveToggleInline) {
                liveToggleInline.disabled = true;
                liveToggleInline.classList.remove("is-is-live");
                liveToggleInline.textContent = "🚀 Live";
              }
            }
          }
          $$("[data-sup-mplay]", $("#supMusicList")).forEach((b) => {
            const oi = Number(b.dataset.supMplay);
            const isThis = activeTrack && activeTrack.origIdx === oi && playing;
            b.textContent = isThis ? "❚❚" : "▶";
            b.classList.toggle("is-playing", isThis);
          });
        };

        const loadMusicTrackSrc = async (src, forceReload = false) => {
          if (!musicEl) return;
          if (musicStateLbl) delete musicStateLbl.dataset.err;
          if (!src) {
            try { musicEl.pause(); } catch (_) {}
            musicEl.removeAttribute("src");
            musicEl.dataset.loadedTrack = "";
            if (musicCurTime) musicCurTime.textContent = "0:00";
            if (musicDurTime) musicDurTime.textContent = "0:00";
            if (musicSeek) { musicSeek.value = "0"; paintRangeFill(musicSeek, 0); }
            syncMusicUI();
            return;
          }
          const resolved = await resolveMediaSrc(src);
          musicSrcQueue = [resolved];
          musicSrcQueueIdx = 0;
          const firstUrl = musicSrcQueue[musicSrcQueueIdx++];
          if (forceReload || musicEl.dataset.loadedTrack !== src) {
            musicEl.src = firstUrl || "";
            musicEl.dataset.loadedTrack = src || "";
            musicEl.loop = (musicPlayMode === "one");
            musicEl.volume = Math.max(0, Math.min(1, Number(musicVol?.value || 65) / 100));
            if (musicCurTime) musicCurTime.textContent = "0:00";
            if (musicDurTime) musicDurTime.textContent = "0:00";
            if (musicSeek) { musicSeek.value = "0"; paintRangeFill(musicSeek, 0); }
            musicEl.load();
          }
          syncMusicUI();
        };

        const deleteMusicTrackByOrigIdx = async (origIdx) => {
          const it = state.media[origIdx];
          if (!it || it.type !== "audio") return;
          const wasCur = getAudioEntries(activeMusicPlId, false)[activeMusicTabIdx]?.origIdx === origIdx;
          if (wasCur && musicEl) { try { musicEl.pause(); } catch (_) {} }
          if (it.src?.startsWith("idb:")) {
            try { await idbDelete(it.src.slice(4)); } catch (_) {}
            blobUrlCache.delete(it.src);
          }
          state.media.splice(origIdx, 1);
          state.musicUserManaged = true;
          saveState();
          await renderMusicSwitcher(true);
          renderSupervisorMusicUI();
          renderSupervisorUI();
          showToast("Musiktitel gelöscht");
        };

        const moveMusicTrackInPlaylist = async (origIdx, dir) => {
          const list = getAudioEntries(activeMusicPlId, false);
          const pos = list.findIndex((e) => e.origIdx === origIdx);
          const swapPos = pos + dir;
          if (pos < 0 || swapPos < 0 || swapPos >= list.length) return;
          const a = list[pos].origIdx;
          const b = list[swapPos].origIdx;
          const tmp = state.media[a];
          state.media[a] = state.media[b];
          state.media[b] = tmp;
          if (activeMusicTabIdx === pos) activeMusicTabIdx = swapPos;
          else if (activeMusicTabIdx === swapPos) activeMusicTabIdx = pos;
          saveState();
          await renderMusicSwitcher();
          renderSupervisorMusicUI();
        };

        const renameMusicTrackPrompt = async (origIdx) => {
          const it = state.media[origIdx];
          if (!it) return;
          const nextTitle = prompt("Neuer Name für das Musikstück:", it.title || "");
          if (nextTitle === null) return;
          if (nextTitle.trim()) it.title = nextTitle.trim();
          const nextArtist = prompt("Untertitel / Interpret (optional, leer lassen zum Entfernen):", it.artist || "");
          if (nextArtist !== null) it.artist = nextArtist.trim();
          saveState();
          await renderMusicSwitcher();
          renderSupervisorMusicUI();
          renderSupervisorUI();
          showToast("Musikname gespeichert!");
        };

        const toggleMusicTrackScope = async (origIdx, forceLive = null) => {
          const it = state.media[origIdx];
          if (!it || it.type !== "audio") return;
          const nextLive = forceLive !== null ? !!forceLive : !isTrackLive(it);
          it.scope = nextLive ? "live" : "preview";
          if (nextLive) state.musicSettings.publicVisible = true;
          state.musicUserManaged = true;
          saveState();
          await renderMusicSwitcher();
          renderSupervisorMusicUI();
          renderSupervisorUI();
          showToast(nextLive ? `🚀 „${it.title || "Audio"}“ ist jetzt veröffentlicht (Live)!` : `👁 „${it.title || "Audio"}“ auf Vorschau (privat) gestellt`);
        };

        const uploadAudioFilesToPlaylist = async (files, plId, customTitle = "", customArtist = "", initialScope = "preview") => {
          if (!files || !files.length) return 0;
          ensureMusicPlaylistsInit();
          const targetPl = plId || activeMusicPlId || state.musicPlaylists[0].id;
          const scopeVal = initialScope === "live" ? "live" : "preview";
          let added = 0;
          for (let i = 0; i < files.length; i++) {
            const f = files[i];
            const key = "m_" + Date.now() + "_" + i + "_" + Math.random().toString(36).slice(2, 7);
            await idbPut(key, f);
            const cleanName = f.name.replace(/\.[^.]+$/, "").replace(/_/g, " ").trim();
            const title = (files.length === 1 && customTitle) ? customTitle : (customTitle ? `${customTitle} (${i + 1})` : cleanName);
            state.media.push({
              type: "audio",
              title: title || ("Titel " + (getAllAudioEntries(false).length + 1)),
              artist: customArtist || "",
              playlistId: targetPl,
              scope: scopeVal,
              fileName: f.name,
              src: "idb:" + key
            });
            added++;
          }
          if (scopeVal === "live") state.musicSettings.publicVisible = true;
          state.musicUserManaged = true;
          activeMusicPlId = targetPl;
          const plTracks = getAudioEntries(activeMusicPlId, false);
          activeMusicTabIdx = Math.max(0, plTracks.length - added);
          saveState();
          await renderMusicSwitcher(true);
          renderSupervisorMusicUI();
          renderSupervisorUI();
          return added;
        };

        const renderMusicSwitcher = async (forceReload = false) => {
          ensureMusicPlaylistsInit();
          updateMusicDockVisibility();

          const visiblePls = supervisorUnlocked
            ? state.musicPlaylists
            : state.musicPlaylists.filter((pl) => getAudioEntries(pl.id, true).length > 0);
          if (visiblePls.length && !visiblePls.some((p) => p.id === activeMusicPlId)) {
            activeMusicPlId = visiblePls[0].id;
          } else if (!state.musicPlaylists.some((p) => p.id === activeMusicPlId)) {
            activeMusicPlId = state.musicPlaylists[0].id;
          }

          const plPillsEl = $("#cgMusicPlPills");
          if (plPillsEl) {
            const showPills = visiblePls.length > 1;
            plPillsEl.classList.toggle("is-empty", !showPills);
            plPillsEl.innerHTML = showPills
              ? visiblePls.map((pl) => {
                  const cnt = getAudioEntries(pl.id).length;
                  return `<button type="button" class="cg-ms-pl-pill ${pl.id === activeMusicPlId ? "is-active" : ""}" data-mpl="${escHtml(pl.id)}">🎵 ${escHtml(pl.name)} <span>${cnt}</span></button>`;
                }).join("")
              : "";
            $$("[data-mpl]", plPillsEl).forEach((b) => b.addEventListener("click", async () => {
              const wasPlaying = musicEl && !musicEl.paused;
              activeMusicPlId = b.dataset.mpl;
              activeMusicTabIdx = 0;
              await renderMusicSwitcher(true);
              renderSupervisorMusicUI();
              if (wasPlaying && musicEl && getAudioEntries(activeMusicPlId).length) {
                musicEl.play().catch(() => {});
              }
            }));
          }

          const tracks = getAudioEntries(activeMusicPlId);
          const tabsEl = $("#cgMusicTabs");
          const titleEl = $("#cgMusicActiveTitle");
          const artistEl = $("#cgMusicActiveArtist");
          const prevBtn = $("#cgMusicPrevBtn");
          const nextBtn = $("#cgMusicNextBtn");
          const delActiveBtn = $("#v83MusicDelActiveBtn");
          const renActiveBtn = $("#v81MusicRenameBtn");
          if (!tabsEl) return;

          if (activeMusicTabIdx >= tracks.length) activeMusicTabIdx = Math.max(0, tracks.length - 1);
          if (activeMusicTabIdx < 0) activeMusicTabIdx = 0;

          const multi = tracks.length > 1;
          if (prevBtn) prevBtn.disabled = !multi;
          if (nextBtn) nextBtn.disabled = !multi;
          if (delActiveBtn) delActiveBtn.disabled = !tracks.length;
          if (renActiveBtn) renActiveBtn.disabled = !tracks.length;

          const activePlObj = state.musicPlaylists.find((p) => p.id === activeMusicPlId) || state.musicPlaylists[0];
          tabsEl.classList.toggle("is-empty", tracks.length === 0);
          tabsEl.classList.toggle("is-single", tracks.length === 1);

          if (!tracks.length) {
            tabsEl.innerHTML = "";
            if (titleEl) {
              titleEl.textContent = supervisorUnlocked ? "Vorschau leer · Musik hochladen" : "Keine Musik";
              delete titleEl.dataset.origMidx;
            }
            if (artistEl) artistEl.textContent = "";
            await loadMusicTrackSrc("", true);
            return;
          }

          tabsEl.innerHTML =
            `<div class="cg-ms-pl-head"><span>${escHtml(activePlObj?.name || "Playlist")}</span><span>${tracks.length} Titel</span></div>` +
            tracks.map((entry, idx) => {
              const live = isTrackLive(entry.m);
              return `
              <div class="cg-ms-track ${idx === activeMusicTabIdx ? "is-active" : ""}" data-mtab="${idx}" data-orig-midx="${entry.origIdx}">
                <button type="button" class="cg-ms-track-play" data-mtab-play="${idx}" title="${escHtml(entry.m.title || "")}">
                  <span class="cg-ms-tnum">${String(idx + 1).padStart(2, "0")}</span>
                  <span class="cg-ms-tinfo">
                    <span class="cg-ms-tname" data-edit-id="music-track-${entry.origIdx}">${escHtml(entry.m.title || ("Titel " + (idx + 1)))}</span>
                    ${(entry.m.artist || (supervisorUnlocked && !live)) ? `<span class="cg-ms-tartist">${escHtml(entry.m.artist || "")}${supervisorUnlocked && !live ? (entry.m.artist ? " · " : "") + "👁 Vorschau" : ""}</span>` : ""}
                  </span>
                  <span class="cg-ms-tind" aria-hidden="true">${idx === activeMusicTabIdx ? "♪" : "▶"}</span>
                </button>
                <div class="cg-ms-track-actions" aria-label="Titel bearbeiten">
                  <button type="button" class="cg-mta-btn" data-mta-ren="${entry.origIdx}" title="Namen ändern">✎</button>
                  <button type="button" class="cg-mta-btn" data-mta-up="${entry.origIdx}" title="Nach oben" ${idx === 0 ? "disabled" : ""}>↑</button>
                  <button type="button" class="cg-mta-btn" data-mta-dn="${entry.origIdx}" title="Nach unten" ${idx === tracks.length - 1 ? "disabled" : ""}>↓</button>
                  <button type="button" class="cg-mta-btn is-del" data-mta-del="${entry.origIdx}" title="Einzeln löschen">✕</button>
                </div>
              </div>
            `;
            }).join("");

          $$("[data-mtab-play]", tabsEl).forEach((btn) => btn.addEventListener("click", async () => {
            const idx = Number(btn.dataset.mtabPlay);
            if (idx === activeMusicTabIdx && musicEl) {
              if (musicEl.paused) musicEl.play().catch(() => showToast("Audio ist nicht verfügbar", true));
              else musicEl.pause();
              return;
            }
            activeMusicTabIdx = idx;
            await renderMusicSwitcher(true);
            if (musicEl) musicEl.play().catch(() => showToast("Audio ist nicht verfügbar", true));
          }));
          $$("[data-mta-ren]", tabsEl).forEach((b) => b.addEventListener("click", (ev) => {
            ev.stopPropagation();
            renameMusicTrackPrompt(Number(b.dataset.mtaRen));
          }));
          $$("[data-mta-up]", tabsEl).forEach((b) => b.addEventListener("click", (ev) => {
            ev.stopPropagation();
            moveMusicTrackInPlaylist(Number(b.dataset.mtaUp), -1);
          }));
          $$("[data-mta-dn]", tabsEl).forEach((b) => b.addEventListener("click", (ev) => {
            ev.stopPropagation();
            moveMusicTrackInPlaylist(Number(b.dataset.mtaDn), 1);
          }));
          $$("[data-mta-del]", tabsEl).forEach((b) => b.addEventListener("click", (ev) => {
            ev.stopPropagation();
            deleteMusicTrackByOrigIdx(Number(b.dataset.mtaDel));
          }));

          const cur = tracks[activeMusicTabIdx];
          if (!cur) return;
          if (titleEl) {
            titleEl.textContent = cur.m.title || "Clean&Go Sound";
            titleEl.dataset.origMidx = String(cur.origIdx);
          }
          if (artistEl) {
            artistEl.textContent = cur.m.artist ? (cur.m.artist + " · ") : "";
          }
          await loadMusicTrackSrc(cur.m.src, forceReload);
        };

        // ---- HYBRID CLOUD-SYNC: GITHUB API + FIREBASE STORAGE REST API ----
        const setCloudProgress = (msg, isErr = false) => {
          const el = $("#supCloudProgress");
          if (!el) return;
          if (!msg) { el.style.display = "none"; el.textContent = ""; return; }
          el.style.display = "block";
          el.classList.toggle("is-err", !!isErr);
          el.textContent = msg;
        };

        const sanitizeAudioFilename = (name, idx = 0) => {
          const base = String(name || ("track_" + idx)).replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 48) || ("track_" + idx);
          const extMatch = String(name || "").match(/\.(mp3|m4a|wav|ogg|aac|flac|webm)$/i);
          const ext = extMatch ? extMatch[1].toLowerCase() : "mp3";
          return `${base}_${Date.now().toString(36)}_${idx}.${ext}`;
        };

        const blobToBase64 = (blob) => new Promise((res, rej) => {
          const r = new FileReader();
          r.onload = () => res(String(r.result || "").split(",")[1] || "");
          r.onerror = () => rej(r.error);
          r.readAsDataURL(blob);
        });

        const buildPublicManifest = () => {
          ensureMusicPlaylistsInit();
          const tracks = getAllAudioEntries(true).filter((e) => !String(e.m.src || "").startsWith("idb:")).map((e) => ({
            title: e.m.title || "Clean&Go Sound",
            artist: e.m.artist || "",
            playlistId: e.m.playlistId || state.musicPlaylists[0].id,
            src: e.m.src
          }));
          return {
            version: 1,
            updatedAt: new Date().toISOString(),
            publicVisible: state.musicSettings.publicVisible !== false,
            playlists: state.musicPlaylists.map((p) => ({ id: p.id, name: p.name })),
            tracks
          };
        };

        const applyRemoteManifest = (manifest, silent = true) => {
          if (!manifest || !Array.isArray(manifest.tracks)) return false;
          ensureMusicPlaylistsInit();
          if (typeof manifest.publicVisible === "boolean") {
            state.musicSettings.publicVisible = manifest.publicVisible;
          }
          if (Array.isArray(manifest.playlists) && manifest.playlists.length) {
            const localOnlyIds = new Set(
              state.media.filter((m) => m && m.type === "audio" && !isTrackLive(m)).map((m) => m.playlistId)
            );
            const mergedPls = manifest.playlists.map((p) => ({ id: String(p.id), name: String(p.name) }));
            state.musicPlaylists.forEach((lp) => {
              if (localOnlyIds.has(lp.id) && !mergedPls.some((p) => p.id === lp.id)) mergedPls.push(lp);
            });
            state.musicPlaylists = mergedPls;
          }
          const nonLive = (state.media || []).filter((m) => !(m && m.type === "audio" && isTrackLive(m)));
          const defPl = state.musicPlaylists[0].id;
          manifest.tracks.forEach((t) => {
            if (!t || !t.src) return;
            nonLive.push({
              type: "audio",
              title: t.title || "Clean&Go Sound",
              artist: t.artist || "",
              playlistId: t.playlistId || defPl,
              scope: "live",
              src: t.src
            });
          });
          state.media = nonLive;
          state.musicUserManaged = true;
          saveState();
          if (!silent) showToast(`🔄 ${manifest.tracks.length} Live-Titel geladen!`);
          return true;
        };

        const getRemoteManifestUrls = () => {
          ensureMusicPlaylistsInit();
          const urls = [];
          const ms = state.musicSettings;
          if (ms.cloudProvider === "firebase" && ms.firebase?.bucket) {
            const b = ms.firebase.bucket.trim().replace(/^gs:\/\//i, "").replace(/\/+$/, "");
            const folder = (ms.firebase.folder || "cleango-music").replace(/^\/+|\/+$/g, "");
            const objPath = encodeURIComponent(`${folder}/playlist.json`);
            urls.push(`https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(b)}/o/${objPath}?alt=media&ts=${Date.now()}`);
          }
          if (ms.github?.owner && ms.github?.repo) {
            const ow = ms.github.owner.trim();
            const rp = ms.github.repo.trim();
            const br = (ms.github.branch || "main").trim();
            const fld = (ms.github.folder || "assets/audio").replace(/^\/+|\/+$/g, "");
            urls.push(`https://raw.githubusercontent.com/${encodeURIComponent(ow)}/${encodeURIComponent(rp)}/${encodeURIComponent(br)}/${fld}/playlist.json?ts=${Date.now()}`);
          }
          urls.push(`./assets/audio/playlist.json?ts=${Date.now()}`);
          return urls;
        };

        const pullLivePlaylistFromCloud = async (silent = true) => {
          const urls = getRemoteManifestUrls();
          for (const u of urls) {
            try {
              const r = await fetch(u, { cache: "no-store" });
              if (!r.ok) continue;
              const data = await r.json();
              if (applyRemoteManifest(data, silent)) {
                await renderMusicSwitcher(true);
                renderSupervisorMusicUI();
                return true;
              }
            } catch (_) {}
          }
          if (!silent) showToast("Keine Live-Playlist gefunden (erst veröffentlichen oder Cloud prüfen)", true);
          return false;
        };

        const githubPutFile = async (cfg, token, relPath, base64Content, message) => {
          const apiBase = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${relPath.split("/").map(encodeURIComponent).join("/")}`;
          const headers = {
            "Authorization": "Bearer " + token,
            "Accept": "application/vnd.github+json",
            "Content-Type": "application/json"
          };
          let sha = undefined;
          try {
            const g = await fetch(`${apiBase}?ref=${encodeURIComponent(cfg.branch || "main")}`, { headers });
            if (g.ok) { const gj = await g.json(); sha = gj.sha; }
          } catch (_) {}
          const body = { message, content: base64Content, branch: cfg.branch || "main" };
          if (sha) body.sha = sha;
          const res = await fetch(apiBase, { method: "PUT", headers, body: JSON.stringify(body) });
          if (!res.ok) {
            const errTxt = await res.text().catch(() => String(res.status));
            throw new Error(`GitHub Fehler (${res.status}): ${errTxt.slice(0, 140)}`);
          }
          return await res.json();
        };

        const firebasePutBlob = async (cfg, authToken, objectPath, blobOrText, contentType) => {
          const bucket = cfg.bucket.trim().replace(/^gs:\/\//i, "").replace(/\/+$/, "");
          const url = `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucket)}/o?uploadType=media&name=${encodeURIComponent(objectPath)}`;
          const headers = { "Content-Type": contentType || "application/octet-stream" };
          if (authToken) headers["Authorization"] = "Bearer " + authToken;
          const res = await fetch(url, { method: "POST", headers, body: blobOrText });
          if (!res.ok) {
            const errTxt = await res.text().catch(() => String(res.status));
            throw new Error(`Firebase Fehler (${res.status}): ${errTxt.slice(0, 140)}`);
          }
          const meta = await res.json();
          const dlTok = meta.downloadTokens ? `&token=${encodeURIComponent(String(meta.downloadTokens).split(",")[0])}` : "";
          return `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucket)}/o/${encodeURIComponent(objectPath)}?alt=media${dlTok}`;
        };

        const publishMusicToCloud = async () => {
          ensureMusicPlaylistsInit();
          const ms = state.musicSettings;
          const sec = loadCloudSecrets();
          const prov = ms.cloudProvider === "firebase" ? "firebase" : "github";
          const allTracks = getAllAudioEntries(false);
          if (!allTracks.length) {
            showToast("Bitte zuerst mindestens ein Audio hochladen!", true);
            return;
          }
          const idbTracks = allTracks.filter((e) => String(e.m.src || "").startsWith("idb:"));
          const gh = ms.github;
          const tok = (sec.ghToken || "").trim();
          const fb = ms.firebase;
          const fbTok = (sec.fbToken || "").trim();
          const cloudReady = prov === "firebase" ? !!fb.bucket : !!(gh.owner && gh.repo && tok);

          // 1. Sofort auf der Seite veroeffentlichen (auch ohne Cloud-Konfiguration!)
          let newlyPublished = 0;
          allTracks.forEach((e) => {
            if (e.m.scope !== "live") {
              e.m.scope = "live";
              newlyPublished++;
            }
          });
          state.musicSettings.publicVisible = true;
          state.musicUserManaged = true;
          saveState();

          if (!cloudReady) {
            await renderMusicSwitcher(true);
            renderSupervisorMusicUI();
            renderSupervisorUI();
            setCloudProgress(`✓ ${allTracks.length} Audio(s) veröffentlicht & im Player für Besucher aktiv! (Optional: Unten Cloud verbinden für automatische Synchronisation auf andere Geräte.)`);
            showToast(`🚀 ${newlyPublished || allTracks.length} Audio(s) veröffentlicht & gespeichert!`);
            return;
          }

          if (prov === "github") {
            const folder = (gh.folder || "assets/audio").replace(/^\/+|\/+$/g, "");
            try {
              for (let i = 0; i < idbTracks.length; i++) {
                const entry = idbTracks[i];
                setCloudProgress(`⬆ GitHub Upload ${i + 1}/${idbTracks.length}: ${entry.m.title} …`);
                const blob = await idbGet(entry.m.src.slice(4));
                if (!blob) continue;
                const fname = sanitizeAudioFilename(entry.m.fileName || entry.m.title, i);
                const relPath = `${folder}/${fname}`;
                const b64 = await blobToBase64(blob);
                await githubPutFile(gh, tok, relPath, b64, `Clean&Go Audio Upload: ${entry.m.title}`);
                const oldKey = entry.m.src.slice(4);
                const rawUrl = `https://raw.githubusercontent.com/${encodeURIComponent(gh.owner)}/${encodeURIComponent(gh.repo)}/${encodeURIComponent(gh.branch || "main")}/${relPath}`;
                entry.m.src = rawUrl;
                entry.m.scope = "live";
                try { await idbDelete(oldKey); } catch (_) {}
                blobUrlCache.delete("idb:" + oldKey);
              }
              setCloudProgress("📝 Aktualisiere playlist.json auf GitHub …");
              const manifest = buildPublicManifest();
              const jsonB64 = btoa(unescape(encodeURIComponent(JSON.stringify(manifest, null, 2))));
              await githubPutFile(gh, tok, `${folder}/playlist.json`, jsonB64, "Clean&Go Playlist aktualisiert");
              saveState();
              setCloudProgress("");
              await renderMusicSwitcher(true);
              renderSupervisorMusicUI();
              showToast("🚀 Alle Songs & Playlists sind jetzt LIVE auf GitHub!");
            } catch (err) {
              setCloudProgress(String(err?.message || err) + " (Lokal bereits als LIVE veröffentlicht!)", true);
              await renderMusicSwitcher(true);
              renderSupervisorMusicUI();
              showToast("Lokal veröffentlicht · GitHub-Sync fehlgeschlagen", true);
            }
            return;
          }

          const folder = (fb.folder || "cleango-music").replace(/^\/+|\/+$/g, "");
          try {
            for (let i = 0; i < idbTracks.length; i++) {
              const entry = idbTracks[i];
              setCloudProgress(`⬆ Firebase Upload ${i + 1}/${idbTracks.length}: ${entry.m.title} …`);
              const blob = await idbGet(entry.m.src.slice(4));
              if (!blob) continue;
              const fname = sanitizeAudioFilename(entry.m.fileName || entry.m.title, i);
              const objPath = `${folder}/${fname}`;
              const dlUrl = await firebasePutBlob(fb, fbTok, objPath, blob, blob.type || "audio/mpeg");
              const oldKey = entry.m.src.slice(4);
              entry.m.src = dlUrl;
              entry.m.scope = "live";
              try { await idbDelete(oldKey); } catch (_) {}
              blobUrlCache.delete("idb:" + oldKey);
            }
            setCloudProgress("📝 Speichere playlist.json in Firebase Storage …");
            const manifest = buildPublicManifest();
            const jsonBlob = new Blob([JSON.stringify(manifest, null, 2)], { type: "application/json" });
            await firebasePutBlob(fb, fbTok, `${folder}/playlist.json`, jsonBlob, "application/json");
            saveState();
            setCloudProgress("");
            await renderMusicSwitcher(true);
            renderSupervisorMusicUI();
            showToast("🚀 Alle Songs & Playlists sind jetzt LIVE auf Firebase!");
          } catch (err) {
            setCloudProgress(String(err?.message || err) + " (Lokal bereits als LIVE veröffentlicht!)", true);
            await renderMusicSwitcher(true);
            renderSupervisorMusicUI();
            showToast("Lokal veröffentlicht · Firebase-Sync fehlgeschlagen", true);
          }
        };

        // ---- SUPERVISOR ZENTRALE: MUSIK & PLAYLIST MANAGER UI ----
        const renderSupervisorMusicUI = () => {
          ensureMusicPlaylistsInit();
          const plSel = $("#supMusicPlaylistSel");
          const statsEl = $("#supMusicStats");
          const listEl = $("#supMusicList");
          const delPlBtn = $("#supDelPlaylistBtn");
          const pubToggle = $("#supMusicPublicToggle");
          const pubLbl = $("#supMusicPublicLbl");
          const scopeInfo = $("#supMusicScopeInfo");
          const provLbl = $("#supCloudActiveProviderLbl");
          const statusBadge = $("#supCloudStatusBadge");
          if (!plSel || !listEl) return;

          const ms = state.musicSettings;
          const sec = loadCloudSecrets();
          if (pubToggle) pubToggle.checked = ms.publicVisible !== false;
          if (pubLbl) pubLbl.textContent = (ms.publicVisible !== false) ? "Für Besucher: AN" : "Für Besucher: AUS";

          const prov = ms.cloudProvider === "firebase" ? "firebase" : "github";
          if (provLbl) provLbl.textContent = prov === "firebase" ? "Firebase Storage" : "GitHub";
          $$("[data-cprov]").forEach((b) => b.classList.toggle("is-active", b.dataset.cprov === prov));
          $$("[data-cpane]").forEach((p) => p.classList.toggle("is-active", p.dataset.cpane === prov));

          if ($("#supGhOwner") && document.activeElement !== $("#supGhOwner")) $("#supGhOwner").value = ms.github.owner || "";
          if ($("#supGhRepo") && document.activeElement !== $("#supGhRepo")) $("#supGhRepo").value = ms.github.repo || "";
          if ($("#supGhBranch") && document.activeElement !== $("#supGhBranch")) $("#supGhBranch").value = ms.github.branch || "main";
          if ($("#supGhFolder") && document.activeElement !== $("#supGhFolder")) $("#supGhFolder").value = ms.github.folder || "assets/audio";
          if ($("#supGhToken") && document.activeElement !== $("#supGhToken")) $("#supGhToken").value = sec.ghToken || "";
          if ($("#supFbBucket") && document.activeElement !== $("#supFbBucket")) $("#supFbBucket").value = ms.firebase.bucket || "";
          if ($("#supFbFolder") && document.activeElement !== $("#supFbFolder")) $("#supFbFolder").value = ms.firebase.folder || "cleango-music";
          if ($("#supFbAuthToken") && document.activeElement !== $("#supFbAuthToken")) $("#supFbAuthToken").value = sec.fbToken || "";

          const isConfigured = prov === "firebase"
            ? !!ms.firebase.bucket
            : !!(ms.github.owner && ms.github.repo && sec.ghToken);
          if (statusBadge) {
            statusBadge.textContent = isConfigured ? "✓ Bereit" : "Nicht verbunden";
            statusBadge.classList.toggle("is-ready", isConfigured);
          }

          if (!state.musicPlaylists.some((p) => p.id === activeMusicPlId)) {
            activeMusicPlId = state.musicPlaylists[0].id;
          }
          plSel.innerHTML = state.musicPlaylists.map((pl) => {
            const c = getAudioEntries(pl.id, false).length;
            return `<option value="${escHtml(pl.id)}">${escHtml(pl.name)} (${c} Titel)</option>`;
          }).join("");
          plSel.value = activeMusicPlId;
          plSel.dispatchEvent(new Event("change", { bubbles: false }));

          if (delPlBtn) delPlBtn.style.display = state.musicPlaylists.length > 1 ? "" : "none";

          const allTracks = getAllAudioEntries(false);
          const liveCnt = allTracks.filter((e) => isTrackLive(e.m)).length;
          const prevCnt = allTracks.length - liveCnt;
          const plTracks = getAudioEntries(activeMusicPlId, false);
          if (statsEl) statsEl.textContent = `${plTracks.length} in Playlist · ${allTracks.length} gesamt`;
          if (scopeInfo) {
            scopeInfo.innerHTML = `<strong>🌐 ${liveCnt} Live</strong> (für alle Besucher) · <strong>👁 ${prevCnt} Vorschau</strong> (nur lokal im Supervisor).`;
          }



          if (!plTracks.length) {
            listEl.innerHTML = `<div class="sup-music-empty">Diese Playlist ist leer. Lade oben MP3s als <strong>Vorschau</strong> hoch oder füge eine <strong>Live-URL</strong> hinzu.</div>`;
            return;
          }

          const multiPl = state.musicPlaylists.length > 1;
          listEl.innerHTML = plTracks.map((entry, idx) => {
            const live = isTrackLive(entry.m);
            return `
            <div class="sup-music-card" data-smus-orig="${entry.origIdx}">
              <div class="sup-music-inputs">
                <button type="button" class="sup-mplay-btn" data-sup-mplay="${entry.origIdx}" title="Vorhören / Pause">▶</button>
                <div class="sup-music-fields">
                  <input type="text" class="smus-title" value="${escHtml(entry.m.title || "")}" placeholder="Name des Musikstücks">
                  <input type="text" class="smus-artist" value="${escHtml(entry.m.artist || "")}" placeholder="Interpret / Untertitel (optional)">
                </div>
              </div>
              <div class="sup-music-card-foot">
                <span class="sup-music-src-tag ${live ? "is-live" : "is-preview"}">${live ? "🌐 Live (öffentlich)" : "👁 Vorschau (lokal)"}</span>
                ${multiPl ? `
                  <select class="smus-pl-move" title="In andere Playlist verschieben">
                    ${state.musicPlaylists.map((pl) => `<option value="${escHtml(pl.id)}" ${pl.id === entry.m.playlistId ? "selected" : ""}>📂 ${escHtml(pl.name)}</option>`).join("")}
                  </select>
                ` : ""}
                <div class="sup-music-btns">
                  <button type="button" class="btn ${live ? "btn-outline" : "btn-primary"} btn-sm" data-sup-mpub="${entry.origIdx}" title="${live ? "Zurück auf Vorschau (privat)" : "Für Besucher veröffentlichen"}">${live ? "👁 Privat" : "🚀 Veröffentlichen"}</button>
                  <button type="button" class="btn btn-wa btn-sm" data-sup-msave="${entry.origIdx}" title="Name speichern">✓ Speichern</button>
                  <button type="button" class="btn btn-outline btn-sm" data-sup-mup="${entry.origIdx}" title="Nach oben" ${idx === 0 ? "disabled" : ""}>↑</button>
                  <button type="button" class="btn btn-outline btn-sm" data-sup-mdn="${entry.origIdx}" title="Nach unten" ${idx === plTracks.length - 1 ? "disabled" : ""}>↓</button>
                  <button type="button" class="sup-del" data-sup-mdel="${entry.origIdx}" title="Einzeln löschen" style="height:30px;min-width:30px;padding:0 9px">✕</button>
                </div>
              </div>
            </div>
          `;
          }).join("");

          $$("[data-sup-mplay]", listEl).forEach((b) => b.addEventListener("click", async () => {
            const origIdx = Number(b.dataset.supMplay);
            const list = getAudioEntries(activeMusicPlId, false);
            const idx = list.findIndex((e) => e.origIdx === origIdx);
            if (idx < 0 || !musicEl) return;
            if (idx === activeMusicTabIdx && !musicEl.paused) {
              musicEl.pause();
              return;
            }
            activeMusicTabIdx = idx;
            await renderMusicSwitcher(true);
            musicEl.play().catch(() => showToast("Audio ist nicht verfügbar", true));
          }));

          $$("[data-sup-mpub]", listEl).forEach((b) => b.addEventListener("click", async () => {
            await toggleMusicTrackScope(Number(b.dataset.supMpub));
          }));

          $$("[data-sup-msave]", listEl).forEach((b) => b.addEventListener("click", async () => {
            const origIdx = Number(b.dataset.supMsave);
            const card = b.closest(".sup-music-card");
            if (!state.media[origIdx] || !card) return;
            const newTitle = $(".smus-title", card)?.value.trim();
            const newArtist = $(".smus-artist", card)?.value.trim() || "";
            const newPl = $(".smus-pl-move", card)?.value;
            if (newTitle) state.media[origIdx].title = newTitle;
            state.media[origIdx].artist = newArtist;
            if (newPl && newPl !== state.media[origIdx].playlistId) {
              state.media[origIdx].playlistId = newPl;
            }
            saveState();
            await renderMusicSwitcher();
            renderSupervisorMusicUI();
            renderSupervisorUI();
            showToast("Musiktitel gespeichert!");
          }));

          $$("[data-sup-mup]", listEl).forEach((b) => b.addEventListener("click", () => {
            moveMusicTrackInPlaylist(Number(b.dataset.supMup), -1);
          }));
          $$("[data-sup-mdn]", listEl).forEach((b) => b.addEventListener("click", () => {
            moveMusicTrackInPlaylist(Number(b.dataset.supMdn), 1);
          }));
          $$("[data-sup-mdel]", listEl).forEach((b) => b.addEventListener("click", () => {
            deleteMusicTrackByOrigIdx(Number(b.dataset.supMdel));
          }));
          syncMusicUI();
        };

        window.__cgRenderSupMusicUI = renderSupervisorMusicUI;
        window.__cgRenderMusicAll = async () => {
          await renderMusicSwitcher();
          renderSupervisorMusicUI();
        };
        window.__cgOnSupervisorChange = async () => {
          await renderVideoSwitcher();
          await renderMusicSwitcher(true);
          renderSupervisorMusicUI();
        };

        // Cloud & Live-Controls im Supervisor verdrahten
        $("#supMusicPublicToggle")?.addEventListener("change", (e) => {
          ensureMusicPlaylistsInit();
          state.musicSettings.publicVisible = !!e.target.checked;
          saveState();
          updateMusicDockVisibility();
          renderSupervisorMusicUI();
          showToast(state.musicSettings.publicVisible ? "Musik-Kreis für Besucher aktiviert" : "Musik-Kreis für Besucher ausgeblendet");
        });
        $$("[data-cprov]").forEach((btn) => btn.addEventListener("click", () => {
          ensureMusicPlaylistsInit();
          state.musicSettings.cloudProvider = btn.dataset.cprov === "firebase" ? "firebase" : "github";
          saveState();
          renderSupervisorMusicUI();
        }));
        $("#supCloudSaveBtn")?.addEventListener("click", () => {
          ensureMusicPlaylistsInit();
          state.musicSettings.github = {
            owner: ($("#supGhOwner")?.value || "").trim(),
            repo: ($("#supGhRepo")?.value || "").trim(),
            branch: ($("#supGhBranch")?.value || "main").trim() || "main",
            folder: ($("#supGhFolder")?.value || "assets/audio").trim().replace(/^\/+|\/+$/g, "") || "assets/audio"
          };
          state.musicSettings.firebase = {
            bucket: ($("#supFbBucket")?.value || "").trim().replace(/^gs:\/\//i, "").replace(/\/+$/, ""),
            folder: ($("#supFbFolder")?.value || "cleango-music").trim().replace(/^\/+|\/+$/g, "") || "cleango-music"
          };
          saveCloudSecrets({
            ghToken: ($("#supGhToken")?.value || "").trim(),
            fbToken: ($("#supFbAuthToken")?.value || "").trim()
          });
          saveState();
          renderSupervisorMusicUI();
          showToast("☁ Cloud-Einstellungen sicher gespeichert!");
        });
        $("#supCloudTestBtn")?.addEventListener("click", async () => {
          $("#supCloudSaveBtn")?.click();
          const ms = state.musicSettings;
          const sec = loadCloudSecrets();
          setCloudProgress("⚡ Prüfe Cloud-Verbindung …");
          try {
            if (ms.cloudProvider === "firebase") {
              if (!ms.firebase.bucket) throw new Error("Bitte Firebase Storage Bucket eingeben.");
              const r = await fetch(`https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(ms.firebase.bucket)}/o?maxResults=1`);
              if (!r.ok && r.status !== 403) throw new Error("Bucket nicht erreichbar (HTTP " + r.status + ")");
              setCloudProgress("✓ Firebase Storage Bucket erreichbar!");
            } else {
              if (!ms.github.owner || !ms.github.repo) throw new Error("Bitte GitHub Owner & Repo eingeben.");
              const hdrs = sec.ghToken ? { "Authorization": "Bearer " + sec.ghToken } : {};
              const r = await fetch(`https://api.github.com/repos/${encodeURIComponent(ms.github.owner)}/${encodeURIComponent(ms.github.repo)}`, { headers: hdrs });
              if (!r.ok) throw new Error("GitHub Repo nicht erreichbar (HTTP " + r.status + ")");
              setCloudProgress("✓ GitHub Repository erfolgreich verbunden!");
            }
          } catch (err) {
            setCloudProgress(String(err?.message || err), true);
          }
        });
        $("#supMusicPublishCloudBtn")?.addEventListener("click", () => publishMusicToCloud());
        $("#supMusicPullCloudBtn")?.addEventListener("click", () => pullLivePlaylistFromCloud(false));
        $("#supMusicExportJsonBtn")?.addEventListener("click", () => {
          const manifest = buildPublicManifest();
          const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: "application/json" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "playlist.json";
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1500);
          showToast("⬇ playlist.json heruntergeladen (in assets/audio/ ablegen)");
        });
        $("#supAddMusicUrlBtn")?.addEventListener("click", async () => {
          const url = prompt("Öffentliche Audio-URL (z. B. GitHub Raw, Firebase URL oder ./assets/audio/song.mp3):");
          if (!url || !url.trim()) return;
          const cleanUrl = url.trim();
          const defName = decodeURIComponent(cleanUrl.split("/").pop().split("?")[0]).replace(/\.[^.]+$/, "").replace(/_/g, " ");
          const title = prompt("Name des Musikstücks:", ($("#supMusicTitle")?.value || "").trim() || defName || "Neuer Song");
          if (title === null) return;
          ensureMusicPlaylistsInit();
          state.media.push({
            type: "audio",
            title: title.trim() || defName || "Clean&Go Sound",
            artist: ($("#supMusicArtist")?.value || "").trim(),
            playlistId: activeMusicPlId,
            scope: "live",
            src: cleanUrl
          });
          state.musicUserManaged = true;
          activeMusicTabIdx = Math.max(0, getAudioEntries(activeMusicPlId, false).length - 1);
          saveState();
          await renderMusicSwitcher(true);
          renderSupervisorMusicUI();
          renderSupervisorUI();
          showToast("🌐 Live-Song hinzugefügt!");
        });

        // Supervisor Playlist-Steuerung
        $("#supMusicPlaylistSel")?.addEventListener("change", async (e) => {
          const val = e.target.value;
          if (!val || val === activeMusicPlId) return;
          activeMusicPlId = val;
          activeMusicTabIdx = 0;
          await renderMusicSwitcher(true);
          renderSupervisorMusicUI();
        });
        $("#supAddPlaylistBtn")?.addEventListener("click", async () => {
          const name = prompt("Name der neuen Playlist:", "Neue Playlist");
          if (!name || !name.trim()) return;
          const id = "pl_" + Date.now();
          state.musicPlaylists.push({ id, name: name.trim() });
          activeMusicPlId = id;
          activeMusicTabIdx = 0;
          saveState();
          await renderMusicSwitcher(true);
          renderSupervisorMusicUI();
          showToast(`Playlist „${name.trim()}“ erstellt`);
        });
        $("#supRenamePlaylistBtn")?.addEventListener("click", async () => {
          const pl = state.musicPlaylists.find((p) => p.id === activeMusicPlId);
          if (!pl) return;
          const next = prompt("Neuer Name für diese Playlist:", pl.name);
          if (!next || !next.trim()) return;
          pl.name = next.trim();
          saveState();
          await renderMusicSwitcher();
          renderSupervisorMusicUI();
          showToast("Playlist umbenannt");
        });
        $("#supDelPlaylistBtn")?.addEventListener("click", async () => {
          if (state.musicPlaylists.length <= 1) return;
          const pl = state.musicPlaylists.find((p) => p.id === activeMusicPlId);
          if (!pl) return;
          const plTracks = getAudioEntries(pl.id, false);
          if (!confirm(`Playlist „${pl.name}“${plTracks.length ? ` inkl. ${plTracks.length} Titel` : ""} wirklich löschen?`)) return;
          for (let i = state.media.length - 1; i >= 0; i--) {
            const it = state.media[i];
            if (it && it.type === "audio" && it.playlistId === pl.id) {
              if (it.src?.startsWith("idb:")) {
                try { await idbDelete(it.src.slice(4)); } catch (_) {}
                blobUrlCache.delete(it.src);
              }
              state.media.splice(i, 1);
            }
          }
          state.musicPlaylists = state.musicPlaylists.filter((p) => p.id !== pl.id);
          state.musicUserManaged = true;
          activeMusicPlId = state.musicPlaylists[0].id;
          activeMusicTabIdx = 0;
          saveState();
          await renderMusicSwitcher(true);
          renderSupervisorMusicUI();
          renderSupervisorUI();
          showToast("Playlist gelöscht");
        });
        const runSupMusicUpload = async (scopeMode) => {
          const inp = $("#supMusicFile");
          const files = Array.from(inp?.files || []);
          if (!files.length) { showToast("Bitte zuerst MP3 / Audio-Datei(en) wählen", true); return; }
          const title = $("#supMusicTitle")?.value.trim() || "";
          const artist = $("#supMusicArtist")?.value.trim() || "";
          const cnt = await uploadAudioFilesToPlaylist(files, activeMusicPlId, title, artist, scopeMode);
          if (inp) inp.value = "";
          if ($("#supMusicTitle")) $("#supMusicTitle").value = "";
          if ($("#supMusicArtist")) $("#supMusicArtist").value = "";
          if ($("#upNameMusic")) $("#upNameMusic").textContent = "MP3, M4A, WAV, OGG, FLAC · sofort veröffentlichen oder als Vorschau";
          showToast(scopeMode === "live"
            ? `🚀 ${cnt} Audio(s) hochgeladen & sofort veröffentlicht!`
            : `👁 ${cnt} Audio(s) als Vorschau gespeichert – per Klick auf „🚀 Veröffentlichen“ freischalten!`);
        };
        $("#supUploadPublishMusicBtn")?.addEventListener("click", () => runSupMusicUpload("live"));
        $("#supUploadMusicBtn")?.addEventListener("click", () => runSupMusicUpload("preview"));


        if (musicEl && !musicEl.dataset.v81Bound) {
          musicEl.dataset.v81Bound = "1";
          musicEl.volume = 0.65;
          musicEl.loop = (musicPlayMode === "one");
          musicEl.addEventListener("error", () => {
            if (musicSrcQueueIdx < musicSrcQueue.length) {
              musicEl.src = musicSrcQueue[musicSrcQueueIdx++];
              musicEl.load();
            } else if (musicStateLbl) {
              musicStateLbl.dataset.err = "1";
              musicStateLbl.textContent = "Audio ist nicht verfügbar";
            }
          });
          musicEl.addEventListener("play", () => {
            if (musicStateLbl) delete musicStateLbl.dataset.err;
            if (hvVideo && !hvVideo.paused) { try { hvVideo.pause(); } catch (_) {} }
            const mv = $("#cgMainVidPlayer");
            if (mv && !mv.paused) { try { mv.pause(); } catch (_) {} }
            syncMusicUI();
          });
          musicEl.addEventListener("pause", syncMusicUI);
          musicEl.addEventListener("ended", async () => {
            const tracks = getAudioEntries(activeMusicPlId);
            if (!tracks.length) { syncMusicUI(); return; }
            if (musicPlayMode === "one") {
              musicEl.currentTime = 0;
              musicEl.play().catch(() => {});
              return;
            }
            if (musicPlayMode === "shuffle" && tracks.length > 1) {
              let nextIdx = activeMusicTabIdx;
              while (nextIdx === activeMusicTabIdx) nextIdx = Math.floor(Math.random() * tracks.length);
              activeMusicTabIdx = nextIdx;
              await renderMusicSwitcher(true);
              musicEl.play().catch(() => {});
              return;
            }
            if (musicPlayMode === "playlist") {
              activeMusicTabIdx = (activeMusicTabIdx + 1) % tracks.length;
              await renderMusicSwitcher(true);
              musicEl.play().catch(() => {});
              return;
            }
            if (activeMusicTabIdx < tracks.length - 1) {
              activeMusicTabIdx++;
              await renderMusicSwitcher(true);
              musicEl.play().catch(() => {});
            } else {
              syncMusicUI();
            }
          });
          musicEl.addEventListener("loadedmetadata", () => {
            if (musicStateLbl) delete musicStateLbl.dataset.err;
            if (musicDurTime) musicDurTime.textContent = fmtVideoTime(musicEl.duration);
            syncMusicUI();
          });
          musicEl.addEventListener("timeupdate", () => {
            if (!musicEl.duration) return;
            const p = (musicEl.currentTime / musicEl.duration) * 100;
            if (musicCurTime) musicCurTime.textContent = fmtVideoTime(musicEl.currentTime);
            if (musicSeek) { musicSeek.value = String(p); paintRangeFill(musicSeek, p); }
          });
          hvVideo?.addEventListener("play", () => {
            if (musicEl && !musicEl.paused) { try { musicEl.pause(); } catch (_) {} }
          });
        }

        const handleMusicPlayPause = async () => {
          if (!musicEl) return;
          const tracks = getAudioEntries(activeMusicPlId);
          if (!tracks.length) return;
          if (!musicEl.getAttribute("src")) await renderMusicSwitcher(true);
          if (musicEl.paused) {
            musicEl.play().catch(() => {
              if (musicStateLbl) {
                musicStateLbl.dataset.err = "1";
                musicStateLbl.textContent = "Audio ist nicht verfügbar";
              }
              showToast("Audio ist nicht verfügbar", true);
            });
          } else {
            musicEl.pause();
          }
        };

        musicPlayBtn?.addEventListener("click", () => handleMusicPlayPause());
        $("#cgMusicPrevBtn")?.addEventListener("click", async () => {
          const tracks = getAudioEntries(activeMusicPlId);
          if (tracks.length < 2) return;
          activeMusicTabIdx = (activeMusicTabIdx - 1 + tracks.length) % tracks.length;
          await renderMusicSwitcher(true);
          musicEl?.play().catch(() => showToast("Audio ist nicht verfügbar", true));
        });
        $("#cgMusicNextBtn")?.addEventListener("click", async () => {
          const tracks = getAudioEntries(activeMusicPlId);
          if (tracks.length < 2) return;
          activeMusicTabIdx = musicPlayMode === "shuffle"
            ? Math.floor(Math.random() * tracks.length)
            : (activeMusicTabIdx + 1) % tracks.length;
          await renderMusicSwitcher(true);
          musicEl?.play().catch(() => showToast("Audio ist nicht verfügbar", true));
        });
        $("#cgMusicBackBtn")?.addEventListener("click", () => {
          if (musicEl && musicEl.duration) musicEl.currentTime = Math.max(0, musicEl.currentTime - 10);
        });
        $("#cgMusicFwdBtn")?.addEventListener("click", () => {
          if (musicEl && musicEl.duration) musicEl.currentTime = Math.min(musicEl.duration, musicEl.currentTime + 10);
        });
        musicLoopBtn?.addEventListener("click", () => {
          const order = ["playlist", "one", "shuffle", "off"];
          musicPlayMode = order[(order.indexOf(musicPlayMode) + 1) % order.length];
          if (musicEl) musicEl.loop = (musicPlayMode === "one");
          syncMusicUI();
          showToast(modeTitleMap[musicPlayMode]);
        });
        musicSeek?.addEventListener("input", () => {
          paintRangeFill(musicSeek, musicSeek.value);
          if (musicEl && musicEl.duration) {
            musicEl.currentTime = (Number(musicSeek.value) / 100) * musicEl.duration;
          }
        });
        musicVol?.addEventListener("input", () => {
          if (!musicEl) return;
          const v = Math.max(0, Math.min(1, Number(musicVol.value) / 100));
          musicEl.volume = v;
          if (v > 0 && musicEl.muted) musicEl.muted = false;
          syncMusicUI();
        });
        musicMuteBtn?.addEventListener("click", () => {
          if (!musicEl) return;
          musicEl.muted = !musicEl.muted;
          syncMusicUI();
        });
        $("#v81MusicDirectUp")?.addEventListener("change", async (e) => {
          const files = Array.from(e.target.files || []);
          if (!files.length || !supervisorUnlocked) return;
          const cnt = await uploadAudioFilesToPlaylist(files, activeMusicPlId, "", "", "live");
          e.target.value = "";
          showToast(`🚀 ${cnt} Audio(s) hochgeladen & direkt veröffentlicht!`);
        });
        $("#v87MusicToggleLiveBtn")?.addEventListener("click", async (e) => {
          e.stopPropagation();
          const tracks = getAudioEntries(activeMusicPlId, false);
          const cur = tracks[activeMusicTabIdx];
          if (!cur) return;
          await toggleMusicTrackScope(cur.origIdx);
        });
        $("#v81MusicRenameBtn")?.addEventListener("click", (e) => {
          e.stopPropagation();
          const tracks = getAudioEntries(activeMusicPlId, false);
          const cur = tracks[activeMusicTabIdx];
          if (!cur) return;
          renameMusicTrackPrompt(cur.origIdx);
        });
        $("#v83MusicDelActiveBtn")?.addEventListener("click", (e) => {
          e.stopPropagation();
          const tracks = getAudioEntries(activeMusicPlId, false);
          const cur = tracks[activeMusicTabIdx];
          if (!cur) return;
          deleteMusicTrackByOrigIdx(cur.origIdx);
        });
        $("#v83MusicOpenMgrBtn")?.addEventListener("click", (e) => {
          e.stopPropagation();
          if (!supervisorUnlocked) return;
          closeMusicPopover();
          renderSupervisorUI();
          openModal("cgSupervisorModal");
          const tabBtn = document.querySelector('#cgSupervisorModal [data-suptab="music"]');
          if (tabBtn) tabBtn.click();
        });

        // Initial laden + Live-Playlist aus GitHub/Firebase/assets/audio still synchronisieren
        renderMusicSwitcher();
        pullLivePlaylistFromCloud(true);

        $("#v74VidDirectUp")?.addEventListener("change", async (e) => {
          const files = Array.from(e.target.files || []);
          if (!files.length || !supervisorUnlocked) return;
          for (const f of files) {
            const key = "m_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
            await idbPut(key, f);
            state.media.unshift({
              type: "video",
              title: f.name.replace(/\.[^.]+$/, ""),
              src: "idb:" + key
            });
          }
          state.videoUserManaged = true;
          saveVideoVault();
          saveState();
          activeVidTabIdx = 0;
          await renderVideoSwitcher();
          await initHeroVideoPlayer();
          e.target.value = "";
          setTimeout(() => { prewarmAllVideoPosters(); }, 60); showToast(`📹 ${files.length} Video(s) hochgeladen & Vorschau gespeichert!`);
        });

                $("#v74VidDelBtn")?.addEventListener("click", async (e) => {
          e.stopPropagation();
          const vids = getVideoEntries();
          const cur = vids[activeVidTabIdx];
          if (!cur) { showToast("Kein Video zum L\u00F6schen vorhanden", true); return; }
          if (!confirm(`Video \u201E${cur.m.title || "Video"}\u201C dauerhaft l\u00F6schen?`)) return;
          await removeVideoCompletely(cur.m.src);
          activeVidTabIdx = 0;
          await renderVideoSwitcher();
          await initHeroVideoPlayer();
          if (typeof renderSupervisorUI === "function") renderSupervisorUI();
          showToast("Video dauerhaft gel\u00F6scht!");
        });
        
$("#v74VidRenameBtn")?.addEventListener("click", (e) => {
          e.stopPropagation();
          const vids = getVideoEntries();
          const cur = vids[activeVidTabIdx];
          if (!cur) return;
          const next = prompt("Neuer Name für dieses Video:", cur.m.title || "");
          if (next === null || !next.trim()) return;
          state.media[cur.origIdx].title = next.trim();
          saveVideoVault();
          saveState();
          renderVideoSwitcher();
          initHeroVideoPlayer();
          showToast("Videoname gespeichert!");
        });

        $("#inspText")?.addEventListener("input", (e) => {
          if (!currentEditEl) return;
          const eid = currentEditEl.dataset.editId || "";
          const val = e.target.value.trim();
          if (eid.startsWith("vid-tab-")) {
            const origIdx = Number(eid.replace("vid-tab-", ""));
            if (state.media[origIdx] && val) {
              state.media[origIdx].title = val;
              const actTitle = $("#cgVidActiveTitle");
              if (actTitle && Number(actTitle.dataset.origMidx) === origIdx) actTitle.textContent = val;
              saveState();
            }
          } else if (eid === "vid-active-title") {
            const origIdx = Number(currentEditEl.dataset.origMidx);
            if (state.media[origIdx] && val) {
              state.media[origIdx].title = val;
              const tabBtn = document.querySelector(`[data-edit-id="vid-tab-${origIdx}"]`);
              if (tabBtn) tabBtn.textContent = "🎬 " + val;
              saveState();
            }
          } else if (eid === "music-active-title") {
            const origIdx = Number(currentEditEl.dataset.origMidx);
            if (state.media[origIdx] && val) {
              state.media[origIdx].title = val;
              const trName = document.querySelector(`[data-edit-id="music-track-${origIdx}"]`);
              if (trName) trName.textContent = val;
              saveState();
              if (typeof window.__cgRenderSupMusicUI === "function") window.__cgRenderSupMusicUI();
            }
          } else if (eid.startsWith("music-track-")) {
            const origIdx = Number(eid.replace("music-track-", ""));
            if (state.media[origIdx] && val) {
              state.media[origIdx].title = val;
              const actT = $("#cgMusicActiveTitle");
              if (actT && Number(actT.dataset.origMidx) === origIdx) actT.textContent = val;
              saveState();
              if (typeof window.__cgRenderSupMusicUI === "function") window.__cgRenderSupMusicUI();
            }
          } else if (eid === "hv-title") {
            state.brand.heroVideo = state.brand.heroVideo || {};
            state.brand.heroVideo.title = val;
            saveState();
          }
        });

        switchErgebnisseMode("photos");

        const mediaListEl = $("#supMediaList");
        if (mediaListEl) {
          let upgradingMediaList = false;
          const upgradeSupMediaList = () => {
            if (upgradingMediaList) return;
            if (!mediaListEl.querySelector(".contact-line")) return;
            upgradingMediaList = true;
            mediaListEl.innerHTML = (state.media || []).map((m, i) => `
              <div class="sup-media-row">
                <span class="media-type">${m.type === "video" ? "Video" : "Foto"}</span>
                <input type="text" class="sm-title-inp" data-smi="${i}" value="${escHtml(m.title || "")}" placeholder="Name eingeben...">
                <button type="button" class="btn btn-wa btn-sm" data-save-mname="${i}" title="Namen speichern">✓</button>
                <button type="button" class="sup-del" style="padding:0 10px" data-del-m2="${i}" title="Löschen">✕</button>
              </div>
            `).join("");
            $$("[data-save-mname]", mediaListEl).forEach((b) => b.addEventListener("click", () => {
              const i = Number(b.dataset.saveMname);
              const inp = mediaListEl.querySelector(`.sm-title-inp[data-smi="${i}"]`);
              if (state.media[i] && inp) {
                state.media[i].title = inp.value.trim() || state.media[i].title;
                saveState();
                renderVideoSwitcher();
                initHeroVideoPlayer();
                if (typeof window.__cgRenderMusicAll === "function") window.__cgRenderMusicAll();
                showToast("Medien-Name gespeichert!");
              }
            }));
            $$("[data-del-m2]", mediaListEl).forEach((b) => b.addEventListener("click", async () => {
              const idx = Number(b.dataset.delM2);
              const it = state.media[idx];
              const delSrc = it?.src ? String(it.src).trim() : "";
              if (delSrc.startsWith("idb:")) { try { await idbDelete(delSrc.slice(4)); } catch (_) {} blobUrlCache.delete(delSrc); }
              state.media.splice(idx, 1);
              if (delSrc) {
                state.deletedMediaSrcs = Array.isArray(state.deletedMediaSrcs) ? state.deletedMediaSrcs : [];
                if (!state.deletedMediaSrcs.includes(delSrc)) state.deletedMediaSrcs.push(delSrc);
                if (state.brand?.heroVideo && String(state.brand.heroVideo.src || "").trim() === delSrc) {
                  const nextVid = (state.media || []).find((m) => m && m.type === "video" && m.src);
                  state.brand.heroVideo.src = nextVid ? nextVid.src : "";
                  if (nextVid && nextVid.title) state.brand.heroVideo.title = nextVid.title;
                }
              }
              if (it?.type === "audio") state.musicUserManaged = true;
              if (it?.type === "video") { state.videoUserManaged = true; saveVideoVault(); }
              saveState();
              renderSupervisorUI();
              renderVideoSwitcher();
              await initHeroVideoPlayer();
              if (typeof window.__cgRenderMusicAll === "function") window.__cgRenderMusicAll();
              showToast("Medium dauerhaft gel\u00F6scht");
            }));
            upgradingMediaList = false;
          };
          new MutationObserver(upgradeSupMediaList).observe(mediaListEl, { childList: true });
        }
      }

      // 4. 6 EIGENE SERVICE-FOTOS (NIEMALS MEHR VORHER/NACHHER-FOTO BEI TEPPICH! + AUTO JPG/PNG/WEBP FALLBACK + DIREKT-UPLOAD!)
      const DEFAULT_SVC_PHOTOS = {
        teppich:  "./assets/services/teppich.webp",
        garten:   "./assets/services/garten.webp",
        gebaeude: "./assets/services/gebaeude.webp",
        buero:    "./assets/services/buero.webp",
        winter:   "./assets/services/winter.webp",
        entruemp: "./assets/services/entruemp.webp"
      };
      const injectServicePhotos = async () => {
        const cards = $$("#cgServicesGrid .service-card");
        for (const card of cards) {
          if (card.querySelector(".svc-photo-box")) continue;
          const idx = Number(card.dataset.svcIdx);
          const svc = state.services[idx];
          if (!svc) continue;
          const cleanPhoto = (svc.photo && !svc.photo.includes("perser_nachher")) ? svc.photo : "";
          const rawSrc = cleanPhoto || DEFAULT_SVC_PHOTOS[svc.id] || "";
          const resolvedUrl = await resolveMediaSrc(rawSrc);
          const cacheUrl = (resolvedUrl && !resolvedUrl.startsWith("blob:") && !resolvedUrl.startsWith("data:") && !resolvedUrl.includes("?")) ? (resolvedUrl + "?v=99") : resolvedUrl;

          const box = document.createElement("div");
          box.className = "svc-photo-box";
          box.innerHTML = `
            <img alt="${escHtml(svc.name)}" loading="lazy" decoding="async">
            <label class="svc-photo-up" title="Eigenes Service-Foto hochladen">
              <input type="file" accept="image/*" style="display:none">
              📷 Foto laden
            </label>
          `;
          const img = box.querySelector("img");
          const fallbacks = (rawSrc && !rawSrc.startsWith("idb:") && rawSrc.endsWith(".jpg"))
            ? [rawSrc.replace(/\.jpg$/, ".png"), rawSrc.replace(/\.jpg$/, ".jpeg"), rawSrc.replace(/\.jpg$/, ".webp")]
            : [];
          let fbIdx = 0;

          if (cacheUrl) {
            img.src = cacheUrl;
            img.onerror = () => {
              if (fbIdx < fallbacks.length) {
                img.src = fallbacks[fbIdx++];
              } else {
                img.onerror = null;
                img.style.display = "none";
                box.classList.add("is-missing");
              }
            };
          } else {
            img.style.display = "none";
            box.classList.add("is-missing");
          }

          const upLbl = box.querySelector(".svc-photo-up");
          const upInp = box.querySelector('input[type="file"]');
          upLbl.addEventListener("click", (ev) => ev.stopPropagation());
          upInp.addEventListener("change", async (ev) => {
            const f = ev.target.files[0];
            if (!f || !supervisorUnlocked) return;
            const key = `svc_photo_${svc.id}_${Date.now()}`;
            await idbPut(key, f);
            svc.photo = "idb:" + key;
            saveState();
            const newUrl = await resolveMediaSrc(svc.photo);
            img.style.display = "block";
            img.src = newUrl;
            box.classList.remove("is-missing");
            box.style.display = "block";
            ev.target.value = "";
            showToast(`📷 Foto für ${svc.name} aktualisiert!`);
          });

          const topEl = card.querySelector(".service-top");
          if (topEl) topEl.after(box);
          else card.prepend(box);
        }
      };

      const svcGridEl = $("#cgServicesGrid");
      if (svcGridEl) {
        new MutationObserver(() => injectServicePhotos()).observe(svcGridEl, { childList: true });
        injectServicePhotos();
      }

      // 5. MODERNE SANFTE SCROLL-ANIMATION (START/VIDEO IMMER 100% SICHTBAR, KEIN VERSCHWINDEN!)
      const setupSmoothScrollReveal = () => {
        // Startbereich & Videoplayer niemals ausblenden!
        $$("#top .cg-slot, #top .hv-card").forEach((el) => {
          el.removeAttribute("data-cg-reveal");
          el.classList.add("cg-inview");
        });
        const targets = $$(
          ".service-card, .price-accordion-bar, #ergebnisse .panel-box, .review-card, .step-card, .plz-check-card, .contact-card, .ct-acc-card, .cg-custom-card"
        );
        targets.forEach((el, i) => {
          el.setAttribute("data-cg-reveal", "1");
          el.style.setProperty("--rev-delay", `${(i % 3) * 55}ms`);
        });
        if (!("IntersectionObserver" in window)) {
          targets.forEach((el) => el.classList.add("cg-inview"));
          return;
        }
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("cg-inview");
            }
          });
        }, { threshold: 0.02, rootMargin: "40px 0px 40px 0px" });
        targets.forEach((el) => io.observe(el));
        forceHeroAndVisibleReveal();
      };
      setupSmoothScrollReveal();

      // 6. UNIVERSELLE DESIGN-PASSENDE CUSTOM-SELECT DROPDOWNS (FULL HD/4K/8K, TEMPO, PREISE, SUPERVISOR, INSPEKTOR!)
      const initCgCustomSelects = () => {
        let pop = $("#cgSelectPopover");
        if (!pop) {
          pop = document.createElement("div");
          pop.id = "cgSelectPopover";
          pop.className = "cg-sel-pop";
          pop.setAttribute("role", "listbox");
          pop.setAttribute("aria-hidden", "true");
          document.body.appendChild(pop);
        }

        let activeSel = null;
        let activeBtn = null;

        const syncTriggerLabel = (sel) => {
          if (!sel) return;
          const wrap = sel.closest(".cg-sel-wrap");
          const btn = wrap ? wrap.querySelector(".cg-sel-trigger") : null;
          if (!btn) return;
          const opt = sel.options[sel.selectedIndex] || sel.options[0];
          const txtEl = btn.querySelector(".cg-sel-txt");
          if (txtEl) txtEl.textContent = opt ? opt.textContent : "";
          btn.disabled = !!sel.disabled;
        };

        const closePopover = () => {
          if (!pop.classList.contains("is-open")) return;
          pop.classList.remove("is-open", "is-dark-pop", "is-qual-pop");
          pop.setAttribute("aria-hidden", "true");
          if (activeBtn) {
            activeBtn.classList.remove("is-open");
            activeBtn.setAttribute("aria-expanded", "false");
          }
          activeSel = null;
          activeBtn = null;
        };

        const positionPopover = (btn) => {
          const r = btn.getBoundingClientRect();
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const minW = Math.max(r.width, btn.classList.contains("is-top-qual") ? 112 : 148);
          pop.style.minWidth = Math.min(minW, vw - 16) + "px";
          pop.style.maxWidth = Math.min(Math.max(r.width + 64, 240), vw - 16) + "px";
          pop.style.left = "0px";
          pop.style.top = "0px";
          const pr = pop.getBoundingClientRect();
          let left = r.left;
          if (btn.classList.contains("is-top-qual")) {
            left = r.right - pr.width;
          }
          if (left + pr.width > vw - 8) left = vw - pr.width - 8;
          if (left < 8) left = 8;
          const spaceBelow = vh - r.bottom - 10;
          const spaceAbove = r.top - 10;
          let top;
          if (spaceBelow >= Math.min(pr.height, 180) || spaceBelow >= spaceAbove) {
            top = r.bottom + 6;
            pop.style.maxHeight = Math.max(120, Math.min(280, spaceBelow)) + "px";
          } else {
            const h = Math.min(pr.height, Math.max(120, Math.min(280, spaceAbove)));
            top = Math.max(8, r.top - h - 6);
            pop.style.maxHeight = h + "px";
          }
          pop.style.left = Math.round(left) + "px";
          pop.style.top = Math.round(top) + "px";
        };

        const openPopover = (sel, btn) => {
          if (activeSel === sel && pop.classList.contains("is-open")) {
            closePopover();
            return;
          }
          closePopover();
          activeSel = sel;
          activeBtn = btn;

          const isDarkCtx = document.documentElement.getAttribute("data-theme") === "dark"
            || !!sel.closest("#cgStyleInspector")
            || sel.classList.contains("is-top-qual");
          pop.classList.toggle("is-dark-pop", isDarkCtx);
          pop.classList.toggle("is-qual-pop", sel.classList.contains("is-top-qual"));

          const opts = Array.from(sel.options);
          pop.innerHTML = opts.map((o, idx) => {
            const isSel = idx === sel.selectedIndex;
            const dis = o.disabled ? "disabled" : "";
            return `<button type="button" class="cg-sel-opt ${isSel ? "is-selected" : ""}" data-opt-idx="${idx}" role="option" aria-selected="${isSel}" ${dis}>
              <span class="cg-sel-opt-lbl">${o.textContent}</span>
              <span class="cg-sel-opt-chk" aria-hidden="true">${isSel ? "✓" : ""}</span>
            </button>`;
          }).join("");

          $$(".cg-sel-opt", pop).forEach((item) => {
            item.addEventListener("click", (e) => {
              e.stopPropagation();
              const idx = Number(item.dataset.optIdx);
              if (sel.selectedIndex !== idx) {
                sel.selectedIndex = idx;
                sel.dispatchEvent(new Event("input", { bubbles: true }));
                sel.dispatchEvent(new Event("change", { bubbles: true }));
              }
              syncTriggerLabel(sel);
              closePopover();
            });
          });

          btn.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          pop.classList.add("is-open");
          pop.setAttribute("aria-hidden", "false");
          positionPopover(btn);
          const selItem = pop.querySelector(".cg-sel-opt.is-selected");
          if (selItem) selItem.scrollIntoView({ block: "nearest" });
        };

        const enhanceOne = (sel) => {
          if (!sel || sel.dataset.cgSelBound === "1") {
            syncTriggerLabel(sel);
            return;
          }
          sel.dataset.cgSelBound = "1";
          const wrap = document.createElement("div");
          wrap.className = "cg-sel-wrap";
          if (sel.classList.contains("is-top-qual")) wrap.classList.add("is-inline-wrap", "is-top-qual-wrap");
          else if (sel.classList.contains("hv-sel")) wrap.classList.add("is-inline-wrap", "is-hv-wrap");
          else if (sel.classList.contains("insp-select")) wrap.classList.add("is-insp-wrap");
          else if (sel.classList.contains("ts-col")) wrap.classList.add("is-tscol-wrap");
          if (sel.style.flex) wrap.style.flex = sel.style.flex;
          if (sel.style.minWidth) wrap.style.minWidth = sel.style.minWidth;

          sel.parentNode.insertBefore(wrap, sel);
          wrap.appendChild(sel);
          sel.classList.add("cg-native-sel-hidden");

          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "cg-sel-trigger " + Array.from(sel.classList).filter((c) => c !== "cg-native-sel-hidden").join(" ");
          btn.setAttribute("aria-haspopup", "listbox");
          btn.setAttribute("aria-expanded", "false");
          if (sel.title) btn.title = sel.title;
          if (sel.getAttribute("aria-label")) btn.setAttribute("aria-label", sel.getAttribute("aria-label"));
          btn.innerHTML = `<span class="cg-sel-txt"></span><span class="cg-sel-chev" aria-hidden="true">▾</span>`;
          wrap.appendChild(btn);

          btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (liveEditActive && sel.closest("[data-edit-id]") && !sel.closest("#cgStyleInspector") && !sel.closest(".cg-modal")) return;
            openPopover(sel, btn);
          });
          sel.addEventListener("change", () => syncTriggerLabel(sel));
          sel.addEventListener("input", () => syncTriggerLabel(sel));
          syncTriggerLabel(sel);
        };

        const enhanceAll = (root = document) => {
          $$("select", root).forEach(enhanceOne);
        };

        window.__cgEnhanceSelects = enhanceAll;
        window.__cgSyncSelects = () => $$("select[data-cg-sel-bound='1']").forEach(syncTriggerLabel);
        window.__cgCloseSelectPop = closePopover;

        // Global outside-click / escape / scroll close
        document.addEventListener("click", (e) => {
          if (!pop.classList.contains("is-open")) return;
          if (e.target.closest("#cgSelectPopover") || e.target.closest(".cg-sel-trigger")) return;
          closePopover();
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape") closePopover();
        });
        window.addEventListener("resize", closePopover, { passive: true });
        window.addEventListener("scroll", () => {
          if (pop.classList.contains("is-open") && activeBtn) positionPopover(activeBtn);
        }, { passive: true, capture: true });

        // Observe dynamically populated selects (calcType, qfService, supPriceCat, inspNavTarget, etc.)
        const mo = new MutationObserver((muts) => {
          let needsEnhance = false;
          for (const m of muts) {
            if (m.target && m.target.tagName === "SELECT") {
              syncTriggerLabel(m.target);
            } else if (m.addedNodes && m.addedNodes.length) {
              for (const n of m.addedNodes) {
                if (n.nodeType === 1 && (n.tagName === "SELECT" || (n.querySelector && n.querySelector("select")))) {
                  needsEnhance = true;
                  break;
                }
              }
            }
          }
          if (needsEnhance) enhanceAll(document);
        });
        mo.observe(document.body, { childList: true, subtree: true });

        // Intercept programmatic .value updates on HTMLSelectElement so triggers NEVER go stale!
        const valDesc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
        if (valDesc && valDesc.set) {
          Object.defineProperty(HTMLSelectElement.prototype, "value", {
            get() { return valDesc.get.call(this); },
            set(v) {
              valDesc.set.call(this, v);
              if (this.dataset && this.dataset.cgSelBound === "1") syncTriggerLabel(this);
            },
            configurable: true
          });
        }

        enhanceAll(document);
      };
      initCgCustomSelects();

      // 7. BERLIN LIVE-UHR (DIGITAL OHNE SEKUNDEN + ANALOG-MODAL), KALENDER-MODAL & 5-TAGE-WETTER-MODAL
      const initBerlinLiveHeaderAndModals = () => {
        const tz = "Europe/Berlin";

        const getBerlinNowParts = () => {
          const now = new Date();
          const fmt = new Intl.DateTimeFormat("de-DE", {
            timeZone: tz,
            year: "numeric", month: "2-digit", day: "2-digit",
            weekday: "short",
            hour: "2-digit", minute: "2-digit", second: "2-digit",
            hour12: false
          });
          const p = {};
          fmt.formatToParts(now).forEach((x) => { p[x.type] = x.value; });
          const hour = Number(p.hour) % 24;
          const minute = Number(p.minute);
          const second = Number(p.second);
          const ms = now.getMilliseconds();
          const year = Number(p.year);
          const month = Number(p.month);
          const day = Number(p.day);
          const weekdayShort = (p.weekday || "").replace(/\.$/, "");
          return { now, hour, minute, second, ms, year, month, day, weekdayShort, p };
        };

        const getIsoWeek = (y, m, d) => {
          const dt = new Date(Date.UTC(y, m - 1, d));
          const dayNum = dt.getUTCDay() || 7;
          dt.setUTCDate(dt.getUTCDate() + 4 - dayNum);
          const yearStart = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
          return Math.ceil((((dt - yearStart) / 86400000) + 1) / 7);
        };

        // ---- A. HEADER DIGITAL CLOCK (OHNE SEKUNDEN!) & DATE ----
        const hdrTimeTxt = $("#cgHdrTimeTxt");
        const hdrDateTxt = $("#cgHdrDateTxt");
        const updateHeaderClock = () => {
          const b = getBerlinNowParts();
          const hh = String(b.hour).padStart(2, "0");
          const mm = String(b.minute).padStart(2, "0");
          if (hdrTimeTxt) hdrTimeTxt.textContent = `${hh}:${mm}`;
          if (hdrDateTxt) {
            const isNarrow = window.innerWidth <= 980;
            hdrDateTxt.textContent = isNarrow
              ? `${String(b.day).padStart(2, "0")}.${String(b.month).padStart(2, "0")}.`
              : `${b.weekdayShort}, ${String(b.day).padStart(2, "0")}.${String(b.month).padStart(2, "0")}.`;
          }
        };
        updateHeaderClock();
        setInterval(updateHeaderClock, 5000);
        window.addEventListener("resize", updateHeaderClock, { passive: true });

        // ---- B. ANALOGUHR SVG TICKS & SILKY SWEEP ANIMATION ----
        const ticksG = $("#cgAnalogTicks");
        if (ticksG && !ticksG.children.length) {
          let svgStr = "";
          for (let i = 0; i < 60; i++) {
            const ang = i * 6;
            const isHr = i % 5 === 0;
            const isQtr = i % 15 === 0;
            const y1 = isHr ? 18 : 21;
            const y2 = isHr ? 31 : 26;
            const sw = isHr ? 2.8 : 1.1;
            const cls = isQtr ? "clk-tick-qtr" : (isHr ? "clk-tick-hr" : "clk-tick-min");
            svgStr += `<line class="${cls}" x1="120" y1="${y1}" x2="120" y2="${y2}" stroke-width="${sw}" stroke-linecap="round" transform="rotate(${ang} 120 120)"/>`;
          }
          ticksG.innerHTML = svgStr;
        }

        let analogRaf = null;
        const tickAnalogModal = () => {
          const mod = $("#cgClockModal");
          if (!mod || !mod.classList.contains("is-open")) {
            analogRaf = null;
            return;
          }
          const b = getBerlinNowParts();
          const secExact = b.second + b.ms / 1000;
          const minExact = b.minute + secExact / 60;
          const hrExact = (b.hour % 12) + minExact / 60;

          $("#cgHandSec")?.setAttribute("transform", `rotate(${(secExact * 6).toFixed(2)} 120 120)`);
          $("#cgHandMin")?.setAttribute("transform", `rotate(${(minExact * 6).toFixed(2)} 120 120)`);
          $("#cgHandHour")?.setAttribute("transform", `rotate(${(hrExact * 30).toFixed(2)} 120 120)`);

          const hh = String(b.hour).padStart(2, "0");
          const mm = String(b.minute).padStart(2, "0");
          const ss = String(b.second).padStart(2, "0");
          const dig = $("#cgClockDigital");
          if (dig) dig.textContent = `${hh}:${mm}:${ss}`;

          const fullDate = new Intl.DateTimeFormat("de-DE", {
            timeZone: tz, weekday: "long", day: "2-digit", month: "long", year: "numeric"
          }).format(b.now);
          const dEl = $("#cgClockDateFull");
          if (dEl) dEl.textContent = fullDate;

          const phEl = $("#cgClockPhase");
          if (phEl) {
            phEl.textContent = b.hour >= 6 && b.hour < 11 ? "🌅 Guten Morgen · Berlin"
              : b.hour >= 11 && b.hour < 17 ? "☀️ Tagsüber · Berlin"
              : b.hour >= 17 && b.hour < 22 ? "🌆 Guten Abend · Berlin"
              : "🌙 Nachtzeit · Berlin";
          }
          const kwEl = $("#cgClockKw");
          if (kwEl) kwEl.textContent = `KW ${getIsoWeek(b.year, b.month, b.day)}`;

          analogRaf = requestAnimationFrame(tickAnalogModal);
        };

        // ---- C. INTERAKTIVER BERLIN-KALENDER (INKL. BERLINER FEIERTAGE!) ----
        const getBerlinHolidays = (year) => {
          const map = {};
          const put = (m, d, name) => { map[`${year}-${String(m).padStart(2,"0")}-${String(d).padStart(2,"0")}`] = name; };
          put(1, 1, "Neujahr");
          put(3, 8, "Internationaler Frauentag (Berlin)");
          put(5, 1, "Tag der Arbeit");
          put(10, 3, "Tag der Deutschen Einheit");
          put(12, 25, "1. Weihnachtstag");
          put(12, 26, "2. Weihnachtstag");
          // Ostersonntag nach Gauß/Meeus
          const a = year % 19, b = Math.floor(year / 100), c = year % 100;
          const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
          const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
          const i = Math.floor(c / 4), k = c % 4;
          const l = (32 + 2 * e + 2 * i - h - k) % 7;
          const m = Math.floor((a + 11 * h + 22 * l) / 451);
          const eMonth = Math.floor((h + l - 7 * m + 114) / 31);
          const eDay = ((h + l - 7 * m + 114) % 31) + 1;
          const addDays = (off, label) => {
            const dt = new Date(Date.UTC(year, eMonth - 1, eDay + off));
            put(dt.getUTCMonth() + 1, dt.getUTCDate(), label);
          };
          addDays(-2, "Karfreitag");
          addDays(1, "Ostermontag");
          addDays(39, "Christi Himmelfahrt");
          addDays(50, "Pfingstmontag");
          return map;
        };

        const MONTHS_DE = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
        const WDAYS_FULL = ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
        const initB = getBerlinNowParts();
        let calYear = initB.year;
        let calMonth = initB.month - 1;
        let calSelectedKey = `${initB.year}-${String(initB.month).padStart(2,"0")}-${String(initB.day).padStart(2,"0")}`;

        let lastCalDetTs = 0;
        const fitCalSingleLine = (el, minPx) => {
          if (!el) return;
          el.style.fontSize = "";
          let fs = parseFloat(getComputedStyle(el).fontSize) || 12;
          let guard = 0;
          while (el.scrollWidth > el.clientWidth + 1 && fs > minPx && guard < 18) {
            fs -= 0.45;
            el.style.fontSize = fs.toFixed(2) + "px";
            guard++;
          }
        };
        const renderCalDetail = (y, m1, d, holidays) => {
          const box = $("#cgCalDetailCard");
          if (!box) return;
          const key = `${y}-${String(m1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
          const dt = new Date(Date.UTC(y, m1 - 1, d));
          const curTs = dt.getTime();
          const slideCls = lastCalDetTs === 0 ? "is-fade" : (curTs > lastCalDetTs ? "is-next" : (curTs < lastCalDetTs ? "is-prev" : "is-fade"));
          lastCalDetTs = curTs;
          const lg = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
          const WDAYS_I18N = {
            de: ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],
            tr: ["Pazar","Pazartesi","Sal\u0131","\u00C7ar\u015Famba","Per\u015Fembe","Cuma","Cumartesi"],
            en: ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
          };
          const wday = (WDAYS_I18N[lg] || WDAYS_I18N.de)[dt.getUTCDay()];
          const kw = getIsoWeek(y, m1, d);
          const hol = holidays[key];
          const dow = dt.getUTCDay();
          const isSun = dow === 0;
          const isSat = dow === 6;
          const TXT = {
            de: {
              closedBadge: "\uD83D\uDD12 GESCHLOSSEN",
              openBadge: "\u2713 GE\u00D6FFNET",
              holLine: (n) => `Feiertag (Berlin): ${n} \u00B7 Geschlossen`,
              sunLine: "Sonntag \u00B7 Betrieb & Telefon geschlossen",
              satLine: "Ge\u00F6ffnet \u00B7 Telefon Sa 10:00\u201315:00 Uhr",
              wkLine:  "Ge\u00F6ffnet \u00B7 Telefon Mo\u2013Fr 09:00\u201318:00 Uhr",
              noteClosed: "WhatsApp 24/7 erreichbar \u00B7 Antwort am n\u00E4chsten Werktag",
              noteOpen:   "WhatsApp 24/7 erreichbar \u00B7 Direkte Beratung & Termine",
              mHolLbl: "Feiertage (geschlossen):",
              mHolNone: "Keine gesetzlichen Berliner Feiertage in diesem Monat"
            },
            tr: {
              closedBadge: "\uD83D\uDD12 KAPALI",
              openBadge: "\u2713 A\u00C7IK",
              holLine: (n) => `Resmi Tatil (Berlin): ${n} \u00B7 Kapal\u0131`,
              sunLine: "Pazar \u00B7 \u0130\u015Fletme ve telefon kapal\u0131",
              satLine: "A\u00E7\u0131k \u00B7 Telefon Cmt 10:00\u201315:00",
              wkLine:  "A\u00E7\u0131k \u00B7 Telefon Pzt\u2013Cum 09:00\u201318:00",
              noteClosed: "WhatsApp 7/24 a\u00E7\u0131k \u00B7 Yan\u0131t sonraki i\u015F g\u00FCn\u00FCnde",
              noteOpen:   "WhatsApp 7/24 a\u00E7\u0131k \u00B7 H\u0131zl\u0131 randevu ve bilgi",
              mHolLbl: "Resmi tatiller (kapal\u0131):",
              mHolNone: "Bu ayda resmi Berlin tatili bulunmuyor"
            },
            en: {
              closedBadge: "\uD83D\uDD12 CLOSED",
              openBadge: "\u2713 OPEN",
              holLine: (n) => `Public Holiday (Berlin): ${n} \u00B7 Closed`,
              sunLine: "Sunday \u00B7 Business & phone closed",
              satLine: "Open \u00B7 Phone Sat 10:00\u201315:00",
              wkLine:  "Open \u00B7 Phone Mon\u2013Fri 09:00\u201318:00",
              noteClosed: "WhatsApp 24/7 \u00B7 Reply on the next working day",
              noteOpen:   "WhatsApp 24/7 \u00B7 Fast booking & consultation",
              mHolLbl: "Public holidays (closed):",
              mHolNone: "No Berlin public holidays in this month"
            }
          };
          const T = TXT[lg] || TXT.de;
          const isClosed = !!(hol || isSun);
          const statusBadge = `<span class="cal-v227-st ${isClosed ? "is-closed" : "is-open"}">${isClosed ? T.closedBadge : T.openBadge}</span>`;
          const mainLine = hol ? T.holLine(hol) : (isSun ? T.sunLine : (isSat ? T.satLine : T.wkLine));
          const subLine = isClosed ? T.noteClosed : T.noteOpen;
          const mPrefix = `${y}-${String(m1).padStart(2,"0")}-`;
          const monthHols = Object.keys(holidays).filter((k) => k.startsWith(mPrefix)).sort().map((k) => `${k.slice(8,10)}.${k.slice(5,7)}. ${holidays[k]}`);
          const monthLine = monthHols.length ? `<strong>${T.mHolLbl}</strong> ${monthHols.join(" \u00B7 ")}` : `<span class="is-calm">${T.mHolNone}</span>`;
          box.innerHTML = `
            <div class="cal-v228-inner ${slideCls}">
              <div class="cal-det-top">
                <strong class="cal-v228-date">${wday}, ${String(d).padStart(2,"0")}.${String(m1).padStart(2,"0")}.${y}</strong>
                <div class="cal-v227-pills">${statusBadge}<span class="lm-pill is-gold">KW ${kw}</span></div>
              </div>
              <div class="cal-v228-1l cal-det-sub ${isClosed ? "is-closed-txt" : "is-open-txt"}" title="${mainLine.replace(/"/g,"&quot;")}">${mainLine}</div>
              <div class="cal-v228-1l cal-v228-note" title="${subLine.replace(/"/g,"&quot;")}">${subLine}</div>
              <div class="cal-v228-1l cal-v228-mhol">${monthLine}</div>
            </div>
          `;
          requestAnimationFrame(() => {
            box.querySelectorAll(".cal-v228-1l").forEach((el) => fitCalSingleLine(el, 8.8));
            fitCalSingleLine(box.querySelector(".cal-v228-date"), 10.5);
          });
        };

        const renderCalendar = (animDir = 0) => {
          const grid = $("#cgCalGrid");
          const title = $("#cgCalMonthTitle");
          if (!grid || !title) return;
          const today = getBerlinNowParts();
          const todayKey = `${today.year}-${String(today.month).padStart(2,"0")}-${String(today.day).padStart(2,"0")}`;
          const holidays = getBerlinHolidays(calYear);
          title.textContent = `${MONTHS_DE[calMonth]} ${calYear}`;

          const firstDay = new Date(Date.UTC(calYear, calMonth, 1));
          const startPad = (firstDay.getUTCDay() + 6) % 7; // Mo=0 .. So=6
          const daysInMonth = new Date(Date.UTC(calYear, calMonth + 1, 0)).getUTCDate();
          const prevMonthDays = new Date(Date.UTC(calYear, calMonth, 0)).getUTCDate();

          let cells = "";
          for (let i = startPad - 1; i >= 0; i--) {
            cells += `<span class="cal-cell is-muted">${prevMonthDays - i}</span>`;
          }
          for (let d = 1; d <= daysInMonth; d++) {
            const key = `${calYear}-${String(calMonth + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
            const dt = new Date(Date.UTC(calYear, calMonth, d));
            const isToday = key === todayKey;
            const isSel = key === calSelectedKey;
            const isHol = !!holidays[key];
            const isSun = dt.getUTCDay() === 0;
            const cls = [
              "cal-cell",
              isToday ? "is-today" : "",
              isSel ? "is-selected" : "",
              isHol ? "is-holiday" : "",
              isSun ? "is-sunday" : ""
            ].filter(Boolean).join(" ");
            cells += `<button type="button" class="${cls}" data-cday="${d}" title="${holidays[key] || ""}"><span>${d}</span>${isHol ? '<i class="cal-hdot"></i>' : ''}</button>`;
          }
          const totalUsed = startPad + daysInMonth;
          const rem = (7 - (totalUsed % 7)) % 7;
          for (let n = 1; n <= rem; n++) {
            cells += `<span class="cal-cell is-muted">${n}</span>`;
          }

          grid.classList.remove("cal-anim-l", "cal-anim-r");
          void grid.offsetWidth;
          if (animDir < 0) grid.classList.add("cal-anim-l");
          else if (animDir > 0) grid.classList.add("cal-anim-r");
          grid.innerHTML = cells;

          $$("button[data-cday]", grid).forEach((btn) => btn.addEventListener("click", () => {
            const d = Number(btn.dataset.cday);
            calSelectedKey = `${calYear}-${String(calMonth + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
            $$("button[data-cday]", grid).forEach((b) => b.classList.toggle("is-selected", b === btn));
            renderCalDetail(calYear, calMonth + 1, d, holidays);
          }));

          const selParts = calSelectedKey.split("-").map(Number);
          if (selParts[0] === calYear && selParts[1] === calMonth + 1) {
            renderCalDetail(selParts[0], selParts[1], selParts[2], holidays);
          } else {
            renderCalDetail(calYear, calMonth + 1, 1, holidays);
          }
        };

        $("#cgCalPrev")?.addEventListener("click", () => {
          calMonth--;
          if (calMonth < 0) { calMonth = 11; calYear--; }
          renderCalendar(-1);
        });
        $("#cgCalNext")?.addEventListener("click", () => {
          calMonth++;
          if (calMonth > 11) { calMonth = 0; calYear++; }
          renderCalendar(1);
        });
        $("#cgCalTodayBtn")?.addEventListener("click", () => {
          const t = getBerlinNowParts();
          calYear = t.year;
          calMonth = t.month - 1;
          calSelectedKey = `${t.year}-${String(t.month).padStart(2,"0")}-${String(t.day).padStart(2,"0")}`;
          renderCalendar(0);
        });

        // ---- D. BERLIN 5-TAGE-WETTER MIT ANIMIERTEN WETTER-SVGS (LIVE OPEN-METEO + CACHE/FALLBACK) ----
        const WEATHER_CACHE_KEY = "cleango_v81_berlin_weather";

        const classifyWmo = (code, isDay = 1) => {
          const c = Number(code);
          if (c === 0) return { kind: isDay ? "sun" : "moon", label: isDay ? "Sonnig & klar" : "Klare Nacht" };
          if (c === 1 || c === 2) return { kind: isDay ? "partly" : "mooncloud", label: c === 1 ? "Heiter" : "Leicht bewölkt" };
          if (c === 3) return { kind: "cloud", label: "Bewölkt" };
          if (c === 45 || c === 48) return { kind: "fog", label: "Nebel / Dunst" };
          if ([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(c)) return { kind: "rain", label: c >= 63 || c >= 81 ? "Kräftiger Regen" : "Leichter Regen" };
          if ([71,73,75,77,85,86].includes(c)) return { kind: "snow", label: "Schneefall" };
          if ([95,96,99].includes(c)) return { kind: "storm", label: "Gewitter" };
          return { kind: "partly", label: "Wechselhaft" };
        };

        const buildAnimatedWeatherSvg = (kind, large = false) => {
          const cls = large ? "wa-svg-lg" : "wa-svg-sm";
          if (kind === "sun") {
            return `<svg class="w-anim-svg ${cls} is-sun" viewBox="0 0 64 64" aria-hidden="true">
              <g class="wa-rays" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round">
                <line x1="32" y1="6" x2="32" y2="14"/><line x1="32" y1="50" x2="32" y2="58"/>
                <line x1="6" y1="32" x2="14" y2="32"/><line x1="50" y1="32" x2="58" y2="32"/>
                <line x1="13.6" y1="13.6" x2="19.3" y2="19.3"/><line x1="44.7" y1="44.7" x2="50.4" y2="50.4"/>
                <line x1="50.4" y1="13.6" x2="44.7" y2="19.3"/><line x1="19.3" y1="44.7" x2="13.6" y2="50.4"/>
              </g>
              <circle class="wa-core" cx="32" cy="32" r="13" fill="#f59e0b" stroke="#fde68a" stroke-width="2.2"/>
            </svg>`;
          }
          if (kind === "moon") {
            return `<svg class="w-anim-svg ${cls} is-moon" viewBox="0 0 64 64" aria-hidden="true">
              <circle class="wa-star s1" cx="48" cy="16" r="2.2" fill="#fde68a"/>
              <circle class="wa-star s2" cx="53" cy="28" r="1.6" fill="#fef3c7"/>
              <circle class="wa-star s3" cx="42" cy="11" r="1.4" fill="#fbbf24"/>
              <path class="wa-moon-body" d="M38 45a16 16 0 0 1-15-22 16 16 0 1 0 21 20 15.5 15.5 0 0 1-6 2z" fill="#f6dca0" stroke="#fbbf24" stroke-width="1.8"/>
            </svg>`;
          }
          if (kind === "partly" || kind === "mooncloud") {
            const cel = kind === "partly"
              ? `<g class="wa-rays" transform-origin="24px 24px" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round">
                   <line x1="24" y1="7" x2="24" y2="12"/><line x1="11" y1="24" x2="6" y2="24"/>
                   <line x1="14" y1="14" x2="10.5" y2="10.5"/><line x1="34" y1="14" x2="37.5" y2="10.5"/>
                 </g><circle cx="24" cy="24" r="9.5" fill="#f59e0b" stroke="#fde68a" stroke-width="1.6"/>`
              : `<path d="M27 31a10 10 0 0 1-9-14 10 10 0 1 0 13 13 9 9 0 0 1-4 1z" fill="#f6dca0"/>`;
            return `<svg class="w-anim-svg ${cls} is-partly" viewBox="0 0 64 64" aria-hidden="true">
              ${cel}
              <path class="wa-cloud" d="M22 48h24a10 10 0 0 0 1.4-19.9A13 13 0 0 0 22.8 25a11 11 0 0 0-.8 23z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.6"/>
            </svg>`;
          }
          if (kind === "rain") {
            return `<svg class="w-anim-svg ${cls} is-rain" viewBox="0 0 64 64" aria-hidden="true">
              <path class="wa-cloud" d="M18 39h28a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 22 17.5a11 11 0 0 0-4 21.5z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.6"/>
              <g class="wa-drops" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round">
                <line class="d1" x1="23" y1="43" x2="19" y2="54"/>
                <line class="d2" x1="33" y1="43" x2="29" y2="55"/>
                <line class="d3" x1="43" y1="43" x2="39" y2="54"/>
              </g>
            </svg>`;
          }
          if (kind === "snow") {
            return `<svg class="w-anim-svg ${cls} is-snow" viewBox="0 0 64 64" aria-hidden="true">
              <path class="wa-cloud" d="M18 39h28a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 22 17.5a11 11 0 0 0-4 21.5z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.6"/>
              <g class="wa-flakes" fill="#bae6fd">
                <circle class="f1" cx="22" cy="48" r="2.6"/>
                <circle class="f2" cx="32" cy="51" r="2.8"/>
                <circle class="f3" cx="42" cy="48" r="2.5"/>
              </g>
            </svg>`;
          }
          if (kind === "storm") {
            return `<svg class="w-anim-svg ${cls} is-storm" viewBox="0 0 64 64" aria-hidden="true">
              <path class="wa-cloud" d="M17 38h29a9.5 9.5 0 0 0 1.5-18.9A13 13 0 0 0 22 16.5a11 11 0 0 0-5 21.5z" fill="#64748b" stroke="#cbd5e1" stroke-width="1.5"/>
              <polygon class="wa-bolt" points="33,36 25,49 32,49 28,60 41,45 34,45" fill="#fbbf24"/>
            </svg>`;
          }
          if (kind === "fog") {
            return `<svg class="w-anim-svg ${cls} is-fog" viewBox="0 0 64 64" aria-hidden="true">
              <path class="wa-cloud" d="M19 35h26a8.5 8.5 0 0 0 1.3-16.9A11.5 11.5 0 0 0 23.5 16a9.5 9.5 0 0 0-4.5 19z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5"/>
              <g class="wa-mist" stroke="#94a3b8" stroke-width="3" stroke-linecap="round">
                <line class="m1" x1="14" y1="43" x2="50" y2="43"/>
                <line class="m2" x1="18" y1="50" x2="46" y2="50"/>
              </g>
            </svg>`;
          }
          return `<svg class="w-anim-svg ${cls} is-cloud" viewBox="0 0 64 64" aria-hidden="true">
            <path class="wa-cloud-back" d="M26 32h20a7 7 0 0 0 1-14 9 9 0 0 0-17-2 8 8 0 0 0-4 16z" fill="#94a3b8" opacity="0.65"/>
            <path class="wa-cloud" d="M17 45h29a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 22 23.5a11 11 0 0 0-5 21.5z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.6"/>
          </svg>`;
        };

        const buildOfflineFallbackWeather = () => {
          const b = getBerlinNowParts();
          const m = b.month;
          const base = (m >= 5 && m <= 8) ? 22 : (m === 4 || m === 9 || m === 10) ? 14 : 5;
          const isDay = b.hour >= 7 && b.hour < 19 ? 1 : 0;
          const daily = [];
          for (let i = 0; i < 5; i++) {
            const dt = new Date(Date.UTC(b.year, b.month - 1, b.day + i));
            const iso = dt.toISOString().slice(0, 10);
            const codes = [2, 1, 3, 61, 2];
            daily.push({
              date: iso,
              code: codes[i % codes.length],
              max: base + (i === 1 ? 2 : (i === 3 ? -2 : 1)),
              min: base - 5 + (i % 2),
              pop: i === 3 ? 60 : 15
            });
          }
          return {
            ts: Date.now(),
            offline: true,
            current: { temp: base, feels: base - 1, hum: 64, wind: 12, code: 2, isDay },
            daily
          };
        };

        let berlinWeatherData = null;

        const renderWeatherUI = (data) => {
          if (!data || !data.current) return;
          berlinWeatherData = data;
          const cur = data.current;
          const info = classifyWmo(cur.code, cur.isDay);
          window.__cgLiveWeather = { kind: info.kind, code: cur.code, temp: cur.temp, isDay: cur.isDay };

          // Header Mini-Wetter
          const hIco = $("#cgHdrWeatherIco");
          const hTmp = $("#cgHdrWeatherTemp");
          if (hIco) hIco.innerHTML = buildAnimatedWeatherSvg(info.kind, false);
          if (hTmp) hTmp.textContent = `${Math.round(cur.temp)}°`;

          // Modal Hero
          const heroAnim = $("#cgWeatherHeroAnim");
          if (heroAnim) heroAnim.innerHTML = buildAnimatedWeatherSvg(info.kind, true);
          if ($("#cgWeatherCurTemp")) $("#cgWeatherCurTemp").textContent = `${Math.round(cur.temp)}°C`;
          if ($("#cgWeatherCurCond")) $("#cgWeatherCurCond").textContent = info.label;
          if ($("#cgWeatherFeels")) $("#cgWeatherFeels").textContent = `🌡️ Gefühlt ${Math.round(cur.feels)}°`;
          if ($("#cgWeatherWind")) $("#cgWeatherWind").textContent = `💨 ${Math.round(cur.wind)} km/h`;
          if ($("#cgWeatherHum")) $("#cgWeatherHum").textContent = `💧 ${Math.round(cur.hum)} %`;
          const upd = $("#cgWeatherUpdated");
          if (upd) {
            const tStr = new Intl.DateTimeFormat("de-DE", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(new Date(data.ts || Date.now()));
            upd.textContent = data.offline ? "Berlin · Offline-Vorschau (tippe ↻ für Live)" : `Live für Berlin · Stand ${tStr} Uhr`;
          }

          // 5-Tage-Vorhersage
          const fcList = $("#cgWeatherForecastList");
          if (fcList && Array.isArray(data.daily)) {
            const allMin = Math.min(...data.daily.map((d) => d.min));
            const allMax = Math.max(...data.daily.map((d) => d.max));
            const span = Math.max(1, allMax - allMin);
            const dayFmt = new Intl.DateTimeFormat("de-DE", { weekday: "short", day: "2-digit", month: "2-digit" });
            fcList.innerHTML = data.daily.slice(0, 5).map((d, idx) => {
              const dt = new Date(d.date + "T12:00:00Z");
              const lbl = idx === 0 ? "Heute" : idx === 1 ? "Morgen" : dayFmt.format(dt).replace(",", "");
              const di = classifyWmo(d.code, 1);
              const leftPct = ((d.min - allMin) / span) * 100;
              const widthPct = Math.max(16, ((d.max - d.min) / span) * 100);
              return `
                <div class="w-fc-row ${idx === 0 ? "is-today" : ""}" style="animation-delay:${idx * 55}ms">
                  <div class="w-fc-day">
                    <strong>${lbl}</strong>
                    <span>${di.label}</span>
                  </div>
                  <div class="w-fc-ico">${buildAnimatedWeatherSvg(di.kind, false)}</div>
                  <div class="w-fc-pop" title="Regenwahrscheinlichkeit">💧 ${Math.round(d.pop || 0)}%</div>
                  <div class="w-fc-temps">
                    <span class="w-tmin">${Math.round(d.min)}°</span>
                    <span class="w-tbar"><i style="left:${leftPct.toFixed(0)}%;width:${Math.min(100 - leftPct, widthPct).toFixed(0)}%"></i></span>
                    <span class="w-tmax">${Math.round(d.max)}°</span>
                  </div>
                </div>
              `;
            }).join("");
          }
        };

        const fetchBerlinWeather = async (force = false) => {
          if (!force) {
            try {
              const raw = localStorage.getItem(WEATHER_CACHE_KEY);
              if (raw) {
                const cached = JSON.parse(raw);
                if (cached && cached.current && (Date.now() - cached.ts) < 20 * 60 * 1000) {
                  renderWeatherUI(cached);
                  return;
                }
              }
            } catch (_) {}
          }
          if (!berlinWeatherData) renderWeatherUI(buildOfflineFallbackWeather());
          try {
            const url = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.405&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FBerlin&forecast_days=5";
            const res = await fetch(url, { cache: "no-store" });
            if (!res.ok) throw new Error("HTTP " + res.status);
            const j = await res.json();
            const parsed = {
              ts: Date.now(),
              offline: false,
              current: {
                temp: j.current?.temperature_2m ?? 12,
                feels: j.current?.apparent_temperature ?? j.current?.temperature_2m ?? 11,
                hum: j.current?.relative_humidity_2m ?? 60,
                wind: j.current?.wind_speed_10m ?? 10,
                code: j.current?.weather_code ?? 2,
                isDay: j.current?.is_day ?? 1
              },
              daily: (j.daily?.time || []).slice(0, 5).map((dateStr, idx) => ({
                date: dateStr,
                code: j.daily.weather_code?.[idx] ?? 2,
                max: j.daily.temperature_2m_max?.[idx] ?? 15,
                min: j.daily.temperature_2m_min?.[idx] ?? 7,
                pop: j.daily.precipitation_probability_max?.[idx] ?? 10
              }))
            };
            try { localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(parsed)); } catch (_) {}
            renderWeatherUI(parsed);
          } catch (_) {
            if (!berlinWeatherData) renderWeatherUI(buildOfflineFallbackWeather());
          }
        };

        const openLiveWidgetModal = (modalId) => {
          closeAllModals();
          openModal(modalId);
          if (modalId === "cgClockModal") {
            if (analogRaf) cancelAnimationFrame(analogRaf);
            tickAnalogModal();
          } else if (modalId === "cgCalendarModal") {
            renderCalendar(0);
          } else if (modalId === "cgWeatherModal") {
            fetchBerlinWeather(false);
          }
        };

        $("#cgHdrTimeBtn")?.addEventListener("click", (e) => { e.stopPropagation(); openLiveWidgetModal("cgClockModal"); });
        $("#cgHdrDateBtn")?.addEventListener("click", (e) => { e.stopPropagation(); openLiveWidgetModal("cgCalendarModal"); });
        $("#cgHdrWeatherBtn")?.addEventListener("click", (e) => { e.stopPropagation(); openLiveWidgetModal("cgWeatherModal"); });
        $$("[data-open-live]").forEach((btn) => btn.addEventListener("click", () => openLiveWidgetModal(btn.dataset.openLive)));
        $("#cgWeatherRefreshBtn")?.addEventListener("click", async () => {
          const btn = $("#cgWeatherRefreshBtn");
          btn?.classList.add("is-spinning");
          await fetchBerlinWeather(true);
          setTimeout(() => btn?.classList.remove("is-spinning"), 550);
          showToast("Berliner Wetter aktualisiert");
        });

        fetchBerlinWeather(false);
        setInterval(() => fetchBerlinWeather(true), 20 * 60 * 1000);
      };
      initBerlinLiveHeaderAndModals();



      // ================= v99.0 ULTRA: SUPERVISOR MP4 PFAD-VERKNUEPFUNG (ASSETS/VIDEOS/) =================
      const normalizeLocalMp4Path = (raw) => {
        let p = String(raw || "").trim().replace(/\\/g, "/");
        if (!p) return "";
        if (!/^https?:\/\//i.test(p) && !p.startsWith("./") && !p.startsWith("/") && !p.startsWith("assets/")) {
          p = "./assets/videos/" + p;
        } else if (p.startsWith("assets/")) {
          p = "./" + p;
        }
        return p;
      };
      $("#supLinkHeroMp4Btn")?.addEventListener("click", async () => {
        const path = normalizeLocalMp4Path($("#supExtVidPath")?.value);
        if (!path) { showToast("Bitte zuerst einen MP4-Pfad angeben (z. B. ./assets/videos/demo.mp4)", true); return; }
        state.brand.heroVideo = state.brand.heroVideo || {};
        state.brand.heroVideo.src = path;
        const t = ($("#supExtVidTitle")?.value || "").trim();
        if (t) {
          state.brand.heroVideo.title = t;
          if ($("#supHeroVidTitle")) $("#supHeroVidTitle").value = t;
        }
        saveState();
        await initHeroVideoPlayer();
        saveVideoVault(); showToast("Hero-Video direkt aus Ordner verknüpft!");
      });
      $("#supLinkGalMp4Btn")?.addEventListener("click", async () => {
        const path = normalizeLocalMp4Path($("#supExtVidPath")?.value);
        if (!path) { showToast("Bitte zuerst einen MP4-Pfad angeben", true); return; }
        const title = ($("#supExtVidTitle")?.value || "").trim() || path.split("/").pop().replace(/\.[^.]+$/, "");
        state.media = Array.isArray(state.media) ? state.media : [];
        state.media.unshift({ id: "mp4_" + Date.now(), type: "video", title, src: path });
        saveState();
        await renderGallery();
        if (typeof renderSupervisorUI === "function") renderSupervisorUI();
        if ($("#supExtVidPath")) $("#supExtVidPath").value = "";
        if ($("#supExtVidTitle")) $("#supExtVidTitle").value = "";
        saveVideoVault(); showToast("MP4-Video in Galerie eingebunden!");
      });

      // ================= v99.0 ULTRA: 1-KLICK SPRACHUMSCHALTER (DE | TR | EN) =================
      const LANG_KEY = "cleango_v91_lang";
      let currentLang = (() => {
        try {
          const s = localStorage.getItem(LANG_KEY) || localStorage.getItem("cg_lang") || localStorage.getItem("cleango_lang") || (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : "");
          return (s === "tr" || s === "en" || s === "de") ? s : "de";
        } catch (_) { return "de"; }
      })();

      const I18N = {
        de: {
          waGreeting: "Hallo Clean&Go Berlin, ich interessiere mich für eine Dienstleistung.",
          waSvcPrefix: "Hallo Clean&Go Berlin, ich interessiere mich für:",
          themeDark: "Dunkel", themeLight: "Hell",
          subtitle: "DIENSTLEISTUNGEN",
          nav: { top: "Start", leistungen: "Leistungen", preise: "Preise", ergebnisse: "Vorher/Nachher", bewertungen: "Stimmen", kontakt: "Kontakt" },
          mob: { top: "Start", leistungen: "Service", preise: "Preise", ergebnisse: "Ergebnis", bewertungen: "Stimmen", kontakt: "Kontakt" },
          ticker: [
            { badge: "🚚 GRATIS ABHOLUNG", color: "red", text: "Teppichreinigung Berlin: Abholung & Lieferung in 1–3 Werktagen" },
            { badge: "🌿 100% BIO", color: "green", text: "Faserschonende Bio-Tiefenwäsche · Hygienisch frisch & allergikerfreundlich" },
            { badge: "⭐ VOLLSERVICE", color: "gold", text: "Teppich, Garten, Gebäude, Büro, Winterdienst & Entrümpelung aus einer Hand" },
            { badge: "💬 WHATSAPP", color: "green", text: "WhatsApp 24/7: 0176 87450322 · Telefon-Terminannahme Mo–Fr 09:00–18:00, Sa 10:00–15:00 Uhr" },
              { badge: "\uD83E\uDDF8 -15% KITA & SCHULE", color: "gold", text: "F\u00fcr Berliner Kitas & Schuleinrichtungen: 15 % Dauer-Rabatt auf kindgerechte Bio-Tiefenw\u00e4sche" }
          ],
          heroEyebrow: "★ Berlin · Privat & Gewerbe",
          heroHeadline: "Alles aus einer Hand\u00a0–",
          heroAccent: "sauber, edel & termintreu.",
          heroDesc: "Clean&Go Berlin steht für faserschonende Teppichreinigung mit Bio-Tiefenwäsche sowie zuverlässige Gartenpflege, Gebäudereinigung, Büroreinigung, Winterdienst und Entrümpelung.",
          heroWa: "Jetzt per WhatsApp anfragen",
          heroCall: "Jetzt anrufen",
          heroPrice: "Tarifberechnung",
          trust: [
            "Abholung & Lieferung: 1–3 Werktage",
            "Transparente Festpreise in Berlin",
            "Bio-Tiefenwäsche & Profi-Technik",
            "Privat & Gewerbe · Alles aus einer Hand"
          ],
          hvTitle: "Clean&Go Berlin · Video-Einblick",
          hvFrames: { film: "🎞️ Filmstreifen", gold: "✨ Gold-Rubin", cinema: "🎬 Kino", phone: "📱 Glass", polaroid: "💎 Galerie" },
          secSvcKicker: "Clean&Go Berlin · Vollservice",
          secSvcTitle: "Unsere Dienstleistungen",
          secSvcDesc: "Teppichreinigung & Services – aus einer Hand in Berlin.",
          svcCoreBadge: " · KERNKOMPETENZ",
          svcBtnInfo: "ℹ Kurz-Info", svcBtnLess: "▴ Weniger", svcBtnPrices: "💶 Preise", svcBtnAsk: "Anfragen",
          secPriceKicker: "Transparent & fair · Aufklappbar",
          secPriceTitle: "Preisliste & Tarifrechner",
          secPriceDesc: "Teppich-Tarife",
          btnOpen: "Öffnen", btnClose: "Schließen",
          onRequest: "Auf Anfrage",
          calcHeading: "Live-Preisrechner (Teppich)",
          calcHeadingModal: "💶 Live-Preisrechner (Teppich)",
          calcTypeLbl: "Teppichart", calcLenLbl: "Länge (m)", calcWidLbl: "Breite (m)",
          calcExtrasLbl: "Zusatzleistungen (optional wählbar)",
          calcExtras: [
            "Fleckenschutz / Imprägnierung",
            "Geruchs- & Tierhaarentfernung",
            "Milben- & Mottenschutz",
            "Fransen- & Kantenpflege"
          ],
          calcNote: "Unverbindlicher Richtpreis",
          calcNoteModal: "Unverbindlicher Richtpreis inkl. Beratung",
          calcWaBtn: "💬 Per WhatsApp senden",
          calcPrintBtn: "🖨️ Angebot / PDF",
          calcAsterisk: "* Abhol- & Lieferservice ab 60 € Auftragswert in vielen Berliner Bezirken kostenlos – je nach Bezirk/Entfernung kann eine kleine Anfahrtspauschale anfallen.",
          secBaKicker: "Echte Ergebnisse & Einblicke",
          secBaTitle: "Vorher / Nachher – Fotos & Videos",
          mFilterVid: "🎬 Videos", mFilterImg: "📸 Fotos",
          baBefore: "Vorher", baSplit: "⇄ Vergleich", baAfter: "Nachher",
          secRevKicker: "Geprüfte Zufriedenheit",
          secRevTitle: "Das sagen unsere Kunden",
          areaBB: "Berlin",
          secCtKicker: "Schnell & persönlich in Berlin · 4 Bereiche aufklappbar",
          secCtTitle: "Ablauf, PLZ-Check & Kontakt",
          ctStepsTitle: "Ablauf & Direkte Anfrage", ctStepsSub: "In 4 einfachen Schritten zum Ergebnis",
          steps: [
            ["Per WhatsApp melden", "Foto senden oder Leistung wählen – wir melden uns zügig mit klarem Preis."],
            ["Fester Termin", "Pünktliche Abholung oder Einsatz vor Ort. Bitte Teppiche vorher locker einrollen und bereitlegen."],
            ["Profi-Ausführung", "Bio-Tiefenwäsche und gründliche Arbeit mit moderner Ausrüstung."],
            ["Saubere Übergabe", "Hygienisch verpackte Rücklieferung oder gemeinsame Abnahme vor Ort."]
          ],
          plzTitle: "Bezirks- & PLZ-Check", plzSub: "Bezirk oder PLZ eingeben & Abhol-Status prüfen",
          plzPlaceholder: "z. B. Neukölln, 12043, Luckenwalde", plzBtn: "Prüfen",
          plzCore1: "liegt im Einsatzgebiet!", plzCore2: "🚚 Gratis Abholung ab 60 € · Termin:", plzCoreWhen: "Morgen / Übermorgen",
          plzOut1: "– Tour auf Anfrage", plzOut2: "Kurz per WhatsApp anfragen & freien Termin sichern.", plzCta: "💬 Termin reservieren",
          ctInfoTitle: "Unternehmen & Kontakt", ctInfoSub: "Inhaber, Telefon, Servicezeiten, E-Mail & Socials",
          ctOwnerLbl: "Unternehmen & Inhaber", ctPhoneWaLbl: "Telefon & WhatsApp",
          ctHoursLbl: "Servicezeiten & Terminannahme", ctTelLbl: "Telefon:",
          ctEmailLbl: "E-Mail", ctAddrLbl: "Standort / Adresse", ctWebAreaLbl: "Webseite & Einsatzgebiet",
          ctFollowLbl: "Folgen Sie uns (Instagram · Facebook · TikTok)",
          btnCall: "📞 Anrufen", btnChat: "💬 Chat", btnWrite: "Schreiben", btnChatOpen: "Chat direkt öffnen",
          ctFormTitle: "Anfrage per WhatsApp", ctFormSub: "Kurz ausfüllen & direkt per WhatsApp senden",
          qfNameLbl: "Ihr Name", qfNamePh: "z. B. Familie Müller",
          qfDistLbl: "Berliner Bezirk", qfDistPh: "z. B. Neukölln, Charlottenburg",
          qfSvcLbl: "Gewünschte Dienstleistung",
          qfMsgLbl: "Kurzbeschreibung / Wunschtermin", qfMsgPh: "z. B. 2 Teppiche abholen oder Büroreinigung",
          qfSubmit: "💬 Anfrage per WhatsApp absenden",
          ftAbout: "Ihr persönlicher Fachbetrieb in Berlin für Bio-Teppichreinigung, Gartenpflege, Gebäudereinigung, Büroreinigung, Winterdienst & Entrümpelung.",
          ftMapTitle: "Standort & Anfahrt", ftMapCta: "Route öffnen ↗", ftMapNote: "Anklicken für direkte Route & Erreichbarkeit in Google Maps.", ftMapPickup: "Abholservice in ganz Berlin.", ftContact: "Kontakt Berlin", ftOwner: "Inh.", ftAddr: "Adresse:", ftTel: "Telefon:", ftEmail: "E-Mail:", ftWeb: "Web:",
          ftDelivery: "Abholung & Lieferung: 1–3 Werktage",
          ftImpressum: "Impressum", ftPrivacy: "Datenschutz", ftIntro: "Intro abspielen", splashSkip: "Überspringen ›", splashSvcKicker: "★ alle Services · Berlin",
          hoursPhone: "Mo–Fr 09:00–18:00 · Sa 10:00–15:00 Uhr",
          toastLang: "Sprache: Deutsch"
        },
        tr: {
          waGreeting: "Merhaba Clean&Go Berlin, hizmetleriniz hakkında bilgi ve randevu almak istiyorum.",
          waSvcPrefix: "Merhaba Clean&Go Berlin, şu hizmetle ilgileniyorum:",
          themeDark: "Koyu", themeLight: "Açık",
          subtitle: "HİZMETLER · BERLİN",
          nav: { top: "Ana Sayfa", leistungen: "Hizmetler", preise: "Fiyatlar", ergebnisse: "Önce / Sonra", bewertungen: "Yorumlar", kontakt: "İletişim" },
          mob: { top: "Ana Sayfa", leistungen: "Hizmetler", preise: "Fiyatlar", ergebnisse: "Sonuçlar", bewertungen: "Yorumlar", kontakt: "İletişim" },
          ticker: [
            { badge: "🚚 ÜCRETSİZ ALIM", color: "red", text: "Berlin Halı Yıkama: 1–3 iş günü içinde kapıdan alım & teslimat" },
            { badge: "🌿 %100 BİO YIKAMA", color: "green", text: "Dokuya zarar vermeyen derinlemesine Bio halı yıkama · Hijyenik & ferah" },
            { badge: "⭐ TÜM HİZMETLER", color: "gold", text: "Halı Yıkama, Bahçe Bakımı, Bina & Ofis Temizliği, Kış Hizmeti ve Eşya Boşaltma" },
            { badge: "💬 WHATSAPP 24/7", color: "green", text: "WhatsApp 24/7: 0176 87450322 · Telefon Randevu: Pzt–Cum 09:00–18:00, Cmt 10:00–15:00" },
              { badge: "\uD83E\uDDF8 %15 KRE\u015e & OKUL", color: "gold", text: "Berlin kre\u015f ve okullar\u0131 i\u00e7in %15 s\u00fcrekli indirim \u00b7 \u00c7ocuk dostu %100 Bio hal\u0131 y\u0131kama" }
          ],
          heroEyebrow: "★ Berlin · Bireysel & Kurumsal",
          heroHeadline: "Tek elden tam hizmet\u00a0–",
          heroAccent: "temiz, özenli & zamanında.",
          heroDesc: "Clean&Go Berlin; dokuya zarar vermeyen Bio derinlemesine halı yıkamanın yanı sıra güvenilir bahçe bakımı, bina temizliği, ofis temizliği, kış hizmeti ve daire/kiler boşaltma sunar.",
          heroWa: "WhatsApp ile hemen sor",
          heroCall: "Hemen ara",
          heroPrice: "Fiyat Hesapla",
          trust: [
            "Kapıdan Alım & Teslimat: 1–3 İş Günü",
            "Berlin genelinde şeffaf sabit fiyatlar",
            "Bio derin yıkama & profesyonel ekipman",
            "Bireysel & Kurumsal · Tüm Hizmetler Tek Elden"
          ],
          hvTitle: "Clean&Go Berlin · Video Tanıtım",
          hvFrames: { film: "🎞️ Film Şeridi", gold: "✨ Altın-Yakut", cinema: "🎬 Sinema", phone: "📱 Cam Ekran", polaroid: "💎 Galeri" },
          secSvcKicker: "Clean&Go Berlin · Profesyonel Hizmet",
          secSvcTitle: "Hizmetlerimiz",
          secSvcDesc: "Ana uzmanlığımız olan halı yıkama ve ek hizmet tek elden – tüm Berlinnde.",
          svcCoreBadge: " · ANA UZMANLIK",
          svcBtnInfo: "ℹ Kısa Bilgi", svcBtnLess: "▴ Kapat", svcBtnPrices: "💶 Fiyatlar", svcBtnAsk: "Teklif Al",
          services: {
            teppich: {
              name: "Halı Yıkama",
              desc: "El dokuma, shaggy, yün ve modern halılar için Bio derin yıkama – Berlin genelinde alım ve teslimat dahil.",
              bullets: [
                "Leke, koku ve akarlara karşı nazik Bio derin yıkama",
                "Berlin içi 60 € üzeri siparişlerde ücretsiz alım ve teslimat",
                "1–3 iş günü içinde hijyenik ambalajlı teslimat"
              ],
              prices: [
                ["Sentetik & Makine Halısı (Standart)", "m² başı", "Kurutma dahil derinlemesine Bio yıkama"],
                ["Shaggy / Uzun Tüylü Halı", "m² başı", "Yüksek ve yumuşak tüyler için hassas derin temizlik"],
                ["Yün Halı (%100 Yün)", "m² başı", "Doğal yün koruyucu bakım yıkaması"],
                ["İran & El Dokuma Şark Halısı", "m² başı", "Renk korumalı özel yıkama ve el işçiliği bakım"],
                ["İpek & Tasarım Halısı", "m² başı", "Hassas ipek ve doğal lifler için özel el yıkaması"]
              ]
            },
            garten: {
              name: "Bahçe Bakımı",
              desc: "Çim biçme, çit budama, yaprak temizliği ve site yeşil alanları için düzenli bakım.",
              bullets: [
                "Çim biçme, kenar düzeltme ve yeşil atık toplama",
                "Çit budama, şekillendirme ve mevsimlik bakım",
                "Tek seferlik veya düzenli site bakım paketleri"
              ],
              prices: [
                ["Çim Biçme & Kenar Bakımı", "saat başı", "Temiz kesim ve yeşil atıkların toplanması dahil"],
                ["Çit & Şekil Budama", "saat başı", "Düzgün kesim, yaprak ve dal temizliği dahil"],
                ["Yıllık Site & Bahçe Bakımı", "Sabit fiyat", "Alan büyüklüğüne göre aylık sabit bakım paketi"]
              ]
            },
            gebaeude: {
              name: "Bina Temizliği",
              desc: "Merdiven boşlukları, cam ve pencere temizliği ile apartman/site genel temizliği.",
              bullets: [
                "Merdiven, korkuluk, giriş ve posta kutusu temizliği",
                "Çerçeve ve denizlik dahil izsiz cam temizliği",
                "Yönetimler için düzenli ve belgeli kalite kontrol"
              ],
              prices: [
                ["Merdiven Boşluğu Temizliği", "saat başı", "Süpürme, silme, korkuluk ve posta kutuları"],
                ["Cam & Pencere Temizliği", "saat başı", "Çerçeve ve denizlik dahil izsiz temizlik"],
                ["Site & Bina Yönetimi Bakımı", "Özel teklif", "Sabit aralıklar ve belgeli kalite standardı"]
              ]
            },
            buero: {
              name: "Ofis Temizliği",
              desc: "Ofisler, klinikler ve kreşler için düzenli, hijyenik ve güvenilir temizlik.",
              bullets: [
                "Çalışma masaları, mutfak, WC ve zemin hijyeni",
                "Mesai dışında esnek sabah veya akşam saatleri",
                "Sabit ekip ve şeffaf aylık faturalandırma"
              ],
              prices: [
                ["Düzenli Ofis / Klinik Temizliği", "saat başı", "Masalar, zeminler, mutfak ve ıslak alanlar"],
                ["Detaylı & Yoğun Temizlik", "saat başı", "Zemin, kapı ve demirbaş için derin bakım"],
                ["Kurumsal Aylık Sözleşme", "Sabit fiyat", "Sabit temizlik personeli ve planlanabilir maliyet"]
              ]
            },
            winter: {
              name: "Kış Hizmeti",
              desc: "Berlinnde yönetmeliklere uygun kar küreme ve buzlanma önleme.",
              bullets: [
                "Kaldırım, otopark ve girişlerde güvenilir kar temizliği",
                "Erken saatlerde hızlı müdahale ve nöbet hizmeti",
                "Tek seferlik veya tüm sezon sabit fiyat seçeneği"
              ],
              prices: [
                ["Tek Seferlik Kar Küreme & Tuzlama", "sefer başı", "Ani kar yağışlarında hızlı müdahale"],
                ["Tüm Sezon Paketi (Bireysel & Kurumsal)", "Sezon fiyatı", "Tüm kış sezonu boyunca hazır bekleme dahil"]
              ]
            },
            entruemp: {
              name: "Eşya Boşaltma",
              desc: "Kiler, daire ve ofisler için hızlı, gizli ve süpürülmüş teslim boşaltma.",
              bullets: [
                "Kiler, çatı katı, daire ve iş yeri boşaltma",
                "Usulüne uygun taşıma ve bertaraf dahil",
                "Ücretsiz ön değerlendirme ve şeffaf sabit fiyat"
              ],
              prices: [
                ["Kiler / Küçük Alan Boşaltma", "başlangıç", "Taşıma dahil hızlı boşaltma"],
                ["Daire & Ev Boşaltma", "Sabit fiyat", "Ücretsiz ön inceleme ile süpürülmüş teslim"],
                ["İş Yeri & Ofis Boşaltma", "Sabit fiyat", "Hafta sonu dahil zamanında teslim"]
              ]
            }
          },
          tariffs: {
            basic: ["Basic", "3–4 İş Günü · Standart"],
            plus: ["Plus", "2–3 İş Günü · Bakım Dahil"],
            express: ["Express", "48 Saat · Öncelikli"],
            h24: ["24 Saat Ekspres", "Ertesi İş Günü · Acil Servis"]
          },
          secPriceKicker: "Şeffaf & uygun · Açılabilir",
          secPriceTitle: "Fiyat Listesi & Tarife Hesaplayıcı",
          secPriceDesc: "Halı Tarifeleri",
          btnOpen: "Aç", btnClose: "Kapat",
          onRequest: "Teklif üzerine",
          calcHeading: "Canlı Fiyat Hesaplayıcı (Halı)",
          calcHeadingModal: "💶 Canlı Fiyat Hesaplayıcı (Halı)",
          calcTypeLbl: "Halı Türü", calcLenLbl: "Uzunluk (m)", calcWidLbl: "Genişlik (m)",
          calcExtrasLbl: "Ek Hizmetler (isteğe bağlı)",
          calcExtras: [
            "Leke Koruma / Emprenye",
            "Koku & Evcil Hayvan Tüyü Giderme",
            "Akar & Güve Koruması",
            "Saçak & Kenar Bakımı"
          ],
          calcNote: "Tahmini fiyat (bağlayıcı değildir)",
          calcNoteModal: "Danışmanlık dahil tahmini fiyat",
          calcWaBtn: "💬 WhatsApp ile Gönder",
          calcPrintBtn: "🖨️ Teklif / PDF",
          calcAsterisk: "* Berlin'in birçok semtinde 60 € üzeri siparişlerde alım & teslimat ücretsizdir – mesafeye göre küçük bir yol ücreti uygulanabilir.",
          secBaKicker: "Gerçek Sonuçlar & Örnekler",
          secBaTitle: "Önce / Sonra – Fotoğraf & Videolar",
          mFilterVid: "🎬 Videolar", mFilterImg: "📸 Fotoğraflar",
          baBefore: "Önce", baSplit: "⇄ Karşılaştır", baAfter: "Sonra",
          baSets: [
            ["İran & Şark Halısı", "İran & Şark Halısı · Bio Derin Yıkama: Kahve lekeleri, grileşme ve ayak izleri dokuya zarar vermeden giderildi – canlı renkler ve tertemiz saçaklar."],
            ["Shaggy / Uzun Tüylü Halı", "Shaggy Halı · Derin Temizlik: Yoğun kir ve lekeler köküne kadar temizlendi – halı yeniden yumuşacık ve hijyenik."],
            ["Tasarım & İpek Halı", "Tasarım & İpek Halı · Özel Bakım: Hassas ipek ve tasarım liflerindeki büyük lekeler iz bırakmadan çıkarıldı – parlaklığı geri kazandırıldı."]
          ],
          secRevKicker: "Müşteri Memnuniyeti",
          secRevTitle: "Müşterilerimiz Ne Diyor?",
          areaBB: "Berlin",
          reviews: [
            ["İran Halısı · Bio Yıkama", "Eski İran halımızda kahve lekeleri vardı ve rengi solmuştu – 2 gün sonra tertemiz ve parlak saçaklarıyla geri geldi. Çok güler yüzlü ve güvenilir ekip!"],
            ["Shaggy Halı", "Kapıdan alım çok pratikti, konuşulan sabit fiyat geçerliydi ve shaggy halımız ilk günkü gibi yumuşak ve ferah oldu."],
            ["Ofis & Bina Temizliği", "Her zaman dakik, titiz ve WhatsApp üzerinden anında ulaşılabilirler. Sonunda gerçekten güvenebileceğimiz bir ekip bulduk."],
            ["Tasarım Halı · Özel Bakım", "Açık renkli tasarım halımızdaki büyük leke yüzünden çok korkmuştum – tek bir iz kalmadan tertemiz çıktı!"],
            ["Bahçe Bakımı & Boşaltma", "Çitler düzgün budandı, kiler tertemiz boşaltıldı ve hepsi tek günde bitti. Uygun fiyat ve çok samimi iletişim."]
          ],
          secCtKicker: "Berlin'de hızlı & kişisel · 4 bölüm açılabilir",
          secCtTitle: "Süreç, Semt Kontrolü & İletişim",
          ctStepsTitle: "Süreç & Hızlı Talep", ctStepsSub: "4 kolay adımda tertemiz sonuç",
          steps: [
            ["WhatsApp'tan yazın", "Fotoğraf gönderin veya hizmeti seçin – net fiyatla hızlıca dönüş yapalım."],
            ["Sabit Randevu", "Dakik alım veya yerinde hizmet. Lütfen halıları önceden gevşekçe rulo yapıp hazır bekletin."],
            ["Profesyonel Uygulama", "Modern ekipmanlarla Bio derin yıkama ve titiz işçilik."],
            ["Temiz Teslimat", "Hijyenik ambalajlı teslimat veya yerinde ortak kontrol."]
          ],
          plzTitle: "Semt & Posta Kodu Kontrolü", plzSub: "Semt veya posta kodu girin & alım durumunu görün",
          plzPlaceholder: "örn. Neukölln, 12043, Luckenwalde", plzBtn: "Kontrol Et",
          plzCore1: "hizmet bölgemizdedir!", plzCore2: "🚚 60 € üzeri ücretsiz alım · Randevu:", plzCoreWhen: "Yarın / Ertesi Gün",
          plzOut1: "– Talep üzerine rota", plzOut2: "WhatsApp'tan kısaca yazın, uygun randevuyu ayıralım.", plzCta: "💬 Randevu Ayır",
          ctInfoTitle: "Firma & İletişim", ctInfoSub: "Yetkili, Telefon, Çalışma Saatleri, E-Posta & Sosyal Medya",
          ctOwnerLbl: "Firma & Yetkili", ctPhoneWaLbl: "Telefon & WhatsApp",
          ctHoursLbl: "Çalışma & Randevu Saatleri", ctTelLbl: "Telefon:",
          ctEmailLbl: "E-Posta", ctAddrLbl: "Adres", ctWebAreaLbl: "Web Sitesi & Hizmet Bölgesi",
          ctFollowLbl: "Bizi takip edin (Instagram · Facebook · TikTok)",
          btnCall: "📞 Ara", btnChat: "💬 Yaz", btnWrite: "E-Posta", btnChatOpen: "Sohbeti hemen aç",
          ctFormTitle: "WhatsApp ile Talep Gönder", ctFormSub: "Kısaca doldurun & doğrudan WhatsApp'tan gönderin",
          qfNameLbl: "Adınız Soyadınız", qfNamePh: "örn. Yılmaz Ailesi",
          qfDistLbl: "Berlin Semti", qfDistPh: "örn. Neukölln, Kreuzberg",
          qfSvcLbl: "İstenen Hizmet",
          qfMsgLbl: "Kısa Açıklama / İstenen Tarih", qfMsgPh: "örn. 2 halı yıkatmak istiyorum veya ofis temizliği",
          qfSubmit: "💬 Talebi WhatsApp ile Gönder",
          ftAbout: "Berlin'de Bio halı yıkama, bahçe bakımı, bina ve ofis temizliği, kış hizmeti ve eşya boşaltma alanında güvenilir uzmanınız.",
          ftMapTitle: "Konum & Yol Tarifi", ftMapCta: "Yol Tarifi ↗", ftMapNote: "Google Haritalar'da yol tarifi ve ulaşım için tıklayın.", ftMapPickup: "Tüm Berlin'de kapıdan alım hizmeti.", ftContact: "İletişim Berlin", ftOwner: "Yetkili:", ftAddr: "Adres:", ftTel: "Telefon:", ftEmail: "E-Posta:", ftWeb: "Web:",
          ftDelivery: "Alım & Teslimat: 1–3 İş Günü",
          ftImpressum: "Künye (Impressum)", ftPrivacy: "Gizlilik", ftIntro: "İntroyu Oynat", splashSkip: "Geç ›", splashSvcKicker: "★ Tüm Hizmetler · Berlin",
          hoursPhone: "Pzt–Cum 09:00–18:00 · Cmt 10:00–15:00",
          toastLang: "Dil: Türkçe"
        },
        en: {
          waGreeting: "Hello Clean&Go Berlin, I would like to inquire about your services.",
          waSvcPrefix: "Hello Clean&Go Berlin, I am interested in:",
          themeDark: "Dark", themeLight: "Light",
          subtitle: "CLEANING & SERVICES",
          nav: { top: "Home", leistungen: "Services", preise: "Prices", ergebnisse: "Before / After", bewertungen: "Reviews", kontakt: "Contact" },
          mob: { top: "Home", leistungen: "Services", preise: "Prices", ergebnisse: "Results", bewertungen: "Reviews", kontakt: "Contact" },
          ticker: [
            { badge: "🚚 FREE PICKUP", color: "red", text: "Carpet Cleaning Berlin: Pickup & delivery in 1–3 business days" },
            { badge: "🌿 100% BIO WASH", color: "green", text: "Gentle organic deep carpet wash · Hygienically fresh & allergy-friendly" },
            { badge: "⭐ FULL SERVICE", color: "gold", text: "Carpet, Garden, Building, Office, Winter Service & Clearance from one source" },
            { badge: "💬 WHATSAPP 24/7", color: "green", text: "WhatsApp 24/7: 0176 87450322 · Phone Booking: Mon–Fri 09:00–18:00, Sat 10:00–15:00" },
              { badge: "\uD83E\uDDF8 -15% KITA & SCHOOL", color: "gold", text: "For Berlin Daycares & Schools: 15% ongoing discount on child-safe organic carpet washing" }
          ],
          heroEyebrow: "★ Berlin · Private & Commercial",
          heroHeadline: "All from one source",
          heroAccent: "clean, refined & punctual.",
          heroDesc: "Clean&Go Berlin stands for fiber-gentle organic deep carpet cleaning as well as reliable garden care, building cleaning, office cleaning, winter service and property clearance.",
          heroWa: "Request via WhatsApp",
          heroCall: "Call now",
          heroPrice: "Price Calculator",
          trust: [
            "Pickup & Delivery: 1–3 Business Days",
            "Transparent Fixed Prices in Berlin",
            "Organic Deep Wash & Pro Equipment",
            "Private & Business · All-in-One"
          ],
          hvTitle: "Clean&Go Berlin · Video Preview",
          hvFrames: { film: "🎞️ Filmstrip", gold: "✨ Gold-Ruby", cinema: "🎬 Cinema", phone: "📱 Glass", polaroid: "💎 Gallery" },
          secSvcKicker: "Clean&Go Berlin · Full Service",
          secSvcTitle: "Our alle Services",
          secSvcDesc: "Carpet cleaning as our core specialty plus additional services from one source – across all of Berlin.",
          svcCoreBadge: " · CORE SPECIALTY",
          svcBtnInfo: "ℹ Details", svcBtnLess: "▴ Less", svcBtnPrices: "💶 Prices", svcBtnAsk: "Inquire",
          services: {
            teppich: {
              name: "Carpet Cleaning",
              desc: "Organic deep wash for oriental, shaggy, wool and modern rugs – including pickup & delivery in Berlin.",
              bullets: [
                "Gentle organic deep wash against stains, odors & mites",
                "Free pickup & delivery in Berlin from €60 order value",
                "Hygienically packed return within 1–3 business days"
              ],
              prices: [
                ["Synthetic & Machine Carpet (Standard)", "per m²", "Thorough organic deep wash incl. drying"],
                ["High-Pile Carpet (Shaggy)", "per m²", "Gentle deep cleaning for soft high-pile fibers"],
                ["Wool Carpet (100% Wool)", "per m²", "Fiber-protecting natural wool care wash"],
                ["Persian & Oriental Rug", "per m²", "Hand-knotted rugs with color protection & hand finish"],
                ["Silk & Designer Carpet", "per m²", "Special hand wash for delicate silk & natural fibers"]
              ]
            },
            garten: {
              name: "Garden Care",
              desc: "Lawn mowing, hedge trimming, leaf clearing and year-round care for residential properties.",
              bullets: [
                "Lawn mowing, edge trimming & green waste removal",
                "Hedge & ornamental pruning plus seasonal maintenance",
                "Single visits or scheduled property care plans"
              ],
              prices: [
                ["Lawn Mowing & Edge Care", "per hour", "Clean cut including green waste collection"],
                ["Hedge & Shape Trimming", "per hour", "Straight cut including clearing leaves & branches"],
                ["Annual Residential Property Care", "Fixed price", "Monthly flat rate based on property size"]
              ]
            },
            gebaeude: {
              name: "Building Cleaning",
              desc: "Stairwells, glass & window cleaning and reliable care for apartment buildings.",
              bullets: [
                "Stairwells, handrails, entrances & mailboxes",
                "Streak-free window cleaning incl. frames & sills",
                "Fixed schedules & documented quality for managers"
              ],
              prices: [
                ["Stairwell Cleaning", "per hour", "Sweeping, mopping, handrails & mailboxes"],
                ["Glass & Window Cleaning", "per hour", "Streak-free incl. frames & window sills"],
                ["Property Management Care", "Custom quote", "Fixed intervals & documented quality"]
              ]
            },
            buero: {
              name: "Office Cleaning",
              desc: "Reliable maintenance cleaning for offices, clinics, studios and daycares.",
              bullets: [
                "Workstations, floors, restrooms & kitchen hygiene",
                "Flexible early morning or evening slots outside office hours",
                "Dedicated staff & predictable monthly flat rates"
              ],
              prices: [
                ["Maintenance Cleaning Office / Practice", "per hour", "Desks, floors, restrooms & kitchen"],
                ["Deep & Intensive Cleaning", "per hour", "Thorough care for floors, doors & fixtures"],
                ["Commercial Monthly Contract", "Fixed price", "Dedicated cleaner & predictable costs"]
              ]
            },
            winter: {
              name: "Winter Service",
              desc: "Reliable snow clearing and gritting according to Berlin regulations.",
              bullets: [
                "Prompt clearing of sidewalks, entrances & parking lots",
                "Early-morning service & weather standby",
                "Single dispatch or full-season flat rate"
              ],
              prices: [
                ["Single Snow Clearing & Gritting", "per visit", "Fast help during sudden winter weather"],
                ["Full-Season Flat Rate (Private & Business)", "Season price", "Complete winter season incl. on-call standby"]
              ]
            },
            entruemp: {
              name: "Clearance & Removal",
              desc: "Fast, discreet and broom-clean clearances for basements, flats and offices.",
              bullets: [
                "Basement, attic, apartment & commercial clearances",
                "Proper transport & eco-friendly disposal included",
                "Free upfront estimate & transparent fixed price"
              ],
              prices: [
                ["Basement / Small Clearance", "from flat rate", "Fast clearance including transport"],
                ["Apartment & Household Clearance", "Fixed price", "Broom-clean with free upfront assessment"],
                ["Commercial & Office Clearance", "Fixed price", "On-time service, also on weekends"]
              ]
            }
          },
          tariffs: {
            basic: ["Basic", "3–4 Business Days · Standard"],
            plus: ["Plus", "2–3 Business Days · incl. Care"],
            express: ["Express", "48 Hours · Priority"],
            h24: ["24h Express", "Next Business Day · Rush Service"]
          },
          secPriceKicker: "Transparent & fair · Expandable",
          secPriceTitle: "Price List & Tariff Calculator",
          secPriceDesc: "Carpet Tariffs",
          btnOpen: "Open", btnClose: "Close",
          onRequest: "On request",
          calcHeading: "Live Price Calculator (Carpet)",
          calcHeadingModal: "💶 Live Price Calculator (Carpet)",
          calcTypeLbl: "Carpet Type", calcLenLbl: "Length (m)", calcWidLbl: "Width (m)",
          calcExtrasLbl: "Add-on Services (optional)",
          calcExtras: [
            "Stain Protection / Impregnation",
            "Odor & Pet Hair Removal",
            "Mite & Moth Protection",
            "Fringe & Edge Care"
          ],
          calcNote: "Non-binding estimate",
          calcNoteModal: "Non-binding estimate incl. advice",
          calcWaBtn: "💬 Send via WhatsApp",
          calcPrintBtn: "🖨️ Quote / PDF",
          calcAsterisk: "* Free pickup & delivery from €60 order value in many Berlin districts – a small travel fee may apply depending on distance.",
          secBaKicker: "Real Results & Insights",
          secBaTitle: "Before / After – Photos & Videos",
          mFilterVid: "🎬 Videos", mFilterImg: "📸 Photos",
          baBefore: "Before", baSplit: "⇄ Compare", baAfter: "After",
          baSets: [
            ["Persian & Oriental Rug", "Persian & Oriental Rug · Organic Deep Wash: Coffee stains, grey haze & dark tracks gently removed – vibrant colors and bright fringes like new."],
            ["High-Pile & Shaggy Carpet", "Shaggy Carpet · Deep Cleaning: Embedded dirt and stains removed deep from the fibers – fluffy soft and hygienically fresh again."],
            ["Designer & Silk Carpet", "Designer & Silk Carpet · Special Care: Large stains gently dissolved from delicate silk fibers – natural sheen and pattern fully restored."]
          ],
          secRevKicker: "Verified Satisfaction",
          secRevTitle: "What Our Customers Say",
          areaBB: "Berlin",
          reviews: [
            ["Persian Rug · Bio Wash", "Our old Persian rug had coffee stains and looked dull – after 2 days it came back spotless with bright fringes. Very friendly and reliable!"],
            ["Shaggy Carpet", "Pickup was super easy, the exact agreed fixed price, and our shaggy carpet feels soft and fresh like day one."],
            ["Office & Building Cleaning", "Always punctual, thorough and fast to reach via WhatsApp. Finally a team you can truly rely on."],
            ["Designer Rug · Special Care", "I was worried about a huge stain on our light designer rug – removed completely without a trace and the shine is back!"],
            ["Garden Care & Clearance", "Hedges trimmed neatly, basement cleared broom-clean and all done in a single day. Fair price and very friendly team."]
          ],
          secCtKicker: "Fast & personal in Berlin · 4 expandable cards",
          secCtTitle: "Process, Area Check & Contact",
          ctStepsTitle: "Process & Direct Request", ctStepsSub: "4 easy steps to spotless results",
          steps: [
            ["Message on WhatsApp", "Send a photo or choose a service – we reply quickly with a clear quote."],
            ["Fixed Appointment", "Punctual pickup or on-site service. Please loosely roll up carpets before pickup."],
            ["Pro Execution", "Organic deep wash and thorough work using modern equipment."],
            ["Clean Handover", "Hygienically packed delivery or joint final inspection on site."]
          ],
          plzTitle: "District & ZIP Check", plzSub: "Enter district or ZIP code & check pickup availability",
          plzPlaceholder: "e.g. Neukölln, 12043, Luckenwalde", plzBtn: "Check",
          plzCore1: "is in our service area!", plzCore2: "🚚 Free pickup from €60 · Slot:", plzCoreWhen: "Tomorrow / Day After",
          plzOut1: "– Route on request", plzOut2: "Send a quick WhatsApp message to book a free slot.", plzCta: "💬 Reserve Slot",
          ctInfoTitle: "Company & Contact", ctInfoSub: "Owner, Phone, Hours, Email & Socials",
          ctOwnerLbl: "Company & Owner", ctPhoneWaLbl: "Phone & WhatsApp",
          ctHoursLbl: "Service & Booking Hours", ctTelLbl: "Phone:",
          ctEmailLbl: "Email", ctAddrLbl: "Location / Address", ctWebAreaLbl: "Website & Service Area",
          ctFollowLbl: "Follow us (Instagram · Facebook · TikTok)",
          btnCall: "📞 Call", btnChat: "💬 Chat", btnWrite: "Email", btnChatOpen: "Open chat directly",
          ctFormTitle: "Request via WhatsApp", ctFormSub: "Fill out briefly & send straight to WhatsApp",
          qfNameLbl: "Your Name", qfNamePh: "e.g. Smith Family",
          qfDistLbl: "Berlin District", qfDistPh: "e.g. Mitte, Charlottenburg",
          qfSvcLbl: "Desired Service",
          qfMsgLbl: "Short Note / Preferred Date", qfMsgPh: "e.g. Pickup 2 rugs or office cleaning",
          qfSubmit: "💬 Send Request via WhatsApp",
          ftAbout: "Your personal specialist in Berlin for organic carpet cleaning, garden care, building & office cleaning, winter service & clearances.",
          ftMapTitle: "Location & Directions", ftMapCta: "Directions ↗", ftMapNote: "Click for direct route & reachability in Google Maps.", ftMapPickup: "Pickup service across all of Berlin.", ftContact: "Contact Berlin", ftOwner: "Owner:", ftAddr: "Address:", ftTel: "Phone:", ftEmail: "Email:", ftWeb: "Web:",
          ftDelivery: "Pickup & Delivery: 1–3 Business Days",
          ftImpressum: "Imprint", ftPrivacy: "Privacy Policy", ftIntro: "Replay Intro", splashSkip: "Skip ›", splashSvcKicker: "★ alle Services · Berlin",
          hoursPhone: "Mon–Fri 09:00–18:00 · Sat 10:00–15:00",
          toastLang: "Language: English"
        }
      };

      window.getLangWaGreeting = () => (I18N[currentLang] || I18N.de).waGreeting;

      window.__cgCurrentLang = currentLang;
      const applyLanguage = (lang, silent = false) => {
        if (!I18N[lang]) lang = "de";
        currentLang = lang;
        window.__cgCurrentLang = lang;
        try { localStorage.setItem(LANG_KEY, lang); localStorage.setItem("cg_lang", lang); localStorage.setItem("cleango_lang", lang); sessionStorage.setItem("cg_lang", lang); document.cookie = "cg_lang=" + lang + "; path=/; max-age=15552000; SameSite=Lax"; } catch (_) {}
        document.documentElement.setAttribute("lang", lang);
        const t = I18N[lang];

        // Flaggen-Dropdown Status & aktive Flagge im Header synchronisieren
        const FLAG_SVGS = {
          de: '<svg class="cg-flag-svg" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="6.67" y="0" fill="#111827"/><rect width="28" height="6.67" y="6.67" fill="#dc2626"/><rect width="28" height="6.67" y="13.33" fill="#facc15"/></svg>',
          tr: '<svg class="cg-flag-svg" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" fill="#e11d24"/><circle cx="11.5" cy="10" r="5" fill="#ffffff"/><circle cx="13" cy="10" r="4" fill="#e11d24"/><polygon fill="#ffffff" points="16.8,7.3 17.5,9.3 19.6,9.3 17.9,10.5 18.6,12.5 16.8,11.3 15.1,12.5 15.8,10.5 14.1,9.3 16.2,9.3"/></svg>',
          en: '<svg class="cg-flag-svg" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" fill="#012169"/><path d="M0,0 L28,20 M28,0 L0,20" stroke="#ffffff" stroke-width="4"/><path d="M0,0 L28,20 M28,0 L0,20" stroke="#c8102e" stroke-width="2"/><path d="M14,0 V20 M0,10 H28" stroke="#ffffff" stroke-width="6"/><path d="M14,0 V20 M0,10 H28" stroke="#c8102e" stroke-width="3.4"/></svg>'
        };
        if ($("#cgLangCurFlag") && FLAG_SVGS[lang]) $("#cgLangCurFlag").innerHTML = FLAG_SVGS[lang];
        $$("#cgLangMenu .cg-lang-opt").forEach((b) => {
          const on = b.dataset.lang === lang;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", String(on));
        });

        // Simple data-i18n elements
        $$("[data-i18n]").forEach((el) => {
          const k = el.dataset.i18n;
          if (t[k] !== undefined) el.textContent = t[k];
        });

        // Header & Theme label
        const isLight = (document.documentElement.getAttribute("data-theme") || "light") === "light";
        if ($("#cgThemeLbl")) $("#cgThemeLbl").textContent = isLight ? t.themeDark : t.themeLight;
        $$('[data-bind="subtitle"]').forEach((el) => {
          el.textContent = lang === "de" ? (state.brand.subtitle || t.subtitle) : t.subtitle;
        });
        // 6 Mini-Punkte im Splash-Intro sprachlich synchronisieren
        $$("[data-sp-svc]").forEach((el) => {
          const sid = el.dataset.spSvc;
          const baseSvc = (state.services || []).find((s) => s.id === sid);
          const trSvc = (lang !== "de" && t.services && t.services[sid]) ? t.services[sid] : null;
          if (trSvc && trSvc.name) el.textContent = trSvc.name;
          else if (baseSvc && baseSvc.name) el.textContent = baseSvc.name;
        });

        // Navigation Tabs (Desktop + Mobile Dock)
        $$("#cgDesktopNav a[data-nav]").forEach((a) => {
          const tgt = a.dataset.nav;
          if (lang === "de") {
            const tab = (state.navTabs || []).find((x) => x.target === tgt);
            if (tab) a.textContent = tab.label;
          } else if (t.nav[tgt]) {
            a.textContent = t.nav[tgt];
          }
        });
        $$("#cgMobileDock a[data-nav]").forEach((a) => {
          const tgt = a.dataset.nav;
          const sp = a.querySelector("span");
          if (sp && t.mob[tgt]) sp.textContent = t.mob[tgt];
        });

        // Ticker (V190: dynamische DE/TR/EN Auto-Uebersetzung inkl. Supervisor-Aenderungen)
        if (typeof renderTicker === "function") renderTicker();

        // Smart Hero-Headline-Optimierer: schuetzt vor einsamem Bindestrich & skaliert uebersetzte Zeilen automatisch sauber
        const optimizeHeroHeadline = () => {
          const h1 = $(".hero h1");
          const lineA = $('[data-edit-id="hero-h1-a"]');
          const lineB = $('[data-edit-id="hero-h1-b"]');
          if (!h1 || !lineA || !lineB) return;
          // 1) Verhindert jemals einen allein stehenden Bindestrich am Zeilenende (auch bei eigenen Texten)
          [lineA, lineB].forEach((el) => {
            const raw = el.textContent || "";
            const fixed = raw.replace(/\s+([–—-])\s*$/u, "\u00a0$1");
            if (fixed !== raw) el.textContent = fixed;
          });
          // 2) Groesse zuruecksetzen und bei Bedarf sanft nachskalieren, damit jede Zeile auf Desktop/Tablet 1-zeilig edel bleibt
          h1.style.fontSize = "";
          if (window.innerWidth < 560) return;
          const basePx = parseFloat(getComputedStyle(h1).fontSize) || 44;
          const minPx = Math.max(24, basePx * 0.72);
          let curPx = basePx;
          for (let step = 0; step < 12; step++) {
            const lh = parseFloat(getComputedStyle(h1).lineHeight) || (curPx * 1.12);
            const aMulti = lineA.getBoundingClientRect().height > lh * 1.48;
            const bMulti = lineB.getBoundingClientRect().height > lh * 1.48;
            if (!aMulti && !bMulti) break;
            curPx = Math.max(minPx, curPx - 1.8);
            h1.style.fontSize = curPx.toFixed(1) + "px";
            if (curPx <= minPx) break;
          }
        };
        // Smart Hero-CTA-Optimierer: garantiert 3 Buttons in 1 Zeile auf Handy, Tablet & Desktop in allen 3 Sprachen (DE/TR/EN)
        const optimizeHeroCta = () => {
          const cta = $(".hero-cta");
          if (!cta) return;
          const btns = $$(".btn", cta);
          if (!btns.length) return;
          cta.style.gap = "";
          btns.forEach((b) => {
            b.style.fontSize = "";
            b.style.paddingLeft = "";
            b.style.paddingRight = "";
            b.style.paddingTop = "";
            b.style.paddingBottom = "";
            b.style.gap = "";
            const svg = $(".wa-svg", b);
            if (svg) { svg.style.width = ""; svg.style.height = ""; }
          });
          const avail = cta.clientWidth;
          if (!avail || cta.scrollWidth <= avail + 1) return;
          let fs = parseFloat(getComputedStyle(btns[0]).fontSize) || 13;
          let px = parseFloat(getComputedStyle(btns[0]).paddingLeft) || 10;
          let py = parseFloat(getComputedStyle(btns[0]).paddingTop) || 9;
          let rowGap = parseFloat(getComputedStyle(cta).gap) || 6;
          let btnGap = parseFloat(getComputedStyle(btns[0]).gap) || 5;
          for (let step = 0; step < 24; step++) {
            if (cta.scrollWidth <= avail + 1) break;
            fs = Math.max(8.6, fs - 0.35);
            px = Math.max(5.5, px - 0.45);
            py = Math.max(6.8, py - 0.15);
            rowGap = Math.max(4, rowGap - 0.25);
            btnGap = Math.max(3, btnGap - 0.2);
            cta.style.gap = rowGap.toFixed(1) + "px";
            btns.forEach((b) => {
              b.style.fontSize = fs.toFixed(2) + "px";
              b.style.paddingLeft = px.toFixed(1) + "px";
              b.style.paddingRight = px.toFixed(1) + "px";
              b.style.paddingTop = py.toFixed(1) + "px";
              b.style.paddingBottom = py.toFixed(1) + "px";
              b.style.gap = btnGap.toFixed(1) + "px";
              const svg = $(".wa-svg", b);
              if (svg) {
                const sz = Math.max(10.5, Math.min(15, fs * 1.12));
                svg.style.width = sz.toFixed(1) + "px";
                svg.style.height = sz.toFixed(1) + "px";
              }
            });
          }
        };
        // Smart Hero-Trust-Optimierer: haelt alle 4 Trust-Karten in DE/TR/EN sauber 1-zeilig auf einheitlicher Groesse & Hoehe
        const optimizeTrustRow = () => {
          const items = $$(".trust-row .trust-item");
          if (!items.length) return;
          items.forEach((el) => {
            el.style.fontSize = "";
            el.style.paddingLeft = "";
            el.style.paddingRight = "";
            el.style.gap = "";
            el.style.letterSpacing = "";
          });
          const hasOverflow = () => items.some((el) => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1);
          if (!hasOverflow()) return;
          let fs = parseFloat(getComputedStyle(items[0]).fontSize) || 11.8;
          let px = parseFloat(getComputedStyle(items[0]).paddingLeft) || 9;
          let gap = parseFloat(getComputedStyle(items[0]).gap) || 6;
          for (let step = 0; step < 22; step++) {
            if (!hasOverflow()) break;
            fs = Math.max(8.8, fs - 0.25);
            px = Math.max(6, px - 0.25);
            gap = Math.max(4, gap - 0.15);
            items.forEach((el) => {
              el.style.fontSize = fs.toFixed(2) + "px";
              el.style.paddingLeft = px.toFixed(1) + "px";
              el.style.paddingRight = px.toFixed(1) + "px";
              el.style.gap = gap.toFixed(1) + "px";
              el.style.letterSpacing = "-0.02em";
            });
          }
        };
        window.__cgOptimizeHeroHeadline = () => {
          optimizeHeroHeadline();
          optimizeHeroCta();
          optimizeTrustRow();
        };

        // Hero
        const setTxt = (sel, val) => { const el = $(sel); if (el && val !== undefined) el.textContent = val; };
        setTxt('[data-edit-id="hero-eyebrow"]', t.heroEyebrow);
        setTxt('[data-edit-id="hero-h1-a"]', lang === "de" ? (state.brand.heroHeadline || t.heroHeadline) : t.heroHeadline);
        setTxt('[data-edit-id="hero-h1-b"]', lang === "de" ? (state.brand.heroAccent || t.heroAccent) : t.heroAccent);
        setTxt('[data-edit-id="hero-desc"]', lang === "de" ? (state.brand.heroDesc || t.heroDesc) : t.heroDesc);
        setTxt('[data-edit-id="hero-cta-wa"] span', t.heroWa);
        setTxt('[data-edit-id="hero-cta-call"] span', t.heroCall);
        setTxt('[data-edit-id="hero-cta-price"]', t.heroPrice);
        t.trust.forEach((txt, i) => {
          const ti = $(`[data-edit-id="trust-${i + 1}"]`);
          if (ti) ti.innerHTML = `<span class="trust-dot"></span>${escHtml(txt)}`;
        });
        requestAnimationFrame(() => {
          optimizeHeroHeadline();
          optimizeHeroCta();
          optimizeTrustRow();
        });
        setTxt("#hvTitle", lang === "de" ? (state.brand.heroVideo?.title || t.hvTitle) : t.hvTitle);
        setTxt("#hvPosterBadge", lang === "tr" ? "✨ Akıllı Önizleme" : (lang === "en" ? "✨ Smart Preview" : "✨ Smart-Vorschau"));
        $$("#hvFrameBar [data-hvframe]").forEach((b) => {
          const k = b.dataset.hvframe;
          if (t.hvFrames[k]) b.textContent = t.hvFrames[k];
        });

        // alle Services section + cards
        setTxt('[data-edit-id="sec-svc-kicker"]', t.secSvcKicker);
        setTxt('[data-edit-id="sec-svc-title"]', t.secSvcTitle);
        setTxt('[data-edit-id="sec-svc-desc"]', t.secSvcDesc);
        $$("#cgServicesGrid .service-card").forEach((card, idx) => {
          const s = state.services[idx];
          if (!s) return;
          const trSvc = (lang !== "de" && t.services && t.services[s.id]) ? t.services[s.id] : null;
          const badge = $(".service-badge", card);
          if (badge) badge.textContent = `${String(idx + 1).padStart(2, "0")}${idx === 0 ? t.svcCoreBadge : ""}`;
          const h3 = $("h3", card);
          if (h3) h3.textContent = trSvc ? trSvc.name : s.name;
          const p = $("p", card);
          if (p) p.textContent = trSvc ? trSvc.desc : s.desc;
          const ul = $(".svc-bullets", card);
          const bullets = trSvc ? trSvc.bullets : ((s.quickBullets && s.quickBullets.length) ? s.quickBullets : [s.desc]);
          if (ul) ul.innerHTML = bullets.map((b) => `<li>${escHtml(b)}</li>`).join("");
          const btnInfo = $("[data-svc-info]", card);
          if (btnInfo) btnInfo.textContent = openSvcInfoSet.has(s.id) ? t.svcBtnLess : t.svcBtnInfo;
          const btnPr = $("[data-jump-cat]", card);
          if (btnPr) btnPr.textContent = t.svcBtnPrices;
          const btnWa = $(".btn-wa", card);
          if (btnWa) {
            btnWa.textContent = t.svcBtnAsk;
            btnWa.href = waHref(`${t.waSvcPrefix} ${trSvc ? trSvc.name : s.name}.`);
          }
        });
        // Update Quick Form service select
        if ($("#qfService")) {
          const prevVal = $("#qfService").selectedIndex;
          $("#qfService").innerHTML = state.services.map((s) => {
            const trSvc = (lang !== "de" && t.services && t.services[s.id]) ? t.services[s.id] : null;
            const nm = trSvc ? trSvc.name : s.name;
            return `<option value="${escHtml(nm)}">${escHtml(nm)}</option>`;
          }).join("");
          if (prevVal >= 0 && prevVal < state.services.length) $("#qfService").selectedIndex = prevVal;
          $("#qfService").dispatchEvent(new Event("cg-refresh-select"));
        }

        // Price Accordion & Calculator
        setTxt('[data-edit-id="sec-price-kicker"]', t.secPriceKicker);
        setTxt('[data-edit-id="sec-price-title"]', t.secPriceTitle);
        setTxt('[data-edit-id="sec-price-desc"]', t.secPriceDesc);
        setTxt("#cgPriceToggleLbl", priceAccordionOpen ? t.btnClose : t.btnOpen);
        setTxt('[data-edit-id="calc-heading"]', t.calcHeading);
        setTxt("#cgCustCalcModal .cg-modal-head h2", t.calcHeadingModal);
        setTxt('label[for="calcType"]', t.calcTypeLbl);
        setTxt('label[for="ccType"]', t.calcTypeLbl);
        setTxt('label[for="calcLen"]', t.calcLenLbl);
        setTxt('label[for="ccLen"]', t.calcLenLbl);
        setTxt('label[for="calcWid"]', t.calcWidLbl);
        setTxt('label[for="ccWid"]', t.calcWidLbl);
        $$("#cgCarpetCalc .field > label, #cgCustCalcModal .field > label").forEach((lb) => {
          if (!lb.getAttribute("for")) lb.textContent = t.calcExtrasLbl;
        });
        ["#calcExtrasChecks", "#ccExtrasChecks"].forEach((sel) => {
          $$(sel + " .ex-chk").forEach((lbl, i) => {
            if (!t.calcExtras[i]) return;
            const sp = $("span", lbl);
            const inp = $("input", lbl);
            if (sp) sp.textContent = t.calcExtras[i];
            if (inp) inp.dataset.exLbl = t.calcExtras[i];
          });
        });
        setTxt("#cgCarpetCalc .calc-note", t.calcNote);
        setTxt("#cgCustCalcModal .calc-note", t.calcNoteModal);
        setTxt("#calcWaBtn", t.calcWaBtn);
        setTxt("#ccWaBtn", t.calcWaBtn);
        setTxt("#calcPrintBtn", t.calcPrintBtn);
        setTxt("#ccPrintBtn", t.calcPrintBtn);
        $$(".calc-asterisk").forEach((el) => { el.textContent = t.calcAsterisk; });

        // Translate currently rendered Price tabs, Tariffs & Price rows
        const translatePriceBlock = () => {
          $$("#cgPriceTabs [data-pcat]").forEach((b) => {
            const sid = b.dataset.pcat;
            const s = state.services.find((x) => x.id === sid);
            const trSvc = (lang !== "de" && t.services && t.services[sid]) ? t.services[sid] : null;
            if (s) b.textContent = trSvc ? trSvc.name : s.name;
          });
          ["#cgTariffBar [data-tid]", "#ccTariffBar [data-cctid]"].forEach((sel) => {
            $$(sel).forEach((b) => {
              const tid = b.dataset.tid || b.dataset.cctid;
              const tf = state.tariffs.find((x) => x.id === tid);
              if (!tf) return;
              const trTf = (lang !== "de" && t.tariffs && t.tariffs[tid]) ? t.tariffs[tid] : null;
              const nm = $(".tariff-name", b);
              const mt = $(".tariff-meta", b);
              if (nm) nm.textContent = trTf ? trTf[0] : tf.name;
              if (mt) mt.textContent = trTf ? trTf[1] : tf.meta;
            });
          });
          const svc = getActiveService();
          const trSvc = (lang !== "de" && t.services && t.services[svc.id]) ? t.services[svc.id] : null;
          $$("#cgPriceList .price-row").forEach((row, ri) => {
            const orig = (svc.prices || [])[ri];
            if (!orig) return;
            const trRow = trSvc && trSvc.prices && trSvc.prices[ri] ? trSvc.prices[ri] : null;
            const tt = $(".price-row-title", row);
            const sub = $(".price-row-sub", row);
            const unit = $(".price-unit", row);
            const amt = $(".price-amount", row);
            if (tt) tt.textContent = trRow ? trRow[0] : orig.title;
            if (sub) sub.textContent = trRow ? trRow[2] : (orig.note || "");
            if (unit) unit.textContent = trRow ? trRow[1] : (orig.unit || "");
            if (amt && Number(orig.price || 0) <= 0) amt.textContent = t.onRequest;
          });
          if (svc.id === "teppich" && $("#calcType")) {
            const trCarpet = (lang !== "de" && t.services && t.services.teppich) ? t.services.teppich : null;
            const items = getPricedCarpetItems();
            $$("#calcType option").forEach((opt, i) => {
              const trRow = trCarpet && trCarpet.prices && trCarpet.prices[i] ? trCarpet.prices[i] : null;
              if (items[i]) opt.textContent = trRow ? trRow[0] : items[i].title;
            });
            $("#calcType").dispatchEvent(new Event("cg-refresh-select"));
          }
          if ($("#ccType")) {
            const trCarpet = (lang !== "de" && t.services && t.services.teppich) ? t.services.teppich : null;
            const items = getPricedCarpetItems();
            $$("#ccType option").forEach((opt, i) => {
              const trRow = trCarpet && trCarpet.prices && trCarpet.prices[i] ? trCarpet.prices[i] : null;
              if (items[i]) opt.textContent = `${trRow ? trRow[0] : items[i].title} (${fmtEur(items[i].price)} ${trRow ? trRow[1] : (items[i].unit || "")})`;
            });
            $("#ccType").dispatchEvent(new Event("cg-refresh-select"));
          }
        };
        translatePriceBlock();

        // Before / After section
        setTxt('[data-edit-id="sec-ba-kicker"]', t.secBaKicker);
        setTxt('[data-edit-id="sec-ba-title"]', t.secBaTitle);
        setTxt('[data-mfilter="video"]', t.mFilterVid);
        setTxt('[data-mfilter="image"]', t.mFilterImg);
        setTxt('[data-baview="before"]', t.baBefore);
        setTxt('[data-baview="split"]', t.baSplit);
        setTxt('[data-baview="after"]', t.baAfter);
        setTxt("#cgBaTagBefore", t.baBefore);
        setTxt("#cgBaTagAfter", t.baAfter);
        $$("#cgBaTabs [data-baidx]").forEach((b, i) => {
          const orig = (state.baSets || [])[i];
          if (!orig) return;
          b.textContent = (lang !== "de" && t.baSets && t.baSets[i]) ? t.baSets[i][0] : orig.title;
        });
        const curBa = (state.baSets || [])[activeBaIdx];
        if (curBa && $("#cgBaCaption")) {
          $("#cgBaCaption").textContent = (lang !== "de" && t.baSets && t.baSets[activeBaIdx]) ? t.baSets[activeBaIdx][1] : (curBa.caption || curBa.title);
        }

        // Reviews section
        setTxt('[data-edit-id="sec-rev-kicker"]', t.secRevKicker);
        setTxt('[data-edit-id="sec-rev-title"]', t.secRevTitle);
        const revPillSpan = document.querySelector("#bewertungen .rev-score-pill > span:last-child");
        if (revPillSpan) revPillSpan.textContent = t.areaBB;
        const origReviews = (state.reviews && state.reviews.length) ? state.reviews : (BASE_CONFIG.reviews || []);
        $$("#cgReviewsGrid .review-card").forEach((card, i) => {
          const orig = origReviews[i];
          if (!orig) return;
          const trR = (lang !== "de" && t.reviews && t.reviews[i]) ? t.reviews[i] : null;
          const tag = $(".rev-svc-tag", card);
          const q = $(".rev-quote", card);
          if (tag) tag.textContent = trR ? trR[0] : orig.service;
          if (q) q.textContent = `„${trR ? trR[1] : orig.text}“`;
        });

        // Kontakt 2x2 Accordion Cards
        setTxt('[data-edit-id="sec-ct-kicker"]', t.secCtKicker);
        setTxt('[data-edit-id="sec-ct-title"]', t.secCtTitle);
        setTxt('[data-edit-id="ct-steps-title"]', t.ctStepsTitle);
        setTxt('[data-edit-id="ct-steps-sub"]', t.ctStepsSub);
        t.steps.forEach(([stT, stP], i) => {
          setTxt(`[data-edit-id="step-${i + 1}-t"]`, stT);
          setTxt(`[data-edit-id="step-${i + 1}-p"]`, stP);
        });
        setTxt('[data-edit-id="plz-title"]', t.plzTitle);
        setTxt('[data-edit-id="plz-sub"]', t.plzSub);
        if ($("#cgPlzInput")) $("#cgPlzInput").placeholder = t.plzPlaceholder;
        setTxt("#cgPlzBtn", t.plzBtn);
        if ($("#cgPlzResult")?.classList.contains("is-show") && typeof window.__cgRunPlzCheck === "function") {
          window.__cgRunPlzCheck();
        }
        setTxt('[data-edit-id="ct-info-title"]', t.ctInfoTitle);
        setTxt('[data-edit-id="ct-info-sub"]', t.ctInfoSub);
        setTxt('[data-edit-id="ct-form-title"]', t.ctFormTitle);
        setTxt('[data-edit-id="ct-form-sub"]', t.ctFormSub);
        setTxt('label[for="qfName"]', t.qfNameLbl);
        if ($("#qfName")) $("#qfName").placeholder = t.qfNamePh;
        setTxt('label[for="qfDistrict"]', t.qfDistLbl);
        if ($("#qfDistrict")) $("#qfDistrict").placeholder = t.qfDistPh;
        setTxt('label[for="qfService"]', t.qfSvcLbl);
        setTxt('label[for="qfMsg"]', t.qfMsgLbl);
        if ($("#qfMsg")) $("#qfMsg").placeholder = t.qfMsgPh;
        setTxt('#cgQuickForm button[type="submit"]', t.qfSubmit);
        setTxt("#cgStepsToggleLbl", kontaktAccState.steps ? t.btnClose : t.btnOpen);
        setTxt("#cgPlzToggleLbl", kontaktAccState.plz ? t.btnClose : t.btnOpen);
        setTxt("#cgInfoToggleLbl", kontaktAccState.info ? t.btnClose : t.btnOpen);
        setTxt("#cgFormToggleLbl", kontaktAccState.form ? t.btnClose : t.btnOpen);

        // Service hours & Footer
        $$('[data-bind="serviceHoursPhone"]').forEach((el) => {
          el.textContent = lang === "de" ? (state.brand.serviceHoursPhone || t.hoursPhone) : t.hoursPhone;
        });
        setTxt('[data-edit-id="footer-about"]', t.ftAbout);
        setTxt('[data-edit-id="footer-contact-h4"]', t.ftContact);
        setTxt('[data-edit-id="footer-delivery-val"]', lang === "de" ? (state.brand.deliveryNote || t.ftDelivery) : t.ftDelivery);
        setTxt('[data-edit-id="footer-btn-impressum"]', t.ftImpressum);
        setTxt('[data-edit-id="footer-btn-datenschutz"]', t.ftPrivacy);
        setTxt('[data-edit-id="footer-btn-intro"]', t.ftIntro);

        // Update WA links with localized greeting
        $$(".cg-wa-link").forEach((a) => {
          a.href = waHref(t.waGreeting);
        });

        if (typeof window.__cgSyncLogoTipLang === "function") window.__cgSyncLogoTipLang(lang);
        if (typeof window.__cgSyncCookieLang === "function") window.__cgSyncCookieLang(lang, true);
        // Re-apply German overrides only when in DE
        if (lang === "de") applyAllOverrides();
        if (!silent) showToast(t.toastLang);
      };

      // Design-passendes Flaggen-Dropdown oeffnen / positionieren / schliessen (Desktop & Mobil)
      const langBtn = $("#cgLangBtn");
      const langMenu = $("#cgLangMenu");
      const closeLangMenu = () => {
        langMenu?.classList.remove("is-open");
        langBtn?.setAttribute("aria-expanded", "false");
      };
      const positionLangMenu = () => {
        if (!langBtn || !langMenu) return;
        const r = langBtn.getBoundingClientRect();
        const mw = Math.max(156, langMenu.offsetWidth || 156);
        const left = Math.max(8, Math.min(window.innerWidth - mw - 8, r.right - mw));
        const top = Math.min(window.innerHeight - 160, r.bottom + 8);
        langMenu.style.left = left + "px";
        langMenu.style.top = top + "px";
      };
      langBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!langMenu) return;
        const willOpen = !langMenu.classList.contains("is-open");
        if (willOpen) {
          langMenu.classList.add("is-open");
          langBtn.setAttribute("aria-expanded", "true");
          positionLangMenu();
        } else {
          closeLangMenu();
        }
      });
      if (typeof applyLanguage === "function") window.__cgCoreApplyLanguage = applyLanguage;
      if (typeof applyBranding === "function") window.__cgV190Branding = applyBranding;
      if (typeof renderNavTabs === "function") window.__cgV190Nav = renderNavTabs;
      if (typeof renderServices === "function") window.__cgV190Services = renderServices;
      if (typeof renderPrices === "function") window.__cgV190Prices = renderPrices;
      if (typeof renderBa === "function") window.__cgV190Ba = renderBa;
      if (typeof renderReviews === "function") window.__cgV190Reviews = renderReviews;
      if (typeof renderTicker === "function") window.__cgV190Ticker = renderTicker;
      $$("#cgLangMenu .cg-lang-opt").forEach((opt) => {
        opt.addEventListener("click", (e) => {
          e.stopPropagation();
          closeLangMenu();
          applyLanguage(opt.dataset.lang, false);
        });
      });
      document.addEventListener("click", (e) => {
        if (langMenu?.classList.contains("is-open") && !e.target.closest("#cgLangMenu, #cgLangBtn")) {
          closeLangMenu();
        }
      });
      window.addEventListener("resize", () => {
        if (langMenu?.classList.contains("is-open")) positionLangMenu();
        if (typeof window.__cgOptimizeHeroHeadline === "function") window.__cgOptimizeHeroHeadline();
      });
      window.addEventListener("scroll", () => { if (langMenu?.classList.contains("is-open")) closeLangMenu(); }, { passive: true });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLangMenu(); });

      // Keep translations alive after dynamic clicks (price tabs, tariffs, BA tabs, accordions, theme toggle)
      document.addEventListener("click", (e) => {
        if (currentLang === "de") return;
        if (e.target.closest("#cgPriceTabs, #cgTariffBar, #ccTariffBar, #cgBaTabs, #cgPriceAccBar, #cgStepsAccBar, #cgPlzAccBar, #cgInfoAccBar, #cgFormAccBar, #cgThemeToggle, #cgOpenCustCalcBtn, #cgHdrCalcBtn")) {
          setTimeout(() => { if (window.__cgV190Applying || (window.__cgV190SuppressObsUntil && Date.now() < window.__cgV190SuppressObsUntil)) return; applyLanguage(currentLang, true); if (window.CG_I18N_V190) window.CG_I18N_V190.reapplyDynamic(); }, 25);
        }

      });

      if (currentLang !== "de") {
        setTimeout(() => { if (window.__cgV190Applying || (window.__cgV190SuppressObsUntil && Date.now() < window.__cgV190SuppressObsUntil)) return; applyLanguage(currentLang, true); if (window.CG_I18N_V190) window.CG_I18N_V190.reapplyDynamic(); }, 40);
      } else {
        setTimeout(() => {
          // Auch bei aelterem localStorage alten ueberlangen Button-Text "Preise & Tarife berechnen" sauber auf "Tarifberechnung" kuerzen
          const pBtn = $('[data-edit-id="hero-cta-price"]');
          if (pBtn && pBtn.textContent.trim() === "Preise & Tarife berechnen") pBtn.textContent = "Tarifberechnung";
          if (typeof window.__cgOptimizeHeroHeadline === "function") window.__cgOptimizeHeroHeadline();
        }, 45);
      }

      applyAllOverrides();
      // Falls in alten Custom-Overrides noch der alte lange Button-Text stand, einmalig bereinigen
      const pBtnAfter = $('[data-edit-id="hero-cta-price"]');
      if (pBtnAfter && pBtnAfter.textContent.trim() === "Preise & Tarife berechnen") {
        pBtnAfter.textContent = "Tarifberechnung";
        if (state.overrides && state.overrides["hero-cta-price"] && state.overrides["hero-cta-price"].text === "Preise & Tarife berechnen") {
          delete state.overrides["hero-cta-price"].text;
          saveState();
        }
      }
      const fitHeroNow = () => {
        const h1a = $('[data-edit-id="hero-h1-a"]');
        if (h1a && /\s+[–—-]\s*$/u.test(h1a.textContent || "")) {
          h1a.textContent = (h1a.textContent || "").replace(/\s+([–—-])\s*$/u, "\u00a0$1");
        }
        if (typeof window.__cgOptimizeHeroHeadline === "function") {
          window.__cgOptimizeHeroHeadline();
        } else {
          const cta = $(".hero-cta");
          const btns = cta ? $$(".btn", cta) : [];
          if (cta && btns.length && cta.clientWidth && cta.scrollWidth > cta.clientWidth + 1) {
            let fs = parseFloat(getComputedStyle(btns[0]).fontSize) || 13;
            let px = parseFloat(getComputedStyle(btns[0]).paddingLeft) || 10;
            let py = parseFloat(getComputedStyle(btns[0]).paddingTop) || 9;
            let rowGap = parseFloat(getComputedStyle(cta).gap) || 6;
            let btnGap = parseFloat(getComputedStyle(btns[0]).gap) || 5;
            for (let step = 0; step < 24 && cta.scrollWidth > cta.clientWidth + 1; step++) {
              fs = Math.max(8.6, fs - 0.35);
              px = Math.max(5.5, px - 0.45);
              py = Math.max(6.8, py - 0.15);
              rowGap = Math.max(4, rowGap - 0.25);
              btnGap = Math.max(3, btnGap - 0.2);
              cta.style.gap = rowGap.toFixed(1) + "px";
              btns.forEach((b) => {
                b.style.fontSize = fs.toFixed(2) + "px";
                b.style.paddingLeft = px.toFixed(1) + "px";
                b.style.paddingRight = px.toFixed(1) + "px";
                b.style.paddingTop = py.toFixed(1) + "px";
                b.style.paddingBottom = py.toFixed(1) + "px";
                b.style.gap = btnGap.toFixed(1) + "px";
                const svg = $(".wa-svg", b);
                if (svg) {
                  const sz = Math.max(10.5, Math.min(15, fs * 1.12));
                  svg.style.width = sz.toFixed(1) + "px";
                  svg.style.height = sz.toFixed(1) + "px";
                }
              });
            }
          }
          const tItems = $$(".trust-row .trust-item");
          if (tItems.length) {
            tItems.forEach((el) => {
              el.style.fontSize = "";
              el.style.paddingLeft = "";
              el.style.paddingRight = "";
              el.style.gap = "";
              el.style.letterSpacing = "";
            });
            const hasOv = () => tItems.some((el) => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1);
            if (hasOv()) {
              let fs = parseFloat(getComputedStyle(tItems[0]).fontSize) || 11.8;
              let px = parseFloat(getComputedStyle(tItems[0]).paddingLeft) || 9;
              let gap = parseFloat(getComputedStyle(tItems[0]).gap) || 6;
              for (let step = 0; step < 22 && hasOv(); step++) {
                fs = Math.max(8.8, fs - 0.25);
                px = Math.max(6, px - 0.25);
                gap = Math.max(4, gap - 0.15);
                tItems.forEach((el) => {
                  el.style.fontSize = fs.toFixed(2) + "px";
                  el.style.paddingLeft = px.toFixed(1) + "px";
                  el.style.paddingRight = px.toFixed(1) + "px";
                  el.style.gap = gap.toFixed(1) + "px";
                  el.style.letterSpacing = "-0.02em";
                });
              }
            }
          }
        }
      };
      requestAnimationFrame(fitHeroNow);
      setTimeout(fitHeroNow, 180);
      window.addEventListener("load", fitHeroNow, { once: true });
      window.addEventListener("resize", () => requestAnimationFrame(fitHeroNow));
    })();
  })();
;
