/* Clean&Go Berlin - v366 Modulares Feature-Paket (einzeln abschaltbar via window.CG_V365_FLAGS):
   1) Kompakte, einklappbare 1-Zeilen-Sprachleiste (DE/TR/EN) in:
      - Mitarbeiter-Rechner (#cgWorkerProModal)
      - Kunden-Masseinskizze (#cgCarpetSketchModal)
      - Kunden-Live-Preisrechner (#cgCarpetCalc)
   2) Kompakter Fleck-weg-Wisch-Test als 2. Tab direkt in #ergebnisse (Vorher/Nachher -> Cleany-Test -> Videos -> Fotos)
      mit 6 Fleckarten, mehreren Flecken, Cleany-mit-Lappen-Cursor und ohne Preisbox */
(function(){
  "use strict";
  if (window.__cgV365FeaturesActive) return;
  window.__cgV365FeaturesActive = true;
  window.CG_V365_FLAGS = window.CG_V365_FLAGS || { voiceCalc: true, stainWipe: true };

  function getLang(){
    try {
      if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") {
        var x = window.CG_I18N_V190.getLang();
        if (x === "tr" || x === "en" || x === "de") return x;
      }
    } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0, 2);
    return (h === "tr" || h === "en") ? h : "de";
  }

  function esc(s){
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function getCleanyAvatarSrc(){
    try {
      if (window.__CG_CLEANY_STANDING_DATA__ && String(window.__CG_CLEANY_STANDING_DATA__).indexOf("data:image/") === 0) {
        return window.__CG_CLEANY_STANDING_DATA__;
      }
    } catch (_) {}
    return "./assets/cleany_offer_standing.png?v=366";
  }

  /* ============================================================================
     MODUL 1 (v375):
     - KOMPAKTE 1-ZEILEN-SPRACHLEISTE OHNE DOPPELTES ZULASSEN (nur echte Browser-Abfrage!)
     - SMART MULTI-RUG PARSER ("zwei 30 mal 160 Viskose und zwei 40 mal 170 Wolleteppich" -> 2 exakte Teppiche!)
     - NEUE KUNDEN-MULTI-TEPPICH-LISTE IN #cgCarpetCalc (nur Teppiche auflisten & gesamt berechnen, inkl. WhatsApp & PDF!)
     - AUTOMATISCHE MULTI-POSITIONS-UEBERNAHME IM MITARBEITER-RECHNER (#cgWorkerProModal)
     ============================================================================ */
  var WORKER_ADD_SELS_375 = "#cgWpAddPosBtn, #cgWpAddItemBtn, #cgWpAddBtn, #cgWpAddCarpetBtn, #cgWpNewPosBtn, [data-wpact='add']";

  var VOICE_I18N = {
    de: {
      btnStart: "Einsprechen", btnStop: "Stopp",
      hintWorker: "Sprach-Diktat (mehrere Teppiche auf einmal m\u00F6glich)",
      hintSketch: "1 oder mehrere Teppiche sprechen, z.B. \u201EMaschine 2,30 mal 1,60 und Wolle 2,40 mal 1,70\u201C",
      hintCust: "Einfach sprechen, z.B. \u201E2,30 mal 1,60 Viskose und 2,40 mal 1,70 Wolle\u201C",
      listening: "Ich h\u00F6re zu... bitte sprechen",
      noMic: "Kein Mikrofon \u2013 einfach kurz eintippen:",
      applyBtn: "OK", applied: "Ausgef\u00FCllt",
      multiAdded: "{n} Teppiche in Liste eingetragen",
      addExtraPos: "+ Position:",
      exWorker: ["2,30 mal 1,60 Viskose und 2,40 mal 1,70 Wolle", "2 Perser 2 mal 3 m in Neuk\u00F6lln"],
      exSketch: ["Maschinenteppich 2,30 mal 1,60 und Hochflor 2,40 mal 1,70", "Designerteppich 1,50 mal 0,80", "Rund 2 Meter"],
      exCust:   ["2,30 mal 1,60 Viskose und 2,40 mal 1,70 Wollteppich", "2 Perserteppiche 2 mal 3 Meter"],
      bcp: "de-DE",
      clAddBtn: "+ Teppich zur Liste hinzuf\u00FCgen",
      clTitle: "Ihre Teppich-Liste",
      clClear: "Leeren",
      clTotal: "Gesamt",
      clRugs: "Teppiche",
      clRugOne: "Teppich",
      waHead: "Hallo Clean&Go Berlin! Hier ist meine Teppich-Anfrage aus dem Live-Rechner:",
      waTotal: "Gesamtpreis (Richtwert):",
      pdfTitle: "Clean&Go Berlin \u2013 Teppich-Preis\u00FCbersicht"
    },
    tr: {
      btnStart: "Sesle Gir", btnStop: "Durdur",
      hintWorker: "Sesli giri\u015F (birden fazla hal\u0131 s\u00F6ylenebilir)",
      hintSketch: "\u015Eekil & \u00F6l\u00E7\u00FC s\u00F6yleyin: \u201Eyuvarlak 2 metre\u201C",
      hintCust: "Konu\u015Fun: \u201E2,30 \u00E7arp\u0131 1,60 viskoz ve 2,40 \u00E7arp\u0131 1,70 y\u00FCn hal\u0131\u201C",
      listening: "Dinliyorum... konu\u015Fun",
      noMic: "Mikrofon yok \u2013 k\u0131saca yaz\u0131n:",
      applyBtn: "OK", applied: "Dolduruldu",
      multiAdded: "{n} hal\u0131 listeye eklendi",
      addExtraPos: "+ Ekle:",
      exWorker: ["2,30 \u00E7arp\u0131 1,60 viskoz ve 2,40 \u00E7arp\u0131 1,70 y\u00FCn hal\u0131", "2 \u0130ran hal\u0131s\u0131 2 \u00E7arp\u0131 3 m"],
      exSketch: ["Dikd\u00F6rtgen 2,5 \u00E7arp\u0131 1,8 metre", "Yuvarlak 2 metre", "Oval 3 \u00E7arp\u0131 2 metre"],
      exCust:   ["2,30 \u00E7arp\u0131 1,60 viskoz ve 2,40 \u00E7arp\u0131 1,70 y\u00FCn hal\u0131", "2 \u0130ran hal\u0131s\u0131 2 \u00E7arp\u0131 3 m"],
      bcp: "tr-TR",
      clAddBtn: "+ Hal\u0131y\u0131 Listeye Ekle",
      clTitle: "Hal\u0131 Listeniz",
      clClear: "Temizle",
      clTotal: "Toplam",
      clRugs: "Hal\u0131",
      clRugOne: "Hal\u0131",
      waHead: "Merhaba Clean&Go Berlin! Hesaplay\u0131c\u0131dan hal\u0131 listem:",
      waTotal: "Tahmini Toplam:",
      pdfTitle: "Clean&Go Berlin \u2013 Hal\u0131 Fiyat Listesi"
    },
    en: {
      btnStart: "Voice", btnStop: "Stop",
      hintWorker: "Voice dictation (multiple rugs supported)",
      hintSketch: "Say shape & size, e.g. \u201Eround 2 meters\u201C",
      hintCust: "Speak order, e.g. \u201E2.30 by 1.60 viscose and 2.40 by 1.70 wool rug\u201C",
      listening: "Listening... speak now",
      noMic: "No microphone \u2013 type briefly:",
      applyBtn: "OK", applied: "Filled",
      multiAdded: "{n} rugs added to list",
      addExtraPos: "+ Add:",
      exWorker: ["2.30 by 1.60 viscose and 2.40 by 1.70 wool rug", "2 Persian 2 by 3 m Neuk\u00F6lln"],
      exSketch: ["Rectangle 2.5 by 1.8 meters", "Round 2 meters", "Oval 3 by 2 meters"],
      exCust:   ["2.30 by 1.60 viscose and 2.40 by 1.70 wool rug", "2 Persian rugs 2 by 3 m"],
      bcp: "en-US",
      clAddBtn: "+ Add Rug to List",
      clTitle: "Your Rug List",
      clClear: "Clear",
      clTotal: "Total",
      clRugs: "Rugs",
      clRugOne: "Rug",
      waHead: "Hello Clean&Go Berlin! Here is my rug list from the calculator:",
      waTotal: "Estimated Total:",
      pdfTitle: "Clean&Go Berlin \u2013 Rug Price Summary"
    }
  };

  var DISTRICTS = [
    "Neuk\u00F6lln","Kreuzberg","Charlottenburg","Wilmersdorf","Sch\u00F6neberg","Tempelhof","Mitte",
    "Wedding","Moabit","Prenzlauer Berg","Friedrichshain","Steglitz","Zehlendorf","Spandau",
    "Reinickendorf","Pankow","Lichtenberg","Marzahn","Hellersdorf","K\u00F6penick","Treptow",
    "Tiergarten","Britz","Rudow","Mariendorf","Lankwitz","Friedenau","Lichterfelde","Dahlem",
    "Grunewald","Halensee","Tegel","Borsigwalde","Wittenau","Frohnau","Altglienicke","Adlershof"
  ];

  var RUG_KW = {
    perser:      ["perser", "orient", "iran"],
    seide:       ["seide", "silk", "ipek"],
    hochflor:    ["hochflor", "hochflut", "shaggy", "langflor"],
    viskose:     ["viskose", "viscose", "viskoz", "designer", "seide"],
    wolle:       ["woll", "wool", "y\u00FCn"],
    berber:      ["berber"],
    kelim:       ["kelim", "kilim", "gewebe"],
    designer:    ["designer", "tasar\u0131m", "viskose"],
    schmutzfang: ["schmutzfang", "matte", "paspas"],
    maschinell:  ["maschin", "standard", "kunstfaser", "makine"]
  };

  function wordsToDigits(raw){
    var s = String(raw || "").toLowerCase();
    s = s.replace(/\b(anderthalb|eineinhalb)\b/g, "1.5");
    s = s.replace(/\b(\d+)\s*(?:komma|virg\u00FCl|point)\s*(\d+)\b/g, "$1.$2");
    s = s.replace(/\b(\d+)\s*bu\u00E7uk\b/g, "$1.5");
    [
      [/\b(eins|eine|einen|einem|ein|bir|one)\b/g, "1"],
      [/\b(zwei|zwo|iki|two)\b/g, "2"],
      [/\b(drei|\u00FC\u00E7|uc|three)\b/g, "3"],
      [/\b(vier|d\u00F6rt|dort|four)\b/g, "4"],
      [/\b(f\u00FCnf|fuenf|be\u015F|bes|five)\b/g, "5"],
      [/\b(sechs|alt\u0131|alti|six)\b/g, "6"],
      [/\b(sieben|yedi|seven)\b/g, "7"],
      [/\b(acht|sekiz|eight)\b/g, "8"],
      [/\b(neun|dokuz|nine)\b/g, "9"],
      [/\b(zehn|on|ten)\b/g, "10"],
      [/\b(dreisitzer|3-sitzer|3er|\u00FC\u00E7l\u00FC|three-seater|3-seater)\b/g, "dreisitzer"],
      [/\b(zweisitzer|2-sitzer|2er|ikili|two-seater|2-seater)\b/g, "zweisitzer"],
      [/\b(ecksofa|l-sofa|k\u00F6\u015Fe koltuk|corner sofa)\b/g, "ecksofa"]
    ].forEach(function(p){ s = s.replace(p[0], p[1]); });

    /* WICHTIG (v376): Typische Sprach-Transkriptions-Varianten normalisieren ("hochflut" -> "hochflor", "zu"/"tool", "0 80" -> "0.80") */
    s = s.replace(/hochflut/gi, "hochflor");
    s = s.replace(/\b([0-9])\s*(?:m|meter|metre)?\s+([0-9]\d)\b(?=\s*(?:cm|m|meter|metre)?\s*(?:x|\u00D7|\*|\b(?:mal|auf|zu|to|tool|\u00E7arp\u0131|carpi|by)\b))/gi, "$1.$2");
    s = s.replace(/((?:x|\u00D7|\*|\b(?:mal|auf|zu|to|tool|\u00E7arp\u0131|carpi|by)\b)\s*)([0-9])\s*(?:m|meter|metre)?\s+([0-9]\d)\b/gi, "$1$2.$3");
    s = s.replace(/\b([0-9])\s+([1-9]0)\b(?=\s+(?:viskose|viscose|viskoz|designer|woll|perser|seide|hochflor|shaggy|berber|kelim|schmutzfang|teppich|hal\u0131))/gi, "$1.$2");
    return s;
  }

  function parseSpeech(rawText){
    var orig = String(rawText || "").trim();
    var norm = wordsToDigits(orig);
    var res = { raw: orig, district: "", zip: "", phone: "", customerName: "", items: [], extras: [] };

    var mZip = orig.match(/\b(1[0-4]\d{3})\b/);
    if (mZip) res.zip = mZip[1];
    for (var i = 0; i < DISTRICTS.length; i++) {
      var dAsc = DISTRICTS[i].toLowerCase().replace(/\u00F6/g,"o").replace(/\u00E4/g,"a").replace(/\u00FC/g,"u").replace(/\u00DF/g,"ss");
      var nAsc = norm.replace(/\u00F6/g,"o").replace(/\u00E4/g,"a").replace(/\u00FC/g,"u").replace(/\u00DF/g,"ss");
      if (nAsc.indexOf(dAsc) !== -1) { res.district = DISTRICTS[i]; break; }
    }
    var mPh = orig.replace(/\s+/g, "").match(/(?:\+49|0049|01[567]|030)\d{6,11}/);
    if (mPh) res.phone = mPh[0];
    var mNm = orig.match(/(?:kunde|name|herr|frau|m\u00FC\u015Fteri|customer)\s+([A-Z\u00C4\u00D6\u00DC\u0130\u015E\u00C7\u011E][a-z\u00E4\u00F6\u00FC\u00DF\u0131\u015F\u00E7\u011F]+(?:\s+[A-Z\u00C4\u00D6\u00DC\u0130\u015E\u00C7\u011E][a-z\u00E4\u00F6\u00FC\u00DF\u0131\u015F\u00E7\u011F]+)?)/i);
    if (mNm && !DISTRICTS.some(function(x){ return x.toLowerCase() === mNm[1].toLowerCase(); })) res.customerName = mNm[1].trim();

    if (/fleck|rotwein|kaffee|urin|leke|stain/i.test(norm)) res.extras.push("flecken");
    if (/geruch|tier|hund|katze|koku|odor|smell/i.test(norm)) res.extras.push("geruch");
    if (/franse|kante|sa\u00E7ak|fringe|flicken|tamir/i.test(norm)) res.extras.push("fransen");
    if (/express|eil|schnell|acil|urgent/i.test(norm)) res.extras.push("express");
    if (/impr\u00E4gn|schutz|koruma|protect/i.test(norm)) res.extras.push("schutz");

    /* Einleitungsphrase ("ich habe 2 teppiche ...") entfernen wenn danach echte Masse folgen */
    var dimTestRx = /\d+(?:[.,]\d+)?\s*(?:cm|zentimeter|m|meter|metre)?\s*(?:x|\u00D7|\*|\b(?:mal|auf|zu|to|tool|\u00E7arp\u0131|carpi|by)\b)\s*\d+(?:[.,]\d+)?/i;
    var workStr = norm;
    if (dimTestRx.test(workStr)) {
      workStr = workStr.replace(/^(?:hallo\s+)?(?:ich\s+habe|wir\s+haben|es\s+sind|benim|i\s+have)\s+\d+\s+(?:teppiche?|hal\u0131(?:lar)?|rugs?|carpets?)[\s,.:;-]*/i, "");
    }

    /* Segmente an "und / ve / and / plus / ; / ," trennen */
    var rawSegs = workStr.split(/\b(?:und|ve|and|plus|au\u00DFerdem|sowie|dann\s+noch)\b|;|,(?!\d)/i).map(function(x){ return x.trim(); }).filter(Boolean);
    /* Falls ein Segment ZWEI "L mal B" Masse ohne "und" enthaelt -> zusaetzlich sauber trennen! */
    var segs = [];
    rawSegs.forEach(function(rs){
      var allD = rs.match(/\d+(?:[.,]\d+)?\s*(?:cm|zentimeter|m|meter|metre)?\s*(?:x|\u00D7|\*|\b(?:mal|auf|zu|to|tool|\u00E7arp\u0131|carpi|by)\b)\s*\d+(?:[.,]\d+)?/gi);
      if (allD && allD.length >= 2) {
        var idx2 = rs.indexOf(allD[1], rs.indexOf(allD[0]) + allD[0].length);
        if (idx2 > 0) {
          segs.push(rs.slice(0, idx2).trim());
          segs.push(rs.slice(idx2).trim());
          return;
        }
      }
      segs.push(rs);
    });
    if (!segs.length) segs = [workStr];

    segs.forEach(function(seg){
      var item = { svc: "", rugType: "", shape: "", qty: 1, len: 0, wid: 0, title: "" };
      if (/sofa|couch|polster|sessel|matratze|koltuk|dreisitzer|zweisitzer|ecksofa|upholstery/i.test(seg)) {
        item.svc = "polster";
        item.title = /dreisitzer/i.test(seg) ? "Dreisitzer-Sofa" : (/zweisitzer/i.test(seg) ? "Zweisitzer-Sofa" : (/ecksofa/i.test(seg) ? "Ecksofa" : (/sessel|armchair/i.test(seg) ? "Sessel" : (/matratze|mattress/i.test(seg) ? "Matratze" : "Sofa / Polster"))));
      } else if (/zebra|rollo|plissee|jalousie|jaluzi|blinds/i.test(seg)) { item.svc = "zebra"; item.title = "Zebra-Rollo"; }
      else if (/garten|hecke|rasen|bah\u00E7e|garden/i.test(seg)) { item.svc = "garten"; item.title = "Gartenpflege"; }
      else if (/treppenhaus|geb\u00E4ude|bina|stairwell/i.test(seg)) { item.svc = "gebaeude"; item.title = "Geb\u00E4udereinigung"; }
      else if (/b\u00FCro|praxis|ofis|office/i.test(seg)) { item.svc = "buero"; item.title = "B\u00FCroreinigung"; }
      else if (/winter|schnee|streu|kar|snow/i.test(seg)) { item.svc = "winter"; item.title = "Winterdienst"; }
      else if (/entr\u00FCmpel|keller|sperrm\u00FCll|clearance/i.test(seg)) { item.svc = "entruempelung"; item.title = "Entr\u00FCmpelung"; }

      if (/perser|orient|iran|persian/i.test(seg)) { item.svc = "teppich"; item.rugType = "perser"; item.title = "Perser & Orient"; }
      else if (/viskose|viscose|viskoz/i.test(seg)) { item.svc = "teppich"; item.rugType = "viskose"; item.title = "Viskoseteppich"; }
      else if (/schmutzfang|fu\u00DFmatte|eingangsmatte|matte/i.test(seg)) { item.svc = "teppich"; item.rugType = "schmutzfang"; item.title = "Schmutzfangmatten"; }
      else if (/designer|tasar\u0131m/i.test(seg)) { item.svc = "teppich"; item.rugType = "designer"; item.title = "Designerteppich"; }
      else if (/seide|ipek|silk/i.test(seg)) { item.svc = "teppich"; item.rugType = "seide"; item.title = "Seidenteppich"; }
      else if (/hochflor|hochflut|shaggy|langflor/i.test(seg)) { item.svc = "teppich"; item.rugType = "hochflor"; item.title = "Hochflor / Shaggy"; }
      else if (/wolle|woll|y\u00FCn|wool/i.test(seg)) { item.svc = "teppich"; item.rugType = "wolle"; item.title = "Wollteppich"; }
      else if (/berber/i.test(seg)) { item.svc = "teppich"; item.rugType = "berber"; item.title = "Berber"; }
      else if (/kelim|kilim/i.test(seg)) { item.svc = "teppich"; item.rugType = "kelim"; item.title = "Kelim"; }
      else if (/teppich|hal\u0131|hali|rug|carpet|maschine|makine/i.test(seg)) { item.svc = "teppich"; item.rugType = "maschinell"; item.title = "Maschinenteppich"; }

      if (/\b(rund|yuvarlak|round|circle)\b/i.test(seg)) item.shape = "round";
      else if (/\b(oval)\b/i.test(seg)) item.shape = "oval";
      else if (/\b(achteck|sekizgen|oct)\b/i.test(seg)) item.shape = "oct";
      else if (/\b(halbkreis|yar\u0131m|semi)\b/i.test(seg)) item.shape = "semi";
      else if (/\b(rechteck|dikd\u00F6rtgen|rect)\b/i.test(seg)) item.shape = "rect";

      var segNoDim = seg;
      var mDim = seg.match(/(\d+(?:[.,]\d+)?)\s*(cm|zentimeter|m|meter|metre)?\s*(?:x|\u00D7|\*|\b(?:mal|auf|zu|to|tool|\u00E7arp\u0131|carpi|by)\b)\s*(\d+(?:[.,]\d+)?)\s*(cm|zentimeter|m|meter|metre)?/i);
      if (mDim) {
        var v1 = parseFloat(mDim[1].replace(",", ".")), v2 = parseFloat(mDim[3].replace(",", "."));
        var u1 = (mDim[2] || "").toLowerCase(), u2 = (mDim[4] || "").toLowerCase();
        var explicitCm1 = /^cm|zent/.test(u1) || (!u1 && /^cm|zent/.test(u2) && v1 > 20);
        var explicitCm2 = /^cm|zent/.test(u2);
        if (explicitCm1 || v1 > 20) v1 = +(v1 / 100).toFixed(2);
        if (explicitCm2 || v2 > 20) v2 = +(v2 / 100).toFixed(2);
        item.len = Math.max(0.3, Math.min(20, v1));
        item.wid = Math.max(0.3, Math.min(20, v2));
        if (!item.svc) { item.svc = "teppich"; item.title = "Teppich"; }
        segNoDim = seg.replace(mDim[0], " ");
      } else if (item.shape === "round" || item.shape === "semi" || item.shape === "oct") {
        var mDia = seg.match(/(\d+(?:[.,]\d+)?)\s*(?:m|meter|metre|cm)?/i);
        if (mDia) {
          var vd = parseFloat(mDia[1].replace(",", "."));
          if (vd > 20) vd = +(vd / 100).toFixed(2);
          item.len = Math.max(0.4, Math.min(12, vd)); item.wid = item.len;
          segNoDim = seg.replace(mDia[0], " ");
        }
      } else {
        var mSqm = seg.match(/(\d+(?:[.,]\d+)?)\s*(?:m2|m\u00B2|qm|quadratmeter|metrekare|sqm)/i);
        if (mSqm) {
          var sqv = Math.max(0.5, Math.min(80, parseFloat(mSqm[1].replace(",", "."))));
          var side = +Math.sqrt(sqv).toFixed(2);
          item.len = side; item.wid = +(sqv / side).toFixed(2);
          if (!item.svc) { item.svc = "teppich"; item.title = "Teppich"; }
          segNoDim = seg.replace(mSqm[0], " ");
        }
      }

      /* Stueckzahl nur aus echten Ganzzahlen (keine Dezimalzahlen wie 2.40!) lesen */
      var cleanForQty = segNoDim.replace(/\b1[0-4]\d{3}\b/g, "").replace(/\b\d+[.,]\d+\b/g, "");
      var mQty = cleanForQty.match(/\b([1-9]|1[0-9]|2[0-5])\b/);
      if (mQty) item.qty = Math.max(1, Math.min(25, parseInt(mQty[1], 10)));

      /* Falls der Nutzer gestottert hat ("2,30 mal 1,60 und 2,40 Viskose"): Typ-only Segment an vorherigen untypisierten Teppich haengen! */
      if (item.svc === "teppich" && item.len === 0 && item.wid === 0 && item.rugType && item.rugType !== "maschinell" && res.items.length > 0) {
        var prevIt = res.items[res.items.length - 1];
        if (prevIt.svc === "teppich" && prevIt.len > 0 && !prevIt.rugType) {
          prevIt.rugType = item.rugType;
          prevIt.title = item.title;
          return;
        }
      }

      if (item.svc || item.len > 0 || item.shape) res.items.push(item);
    });

    /* Reine Einleitungs-Items ohne Masse entfernen, wenn echte vermessene Teppiche erkannt wurden */
    var hasDimItems = res.items.some(function(x){ return x.len > 0; });
    if (hasDimItems && res.items.length > 1) {
      res.items = res.items.filter(function(x){
        return !(x.svc === "teppich" && x.len === 0 && x.wid === 0 && !x.shape && (!x.rugType || x.rugType === "maschinell"));
      });
    }
    return res;
  }

  function setValTrigger(el, val){
    if (!el) return;
    el.value = String(val);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function fmtEur375(n){
    return (Number(n) || 0).toFixed(2).replace(".", ",") + " \u20AC";
  }

  function readCurrentCalcEuro375(){
    var totEl = document.getElementById("calcTotal");
    if (!totEl) return 0;
    var raw = String(totEl.textContent || "").replace(/[^\d.,]/g, "").replace(",", ".");
    return parseFloat(raw) || 0;
  }

  function selectCustomerRugType375(rugType){
    var sel = document.getElementById("calcType");
    if (!sel || !rugType || !RUG_KW[rugType]) return;
    for (var i = 0; i < sel.options.length; i++) {
      var txt = (sel.options[i].textContent + " " + sel.options[i].value).toLowerCase();
      if (RUG_KW[rugType].some(function(k){ return txt.indexOf(k) !== -1; })) {
        sel.selectedIndex = i;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        return;
      }
    }
  }

  /* ==================== NEUE KUNDEN-MULTI-TEPPICH-LISTE (#cgCarpetCalc) ==================== */
  var custRugList375 = [];

  function readCalcSnapshot375(qtyOverride){
    var sel = document.getElementById("calcType");
    var lenEl = document.getElementById("calcLen");
    var widEl = document.getElementById("calcWid");
    var len = Math.max(0.3, parseFloat(String(lenEl ? lenEl.value : "2").replace(",", ".")) || 2);
    var wid = Math.max(0.3, parseFloat(String(widEl ? widEl.value : "1.5").replace(",", ".")) || 1.5);
    var typeLabel = (sel && sel.options && sel.selectedIndex >= 0) ? String(sel.options[sel.selectedIndex].textContent || "Teppich").trim() : "Teppich";
    var exNames = [];
    var exWrap = document.getElementById("calcExtrasChecks");
    if (exWrap) {
      exWrap.querySelectorAll("label").forEach(function(lb){
        var cb = lb.querySelector("input[type='checkbox']");
        if (cb && cb.checked) exNames.push(String(lb.textContent || "").trim().replace(/\s+/g, " "));
      });
    }
    var unitPrice = readCurrentCalcEuro375();
    return {
      id: "cr_" + Date.now() + "_" + Math.floor(Math.random() * 9999),
      typeLabel: typeLabel,
      len: len,
      wid: wid,
      area: +(len * wid).toFixed(2),
      extras: exNames.join(", "),
      unitPrice: unitPrice,
      qty: Math.max(1, Math.min(25, parseInt(qtyOverride, 10) || 1))
    };
  }

  function renderCustomerRugList375(){
    var wrap = document.getElementById("cgV375CustList");
    var addBtn = document.getElementById("cgV375AddRugBtn");
    var t = VOICE_I18N[getLang()] || VOICE_I18N.de;
    if (addBtn) addBtn.textContent = t.clAddBtn;
    if (!wrap) return;

    var titEl = wrap.querySelector("#cgV375ClTit");
    var clrEl = wrap.querySelector("#cgV375ClClr");
    var itemsEl = wrap.querySelector("#cgV375ClItems");
    var sumEl = wrap.querySelector("#cgV375ClSum");
    if (titEl) titEl.textContent = t.clTitle;
    if (clrEl) clrEl.textContent = t.clClear;

    wrap.classList.toggle("is-show", custRugList375.length > 0);
    if (!custRugList375.length) {
      if (itemsEl) itemsEl.innerHTML = "";
      if (sumEl) sumEl.innerHTML = "";
      return;
    }

    var totalQty = 0, totalArea = 0, totalEur = 0;
    itemsEl.innerHTML = custRugList375.map(function(it, idx){
      var lineArea = it.area * it.qty;
      var lineEur  = it.unitPrice * it.qty;
      totalQty  += it.qty;
      totalArea += lineArea;
      totalEur  += lineEur;
      var dimStr = it.len.toFixed(2).replace(".", ",") + " \u00D7 " + it.wid.toFixed(2).replace(".", ",") + " m (" + it.area.toFixed(2).replace(".", ",") + " m\u00B2)";
      return '<div class="cg-v375-cl-row" data-cridx="' + idx + '">' +
        '<div class="cg-v375-cl-info">' +
          '<div class="cg-v375-cl-name">' + (idx + 1) + '. ' + esc(it.typeLabel) + '</div>' +
          '<div class="cg-v375-cl-meta">' + esc(dimStr) + (it.extras ? (' \u00B7 ' + esc(it.extras)) : '') + '</div>' +
        '</div>' +
        '<div class="cg-v375-cl-ctrl">' +
          '<button type="button" class="cg-v375-qbtn" data-cract="minus" data-cridx="' + idx + '">\u2212</button>' +
          '<span class="cg-v375-qval">' + it.qty + '\u00D7</span>' +
          '<button type="button" class="cg-v375-qbtn" data-cract="plus" data-cridx="' + idx + '">+</button>' +
          '<span class="cg-v375-cl-price">' + esc(fmtEur375(lineEur)) + '</span>' +
          '<button type="button" class="cg-v375-cl-del" data-cract="del" data-cridx="' + idx + '" aria-label="Entfernen">\u2715</button>' +
        '</div>' +
      '</div>';
    }).join("");

    var rugWord = (totalQty === 1) ? t.clRugOne : t.clRugs;
    sumEl.innerHTML =
      '<div>' + esc(t.clTotal) + ' <small>(' + totalQty + ' ' + esc(rugWord) + ' \u00B7 ' + totalArea.toFixed(2).replace(".", ",") + ' m\u00B2)</small></div>' +
      '<strong>' + esc(fmtEur375(totalEur)) + '</strong>';
  }

  function buildCustomerListWaText375(){
    var t = VOICE_I18N[getLang()] || VOICE_I18N.de;
    var lines = [t.waHead, ""];
    var sumArea = 0, sumEur = 0, sumQty = 0;
    custRugList375.forEach(function(it, i){
      var a = it.area * it.qty, e = it.unitPrice * it.qty;
      sumArea += a; sumEur += e; sumQty += it.qty;
      lines.push((i + 1) + ". " + it.qty + "\u00D7 " + it.typeLabel + " \u2013 " +
        it.len.toFixed(2).replace(".", ",") + " \u00D7 " + it.wid.toFixed(2).replace(".", ",") + " m (" + a.toFixed(2).replace(".", ",") + " m\u00B2)" +
        (it.extras ? (" [" + it.extras + "]") : "") + " = " + fmtEur375(e));
    });
    lines.push("");
    lines.push(t.waTotal + " " + sumQty + " " + (sumQty === 1 ? t.clRugOne : t.clRugs) + " \u00B7 " + sumArea.toFixed(2).replace(".", ",") + " m\u00B2 \u00B7 " + fmtEur375(sumEur));
    return lines.join("\n");
  }

  function openCustomerListPrint375(){
    var t = VOICE_I18N[getLang()] || VOICE_I18N.de;
    var sumArea = 0, sumEur = 0, sumQty = 0;
    var rows = custRugList375.map(function(it, i){
      var a = it.area * it.qty, e = it.unitPrice * it.qty;
      sumArea += a; sumEur += e; sumQty += it.qty;
      return "<tr><td>" + (i + 1) + "</td><td><strong>" + esc(it.typeLabel) + "</strong>" + (it.extras ? ("<br><small>" + esc(it.extras) + "</small>") : "") + "</td>" +
        "<td>" + it.len.toFixed(2).replace(".", ",") + " \u00D7 " + it.wid.toFixed(2).replace(".", ",") + " m</td>" +
        "<td>" + it.qty + "\u00D7</td><td>" + a.toFixed(2).replace(".", ",") + " m\u00B2</td><td style='text-align:right;font-weight:800'>" + esc(fmtEur375(e)) + "</td></tr>";
    }).join("");
    var w = window.open("", "_blank", "width=820,height=720");
    if (!w) return;
    w.document.write("<!doctype html><html lang='de'><head><meta charset='utf-8'><title>" + esc(t.pdfTitle) + "</title>" +
      "<style>body{font-family:system-ui,-apple-system,sans-serif;color:#0f172a;background:#fff;padding:28px;max-width:760px;margin:0 auto}" +
      "h1{margin:0 0 4px;font-size:20px;color:#991b1b}p.sub{margin:0 0 18px;font-size:12px;color:#475569}" +
      "table{width:100%;border-collapse:collapse;font-size:13px}th,td{padding:9px 8px;border-bottom:1px solid #cbd5e1;text-align:left}" +
      "th{background:#f8fafc;font-size:11px;text-transform:uppercase;color:#475569}.tot{margin-top:16px;padding:12px 14px;border-radius:10px;background:#fef9e7;border:1.5px solid #d4a03a;display:flex;justify-content:space-between;font-weight:900;font-size:16px}" +
      "@media print{body{padding:10mm}}</style></head><body>" +
      "<h1>" + esc(t.pdfTitle) + "</h1><p class='sub'>Clean&amp;Go Dienstleistungen Berlin \u00B7 Tel/WhatsApp: 0176 6417 9293</p>" +
      "<table><thead><tr><th>#</th><th>Teppichart</th><th>Ma\u00DFe</th><th>Anz.</th><th>Fl\u00E4che</th><th style='text-align:right'>Preis</th></tr></thead><tbody>" + rows + "</tbody></table>" +
      "<div class='tot'><span>" + esc(t.clTotal) + " (" + sumQty + " " + esc(sumQty === 1 ? t.clRugOne : t.clRugs) + " \u00B7 " + sumArea.toFixed(2).replace(".", ",") + " m\u00B2)</span><span>" + esc(fmtEur375(sumEur)) + "</span></div>" +
      "<script>setTimeout(function(){window.print();},260);<\/script></body></html>");
    w.document.close();
  }

  function mountCustomerMultiList375(){
    var cBox = document.getElementById("cgCarpetCalc");
    if (!cBox || document.getElementById("cgV375CustList")) return;
    var waBtn = document.getElementById("calcWaBtn");
    var prBtn = document.getElementById("calcPrintBtn");
    var anchor = (waBtn && waBtn.parentElement && waBtn.parentElement !== cBox) ? waBtn.parentElement : (waBtn || null);

    var addRow = document.createElement("div");
    addRow.className = "cg-v375-add-row";
    addRow.innerHTML = '<button type="button" class="cg-v375-add-btn" id="cgV375AddRugBtn"></button>';

    var listBox = document.createElement("div");
    listBox.className = "cg-v375-clist";
    listBox.id = "cgV375CustList";
    listBox.innerHTML =
      '<div class="cg-v375-cl-hd"><span id="cgV375ClTit"></span><button type="button" class="cg-v375-cl-clr" id="cgV375ClClr"></button></div>' +
      '<div class="cg-v375-cl-items" id="cgV375ClItems"></div>' +
      '<div class="cg-v375-cl-sum" id="cgV375ClSum"></div>';

    if (anchor && anchor.parentElement) {
      anchor.parentElement.insertBefore(addRow, anchor);
      anchor.parentElement.insertBefore(listBox, anchor);
    } else {
      cBox.appendChild(addRow);
      cBox.appendChild(listBox);
    }

    addRow.querySelector("#cgV375AddRugBtn").addEventListener("click", function(){
      custRugList375.push(readCalcSnapshot375(1));
      renderCustomerRugList375();
    });

    listBox.querySelector("#cgV375ClClr").addEventListener("click", function(){
      custRugList375 = [];
      renderCustomerRugList375();
    });

    listBox.querySelector("#cgV375ClItems").addEventListener("click", function(ev){
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-cract]") : null;
      if (!btn) return;
      var act = btn.getAttribute("data-cract");
      var idx = parseInt(btn.getAttribute("data-cridx"), 10);
      if (isNaN(idx) || !custRugList375[idx]) return;
      if (act === "plus") custRugList375[idx].qty = Math.min(25, custRugList375[idx].qty + 1);
      else if (act === "minus") {
        if (custRugList375[idx].qty > 1) custRugList375[idx].qty--;
        else custRugList375.splice(idx, 1);
      } else if (act === "del") custRugList375.splice(idx, 1);
      renderCustomerRugList375();
    });

    if (waBtn && !waBtn.dataset.cgV375Bound) {
      waBtn.dataset.cgV375Bound = "1";
      waBtn.addEventListener("click", function(ev){
        if (custRugList375.length === 0) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        window.open("https://wa.me/4917664179293?text=" + encodeURIComponent(buildCustomerListWaText375()), "_blank", "noopener,noreferrer");
      }, true);
    }
    if (prBtn && !prBtn.dataset.cgV375Bound) {
      prBtn.dataset.cgV375Bound = "1";
      prBtn.addEventListener("click", function(ev){
        if (custRugList375.length === 0) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        openCustomerListPrint375();
      }, true);
    }

    renderCustomerRugList375();
  }

  /* ==================== 3D-TEPPICH-SKIZZE (#cgCarpetSketchModal) MULTI-TEPPICH-LISTE (V378 FREEZE-FREE) ==================== */
  var sketchRugList376 = [];
  var rightSyncTimer378 = 0;

  var SK_TOTAL_I18N = {
    de: { mathTotal: "GESAMT-BERECHNUNG", estTotal: "Gesamtpreis (gesch\u00E4tzt)" },
    tr: { mathTotal: "TOPLAM HESAPLAMA",  estTotal: "Tahmini Toplam" },
    en: { mathTotal: "TOTAL CALCULATION", estTotal: "Estimated Total" }
  };

  function cleanUiLabel377(txt){
    return String(txt || "").replace(/(?:\u270F|\uD83D\uDCDD|\uD83D\uDCAC|\uD83D\uDCAD|\uD83D\uDDE8)\uFE0F?/g, "").replace(/\s+/g, " ").trim();
  }

  function parseEuroText376(txt){
    var raw = String(txt || "").replace(/[^\d.,]/g, "");
    if (raw.indexOf(",") !== -1 && raw.indexOf(".") !== -1) raw = raw.replace(/\./g, "").replace(",", ".");
    else raw = raw.replace(",", ".");
    return parseFloat(raw) || 0;
  }

  function calcSketchArea376(shape, L, W){
    if (shape === "round") return +(Math.PI * Math.pow(L / 2, 2)).toFixed(2);
    if (shape === "oval")  return +(Math.PI * (L / 2) * (W / 2)).toFixed(2);
    if (shape === "semi")  return +((Math.PI * Math.pow(L / 2, 2)) / 2).toFixed(2);
    if (shape === "oct")   return +(2 * (Math.SQRT2 - 1) * L * L).toFixed(2);
    if (shape === "hex")   return +((Math.sqrt(3) / 2) * L * L).toFixed(2);
    return +(L * W).toFixed(2);
  }

  function calcCurrentSinglePrice377(modal, area){
    var badgeEl = document.getElementById("cgCsKindBadge");
    var bTxt = badgeEl ? String(badgeEl.textContent || "") : "";
    var rm = bTxt.match(/(\d+(?:[.,]\d+)?)\s*(?:\u20AC|EUR)?\s*\/\s*m/i) || bTxt.match(/(?:\u20AC|EUR)\s*(\d+(?:[.,]\d+)?)/i);
    var rate = rm ? parseEuroText376(rm[1]) : 0;
    var exSum = 0;
    if (modal) {
      modal.querySelectorAll("#cgCsExtrasGrid .cg-cs-ex-item").forEach(function(lb){
        var cb = lb.querySelector("input[type='checkbox']");
        if (!cb || !cb.checked) return;
        var em = String(lb.textContent || "").match(/\+\s*(\d+(?:[.,]\d+)?)/);
        if (em) exSum += parseEuroText376(em[1]);
      });
    }
    if (rate > 0) return +(area * rate + exSum).toFixed(2);
    if (sketchRugList376.length === 0) {
      var totEl = document.getElementById("cgCsTotalPrice");
      return parseEuroText376(totEl ? totEl.textContent : "0");
    }
    return 0;
  }

  function selectSketchRugType376(modal, rugType){
    if (!modal || !rugType || !RUG_KW[rugType]) return;
    var pills = modal.querySelectorAll("#cgCsTypePills [data-csp]");
    for (var i = 0; i < pills.length; i++) {
      var bt = (pills[i].textContent || "").toLowerCase();
      if (RUG_KW[rugType].some(function(k){ return bt.indexOf(k) !== -1; })) {
        pills[i].click();
        return;
      }
    }
  }

  function readSketchSnapshot376(qtyOverride){
    var modal = document.getElementById("cgCarpetSketchModal");
    var actType = modal ? modal.querySelector("#cgCsTypePills .is-active") : null;
    var actShape = modal ? modal.querySelector("#cgCsShapeRow .is-active") : null;
    var actTariff = modal ? modal.querySelector("#cgCsTariffRow .is-active") : null;
    var lenEl = document.getElementById("cgCsLenNum");
    var widEl = document.getElementById("cgCsWidNum");

    var typeIdx = actType ? parseInt(actType.getAttribute("data-csp"), 10) : 0;
    var typeLabel = actType ? cleanUiLabel377(actType.textContent || "Teppich") : "Teppich";
    var shape = actShape ? (actShape.getAttribute("data-cssh") || "rect") : "rect";
    var shapeLabel = actShape ? cleanUiLabel377(actShape.textContent || "") : "";
    var tariffLabel = actTariff ? cleanUiLabel377(actTariff.textContent || "Basic") : "Basic";
    var len = Math.max(0.4, parseFloat(String(lenEl ? lenEl.value : "2.5").replace(",", ".")) || 2.5);
    var wid = Math.max(0.4, parseFloat(String(widEl ? widEl.value : "1.8").replace(",", ".")) || 1.8);
    var single = (shape === "round" || shape === "semi" || shape === "oct" || shape === "hex");
    var area = calcSketchArea376(shape, len, single ? len : wid);
    var unitPrice = calcCurrentSinglePrice377(modal, area);

    var exNames = [];
    if (modal) {
      modal.querySelectorAll("#cgCsExtrasGrid .cg-cs-ex-item").forEach(function(lb){
        var cb = lb.querySelector("input[type='checkbox']");
        if (cb && cb.checked) exNames.push(cleanUiLabel377(lb.textContent || ""));
      });
    }

    return {
      id: "sk_" + Date.now() + "_" + Math.floor(Math.random() * 9999),
      typeIdx: isNaN(typeIdx) ? 0 : typeIdx,
      typeLabel: typeLabel,
      shape: shape,
      shapeLabel: shapeLabel,
      tariffLabel: tariffLabel,
      len: len,
      wid: single ? len : wid,
      single: single,
      area: area,
      extras: exNames.join(", "),
      unitPrice: unitPrice,
      qty: Math.max(1, Math.min(25, parseInt(qtyOverride, 10) || 1))
    };
  }

  function buildSketchListWaText376(){
    var t = VOICE_I18N[getLang()] || VOICE_I18N.de;
    var lines = [t.waHead, ""];
    var sumArea = 0, sumEur = 0, sumQty = 0;
    sketchRugList376.forEach(function(it, i){
      var a = it.area * it.qty, e = it.unitPrice * it.qty;
      sumArea += a; sumEur += e; sumQty += it.qty;
      var dimStr = it.single ? ("\u00D8 " + it.len.toFixed(2).replace(".", ",") + " m") : (it.len.toFixed(2).replace(".", ",") + " \u00D7 " + it.wid.toFixed(2).replace(".", ",") + " m");
      lines.push((i + 1) + ". " + it.qty + "\u00D7 " + it.typeLabel + " (" + it.tariffLabel + ") \u2013 " + dimStr + " (" + a.toFixed(2).replace(".", ",") + " m\u00B2)" +
        (it.extras ? (" [" + it.extras + "]") : "") + " = " + fmtEur375(e));
    });
    lines.push("");
    lines.push(t.waTotal + " " + sumQty + " " + (sumQty === 1 ? t.clRugOne : t.clRugs) + " \u00B7 " + sumArea.toFixed(2).replace(".", ",") + " m\u00B2 \u00B7 " + fmtEur375(sumEur));
    return lines.join("\n");
  }

  /* v378: Rein ereignisgesteuerter Sync mit Diff-Guards (100% schleifenfrei!) */
  function syncSketchRightTotalBox377(){
    var modal = document.getElementById("cgCarpetSketchModal");
    if (!modal) return;
    try {
      var lg = getLang();
      var t = VOICE_I18N[lg] || VOICE_I18N.de;
      var st = SK_TOTAL_I18N[lg] || SK_TOTAL_I18N.de;

      var addBtn = document.getElementById("cgV376SkAddBtn");
      if (addBtn) {
        var lenEl = document.getElementById("cgCsLenNum"), widEl = document.getElementById("cgCsWidNum");
        var actShape = modal.querySelector("#cgCsShapeRow .is-active");
        var sh = actShape ? (actShape.getAttribute("data-cssh") || "rect") : "rect";
        var L = Math.max(0.4, parseFloat(String(lenEl ? lenEl.value : "2.5").replace(",", ".")) || 2.5);
        var W = Math.max(0.4, parseFloat(String(widEl ? widEl.value : "1.8").replace(",", ".")) || 1.8);
        var single = (sh === "round" || sh === "semi" || sh === "oct" || sh === "hex");
        var curP = calcCurrentSinglePrice377(modal, calcSketchArea376(sh, L, single ? L : W));
        var nextAddTxt = t.clAddBtn + (curP > 0 ? (" (" + fmtEur375(curP) + ")") : "");
        if (addBtn.textContent !== nextAddTxt) addBtn.textContent = nextAddTxt;
      }

      if (sketchRugList376.length > 0) {
        var totalQty = 0, totalArea = 0, totalEur = 0, parts = [];
        sketchRugList376.forEach(function(it){
          var lineEur = it.unitPrice * it.qty;
          totalQty += it.qty;
          totalArea += it.area * it.qty;
          totalEur += lineEur;
          parts.push('<span class="cg-cs-pill-val">' + esc(fmtEur375(lineEur)) + '</span>');
        });
        var rugWord = (totalQty === 1) ? t.clRugOne : t.clRugs;
        var mathLbl = document.getElementById("cgCsMathLbl");
        var mathEq  = document.getElementById("cgCsMathEq");
        var estLbl  = document.getElementById("cgCsEstLbl");
        var totEl   = document.getElementById("cgCsTotalPrice");
        var waBtn   = document.getElementById("cgCsWaBtn");

        var nextMathLbl = st.mathTotal + " \u00B7 " + totalQty + " " + rugWord.toUpperCase();
        var breakdown = (parts.length <= 3) ? ("<span>=</span>" + parts.join("<span>+</span>")) : "";
        var nextEqHtml =
          '<span class="cg-cs-pill-val">' + totalQty + ' ' + esc(rugWord) + '</span>' +
          '<span>\u00B7</span>' +
          '<span class="cg-cs-pill-val">' + totalArea.toFixed(2).replace(".", ",") + ' m\u00B2</span>' +
          breakdown;
        var nextTotTxt = fmtEur375(totalEur);

        if (mathLbl && mathLbl.textContent !== nextMathLbl) mathLbl.textContent = nextMathLbl;
        if (mathEq && mathEq.innerHTML !== nextEqHtml) mathEq.innerHTML = nextEqHtml;
        if (estLbl && estLbl.textContent !== st.estTotal) estLbl.textContent = st.estTotal;
        if (totEl && totEl.textContent !== nextTotTxt) totEl.textContent = nextTotTxt;
        if (waBtn) {
          var waTxt = buildSketchListWaText376();
          var nextHref = (window.__cgV198CarpetBridge && window.__cgV198CarpetBridge.waHref)
            ? window.__cgV198CarpetBridge.waHref(waTxt)
            : ("https://api.whatsapp.com/send?phone=4917664179293&text=" + encodeURIComponent(waTxt));
          if (waBtn.getAttribute("href") !== nextHref) waBtn.href = nextHref;
        }
      }
      var waEl = document.getElementById("cgCsWaBtn");
      if (waEl && typeof window.__cgUpgradeOneWa378 === "function") window.__cgUpgradeOneWa378(waEl);
    } catch (_) {}
  }

  function scheduleRightSync378(){
    clearTimeout(rightSyncTimer378);
    rightSyncTimer378 = setTimeout(syncSketchRightTotalBox377, 35);
  }

  function renderSketchRugList376(shouldRestoreSingle){
    var wrap = document.getElementById("cgV376SkListWrap");
    if (!wrap) return;
    var t = VOICE_I18N[getLang()] || VOICE_I18N.de;
    var listBox = wrap.querySelector("#cgV376SkList");
    var titEl = wrap.querySelector("#cgV376SkTit");
    var clrEl = wrap.querySelector("#cgV376SkClr");
    var itemsEl = wrap.querySelector("#cgV376SkItems");

    if (titEl && titEl.textContent !== t.clTitle) titEl.textContent = t.clTitle;
    if (clrEl && clrEl.textContent !== t.clClear) clrEl.textContent = t.clClear;

    listBox.classList.toggle("is-show", sketchRugList376.length > 0);
    if (!sketchRugList376.length) {
      if (itemsEl) itemsEl.innerHTML = "";
      if (shouldRestoreSingle) {
        var lenIn = document.getElementById("cgCsLenNum");
        if (lenIn) lenIn.dispatchEvent(new Event("input", { bubbles: true }));
      }
      scheduleRightSync378();
      return;
    }

    itemsEl.innerHTML = sketchRugList376.map(function(it, idx){
      var lineEur = it.unitPrice * it.qty;
      var dimStr = it.single
        ? ("\u00D8 " + it.len.toFixed(2).replace(".", ",") + " m (" + it.area.toFixed(2).replace(".", ",") + " m\u00B2)")
        : (it.len.toFixed(2).replace(".", ",") + " \u00D7 " + it.wid.toFixed(2).replace(".", ",") + " m (" + it.area.toFixed(2).replace(".", ",") + " m\u00B2)");
      return '<div class="cg-v376-sk-row" data-skidx="' + idx + '">' +
        '<div class="cg-v375-cl-info" data-skact="preview" data-skidx="' + idx + '" title="Im 3D-Modell anzeigen">' +
          '<div class="cg-v375-cl-name">' + (idx + 1) + '. ' + esc(it.typeLabel) + (it.tariffLabel ? (' \u00B7 ' + esc(it.tariffLabel)) : '') + '</div>' +
          '<div class="cg-v375-cl-meta">' + esc(dimStr) + (it.extras ? (' \u00B7 ' + esc(it.extras)) : '') + '</div>' +
        '</div>' +
        '<div class="cg-v375-cl-ctrl">' +
          '<button type="button" class="cg-v375-qbtn" data-skact="minus" data-skidx="' + idx + '">\u2212</button>' +
          '<span class="cg-v375-qval">' + it.qty + '\u00D7</span>' +
          '<button type="button" class="cg-v375-qbtn" data-skact="plus" data-skidx="' + idx + '">+</button>' +
          '<span class="cg-v375-cl-price">' + esc(fmtEur375(lineEur)) + '</span>' +
          '<button type="button" class="cg-v375-cl-del" data-skact="del" data-skidx="' + idx + '" aria-label="Entfernen">\u2715</button>' +
        '</div>' +
      '</div>';
    }).join("");

    syncSketchRightTotalBox377();
  }

  function mountSketchMultiList376(){
    var modal = document.getElementById("cgCarpetSketchModal");
    if (!modal || document.getElementById("cgV376SkListWrap")) return;
    var exGrid = document.getElementById("cgCsExtrasGrid");
    var exHost = exGrid ? exGrid.parentElement : null;
    var mathLbl = document.getElementById("cgCsMathLbl");
    var mathBox = mathLbl ? mathLbl.parentElement : null;
    if (!exHost && !mathBox) return;

    var wrap = document.createElement("div");
    wrap.id = "cgV376SkListWrap";
    wrap.className = "cg-v376-sk-wrap cg-v379-under-extras";
    wrap.innerHTML =
      '<div class="cg-v376-sk-addrow">' +
        '<button type="button" class="cg-v376-sk-addbtn" id="cgV376SkAddBtn"></button>' +
      '</div>' +
      '<div class="cg-v376-sk-list" id="cgV376SkList">' +
        '<div class="cg-v375-cl-hd"><span id="cgV376SkTit"></span><button type="button" class="cg-v375-cl-clr" id="cgV376SkClr"></button></div>' +
        '<div class="cg-v376-sk-items" id="cgV376SkItems"></div>' +
      '</div>';

    /* v381: Direktes Uebergeben von wrapEl -> garantiert sofortiges Einhaengen (Desktop links unter 3D | Mobil unter Extras) */
    function placeSketchListWrap380(wrapEl){
      var wEl = wrapEl || document.getElementById("cgV376SkListWrap");
      if (!wEl) return;
      var mod381 = document.getElementById("cgCarpetSketchModal"), st381 = document.getElementById("cgCsModalStage"); var isMob = (window.innerWidth <= 820) || !!(mod381 && mod381.classList && mod381.classList.contains("is-open") && st381 && st381.offsetParent === null);
      if (isMob) {
        var eg = document.getElementById("cgCsExtrasGrid"), eh = eg ? eg.parentElement : null;
        var ml = document.getElementById("cgCsMathLbl"), mb = ml ? ml.parentElement : null;
        wEl.classList.remove("cg-v380-desktop-left");
        wEl.classList.add("cg-v379-under-extras");
        if (eh && eh.parentElement) {
          if (wEl.parentElement !== eh.parentElement || wEl.previousElementSibling !== eh) {
            eh.parentElement.insertBefore(wEl, eh.nextElementSibling);
          }
        } else if (mb && mb.parentElement) {
          if (wEl.parentElement !== mb.parentElement || wEl.nextElementSibling !== mb) {
            mb.parentElement.insertBefore(wEl, mb);
          }
        }
      } else {
        var tip = document.getElementById("cgCsTip");
        var stBox = tip ? tip.parentElement : document.getElementById("cgCsModalStage");
        wEl.classList.remove("cg-v379-under-extras");
        wEl.classList.add("cg-v380-desktop-left");
        if (tip && tip.parentElement === stBox) {
          if (wEl.parentElement !== stBox) stBox.appendChild(wEl);
        } else if (stBox && stBox.parentElement) {
          if (wEl.parentElement !== stBox.parentElement || wEl.previousElementSibling !== stBox) {
            stBox.parentElement.insertBefore(wEl, stBox.nextElementSibling);
          }
        }
      }
    }
    window.__cgPlaceSketchList380 = placeSketchListWrap380;
    placeSketchListWrap380(wrap);
    if (!window.__cgV380ResizeBound) {
      window.__cgV380ResizeBound = true;
      var rTmr380 = 0;
      window.addEventListener("resize", function(){
        clearTimeout(rTmr380);
        rTmr380 = setTimeout(function(){
          if (typeof window.__cgPlaceSketchList380 === "function") window.__cgPlaceSketchList380();
        }, 100);
      }, { passive: true });
    }

    wrap.querySelector("#cgV376SkAddBtn").addEventListener("click", function(){
      sketchRugList376.push(readSketchSnapshot376(1));
      renderSketchRugList376(false);
    });
    wrap.querySelector("#cgV376SkClr").addEventListener("click", function(){
      sketchRugList376 = [];
      renderSketchRugList376(true);
    });

    wrap.querySelector("#cgV376SkItems").addEventListener("click", function(ev){
      var el = ev.target && ev.target.closest ? ev.target.closest("[data-skact]") : null;
      if (!el) return;
      var act = el.getAttribute("data-skact");
      var idx = parseInt(el.getAttribute("data-skidx"), 10);
      if (isNaN(idx) || !sketchRugList376[idx]) return;
      var it = sketchRugList376[idx];
      if (act === "plus") it.qty = Math.min(25, it.qty + 1);
      else if (act === "minus") {
        if (it.qty > 1) it.qty--; else sketchRugList376.splice(idx, 1);
      } else if (act === "del") {
        sketchRugList376.splice(idx, 1);
      } else if (act === "preview") {
        var tp = modal.querySelector('#cgCsTypePills [data-csp="' + it.typeIdx + '"]');
        if (tp) tp.click();
        var sp = modal.querySelector('#cgCsShapeRow [data-cssh="' + it.shape + '"]');
        if (sp) sp.click();
        setValTrigger(document.getElementById("cgCsLenNum"), it.len);
        if (!it.single) setValTrigger(document.getElementById("cgCsWidNum"), it.wid);
        scheduleRightSync378();
        return;
      }
      renderSketchRugList376(sketchRugList376.length === 0);
    });

    var waBtn = document.getElementById("cgCsWaBtn");
    if (waBtn && !waBtn.dataset.cgV376Bound) {
      waBtn.dataset.cgV376Bound = "1";
      waBtn.addEventListener("click", function(ev){
        if (sketchRugList376.length === 0) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        var txt = buildSketchListWaText376();
        var href = (window.__cgV198CarpetBridge && window.__cgV198CarpetBridge.waHref)
          ? window.__cgV198CarpetBridge.waHref(txt)
          : ("https://api.whatsapp.com/send?phone=4917664179293&text=" + encodeURIComponent(txt));
        window.open(href, "_blank", "noopener,noreferrer");
      }, true);
    }

    /* v378: KEIN MutationObserver auf Preis/Button -> NUR noch saubere User-Events im Modal! */
    if (!modal.dataset.cgV378EvBound) {
      modal.dataset.cgV378EvBound = "1";
      modal.addEventListener("click", function(ev){
        if (ev.target && ev.target.closest && ev.target.closest("#cgV376SkListWrap")) return;
        scheduleRightSync378();
      }, false);
      modal.addEventListener("input", scheduleRightSync378, false);
      modal.addEventListener("change", scheduleRightSync378, false);
    }

    renderSketchRugList376(false);
    syncSketchRightTotalBox377();
  }

  /* Einmaliges Einhaken beim Oeffnen des 3D-Rechners fuer sofortigen Sync */
  (function hookOpenSketch378(){
    var tries = 0;
    var iv = setInterval(function(){
      tries++;
      if (typeof window.cgOpenCarpetSketchModal === "function" && !window.cgOpenCarpetSketchModal.__v378Wrapped) {
        var origOpen = window.cgOpenCarpetSketchModal;
        var wrapped = function(){
          var r = origOpen.apply(this, arguments);
          setTimeout(function(){
            mountAllVoiceBars();
            mountSketchMultiList376();
            if (typeof window.__cgPlaceSketchList380 === "function") window.__cgPlaceSketchList380();
            scheduleRightSync378();
          }, 30);
          return r;
        };
        wrapped.__v378Wrapped = true;
        window.cgOpenCarpetSketchModal = wrapped;
        clearInterval(iv);
      } else if (tries > 40) {
        clearInterval(iv);
      }
    }, 200);
  })();

  function applySketch(parsed, chipsEl, statEl){
    var modal = document.getElementById("cgCarpetSketchModal");
    if (!modal) return;
    mountSketchMultiList376();
    var t = VOICE_I18N[getLang()] || VOICE_I18N.de;

    var rugItems = parsed.items.filter(function(x){ return x.svc === "teppich" || x.len > 0 || x.shape; });
    if (!rugItems.length && parsed.items.length) rugItems = [parsed.items[0]];

    if (parsed.extras.length) {
      modal.querySelectorAll("#cgCsExtrasGrid .cg-cs-ex-item").forEach(function(lb){
        var cb = lb.querySelector("input[type='checkbox']"); if (!cb) return;
        var lt = (lb.textContent || "").toLowerCase();
        var hit = parsed.extras.some(function(ek){
          return (ek==="flecken" && /fleck|stain|leke/i.test(lt)) || (ek==="geruch" && /geruch|odor|koku|tier|haar/i.test(lt)) ||
                 (ek==="fransen" && /franse|kante|sa\u00E7ak/i.test(lt)) || (ek==="schutz" && /milb|mott|desinfek|schutz/i.test(lt));
        });
        if (hit && !cb.checked) { cb.checked = true; cb.dispatchEvent(new Event("change", { bubbles: true })); }
      });
    }

    var addedNow = [];
    rugItems.forEach(function(it){
      if (it.rugType) selectSketchRugType376(modal, it.rugType);
      var sh = it.shape || "rect";
      var sb = modal.querySelector('#cgCsShapeRow [data-cssh="' + sh + '"]');
      if (sb) sb.click();
      if (it.len > 0) setValTrigger(document.getElementById("cgCsLenNum"), it.len);
      if (it.wid > 0 && sh !== "round" && sh !== "semi" && sh !== "oct" && sh !== "hex") {
        setValTrigger(document.getElementById("cgCsWidNum"), it.wid);
      }
      var snap = readSketchSnapshot376(it.qty || 1);
      sketchRugList376.push(snap);
      addedNow.push(snap);
    });
    renderSketchRugList376(false);

    var statTxt = addedNow.length > 1
      ? t.multiAdded.replace("{n}", addedNow.length)
      : (addedNow[0] ? (addedNow[0].qty + "\u00D7 " + addedNow[0].typeLabel + " " + addedNow[0].len + "\u00D7" + addedNow[0].wid + " m") : t.applied);
    if (statEl) statEl.textContent = "\u2713 " + statTxt;
    if (chipsEl) {
      var ch = ['<span class="cg-v366-vchip is-ok">\u2713 ' + esc(statTxt) + '</span>'];
      addedNow.forEach(function(sn){
        ch.push('<span class="cg-v366-vchip">' + sn.qty + '\u00D7 ' + esc(sn.typeLabel) + ' ' + sn.len + '\u00D7' + sn.wid + ' m</span>');
      });
      chipsEl.innerHTML = ch.join("");
      chipsEl.classList.add("is-show");
    }
  }
  function applyCustomer(parsed, chipsEl, statEl){
    mountCustomerMultiList375();
    var t = VOICE_I18N[getLang()] || VOICE_I18N.de;
    var rugItems = parsed.items.filter(function(x){ return x.svc === "teppich" || x.len > 0; });
    if (!rugItems.length && parsed.items.length) rugItems = [parsed.items[0]];

    /* Extras ankreuzen */
    var exWrap = document.getElementById("calcExtrasChecks");
    if (exWrap && parsed.extras.length) {
      exWrap.querySelectorAll("label").forEach(function(lb){
        var cb = lb.querySelector("input[type='checkbox']"); if (!cb) return;
        var lt = (lb.textContent || "").toLowerCase();
        var hit = parsed.extras.some(function(ek){
          return (ek==="flecken" && /fleck|stain|leke/i.test(lt)) || (ek==="geruch" && /geruch|odor|koku|tier/i.test(lt)) ||
                 (ek==="fransen" && /franse|kante|flicken|sa\u00E7ak/i.test(lt)) || (ek==="express" && /express|eil|acil/i.test(lt)) ||
                 (ek==="schutz" && /impr\u00E4gn|schutz/i.test(lt));
        });
        if (hit && !cb.checked) { cb.checked = true; cb.dispatchEvent(new Event("change", { bubbles: true })); }
      });
    }

    /* JEDEN erkannten Teppich exakt ueber die Live-Preislogik der Seite berechnen & direkt in die Kunden-Teppichliste aufnehmen! */
    var addedNow = [];
    rugItems.forEach(function(it){
      if (it.rugType) selectCustomerRugType375(it.rugType);
      if (it.len > 0) setValTrigger(document.getElementById("calcLen"), it.len);
      if (it.wid > 0) setValTrigger(document.getElementById("calcWid"), it.wid);
      var snap = readCalcSnapshot375(it.qty || 1);
      custRugList375.push(snap);
      addedNow.push(snap);
    });
    renderCustomerRugList375();

    var statTxt = addedNow.length > 1
      ? t.multiAdded.replace("{n}", addedNow.length)
      : (addedNow[0] ? (addedNow[0].qty + "\u00D7 " + addedNow[0].typeLabel + " " + addedNow[0].len + "\u00D7" + addedNow[0].wid + " m") : t.applied);
    if (statEl) statEl.textContent = "\u2713 " + statTxt;
    if (chipsEl) {
      var ch = ['<span class="cg-v366-vchip is-ok">\u2713 ' + esc(statTxt) + '</span>'];
      addedNow.forEach(function(sn){
        ch.push('<span class="cg-v366-vchip">' + sn.qty + '\u00D7 ' + esc(sn.typeLabel) + ' ' + sn.len + '\u00D7' + sn.wid + ' m</span>');
      });
      if (parsed.district || parsed.zip) ch.push('<span class="cg-v366-vchip">\uD83D\uDCCD ' + esc([parsed.zip, parsed.district].filter(Boolean).join(" ")) + '</span>');
      chipsEl.innerHTML = ch.join("");
      chipsEl.classList.add("is-show");
    }
  }

  function fillWorkerItem(modal, it){
    if (!modal || !it) return;
    var svcBar = document.getElementById("cgWpSvcBar");
    if (svcBar && it.svc) {
      var tabs = svcBar.querySelectorAll(".cg-wp-svctab");
      for (var i = 0; i < tabs.length; i++) {
        var sid = (tabs[i].getAttribute("data-wpsvc") || "").toLowerCase(), stx = (tabs[i].textContent || "").toLowerCase();
        var ok = (sid.indexOf(it.svc) !== -1) || (it.svc === "teppich" && /teppich|hal\u0131|rug/i.test(stx)) ||
                 (it.svc === "polster" && /polster|koltuk/i.test(stx)) || (it.svc === "zebra" && /zebra|rollo/i.test(stx)) ||
                 (it.svc === "garten" && /garten|bah\u00E7e/i.test(stx)) || (it.svc === "gebaeude" && /geb\u00E4ude|bina/i.test(stx)) ||
                 (it.svc === "buero" && /b\u00FCro|ofis/i.test(stx)) || (it.svc === "winter" && /winter|k\u0131\u015F/i.test(stx)) ||
                 (it.svc === "entruempelung" && /entr\u00FCmpel|bo\u015Falt/i.test(stx));
        if (ok) { tabs[i].click(); break; }
      }
    }
    setTimeout(function(){
      if (it.svc === "teppich" || !it.svc) {
        if (it.rugType && RUG_KW[it.rugType]) {
          var hitRug = false;
          modal.querySelectorAll("select").forEach(function(sel){
            if (hitRug || sel.id === "cgWpSvcUnit") return;
            for (var oi = 0; oi < sel.options.length; oi++) {
              var ot = (sel.options[oi].textContent + " " + sel.options[oi].value).toLowerCase();
              if (RUG_KW[it.rugType].some(function(k){ return ot.indexOf(k) !== -1; })) {
                sel.selectedIndex = oi;
                sel.dispatchEvent(new Event("change", { bubbles: true }));
                sel.dispatchEvent(new Event("input", { bubbles: true }));
                hitRug = true; break;
              }
            }
          });
          if (!hitRug) {
            var allBs = modal.querySelectorAll("button");
            for (var bi = 0; bi < allBs.length; bi++) {
              var b = allBs[bi];
              if (b.closest(".cg-v366-vbar") || b.closest("#cgWpSvcBar") || b.closest(".cg-v336-fixed-footer")) continue;
              var bt = (b.textContent || "").toLowerCase();
              if (RUG_KW[it.rugType].some(function(k){ return bt.indexOf(k) !== -1; })) { b.click(); hitRug = true; break; }
            }
          }
        }
        if (it.shape) {
          var rx = ({ round: /rund|yuvarlak|round/i, oval: /oval/i, oct: /achteck|sekizgen|oct/i, semi: /halbkreis|yar\u0131m|semi/i, rect: /rechteck|dikd\u00F6rtgen|rect/i })[it.shape];
          if (rx) {
            var bs = modal.querySelectorAll("button");
            for (var s = 0; s < bs.length; s++) { if (!bs[s].closest(".cg-v366-vbar") && rx.test(bs[s].textContent || "")) { bs[s].click(); break; } }
          }
        }
        if (it.len > 0) setValTrigger(document.getElementById("cgWpLen"), it.len);
        if (it.wid > 0) setValTrigger(document.getElementById("cgWpWid"), it.wid);
        if (it.qty > 0) setValTrigger(document.getElementById("cgWpQty"), it.qty);
      } else {
        var pWrap = document.getElementById("cgWpSvcPresets"), matched = false;
        if (pWrap && it.title) {
          var kw = it.title.toLowerCase().split(/[\s\/-]+/)[0];
          pWrap.querySelectorAll("button").forEach(function(b){ if (!matched && (b.textContent || "").toLowerCase().indexOf(kw) !== -1) { b.click(); matched = true; } });
        }
        if (!matched && it.title) setValTrigger(document.getElementById("cgWpSvcTitle"), it.title);
        if (it.qty > 0) setValTrigger(document.getElementById("cgWpSvcQty"), it.qty);
      }
    }, 55);
  }

  function findWorkerAddBtn375(modal){
    if (!modal) return null;
    if (WORKER_ADD_SELS_375) {
      try {
        var direct = modal.querySelector(WORKER_ADD_SELS_375);
        if (direct && direct.offsetParent !== null) return direct;
      } catch (_) {}
    }
    var bs = modal.querySelectorAll("button");
    for (var k = 0; k < bs.length; k++) {
      var b = bs[k];
      if (b.id === "cgWpAddCustTab" || b.closest(".cg-v366-vbar") || b.closest(".cg-v336-fixed-footer") || b.closest("#cgWpCustTabs")) continue;
      if (/(\+\s*(?:teppich|pos|artikel|neu|ekle|add)|hinzuf\u00FCgen|weitere\s+pos|neue\s+pos|listeye\s+ekle|add\s+item)/i.test(b.textContent || "")) return b;
    }
    return null;
  }

  function applyWorker(parsed, chipsEl, statEl){
    var modal = document.getElementById("cgWorkerProModal");
    if (!modal) return;
    var t = VOICE_I18N[getLang()] || VOICE_I18N.de;
    if (parsed.customerName) setValTrigger(document.getElementById("cgWpCustName"), parsed.customerName);
    if (parsed.phone) setValTrigger(document.getElementById("cgWpCustPhone"), parsed.phone);
    if (parsed.zip) setValTrigger(document.getElementById("cgWpAddrZip"), parsed.zip);
    if (parsed.district) setValTrigger(document.getElementById("cgWpAddrCity"), "Berlin-" + parsed.district);

    if (parsed.items.length === 1) {
      fillWorkerItem(modal, parsed.items[0]);
    } else if (parsed.items.length > 1) {
      (function runSeq(idx){
        if (idx >= parsed.items.length) return;
        fillWorkerItem(modal, parsed.items[idx]);
        if (idx < parsed.items.length - 1) {
          setTimeout(function(){
            var ab = findWorkerAddBtn375(modal);
            if (ab) { try { ab.click(); } catch (_) {} }
            setTimeout(function(){ runSeq(idx + 1); }, 150);
          }, 190);
        }
      })(0);
    }

    var statTxt = parsed.items.length > 1
      ? t.multiAdded.replace("{n}", parsed.items.length)
      : (parsed.items[0] ? (parsed.items[0].qty + "\u00D7 " + (parsed.items[0].title || parsed.items[0].svc) + (parsed.items[0].len > 0 ? (" " + parsed.items[0].len + "\u00D7" + parsed.items[0].wid + " m") : "")) : t.applied);
    if (statEl) statEl.textContent = "\u2713 " + statTxt + (parsed.district ? (" \u00B7 " + parsed.district) : "");
    if (!chipsEl) return;
    chipsEl.innerHTML = "";
    var cOk = document.createElement("span"); cOk.className = "cg-v366-vchip is-ok"; cOk.textContent = "\u2713 " + statTxt; chipsEl.appendChild(cOk);
    parsed.items.forEach(function(it){
      var c = document.createElement("span"); c.className = "cg-v366-vchip";
      c.textContent = it.qty + "\u00D7 " + (it.title || it.svc) + (it.len > 0 ? (" " + it.len + "\u00D7" + it.wid + " m") : "");
      chipsEl.appendChild(c);
    });
    if (parsed.district || parsed.zip) {
      var cd = document.createElement("span"); cd.className = "cg-v366-vchip";
      cd.textContent = "\uD83D\uDCCD " + [parsed.zip, parsed.district].filter(Boolean).join(" ");
      chipsEl.appendChild(cd);
    }
    chipsEl.classList.add("is-show");
  }

  function createCompactVoiceBar(mode){
    var bar = document.createElement("div");
    bar.className = "cg-v366-vbar";
    bar.dataset.v366Mode = mode;
    var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    var rec = null, listening = false;

    bar.innerHTML =
      '<div class="cg-v366-vrow">' +
        '<button type="button" class="cg-v366-mic"><span class="cg-v366-mdot"></span>' +
          '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="22"/></svg>' +
          '<span class="cg-v366-mlbl"></span></button>' +
        '<span class="cg-v366-vstat"></span>' +
        '<button type="button" class="cg-v366-vtog" aria-label="Aufklappen">\u25BE</button>' +
      '</div>' +
      '<div class="cg-v366-vbody">' +
        '<div class="cg-v366-vtr"></div>' +
        '<div class="cg-v366-vchips"></div>' +
        '<div class="cg-v366-vex"></div>' +
        '<div class="cg-v366-vfb"><input type="text"><button type="button"></button></div>' +
      '</div>';

    var micBtn = bar.querySelector(".cg-v366-mic");
    var micLbl = bar.querySelector(".cg-v366-mlbl");
    var statEl = bar.querySelector(".cg-v366-vstat");
    var togBtn = bar.querySelector(".cg-v366-vtog");
    var trEl   = bar.querySelector(".cg-v366-vtr");
    var chEl   = bar.querySelector(".cg-v366-vchips");
    var exWrap = bar.querySelector(".cg-v366-vex");
    var fbIn   = bar.querySelector(".cg-v366-vfb input");
    var fbBtn  = bar.querySelector(".cg-v366-vfb button");

    function runTxt(txt){
      if (!String(txt || "").trim()) return;
      trEl.textContent = "\u201E" + txt.trim() + "\u201C";
      trEl.classList.add("is-show");
      var parsed = parseSpeech(txt);
      if (mode === "worker") applyWorker(parsed, chEl, statEl);
      else if (mode === "sketch") applySketch(parsed, chEl, statEl);
      else applyCustomer(parsed, chEl, statEl);
    }

    function syncLang(){
      var t = VOICE_I18N[getLang()] || VOICE_I18N.de;
      micLbl.textContent = listening ? t.btnStop : t.btnStart;
      if (!trEl.classList.contains("is-show")) {
        statEl.textContent = listening ? t.listening : (mode === "worker" ? t.hintWorker : (mode === "sketch" ? t.hintSketch : t.hintCust));
      }
      var exList = mode === "worker" ? t.exWorker : (mode === "sketch" ? t.exSketch : t.exCust);
      fbIn.placeholder = exList[0];
      fbBtn.textContent = t.applyBtn;
      exWrap.innerHTML = "";
      exList.forEach(function(ex){
        var b = document.createElement("button"); b.type = "button"; b.className = "cg-v366-exb";
        b.textContent = "\uD83D\uDCAC " + ex;
        b.addEventListener("click", function(){ runTxt(ex); });
        exWrap.appendChild(b);
      });
      if (mode === "customer") renderCustomerRugList375(); if (mode === "sketch") renderSketchRugList376();
    }
    bar.__v366Sync = syncLang;
    syncLang();

    togBtn.addEventListener("click", function(){ bar.classList.toggle("is-open"); });
    statEl.addEventListener("click", function(){ bar.classList.toggle("is-open"); });
    fbBtn.addEventListener("click", function(){ runTxt(fbIn.value); });
    fbIn.addEventListener("keydown", function(e){ if (e.key === "Enter") { e.preventDefault(); runTxt(fbIn.value); } });

    /* v375: DIREKTSTART OHNE EIGENES ZWEITES POPUP (nie mehr doppelt zulassen!) */
    micBtn.addEventListener("click", function(){
      var t = VOICE_I18N[getLang()] || VOICE_I18N.de;
      bar.classList.add("is-open");
      if (!SpeechRec) { statEl.textContent = t.noMic; fbIn.focus(); return; }
      if (listening && rec) { try { rec.stop(); } catch (_) {} return; }
      try {
        rec = new SpeechRec();
        rec.lang = t.bcp; rec.interimResults = true; rec.continuous = false;
        listening = true; micBtn.classList.add("is-rec");
        statEl.textContent = t.listening; micLbl.textContent = t.btnStop;
        var fin = "";
        rec.onresult = function(ev){
          var im = "";
          for (var i = ev.resultIndex; i < ev.results.length; i++) {
            if (ev.results[i].isFinal) fin += ev.results[i][0].transcript + " ";
            else im += ev.results[i][0].transcript;
          }
          var s = (fin + im).trim();
          if (s) { trEl.textContent = "\uD83C\uDF99\uFE0F \u201E" + s + "\u201C"; trEl.classList.add("is-show"); }
        };
        rec.onerror = function(){ listening = false; micBtn.classList.remove("is-rec"); statEl.textContent = t.noMic; micLbl.textContent = t.btnStart; };
        rec.onend = function(){
          listening = false; micBtn.classList.remove("is-rec"); micLbl.textContent = t.btnStart;
          if (fin.trim()) {
            runTxt(fin.trim());
            if (mode === "worker") { setTimeout(function(){ bar.classList.remove("is-open"); }, 1500); }
          }
        };
        rec.start();
      } catch (_) {
        listening = false; micBtn.classList.remove("is-rec"); statEl.textContent = t.noMic; micLbl.textContent = t.btnStart;
      }
    });
    return bar;
  }

  function mountAllVoiceBars(){
    if (!window.CG_V365_FLAGS || !window.CG_V365_FLAGS.voiceCalc) return;
    /* 1) Kunden-Rechner + neue Kunden-Multi-Teppich-Liste */
    var cBox = document.getElementById("cgCarpetCalc");
    if (cBox) {
      if (!cBox.querySelector(".cg-v366-vbar")) {
        var h3 = cBox.querySelector("h3");
        var vbC = createCompactVoiceBar("customer");
        if (h3 && h3.parentElement === cBox) cBox.insertBefore(vbC, h3.nextSibling);
        else cBox.insertBefore(vbC, cBox.firstChild);
      }
      mountCustomerMultiList375();
    }
    /* 2) Mitarbeiter-Rechner */
    var wMod = document.getElementById("cgWorkerProModal");
    var svcBar = wMod ? wMod.querySelector("#cgWpSvcBar") : null;
    if (wMod && svcBar && !wMod.querySelector(".cg-v366-vbar")) {
      svcBar.parentElement.insertBefore(createCompactVoiceBar("worker"), svcBar);
    }
    /* 3) Kunden-Masseinskizze */
    var sMod = document.getElementById("cgCarpetSketchModal");
    var shRow = sMod ? sMod.querySelector("#cgCsShapeRow") : null;
    if (sMod && shRow) {
      if (!sMod.querySelector(".cg-v366-vbar")) shRow.parentElement.insertBefore(createCompactVoiceBar("sketch"), shRow);
      mountSketchMultiList376();
    }
  }
  /* ============================================================================
     MODUL 2 (v368): CLEANY-WISCH-TEST ALS 2. TAB IN #ergebnisse
     - Exakt 4 einzeilige Tabs in 1 Reihe (Desktop & Mobil)
     - Kugelsichere Inline-Trennung: NIEMALS Vorher/Nachher & Cleany-Test gleichzeitig sichtbar!
     - Realistische organische Flecken mit multiply-Blending STRIKT auf dem Teppich (0% auf Boden!)
     - Ganze 3D-Cleany-Figur mit Lappen in der Hand als Wisch-Cursor (kein Kreis!)
     ============================================================================ */
  var WIPE_I18N = {
    de: {
      tabWipe: "\u2728 Cleany-Test",
      hint: (window.innerWidth <= 760 ? "\uD83D\uDC46 Finger auf den Teppich & wischen!" : "\uD83D\uDDB1\uFE0F Linke Maustaste dr\u00FCcken & Teppich wischen!"),
      badgeDirty: "Vorher \u00B7 Flecken auf dem Teppich",
      badgeClean: "\u2728 100 % strahlend sauber!",
      progLbl: "Fortschritt",
      btnDemo: "\u2728 Auto-Wischen",
      btnReset: "\u21BA Neuer Fleck",
      btnCta: "Meinen Teppich anfragen",
      say0: "Wischen Sie mit Cleany \u00FCber die Flecken \u2013 erleben Sie unsere Bio-Tiefenreinigung live!",
      sayMid: "Klasse! Schon {p} % sauber \u2013 die Farben kommen wieder strahlend hervor!",
      sayDone: "Perfekt! Wie neu \u2013 schicken Sie uns gern ein Foto per WhatsApp!",
      waTpl: "Hallo Clean&Go Berlin! Ich habe den Cleany Fleck-weg-Test ({s}) probiert und m\u00F6chte meinen Teppich anfragen.",
      sc: [
        { tab: "\u2615 Kaffee", name: "Kaffeeflecken", before: "./assets/ba/perser_vorher.webp", after: "./assets/ba/perser_nachher.webp", tint: "coffee", poly: [[0.20,0.28],[0.76,0.22],[0.82,0.74],[0.24,0.82]] },
        { tab: "\uD83C\uDF77 Rotwein", name: "Rotweinflecken", before: "./assets/ba/berber_vorher.webp", after: "./assets/ba/berber_nachher.webp", tint: "wine", poly: [[0.22,0.26],[0.76,0.24],[0.78,0.74],[0.24,0.78]] },
        { tab: "\uD83C\uDF2B\uFE0F Grauschleier", name: "Grauschleier", before: "./assets/ba/maschinell_vorher.webp", after: "./assets/ba/maschinell_nachher.webp", tint: "haze", poly: [[0.26,0.34],[0.58,0.18],[0.84,0.50],[0.54,0.86],[0.18,0.68]] },
        { tab: "\uD83D\uDC3E Tierflecken", name: "Tierflecken", before: "./assets/ba/hochflor_vorher.webp", after: "./assets/ba/hochflor_nachher.webp", tint: "pet", poly: [[0.20,0.26],[0.78,0.24],[0.80,0.76],[0.22,0.78]] },
        { tab: "\uD83C\uDF6B Schoko/Fett", name: "Schoko & Fett", before: "./assets/ba/designer_vorher.webp", after: "./assets/ba/designer_nachher.webp", tint: "choco", poly: [[0.22,0.26],[0.76,0.24],[0.78,0.76],[0.24,0.78]] },
        { tab: "\uD83C\uDFA8 Tinte", name: "Tintenflecken", before: "./assets/ba/wolle_vorher.webp", after: "./assets/ba/wolle_nachher.webp", tint: "ink", poly: [[0.18,0.34],[0.56,0.14],[0.78,0.34],[0.48,0.82],[0.24,0.72]] }
      ]
    },
    tr: {
      tabWipe: "\u2728 Cleany Testi",
      hint: "\uD83E\uDD81 Cleany ile hal\u0131y\u0131 silin!",
      badgeDirty: "\u00D6nce \u00B7 Hal\u0131da lekeler var",
      badgeClean: "\u2728 %100 p\u0131r\u0131l p\u0131r\u0131l!",
      progLbl: "\u0130lerleme",
      btnDemo: "\u2728 Otomatik Sil",
      btnReset: "\u21BA Yeni Leke",
      btnCta: "Hal\u0131m \u0130\u00E7in Sor",
      say0: "Cleany ile lekelerin \u00FCzerinden ge\u00E7in \u2013 organik derin temizli\u011Fi canl\u0131 g\u00F6r\u00FCn!",
      sayMid: "Harika! %{p} temizlendi \u2013 renkler canlan\u0131yor!",
      sayDone: "M\u00FCkemmel! \u0130lk g\u00FCnk\u00FC gibi \u2013 WhatsApp\u2019tan foto\u011Fraf g\u00F6nderebilirsiniz!",
      waTpl: "Merhaba Clean&Go Berlin! Cleany leke silme testini ({s}) denedim, hal\u0131m i\u00E7in bilgi almak istiyorum.",
      sc: [
        { tab: "\u2615 Kahve", name: "Kahve Lekeleri", before: "./assets/ba/perser_vorher.webp", after: "./assets/ba/perser_nachher.webp", tint: "coffee", poly: [[0.20,0.28],[0.76,0.22],[0.82,0.74],[0.24,0.82]] },
        { tab: "\uD83C\uDF77 \u015Earap", name: "\u015Earap Lekeleri", before: "./assets/ba/berber_vorher.webp", after: "./assets/ba/berber_nachher.webp", tint: "wine", poly: [[0.22,0.26],[0.76,0.24],[0.78,0.74],[0.24,0.78]] },
        { tab: "\uD83C\uDF2B\uFE0F Gri Kir", name: "Gri Kir", before: "./assets/ba/maschinell_vorher.webp", after: "./assets/ba/maschinell_nachher.webp", tint: "haze", poly: [[0.26,0.34],[0.58,0.18],[0.84,0.50],[0.54,0.86],[0.18,0.68]] },
        { tab: "\uD83D\uDC3E Evcil Hayvan", name: "Evcil Hayvan Lekesi", before: "./assets/ba/hochflor_vorher.webp", after: "./assets/ba/hochflor_nachher.webp", tint: "pet", poly: [[0.20,0.26],[0.78,0.24],[0.80,0.76],[0.22,0.78]] },
        { tab: "\uD83C\uDF6B \u00C7ikolata/Ya\u011F", name: "\u00C7ikolata & Ya\u011F", before: "./assets/ba/designer_vorher.webp", after: "./assets/ba/designer_nachher.webp", tint: "choco", poly: [[0.22,0.26],[0.76,0.24],[0.78,0.76],[0.24,0.78]] },
        { tab: "\uD83C\uDFA8 M\u00FCrekkep", name: "M\u00FCrekkep Lekesi", before: "./assets/ba/wolle_vorher.webp", after: "./assets/ba/wolle_nachher.webp", tint: "ink", poly: [[0.18,0.34],[0.56,0.14],[0.78,0.34],[0.48,0.82],[0.24,0.72]] }
      ]
    },
    en: {
      tabWipe: "\u2728 Cleany Test",
      hint: "\uD83E\uDD81 Swipe Cleany across the rug!",
      badgeDirty: "Before \u00B7 Stains on rug",
      badgeClean: "\u2728 100% sparkling clean!",
      progLbl: "Progress",
      btnDemo: "\u2728 Auto-Wipe",
      btnReset: "\u21BA New Stain",
      btnCta: "Request Rug Cleaning",
      say0: "Swipe Cleany across the stains \u2013 see our bio deep-clean live!",
      sayMid: "Awesome! Already {p}% clean \u2013 the original colors are back!",
      sayDone: "Spotless! Send us a quick photo on WhatsApp anytime!",
      waTpl: "Hello Clean&Go Berlin! I tried the Cleany stain-wipe test ({s}) and would like to inquire about my rug.",
      sc: [
        { tab: "\u2615 Coffee", name: "Coffee Stains", before: "./assets/ba/perser_vorher.webp", after: "./assets/ba/perser_nachher.webp", tint: "coffee", poly: [[0.20,0.28],[0.76,0.22],[0.82,0.74],[0.24,0.82]] },
        { tab: "\uD83C\uDF77 Red Wine", name: "Red Wine Stains", before: "./assets/ba/berber_vorher.webp", after: "./assets/ba/berber_nachher.webp", tint: "wine", poly: [[0.22,0.26],[0.76,0.24],[0.78,0.74],[0.24,0.78]] },
        { tab: "\uD83C\uDF2B\uFE0F Traffic Haze", name: "Traffic Haze", before: "./assets/ba/maschinell_vorher.webp", after: "./assets/ba/maschinell_nachher.webp", tint: "haze", poly: [[0.26,0.34],[0.58,0.18],[0.84,0.50],[0.54,0.86],[0.18,0.68]] },
        { tab: "\uD83D\uDC3E Pet Stains", name: "Pet Stains", before: "./assets/ba/hochflor_vorher.webp", after: "./assets/ba/hochflor_nachher.webp", tint: "pet", poly: [[0.20,0.26],[0.78,0.24],[0.80,0.76],[0.22,0.78]] },
        { tab: "\uD83C\uDF6B Choco/Grease", name: "Choco & Grease", before: "./assets/ba/designer_vorher.webp", after: "./assets/ba/designer_nachher.webp", tint: "choco", poly: [[0.22,0.26],[0.76,0.24],[0.78,0.76],[0.24,0.78]] },
        { tab: "\uD83C\uDFA8 Ink", name: "Ink Stains", before: "./assets/ba/wolle_vorher.webp", after: "./assets/ba/wolle_nachher.webp", tint: "ink", poly: [[0.18,0.34],[0.56,0.14],[0.78,0.34],[0.48,0.82],[0.24,0.72]] }
      ]
    }
  };

  function enforce4TabLayout(filterBar, wipeBtn){
    if (!filterBar) return;
    filterBar.classList.add("cg-v367-tabs4");
    /* Inline !important gewinnt gegen jedes aeltere 3-Spalten-CSS! */
    filterBar.style.setProperty("display", "grid", "important");
    filterBar.style.setProperty("grid-template-columns", "repeat(4, minmax(0, 1fr))", "important");
    filterBar.style.setProperty("width", "100%", "important");
    filterBar.style.setProperty("gap", (window.innerWidth <= 680 ? "4px" : "6px"), "important");
    var btns = Array.prototype.slice.call(filterBar.querySelectorAll("button"));
    btns.forEach(function(b){
      b.style.setProperty("min-width", "0", "important");
      b.style.setProperty("width", "100%", "important");
      b.style.setProperty("white-space", "nowrap", "important");
      b.style.setProperty("overflow", "hidden", "important");
      b.style.setProperty("text-overflow", "ellipsis", "important");
      b.style.setProperty("padding", (window.innerWidth <= 680 ? "6px 2px" : "8px 6px"), "important");
      b.style.setProperty("font-size", (window.innerWidth <= 680 ? "9.2px" : "0.76rem"), "important");
    });
    /* Cleany-Test immer exakt an Position #2 direkt hinter dem echten Vorher/Nachher-Tab halten */
    var realBa = btns.find(function(b){
      if (b === wipeBtn || b.id === "cgTabCompanyPhotos" || b.getAttribute("data-mfilter") === "video") return false;
      var m = (b.getAttribute("data-v74mode") || b.getAttribute("data-mfilter") || "").toLowerCase();
      return (m === "ba" || m === "before-after" || m === "image" || /vorher|\u00F6nce|before/i.test(b.textContent || ""));
    }) || btns[0];
    if (realBa && wipeBtn && realBa.nextSibling !== wipeBtn) {
      filterBar.insertBefore(wipeBtn, realBa.nextSibling);
    }
  }

  function mountWipeAsSecondTab(){
    if (!window.CG_V365_FLAGS || !window.CG_V365_FLAGS.stainWipe) return;
    var erg = document.getElementById("ergebnisse");
    var filterBar = document.getElementById("cgMediaFilter");
    var baPanel = erg ? erg.querySelector('[data-frame-id="frame-ba"]') : null;
    if (!erg || !filterBar || !baPanel) return;
    if (document.getElementById("cgV366WipePane")) return;

    var wipeBtn = document.getElementById("cgTabCleanyWipe");
    if (!wipeBtn) {
      wipeBtn = document.createElement("button");
      wipeBtn.type = "button";
      wipeBtn.id = "cgTabCleanyWipe";
      wipeBtn.className = "cat-tab";
      wipeBtn.setAttribute("data-v367-wipe", "1");
      filterBar.appendChild(wipeBtn);
    }
    enforce4TabLayout(filterBar, wipeBtn);

    var figSrc = getCleanyAvatarSrc();
    var pane = document.createElement("div");
    pane.id = "cgV366WipePane";
    pane.style.setProperty("display", "none", "important");
    pane.innerHTML =
      '<div class="cg-v366-wtabs" id="cgV366WTabs"></div>' +
      '<div class="cg-v366-wstage" id="cgV366WStage">' +
        '<img class="cg-v366-wafter" id="cgV366WAfter" alt="Clean carpet">' +
        '<canvas class="cg-v366-wcv" id="cgV366WCv"></canvas>' +
        '<canvas class="cg-v366-wfx" id="cgV366WFx"></canvas>' +
        '<div class="cg-v366-wbadge" id="cgV366WBadge"></div>' +
        '<div class="cg-v366-whint" id="cgV366WHint"></div>' +
        '<div class="cg-v368-clfig" id="cgV368ClFig">' +
          '<img class="cg-v368-clfig-img" src="' + figSrc + '" alt="Cleany">' +
          '<svg class="cg-v368-clfig-rag" viewBox="0 0 42 30" aria-hidden="true">' +
            '<path d="M4,17 Q12,5 26,8 Q37,11 35,21 Q31,28 15,27 Q3,25 4,17 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.8"/>' +
            '<path d="M10,15 Q19,12 28,16 M10,21 Q18,20 26,23" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="1.3" stroke-linecap="round"/>' +
            '<circle cx="9" cy="9" r="3" fill="rgba(224,242,254,0.92)"/><circle cx="36" cy="9" r="2.2" fill="#fde68a"/>' +
          '</svg>' +
        '</div>' +
      '</div>' +
      '<div class="cg-v366-wfoot">' +
        '<div class="cg-v366-wsay-row">' +
          '<div class="cg-v366-wsay-ava"><img src="' + figSrc + '" alt="Cleany"></div>' +
          '<div class="cg-v366-wsay-txt" id="cgV366WSay"></div>' +
        '</div>' +
        '<div class="cg-v366-wprog-row">' +
          '<span id="cgV366WProgLbl"></span>' +
          '<div class="cg-v366-wprog-bar"><div class="cg-v366-wprog-fill" id="cgV366WProgFill"></div></div>' +
          '<span id="cgV366WProgPct">0 %</span>' +
        '</div>' +
        '<div class="cg-v366-wbtns">' +
          '<button type="button" class="cg-v366-wbtn is-demo" id="cgV366WDemo"></button>' +
          '<button type="button" class="cg-v366-wbtn" id="cgV366WReset"></button>' +
          '<button type="button" class="cg-v366-wbtn is-cta" id="cgV366WCta"></button>' +
        '</div>' +
      '</div>';

    baPanel.appendChild(pane);

    var stageEl = pane.querySelector("#cgV366WStage");
    var afterEl = pane.querySelector("#cgV366WAfter");
    var cv      = pane.querySelector("#cgV366WCv");
    var fx      = pane.querySelector("#cgV366WFx");
    var ctx     = cv.getContext("2d");
    var fctx    = fx.getContext("2d");
    var clFig   = pane.querySelector("#cgV368ClFig");
    var tabsEl  = pane.querySelector("#cgV366WTabs");
    var hintEl  = pane.querySelector("#cgV366WHint");
    var badgeEl = pane.querySelector("#cgV366WBadge");
    var sayEl   = pane.querySelector("#cgV366WSay");
    var pctEl   = pane.querySelector("#cgV366WProgPct");
    var fillEl  = pane.querySelector("#cgV366WProgFill");

    var curIdx = 0, stainSeed = 1, pct = 0, isDone = false, drawing = false, lastPt = null, demoRaf = 0, smTilt = 0;
    var COLS = 32, ROWS = 22, cellClean = new Uint8Array(COLS * ROWS), carpetMask = new Uint8Array(COLS * ROWS), totalCarpetCells = 1, cleanSum = 0, lastWipeX = -999, lastWipeY = -999;
    var particles = [], fxRaf = 0;

    function getSc(){
      var t = WIPE_I18N[getLang()] || WIPE_I18N.de;
      return { tr: t, item: t.sc[curIdx] || t.sc[0] };
    }

    function updateTexts(){
      var s = getSc(), t = s.tr;
      wipeBtn.textContent = t.tabWipe;
      hintEl.textContent = t.hint;
      pane.querySelector("#cgV366WProgLbl").textContent = t.progLbl;
      pane.querySelector("#cgV366WDemo").textContent = t.btnDemo;
      pane.querySelector("#cgV366WReset").textContent = t.btnReset;
      pane.querySelector("#cgV366WCta").textContent = t.btnCta;
      badgeEl.textContent = isDone ? t.badgeClean : t.badgeDirty;
      badgeEl.classList.toggle("is-clean", isDone);
      sayEl.textContent = isDone ? t.sayDone : (pct > 4 ? t.sayMid.replace("{p}", pct) : t.say0);
      tabsEl.innerHTML = "";
      t.sc.forEach(function(scItem, idx){
        var b = document.createElement("button");
        b.type = "button";
        b.className = "cg-v366-wtab" + (idx === curIdx ? " is-on" : "");
        b.textContent = (window.innerWidth <= 640) ? scItem.tab.replace("Grauschleier","Grau").replace("Tierflecken","Tier").replace("Schoko/Fett","Schoko").replace("Evcil Hayvan","Evcil").replace("\u00C7ikolata/Ya\u011F","\u00C7iko").replace("Traffic Haze","Haze").replace("Pet Stains","Pet").replace("Choco/Grease","Choco") : scItem.tab;
        b.addEventListener("click", function(){ curIdx = idx; resetScenario(); });
        tabsEl.appendChild(b);
      });
    }

        /* v372 NAHTLOSE FOTOREALISTISCHE FLECK-ENGINE (0% Rahmen, 0% Viereck, 100% echte Fleck-Pixel-Messung!) */
    var activeSpots372 = [];
    var initStainAlphaSum = 1;
    var lastMeasureTs = 0;

    function drawOrganicStain(cx, cy, rad, colCore, colMid, colRing, seed){
      var lobes = 11, pts = [];
      for (var i = 0; i < lobes; i++) {
        var ang = (i / lobes) * Math.PI * 2;
        var wob = 0.70 + 0.30 * Math.sin(ang * 3 + seed) + 0.16 * Math.cos(ang * 5 - seed * 1.9);
        pts.push({ x: cx + Math.cos(ang) * rad * wob, y: cy + Math.sin(ang) * rad * 0.74 * wob });
      }
      ctx.save();
      ctx.beginPath();
      for (var j = 0; j < lobes; j++) {
        var p0 = pts[j], p1 = pts[(j + 1) % lobes];
        var mx = (p0.x + p1.x) * 0.5, my = (p0.y + p1.y) * 0.5;
        if (j === 0) ctx.moveTo(mx, my); else ctx.quadraticCurveTo(p0.x, p0.y, mx, my);
      }
      var pF = pts[0], pL = pts[lobes - 1];
      ctx.quadraticCurveTo(pL.x, pL.y, (pL.x + pF.x) * 0.5, (pL.y + pF.y) * 0.5);
      ctx.closePath();

      /* Realistischer Fluessigkeits-Verlauf: weicher Kern + dunkler Kapillar-Trockenrand + sanftes Auslaufen */
      var g = ctx.createRadialGradient(cx, cy, rad * 0.06, cx, cy, rad * 1.05);
      g.addColorStop(0, colCore);
      g.addColorStop(0.55, colMid);
      g.addColorStop(0.80, colRing);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fill();

      /* Feine Webfaser-Mikrostruktur im Fleck */
      ctx.clip();
      ctx.fillStyle = colCore;
      for (var fi = 0; fi < 34; fi++) {
        var fa = seed * 3.7 + fi * 2.399;
        var fr = rad * (0.12 + 0.80 * ((fi * 0.618) % 1));
        ctx.globalAlpha = 0.24;
        ctx.fillRect(cx + Math.cos(fa) * fr, cy + Math.sin(fa) * fr * 0.74, 2.4, 1.5);
      }
      ctx.restore();

      /* Organische Mikro-Spritzer um den Fleck */
      for (var k = 0; k < 5; k++) {
        var a2 = seed * 2.3 + k * 1.28;
        var dist = rad * (0.94 + 0.34 * Math.abs(Math.sin(seed + k * 2.7)));
        var sr = Math.max(1.8, rad * (0.06 + 0.05 * Math.abs(Math.cos(seed + k))));
        var sx = cx + Math.cos(a2) * dist, sy = cy + Math.sin(a2) * dist * 0.74;
        var sg = ctx.createRadialGradient(sx, sy, 0.5, sx, sy, sr * 1.4);
        sg.addColorStop(0, colRing);
        sg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(sx, sy, sr * 1.4, 0, Math.PI * 2); ctx.fill();
      }
    }

    function measureStainAlphaSum(){
      try {
        var w = cv.width, h = cv.height;
        if (!w || !h) return 0;
        var data = ctx.getImageData(0, 0, w, h).data;
        var sum = 0, step = 4;
        for (var y = 0; y < h; y += step) {
          var rowOff = y * w * 4;
          for (var x = 0; x < w; x += step) {
            var a = data[rowOff + x * 4 + 3];
            if (a > 12) sum += a;
          }
        }
        return sum;
      } catch (_) { return 0; }
    }

    function paintDirtyLayer(){
      var r = stageEl.getBoundingClientRect();
      var w = Math.max(280, Math.round(r.width || 480));
      var h = Math.max(180, Math.round(r.height || 300));
      cv.width = w; cv.height = h;
      fx.width = w; fx.height = h;
      var scItem = getSc().item;
      /* Darunter liegt IMMER der saubere Teppich; das Canvas traegt NUR die nahtlosen Flecken (0% Rahmen!) */
      afterEl.src = scItem.after;

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      activeSpots372 = [];

      var poly = scItem.poly || [[0.24,0.26],[0.76,0.26],[0.76,0.74],[0.24,0.74]];
      var cxMid = 0, cyMid = 0;
      poly.forEach(function(pt){ cxMid += pt[0]; cyMid += pt[1]; });
      cxMid /= poly.length; cyMid /= poly.length;

      var rnd372 = function(n){ var x = Math.sin(stainSeed * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
      var baseR = Math.min(w, h) * 0.115;

      if (scItem.tint === "haze") {
        /* Weiche, federnd auslaufende Grauschleier-Laufspuren NUR mitten auf dem Teppich (0% Kante!) */
        var hCnt = 5;
        for (var hi = 0; hi < hCnt; hi++) {
          var hx = (cxMid + (rnd372(hi * 3 + 1) - 0.5) * 0.30) * w;
          var hy = (cyMid + (rnd372(hi * 3 + 2) - 0.5) * 0.24) * h;
          var hr = Math.min(w, h) * (0.16 + rnd372(hi * 3 + 3) * 0.10);
          activeSpots372.push({ x: hx, y: hy, r: hr });
          var gh = ctx.createRadialGradient(hx, hy, hr * 0.10, hx, hy, hr);
          gh.addColorStop(0, "rgba(72, 66, 60, 0.56)");
          gh.addColorStop(0.55, "rgba(92, 86, 78, 0.36)");
          gh.addColorStop(1, "rgba(92, 86, 78, 0)");
          ctx.fillStyle = gh;
          ctx.beginPath(); ctx.ellipse(hx, hy, hr * 1.18, hr * 0.85, (rnd372(hi + 9) - 0.5), 0, Math.PI * 2); ctx.fill();
        }
      } else {
        var pal = {
          coffee: ["rgba(86, 44, 16, 0.88)",  "rgba(116, 66, 26, 0.72)", "rgba(74, 34, 10, 0.80)"],
          wine:   ["rgba(108, 12, 38, 0.88)", "rgba(142, 22, 52, 0.72)", "rgba(88, 8, 28, 0.82)"],
          pet:    ["rgba(146, 110, 28, 0.82)","rgba(176, 138, 46, 0.66)","rgba(122, 88, 18, 0.76)"],
          choco:  ["rgba(58, 28, 12, 0.90)",  "rgba(88, 48, 22, 0.76)",  "rgba(48, 22, 8, 0.84)"],
          ink:    ["rgba(26, 48, 136, 0.88)", "rgba(44, 76, 178, 0.72)", "rgba(18, 34, 104, 0.82)"]
        }[scItem.tint] || ["rgba(86, 44, 16, 0.88)", "rgba(116, 66, 26, 0.72)", "rgba(74, 34, 10, 0.80)"];

        var spotCnt = 4 + (stainSeed % 3);
        for (var si = 0; si < spotCnt; si++) {
          var sx = (cxMid + (rnd372(si * 4 + 1) - 0.5) * 0.34) * w;
          var sy = (cyMid + (rnd372(si * 4 + 2) - 0.5) * 0.28) * h;
          var sr = baseR * (0.64 + rnd372(si * 4 + 3) * 0.56);
          activeSpots372.push({ x: sx, y: sy, r: sr });
          drawOrganicStain(sx, sy, sr, pal[0], pal[1], pal[2], stainSeed * 1.9 + si * 2.3);
        }
      }

      initStainAlphaSum = Math.max(1, measureStainAlphaSum());
    }

    function moveCleanyFig(px, py, dx){
      var r = stageEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var cssX = (px / cv.width) * r.width;
      var cssY = (py / cv.height) * r.height;
      var tgtTilt = Math.max(-14, Math.min(14, (dx || 0) * 0.65));
      smTilt = smTilt * 0.80 + tgtTilt * 0.20;
      clFig.classList.add("is-show");
      clFig.style.transform = "translate3d(" + (cssX - 18).toFixed(1) + "px," + (cssY - 66).toFixed(1) + "px,0) rotate(" + smTilt.toFixed(1) + "deg)";
    }

    function spawnFoam(x, y){
      for (var i = 0; i < 4; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 24, y: y + (Math.random() - 0.5) * 24,
          vx: (Math.random() - 0.5) * 1.0, vy: -0.45 - Math.random() * 1.0,
          r: 1.8 + Math.random() * 3.6, life: 1, spark: false
        });
      }
      if (!fxRaf) fxRaf = requestAnimationFrame(stepFx);
    }
    function stepFx(){
      fctx.clearRect(0, 0, fx.width, fx.height);
      for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i]; p.x += p.vx; p.y += p.vy; p.life -= 0.05;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        fctx.save(); fctx.globalAlpha = Math.max(0, p.life);
        fctx.fillStyle = "rgba(240,249,255,0.88)"; fctx.strokeStyle = "rgba(255,255,255,0.95)"; fctx.lineWidth = 0.9;
        fctx.beginPath(); fctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); fctx.fill(); fctx.stroke();
        fctx.restore();
      }
      if (particles.length) fxRaf = requestAnimationFrame(stepFx); else fxRaf = 0;
    }

    function finishClean(){
      isDone = true; pct = 100;
      ctx.clearRect(0, 0, cv.width, cv.height);
      hintEl.classList.add("is-gone");
      pctEl.textContent = "100 %"; fillEl.style.width = "100%";
      for (var k = 0; k < 10; k++) spawnFoam(cv.width * (0.25 + Math.random() * 0.5), cv.height * (0.25 + Math.random() * 0.5));
      updateTexts();
    }

    function wipeAt(x, y, isDemoPass){
      if (isDone) return;
      if (!isDemoPass && Math.hypot(x - lastWipeX, y - lastWipeY) < 6) return;
      lastWipeX = x; lastWipeY = y;

      /* Nur schrubben & schaeumen wenn nahe an einem echten Fleck (oder Demo) */
      var nearStain = !!isDemoPass;
      if (!nearStain) {
        for (var i = 0; i < activeSpots372.length; i++) {
          var sp = activeSpots372[i];
          if (Math.hypot(x - sp.x, y - sp.y) <= sp.r * 1.45 + 24) { nearStain = true; break; }
        }
      }
      if (!nearStain) return;

      hintEl.classList.add("is-gone");
      var br = Math.max(20, Math.round(cv.width * 0.062));
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      var liftAlpha = isDemoPass ? 0.58 : 0.40;
      var gr = ctx.createRadialGradient(x, y, br * 0.12, x, y, br);
      gr.addColorStop(0, "rgba(0,0,0," + liftAlpha + ")");
      gr.addColorStop(0.55, "rgba(0,0,0," + (liftAlpha * 0.62).toFixed(2) + ")");
      gr.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(x, y, br, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      spawnFoam(x, y);

      var now = performance.now();
      if (now - lastMeasureTs < 55 && !isDemoPass) return;
      lastMeasureTs = now;

      var curSum = measureStainAlphaSum();
      var nextPct = Math.max(pct, Math.min(100, Math.round((1 - (curSum / initStainAlphaSum)) * 100)));
      if (nextPct !== pct) {
        pct = nextPct; pctEl.textContent = pct + " %"; fillEl.style.width = pct + "%";
        if (pct >= 96) finishClean();
        else sayEl.textContent = getSc().tr.sayMid.replace("{p}", pct);
      }
    }
    function getPt(ev){
      var r = cv.getBoundingClientRect();
      var cx = (ev.touches && ev.touches[0]) ? ev.touches[0].clientX : ev.clientX;
      var cy = (ev.touches && ev.touches[0]) ? ev.touches[0].clientY : ev.clientY;
      return { x: (cx - r.left) * (cv.width / r.width), y: (cy - r.top) * (cv.height / r.height) };
    }

    function handlePointer(ev, forceWipe){
      var pt = getPt(ev);
      var dx = lastPt ? (pt.x - lastPt.x) : 0;
      moveCleanyFig(pt.x, pt.y, dx);
      var leftDown = (ev.pointerType !== "mouse") ? drawing : (drawing && ((ev.buttons & 1) === 1 || forceWipe)); if ((leftDown || forceWipe) && !isDone) {
        if (lastPt) {
          var dist = Math.hypot(pt.x - lastPt.x, pt.y - lastPt.y);
          var steps = Math.max(1, Math.ceil(dist / 13));
          for (var s = 1; s <= steps; s++) wipeAt(lastPt.x + (pt.x - lastPt.x) * (s / steps), lastPt.y + (pt.y - lastPt.y) * (s / steps));
        } else { wipeAt(pt.x, pt.y); }
      }
      lastPt = pt;
    }

    cv.addEventListener("pointerdown", function(ev){ if (ev.pointerType === "mouse" && ev.button !== 0) return;
      if (demoRaf) { cancelAnimationFrame(demoRaf); demoRaf = 0; }
      drawing = true; lastPt = null;
      try { cv.setPointerCapture(ev.pointerId); } catch (_) {}
      handlePointer(ev, true);
    });
    cv.addEventListener("pointermove", function(ev){
      if (drawing && ev.cancelable) ev.preventDefault();
      handlePointer(ev, false);
    });
    cv.addEventListener("pointerleave", function(){ if (!drawing) clFig.classList.remove("is-show"); lastPt = null; });
    window.addEventListener("pointerup", function(){ drawing = false; lastPt = null; lastWipeX = -999; lastWipeY = -999; });

    function resetScenario(){
      if (demoRaf) { cancelAnimationFrame(demoRaf); demoRaf = 0; }
      lastWipeX = -999; lastWipeY = -999; lastMeasureTs = 0; pct = 0; isDone = false;
      pctEl.textContent = "0 %"; fillEl.style.width = "0%";
      hintEl.classList.remove("is-gone");
      updateTexts();
      requestAnimationFrame(paintDirtyLayer);
    }

    pane.querySelector("#cgV366WDemo").addEventListener("click", function(){
      if (isDone) resetScenario();
      if (demoRaf) cancelAnimationFrame(demoRaf);
      var t0 = performance.now(), prevX = cv.width * 0.5;
      function stepDemo(now){
        var p = Math.min(1, (now - t0) / 2600);
        var spots = activeSpots372.length ? activeSpots372 : [{ x: cv.width * 0.5, y: cv.height * 0.5, r: 40 }];
        var totalPass = spots.length;
        var f = p * totalPass;
        var si = Math.min(totalPass - 1, Math.floor(f));
        var localP = f - si;
        var sp = spots[si];
        var ang = localP * Math.PI * 6;
        var rad = sp.r * 0.72 * Math.sin(localP * Math.PI);
        var x = sp.x + Math.cos(ang) * rad;
        var y = sp.y + Math.sin(ang) * rad * 0.75;
        moveCleanyFig(x, y, x - prevX); prevX = x;
        wipeAt(x, y, true);
        if (p < 1 && !isDone) demoRaf = requestAnimationFrame(stepDemo);
        else { demoRaf = 0; clFig.classList.remove("is-show"); if (!isDone) finishClean(); }
      }
      demoRaf = requestAnimationFrame(stepDemo);
    });

    pane.querySelector("#cgV366WReset").addEventListener("click", function(){ stainSeed++; resetScenario(); });
    pane.querySelector("#cgV366WCta").addEventListener("click", function(){
      var s = getSc();
      window.open("https://wa.me/4917664179293?text=" + encodeURIComponent(s.tr.waTpl.replace("{s}", s.item.name)), "_blank", "noopener,noreferrer");
    });

    /* KUGELSICHERE INLINE-TAB-TRENNUNG: NIEMALS Vorher/Nachher & Cleany-Test gleichzeitig sichtbar! */
    var BA_CHILD_SELS = [".ba-top-controls", "#cgBaStage", "#cgBaCaption", ".sup-inline-media-bar", "#cgCompanyPhotosView"];
    var internalClick = false;
    var wipeActive = false;

    function setBaChildrenHidden(hide){
      BA_CHILD_SELS.forEach(function(sel){
        var el = baPanel.querySelector(sel);
        if (!el) return;
        if (hide) el.style.setProperty("display", "none", "important");
        else el.style.removeProperty("display");
      });
    }

    function closeWipePane(){
      wipeActive = false;
      wipeBtn.classList.remove("is-active");
      baPanel.classList.remove("is-v366-wipe-open");
      pane.style.setProperty("display", "none", "important");
      setBaChildrenHidden(false);
    }

    function openWipePane(){
      var btns = Array.prototype.slice.call(filterBar.querySelectorAll("button"));
      var realBa = btns.find(function(b){
        if (b === wipeBtn || b.id === "cgTabCompanyPhotos" || b.getAttribute("data-mfilter") === "video") return false;
        var m = (b.getAttribute("data-v74mode") || b.getAttribute("data-mfilter") || "").toLowerCase();
        return (m === "ba" || m === "before-after" || m === "image" || /vorher|\u00F6nce|before/i.test(b.textContent || ""));
      });
      if (realBa && !realBa.classList.contains("is-active")) {
        internalClick = true;
        try { realBa.click(); } catch (_) {}
        internalClick = false;
      }
      btns.forEach(function(b){ b.classList.remove("is-active"); });
      wipeActive = true;
      wipeBtn.classList.add("is-active");
      baPanel.classList.add("is-v366-wipe-open");
      /* Vorher/Nachher-Buehne, Tabs & Firmenfotos hart per Inline-!important ausblenden -> NUR Cleany-Test sichtbar! */
      setBaChildrenHidden(true);
      pane.style.setProperty("display", "flex", "important");
      resetScenario();
    }

    wipeBtn.addEventListener("click", function(ev){
      ev.stopPropagation();
      openWipePane();
    });

    filterBar.addEventListener("click", function(ev){
      if (internalClick) return;
      var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
      if (!btn || btn === wipeBtn) return;
      closeWipePane();
    }, true);

    /* Layout & 4-Spalten-1-Reihe dauerhaft absichern (auch bei Resize oder spaetem v276-Redraw) */
    window.addEventListener("resize", function(){ enforce4TabLayout(filterBar, wipeBtn); }, { passive: true });
    setInterval(function(){
      enforce4TabLayout(filterBar, wipeBtn);
      if (wipeActive) setBaChildrenHidden(true);
    }, 650);

    pane.__v366Sync = updateTexts;
    updateTexts();
  }

  function syncAllLang(){
    document.querySelectorAll(".cg-v366-vbar").forEach(function(b){ if (b.__v366Sync) b.__v366Sync(); });
    var wp = document.getElementById("cgV366WipePane");
    if (wp && wp.__v366Sync) wp.__v366Sync();
  }

  function boot(){
    mountAllVoiceBars();
    setTimeout(mountWipeAsSecondTab, 400);
    setTimeout(mountWipeAsSecondTab, 1100);
    try {
      var v378MountTmr = 0; new MutationObserver(function(){ clearTimeout(v378MountTmr); v378MountTmr = setTimeout(mountAllVoiceBars, 220); }).observe(document.body, { childList: true, subtree: false }); document.addEventListener("click", function(ev){ if (ev.target && ev.target.closest && ev.target.closest("#cgWorkerProModal, #cgCarpetSketchModal, #cgCarpetCalc, #cgWpMultiDock")) { clearTimeout(v378MountTmr); v378MountTmr = setTimeout(mountAllVoiceBars, 180); } }, true);
      new MutationObserver(syncAllLang).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    } catch (_) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

/* ============================================================================
   MODUL 3 (v383): LIVE 60-FPS 3-STUFEN FOTO-SCROLL-ENGINE (HANDY & DESKTOP, HOCH & RUNTER!)
   - Stufe 1 (#leistungen): Fotos kommen beim Scrollen sanft naeher (1.00 -> 1.13 + leichter Parallax)
   - Stufe 2 (Kita, Waescherei, Annahme, B2B, Firmenfotos, Vorher/Nachher): Live-Zoom-Out (1.17 -> 1.00)
   - Stufe 3 (Extra-Leistungen, Polster, Zebra): Karten 100% still, nur Fotos mit Tiefen-Parallax + Schimmer
   - Zusaetzlich: B2B "20%+" / "5-20%" Untrennbar-Schutz auf Mobil
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV383ScrollFxActive) return;
  window.__cgV383ScrollFxActive = true;

  /* B2B / Annahmestellen: "20%+" / "5-20%" / "20%" in .cg-pt-tab untrennbar kapseln (kein abgerissenes "+"!) */
  function fixB2bPercentWrap383(){
    var nodes = document.querySelectorAll(".cg-pt-tab [id$='T'], .cg-pt-tab strong, .cg-pt-tab-t, .cg-pt-badge");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || el.dataset.cg383PctFixed === "1") continue;
      var txt = el.textContent || "";
      if (/\d+\s*%/.test(txt) && !el.querySelector(".cg-v383-nowrap")) {
        el.dataset.cg383PctFixed = "1";
        var safe = txt
          .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
          .replace(/(\d+(?:[\u2013-]\d+)?)\s*(%\+?)/g, '<span class="cg-v383-nowrap">$1$2</span>');
        el.innerHTML = safe;
      }
    }
  }

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setTimeout(fixB2bPercentWrap383, 400);
    return;
  }

  var SKIP_SEL = "header, nav, footer, #sec-hero, #hero, #preise, #kontakt, #bewertungen, #cgSplash, #cgCl21Stage, #cgV366WipePane, #cgV370CleanyStudio, #cgWorkerProModal, #cgCarpetSketchModal, #cgSupervisorModal, .cg-modal, [role='dialog']";
  var POLSTER_EXTRA_RX = /polster|sofa|couch|sessel|matratz|zebra|rollo|plissee|jalousie|extra|zusatz|weitere\s+leistung|flicken|reparatur|v277|v279|v280/i;

  var ziTargets = [];
  var zoTargets = [];
  var d3Imgs    = [];
  var b2bPanImgs = [];
  var kitaScrollImgs = [];
  var baStageEl = null;

  function isTinyIcon383(el){
    if (!el) return true;
    var r = el.getBoundingClientRect();
    /* Wichtig fuer Lazy-Loading: width/height == 0 noch nicht geladen -> NICHT verwerfen! */
    if (r.width > 0 && r.height > 0 && r.width < 52 && r.height < 52) return true;
    if (el.classList && (el.classList.contains("cg-flag-svg") || el.classList.contains("wa-svg"))) return true;
    return false;
  }

  function addZiTarget(el, wrapEl){
    if (!el || el.dataset.cg374Fx || isTinyIcon383(el)) return;
    el.dataset.cg374Fx = "zi";
    var w = wrapEl || el.closest(".svc-photo-box, .service-media, .svc-img-wrap") || el.parentElement;
    if (w) w.classList.add("cg-v383-zi-wrap");
    el.classList.add("cg-v383-zi-target");
    el.style.setProperty("--cg383-zi", "1.00");
    el.style.setProperty("--cg383-zy", "0px");
    ziTargets.push(el);
  }

  function addZoTarget(el, wrapEl){
    if (!el || el.dataset.cg374Fx || isTinyIcon383(el)) return;
    el.dataset.cg374Fx = "zo";
    var w = wrapEl || el.parentElement;
    if (w) w.classList.add("cg-v374-zo-wrap");
    el.classList.add("cg-v374-zo-target");
    el.style.setProperty("--cg374-zo", "1.16");
    zoTargets.push(el);
  }

  function add3dPhotoOnly(im){
    if (!im || im.dataset.cg374Fx || isTinyIcon383(im)) return;
    im.dataset.cg374Fx = "3d-img";
    if (im.parentElement) im.parentElement.classList.add("cg-v374-3d-imgwrap");
    im.classList.add("cg-v374-3d-img");
    d3Imgs.push(im);
  }

  function addB2bPanTarget(im){
    if (!im || im.dataset.cg374Fx || isTinyIcon383(im)) return;
    im.dataset.cg374Fx = "b2b-pan";
    var w = im.closest(".cg-pt-slide") || im.parentElement;
    if (w) w.classList.add("cg-v399-b2b-wrap");
    im.classList.add("cg-v399-b2b-img");
    im.style.setProperty("--cg399-bx", "0px");
    im.style.setProperty("--cg399-by", "0px");
    im.style.setProperty("--cg399-br", "0deg");
    im.style.setProperty("--cg399-bs", "1.11");
    b2bPanImgs.push(im);
  }

  function addKitaScrollTarget(im){
    if (!im || im.dataset.cg374Fx || isTinyIcon383(im)) return;
    im.dataset.cg374Fx = "kita-fx";
    var w = im.closest(".cg-kita-slide") || im.parentElement;
    if (w) w.classList.add("cg-v400-kita-wrap");
    var vp = document.querySelector("#cgKitaStage .cg-kita-viewport");
    if (vp) vp.classList.add("cg-v400-kita-stagefx");
    im.classList.add("cg-v400-kita-img");
    im.style.setProperty("--cg400-kx", "0px");
    im.style.setProperty("--cg400-ky", "0px");
    im.style.setProperty("--cg400-krx", "0deg");
    im.style.setProperty("--cg400-krz", "0deg");
    im.style.setProperty("--cg400-ks", "1.09");
    kitaScrollImgs.push(im);
  }

  function isExtraPolsterContext(el){
    if (!el) return false;
    if (el.closest("#cgZebraPromoSec, .cg-ex-pane, [id*='polster' i], [class*='polster' i], [class*='v277' i], [class*='v279' i], [class*='v280' i], [class*='zebra' i]")) return true;
    var sec = el.closest("section, article, .panel-box");
    if (sec && sec.id !== "leistungen") {
      var hd = sec.querySelector("h2, h3, .sec-title, .sec-kicker");
      if (hd && POLSTER_EXTRA_RX.test(hd.textContent || "")) return true;
    }
    return false;
  }

  function pulseBaStageOnSetSwitch(){
    if (!baStageEl) return;
    var bef = document.getElementById("cgBaBefore");
    var aft = document.getElementById("cgBaAfter");
    var pair = (bef && aft && Math.abs(bef.offsetWidth - aft.offsetWidth) < 3) ? [bef, aft] : [baStageEl];
    pair.forEach(function(el){
      el.classList.remove("cg-v374-ba-pulse");
      void el.offsetWidth;
      el.classList.add("cg-v374-ba-pulse");
    });
  }

  function scanTargets(){
    fixB2bPercentWrap383();

    /* 0) STUFE 1: Leistungen oben (#leistungen) -> Live-Zoom-In beim Hoch- & Runterscrollen (auch am Handy!) */
    var svcImgs = document.querySelectorAll("#leistungen .svc-photo-box img, #leistungen .service-card img, #cgServicesGrid img");
    svcImgs.forEach(function(im){
      if (im.dataset.cg374Fx || im.closest(SKIP_SEL)) return;
      addZiTarget(im, im.closest(".svc-photo-box") || im.parentElement);
    });

    /* 1) Vorher/Nachher Buehne (#cgBaStage): Live-Zoom-Out + Set-Wechsel-Puls */
    var ba = document.getElementById("cgBaStage");
    if (ba && !ba.dataset.cg374BaBound) {
      ba.dataset.cg374BaBound = "1";
      baStageEl = ba;
      ba.classList.add("cg-v374-zo-wrap");
      var bef = document.getElementById("cgBaBefore"), aft = document.getElementById("cgBaAfter");
      if (bef && aft && Math.abs(bef.offsetWidth - aft.offsetWidth) < 3) {
        addZoTarget(bef, ba);
        addZoTarget(aft, ba);
      } else {
        addZoTarget(ba, ba.parentElement);
      }
      var baTabs = document.getElementById("cgBaTabs");
      if (baTabs) {
        baTabs.addEventListener("click", function(ev){
          if (ev.target && ev.target.closest && ev.target.closest("button")) {
            setTimeout(pulseBaStageOnSetSwitch, 25);
          }
        });
      }
    }

    /* 2) STUFE 3: Polster, Zebra-Rollos & Extra-Leistungen -> NUR Fotos animiert (Karten 100% still!) */
    var extraImgs = document.querySelectorAll(
      "#cgZebraPromoSec img, .cg-ex-pane img, [id*='polster' i] img, [class*='v277' i] img, [class*='v279' i] img, [class*='v280' i] img"
    );
    extraImgs.forEach(function(im){
      if (im.dataset.cg374Fx || im.closest(SKIP_SEL)) return;
      add3dPhotoOnly(im);
    });

    /* 2B) STUFE 4 (v399): B2B-Partner-Fotos (#cgPartnerPromoCard / .cg-pt-slide) -> EIGENE Pan & Tilt Scroll-Animation! */
    var partnerImgs = document.querySelectorAll("#cgPartnerPromoCard img, .cg-pt-wrap img, .cg-pt-card img, .cg-pt-slide img");
    partnerImgs.forEach(function(im){
      if (im.dataset.cg374Fx || im.closest(SKIP_SEL)) return;
      addB2bPanTarget(im);
    });

    /* 2C) STUFE 5 (v400): Kita- & Schul-Fotos (#cgKitaPromoCard / .cg-kita-slide) -> EIGENE Tiefen-Float & Perspektiv-Animation! */
    var kitaImgs = document.querySelectorAll("#cgKitaPromoCard img, .cg-kita-wrap img, .cg-kita-card img, .cg-kita-slide img");
    kitaImgs.forEach(function(im){
      if (im.dataset.cg374Fx || im.closest(SKIP_SEL)) return;
      addKitaScrollTarget(im);
    });

    /* 3) STUFE 2: ALLE Bilder bei Kita, Annahmestellen, Waescherei, B2B & Firmenfotos -> Live-Zoom-Out! */
    var b2bImgs = document.querySelectorAll(
      ".cg-kita-card img, [class*='kita' i] img, [class*='annahme' i] img, [class*='waesch' i] img, [class*='b2b' i] img, [class*='v264' i] img, #cgFpGrid img, #ergebnisse img, main section img"
    );
    b2bImgs.forEach(function(im){
      if (im.dataset.cg374Fx || im.closest(SKIP_SEL) || im.closest("#leistungen")) return;
      if (im.id === "cgBaBefore" || im.id === "cgBaAfter") return;
      if (isExtraPolsterContext(im)) {
        add3dPhotoOnly(im);
        return;
      }
      addZoTarget(im, im.parentElement);
    });

    scheduleFrame();
  }

  var rafId = 0;
  function updateAllScrollFx(){
    rafId = 0;
    var vh = window.innerHeight || 768;

    /* STUFE 1: Live-Zoom-In fuer #leistungen Fotos (1.00 am Rand -> 1.13 in Bildschirmmitte!) */
    for (var z = 0; z < ziTargets.length; z++) {
      var zEl = ziTargets[z];
      if (!zEl || !zEl.isConnected) continue;
      var zr = zEl.getBoundingClientRect();
      if (zr.height === 0 || zr.bottom < -70 || zr.top > vh + 70) continue;
      var zNorm = ((zr.top + zr.height * 0.5) / vh) - 0.5;
      var focus = Math.max(0, 1 - Math.abs(zNorm) * 1.65);
      var zEase = focus * focus * (3 - 2 * focus);
      var zSc = 1.00 + zEase * 0.13;
      var zPy = Math.max(-7, Math.min(7, zNorm * -14));
      zEl.style.setProperty("--cg383-zi", zSc.toFixed(4));
      zEl.style.setProperty("--cg383-zy", zPy.toFixed(1) + "px");
    }

    /* STUFE 2: Live-Zoom-Out (1.17 beim Eintauchen -> 1.00 in der Mitte, in beide Scroll-Richtungen!) */
    for (var i = 0; i < zoTargets.length; i++) {
      var el = zoTargets[i];
      if (!el || !el.isConnected) continue;
      var r = el.getBoundingClientRect();
      if (r.height === 0 || r.bottom < -70 || r.top > vh + 70) continue;
      var centerY = r.top + Math.min(r.height, vh) * 0.46;
      var t = Math.max(0, Math.min(1, (vh * 1.06 - centerY) / (vh * 0.58)));
      var ease = 1 - Math.pow(1 - t, 3);
      var sc = 1.17 - ease * 0.17;
      el.style.setProperty("--cg374-zo", sc.toFixed(4));
    }

    /* STUFE 3: Extra-Leistungen-Karten bleiben 100% still -> NUR Fotos mit Tiefen-Parallax, Zoom & Gold-Schimmer! */
    for (var k = 0; k < d3Imgs.length; k++) {
      var im = d3Imgs[k];
      if (!im || !im.isConnected) continue;
      var ir = im.getBoundingClientRect();
      if (ir.height === 0 || ir.bottom < -60 || ir.top > vh + 60) continue;
      var norm = ((ir.top + ir.height * 0.5) / vh) - 0.5;
      var py = Math.max(-11, Math.min(11, norm * -22));
      var distMid = Math.min(1, Math.abs(norm) * 1.9);
      var isc = 1.05 + (1 - distMid) * 0.07;
      im.style.setProperty("--cg374-py", py.toFixed(1) + "px");
      im.style.setProperty("--cg380-isc", isc.toFixed(4));
      var wrap = im.parentElement;
      if (wrap && distMid < 0.45 && wrap.dataset.cg380Sheen !== "1") {
        wrap.dataset.cg380Sheen = "1";
        wrap.classList.add("is-v380-sheen");
        (function(wRef){ setTimeout(function(){ wRef.classList.remove("is-v380-sheen"); }, 1000); })(wrap);
      }
    }

    /* STUFE 4 (v399): B2B-Partner-Fotos -> Live Cinematic Pan & Tilt + Hell/Dunkel Lichtreflex (Desktop & Mobil!) */
    var isMobB2b = (window.innerWidth || 1024) <= 768;
    var isDarkB2b = (document.documentElement.getAttribute("data-theme") || "light") === "dark";
    for (var b = 0; b < b2bPanImgs.length; b++) {
      var bim = b2bPanImgs[b];
      if (!bim || !bim.isConnected) continue;
      var box = bim.closest(".cg-pt-slide") || bim.parentElement || bim;
      var br = box.getBoundingClientRect();
      if (br.height === 0) {
        var host = bim.closest("#cgPartnerPromoCard");
        if (!host) continue;
        br = host.getBoundingClientRect();
      }
      if (br.height === 0 || br.bottom < -90 || br.top > vh + 90) continue;

      /* norm: -0.5 (oben) -> 0 (Mitte) -> +0.5 (unten) */
      var bNorm = ((br.top + br.height * 0.5) / vh) - 0.5;
      var bClamped = Math.max(-0.55, Math.min(0.55, bNorm));
      var bFocus = Math.max(0, 1 - Math.abs(bNorm) * 1.55);
      var bEase = bFocus * bFocus * (3 - 2 * bFocus);

      /* Eigene Bewegung: Horizontaler Kamera-Schwenk + sanfte 3D-Neigung + Zoom-Atem */
      var panAmp = isMobB2b ? 11 : 15;
      var bx = bClamped * 2 * panAmp;
      var by = bClamped * -10;
      var rot = bClamped * (isMobB2b ? -2.6 : -3.2);
      var bSc = 1.13 - bEase * 0.055;
      var bCon = 1.00 + bEase * (isDarkB2b ? 0.06 : 0.045);
      var bBri = isDarkB2b ? (0.96 + bEase * 0.07) : (0.99 + bEase * 0.035);

      bim.style.setProperty("--cg399-bx", bx.toFixed(1) + "px");
      bim.style.setProperty("--cg399-by", by.toFixed(1) + "px");
      bim.style.setProperty("--cg399-br", rot.toFixed(2) + "deg");
      bim.style.setProperty("--cg399-bs", bSc.toFixed(4));
      bim.style.setProperty("--cg399-bc", bCon.toFixed(3));
      bim.style.setProperty("--cg399-bb", bBri.toFixed(3));

      if (box && box.classList.contains("cg-v399-b2b-wrap")) {
        var gx = (-85 + ((bClamped + 0.55) / 1.1) * 170);
        var go = Math.max(0, Math.min(1, bEase * (isDarkB2b ? 0.92 : 0.86)));
        box.style.setProperty("--cg399-gx", gx.toFixed(1) + "%");
        box.style.setProperty("--cg399-go", go.toFixed(3));
      }
    }

    /* STUFE 5 (v400): Kita-Fotos -> Live Tiefen-Float + Perspektiv-Schwung + Hell/Dunkel Lichtschimmer (Desktop & Mobil!) */
    if (kitaScrollImgs.length > 0) {
      var kitaHost = document.getElementById("cgKitaStage") || document.getElementById("cgKitaPromoCard");
      if (kitaHost) {
        var kr = kitaHost.getBoundingClientRect();
        if (kr.height > 0 && kr.bottom >= -90 && kr.top <= vh + 90) {
          var kNorm = ((kr.top + kr.height * 0.5) / vh) - 0.5;
          var kClamped = Math.max(-0.55, Math.min(0.55, kNorm));
          var kFocus = Math.max(0, 1 - Math.abs(kNorm) * 1.50);
          var kEase = kFocus * kFocus * (3 - 2 * kFocus);

          /* Bewusst eigene Bewegung: vertikaler Tiefen-Float + sanftes 3D-Kippen + Zoom-Atem */
          var ky = kClamped * (isMobB2b ? -16 : -22);
          var kx = Math.sin(kClamped * 3.14159) * (isMobB2b ? -6 : -9);
          var krx = kClamped * (isMobB2b ? 4.2 : 5.4);
          var krz = kClamped * (isMobB2b ? 1.6 : 2.1);
          var kSc = 1.07 + kEase * 0.085;
          var kSat = 1.00 + kEase * (isDarkB2b ? 0.10 : 0.08);
          var kBri = isDarkB2b ? (0.97 + kEase * 0.07) : (0.99 + kEase * 0.04);

          for (var ki = 0; ki < kitaScrollImgs.length; ki++) {
            var kim = kitaScrollImgs[ki];
            if (!kim || !kim.isConnected) continue;
            kim.style.setProperty("--cg400-kx", kx.toFixed(1) + "px");
            kim.style.setProperty("--cg400-ky", ky.toFixed(1) + "px");
            kim.style.setProperty("--cg400-krx", krx.toFixed(2) + "deg");
            kim.style.setProperty("--cg400-krz", krz.toFixed(2) + "deg");
            kim.style.setProperty("--cg400-ks", kSc.toFixed(4));
            kim.style.setProperty("--cg400-ksat", kSat.toFixed(3));
            kim.style.setProperty("--cg400-kbri", kBri.toFixed(3));
          }

          var kVp = kitaHost.querySelector(".cg-kita-viewport");
          if (kVp) {
            var kgy = (-75 + ((kClamped + 0.55) / 1.1) * 150);
            var kgo = Math.max(0, Math.min(1, kEase * (isDarkB2b ? 0.90 : 0.85)));
            kVp.style.setProperty("--cg400-kgy", kgy.toFixed(1) + "%");
            kVp.style.setProperty("--cg400-kgo", kgo.toFixed(3));
          }
        }
      }
    }
  }

  function scheduleFrame(){
    if (!rafId) rafId = requestAnimationFrame(updateAllScrollFx);
  }

  window.addEventListener("scroll", scheduleFrame, { passive: true });
  window.addEventListener("touchmove", scheduleFrame, { passive: true });
  window.addEventListener("resize", scheduleFrame, { passive: true });
  window.addEventListener("orientationchange", function(){ setTimeout(scheduleFrame, 120); }, { passive: true });

  /* Wenn ein Lazy-WebP-Bild fertig geladen hat -> sofort Frame aktualisieren */
  document.addEventListener("load", function(ev){
    if (ev.target && ev.target.tagName === "IMG") scheduleFrame();
  }, true);

  function bootScrollFx383(){
    scanTargets();
    setTimeout(scanTargets, 400);
    setTimeout(scanTargets, 1200);
    setTimeout(scanTargets, 2400);
    document.addEventListener("click", function(ev){
      if (ev.target && ev.target.closest && ev.target.closest(".cg-v264-pt-tabs, .cg-pt-tabs, .cg-pt-dot, .cg-kita-dot, .cg-kita-nav, #cgMediaFilter, .cg-fp-subtabs, [data-extab], [data-b2btab], .cat-tab")) {
        setTimeout(scanTargets, 90);
        setTimeout(scheduleFrame, 180);
      }
    }, true);
    try {
      var moT = 0;
      new MutationObserver(function(){
        clearTimeout(moT);
        moT = setTimeout(scanTargets, 260);
      }).observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootScrollFx383); else bootScrollFx383();
})();
/* ============================================================================
   MODUL 4 (v378): UEBERALL ECHTES WHATSAPP-LOGO (SVG) STATT WOLKE (SCHLEIFENFREI & EMOJI-SICHER!)
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV378WaIconsActive) return;
  window.__cgV378WaIconsActive = true;

  var WA_SVG_378 = '<svg class="cg-v377-wa-svg" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.16.11-1.87-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.32-5.09-4.52-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.65-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.42z"/>' +
  '</svg>';
  /* Exakte Surrogat-Paare (KEINE kaputte Zeichenklasse!), laesst alle anderen Emojis unberuehrt */
  var CLOUD_RX_TEST = /(?:\uD83D\uDCAC|\uD83D\uDCAD|\uD83D\uDDE8)\uFE0F?\s*/;
  var CLOUD_RX_REP  = /(?:\uD83D\uDCAC|\uD83D\uDCAD|\uD83D\uDDE8)\uFE0F?\s*/g;

  function isWhatsAppElement378(el){
    if (!el || el.classList.contains("cg-v366-exb")) return false;
    var href = String(el.getAttribute("href") || "");
    if (/wa\.me|whatsapp\.com/i.test(href)) return true;
    var id = String(el.id || "");
    if (/^(cgCsWaBtn|calcWaBtn|cgV366WCta|cgWpWaBtn|cg.*WaBtn)$/i.test(id)) return true;
    if (el.hasAttribute("data-fpwa")) return true;
    var cls = String(el.className || "");
    if (/\b(wa-btn|whatsapp|cg-wa|btn-wa)\b/i.test(cls)) return true;
    var txt = String(el.textContent || "");
    if (/whatsapp/i.test(txt)) return true;
    return false;
  }

  function stripCloudTextNodes378(node){
    for (var i = 0; i < node.childNodes.length; i++) {
      var ch = node.childNodes[i];
      if (ch.nodeType === 3) {
        var v = ch.nodeValue || "";
        if (CLOUD_RX_TEST.test(v)) ch.nodeValue = v.replace(CLOUD_RX_REP, "");
      } else if (ch.nodeType === 1 && !ch.classList.contains("cg-v377-wa-ico")) {
        stripCloudTextNodes378(ch);
      }
    }
  }

  function upgradeOneWa378(el){
    if (!el || !isWhatsAppElement378(el)) return;
    stripCloudTextNodes378(el);
    if (!el.querySelector(".cg-v377-wa-svg") && !el.querySelector("svg")) {
      var sp = document.createElement("span");
      sp.className = "cg-v377-wa-ico";
      sp.setAttribute("aria-hidden", "true");
      sp.innerHTML = WA_SVG_378;
      el.insertBefore(sp, el.firstChild);
    }
  }

  function upgradeAllWhatsAppIcons378(){
    var els = document.querySelectorAll("a, button");
    for (var i = 0; i < els.length; i++) upgradeOneWa378(els[i]);
  }

  window.__cgUpgradeOneWa378 = upgradeOneWa378;
  window.__cgUpgradeWaIcons377 = upgradeAllWhatsAppIcons378;

  function bootWaIcons378(){
    upgradeAllWhatsAppIcons378();
    setTimeout(upgradeAllWhatsAppIcons378, 500);
    setTimeout(upgradeAllWhatsAppIcons378, 1500);
    try {
      var tmr = 0;
      new MutationObserver(function(muts){
        var relevant = false;
        for (var i = 0; i < muts.length; i++) {
          var an = muts[i].addedNodes;
          for (var j = 0; j < an.length; j++) {
            if (an[j].nodeType === 1 && !an[j].classList.contains("cg-v377-wa-ico")) { relevant = true; break; }
          }
          if (relevant) break;
        }
        if (!relevant) return;
        clearTimeout(tmr);
        tmr = setTimeout(upgradeAllWhatsAppIcons378, 160);
      }).observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootWaIcons378); else bootWaIcons378();
})();

