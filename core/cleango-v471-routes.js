/* Clean&Go Berlin - v471 Eigenstaendiger 2-Wagen-Tourenplaner (Abholung & Lieferung)
   - Neuer Button im Terminbereich (#cgV323ApptModal) + Schnellzugriff im Pin-Dock
   - Berechnet automatisch 2 zusammenhaengende Berliner Gebiete (Wagen 1 & Wagen 2)
   - Freier Startpunkt (pro Wagen), fester Endpunkt "Potsdamer Straße 37, 14943 Luckenwalde"
   - Speichert Routen (inkl. Firebase Auto-Sync) & uebernimmt 1:1 fuer die Lieferung
   - DE / TR / EN · Hell & Dunkel · Desktop, S26 Ultra & iPhone 13 Pro */
(function(){
  "use strict";
  if (window.__cgV471RoutesInit) return;
  window.__cgV471RoutesInit = true;

  var STORE_KEY  = "cg_v471_routes_v1";
  var FIXED_DEST = "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde";
  var FIXED_DEST_COORD = [52.0886, 13.1645];

  /* ================= 1) MEHRSPRACHIGKEIT (DE / TR / EN) ================= */
  var I18N = {
    de: {
      openBtn: "\uD83D\uDE90 Tourenplan (2 Wagen)",
      openBtnShort: "\uD83D\uDE90 Touren",
      title: "\uD83D\uDE90 2-Wagen-Tourenplaner (Abholung & Lieferung)",
      sub: "Automatische 2-Bereiche-Aufteilung nach Berliner Bezirken & PLZ",
      tabPickup: "\uD83D\uDE90 Abholung",
      tabDelivery: "\uD83D\uDCE6 Lieferung",
      dayLbl: "Tour-Datum",
      vansLbl: "Fahrzeuge",
      vansAuto: "Auto (ab 2 Stopps: 2 Wagen)",
      vans2: "Immer 2 Wagen",
      vans1: "1 Wagen",
      incPinsLbl: "Auch offene Pin-Entw\u00FCrfe mit Adresse einbeziehen",
      start1Lbl: "Startpunkt Wagen 1",
      start2Lbl: "Startpunkt Wagen 2",
      sameStart: "Gleicher Startpunkt f\u00FCr beide Wagen",
      endLbl: "Fester Endpunkt (gespeichert)",
      calcBtn: "\u26A1 Route automatisch berechnen",
      saveBtn: "\uD83D\uDCBE Route speichern",
      printBtn: "\uD83D\uDDA8\uFE0F Touren drucken",
      closeBtn: "Schlie\u00DFen",
      van1: "Wagen 1",
      van2: "Wagen 2",
      stopsUnit: "Stopps",
      mapsBtn: "\uD83D\uDDFA\uFE0F Komplette Route (Maps)",
      waBtn: "\uD83D\uDCF2 An Fahrer (WhatsApp)",
      moveTo2: "\u21C4 W2",
      moveTo1: "\u21C4 W1",
      emptyDay: "F\u00FCr dieses Datum wurden keine Termine mit Adresse gefunden. W\u00E4hle oben einen Tag mit Terminen oder aktiviere Pin-Entw\u00FCrfe.",
      savedListTitle: "Gespeicherte Touren",
      savedNone: "Noch keine Tour gespeichert.",
      loadBtn: "\u00D6ffnen",
      copyDelivBtn: "\uD83D\uDD01 Als Lieferung \u00FCbernehmen",
      delBtn: "L\u00F6schen",
      delivBanner: "W\u00E4hle unten eine gespeicherte Abhol-Tour und klicke auf \u201EAls Lieferung \u00FCbernehmen\u201C \u2013 beide Wagen liefern dann exakt dieselben Kunden in derselben Reihenfolge aus.",
      savedToast: "\u2705 2-Wagen-Tour gespeichert & synchronisiert!",
      copiedToast: "\uD83D\uDCE6 Abhol-Tour 1:1 als Liefer-Tour \u00FCbernommen!",
      calcedToast: "\u26A1 Route f\u00FCr zusammenh\u00E4ngende Bezirke berechnet!",
      startPresets: [
        { lbl: "Betrieb Luckenwalde", addr: FIXED_DEST },
        { lbl: "Berlin-S\u00FCd (Neuk\u00F6lln)", addr: "Karl-Marx-Stra\u00DFe 100, 12043 Berlin" },
        { lbl: "Berlin-Mitte", addr: "Alexanderplatz 1, 10178 Berlin" },
        { lbl: "Berlin-West (Charlottenburg)", addr: "Kurf\u00FCrstendamm 100, 10709 Berlin" }
      ],
      startTag: "Start",
      endTag: "Ziel",
      daysWithAppts: "Tage mit Terminen:"
    },
    tr: {
      openBtn: "\uD83D\uDE90 Rota Plan\u0131 (2 Ara\u00E7)",
      openBtnShort: "\uD83D\uDE90 Rota",
      title: "\uD83D\uDE90 2 Ara\u00E7l\u0131 Rota Planlay\u0131c\u0131 (Al\u0131m & Teslimat)",
      sub: "Berlin b\u00F6lgeleri ve posta koduna g\u00F6re otomatik 2 b\u00F6lge da\u011F\u0131t\u0131m\u0131",
      tabPickup: "\uD83D\uDE90 Al\u0131m",
      tabDelivery: "\uD83D\uDCE6 Teslimat",
      dayLbl: "Tur Tarihi",
      vansLbl: "Ara\u00E7 Say\u0131s\u0131",
      vansAuto: "Otomatik (2+ durak: 2 Ara\u00E7)",
      vans2: "Her zaman 2 Ara\u00E7",
      vans1: "1 Ara\u00E7",
      incPinsLbl: "Adresli a\u00E7\u0131k Pin taslaklar\u0131n\u0131 da dahil et",
      start1Lbl: "Ba\u015Flang\u0131\u00E7 Ara\u00E7 1",
      start2Lbl: "Ba\u015Flang\u0131\u00E7 Ara\u00E7 2",
      sameStart: "\u0130ki ara\u00E7 i\u00E7in ayn\u0131 ba\u015Flang\u0131\u00E7",
      endLbl: "Sabit Biti\u015F Noktas\u0131 (kay\u0131tl\u0131)",
      calcBtn: "\u26A1 Rotay\u0131 Otomatik Hesapla",
      saveBtn: "\uD83D\uDCBE Rotay\u0131 Kaydet",
      printBtn: "\uD83D\uDDA8\uFE0F Rotalar\u0131 Yazd\u0131r",
      closeBtn: "Kapat",
      van1: "Ara\u00E7 1",
      van2: "Ara\u00E7 2",
      stopsUnit: "Durak",
      mapsBtn: "\uD83D\uDDFA\uFE0F T\u00FCm Rota (Maps)",
      waBtn: "\uD83D\uDCF2 \u015Eof\u00F6re G\u00F6nder (WA)",
      moveTo2: "\u21C4 A2",
      moveTo1: "\u21C4 A1",
      emptyDay: "Bu tarih i\u00E7in adresli randevu bulunamad\u0131. Yukar\u0131dan randevulu bir g\u00FCn se\u00E7in veya Pin taslaklar\u0131n\u0131 a\u00E7\u0131n.",
      savedListTitle: "Kay\u0131tl\u0131 Rotalar",
      savedNone: "Hen\u00FCz kay\u0131tl\u0131 rota yok.",
      loadBtn: "A\u00E7",
      copyDelivBtn: "\uD83D\uDD01 Teslimat Olarak Al",
      delBtn: "Sil",
      delivBanner: "A\u015Fa\u011F\u0131dan kay\u0131tl\u0131 bir al\u0131m rotas\u0131 se\u00E7ip \u201ETeslimat Olarak Al\u201C butonuna bas\u0131n \u2013 ayn\u0131 m\u00FC\u015Fteriler ayn\u0131 s\u0131rayla teslim edilir.",
      savedToast: "\u2705 2 ara\u00E7l\u0131 rota kaydedildi & senkronize edildi!",
      copiedToast: "\uD83D\uDCE6 Al\u0131m rotas\u0131 birebir teslimata aktar\u0131ld\u0131!",
      calcedToast: "\u26A1 Yak\u0131n b\u00F6lgelere g\u00F6re rota hesapland\u0131!",
      startPresets: [
        { lbl: "\u0130\u015Fletme Luckenwalde", addr: FIXED_DEST },
        { lbl: "Berlin-G\u00FCney (Neuk\u00F6lln)", addr: "Karl-Marx-Stra\u00DFe 100, 12043 Berlin" },
        { lbl: "Berlin-Mitte", addr: "Alexanderplatz 1, 10178 Berlin" },
        { lbl: "Berlin-Bat\u0131 (Charlottenburg)", addr: "Kurf\u00FCrstendamm 100, 10709 Berlin" }
      ],
      startTag: "Ba\u015Flang\u0131\u00E7",
      endTag: "Biti\u015F",
      daysWithAppts: "Randevulu g\u00FCnler:"
    },
    en: {
      openBtn: "\uD83D\uDE90 Route Plan (2 Vans)",
      openBtnShort: "\uD83D\uDE90 Routes",
      title: "\uD83D\uDE90 2-Van Route Planner (Pickup & Delivery)",
      sub: "Automatic 2-zone routing by adjacent Berlin districts & ZIP codes",
      tabPickup: "\uD83D\uDE90 Pickup",
      tabDelivery: "\uD83D\uDCE6 Delivery",
      dayLbl: "Tour Date",
      vansLbl: "Vehicles",
      vansAuto: "Auto (2+ stops: 2 Vans)",
      vans2: "Always 2 Vans",
      vans1: "1 Van",
      incPinsLbl: "Also include open Pin drafts with address",
      start1Lbl: "Start Point Van 1",
      start2Lbl: "Start Point Van 2",
      sameStart: "Same start point for both vans",
      endLbl: "Fixed End Point (saved)",
      calcBtn: "\u26A1 Calculate Routes",
      saveBtn: "\uD83D\uDCBE Save Route",
      printBtn: "\uD83D\uDDA8\uFE0F Print Routes",
      closeBtn: "Close",
      van1: "Van 1",
      van2: "Van 2",
      stopsUnit: "Stops",
      mapsBtn: "\uD83D\uDDFA\uFE0F Full Route (Maps)",
      waBtn: "\uD83D\uDCF2 Send to Driver (WA)",
      moveTo2: "\u21C4 V2",
      moveTo1: "\u21C4 V1",
      emptyDay: "No appointments with address found for this date. Pick a date with appointments above or enable Pin drafts.",
      savedListTitle: "Saved Routes",
      savedNone: "No saved routes yet.",
      loadBtn: "Open",
      copyDelivBtn: "\uD83D\uDD01 Copy to Delivery",
      delBtn: "Delete",
      delivBanner: "Select a saved pickup tour below and tap \u201CCopy to Delivery\u201D \u2013 both vans will deliver to the exact same customers in the same order.",
      savedToast: "\u2705 2-van route saved & synced!",
      copiedToast: "\uD83D\uDCE6 Pickup route copied 1:1 to Delivery!",
      calcedToast: "\u26A1 Routes optimized by adjacent districts!",
      startPresets: [
        { lbl: "Depot Luckenwalde", addr: FIXED_DEST },
        { lbl: "Berlin-South (Neuk\u00F6lln)", addr: "Karl-Marx-Stra\u00DFe 100, 12043 Berlin" },
        { lbl: "Berlin-Mitte", addr: "Alexanderplatz 1, 10178 Berlin" },
        { lbl: "Berlin-West (Charlottenburg)", addr: "Kurf\u00FCrstendamm 100, 10709 Berlin" }
      ],
      startTag: "Start",
      endTag: "End",
      daysWithAppts: "Dates with appointments:"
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

  function toast(msg){
    var box = document.getElementById("cgV468Toast");
    if (!box) {
      box = document.createElement("div");
      box.id = "cgV468Toast";
      box.className = "cg-v468-toast";
      document.body.appendChild(box);
    }
    box.innerHTML = "<span>" + esc(msg) + "</span>";
    box.classList.add("is-on");
    clearTimeout(box.__tmr);
    box.__tmr = setTimeout(function(){ box.classList.remove("is-on"); }, 3000);
  }

  /* ================= 2) BERLIN PLZ- & BEZIRKS-KOORDINATEN (OFFLINE GEO-ENGINE) ================= */
  var ZIP3_GEO = {
    "101": { n: "Mitte",               lat: 52.5200, lon: 13.4050 },
    "102": { n: "Friedrichshain",      lat: 52.5158, lon: 13.4543 },
    "103": { n: "Lichtenberg",         lat: 52.5130, lon: 13.4995 },
    "104": { n: "Prenzlauer Berg",     lat: 52.5388, lon: 13.4244 },
    "105": { n: "Moabit / Tiergarten", lat: 52.5260, lon: 13.3440 },
    "106": { n: "Charlottenburg",      lat: 52.5070, lon: 13.3140 },
    "107": { n: "Sch\u00F6neberg / Wilmersd.", lat: 52.4950, lon: 13.3450 },
    "108": { n: "Sch\u00F6neberg",     lat: 52.4840, lon: 13.3560 },
    "109": { n: "Kreuzberg",           lat: 52.4986, lon: 13.4090 },
    "120": { n: "Neuk\u00F6lln",       lat: 52.4780, lon: 13.4380 },
    "121": { n: "Tempelhof / Steglitz",lat: 52.4620, lon: 13.3620 },
    "122": { n: "Lichterfelde / Marienf.", lat: 52.4260, lon: 13.3380 },
    "123": { n: "Britz / Rudow",       lat: 52.4320, lon: 13.4560 },
    "124": { n: "Treptow / Adlershof", lat: 52.4580, lon: 13.5050 },
    "125": { n: "K\u00F6penick / Gr\u00FCnau", lat: 52.4420, lon: 13.5750 },
    "126": { n: "Marzahn / Hellersdorf", lat: 52.5350, lon: 13.5680 },
    "130": { n: "Hohensch\u00F6nhausen", lat: 52.5560, lon: 13.4950 },
    "131": { n: "Pankow",              lat: 52.5820, lon: 13.4180 },
    "133": { n: "Wedding",             lat: 52.5480, lon: 13.3660 },
    "134": { n: "Reinickendorf",       lat: 52.5740, lon: 13.3360 },
    "135": { n: "Spandau / Tegel",     lat: 52.5480, lon: 13.2180 },
    "136": { n: "Siemensstadt",        lat: 52.5380, lon: 13.2680 },
    "140": { n: "Westend / Grunewald", lat: 52.5120, lon: 13.2650 },
    "141": { n: "Zehlendorf / Dahlem", lat: 52.4420, lon: 13.2580 },
    "144": { n: "Potsdam",             lat: 52.3906, lon: 13.0645 },
    "145": { n: "Teltow / Kleinmachnow", lat: 52.3980, lon: 13.2620 },
    "149": { n: "Luckenwalde / Umland",lat: 52.0886, lon: 13.1645 },
    "158": { n: "Blankenfelde / Zossen", lat: 52.3320, lon: 13.4120 }
  };

  var NAME_GEO = [
    [/luckenwalde/i,           "Luckenwalde",      52.0886, 13.1645],
    [/neuk\u00F6lln|neukoelln|britz|buckow|rudow/i, "Neuk\u00F6lln", 52.466, 13.445],
    [/kreuzberg/i,             "Kreuzberg",        52.4986, 13.4090],
    [/mitte|wedding|moabit|tiergarten/i, "Mitte",  52.5250, 13.3850],
    [/friedrichshain/i,        "Friedrichshain",   52.5158, 13.4543],
    [/prenzlauer|pankow|wei\u00DFensee/i, "Pankow",52.5580, 13.4220],
    [/charlottenburg|wilmersdorf|westend|grunewald/i, "Charlottenburg", 52.502, 13.302],
    [/sch\u00F6neberg|schoeneberg|friedenau/i, "Sch\u00F6neberg", 52.482, 13.350],
    [/tempelhof|mariendorf|marienfelde/i, "Tempelhof", 52.452, 13.385],
    [/steglitz|lichterfelde|lankwitz/i, "Steglitz", 52.445, 13.332],
    [/zehlendorf|dahlem|wannsee/i, "Zehlendorf",   52.438, 13.255],
    [/spandau|staaken|gatow|kladow/i, "Spandau",   52.536, 13.200],
    [/reinickendorf|tegel|wittenau|frohnau/i, "Reinickendorf", 52.582, 13.326],
    [/lichtenberg|karlshorst|rummelsburg/i, "Lichtenberg", 52.505, 13.505],
    [/marzahn|hellersdorf|biesdorf|kaulsdorf|mahlsdorf/i, "Marzahn-Hellersd.", 52.530, 13.575],
    [/treptow|k\u00F6penick|koepenick|adlershof|johannisthal/i, "Treptow-K\u00F6penick", 52.448, 13.545],
    [/potsdam/i,               "Potsdam",          52.3906, 13.0645],
    [/teltow|kleinmachnow|stahnsdorf/i, "Teltow",  52.3980, 13.2620]
  ];

  function geoFromAddress(addr){
    var s = String(addr || "").trim();
    var m = s.match(/\b(\d{5})\b/);
    if (m) {
      var zip5 = m[1];
      var z3 = zip5.slice(0, 3);
      var hit = ZIP3_GEO[z3];
      if (hit) {
        // Feiner Offset aus den letzten 2 PLZ-Ziffern fuer stabile Sortierung innerhalb des Bezirks
        var sub = parseInt(zip5.slice(3), 10) || 0;
        return {
          zip: zip5,
          district: hit.n,
          lat: hit.lat + ((sub % 10) - 4.5) * 0.0022,
          lon: hit.lon + (Math.floor(sub / 10) - 4.5) * 0.0032
        };
      }
    }
    for (var i = 0; i < NAME_GEO.length; i++) {
      if (NAME_GEO[i][0].test(s)) {
        return { zip: m ? m[1] : "", district: NAME_GEO[i][1], lat: NAME_GEO[i][2], lon: NAME_GEO[i][3] };
      }
    }
    return { zip: m ? m[1] : "", district: "Berlin", lat: 52.5050, lon: 13.3900 };
  }

  function distKm(a, b){
    var dLat = (a[0] - b[0]) * 111.0;
    var dLon = (a[1] - b[1]) * 67.6; // cos(52.5 deg) * 111
    return Math.sqrt(dLat * dLat + dLon * dLon);
  }

  /* 2-Opt Routen-Optimierung fuer einen Wagen: Start -> Stopps -> Festes Ziel Luckenwalde */
  function optimizeVanStops(stops, startCoord, endCoord){
    if (stops.length <= 1) return stops.slice();
    // 1) Nearest-Neighbor ab Startpunkt (mit leichter Gewichtung Richtung Endpunkt bei Gleichstand)
    var pool = stops.slice();
    var ord = [];
    var cur = startCoord;
    while (pool.length) {
      var bestIdx = 0, bestScore = Infinity;
      for (var i = 0; i < pool.length; i++) {
        var c = [pool[i].lat, pool[i].lon];
        var sc = distKm(cur, c);
        if (pool.length > 1) sc -= distKm(c, endCoord) * 0.08; // entferntere Stopps leicht bevorzugen, Endziel zuletzt
        if (sc < bestScore) { bestScore = sc; bestIdx = i; }
      }
      var picked = pool.splice(bestIdx, 1)[0];
      ord.push(picked);
      cur = [picked.lat, picked.lon];
    }

    function totalLen(arr){
      var sum = distKm(startCoord, [arr[0].lat, arr[0].lon]);
      for (var k = 0; k < arr.length - 1; k++) {
        sum += distKm([arr[k].lat, arr[k].lon], [arr[k + 1].lat, arr[k + 1].lon]);
      }
      sum += distKm([arr[arr.length - 1].lat, arr[arr.length - 1].lon], endCoord);
      return sum;
    }

    // 2) 2-Opt Verfeinerung (beseitigt alle Ueberkreuzungen)
    var improved = true, guard = 0;
    while (improved && guard < 40) {
      improved = false; guard++;
      var baseLen = totalLen(ord);
      for (var i = 0; i < ord.length - 1; i++) {
        for (var j = i + 1; j < ord.length; j++) {
          var cand = ord.slice(0, i).concat(ord.slice(i, j + 1).reverse(), ord.slice(j + 1));
          var cLen = totalLen(cand);
          if (cLen + 0.05 < baseLen) {
            ord = cand;
            baseLen = cLen;
            improved = true;
          }
        }
      }
    }
    return ord;
  }

  /* 2 zusammenhaengende Berliner Bereiche (Cluster) berechnen */
  function splitIntoTwoZones(stops, start1Coord, start2Coord){
    if (stops.length <= 1) return [stops.slice(), []];
    if (stops.length === 2) {
      // Wenn 2 verschiedene Startpunkte gewaehlt sind, optimal zuordnen
      var dA = distKm(start1Coord, [stops[0].lat, stops[0].lon]) + distKm(start2Coord, [stops[1].lat, stops[1].lon]);
      var dB = distKm(start1Coord, [stops[1].lat, stops[1].lon]) + distKm(start2Coord, [stops[0].lat, stops[0].lon]);
      return dA <= dB ? [[stops[0]], [stops[1]]] : [[stops[1]], [stops[0]]];
    }

    // Hauptstreuungsachse bestimmen (West-Ost vs. Nord-Sued) -> 2 sauber getrennte Nachbar-Gebiete!
    var minLat = 99, maxLat = -99, minLon = 99, maxLon = -99;
    for (var i = 0; i < stops.length; i++) {
      if (stops[i].lat < minLat) minLat = stops[i].lat;
      if (stops[i].lat > maxLat) maxLat = stops[i].lat;
      if (stops[i].lon < minLon) minLon = stops[i].lon;
      if (stops[i].lon > maxLon) maxLon = stops[i].lon;
    }
    var spanLatKm = (maxLat - minLat) * 111.0;
    var spanLonKm = (maxLon - minLon) * 67.6;

    var sorted = stops.slice().sort(function(a, b){
      if (spanLonKm >= spanLatKm) {
        return (a.lon - b.lon) || (a.lat - b.lat); // West-Haelfte vs. Ost-Haelfte
      }
      return (b.lat - a.lat) || (a.lon - b.lon);   // Nord-Haelfte vs. Sued-Haelfte
    });

    // K-Means-Verfeinerung (3 Iterationen) fuer wirklich kompakte Nachbar-Bezirke
    var mid = Math.ceil(sorted.length / 2);
    var g1 = sorted.slice(0, mid);
    var g2 = sorted.slice(mid);

    function centroid(arr){
      var sLat = 0, sLon = 0;
      for (var k = 0; k < arr.length; k++) { sLat += arr[k].lat; sLon += arr[k].lon; }
      return [sLat / arr.length, sLon / arr.length];
    }
    for (var it = 0; it < 3; it++) {
      if (!g1.length || !g2.length) break;
      var c1 = centroid(g1), c2 = centroid(g2);
      var n1 = [], n2 = [];
      for (var s = 0; s < stops.length; s++) {
        var pt = [stops[s].lat, stops[s].lon];
        if (distKm(pt, c1) <= distKm(pt, c2)) n1.push(stops[s]);
        else n2.push(stops[s]);
      }
      if (n1.length && n2.length) { g1 = n1; g2 = n2; }
    }

    // Balance-Sicherung (falls 1 Gruppe > 75% hat, naechsten Randpunkt abgeben)
    var maxPerVan = Math.ceil(stops.length * 0.65);
    while (g1.length > maxPerVan && g2.length < stops.length - 1) {
      var c2b = centroid(g2);
      g1.sort(function(a, b){ return distKm([a.lat, a.lon], c2b) - distKm([b.lat, b.lon], c2b); });
      g2.push(g1.shift());
    }
    while (g2.length > maxPerVan && g1.length < stops.length - 1) {
      var c1b = centroid(g1);
      g2.sort(function(a, b){ return distKm([a.lat, a.lon], c1b) - distKm([b.lat, b.lon], c1b); });
      g1.push(g2.shift());
    }

    // Gruppen den Startpunkten von Wagen 1 & Wagen 2 optimal zuweisen
    var cg1 = centroid(g1), cg2 = centroid(g2);
    var costDirect = distKm(start1Coord, cg1) + distKm(start2Coord, cg2);
    var costSwap   = distKm(start1Coord, cg2) + distKm(start2Coord, cg1);
    return costDirect <= costSwap ? [g1, g2] : [g2, g1];
  }

  function estimateKm(stops, startCoord, endCoord){
    if (!stops.length) return 0;
    var km = distKm(startCoord, [stops[0].lat, stops[0].lon]);
    for (var i = 0; i < stops.length - 1; i++) {
      km += distKm([stops[i].lat, stops[i].lon], [stops[i + 1].lat, stops[i + 1].lon]);
    }
    km += distKm([stops[stops.length - 1].lat, stops[stops.length - 1].lon], endCoord);
    return Math.round(km * 1.28); // realistischer Berliner Strassen-Faktor
  }

  /* ================= 3) SPEICHER (WIRD AUTOMATISCH MIT FIREBASE GESYNCT!) ================= */
  function readStore(){
    var def = {
      start1: FIXED_DEST,
      start2: FIXED_DEST,
      sameStart: true,
      endAddr: FIXED_DEST,
      vanMode: "auto",
      routes: []
    };
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return def;
      var o = JSON.parse(raw);
      if (!o || typeof o !== "object") return def;
      return {
        start1: o.start1 || FIXED_DEST,
        start2: o.start2 || o.start1 || FIXED_DEST,
        sameStart: o.sameStart !== false,
        endAddr: FIXED_DEST,
        vanMode: o.vanMode || "auto",
        routes: Array.isArray(o.routes) ? o.routes : []
      };
    } catch (_) { return def; }
  }
  function writeStore(st){
    st.endAddr = FIXED_DEST;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  /* ================= 4) TERMINE & PINS EINLESEN ================= */
  function todayIso(){
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function plusDaysIso(iso, addDays){
    var p = String(iso || todayIso()).split("-");
    var d = new Date(parseInt(p[0], 10) || 2027, (parseInt(p[1], 10) || 1) - 1, (parseInt(p[2], 10) || 1) + addDays);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function fmtDateDe(iso){
    var p = String(iso || "").split("-");
    return p.length === 3 ? (p[2] + "." + p[1] + "." + p[0]) : String(iso || "");
  }
  function cleanAddr(a){
    var s = String(a || "").replace(/\s+/g, " ").trim();
    return (!s || s === "\u2014" || s === "-" || s.length < 3) ? "" : s;
  }

  function readAllAppointments(){
    var out = [], seen = {};
    ["cg_v337_appointments_v1", "cg_v336_local_appointments_v1"].forEach(function(k){
      try {
        var raw = localStorage.getItem(k);
        if (!raw) return;
        var arr = JSON.parse(raw);
        if (!Array.isArray(arr)) return;
        for (var i = 0; i < arr.length; i++) {
          var a = arr[i];
          if (!a || typeof a !== "object") continue;
          var key = a.id ? ("id:" + a.id) : [a.dateIso || "", a.customer || "", a.address || ""].join("|");
          if (seen[key]) continue;
          seen[key] = true;
          out.push(a);
        }
      } catch (_) {}
    });
    return out;
  }

  function readPinDraftStops(){
    var out = [];
    try {
      var raw = localStorage.getItem("cg_v208_worker_multi_v1");
      if (!raw) return out;
      var d = JSON.parse(raw);
      var list = Array.isArray(d) ? d : (d.sessions || d.list || d.items || []);
      for (var i = 0; i < list.length; i++) {
        var s = list[i];
        if (!s || s.archived) continue;
        var addr = cleanAddr(s.address || s.addr || s.customerAddress || (s.order && s.order.address) || "");
        if (!addr) continue;
        var g = geoFromAddress(addr);
        out.push({
          id: "pin_" + (s.id || i),
          customer: String(s.name || s.customerName || ("Pin #" + (i + 1))).trim(),
          phone: String(s.phone || s.whatsapp || "").trim(),
          address: addr,
          slot: "",
          scope: String(s.scopeText || s.service || "Pin").trim(),
          price: String(s.priceStr || "").trim(),
          zip: g.zip,
          district: g.district,
          lat: g.lat,
          lon: g.lon
        });
      }
    } catch (_) {}
    return out;
  }

  function getStopsForDate(dateIso, mode, includePins){
    var appts = readAllAppointments();
    var out = [], seenAddr = {};
    for (var i = 0; i < appts.length; i++) {
      var a = appts[i];
      var dk = String(a.dateIso || a.date || "").slice(0, 10);
      if (dk !== dateIso) continue;
      var addr = cleanAddr(a.address);
      if (!addr) continue;
      if (mode === "delivery" && a.apptType && /pickup|abhol/i.test(a.apptType)) {
        // Bei Lieferung trotzdem zulassen falls noch keine reine delivery-Markierung existiert -> hier nur reine delivery bevorzugen wenn vorhanden
      }
      var g = geoFromAddress(addr);
      var sig = (String(a.customer || "") + "|" + addr).toLowerCase();
      if (seenAddr[sig]) continue;
      seenAddr[sig] = true;
      out.push({
        id: String(a.id || ("ap_" + i)),
        customer: String(a.customer || "Kunde").trim(),
        phone: String(a.phone || a.whatsapp || "").trim(),
        address: addr,
        slot: String(a.slot || "").trim(),
        scope: [a.apptType, a.scopeText].filter(Boolean).join(" \u00B7 "),
        price: String(a.priceStr || "").trim(),
        zip: g.zip,
        district: g.district,
        lat: g.lat,
        lon: g.lon
      });
    }
    if (includePins) {
      var pins = readPinDraftStops();
      for (var p = 0; p < pins.length; p++) {
        var psig = (pins[p].customer + "|" + pins[p].address).toLowerCase();
        if (!seenAddr[psig]) { seenAddr[psig] = true; out.push(pins[p]); }
      }
    }
    return out;
  }

  function getAvailableDates(){
    var appts = readAllAppointments();
    var counts = {};
    for (var i = 0; i < appts.length; i++) {
      var dk = String(appts[i].dateIso || appts[i].date || "").slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dk)) continue;
      if (!cleanAddr(appts[i].address)) continue;
      counts[dk] = (counts[dk] || 0) + 1;
    }
    return Object.keys(counts).sort().map(function(k){ return { iso: k, cnt: counts[k] }; });
  }

  /* ================= 5) GOOGLE MAPS, WHATSAPP & BLUETENWEISSES DRUCKBLATT ================= */
  function formatFullAddr(a){
    var s = cleanAddr(a);
    if (!s) return FIXED_DEST;
    return /berlin|luckenwalde|potsdam|teltow|\b\d{5}\b/i.test(s) ? s : (s + ", Berlin");
  }
  function openVanGoogleMaps(startAddr, stops){
    if (!stops.length) return;
    var origin = formatFullAddr(startAddr);
    var dest   = FIXED_DEST;
    var wps    = stops.slice(0, 9).map(function(st){ return formatFullAddr(st.address); }).join("|");
    var url = "https://www.google.com/maps/dir/?api=1" +
      "&origin=" + encodeURIComponent(origin) +
      "&destination=" + encodeURIComponent(dest) +
      "&waypoints=" + encodeURIComponent(wps) +
      "&travelmode=driving";
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }
  function openSingleStopMaps(addr){
    var q = formatFullAddr(addr);
    var isApple = /iPhone|iPad|iPod/i.test(navigator.userAgent || "");
    var url = isApple
      ? ("https://maps.apple.com/?q=" + encodeURIComponent(q))
      : ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q));
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }
  function sendVanWhatsApp(vanTitle, dateIso, mode, startAddr, stops){
    if (!stops.length) return;
    var modeTxt = mode === "delivery" ? T().tabDelivery : T().tabPickup;
    var lines = [
      "*" + vanTitle + " \u2013 " + modeTxt + " (" + fmtDateDe(dateIso) + ")*",
      T().startTag + ": " + formatFullAddr(startAddr),
      ""
    ];
    for (var i = 0; i < stops.length; i++) {
      var st = stops[i];
      lines.push((i + 1) + ". *" + st.customer + "*" + (st.slot ? (" (" + st.slot + ")") : ""));
      lines.push("   " + st.address + (st.phone ? (" \u00B7 Tel: " + st.phone) : ""));
      if (st.scope || st.price) lines.push("   " + [st.scope, st.price].filter(Boolean).join(" \u00B7 "));
    }
    lines.push("");
    lines.push(T().endTag + ": " + FIXED_DEST);
    var wps = stops.slice(0, 9).map(function(st){ return formatFullAddr(st.address); }).join("|");
    var mapsUrl = "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(formatFullAddr(startAddr)) +
      "&destination=" + encodeURIComponent(FIXED_DEST) + "&waypoints=" + encodeURIComponent(wps) + "&travelmode=driving";
    lines.push("Maps: " + mapsUrl);
    var waUrl = "https://wa.me/?text=" + encodeURIComponent(lines.join("\n"));
    try { window.open(waUrl, "_blank", "noopener"); } catch (_) { location.href = waUrl; }
  }

  function printRoutesDoc(plan){
    var tr = T();
    var modeTxt = plan.mode === "delivery" ? tr.tabDelivery : tr.tabPickup;
    function renderVanBlock(title, startAddr, stops){
      if (!stops.length) return "";
      var rows = stops.map(function(st, i){
        return "<tr><td><b>" + (i + 1) + "</b></td><td>" + esc(st.district + (st.zip ? (" \u00B7 " + st.zip) : "")) + "</td><td><b>" + esc(st.customer) + "</b>" + (st.slot ? ("<br><small>" + esc(st.slot) + "</small>") : "") + "</td><td>" + esc(st.address) + "</td><td>" + esc(st.phone || "\u2014") + "</td><td>" + esc([st.scope, st.price].filter(Boolean).join(" \u00B7 ") || "\u2014") + "</td></tr>";
      }).join("");
      return '<div class="van-sheet">' +
        '<div class="vh"><div><h2>' + esc(title) + ' \u00B7 ' + esc(modeTxt) + ' (' + esc(fmtDateDe(plan.dateIso)) + ')</h2><p><b>' + esc(tr.startTag) + ':</b> ' + esc(startAddr) + ' &nbsp;\u2192&nbsp; <b>' + esc(tr.endTag) + ':</b> ' + esc(FIXED_DEST) + '</p></div><span class="cnt">' + stops.length + ' ' + esc(tr.stopsUnit) + '</span></div>' +
        '<table><thead><tr><th>#</th><th>Bezirk / PLZ</th><th>Kunde</th><th>Adresse</th><th>Telefon</th><th>Auftrag / Preis</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '</div>';
    }
    var html = '<!doctype html><html lang="' + getLang() + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Clean&amp;Go Tourenplan</title><style>' +
      '@page{size:A4 landscape;margin:9mm}' +
      '*{box-sizing:border-box;margin:0;padding:0}' +
      'html,body{background:#ffffff;color:#0f172a;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:12px}' +
      '.bar{display:flex;gap:8px;justify-content:flex-end;margin-bottom:12px}' +
      '.bar button{height:32px;padding:0 14px;border-radius:8px;border:1px solid #cbd5e1;background:#0e7490;color:#fff;font-weight:800;cursor:pointer}' +
      '.bar button.sec{background:#fff;color:#0f172a}' +
      '.van-sheet{border:1.5px solid #cbd5e1;border-radius:10px;padding:12px;margin-bottom:14px;page-break-inside:avoid}' +
      '.vh{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px;border-bottom:1.5px solid #2CA4BE;padding-bottom:7px}' +
      '.vh h2{font-size:15px}.vh p{font-size:11px;color:#475569;margin-top:3px}.cnt{padding:3px 9px;border-radius:999px;background:#e0f2fe;color:#0c4a6e;font-size:11px;font-weight:900;white-space:nowrap}' +
      'table{width:100%;border-collapse:collapse;font-size:11.5px}th,td{padding:6px 7px;border-bottom:1px solid #e2e8f0;text-align:left;vertical-align:top}th{background:#f8fafc;font-size:10px;text-transform:uppercase;color:#0c4a6e}' +
      '@media print{.bar{display:none!important}html,body{padding:0;background:#fff!important}.van-sheet{border:1px solid #94a3b8;break-after:page}.van-sheet:last-child{break-after:auto}}' +
      '</style></head><body>' +
      '<div class="bar"><button type="button" onclick="window.print()">\uD83D\uDDA8\uFE0F Drucken / PDF</button><button type="button" class="sec" onclick="window.close()">\u2715 Schlie\u00DFen</button></div>' +
      renderVanBlock(tr.van1, plan.start1, plan.van1) +
      renderVanBlock(tr.van2, plan.sameStart ? plan.start1 : plan.start2, plan.van2) +
      '</body></html>';
    var w = null;
    try { w = window.open("", "_blank"); } catch (_) {}
    if (w && w.document) { w.document.open(); w.document.write(html); w.document.close(); }
    else {
      var fr = document.createElement("iframe");
      fr.style.cssText = "position:fixed;width:0;height:0;border:0";
      document.body.appendChild(fr);
      fr.contentDocument.open(); fr.contentDocument.write(html); fr.contentDocument.close();
      setTimeout(function(){ try { fr.contentWindow.print(); } catch (_) {} setTimeout(function(){ fr.remove(); }, 2000); }, 300);
    }
  }

  /* ================= 6) EIGENSTAENDIGES 2-WAGEN-TOURENPLANER-FENSTER ================= */
  var curState = null;

  function openRouteModal(){
    var st = readStore();
    var dates = getAvailableDates();
    var initDate = todayIso();
    if (dates.length && !dates.some(function(d){ return d.iso === initDate; })) {
      initDate = dates[0].iso;
    }

    curState = {
      mode: "pickup",
      dateIso: initDate,
      vanMode: st.vanMode || "auto",
      includePins: false,
      start1: st.start1 || FIXED_DEST,
      start2: st.start2 || st.start1 || FIXED_DEST,
      sameStart: st.sameStart !== false,
      van1: [],
      van2: []
    };

    // Pruefen, ob fuer diesen Tag schon eine gespeicherte Route existiert -> direkt laden!
    loadSavedForCurrentOrCalc(false);
    renderRouteModal();
  }

  function loadSavedForCurrentOrCalc(forceCalc){
    var st = readStore();
    if (!forceCalc) {
      for (var i = 0; i < st.routes.length; i++) {
        var r = st.routes[i];
        if (r.dateIso === curState.dateIso && r.mode === curState.mode) {
          curState.start1 = r.start1 || curState.start1;
          curState.start2 = r.start2 || curState.start2;
          curState.sameStart = r.sameStart !== false;
          curState.van1 = Array.isArray(r.van1) ? r.van1.slice() : [];
          curState.van2 = Array.isArray(r.van2) ? r.van2.slice() : [];
          return;
        }
      }
    }
    calculateCurrentRoutes(false);
  }

  function calculateCurrentRoutes(showToastMsg){
    var rawStops = getStopsForDate(curState.dateIso, curState.mode, curState.includePins);
    var g1 = geoFromAddress(curState.start1);
    var g2 = geoFromAddress(curState.sameStart ? curState.start1 : curState.start2);
    var s1Coord = [g1.lat, g1.lon];
    var s2Coord = [g2.lat, g2.lon];

    var useTwo = (curState.vanMode === "2") || (curState.vanMode === "auto" && rawStops.length >= 2);
    if (!rawStops.length) {
      curState.van1 = [];
      curState.van2 = [];
    } else if (!useTwo || rawStops.length < 2) {
      curState.van1 = optimizeVanStops(rawStops, s1Coord, FIXED_DEST_COORD);
      curState.van2 = [];
    } else {
      var split = splitIntoTwoZones(rawStops, s1Coord, s2Coord);
      curState.van1 = optimizeVanStops(split[0], s1Coord, FIXED_DEST_COORD);
      curState.van2 = optimizeVanStops(split[1], s2Coord, FIXED_DEST_COORD);
    }

    // Startpunkte dauerhaft merken
    var st = readStore();
    st.start1 = curState.start1;
    st.start2 = curState.sameStart ? curState.start1 : curState.start2;
    st.sameStart = curState.sameStart;
    st.vanMode = curState.vanMode;
    writeStore(st);

    if (showToastMsg && rawStops.length) toast(T().calcedToast);
  }

  function saveCurrentRoute(){
    var st = readStore();
    st.start1 = curState.start1;
    st.start2 = curState.sameStart ? curState.start1 : curState.start2;
    st.sameStart = curState.sameStart;
    st.vanMode = curState.vanMode;

    var rec = {
      id: curState.dateIso + "_" + curState.mode,
      dateIso: curState.dateIso,
      mode: curState.mode,
      start1: curState.start1,
      start2: curState.sameStart ? curState.start1 : curState.start2,
      sameStart: curState.sameStart,
      endAddr: FIXED_DEST,
      van1: curState.van1,
      van2: curState.van2,
      savedAt: Date.now()
    };
    var idx = -1;
    for (var i = 0; i < st.routes.length; i++) {
      if (st.routes[i].id === rec.id) { idx = i; break; }
    }
    if (idx >= 0) st.routes[idx] = rec;
    else st.routes.unshift(rec);
    if (st.routes.length > 40) st.routes = st.routes.slice(0, 40);
    writeStore(st);
    toast(T().savedToast);
    renderRouteModal();
  }

  function renderVanCardHtml(vanNo, startAddr, stops){
    var tr = T();
    var title = vanNo === 1 ? tr.van1 : tr.van2;
    var gStart = geoFromAddress(startAddr);
    var km = estimateKm(stops, [gStart.lat, gStart.lon], FIXED_DEST_COORD);
    var districts = [];
    stops.forEach(function(s){ if (s.district && districts.indexOf(s.district) === -1) districts.push(s.district); });

    var listHtml = "";
    for (var i = 0; i < stops.length; i++) {
      var st = stops[i];
      listHtml +=
        '<div class="cg-v471-stop">' +
          '<span class="cg-v471-snum">' + (i + 1) + '</span>' +
          '<div class="cg-v471-sinfo">' +
            '<div class="cg-v471-stop-r1"><strong>' + esc(st.customer) + '</strong>' + (st.slot ? ('<span class="cg-v471-slot">' + esc(st.slot) + '</span>') : '') + '<span class="cg-v471-dist">' + esc(st.district + (st.zip ? (' \u00B7 ' + st.zip) : '')) + '</span></div>' +
            '<div class="cg-v471-saddr">' + esc(st.address) + (st.phone ? (' \u00B7 ' + esc(st.phone)) : '') + '</div>' +
            ((st.scope || st.price) ? ('<div class="cg-v471-smeta">' + esc([st.scope, st.price].filter(Boolean).join(" \u00B7 ")) + '</div>') : '') +
          '</div>' +
          '<div class="cg-v471-sacts">' +
            '<button type="button" class="cg-v471-mini" data-act="go1" data-van="' + vanNo + '" data-idx="' + i + '" title="Maps">\uD83D\uDDFA\uFE0F</button>' +
            '<button type="button" class="cg-v471-mini" data-act="up" data-van="' + vanNo + '" data-idx="' + i + '" title="\u25B2">\u25B2</button>' +
            '<button type="button" class="cg-v471-mini" data-act="dn" data-van="' + vanNo + '" data-idx="' + i + '" title="\u25BC">\u25BC</button>' +
            '<button type="button" class="cg-v471-mini is-sw" data-act="swap" data-van="' + vanNo + '" data-idx="' + i + '">' + esc(vanNo === 1 ? tr.moveTo2 : tr.moveTo1) + '</button>' +
          '</div>' +
        '</div>';
    }

    return '<section class="cg-v471-van is-v' + vanNo + '">' +
      '<div class="cg-v471-vh">' +
        '<div><h4>\uD83D\uDE90 ' + esc(title) + '</h4>' + (districts.length ? ('<div class="cg-v471-vroute">' + esc(districts.join(" \u2192 ")) + '</div>') : '') + '</div>' +
        '<div class="cg-v471-vmeta"><span class="cg-v471-pill">' + stops.length + ' ' + esc(tr.stopsUnit) + '</span>' + (km ? ('<span class="cg-v471-pill">~' + km + ' km</span>') : '') + '</div>' +
      '</div>' +
      '<div class="cg-v471-ep"><b>' + esc(tr.startTag) + ':</b> ' + esc(startAddr) + '</div>' +
      '<div class="cg-v471-slist">' + (listHtml || '<div class="cg-v471-vempty">\u2014</div>') + '</div>' +
      '<div class="cg-v471-ep is-end"><b>' + esc(tr.endTag) + ':</b> ' + esc(FIXED_DEST) + '</div>' +
      (stops.length ? (
        '<div class="cg-v471-vbtns">' +
          '<button type="button" class="cg-v471-btn is-pri" data-act="maps" data-van="' + vanNo + '">' + esc(tr.mapsBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-wa" data-act="wa" data-van="' + vanNo + '">' + esc(tr.waBtn) + '</button>' +
        '</div>'
      ) : '') +
    '</section>';
  }

  function renderRouteModal(){
    var tr = T();
    var st = readStore();
    var dates = getAvailableDates();

    var ov = document.getElementById("cgV471RouteModal");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "cgV471RouteModal";
      ov.className = "cg-v471-ov is-open";
      ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
      document.body.appendChild(ov);
    }

    var dateChips = dates.slice(0, 8).map(function(d){
      return '<button type="button" class="cg-v471-dchip' + (d.iso === curState.dateIso ? ' is-cur' : '') + '" data-pickday="' + esc(d.iso) + '">' + esc(fmtDateDe(d.iso)) + ' <b>' + d.cnt + '</b></button>';
    }).join("");

    var presetChips = tr.startPresets.map(function(pr){
      return '<button type="button" class="cg-v471-pchip" data-preset="' + esc(pr.addr) + '">' + esc(pr.lbl) + '</button>';
    }).join("");

    var savedHtml = "";
    if (!st.routes.length) {
      savedHtml = '<div class="cg-v471-empty">' + esc(tr.savedNone) + '</div>';
    } else {
      savedHtml = st.routes.map(function(r){
        var cnt = (r.van1 ? r.van1.length : 0) + (r.van2 ? r.van2.length : 0);
        var mLbl = r.mode === "delivery" ? tr.tabDelivery : tr.tabPickup;
        return '<div class="cg-v471-srow">' +
          '<div class="cg-v471-srow-l"><strong>' + esc(fmtDateDe(r.dateIso)) + ' \u00B7 ' + esc(mLbl) + '</strong><span>' + esc(tr.van1) + ': ' + (r.van1 ? r.van1.length : 0) + ' | ' + esc(tr.van2) + ': ' + (r.van2 ? r.van2.length : 0) + ' (' + cnt + ' ' + esc(tr.stopsUnit) + ')</span></div>' +
          '<div class="cg-v471-srow-r">' +
            '<button type="button" class="cg-v471-btn is-sm" data-sload="' + esc(r.id) + '">' + esc(tr.loadBtn) + '</button>' +
            (r.mode === "pickup" ? ('<button type="button" class="cg-v471-btn is-sm is-pri" data-scopy="' + esc(r.id) + '">' + esc(tr.copyDelivBtn) + '</button>') : '') +
            '<button type="button" class="cg-v471-btn is-sm is-dan" data-sdel="' + esc(r.id) + '">\u2715</button>' +
          '</div>' +
        '</div>';
      }).join("");
    }

    var totalStops = curState.van1.length + curState.van2.length;

    ov.innerHTML =
      '<div class="cg-v471-dlg" role="dialog" aria-modal="true">' +
        '<div class="cg-v471-hd">' +
          '<div><h3>' + esc(tr.title) + '</h3><p>' + esc(tr.sub) + '</p></div>' +
          '<button type="button" class="cg-v471-x" aria-label="Close">\u2715</button>' +
        '</div>' +
        '<div class="cg-v471-bd">' +
          '<div class="cg-v471-tabs">' +
            '<button type="button" class="cg-v471-tab' + (curState.mode === "pickup" ? ' is-on' : '') + '" data-mode="pickup">' + esc(tr.tabPickup) + '</button>' +
            '<button type="button" class="cg-v471-tab' + (curState.mode === "delivery" ? ' is-on' : '') + '" data-mode="delivery">' + esc(tr.tabDelivery) + '</button>' +
          '</div>' +
          (curState.mode === "delivery" ? ('<div class="cg-v471-info">' + esc(tr.delivBanner) + '</div>') : '') +

          '<div class="cg-v471-cfg">' +
            '<div class="cg-v471-grid2">' +
              '<label class="cg-v471-fld"><span>' + esc(tr.dayLbl) + '</span><input type="date" id="cgV471DateInp" value="' + esc(curState.dateIso) + '"></label>' +
              '<label class="cg-v471-fld"><span>' + esc(tr.vansLbl) + '</span><select id="cgV471VanSel">' +
                '<option value="auto"' + (curState.vanMode === "auto" ? ' selected' : '') + '>' + esc(tr.vansAuto) + '</option>' +
                '<option value="2"' + (curState.vanMode === "2" ? ' selected' : '') + '>' + esc(tr.vans2) + '</option>' +
                '<option value="1"' + (curState.vanMode === "1" ? ' selected' : '') + '>' + esc(tr.vans1) + '</option>' +
              '</select></label>' +
            '</div>' +
            (dateChips ? ('<div class="cg-v471-chips"><em>' + esc(tr.daysWithAppts) + '</em>' + dateChips + '</div>') : '') +

            '<div class="cg-v471-starts">' +
              '<label class="cg-v471-fld"><span>' + esc(tr.start1Lbl) + '</span><input type="text" id="cgV471Start1" value="' + esc(curState.start1) + '"></label>' +
              '<div class="cg-v471-chips">' + presetChips + '</div>' +
              '<label class="cg-v471-chk"><input type="checkbox" id="cgV471SameStart"' + (curState.sameStart ? ' checked' : '') + '><span>' + esc(tr.sameStart) + '</span></label>' +
              (!curState.sameStart ? ('<label class="cg-v471-fld"><span>' + esc(tr.start2Lbl) + '</span><input type="text" id="cgV471Start2" value="' + esc(curState.start2) + '"></label>') : '') +
              '<div class="cg-v471-fixed-end"><span>\uD83D\uDD12 ' + esc(tr.endLbl) + ':</span> <strong>' + esc(FIXED_DEST) + '</strong></div>' +
              '<label class="cg-v471-chk"><input type="checkbox" id="cgV471IncPins"' + (curState.includePins ? ' checked' : '') + '><span>' + esc(tr.incPinsLbl) + '</span></label>' +
            '</div>' +

            '<div class="cg-v471-actbar">' +
              '<button type="button" class="cg-v471-btn is-pri" id="cgV471CalcBtn">' + esc(tr.calcBtn) + '</button>' +
              '<button type="button" class="cg-v471-btn is-ok" id="cgV471SaveBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.saveBtn) + '</button>' +
              '<button type="button" class="cg-v471-btn" id="cgV471PrintBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.printBtn) + '</button>' +
            '</div>' +
          '</div>' +

          (totalStops ? (
            '<div class="cg-v471-vans">' +
              renderVanCardHtml(1, curState.start1, curState.van1) +
              (curState.van2.length || curState.vanMode === "2" ? renderVanCardHtml(2, curState.sameStart ? curState.start1 : curState.start2, curState.van2) : '') +
            '</div>'
          ) : ('<div class="cg-v471-empty">' + esc(tr.emptyDay) + '</div>')) +

          '<div class="cg-v471-saved">' +
            '<h4>\uD83D\uDCC2 ' + esc(tr.savedListTitle) + '</h4>' +
            savedHtml +
          '</div>' +
        '</div>' +
      '</div>';

    var dlg = ov.querySelector(".cg-v471-dlg");
    if (dlg) dlg.addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector(".cg-v471-x").addEventListener("click", function(){ ov.remove(); });

    function readInputsIntoState(){
      var dEl = ov.querySelector("#cgV471DateInp");
      var vEl = ov.querySelector("#cgV471VanSel");
      var s1  = ov.querySelector("#cgV471Start1");
      var s2  = ov.querySelector("#cgV471Start2");
      var ss  = ov.querySelector("#cgV471SameStart");
      var ip  = ov.querySelector("#cgV471IncPins");
      if (dEl && dEl.value) curState.dateIso = dEl.value;
      if (vEl) curState.vanMode = vEl.value;
      if (s1) curState.start1 = s1.value.trim() || FIXED_DEST;
      if (ss) curState.sameStart = !!ss.checked;
      if (s2) curState.start2 = s2.value.trim() || curState.start1;
      else if (curState.sameStart) curState.start2 = curState.start1;
      if (ip) curState.includePins = !!ip.checked;
    }

    ov.querySelectorAll("[data-mode]").forEach(function(b){
      b.addEventListener("click", function(){
        readInputsIntoState();
        curState.mode = b.getAttribute("data-mode");
        loadSavedForCurrentOrCalc(false);
        renderRouteModal();
      });
    });
    ov.querySelector("#cgV471DateInp").addEventListener("change", function(){
      readInputsIntoState();
      loadSavedForCurrentOrCalc(false);
      renderRouteModal();
    });
    ov.querySelector("#cgV471VanSel").addEventListener("change", function(){
      readInputsIntoState();
      calculateCurrentRoutes(false);
      renderRouteModal();
    });
    ov.querySelector("#cgV471SameStart").addEventListener("change", function(){
      readInputsIntoState();
      renderRouteModal();
    });
    ov.querySelector("#cgV471IncPins").addEventListener("change", function(){
      readInputsIntoState();
      calculateCurrentRoutes(false);
      renderRouteModal();
    });
    ov.querySelectorAll("[data-pickday]").forEach(function(b){
      b.addEventListener("click", function(){
        readInputsIntoState();
        curState.dateIso = b.getAttribute("data-pickday");
        loadSavedForCurrentOrCalc(false);
        renderRouteModal();
      });
    });
    ov.querySelectorAll("[data-preset]").forEach(function(b){
      b.addEventListener("click", function(){
        readInputsIntoState();
        curState.start1 = b.getAttribute("data-preset");
        if (curState.sameStart) curState.start2 = curState.start1;
        calculateCurrentRoutes(false);
        renderRouteModal();
      });
    });

    ov.querySelector("#cgV471CalcBtn").addEventListener("click", function(){
      readInputsIntoState();
      calculateCurrentRoutes(true);
      renderRouteModal();
    });
    ov.querySelector("#cgV471SaveBtn").addEventListener("click", function(){
      readInputsIntoState();
      saveCurrentRoute();
    });
    ov.querySelector("#cgV471PrintBtn").addEventListener("click", function(){
      readInputsIntoState();
      printRoutesDoc(curState);
    });

    // Stopp- & Wagen-Aktionen
    ov.querySelectorAll("[data-act]").forEach(function(b){
      b.addEventListener("click", function(){
        readInputsIntoState();
        var act = b.getAttribute("data-act");
        var van = parseInt(b.getAttribute("data-van"), 10);
        var idx = parseInt(b.getAttribute("data-idx"), 10);
        var arr = van === 1 ? curState.van1 : curState.van2;
        var oth = van === 1 ? curState.van2 : curState.van1;

        if (act === "maps") { openVanGoogleMaps(van === 1 ? curState.start1 : (curState.sameStart ? curState.start1 : curState.start2), arr); return; }
        if (act === "wa")   { sendVanWhatsApp(van === 1 ? tr.van1 : tr.van2, curState.dateIso, curState.mode, van === 1 ? curState.start1 : (curState.sameStart ? curState.start1 : curState.start2), arr); return; }
        if (act === "go1" && arr[idx]) { openSingleStopMaps(arr[idx].address); return; }
        if (act === "up" && idx > 0) { var t1 = arr[idx - 1]; arr[idx - 1] = arr[idx]; arr[idx] = t1; renderRouteModal(); return; }
        if (act === "dn" && idx < arr.length - 1) { var t2 = arr[idx + 1]; arr[idx + 1] = arr[idx]; arr[idx] = t2; renderRouteModal(); return; }
        if (act === "swap" && arr[idx]) { oth.push(arr.splice(idx, 1)[0]); renderRouteModal(); return; }
      });
    });

    // Gespeicherte Routen: Oeffnen / Als Lieferung 1:1 uebernehmen / Loeschen
    ov.querySelectorAll("[data-sload]").forEach(function(b){
      b.addEventListener("click", function(){
        var id = b.getAttribute("data-sload");
        var store = readStore();
        for (var i = 0; i < store.routes.length; i++) {
          if (store.routes[i].id === id) {
            var r = store.routes[i];
            curState.mode = r.mode || "pickup";
            curState.dateIso = r.dateIso;
            curState.start1 = r.start1 || FIXED_DEST;
            curState.start2 = r.start2 || curState.start1;
            curState.sameStart = r.sameStart !== false;
            curState.van1 = (r.van1 || []).slice();
            curState.van2 = (r.van2 || []).slice();
            renderRouteModal();
            break;
          }
        }
      });
    });
    ov.querySelectorAll("[data-scopy]").forEach(function(b){
      b.addEventListener("click", function(){
        var id = b.getAttribute("data-scopy");
        var store = readStore();
        for (var i = 0; i < store.routes.length; i++) {
          if (store.routes[i].id === id) {
            var r = store.routes[i];
            curState.mode = "delivery";
            curState.dateIso = plusDaysIso(r.dateIso, 2);
            curState.start1 = r.start1 || FIXED_DEST;
            curState.start2 = r.start2 || curState.start1;
            curState.sameStart = r.sameStart !== false;
            curState.van1 = (r.van1 || []).slice();
            curState.van2 = (r.van2 || []).slice();
            saveCurrentRoute();
            toast(tr.copiedToast);
            break;
          }
        }
      });
    });
    ov.querySelectorAll("[data-sdel]").forEach(function(b){
      b.addEventListener("click", function(){
        var id = b.getAttribute("data-sdel");
        var store = readStore();
        store.routes = store.routes.filter(function(x){ return x.id !== id; });
        writeStore(store);
        renderRouteModal();
      });
    });
  }

  window.cgOpenTwoVanRoutePlanner = openRouteModal;

  /* ================= 7) BUTTON-INJEKTION IM TERMINBEREICH & PIN-DOCK (0 DOM-SCHLEIFE!) ================= */
  var mutating = false;
  function injectButtons(){
    if (mutating) return;
    mutating = true;
    try {
      var tr = T();
      // A) Im Terminbereich (#cgV323ApptModal) als neuer Haupt-Button
      var apptModal = document.getElementById("cgV323ApptModal");
      if (apptModal && apptModal.classList.contains("is-open")) {
        var existing = apptModal.querySelector("#cgV471ApptRouteBtn");
        if (!existing) {
          var host = apptModal.querySelector(".cg-v323-tools, .cg-v323-acts, .cg-v323-bar, .cg-v323-head, .modal-head, header") || apptModal.firstElementChild;
          if (host) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.id = "cgV471ApptRouteBtn";
            btn.className = "cg-v471-launch";
            btn.textContent = tr.openBtn;
            btn.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openRouteModal(); });
            host.appendChild(btn);
          }
        } else if (existing.textContent !== tr.openBtn) {
          existing.textContent = tr.openBtn;
        }
      }

      // B) Kompakter Schnellzugriff im Pin-Dock-Kopf neben +Neu / Sync
      var pinHead = document.querySelector("#cgFlowStackMenu .cg-fs450-head");
      if (pinHead) {
        var pBtn = pinHead.querySelector("#cgV471DockRouteBtn");
        if (!pBtn) {
          pBtn = document.createElement("button");
          pBtn.type = "button";
          pBtn.id = "cgV471DockRouteBtn";
          pBtn.className = "cg-v471-launch is-dock";
          pBtn.title = tr.title;
          pBtn.textContent = "\uD83D\uDE90";
          pBtn.addEventListener("pointerdown", function(e){ e.stopPropagation(); }, false);
          pBtn.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openRouteModal(); }, false);
          var addB = pinHead.querySelector(".cg-fs450-add");
          if (addB) pinHead.insertBefore(pBtn, addB);
          else pinHead.appendChild(pBtn);
        }
      }
    } finally {
      setTimeout(function(){ mutating = false; }, 0);
    }
  }

  var tmr = 0;
  function sched(){
    if (mutating) return;
    clearTimeout(tmr);
    tmr = setTimeout(injectButtons, 120);
  }

  document.addEventListener("click", function(e){
    if (e.target && e.target.closest && e.target.closest("#cgV471RouteModal, #cgV471ApptRouteBtn, #cgV471DockRouteBtn")) return;
    if (e.target && e.target.closest && e.target.closest("#cgV323ApptModal, #cgWpMultiDock, #cgV250MiniPinOrb, [data-open-appt], button")) sched();
  }, { passive: true, capture: true });

  try {
    new MutationObserver(function(muts){
      if (mutating) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (!t || (t.closest && t.closest("#cgV471RouteModal"))) continue;
        if (t.id === "cgV323ApptModal" || (t.closest && t.closest("#cgV323ApptModal, #cgFlowStackMenu"))) {
          sched();
          break;
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  } catch (_) {}

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ injectButtons(); setTimeout(injectButtons, 800); });
  else { injectButtons(); setTimeout(injectButtons, 800); }
})();