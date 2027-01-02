/* Clean&Go Berlin - v484 Tourenplan Pro + Vektor-Routen-Skizze (Live & PDF)
   - Kompakte Kopfzeile + einklappbare Optionen + Live Tages-KPI-Leiste (Wagen, Stopps, km, Umsatz)
   - Maßstabsoptimierte SVG-Routenskizze mit Strassennamen, Etappen-km/-Min. & Strassen-Kette
   - Waehlbar im PDF (A4 Querformat & Mobil Hochformat) — jede Tour garantiert auf exakt 1 weissen Seite!
   - Stopp-Abhaken, Direkt-Anruf, 1-Klick Wagen-Optimierung, Live-Wagennamen & Cloud-Sync
   - DE / TR / EN · Hell & Dunkel · Desktop/Laptop, S26 Ultra/neue iPhones & iPhone 13 Pro */
(function(){
  "use strict";
  if (window.__cgV484RoutesInit) return;
  window.__cgV484RoutesInit    = true;
  window.__cgV483RoutesInit    = true;
  window.__cgV473RoutesBigInit = true;
  window.__cgV472RoutesInit    = true;
  window.__cgV471RoutesInit    = true;

  var STORE_KEY     = "cg_v471_routes_v1";
  var DEFAULT_END   = "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde";
  var DEFAULT_WA_NO = "0176 64379293";

  /* ================= 1) MEHRSPRACHIGKEIT (DE / TR / EN) ================= */
  var I18N = {
    de: {
      openBtn: "\uD83D\uDE90 Tourenplan",
      title: "\uD83D\uDE90 Tourenplan",
      sub: "Kompakt-Planer (1\u20136 Wagen) \u00B7 Live-ETA, Stra\u00DFen-Etappen & 1-Seiten-PDF mit Skizze",
      tabPickup: "\uD83D\uDE90 Abholung",
      tabDelivery: "\uD83D\uDCE6 Lieferung",
      optsOpen: "\u2699\uFE0F Optionen \u25BE",
      optsClose: "\u2699\uFE0F Kompakt \u25B4",
      routeNameLbl: "Routenname",
      routeNamePh: "z.B. Montag Abhol-Tour Berlin",
      dayLbl: "Tour-Datum",
      vansLbl: "Fahrzeuge",
      vanOpts: [
        { v: "auto", l: "Auto (1\u20134 Wagen)" },
        { v: "1", l: "1 Wagen" }, { v: "2", l: "2 Wagen" }, { v: "3", l: "3 Wagen" },
        { v: "4", l: "4 Wagen (2 oben / 2 unten)" }, { v: "5", l: "5 Wagen (max. 6)" }, { v: "6", l: "6 Wagen (max. 6)" }
      ],
      timeStartLbl: "Zeitraum Start",
      timeEndLbl: "Zeitraum Ende",
      stopMinLbl: "Stoppzeit (Min.)",
      waGlobalLbl: "WhatsApp-Empf\u00E4nger (Standard)",
      startLbl: "Startpunkt (leer = Auto: 1. Kunde)",
      startPh: "Auto: 1. Kunde im Gebiet (oder Adresse eingeben)",
      endLbl: "Endpunkt (editierbar \u00B7 Standard Firma 37)",
      endPh: DEFAULT_END,
      swapSeBtn: "\u21C4 Start & Ziel tauschen",
      incPinsLbl: "Offene Pin-Entw\u00FCrfe mit Adresse einbeziehen",
      pdfMapLbl: "\uD83D\uDDFA\uFE0F Routen-Skizze & Stra\u00DFenverlauf im PDF anzeigen",
      calcBtn: "\u26A1 Berechnen",
      saveBtn: "\uD83D\uDCBE Speichern",
      vanSaveBtn: "\uD83D\uDCBE Speichern",
      vanOptBtn: "\u26A1 Optimieren",
      vanOptToast: "\u26A1 Wagen-Reihenfolge & Stra\u00DFen optimiert!",
      dirtyBadge: "\u25CF Ungespeichert",
      savedBadge: "\u2713 Gespeichert",
      pdfAllBtn: "\uD83D\uDCC4 Alle PDF",
      waAllBtn: "\uD83D\uDCAC Alle WA",
      togAllOpen: "\u25BC Alle auf",
      togAllClose: "\u25B2 Alle zu",
      vanWord: "Wagen",
      driverPh: "Fahrername eingeben...",
      vanTitlePh: "Wagen- / Tour-Name...",
      driverWaPh: "Fahrer-WA (leer = Standard)",
      stopsUnit: "Stopps",
      doneShort: "erl.",
      mapsBtn: "\uD83D\uDDFA\uFE0F Maps",
      sketchBtn: "\uD83D\uDDFA\uFE0F Karte",
      waBtn: "\uD83D\uDCAC WA",
      pdfVanBtn: "\uD83D\uDCC4 PDF",
      addStopBtn: "+ Stopp",
      etaWarn: "\u26A0\uFE0F Tour endet nach dem Zeitlimit \u2013 ggf. +1 Wagen w\u00E4hlen!",
      sketchTitle: "\uD83D\uDDFA\uFE0F Berlin-Routenkarte & Stra\u00DFenverlauf",
      sketchLegend: "Norden oben \u00B7 Gr\u00FCn = Start \u00B7 Nummern = Stopps \u00B7 Flagge = Ziel",
      finalLegLbl: "Anfahrt Ziel",
      editStopTitle: "Stopp bearbeiten",
      fldCust: "Kunde", fldAddr: "Stra\u00DFe, Hausnr., PLZ & Ort", fldPhone: "Telefon", fldSlot: "Zeitfenster", fldScope: "Auftrag / Umfang", fldPrice: "Preis",
      applyBtn: "\u2705 \u00DCbernehmen", cancelBtn: "Abbrechen", delStopBtn: "\uD83D\uDDD1\uFE0F Entfernen",
      omwBtn: "\uD83D\uDCAC Gleich da",
      omwMsg: "Hallo {name}, Clean&Go Berlin ist in ca. 15\u201320 Minuten bei Ihnen. Bis gleich!",
      emptyDay: "Keine Termine f\u00FCr dieses Datum. W\u00E4hle im Kalender einen markierten Tag oder f\u00FCge manuell einen Stopp hinzu.",
      savedListTitle: "Gespeicherte Touren",
      savedNone: "Noch keine Tour gespeichert.",
      loadBtn: "\u00D6ffnen",
      copyDelivBtn: "\uD83D\uDD01 Als Lieferung (umgekehrt)",
      copySameBtn: "\uD83D\uDD01 Als Lieferung (1:1)",
      savedToast: "\u2705 Tourenplan & Fahrzeugnamen gespeichert!",
      copiedToast: "\uD83D\uDCE6 Als Liefer-Tour \u00FCbernommen!",
      calcedToast: "\u26A1 Touren, Stra\u00DFen & Zeitplan berechnet!",
      demoLoadBtn: "\uD83E\uDDEA Test-Termine Mo/Di laden",
      demoClearBtn: "\uD83D\uDDD1\uFE0F Test-Termine entfernen",
      startPresets: [
        { lbl: "\u2728 Auto (1. Kunde)", addr: "" },
        { lbl: "Firma Luckenwalde 37", addr: DEFAULT_END },
        { lbl: "Berlin-Mitte", addr: "Alexanderplatz 1, 10178 Berlin" },
        { lbl: "Neuk\u00F6lln", addr: "Karl-Marx-Stra\u00DFe 100, 12043 Berlin" },
        { lbl: "Charlottenburg", addr: "Kurf\u00FCrstendamm 100, 10709 Berlin" }
      ],
      startTag: "Start", endTag: "Ziel",
      calMonths: ["Januar","Februar","M\u00E4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],
      calDays: ["Mo","Di","Mi","Do","Fr","Sa","So"],
      calToday: "Heute",
      pdfDocTitle: "Clean&Go Berlin \u2013 Tourenplan",
      pdfSub: "Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 \u00B7 WA 0176 87450322",
      pdfCols: { chk: "OK", no: "#", eta: "ETA / Fahrt", dist: "Bezirk / PLZ", cust: "Kunde", phone: "Telefon", addr: "Stra\u00DFe & Adresse", scope: "Auftrag / Preis" },
      pdfPrint: "\uD83D\uDDA8\uFE0F Drucken / PDF",
      pdfClose: "\u2715 Schlie\u00DFen",
      pdfA4: "\uD83D\uDCC4 A4 Quer",
      pdfMob: "\uD83D\uDCF1 Mobil Hoch",
      pdfMapOn: "\uD83D\uDDFA\uFE0F Karte: EIN",
      pdfMapOff: "\uD83D\uDDFA\uFE0F Karte: AUS"
    },
    tr: {
      openBtn: "\uD83D\uDE90 Rota Plan\u0131",
      title: "\uD83D\uDE90 Rota Plan\u0131",
      sub: "Kompakt Planlay\u0131c\u0131 (1\u20136 Ara\u00E7) \u00B7 Canl\u0131 ETA, Sokak Rotalar\u0131 & Krokili 1 Sayfa PDF",
      tabPickup: "\uD83D\uDE90 Al\u0131m",
      tabDelivery: "\uD83D\uDCE6 Teslimat",
      optsOpen: "\u2699\uFE0F Ayarlar \u25BE",
      optsClose: "\u2699\uFE0F Kompakt \u25B4",
      routeNameLbl: "Rota Ad\u0131",
      routeNamePh: "\u00D6rn. Pazartesi Berlin Turu",
      dayLbl: "Tur Tarihi",
      vansLbl: "Ara\u00E7lar",
      vanOpts: [
        { v: "auto", l: "Otomatik (1\u20134 Ara\u00E7)" },
        { v: "1", l: "1 Ara\u00E7" }, { v: "2", l: "2 Ara\u00E7" }, { v: "3", l: "3 Ara\u00E7" },
        { v: "4", l: "4 Ara\u00E7 (2 \u00FCst / 2 alt)" }, { v: "5", l: "5 Ara\u00E7 (maks. 6)" }, { v: "6", l: "6 Ara\u00E7 (maks. 6)" }
      ],
      timeStartLbl: "Ba\u015Flang\u0131\u00E7 Saati",
      timeEndLbl: "Biti\u015F Saati",
      stopMinLbl: "Durak S\u00FCresi (Dk.)",
      waGlobalLbl: "WhatsApp Numaras\u0131 (Standart)",
      startLbl: "Ba\u015Flang\u0131\u00E7 (bo\u015F = Oto: 1. M\u00FC\u015Fteri)",
      startPh: "Otomatik: B\u00F6lgedeki 1. m\u00FC\u015Fteri",
      endLbl: "Biti\u015F Noktas\u0131 (d\u00FCzenlenebilir \u00B7 Firma 37)",
      endPh: DEFAULT_END,
      swapSeBtn: "\u21C4 Ba\u015Flang\u0131\u00E7 & Biti\u015F De\u011Fi\u015Ftir",
      incPinsLbl: "Adresli a\u00E7\u0131k Pin taslaklar\u0131n\u0131 dahil et",
      pdfMapLbl: "\uD83D\uDDFA\uFE0F PDF i\u00E7inde Rota Krokisi & Sokak Zinciri g\u00F6ster",
      calcBtn: "\u26A1 Hesapla",
      saveBtn: "\uD83D\uDCBE Kaydet",
      vanSaveBtn: "\uD83D\uDCBE Kaydet",
      vanOptBtn: "\u26A1 Optimize Et",
      vanOptToast: "\u26A1 Ara\u00E7 s\u0131ras\u0131 & sokaklar optimize edildi!",
      dirtyBadge: "\u25CF Kaydedilmedi",
      savedBadge: "\u2713 Kaydedildi",
      pdfAllBtn: "\uD83D\uDCC4 T\u00FCm\u00FC PDF",
      waAllBtn: "\uD83D\uDCAC T\u00FCm\u00FC WA",
      togAllOpen: "\u25BC T\u00FCm\u00FCn\u00FC A\u00E7",
      togAllClose: "\u25B2 T\u00FCm\u00FCn\u00FC Kapat",
      vanWord: "Ara\u00E7",
      driverPh: "\u015Eof\u00F6r ad\u0131...",
      vanTitlePh: "Ara\u00E7 / Tur ad\u0131...",
      driverWaPh: "\u015Eof\u00F6r WA (bo\u015F = Standart)",
      stopsUnit: "Durak",
      doneShort: "tam.",
      mapsBtn: "\uD83D\uDDFA\uFE0F Maps",
      sketchBtn: "\uD83D\uDDFA\uFE0F Harita",
      waBtn: "\uD83D\uDCAC WA",
      pdfVanBtn: "\uD83D\uDCC4 PDF",
      addStopBtn: "+ Durak",
      etaWarn: "\u26A0\uFE0F Tur s\u00FCreden uzun \u2013 +1 ara\u00E7 se\u00E7in!",
      sketchTitle: "\uD83D\uDDFA\uFE0F Berlin Rota Haritas\u0131 & Sokaklar",
      sketchLegend: "Kuzey yukar\u0131 \u00B7 Ye\u015Fil = Ba\u015Flang\u0131\u00E7 \u00B7 Numaralar = Duraklar \u00B7 Bayrak = Biti\u015F",
      finalLegLbl: "Biti\u015Fe Gidi\u015F",
      editStopTitle: "Dura\u011F\u0131 D\u00FCzenle",
      fldCust: "M\u00FC\u015Fteri", fldAddr: "Sokak, Kap\u0131 No, PLZ & Semt", fldPhone: "Telefon", fldSlot: "Saat", fldScope: "Sipari\u015F", fldPrice: "Fiyat",
      applyBtn: "\u2705 Uygula", cancelBtn: "\u0130ptal", delStopBtn: "\uD83D\uDDD1\uFE0F Sil",
      omwBtn: "\uD83D\uDCAC Yolday\u0131z",
      omwMsg: "Merhaba {name}, Clean&Go Berlin yakla\u015F\u0131k 15\u201320 dakika i\u00E7inde adresinizde olacakt\u0131r.",
      emptyDay: "Bu tarih i\u00E7in randevu yok. Takvimden i\u015Faretli bir g\u00FCn se\u00E7in veya durak ekleyin.",
      savedListTitle: "Kay\u0131tl\u0131 Rotalar",
      savedNone: "Hen\u00FCz kay\u0131tl\u0131 rota yok.",
      loadBtn: "A\u00E7",
      copyDelivBtn: "\uD83D\uDD01 Teslimat (Ters Y\u00F6n)",
      copySameBtn: "\uD83D\uDD01 Teslimat (1:1)",
      savedToast: "\u2705 Rota plan\u0131 & ara\u00E7 adlar\u0131 kaydedildi!",
      copiedToast: "\uD83D\uDCE6 Teslimat turuna aktar\u0131ld\u0131!",
      calcedToast: "\u26A1 Rotalar, sokaklar ve saatler hesapland\u0131!",
      demoLoadBtn: "\uD83E\uDDEA Test Randevular\u0131 Y\u00FCkle",
      demoClearBtn: "\uD83D\uDDD1\uFE0F Testleri Sil",
      startPresets: [
        { lbl: "\u2728 Oto (1. M\u00FC\u015Fteri)", addr: "" },
        { lbl: "Firma Luckenwalde 37", addr: DEFAULT_END },
        { lbl: "Berlin-Mitte", addr: "Alexanderplatz 1, 10178 Berlin" },
        { lbl: "Neuk\u00F6lln", addr: "Karl-Marx-Stra\u00DFe 100, 12043 Berlin" },
        { lbl: "Charlottenburg", addr: "Kurf\u00FCrstendamm 100, 10709 Berlin" }
      ],
      startTag: "Ba\u015Flang\u0131\u00E7", endTag: "Biti\u015F",
      calMonths: ["Ocak","\u015Eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011Fustos","Eyl\u00FCl","Ekim","Kas\u0131m","Aral\u0131k"],
      calDays: ["Pt","Sa","\u00C7a","Pe","Cu","Ct","Pz"],
      calToday: "Bug\u00FCn",
      pdfDocTitle: "Clean&Go Berlin \u2013 Rota Plan\u0131",
      pdfSub: "Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 \u00B7 WA 0176 87450322",
      pdfCols: { chk: "OK", no: "#", eta: "Saat / S\u00FCre", dist: "B\u00F6lge / PLZ", cust: "M\u00FC\u015Fteri", phone: "Telefon", addr: "Sokak & Adres", scope: "Sipari\u015F / Fiyat" },
      pdfPrint: "\uD83D\uDDA8\uFE0F Yazd\u0131r / PDF",
      pdfClose: "\u2715 Kapat",
      pdfA4: "\uD83D\uDCC4 A4 Yatay",
      pdfMob: "\uD83D\uDCF1 Mobil Dikey",
      pdfMapOn: "\uD83D\uDDFA\uFE0F Harita: A\u00C7IK",
      pdfMapOff: "\uD83D\uDDFA\uFE0F Harita: KAPALI"
    },
    en: {
      openBtn: "\uD83D\uDE90 Route Plan",
      title: "\uD83D\uDE90 Route Plan",
      sub: "Compact Planner (1\u20136 vans) \u00B7 Live ETA, Street Legs & 1-Page PDF with Route Sketch",
      tabPickup: "\uD83D\uDE90 Pickup",
      tabDelivery: "\uD83D\uDCE6 Delivery",
      optsOpen: "\u2699\uFE0F Options \u25BE",
      optsClose: "\u2699\uFE0F Compact \u25B4",
      routeNameLbl: "Route Name",
      routeNamePh: "e.g. Monday Pickup Berlin",
      dayLbl: "Tour Date",
      vansLbl: "Vehicles",
      vanOpts: [
        { v: "auto", l: "Auto (1\u20134 Vans)" },
        { v: "1", l: "1 Van" }, { v: "2", l: "2 Vans" }, { v: "3", l: "3 Vans" },
        { v: "4", l: "4 Vans (2 top / 2 bottom)" }, { v: "5", l: "5 Vans (max 6)" }, { v: "6", l: "6 Vans (max 6)" }
      ],
      timeStartLbl: "Window Start",
      timeEndLbl: "Window End",
      stopMinLbl: "Stop Time (min)",
      waGlobalLbl: "WhatsApp Recipient (Default)",
      startLbl: "Start Point (empty = Auto: 1st stop)",
      startPh: "Auto: 1st stop in zone (or enter address)",
      endLbl: "End Point (editable \u00B7 Default Company 37)",
      endPh: DEFAULT_END,
      swapSeBtn: "\u21C4 Swap Start & End",
      incPinsLbl: "Include open Pin drafts with address",
      pdfMapLbl: "\uD83D\uDDFA\uFE0F Include Route Map Sketch & Street Chain in PDF",
      calcBtn: "\u26A1 Calculate",
      saveBtn: "\uD83D\uDCBE Save",
      vanSaveBtn: "\uD83D\uDCBE Save",
      vanOptBtn: "\u26A1 Optimize",
      vanOptToast: "\u26A1 Van stop order & streets optimized!",
      dirtyBadge: "\u25CF Unsaved",
      savedBadge: "\u2713 Saved",
      pdfAllBtn: "\uD83D\uDCC4 All PDF",
      waAllBtn: "\uD83D\uDCAC All WA",
      togAllOpen: "\u25BC Expand all",
      togAllClose: "\u25B2 Collapse all",
      vanWord: "Van",
      driverPh: "Driver name...",
      vanTitlePh: "Van / Tour name...",
      driverWaPh: "Driver WA (empty = Default)",
      stopsUnit: "Stops",
      doneShort: "done",
      mapsBtn: "\uD83D\uDDFA\uFE0F Maps",
      sketchBtn: "\uD83D\uDDFA\uFE0F Map",
      waBtn: "\uD83D\uDCAC WA",
      pdfVanBtn: "\uD83D\uDCC4 PDF",
      addStopBtn: "+ Stop",
      etaWarn: "\u26A0\uFE0F Tour exceeds time window \u2013 add +1 van!",
      sketchTitle: "\uD83D\uDDFA\uFE0F Berlin Route Map & Roads",
      sketchLegend: "North up \u00B7 Green = Start \u00B7 Numbers = Stops \u00B7 Flag = End",
      finalLegLbl: "To Destination",
      editStopTitle: "Edit Stop",
      fldCust: "Customer", fldAddr: "Street, No., ZIP & City", fldPhone: "Phone", fldSlot: "Time Slot", fldScope: "Order / Scope", fldPrice: "Price",
      applyBtn: "\u2705 Apply", cancelBtn: "Cancel", delStopBtn: "\uD83D\uDDD1\uFE0F Delete",
      omwBtn: "\uD83D\uDCAC On the way",
      omwMsg: "Hello {name}, Clean&Go Berlin will arrive in approx. 15\u201320 minutes. See you soon!",
      emptyDay: "No appointments for this date. Pick a marked date in the calendar or add a stop manually.",
      savedListTitle: "Saved Routes",
      savedNone: "No saved routes yet.",
      loadBtn: "Open",
      copyDelivBtn: "\uD83D\uDD01 Copy Delivery (Reverse)",
      copySameBtn: "\uD83D\uDD01 Copy Delivery (1:1)",
      savedToast: "\u2705 Route plan & vehicle names saved!",
      copiedToast: "\uD83D\uDCE6 Copied to Delivery!",
      calcedToast: "\u26A1 Routes, streets & ETAs calculated!",
      demoLoadBtn: "\uD83E\uDDEA Load Mon/Tue Test Data",
      demoClearBtn: "\uD83D\uDDD1\uFE0F Remove Test Data",
      startPresets: [
        { lbl: "\u2728 Auto (1st Stop)", addr: "" },
        { lbl: "Company Luckenwalde 37", addr: DEFAULT_END },
        { lbl: "Berlin-Mitte", addr: "Alexanderplatz 1, 10178 Berlin" },
        { lbl: "Neuk\u00F6lln", addr: "Karl-Marx-Stra\u00DFe 100, 12043 Berlin" },
        { lbl: "Charlottenburg", addr: "Kurf\u00FCrstendamm 100, 10709 Berlin" }
      ],
      startTag: "Start", endTag: "End",
      calMonths: ["January","February","March","April","May","June","July","August","September","October","November","December"],
      calDays: ["Mo","Tu","We","Th","Fr","Sa","Su"],
      calToday: "Today",
      pdfDocTitle: "Clean&Go Berlin \u2013 Route Plan",
      pdfSub: "Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 \u00B7 WA 0176 87450322",
      pdfCols: { chk: "OK", no: "#", eta: "ETA / Leg", dist: "District / ZIP", cust: "Customer", phone: "Phone", addr: "Street & Address", scope: "Order / Price" },
      pdfPrint: "\uD83D\uDDA8\uFE0F Print / PDF",
      pdfClose: "\u2715 Close",
      pdfA4: "\uD83D\uDCC4 A4 Landscape",
      pdfMob: "\uD83D\uDCF1 Mobile Portrait",
      pdfMapOn: "\uD83D\uDDFA\uFE0F Map: ON",
      pdfMapOff: "\uD83D\uDDFA\uFE0F Map: OFF"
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
      box.id = "cgV468Toast"; box.className = "cg-v468-toast";
      document.body.appendChild(box);
    }
    box.innerHTML = "<span>" + esc(msg) + "</span>";
    box.classList.add("is-on");
    clearTimeout(box.__tmr);
    box.__tmr = setTimeout(function(){ box.classList.remove("is-on"); }, 3000);
  }

  /* ================= 2) BERLIN GEO-ENGINE, STRASSEN-FORMAT & K-WAGEN-CLUSTERING ================= */
  var ZIP3_GEO = {
    "101": { n: "Mitte", lat: 52.5200, lon: 13.4050 }, "102": { n: "Friedrichshain", lat: 52.5158, lon: 13.4543 },
    "103": { n: "Lichtenberg", lat: 52.5130, lon: 13.4995 }, "104": { n: "Prenzlauer Berg", lat: 52.5388, lon: 13.4244 },
    "105": { n: "Moabit", lat: 52.5260, lon: 13.3440 }, "106": { n: "Charlottenburg", lat: 52.5070, lon: 13.3140 },
    "107": { n: "Wilmersdorf", lat: 52.4950, lon: 13.3400 }, "108": { n: "Sch\u00F6neberg", lat: 52.4840, lon: 13.3560 },
    "109": { n: "Kreuzberg", lat: 52.4986, lon: 13.4090 }, "120": { n: "Neuk\u00F6lln", lat: 52.4780, lon: 13.4380 },
    "121": { n: "Steglitz / Sch\u00F6neb.", lat: 52.4620, lon: 13.3560 }, "122": { n: "Lichterfelde", lat: 52.4260, lon: 13.3380 },
    "123": { n: "Britz / Rudow", lat: 52.4320, lon: 13.4560 }, "124": { n: "Treptow", lat: 52.4580, lon: 13.5050 },
    "125": { n: "K\u00F6penick", lat: 52.4420, lon: 13.5750 }, "126": { n: "Marzahn-Hellersd.", lat: 52.5350, lon: 13.5680 },
    "130": { n: "Hohensch\u00F6nh.", lat: 52.5560, lon: 13.4950 }, "131": { n: "Pankow", lat: 52.5820, lon: 13.4180 },
    "133": { n: "Wedding", lat: 52.5480, lon: 13.3660 }, "134": { n: "Reinickendorf", lat: 52.5740, lon: 13.3360 },
    "135": { n: "Spandau", lat: 52.5480, lon: 13.2180 }, "136": { n: "Siemensstadt", lat: 52.5380, lon: 13.2680 },
    "140": { n: "Westend", lat: 52.5120, lon: 13.2650 }, "141": { n: "Zehlendorf", lat: 52.4420, lon: 13.2580 },
    "144": { n: "Potsdam", lat: 52.3906, lon: 13.0645 }, "145": { n: "Teltow", lat: 52.3980, lon: 13.2620 },
    "149": { n: "Luckenwalde", lat: 52.0886, lon: 13.1645 }, "158": { n: "Blankenfelde", lat: 52.3320, lon: 13.4120 }
  };
  var NAME_GEO = [
    [/luckenwalde/i, "Luckenwalde", 52.0886, 13.1645], [/neuk\u00F6lln|neukoelln|britz|rudow/i, "Neuk\u00F6lln", 52.466, 13.445],
    [/kreuzberg/i, "Kreuzberg", 52.4986, 13.4090], [/wedding/i, "Wedding", 52.5480, 13.3660],
    [/moabit|tiergarten/i, "Moabit", 52.5260, 13.3440], [/mitte/i, "Mitte", 52.5200, 13.4050],
    [/friedrichshain/i, "Friedrichshain", 52.5158, 13.4543], [/prenzlauer/i, "Prenzlauer Berg", 52.5388, 13.4244],
    [/pankow/i, "Pankow", 52.5720, 13.4180], [/charlottenburg/i, "Charlottenburg", 52.5070, 13.3140],
    [/wilmersdorf/i, "Wilmersdorf", 52.4940, 13.3180], [/sch\u00F6neberg|schoeneberg/i, "Sch\u00F6neberg", 52.482, 13.350],
    [/tempelhof/i, "Tempelhof", 52.452, 13.385], [/steglitz|lichterfelde/i, "Steglitz", 52.445, 13.332],
    [/zehlendorf|dahlem/i, "Zehlendorf", 52.438, 13.255], [/spandau/i, "Spandau", 52.536, 13.200],
    [/reinickendorf|tegel/i, "Reinickendorf", 52.582, 13.326], [/lichtenberg/i, "Lichtenberg", 52.505, 13.505],
    [/marzahn|hellersdorf/i, "Marzahn-Hellersd.", 52.530, 13.575], [/treptow|k\u00F6penick|koepenick/i, "Treptow-K\u00F6penick", 52.448, 13.545],
    [/potsdam/i, "Potsdam", 52.3906, 13.0645], [/teltow/i, "Teltow", 52.3980, 13.2620]
  ];

  function extractStreet(addr){
    var s = String(addr || "").trim();
    if (!s) return "\u2014";
    var part = s.split(",")[0].replace(/\b\d{5}\b.*$/, "").trim();
    return part || s;
  }
  function extractStreetShort(addr){
    var st = extractStreet(addr)
      .replace(/stra\u00DFe/gi, "str.")
      .replace(/strasse/gi, "str.")
      .replace(/Landstr\./gi, "Landstr.")
      .replace(/\s+/g, " ").trim();
    return st.length > 22 ? (st.slice(0, 21) + "\u2026") : st;
  }
  function extractRestAddr(addr){
    var s = String(addr || "").trim(), idx = s.indexOf(",");
    return idx >= 0 ? s.slice(idx + 1).trim() : "";
  }

  function geoFromAddress(addr){
    var s = String(addr || "").trim(), m = s.match(/\b(\d{5})\b/);
    if (m && ZIP3_GEO[m[1].slice(0, 3)]) {
      var hit = ZIP3_GEO[m[1].slice(0, 3)], sub = parseInt(m[1].slice(3), 10) || 0;
      // Deterministischer feiner Strassen-Offset, damit 2 Kunden in gleicher PLZ auf der Skizze nicht uebereinanderliegen
      var h = 0; for (var j = 0; j < s.length; j++) h = ((h << 5) - h + s.charCodeAt(j)) | 0;
      return {
        zip: m[1], district: hit.n,
        lat: hit.lat + ((sub % 10) - 4.5) * 0.0022 + ((Math.abs(h) % 9) - 4) * 0.0014,
        lon: hit.lon + (Math.floor(sub / 10) - 4.5) * 0.0030 + ((Math.abs(h >> 4) % 9) - 4) * 0.0020
      };
    }
    for (var i = 0; i < NAME_GEO.length; i++) if (NAME_GEO[i][0].test(s)) return { zip: m ? m[1] : "", district: NAME_GEO[i][1], lat: NAME_GEO[i][2], lon: NAME_GEO[i][3] };
    return { zip: m ? m[1] : "", district: "Berlin", lat: 52.5050, lon: 13.3900 };
  }
  function distKm(a, b){ var dLat = (a[0] - b[0]) * 111.0, dLon = (a[1] - b[1]) * 67.6; return Math.sqrt(dLat * dLat + dLon * dLon); }
  function roadKm(a, b){ return distKm(a, b) * 1.26; }
  function travelMins(km){ return km <= 14 ? Math.max(4, Math.round((km / 24) * 60)) : Math.round((14 / 24) * 60 + ((km - 14) / 58) * 60); }
  function fmtKm(km){ return km < 10 ? km.toFixed(1).replace(".", ",") : String(Math.round(km)); }

  function optimizeVanStops(stops, startCoord, endCoord){
    if (stops.length <= 1) return stops.slice();
    var pool = stops.slice(), ord = [], cur = startCoord;
    if (!cur) {
      var farIdx = 0, farDist = -1;
      for (var f = 0; f < pool.length; f++) { var df = distKm([pool[f].lat, pool[f].lon], endCoord); if (df > farDist) { farDist = df; farIdx = f; } }
      var firstStop = pool.splice(farIdx, 1)[0];
      ord.push(firstStop); cur = [firstStop.lat, firstStop.lon];
    }
    while (pool.length) {
      var bestIdx = 0, bestScore = Infinity;
      for (var i = 0; i < pool.length; i++) {
        var c = [pool[i].lat, pool[i].lon], sc = distKm(cur, c);
        if (pool.length > 1) sc -= distKm(c, endCoord) * 0.14;
        if (sc < bestScore) { bestScore = sc; bestIdx = i; }
      }
      var picked = pool.splice(bestIdx, 1)[0];
      ord.push(picked); cur = [picked.lat, picked.lon];
    }
    function totalLen(arr){
      var sum = startCoord ? distKm(startCoord, [arr[0].lat, arr[0].lon]) : 0;
      for (var k = 0; k < arr.length - 1; k++) sum += distKm([arr[k].lat, arr[k].lon], [arr[k + 1].lat, arr[k + 1].lon]);
      return sum + distKm([arr[arr.length - 1].lat, arr[arr.length - 1].lon], endCoord);
    }
    var improved = true, guard = 0;
    while (improved && guard < 40) {
      improved = false; guard++;
      var baseLen = totalLen(ord);
      for (var i = 0; i < ord.length - 1; i++) {
        for (var j = i + 1; j < ord.length; j++) {
          var cand = ord.slice(0, i).concat(ord.slice(i, j + 1).reverse(), ord.slice(j + 1));
          if (totalLen(cand) + 0.05 < baseLen) { ord = cand; baseLen = totalLen(cand); improved = true; }
        }
      }
    }
    return ord;
  }

  function splitIntoKZones(stops, k){
    k = Math.max(1, Math.min(6, k));
    if (k === 1 || stops.length <= 1) { var r1 = [stops.slice()]; while (r1.length < k) r1.push([]); return r1; }
    var useK = Math.min(k, stops.length);
    var sorted = stops.slice().sort(function(a, b){ return (a.lon - b.lon) || (b.lat - a.lat); });
    var centers = [];
    for (var c = 0; c < useK; c++) {
      var idx = Math.min(sorted.length - 1, Math.floor((c + 0.5) * sorted.length / useK));
      centers.push([sorted[idx].lat, sorted[idx].lon]);
    }
    var groups = [];
    for (var it = 0; it < 5; it++) {
      groups = []; for (var g = 0; g < useK; g++) groups.push([]);
      for (var s = 0; s < stops.length; s++) {
        var pt = [stops[s].lat, stops[s].lon], bestG = 0, bestD = Infinity;
        for (var j = 0; j < useK; j++) { var d = distKm(pt, centers[j]); if (d < bestD) { bestD = d; bestG = j; } }
        groups[bestG].push(stops[s]);
      }
      for (var j2 = 0; j2 < useK; j2++) {
        if (!groups[j2].length) continue;
        var sLat = 0, sLon = 0;
        for (var m = 0; m < groups[j2].length; m++) { sLat += groups[j2][m].lat; sLon += groups[j2][m].lon; }
        centers[j2] = [sLat / groups[j2].length, sLon / groups[j2].length];
      }
    }
    var maxAllowed = Math.max(2, Math.ceil(stops.length / useK) + 1);
    for (var pass = 0; pass < 8; pass++) {
      groups.sort(function(a, b){ return b.length - a.length; });
      if (groups[0].length <= maxAllowed && groups[useK - 1].length > 0) break;
      var big = groups[0], small = groups[useK - 1];
      if (big.length <= 1) break;
      var targetC = small.length
        ? [small.reduce(function(a, x){ return a + x.lat; }, 0) / small.length, small.reduce(function(a, x){ return a + x.lon; }, 0) / small.length]
        : [big[big.length - 1].lat, big[big.length - 1].lon];
      big.sort(function(a, b){ return distKm([a.lat, a.lon], targetC) - distKm([b.lat, b.lon], targetC); });
      small.push(big.shift());
    }
    groups.sort(function(a, b){
      var lonA = a.length ? a.reduce(function(s, x){ return s + x.lon; }, 0) / a.length : 99;
      var lonB = b.length ? b.reduce(function(s, x){ return s + x.lon; }, 0) / b.length : 99;
      return lonA - lonB;
    });
    while (groups.length < k) groups.push([]);
    return groups;
  }

  /* ================= 3) ZEITRAUM, DETAILLIERTE ETAPPEN (KM/MIN) & SPEICHER ================= */
  function parseTimeMin(hm){ var m = String(hm || "08:30").match(/(\d{1,2}):(\d{2})/); return m ? Math.min(1439, Math.max(0, parseInt(m[1], 10) * 60 + parseInt(m[2], 10))) : 510; }
  function fmtTimeMin(totalMin){ var m = ((Math.round(totalMin) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
  function parseEuro(priceStr){ var n = parseFloat(String(priceStr || "").replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3})/g, "").replace(",", ".")); return isNaN(n) ? 0 : n; }
  function fmtEuro(n){ return n.toFixed(2).replace(".", ",") + " \u20AC"; }
  function cleanAddr(a){ var s = String(a || "").replace(/\s+/g, " ").trim(); return (!s || s === "\u2014" || s === "-" || s.length < 3) ? "" : s; }
  function sanitizeWaNumber(raw){
    var d = String(raw || DEFAULT_WA_NO).replace(/[^\d+]/g, "") || DEFAULT_WA_NO.replace(/[^\d]/g, "");
    if (d.indexOf("+") === 0) d = d.slice(1);
    else if (d.indexOf("00") === 0) d = d.slice(2);
    else if (d.indexOf("0") === 0) d = "49" + d.slice(1);
    return d;
  }
  function vanDisplayName(van, idx){ var t = van && van.title ? String(van.title).trim() : ""; return t || (T().vanWord + " " + (idx + 1)); }
  function vanMoveLabel(van, idx){ var full = vanDisplayName(van, idx); return full.length > 15 ? (full.slice(0, 14) + "\u2026") : full; }

  function computeVanSchedule(van, state){
    var startMin = parseTimeMin((van && van.timeStart) || state.timeStart || "08:30");
    var limitMin = parseTimeMin((van && van.timeEnd)   || state.timeEnd   || "17:00");
    var stopMin  = Math.max(1, Math.min(90, parseInt(state.stopMin, 10) || 8));
    var sStr = cleanAddr(van.startAddr || state.startAddr);
    var eStr = cleanAddr(van.endAddr   || state.endAddr) || DEFAULT_END;
    var sGeo = sStr ? geoFromAddress(sStr) : null;
    var eGeo = geoFromAddress(eStr);
    var sCoord = sGeo ? [sGeo.lat, sGeo.lon] : null;
    var eCoord = [eGeo.lat, eGeo.lon];

    var curMin = startMin, totalKm = 0, totalEuro = 0, doneCount = 0, stopEtas = [];
    for (var i = 0; i < van.stops.length; i++) {
      var st = van.stops[i], pt = [st.lat, st.lon], legKm = 0, legMin = 0;
      if (i === 0) {
        if (sCoord) { legKm = roadKm(sCoord, pt); legMin = travelMins(legKm); totalKm += legKm; curMin += legMin; }
      } else {
        legKm = roadKm([van.stops[i - 1].lat, van.stops[i - 1].lon], pt);
        legMin = travelMins(legKm);
        totalKm += legKm; curMin += legMin;
      }
      var arrMin = curMin, depMin = arrMin + stopMin;
      curMin = depMin;
      if (st.done) doneCount++;
      stopEtas.push({ arr: fmtTimeMin(arrMin), dep: fmtTimeMin(depMin), legKm: legKm, legMin: legMin });
      totalEuro += parseEuro(st.price);
    }

    var endArrMin = curMin, endLegKm = 0, endLegMin = 0;
    if (van.stops.length) {
      endLegKm = roadKm([van.stops[van.stops.length - 1].lat, van.stops[van.stops.length - 1].lon], eCoord);
      endLegMin = travelMins(endLegKm);
      totalKm += endLegKm; endArrMin = curMin + endLegMin;
    }

    return {
      km: Math.round(totalKm), euro: totalEuro, doneCount: doneCount,
      startTime: fmtTimeMin(startMin), endTime: fmtTimeMin(endArrMin),
      overLimit: van.stops.length > 0 && endArrMin > limitMin,
      stopEtas: stopEtas, endLegKm: endLegKm, endLegMin: endLegMin,
      startCoord: sCoord, endCoord: eCoord,
      hasCustomStart: !!sStr,
      effectiveStart: sStr || (van.stops.length ? (van.stops[0].address + " (1. Stopp)") : "\u2014"),
      effectiveEnd: eStr
    };
  }

  /* ================= 4) VEKTOR-ROUTEN-SKIZZE (SVG) + STRASSEN-ETAPPEN-KETTE =================
     - Intelligente Anti-Quetsch-Projektion: Berlin-Stopps nutzen 78% der Karte voll aus;
       ein weiter suedlicher Depot-Punkt (z.B. Luckenwalde) wird sauber im Sued-Streifen angebunden!
     - Kollisionsvermeidung fuer Strassen-Labels + Nordpfeil + Distanz/Fahrzeit pro Etappe
     - Identisch gestochen scharf in der Live-Vorschau UND im weissen A4-/Mobil-PDF! */
  var VAN_COLORS = ["#0e7490", "#7c3aed", "#d97706", "#16a34a", "#db2777", "#2563eb"];

  /* ================= 4) FARBIGE BERLIN-KARTE + ECHTES STRASSEN-ROUTING (100% LIZENZFREI) ================= */
  var BERLIN_DIST_POLYS = [
    { n: "Spandau",        fill: "#e0e7ff", lbl: [52.540, 13.190], pts: [[52.605,13.140],[52.600,13.245],[52.550,13.265],[52.515,13.245],[52.455,13.200],[52.440,13.135],[52.525,13.115]] },
    { n: "Reinickendorf",  fill: "#ede9fe", lbl: [52.590, 13.320], pts: [[52.648,13.240],[52.642,13.385],[52.565,13.390],[52.555,13.315],[52.550,13.265],[52.600,13.245]] },
    { n: "Pankow",         fill: "#dcfce7", lbl: [52.582, 13.430], pts: [[52.660,13.385],[52.645,13.505],[52.560,13.505],[52.532,13.455],[52.528,13.405],[52.565,13.390]] },
    { n: "Mitte",          fill: "#fef3c7", lbl: [52.528, 13.372], pts: [[52.565,13.340],[52.565,13.395],[52.528,13.418],[52.507,13.412],[52.505,13.350],[52.520,13.320],[52.552,13.315]] },
    { n: "Charlottenburg", fill: "#e0f2fe", lbl: [52.504, 13.296], pts: [[52.550,13.265],[52.548,13.320],[52.520,13.320],[52.505,13.350],[52.482,13.332],[52.470,13.280],[52.468,13.205],[52.515,13.245]] },
    { n: "Friedrichshain-\nKreuzberg", fill: "#fce7f3", lbl: [52.504, 13.430], pts: [[52.528,13.418],[52.532,13.465],[52.505,13.485],[52.488,13.450],[52.486,13.385],[52.505,13.380],[52.507,13.412]] },
    { n: "Lichtenberg",    fill: "#f3e8ff", lbl: [52.522, 13.508], pts: [[52.575,13.495],[52.565,13.545],[52.490,13.545],[52.482,13.500],[52.505,13.485],[52.532,13.465]] },
    { n: "Marzahn-\nHellersdorf", fill: "#fef9c3", lbl: [52.530, 13.588], pts: [[52.575,13.545],[52.560,13.645],[52.485,13.640],[52.490,13.545]] },
    { n: "Steglitz-\nZehlendorf", fill: "#ecfccb", lbl: [52.442, 13.285], pts: [[52.470,13.205],[52.470,13.280],[52.472,13.345],[52.415,13.355],[52.398,13.300],[52.405,13.170],[52.435,13.135]] },
    { n: "Tempelhof-\nSch\u00F6neberg", fill: "#ffedd5", lbl: [52.456, 13.376], pts: [[52.505,13.350],[52.505,13.380],[52.486,13.385],[52.484,13.415],[52.392,13.412],[52.398,13.355],[52.472,13.345],[52.482,13.332]] },
    { n: "Neuk\u00F6lln",  fill: "#fae8ff", lbl: [52.455, 13.448], pts: [[52.488,13.415],[52.488,13.455],[52.462,13.475],[52.410,13.510],[52.392,13.465],[52.392,13.412]] },
    { n: "Treptow-\nK\u00F6penick", fill: "#ccfbf1", lbl: [52.446, 13.548], pts: [[52.505,13.485],[52.490,13.545],[52.485,13.640],[52.435,13.710],[52.388,13.640],[52.392,13.510],[52.462,13.475]] }
  ];

  var BERLIN_PARKS = [
    [[52.519,13.338],[52.518,13.374],[52.509,13.372],[52.510,13.338]],
    [[52.498,13.210],[52.495,13.265],[52.445,13.250],[52.448,13.190]],
    [[52.492,13.460],[52.492,13.488],[52.478,13.488],[52.478,13.460]],
    [[52.476,13.390],[52.476,13.416],[52.466,13.416],[52.466,13.390]]
  ];

  var BERLIN_WATERS = [
    { w: 3.4, pts: [[52.432,13.645],[52.446,13.575],[52.468,13.515],[52.496,13.465],[52.512,13.425],[52.522,13.385],[52.523,13.330],[52.536,13.215]] },
    { w: 4.2, pts: [[52.615,13.225],[52.570,13.220],[52.536,13.215],[52.490,13.195],[52.440,13.165],[52.408,13.120]] },
    { w: 2.0, pts: [[52.505,13.335],[52.502,13.370],[52.496,13.405],[52.494,13.448]] },
    { w: 2.0, pts: [[52.408,13.170],[52.418,13.285],[52.445,13.395],[52.458,13.465],[52.442,13.525]] }
  ];

  var ROAD_NODES = {
    spandau:      { lat: 52.536, lon: 13.200, lbl: "Spandau" },
    tegel:        { lat: 52.582, lon: 13.290, lbl: "A111 Tegel" },
    reinick:      { lat: 52.576, lon: 13.345, lbl: "B96 Reinickend." },
    pankow:       { lat: 52.570, lon: 13.408, lbl: "Pankow" },
    wedding:      { lat: 52.548, lon: 13.364, lbl: "M\u00FCllerstr." },
    prenzl:       { lat: 52.541, lon: 13.414, lbl: "Sch\u00F6nhauser" },
    weissensee:   { lat: 52.548, lon: 13.465, lbl: "B2 Wei\u00DFensee" },
    moabit:       { lat: 52.526, lon: 13.344, lbl: "Turmstr." },
    charl_n:      { lat: 52.528, lon: 13.295, lbl: "A100 Nord" },
    funkturm:     { lat: 52.502, lon: 13.278, lbl: "AD Funkturm" },
    kudamm:       { lat: 52.505, lon: 13.314, lbl: "Kantstr./Kudamm" },
    zoo:          { lat: 52.507, lon: 13.332, lbl: "Zoo" },
    stern:        { lat: 52.514, lon: 13.350, lbl: "Gr. Stern" },
    mitte:        { lat: 52.520, lon: 13.388, lbl: "Friedrichstr." },
    alex:         { lat: 52.522, lon: 13.413, lbl: "Alexanderpl." },
    frankfurter:  { lat: 52.515, lon: 13.454, lbl: "Frankfurter Tor" },
    lichtenberg:  { lat: 52.513, lon: 13.498, lbl: "Lichtenberg" },
    marzahn:      { lat: 52.536, lon: 13.555, lbl: "Marzahn" },
    fehrbelliner: { lat: 52.490, lon: 13.314, lbl: "Fehrbelliner Pl." },
    schoeneberg:  { lat: 52.485, lon: 13.355, lbl: "Hauptstr." },
    potsdamer:    { lat: 52.509, lon: 13.376, lbl: "Potsdamer Pl." },
    mehring:      { lat: 52.494, lon: 13.388, lbl: "Mehringdamm" },
    kotti:        { lat: 52.499, lon: 13.418, lbl: "Kottb. Tor" },
    ostkreuz:     { lat: 52.503, lon: 13.469, lbl: "Ostkreuz" },
    innsbrucker:  { lat: 52.478, lon: 13.344, lbl: "A100 Innsbr. Pl." },
    suedkreuz:    { lat: 52.474, lon: 13.366, lbl: "A100 S\u00FCdkreuz" },
    tempelhof:    { lat: 52.464, lon: 13.386, lbl: "Tempelhof B96" },
    hermann:      { lat: 52.487, lon: 13.425, lbl: "Hermannpl." },
    neukoelln:    { lat: 52.471, lon: 13.442, lbl: "Karl-Marx-Str." },
    treptow:      { lat: 52.474, lon: 13.475, lbl: "A100 Treptow" },
    dahlem:       { lat: 52.456, lon: 13.285, lbl: "Clayallee" },
    steglitz:     { lat: 52.457, lon: 13.322, lbl: "Schlo\u00DFstr." },
    zehlendorf:   { lat: 52.434, lon: 13.258, lbl: "Zehlendorf B1" },
    avus_s:       { lat: 52.425, lon: 13.208, lbl: "A115 Zehlendorf" },
    lichterfelde: { lat: 52.426, lon: 13.332, lbl: "B101 Lichterf." },
    mariendorf:   { lat: 52.435, lon: 13.386, lbl: "B96 Mariendorf" },
    britz:        { lat: 52.444, lon: 13.445, lbl: "Britzer Damm" },
    baumschulen:  { lat: 52.456, lon: 13.495, lbl: "K\u00F6penicker Lstr." },
    adlershof:    { lat: 52.434, lon: 13.535, lbl: "A113 Adlershof" },
    koepenick:    { lat: 52.446, lon: 13.575, lbl: "K\u00F6penick" },
    rudow:        { lat: 52.418, lon: 13.495, lbl: "A113 Rudow" },
    a115_sued:    { lat: 52.392, lon: 13.208, lbl: "A115 S\u00FCd" },
    b101_sued:    { lat: 52.392, lon: 13.338, lbl: "B101 S\u00FCd" },
    a113_sued:    { lat: 52.392, lon: 13.515, lbl: "A113 S\u00FCd" }
  };

  var ROAD_EDGES = [
    ["spandau","charl_n","Heerstr./B5"], ["spandau","funkturm","Heerstr."], ["spandau","tegel","A111"],
    ["tegel","charl_n","A111"], ["tegel","reinick","B96"], ["reinick","wedding","M\u00FCllerstr."],
    ["reinick","pankow","B96a"], ["wedding","moabit","M\u00FCllerstr."], ["wedding","mitte","Chausseestr."],
    ["wedding","prenzl","Bornholmer Str."], ["pankow","prenzl","Sch\u00F6nhauser Allee"], ["pankow","weissensee","Berliner Allee"],
    ["prenzl","alex","Sch\u00F6nhauser Allee"], ["prenzl","weissensee","Greifswalder Str."], ["weissensee","lichtenberg","Landsberger Allee"],
    ["weissensee","marzahn","Landsberger Allee"], ["charl_n","funkturm","A100"], ["charl_n","moabit","Beusselstr."],
    ["charl_n","kudamm","Otto-Suhr-Allee"], ["funkturm","kudamm","Kantstr."], ["funkturm","fehrbelliner","A100"],
    ["funkturm","avus_s","A115"], ["funkturm","dahlem","Clayallee"], ["kudamm","zoo","Kantstr."],
    ["kudamm","fehrbelliner","Brandenburgische Str."], ["zoo","moabit","Alt-Moabit"], ["zoo","stern","Str. des 17. Juni"],
    ["zoo","schoeneberg","Tauentzienstr."], ["moabit","stern","Turmstr."], ["moabit","mitte","Invalidenstr."],
    ["stern","mitte","Unter den Linden"], ["stern","potsdamer","Tiergarten"], ["mitte","alex","Karl-Liebknecht-Str."],
    ["mitte","potsdamer","Friedrichstr."], ["potsdamer","schoeneberg","Potsdamer Str."], ["potsdamer","mehring","Stresemannstr."],
    ["alex","frankfurter","Frankfurter Allee"], ["alex","kotti","Heinrich-Heine-Str."], ["frankfurter","ostkreuz","Warschauer Str."],
    ["frankfurter","lichtenberg","Frankfurter Allee"], ["frankfurter","kotti","Skalitzer Str."], ["lichtenberg","marzahn","B1/B5"],
    ["lichtenberg","ostkreuz","M\u00F6llendorffstr."], ["ostkreuz","treptow","Stralauer Allee"], ["ostkreuz","kotti","Oberbaum"],
    ["fehrbelliner","innsbrucker","A100"], ["fehrbelliner","steglitz","Bundesallee"], ["fehrbelliner","dahlem","Hohenzollerndamm"],
    ["schoeneberg","innsbrucker","Hauptstr."], ["schoeneberg","mehring","Yorckstr."], ["innsbrucker","steglitz","Schlo\u00DFstr."],
    ["innsbrucker","suedkreuz","A100"], ["suedkreuz","tempelhof","A100"], ["suedkreuz","lichterfelde","B101"],
    ["mehring","tempelhof","Tempelhofer Damm"], ["mehring","kotti","Oranienstr."], ["mehring","hermann","Urbanstr."],
    ["kotti","hermann","Kottbusser Damm"], ["hermann","neukoelln","Karl-Marx-Str."], ["hermann","tempelhof","Columbiadamm"],
    ["tempelhof","neukoelln","A100"], ["tempelhof","mariendorf","Tempelhofer Damm"], ["neukoelln","treptow","A100"],
    ["neukoelln","britz","Karl-Marx-Str."], ["treptow","baumschulen","K\u00F6penicker Landstr."], ["baumschulen","britz","Sp\u00E4thstr."],
    ["baumschulen","adlershof","K\u00F6penicker Landstr."], ["adlershof","koepenick","Adlergestell"], ["adlershof","rudow","A113"],
    ["adlershof","a113_sued","A113"], ["britz","mariendorf","Mariendorfer Damm"], ["britz","rudow","Britzer Damm"],
    ["rudow","a113_sued","A113"], ["dahlem","zehlendorf","Clayallee"], ["dahlem","steglitz","Unter den Eichen"],
    ["steglitz","zehlendorf","B1"], ["steglitz","lichterfelde","Albrechtstr."], ["zehlendorf","avus_s","Potsdamer Chaussee"],
    ["zehlendorf","lichterfelde","Goerzallee"], ["avus_s","a115_sued","A115"], ["lichterfelde","b101_sued","B101"],
    ["lichterfelde","mariendorf","Lankwitz"], ["mariendorf","b101_sued","B96/B101"], ["b101_sued","a115_sued","B101/A10"],
    ["b101_sued","a113_sued","A10"]
  ];

  var ROAD_ADJ = null;
  function getRoadAdj(){
    if (ROAD_ADJ) return ROAD_ADJ;
    ROAD_ADJ = {};
    Object.keys(ROAD_NODES).forEach(function(id){ ROAD_ADJ[id] = []; });
    ROAD_EDGES.forEach(function(e){
      var a = ROAD_NODES[e[0]], b = ROAD_NODES[e[1]];
      if (!a || !b) return;
      var isHwy = /^A\d|^B101|^B96/.test(e[2]);
      var cost = distKm([a.lat, a.lon], [b.lat, b.lon]) * (isHwy ? 0.88 : 1.0);
      ROAD_ADJ[e[0]].push({ to: e[1], cost: cost, road: e[2] });
      ROAD_ADJ[e[1]].push({ to: e[0], cost: cost, road: e[2] });
    });
    return ROAD_ADJ;
  }

  function nearestRoadNode(lat, lon){
    var bestId = "mitte", bestD = Infinity;
    for (var id in ROAD_NODES) {
      var n = ROAD_NODES[id], d = distKm([lat, lon], [n.lat, n.lon]);
      if (d < bestD) { bestD = d; bestId = id; }
    }
    return bestId;
  }

  function findRoadPath(fromLat, fromLon, toLat, toLon){
    var direct = distKm([fromLat, fromLon], [toLat, toLon]);
    if (direct < 1.35) {
      return { coords: [[fromLat, fromLon], [fromLat, toLon], [toLat, toLon]], junctions: [], roads: [] };
    }
    var u = nearestRoadNode(fromLat, fromLon), v = nearestRoadNode(toLat, toLon);
    if (u === v) {
      var nu = ROAD_NODES[u];
      return { coords: [[fromLat, fromLon], [nu.lat, nu.lon], [toLat, toLon]], junctions: [u], roads: [] };
    }
    var adj = getRoadAdj(), dist = {}, prev = {}, prevRoad = {}, vis = {};
    Object.keys(ROAD_NODES).forEach(function(k){ dist[k] = Infinity; });
    dist[u] = 0;

    while (true) {
      var cur = null, best = Infinity;
      for (var k in dist) { if (!vis[k] && dist[k] < best) { best = dist[k]; cur = k; } }
      if (!cur || cur === v) break;
      vis[cur] = true;
      var nbrs = adj[cur] || [];
      for (var i = 0; i < nbrs.length; i++) {
        var nb = nbrs[i];
        if (vis[nb.to]) continue;
        var nd = dist[cur] + nb.cost;
        if (nd < dist[nb.to]) { dist[nb.to] = nd; prev[nb.to] = cur; prevRoad[nb.to] = nb.road; }
      }
    }

    var chain = [], roads = [], step = v;
    while (step) {
      chain.unshift(step);
      if (prevRoad[step]) roads.unshift(prevRoad[step]);
      step = prev[step];
    }
    if (chain[0] !== u) chain = [u, v];

    if (chain.length >= 2) {
      var n0 = ROAD_NODES[chain[0]], n1 = ROAD_NODES[chain[1]];
      if (distKm([fromLat, fromLon], [n1.lat, n1.lon]) < distKm([n0.lat, n0.lon], [n1.lat, n1.lon]) * 0.92) chain.shift();
    }
    if (chain.length >= 2) {
      var nl = ROAD_NODES[chain[chain.length - 1]], np = ROAD_NODES[chain[chain.length - 2]];
      if (distKm([toLat, toLon], [np.lat, np.lon]) < distKm([nl.lat, nl.lon], [np.lat, np.lon]) * 0.92) chain.pop();
    }

    var coords = [[fromLat, fromLon]];
    chain.forEach(function(id){ coords.push([ROAD_NODES[id].lat, ROAD_NODES[id].lon]); });
    coords.push([toLat, toLon]);
    return { coords: coords, junctions: chain, roads: roads };
  }

  function buildRouteSketchBlock(van, idx, state, forPrint){
    var tr = T(), sch = computeVanSchedule(van, state);
    if (!van.stops.length) return "";
    var accent = VAN_COLORS[idx % VAN_COLORS.length];
    var W = forPrint ? 800 : 680;
    var H = forPrint ? 292 : 284;

    var berlinRef = [52.505, 13.390];
    var startFar = !!(sch.hasCustomStart && sch.startCoord && distKm(sch.startCoord, berlinRef) > 25);
    var endFar   = !!(sch.endCoord && distKm(sch.endCoord, berlinRef) > 25);

    var wayCoords = [];
    if (sch.hasCustomStart && sch.startCoord) {
      if (startFar) wayCoords.push({ kind: "start", lat: 52.392, lon: 13.338, isFar: true, num: "S", street: extractStreetShort(sch.effectiveStart), sub: tr.startTag });
      else wayCoords.push({ kind: "start", lat: sch.startCoord[0], lon: sch.startCoord[1], isFar: false, num: "S", street: extractStreetShort(sch.effectiveStart), sub: tr.startTag });
    }
    van.stops.forEach(function(st, i){
      wayCoords.push({
        kind: "stop", lat: st.lat, lon: st.lon, isFar: false, num: String(i + 1),
        street: extractStreetShort(st.address), sub: (st.district || "") + (st.zip ? (" \u00B7 " + st.zip) : ""),
        eta: sch.stopEtas[i].arr, legKm: sch.stopEtas[i].legKm, legMin: sch.stopEtas[i].legMin, done: !!st.done
      });
    });
    if (sch.endCoord) {
      var lastStop = van.stops[van.stops.length - 1];
      var southGateId = lastStop.lon < 13.285 ? "a115_sued" : (lastStop.lon > 13.465 ? "a113_sued" : "b101_sued");
      var sg = ROAD_NODES[southGateId];
      wayCoords.push({
        kind: "end", lat: endFar ? sg.lat : sch.endCoord[0], lon: endFar ? sg.lon : sch.endCoord[1],
        isFar: endFar, southGate: southGateId, num: "\u2691",
        street: extractStreetShort(sch.effectiveEnd), sub: tr.endTag + (endFar ? " \u00B7 Luckenwalde" : ""),
        legKm: sch.endLegKm, legMin: sch.endLegMin
      });
    }

    var legPaths = [], drivenRoads = [];
    for (var s = 0; s < wayCoords.length - 1; s++) {
      var w1 = wayCoords[s], w2 = wayCoords[s + 1];
      var rp = findRoadPath(w1.lat, w1.lon, w2.lat, w2.lon);
      legPaths.push({ path: rp, from: w1, to: w2, isExit: !!(w1.isFar || w2.isFar) });
      rp.roads.forEach(function(rn){ if (rn && drivenRoads.indexOf(rn) === -1) drivenRoads.push(rn); });
    }

    var focusPts = [];
    wayCoords.forEach(function(w){ if (!w.isFar) focusPts.push([w.lat, w.lon]); });
    legPaths.forEach(function(lp){ if (!lp.isExit) lp.path.coords.forEach(function(c){ focusPts.push(c); }); });
    if (!focusPts.length) focusPts.push(berlinRef);

    var cLat = focusPts.reduce(function(a, p){ return a + p[0]; }, 0) / focusPts.length;
    var cLon = focusPts.reduce(function(a, p){ return a + p[1]; }, 0) / focusPts.length;
    function toKm(lat, lon){ return [(lon - cLon) * 67.6, (cLat - lat) * 111.0]; }

    var minX = 999, maxX = -999, minY = 999, maxY = -999;
    focusPts.forEach(function(p){
      var km = toKm(p[0], p[1]);
      if (km[0] < minX) minX = km[0]; if (km[0] > maxX) maxX = km[0];
      if (km[1] < minY) minY = km[1]; if (km[1] > maxY) maxY = km[1];
    });

    var spanX = Math.max(15.5, (maxX - minX) + 7.5);
    var spanY = Math.max(8.5,  (maxY - minY) + 4.8);
    var midX  = (minX + maxX) / 2, midY = (minY + maxY) / 2;

    var mapH = (startFar || endFar) ? (H - 44) : (H - 2);
    var padL = 22, padR = 22, padT = 20, padB = 18;
    var availW = W - padL - padR, availH = mapH - padT - padB;
    var pxPerKm = Math.min(availW / spanX, availH / spanY);
    var originX = padL + availW / 2 - midX * pxPerKm;
    var originY = padT + availH / 2 - midY * pxPerKm;

    function proj(lat, lon){
      var km = toKm(lat, lon);
      return [Math.round((originX + km[0] * pxPerKm) * 10) / 10, Math.round((originY + km[1] * pxPerKm) * 10) / 10];
    }
    function polyStr(arr){ return arr.map(function(p){ var xy = proj(p[0], p[1]); return xy[0] + "," + xy[1]; }).join(" "); }

    var clipId = "cgV486Clip" + idx + (forPrint ? "p" : "l");
    var arrId  = "cgV486Arr"  + idx + (forPrint ? "p" : "l");

    var mapBg = '<g clip-path="url(#' + clipId + ')">' +
      '<rect x="1" y="1" width="' + (W - 2) + '" height="' + mapH + '" fill="#eef2f6"/>';

    BERLIN_DIST_POLYS.forEach(function(d){
      mapBg += '<polygon points="' + polyStr(d.pts) + '" fill="' + d.fill + '" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/>';
    });
    BERLIN_PARKS.forEach(function(pk){
      mapBg += '<polygon points="' + polyStr(pk) + '" fill="#bbf7d0" stroke="#86efac" stroke-width="0.8" opacity="0.65"/>';
    });
    BERLIN_WATERS.forEach(function(wt){
      mapBg += '<polyline points="' + polyStr(wt.pts) + '" fill="none" stroke="#93c5fd" stroke-width="' + wt.w + '" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>';
    });
    ROAD_EDGES.forEach(function(e){
      var a = ROAD_NODES[e[0]], b = ROAD_NODES[e[1]];
      if (!a || !b) return;
      var p1 = proj(a.lat, a.lon), p2 = proj(b.lat, b.lon), isHwy = /^A\d/.test(e[2]);
      mapBg += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="' + (isHwy ? "#f59e0b" : "#ffffff") + '" stroke-width="' + (isHwy ? "2.0" : "1.5") + '" opacity="' + (isHwy ? "0.42" : "0.75") + '"/>';
    });
    BERLIN_DIST_POLYS.forEach(function(d){
      var lp = proj(d.lbl[0], d.lbl[1]);
      if (lp[0] < 24 || lp[0] > W - 24 || lp[1] < 16 || lp[1] > mapH - 12) return;
      d.n.split("\n").forEach(function(ln, li){
        mapBg += '<text x="' + lp[0] + '" y="' + (lp[1] + li * 9.5) + '" text-anchor="middle" fill="#475569" font-size="8.4" font-weight="800" letter-spacing="0.03em" opacity="0.72">' + esc(ln.toUpperCase()) + '</text>';
      });
    });

    var routeSvg = "", juncSvg = "", juncBadges = [];
    legPaths.forEach(function(lp){
      var pts = lp.path.coords.map(function(c){
        var p = proj(c[0], c[1]);
        if (!lp.isExit) { p[0] = Math.max(14, Math.min(W - 14, p[0])); p[1] = Math.max(14, Math.min(mapH - 12, p[1])); }
        return p;
      });
      if (lp.to.isFar) pts[pts.length - 1] = [Math.max(175, Math.min(W - 175, pts[pts.length - 1][0])), mapH];
      if (lp.from.isFar) pts[0] = [175, mapH];

      var pStr = pts.map(function(p){ return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
      routeSvg += '<polyline points="' + pStr + '" fill="none" stroke="#ffffff" stroke-width="' + (lp.isExit ? "5.2" : "7.0") + '" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>';
      routeSvg += '<polyline points="' + pStr + '" fill="none" stroke="' + (lp.isExit ? "#475569" : accent) + '" stroke-width="' + (lp.isExit ? "2.6" : "3.8") + '"' + (lp.isExit ? ' stroke-dasharray="6,4"' : '') + ' stroke-linecap="round" stroke-linejoin="round" marker-mid="url(#' + arrId + ')"/>';

      var bestSeg = 0, bestLen = 0;
      for (var k = 0; k < pts.length - 1; k++) {
        var sl = Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]);
        if (sl > bestLen) { bestLen = sl; bestSeg = k; }
      }
      if (bestLen > 34) {
        var ax = (pts[bestSeg][0] + pts[bestSeg + 1][0]) / 2, ay = (pts[bestSeg][1] + pts[bestSeg + 1][1]) / 2;
        var ang = Math.atan2(pts[bestSeg + 1][1] - pts[bestSeg][1], pts[bestSeg + 1][0] - pts[bestSeg][0]) * 180 / Math.PI;
        routeSvg += '<g transform="translate(' + ax.toFixed(1) + ',' + ay.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')"><path d="M -4 -3.2 L 4.5 0 L -4 3.2 z" fill="#ffffff" stroke="' + (lp.isExit ? "#334155" : accent) + '" stroke-width="1"/></g>';
      }

      lp.path.junctions.forEach(function(jid, ji){
        var rn = ROAD_NODES[jid]; if (!rn) return;
        var jp = proj(rn.lat, rn.lon);
        if (jp[0] < 18 || jp[0] > W - 18 || jp[1] < 18 || jp[1] > mapH - 12) return;
        juncSvg += '<circle cx="' + jp[0] + '" cy="' + jp[1] + '" r="3.6" fill="#ffffff" stroke="' + (lp.isExit ? "#475569" : accent) + '" stroke-width="1.6"/>';
        var rName = lp.path.roads[ji] || rn.lbl;
        if (rName && juncBadges.length < 7 && !juncBadges.some(function(x){ return x.lbl === rName; })) {
          juncBadges.push({ x: jp[0], y: jp[1], lbl: rName, isHwy: /^A\d|^B\d/.test(rName) });
        }
      });
    });

    mapBg += routeSvg + juncSvg + '</g>';

    var southBarSvg = "";
    if (startFar || endFar) {
      southBarSvg =
        '<rect x="1" y="' + mapH + '" width="' + (W - 2) + '" height="' + (H - mapH - 1) + '" fill="#f1f5f9"/>' +
        '<line x1="1" y1="' + mapH + '" x2="' + (W - 1) + '" y2="' + mapH + '" stroke="#cbd5e1" stroke-width="1.3"/>' +
        '<text x="12" y="' + (mapH + 17) + '" fill="#0e7490" font-size="8.4" font-weight="900">B101 / A115 / A113 \u2193</text>' +
        '<text x="12" y="' + (mapH + 30) + '" fill="#64748b" font-size="7.5" font-weight="700">Ausfahrt S\u00FCd \u2192 Umland</text>';
    }

    var pinNodes = wayCoords.map(function(w){
      if (w.isFar) {
        var isSame = sch.hasCustomStart && cleanAddr(sch.effectiveStart).toLowerCase() === cleanAddr(sch.effectiveEnd).toLowerCase();
        var fx = w.kind === "start" ? 180 : (isSame ? Math.round(W * 0.62) : Math.round(W * 0.50));
        return Object.assign({}, w, { x: fx, y: H - 22 });
      }
      var p = proj(w.lat, w.lon);
      return Object.assign({}, w, { x: Math.max(24, Math.min(W - 24, p[0])), y: Math.max(20, Math.min(mapH - 18, p[1])) });
    });

    var farBridgeSvg = "";
    legPaths.forEach(function(lp){
      if (lp.to.isFar) {
        var endP = pinNodes[pinNodes.length - 1], gateP = proj(lp.to.lat, lp.to.lon);
        var gx = Math.max(175, Math.min(W - 175, gateP[0]));
        farBridgeSvg += '<path d="M ' + gx.toFixed(1) + ' ' + mapH + ' L ' + endP.x + ' ' + endP.y + '" fill="none" stroke="#475569" stroke-width="2.2" stroke-dasharray="5,3"/>';
      }
    });

    var placedBoxes = [{ x: W - 44, y: 4, w: 40, h: 36 }, { x: 6, y: mapH - 22, w: 86, h: 20 }];
    var labelsSvg = "", pinsSvg = "";

    pinNodes.forEach(function(nd, ni){
      var fill = nd.kind === "start" ? "#16a34a" : (nd.kind === "end" ? "#0f172a" : (nd.done ? "#16a34a" : accent));
      var lblW = Math.min(138, Math.max(78, nd.street.length * 5.2 + 16)), lblH = 23;
      var minYBox = nd.isFar ? (mapH + 4) : 6, maxYBox = nd.isFar ? (H - lblH - 5) : (mapH - lblH - 5);

      var cands = nd.isFar
        ? [[nd.x + 16, nd.y - 11], [nd.x - lblW - 16, nd.y - 11]]
        : [[nd.x + 16, nd.y - 11], [nd.x - lblW - 16, nd.y - 11], [nd.x - lblW / 2, nd.y - lblH - 16], [nd.x - lblW / 2, nd.y + 16], [nd.x + 14, nd.y - lblH - 12], [nd.x - lblW - 14, nd.y - lblH - 12], [nd.x + 14, nd.y + 12], [nd.x - lblW - 14, nd.y + 12]];

      var best = cands[0], bestPen = 1e9;
      for (var c = 0; c < cands.length; c++) {
        var bx = Math.max(6, Math.min(W - lblW - 6, cands[c][0]));
        var by = Math.max(minYBox, Math.min(maxYBox, cands[c][1]));
        var pen = c * 1.5;
        for (var on = 0; on < pinNodes.length; on++) {
          var rad = (on === ni) ? 15 : 14;
          if (pinNodes[on].x > bx - rad && pinNodes[on].x < bx + lblW + rad && pinNodes[on].y > by - rad && pinNodes[on].y < by + lblH + rad) pen += (on === ni ? 500 : 260);
        }
        for (var pb = 0; pb < placedBoxes.length; pb++) {
          var o = placedBoxes[pb];
          if (bx < o.x + o.w + 4 && bx + lblW + 4 > o.x && by < o.y + o.h + 3 && by + lblH + 3 > o.y) pen += 180;
        }
        if (pen < bestPen) { bestPen = pen; best = [bx, by]; }
      }
      placedBoxes.push({ x: best[0], y: best[1], w: lblW, h: lblH });

      var ax = Math.max(best[0], Math.min(best[0] + lblW, nd.x)), ay = Math.max(best[1], Math.min(best[1] + lblH, nd.y));
      labelsSvg += '<line x1="' + nd.x.toFixed(1) + '" y1="' + nd.y.toFixed(1) + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" stroke="' + fill + '" stroke-width="1" opacity="0.6"/>';
      var subLine = (nd.eta ? (nd.eta + (nd.sub ? (" \u00B7 " + nd.sub) : "")) : nd.sub);
      if (subLine.length > 26) subLine = subLine.slice(0, 25) + "\u2026";
      labelsSvg +=
        '<g transform="translate(' + best[0].toFixed(1) + ',' + best[1].toFixed(1) + ')">' +
          '<rect x="0" y="0" width="' + lblW.toFixed(0) + '" height="' + lblH + '" rx="5.5" fill="rgba(255,255,255,0.97)" stroke="' + fill + '" stroke-width="1.1"/>' +
          '<text x="5.5" y="10" fill="#0f172a" font-size="8.4" font-weight="800">' + esc(nd.street) + '</text>' +
          '<text x="5.5" y="19" fill="#475569" font-size="7.3" font-weight="700">' + esc(subLine) + '</text>' +
        '</g>';

      var r = nd.kind === "stop" ? 11.4 : 10.6;
      pinsSvg += '<circle cx="' + nd.x.toFixed(1) + '" cy="' + nd.y.toFixed(1) + '" r="' + (r + 1.6) + '" fill="rgba(15,23,42,0.18)"/>';
      pinsSvg += '<circle cx="' + nd.x.toFixed(1) + '" cy="' + nd.y.toFixed(1) + '" r="' + r + '" fill="' + fill + '" stroke="#ffffff" stroke-width="2.2"/>';
      pinsSvg += '<text x="' + nd.x.toFixed(1) + '" y="' + (nd.y + 3.6).toFixed(1) + '" text-anchor="middle" fill="#ffffff" font-size="9.8" font-weight="900">' + esc(nd.num) + '</text>';
    });

    var roadBadgesSvg = "";
    juncBadges.forEach(function(jb){
      var bw = Math.min(82, Math.max(34, jb.lbl.length * 4.8 + 10)), bh = 13.5;
      var bx = Math.max(6, Math.min(W - bw - 6, jb.x - bw / 2));
      var by = Math.max(6, Math.min(mapH - bh - 6, jb.y - 17));
      var collides = placedBoxes.some(function(o){ return bx < o.x + o.w + 3 && bx + bw + 3 > o.x && by < o.y + o.h + 2 && by + bh + 2 > o.y; });
      if (collides) return;
      placedBoxes.push({ x: bx, y: by, w: bw, h: bh });
      var bgC = jb.isHwy ? "#1d4ed8" : "#ffffff", txC = jb.isHwy ? "#ffffff" : "#334155", stC = jb.isHwy ? "#1e40af" : "#94a3b8";
      roadBadgesSvg += '<g transform="translate(' + bx.toFixed(1) + ',' + by.toFixed(1) + ')"><rect x="0" y="0" width="' + bw.toFixed(0) + '" height="' + bh + '" rx="4" fill="' + bgC + '" stroke="' + stC + '" stroke-width="0.9"/><text x="' + (bw / 2).toFixed(1) + '" y="9.5" text-anchor="middle" fill="' + txC + '" font-size="7.4" font-weight="800">' + esc(jb.lbl) + '</text></g>';
    });

    var scaleKm = pxPerKm > 28 ? 2 : 5, scalePx = Math.round(scaleKm * pxPerKm);
    var hudSvg =
      '<g transform="translate(' + (W - 22) + ',20)">' +
        '<circle cx="0" cy="0" r="12" fill="rgba(255,255,255,0.95)" stroke="#cbd5e1" stroke-width="1"/>' +
        '<text x="0" y="-2.5" text-anchor="middle" fill="#0e7490" font-size="7.6" font-weight="900">N</text>' +
        '<path d="M 0 6.5 L 0 -0.5 M -2.8 2.5 L 0 -0.5 L 2.8 2.5" stroke="#0e7490" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
      '</g>' +
      '<g transform="translate(10,' + (mapH - 18) + ')">' +
        '<rect x="0" y="0" width="' + (scalePx + 24) + '" height="14" rx="4" fill="rgba(255,255,255,0.90)" stroke="#cbd5e1" stroke-width="0.8"/>' +
        '<line x1="6" y1="9" x2="' + (6 + scalePx) + '" y2="9" stroke="#0f172a" stroke-width="1.8"/>' +
        '<line x1="6" y1="6" x2="6" y2="11" stroke="#0f172a" stroke-width="1.2"/>' +
        '<line x1="' + (6 + scalePx) + '" y1="6" x2="' + (6 + scalePx) + '" y2="11" stroke="#0f172a" stroke-width="1.2"/>' +
        '<text x="' + (10 + scalePx) + '" y="10" fill="#0f172a" font-size="7.6" font-weight="800">' + scaleKm + ' km</text>' +
      '</g>';

    var svgHtml =
      '<svg class="cg-v484-svg" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Berlin Routenkarte">' +
        '<defs>' +
          '<clipPath id="' + clipId + '"><rect x="1" y="1" width="' + (W - 2) + '" height="' + mapH + '" rx="8"/></clipPath>' +
          '<marker id="' + arrId + '" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto"><path d="M 1 2 L 8 5 L 1 8 z" fill="#ffffff" stroke="' + accent + '" stroke-width="1"/></marker>' +
        '</defs>' +
        mapBg + southBarSvg + farBridgeSvg + roadBadgesSvg + labelsSvg + pinsSvg + hudSvg +
        '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="8" fill="none" stroke="#cbd5e1" stroke-width="1.2"/>' +
      '</svg>';

    var chainParts = [];
    if (sch.hasCustomStart) chainParts.push('<span class="cg-v484-leg is-st"><b>S</b> ' + esc(extractStreet(sch.effectiveStart)) + '</span>');
    van.stops.forEach(function(st, i){
      var eta = sch.stopEtas[i];
      var legMeta = eta.legKm > 0.3 ? (' <small>(+' + fmtKm(eta.legKm) + ' km \u00B7 ' + eta.legMin + 'm)</small>') : '';
      var dLbl = st.district ? (st.district + (st.zip ? (" " + st.zip) : "")) : (st.zip || "");
      chainParts.push('<span class="cg-v484-leg"><b>' + (i + 1) + '</b> ' + esc(extractStreet(st.address)) + (dLbl ? (' <em>' + esc(dLbl) + '</em>') : '') + legMeta + '</span>');
    });
    var endMeta = sch.endLegKm > 0.3 ? (' <small>(+' + fmtKm(sch.endLegKm) + ' km \u00B7 ' + sch.endLegMin + 'm)</small>') : '';
    chainParts.push('<span class="cg-v484-leg is-end"><b>\uD83C\uDFC1</b> ' + esc(extractStreet(sch.effectiveEnd)) + (endFar ? ' <em>Luckenwalde</em>' : '') + endMeta + '</span>');

    var viaLine = drivenRoads.length ? ('<div class="cg-v486-via">\uD83D\uDEE3\uFE0F <b>Strecke \u00FCber:</b> ' + esc(drivenRoads.slice(0, 8).join(" \u2192 ")) + '</div>') : '';

    return '<div class="cg-v484-sketchbox">' +
      '<div class="cg-v484-skhd"><strong>' + esc(tr.sketchTitle) + '</strong><span>' + esc(tr.sketchLegend) + '</span></div>' +
      svgHtml +
      viaLine +
      '<div class="cg-v484-chain">' + chainParts.join('<i class="cg-v484-arr">\u2192</i>') + '</div>' +
    '</div>';
  }

  /* ================= 5) SPEICHER & TERMINE ================= */
  function readStore(){
    var def = { startAddr: "", endAddr: DEFAULT_END, vanMode: "auto", timeStart: "08:30", timeEnd: "17:00", stopMin: 8, waNumber: DEFAULT_WA_NO, includePdfMap: true, vanNames: [], drivers: [], driverPhones: [], routes: [] };
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return def;
      var o = JSON.parse(raw);
      if (!o || typeof o !== "object") return def;
      return {
        startAddr: o.startAddr || "", endAddr: o.endAddr || DEFAULT_END, vanMode: o.vanMode || "auto",
        timeStart: o.timeStart || "08:30", timeEnd: o.timeEnd || "17:00", stopMin: parseInt(o.stopMin, 10) || 8,
        waNumber: o.waNumber || DEFAULT_WA_NO, includePdfMap: o.includePdfMap !== false,
        vanNames: Array.isArray(o.vanNames) ? o.vanNames : [],
        drivers: Array.isArray(o.drivers) ? o.drivers : [],
        driverPhones: Array.isArray(o.driverPhones) ? o.driverPhones : [],
        routes: Array.isArray(o.routes) ? o.routes : []
      };
    } catch (_) { return def; }
  }
  function writeStore(st){ try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {} }

  function todayIso(){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function plusDaysIso(iso, addDays){
    var p = String(iso || todayIso()).split("-");
    var d = new Date(parseInt(p[0], 10) || 2027, (parseInt(p[1], 10) || 1) - 1, (parseInt(p[2], 10) || 1) + addDays);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function fmtDateDe(iso){ var p = String(iso || "").split("-"); return p.length === 3 ? (p[2] + "." + p[1] + "." + p[0]) : String(iso || ""); }

  function readAllAppointments(){
    var out = [], seen = {};
    ["cg_v338_appointments_v1", "cg_v337_appointments_v1", "cg_v336_local_appointments_v1"].forEach(function(k){
      try {
        var raw = localStorage.getItem(k); if (!raw) return;
        var arr = JSON.parse(raw); if (!Array.isArray(arr)) return;
        for (var i = 0; i < arr.length; i++) {
          var a = arr[i]; if (!a || typeof a !== "object") continue;
          var key = (String(a.dateIso || a.date || "").slice(0, 10) + "|" + String(a.customer || a.name || "").toLowerCase().trim());
          if (seen[key]) continue; seen[key] = true; out.push(a);
        }
      } catch (_) {}
    });
    return out;
  }
  function readPinDraftStops(){
    var out = [];
    try {
      var raw = localStorage.getItem("cg_v208_worker_multi_v1"); if (!raw) return out;
      var d = JSON.parse(raw), list = Array.isArray(d) ? d : (d.sessions || d.list || d.items || []);
      for (var i = 0; i < list.length; i++) {
        var s = list[i]; if (!s || s.archived) continue;
        var addr = cleanAddr(s.address || s.addr || s.customerAddress || (s.order && s.order.address) || "");
        if (!addr) continue;
        var g = geoFromAddress(addr);
        out.push({ id: "pin_" + (s.id || i), customer: String(s.name || s.customerName || ("Pin #" + (i + 1))).trim(), phone: String(s.phone || s.whatsapp || "").trim(), address: addr, slot: "", scope: String(s.scopeText || s.service || "Pin").trim(), price: String(s.priceStr || "").trim(), done: false, zip: g.zip, district: g.district, lat: g.lat, lon: g.lon });
      }
    } catch (_) {}
    return out;
  }
  function getStopsForDate(dateIso, includePins){
    var appts = readAllAppointments(), out = [], seen = {};
    for (var i = 0; i < appts.length; i++) {
      var a = appts[i];
      if (String(a.dateIso || a.date || "").slice(0, 10) !== dateIso) continue;
      var addr = cleanAddr(a.address); if (!addr) continue;
      var g = geoFromAddress(addr), sig = (String(a.customer || "") + "|" + addr).toLowerCase();
      if (seen[sig]) continue; seen[sig] = true;
      out.push({ id: String(a.id || ("ap_" + i)), customer: String(a.customer || "Kunde").trim(), phone: String(a.phone || a.whatsapp || "").trim(), address: addr, slot: String(a.slot || "").trim(), scope: [a.apptType, a.scopeText].filter(Boolean).join(" \u00B7 "), price: String(a.priceStr || "").trim(), done: !!a.done, zip: g.zip, district: g.district, lat: g.lat, lon: g.lon });
    }
    if (includePins) readPinDraftStops().forEach(function(p){ var ps = (p.customer + "|" + p.address).toLowerCase(); if (!seen[ps]) { seen[ps] = true; out.push(p); } });
    return out;
  }
  function getDateCountMap(){
    var appts = readAllAppointments(), map = {};
    for (var i = 0; i < appts.length; i++) {
      var dk = String(appts[i].dateIso || appts[i].date || "").slice(0, 10);
      if (/^\d{4}-\d{2}-\d{2}$/.test(dk) && cleanAddr(appts[i].address)) map[dk] = (map[dk] || 0) + 1;
    }
    return map;
  }

  /* ================= 6) MAPS, WHATSAPP & BLUETENWEISSES 1-SEITEN-PDF MIT SKIZZE ================= */
  function formatFullAddr(a){ var s = cleanAddr(a); return !s ? "" : (/berlin|luckenwalde|potsdam|teltow|\b\d{5}\b/i.test(s) ? s : (s + ", Berlin")); }
  function buildMapsUrl(van, state){
    if (!van.stops.length) return "";
    var customStart = formatFullAddr(van.startAddr || state.startAddr);
    var dest = formatFullAddr(van.endAddr || state.endAddr) || DEFAULT_END;
    var origin = customStart || formatFullAddr(van.stops[0].address);
    var wpList = customStart ? van.stops.slice(0, 9) : van.stops.slice(1, 10);
    var wps = wpList.map(function(st){ return formatFullAddr(st.address); }).join("|");
    return "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(origin) + "&destination=" + encodeURIComponent(dest) + (wps ? ("&waypoints=" + encodeURIComponent(wps)) : "") + "&travelmode=driving";
  }
  function openVanMaps(van, state){ var url = buildMapsUrl(van, state); if (url) try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; } }
  function openSingleStopMaps(addr){
    var q = formatFullAddr(addr); if (!q) return;
    var url = /iPhone|iPad|iPod/i.test(navigator.userAgent || "") ? ("https://maps.apple.com/?q=" + encodeURIComponent(q)) : ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q));
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }
  function sendCustomerOmw(st){
    var msg = T().omwMsg.replace("{name}", st.customer || "");
    var url = "https://wa.me/" + (st.phone ? sanitizeWaNumber(st.phone) : "") + "?text=" + encodeURIComponent(msg);
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }
  function buildVanWaText(van, idx, state){
    var tr = T(), sch = computeVanSchedule(van, state), title = vanDisplayName(van, idx);
    var modeTxt = state.mode === "delivery" ? tr.tabDelivery : tr.tabPickup;
    var lines = [
      "*" + title + (van.driver ? (" (" + van.driver + ")") : "") + " \u2013 " + modeTxt + " (" + fmtDateDe(state.dateIso) + ")*",
      (state.routeName ? (state.routeName + "\n") : "") + "\u23F0 " + sch.startTime + " \u2013 " + sch.endTime + " (~" + sch.km + " km \u00B7 " + van.stops.length + " " + tr.stopsUnit + (sch.euro ? (" \u00B7 " + fmtEuro(sch.euro)) : "") + ")",
      tr.startTag + ": " + sch.effectiveStart, ""
    ];
    for (var i = 0; i < van.stops.length; i++) {
      var st = van.stops[i], eta = sch.stopEtas[i];
      var leg = eta.legKm > 0.3 ? (" (+" + fmtKm(eta.legKm) + " km / " + eta.legMin + "m)") : "";
      lines.push((i + 1) + ". [" + eta.arr + "] *" + extractStreet(st.address) + "*" + leg + " \u2013 " + st.customer);
      lines.push("   " + st.address + (st.phone ? (" \u00B7 Tel: " + st.phone) : ""));
      if (st.scope || st.price) lines.push("   " + [st.slot, st.scope, st.price].filter(Boolean).join(" \u00B7 "));
    }
    lines.push("", "\uD83C\uDFC1 " + tr.endTag + ": " + sch.effectiveEnd + (sch.endLegKm > 0.3 ? (" (+" + fmtKm(sch.endLegKm) + " km / " + sch.endLegMin + "m)") : ""), "Maps: " + buildMapsUrl(van, state));
    return lines.join("\n");
  }
  function sendVanWhatsApp(van, idx, state){
    if (!van.stops.length) return;
    var url = "https://wa.me/" + sanitizeWaNumber(van.driverPhone || state.waNumber || DEFAULT_WA_NO) + "?text=" + encodeURIComponent(buildVanWaText(van, idx, state));
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }
  function sendAllVansWhatsApp(state){
    var parts = [];
    for (var i = 0; i < state.vans.length; i++) if (state.vans[i].stops.length) parts.push(buildVanWaText(state.vans[i], i, state));
    if (!parts.length) return;
    var url = "https://wa.me/" + sanitizeWaNumber(state.waNumber || DEFAULT_WA_NO) + "?text=" + encodeURIComponent(parts.join("\n\n━━━━━━━━━━━━━━━━\n\n"));
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }

  function openPdfFallbackDialog(htmlDoc){
    var dlg = document.getElementById("cgV472PdfDlg");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "cgV472PdfDlg";
      dlg.style.cssText = "padding:0;border:none;border-radius:12px;width:min(96vw,1240px);height:min(92vh,880px);max-width:none;max-height:none;background:#ffffff;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.45)";
      dlg.innerHTML = '<iframe id="cgV472PdfFrame" style="width:100%;height:100%;border:0;display:block;background:#fff"></iframe>';
      document.body.appendChild(dlg);
      window.addEventListener("message", function(ev){ if (ev && ev.data === "cg_v472_close_pdf") { try { if (dlg.open) dlg.close(); } catch (_) {} dlg.removeAttribute("open"); } });
      dlg.addEventListener("click", function(e){ if (e.target === dlg) { try { dlg.close(); } catch (_) {} } });
    }
    var fr = dlg.querySelector("#cgV472PdfFrame"); if (fr) fr.srcdoc = htmlDoc;
    try { if (typeof dlg.showModal === "function") { if (dlg.open) dlg.close(); dlg.showModal(); return; } } catch (_) {}
    dlg.setAttribute("open", "");
  }

  function openRoutePdf(state, onlyIdx){
    var tr = T(), modeTxt = state.mode === "delivery" ? tr.tabDelivery : tr.tabPickup, list = [];
    for (var i = 0; i < state.vans.length; i++) if ((onlyIdx === null || onlyIdx === i) && state.vans[i].stops.length) list.push({ van: state.vans[i], idx: i });
    if (!list.length) return;

    var initMapOn = state.includePdfMap !== false;

    var sheetsHtml = list.map(function(entry, sIdx){
      var v = entry.van, sch = computeVanSchedule(v, state), title = vanDisplayName(v, entry.idx), dists = [];
      v.stops.forEach(function(s){ if (s.district && dists.indexOf(s.district) === -1) dists.push(s.district); });
      var denseCls = v.stops.length >= 14 ? " is-xdense" : (v.stops.length >= 8 ? " is-dense" : "");
      var rows = v.stops.map(function(st, i){
        var eta = sch.stopEtas[i];
        var legTxt = eta.legKm > 0.3 ? ('<br><small class="leg-t">+' + fmtKm(eta.legKm) + ' km \u00B7 ' + eta.legMin + 'm</small>') : '';
        var str = extractStreet(st.address), rest = extractRestAddr(st.address);
        return '<tr>' +
          '<td data-mlbl="' + esc(tr.pdfCols.chk) + '"><span class="chk-box' + (st.done ? ' is-dn' : '') + '">' + (st.done ? '\u2713' : '') + '</span></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.no) + '"><b>' + (i + 1) + '</b></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.eta) + '"><b>' + esc(eta.arr) + '</b>' + legTxt + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.dist) + '"><span class="dpill">' + esc(st.district + (st.zip ? (' \u00B7 ' + st.zip) : '')) + '</span></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.cust) + '"><b>' + esc(st.customer) + '</b>' + (st.slot ? ('<br><small>' + esc(st.slot) + '</small>') : '') + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.phone) + '">' + esc(st.phone || "\u2014") + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.addr) + '"><b>' + esc(str) + '</b>' + (rest ? ('<br><small>' + esc(rest) + '</small>') : '') + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.scope) + '">' + esc([st.scope, st.price].filter(Boolean).join(" \u00B7 ") || "\u2014") + '</td>' +
        '</tr>';
      }).join("");

      var sketchHtml = buildRouteSketchBlock(v, entry.idx, state, true);

      return '<section class="paper van-page' + denseCls + (sIdx > 0 ? ' has-break' : '') + '">' +
        '<div class="van-inner">' +
          '<header class="p-head">' +
            '<div class="brand"><h1>' + esc(title) + (v.driver ? (' \u00B7 \uD83D\uDC64 ' + esc(v.driver)) : '') + (state.routeName ? (' \u2013 ' + esc(state.routeName)) : '') + '</h1><p>' + esc(tr.pdfSub) + '</p></div>' +
            '<div class="meta">' +
              '<span class="chip is-day">' + esc(modeTxt) + ' \u00B7 ' + esc(fmtDateDe(state.dateIso)) + '</span>' +
              '<span class="chip">\u23F0 ' + esc(sch.startTime) + ' \u2013 ' + esc(sch.endTime) + ' (' + state.stopMin + 'm/Stopp)</span>' +
              '<span class="chip">' + v.stops.length + ' ' + esc(tr.stopsUnit) + ' \u00B7 ~' + sch.km + ' km' + (sch.euro ? (' \u00B7 ' + esc(fmtEuro(sch.euro))) : '') + '</span>' +
            '</div>' +
          '</header>' +
          '<div class="route-info"><div><b>' + esc(tr.startTag) + ':</b> ' + esc(sch.effectiveStart) + '</div><div><b>Bezirke:</b> ' + esc(dists.join(" \u2192 ")) + '</div></div>' +
          '<div class="p-body">' +
            '<table><thead><tr><th>' + esc(tr.pdfCols.chk) + '</th><th>' + esc(tr.pdfCols.no) + '</th><th>' + esc(tr.pdfCols.eta) + '</th><th>' + esc(tr.pdfCols.dist) + '</th><th>' + esc(tr.pdfCols.cust) + '</th><th>' + esc(tr.pdfCols.phone) + '</th><th>' + esc(tr.pdfCols.addr) + '</th><th>' + esc(tr.pdfCols.scope) + '</th></tr></thead><tbody>' + rows + '</tbody></table>' +
            '<div class="pdf-map-wrap">' + sketchHtml + '</div>' +
          '</div>' +
          '<footer class="p-foot">' +
            '<div>\uD83C\uDFC1 <b>' + esc(tr.endTag) + ':</b> ' + esc(sch.effectiveEnd) + (sch.endLegKm > 0.3 ? (' <small>(+' + fmtKm(sch.endLegKm) + ' km \u00B7 ~' + sch.endLegMin + ' Min.)</small>') : '') + '</div>' +
            '<div class="stand">Seite ' + (sIdx + 1) + ' / ' + list.length + ' \u00B7 Clean&amp;Go Berlin</div>' +
          '</footer>' +
        '</div>' +
      '</section>';
    }).join("");

    var htmlDoc = '<!doctype html><html lang="' + getLang() + '" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(tr.pdfDocTitle) + '</title><style>' +
      '*{box-sizing:border-box;margin:0;padding:0}:root,html,body{background:#e2e8f0;color:#0f172a;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
      '.ctrl-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:8px 12px;background:#fff;border-bottom:1.5px solid #cbd5e1}' +
      '.pv-tag{padding:4px 10px;border-radius:999px;background:#e0f2fe;border:1px solid #2CA4BE;color:#0c4a6e;font-size:.72rem;font-weight:800}.ctrl-acts{display:flex;gap:6px;flex-wrap:wrap}' +
      '.btn{height:32px;padding:0 11px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:.75rem;font-weight:800;cursor:pointer}.btn.is-pri{background:#0e7490;border-color:#0e7490;color:#fff}.btn.is-tog{background:#e0f2fe;border-color:#2CA4BE;color:#0c4a6e}.btn.is-mapon{background:#dcfce7;border-color:#16a34a;color:#166534}' +
      '.desk{padding:12px 10px 24px;overflow-x:auto}.paper{width:281mm;max-width:100%;margin:0 auto 14px auto;background:#fff;border-radius:10px;border:1px solid #cbd5e1;box-shadow:0 8px 24px rgba(15,23,42,.10);overflow:hidden}' +
      '.p-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:9px 13px;border-bottom:2px solid #2CA4BE}.brand h1{font-size:14.5px;font-weight:900}.brand p{font-size:9.8px;color:#475569;margin-top:2px}' +
      '.meta{display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end}.chip{padding:2.5px 8px;border-radius:999px;background:#f1f5f9;border:1px solid #cbd5e1;font-size:9.8px;font-weight:800;white-space:nowrap}.chip.is-day{background:#0f172a;border-color:#0f172a;color:#fff}' +
      '.route-info{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:5.5px 13px;background:#f8fafc;border-bottom:1px solid #e2e8f0;font-size:10.4px;color:#334155}' +
      '.p-body{padding:8px 13px}table{width:100%;border-collapse:collapse;font-size:10.6px}th{padding:4.5px 5px;background:#f1f5f9;color:#0c4a6e;font-size:9.2px;text-transform:uppercase;text-align:left;border-bottom:1.5px solid #2CA4BE}td{padding:4.8px 5px;border-bottom:1px solid #e2e8f0;vertical-align:top}' +
      '.leg-t{color:#0e7490;font-weight:700;font-size:8.8px}' +
      '.paper.is-dense table{font-size:9.5px}.paper.is-dense td{padding:3.2px 4px}.paper.is-xdense table{font-size:8.4px}.paper.is-xdense td{padding:2px 3.5px}' +
      '.chk-box{display:inline-flex;align-items:center;justify-content:center;width:13px;height:13px;border:1.5px solid #0e7490;border-radius:3px;font-size:9px;font-weight:900;color:#16a34a}.chk-box.is-dn{background:#dcfce7;border-color:#16a34a}' +
      '.dpill{display:inline-block;padding:1.5px 6px;border-radius:999px;background:#e0f2fe;color:#0c4a6e;font-size:9.2px;font-weight:800;white-space:nowrap}' +
      /* ROUTEN-SKIZZE IM PDF */
      '.pdf-map-wrap{margin-top:9px;break-inside:avoid;page-break-inside:avoid}' +
      'body.no-map-sketch .pdf-map-wrap{display:none!important}' +
      '.cg-v484-sketchbox{padding:7px 9px;border-radius:9px;border:1.2px solid #cbd5e1;background:#ffffff}' +
      '.cg-v484-skhd{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:5px;font-size:10.4px;color:#0f172a}.cg-v484-skhd span{font-size:8.8px;color:#64748b;font-weight:700}' +
      '.cg-v484-svg{width:100%;height:auto;max-height:272px;display:block}.cg-v486-via{margin-top:4px;font-size:9.2px;color:#334155}' +
      '.cg-v484-chain{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:6px;padding-top:5px;border-top:1px dashed #cbd5e1;font-size:9.4px;line-height:1.35}' +
      '.cg-v484-leg{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:6px;background:#f1f5f9;color:#0f172a;font-weight:700}' +
      '.cg-v484-leg b{display:inline-flex;align-items:center;justify-content:center;min-width:14px;height:14px;padding:0 3px;border-radius:999px;background:#0e7490;color:#fff;font-size:8.4px}' +
      '.cg-v484-leg.is-st b{background:#16a34a}.cg-v484-leg.is-end{background:#f0fdf4;color:#166534}.cg-v484-leg.is-end b{background:transparent;color:#166534}' +
      '.cg-v484-leg em{font-style:normal;color:#0e7490;font-weight:800}.cg-v484-leg small{color:#475569;font-weight:700}.cg-v484-arr{font-style:normal;color:#64748b;font-weight:900}' +
      '.p-foot{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:6.5px 13px;background:#f0fdf4;border-top:1.5px solid #86efac;font-size:10.5px;color:#166534}.stand{font-size:9.6px;color:#64748b}' +
      /* MOBIL HOCHFORMAT (AUCH MIT SKIZZE!) */
      'body.is-mob .paper{width:100%;max-width:720px}body.is-mob .p-head{flex-direction:column}body.is-mob table,body.is-mob tbody{display:block;width:100%}body.is-mob thead{display:none}' +
      'body.is-mob tbody tr{display:flex;flex-direction:column;gap:1.5px;padding:6px 9px;margin-bottom:6px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;break-inside:avoid}' +
      'body.is-mob tbody td{display:flex;justify-content:space-between;gap:8px;padding:2px 0;border-bottom:1px dashed #e2e8f0;text-align:right;font-size:10.6px}body.is-mob tbody td:last-child{border-bottom:none}' +
      'body.is-mob tbody td::before{content:attr(data-mlbl);font-weight:800;font-size:9.2px;text-transform:uppercase;color:#0c4a6e;text-align:left;flex:0 0 auto}' +
      'body.is-mob .cg-v484-svg{max-height:236px}' +
      /* BLUETENWEISSER 1-SEITEN-DRUCK */
      '@media print{:root,html,body,.desk,.paper{background:#fff!important;background-color:#fff!important;box-shadow:none!important}.ctrl-bar{display:none!important}.desk{padding:0!important;overflow:visible!important}.paper{width:100%!important;max-width:none!important;border:none!important;border-radius:0!important;margin:0!important;break-inside:avoid!important;page-break-inside:avoid!important;break-after:page!important;page-break-after:always!important}.paper:last-child{break-after:auto!important;page-break-after:auto!important}}' +
      '</style><style id="cgV472PageRule"></style></head><body class="' + (initMapOn ? '' : 'no-map-sketch') + '">' +
      '<div class="ctrl-bar"><span class="pv-tag" id="cgV472PvTag"></span><div class="ctrl-acts">' +
        '<button type="button" class="btn is-tog" id="cgV472ModeBtn"></button>' +
        '<button type="button" class="btn" id="cgV484MapBtn"></button>' +
        '<button type="button" class="btn is-pri" id="cgV472DoPrint">' + esc(tr.pdfPrint) + '</button>' +
        '<button type="button" class="btn" onclick="try{window.parent.postMessage(\'cg_v472_close_pdf\',\'*\')}catch(_){}try{window.close()}catch(_){}">' + esc(tr.pdfClose) + '</button>' +
      '</div></div>' +
      '<div class="desk">' + sheetsHtml + '</div>' +
      '<script>(function(){' +
        'var pr=document.getElementById("cgV472PageRule"),btn=document.getElementById("cgV472ModeBtn"),mbtn=document.getElementById("cgV484MapBtn"),tag=document.getElementById("cgV472PvTag");' +
        'var lA4=' + JSON.stringify(tr.pdfA4) + ',lMob=' + JSON.stringify(tr.pdfMob) + ',lMOn=' + JSON.stringify(tr.pdfMapOn) + ',lMOff=' + JSON.stringify(tr.pdfMapOff) + ';' +
        'function fit(){var m=document.body.classList.contains("is-mob"),mh=m?980:695;document.querySelectorAll(".van-page .van-inner").forEach(function(el){el.style.zoom="";var h=el.scrollHeight;if(h>mh)el.style.zoom=Math.max(0.50,mh/h).toFixed(3);});}' +
        'function syncMapBtn(){var on=!document.body.classList.contains("no-map-sketch");mbtn.textContent=on?lMOn:lMOff;mbtn.classList.toggle("is-mapon",on);}' +
        'function setM(m){document.body.classList.toggle("is-mob",!!m);pr.textContent=m?"@page{size:A4 portrait;margin:6mm}":"@page{size:A4 landscape;margin:6mm}";btn.textContent=m?lA4:lMob;tag.textContent=(m?lMob:lA4)+" \u00B7 1 Tour = 1 Seite";}' +
        'btn.addEventListener("click",function(){setM(!document.body.classList.contains("is-mob"));});' +
        'mbtn.addEventListener("click",function(){document.body.classList.toggle("no-map-sketch");syncMapBtn();});' +
        'document.getElementById("cgV472DoPrint").addEventListener("click",function(){fit();setTimeout(function(){window.print();},60);});' +
        'window.addEventListener("beforeprint",fit);' +
        'window.addEventListener("afterprint",function(){document.querySelectorAll(".van-page .van-inner").forEach(function(el){el.style.zoom="";});});' +
        'syncMapBtn(); setM((window.innerWidth||1024)<=860);' +
      '})();<' + '/script></body></html>';

    var w = null; try { w = window.open("", "_blank"); } catch (_) {}
    if (w && w.document) { w.document.open(); w.document.write(htmlDoc); w.document.close(); }
    else openPdfFallbackDialog(htmlDoc);
  }

  /* ================= 7) KALENDER & FAHRZEUG-SELECT POPOVERS + STOPP-EDITOR ================= */
  var activePop = null;
  function closePop(){ if (activePop) { activePop.remove(); activePop = null; } }
  function mountPopNear(anchor, pop, widthPx){
    closePop(); activePop = pop;
    pop.addEventListener("click", function(e){ e.stopPropagation(); });
    document.body.appendChild(pop);
    var r = anchor.getBoundingClientRect(), vw = window.innerWidth || 390, vh = window.innerHeight || 780;
    var w = Math.min(vw - 16, Math.max(widthPx || 236, Math.round(r.width)));
    pop.style.width = w + "px";
    pop.style.left = Math.min(Math.max(8, Math.round(r.left)), vw - w - 8) + "px";
    var ph = pop.scrollHeight || 250;
    pop.style.top = ((vh - r.bottom - 10 >= ph) ? Math.round(r.bottom + 5) : Math.max(8, Math.round(r.top - ph - 5))) + "px";
  }

  function openDateCalPop(anchor){
    var tr = T(), counts = getDateCountMap(), p = String(curState.dateIso || todayIso()).split("-");
    var vy = parseInt(p[0], 10) || 2027, vm = (parseInt(p[1], 10) || 1) - 1, tIso = todayIso();
    var pop = document.createElement("div"); pop.className = "cg-v473-pop is-cal";
    function draw(){
      var firstDow = new Date(vy, vm, 1).getDay(), pad = firstDow === 0 ? 6 : firstDow - 1, dim = new Date(vy, vm + 1, 0).getDate(), daysHtml = "";
      for (var k = 0; k < pad; k++) daysHtml += "<span></span>";
      for (var d = 1; d <= dim; d++) {
        var iso = vy + "-" + String(vm + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0"), cnt = counts[iso] || 0;
        daysHtml += '<button type="button" class="cg-v473-cd' + (iso === curState.dateIso ? " is-sel" : "") + (iso === tIso ? " is-tod" : "") + (cnt ? " has-ap" : "") + '" data-d="' + iso + '">' + d + (cnt ? "<i>" + cnt + "</i>" : "") + "</button>";
      }
      pop.innerHTML = '<div class="cg-v473-chd"><button type="button" class="cg-v473-cn" data-dir="-1">\u25C2</button><strong>' + esc(tr.calMonths[vm]) + " " + vy + '</strong><button type="button" class="cg-v473-cn" data-dir="1">\u25B8</button></div><div class="cg-v473-cwk">' + tr.calDays.map(function(x){ return "<span>" + esc(x) + "</span>"; }).join("") + '</div><div class="cg-v473-cgd">' + daysHtml + '</div><div class="cg-v473-cft"><button type="button" class="cg-v473-cbtn" data-d="' + tIso + '">' + esc(tr.calToday) + "</button></div>";
      pop.querySelectorAll("[data-dir]").forEach(function(b){ b.addEventListener("click", function(){ vm += parseInt(b.getAttribute("data-dir"), 10); if (vm < 0) { vm = 11; vy--; } if (vm > 11) { vm = 0; vy++; } draw(); }); });
      pop.querySelectorAll("[data-d]").forEach(function(b){ b.addEventListener("click", function(){ curState.dateIso = b.getAttribute("data-d"); closePop(); loadSavedOrCalc(false); renderRouteModal(); }); });
    }
    draw(); mountPopNear(anchor, pop, 256);
  }

  function openVanSelectPop(anchor){
    var tr = T(), pop = document.createElement("div"); pop.className = "cg-v473-pop";
    pop.innerHTML = tr.vanOpts.map(function(o){
      var cur = String(curState.vanMode) === String(o.v);
      return '<button type="button" class="cg-v473-opt' + (cur ? " is-cur" : "") + '" data-v="' + esc(o.v) + '"><span>' + esc(o.l) + "</span>" + (cur ? "<b>\u2713</b>" : "") + "</button>";
    }).join("");
    pop.querySelectorAll("[data-v]").forEach(function(b){ b.addEventListener("click", function(){ curState.vanMode = b.getAttribute("data-v"); closePop(); calculateCurrentRoutes(false); renderRouteModal(); }); });
    mountPopNear(anchor, pop, 224);
  }

  function openStopEditor(vanIdx, stopIdx){
    var tr = T(), van = curState.vans[vanIdx]; if (!van) return;
    var isNew = (stopIdx === null || stopIdx === undefined);
    var st = isNew ? { id: "custom_" + Date.now(), customer: "", phone: "", address: "", slot: "", scope: "", price: "", done: false } : van.stops[stopIdx];
    var ov = document.createElement("div"); ov.className = "cg-v473-subov";
    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    ov.innerHTML =
      '<div class="cg-v473-subdlg"><div class="cg-v473-subhd"><h4>' + esc(tr.editStopTitle) + '</h4><button type="button" class="cg-v471-x">\u2715</button></div>' +
      '<div class="cg-v473-subbd">' +
        '<label class="cg-v471-fld"><span>' + esc(tr.fldCust) + '</span><input id="cgS_c" value="' + esc(st.customer) + '"></label>' +
        '<label class="cg-v471-fld"><span>' + esc(tr.fldAddr) + '</span><input id="cgS_a" value="' + esc(st.address) + '"></label>' +
        '<div class="cg-v471-grid2"><label class="cg-v471-fld"><span>' + esc(tr.fldPhone) + '</span><input id="cgS_p" value="' + esc(st.phone) + '"></label><label class="cg-v471-fld"><span>' + esc(tr.fldSlot) + '</span><input id="cgS_t" value="' + esc(st.slot) + '" placeholder="09:00-11:00"></label></div>' +
        '<div class="cg-v471-grid2"><label class="cg-v471-fld"><span>' + esc(tr.fldScope) + '</span><input id="cgS_s" value="' + esc(st.scope) + '"></label><label class="cg-v471-fld"><span>' + esc(tr.fldPrice) + '</span><input id="cgS_e" value="' + esc(st.price) + '" placeholder="85,00 \u20AC"></label></div>' +
      '</div><div class="cg-v473-subft">' +
        (!isNew ? ('<button type="button" class="cg-v471-btn is-dan" id="cgS_del">' + esc(tr.delStopBtn) + "</button>") : "") +
        '<button type="button" class="cg-v471-btn" id="cgS_can">' + esc(tr.cancelBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-pri" id="cgS_ok">' + esc(tr.applyBtn) + "</button>" +
      "</div></div>";
    document.body.appendChild(ov);
    ov.querySelector(".cg-v473-subdlg").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector(".cg-v471-x").addEventListener("click", function(){ ov.remove(); });
    ov.querySelector("#cgS_can").addEventListener("click", function(){ ov.remove(); });
    var delB = ov.querySelector("#cgS_del");
    if (delB) delB.addEventListener("click", function(){ van.stops.splice(stopIdx, 1); routeDirty = true; ov.remove(); renderRouteModal(); });
    ov.querySelector("#cgS_ok").addEventListener("click", function(){
      var addr = ov.querySelector("#cgS_a").value.trim(), g = geoFromAddress(addr);
      var updated = { id: st.id || ("st_" + Date.now()), customer: ov.querySelector("#cgS_c").value.trim() || "Kunde", address: addr || "Berlin", phone: ov.querySelector("#cgS_p").value.trim(), slot: ov.querySelector("#cgS_t").value.trim(), scope: ov.querySelector("#cgS_s").value.trim(), price: ov.querySelector("#cgS_e").value.trim(), done: !!st.done, zip: g.zip, district: g.district, lat: g.lat, lon: g.lon };
      if (isNew) van.stops.push(updated); else van.stops[stopIdx] = updated;
      routeDirty = true; ov.remove(); renderRouteModal();
    });
  }

  /* ================= 8) HAUPT-ZUSTAND & KOMPAKTES MODAL ================= */
  var curState = null, routeDirty = false, optsExpanded = false;

  function markRouteDirty(vanIdx){
    routeDirty = true;
    var ov = document.getElementById("cgV471RouteModal"); if (!ov) return;
    var sb = ov.querySelector("#cgV471SaveBtn"); if (sb) sb.classList.add("is-dirty");
    var db = ov.querySelector("#cgV482DirtyTag");
    if (db) { db.textContent = T().dirtyBadge; db.className = "cg-v482-dtag is-dirty"; }
    if (typeof vanIdx === "number") ov.querySelectorAll('[data-act="savevan"][data-van="' + vanIdx + '"]').forEach(function(b){ b.classList.add("is-dirty"); });
  }

  function syncLiveVanLabelsInDom(ov, vi){
    if (!ov || !curState || !curState.vans[vi]) return;
    var v = curState.vans[vi], full = vanDisplayName(v, vi), shortMove = vanMoveLabel(v, vi);
    var titleEl = ov.querySelector('[data-vtitle="' + vi + '"]'); if (titleEl) titleEl.textContent = full;
    var drvEl = ov.querySelector('[data-vdrv="' + vi + '"]');
    if (drvEl) {
      if (v.driver && v.driver.trim()) { drvEl.textContent = "\uD83D\uDC64 " + v.driver.trim(); drvEl.style.display = ""; }
      else { drvEl.textContent = ""; drvEl.style.display = "none"; }
    }
    ov.querySelectorAll('button[data-act="move"][data-to="' + vi + '"]').forEach(function(btn){ btn.textContent = "\u2192 " + shortMove; btn.title = full; });
  }

  function makeVanObj(idx, stops, prevVan, store){
    return {
      title: (prevVan && prevVan.title) || (store && store.vanNames && store.vanNames[idx]) || (T().vanWord + " " + (idx + 1)),
      driver: (prevVan && prevVan.driver !== undefined) ? prevVan.driver : ((store && store.drivers && store.drivers[idx]) || ""),
      driverPhone: (prevVan && prevVan.driverPhone !== undefined) ? prevVan.driverPhone : ((store && store.driverPhones && store.driverPhones[idx]) || ""),
      startAddr: (prevVan && prevVan.startAddr) ? prevVan.startAddr : "",
      endAddr: (prevVan && prevVan.endAddr) ? prevVan.endAddr : "",
      timeStart: (prevVan && prevVan.timeStart) ? prevVan.timeStart : "",
      timeEnd: (prevVan && prevVan.timeEnd) ? prevVan.timeEnd : "",
      expanded: false,
      showSketch: false,
      stops: stops || []
    };
  }

  function decideVanCount(stopCount, vanMode){
    if (vanMode === "auto") return stopCount <= 1 ? 1 : (stopCount <= 8 ? 2 : (stopCount <= 14 ? 3 : 4));
    var n = parseInt(vanMode, 10);
    return isNaN(n) ? 2 : Math.max(1, Math.min(6, n));
  }

  function closeRouteModal(){
    closePop();
    var ov = document.getElementById("cgV471RouteModal"); if (ov) ov.remove();
    document.documentElement.classList.remove("cg-v481-modal-open");
  }

  function openRouteModal(){
    if (window.CG_STAFF_PERMS && !window.CG_STAFF_PERMS.isEnabled("routes")) { toast(window.CG_STAFF_PERMS.lockedMessage()); return; }
    closePop();
    var st = readStore(), cmap = getDateCountMap(), dates = Object.keys(cmap).sort();
    var initDate = cmap["2027-01-04"] ? "2027-01-04" : (dates.length ? dates[0] : todayIso());
    optsExpanded = false; // Kompakt starten!
    curState = {
      mode: "pickup", dateIso: initDate, routeName: "", vanMode: st.vanMode || "auto",
      timeStart: st.timeStart || "08:30", timeEnd: st.timeEnd || "17:00", stopMin: st.stopMin || 8,
      waNumber: st.waNumber || DEFAULT_WA_NO, startAddr: st.startAddr || "", endAddr: st.endAddr || DEFAULT_END,
      includePins: false, includePdfMap: st.includePdfMap !== false, vans: []
    };
    routeDirty = false;
    loadSavedOrCalc(false);
    renderRouteModal();
  }

  function loadSavedOrCalc(forceCalc){
    var st = readStore();
    if (!forceCalc) {
      for (var i = 0; i < st.routes.length; i++) {
        var r = st.routes[i];
        if (r.dateIso === curState.dateIso && r.mode === curState.mode) {
          curState.routeName = r.routeName || ""; curState.startAddr = r.startAddr || ""; curState.endAddr = r.endAddr || DEFAULT_END;
          curState.timeStart = r.timeStart || curState.timeStart; curState.timeEnd = r.timeEnd || curState.timeEnd;
          curState.stopMin = r.stopMin || curState.stopMin; curState.waNumber = r.waNumber || curState.waNumber;
          if (typeof r.includePdfMap === "boolean") curState.includePdfMap = r.includePdfMap;
          if (Array.isArray(r.vans) && r.vans.length) {
            curState.vans = r.vans.map(function(v, idx){
              var cp = JSON.parse(JSON.stringify(v));
              cp.expanded = false; cp.showSketch = false;
              if (!cp.title) cp.title = (st.vanNames && st.vanNames[idx]) || (T().vanWord + " " + (idx + 1));
              return cp;
            });
            routeDirty = false; return;
          }
        }
      }
    }
    calculateCurrentRoutes(false);
  }

  function calculateCurrentRoutes(showToastMsg){
    var st = readStore(), rawStops = getStopsForDate(curState.dateIso, curState.includePins);
    var k = decideVanCount(rawStops.length, curState.vanMode), prevVans = curState.vans || [];
    var sStr = cleanAddr(curState.startAddr), eStr = cleanAddr(curState.endAddr) || DEFAULT_END;
    var sCoord = sStr ? [geoFromAddress(sStr).lat, geoFromAddress(sStr).lon] : null;
    var eCoord = [geoFromAddress(eStr).lat, geoFromAddress(eStr).lon];
    var zones = rawStops.length ? splitIntoKZones(rawStops, k) : [], vans = [];
    for (var i = 0; i < k; i++) {
      var zStops = zones[i] ? optimizeVanStops(zones[i], sCoord, eCoord) : [];
      var v = makeVanObj(i, zStops, prevVans[i], st);
      v.expanded = false; v.showSketch = false;
      vans.push(v);
    }
    curState.vans = vans;
    st.startAddr = curState.startAddr; st.endAddr = curState.endAddr || DEFAULT_END; st.vanMode = curState.vanMode;
    st.timeStart = curState.timeStart; st.timeEnd = curState.timeEnd; st.stopMin = curState.stopMin;
    st.waNumber = curState.waNumber || DEFAULT_WA_NO; st.includePdfMap = curState.includePdfMap !== false;
    writeStore(st);
    routeDirty = rawStops.length > 0;
    if (showToastMsg && rawStops.length) toast(T().calcedToast);
  }

  function saveCurrentRoute(){
    var st = readStore();
    st.startAddr = curState.startAddr; st.endAddr = curState.endAddr || DEFAULT_END; st.vanMode = curState.vanMode;
    st.timeStart = curState.timeStart; st.timeEnd = curState.timeEnd; st.stopMin = curState.stopMin;
    st.waNumber = curState.waNumber || DEFAULT_WA_NO; st.includePdfMap = curState.includePdfMap !== false;
    st.vanNames     = curState.vans.map(function(v, i){ return vanDisplayName(v, i); });
    st.drivers      = curState.vans.map(function(v){ return v.driver || ""; });
    st.driverPhones = curState.vans.map(function(v){ return v.driverPhone || ""; });

    var rec = {
      id: curState.dateIso + "_" + curState.mode, dateIso: curState.dateIso, mode: curState.mode, routeName: curState.routeName || "",
      startAddr: curState.startAddr, endAddr: curState.endAddr || DEFAULT_END, timeStart: curState.timeStart, timeEnd: curState.timeEnd,
      stopMin: curState.stopMin, waNumber: curState.waNumber || DEFAULT_WA_NO, includePdfMap: curState.includePdfMap !== false,
      vans: curState.vans.map(function(v, i){
        return { title: vanDisplayName(v, i), driver: v.driver || "", driverPhone: v.driverPhone || "", startAddr: v.startAddr || "", endAddr: v.endAddr || "", timeStart: v.timeStart || "", timeEnd: v.timeEnd || "", stops: v.stops };
      }),
      savedAt: Date.now()
    };
    var idx = -1;
    for (var i = 0; i < st.routes.length; i++) if (st.routes[i].id === rec.id) { idx = i; break; }
    if (idx >= 0) st.routes[idx] = rec; else st.routes.unshift(rec);
    if (st.routes.length > 50) st.routes = st.routes.slice(0, 50);
    writeStore(st);
    routeDirty = false;
    if (typeof window.cgV470PushNow === "function") { try { window.cgV470PushNow(); } catch (_) {} }
    toast(T().savedToast);
    renderRouteModal();
  }

  function renderVanCardHtml(v, idx){
    var tr = T(), sch = computeVanSchedule(v, curState), dists = [];
    v.stops.forEach(function(s){ if (s.district && dists.indexOf(s.district) === -1) dists.push(s.district); });
    var vanCount = curState.vans.length, dispTitle = vanDisplayName(v, idx);

    var stopsHtml = "";
    if (v.expanded) {
      for (var i = 0; i < v.stops.length; i++) {
        var st = v.stops[i], eta = sch.stopEtas[i], moveOpts = "";
        for (var mv = 0; mv < vanCount; mv++) {
          if (mv === idx) continue;
          moveOpts += '<button type="button" class="cg-v471-mini is-sw" data-act="move" data-van="' + idx + '" data-idx="' + i + '" data-to="' + mv + '" title="' + esc(vanDisplayName(curState.vans[mv], mv)) + '">\u2192 ' + esc(vanMoveLabel(curState.vans[mv], mv)) + "</button>";
        }
        var legBadge = eta.legKm > 0.3 ? ('<span class="cg-v484-legb">+' + fmtKm(eta.legKm) + ' km \u00B7 ' + eta.legMin + 'm</span>') : '';
        var streetTxt = extractStreet(st.address), restTxt = extractRestAddr(st.address);
        var telClean = String(st.phone || "").replace(/[^\d+]/g, "");

        stopsHtml +=
          '<div class="cg-v471-stop' + (st.done ? ' is-done' : '') + '">' +
            '<button type="button" class="cg-v471-snum' + (st.done ? ' is-dn' : '') + '" data-act="done" data-van="' + idx + '" data-idx="' + i + '" title="Erledigt">' + (st.done ? '\u2713' : (i + 1)) + '</button>' +
            '<div class="cg-v471-sinfo">' +
              '<div class="cg-v471-stop-r1"><span class="cg-v473-eta">' + esc(eta.arr) + '</span>' + legBadge + '<strong>' + esc(st.customer) + '</strong><span class="cg-v471-dist">' + esc(st.district + (st.zip ? (' \u00B7 ' + st.zip) : '')) + '</span></div>' +
              '<div class="cg-v471-saddr"><b>' + esc(streetTxt) + '</b>' + (restTxt ? (', ' + esc(restTxt)) : '') + (st.phone ? (' \u00B7 ' + esc(st.phone)) : '') + '</div>' +
              ((st.scope || st.price || st.slot) ? ('<div class="cg-v471-smeta">' + esc([st.slot, st.scope, st.price].filter(Boolean).join(" \u00B7 ")) + '</div>') : '') +
              '<div class="cg-v473-strow">' +
                '<button type="button" class="cg-v471-mini" data-act="editstop" data-van="' + idx + '" data-idx="' + i + '">\u270F\uFE0F</button>' +
                (telClean ? ('<a class="cg-v471-mini is-call" href="tel:' + esc(telClean) + '" onclick="event.stopPropagation()">\uD83D\uDCDE</a>') : '') +
                '<button type="button" class="cg-v471-mini" data-act="go1" data-van="' + idx + '" data-idx="' + i + '">\uD83D\uDDFA\uFE0F</button>' +
                (st.phone ? ('<button type="button" class="cg-v471-mini is-omw" data-act="omw" data-van="' + idx + '" data-idx="' + i + '">' + esc(tr.omwBtn) + '</button>') : '') +
                '<button type="button" class="cg-v471-mini" data-act="up" data-van="' + idx + '" data-idx="' + i + '">\u25B2</button>' +
                '<button type="button" class="cg-v471-mini" data-act="dn" data-van="' + idx + '" data-idx="' + i + '">\u25BC</button>' +
                moveOpts +
              '</div>' +
            '</div>' +
          '</div>';
      }
    }

    var liveSketchHtml = (v.showSketch && v.stops.length) ? ('<div class="cg-v484-livesk">' + buildRouteSketchBlock(v, idx, curState, false) + '</div>') : '';

    return '<section class="cg-v471-van is-v' + ((idx % 4) + 1) + (v.expanded ? ' is-open' : ' is-folded') + '">' +
      '<div class="cg-v473-vsum" data-act="toggle" data-van="' + idx + '">' +
        '<div class="cg-v473-vsum-l">' +
          '<div class="cg-v473-vsum-top"><span class="cg-v473-vico">\uD83D\uDE90</span><strong data-vtitle="' + idx + '">' + esc(dispTitle) + '</strong><span class="cg-v473-drv" data-vdrv="' + idx + '"' + (v.driver ? '' : ' style="display:none"') + '>' + (v.driver ? ('\uD83D\uDC64 ' + esc(v.driver)) : '') + '</span></div>' +
          '<div class="cg-v471-vroute">' + esc(dists.length ? dists.join(" \u2192 ") : "\u2014") + '</div>' +
        '</div>' +
        '<div class="cg-v473-vsum-r">' +
          '<span class="cg-v471-pill">' + (sch.doneCount > 0 ? (sch.doneCount + '/' + v.stops.length + ' ' + esc(tr.doneShort)) : (v.stops.length + ' ' + esc(tr.stopsUnit))) + '</span>' +
          (v.stops.length ? ('<span class="cg-v471-pill is-tm">\u23F0 ' + esc(sch.startTime) + '\u2013' + esc(sch.endTime) + '</span>') : '') +
          (sch.km ? ('<span class="cg-v471-pill">~' + sch.km + ' km</span>') : '') +
          (sch.euro > 0 ? ('<span class="cg-v471-pill is-eur">' + esc(fmtEuro(sch.euro)) + '</span>') : '') +
          '<span class="cg-v473-chev">' + (v.expanded ? '\u25B2' : '\u25BC') + '</span>' +
        '</div>' +
      '</div>' +
      (sch.overLimit ? ('<div class="cg-v473-warn">' + esc(tr.etaWarn) + '</div>') : '') +
      '<div class="cg-v473-vquick">' +
        '<button type="button" class="cg-v471-btn is-sm is-pri" data-act="maps" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>' + esc(tr.mapsBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-sm is-sk' + (v.showSketch ? ' is-on' : '') + '" data-act="sketch" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>' + esc(tr.sketchBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-sm is-wamsg" data-act="wa" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>' + esc(tr.waBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-sm is-pdf" data-act="pdf1" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>' + esc(tr.pdfVanBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-sm" data-act="addstop" data-van="' + idx + '">' + esc(tr.addStopBtn) + '</button>' +
      '</div>' +
      liveSketchHtml +
      (v.expanded ? (
        '<div class="cg-v473-vbody">' +
          '<div class="cg-v473-vedit">' +
            '<input type="text" class="cg-v473-minp" data-vfld="title" data-van="' + idx + '" placeholder="' + esc(tr.vanTitlePh) + '" value="' + esc(dispTitle) + '">' +
            '<input type="text" class="cg-v473-minp" data-vfld="driver" data-van="' + idx + '" placeholder="' + esc(tr.driverPh) + '" value="' + esc(v.driver) + '">' +
            '<input type="tel" class="cg-v473-minp" data-vfld="driverPhone" data-van="' + idx + '" placeholder="' + esc(tr.driverWaPh) + '" value="' + esc(v.driverPhone) + '">' +
          '</div>' +
          '<div class="cg-v481-vtime">' +
            '<label><span>\u23F0 ' + esc(tr.startTag) + '</span><input type="time" class="cg-v473-minp" data-vfld="timeStart" data-van="' + idx + '" value="' + esc(v.timeStart || curState.timeStart) + '"></label>' +
            '<label><span>\uD83C\uDFC1 ' + esc(tr.endTag) + '</span><input type="time" class="cg-v473-minp" data-vfld="timeEnd" data-van="' + idx + '" value="' + esc(v.timeEnd || curState.timeEnd) + '"></label>' +
            '<button type="button" class="cg-v471-btn is-sm" data-act="optvan" data-van="' + idx + '"' + (v.stops.length < 2 ? ' disabled' : '') + '>' + esc(tr.vanOptBtn) + '</button>' +
            '<button type="button" class="cg-v471-btn is-sm is-ok cg-v482-vsave' + (routeDirty ? ' is-dirty' : '') + '" data-act="savevan" data-van="' + idx + '">' + esc(tr.vanSaveBtn) + '</button>' +
          '</div>' +
          '<div class="cg-v471-ep"><b>' + esc(tr.startTag) + ':</b> ' + esc(sch.effectiveStart) + '</div>' +
          '<div class="cg-v471-slist">' + (stopsHtml || '<div class="cg-v471-empty">\u2014</div>') + '</div>' +
          '<div class="cg-v471-ep is-end">\uD83C\uDFC1 <b>' + esc(tr.endTag) + ':</b> ' + esc(sch.effectiveEnd) + (sch.endLegKm > 0.3 ? (' \u00B7 <em>+' + fmtKm(sch.endLegKm) + ' km / ~' + sch.endLegMin + ' Min.</em>') : '') + '</div>' +
        '</div>'
      ) : '') +
    '</section>';
  }

  function renderRouteModal(){
    var tr = T(), st = readStore();
    var demoActive = window.CG_DATA_TOOLS ? window.CG_DATA_TOOLS.hasDemo() : false;

    var ov = document.getElementById("cgV471RouteModal");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "cgV471RouteModal"; ov.className = "cg-v471-ov is-open";
      ov.addEventListener("click", function(e){ if (e.target === ov) closeRouteModal(); });
      document.body.appendChild(ov);
    }
    document.documentElement.classList.add("cg-v481-modal-open");

    var prevScroll = 0, oldBd = ov.querySelector(".cg-v471-bd");
    if (oldBd) prevScroll = oldBd.scrollTop;

    var curVanLbl = tr.vanOpts[0].l;
    for (var vo = 0; vo < tr.vanOpts.length; vo++) if (String(tr.vanOpts[vo].v) === String(curState.vanMode)) curVanLbl = tr.vanOpts[vo].l;

    // Tages-KPIs ueber alle Wagen berechnen
    var totalStops = 0, totalDone = 0, totalKm = 0, totalEuro = 0, activeVans = 0;
    curState.vans.forEach(function(v){
      if (!v.stops.length) return;
      activeVans++;
      var s = computeVanSchedule(v, curState);
      totalStops += v.stops.length; totalDone += s.doneCount; totalKm += s.km; totalEuro += s.euro;
    });
    var anyExpanded = curState.vans.some(function(v){ return v.expanded; });

    var presetChips = tr.startPresets.map(function(pr){
      var isOn = cleanAddr(curState.startAddr) === cleanAddr(pr.addr);
      return '<button type="button" class="cg-v471-pchip' + (isOn ? ' is-cur' : '') + '" data-preset="' + esc(pr.addr) + '">' + esc(pr.lbl) + '</button>';
    }).join("");

    var savedHtml = !st.routes.length ? ('<div class="cg-v471-empty">' + esc(tr.savedNone) + '</div>') : st.routes.map(function(r){
      var vansArr = Array.isArray(r.vans) ? r.vans : [], cnt = vansArr.reduce(function(s, v){ return s + (v.stops ? v.stops.length : 0); }, 0);
      var mLbl = r.mode === "delivery" ? tr.tabDelivery : tr.tabPickup;
      var vNames = vansArr.map(function(v, i){ return (v && v.title) || (tr.vanWord + " " + (i + 1)); }).join(" \u00B7 ");
      return '<div class="cg-v471-srow">' +
        '<div class="cg-v471-srow-l"><strong>' + esc(fmtDateDe(r.dateIso)) + ' \u00B7 ' + esc(mLbl) + (r.routeName ? (' \u00B7 ' + esc(r.routeName)) : '') + '</strong><span>' + esc(vNames || (vansArr.length + " " + tr.vanWord)) + ' (' + cnt + ' ' + esc(tr.stopsUnit) + ')</span></div>' +
        '<div class="cg-v471-srow-r">' +
          '<button type="button" class="cg-v471-btn is-sm" data-sload="' + esc(r.id) + '">' + esc(tr.loadBtn) + '</button>' +
          (r.mode === "pickup" ? ('<button type="button" class="cg-v471-btn is-sm is-pri" data-scopyrev="' + esc(r.id) + '">' + esc(tr.copyDelivBtn) + '</button><button type="button" class="cg-v471-btn is-sm" data-scopy="' + esc(r.id) + '">' + esc(tr.copySameBtn) + '</button>') : '') +
          '<button type="button" class="cg-v471-btn is-sm is-dan" data-sdel="' + esc(r.id) + '">\u2715</button>' +
        '</div></div>';
    }).join("");

    ov.innerHTML =
      '<div class="cg-v471-dlg" role="dialog" aria-modal="true">' +
        '<div class="cg-v471-hd"><div><h3>' + esc(tr.title) + '</h3><p>' + esc(tr.sub) + '</p></div><button type="button" class="cg-v471-x" aria-label="Close">\u2715</button></div>' +
        '<div class="cg-v471-bd">' +
          '<div class="cg-v471-tabs">' +
            '<button type="button" class="cg-v471-tab' + (curState.mode === "pickup" ? ' is-on' : '') + '" data-mode="pickup">' + esc(tr.tabPickup) + '</button>' +
            '<button type="button" class="cg-v471-tab' + (curState.mode === "delivery" ? ' is-on' : '') + '" data-mode="delivery">' + esc(tr.tabDelivery) + '</button>' +
          '</div>' +

          (totalStops ? (
            '<div class="cg-v484-kpi">' +
              '<span>\uD83D\uDE90 <b>' + activeVans + '</b> ' + esc(tr.vanWord) + '</span>' +
              '<span>\uD83D\uDCCD <b>' + totalStops + '</b> ' + esc(tr.stopsUnit) + (totalDone ? (' (' + totalDone + ' ' + esc(tr.doneShort) + ')') : '') + '</span>' +
              '<span>\uD83D\uDEE3\uFE0F <b>~' + totalKm + ' km</b></span>' +
              (totalEuro > 0 ? ('<span class="is-eur">\uD83D\uDCB6 <b>' + esc(fmtEuro(totalEuro)) + '</b></span>') : '') +
              '<span>\uD83C\uDFC1 ' + esc(extractStreetShort(curState.endAddr || DEFAULT_END)) + '</span>' +
            '</div>'
          ) : '') +

          '<div class="cg-v471-cfg">' +
            '<div class="cg-v484-quickbar">' +
              '<button type="button" class="cg-v473-cbtn is-q" id="cgV473DateBtn"><span>\uD83D\uDCC5 ' + esc(fmtDateDe(curState.dateIso)) + '</span><i>\u25BE</i></button>' +
              '<button type="button" class="cg-v473-cbtn is-q" id="cgV473VanBtn"><span>\uD83D\uDE90 ' + esc(curVanLbl) + '</span><i>\u25BE</i></button>' +
              '<button type="button" class="cg-v471-btn is-pri" id="cgV471CalcBtn">' + esc(tr.calcBtn) + '</button>' +
              '<button type="button" class="cg-v471-btn is-ok' + (routeDirty ? ' is-dirty' : '') + '" id="cgV471SaveBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.saveBtn) + '</button>' +
              '<span id="cgV482DirtyTag" class="cg-v482-dtag' + (routeDirty ? ' is-dirty' : ' is-saved') + '">' + esc(routeDirty ? tr.dirtyBadge : tr.savedBadge) + '</span>' +
              '<button type="button" class="cg-v471-btn is-pdf" id="cgV471PrintBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.pdfAllBtn) + '</button>' +
              '<button type="button" class="cg-v471-btn is-wamsg" id="cgV473WaAllBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.waAllBtn) + '</button>' +
              (curState.vans.length ? ('<button type="button" class="cg-v471-btn" id="cgV473TogAllBtn">' + esc(anyExpanded ? tr.togAllClose : tr.togAllOpen) + '</button>') : '') +
              '<button type="button" class="cg-v471-btn is-opt' + (optsExpanded ? ' is-on' : '') + '" id="cgV484OptsBtn">' + esc(optsExpanded ? tr.optsClose : tr.optsOpen) + '</button>' +
            '</div>' +

            '<div class="cg-v484-optbox' + (optsExpanded ? ' is-open' : '') + '">' +
              '<div class="cg-v473-row4">' +
                '<label class="cg-v471-fld"><span>' + esc(tr.routeNameLbl) + '</span><input type="text" id="cgV473RName" placeholder="' + esc(tr.routeNamePh) + '" value="' + esc(curState.routeName) + '"></label>' +
                '<label class="cg-v471-fld"><span>' + esc(tr.timeStartLbl) + '</span><input type="time" id="cgV473TStart" value="' + esc(curState.timeStart) + '"></label>' +
                '<label class="cg-v471-fld"><span>' + esc(tr.timeEndLbl) + '</span><input type="time" id="cgV473TEnd" value="' + esc(curState.timeEnd) + '"></label>' +
                '<label class="cg-v471-fld"><span>' + esc(tr.stopMinLbl) + '</span><div class="cg-v473-smin"><input type="number" min="1" max="90" id="cgV473StopMin" value="' + esc(curState.stopMin) + '"><button type="button" data-smin="5">5</button><button type="button" data-smin="8">8</button><button type="button" data-smin="10">10</button></div></label>' +
              '</div>' +
              '<div class="cg-v473-row3">' +
                '<label class="cg-v471-fld"><span>' + esc(tr.startLbl) + '</span><input type="text" id="cgV473Start" placeholder="' + esc(tr.startPh) + '" value="' + esc(curState.startAddr) + '"></label>' +
                '<label class="cg-v471-fld"><span>' + esc(tr.endLbl) + '</span><input type="text" id="cgV473End" placeholder="' + esc(tr.endPh) + '" value="' + esc(curState.endAddr) + '"></label>' +
                '<label class="cg-v471-fld"><span>' + esc(tr.waGlobalLbl) + '</span><input type="tel" id="cgV473WaNo" value="' + esc(curState.waNumber) + '" placeholder="' + esc(DEFAULT_WA_NO) + '"></label>' +
              '</div>' +
              '<div class="cg-v471-chips">' + presetChips + '<button type="button" class="cg-v471-pchip is-swap" id="cgV473SwapSE">' + esc(tr.swapSeBtn) + '</button><button type="button" class="cg-v471-dchip is-demo" id="cgV472DemoBtn">' + esc(demoActive ? tr.demoClearBtn : tr.demoLoadBtn) + '</button></div>' +
              '<div class="cg-v484-chkrow">' +
                '<label class="cg-v471-chk"><input type="checkbox" id="cgV484PdfMapChk"' + (curState.includePdfMap !== false ? ' checked' : '') + '><span>' + esc(tr.pdfMapLbl) + '</span></label>' +
                '<label class="cg-v471-chk"><input type="checkbox" id="cgV471IncPins"' + (curState.includePins ? ' checked' : '') + '><span>' + esc(tr.incPinsLbl) + '</span></label>' +
              '</div>' +
            '</div>' +
          '</div>' +

          (curState.vans.length ? ('<div class="cg-v473-vangrid">' + curState.vans.map(function(v, i){ return renderVanCardHtml(v, i); }).join("") + '</div>') : ('<div class="cg-v471-empty">' + esc(tr.emptyDay) + '</div>')) +
          '<div class="cg-v471-saved"><h4>\uD83D\uDCC2 ' + esc(tr.savedListTitle) + '</h4>' + savedHtml + '</div>' +
        '</div>' +
      '</div>';

    var newBd = ov.querySelector(".cg-v471-bd"); if (newBd && prevScroll) newBd.scrollTop = prevScroll;
    ov.querySelector(".cg-v471-dlg").addEventListener("click", function(e){ e.stopPropagation(); closePop(); });
    ov.querySelector(".cg-v471-x").addEventListener("click", closeRouteModal);

    function syncInputs(){
      var rn = ov.querySelector("#cgV473RName"); if (rn) curState.routeName = rn.value.trim();
      var ts = ov.querySelector("#cgV473TStart"); if (ts) curState.timeStart = ts.value || "08:30";
      var te = ov.querySelector("#cgV473TEnd"); if (te) curState.timeEnd = te.value || "17:00";
      var sm = ov.querySelector("#cgV473StopMin"); if (sm) curState.stopMin = Math.max(1, parseInt(sm.value, 10) || 8);
      var wa = ov.querySelector("#cgV473WaNo"); if (wa) curState.waNumber = wa.value.trim() || DEFAULT_WA_NO;
      var sa = ov.querySelector("#cgV473Start"); if (sa) curState.startAddr = sa.value.trim();
      var ea = ov.querySelector("#cgV473End"); if (ea) curState.endAddr = ea.value.trim() || DEFAULT_END;
      var ip = ov.querySelector("#cgV471IncPins"); if (ip) curState.includePins = !!ip.checked;
      var pm = ov.querySelector("#cgV484PdfMapChk"); if (pm) curState.includePdfMap = !!pm.checked;
    }

    ov.querySelector("#cgV484OptsBtn").addEventListener("click", function(){ syncInputs(); optsExpanded = !optsExpanded; renderRouteModal(); });
    ov.querySelector("#cgV473DateBtn").addEventListener("click", function(e){ e.stopPropagation(); syncInputs(); openDateCalPop(this); });
    ov.querySelector("#cgV473VanBtn").addEventListener("click", function(e){ e.stopPropagation(); syncInputs(); openVanSelectPop(this); });
    ["#cgV473TStart", "#cgV473TEnd", "#cgV473StopMin"].forEach(function(sel){ ov.querySelector(sel).addEventListener("change", function(){ syncInputs(); routeDirty = true; renderRouteModal(); }); });
    ["#cgV473RName", "#cgV473WaNo", "#cgV473Start", "#cgV473End"].forEach(function(sel){ ov.querySelector(sel).addEventListener("input", function(){ syncInputs(); markRouteDirty(); }); });
    ov.querySelectorAll("[data-smin]").forEach(function(b){ b.addEventListener("click", function(){ syncInputs(); curState.stopMin = parseInt(b.getAttribute("data-smin"), 10) || 8; routeDirty = true; renderRouteModal(); }); });
    ov.querySelector("#cgV484PdfMapChk").addEventListener("change", function(){ syncInputs(); var s = readStore(); s.includePdfMap = curState.includePdfMap; writeStore(s); });
    ov.querySelector("#cgV473SwapSE").addEventListener("click", function(){
      syncInputs();
      var tmp = curState.startAddr; curState.startAddr = curState.endAddr || DEFAULT_END; curState.endAddr = tmp || DEFAULT_END;
      curState.vans.forEach(function(v){ v.stops.reverse(); }); routeDirty = true; renderRouteModal();
    });
    ov.querySelectorAll("[data-mode]").forEach(function(b){ b.addEventListener("click", function(){ syncInputs(); curState.mode = b.getAttribute("data-mode"); loadSavedOrCalc(false); renderRouteModal(); }); });
    ov.querySelector("#cgV471IncPins").addEventListener("change", function(){ syncInputs(); calculateCurrentRoutes(false); renderRouteModal(); });
    ov.querySelectorAll("[data-preset]").forEach(function(b){ b.addEventListener("click", function(){ syncInputs(); curState.startAddr = b.getAttribute("data-preset") || ""; calculateCurrentRoutes(false); renderRouteModal(); }); });
    ov.querySelector("#cgV472DemoBtn").addEventListener("click", function(){
      syncInputs();
      if (window.CG_DATA_TOOLS) {
        if (window.CG_DATA_TOOLS.hasDemo()) window.CG_DATA_TOOLS.clearDemo(true, false);
        else { window.CG_DATA_TOOLS.seedDemo(true, false); curState.dateIso = "2027-01-04"; }
      }
      calculateCurrentRoutes(false); renderRouteModal();
    });
    ov.querySelector("#cgV471CalcBtn").addEventListener("click", function(){ syncInputs(); calculateCurrentRoutes(true); renderRouteModal(); });
    ov.querySelector("#cgV471SaveBtn").addEventListener("click", function(){ syncInputs(); saveCurrentRoute(); });
    ov.querySelector("#cgV471PrintBtn").addEventListener("click", function(){ syncInputs(); openRoutePdf(curState, null); });
    ov.querySelector("#cgV473WaAllBtn").addEventListener("click", function(){ syncInputs(); sendAllVansWhatsApp(curState); });

    var togBtn = ov.querySelector("#cgV473TogAllBtn");
    if (togBtn) togBtn.addEventListener("click", function(){ syncInputs(); var open = !curState.vans.some(function(v){ return v.expanded; }); curState.vans.forEach(function(v){ v.expanded = open; }); renderRouteModal(); });

    ov.querySelectorAll("[data-vfld]").forEach(function(inp){
      inp.addEventListener("input", function(){
        var vi = parseInt(inp.getAttribute("data-van"), 10), f = inp.getAttribute("data-vfld");
        if (!curState.vans[vi]) return;
        curState.vans[vi][f] = inp.value;
        markRouteDirty(vi);
        if (f === "title" || f === "driver") syncLiveVanLabelsInDom(ov, vi);
      });
      inp.addEventListener("change", function(){
        var vi = parseInt(inp.getAttribute("data-van"), 10), f = inp.getAttribute("data-vfld");
        if (curState.vans[vi]) curState.vans[vi][f] = inp.value;
        markRouteDirty(vi);
        if (inp.type === "time") renderRouteModal();
      });
    });

    ov.querySelectorAll("[data-act]").forEach(function(b){
      b.addEventListener("click", function(e){
        e.stopPropagation(); syncInputs();
        var act = b.getAttribute("data-act"), vi = parseInt(b.getAttribute("data-van"), 10), si = parseInt(b.getAttribute("data-idx"), 10), v = curState.vans[vi];
        if (!v) return;
        if (act === "savevan")  { saveCurrentRoute(); return; }
        if (act === "toggle")   { v.expanded = !v.expanded; renderRouteModal(); return; }
        if (act === "sketch")   { v.showSketch = !v.showSketch; renderRouteModal(); return; }
        if (act === "optvan")   {
          var sStr = cleanAddr(v.startAddr || curState.startAddr), eStr = cleanAddr(v.endAddr || curState.endAddr) || DEFAULT_END;
          var sC = sStr ? [geoFromAddress(sStr).lat, geoFromAddress(sStr).lon] : null, eC = [geoFromAddress(eStr).lat, geoFromAddress(eStr).lon];
          v.stops = optimizeVanStops(v.stops, sC, eC); routeDirty = true; toast(tr.vanOptToast); renderRouteModal(); return;
        }
        if (act === "done" && v.stops[si]) { v.stops[si].done = !v.stops[si].done; routeDirty = true; renderRouteModal(); return; }
        if (act === "maps")     { openVanMaps(v, curState); return; }
        if (act === "wa")       { sendVanWhatsApp(v, vi, curState); return; }
        if (act === "pdf1")     { openRoutePdf(curState, vi); return; }
        if (act === "addstop")  { v.expanded = true; openStopEditor(vi, null); return; }
        if (act === "editstop") { openStopEditor(vi, si); return; }
        if (act === "go1" && v.stops[si]) { openSingleStopMaps(v.stops[si].address); return; }
        if (act === "omw" && v.stops[si]) { sendCustomerOmw(v.stops[si]); return; }
        if (act === "up" && si > 0) { var t1 = v.stops[si - 1]; v.stops[si - 1] = v.stops[si]; v.stops[si] = t1; routeDirty = true; renderRouteModal(); return; }
        if (act === "dn" && si < v.stops.length - 1) { var t2 = v.stops[si + 1]; v.stops[si + 1] = v.stops[si]; v.stops[si] = t2; routeDirty = true; renderRouteModal(); return; }
        if (act === "move" && v.stops[si]) {
          var toVi = parseInt(b.getAttribute("data-to"), 10);
          if (curState.vans[toVi]) { curState.vans[toVi].stops.push(v.stops.splice(si, 1)[0]); routeDirty = true; renderRouteModal(); }
        }
      });
    });

    ov.querySelectorAll("[data-sload]").forEach(function(b){
      b.addEventListener("click", function(){
        var id = b.getAttribute("data-sload"), store = readStore();
        for (var i = 0; i < store.routes.length; i++) if (store.routes[i].id === id) {
          var r = store.routes[i];
          curState.mode = r.mode || "pickup"; curState.dateIso = r.dateIso; curState.routeName = r.routeName || "";
          curState.startAddr = r.startAddr || ""; curState.endAddr = r.endAddr || DEFAULT_END;
          curState.timeStart = r.timeStart || curState.timeStart; curState.timeEnd = r.timeEnd || curState.timeEnd;
          curState.stopMin = r.stopMin || curState.stopMin; curState.waNumber = r.waNumber || curState.waNumber;
          if (typeof r.includePdfMap === "boolean") curState.includePdfMap = r.includePdfMap;
          curState.vans = (r.vans || []).map(function(x){ var cp = JSON.parse(JSON.stringify(x)); cp.expanded = false; cp.showSketch = false; return cp; });
          routeDirty = false; renderRouteModal(); break;
        }
      });
    });
    ov.querySelectorAll("[data-scopy], [data-scopyrev]").forEach(function(b){
      b.addEventListener("click", function(){
        var isRev = b.hasAttribute("data-scopyrev"), id = b.getAttribute(isRev ? "data-scopyrev" : "data-scopy"), store = readStore();
        for (var i = 0; i < store.routes.length; i++) if (store.routes[i].id === id) {
          var r = store.routes[i];
          curState.mode = "delivery"; curState.dateIso = plusDaysIso(r.dateIso, 2);
          curState.routeName = r.routeName ? (r.routeName + " (Lieferung)") : "";
          curState.startAddr = isRev ? (r.endAddr || DEFAULT_END) : (r.startAddr || "");
          curState.endAddr   = isRev ? (r.startAddr || DEFAULT_END) : (r.endAddr || DEFAULT_END);
          curState.vans = (r.vans || []).map(function(x){ var cp = JSON.parse(JSON.stringify(x)); if (isRev && Array.isArray(cp.stops)) cp.stops.reverse(); cp.expanded = false; cp.showSketch = false; return cp; });
          saveCurrentRoute(); toast(tr.copiedToast); break;
        }
      });
    });
    ov.querySelectorAll("[data-sdel]").forEach(function(b){
      b.addEventListener("click", function(){
        var id = b.getAttribute("data-sdel"), store = readStore();
        store.routes = store.routes.filter(function(x){ return x.id !== id; });
        writeStore(store); renderRouteModal();
      });
    });
  }

  window.cgOpenTwoVanRoutePlanner = openRouteModal;

  /* ================= 9) CRASH-FREIE BUTTON-INJEKTION (TAKE-RECORDS + DEBOUNCE) ================= */
  var rObs = null, rTmr = 0, mutating = false;

  function injectButtonsNow(){
    if (mutating) return;
    mutating = true;
    try {
      var tr = T();
      var apptModal = document.getElementById("cgV323ApptModal");
      if (apptModal && apptModal.classList.contains("is-open")) {
        var existing = apptModal.querySelector("#cgV471ApptRouteBtn"), topbar = apptModal.querySelector(".cg-v477-topbar");
        if (topbar) {
          if (!existing) {
            var btn = document.createElement("button");
            btn.type = "button"; btn.id = "cgV471ApptRouteBtn"; btn.className = "cg-v471-launch"; btn.textContent = tr.openBtn;
            btn.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openRouteModal(); });
            topbar.insertBefore(btn, topbar.firstChild);
          } else {
            if (existing.parentElement !== topbar) topbar.insertBefore(existing, topbar.firstChild);
            if (existing.textContent !== tr.openBtn) existing.textContent = tr.openBtn;
          }
        }
      }

      var wpModal = document.getElementById("cgWorkerProModal");
      if (wpModal && wpModal.classList.contains("is-open")) {
        var wpBtn = wpModal.querySelector("#cgV473WpRouteBtn");
        if (!wpBtn) {
          var offerBtn = null, btns = wpModal.querySelectorAll("button, a");
          for (var i = 0; i < btns.length; i++) {
            if (/Angebot\s+an\s+Kunden\s+senden|M\u00FC\u015Fteriye\s+Teklif|Send\s+Offer\s+to\s+Customer/i.test(String(btns[i].textContent || "").trim())) { offerBtn = btns[i]; break; }
          }
          if (offerBtn && offerBtn.parentElement) {
            wpBtn = document.createElement("button");
            wpBtn.type = "button"; wpBtn.id = "cgV473WpRouteBtn"; wpBtn.className = "cg-v471-launch is-wpfull"; wpBtn.textContent = tr.openBtn;
            wpBtn.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openRouteModal(); });
            offerBtn.parentElement.insertBefore(wpBtn, offerBtn.nextSibling);
          }
        } else if (wpBtn.textContent !== tr.openBtn) wpBtn.textContent = tr.openBtn;
      }

      var pinHead = document.querySelector("#cgFlowStackMenu .cg-fs450-head");
      if (pinHead && !pinHead.querySelector("#cgV471DockRouteBtn")) {
        var pBtn = document.createElement("button");
        pBtn.type = "button"; pBtn.id = "cgV471DockRouteBtn"; pBtn.className = "cg-v471-launch is-dock";
        pBtn.title = tr.title; pBtn.textContent = "\uD83D\uDE90";
        pBtn.addEventListener("pointerdown", function(e){ e.stopPropagation(); }, false);
        pBtn.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openRouteModal(); }, false);
        var addB = pinHead.querySelector(".cg-fs450-add");
        if (addB) pinHead.insertBefore(pBtn, addB); else pinHead.appendChild(pBtn);
      }
    } catch (_) {}
    try { if (rObs) rObs.takeRecords(); } catch (_) {}
    mutating = false;
  }

  function schedRoutes(){ if (mutating) return; clearTimeout(rTmr); rTmr = setTimeout(injectButtonsNow, 60); }

  try {
    rObs = new MutationObserver(function(muts){
      if (mutating) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (!t || (t.closest && t.closest("#cgV471RouteModal, .cg-v473-pop, .cg-v473-subov"))) continue;
        if (t.id === "cgV323ApptModal" || t.id === "cgWorkerProModal" || t.id === "cgFlowStackMenu" ||
            (t.closest && t.closest("#cgV323ApptModal, #cgWorkerProModal, #cgFlowStackMenu"))) { schedRoutes(); break; }
      }
    });
    rObs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  } catch (_) {}

  document.addEventListener("click", function(e){
    if (e.target && e.target.closest && e.target.closest("#cgV323ApptModal, #cgWorkerProModal, #cgWpMultiDock, #cgV250MiniPinOrb, button")) schedRoutes();
  }, { passive: true, capture: true });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape") {
      if (activePop) closePop();
      else if (document.getElementById("cgV471RouteModal")) closeRouteModal();
    }
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ schedRoutes(); setTimeout(schedRoutes, 350); });
  else { schedRoutes(); setTimeout(schedRoutes, 350); }
})();