/* ============================================================================
   MODUL 5 (v382): MOBILES LAZY-LOADING + AUTOMATISCHER WEBP-FALLBACK
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV382MobileImgBoost) return;
  window.__cgV382MobileImgBoost = true;

  /* Falls im Browser-Speicher (z.B. localStorage) noch ein alter .jpg/.jpeg Pfad liegt -> automatisch auf .webp umschalten */
  document.addEventListener("error", function(ev){
    var el = ev.target;
    if (!el || el.tagName !== "IMG" || el.dataset.cg382WebpTried === "1") return;
    var src = el.getAttribute("src") || "";
    if (/\.(jpe?g)(\?.*)?$/i.test(src)) {
      el.dataset.cg382WebpTried = "1";
      el.setAttribute("src", src.replace(/\.(jpe?g)(\?.*)?$/i, ".webp$2"));
    }
  }, true);

  function applyMobileImgAttrs(){
    var imgs = document.querySelectorAll("main img, section img");
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (!im.getAttribute("decoding")) im.setAttribute("decoding", "async");
      if (im.closest("header, nav, #sec-hero, #hero, #cgSplash, #cgCl21Stage")) continue;
      if (!im.getAttribute("loading")) im.setAttribute("loading", "lazy");
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", applyMobileImgAttrs);
  else applyMobileImgAttrs();
  setTimeout(applyMobileImgAttrs, 700);
})();

