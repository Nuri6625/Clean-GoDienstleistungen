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
      pdfMapOff: "\uD83D\uDDFA\uFE0F Karte: AUS", fleetMapBtn: "\uD83D\uDDFA\uFE0F Alle Wagen auf 1 Karte", fleetMapTitle: "\uD83D\uDDFA\uFE0F Berlin & Luckenwalde \u2013 Dispo-Gesamtkarte", mapZoomBtn: "\uD83D\uDD0D Tour-Zoom", mapBigBtn: "\u26F6 Vergr\u00F6\u00DFern", backAllVans: "\u2190 Zur\u00FCck zu allen Wagen", sendDrvBtn: "An Fahrer", sendAllDrvBtn: "Alle an Fahrer", mapFullBtn: "\uD83D\uDDFA\uFE0F Berlin + Luckenwalde", pdfCoverOn: "\uD83D\uDCCB Dispo-Blatt: EIN", pdfCoverOff: "\uD83D\uDCCB Dispo-Blatt: AUS", searchPh: "\uD83D\uDD0D Kunde, Stra\u00DFe, Bezirk oder PLZ suchen...", filtAll: "Alle", filtOpen: "Offen", filtDone: "Erledigt", slotLate: "Sp\u00E4t", slotOk: "Im Fenster", cashLine: "Bar: ________ \u20AC  \u00B7  EC/Karte: ________ \u20AC  \u00B7  Fahrer-Unterschrift: ____________________"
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
      pdfMapOff: "\uD83D\uDDFA\uFE0F Harita: KAPALI", fleetMapBtn: "\uD83D\uDDFA\uFE0F T\u00FCm Ara\u00E7lar Tek Harita", fleetMapTitle: "\uD83D\uDDFA\uFE0F Berlin Genel Filo Haritas\u0131", mapZoomBtn: "\uD83D\uDD0D Tur Yak\u0131n", mapBigBtn: "\u26F6 B\u00FCy\u00FCt", backAllVans: "\u2190 T\u00FCm Ara\u00E7lara D\u00F6n", sendDrvBtn: "\u015Eof\u00F6re G\u00F6nder", sendAllDrvBtn: "T\u00FCm \u015Eof\u00F6rlere", mapFullBtn: "\uD83D\uDDFA\uFE0F Berlin + Luckenwalde", pdfCoverOn: "\uD83D\uDCCB \u00D6zet Sayfa: A\u00C7IK", pdfCoverOff: "\uD83D\uDCCB \u00D6zet Sayfa: KAPALI", searchPh: "\uD83D\uDD0D M\u00FC\u015Fteri, sokak, b\u00F6lge veya PLZ ara...", filtAll: "T\u00FCm\u00FC", filtOpen: "A\u00E7\u0131k", filtDone: "Tamam", slotLate: "Ge\u00E7", slotOk: "Zaman\u0131nda", cashLine: "Nakit: ________ \u20AC  \u00B7  Kart: ________ \u20AC  \u00B7  \u015Eof\u00F6r \u0130mza: ____________________"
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
      pdfMapOff: "\uD83D\uDDFA\uFE0F Map: OFF", fleetMapBtn: "\uD83D\uDDFA\uFE0F All Vans Map", fleetMapTitle: "\uD83D\uDDFA\uFE0F Berlin Fleet Overview Map", mapZoomBtn: "\uD83D\uDD0D Tour Zoom", mapBigBtn: "\u26F6 Enlarge", backAllVans: "\u2190 Back to all vans", sendDrvBtn: "Send to Driver", sendAllDrvBtn: "Send All to Drivers", mapFullBtn: "\uD83D\uDDFA\uFE0F Berlin + Luckenwalde", pdfCoverOn: "\uD83D\uDCCB Cover Sheet: ON", pdfCoverOff: "\uD83D\uDCCB Cover Sheet: OFF", searchPh: "\uD83D\uDD0D Search customer, street, district or ZIP...", filtAll: "All", filtOpen: "Open", filtDone: "Done", slotLate: "Late", slotOk: "On time", cashLine: "Cash: ________ \u20AC  \u00B7  Card: ________ \u20AC  \u00B7  Driver Signature: ____________________"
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
    "149": { n: "Luckenwalde", lat: 52.0886, lon: 13.1645 }, "157": { n: "K\u00F6nigs Wusterh.", lat: 52.2990, lon: 13.6280 }, "158": { n: "Blankenfelde / Zossen", lat: 52.3100, lon: 13.4200 }, "163": { n: "Bernau", lat: 52.6800, lon: 13.5870 }, "165": { n: "Hohen Neuendorf", lat: 52.6730, lon: 13.2800 }, "167": { n: "Hennigsdorf", lat: 52.6380, lon: 13.2040 }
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
    [/hohen\s*neuendorf/i, "Hohen Neuendorf", 52.6730, 13.2800], [/hennigsdorf/i, "Hennigsdorf", 52.6380, 13.2040], [/bernau/i, "Bernau", 52.6800, 13.5870], [/kleinmachnow/i, "Kleinmachnow", 52.4030, 13.2200], [/stahnsdorf/i, "Stahnsdorf", 52.3880, 13.2160], [/gro\u00DFbeeren|grossbeeren/i, "Gro\u00DFbeeren", 52.3540, 13.3060], [/ludwigsfelde/i, "Ludwigsfelde", 52.3020, 13.2600], [/trebbin/i, "Trebbin", 52.2150, 13.2130], [/zossen/i, "Zossen", 52.2160, 13.4480], [/blankenfelde|mahlow/i, "Blankenfelde-Mahlow", 52.3330, 13.4090], [/sch\u00F6nefeld|schoenefeld/i, "Sch\u00F6nefeld", 52.3880, 13.5240], [/k\u00F6nigs\s*wusterhausen|kw\b/i, "K\u00F6nigs Wusterh.", 52.2990, 13.6280], [/potsdam/i, "Potsdam", 52.3906, 13.0645], [/teltow/i, "Teltow", 52.4010, 13.2640]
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

  function checkSlotConflict(etaStr, slotStr){
    if (!etaStr || !slotStr) return { state: "none" };
    var m = String(slotStr).match(/(\d{1,2}:\d{2})\s*[\u2013\-]\s*(\d{1,2}:\d{2})/);
    if (!m) return { state: "none" };
    var arr = parseTimeMin(etaStr), sMin = parseTimeMin(m[1]), eMin = parseTimeMin(m[2]);
    if (arr > eMin) return { state: "late", diff: arr - eMin };
    if (arr < sMin - 15) return { state: "early", diff: sMin - arr };
    return { state: "ok", diff: 0 };
  }

  /* ================= 4) ATLAS-KARTE BERLIN (12 BEZIRKE) + UMLAND + LUCKENWALDE ================= */
  var BERLIN_DIST_POLYS = [
    { n: "Spandau", fill: "#a8d4e6", lbl: [52.536, 13.178], pts: [
      [52.600,13.155],[52.596,13.226],[52.556,13.235],[52.536,13.272],[52.518,13.242],
      [52.478,13.210],[52.444,13.172],[52.438,13.128],[52.476,13.136],[52.508,13.138],
      [52.522,13.112],[52.548,13.126],[52.576,13.138]
    ]},
    { n: "Reinickendorf", fill: "#eadcc4", lbl: [52.596, 13.306], pts: [
      [52.596,13.226],[52.634,13.228],[52.638,13.272],[52.662,13.278],[52.660,13.306],
      [52.628,13.310],[52.626,13.368],[52.594,13.380],[52.568,13.368],[52.560,13.346],
      [52.554,13.312],[52.536,13.272],[52.556,13.235]
    ]},
    { n: "Pankow", fill: "#b4dfd3", lbl: [52.598, 13.440], pts: [
      [52.626,13.368],[52.646,13.395],[52.640,13.448],[52.675,13.492],[52.658,13.526],
      [52.624,13.516],[52.592,13.498],[52.562,13.488],[52.536,13.458],[52.526,13.424],
      [52.532,13.400],[52.558,13.388],[52.568,13.368],[52.594,13.380]
    ]},
    { n: "Mitte", fill: "#e6f3fa", lbl: [52.532, 13.374], pts: [
      [52.560,13.346],[52.568,13.368],[52.558,13.388],[52.532,13.400],[52.526,13.424],
      [52.507,13.422],[52.505,13.380],[52.506,13.340],[52.518,13.326],[52.536,13.318],[52.554,13.312]
    ]},
    { n: "Charlottenburg-\nWilmersdorf", fill: "#dfa8cf", lbl: [52.498, 13.280], pts: [
      [52.554,13.312],[52.536,13.318],[52.518,13.326],[52.506,13.340],[52.492,13.342],
      [52.478,13.332],[52.468,13.312],[52.465,13.262],[52.472,13.208],[52.518,13.242],[52.536,13.272]
    ]},
    { n: "Friedrichshain-\nKreuzberg", fill: "#f8df89", lbl: [52.506, 13.434], pts: [
      [52.526,13.424],[52.536,13.458],[52.518,13.478],[52.502,13.476],[52.492,13.450],
      [52.487,13.418],[52.485,13.376],[52.505,13.380],[52.507,13.422]
    ]},
    { n: "Lichtenberg", fill: "#d7ebf5", lbl: [52.534, 13.504], pts: [
      [52.592,13.498],[52.590,13.538],[52.576,13.562],[52.554,13.532],[52.524,13.524],
      [52.484,13.544],[52.476,13.516],[52.486,13.490],[52.502,13.476],[52.518,13.478],
      [52.536,13.458],[52.562,13.488]
    ]},
    { n: "Marzahn-\nHellersdorf", fill: "#f5cfd4", lbl: [52.524, 13.592], pts: [
      [52.576,13.562],[52.566,13.590],[52.548,13.600],[52.546,13.646],[52.522,13.642],
      [52.486,13.620],[52.484,13.544],[52.524,13.524],[52.554,13.532]
    ]},
    { n: "Steglitz-\nZehlendorf", fill: "#b8dda9", lbl: [52.435, 13.266], pts: [
      [52.472,13.208],[52.465,13.262],[52.468,13.312],[52.466,13.344],[52.432,13.356],
      [52.404,13.344],[52.398,13.285],[52.416,13.246],[52.405,13.176],[52.396,13.122],
      [52.426,13.092],[52.444,13.172]
    ]},
    { n: "Tempelhof-\nSch\u00F6neberg", fill: "#f7ecdb", lbl: [52.446, 13.382], pts: [
      [52.506,13.340],[52.505,13.380],[52.485,13.376],[52.478,13.408],[52.442,13.412],
      [52.412,13.418],[52.382,13.416],[52.380,13.384],[52.404,13.368],[52.404,13.344],
      [52.432,13.356],[52.466,13.344],[52.478,13.332],[52.492,13.342]
    ]},
    { n: "Neuk\u00F6lln", fill: "#c5cde8", lbl: [52.448, 13.448], pts: [
      [52.487,13.418],[52.492,13.450],[52.470,13.470],[52.452,13.465],[52.426,13.516],
      [52.402,13.516],[52.402,13.468],[52.412,13.418],[52.442,13.412],[52.478,13.408],[52.485,13.376]
    ]},
    { n: "Treptow-\nK\u00F6penick", fill: "#d3e3a3", lbl: [52.436, 13.592], pts: [
      [52.492,13.450],[52.502,13.476],[52.486,13.490],[52.476,13.516],[52.484,13.544],
      [52.486,13.620],[52.466,13.688],[52.448,13.758],[52.418,13.710],[52.382,13.688],
      [52.340,13.648],[52.368,13.625],[52.396,13.555],[52.402,13.516],[52.426,13.516],
      [52.452,13.465],[52.470,13.470]
    ]}
  ];

  /* Praezise Berliner Aussenkontur fuer den klaren schwarzen Atlas-Rand */
  var BERLIN_OUTER_BORDER = [
    [52.600,13.155],[52.596,13.226],[52.634,13.228],[52.638,13.272],[52.662,13.278],
    [52.660,13.306],[52.628,13.310],[52.626,13.368],[52.646,13.395],[52.640,13.448],
    [52.675,13.492],[52.658,13.526],[52.624,13.516],[52.592,13.498],[52.590,13.538],
    [52.576,13.562],[52.566,13.590],[52.548,13.600],[52.546,13.646],[52.522,13.642],
    [52.486,13.620],[52.466,13.688],[52.448,13.758],[52.418,13.710],[52.382,13.688],
    [52.340,13.648],[52.368,13.625],[52.396,13.555],[52.402,13.516],[52.402,13.468],
    [52.412,13.418],[52.382,13.416],[52.380,13.384],[52.404,13.368],[52.404,13.344],
    [52.398,13.285],[52.416,13.246],[52.405,13.176],[52.396,13.122],[52.426,13.092],
    [52.444,13.172],[52.438,13.128],[52.476,13.136],[52.508,13.138],[52.522,13.112],
    [52.548,13.126],[52.576,13.138]
  ];

  /* Dezente Ortsteile (sichtbar im Tour-Zoom, exakt wie in der Atlas-Vorlage) */
  var BERLIN_ORTSTEILE = [
    { n: "Frohnau", lat: 52.642, lon: 13.290 }, { n: "Tegel", lat: 52.586, lon: 13.282 },
    { n: "Wedding", lat: 52.551, lon: 13.356 }, { n: "Moabit", lat: 52.528, lon: 13.342 },
    { n: "Prenzl. Berg", lat: 52.540, lon: 13.428 }, { n: "Wei\u00DFensee", lat: 52.556, lon: 13.460 },
    { n: "Westend", lat: 52.515, lon: 13.268 }, { n: "Grunewald", lat: 52.482, lon: 13.246 },
    { n: "Sch\u00F6neberg", lat: 52.484, lon: 13.355 }, { n: "Tempelhof", lat: 52.464, lon: 13.386 },
    { n: "Mariendorf", lat: 52.436, lon: 13.388 }, { n: "Lichtenrade", lat: 52.392, lon: 13.400 },
    { n: "Dahlem", lat: 52.456, lon: 13.285 }, { n: "Steglitz", lat: 52.454, lon: 13.326 },
    { n: "Lichterfelde", lat: 52.426, lon: 13.322 }, { n: "Wannsee", lat: 52.420, lon: 13.148 },
    { n: "Britz", lat: 52.446, lon: 13.442 }, { n: "Rudow", lat: 52.416, lon: 13.492 },
    { n: "Adlershof", lat: 52.434, lon: 13.542 }, { n: "K\u00F6penick", lat: 52.444, lon: 13.588 },
    { n: "Karlshorst", lat: 52.484, lon: 13.524 }, { n: "Biesdorf", lat: 52.508, lon: 13.556 }
  ];

  /* Umland-Orte rund um Berlin & Korridor bis Luckenwalde (Nord bis Sued!) */
  var UMLAND_TOWNS = [
    { n: "Hohen Neuendorf", lat: 52.673, lon: 13.280, imp: 1 },
    { n: "Hennigsdorf",     lat: 52.638, lon: 13.204, imp: 0 },
    { n: "Bernau",          lat: 52.680, lon: 13.587, imp: 0 },
    { n: "Falkensee",       lat: 52.562, lon: 13.090, imp: 0 },
    { n: "Potsdam",         lat: 52.391, lon: 13.064, imp: 1 },
    { n: "Kleinmachnow",    lat: 52.403, lon: 13.220, imp: 0 },
    { n: "Teltow",          lat: 52.401, lon: 13.264, imp: 1 },
    { n: "Gro\u00DFbeeren", lat: 52.354, lon: 13.306, imp: 0 },
    { n: "Blankenfelde",    lat: 52.333, lon: 13.409, imp: 1 },
    { n: "Sch\u00F6nefeld / BER", lat: 52.382, lon: 13.524, imp: 1 },
    { n: "Ludwigsfelde",    lat: 52.302, lon: 13.260, imp: 1 },
    { n: "K\u00F6nigs Wusterh.", lat: 52.299, lon: 13.628, imp: 0 },
    { n: "Rangsdorf",       lat: 52.294, lon: 13.430, imp: 0 },
    { n: "Trebbin",         lat: 52.215, lon: 13.213, imp: 1 },
    { n: "Zossen",          lat: 52.216, lon: 13.448, imp: 1 },
    { n: "Luckenwalde",     lat: 52.089, lon: 13.165, imp: 2, home: true }
  ];

  var BERLIN_LAKES = [
    [[52.445,13.168],[52.442,13.184],[52.422,13.182],[52.424,13.162]],
    [[52.592,13.252],[52.590,13.274],[52.570,13.268],[52.574,13.246]],
    [[52.448,13.618],[52.446,13.666],[52.426,13.662],[52.430,13.614]]
  ];
  var BERLIN_WATERS = [
    { w: 2.8, pts: [[52.432,13.645],[52.446,13.575],[52.468,13.515],[52.496,13.465],[52.512,13.425],[52.522,13.385],[52.523,13.330],[52.536,13.215]] },
    { w: 3.4, pts: [[52.660,13.220],[52.615,13.225],[52.572,13.220],[52.536,13.215],[52.490,13.195],[52.440,13.165],[52.390,13.070]] },
    { w: 1.6, pts: [[52.408,13.170],[52.418,13.285],[52.445,13.395],[52.458,13.465],[52.442,13.525]] }
  ];

  /* Vollstaendiges Strassen- & Autobahn-Netz: Hohen Neuendorf -> Berlin -> A10/B101/B96 -> Luckenwalde! */
  var ROAD_NODES = {
    hohen_neuen:  { lat: 52.673, lon: 13.280, lbl: "Hohen Neuendorf" },
    hennigsdorf:  { lat: 52.638, lon: 13.204, lbl: "A111 Hennigsd." },
    bernau:       { lat: 52.680, lon: 13.587, lbl: "A11 Bernau" },
    spandau:      { lat: 52.536, lon: 13.200, lbl: "Spandau" },
    kladow:       { lat: 52.456, lon: 13.152, lbl: "Kladow" },
    tegel:        { lat: 52.582, lon: 13.290, lbl: "A111 Tegel" },
    reinick:      { lat: 52.576, lon: 13.345, lbl: "B96 Reinickend." },
    pankow:       { lat: 52.570, lon: 13.408, lbl: "Pankow" },
    pankow_n:     { lat: 52.616, lon: 13.442, lbl: "A114 Pankow" },
    wedding:      { lat: 52.548, lon: 13.364, lbl: "M\u00FCllerstr." },
    gesundbr:     { lat: 52.549, lon: 13.389, lbl: "Gesundbrunnen" },
    prenzl:       { lat: 52.541, lon: 13.414, lbl: "Sch\u00F6nhauser" },
    weissensee:   { lat: 52.548, lon: 13.465, lbl: "B2 Wei\u00DFensee" },
    hohenschoen:  { lat: 52.556, lon: 13.505, lbl: "Hohensch\u00F6nh." },
    moabit:       { lat: 52.526, lon: 13.344, lbl: "Turmstr." },
    charl_n:      { lat: 52.528, lon: 13.295, lbl: "A100 Nord" },
    westend:      { lat: 52.515, lon: 13.268, lbl: "Westend" },
    funkturm:     { lat: 52.502, lon: 13.278, lbl: "AD Funkturm" },
    kudamm:       { lat: 52.505, lon: 13.314, lbl: "Kantstr." },
    zoo:          { lat: 52.507, lon: 13.332, lbl: "Zoo" },
    stern:        { lat: 52.514, lon: 13.350, lbl: "Gr. Stern" },
    mitte:        { lat: 52.520, lon: 13.388, lbl: "Friedrichstr." },
    alex:         { lat: 52.522, lon: 13.413, lbl: "Alexanderpl." },
    frankfurter:  { lat: 52.515, lon: 13.454, lbl: "Frankfurter Tor" },
    lichtenberg:  { lat: 52.513, lon: 13.498, lbl: "Lichtenberg" },
    marzahn:      { lat: 52.538, lon: 13.556, lbl: "Marzahn" },
    hellersdorf:  { lat: 52.522, lon: 13.606, lbl: "Hellersdorf" },
    fehrbelliner: { lat: 52.490, lon: 13.314, lbl: "Fehrbelliner Pl." },
    wilmersdorf:  { lat: 52.482, lon: 13.326, lbl: "Bundesallee" },
    schoeneberg:  { lat: 52.485, lon: 13.355, lbl: "Hauptstr." },
    potsdamer:    { lat: 52.509, lon: 13.376, lbl: "Potsdamer Pl." },
    mehring:      { lat: 52.494, lon: 13.388, lbl: "Mehringdamm" },
    kotti:        { lat: 52.499, lon: 13.418, lbl: "Kottb. Tor" },
    ostkreuz:     { lat: 52.503, lon: 13.469, lbl: "Ostkreuz" },
    innsbrucker:  { lat: 52.478, lon: 13.344, lbl: "A100 Innsbr. Pl." },
    suedkreuz:    { lat: 52.474, lon: 13.366, lbl: "A100 S\u00FCdkreuz" },
    tempelhof:    { lat: 52.464, lon: 13.386, lbl: "Tempelhof B96" },
    hermann:      { lat: 52.487, lon: 13.425, lbl: "Hermannpl." },
    sonnenallee:  { lat: 52.476, lon: 13.455, lbl: "Sonnenallee" },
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
    /* Sued-Umland & Korridor nach Luckenwalde */
    potsdam:      { lat: 52.391, lon: 13.064, lbl: "Potsdam" },
    kleinmachnow: { lat: 52.398, lon: 13.210, lbl: "A115 Kleinm." },
    teltow:       { lat: 52.401, lon: 13.264, lbl: "Teltow" },
    grossbeeren:  { lat: 52.354, lon: 13.306, lbl: "B101 Gro\u00DFbeeren" },
    blankenfelde: { lat: 52.333, lon: 13.409, lbl: "B96 Blankenf." },
    ber_kreuz:    { lat: 52.368, lon: 13.532, lbl: "A113 BER" },
    nuthetal:     { lat: 52.318, lon: 13.152, lbl: "AD Nuthetal A10" },
    ludwigsfelde: { lat: 52.302, lon: 13.260, lbl: "A10/B101 Ludwigsf." },
    rangsdorf:    { lat: 52.294, lon: 13.430, lbl: "A10 Rangsdorf" },
    schoenef_kr:  { lat: 52.318, lon: 13.570, lbl: "AK Sch\u00F6nefeld" },
    kw:           { lat: 52.299, lon: 13.628, lbl: "K\u00F6nigs Wusterh." },
    thyrow:       { lat: 52.248, lon: 13.242, lbl: "B101 Thyrow" },
    trebbin:      { lat: 52.215, lon: 13.213, lbl: "B101 Trebbin" },
    zossen:       { lat: 52.216, lon: 13.448, lbl: "B96 Zossen" },
    luckenwalde:  { lat: 52.089, lon: 13.165, lbl: "Luckenwalde" }
  };

  var ROAD_EDGES = [
    ["hohen_neuen","tegel","B96","fed"], ["hohen_neuen","hennigsdorf","A10 Nord","hwy"], ["hohen_neuen","reinick","B96","fed"],
    ["hennigsdorf","tegel","A111","hwy"], ["hennigsdorf","spandau","L172","main"], ["bernau","pankow_n","A11/A114","hwy"],
    ["spandau","kladow","Potsdamer Chaussee","main"], ["spandau","westend","Heerstr./B5","fed"], ["spandau","charl_n","Nonnendammallee","main"], ["spandau","tegel","A111","hwy"],
    ["westend","funkturm","Heerstr./B5","fed"], ["westend","charl_n","Kaiserdamm","main"],
    ["tegel","charl_n","A111","hwy"], ["tegel","reinick","B96","fed"],
    ["reinick","wedding","M\u00FCllerstr.","main"], ["reinick","pankow","B96a","fed"],
    ["pankow_n","pankow","A114","hwy"], ["pankow","gesundbr","Wollankstr.","main"], ["pankow","prenzl","Sch\u00F6nhauser Allee","main"], ["pankow","weissensee","Berliner Allee","fed"],
    ["wedding","gesundbr","Badstr.","main"], ["wedding","moabit","M\u00FCllerstr.","main"], ["wedding","mitte","Chausseestr.","main"],
    ["gesundbr","prenzl","Bornholmer Str.","main"], ["gesundbr","mitte","Brunnenstr.","main"],
    ["prenzl","alex","Sch\u00F6nhauser Allee","main"], ["prenzl","weissensee","Greifswalder Str.","fed"],
    ["weissensee","hohenschoen","B2","fed"], ["weissensee","lichtenberg","Landsberger Allee","main"], ["hohenschoen","marzahn","Landsberger Allee","main"],
    ["charl_n","funkturm","A100","hwy"], ["charl_n","moabit","Beusselstr.","main"], ["charl_n","kudamm","Otto-Suhr-Allee","main"],
    ["funkturm","kudamm","Kantstr.","main"], ["funkturm","fehrbelliner","A100","hwy"], ["funkturm","avus_s","A115","hwy"], ["funkturm","dahlem","Clayallee","main"],
    ["kudamm","zoo","Kantstr.","main"], ["kudamm","fehrbelliner","Brandenburgische Str.","main"],
    ["zoo","moabit","Alt-Moabit","main"], ["zoo","stern","Str. des 17. Juni","fed"], ["zoo","schoeneberg","Tauentzienstr.","main"],
    ["moabit","stern","Turmstr.","main"], ["moabit","mitte","Invalidenstr.","main"],
    ["stern","mitte","Unter den Linden","fed"], ["stern","potsdamer","Tiergarten","main"],
    ["mitte","alex","Karl-Liebknecht-Str.","fed"], ["mitte","potsdamer","Friedrichstr.","main"],
    ["potsdamer","schoeneberg","Potsdamer Str.","fed"], ["potsdamer","mehring","Stresemannstr.","main"],
    ["alex","frankfurter","Frankfurter Allee","fed"], ["alex","kotti","Heinrich-Heine-Str.","main"],
    ["frankfurter","ostkreuz","Warschauer Str.","main"], ["frankfurter","lichtenberg","B1/B5","fed"], ["frankfurter","kotti","Skalitzer Str.","main"],
    ["lichtenberg","marzahn","B1/B5","fed"], ["lichtenberg","hellersdorf","B1/B5","fed"], ["lichtenberg","ostkreuz","M\u00F6llendorffstr.","main"],
    ["marzahn","hellersdorf","M\u00E4rkische Allee","main"], ["hellersdorf","koepenick","Mahlsdorfer Str.","main"],
    ["ostkreuz","treptow","Stralauer Allee","main"], ["ostkreuz","kotti","Oberbaumbr\u00FCcke","main"],
    ["fehrbelliner","wilmersdorf","A100","hwy"], ["fehrbelliner","dahlem","Hohenzollerndamm","main"],
    ["wilmersdorf","innsbrucker","A100","hwy"], ["wilmersdorf","steglitz","Bundesallee","main"],
    ["schoeneberg","innsbrucker","Hauptstr.","fed"], ["schoeneberg","mehring","Yorckstr.","main"],
    ["innsbrucker","steglitz","Schlo\u00DFstr.","fed"], ["innsbrucker","suedkreuz","A100","hwy"],
    ["suedkreuz","tempelhof","A100","hwy"], ["suedkreuz","lichterfelde","B101","fed"],
    ["mehring","tempelhof","B96 Tempelhofer Damm","fed"], ["mehring","kotti","Oranienstr.","main"], ["mehring","hermann","Urbanstr.","main"],
    ["kotti","hermann","Kottbusser Damm","main"], ["hermann","neukoelln","Karl-Marx-Str.","main"], ["hermann","sonnenallee","Sonnenallee","main"], ["hermann","tempelhof","Columbiadamm","main"],
    ["tempelhof","neukoelln","A100","hwy"], ["tempelhof","mariendorf","B96","fed"],
    ["neukoelln","sonnenallee","A100","hwy"], ["neukoelln","britz","Karl-Marx-Str.","main"], ["sonnenallee","treptow","A100","hwy"],
    ["treptow","baumschulen","K\u00F6penicker Landstr.","main"], ["baumschulen","britz","Sp\u00E4thstr.","main"],
    ["baumschulen","adlershof","K\u00F6penicker Landstr.","main"], ["adlershof","koepenick","Adlergestell","fed"],
    ["adlershof","rudow","A113","hwy"], ["adlershof","ber_kreuz","A113","hwy"],
    ["britz","mariendorf","Mariendorfer Damm","main"], ["britz","rudow","Britzer Damm","main"], ["rudow","ber_kreuz","A113","hwy"],
    ["dahlem","zehlendorf","Clayallee","main"], ["dahlem","steglitz","Unter den Eichen","fed"],
    ["steglitz","zehlendorf","B1","fed"], ["steglitz","lichterfelde","Albrechtstr.","main"],
    ["zehlendorf","avus_s","Potsdamer Chaussee","fed"], ["zehlendorf","teltow","L76","main"],
    /* Sued-Umland, Berliner Ring A10 & direkte B101-Strecke nach Luckenwalde! */
    ["avus_s","kleinmachnow","A115","hwy"], ["kleinmachnow","potsdam","B1","fed"], ["kleinmachnow","teltow","L40","main"], ["kleinmachnow","nuthetal","A115","hwy"],
    ["potsdam","nuthetal","A115","hwy"], ["teltow","grossbeeren","L76","main"], ["lichterfelde","grossbeeren","B101","fed"],
    ["lichterfelde","mariendorf","Lankwitz","main"], ["mariendorf","blankenfelde","B96","fed"],
    ["grossbeeren","ludwigsfelde","B101","fed"], ["grossbeeren","blankenfelde","L40","main"],
    ["blankenfelde","rangsdorf","B96","fed"], ["ber_kreuz","schoenef_kr","A113","hwy"], ["schoenef_kr","kw","A10","hwy"],
    ["nuthetal","ludwigsfelde","A10","hwy"], ["ludwigsfelde","rangsdorf","A10","hwy"], ["rangsdorf","schoenef_kr","A10","hwy"],
    ["ludwigsfelde","thyrow","B101","fed"], ["thyrow","trebbin","B101","fed"], ["trebbin","luckenwalde","B101","fed"],
    ["rangsdorf","zossen","B96","fed"], ["zossen","trebbin","B246","fed"], ["zossen","luckenwalde","B246/L73","main"]
  ];

  var ROAD_ADJ = null;
  function getRoadAdj(){
    if (ROAD_ADJ) return ROAD_ADJ;
    ROAD_ADJ = {};
    Object.keys(ROAD_NODES).forEach(function(id){ ROAD_ADJ[id] = []; });
    ROAD_EDGES.forEach(function(e){
      var a = ROAD_NODES[e[0]], b = ROAD_NODES[e[1]];
      if (!a || !b) return;
      var wt = e[3] === "hwy" ? 0.80 : (e[3] === "fed" ? 0.90 : 1.0);
      var cost = distKm([a.lat, a.lon], [b.lat, b.lon]) * wt;
      ROAD_ADJ[e[0]].push({ to: e[1], cost: cost, road: e[2], kind: e[3] });
      ROAD_ADJ[e[1]].push({ to: e[0], cost: cost, road: e[2], kind: e[3] });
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
    if (direct < 1.25) return { coords: [[fromLat, fromLon], [fromLat, toLon], [toLat, toLon]], junctions: [], roads: [] };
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
        var nb = nbrs[i]; if (vis[nb.to]) continue;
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

  /* Einheitlich getoente Brandenburg-/Anfahrts-Zonen rund um Berlin bis Luckenwalde (ruhige Umland-Farbe!) */
  var UMLAND_REGIONS = [
    /* Nord-Umland: Hohen Neuendorf, Hennigsdorf, Bernau */
    { fill: "#ebe7dc", pts: [[52.735,12.960],[52.735,13.840],[52.575,13.840],[52.575,13.495],[52.625,13.300],[52.595,12.960]] },
    /* West-Umland: Falkensee, Potsdam, Kleinmachnow, Teltow */
    { fill: "#ede9df", pts: [[52.595,12.920],[52.565,13.160],[52.425,13.215],[52.385,13.295],[52.310,13.225],[52.310,12.920]] },
    /* Sued-Korridor Nord: Grossbeeren, Blankenfelde, Ludwigsfelde, Rangsdorf */
    { fill: "#e8e3d5", pts: [[52.420,13.205],[52.415,13.495],[52.275,13.515],[52.268,13.120],[52.325,13.120]] },
    /* Sued-Ost: Schoenefeld / BER, Koenigs Wusterhausen */
    { fill: "#eae6da", pts: [[52.485,13.480],[52.485,13.860],[52.255,13.860],[52.260,13.480]] },
    /* Sued-Korridor Firma: Trebbin, Zossen & Luckenwalde (Anfahrt zur Firma 37) */
    { fill: "#e5dfd0", pts: [[52.275,12.940],[52.275,13.640],[52.015,13.640],[52.015,12.940]] }
  ];

  var UMLAND_PARKS = [
    /* Nuthe-Nieplitz / Naturpark-Akzent zwischen Trebbin & Luckenwalde */
    [[52.215,13.065],[52.230,13.175],[52.145,13.155],[52.140,13.055]],
    /* Dahme-Heideseen Akzent oestlich Zossen */
    [[52.255,13.505],[52.255,13.610],[52.170,13.595],[52.175,13.495]]
  ];

  /* Atlas-Kartenhintergrund im edlen Vorlagen-Stil (Berlin fett schwarz umrandet + flaechendeckendes Umland bis Luckenwalde!) */
  function renderBerlinBaseLayers(proj, pxPerKm, W, mapH, clipId, isRegionMode){
    function polyStr(arr){ return arr.map(function(p){ var xy = proj(p[0], p[1]); return xy[0] + "," + xy[1]; }).join(" "); }

    var bg = '<g clip-path="url(#' + clipId + ')">' +
      '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (mapH - 2) + '" fill="#ece8dd"/>';

    /* 1) Einheitliche, ruhige Brandenburg- & Anfahrts-Flaechen (Ludwigsfelde, Trebbin, Zossen, Luckenwalde!) */
    UMLAND_REGIONS.forEach(function(ur){
      bg += '<polygon points="' + polyStr(ur.pts) + '" fill="' + ur.fill + '" stroke="#c7c1b0" stroke-width="0.95" stroke-dasharray="4,3" stroke-linejoin="round"/>';
    });
    UMLAND_PARKS.forEach(function(up){
      bg += '<polygon points="' + polyStr(up) + '" fill="#d9ead3" stroke="#b6d7a8" stroke-width="0.7" opacity="0.58"/>';
    });

    if (isRegionMode) {
      var bbPos = proj(52.165, 13.430);
      if (bbPos[0] > 40 && bbPos[0] < W - 40 && bbPos[1] > 30 && bbPos[1] < mapH - 20) {
        bg += '<text x="' + bbPos[0] + '" y="' + bbPos[1] + '" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="800" letter-spacing="0.18em" opacity="0.75">UMLAND \u00B7 BRANDENBURG</text>';
      }
    }

    /* 2) Gewaesser (Havel, Spree, Kanaele) */
    BERLIN_WATERS.forEach(function(wt){
      bg += '<polyline points="' + polyStr(wt.pts) + '" fill="none" stroke="#93c5fd" stroke-width="' + wt.w + '" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>';
    });

    /* 3) Edler Schatten unter Berlin + 12 farblich getrennte Berliner Bezirke */
    var berlinPts = polyStr(BERLIN_OUTER_BORDER);
    bg += '<polygon points="' + berlinPts + '" fill="rgba(15,23,42,0.14)" transform="translate(2.2,2.4)"/>';

    BERLIN_DIST_POLYS.forEach(function(d){
      bg += '<polygon points="' + polyStr(d.pts) + '" fill="' + d.fill + '" stroke="#475569" stroke-width="0.85" stroke-linejoin="round"/>';
    });

    /* 4) Seen + FETTE SCHWARZE BERLINER STADTGRENZE (klar & edel abgehoben!) */
    BERLIN_LAKES.forEach(function(lk){
      bg += '<polygon points="' + polyStr(lk) + '" fill="#93c5fd" stroke="#60a5fa" stroke-width="0.85" opacity="0.88"/>';
    });
    bg += '<polygon points="' + berlinPts + '" fill="none" stroke="#0f172a" stroke-width="2.55" stroke-linejoin="round"/>';

    /* 5) Hauptstrassen-, Bundesstrassen- & Autobahn-Netz (A10, A100, A115, A113, B101, B96!) */
    ROAD_EDGES.forEach(function(e){
      var a = ROAD_NODES[e[0]], b = ROAD_NODES[e[1]]; if (!a || !b) return;
      var p1 = proj(a.lat, a.lon), p2 = proj(b.lat, b.lon);
      if (e[3] === "hwy") {
        bg += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="#ffffff" stroke-width="3.2" opacity="0.82"/>';
        bg += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="#2563eb" stroke-width="1.75" opacity="0.65"/>';
      } else if (e[3] === "fed") {
        bg += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="#d97706" stroke-width="1.55" opacity="0.65"/>';
      } else if (pxPerKm > 12) {
        bg += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="#ffffff" stroke-width="1.05" opacity="0.68"/>';
      }
    });

    /* 6) Ortsteile im Nah-Zoom (dezent grau wie in der Atlas-Vorlage) */
    if (pxPerKm >= 14.5) {
      BERLIN_ORTSTEILE.forEach(function(o){
        var op = proj(o.lat, o.lon);
        if (op[0] < 24 || op[0] > W - 24 || op[1] < 14 || op[1] > mapH - 12) return;
        bg += '<text x="' + op[0] + '" y="' + op[1] + '" text-anchor="middle" fill="#475569" font-size="7.1" font-weight="600" opacity="0.74">' + esc(o.n) + '</text>';
      });
    }

    /* 7) Bezirksnamen mit Kollisionsschutz */
    var distBoxes = [];
    var dFont = pxPerKm >= 14 ? 8.8 : (pxPerKm >= 8 ? 7.6 : 6.6);
    BERLIN_DIST_POLYS.forEach(function(d){
      var lp = proj(d.lbl[0], d.lbl[1]);
      if (lp[0] < 26 || lp[0] > W - 26 || lp[1] < 14 || lp[1] > mapH - 12) return;
      var lines = d.n.split("\n");
      var maxLen = lines.reduce(function(m, s){ return Math.max(m, s.length); }, 0);
      var bw = maxLen * (dFont * 0.56), bh = lines.length * (dFont + 1.5);
      var bx = lp[0] - bw / 2, by = lp[1] - dFont;
      var hit = distBoxes.some(function(o){ return bx < o.x + o.w + 2 && bx + bw + 2 > o.x && by < o.y + o.h + 1 && by + bh + 1 > o.y; });
      if (hit && pxPerKm < 10) return;
      distBoxes.push({ x: bx, y: by, w: bw, h: bh });
      lines.forEach(function(ln, li){
        bg += '<text x="' + lp[0] + '" y="' + (lp[1] + li * (dFont + 1.3)) + '" text-anchor="middle" fill="#0f172a" stroke="rgba(255,255,255,0.86)" stroke-width="2.3" paint-order="stroke" font-size="' + dFont + '" font-weight="800">' + esc(ln) + '</text>';
      });
    });

    /* 8) Umland-Orte & Firma Luckenwalde klar hervorgehoben */
    UMLAND_TOWNS.forEach(function(tw){
      if (!isRegionMode && tw.imp < 1 && pxPerKm < 11) return;
      var tp = proj(tw.lat, tw.lon);
      if (tp[0] < 22 || tp[0] > W - 22 || tp[1] < 14 || tp[1] > mapH - 12) return;
      if (tw.home) {
        bg += '<circle cx="' + tp[0] + '" cy="' + tp[1] + '" r="6.2" fill="#0f172a" stroke="#ffffff" stroke-width="2"/>';
        bg += '<text x="' + tp[0] + '" y="' + (tp[1] + 2.6) + '" text-anchor="middle" fill="#ffffff" font-size="7.4" font-weight="900">\u2691</text>';
        bg += '<text x="' + (tp[0] + 10) + '" y="' + (tp[1] + 3.2) + '" fill="#0f172a" stroke="rgba(255,255,255,0.94)" stroke-width="2.6" paint-order="stroke" font-size="9.2" font-weight="900">Luckenwalde (Firma 37)</text>';
      } else {
        bg += '<circle cx="' + tp[0] + '" cy="' + tp[1] + '" r="' + (tw.imp ? 2.8 : 2.0) + '" fill="#334155" stroke="#ffffff" stroke-width="1.1"/>';
        bg += '<text x="' + (tp[0] + 6) + '" y="' + (tp[1] + 2.8) + '" fill="#1e293b" stroke="rgba(255,255,255,0.90)" stroke-width="2.2" paint-order="stroke" font-size="' + (tw.imp ? 8.1 : 7.0) + '" font-weight="' + (tw.imp ? 800 : 700) + '">' + esc(tw.n) + '</text>';
      }
    });

    return bg;
  }

  function makeMapProjection(focusPts, W, mapH, mode){
    /* mode: "region" = Komplett Hohen Neuendorf + Berlin + Luckenwalde | "berlin_only" = Ganz Berlin | "zoom" = Tour-Zoom */
    var pts;
    if (mode === "region") {
      pts = [[52.685, 13.040], [52.072, 13.760]];
    } else if (mode === "berlin_only") {
      pts = [[52.676, 13.095], [52.340, 13.758]];
    } else {
      pts = focusPts.length ? focusPts : [[52.508, 13.388]];
    }

    var cLat = pts.reduce(function(a, p){ return a + p[0]; }, 0) / pts.length;
    var cLon = pts.reduce(function(a, p){ return a + p[1]; }, 0) / pts.length;
    function toKm(lat, lon){ return [(lon - cLon) * 67.6, (cLat - lat) * 111.0]; }

    var minX = 999, maxX = -999, minY = 999, maxY = -999;
    pts.forEach(function(p){
      var km = toKm(p[0], p[1]);
      if (km[0] < minX) minX = km[0]; if (km[0] > maxX) maxX = km[0];
      if (km[1] < minY) minY = km[1]; if (km[1] > maxY) maxY = km[1];
    });
    var spanX = (mode === "zoom") ? Math.max(13.8, (maxX - minX) + 6.6) : ((maxX - minX) + 3.2);
    var spanY = (mode === "zoom") ? Math.max(7.8,  (maxY - minY) + 4.4) : ((maxY - minY) + 2.6);
    var midX = (minX + maxX) / 2, midY = (minY + maxY) / 2;

    var padL = 18, padR = 18, padT = 16, padB = 22;
    var availW = W - padL - padR, availH = mapH - padT - padB;
    var pxPerKm = Math.min(availW / spanX, availH / spanY);
    var originX = padL + availW / 2 - midX * pxPerKm;
    var originY = padT + availH / 2 - midY * pxPerKm;

    return {
      pxPerKm: pxPerKm,
      proj: function(lat, lon){
        var km = toKm(lat, lon);
        return [Math.round((originX + km[0] * pxPerKm) * 10) / 10, Math.round((originY + km[1] * pxPerKm) * 10) / 10];
      }
    };
  }

  /* Klassische Atlas-Windrose (links oben) + schwarz-weisser km-Massstabsbalken (unten) wie in der Vorlage! */
  function renderMapHud(W, mapH, pxPerKm){
    var totalKm = pxPerKm > 26 ? 5 : (pxPerKm > 11 ? 15 : 30);
    var segPx = Math.max(36, Math.min(140, Math.round(totalKm * pxPerKm)));
    var q = segPx / 4;
    var sx = Math.round((W - segPx - 20) / 2), sy = mapH - 18;

    return '<g transform="translate(26,26)">' +
        '<circle cx="0" cy="0" r="15" fill="rgba(255,255,255,0.92)" stroke="#cbd5e1" stroke-width="0.9"/>' +
        '<polygon points="0,-13 2.6,-2.6 0,0 -2.6,-2.6" fill="#0f172a"/>' +
        '<polygon points="0,13 2.6,2.6 0,0 -2.6,2.6" fill="#94a3b8"/>' +
        '<polygon points="13,0 2.6,2.6 0,0 2.6,-2.6" fill="#64748b"/>' +
        '<polygon points="-13,0 -2.6,2.6 0,0 -2.6,-2.6" fill="#64748b"/>' +
        '<text x="0" y="-14.5" text-anchor="middle" fill="#0f172a" font-size="6.8" font-weight="900">N</text>' +
      '</g>' +
      '<g transform="translate(' + sx + ',' + sy + ')">' +
        '<rect x="-8" y="-4" width="' + (segPx + 36) + '" height="18" rx="4" fill="rgba(255,255,255,0.92)" stroke="#cbd5e1" stroke-width="0.8"/>' +
        '<rect x="0" y="0" width="' + q.toFixed(1) + '" height="4.5" fill="#0f172a" stroke="#0f172a" stroke-width="0.7"/>' +
        '<rect x="' + q.toFixed(1) + '" y="0" width="' + q.toFixed(1) + '" height="4.5" fill="#ffffff" stroke="#0f172a" stroke-width="0.7"/>' +
        '<rect x="' + (q * 2).toFixed(1) + '" y="0" width="' + (q * 2).toFixed(1) + '" height="4.5" fill="#0f172a" stroke="#0f172a" stroke-width="0.7"/>' +
        '<text x="0" y="12" text-anchor="middle" fill="#0f172a" font-size="6.8" font-weight="800">0</text>' +
        '<text x="' + (q * 2).toFixed(1) + '" y="12" text-anchor="middle" fill="#0f172a" font-size="6.8" font-weight="800">' + (totalKm / 2) + '</text>' +
        '<text x="' + segPx + '" y="12" text-anchor="middle" fill="#0f172a" font-size="6.8" font-weight="800">' + totalKm + ' km</text>' +
      '</g>';
  }

  /* A) EINZEL-TOUR ATLAS-KARTE (Tour-Zoom ODER Komplett Berlin + Luckenwalde · Live & PDF!) */
  function buildRouteSketchBlock(van, idx, state, forPrint, mapView, liveGps){
    var tr = T(), sch = computeVanSchedule(van, state);
    if (!van.stops.length) return "";
    var accent = VAN_COLORS[idx % VAN_COLORS.length];
    var isRegion = (mapView === "berlin");
    var W = forPrint ? 840 : 800;
    var H = isRegion ? (forPrint ? 360 : 415) : (forPrint ? 285 : 300);

    var berlinRef = [52.505, 13.390];
    var startFar = !!(sch.hasCustomStart && sch.startCoord && distKm(sch.startCoord, berlinRef) > 25);
    var endFar   = !!(sch.endCoord && distKm(sch.endCoord, berlinRef) > 25);

    var wayCoords = [];
    if (sch.hasCustomStart && sch.startCoord) {
      wayCoords.push({ kind: "start", lat: sch.startCoord[0], lon: sch.startCoord[1], isFar: startFar, num: "S", street: extractStreetShort(sch.effectiveStart), sub: tr.startTag });
    }
    van.stops.forEach(function(st, i){
      var sc = checkSlotConflict(sch.stopEtas[i].arr, st.slot);
      wayCoords.push({
        kind: "stop", lat: st.lat, lon: st.lon, isFar: false, num: String(i + 1),
        street: extractStreetShort(st.address), sub: (st.district || "") + (st.zip ? (" \u00B7 " + st.zip) : ""),
        eta: sch.stopEtas[i].arr, legKm: sch.stopEtas[i].legKm, legMin: sch.stopEtas[i].legMin,
        done: !!st.done, late: sc.state === "late"
      });
    });
    if (sch.endCoord) {
      wayCoords.push({
        kind: "end", lat: sch.endCoord[0], lon: sch.endCoord[1], isFar: endFar, num: "\u2691",
        street: extractStreetShort(sch.effectiveEnd), sub: tr.endTag + (endFar ? " \u00B7 Luckenwalde" : ""),
        legKm: sch.endLegKm, legMin: sch.endLegMin
      });
    }

    var legPaths = [], drivenRoads = [];
    for (var s = 0; s < wayCoords.length - 1; s++) {
      var w1 = wayCoords[s], w2 = wayCoords[s + 1];
      var isLong = !!(w1.isFar || w2.isFar);
      /* Im normalen Tour-Zoom NUR die Berliner Tour zeichnen (kein Weg nach Luckenwalde!) */
      if (!isRegion && isLong) continue;
      var rp = findRoadPath(w1.lat, w1.lon, w2.lat, w2.lon);
      legPaths.push({ path: rp, from: w1, to: w2, isLong: isLong });
      rp.roads.forEach(function(rn){ if (rn && drivenRoads.indexOf(rn) === -1) drivenRoads.push(rn); });
    }

    var focusPts = [];
    if (!isRegion) {
      wayCoords.forEach(function(w){ if (!w.isFar) focusPts.push([w.lat, w.lon]); });
      legPaths.forEach(function(lp){ lp.path.coords.forEach(function(c){ focusPts.push(c); }); });
    }

    var mapH = H;
    var mp = makeMapProjection(focusPts, W, mapH, isRegion ? "region" : "zoom");
    var proj = mp.proj;

    var uid = idx + "_" + (forPrint ? "p" : "l") + "_" + (isRegion ? "r" : "z");
    var clipId = "cgV493Clip" + uid;
    var mapBg = renderBerlinBaseLayers(proj, mp.pxPerKm, W, mapH, clipId, isRegion);

    var routeSvg = "", juncSvg = "", juncBadges = [];
    legPaths.forEach(function(lp){
      var pts = lp.path.coords.map(function(c){ return proj(c[0], c[1]); });
      var pStr = pts.map(function(p){ return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");

      routeSvg += '<polyline points="' + pStr + '" fill="none" stroke="#ffffff" stroke-width="' + (lp.isLong ? "5.6" : "7.0") + '" stroke-linecap="round" stroke-linejoin="round" opacity="0.94"/>';
      routeSvg += '<polyline points="' + pStr + '" fill="none" stroke="' + (lp.isLong ? "#1e293b" : accent) + '" stroke-width="' + (lp.isLong ? "3.0" : "3.8") + '"' + (lp.isLong ? ' stroke-dasharray="6,4"' : '') + ' stroke-linecap="round" stroke-linejoin="round"/>';

      var bestSeg = -1, bestLen = 0;
      for (var k = 0; k < pts.length - 1; k++) {
        var mx = (pts[k][0] + pts[k + 1][0]) / 2, my = (pts[k][1] + pts[k + 1][1]) / 2;
        if (mx < 16 || mx > W - 16 || my < 16 || my > mapH - 16) continue;
        var sl = Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]);
        if (sl > bestLen) { bestLen = sl; bestSeg = k; }
      }
      if (bestSeg >= 0 && bestLen > 28) {
        var ax = (pts[bestSeg][0] + pts[bestSeg + 1][0]) / 2, ay = (pts[bestSeg][1] + pts[bestSeg + 1][1]) / 2;
        var ang = Math.atan2(pts[bestSeg + 1][1] - pts[bestSeg][1], pts[bestSeg + 1][0] - pts[bestSeg][0]) * 180 / Math.PI;
        routeSvg += '<g transform="translate(' + ax.toFixed(1) + ',' + ay.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')"><path d="M -4.2 -3.3 L 4.8 0 L -4.2 3.3 z" fill="#ffffff" stroke="' + (lp.isLong ? "#1e293b" : accent) + '" stroke-width="1.1"/></g>';
      }

      lp.path.junctions.forEach(function(jid, ji){
        var rn = ROAD_NODES[jid]; if (!rn) return;
        var jp = proj(rn.lat, rn.lon);
        if (jp[0] < 16 || jp[0] > W - 16 || jp[1] < 16 || jp[1] > mapH - 22) return;
        juncSvg += '<circle cx="' + jp[0] + '" cy="' + jp[1] + '" r="3.2" fill="#ffffff" stroke="' + (lp.isLong ? "#1e293b" : accent) + '" stroke-width="1.5"/>';
        var rName = lp.path.roads[ji] || rn.lbl;
        if (rName && juncBadges.length < 7 && !juncBadges.some(function(x){ return x.lbl === rName; })) {
          juncBadges.push({ x: jp[0], y: jp[1], lbl: rName, isHwy: /^A\d/.test(rName), isFed: /^B\d/.test(rName) });
        }
      });
    });

    mapBg += routeSvg + juncSvg + '</g>';

    var visiblePins = [];
    wayCoords.forEach(function(w){
      var p = proj(w.lat, w.lon);
      if (isRegion || !w.isFar) {
        visiblePins.push(Object.assign({}, w, { x: Math.max(20, Math.min(W - 20, p[0])), y: Math.max(18, Math.min(mapH - 24, p[1])) }));
      }
    });

    var placedBoxes = [{ x: 6, y: 6, w: 46, h: 46 }, { x: W / 2 - 92, y: mapH - 26, w: 184, h: 24 }];
    var labelsSvg = "", pinsSvg = "";

    visiblePins.forEach(function(nd, ni){
      var fill = nd.kind === "start" ? "#16a34a" : (nd.kind === "end" ? "#0f172a" : (nd.done ? "#16a34a" : (nd.late ? "#dc2626" : accent)));
      var lblW = Math.min(144, Math.max(82, nd.street.length * 5.2 + 16)), lblH = 23;
      var cands = [
        [nd.x + 16, nd.y - 11], [nd.x - lblW - 16, nd.y - 11],
        [nd.x - lblW / 2, nd.y - lblH - 16], [nd.x - lblW / 2, nd.y + 16],
        [nd.x + 14, nd.y - lblH - 12], [nd.x - lblW - 14, nd.y - lblH - 12],
        [nd.x + 14, nd.y + 12], [nd.x - lblW - 14, nd.y + 12]
      ];
      var best = cands[0], bestPen = 1e9;
      for (var c = 0; c < cands.length; c++) {
        var bx = Math.max(6, Math.min(W - lblW - 6, cands[c][0]));
        var by = Math.max(6, Math.min(mapH - lblH - 26, cands[c][1]));
        var pen = c * 1.5;
        for (var on = 0; on < visiblePins.length; on++) {
          var rad = (on === ni) ? 15 : 14;
          if (visiblePins[on].x > bx - rad && visiblePins[on].x < bx + lblW + rad && visiblePins[on].y > by - rad && visiblePins[on].y < by + lblH + rad) pen += (on === ni ? 500 : 260);
        }
        for (var pb = 0; pb < placedBoxes.length; pb++) {
          var o = placedBoxes[pb];
          if (bx < o.x + o.w + 4 && bx + lblW + 4 > o.x && by < o.y + o.h + 3 && by + lblH + 3 > o.y) pen += 180;
        }
        if (pen < bestPen) { bestPen = pen; best = [bx, by]; }
      }
      placedBoxes.push({ x: best[0], y: best[1], w: lblW, h: lblH });

      var ax = Math.max(best[0], Math.min(best[0] + lblW, nd.x)), ay = Math.max(best[1], Math.min(best[1] + lblH, nd.y));
      labelsSvg += '<line x1="' + nd.x.toFixed(1) + '" y1="' + nd.y.toFixed(1) + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" stroke="' + fill + '" stroke-width="1.1" opacity="0.65"/>';
      var subLine = (nd.eta ? (nd.eta + (nd.sub ? (" \u00B7 " + nd.sub) : "")) : nd.sub);
      if (subLine.length > 26) subLine = subLine.slice(0, 25) + "\u2026";
      labelsSvg +=
        '<g transform="translate(' + best[0].toFixed(1) + ',' + best[1].toFixed(1) + ')">' +
          '<rect x="0" y="0" width="' + lblW.toFixed(0) + '" height="' + lblH + '" rx="5.5" fill="rgba(255,255,255,0.97)" stroke="' + fill + '" stroke-width="1.15"/>' +
          '<text x="5.5" y="10" fill="#0f172a" font-size="8.4" font-weight="800">' + esc(nd.street) + '</text>' +
          '<text x="5.5" y="19" fill="' + (nd.late ? "#b91c1c" : "#475569") + '" font-size="7.3" font-weight="700">' + esc(subLine) + '</text>' +
        '</g>';

      var r = nd.kind === "stop" ? 11.4 : 10.6;
      pinsSvg += '<circle cx="' + nd.x.toFixed(1) + '" cy="' + nd.y.toFixed(1) + '" r="' + (r + 1.6) + '" fill="rgba(15,23,42,0.18)"/>';
      pinsSvg += '<circle cx="' + nd.x.toFixed(1) + '" cy="' + nd.y.toFixed(1) + '" r="' + r + '" fill="' + fill + '" stroke="#ffffff" stroke-width="2.2"/>';
      pinsSvg += '<text x="' + nd.x.toFixed(1) + '" y="' + (nd.y + 3.6).toFixed(1) + '" text-anchor="middle" fill="#ffffff" font-size="9.8" font-weight="900">' + esc(nd.num) + '</text>';
    });

    var roadBadgesSvg = "";
    juncBadges.forEach(function(jb){
      var bw = Math.min(82, Math.max(32, jb.lbl.length * 4.7 + 10)), bh = 13.5;
      var bx = Math.max(6, Math.min(W - bw - 6, jb.x - bw / 2));
      var by = Math.max(6, Math.min(mapH - bh - 26, jb.y - 16));
      var collides = placedBoxes.some(function(o){ return bx < o.x + o.w + 3 && bx + bw + 3 > o.x && by < o.y + o.h + 2 && by + bh + 2 > o.y; });
      if (collides) return;
      placedBoxes.push({ x: bx, y: by, w: bw, h: bh });
      var bgC = jb.isHwy ? "#1d4ed8" : (jb.isFed ? "#facc15" : "#ffffff");
      var txC = jb.isHwy ? "#ffffff" : "#0f172a";
      var stC = jb.isHwy ? "#1e3a8a" : (jb.isFed ? "#ca8a04" : "#94a3b8");
      roadBadgesSvg += '<g transform="translate(' + bx.toFixed(1) + ',' + by.toFixed(1) + ')"><rect x="0" y="0" width="' + bw.toFixed(0) + '" height="' + bh + '" rx="4" fill="' + bgC + '" stroke="' + stC + '" stroke-width="0.95"/><text x="' + (bw / 2).toFixed(1) + '" y="9.6" text-anchor="middle" fill="' + txC + '" font-size="7.3" font-weight="900">' + esc(jb.lbl) + '</text></g>';
    });

    var svgHtml =
      '<svg class="cg-v484-svg' + (isRegion ? ' is-region' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Berlin Routenkarte">' +
        '<defs><clipPath id="' + clipId + '"><rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="8"/></clipPath></defs>' +
        mapBg + roadBadgesSvg + labelsSvg + pinsSvg + (function(){
        if (forPrint) return "";
        var g = liveGps || (window.CG_DRIVER_LIVE && window.CG_DRIVER_LIVE[idx] && window.CG_DRIVER_LIVE[idx].gps) || null;
        if (!g || typeof g.lat !== "number" || typeof g.lon !== "number") return "";
        if (g.ts && (Date.now() - g.ts) > 43200000) return "";
        var gp = proj(g.lat, g.lon);
        if (gp[0] < 10 || gp[0] > W - 10 || gp[1] < 10 || gp[1] > mapH - 10) return "";
        var gLbl = "LIVE " + (g.timeStr || "");
        var gW = Math.max(54, gLbl.length * 4.9 + 12);
        var gBx = Math.max(6, Math.min(W - gW - 6, gp[0] - gW / 2));
        var gBy = Math.max(6, gp[1] - 28);
        return '<g class="cg-v496-gpspin"><circle cx="' + gp[0].toFixed(1) + '" cy="' + gp[1].toFixed(1) + '" r="15" fill="rgba(16,185,129,0.24)" stroke="#10b981" stroke-width="1.3"/><circle cx="' + gp[0].toFixed(1) + '" cy="' + gp[1].toFixed(1) + '" r="8.2" fill="#10b981" stroke="#ffffff" stroke-width="2.2"/><circle cx="' + gp[0].toFixed(1) + '" cy="' + gp[1].toFixed(1) + '" r="2.8" fill="#ffffff"/><g transform="translate(' + gBx.toFixed(1) + ',' + gBy.toFixed(1) + ')"><rect x="0" y="0" width="' + gW.toFixed(0) + '" height="15" rx="7.5" fill="#065f46" stroke="#ffffff" stroke-width="1"/><text x="' + (gW / 2).toFixed(1) + '" y="10.2" text-anchor="middle" fill="#ffffff" font-size="7.4" font-weight="900">' + esc(gLbl) + '</text></g></g>';
      })() + renderMapHud(W, mapH, mp.pxPerKm) +
        '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
      '</svg>';

    var chainParts = [];
    if (sch.hasCustomStart) chainParts.push('<span class="cg-v484-leg is-st"><b>S</b> ' + esc(extractStreet(sch.effectiveStart)) + '</span>');
    van.stops.forEach(function(st, i){
      var eta = sch.stopEtas[i];
      var legMeta = eta.legKm > 0.3 ? (' <small>(+' + fmtKm(eta.legKm) + ' km \u00B7 ' + eta.legMin + 'm)</small>') : '';
      var dLbl = st.district ? (st.district + (st.zip ? (" " + st.zip) : "")) : (st.zip || "");
      chainParts.push('<span class="cg-v484-leg"><b>' + (i + 1) + '</b> ' + esc(extractStreet(st.address)) + (dLbl ? (' <em>' + esc(dLbl) + '</em>') : '') + legMeta + '</span>');
    });
    if (isRegion || !endFar) {
      var endMeta = sch.endLegKm > 0.3 ? (' <small>(+' + fmtKm(sch.endLegKm) + ' km \u00B7 ' + sch.endLegMin + 'm)</small>') : '';
      chainParts.push('<span class="cg-v484-leg is-end"><b>\uD83C\uDFC1</b> ' + esc(extractStreet(sch.effectiveEnd)) + (endFar ? ' <em>Luckenwalde</em>' : '') + endMeta + '</span>');
    }

    var viaLine = drivenRoads.length ? ('<div class="cg-v486-via">\uD83D\uDEE3\uFE0F <b>Strecke \u00FCber:</b> ' + esc(drivenRoads.slice(0, 10).join(" \u2192 ")) + '</div>') : '';

    var viewSwitchHtml = !forPrint
      ? '<button type="button" class="cg-v490-mvbtn" data-act="mapview" data-van="' + idx + '">' + esc(isRegion ? (tr.mapZoomBtn || "\uD83D\uDD0D Tour-Zoom") : (tr.mapFullBtn || "\uD83D\uDDFA\uFE0F Berlin + Luckenwalde")) + '</button>' +
        '<button type="button" class="cg-v490-mvbtn is-big" data-cg-mapbig="1">' + esc(tr.mapBigBtn || "\u26F6 Vergr\u00F6\u00DFern") + '</button>'
      : '';

    return '<div class="cg-v484-sketchbox">' +
      '<div class="cg-v484-skhd"><strong>' + esc(tr.sketchTitle) + '</strong><div class="cg-v490-skhd-r"><span>' + esc(tr.sketchLegend) + '</span>' + viewSwitchHtml + '</div></div>' +
      svgHtml + viaLine +
      '<div class="cg-v484-chain">' + chainParts.join('<i class="cg-v484-arr">\u2192</i>') + '</div>' +
    '</div>';
  }

  /* B) DISPO-FLOTTEN-GESAMTKARTE (ALLE WAGEN FARBIG AUF BERLIN + UMLAND + LUCKENWALDE!) */
  function buildFleetOverviewMapBlock(state, forPrint){
    var tr = T();
    var active = [];
    for (var i = 0; i < state.vans.length; i++) if (state.vans[i].stops.length) active.push({ van: state.vans[i], idx: i, sch: computeVanSchedule(state.vans[i], state) });
    if (!active.length) return "";

    var W = forPrint ? 840 : 820, H = forPrint ? 390 : 410, mapH = H;
    var mp = makeMapProjection([], W, mapH, "region");
    var proj = mp.proj;
    var clipId = "cgV491FleetClip" + (forPrint ? "p" : "l");
    var bg = renderBerlinBaseLayers(proj, mp.pxPerKm, W, mapH, clipId, true);

    var routesSvg = "", pinsSvg = "", legendItems = [];
    var endGeo = geoFromAddress(cleanAddr(state.endAddr) || DEFAULT_END);

    active.forEach(function(entry){
      var v = entry.van, col = VAN_COLORS[entry.idx % VAN_COLORS.length], title = vanDisplayName(v, entry.idx);
      legendItems.push(
        '<span class="cg-v490-fleg"><i style="background:' + col + '"></i><b>' + esc(title) + '</b>' +
        (v.driver ? (' (' + esc(v.driver) + ')') : '') + ' \u00B7 ' + v.stops.length + ' ' + esc(tr.stopsUnit) +
        ' \u00B7 ~' + entry.sch.km + ' km' + (entry.sch.euro ? (' \u00B7 ' + esc(fmtEuro(entry.sch.euro))) : '') + '</span>'
      );

      for (var s = 0; s < v.stops.length - 1; s++) {
        var rp = findRoadPath(v.stops[s].lat, v.stops[s].lon, v.stops[s + 1].lat, v.stops[s + 1].lon);
        var pStr = rp.coords.map(function(c){ var xy = proj(c[0], c[1]); return xy[0] + "," + xy[1]; }).join(" ");
        routesSvg += '<polyline points="' + pStr + '" fill="none" stroke="#ffffff" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>';
        routesSvg += '<polyline points="' + pStr + '" fill="none" stroke="' + col + '" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>';
      }
      /* Anfahrt vom letzten Stopp bis Luckenwalde durchgehend zeichnen! */
      if (v.stops.length) {
        var lastS = v.stops[v.stops.length - 1];
        var rpEnd = findRoadPath(lastS.lat, lastS.lon, endGeo.lat, endGeo.lon);
        var eStr = rpEnd.coords.map(function(c){ var xy = proj(c[0], c[1]); return xy[0] + "," + xy[1]; }).join(" ");
        routesSvg += '<polyline points="' + eStr + '" fill="none" stroke="#ffffff" stroke-width="4.0" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>';
        routesSvg += '<polyline points="' + eStr + '" fill="none" stroke="' + col + '" stroke-width="2.1" stroke-dasharray="5,3" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>';
      }

      v.stops.forEach(function(st, si){
        var p = proj(st.lat, st.lon);
        pinsSvg += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9.4" fill="' + col + '" stroke="#ffffff" stroke-width="1.9"/>';
        pinsSvg += '<text x="' + p[0] + '" y="' + (p[1] + 3.2) + '" text-anchor="middle" fill="#ffffff" font-size="8.6" font-weight="900">' + (si + 1) + '</text>';
      });
    });

    bg += routesSvg + '</g>';
    var svgHtml =
      '<svg class="cg-v484-svg is-fleet" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Berlin & Luckenwalde Flottenkarte">' +
        '<defs><clipPath id="' + clipId + '"><rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="8"/></clipPath></defs>' +
        bg + pinsSvg + (function(){
        if (forPrint || !window.CG_DRIVER_LIVE) return "";
        var out = "";
        for (var gi = 0; gi < 6; gi++) {
          var rec = window.CG_DRIVER_LIVE[gi], g = rec && rec.gps;
          if (!g || typeof g.lat !== "number" || typeof g.lon !== "number") continue;
          if (g.ts && (Date.now() - g.ts) > 43200000) continue;
          var gp = proj(g.lat, g.lon);
          if (gp[0] < 10 || gp[0] > W - 10 || gp[1] < 10 || gp[1] > mapH - 10) continue;
          var tag = ((rec.van && rec.van.title) ? rec.van.title : ("CG-K0" + (gi + 1) + "S")) + " \u00B7 " + (g.timeStr || "");
          var gW = Math.max(66, tag.length * 4.6 + 12);
          var gBx = Math.max(6, Math.min(W - gW - 6, gp[0] - gW / 2));
          var gBy = Math.max(6, gp[1] - 26);
          out += '<g class="cg-v496-gpspin"><circle cx="' + gp[0].toFixed(1) + '" cy="' + gp[1].toFixed(1) + '" r="13.5" fill="rgba(16,185,129,0.24)" stroke="#10b981" stroke-width="1.2"/><circle cx="' + gp[0].toFixed(1) + '" cy="' + gp[1].toFixed(1) + '" r="7.2" fill="#10b981" stroke="#ffffff" stroke-width="2"/><g transform="translate(' + gBx.toFixed(1) + ',' + gBy.toFixed(1) + ')"><rect x="0" y="0" width="' + gW.toFixed(0) + '" height="14" rx="7" fill="#065f46" stroke="#ffffff" stroke-width="0.9"/><text x="' + (gW / 2).toFixed(1) + '" y="9.6" text-anchor="middle" fill="#ffffff" font-size="7.0" font-weight="900">' + esc(tag) + '</text></g></g>';
        }
        return out;
      })() + renderMapHud(W, mapH, mp.pxPerKm) +
        '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
      '</svg>';

    return '<div class="cg-v490-fleetbox">' +
      '<div class="cg-v484-skhd"><strong>' + esc(tr.fleetMapTitle || "Berlin & Luckenwalde \u2013 Dispo-Gesamtkarte") + '</strong><div class="cg-v490-skhd-r"><span>' + esc(fmtDateDe(state.dateIso)) + ' \u00B7 ' + active.length + ' ' + esc(tr.vanWord) + '</span>' + (!forPrint ? ('<button type="button" class="cg-v490-mvbtn is-big" data-cg-mapbig="1">' + esc(tr.mapBigBtn || "\u26F6 Vergr\u00F6\u00DFern") + '</button>') : '') + '</div></div>' +
      svgHtml +
      '<div class="cg-v490-flegs">' + legendItems.join("") + '</div>' +
    '</div>';
  }

  /* Interaktive Vollbild-Karten-Lightbox (+ / - / 100 % Zoom, fuer Mitarbeiter & Fahrer!) */
  function openMapZoomLightbox(sourceBox){
    if (!sourceBox) return;
    var svg = sourceBox.querySelector("svg.cg-v484-svg");
    if (!svg) return;
    var titleEl = sourceBox.querySelector(".cg-v484-skhd strong");
    var titleTxt = titleEl ? titleEl.textContent : "Berlin & Luckenwalde Karte";
    var old = document.getElementById("cgV492MapLight"); if (old) old.remove();

    var zoom = 1.0;
    var ov = document.createElement("div");
    ov.id = "cgV492MapLight"; ov.className = "cg-v492-mlov";
    ov.innerHTML =
      '<div class="cg-v492-mldlg" role="dialog" aria-modal="true">' +
        '<div class="cg-v492-mlhd">' +
          '<strong>' + esc(titleTxt) + '</strong>' +
          '<div class="cg-v492-mlctrls">' +
            '<button type="button" class="cg-v471-btn is-sm" data-mz="-0.25">\u2212</button>' +
            '<button type="button" class="cg-v471-btn is-sm" data-mz="0" id="cgV492MzLbl">100%</button>' +
            '<button type="button" class="cg-v471-btn is-sm" data-mz="0.25">+</button>' +
            '<button type="button" class="cg-v471-x" aria-label="Close">\u2715</button>' +
          '</div>' +
        '</div>' +
        '<div class="cg-v492-mlbody"><div class="cg-v492-mlstage">' + svg.outerHTML + '</div></div>' +
      '</div>';
    document.body.appendChild(ov);

    var stage = ov.querySelector(".cg-v492-mlstage");
    var lbl   = ov.querySelector("#cgV492MzLbl");
    function applyZoom(){
      stage.style.width = Math.round(zoom * 100) + "%";
      if (lbl) lbl.textContent = Math.round(zoom * 100) + "%";
    }
    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    ov.querySelector(".cg-v492-mldlg").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector(".cg-v471-x").addEventListener("click", function(){ ov.remove(); });
    ov.querySelectorAll("[data-mz]").forEach(function(b){
      b.addEventListener("click", function(){
        var d = parseFloat(b.getAttribute("data-mz"));
        zoom = (d === 0) ? 1.0 : Math.max(1.0, Math.min(2.6, zoom + d));
        applyZoom();
      });
    });
  }

  document.addEventListener("click", function(e){
    var btn = e.target && e.target.closest && e.target.closest('[data-cg-mapbig="1"]');
    if (!btn) return;
    e.preventDefault(); e.stopPropagation();
    openMapZoomLightbox(btn.closest(".cg-v484-sketchbox, .cg-v490-fleetbox"));
  }, true);

  /* Globale Bruecke fuer das Fahrer-Portal (Teil 2): Karten-Generator, Geo, Maps & Lightbox wiederverwendbar! */
  window.CG_ROUTES_API = {
    STORE_KEY: STORE_KEY, geoFromAddress: geoFromAddress, cleanAddr: cleanAddr, optimizeVanStops: optimizeVanStops, extractStreetShort: extractStreetShort,
    DEFAULT_END: DEFAULT_END,
    readStore: readStore,
    writeStore: writeStore,
    computeVanSchedule: computeVanSchedule,
    buildRouteSketchBlock: buildRouteSketchBlock,
    buildFleetOverviewMapBlock: buildFleetOverviewMapBlock,
    buildMapsUrl: buildMapsUrl,
    openVanMaps: openVanMaps,
    openSingleStopMaps: openSingleStopMaps,
    sendCustomerOmw: sendCustomerOmw,
    openMapZoomLightbox: openMapZoomLightbox,
    extractStreet: extractStreet,
    extractRestAddr: extractRestAddr,
    fmtKm: fmtKm,
    fmtDateDe: fmtDateDe,
    fmtEuro: fmtEuro,
    vanDisplayName: vanDisplayName,
    checkSlotConflict: checkSlotConflict
  };

  /* ================= 5) SPEICHER & TERMINE ================= */
  function readStore(){
    var def = { startAddr: "", endAddr: DEFAULT_END, vanMode: "auto", timeStart: "08:30", timeEnd: "17:00", stopMin: 8, waNumber: DEFAULT_WA_NO, includePdfMap: true, vanNames: [], drivers: [], driverPhones: [], driverEmails: [], routes: [] };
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
        driverPhones: Array.isArray(o.driverPhones) ? o.driverPhones : [], driverEmails: Array.isArray(o.driverEmails) ? o.driverEmails : [],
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
    var hasMulti  = list.length > 1;

    /* Optionales Seite-1 Dispo-Deckblatt mit Gesamt-Berlin-Flottenkarte + Kennzahlen aller Wagen */
    var coverHtml = "";
    if (hasMulti) {
      var totStops = 0, totKm = 0, totEuro = 0;
      var coverRows = list.map(function(entry){
        var v = entry.van, sch = computeVanSchedule(v, state), col = VAN_COLORS[entry.idx % VAN_COLORS.length], dists = [];
        v.stops.forEach(function(s){ if (s.district && dists.indexOf(s.district) === -1) dists.push(s.district); });
        totStops += v.stops.length; totKm += sch.km; totEuro += sch.euro;
        return '<tr><td><span class="vdot" style="background:' + col + '"></span><b>' + esc(vanDisplayName(v, entry.idx)) + '</b></td><td>' + esc(v.driver || "\u2014") + '</td><td>' + esc(dists.join(" \u2192 ") || "\u2014") + '</td><td><b>' + v.stops.length + '</b></td><td>' + esc(sch.startTime) + ' \u2013 ' + esc(sch.endTime) + '</td><td>~' + sch.km + ' km</td><td><b>' + esc(sch.euro ? fmtEuro(sch.euro) : "\u2014") + '</b></td></tr>';
      }).join("");

      coverHtml =
        '<section class="paper van-page cover-page">' +
          '<div class="van-inner">' +
            '<header class="p-head">' +
              '<div class="brand"><h1>' + esc(tr.fleetMapTitle || "Berlin Dispo-Gesamtkarte") + (state.routeName ? (' \u2013 ' + esc(state.routeName)) : '') + '</h1><p>' + esc(tr.pdfSub) + '</p></div>' +
              '<div class="meta"><span class="chip is-day">' + esc(modeTxt) + ' \u00B7 ' + esc(fmtDateDe(state.dateIso)) + '</span><span class="chip">' + list.length + ' ' + esc(tr.vanWord) + ' \u00B7 ' + totStops + ' ' + esc(tr.stopsUnit) + '</span><span class="chip">~' + totKm + ' km' + (totEuro ? (' \u00B7 ' + esc(fmtEuro(totEuro))) : '') + '</span></div>' +
            '</header>' +
            '<div class="p-body">' +
              buildFleetOverviewMapBlock(state, true) +
              '<table style="margin-top:8px"><thead><tr><th>' + esc(tr.vanWord) + '</th><th>Fahrer</th><th>Bezirke</th><th>' + esc(tr.stopsUnit) + '</th><th>Zeitraum</th><th>Distanz</th><th>Umsatz</th></tr></thead><tbody>' + coverRows + '</tbody></table>' +
            '</div>' +
            '<footer class="p-foot"><div>\uD83C\uDFC1 <b>' + esc(tr.endTag) + ':</b> ' + esc(cleanAddr(state.endAddr) || DEFAULT_END) + '</div><div class="stand">Dispo-\u00DCbersicht \u00B7 Clean&amp;Go Berlin</div></footer>' +
          '</div>' +
        '</section>';
    }

    /* Einzel-Seiten pro Wagen (garantiert 1 Tour = exakt 1 bluetenweisse Seite!) */
    var sheetsHtml = list.map(function(entry, sIdx){
      var v = entry.van, sch = computeVanSchedule(v, state), title = vanDisplayName(v, entry.idx), dists = [];
      v.stops.forEach(function(s){ if (s.district && dists.indexOf(s.district) === -1) dists.push(s.district); });
      var denseCls = v.stops.length >= 13 ? " is-xdense" : (v.stops.length >= 8 ? " is-dense" : "");

      var rows = v.stops.map(function(st, i){
        var eta = sch.stopEtas[i], sc = checkSlotConflict(eta.arr, st.slot);
        var legTxt = eta.legKm > 0.3 ? ('<br><small class="leg-t">+' + fmtKm(eta.legKm) + ' km \u00B7 ' + eta.legMin + 'm</small>') : '';
        var slotTag = sc.state === "late" ? ' <span class="sl-late">\u26A0</span>' : '';
        var str = extractStreet(st.address), rest = extractRestAddr(st.address);
        return '<tr>' +
          '<td data-mlbl="' + esc(tr.pdfCols.chk) + '"><span class="chk-box' + (st.done ? ' is-dn' : '') + '">' + (st.done ? '\u2713' : '') + '</span></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.no) + '"><b>' + (i + 1) + '</b></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.eta) + '"><b>' + esc(eta.arr) + '</b>' + slotTag + legTxt + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.dist) + '"><span class="dpill">' + esc(st.district + (st.zip ? (' \u00B7 ' + st.zip) : '')) + '</span></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.cust) + '"><b>' + esc(st.customer) + '</b>' + (st.slot ? ('<br><small>' + esc(st.slot) + '</small>') : '') + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.phone) + '">' + esc(st.phone || "\u2014") + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.addr) + '"><b>' + esc(str) + '</b>' + (rest ? ('<br><small>' + esc(rest) + '</small>') : '') + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.scope) + '">' + esc([st.scope, st.price].filter(Boolean).join(" \u00B7 ") || "\u2014") + '</td>' +
        '</tr>';
      }).join("");

      /* Beide Karten-Ansichten (Zoom & Ganz Berlin) eingebettet -> blitzschnell live in der PDF-Leiste umschaltbar! */
      var mapZoomHtml = buildRouteSketchBlock(v, entry.idx, state, true, "zoom");
      var mapFullHtml = buildRouteSketchBlock(v, entry.idx, state, true, "berlin");

      return '<section class="paper van-page' + denseCls + '">' +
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
            '<div class="pdf-map-wrap"><div class="pdf-mv-zoom">' + mapZoomHtml + '</div><div class="pdf-mv-berlin">' + mapFullHtml + '</div></div>' +
          '</div>' +
          '<div class="cash-row">' + esc(tr.cashLine || "Bar: ______ \u20AC \u00B7 EC: ______ \u20AC \u00B7 Unterschrift: ________________") + '</div>' +
          '<footer class="p-foot">' +
            '<div>\uD83C\uDFC1 <b>' + esc(tr.endTag) + ':</b> ' + esc(sch.effectiveEnd) + (sch.endLegKm > 0.3 ? (' <small>(+' + fmtKm(sch.endLegKm) + ' km \u00B7 ~' + sch.endLegMin + ' Min.)</small>') : '') + '</div>' +
            '<div class="stand">Tour ' + (sIdx + 1) + ' / ' + list.length + ' \u00B7 Clean&amp;Go Berlin</div>' +
          '</footer>' +
        '</div>' +
      '</section>';
    }).join("");

    var htmlDoc = '<!doctype html><html lang="' + getLang() + '" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(tr.pdfDocTitle) + '</title><style>' +
      '*{box-sizing:border-box;margin:0;padding:0}:root,html,body{background:#e2e8f0;color:#0f172a;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
      '.ctrl-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:8px 12px;background:#fff;border-bottom:1.5px solid #cbd5e1}' +
      '.pv-tag{padding:4px 10px;border-radius:999px;background:#e0f2fe;border:1px solid #2CA4BE;color:#0c4a6e;font-size:.72rem;font-weight:800}.ctrl-acts{display:flex;gap:6px;flex-wrap:wrap}' +
      '.btn{height:31px;padding:0 10px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:.74rem;font-weight:800;cursor:pointer}.btn.is-pri{background:#0e7490;border-color:#0e7490;color:#fff}.btn.is-tog{background:#e0f2fe;border-color:#2CA4BE;color:#0c4a6e}.btn.is-on{background:#dcfce7;border-color:#16a34a;color:#166534}' +
      '.desk{padding:12px 10px 24px;overflow-x:auto}.paper{width:281mm;max-width:100%;margin:0 auto 14px auto;background:#fff;border-radius:10px;border:1px solid #cbd5e1;box-shadow:0 8px 24px rgba(15,23,42,.10);overflow:hidden}' +
      '.p-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:9px 13px;border-bottom:2px solid #2CA4BE}.brand h1{font-size:14.5px;font-weight:900}.brand p{font-size:9.6px;color:#475569;margin-top:2px}' +
      '.meta{display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end}.chip{padding:2.5px 8px;border-radius:999px;background:#f1f5f9;border:1px solid #cbd5e1;font-size:9.6px;font-weight:800;white-space:nowrap}.chip.is-day{background:#0f172a;border-color:#0f172a;color:#fff}' +
      '.route-info{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:5px 13px;background:#f8fafc;border-bottom:1px solid #e2e8f0;font-size:10.2px;color:#334155}' +
      '.p-body{padding:7px 13px}table{width:100%;border-collapse:collapse;font-size:10.4px}th{padding:4.5px 5px;background:#f1f5f9;color:#0c4a6e;font-size:9px;text-transform:uppercase;text-align:left;border-bottom:1.5px solid #2CA4BE}td{padding:4.4px 5px;border-bottom:1px solid #e2e8f0;vertical-align:top}' +
      '.leg-t{color:#0e7490;font-weight:700;font-size:8.6px}.sl-late{color:#dc2626;font-weight:900}.vdot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;vertical-align:middle}' +
      '.paper.is-dense table{font-size:9.3px}.paper.is-dense td{padding:3px 4px}.paper.is-xdense table{font-size:8.2px}.paper.is-xdense td{padding:2px 3.5px}' +
      '.chk-box{display:inline-flex;align-items:center;justify-content:center;width:13px;height:13px;border:1.5px solid #0e7490;border-radius:3px;font-size:9px;font-weight:900;color:#16a34a}.chk-box.is-dn{background:#dcfce7;border-color:#16a34a}' +
      '.dpill{display:inline-block;padding:1.5px 6px;border-radius:999px;background:#e0f2fe;color:#0c4a6e;font-size:9px;font-weight:800;white-space:nowrap}' +
      '.pdf-map-wrap{margin-top:8px;break-inside:avoid;page-break-inside:avoid}.pdf-mv-berlin{display:none}body.mv-berlin .pdf-mv-zoom{display:none}body.mv-berlin .pdf-mv-berlin{display:block}' +
      'body.no-map-sketch .pdf-map-wrap{display:none!important}body.no-cover .cover-page{display:none!important}' +
      '.cg-v484-sketchbox,.cg-v490-fleetbox{padding:7px 9px;border-radius:9px;border:1.2px solid #cbd5e1;background:#fff}' +
      '.cg-v484-skhd{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:4px;font-size:10.2px;color:#0f172a}.cg-v484-skhd span{font-size:8.6px;color:#64748b;font-weight:700}' +
      '.cg-v484-svg{width:100%;height:auto;max-height:325px;display:block}.cg-v484-svg.is-region{max-height:365px}.cg-v484-svg.is-fleet{max-height:340px}' +
      '.cg-v486-via{margin-top:4px;padding:3px 6px;border-radius:6px;background:#f0f9ff;font-size:9px;color:#0c4a6e}' +
      '.cg-v484-chain,.cg-v490-flegs{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:5px;padding-top:5px;border-top:1px dashed #cbd5e1;font-size:9.2px;line-height:1.3}' +
      '.cg-v484-leg,.cg-v490-fleg{display:inline-flex;align-items:center;gap:3.5px;padding:2px 6px;border-radius:6px;background:#f1f5f9;color:#0f172a;font-weight:700}' +
      '.cg-v490-fleg i{display:inline-block;width:9px;height:9px;border-radius:50%}' +
      '.cg-v484-leg b{display:inline-flex;align-items:center;justify-content:center;min-width:14px;height:14px;padding:0 3px;border-radius:999px;background:#0e7490;color:#fff;font-size:8.2px}' +
      '.cg-v484-leg.is-st b{background:#16a34a}.cg-v484-leg.is-end{background:#f0fdf4;color:#166534}.cg-v484-leg.is-end b{background:transparent;color:#166534}' +
      '.cg-v484-leg em{font-style:normal;color:#0e7490;font-weight:800}.cg-v484-leg small{color:#475569;font-weight:700}.cg-v484-arr{font-style:normal;color:#64748b;font-weight:900}' +
      '.cash-row{padding:5px 13px;border-top:1px dashed #cbd5e1;background:#fafafa;font-size:9.6px;font-weight:700;color:#334155}' +
      '.p-foot{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:6px 13px;background:#f0fdf4;border-top:1.5px solid #86efac;font-size:10.3px;color:#166534}.stand{font-size:9.4px;color:#64748b}' +
      'body.is-mob .paper{width:100%;max-width:720px}body.is-mob .p-head{flex-direction:column}body.is-mob table,body.is-mob tbody{display:block;width:100%}body.is-mob thead{display:none}' +
      'body.is-mob tbody tr{display:flex;flex-direction:column;gap:1.5px;padding:6px 9px;margin-bottom:6px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;break-inside:avoid}' +
      'body.is-mob tbody td{display:flex;justify-content:space-between;gap:8px;padding:2px 0;border-bottom:1px dashed #e2e8f0;text-align:right;font-size:10.5px}body.is-mob tbody td:last-child{border-bottom:none}' +
      'body.is-mob tbody td::before{content:attr(data-mlbl);font-weight:800;font-size:9px;text-transform:uppercase;color:#0c4a6e;text-align:left;flex:0 0 auto}' +
      'body.is-mob .cg-v484-svg{max-height:230px}' +
      '@media print{:root,html,body,.desk,.paper{background:#fff!important;background-color:#fff!important;box-shadow:none!important}.ctrl-bar{display:none!important}.desk{padding:0!important;overflow:visible!important}.paper{width:100%!important;max-width:none!important;border:none!important;border-radius:0!important;margin:0!important;break-inside:avoid!important;page-break-inside:avoid!important;break-after:page!important;page-break-after:always!important}.paper:last-child{break-after:auto!important;page-break-after:auto!important}}' +
      '</style><style id="cgV472PageRule"></style></head><body class="' + (initMapOn ? '' : 'no-map-sketch') + '">' +
      '<div class="ctrl-bar"><span class="pv-tag" id="cgV472PvTag"></span><div class="ctrl-acts">' +
        '<button type="button" class="btn is-tog" id="cgV472ModeBtn"></button>' +
        '<button type="button" class="btn" id="cgV484MapBtn"></button>' +
        '<button type="button" class="btn" id="cgV490ViewBtn"></button>' +
        (hasMulti ? '<button type="button" class="btn" id="cgV490CovBtn"></button>' : '') +
        '<button type="button" class="btn is-pri" id="cgV472DoPrint">' + esc(tr.pdfPrint) + '</button>' +
        '<button type="button" class="btn" onclick="try{window.parent.postMessage(\'cg_v472_close_pdf\',\'*\')}catch(_){}try{window.close()}catch(_){}">' + esc(tr.pdfClose) + '</button>' +
      '</div></div>' +
      '<div class="desk">' + coverHtml + sheetsHtml + '</div>' +
      '<script>(function(){' +
        'var pr=document.getElementById("cgV472PageRule"),btn=document.getElementById("cgV472ModeBtn"),mbtn=document.getElementById("cgV484MapBtn"),vbtn=document.getElementById("cgV490ViewBtn"),cbtn=document.getElementById("cgV490CovBtn"),tag=document.getElementById("cgV472PvTag");' +
        'var lA4=' + JSON.stringify(tr.pdfA4) + ',lMob=' + JSON.stringify(tr.pdfMob) + ',lMOn=' + JSON.stringify(tr.pdfMapOn) + ',lMOff=' + JSON.stringify(tr.pdfMapOff) + ',lZm=' + JSON.stringify(tr.mapZoomBtn || "Zoom") + ',lFl=' + JSON.stringify(tr.mapFullBtn || "Ganz Berlin") + ',lCOn=' + JSON.stringify(tr.pdfCoverOn || "Dispo-Blatt: EIN") + ',lCOff=' + JSON.stringify(tr.pdfCoverOff || "Dispo-Blatt: AUS") + ';' +
        'function fit(){var m=document.body.classList.contains("is-mob"),mh=m?985:690;document.querySelectorAll(".van-page .van-inner").forEach(function(el){el.style.zoom="";var h=el.scrollHeight;if(h>mh)el.style.zoom=Math.max(0.46,(mh/h)*0.985).toFixed(3);});}' +
        'function syncBtns(){var mOn=!document.body.classList.contains("no-map-sketch");mbtn.textContent=mOn?lMOn:lMOff;mbtn.classList.toggle("is-on",mOn);var bOn=document.body.classList.contains("mv-berlin");vbtn.textContent=bOn?lFl:lZm;vbtn.style.display=mOn?"":"none";if(cbtn){var cOn=!document.body.classList.contains("no-cover");cbtn.textContent=cOn?lCOn:lCOff;cbtn.classList.toggle("is-on",cOn);}}' +
        'function setM(m){document.body.classList.toggle("is-mob",!!m);pr.textContent=m?"@page{size:A4 portrait;margin:6mm}":"@page{size:A4 landscape;margin:6mm}";btn.textContent=m?lA4:lMob;tag.textContent=(m?lMob:lA4)+" \u00B7 1 Tour = 1 Seite";}' +
        'btn.addEventListener("click",function(){setM(!document.body.classList.contains("is-mob"));});' +
        'mbtn.addEventListener("click",function(){document.body.classList.toggle("no-map-sketch");syncBtns();});' +
        'vbtn.addEventListener("click",function(){document.body.classList.toggle("mv-berlin");syncBtns();});' +
        'if(cbtn)cbtn.addEventListener("click",function(){document.body.classList.toggle("no-cover");syncBtns();});' +
        'document.getElementById("cgV472DoPrint").addEventListener("click",function(){fit();setTimeout(function(){window.print();},60);});' +
        'window.addEventListener("beforeprint",fit);window.addEventListener("afterprint",function(){document.querySelectorAll(".van-page .van-inner").forEach(function(el){el.style.zoom="";});});' +
        'syncBtns(); setM((window.innerWidth||1024)<=860);' +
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

  /* ================= 8) HAUPT-ZUSTAND, KARTEN-FOKUSMODUS & HAENGERFREIES MODAL (v493) ================= */
  var curState = null, routeDirty = false, optsExpanded = false, showFleetMap = false;
  var stopSearch = "", stopFilter = "all", focusedVanIdx = -1;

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
      title: (function(raw){ var s = String(raw || "").trim(); return (!s || /^Wagen\s*[1-6]$/i.test(s)) ? ("CG-K0" + (idx + 1) + "S") : s; })((prevVan && prevVan.title) || (store && store.vanNames && store.vanNames[idx])),
      driver: (prevVan && prevVan.driver !== undefined) ? prevVan.driver : ((store && store.drivers && store.drivers[idx]) || ""),
      driverPhone: (prevVan && prevVan.driverPhone !== undefined) ? prevVan.driverPhone : ((store && store.driverPhones && store.driverPhones[idx]) || ""),
      startAddr: (prevVan && prevVan.startAddr) ? prevVan.startAddr : "",
      endAddr: (prevVan && prevVan.endAddr) ? prevVan.endAddr : "",
      timeStart: (prevVan && prevVan.timeStart) ? prevVan.timeStart : "",
      timeEnd: (prevVan && prevVan.timeEnd) ? prevVan.timeEnd : "",
      expanded: false,
      showSketch: false,
      mapView: (prevVan && prevVan.mapView) || "zoom",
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
    focusedVanIdx = -1;
    var ov = document.getElementById("cgV471RouteModal"); if (ov) ov.remove();
    document.documentElement.classList.remove("cg-v481-modal-open");
  }

  function openRouteModal(){
    if (window.CG_STAFF_PERMS && !window.CG_STAFF_PERMS.isEnabled("routes")) { toast(window.CG_STAFF_PERMS.lockedMessage()); return; }
    closePop();
    var st = readStore(), cmap = getDateCountMap(), dates = Object.keys(cmap).sort();
    var initDate = cmap["2027-01-04"] ? "2027-01-04" : (dates.length ? dates[0] : todayIso());
    optsExpanded = false; showFleetMap = false; stopSearch = ""; stopFilter = "all"; focusedVanIdx = -1;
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
    focusedVanIdx = -1;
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
              cp.expanded = false; cp.showSketch = false; cp.mapView = "zoom";
              if (!cp.title || /^Wagen\s*[1-6]$/i.test(String(cp.title).trim())) { var sn = st.vanNames && st.vanNames[idx]; cp.title = (sn && !/^Wagen\s*[1-6]$/i.test(sn)) ? sn : ("CG-K0" + (idx + 1) + "S"); }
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
      v.expanded = false; v.showSketch = false; v.mapView = "zoom";
      vans.push(v);
    }
    curState.vans = vans; focusedVanIdx = -1;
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

  function matchesStopFilter(st, q){
    if (stopFilter === "open" && st.done) return false;
    if (stopFilter === "done" && !st.done) return false;
    if (!q) return true;
    var hay = [st.customer, st.address, st.district, st.zip, st.phone, st.scope].join(" ").toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function renderVanCardHtml(v, idx){
    var tr = T(), sch = computeVanSchedule(v, curState), dists = [];
    v.stops.forEach(function(s){ if (s.district && dists.indexOf(s.district) === -1) dists.push(s.district); });
    var vanCount = curState.vans.length, rawDisp = vanDisplayName(v, idx), dispTitle = (!rawDisp || /^Wagen\s*[1-6]$/i.test(String(rawDisp).trim())) ? ("CG-K0" + (idx + 1) + "S") : rawDisp;
    var q = String(stopSearch || "").trim().toLowerCase();
    var filterActive = !!(q || stopFilter !== "all");

    var lateCount = 0, matchCount = 0;
    for (var c = 0; c < v.stops.length; c++) {
      if (checkSlotConflict(sch.stopEtas[c].arr, v.stops[c].slot).state === "late") lateCount++;
      if (matchesStopFilter(v.stops[c], q)) matchCount++;
    }
    /* Fix gegen Einklapp-Haenger: v.expanded steuert IMMER direkt Auf/Zu! */
    var isOpen = !!v.expanded;
    var pct = v.stops.length ? Math.round((sch.doneCount / v.stops.length) * 100) : 0;

    var stopsHtml = "";
    if (isOpen) {
      for (var i = 0; i < v.stops.length; i++) {
        var st = v.stops[i];
        if (filterActive && !matchesStopFilter(st, q)) continue;
        var eta = sch.stopEtas[i], sc = checkSlotConflict(eta.arr, st.slot), moveOpts = "";
        for (var mv = 0; mv < vanCount; mv++) {
          if (mv === idx) continue;
          moveOpts += '<button type="button" class="cg-v471-mini is-sw" data-act="move" data-van="' + idx + '" data-idx="' + i + '" data-to="' + mv + '" title="' + esc(vanDisplayName(curState.vans[mv], mv)) + '">\u2192 ' + esc(vanMoveLabel(curState.vans[mv], mv)) + "</button>";
        }
        var legBadge = eta.legKm > 0.3 ? ('<span class="cg-v484-legb">+' + fmtKm(eta.legKm) + ' km \u00B7 ' + eta.legMin + 'm</span>') : '';
        var slotBadge = sc.state === "late"
          ? ('<span class="cg-v490-slot is-late">\u26A0 +' + sc.diff + 'm ' + esc(tr.slotLate || "Sp\u00E4t") + '</span>')
          : (sc.state === "ok" ? ('<span class="cg-v490-slot is-ok">\u2713 ' + esc(tr.slotOk || "OK") + '</span>') : '');
        var streetTxt = extractStreet(st.address), restTxt = extractRestAddr(st.address);
        var telClean = String(st.phone || "").replace(/[^\d+]/g, "");

        stopsHtml +=
          '<div class="cg-v471-stop' + (st.done ? ' is-done' : '') + (sc.state === "late" ? ' is-late' : '') + '">' +
            '<button type="button" class="cg-v471-snum' + (st.done ? ' is-dn' : '') + '" data-act="done" data-van="' + idx + '" data-idx="' + i + '" title="Erledigt">' + (st.done ? '\u2713' : (i + 1)) + '</button>' +
            '<div class="cg-v471-sinfo">' +
              '<div class="cg-v471-stop-r1"><span class="cg-v473-eta">' + esc(eta.arr) + '</span>' + legBadge + slotBadge + '<strong>' + esc(st.customer) + '</strong><span class="cg-v471-dist">' + esc(st.district + (st.zip ? (' \u00B7 ' + st.zip) : '')) + '</span></div>' +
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

    var liveSketchHtml = (v.showSketch && v.stops.length)
      ? ('<div class="cg-v484-livesk">' + buildRouteSketchBlock(v, idx, curState, false, v.mapView || "zoom") + '</div>')
      : '';

    var ack = window.CG_DRIVER_ACKS && window.CG_DRIVER_ACKS[idx];
    var isSupOnlyDrv = document.documentElement.classList.contains("cg-v476-sup-on");

    return '<section class="cg-v471-van is-v' + ((idx % 4) + 1) + (isOpen ? ' is-open' : ' is-folded') + (v.showSketch ? ' has-sketch' : '') + (filterActive && !matchCount ? ' is-dim' : '') + '">' +
      '<div class="cg-v473-vsum" data-act="toggle" data-van="' + idx + '">' +
        '<div class="cg-v473-vsum-l">' +
          '<div class="cg-v473-vsum-top"><span class="cg-v473-vico">\uD83D\uDE90</span><strong data-vtitle="' + idx + '">' + esc(dispTitle) + '</strong><span class="cg-v473-drv" data-vdrv="' + idx + '"' + (v.driver ? '' : ' style="display:none"') + '>' + (v.driver ? ('\uD83D\uDC64 ' + esc(v.driver)) : '') + '</span></div>' +
          '<div class="cg-v471-vroute">' + esc(dists.length ? dists.join(" \u2192 ") : "\u2014") + '</div>' +
        '</div>' +
        '<div class="cg-v473-vsum-r">' +
          '<span class="cg-v471-pill is-sent" data-vsent="' + idx + '"' + ((window.CG_DRIVER_SENT && window.CG_DRIVER_SENT[idx]) ? ('>\uD83D\uDCE4 ' + esc(window.CG_DRIVER_SENT[idx])) : ' style="display:none">') + '</span>' + '<span class="cg-v471-pill is-ack" data-vack="' + idx + '"' + (ack ? (' title="' + esc(ack.detail || '') + '">\u2713 ' + esc(ack.timeStr || '')) : ' style="display:none">') + '</span>' +
          '<span class="cg-v471-pill">' + (sch.doneCount > 0 ? (sch.doneCount + '/' + v.stops.length + ' ' + esc(tr.doneShort)) : (v.stops.length + ' ' + esc(tr.stopsUnit))) + '</span>' +
          (lateCount ? ('<span class="cg-v471-pill is-late">\u26A0 ' + lateCount + ' ' + esc(tr.slotLate || "Sp\u00E4t") + '</span>') : '') +
          (v.stops.length ? ('<span class="cg-v471-pill is-tm">\u23F0 ' + esc(sch.startTime) + '\u2013' + esc(sch.endTime) + '</span>') : '') +
          (sch.km ? ('<span class="cg-v471-pill">~' + sch.km + ' km</span>') : '') +
          (sch.euro > 0 ? ('<span class="cg-v471-pill is-eur">' + esc(fmtEuro(sch.euro)) + '</span>') : '') +
          '<span class="cg-v473-chev">' + (isOpen ? '\u25B2' : '\u25BC') + '</span>' +
        '</div>' +
      '</div>' +
      (v.stops.length ? ('<div class="cg-v490-pbar"><i style="width:' + pct + '%"></i></div>') : '') +
      (sch.overLimit ? ('<div class="cg-v473-warn">' + esc(tr.etaWarn) + '</div>') : '') +
      '<div class="cg-v473-vquick">' +
        '<button type="button" class="cg-v471-btn is-sm is-pri" data-act="maps" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>' + esc(tr.mapsBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-sm is-sk' + (v.showSketch ? ' is-on' : '') + '" data-act="sketch" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>' + esc(tr.sketchBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-sm is-senddrv" data-act="senddrv" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>\uD83D\uDCE4 ' + esc(tr.sendDrvBtn || "An Fahrer") + '</button>' +
        (function(){ var dl = window.CG_DRIVER_LIVE && window.CG_DRIVER_LIVE[idx]; var hasGps = !!(dl && dl.gps && dl.gps.ts && (Date.now() - dl.gps.ts) < 600000); var lbl = "\uD83D\uDCE1 Fahrer-Route" + (dl && dl.timeStr ? (" \u00B7 " + dl.timeStr) : ""); return '<button type="button" class="cg-v471-btn is-sm is-drvlive' + (hasGps ? ' has-gps' : '') + '" data-act="viewdrvlive" data-van="' + idx + '" data-vdrvlive="' + idx + '"' + (dl ? '' : ' style="display:none"') + '>' + esc(lbl) + '</button>'; })() + '<button type="button" class="cg-v471-btn is-sm is-wamsg" data-act="wa" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>' + esc(tr.waBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-sm is-pdf" data-act="pdf1" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>' + esc(tr.pdfVanBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-sm" data-act="addstop" data-van="' + idx + '">' + esc(tr.addStopBtn) + '</button>' +
      '</div>' +
      liveSketchHtml +
      (isOpen ? (
        '<div class="cg-v473-vbody">' +
          '<div class="cg-v473-vedit">' +
            '<input type="text" class="cg-v473-minp" data-vfld="title" data-van="' + idx + '" placeholder="' + esc(tr.vanTitlePh) + '" value="' + esc(dispTitle) + '">' +
            '<input type="text" class="cg-v473-minp' + (isSupOnlyDrv ? '' : ' is-locked') + '" data-vfld="driver" data-van="' + idx + '" placeholder="' + esc(tr.driverPh) + '" value="' + esc(v.driver) + '"' + (isSupOnlyDrv ? '' : ' readonly title="Nur Supervisor"') + '>' +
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
    var wasSearchFocused = !!(document.activeElement && document.activeElement.id === "cgV490StopSearch");
    var searchSelPos = wasSearchFocused ? (document.activeElement.selectionStart || stopSearch.length) : 0;

    if (focusedVanIdx >= curState.vans.length) focusedVanIdx = -1;
    var inFocus = (focusedVanIdx >= 0 && !!curState.vans[focusedVanIdx]);

    var curVanLbl = tr.vanOpts[0].l;
    for (var vo = 0; vo < tr.vanOpts.length; vo++) if (String(tr.vanOpts[vo].v) === String(curState.vanMode)) curVanLbl = tr.vanOpts[vo].l;

    var totalStops = 0, totalDone = 0, totalKm = 0, totalEuro = 0, activeVans = 0, totalLate = 0;
    curState.vans.forEach(function(v){
      if (!v.stops.length) return;
      activeVans++;
      var s = computeVanSchedule(v, curState);
      totalStops += v.stops.length; totalDone += s.doneCount; totalKm += s.km; totalEuro += s.euro;
      for (var j = 0; j < v.stops.length; j++) if (checkSlotConflict(s.stopEtas[j].arr, v.stops[j].slot).state === "late") totalLate++;
    });
    var totalOpen = Math.max(0, totalStops - totalDone);
    var anyOpen = inFocus || showFleetMap || curState.vans.some(function(v){ return v.expanded || v.showSketch; });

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

    var focusBarHtml = inFocus ? (
      '<div class="cg-v493-focusbar">' +
        '<button type="button" class="cg-v471-btn is-pri" data-act="exitfocus">' + esc(tr.backAllVans || "\u2190 Zur\u00FCck zu allen Wagen") + '</button>' +
        '<span>\uD83D\uDE90 <b>' + esc(vanDisplayName(curState.vans[focusedVanIdx], focusedVanIdx)) + '</b></span>' +
        '<button type="button" class="cg-v471-x" data-act="exitfocus" aria-label="Zur\u00FCck">\u2715</button>' +
      '</div>'
    ) : '';

    var fleetBlockHtml = (!inFocus && showFleetMap && totalStops) ? buildFleetOverviewMapBlock(curState, false) : '';

    var filterBarHtml = (!inFocus && totalStops) ? (
      '<div class="cg-v490-filterbar">' +
        '<div class="cg-v490-searchwrap">' +
          '<input type="search" id="cgV490StopSearch" placeholder="' + esc(tr.searchPh || "Suchen...") + '" value="' + esc(stopSearch) + '">' +
          (stopSearch ? '<button type="button" class="cg-v490-sclear" id="cgV490SClear" aria-label="Clear">\u2715</button>' : '') +
        '</div>' +
        '<div class="cg-v490-fpills">' +
          '<button type="button" class="cg-v490-fpill' + (stopFilter === "all" ? ' is-on' : '') + '" data-sfilt="all">' + esc(tr.filtAll || "Alle") + ' (' + totalStops + ')</button>' +
          '<button type="button" class="cg-v490-fpill' + (stopFilter === "open" ? ' is-on' : '') + '" data-sfilt="open">' + esc(tr.filtOpen || "Offen") + ' (' + totalOpen + ')</button>' +
          '<button type="button" class="cg-v490-fpill' + (stopFilter === "done" ? ' is-on' : '') + '" data-sfilt="done">' + esc(tr.filtDone || "Erledigt") + ' (' + totalDone + ')</button>' +
        '</div>' +
      '</div>'
    ) : '';

    var vansHtml = "";
    if (inFocus) {
      vansHtml = '<div class="cg-v473-vangrid is-single">' + renderVanCardHtml(curState.vans[focusedVanIdx], focusedVanIdx) + '</div>';
    } else if (curState.vans.length) {
      vansHtml = '<div class="cg-v473-vangrid">' + curState.vans.map(function(v, i){ return renderVanCardHtml(v, i); }).join("") + '</div>';
    } else {
      vansHtml = '<div class="cg-v471-empty">' + esc(tr.emptyDay) + '</div>';
    }

    ov.innerHTML =
      '<div class="cg-v471-dlg" role="dialog" aria-modal="true">' +
        '<div class="cg-v471-hd"><div><h3>' + esc(tr.title) + '</h3><p>' + esc(tr.sub) + '</p></div><button type="button" class="cg-v471-x" id="cgV471CloseX" aria-label="Close">\u2715</button></div>' +
        '<div class="cg-v471-bd">' +
          (!inFocus ? (
            '<div class="cg-v471-tabs">' +
              '<button type="button" class="cg-v471-tab' + (curState.mode === "pickup" ? ' is-on' : '') + '" data-mode="pickup">' + esc(tr.tabPickup) + '</button>' +
              '<button type="button" class="cg-v471-tab' + (curState.mode === "delivery" ? ' is-on' : '') + '" data-mode="delivery">' + esc(tr.tabDelivery) + '</button>' +
            '</div>' +
            (totalStops ? (
              '<div class="cg-v484-kpi">' +
                '<span>\uD83D\uDE90 <b>' + activeVans + '</b> ' + esc(tr.vanWord) + '</span>' +
                '<span>\uD83D\uDCCD <b>' + totalDone + '/' + totalStops + '</b> ' + esc(tr.doneShort) + '</span>' +
                '<span>\uD83D\uDEE3\uFE0F <b>~' + totalKm + ' km</b></span>' +
                (totalEuro > 0 ? ('<span class="is-eur">\uD83D\uDCB6 <b>' + esc(fmtEuro(totalEuro)) + '</b></span>') : '') +
                (totalLate > 0 ? ('<span class="is-warn">\u26A0 <b>' + totalLate + ' ' + esc(tr.slotLate || "Sp\u00E4t") + '</b></span>') : '') +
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
                '<button type="button" class="cg-v471-btn is-fleet' + (showFleetMap ? ' is-on' : '') + '" id="cgV490FleetBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.fleetMapBtn || "\uD83D\uDDFA\uFE0F Gesamtkarte") + '</button>' +
                '<button type="button" class="cg-v471-btn is-pdf" id="cgV471PrintBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.pdfAllBtn) + '</button>' +
                '<button type="button" class="cg-v471-btn is-senddrv" id="cgV494SendAllDrvBtn"' + (!totalStops ? ' disabled' : '') + '>\uD83D\uDCE4 ' + esc(tr.sendAllDrvBtn || "Alle an Fahrer") + '</button>' + '<button type="button" class="cg-v471-btn is-wamsg" id="cgV473WaAllBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.waAllBtn) + '</button>' +
                (curState.vans.length ? ('<button type="button" class="cg-v471-btn" id="cgV473TogAllBtn">' + esc(anyOpen ? tr.togAllClose : tr.togAllOpen) + '</button>') : '') +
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
            '</div>'
          ) : '') +
          focusBarHtml +
          fleetBlockHtml +
          filterBarHtml +
          vansHtml +
          (!inFocus ? ('<div class="cg-v471-saved"><h4>\uD83D\uDCC2 ' + esc(tr.savedListTitle) + '</h4>' + savedHtml + '</div>') : '') +
        '</div>' +
      '</div>';

    var newBd = ov.querySelector(".cg-v471-bd"); if (newBd && prevScroll && !inFocus) newBd.scrollTop = prevScroll;
    if (wasSearchFocused) {
      var sInp = ov.querySelector("#cgV490StopSearch");
      if (sInp) { sInp.focus(); try { sInp.setSelectionRange(searchSelPos, searchSelPos); } catch (_) {} }
    }

    function onEl(sel, ev, fn){ var e = ov.querySelector(sel); if (e) e.addEventListener(ev, fn); }
    onEl(".cg-v471-dlg", "click", function(e){ e.stopPropagation(); closePop(); });
    onEl("#cgV471CloseX", "click", closeRouteModal);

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

    onEl("#cgV490StopSearch", "input", function(){
      stopSearch = this.value;
      var qNow = String(stopSearch || "").trim().toLowerCase();
      if (qNow) curState.vans.forEach(function(v){ v.expanded = v.stops.some(function(s){ return matchesStopFilter(s, qNow); }); });
      renderRouteModal();
    });
    onEl("#cgV490SClear", "click", function(){ stopSearch = ""; renderRouteModal(); });
    ov.querySelectorAll("[data-sfilt]").forEach(function(fb){
      fb.addEventListener("click", function(){
        stopFilter = fb.getAttribute("data-sfilt") || "all";
        if (stopFilter !== "all") curState.vans.forEach(function(v){ v.expanded = v.stops.some(function(s){ return matchesStopFilter(s, String(stopSearch || "").trim().toLowerCase()); }); });
        renderRouteModal();
      });
    });

    onEl("#cgV490FleetBtn", "click", function(){ syncInputs(); showFleetMap = !showFleetMap; renderRouteModal(); });
    onEl("#cgV484OptsBtn",  "click", function(){ syncInputs(); optsExpanded = !optsExpanded; renderRouteModal(); });
    onEl("#cgV473DateBtn",  "click", function(e){ e.stopPropagation(); syncInputs(); openDateCalPop(this); });
    onEl("#cgV473VanBtn",   "click", function(e){ e.stopPropagation(); syncInputs(); openVanSelectPop(this); });
    ["#cgV473TStart", "#cgV473TEnd", "#cgV473StopMin"].forEach(function(sel){ onEl(sel, "change", function(){ syncInputs(); routeDirty = true; renderRouteModal(); }); });
    ["#cgV473RName", "#cgV473WaNo", "#cgV473Start", "#cgV473End"].forEach(function(sel){ onEl(sel, "input", function(){ syncInputs(); markRouteDirty(); }); });
    ov.querySelectorAll("[data-smin]").forEach(function(b){ b.addEventListener("click", function(){ syncInputs(); curState.stopMin = parseInt(b.getAttribute("data-smin"), 10) || 8; routeDirty = true; renderRouteModal(); }); });
    onEl("#cgV484PdfMapChk", "change", function(){ syncInputs(); var s = readStore(); s.includePdfMap = curState.includePdfMap; writeStore(s); });
    onEl("#cgV473SwapSE", "click", function(){
      syncInputs();
      var tmp = curState.startAddr; curState.startAddr = curState.endAddr || DEFAULT_END; curState.endAddr = tmp || DEFAULT_END;
      curState.vans.forEach(function(v){ v.stops.reverse(); }); routeDirty = true; renderRouteModal();
    });
    ov.querySelectorAll("[data-mode]").forEach(function(b){ b.addEventListener("click", function(){ syncInputs(); curState.mode = b.getAttribute("data-mode"); loadSavedOrCalc(false); renderRouteModal(); }); });
    onEl("#cgV471IncPins", "change", function(){ syncInputs(); calculateCurrentRoutes(false); renderRouteModal(); });
    ov.querySelectorAll("[data-preset]").forEach(function(b){ b.addEventListener("click", function(){ syncInputs(); curState.startAddr = b.getAttribute("data-preset") || ""; calculateCurrentRoutes(false); renderRouteModal(); }); });
    onEl("#cgV472DemoBtn", "click", function(){
      syncInputs();
      if (window.CG_DATA_TOOLS) {
        if (window.CG_DATA_TOOLS.hasDemo()) window.CG_DATA_TOOLS.clearDemo(true, false);
        else { window.CG_DATA_TOOLS.seedDemo(true, false); curState.dateIso = "2027-01-04"; }
      }
      calculateCurrentRoutes(false); renderRouteModal();
    });
    onEl("#cgV471CalcBtn", "click", function(){ syncInputs(); calculateCurrentRoutes(true); renderRouteModal(); });
    onEl("#cgV471SaveBtn", "click", function(){ syncInputs(); saveCurrentRoute(); });
    onEl("#cgV471PrintBtn", "click", function(){ syncInputs(); openRoutePdf(curState, null); });
    onEl("#cgV494SendAllDrvBtn", "click", function(){ syncInputs(); saveCurrentRoute(); if (window.CG_DRIVER_SYSTEM && window.CG_DRIVER_SYSTEM.pushAllVansToDrivers) window.CG_DRIVER_SYSTEM.pushAllVansToDrivers(curState); });
    onEl("#cgV473WaAllBtn", "click", function(){ syncInputs(); sendAllVansWhatsApp(curState); });

    onEl("#cgV473TogAllBtn", "click", function(){
      syncInputs();
      var shouldClose = inFocus || showFleetMap || curState.vans.some(function(v){ return v.expanded || v.showSketch; });
      if (shouldClose) {
        focusedVanIdx = -1; showFleetMap = false;
        curState.vans.forEach(function(v){ v.expanded = false; v.showSketch = false; });
      } else {
        curState.vans.forEach(function(v){ v.expanded = true; });
      }
      renderRouteModal();
    });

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
        var act = b.getAttribute("data-act");
        if (act === "exitfocus") {
          focusedVanIdx = -1;
          curState.vans.forEach(function(x){ x.showSketch = false; });
          renderRouteModal();
          return;
        }
        var vi = parseInt(b.getAttribute("data-van"), 10), si = parseInt(b.getAttribute("data-idx"), 10), v = curState.vans[vi];
        if (!v) return;
        if (act === "savevan")  { saveCurrentRoute(); return; }
        if (act === "senddrv")  { saveCurrentRoute(); if (window.CG_DRIVER_SYSTEM && window.CG_DRIVER_SYSTEM.pushVanToDriver) window.CG_DRIVER_SYSTEM.pushVanToDriver(v, vi, curState); return; }
        if (act === "viewdrvlive") { if (window.CG_DRIVER_SYSTEM && window.CG_DRIVER_SYSTEM.openLiveRouteViewer) window.CG_DRIVER_SYSTEM.openLiveRouteViewer(vi); return; }
        if (act === "toggle")   { v.expanded = !v.expanded; renderRouteModal(); return; }
        if (act === "sketch")   {
          if (focusedVanIdx === vi && v.showSketch) {
            focusedVanIdx = -1; v.showSketch = false;
          } else {
            focusedVanIdx = vi; showFleetMap = false;
            curState.vans.forEach(function(x, i){ x.showSketch = (i === vi); });
          }
          renderRouteModal();
          return;
        }
        if (act === "mapview")  { v.mapView = (v.mapView === "berlin") ? "zoom" : "berlin"; renderRouteModal(); return; }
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
          focusedVanIdx = -1;
          curState.mode = r.mode || "pickup"; curState.dateIso = r.dateIso; curState.routeName = r.routeName || "";
          curState.startAddr = r.startAddr || ""; curState.endAddr = r.endAddr || DEFAULT_END;
          curState.timeStart = r.timeStart || curState.timeStart; curState.timeEnd = r.timeEnd || curState.timeEnd;
          curState.stopMin = r.stopMin || curState.stopMin; curState.waNumber = r.waNumber || curState.waNumber;
          if (typeof r.includePdfMap === "boolean") curState.includePdfMap = r.includePdfMap;
          curState.vans = (r.vans || []).map(function(x){ var cp = JSON.parse(JSON.stringify(x)); cp.expanded = false; cp.showSketch = false; cp.mapView = "zoom"; return cp; });
          routeDirty = false; renderRouteModal(); break;
        }
      });
    });
    ov.querySelectorAll("[data-scopy], [data-scopyrev]").forEach(function(b){
      b.addEventListener("click", function(){
        var isRev = b.hasAttribute("data-scopyrev"), id = b.getAttribute(isRev ? "data-scopyrev" : "data-scopy"), store = readStore();
        for (var i = 0; i < store.routes.length; i++) if (store.routes[i].id === id) {
          var r = store.routes[i];
          focusedVanIdx = -1;
          curState.mode = "delivery"; curState.dateIso = plusDaysIso(r.dateIso, 2);
          curState.routeName = r.routeName ? (r.routeName + " (Lieferung)") : "";
          curState.startAddr = isRev ? (r.endAddr || DEFAULT_END) : (r.startAddr || "");
          curState.endAddr   = isRev ? (r.startAddr || DEFAULT_END) : (r.endAddr || DEFAULT_END);
          curState.vans = (r.vans || []).map(function(x){ var cp = JSON.parse(JSON.stringify(x)); if (isRev && Array.isArray(cp.stops)) cp.stops.reverse(); cp.expanded = false; cp.showSketch = false; cp.mapView = "zoom"; return cp; });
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
      else if (focusedVanIdx >= 0 && curState) { focusedVanIdx = -1; curState.vans.forEach(function(v){ v.showSketch = false; }); renderRouteModal(); } else if (document.getElementById("cgV471RouteModal")) closeRouteModal();
    }
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ schedRoutes(); setTimeout(schedRoutes, 350); });
  else { schedRoutes(); setTimeout(schedRoutes, 350); }
})();