/* ============================================================================
   MODUL 6 (v384): DESIGNPASSENDE CLEAN&GO DOWNLOAD-BESTAETIGUNG (HELL/DUNKEL, DE/TR/EN)
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV384DlToastActive) return;
  window.__cgV384DlToastActive = true;

  var DL_I18N = {
    de: { title: "C&Go Berlin \u00B7 Datei wird gespeichert", fallback: "Download gestartet" },
    tr: { title: "C&Go Berlin \u00B7 Dosya kaydediliyor",     fallback: "Indirme baslatildi" },
    en: { title: "C&Go Berlin \u00B7 Saving file",            fallback: "Download started" }
  };

  var toastEl = null, hideTmr = 0;

  function getLg(){
    return String(document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0, 2);
  }

  function showCleanGoDlToast(fileLabel){
    var t = DL_I18N[getLg()] || DL_I18N.de;
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "cg-v384-dl-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      toastEl.innerHTML =
        '<span class="cg-v384-dl-ico" aria-hidden="true">\u2193</span>' +
        '<span class="cg-v384-dl-txt"><span class="cg-v384-dl-tit"></span><span class="cg-v384-dl-sub"></span></span>';
      document.body.appendChild(toastEl);
    }
    toastEl.querySelector(".cg-v384-dl-tit").textContent = t.title;
    toastEl.querySelector(".cg-v384-dl-sub").textContent = fileLabel || t.fallback;
    toastEl.classList.add("is-show");
    clearTimeout(hideTmr);
    hideTmr = setTimeout(function(){
      if (toastEl) toastEl.classList.remove("is-show");
    }, 2800);
  }

  document.addEventListener("click", function(ev){
    var el = ev.target && ev.target.closest ? ev.target.closest("a[download], button[data-fpdl], [data-dl], .cg-fp-dl, a, button") : null;
    if (!el) return;
    var isDl = el.hasAttribute("download") || el.hasAttribute("data-fpdl") || el.hasAttribute("data-dl") || el.classList.contains("cg-fp-dl");
    if (!isDl) {
      var tx = String(el.textContent || "").trim();
      if (/^[\u2193\u2B07\uFE0F\s]*(?:speichern|herunterladen|download|indir|kaydet)$/i.test(tx)) isDl = true;
    }
    if (!isDl) return;
    var fn = el.getAttribute("download") || el.getAttribute("data-fpdl") || el.getAttribute("data-dl") || "";
    if (!fn) {
      var card = el.closest(".cg-fp-card, article, .panel-box");
      var hd = card ? card.querySelector("h3, h4, .cg-fp-title, strong") : null;
      if (hd) fn = String(hd.textContent || "").trim();
    }
    showCleanGoDlToast(fn);
  }, true);
})();

/* ============================================================================
   MODUL 7 (v385): CLEANY IMMER SAUBER UNTER DEM HEADER (DESKTOP & MOBIL, LOGO FREI!)
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV385CleanyGuardActive) return;
  window.__cgV385CleanyGuardActive = true;

  var isDragging = false;
  var userMoved  = false;
  var startX = 0, startY = 0;
  var boundOrb = null;
  var resizeTmr = 0;

  function calcSafeTop385(){
    var hdr = document.getElementById("cgHeader");
    var fallback = (window.innerWidth <= 768 ? 106 : 104);
    if (!hdr) return fallback;
    var r = hdr.getBoundingClientRect();
    if (r.height < 20 || r.bottom <= 0) return fallback;
    return Math.ceil(r.bottom + (window.innerWidth <= 768 ? 5 : 8));
  }

  function bindDragWatch(orb){
    if (!orb || boundOrb === orb) return;
    boundOrb = orb;
    orb.addEventListener("pointerdown", function(ev){
      isDragging = true;
      startX = ev.clientX || 0;
      startY = ev.clientY || 0;
    }, { passive: true });
    window.addEventListener("pointermove", function(ev){
      if (!isDragging) return;
      var dx = Math.abs((ev.clientX || 0) - startX);
      var dy = Math.abs((ev.clientY || 0) - startY);
      if (dx > 6 || dy > 6) userMoved = true;
    }, { passive: true });
    function endDrag(){
      if (!isDragging) return;
      isDragging = false;
      setTimeout(ensureCleanyBelowHeader385, 60);
    }
    window.addEventListener("pointerup", endDrag, { passive: true });
    window.addEventListener("pointercancel", endDrag, { passive: true });
  }

  function ensureCleanyBelowHeader385(){
    var minTop = calcSafeTop385();
    document.documentElement.style.setProperty("--cg385-safe-top", minTop + "px");

    var orb = document.getElementById("cgCl21OrbWrap");
    if (orb) {
      bindDragWatch(orb);
      if (!isDragging) {
        var r = orb.getBoundingClientRect();
        var curInline = parseFloat(orb.style.top || "");
        var overlapsHdr = (r.height > 0 && r.top < minTop - 2);
        /* Nie ueber das Logo schieben; solange nicht manuell gezogen, exakt an Header-Unterkante ausrichten */
        if (overlapsHdr || (!userMoved && (isNaN(curInline) || Math.abs(curInline - minTop) > 2))) {
          orb.style.top = minTop + "px";
        }
      }
    }

    var setBox = document.getElementById("cgCl21Settings");
    if (setBox && setBox.classList.contains("is-open")) {
      var minSetTop = minTop + 56;
      var sr = setBox.getBoundingClientRect();
      if (sr.height > 0 && sr.top < minSetTop - 2) {
        setBox.style.top = minSetTop + "px";
      }
    }
  }

  function scheduleCheck(){
    clearTimeout(resizeTmr);
    resizeTmr = setTimeout(ensureCleanyBelowHeader385, 100);
  }

  function bootCleanyGuard385(){
    ensureCleanyBelowHeader385();
    setTimeout(ensureCleanyBelowHeader385, 250);
    setTimeout(ensureCleanyBelowHeader385, 850);
    setTimeout(ensureCleanyBelowHeader385, 1800);

    window.addEventListener("resize", scheduleCheck, { passive: true });
    window.addEventListener("orientationchange", function(){ setTimeout(ensureCleanyBelowHeader385, 180); }, { passive: true });

    var holBar = document.getElementById("cgBerlinHolidayTopBar");
    if (holBar) {
      holBar.addEventListener("transitionend", scheduleCheck, { passive: true });
    }
    document.addEventListener("click", function(ev){
      if (ev.target && ev.target.closest && ev.target.closest("#cgBerlinHolidayTopBar, #cgHolMiniTab, #cgCl21OrbSetBtn, #cgCl21BubSetBtn")) {
        setTimeout(ensureCleanyBelowHeader385, 90);
        setTimeout(ensureCleanyBelowHeader385, 520);
      }
    }, true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootCleanyGuard385);
  else bootCleanyGuard385();
})();

/* ============================================================================
   MODUL 8 (v388): ALL-IN-ONE BERLIN HUB (DESKTOP + MOBIL)
   + ZU->GESCHLOSSEN HEADER-PILL + 1-ZEILEN-WETTERINFO + MINI-SILVESTER-PFEIL + SLIM LIVE-TICKER
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV388MobileHubActive) return;
  window.__cgV388MobileHubActive = true;

  var W_CACHE_KEY = "cg_v387_berlin_weather_v1";
  var W_URL = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.405&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Europe%2FBerlin&forecast_days=5";

  var MOB_TRUST = {
    de: {
      "trust-1": "Abhol. & Lief.: 1\u20133 Werktage",
      "trust-2": "Festpreise in ganz Berlin",
      "trust-3": "Bio-W\u00E4sche & Profi-Technik",
      "trust-4": "Privat & Gewerbe \u00B7 aus 1 Hand"
    },
    tr: {
      "trust-1": "Al\u0131m & Teslim: 1\u20133 \u0130\u015F G\u00FCn\u00FC",
      "trust-2": "Berlin\u2019de Sabit Fiyatlar",
      "trust-3": "Biyo Y\u0131kama & Pro Teknik",
      "trust-4": "Bireysel & Kurumsal \u00B7 Tek El"
    },
    en: {
      "trust-1": "Pickup & Delivery: 1\u20133 Days",
      "trust-2": "Fixed Prices in Berlin",
      "trust-3": "Bio Deep Wash & Pro Tech",
      "trust-4": "Private & B2B \u00B7 All-in-One"
    }
  };

  var HUB_I18N = {
    de: {
      title: "Berlin \u00B7 Uhr, Kalender & Wetter",
      today: "Heute",
      feels: "Gef\u00FChlt",
      wind: "Wind",
      hum: "Feuchte",
      loc: "Berlin (Live)",
      days: ["So","Mo","Di","Mi","Do","Fr","Sa"],
      wk: ["Mo","Di","Mi","Do","Fr","Sa","So"],
      months: ["Januar","Februar","M\u00E4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],
      wmo: { clear: "Klar / Sonnig", part: "Leicht bew\u00F6lkt", cloud: "Bew\u00F6lkt", fog: "Neblig", rain: "Regen", snow: "Schnee", storm: "Gewitter" },
      tipDry: "Ideal f. Abholung",
      tipWet: "Trockener Abholservice"
    },
    tr: {
      title: "Berlin \u00B7 Saat, Takvim & Hava",
      today: "Bug\u00FCn",
      feels: "Hissedilen",
      wind: "R\u00FCzgar",
      hum: "Nem",
      loc: "Berlin (Canl\u0131)",
      days: ["Paz","Pzt","Sal","\u00C7ar","Per","Cum","Cmt"],
      wk: ["Pt","Sa","\u00C7a","Pe","Cu","Ct","Pz"],
      months: ["Ocak","\u015Eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011Fustos","Eyl\u00FCl","Ekim","Kas\u0131m","Aral\u0131k"],
      wmo: { clear: "A\u00E7\u0131k", part: "Par\u00E7al\u0131 Bulutlu", cloud: "Bulutlu", fog: "Sisli", rain: "Ya\u011Fmurlu", snow: "Karl\u0131", storm: "F\u0131rt\u0131na" },
      tipDry: "Al\u0131m i\u00E7in ideal",
      tipWet: "G\u00FCvenli al\u0131m servisi"
    },
    en: {
      title: "Berlin \u00B7 Clock, Calendar & Weather",
      today: "Today",
      feels: "Feels like",
      wind: "Wind",
      hum: "Humidity",
      loc: "Berlin (Live)",
      days: ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
      wk: ["Mo","Tu","We","Th","Fr","Sa","Su"],
      months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
      wmo: { clear: "Sunny", part: "Partly Cloudy", cloud: "Cloudy", fog: "Foggy", rain: "Rain", snow: "Snow", storm: "Storm" },
      tipDry: "Great for pickup",
      tipWet: "Dry pickup service"
    }
  };

  var origDesktopTrust = {};
  var weatherData = null;
  var activeDayIdx = 0;
  var hubOvEl = null;
  var clkTimer = 0;
  var calViewY = 0, calViewM = 0, calSelKey = "";
  var statusPillObserved = null;
  var inStatusFix = false;

  function getLg(){
    return String(document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0, 2);
  }
  function trHub(){ return HUB_I18N[getLg()] || HUB_I18N.de; }

  /* 0) Header-Status-Button (#cgHdrOpenPill): Auch mobil voll "GESCHLOSSEN" + "Oeffnet HH:MM:SS" / "GEOEFFNET" + "Schliesst HH:MM:SS" */
  var STATUS_VERBS = {
    de: { opens: "\u00D6ffnet", closes: "Schlie\u00DFt", closed: "Geschlossen" },
    tr: { opens: "A\u00E7\u0131l\u0131r", closes: "Kapan\u0131r", closed: "Kapal\u0131" },
    en: { opens: "Opens", closes: "Closes", closed: "Closed" }
  };

  function normalizeStatusPillText388(pill){
    if (!pill || inStatusFix) return;
    if (pill.dataset && pill.dataset.v273Manual) return;
    var lg = getLg();
    var v = STATUS_VERBS[lg] || STATUS_VERBS.de;
    inStatusFix = true;
    try {
      var isOpen = pill.classList.contains("is-open") ||
        /\b(ge\u00F6ffnet|a\u00E7\u0131k|open)\b/i.test(pill.textContent || "");
      var hasVerbAlready = /(\u00F6ffnet|schlie\u00DFt|a\u00E7\u0131l\u0131r|kapan\u0131r|opens|closes)/i.test(pill.textContent || "");
      var walker = document.createTreeWalker(pill, NodeFilter.SHOW_TEXT, null);
      var tn;
      while ((tn = walker.nextNode())) {
        var raw = tn.nodeValue || "";
        var tr = raw.trim();
        if (!tr) continue;
        if (lg === "de" && /^zu$/i.test(tr)) {
          tn.nodeValue = raw.replace(/zu/i, v.closed);
          continue;
        }
        if (!hasVerbAlready && /^(?:\d+\s*[TdGg]\s+)?\d{1,2}:\d{2}:\d{2}$/.test(tr)) {
          tn.nodeValue = (isOpen ? v.closes : v.opens) + " " + tr;
          hasVerbAlready = true;
        }
      }
    } catch (_) {}
    inStatusFix = false;
  }

  function findAndBindStatusPill388(){
    var best = document.getElementById("cgHdrOpenPill");
    if (!best) {
      var hdr = document.getElementById("cgHeader");
      if (!hdr) return;
      var candidates = hdr.querySelectorAll("button, a, div");
      for (var i = 0; i < candidates.length; i++) {
        var el = candidates[i];
        if (!el || el.id === "cgHdrLiveDock" || el.closest("#cgHdrLiveDock, .brand-link, #cgLangDropdown")) continue;
        if (el.classList.contains("header-inner") || el.classList.contains("header-actions") || el.classList.contains("nav-pill-wrap")) continue;
        var txt = (el.textContent || "").trim();
        if (txt.length > 0 && txt.length < 44 && /\b\d{1,2}:\d{2}:\d{2}\b/.test(txt)) {
          if (!best || el.querySelectorAll("*").length < best.querySelectorAll("*").length) best = el;
        }
      }
    }
    if (!best) return;
    best.classList.add("cg-v388-status-pill");
    normalizeStatusPillText388(best);
    if (statusPillObserved !== best) {
      statusPillObserved = best;
      try {
        new MutationObserver(function(){
          normalizeStatusPillText388(best);
        }).observe(best, { childList: true, subtree: true, characterData: true });
      } catch (_) {}
    }
  }
  /* 1) Animierte Wetter-SVGs */
  function wmoKind(code){
    var c = parseInt(code, 10);
    if (isNaN(c)) return "part";
    if (c === 0) return "clear";
    if (c === 1 || c === 2) return "part";
    if (c === 3) return "cloud";
    if (c === 45 || c === 48) return "fog";
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return "snow";
    if (c >= 95) return "storm";
    return "rain";
  }

  function buildAnimWeatherSvg(code, sizeCls){
    var k = wmoKind(code);
    var cls = "cg-v387-wsvg" + (sizeCls ? (" " + sizeCls) : "");
    if (k === "clear") {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' +
        '<g class="w-sun-rays" stroke="#f59e0b" stroke-width="2" stroke-linecap="round">' +
          '<line x1="12" y1="2.2" x2="12" y2="4.6"/><line x1="12" y1="19.4" x2="12" y2="21.8"/>' +
          '<line x1="2.2" y1="12" x2="4.6" y2="12"/><line x1="19.4" y1="12" x2="21.8" y2="12"/>' +
          '<line x1="5.1" y1="5.1" x2="6.8" y2="6.8"/><line x1="17.2" y1="17.2" x2="18.9" y2="18.9"/>' +
          '<line x1="18.9" y1="5.1" x2="17.2" y2="6.8"/><line x1="6.8" y1="17.2" x2="5.1" y2="18.9"/>' +
        '</g>' +
        '<circle cx="12" cy="12" r="4.6" fill="#fbbf24" stroke="#d97706" stroke-width="1.2"/>' +
      '</svg>';
    }
    if (k === "part") {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' +
        '<g class="w-sun-rays" style="transform-origin:8.5px 8.5px" stroke="#f59e0b" stroke-width="1.6" stroke-linecap="round">' +
          '<line x1="8.5" y1="2.5" x2="8.5" y2="4.2"/><line x1="2.5" y1="8.5" x2="4.2" y2="8.5"/>' +
          '<line x1="4.4" y1="4.4" x2="5.6" y2="5.6"/><line x1="12.6" y1="4.4" x2="11.4" y2="5.6"/>' +
        '</g>' +
        '<circle cx="8.5" cy="8.5" r="3.2" fill="#fbbf24"/>' +
        '<path class="w-cloud" d="M8.5 18.5h8.6a3.4 3.4 0 0 0 .5-6.76A4.7 4.7 0 0 0 8.6 10.6a3.8 3.8 0 0 0-.1 7.9z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.1"/>' +
      '</svg>';
    }
    if (k === "rain") {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path class="w-cloud" d="M6.8 14.8h10.4a3.3 3.3 0 0 0 .4-6.56A4.8 4.8 0 0 0 8.3 7.1a3.7 3.7 0 0 0-1.5 7.7z" fill="#94a3b8" stroke="#475569" stroke-width="1.1"/>' +
        '<line class="w-drop-1" x1="8.5" y1="16.8" x2="7.5" y2="20.2" stroke="#3b82f6" stroke-width="1.8" stroke-linecap="round"/>' +
        '<line class="w-drop-2" x1="12.5" y1="16.8" x2="11.5" y2="20.2" stroke="#3b82f6" stroke-width="1.8" stroke-linecap="round"/>' +
        '<line class="w-drop-3" x1="16.5" y1="16.8" x2="15.5" y2="20.2" stroke="#3b82f6" stroke-width="1.8" stroke-linecap="round"/>' +
      '</svg>';
    }
    if (k === "snow") {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path class="w-cloud" d="M6.8 14.4h10.4a3.3 3.3 0 0 0 .4-6.56A4.8 4.8 0 0 0 8.3 6.7a3.7 3.7 0 0 0-1.5 7.7z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.1"/>' +
        '<circle class="w-drop-1" cx="8.5" cy="18.2" r="1.4" fill="#60a5fa"/>' +
        '<circle class="w-drop-2" cx="12.5" cy="19.2" r="1.4" fill="#60a5fa"/>' +
        '<circle class="w-drop-3" cx="16.5" cy="18.2" r="1.4" fill="#60a5fa"/>' +
      '</svg>';
    }
    if (k === "storm") {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path class="w-cloud" d="M6.8 14.2h10.4a3.3 3.3 0 0 0 .4-6.56A4.8 4.8 0 0 0 8.3 6.5a3.7 3.7 0 0 0-1.5 7.7z" fill="#64748b" stroke="#334155" stroke-width="1.1"/>' +
        '<polygon class="w-bolt" points="12.5,14 9.5,18.2 12,18.2 10.8,22 15,17.2 12.5,17.2" fill="#facc15" stroke="#ca8a04" stroke-width="0.6"/>' +
      '</svg>';
    }
    return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path class="w-cloud" d="M6.6 17.5h10.8a3.5 3.5 0 0 0 .5-6.95A5 5 0 0 0 8.2 9.2a3.9 3.9 0 0 0-1.6 8.3z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.1"/>' +
    '</svg>';
  }

  function buildFallbackWeather(){
    var now = new Date();
    var dates = [], codes = [2, 3, 61, 2, 0], maxs = [9, 8, 7, 10, 11], mins = [3, 2, 3, 4, 4], rains = [15, 25, 65, 20, 10], winds = [14, 18, 22, 12, 11];
    for (var i = 0; i < 5; i++) {
      var d = new Date(now.getTime() + i * 86400000);
      dates.push(d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"));
    }
    return {
      current: { temp: 8, feels: 6, hum: 74, wind: 14, code: 2 },
      daily: dates.map(function(ds, idx){
        return { date: ds, code: codes[idx], max: maxs[idx], min: mins[idx], rain: rains[idx], wind: winds[idx] };
      })
    };
  }

  function updateHeaderWeatherIcon387(){
    var ico = document.getElementById("cgHdrWeatherIco");
    var tmp = document.getElementById("cgHdrWeatherTemp");
    if (weatherData && weatherData.current) {
      if (ico) ico.innerHTML = buildAnimWeatherSvg(weatherData.current.code, "");
      if (tmp && typeof weatherData.current.temp === "number") {
        tmp.textContent = Math.round(weatherData.current.temp) + "\u00B0";
      }
    }
  }

  function fetchBerlinWeather387(force){
    try {
      if (!force) {
        var raw = localStorage.getItem(W_CACHE_KEY);
        if (raw) {
          var obj = JSON.parse(raw);
          if (obj && obj.ts && (Date.now() - obj.ts) < 900000 && obj.data) {
            weatherData = obj.data;
            updateHeaderWeatherIcon387();
            if (hubOvEl && hubOvEl.classList.contains("is-open")) renderHubWeather387();
            return;
          }
        }
      }
    } catch (_) {}

    if (!weatherData) {
      weatherData = buildFallbackWeather();
      updateHeaderWeatherIcon387();
    }

    (function(){ var ctrl = (typeof AbortController === "function") ? new AbortController() : null; var tId = ctrl ? setTimeout(function(){ try { ctrl.abort(); } catch (_) {} }, 6000) : 0; return fetch(W_URL, ctrl ? { signal: ctrl.signal } : undefined).then(function(res){ if (tId) clearTimeout(tId); return res.ok ? res.json() : null; }, function(){ if (tId) clearTimeout(tId); return null; }); })().then(function(j){
      if (!j || !j.current || !j.daily || !Array.isArray(j.daily.time)) return;
      weatherData = {
        current: {
          temp: Number(j.current.temperature_2m),
          feels: Number(j.current.apparent_temperature),
          hum: Number(j.current.relative_humidity_2m),
          wind: Number(j.current.wind_speed_10m),
          code: Number(j.current.weather_code)
        },
        daily: j.daily.time.slice(0, 5).map(function(ds, idx){
          return {
            date: ds,
            code: Number((j.daily.weather_code || [])[idx] || 2),
            max: Number((j.daily.temperature_2m_max || [])[idx] || 8),
            min: Number((j.daily.temperature_2m_min || [])[idx] || 2),
            rain: Number((j.daily.precipitation_probability_max || [])[idx] || 0),
            wind: Number((j.daily.wind_speed_10m_max || [])[idx] || 12)
          };
        })
      };
      try { localStorage.setItem(W_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: weatherData })); } catch (_) {}
      updateHeaderWeatherIcon387();
      if (hubOvEl && hubOvEl.classList.contains("is-open")) renderHubWeather387();
    }).catch(function(){});
  }

  /* 2) Berlin-Zeit fuer Analoguhr & Kalender */
  function getBerlinNowParts(){
    var d = new Date();
    try {
      var fmt = new Intl.DateTimeFormat("de-DE", {
        timeZone: "Europe/Berlin",
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      });
      var parts = fmt.formatToParts(d);
      var map = {};
      parts.forEach(function(p){ map[p.type] = p.value; });
      var y = parseInt(map.year, 10), m = parseInt(map.month, 10) - 1, day = parseInt(map.day, 10);
      var hh = parseInt(map.hour, 10) % 24, mm = parseInt(map.minute, 10), ss = parseInt(map.second, 10);
      return { y: y, m: m, day: day, hh: hh, mm: mm, ss: ss, dow: new Date(y, m, day).getDay() };
    } catch (_) {
      return { y: d.getFullYear(), m: d.getMonth(), day: d.getDate(), hh: d.getHours(), mm: d.getMinutes(), ss: d.getSeconds(), dow: d.getDay() };
    }
  }

  function updateHubClock387(){
    if (!hubOvEl || !hubOvEl.classList.contains("is-open")) return;
    var p = getBerlinNowParts();
    var t = trHub();
    var hDeg = ((p.hh % 12) + p.mm / 60) * 30;
    var mDeg = (p.mm + p.ss / 60) * 6;
    var sDeg = p.ss * 6;
    var elH = hubOvEl.querySelector("#cgV387ClkH");
    var elM = hubOvEl.querySelector("#cgV387ClkM");
    var elS = hubOvEl.querySelector("#cgV387ClkS");
    if (elH) elH.setAttribute("transform", "rotate(" + hDeg.toFixed(1) + " 50 50)");
    if (elM) elM.setAttribute("transform", "rotate(" + mDeg.toFixed(1) + " 50 50)");
    if (elS) elS.setAttribute("transform", "rotate(" + sDeg.toFixed(1) + " 50 50)");
    var dig = hubOvEl.querySelector("#cgV387ClkDig");
    if (dig) dig.textContent = String(p.hh).padStart(2, "0") + ":" + String(p.mm).padStart(2, "0") + ":" + String(p.ss).padStart(2, "0");
    var dayEl = hubOvEl.querySelector("#cgV387ClkDay");
    if (dayEl) dayEl.textContent = t.days[p.dow] + ", " + String(p.day).padStart(2, "0") + "." + String(p.m + 1).padStart(2, "0") + "." + p.y;
  }

  function renderHubCalendar387(){
    if (!hubOvEl) return;
    var t = trHub();
    var now = getBerlinNowParts();
    if (!calViewY) { calViewY = now.y; calViewM = now.m; }
    var todayKey = now.y + "-" + now.m + "-" + now.day;
    if (!calSelKey) calSelKey = todayKey;

    var monEl = hubOvEl.querySelector("#cgV387CalMon");
    if (monEl) monEl.textContent = t.months[calViewM] + " " + calViewY;

    var wkEl = hubOvEl.querySelector("#cgV387CalWk");
    if (wkEl) wkEl.innerHTML = t.wk.map(function(w){ return "<span>" + w + "</span>"; }).join("");

    function getBerlinHolidaysV401(yr){
      var map = {};
      var a = yr % 19, b = Math.floor(yr / 100), c = yr % 100;
      var d0 = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
      var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d0 - g + 15) % 30;
      var i = Math.floor(c / 4), k0 = c % 4, l = (32 + 2 * e + 2 * i - h - k0) % 7;
      var m = Math.floor((a + 11 * h + 22 * l) / 451);
      var eMon = Math.floor((h + l - 7 * m + 114) / 31) - 1;
      var eDay = ((h + l - 7 * m + 114) % 31) + 1;
      var easter = new Date(yr, eMon, eDay);
      function put(mo, da, labels){ map[yr + "-" + (mo - 1) + "-" + da] = labels; }
      function putOff(off, labels){
        var dt = new Date(easter.getFullYear(), easter.getMonth(), easter.getDate() + off);
        map[dt.getFullYear() + "-" + dt.getMonth() + "-" + dt.getDate()] = labels;
      }
      put(1,  1,  { de: "Neujahr",             tr: "Y\u0131lba\u015F\u0131",     en: "New Year's Day" });
      put(3,  8,  { de: "Frauentag",           tr: "Kad\u0131nlar G\u00FCn\u00FC", en: "Women's Day" });
      put(5,  1,  { de: "Tag der Arbeit",      tr: "\u0130\u015F\u00E7i Bayram\u0131", en: "Labour Day" });
      put(10, 3,  { de: "Tag der Einheit",     tr: "Birlik G\u00FCn\u00FC",      en: "German Unity Day" });
      put(12, 25, { de: "1. Weihnachtstag",    tr: "1. Noel G\u00FCn\u00FC",     en: "Christmas Day" });
      put(12, 26, { de: "2. Weihnachtstag",    tr: "2. Noel G\u00FCn\u00FC",     en: "Boxing Day" });
      putOff(-2,  { de: "Karfreitag",          tr: "Kutsal Cuma",                en: "Good Friday" });
      putOff(1,   { de: "Ostermontag",         tr: "Paskalya Pazartesi",         en: "Easter Monday" });
      putOff(39,  { de: "Christi Himmelfahrt", tr: "Y\u00FCkseli\u015F G\u00FCn\u00FC", en: "Ascension Day" });
      putOff(50,  { de: "Pfingstmontag",       tr: "Pentekost Pazartesi",        en: "Whit Monday" });
      return map;
    }

    var holMap = getBerlinHolidaysV401(calViewY);
    var firstDow = (new Date(calViewY, calViewM, 1).getDay() + 6) % 7;
    var daysInMon = new Date(calViewY, calViewM + 1, 0).getDate();
    var cells = [];
    for (var b = 0; b < firstDow; b++) cells.push('<span class="cg-v387-cal-d is-out"></span>');
    for (var d = 1; d <= daysInMon; d++) {
      var k = calViewY + "-" + calViewM + "-" + d;
      var dow = new Date(calViewY, calViewM, d).getDay();
      var isHol = !!holMap[k];
      var isClosedDay = (dow === 0 || isHol);
      var cls = "cg-v387-cal-d"
        + (k === todayKey ? " is-today" : "")
        + (k === calSelKey ? " is-sel" : "")
        + (isClosedDay ? " is-closed-day" : "")
        + (isHol ? " is-hol-day" : "");
      cells.push('<button type="button" class="' + cls + '" data-calday="' + d + '">' + d + '</button>');
    }
    var gEl = hubOvEl.querySelector("#cgV387CalGrid");
    if (gEl) gEl.innerHTML = cells.join("");

    var sp = calSelKey.split("-");
    var sy = parseInt(sp[0], 10) || now.y;
    var sm = parseInt(sp[1], 10); if (isNaN(sm)) sm = now.m;
    var sd = parseInt(sp[2], 10) || now.day;
    var selDateObj = new Date(sy, sm, sd);
    var selDow = selDateObj.getDay();
    var selHolMap = (sy === calViewY) ? holMap : getBerlinHolidaysV401(sy);
    var selHol = selHolMap[sy + "-" + sm + "-" + sd] || null;

    var rawLg403 = (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function")
      ? window.CG_I18N_V190.getLang()
      : (document.documentElement.getAttribute("lang") || "de");
    var lg403 = String(rawLg403 || "de").toLowerCase().slice(0, 2);
    if (lg403 !== "tr" && lg403 !== "en") lg403 = "de";
    var trCal403 = {
      de: { open: "Ge\u00F6ffnet", closed: "Geschlossen", sun: "Sonntag \u00B7 Ruhetag", uhr: " Uhr", holPrefix: "Feiertag \u00B7 " },
      tr: { open: "A\u00E7\u0131k", closed: "Kapal\u0131", sun: "Pazar \u00B7 Tatil",     uhr: "",     holPrefix: "Resmi Tatil \u00B7 " },
      en: { open: "Open",          closed: "Closed",      sun: "Sunday \u00B7 Closed",   uhr: "",     holPrefix: "Holiday \u00B7 " }
    }[lg403];

    var selShortDt = String(sd).padStart(2, "0") + "." + String(sm + 1).padStart(2, "0") + "." + sy;
    var isSelClosed = false;
    var line1Status = "";
    var line2Detail = "";

    if (selHol) {
      isSelClosed = true;
      line1Status = trCal403.closed;
      line2Detail = (selHol[lg403] || selHol.de);
    } else if (selDow === 0) {
      isSelClosed = true;
      line1Status = trCal403.closed;
      line2Detail = trCal403.sun;
    } else if (selDow === 6) {
      line1Status = trCal403.open;
      line2Detail = "10:00\u201315:00" + trCal403.uhr;
    } else {
      line1Status = trCal403.open;
      line2Detail = "09:00\u201318:00" + trCal403.uhr;
    }

    var footTxt = hubOvEl.querySelector("#cgV387CalSelTxt");
    if (footTxt) {
      footTxt.title = selShortDt + " \u00B7 " + line1Status + " (" + line2Detail + ")";
      footTxt.innerHTML =
        '<div class="cg-v403-cal-box' + (isSelClosed ? ' is-closed' : '') + '">' +
          '<div class="cg-v403-cal-row1">' +
            '<span class="cg-v401-cal-dot" aria-hidden="true"></span>' +
            '<span>' + selShortDt + '</span>' +
            '<span class="cg-v401-cal-sep" aria-hidden="true">\u00B7</span>' +
            '<span>' + line1Status + '</span>' +
          '</div>' +
          '<div class="cg-v403-cal-row2">' + line2Detail + '</div>' +
        '</div>';

      /* Einmaliger, observer-freier Auto-Fit fuer beide Zeilen -> 0% Ueberlappen oder Abschneiden! */
      requestAnimationFrame(function(){
        try {
          var box = footTxt.querySelector(".cg-v403-cal-box");
          if (!box) return;
          var innerW = box.clientWidth - 18;
          if (!innerW || innerW < 60) return;
          var rows = [
            { el: box.querySelector(".cg-v403-cal-row1"), maxFs: (window.innerWidth <= 520 ? 10.8 : 11.2), minFs: 8.4 },
            { el: box.querySelector(".cg-v403-cal-row2"), maxFs: (window.innerWidth <= 520 ? 10.0 : 10.4), minFs: 8.2 }
          ];
          for (var rIdx = 0; rIdx < rows.length; rIdx++) {
            var item = rows[rIdx];
            if (!item.el) continue;
            var fs = item.maxFs;
            item.el.style.fontSize = fs + "px";
            var guard = 0;
            while (item.el.scrollWidth > innerW && fs > item.minFs && guard < 14) {
              fs -= 0.25;
              item.el.style.fontSize = fs.toFixed(2) + "px";
              guard++;
            }
          }
        } catch (_) {}
      });
    }
    var tBtn = hubOvEl.querySelector("#cgV387CalTodayBtn");
    if (tBtn) tBtn.textContent = t.today;
    if (!window.__cgV402CalResizeBound) { window.__cgV402CalResizeBound = true; window.addEventListener("resize", function(){ if (hubOvEl && hubOvEl.classList.contains("is-open")) renderHubCalendar387(); }, { passive: true }); }
  if (!window.__cgV402CalResizeBound) { window.__cgV402CalResizeBound = true; window.addEventListener("resize", function(){ if (hubOvEl && hubOvEl.classList.contains("is-open")) renderHubCalendar387(); }, { passive: true }); }
  }

  function renderHubWeather387(){
    if (!hubOvEl) return;
    if (!weatherData) weatherData = buildFallbackWeather();
    var t = trHub();
    var c = weatherData.current;
    var kNow = wmoKind(c.code);

    var nowEl = hubOvEl.querySelector("#cgV387WNow");
    if (nowEl) {
      nowEl.innerHTML =
        '<div class="cg-v387-wnow-l">' +
          buildAnimWeatherSvg(c.code, "is-lg") +
          '<div>' +
            '<div class="cg-v387-wtemp">' + Math.round(c.temp) + '\u00B0C</div>' +
            '<div class="cg-v387-wcond">' + (t.wmo[kNow] || t.wmo.cloud) + '</div>' +
            '<div class="cg-v387-wloc">' + t.loc + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="cg-v387-wmeta">' +
          '<span>' + t.feels + ': <strong>' + Math.round(c.feels) + '\u00B0</strong></span>' +
          '<span>' + t.wind + ': <strong>' + Math.round(c.wind) + ' km/h</strong></span>' +
          '<span>' + t.hum + ': <strong>' + Math.round(c.hum) + '%</strong></span>' +
        '</div>';
    }

    var daysEl = hubOvEl.querySelector("#cgV387WDays");
    if (daysEl) {
      daysEl.innerHTML = weatherData.daily.map(function(dy, idx){
        var p = String(dy.date || "").split("-");
        var dt = new Date(parseInt(p[0], 10), (parseInt(p[1], 10) || 1) - 1, parseInt(p[2], 10) || 1);
        var nm = idx === 0 ? t.today : t.days[dt.getDay()];
        return '<button type="button" class="cg-v387-wday' + (idx === activeDayIdx ? " is-active" : "") + '" data-wday="' + idx + '">' +
          '<span class="cg-v387-wd-name">' + nm + '</span>' +
          buildAnimWeatherSvg(dy.code, "is-sm") +
          '<span class="cg-v387-wd-hl">' + Math.round(dy.max) + '\u00B0 <span>' + Math.round(dy.min) + '\u00B0</span></span>' +
          '<span class="cg-v387-wd-rain">\uD83D\uDCA7 ' + Math.round(dy.rain) + '%</span>' +
        '</button>';
      }).join("");
    }

    var sel = weatherData.daily[activeDayIdx] || weatherData.daily[0];
    var detEl = hubOvEl.querySelector("#cgV387WDet");
    if (detEl && sel) {
      var dp = String(sel.date || "").split("-");
      var dStr = (dp[2] || "") + "." + (dp[1] || "") + ".";
      var dk = wmoKind(sel.code);
      var tip = (sel.rain >= 45 || dk === "rain" || dk === "snow" || dk === "storm") ? t.tipWet : t.tipDry;
      detEl.style.fontSize = "";
      detEl.innerHTML =
        '<span class="cg-v387-wdet-l">' + dStr + ' \u00B7 ' + (t.wmo[dk] || t.wmo.cloud) + ' \u00B7 \uD83D\uDCA7 ' + Math.round(sel.rain) + '% \u00B7 ' + Math.round(sel.wind) + ' km/h</span>' +
        '<span class="cg-v387-wdet-r">' + tip + '</span>';
      /* Mikro-Auto-Fit: garantiert 100% einzeilig ohne Abschneiden auf schmalen Handys */
      var lSpan = detEl.querySelector(".cg-v387-wdet-l");
      var fs = parseFloat(window.getComputedStyle(detEl).fontSize) || 10.2;
      var tries = 0;
      while (lSpan && (lSpan.scrollWidth > lSpan.clientWidth + 1 || detEl.scrollWidth > detEl.clientWidth + 1) && fs > 8.2 && tries < 6) {
        fs -= 0.4;
        detEl.style.fontSize = fs.toFixed(2) + "px";
        tries++;
      }
    }
  }

  function closeHub387(){
    if (!hubOvEl) return;
    hubOvEl.classList.remove("is-open");
    clearInterval(clkTimer);
    clkTimer = 0;
  }

  function ensureHubModal387(){
    if (hubOvEl) return hubOvEl;
    var ticks = "";
    for (var i = 0; i < 12; i++) {
      var isQ = (i % 3 === 0);
      ticks += '<line class="cg-v387-clk-tick' + (isQ ? " is-q" : "") + '" x1="50" y1="' + (isQ ? 7 : 9) + '" x2="50" y2="14" transform="rotate(' + (i * 30) + ' 50 50)"/>';
    }

    hubOvEl = document.createElement("div");
    hubOvEl.id = "cgV387HubOverlay";
    hubOvEl.className = "cg-v387-hub-ov";
    hubOvEl.setAttribute("role", "dialog");
    hubOvEl.setAttribute("aria-modal", "true");
    hubOvEl.innerHTML =
      '<div class="cg-v387-hub-card">' +
        '<div class="cg-v387-hub-hd">' +
          '<div class="cg-v387-hub-tit"><span class="cg-v387-hub-dot"></span><span id="cgV387HubTitle"></span></div>' +
          '<div class="cg-v387-hub-hacts">' +
            '<button type="button" class="cg-v387-hub-ibtn" id="cgV387HubRef" aria-label="Aktualisieren">\u21BB</button>' +
            '<button type="button" class="cg-v387-hub-ibtn" id="cgV387HubClose" aria-label="Schlie\u00DFen">\u2715</button>' +
          '</div>' +
        '</div>' +
        '<div class="cg-v387-hub-top">' +
          '<div class="cg-v387-box cg-v387-clk-box">' +
            '<svg class="cg-v387-clk-svg" viewBox="0 0 100 100" aria-hidden="true">' +
              '<circle class="cg-v387-clk-face" cx="50" cy="50" r="46"/>' +
              ticks +
              '<line id="cgV387ClkH" class="cg-v387-clk-h" x1="50" y1="50" x2="50" y2="26"/>' +
              '<line id="cgV387ClkM" class="cg-v387-clk-m" x1="50" y1="50" x2="50" y2="17"/>' +
              '<line id="cgV387ClkS" class="cg-v387-clk-s" x1="50" y1="56" x2="50" y2="14"/>' +
              '<circle cx="50" cy="50" r="3" fill="#dc2626"/>' +
            '</svg>' +
            '<div class="cg-v387-clk-dig" id="cgV387ClkDig">--:--:--</div>' +
            '<div class="cg-v387-clk-day" id="cgV387ClkDay">--.--.----</div>' +
          '</div>' +
          '<div class="cg-v387-box">' +
            '<div class="cg-v387-cal-hd">' +
              '<button type="button" class="cg-v387-cal-nav" id="cgV387CalPrev" aria-label="Zur\u00FCck">\u2039</button>' +
              '<span class="cg-v387-cal-mon" id="cgV387CalMon"></span>' +
              '<button type="button" class="cg-v387-cal-nav" id="cgV387CalNext" aria-label="Weiter">\u203A</button>' +
            '</div>' +
            '<div class="cg-v387-cal-wk" id="cgV387CalWk"></div>' +
            '<div class="cg-v387-cal-grid" id="cgV387CalGrid"></div>' +
            '<div class="cg-v387-cal-foot"><span id="cgV387CalSelTxt"></span><button type="button" class="cg-v387-cal-todaybtn" id="cgV387CalTodayBtn"></button></div>' +
          '</div>' +
        '</div>' +
        '<div class="cg-v387-box">' +
          '<div class="cg-v387-wnow" id="cgV387WNow"></div>' +
          '<div class="cg-v387-wdays" id="cgV387WDays"></div>' +
          '<div class="cg-v387-wdet" id="cgV387WDet"></div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(hubOvEl);

    hubOvEl.addEventListener("click", function(ev){
      if (ev.target === hubOvEl) { closeHub387(); return; }
      var wBtn = ev.target && ev.target.closest ? ev.target.closest("[data-wday]") : null;
      if (wBtn) {
        activeDayIdx = parseInt(wBtn.getAttribute("data-wday"), 10) || 0;
        renderHubWeather387();
        return;
      }
      var cDay = ev.target && ev.target.closest ? ev.target.closest("[data-calday]") : null;
      if (cDay) {
        var dn = parseInt(cDay.getAttribute("data-calday"), 10);
        if (dn > 0) {
          calSelKey = calViewY + "-" + calViewM + "-" + dn;
          renderHubCalendar387();
        }
      }
    });
    hubOvEl.querySelector("#cgV387HubClose").addEventListener("click", closeHub387);
    hubOvEl.querySelector("#cgV387HubRef").addEventListener("click", function(){ fetchBerlinWeather387(true); });
    hubOvEl.querySelector("#cgV387CalPrev").addEventListener("click", function(){
      calViewM--; if (calViewM < 0) { calViewM = 11; calViewY--; }
      renderHubCalendar387();
    });
    hubOvEl.querySelector("#cgV387CalNext").addEventListener("click", function(){
      calViewM++; if (calViewM > 11) { calViewM = 0; calViewY++; }
      renderHubCalendar387();
    });
    hubOvEl.querySelector("#cgV387CalTodayBtn").addEventListener("click", function(){
      var now = getBerlinNowParts();
      calViewY = now.y; calViewM = now.m; calSelKey = now.y + "-" + now.m + "-" + now.day;
      renderHubCalendar387();
    });
    document.addEventListener("keydown", function(ev){
      if (ev.key === "Escape" && hubOvEl && hubOvEl.classList.contains("is-open")) closeHub387();
    });
    return hubOvEl;
  }

  function openHub387(){
    var ov = ensureHubModal387();
    var now = getBerlinNowParts();
    calViewY = now.y; calViewM = now.m; calSelKey = now.y + "-" + now.m + "-" + now.day;
    ov.querySelector("#cgV387HubTitle").textContent = trHub().title;
    ov.classList.add("is-open");
    updateHubClock387();
    renderHubCalendar387();
    renderHubWeather387();
    fetchBerlinWeather387(false);
    clearInterval(clkTimer);
    clkTimer = setInterval(updateHubClock387, 1000);
  }

  function wireHeaderHubButtons387(){
    var ids = ["cgHdrWeatherBtn", "cgHdrTimeBtn", "cgHdrDateBtn"];
    ids.forEach(function(id){
      var btn = document.getElementById(id);
      if (!btn || btn.dataset.cgV387HubBound === "1") return;
      btn.dataset.cgV387HubBound = "1";
      if (id === "cgHdrWeatherBtn") {
        btn.removeAttribute("title");
        btn.removeAttribute("data-tip");
        btn.removeAttribute("data-tooltip");
      }
      btn.addEventListener("click", function(ev){
        ev.preventDefault();
        ev.stopImmediatePropagation();
        openHub387();
      }, true);
    });
  }

  /* 3) Silvester-Klapp-Pfeil mobil + saubere Position fuer LIVE+ (zu) & LIVE-Ticker (offen) */
  function syncHeaderSlots387(){
    var hdr = document.getElementById("cgHeader");
    var bottom = 50;
    if (hdr) {
      var r = hdr.getBoundingClientRect();
      if (r.height > 20 && r.bottom > 0) bottom = Math.ceil(r.bottom);
    }
    document.documentElement.style.setProperty("--cg387-pull-top", bottom + "px");
    document.documentElement.style.setProperty("--cg387-ticker-top", (bottom + 5) + "px");
    document.documentElement.style.setProperty("--cg388-ticker-open-top", (bottom + 12) + "px"); if (!window.__cgV413HdrScrollSync) { window.__cgV413HdrScrollSync = true; var _raf413 = 0, _lastB413 = bottom; window.addEventListener("scroll", function(){ if (_raf413) return; _raf413 = requestAnimationFrame(function(){ _raf413 = 0; var h = document.getElementById("cgHeader"); if (!h) return; var b = Math.ceil(h.getBoundingClientRect().bottom); if (b > 20 && b !== _lastB413) { _lastB413 = b; syncHeaderSlots387(); } }); }, { passive: true }); }
  }

  function ensureHolidayPullArrow387(){
    var holBar = document.getElementById("cgBerlinHolidayTopBar");
    var pull = document.getElementById("cgV387HolPull");
    if (!pull) {
      pull = document.createElement("button");
      pull.id = "cgV387HolPull";
      pull.type = "button";
      pull.setAttribute("aria-label", "Info-Leiste auf- oder zuklappen");
      pull.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
      var hdrHost413 = document.getElementById("cgHeader") || document.querySelector("header.site-header") || document.body; hdrHost413.appendChild(pull);
      pull.addEventListener("click", function(){
        var isOpen = document.documentElement.classList.toggle("cg-v387-hol-mob-open");
        pull.setAttribute("aria-expanded", isOpen ? "true" : "false");
        try { requestAnimationFrame(syncHeaderSlots387); } catch (_) {} setTimeout(syncHeaderSlots387, 40); setTimeout(syncHeaderSlots387, 180);
        setTimeout(syncHeaderSlots387, 480);
      });
    }
    var hdrHostChk413 = document.getElementById("cgHeader") || document.querySelector("header.site-header"); if (hdrHostChk413 && pull.parentNode !== hdrHostChk413) { hdrHostChk413.appendChild(pull); } pull.classList.toggle("is-available", !!holBar);

    if (holBar && !holBar.dataset.cgV387CloseWired) {
      holBar.dataset.cgV387CloseWired = "1";
      holBar.addEventListener("click", function(ev){
        if (window.innerWidth > 768) return;
        var closeBtn = ev.target && ev.target.closest ? ev.target.closest("button[aria-label*='schlie' i], button[aria-label*='minim' i], .cg-htb-close, .cg-htb-min, [data-hol-close]") : null;
        if (closeBtn) {
          document.documentElement.classList.remove("cg-v387-hol-mob-open");
          setTimeout(syncHeaderSlots387, 60);
        }
      }, true);
    }
  }

  /* 4) Alle 4 Vorteilspunkte mobil 100% einzeilig (Desktop behaelt Originaltext) */
  function readTrustText(el){
    var txt = "";
    for (var i = 0; i < el.childNodes.length; i++) {
      if (el.childNodes[i].nodeType === 3) txt += el.childNodes[i].nodeValue || "";
    }
    return txt.trim();
  }
  function writeTrustText(el, val){
    var firstNode = null;
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3) {
        if (!firstNode && (n.nodeValue || "").trim().length > 0) {
          firstNode = n;
          if (n.nodeValue !== val) n.nodeValue = val;
        } else if (firstNode) {
          n.nodeValue = "";
        }
      }
    }
    if (!firstNode) {
      var dot = el.querySelector(".trust-dot");
      var tn = document.createTextNode(val);
      if (dot && dot.nextSibling) el.insertBefore(tn, dot.nextSibling);
      else el.appendChild(tn);
    }
  }
  function syncTrustSingleLine387(){
    var isMob = window.innerWidth <= 768;
    var lg = getLg();
    var map = MOB_TRUST[lg] || MOB_TRUST.de;
    var items = document.querySelectorAll(".trust-row > .trust-item[data-edit-id]");
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      var id = el.getAttribute("data-edit-id");
      if (!id || !map[id]) continue;
      var key = lg + ":" + id;
      var curTxt = readTrustText(el);
      if (!origDesktopTrust[key] && curTxt && curTxt !== map[id]) origDesktopTrust[key] = curTxt;
      if (isMob) {
        el.style.fontSize = "";
        writeTrustText(el, map[id]);
        var fs = parseFloat(window.getComputedStyle(el).fontSize) || 10.2;
        var tries = 0;
        while (el.scrollWidth > el.clientWidth + 1 && fs > 8.3 && tries < 6) {
          fs -= 0.45;
          el.style.fontSize = fs.toFixed(2) + "px";
          tries++;
        }
      } else {
        el.style.fontSize = "";
        if (origDesktopTrust[key] && curTxt === map[id]) writeTrustText(el, origDesktopTrust[key]);
      }
    }
  }

  function bootV388(){
    wireHeaderHubButtons387();
    findAndBindStatusPill388();
    ensureHolidayPullArrow387();
    syncHeaderSlots387();
    syncTrustSingleLine387();
    fetchBerlinWeather387(false);

    setTimeout(function(){
      wireHeaderHubButtons387();
      findAndBindStatusPill388();
      ensureHolidayPullArrow387();
      syncHeaderSlots387();
      syncTrustSingleLine387();
      updateHeaderWeatherIcon387();
    }, 500);
    setTimeout(function(){
      findAndBindStatusPill388();
      ensureHolidayPullArrow387();
      syncHeaderSlots387();
      updateHeaderWeatherIcon387();
    }, 1600);

    var rTmr = 0;
    window.addEventListener("resize", function(){
      clearTimeout(rTmr);
      rTmr = setTimeout(function(){
        findAndBindStatusPill388();
        ensureHolidayPullArrow387();
        syncHeaderSlots387();
        syncTrustSingleLine387();
      }, 100);
    }, { passive: true });

    try {
      new MutationObserver(function(){
        setTimeout(function(){
          findAndBindStatusPill388();
          syncTrustSingleLine387();
          if (hubOvEl && hubOvEl.classList.contains("is-open")) {
            hubOvEl.querySelector("#cgV387HubTitle").textContent = trHub().title;
            updateHubClock387();
            renderHubCalendar387();
            renderHubWeather387();
          }
        }, 80);
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    } catch (_) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV388);
  else bootV388();
})();

/* ============================================================================
   MODUL 9 (v390): SYNCHRONER HELL/DUNKEL-WECHSEL (0ms VERSATZ) + "INTRO ABSPIELEN" FIX
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV390CoreFixesActive) return;
  window.__cgV390CoreFixesActive = true;

  /* 1) 100% synchroner Theme-Wechsel (kein zeitversetzter Header, kein Blinken am Wetter-Button!) */
  var snapTimer = 0;
  function triggerThemeSnap(){
    document.documentElement.classList.add("cg-v390-theme-snap");
    clearTimeout(snapTimer);
    snapTimer = setTimeout(function(){
      document.documentElement.classList.remove("cg-v390-theme-snap");
    }, 90);
  }

  document.addEventListener("click", function(ev){
    var tBtn = ev.target && ev.target.closest ? ev.target.closest("#cgThemeToggle, [data-theme-toggle]") : null;
    if (tBtn) triggerThemeSnap();
  }, true);

  try {
    new MutationObserver(function(){
      triggerThemeSnap();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  } catch (_) {}

  /* 2) "Intro abspielen" (#cgReplayIntroBtn): Startet das echte Clean&Go Aufbau-Intro sauber neu */
  function replayAufbauIntro390(){
    try {
      document.documentElement.classList.remove("cg-v158-no-splash");
      window.__cgSkipSplashReturn = false;
      var sp = document.getElementById("cgAufbauSplash");
      if (sp) {
        sp.style.removeProperty("display");
        sp.style.removeProperty("opacity");
        sp.style.removeProperty("visibility");
        sp.style.removeProperty("pointer-events");
      }
      if (typeof window.cgReplayAufbauSplash === "function") {
        window.cgReplayAufbauSplash();
        setTimeout(function(){
          try { window.scrollTo({ top: 0, behavior: "instant" }); } catch (_) { window.scrollTo(0, 0); }
        }, 120);
        return;
      }
      if (sp) {
        sp.classList.remove("is-gone", "is-hidden", "is-playing");
        void sp.offsetWidth;
        sp.classList.add("is-playing");
        setTimeout(function(){
          sp.classList.add("is-hidden");
          setTimeout(function(){ sp.classList.add("is-gone"); sp.classList.remove("is-playing"); }, 520);
        }, 1850);
      }
    } catch (_) {}
  }

  document.addEventListener("click", function(ev){
    var btn = ev.target && ev.target.closest ? ev.target.closest("#cgReplayIntroBtn") : null;
    if (!btn) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    replayAufbauIntro390();
  }, true);
})();

/* ============================================================================
   MODUL 10 (v393):
   1) 3 WECHSELNDE "CLEAN&GO DIENSTLEISTUNGEN" KLICK-INTERAKTIONEN (HELL & DUNKEL)
   2) PRO-FEUERWERK MIT EIGENER HELLMODUS- & DUNKELMODUS-FARBPALETTE (DEUTLICH, ABER EDEL)
   3) GETRENNTER MOBIL-LOGIN: 5x FOOTER-MARKE = MITARBEITER | 7x COPYRIGHT = SUPERVISOR
   4) KOMPAKTE, ZENTRIERTE MOBIL-FENSTER (EXAKTE VISUALVIEWPORT-HOEHE + KEIN ABSCHNEIDEN OBEN/UNTEN)
   5) SAUBERE MODAL-HINTERGRUND-SCROLL-SPERRE (SELBSTHEILEND) + "CLEANYS GRUSS" 1-ZEILIG
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV393InteractiveSuiteActive) return;
  window.__cgV393InteractiveSuiteActive = true;

  var reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function isLightTheme393(){
    return (document.documentElement.getAttribute("data-theme") || "light") !== "dark";
  }

  /* ---- 1) 3 WECHSELNDE INTERAKTIONEN BEIM KLICK AUF "CLEAN&GO DIENSTLEISTUNGEN" ---- */
  var lastWaveTs = 0;
  var brandFxMode = 0;

  function triggerBrandInteraction392(){
    if (reducedMotion) return;
    var now = Date.now();
    if (now - lastWaveTs < 950) return;
    lastWaveTs = now;

    var mode = brandFxMode;
    brandFxMode = (brandFxMode + 1) % 3;

    var logoWrap = document.querySelector("#cgHeader .brand-logo-wrap");
    var originX = 40, originY = 28;
    if (logoWrap) {
      var lr = logoWrap.getBoundingClientRect();
      if (lr.width > 0) {
        originX = lr.left + lr.width * 0.5;
        originY = lr.top + lr.height * 0.5;
      }
      logoWrap.classList.remove("cg-v391-brand-pulse");
      void logoWrap.offsetWidth;
      logoWrap.classList.add("cg-v391-brand-pulse");
      setTimeout(function(){ logoWrap.classList.remove("cg-v391-brand-pulse"); }, 780);
    }

    var old = document.getElementById("cgV391BrandWaveStage");
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var stage = document.createElement("div");
    stage.id = "cgV391BrandWaveStage";
    stage.setAttribute("aria-hidden", "true");
    var isMob = window.innerWidth <= 768;

    if (mode === 0) {
      /* Effekt 1: Gold- & Frische-Glanzwelle */
      var beam = document.createElement("div");
      beam.className = "cg-v391-wave-beam";
      stage.appendChild(beam);
      var c1 = isMob ? 16 : 24;
      for (var i = 0; i < c1; i++) {
        var sp = document.createElement("span");
        var isGold = (i % 2 === 0);
        var sz = isGold ? (6 + (i % 5) * 2.2) : (7 + (i % 4) * 2.8);
        sp.className = "cg-v391-spark " + (isGold ? "is-gold" : "is-bubble");
        sp.style.width = sz + "px";
        sp.style.height = sz + "px";
        sp.style.left = (4 + ((i * 37) % 92)) + "%";
        sp.style.top = (14 + ((i * 23) % 66)) + "%";
        sp.style.setProperty("--cg391-dx", (((i % 5) - 2) * 16) + "px");
        sp.style.setProperty("--cg391-dur", (0.78 + (i % 4) * 0.14).toFixed(2) + "s");
        sp.style.setProperty("--cg391-del", ((i % 7) * 0.045).toFixed(3) + "s");
        stage.appendChild(sp);
      }
    } else if (mode === 1) {
      /* Effekt 2: Gold- & Rubin-Sternenregen */
      var c2 = isMob ? 18 : 28;
      for (var j = 0; j < c2; j++) {
        var st = document.createElement("span");
        var sSz = 10 + (j % 4) * 4;
        st.className = "cg-v392-star" + (j % 4 === 0 ? " is-ruby" : "");
        st.style.width = sSz + "px";
        st.style.height = sSz + "px";
        st.style.left = (6 + ((j * 29) % 88)) + "%";
        st.style.top = (6 + ((j * 17) % 30)) + "%";
        st.style.setProperty("--cg392-sx", (((j % 5) - 2) * 18) + "px");
        st.style.setProperty("--cg392-ex", (((j % 7) - 3) * 26) + "px");
        st.style.setProperty("--cg392-ey", (120 + (j % 5) * 42) + "px");
        st.style.setProperty("--cg392-dur", (0.85 + (j % 4) * 0.16).toFixed(2) + "s");
        st.style.setProperty("--cg392-del", ((j % 8) * 0.04).toFixed(3) + "s");
        stage.appendChild(st);
      }
    } else {
      /* Effekt 3: Gold-Prismen-Aura vom Logo + seidige Frische-Blasen */
      for (var a = 0; a < 2; a++) {
        var ring = document.createElement("span");
        ring.className = "cg-v392-aura";
        ring.style.left = originX + "px";
        ring.style.top = originY + "px";
        ring.style.setProperty("--cg392-del", (a * 0.18).toFixed(2) + "s");
        stage.appendChild(ring);
      }
      var c3 = isMob ? 16 : 26;
      for (var b = 0; b < c3; b++) {
        var bub = document.createElement("span");
        var bSz = 9 + (b % 5) * 4.5;
        bub.className = "cg-v392-fbubble";
        bub.style.width = bSz + "px";
        bub.style.height = bSz + "px";
        bub.style.left = (5 + ((b * 31) % 90)) + "%";
        bub.style.top = (28 + ((b * 19) % 62)) + "%";
        bub.style.setProperty("--cg392-bx", (((b % 5) - 2) * 20) + "px");
        bub.style.setProperty("--cg392-dur", (0.95 + (b % 4) * 0.16).toFixed(2) + "s");
        bub.style.setProperty("--cg392-del", ((b % 7) * 0.05).toFixed(3) + "s");
        stage.appendChild(bub);
      }
    }

    document.body.appendChild(stage);
    setTimeout(function(){
      if (stage && stage.parentNode) stage.parentNode.removeChild(stage);
    }, 1600);
  }

  document.addEventListener("click", function(ev){
    var bt = ev.target && ev.target.closest ? ev.target.closest("#cgHeader .brand-text") : null;
    if (!bt) return;
    triggerBrandInteraction392();
  }, true);

  /* ---- 2) PRO-FEUERWERK FUER SILVESTER-BANNER (DUNKEL- & HELLMODUS-OPTIMIERT!) ---- */
  var fwCanvas = null, fwCtx = null, fwRaf = 0, fwRunning = false;
  var fwParticles = [], fwRockets = [], fwFlashes = [], fwLastLaunch = 0, fwLastTs = 0;

  var FW_PALETTES_DARK = [
    ["#fffbeb", "#fde68a", "#f59e0b"],
    ["#fff1f2", "#fb7185", "#ef4444"],
    ["#fef3c7", "#facc15", "#fb923c"],
    ["#e0f2fe", "#38bdf8", "#818cf8"],
    ["#ecfdf5", "#6ee7b7", "#fde68a"]
  ];
  /* Edel-Kontrastpalette fuer Hellmodus (deutlich sichtbar auf Weiss, nicht knallig/uebertrieben) */
  var FW_PALETTES_LIGHT = [
    ["#92400e", "#d97706", "#b45309"],
    ["#9f1239", "#e11d48", "#dc2626"],
    ["#1e40af", "#2563eb", "#0284c7"],
    ["#065f46", "#059669", "#b45309"],
    ["#6b21a8", "#b45309", "#db2777"]
  ];

  function getFwPalettes393(){
    return isLightTheme393() ? FW_PALETTES_LIGHT : FW_PALETTES_DARK;
  }

  function resizeFwCanvas(){
    if (!fwCanvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = fwCanvas.clientWidth || window.innerWidth;
    var h = fwCanvas.clientHeight || window.innerHeight;
    fwCanvas.width = Math.max(1, Math.floor(w * dpr));
    fwCanvas.height = Math.max(1, Math.floor(h * dpr));
    if (fwCtx) fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnFwRocket(w, h){
    var pals = getFwPalettes393();
    var pal = pals[Math.floor(Math.random() * pals.length)];
    fwRockets.push({
      x: w * (0.12 + Math.random() * 0.76),
      y: h + 10,
      vx: (Math.random() - 0.5) * 1.5,
      vy: -(7.2 + Math.random() * 3.4),
      targetY: h * (0.12 + Math.random() * 0.34),
      pal: pal,
      trail: []
    });
  }

  function burstFw(x, y, pal){
    var isMob = window.innerWidth <= 768;
    var isLight = isLightTheme393();
    var style = Math.floor(Math.random() * 3);
    fwFlashes.push({ x: x, y: y, r: isMob ? 34 : 50, life: 1, color: pal[1] });

    if (style === 0) {
      var nOut = isMob ? 26 : 38;
      var nIn  = isMob ? 14 : 20;
      for (var i = 0; i < nOut; i++) {
        var ang = (Math.PI * 2 * i) / nOut + (Math.random() - 0.5) * 0.14;
        var spd = (isMob ? 2.6 : 3.4) + Math.random() * 1.4;
        fwParticles.push({
          x: x, y: y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          life: 1, decay: 0.012 + Math.random() * 0.008, drag: 0.975, grav: 0.036,
          size: 1.7 + Math.random() * 1.1, color: pal[i % 2 === 0 ? 1 : 2],
          twinkle: true, trail: []
        });
      }
      for (var k = 0; k < nIn; k++) {
        var a2 = (Math.PI * 2 * k) / nIn;
        var s2 = (isMob ? 1.4 : 1.9) + Math.random() * 0.6;
        fwParticles.push({
          x: x, y: y, vx: Math.cos(a2) * s2, vy: Math.sin(a2) * s2,
          life: 1, decay: 0.015 + Math.random() * 0.008, drag: 0.978, grav: 0.03,
          size: 1.5, color: pal[0], twinkle: false, trail: []
        });
      }
    } else if (style === 1) {
      var nW = isMob ? 28 : 42;
      for (var w = 0; w < nW; w++) {
        var aw = (Math.PI * 2 * w) / nW + (Math.random() - 0.5) * 0.25;
        var sw = 1.2 + Math.random() * (isMob ? 2.8 : 3.6);
        var wCol = isLight
          ? (w % 3 === 0 ? "#92400e" : "#d97706")
          : (w % 3 === 0 ? "#fffbeb" : "#fde68a");
        fwParticles.push({
          x: x, y: y, vx: Math.cos(aw) * sw, vy: Math.sin(aw) * sw - 0.35,
          life: 1, decay: 0.009 + Math.random() * 0.006, drag: 0.986, grav: 0.052,
          size: 1.6 + Math.random() * 0.9, color: wCol,
          twinkle: true, trail: []
        });
      }
    } else {
      var nC = isMob ? 30 : 46;
      for (var c = 0; c < nC; c++) {
        var ac = Math.random() * Math.PI * 2;
        var sc = 1.1 + Math.random() * (isMob ? 3.2 : 4.2);
        fwParticles.push({
          x: x, y: y, vx: Math.cos(ac) * sc, vy: Math.sin(ac) * sc,
          life: 1, decay: 0.011 + Math.random() * 0.010, drag: 0.972, grav: 0.04,
          size: 1.5 + Math.random() * 1.4, color: pal[c % pal.length],
          twinkle: (c % 2 === 0), trail: []
        });
      }
    }
  }

  function fwLoop(ts){
    if (!fwRunning || !fwCanvas || !fwCtx) return;
    fwRaf = requestAnimationFrame(fwLoop);
    var dt = Math.min(36, ts - (fwLastTs || ts)) / 16.67;
    fwLastTs = ts;
    var w = fwCanvas.clientWidth || window.innerWidth;
    var h = fwCanvas.clientHeight || window.innerHeight;
    var isLight = isLightTheme393();

    fwCtx.clearRect(0, 0, w, h);

    var interval = window.innerWidth <= 768 ? 760 : 580;
    if (ts - fwLastLaunch > interval) {
      fwLastLaunch = ts;
      spawnFwRocket(w, h);
      if (Math.random() < 0.42) spawnFwRocket(w, h);
    }

    for (var f = fwFlashes.length - 1; f >= 0; f--) {
      var fl = fwFlashes[f];
      fl.life -= 0.065 * dt;
      if (fl.life <= 0) { fwFlashes.splice(f, 1); continue; }
      var rad = fl.r * (1.25 - fl.life * 0.35);
      var grad = fwCtx.createRadialGradient(fl.x, fl.y, 1, fl.x, fl.y, rad);
      grad.addColorStop(0, fl.color);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      fwCtx.save();
      fwCtx.globalAlpha = fl.life * (isLight ? 0.22 : 0.36);
      fwCtx.fillStyle = grad;
      fwCtx.beginPath();
      fwCtx.arc(fl.x, fl.y, rad, 0, Math.PI * 2);
      fwCtx.fill();
      fwCtx.restore();
    }

    for (var r = fwRockets.length - 1; r >= 0; r--) {
      var rk = fwRockets[r];
      rk.trail.push({ x: rk.x, y: rk.y });
      if (rk.trail.length > 7) rk.trail.shift();
      rk.x += rk.vx * dt;
      rk.y += rk.vy * dt;
      rk.vy += 0.065 * dt;

      if (rk.trail.length > 1) {
        fwCtx.beginPath();
        fwCtx.moveTo(rk.trail[0].x, rk.trail[0].y);
        for (var ti = 1; ti < rk.trail.length; ti++) fwCtx.lineTo(rk.trail[ti].x, rk.trail[ti].y);
        fwCtx.strokeStyle = rk.pal[1];
        fwCtx.globalAlpha = isLight ? 0.72 : 0.55;
        fwCtx.lineWidth = isLight ? 2.2 : 2;
        fwCtx.stroke();
      }
      fwCtx.globalAlpha = 0.95;
      fwCtx.beginPath();
      fwCtx.arc(rk.x, rk.y, isLight ? 2.5 : 2.3, 0, Math.PI * 2);
      fwCtx.fillStyle = isLight ? rk.pal[0] : "#fffbeb";
      fwCtx.fill();

      if (rk.y <= rk.targetY || rk.vy >= -0.7) {
        burstFw(rk.x, rk.y, rk.pal);
        fwRockets.splice(r, 1);
      }
    }

    for (var p = fwParticles.length - 1; p >= 0; p--) {
      var pt = fwParticles[p];
      pt.trail.push({ x: pt.x, y: pt.y });
      if (pt.trail.length > 5) pt.trail.shift();

      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= Math.pow(pt.drag, dt);
      pt.vy = pt.vy * Math.pow(pt.drag, dt) + pt.grav * dt;
      pt.life -= pt.decay * dt;
      if (pt.life <= 0) {
        fwParticles.splice(p, 1);
        continue;
      }

      var alpha = Math.max(0, Math.min(1, pt.life));
      if (pt.twinkle && pt.life < 0.45 && Math.sin(ts * 0.045 + p) < 0) alpha *= 0.28;

      if (pt.trail.length > 1) {
        fwCtx.beginPath();
        fwCtx.moveTo(pt.trail[0].x, pt.trail[0].y);
        for (var k = 1; k < pt.trail.length; k++) fwCtx.lineTo(pt.trail[k].x, pt.trail[k].y);
        fwCtx.strokeStyle = pt.color;
        fwCtx.globalAlpha = alpha * (isLight ? 0.64 : 0.48);
        fwCtx.lineWidth = Math.max(isLight ? 1.2 : 0.9, pt.size * (isLight ? 0.85 : 0.72));
        fwCtx.lineCap = "round";
        fwCtx.stroke();
      }
      fwCtx.globalAlpha = alpha;
      fwCtx.beginPath();
      fwCtx.arc(pt.x, pt.y, pt.size * (isLight ? 1.08 : 1), 0, Math.PI * 2);
      fwCtx.fillStyle = pt.color;
      fwCtx.fill();
    }
    fwCtx.globalAlpha = 1;
  }

  function startBannerFireworks392(banner){
    if (reducedMotion || fwRunning) return;
    /* v401 Auto-Abschaltung: Feuerwerk laeuft ausschliesslich vom 27.12. bis 02.01. (Berliner Zeit) */
    try {
      var bNow = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Berlin" }));
      var bMo = bNow.getMonth() + 1, bDa = bNow.getDate();
      var isNyeWindow = (bMo === 12 && bDa >= 27) || (bMo === 1 && bDa <= 2);
      if (!isNyeWindow) return;
    } catch (_) {}
    fwRunning = true;
    fwParticles = [];
    fwRockets = [];
    fwFlashes = [];
    fwLastLaunch = 0;
    fwLastTs = 0;

    fwCanvas = document.getElementById("cgV391FwCanvas");
    if (!fwCanvas) {
      fwCanvas = document.createElement("canvas");
      fwCanvas.id = "cgV391FwCanvas";
      fwCanvas.setAttribute("aria-hidden", "true");
    }

    var br = banner ? banner.getBoundingClientRect() : null;
    var isFullOverlay = !!(br && br.width > window.innerWidth * 0.85 && br.height > window.innerHeight * 0.70);
    if (isFullOverlay && banner) {
      fwCanvas.className = "is-inside-banner";
      banner.insertBefore(fwCanvas, banner.firstChild);
      for (var c = 0; c < banner.children.length; c++) {
        var ch = banner.children[c];
        if (ch !== fwCanvas) {
          if (window.getComputedStyle(ch).position === "static") ch.style.position = "relative";
          if (!ch.style.zIndex) ch.style.zIndex = "2";
        }
      }
    } else {
      fwCanvas.className = "";
      var bz = banner ? (parseInt(window.getComputedStyle(banner).zIndex, 10) || 9500) : 9500;
      fwCanvas.style.zIndex = String(Math.max(10, bz - 1));
      document.body.appendChild(fwCanvas);
    }

    fwCtx = fwCanvas.getContext("2d");
    resizeFwCanvas();
    var w = fwCanvas.clientWidth || window.innerWidth;
    var h = fwCanvas.clientHeight || window.innerHeight;
    var pals = getFwPalettes393();
    burstFw(w * 0.26, h * 0.24, pals[0]);
    burstFw(w * 0.74, h * 0.28, pals[1]);
    setTimeout(function(){
      if (fwRunning && fwCanvas) {
        var p2 = getFwPalettes393();
        burstFw((fwCanvas.clientWidth || w) * 0.50, (fwCanvas.clientHeight || h) * 0.20, p2[2]);
      }
    }, 340);
    fwRaf = requestAnimationFrame(fwLoop);
  }

  function stopBannerFireworks392(){
    fwRunning = false;
    if (fwRaf) { cancelAnimationFrame(fwRaf); fwRaf = 0; }
    fwParticles = [];
    fwRockets = [];
    fwFlashes = [];
    if (fwCanvas && fwCanvas.parentNode) fwCanvas.parentNode.removeChild(fwCanvas);
    fwCanvas = null;
    fwCtx = null;
  }

  function bindHolidayBannerObserver392(){
    var banner = document.getElementById("cgBerlinHolidayBanner");
    if (!banner || banner.dataset.cgV392FwWatched === "1") return;
    banner.dataset.cgV392FwWatched = "1";
    function syncFw(){
      if (banner.classList.contains("is-open")) startBannerFireworks392(banner);
      else stopBannerFireworks392();
    }
    syncFw();
    try {
      new MutationObserver(syncFw).observe(banner, { attributes: true, attributeFilter: ["class"] });
    } catch (_) {}
  }

  /* ---- 3) STRENG GETRENNTER MOBIL-LOGIN (5x FOOTER-MARKE = MITARBEITER | 7x COPYRIGHT = SUPERVISOR) ---- */
  var wTapCnt = 0, wTapTmr = 0;
  var sTapCnt = 0, sTapTmr = 0;

  document.addEventListener("click", function(ev){
    var target = ev.target;
    if (!target || !target.closest) return;

    var cpEl = target.closest("#cgSecretTrigger, [data-edit-id='footer-copyright']");
    if (cpEl) {
      ev.stopImmediatePropagation();
      sTapCnt++;
      clearTimeout(sTapTmr);
      if (sTapCnt >= 7) {
        sTapCnt = 0;
        if (typeof window.__cgV242OpenSupervisorLogin === "function") {
          window.__cgV242OpenSupervisorLogin();
        }
      } else {
        sTapTmr = setTimeout(function(){ sTapCnt = 0; }, 2600);
      }
      return;
    }

    var fbEl = target.closest("footer.site-footer .footer-brand-row");
    if (fbEl) {
      wTapCnt++;
      clearTimeout(wTapTmr);
      if (wTapCnt >= 5) {
        wTapCnt = 0;
        if (typeof window.__cgV242OpenWorkerLogin === "function") {
          window.__cgV242OpenWorkerLogin();
        }
      } else {
        wTapTmr = setTimeout(function(){ wTapCnt = 0; }, 2200);
      }
    }
  }, true);

  /* ---- 4) EXAKTE VISUALVIEWPORT-HOEHE + KOMPAKTE ZENTRIERTE MOBIL-FENSTER + SCROLL-LOCK ---- */
  var MODAL_SELS_392 = [
    "#cgV323ApptModal.is-open",
    "#cgApptModal.is-open",
    "#cgWorkerProModal.is-open",
    "#cgCarpetSketchModal.is-open",
    "#cgWpPngModal.is-open",
    "#cgSupervisorModal.is-open",
    "#cgV242WorkerModal.is-open",
    "#cgV242SupModal.is-open",
    "#cgV387HubOverlay.is-open",
    "#cgCalcPinModal.is-open"
  ];
  var modalLockActive = false;
  var touchStartY = 0;

  function updateVisualVh393(){
    var vh = Math.round(window.visualViewport ? window.visualViewport.height : window.innerHeight);
    if (vh > 180) {
      document.documentElement.style.setProperty("--cg393-vh", vh + "px");
    }
    var kbOpen = (window.innerWidth <= 768 && vh < 480);
    document.documentElement.classList.toggle("cg-v393-kb-open", kbOpen);
  }

  function fitOpenModalViewport393(mod){
    if (!mod || mod.id === "cgBerlinHolidayBanner" || window.innerWidth > 768) return;
    var card = mod.firstElementChild;
    if (!card || card.nodeType !== 1) return;

    var cst = window.getComputedStyle(card);
    if (cst.display === "flex" && cst.flexDirection === "column") {
      var scrollChild = null;
      var bodyCandidate = null;
      for (var i = 0; i < card.children.length; i++) {
        var ch = card.children[i];
        var st = window.getComputedStyle(ch);
        if (st.overflowY === "auto" || st.overflowY === "scroll" || st.overflowY === "overlay") {
          scrollChild = ch;
          break;
        }
        var sig = ((ch.className || "") + " " + (ch.id || "")).toLowerCase();
        if (/body|scroll|content|main|pane|form/.test(sig)) {
          bodyCandidate = ch;
        }
      }
      var targetBody = scrollChild || bodyCandidate;
      if (targetBody) {
        targetBody.style.minHeight = "0";
        targetBody.style.overflowY = "auto";
        targetBody.style.webkitOverflowScrolling = "touch";
      } else {
        card.style.overflowY = "auto";
        card.style.webkitOverflowScrolling = "touch";
      }
    } else {
      card.style.overflowY = "auto";
      card.style.webkitOverflowScrolling = "touch";
    }
  }

  function getActiveVisibleModal392(){
    for (var i = 0; i < MODAL_SELS_392.length; i++) {
      var list = document.querySelectorAll(MODAL_SELS_392[i]);
      for (var j = list.length - 1; j >= 0; j--) {
        var el = list[j];
        if (!el || !el.isConnected) continue;
        var st = window.getComputedStyle(el);
        if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) continue;
        var r = el.getBoundingClientRect();
        if (r.width > 80 && r.height > 80) return el;
      }
    }
    return null;
  }

  function releaseModalLock392(){
    if (modalLockActive) {
      modalLockActive = false;
      document.documentElement.classList.remove("cg-v392-modal-lock");
    }
    var sp = document.getElementById("cgAufbauSplash");
    var splashPlaying = !!(sp && sp.classList.contains("is-playing") && !sp.classList.contains("is-gone"));
    if (!splashPlaying) {
      if (document.body && document.body.style.overflow === "hidden") document.body.style.overflow = "";
      if (document.documentElement.style.overflow === "hidden") document.documentElement.style.overflow = "";
    }
  }

  function syncModalLock392(){
    updateVisualVh393();
    var mod = getActiveVisibleModal392();
    if (mod) {
      if (!modalLockActive) {
        modalLockActive = true;
        document.documentElement.classList.add("cg-v392-modal-lock");
      }
      fitOpenModalViewport393(mod);
      fixCleanyGreetingOneLine392(mod);
    } else {
      releaseModalLock392();
    }
  }

  /* v395: Kein JS touchmove-Blocker mehr -> Pin, Loewen-Tipp, Videos, Fotos & Cleany 100% frei & parallel bedienbar! */

  /* ---- 5) "CLEANYS GRUSS" IM TERMIN-FENSTER GARANTIERT EINZEILIG ---- */
  function fixCleanyGreetingOneLine392(root){
    var scope = root || document.getElementById("cgV323ApptModal") || document.getElementById("cgApptModal");
    if (!scope) return;
    var nodes = scope.querySelectorAll("p, div, span");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || el.children.length > 0) continue;
      var txt = (el.textContent || "").trim();
      if (!txt || txt.length < 24 || txt.length > 140) continue;
      if (!/richtig gute Entscheidung|Gute Wahl!|in besten H\u00E4nden|do\u011Fru karar|best hands|great choice/i.test(txt)) continue;

      if (/Eine richtig gute Entscheidung!\s*Ihre Teppiche sind bei uns in besten H\u00E4nden\.?/i.test(txt)) {
        el.textContent = "Gute Wahl! Ihre Teppiche sind bei uns in besten H\u00E4nden.";
      }
      el.classList.add("cg-v392-cleany-1line");
      el.style.fontSize = "";
      var fs = parseFloat(window.getComputedStyle(el).fontSize) || 12;
      var tries = 0;
      while (el.scrollWidth > el.clientWidth + 1 && fs > 8.6 && tries < 10) {
        fs -= 0.45;
        el.style.fontSize = fs.toFixed(2) + "px";
        tries++;
      }
    }
  }

  function bootV393(){
    updateVisualVh393();
    bindHolidayBannerObserver392();
    syncModalLock392();
    setTimeout(function(){ updateVisualVh393(); bindHolidayBannerObserver392(); syncModalLock392(); }, 650);
    setTimeout(function(){ updateVisualVh393(); bindHolidayBannerObserver392(); syncModalLock392(); }, 1800);

    var watchedModIds = {};
    function attachModalClassWatchers397(){
      var ids = ["cgV323ApptModal","cgApptModal","cgWorkerProModal","cgCarpetSketchModal","cgWpPngModal","cgSupervisorModal","cgV242WorkerModal","cgV242SupModal","cgV387HubOverlay","cgCalcPinModal"];
      for (var i = 0; i < ids.length; i++) {
        var el = document.getElementById(ids[i]);
        if (!el || watchedModIds[ids[i]]) continue;
        watchedModIds[ids[i]] = true;
        try {
          new MutationObserver(function(){ setTimeout(syncModalLock392, 30); })
            .observe(el, { attributes: true, attributeFilter: ["class"] });
        } catch (_) {}
      }
    }
    attachModalClassWatchers397();
    try {
      new MutationObserver(function(){ attachModalClassWatchers397(); setTimeout(syncModalLock392, 40); })
        .observe(document.body, { childList: true, subtree: false });
    } catch (_) {}

    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", function(){
        updateVisualVh393();
        var mod = getActiveVisibleModal392();
        if (mod) fitOpenModalViewport393(mod);
      }, { passive: true });
    }
    window.addEventListener("resize", function(){
      updateVisualVh393();
      if (fwRunning) resizeFwCanvas();
      var mod = getActiveVisibleModal392();
      if (mod) {
        fitOpenModalViewport393(mod);
        fixCleanyGreetingOneLine392(mod);
      }
    }, { passive: true });
    window.addEventListener("orientationchange", function(){
      setTimeout(function(){
        updateVisualVh393();
        var mod = getActiveVisibleModal392();
        if (mod) fitOpenModalViewport393(mod);
      }, 180);
    }, { passive: true });

    document.addEventListener("click", function(){ setTimeout(syncModalLock392, 80); }, true);
    document.addEventListener("keydown", function(ev){
      if (ev.key === "Escape") setTimeout(syncModalLock392, 80);
    }, true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV393);
  else bootV393();
})();

/* ============================================================================
   MODUL 11 (v397 - ZERO FREEZE / ZERO INFINITE LOOP):
   1) 1-ZEILEN-TOASTS OHNE MUTATIONOBSERVER (REINES CSS + EINMALIGER showToast-HOOK)
   2) TERMIN- & KUNDENDATENBANK (#cgV323ApptModal): 1-ZEILEN-TOOLBARS (POWER-SVG)
      + KOMPAKTE ZEILEN, NUR DIREKT AUF #cgV323ApptModal BEOBACHTET (NIE document.body!)
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV397CleanDbToastActive) return;
  window.__cgV397CleanDbToastActive = true;

  var PWR_SVG = '<svg class="cg-v394-pwr-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8v8.4"/><path d="M17.8 6.4a8.2 8.2 0 1 1-11.6 0"/></svg>';

  /* ---- 1) TOAST-POSITION & TEXTKUERZUNG (OHNE JEDEN MUTATIONOBSERVER -> 0% FREEZE-RISIKO!) ---- */
  function syncToastTop397(){
    var hdr = document.getElementById("cgHeader");
    var pull = document.getElementById("cgV387HolPull");
    var topPx = 68;
    if (hdr) {
      var hr = hdr.getBoundingClientRect();
      if (hr.height > 20 && hr.bottom > 0) topPx = Math.ceil(hr.bottom + 10);
    }
    if (pull && window.innerWidth <= 768) {
      var pr = pull.getBoundingClientRect();
      if (pr.height > 0 && pr.bottom > 0) topPx = Math.max(topPx, Math.ceil(pr.bottom + 8));
    }
    document.documentElement.style.setProperty("--cg394-toast-top", topPx + "px");
  }

  function shortenToastMsg397(msg){
    if (window.innerWidth > 768 || typeof msg !== "string") return msg;
    return msg
      .replace(/Angemeldet als Clean&Go Mitarbeiter\s*\(PIN aktiv\)/i, "Mitarbeiter angemeldet")
      .replace(/Angemeldet als Clean&Go Supervisor\s*\(PIN aktiv\)/i, "Supervisor angemeldet")
      .replace(/Angemeldet als Clean&Go Admin\s*\(PIN aktiv\)/i, "Supervisor angemeldet")
      .replace(/Angemeldet als Clean&Go Mitarbeiter/i, "Mitarbeiter angemeldet")
      .replace(/Angemeldet als Clean&Go Supervisor/i, "Supervisor angemeldet");
  }

  function hookShowToast397(){
    if (typeof window.showToast === "function" && !window.showToast.__cgV397Wrapped) {
      var orig = window.showToast;
      var wrapped = function(txt, warn){
        syncToastTop397();
        return orig.call(this, shortenToastMsg397(txt), warn);
      };
      wrapped.__cgV397Wrapped = true;
      window.showToast = wrapped;
    }
  }

  /* ---- 2) TERMIN- & KUNDENDATENBANK (#cgV323ApptModal): 1-ZEILEN-TOOLBARS & KOMPAKTE ZEILEN ---- */
  function makePowerLogoutBtn397(btn){
    if (!btn || btn.dataset.cgV394Pwr === "1") return;
    btn.dataset.cgV394Pwr = "1";
    var orig = (btn.textContent || "Abmelden").trim();
    if (!btn.getAttribute("title")) btn.setAttribute("title", orig);
    btn.setAttribute("aria-label", orig);
    btn.classList.add("cg-v394-pwr-btn", "cg-v394-ico-only");
    btn.innerHTML = PWR_SVG;
  }

  function unifyToolbarRow397(logoutBtnId){
    if (window.innerWidth > 768) return;
    var outBtn = document.getElementById(logoutBtnId);
    if (!outBtn) return;

    var rowB = outBtn.parentElement;
    if (!rowB || rowB.nodeType !== 1) return;

    var rowA = rowB.previousElementSibling;
    var targetRow = rowB;
    if (rowA && rowA.nodeType === 1 && !rowA.querySelector("input, textarea, select") && rowA.querySelectorAll("button").length >= 2) {
      var btnsB = Array.prototype.slice.call(rowB.querySelectorAll(":scope > button"));
      for (var i = 0; i < btnsB.length; i++) rowA.appendChild(btnsB[i]);
      rowB.classList.add("cg-v394-tbar-hidden");
      targetRow = rowA;
    }

    targetRow.classList.add("cg-v394-tbar-1line");
    var allBtns = targetRow.querySelectorAll(":scope > button");
    for (var j = 0; j < allBtns.length; j++) {
      var b = allBtns[j];
      var txt = (b.textContent || "").trim();
      if (b.id === logoutBtnId) {
        makePowerLogoutBtn397(b);
        continue;
      }
      if (!txt || txt.length <= 2) {
        b.classList.add("cg-v394-ico-only");
        continue;
      }
      if (/Aktuellen Kunden speichern/i.test(txt)) {
        b.textContent = "+ Speichern";
        b.setAttribute("title", txt);
      } else if (/^Erledigt\s*\((\d+)\)$/i.test(txt)) {
        var m = txt.match(/\((\d+)\)/);
        b.textContent = "Erl.(" + (m ? m[1] : "0") + ")";
        b.setAttribute("title", txt);
      } else if (/^Alle\s*\((\d+)\)$/i.test(txt)) {
        var m2 = txt.match(/\((\d+)\)/);
        b.textContent = "Alle(" + (m2 ? m2[1] : "0") + ")";
      }
    }
  }

  function cleanAppointmentTimeEmoji397(){
    if (window.innerWidth > 768) return;
    var pane = document.getElementById("cgV326SavedPane");
    if (!pane) return;
    var times = pane.querySelectorAll(".cg-v361-time");
    for (var i = 0; i < times.length; i++) {
      var el = times[i];
      if (!el || el.dataset.cgV395Clean === "1") continue;
      var txt = (el.textContent || "").trim();
      var cleaned = txt.replace(/^(?:\uD83D[\uDD50-\uDD67]|[\u23F0\u23F1\uFE0F\s])+/, "").trim();
      if (cleaned && cleaned !== txt) el.textContent = cleaned;
      el.dataset.cgV395Clean = "1";
    }
  }

  function compactCustomerRows397(){
    if (window.innerWidth > 768) return;
    var outBtn = document.getElementById("cgV327CustOut");
    if (!outBtn) return;
    var pane = outBtn.closest("[id]") || outBtn.parentElement.parentElement;
    if (!pane) return;
    var cards = pane.querySelectorAll("div");
    for (var i = 0; i < cards.length; i++) {
      var row = cards[i];
      if (!row || row.dataset.cgV394CustDone === "1") continue;
      if (row.closest("#cgV326SavedPane")) continue;
      if (row.children.length !== 2) continue;
      var c0 = row.children[0], c1 = row.children[1];
      if (!c0 || !c1 || c0.tagName === "BUTTON" || c1.tagName === "BUTTON") continue;
      if (c1.querySelectorAll("button").length >= 2 && c0.querySelectorAll("button").length === 0) {
        row.classList.add("cg-v394-cust-head");
        c0.classList.add("cg-v394-cust-info");
        c1.classList.add("cg-v394-cust-acts");
        row.dataset.cgV394CustDone = "1";
      }
    }
  }

  var dbRaf = 0;
  var inDbPolish = false;
  function scheduleDbPolish397(){
    if (dbRaf) return;
    dbRaf = setTimeout(function(){
      dbRaf = 0;
      if (inDbPolish || window.innerWidth > 768) return;
      var modal = document.getElementById("cgV323ApptModal");
      if (!modal || !modal.classList.contains("is-open")) return;
      inDbPolish = true;
      try {
        unifyToolbarRow397("cgV327CustOut");
        unifyToolbarRow397("cgV326DbLogout");
        cleanAppointmentTimeEmoji397();
        compactCustomerRows397();
      } catch (_) {}
      inDbPolish = false;
    }, 60);
  }

  function bindApptModalObserver397(){
    var modal = document.getElementById("cgV323ApptModal");
    if (!modal || modal.dataset.cgV397Obs === "1") return;
    modal.dataset.cgV397Obs = "1";
    try {
      new MutationObserver(function(){
        if (!inDbPolish) scheduleDbPolish397();
      }).observe(modal, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    } catch (_) {}
  }

  function bootV397(){
    syncToastTop397();
    hookShowToast397();
    bindApptModalObserver397();
    setTimeout(function(){ syncToastTop397(); hookShowToast397(); bindApptModalObserver397(); }, 600);
    setTimeout(function(){ hookShowToast397(); bindApptModalObserver397(); }, 2000);

    window.addEventListener("resize", function(){
      syncToastTop397();
      scheduleDbPolish397();
    }, { passive: true });
    document.addEventListener("click", function(ev){
      if (!ev.target || !ev.target.closest) return;
      if (ev.target.closest("#cgV387HolPull, #cgBerlinHolidayTopBar")) setTimeout(syncToastTop397, 80);
      if (ev.target.closest("#cgV323ApptModal, #cgWorkerProModal")) {
        setTimeout(function(){ bindApptModalObserver397(); scheduleDbPolish397(); }, 90);
      }
    }, true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV397);
  else bootV397();
})();

/* ============================================================================
   MODUL 12 (v398 - KONSOLIDIERUNG & AKKU-SCHUTZ):
   1) Tab-Pause (document.hidden -> Animationen ruhen, 0% Hintergrund-Akku)
   2) Dynamische Header-Unterkante (--cg-hdr-bottom) fuer ruhige, ueberlappungsfreie Abstaende
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV398StabilityCoreActive) return;
  window.__cgV398StabilityCoreActive = true;

  function syncHeaderMetrics398(){
    try {
      var hdr = document.getElementById("cgHeader");
      var topBar = document.getElementById("cgBerlinHolidayTopBar");
      var btm = 60;
      if (hdr) {
        var r = hdr.getBoundingClientRect();
        if (r.height > 20 && r.bottom > 0) btm = Math.ceil(r.bottom);
      }
      if (topBar && window.getComputedStyle(topBar).display !== "none") {
        var tr = topBar.getBoundingClientRect();
        if (tr.height > 0 && tr.bottom > btm) btm = Math.ceil(tr.bottom);
      }
      document.documentElement.style.setProperty("--cg-hdr-bottom", btm + "px");
    } catch (_) {}
  }

  function syncVisibility398(){
    document.documentElement.classList.toggle("cg-v398-tab-hidden", !!document.hidden);
  }

  document.addEventListener("visibilitychange", syncVisibility398);
  window.addEventListener("resize", syncHeaderMetrics398, { passive: true });
  document.addEventListener("click", function(ev){
    if (ev.target && ev.target.closest && ev.target.closest("#cgV387HolPull, #cgBerlinHolidayTopBar")) {
      setTimeout(syncHeaderMetrics398, 120);
    }
  }, true);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function(){ syncVisibility398(); syncHeaderMetrics398(); });
  } else {
    syncVisibility398();
    syncHeaderMetrics398();
  }
  setTimeout(syncHeaderMetrics398, 800);
})();

/* ============================================================================
   MODUL 13 (v400): TEXTKNOTEN-SICHERER COPYRIGHT-2027 SYNC
   Ersetzt "2026" gezielt in Textknoten (bewahrt goldenes ©-Badge!) + bei Sprachwechsel.
   ============================================================================ */
(function(){
  "use strict";
  function replaceYearInTextNodes(root){
    if (!root) return;
    var nodes = root.childNodes;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.nodeType === 3) {
        if (n.nodeValue && /\b2026\b/.test(n.nodeValue)) {
          n.nodeValue = n.nodeValue.replace(/\b2026\b/g, "2027");
        }
      } else if (n.nodeType === 1) {
        replaceYearInTextNodes(n);
      }
    }
  }

  function syncCopyright2027(){
    try {
      var targets = document.querySelectorAll('#cgSecretTrigger, [data-bind="copyrightText"], [data-edit-id="footer-copyright"]');
      for (var i = 0; i < targets.length; i++) replaceYearInTextNodes(targets[i]);

      var inp = document.getElementById("setCopyright");
      if (inp && typeof inp.value === "string" && /\b2026\b/.test(inp.value)) {
        inp.value = inp.value.replace(/\b2026\b/g, "2027");
      }
      if (inp && typeof inp.placeholder === "string" && /\b2026\b/.test(inp.placeholder)) {
        inp.placeholder = inp.placeholder.replace(/\b2026\b/g, "2027");
      }
    } catch (_) {}
  }

  function bootCp400(){
    syncCopyright2027();
    setTimeout(syncCopyright2027, 250);
    setTimeout(syncCopyright2027, 900);
    setTimeout(syncCopyright2027, 2200);
    try {
      new MutationObserver(function(){ setTimeout(syncCopyright2027, 60); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    } catch (_) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootCp400);
  else bootCp400();
})();

/* ============================================================================
   MODUL 14 (v401): FEIERTAGS-PULL-PFEIL AUTO-AUSBLENDEN AUSSERHALB VON FEIERTAGEN
   ============================================================================ */
(function(){
  "use strict";
  function syncHolPullAutoHide401(){
    try {
      var pull = document.getElementById("cgV387HolPull");
      if (!pull) return;
      var topBar = document.getElementById("cgBerlinHolidayTopBar");
      if (!topBar) {
        pull.style.display = "none";
      } else {
        pull.style.display = "";
      }
    } catch (_) {}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function(){
      setTimeout(syncHolPullAutoHide401, 400);
      setTimeout(syncHolPullAutoHide401, 1600);
      setTimeout(syncHolPullAutoHide401, 3500);
    });
  } else {
    setTimeout(syncHolPullAutoHide401, 400);
    setTimeout(syncHolPullAutoHide401, 1600);
  }
})();

/* ============================================================================
   MODUL 15 (v405 - ETAPPE 2: STABILITAET, FEHLER-RESILIENZ & MITTERNACHTS-AUTOMATIK)
   1) Globaler Promise-/Error-Schutz (verhindert eingefrorenes UI bei Drittanbieter-Ausfall)
   2) localStorage Quota-Schutz (raeumt im Notfall nur temporaere Caches frei, nie Kundendaten)
   3) Berliner Tageswechsel-Watcher (aktualisiert Kalender/Feiertage/Feuerwerk ueber Mitternacht)
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV405StabilityGuardActive) return;
  window.__cgV405StabilityGuardActive = true;

  /* 1) Unbehandelte Promise-Rejections sauber abfangen */
  window.addEventListener("unhandledrejection", function(ev){
    try {
      var msg = String((ev && ev.reason && (ev.reason.message || ev.reason)) || "");
      if (/AbortError|Failed to fetch|NetworkError|Load failed/i.test(msg)) {
        ev.preventDefault();
      }
    } catch (_) {}
  });

  /* 2) localStorage Quota-Schutz (z. B. Safari Privat-Modus oder voller Speicher) */
  try {
    var origSetItem = Storage.prototype.setItem;
    if (origSetItem && !origSetItem.__cgV405Safe) {
      var safeSetItem = function(key, val){
        try {
          return origSetItem.call(this, key, val);
        } catch (err) {
          if (err && (err.name === "QuotaExceededError" || err.code === 22 || err.code === 1014)) {
            try {
              var tempKeys = ["cg_v387_berlin_weather", "cg_weather_cache", "cg_smartposter_cache"];
              for (var i = 0; i < tempKeys.length; i++) {
                if (tempKeys[i] !== key) this.removeItem(tempKeys[i]);
              }
              return origSetItem.call(this, key, val);
            } catch (_) {}
          }
        }
      };
      safeSetItem.__cgV405Safe = true;
      Storage.prototype.setItem = safeSetItem;
    }
  } catch (_) {}

  /* 3) Berliner Mitternachts- & Tageswechsel-Automatik (pausiert im Hintergrund-Tab) */
  function getBerlinDateIso405(){
    try {
      var d = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Berlin" }));
      return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    } catch (_) {
      var n = new Date();
      return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0");
    }
  }

  var lastBerlinDay = getBerlinDateIso405();
  setInterval(function(){
    if (document.hidden) return;
    var curDay = getBerlinDateIso405();
    if (curDay === lastBerlinDay) return;
    lastBerlinDay = curDay;

    /* Feuerwerk sofort entfernen, falls Silvester/Neujahrs-Fenster (27.12.-02.01.) abgelaufen ist */
    try {
      var p = curDay.split("-");
      var mo = parseInt(p[1], 10), da = parseInt(p[2], 10);
      var inNye = (mo === 12 && da >= 27) || (mo === 1 && da <= 2);
      if (!inNye) {
        var fwC = document.getElementById("cgV391FwCanvas");
        if (fwC && fwC.parentNode) fwC.parentNode.removeChild(fwC);
      }
    } catch (_) {}

    /* Resize-Event triggert Kalender- & Header-Neuberechnung ohne Seiten-Reload */
    try { window.dispatchEvent(new Event("resize")); } catch (_) {}
  }, 60000);
})();

/* ============================================================================
   MODUL 16 (v406 - ETAPPE 3: MOBILE UX HELPER - TASTATUR-FOKUS & MODAL-LOCK)
   1) Scrollt fokussierte Eingabefelder am Handy sanft ueber die Tastatur
   2) Verhindert Hintergrund-Durchscrollen bei offenen Modals (leichtgewichtig)
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV406MobileUxActive) return;
  window.__cgV406MobileUxActive = true;

  var isCoarse = false;
  try { isCoarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches; } catch (_) {}

  /* 1) Eingabefeld bei Tastatur-Fokus am Handy sanft ins Blickfeld schieben */
  document.addEventListener("focusin", function(ev){
    if (!isCoarse && (window.innerWidth || 1024) > 768) return;
    var el = ev.target;
    if (!el || !/^(INPUT|TEXTAREA|SELECT)$/i.test(el.tagName)) return;
    if (el.type === "checkbox" || el.type === "radio" || el.type === "range" || el.type === "hidden") return;
    setTimeout(function(){
      try {
        if (document.activeElement === el && typeof el.scrollIntoView === "function") {
          el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
        }
      } catch (_) {}
    }, 260);
  }, true);

  /* 2) Leichtgewichtige Modal-Lock-Klasse synchronisieren */
  function syncModalLock406(){
    try {
      var openMod = document.querySelector("#cgV387HubOverlay.is-open, #cgWorkerProModal.is-open, #cgV323ApptModal.is-open, #cgCarpetSketchModal.is-open, #cgSupervisorModal.is-open");
      document.body.classList.toggle("cg-v406-modal-lock", !!openMod);
    } catch (_) {}
  }
  document.addEventListener("click", function(){ setTimeout(syncModalLock406, 80); }, true);
  document.addEventListener("keydown", function(ev){ if (ev.key === "Escape") setTimeout(syncModalLock406, 80); }, true);
})();

/* ============================================================================
   MODUL 17 (v409 - ETAPPE 4: SEO-SPRACHSYNC, BARRIEREFREIHEIT & KONVERSIONS-HYGIENE)
   1) Synchronisiert <title>, Meta-Description & Skip-Link passend zu DE / TR / EN
   2) Setzt fehlende aria-labels & rel="noopener noreferrer" auf externe Links
   3) Synchronisiert aria-expanded bei den Dienstleistungs-Kurzinfos
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV409SeoUxActive) return;
  window.__cgV409SeoUxActive = true;

  var SEO_TR = {
    de: {
      title: "Clean&Go Berlin · Bio-Teppichreinigung & Dienstleistungen",
      desc: "Clean&Go Berlin Dienstleistungen – Bio-Teppichreinigung (Abholung & Lieferung in 1–3 Werktagen), Gartenpflege, Gebäudereinigung, Büroreinigung, Winterdienst & Entrümpelung in Berlin.",
      skip: "Zum Hauptinhalt springen"
    },
    tr: {
      title: "Clean&Go Berlin · Bio Halı Yıkama & Temizlik Hizmetleri",
      desc: "Clean&Go Berlin – Berlin genelinde 1–3 iş gününde alım ve teslimatlı Bio halı yıkama, bahçe bakımı, bina ve ofis temizliği, kış hizmeti ve nakliye.",
      skip: "Ana içeriğe geç"
    },
    en: {
      title: "Clean&Go Berlin · Organic Carpet Cleaning & Services",
      desc: "Clean&Go Berlin – Organic carpet deep-cleaning with 1–3 day pickup & delivery in Berlin, plus garden care, building & office cleaning, winter service and clearance.",
      skip: "Skip to main content"
    }
  };

  function getCurLang409(){
    var raw = (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function")
      ? window.CG_I18N_V190.getLang()
      : (document.documentElement.getAttribute("lang") || "de");
    var lg = String(raw || "de").toLowerCase().slice(0, 2);
    return (lg === "tr" || lg === "en") ? lg : "de";
  }

  function syncSeoAndA11y409(){
    try {
      var lg = getCurLang409();
      var tr = SEO_TR[lg] || SEO_TR.de;
      if (document.title !== tr.title) document.title = tr.title;

      var md = document.querySelector('meta[name="description"]');
      if (md && md.getAttribute("content") !== tr.desc) md.setAttribute("content", tr.desc);

      var sk = document.getElementById("cgSkipToContent");
      if (sk && sk.textContent !== tr.skip) sk.textContent = tr.skip;

      /* Externe target="_blank" Links fuer Sicherheit & Best-Practices-Score absichern */
      var blanks = document.querySelectorAll('a[target="_blank"]');
      for (var i = 0; i < blanks.length; i++) {
        var rel = String(blanks[i].getAttribute("rel") || "");
        if (rel.indexOf("noopener") === -1 || rel.indexOf("noreferrer") === -1) {
          blanks[i].setAttribute("rel", "noopener noreferrer");
        }
      }

      /* Reine Icon-Buttons mit aria-label versehen (falls title vorhanden ist) */
      var btns = document.querySelectorAll("button:not([aria-label])");
      for (var b = 0; b < btns.length; b++) {
        var btn = btns[b];
        if ((btn.textContent || "").trim().length === 0) {
          var ttl = btn.getAttribute("title");
          if (ttl && ttl.trim()) btn.setAttribute("aria-label", ttl.trim());
        }
      }

      /* aria-expanded bei den Dienstleistungs-Info-Buttons synchron halten */
      var infoBtns = document.querySelectorAll("[data-svc-info]");
      for (var s = 0; s < infoBtns.length; s++) {
        var isOpen = infoBtns[s].classList.contains("is-info-open");
        infoBtns[s].setAttribute("aria-expanded", isOpen ? "true" : "false");
      }
    } catch (_) {}
  }

  function boot409(){
    syncSeoAndA11y409();
    setTimeout(syncSeoAndA11y409, 700);
    document.addEventListener("click", function(ev){
      if (ev.target && ev.target.closest && ev.target.closest("[data-svc-info]")) {
        setTimeout(syncSeoAndA11y409, 50);
      }
    }, true);
    try {
      new MutationObserver(function(){ setTimeout(syncSeoAndA11y409, 60); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    } catch (_) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot409);
  else boot409();
})();

/* ============================================================================
   MODUL 18 (v410 - ETAPPE 5: SICHERHEITS- & FIREBASE-SCHNITTSTELLEN-GUARD)
   1) Online-/Offline-Status-Meldung (DE/TR/EN) ueber den bestehenden #cgToast
   2) Verstaendliche Firebase Auth/Firestore-Fehlerbehandlung bei Rechte-/Netzproblemen
   3) Diagnose-Funktion window.CG_INTERFACE_HEALTH() (ohne sensible Schluessel auszugeben)
   ============================================================================ */
(function(){
  "use strict";
  if (window.__cgV410SecurityInterfaceActive) return;
  window.__cgV410SecurityInterfaceActive = true;

  var NET_TR = {
    de: {
      offline: "Offline-Modus aktiv – Cloud-Sync pausiert bis wieder Netz da ist.",
      online:  "Wieder online – Verbindung zu Clean&Go Cloud bereit.",
      denied:  "Zugriff verweigert: Bitte mit berechtigtem Mitarbeiter-Konto anmelden.",
      unavail: "Cloud kurzzeitig nicht erreichbar – Daten bleiben lokal gesichert."
    },
    tr: {
      offline: "Çevrimdışı mod aktif – İnternet gelene kadar bulut senkronizasyonu duraklatıldı.",
      online:  "Tekrar çevrimiçi – Clean&Go bulut bağlantısı hazır.",
      denied:  "Erişim reddedildi: Lütfen yetkili çalışan hesabıyla giriş yapın.",
      unavail: "Bulut geçici olarak ulaşılamıyor – veriler yerel olarak korundu."
    },
    en: {
      offline: "Offline mode active – cloud sync paused until connection returns.",
      online:  "Back online – Clean&Go cloud connection ready.",
      denied:  "Access denied: Please sign in with an authorized staff account.",
      unavail: "Cloud temporarily unreachable – data remains safely stored locally."
    }
  };

  function getLang410(){
    var raw = (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function")
      ? window.CG_I18N_V190.getLang()
      : (document.documentElement.getAttribute("lang") || "de");
    var lg = String(raw || "de").toLowerCase().slice(0, 2);
    return (lg === "tr" || lg === "en") ? lg : "de";
  }

  var toastTmr410 = 0;
  function showNetToast410(msg){
    try {
      var el = document.getElementById("cgToast");
      if (!el || !msg) return;
      el.textContent = msg;
      el.classList.add("show", "is-open", "is-visible");
      clearTimeout(toastTmr410);
      toastTmr410 = setTimeout(function(){
        el.classList.remove("show", "is-open", "is-visible");
      }, 3600);
    } catch (_) {}
  }

  /* 1) Netzwerk-Status fuer Mitarbeiter & Besucher transparent melden */
  window.addEventListener("offline", function(){
    document.documentElement.dataset.cgNet = "offline";
    showNetToast410((NET_TR[getLang410()] || NET_TR.de).offline);
  });
  window.addEventListener("online", function(){
    document.documentElement.dataset.cgNet = "online";
    showNetToast410((NET_TR[getLang410()] || NET_TR.de).online);
  });
  document.documentElement.dataset.cgNet = (navigator.onLine === false) ? "offline" : "online";

  /* 2) Firebase-Schnittstellenfehler sauber abfangen & uebersetzen */
  var lastErrToastTs = 0;
  window.addEventListener("unhandledrejection", function(ev){
    try {
      var r = ev && ev.reason;
      var code = String((r && r.code) || "");
      var msg  = String((r && (r.message || r)) || "");
      var tr   = NET_TR[getLang410()] || NET_TR.de;
      var now  = Date.now();
      if (/permission-denied|unauthenticated/i.test(code + " " + msg)) {
        ev.preventDefault();
        if (now - lastErrToastTs > 4500) { lastErrToastTs = now; showNetToast410(tr.denied); }
      } else if (/unavailable|network-request-failed/i.test(code + " " + msg)) {
        ev.preventDefault();
        if (now - lastErrToastTs > 4500) { lastErrToastTs = now; showNetToast410(tr.unavail); }
      }
    } catch (_) {}
  });

  /* 3) Schlanker Schnittstellen-Gesundheitscheck fuer die Browser-Konsole (keine Secrets!) */
  window.CG_INTERFACE_HEALTH = function(){
    var cfg = window.CG_FIREBASE_CONFIG || {};
    var hasSw = ("serviceWorker" in navigator) && !!navigator.serviceWorker.controller;
    var hasAuth = !!(window.firebase && typeof window.firebase.auth === "function");
    var hasDb   = !!(window.firebase && typeof window.firebase.firestore === "function");
    return {
      release: "v416",
      protocol: location.protocol,
      isSecureContext: !!window.isSecureContext,
      online: navigator.onLine !== false,
      serviceWorkerActive: hasSw,
      serviceWorkerMode: /^(localhost|127\.0\.0\.1|192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/i.test(location.hostname)
        ? "local-bypass (aktiv auf Live-HTTPS)"
        : (hasSw ? "active" : "registering"),
      firebaseProjectConfigured: Boolean(cfg.projectId && cfg.authDomain && cfg.storageBucket),
      firebaseProjectId: cfg.projectId || null,
      firebaseSdkLoaded: hasAuth || hasDb,
      staffDbBridgeReady: !!window.CG_STAFF_DB,
      modules: {
        perf404: !!window.__cgV404PerfCore,
        stability405: !!window.__cgV405StabilityGuardActive,
        mobileUx406: !!window.__cgV406MobileUxActive,
        seoA11y409: !!window.__cgV409SeoUxActive,
        security410: !!window.__cgV410SecurityInterfaceActive,
        timerSpacer411: !!window.__cgV411TimerSpacer
      }
    };
  };
})();