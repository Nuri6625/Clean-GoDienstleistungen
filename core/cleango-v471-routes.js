/* Clean&Go Berlin - v473 BIG Tourenplan-Suite (1-6 Wagen · ETA · Alles editierbar · 1 Tour = 1 PDF-Seite)
   - Sofort-Injektion ohne Verzoegerung (Terminbereich + unter "Angebot an Kunden senden" + Pin-Dock)
   - Designpassender Clean&Go Kalender & Fahrzeug-Select (Hell/Dunkel, DE/TR/EN, Desktop/S26/iPhone 13 Pro)
   - Eingeklappte Wagen-Karten (2x2 Raster bei 4 Wagen), Fahrer/Routenname/Start/Ziel/Stopps voll editierbar
   - Zeitraum & Stoppzeit (Standard 8 Min.) mit Live-ETA, Umsatz-Summe & Ueberlastungs-Warnung
   - WhatsApp einzeln oder alle Touren gesammelt (Standard-Nummer 0176 64379293, frei editierbar)
   - Jede Tour auf genau 1 bluetenweissen PDF-Seite (automatische Skalierung egal wie viele Termine) */
(function(){
  "use strict";
  if (window.__cgV473RoutesBigInit) return;
  window.__cgV473RoutesBigInit = true;
  window.__cgV472RoutesInit    = true;
  window.__cgV471RoutesInit    = true;

  var STORE_KEY     = "cg_v471_routes_v1";
  var DEMO_FLAG_KEY = "cg_v472_demo_seeded_v1";
  var DEFAULT_END   = "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde";
  var DEFAULT_END_COORD = [52.0886, 13.1645];
  var DEFAULT_WA_NO = "0176 64379293";

  /* ================= 1) MEHRSPRACHIGKEIT (DE / TR / EN) ================= */
  var I18N = {
    de: {
      openBtn: "\uD83D\uDE90 Tourenplan",
      title: "\uD83D\uDE90 Tourenplan",
      sub: "Automatische Gebiets-Aufteilung (1\u20134 Wagen, max. 6) \u00B7 ETA & 1-Seiten-PDF",
      tabPickup: "\uD83D\uDE90 Abholung",
      tabDelivery: "\uD83D\uDCE6 Lieferung",
      routeNameLbl: "Routenname",
      routeNamePh: "z.B. Montag Abhol-Tour Berlin",
      dayLbl: "Tour-Datum",
      vansLbl: "Fahrzeuge",
      vanOpts: [
        { v: "auto", l: "Auto (1\u20134 Wagen)" },
        { v: "1", l: "1 Wagen" },
        { v: "2", l: "2 Wagen" },
        { v: "3", l: "3 Wagen" },
        { v: "4", l: "4 Wagen (2 oben / 2 unten)" },
        { v: "5", l: "5 Wagen (max. 6)" },
        { v: "6", l: "6 Wagen (max. 6)" }
      ],
      timeStartLbl: "Zeitraum Start",
      timeEndLbl: "Zeitraum Ende",
      stopMinLbl: "Stoppzeit (Min.)",
      waGlobalLbl: "WhatsApp-Empf\u00E4nger (Standard)",
      startLbl: "Startpunkt (leer = Auto: 1. Kunde)",
      startPh: "Auto: 1. Kunde im Gebiet (oder Adresse eingeben)",
      endLbl: "Endpunkt (editierbar \u00B7 Standard Firma 37)",
      endPh: "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde",
      swapSeBtn: "\u21C4 Start & Ziel tauschen",
      incPinsLbl: "Offene Pin-Entw\u00FCrfe mit Adresse einbeziehen",
      calcBtn: "\u26A1 Route berechnen",
      saveBtn: "\uD83D\uDCBE Speichern", vanSaveBtn: "\uD83D\uDCBE Wagen speichern", dirtyBadge: "\u25CF Ungespeichert", savedBadge: "\u2713 Gespeichert",
      pdfAllBtn: "\uD83D\uDCC4 Alle als PDF",
      waAllBtn: "\uD83D\uDCAC Alle per WhatsApp",
      togAllOpen: "\u25BC Alle aufklappen",
      togAllClose: "\u25B2 Alle einklappen",
      vanWord: "Wagen",
      driverPh: "Fahrername eingeben...",
      vanTitlePh: "Tour-Name...",
      driverWaPh: "Fahrer-WA (leer = Standard)",
      stopsUnit: "Stopps",
      mapsBtn: "\uD83D\uDDFA\uFE0F Maps",
      waBtn: "\uD83D\uDCAC WhatsApp",
      pdfVanBtn: "\uD83D\uDCC4 PDF",
      addStopBtn: "+ Stopp hinzuf\u00FCgen",
      etaWarn: "\u26A0\uFE0F Tour endet nach dem gew\u00E4hlten Zeitraum \u2013 ggf. +1 Wagen w\u00E4hlen!",
      editStopTitle: "Stopp bearbeiten",
      fldCust: "Kunde", fldAddr: "Adresse", fldPhone: "Telefon", fldSlot: "Zeitfenster", fldScope: "Auftrag / Umfang", fldPrice: "Preis",
      applyBtn: "\u2705 \u00DCbernehmen", cancelBtn: "Abbrechen", delStopBtn: "\uD83D\uDDD1\uFE0F Entfernen",
      omwBtn: "\uD83D\uDCAC Gleich da",
      omwMsg: "Hallo {name}, Clean&Go Berlin ist in ca. 15\u201320 Minuten bei Ihnen. Bis gleich!",
      emptyDay: "Keine Termine f\u00FCr dieses Datum. W\u00E4hle im Kalender einen markierten Tag oder f\u00FCge manuell einen Stopp hinzu.",
      savedListTitle: "Gespeicherte Touren",
      savedNone: "Noch keine Tour gespeichert.",
      loadBtn: "\u00D6ffnen",
      copyDelivBtn: "\uD83D\uDD01 Als Lieferung (umgekehrt)",
      copySameBtn: "\uD83D\uDD01 Als Lieferung (1:1)",
      savedToast: "\u2705 Tourenplan gespeichert & synchronisiert!",
      copiedToast: "\uD83D\uDCE6 Als Liefer-Tour \u00FCbernommen!",
      calcedToast: "\u26A1 Touren & Zeitplan berechnet!",
      demoLoadBtn: "\uD83E\uDDEA Test-Termine Mo/Di laden",
      demoClearBtn: "\uD83D\uDDD1\uFE0F Test-Termine entfernen",
      demoLoadedMsg: "\u2705 14 Test-Termine f\u00FCr Montag & Dienstag geladen!",
      demoClearedMsg: "\uD83D\uDDD1\uFE0F Test-Termine entfernt.",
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
      pdfCols: { chk: "OK", no: "#", eta: "ETA", dist: "Bezirk / PLZ", cust: "Kunde", phone: "Telefon", addr: "Adresse", scope: "Auftrag / Preis" },
      pdfPrint: "\uD83D\uDDA8\uFE0F Drucken / PDF",
      pdfClose: "\u2715 Schlie\u00DFen",
      pdfA4: "\uD83D\uDCC4 A4 Quer",
      pdfMob: "\uD83D\uDCF1 Mobil Hoch"
    },
    tr: {
      openBtn: "\uD83D\uDE90 Rota Plan\u0131",
      title: "\uD83D\uDE90 Rota Plan\u0131",
      sub: "Otomatik b\u00F6lge da\u011F\u0131t\u0131m\u0131 (1\u20134 Ara\u00E7, maks. 6) \u00B7 ETA & 1 Sayfa PDF",
      tabPickup: "\uD83D\uDE90 Al\u0131m",
      tabDelivery: "\uD83D\uDCE6 Teslimat",
      routeNameLbl: "Rota Ad\u0131",
      routeNamePh: "\u00D6rn. Pazartesi Berlin Turu",
      dayLbl: "Tur Tarihi",
      vansLbl: "Ara\u00E7lar",
      vanOpts: [
        { v: "auto", l: "Otomatik (1\u20134 Ara\u00E7)" },
        { v: "1", l: "1 Ara\u00E7" },
        { v: "2", l: "2 Ara\u00E7" },
        { v: "3", l: "3 Ara\u00E7" },
        { v: "4", l: "4 Ara\u00E7 (2 \u00FCst / 2 alt)" },
        { v: "5", l: "5 Ara\u00E7 (maks. 6)" },
        { v: "6", l: "6 Ara\u00E7 (maks. 6)" }
      ],
      timeStartLbl: "Ba\u015Flang\u0131\u00E7 Saati",
      timeEndLbl: "Biti\u015F Saati",
      stopMinLbl: "Durak S\u00FCresi (Dk.)",
      waGlobalLbl: "WhatsApp Numaras\u0131 (Standart)",
      startLbl: "Ba\u015Flang\u0131\u00E7 (bo\u015F = Oto: 1. M\u00FC\u015Fteri)",
      startPh: "Otomatik: B\u00F6lgedeki 1. m\u00FC\u015Fteri",
      endLbl: "Biti\u015F Noktas\u0131 (d\u00FCzenlenebilir \u00B7 Firma 37)",
      endPh: "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde",
      swapSeBtn: "\u21C4 Ba\u015Flang\u0131\u00E7 & Biti\u015F De\u011Fi\u015Ftir",
      incPinsLbl: "Adresli a\u00E7\u0131k Pin taslaklar\u0131n\u0131 dahil et",
      calcBtn: "\u26A1 Rotay\u0131 Hesapla",
      saveBtn: "\uD83D\uDCBE Kaydet", vanSaveBtn: "\uD83D\uDCBE Arac\u0131 Kaydet", dirtyBadge: "\u25CF Kaydedilmedi", savedBadge: "\u2713 Kaydedildi",
      pdfAllBtn: "\uD83D\uDCC4 T\u00FCm\u00FC PDF",
      waAllBtn: "\uD83D\uDCAC T\u00FCm\u00FC WhatsApp",
      togAllOpen: "\u25BC T\u00FCm\u00FCn\u00FC A\u00E7",
      togAllClose: "\u25B2 T\u00FCm\u00FCn\u00FC Kapat",
      vanWord: "Ara\u00E7",
      driverPh: "\u015Eof\u00F6r ad\u0131...",
      vanTitlePh: "Tur ad\u0131...",
      driverWaPh: "\u015Eof\u00F6r WA (bo\u015F = Standart)",
      stopsUnit: "Durak",
      mapsBtn: "\uD83D\uDDFA\uFE0F Maps",
      waBtn: "\uD83D\uDCAC WhatsApp",
      pdfVanBtn: "\uD83D\uDCC4 PDF",
      addStopBtn: "+ Durak Ekle",
      etaWarn: "\u26A0\uFE0F Tur se\u00E7ilen s\u00FCreden uzun s\u00FCr\u00FCyor \u2013 +1 ara\u00E7 se\u00E7in!",
      editStopTitle: "Dura\u011F\u0131 D\u00FCzenle",
      fldCust: "M\u00FC\u015Fteri", fldAddr: "Adres", fldPhone: "Telefon", fldSlot: "Saat", fldScope: "Sipari\u015F", fldPrice: "Fiyat",
      applyBtn: "\u2705 Uygula", cancelBtn: "\u0130ptal", delStopBtn: "\uD83D\uDDD1\uFE0F Sil",
      omwBtn: "\uD83D\uDCAC Yolday\u0131z",
      omwMsg: "Merhaba {name}, Clean&Go Berlin yakla\u015F\u0131k 15\u201320 dakika i\u00E7inde adresinizde olacakt\u0131r.",
      emptyDay: "Bu tarih i\u00E7in randevu yok. Takvimden i\u015Faretli bir g\u00FCn se\u00E7in veya durak ekleyin.",
      savedListTitle: "Kay\u0131tl\u0131 Rotalar",
      savedNone: "Hen\u00FCz kay\u0131tl\u0131 rota yok.",
      loadBtn: "A\u00E7",
      copyDelivBtn: "\uD83D\uDD01 Teslimat (Ters Y\u00F6n)",
      copySameBtn: "\uD83D\uDD01 Teslimat (1:1)",
      savedToast: "\u2705 Rota plan\u0131 kaydedildi!",
      copiedToast: "\uD83D\uDCE6 Teslimat turuna aktar\u0131ld\u0131!",
      calcedToast: "\u26A1 Rotalar ve saatler hesapland\u0131!",
      demoLoadBtn: "\uD83E\uDDEA Test Randevular\u0131 Y\u00FCkle",
      demoClearBtn: "\uD83D\uDDD1\uFE0F Testleri Sil",
      demoLoadedMsg: "\u2705 Pazartesi & Sal\u0131 i\u00E7in 14 test randevusu y\u00FCklendi!",
      demoClearedMsg: "\uD83D\uDDD1\uFE0F Test randevular\u0131 silindi.",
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
      pdfCols: { chk: "OK", no: "#", eta: "Saat", dist: "B\u00F6lge / PLZ", cust: "M\u00FC\u015Fteri", phone: "Telefon", addr: "Adres", scope: "Sipari\u015F / Fiyat" },
      pdfPrint: "\uD83D\uDDA8\uFE0F Yazd\u0131r / PDF",
      pdfClose: "\u2715 Kapat",
      pdfA4: "\uD83D\uDCC4 A4 Yatay",
      pdfMob: "\uD83D\uDCF1 Mobil Dikey"
    },
    en: {
      openBtn: "\uD83D\uDE90 Route Plan",
      title: "\uD83D\uDE90 Route Plan",
      sub: "Automatic zone split (1\u20134 vans, max 6) \u00B7 Live ETA & 1-Page-per-Tour PDF",
      tabPickup: "\uD83D\uDE90 Pickup",
      tabDelivery: "\uD83D\uDCE6 Delivery",
      routeNameLbl: "Route Name",
      routeNamePh: "e.g. Monday Pickup Berlin",
      dayLbl: "Tour Date",
      vansLbl: "Vehicles",
      vanOpts: [
        { v: "auto", l: "Auto (1\u20134 Vans)" },
        { v: "1", l: "1 Van" },
        { v: "2", l: "2 Vans" },
        { v: "3", l: "3 Vans" },
        { v: "4", l: "4 Vans (2 top / 2 bottom)" },
        { v: "5", l: "5 Vans (max 6)" },
        { v: "6", l: "6 Vans (max 6)" }
      ],
      timeStartLbl: "Window Start",
      timeEndLbl: "Window End",
      stopMinLbl: "Stop Time (min)",
      waGlobalLbl: "WhatsApp Recipient (Default)",
      startLbl: "Start Point (empty = Auto: 1st stop)",
      startPh: "Auto: 1st stop in zone (or enter address)",
      endLbl: "End Point (editable \u00B7 Default Company 37)",
      endPh: "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde",
      swapSeBtn: "\u21C4 Swap Start & End",
      incPinsLbl: "Include open Pin drafts with address",
      calcBtn: "\u26A1 Calculate Routes",
      saveBtn: "\uD83D\uDCBE Save", vanSaveBtn: "\uD83D\uDCBE Save Van", dirtyBadge: "\u25CF Unsaved", savedBadge: "\u2713 Saved",
      pdfAllBtn: "\uD83D\uDCC4 All PDF",
      waAllBtn: "\uD83D\uDCAC All WhatsApp",
      togAllOpen: "\u25BC Expand All",
      togAllClose: "\u25B2 Collapse All",
      vanWord: "Van",
      driverPh: "Driver name...",
      vanTitlePh: "Tour name...",
      driverWaPh: "Driver WA (empty = Default)",
      stopsUnit: "Stops",
      mapsBtn: "\uD83D\uDDFA\uFE0F Maps",
      waBtn: "\uD83D\uDCAC WhatsApp",
      pdfVanBtn: "\uD83D\uDCC4 PDF",
      addStopBtn: "+ Add Stop",
      etaWarn: "\u26A0\uFE0F Tour exceeds time window \u2013 consider adding +1 van!",
      editStopTitle: "Edit Stop",
      fldCust: "Customer", fldAddr: "Address", fldPhone: "Phone", fldSlot: "Time Slot", fldScope: "Order / Scope", fldPrice: "Price",
      applyBtn: "\u2705 Apply", cancelBtn: "Cancel", delStopBtn: "\uD83D\uDDD1\uFE0F Delete",
      omwBtn: "\uD83D\uDCAC On the way",
      omwMsg: "Hello {name}, Clean&Go Berlin will arrive in approx. 15\u201320 minutes. See you soon!",
      emptyDay: "No appointments for this date. Pick a marked date in the calendar or add a stop manually.",
      savedListTitle: "Saved Routes",
      savedNone: "No saved routes yet.",
      loadBtn: "Open",
      copyDelivBtn: "\uD83D\uDD01 Copy Delivery (Reverse)",
      copySameBtn: "\uD83D\uDD01 Copy Delivery (1:1)",
      savedToast: "\u2705 Route plan saved & synced!",
      copiedToast: "\uD83D\uDCE6 Copied to Delivery!",
      calcedToast: "\u26A1 Routes & ETAs calculated!",
      demoLoadBtn: "\uD83E\uDDEA Load Mon/Tue Test Data",
      demoClearBtn: "\uD83D\uDDD1\uFE0F Remove Test Data",
      demoLoadedMsg: "\u2705 Loaded 14 test appointments for Mon & Tue!",
      demoClearedMsg: "\uD83D\uDDD1\uFE0F Test appointments removed.",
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
      pdfCols: { chk: "OK", no: "#", eta: "ETA", dist: "District / ZIP", cust: "Customer", phone: "Phone", addr: "Address", scope: "Order / Price" },
      pdfPrint: "\uD83D\uDDA8\uFE0F Print / PDF",
      pdfClose: "\u2715 Close",
      pdfA4: "\uD83D\uDCC4 A4 Landscape",
      pdfMob: "\uD83D\uDCF1 Mobile Portrait"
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

  /* ================= 2) DEMO-TERMINE MO 04.01. & DI 05.01.2027 ================= */
  var DEMO_APPTS = [
    { id: "demo_v472_mo_1", dateIso: "2027-01-04", slot: "09:00-11:00", includeTime: true, customer: "Dr. Thomas Weber (Test)", phone: "0176 41001122", whatsapp: "0176 41001122", address: "Kantstra\u00DFe 45, 10625 Berlin-Charlottenburg", apptType: "pickup", scopeText: "2 Perserteppiche \u00B7 9,50 m\u00B2", priceStr: "114,00 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_mo_2", dateIso: "2027-01-04", slot: "09:30-11:30", includeTime: true, customer: "Sabine Richter (Test)", phone: "0172 32004455", whatsapp: "0172 32004455", address: "Hauptstra\u00DFe 82, 12159 Berlin-Sch\u00F6neberg", apptType: "pickup", scopeText: "1 Wollteppich \u00B7 6,00 m\u00B2", priceStr: "72,00 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_mo_3", dateIso: "2027-01-04", slot: "10:00-12:00", includeTime: true, customer: "Mehmet Demir (Test)", phone: "0157 55118899", whatsapp: "0157 55118899", address: "Schlo\u00DFstra\u00DFe 30, 12163 Berlin-Steglitz", apptType: "pickup", scopeText: "3 Teppiche \u00B7 11,20 m\u00B2", priceStr: "123,20 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_mo_4", dateIso: "2027-01-04", slot: "11:00-13:00", includeTime: true, customer: "Familie Hoffmann (Test)", phone: "0170 88992233", whatsapp: "0170 88992233", address: "Clayallee 170, 14195 Berlin-Zehlendorf", apptType: "pickup", scopeText: "1 Seidenteppich \u00B7 4,80 m\u00B2", priceStr: "96,00 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_mo_5", dateIso: "2027-01-04", slot: "09:00-11:00", includeTime: true, customer: "Ayse Yilmaz (Test)", phone: "0176 77441100", whatsapp: "0176 77441100", address: "Frankfurter Allee 73, 10247 Berlin-Friedrichshain", apptType: "pickup", scopeText: "2 Teppiche \u00B7 8,40 m\u00B2", priceStr: "84,00 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_mo_6", dateIso: "2027-01-04", slot: "10:00-12:00", includeTime: true, customer: "Kanzlei Bergmann (Test)", phone: "030 61204410", whatsapp: "", address: "Oranienstra\u00DFe 164, 10969 Berlin-Kreuzberg", apptType: "pickup", scopeText: "4 L\u00E4ufer \u00B7 14,00 m\u00B2", priceStr: "154,00 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_mo_7", dateIso: "2027-01-04", slot: "11:00-13:00", includeTime: true, customer: "Hakan Kaya (Test)", phone: "0163 90223344", whatsapp: "0163 90223344", address: "Karl-Marx-Stra\u00DFe 112, 12043 Berlin-Neuk\u00F6lln", apptType: "pickup", scopeText: "2 Shaggy \u00B7 7,50 m\u00B2", priceStr: "82,50 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_mo_8", dateIso: "2027-01-04", slot: "12:00-14:00", includeTime: true, customer: "Petra Neumann (Test)", phone: "0174 22336677", whatsapp: "0174 22336677", address: "K\u00F6penicker Landstra\u00DFe 186, 12437 Berlin-Treptow", apptType: "pickup", scopeText: "2 Teppiche \u00B7 6,80 m\u00B2", priceStr: "68,00 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_di_1", dateIso: "2027-01-05", slot: "09:00-11:00", includeTime: true, customer: "Fatma Arslan (Test)", phone: "0176 50112233", whatsapp: "0176 50112233", address: "M\u00FCllerstra\u00DFe 62, 13349 Berlin-Wedding", apptType: "pickup", scopeText: "2 Teppiche \u00B7 8,00 m\u00B2", priceStr: "80,00 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_di_2", dateIso: "2027-01-05", slot: "10:00-12:00", includeTime: true, customer: "Markus Klein (Test)", phone: "0171 66778800", whatsapp: "0171 66778800", address: "Turmstra\u00DFe 38, 10551 Berlin-Moabit", apptType: "pickup", scopeText: "1 Berber \u00B7 6,20 m\u00B2", priceStr: "74,40 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_di_3", dateIso: "2027-01-05", slot: "11:00-13:00", includeTime: true, customer: "Atelier Krone (Test)", phone: "030 88219900", whatsapp: "", address: "Kurf\u00FCrstendamm 182, 10707 Berlin-Wilmersdorf", apptType: "pickup", scopeText: "3 Orientteppiche \u00B7 12,50 m\u00B2", priceStr: "162,50 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_di_4", dateIso: "2027-01-05", slot: "09:30-11:30", includeTime: true, customer: "Julia Schneider (Test)", phone: "0152 33445566", whatsapp: "0152 33445566", address: "Sch\u00F6nhauser Allee 94, 10439 Berlin-Prenzlauer Berg", apptType: "pickup", scopeText: "2 Teppiche \u00B7 7,00 m\u00B2", priceStr: "70,00 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_di_5", dateIso: "2027-01-05", slot: "10:30-12:30", includeTime: true, customer: "Kemal \u00D6zt\u00FCrk (Test)", phone: "0176 81223399", whatsapp: "0176 81223399", address: "M\u00F6llendorffstra\u00DFe 48, 10367 Berlin-Lichtenberg", apptType: "pickup", scopeText: "2 Teppiche \u00B7 9,00 m\u00B2", priceStr: "90,00 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_di_6", dateIso: "2027-01-05", slot: "12:00-14:00", includeTime: true, customer: "Kita Sonnenschein (Test)", phone: "030 60442211", whatsapp: "", address: "Britzer Damm 90, 12347 Berlin-Britz", apptType: "pickup", scopeText: "4 Spielteppiche \u00B7 16,00 m\u00B2", priceStr: "136,00 \u20AC", done: false, cgDemo472: true }
  ];

  function hasDemoAppointments(){
    var all = readAllAppointments();
    for (var i = 0; i < all.length; i++) if (all[i].cgDemo472 || String(all[i].id || "").indexOf("demo_v472_") === 0) return true;
    return false;
  }
  function seedDemoAppointments(showFeedback){
    ["cg_v338_appointments_v1", "cg_v337_appointments_v1", "cg_v336_local_appointments_v1"].forEach(function(k){
      try {
        var raw = localStorage.getItem(k);
        var arr = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(arr)) arr = [];
        var seen = {};
        for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].id) seen[arr[i].id] = true;
        var added = false;
        for (var d = 0; d < DEMO_APPTS.length; d++) {
          if (!seen[DEMO_APPTS[d].id]) { arr.push(JSON.parse(JSON.stringify(DEMO_APPTS[d]))); added = true; }
        }
        if (added || !raw) localStorage.setItem(k, JSON.stringify(arr));
      } catch (_) {}
    });
    try { localStorage.setItem(DEMO_FLAG_KEY, "1"); } catch (_) {}
    if (showFeedback) toast(T().demoLoadedMsg);
  }
  function clearDemoAppointments(showFeedback){
    ["cg_v338_appointments_v1", "cg_v337_appointments_v1", "cg_v336_local_appointments_v1"].forEach(function(k){
      try {
        var raw = localStorage.getItem(k);
        if (!raw) return;
        var arr = JSON.parse(raw);
        if (!Array.isArray(arr)) return;
        localStorage.setItem(k, JSON.stringify(arr.filter(function(x){ return x && !x.cgDemo472 && String(x.id || "").indexOf("demo_v472_") !== 0; })));
      } catch (_) {}
    });
    try { localStorage.setItem(DEMO_FLAG_KEY, "cleared"); } catch (_) {}
    if (showFeedback) toast(T().demoClearedMsg);
  }

  /* ================= 3) BERLIN GEO-ENGINE + K-WAGEN-CLUSTERING (1..6 WAGEN) ================= */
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

  function geoFromAddress(addr){
    var s = String(addr || "").trim();
    var m = s.match(/\b(\d{5})\b/);
    if (m && ZIP3_GEO[m[1].slice(0, 3)]) {
      var hit = ZIP3_GEO[m[1].slice(0, 3)];
      var sub = parseInt(m[1].slice(3), 10) || 0;
      return { zip: m[1], district: hit.n, lat: hit.lat + ((sub % 10) - 4.5) * 0.0020, lon: hit.lon + (Math.floor(sub / 10) - 4.5) * 0.0028 };
    }
    for (var i = 0; i < NAME_GEO.length; i++) if (NAME_GEO[i][0].test(s)) return { zip: m ? m[1] : "", district: NAME_GEO[i][1], lat: NAME_GEO[i][2], lon: NAME_GEO[i][3] };
    return { zip: m ? m[1] : "", district: "Berlin", lat: 52.5050, lon: 13.3900 };
  }
  function distKm(a, b){
    var dLat = (a[0] - b[0]) * 111.0;
    var dLon = (a[1] - b[1]) * 67.6;
    return Math.sqrt(dLat * dLat + dLon * dLon);
  }
  function roadKm(a, b){ return distKm(a, b) * 1.26; }
  function travelMins(km){
    // Realistische Fahrzeit: Stadtverkehr ~24 km/h, laengere Umland-Strecke (Richtung Luckenwalde) ~58 km/h
    if (km <= 14) return Math.max(4, Math.round((km / 24) * 60));
    return Math.round((14 / 24) * 60 + ((km - 14) / 58) * 60);
  }

  function optimizeVanStops(stops, startCoord, endCoord){
    if (stops.length <= 1) return stops.slice();
    var pool = stops.slice(), ord = [], cur = startCoord;
    if (!cur) {
      var farIdx = 0, farDist = -1;
      for (var f = 0; f < pool.length; f++) {
        var df = distKm([pool[f].lat, pool[f].lon], endCoord);
        if (df > farDist) { farDist = df; farIdx = f; }
      }
      var firstStop = pool.splice(farIdx, 1)[0];
      ord.push(firstStop);
      cur = [firstStop.lat, firstStop.lon];
    }
    while (pool.length) {
      var bestIdx = 0, bestScore = Infinity;
      for (var i = 0; i < pool.length; i++) {
        var c = [pool[i].lat, pool[i].lon];
        var sc = distKm(cur, c);
        if (pool.length > 1) sc -= distKm(c, endCoord) * 0.14;
        if (sc < bestScore) { bestScore = sc; bestIdx = i; }
      }
      var picked = pool.splice(bestIdx, 1)[0];
      ord.push(picked);
      cur = [picked.lat, picked.lon];
    }
    function totalLen(arr){
      var sum = startCoord ? distKm(startCoord, [arr[0].lat, arr[0].lon]) : 0;
      for (var k = 0; k < arr.length - 1; k++) sum += distKm([arr[k].lat, arr[k].lon], [arr[k + 1].lat, arr[k + 1].lon]);
      sum += distKm([arr[arr.length - 1].lat, arr[arr.length - 1].lon], endCoord);
      return sum;
    }
    var improved = true, guard = 0;
    while (improved && guard < 40) {
      improved = false; guard++;
      var baseLen = totalLen(ord);
      for (var i = 0; i < ord.length - 1; i++) {
        for (var j = i + 1; j < ord.length; j++) {
          var cand = ord.slice(0, i).concat(ord.slice(i, j + 1).reverse(), ord.slice(j + 1));
          var cLen = totalLen(cand);
          if (cLen + 0.05 < baseLen) { ord = cand; baseLen = cLen; improved = true; }
        }
      }
    }
    return ord;
  }

  /* Allgemeiner K-Gebiete-Splitter fuer 1 bis 6 Wagen (K-Means + Balance + West->Ost Sortierung) */
  function splitIntoKZones(stops, k){
    k = Math.max(1, Math.min(6, k));
    if (k === 1 || stops.length <= 1) {
      var res1 = [stops.slice()];
      while (res1.length < k) res1.push([]);
      return res1;
    }
    var useK = Math.min(k, stops.length);
    var sorted = stops.slice().sort(function(a, b){ return (a.lon - b.lon) || (b.lat - a.lat); });

    // Initiale Zentren gleichmaessig ueber West-Ost-Verteilung
    var centers = [];
    for (var c = 0; c < useK; c++) {
      var idx = Math.min(sorted.length - 1, Math.floor((c + 0.5) * sorted.length / useK));
      centers.push([sorted[idx].lat, sorted[idx].lon]);
    }

    var groups = [];
    for (var it = 0; it < 5; it++) {
      groups = [];
      for (var g = 0; g < useK; g++) groups.push([]);
      for (var s = 0; s < stops.length; s++) {
        var pt = [stops[s].lat, stops[s].lon];
        var bestG = 0, bestD = Infinity;
        for (var j = 0; j < useK; j++) {
          var d = distKm(pt, centers[j]);
          if (d < bestD) { bestD = d; bestG = j; }
        }
        groups[bestG].push(stops[s]);
      }
      for (var j2 = 0; j2 < useK; j2++) {
        if (!groups[j2].length) continue;
        var sLat = 0, sLon = 0;
        for (var m = 0; m < groups[j2].length; m++) { sLat += groups[j2][m].lat; sLon += groups[j2][m].lon; }
        centers[j2] = [sLat / groups[j2].length, sLon / groups[j2].length];
      }
    }

    // Leere Gruppen auffuellen & extreme Ungleichgewichte abbauen
    var maxAllowed = Math.max(2, Math.ceil(stops.length / useK) + 1);
    for (var pass = 0; pass < 8; pass++) {
      groups.sort(function(a, b){ return b.length - a.length; });
      if (groups[0].length <= maxAllowed && groups[useK - 1].length > 0) break;
      var big = groups[0], small = groups[useK - 1];
      if (big.length <= 1) break;
      var targetC = small.length
        ? [small.reduce(function(a,x){return a+x.lat;},0)/small.length, small.reduce(function(a,x){return a+x.lon;},0)/small.length]
        : [big[big.length - 1].lat, big[big.length - 1].lon];
      big.sort(function(a, b){ return distKm([a.lat, a.lon], targetC) - distKm([b.lat, b.lon], targetC); });
      small.push(big.shift());
    }

    // Gebiete geografisch von West nach Ost sortieren (Wagen 1 = West ... Wagen K = Ost)
    groups.sort(function(a, b){
      var lonA = a.length ? a.reduce(function(s, x){ return s + x.lon; }, 0) / a.length : 99;
      var lonB = b.length ? b.reduce(function(s, x){ return s + x.lon; }, 0) / b.length : 99;
      return lonA - lonB;
    });
    while (groups.length < k) groups.push([]);
    return groups;
  }

  /* ================= 4) ZEITRAUM, ETA & UMSATZ-BERECHNUNG ================= */
  function parseTimeMin(hm){
    var m = String(hm || "08:30").match(/(\d{1,2}):(\d{2})/);
    if (!m) return 510;
    return Math.min(1439, Math.max(0, parseInt(m[1], 10) * 60 + parseInt(m[2], 10)));
  }
  function fmtTimeMin(totalMin){
    var m = ((Math.round(totalMin) % 1440) + 1440) % 1440;
    return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  }
  function parseEuro(priceStr){
    var s = String(priceStr || "").replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3})/g, "").replace(",", ".");
    var n = parseFloat(s);
    return isNaN(n) ? 0 : n;
  }
  function fmtEuro(n){
    return n.toFixed(2).replace(".", ",") + " \u20AC";
  }

  function computeVanSchedule(van, state){
    var startMin = parseTimeMin(state.timeStart || "08:30");
    var limitMin = parseTimeMin(state.timeEnd || "17:00");
    var stopMin  = Math.max(1, Math.min(90, parseInt(state.stopMin, 10) || 8));
    var sStr = cleanAddr(van.startAddr || state.startAddr);
    var eStr = cleanAddr(van.endAddr || state.endAddr) || DEFAULT_END;
    var sCoord = sStr ? [geoFromAddress(sStr).lat, geoFromAddress(sStr).lon] : null;
    var eCoord = [geoFromAddress(eStr).lat, geoFromAddress(eStr).lon];

    var curMin = startMin;
    var totalKm = 0;
    var totalEuro = 0;
    var stopEtas = [];

    for (var i = 0; i < van.stops.length; i++) {
      var st = van.stops[i];
      var pt = [st.lat, st.lon];
      if (i === 0) {
        if (sCoord) {
          var k0 = roadKm(sCoord, pt);
          totalKm += k0;
          curMin += travelMins(k0);
        }
      } else {
        var prevPt = [van.stops[i - 1].lat, van.stops[i - 1].lon];
        var ki = roadKm(prevPt, pt);
        totalKm += ki;
        curMin += travelMins(ki);
      }
      var arrMin = curMin;
      var depMin = arrMin + stopMin;
      curMin = depMin;
      stopEtas.push({ arr: fmtTimeMin(arrMin), dep: fmtTimeMin(depMin), arrMin: arrMin, depMin: depMin });
      totalEuro += parseEuro(st.price);
    }

    var endArrMin = curMin;
    if (van.stops.length) {
      var lastPt = [van.stops[van.stops.length - 1].lat, van.stops[van.stops.length - 1].lon];
      var kEnd = roadKm(lastPt, eCoord);
      totalKm += kEnd;
      endArrMin = curMin + travelMins(kEnd);
    }

    return {
      km: Math.round(totalKm),
      euro: totalEuro,
      startTime: fmtTimeMin(startMin),
      endTime: fmtTimeMin(endArrMin),
      durMin: Math.max(0, endArrMin - startMin),
      overLimit: van.stops.length > 0 && endArrMin > limitMin,
      stopEtas: stopEtas,
      effectiveStart: sStr || (van.stops.length ? (van.stops[0].address + " (1. Stopp)") : "\u2014"),
      effectiveEnd: eStr
    };
  }

  /* ================= 5) SPEICHER & TERMINE ================= */
  function cleanAddr(a){
    var s = String(a || "").replace(/\s+/g, " ").trim();
    return (!s || s === "\u2014" || s === "-" || s.length < 3) ? "" : s;
  }
  function sanitizeWaNumber(raw){
    var d = String(raw || DEFAULT_WA_NO).replace(/[^\d+]/g, "");
    if (!d) d = DEFAULT_WA_NO.replace(/[^\d]/g, "");
    if (d.indexOf("+") === 0) d = d.slice(1);
    else if (d.indexOf("00") === 0) d = d.slice(2);
    else if (d.indexOf("0") === 0) d = "49" + d.slice(1);
    return d;
  }
  function readStore(){
    var def = {
      startAddr: "", endAddr: DEFAULT_END, vanMode: "auto",
      timeStart: "08:30", timeEnd: "17:00", stopMin: 8,
      waNumber: DEFAULT_WA_NO, drivers: ["", "", "", "", "", ""], routes: []
    };
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return def;
      var o = JSON.parse(raw);
      if (!o || typeof o !== "object") return def;
      return {
        startAddr: o.startAddr || "",
        endAddr: o.endAddr || DEFAULT_END,
        vanMode: o.vanMode || "auto",
        timeStart: o.timeStart || "08:30",
        timeEnd: o.timeEnd || "17:00",
        stopMin: parseInt(o.stopMin, 10) || 8,
        waNumber: o.waNumber || DEFAULT_WA_NO,
        drivers: Array.isArray(o.drivers) ? o.drivers : def.drivers,
        routes: Array.isArray(o.routes) ? o.routes : []
      };
    } catch (_) { return def; }
  }
  function writeStore(st){
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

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

  function readAllAppointments(){
    var out = [], seen = {};
    ["cg_v338_appointments_v1", "cg_v337_appointments_v1", "cg_v336_local_appointments_v1"].forEach(function(k){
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
          id: "pin_" + (s.id || i), customer: String(s.name || s.customerName || ("Pin #" + (i + 1))).trim(),
          phone: String(s.phone || s.whatsapp || "").trim(), address: addr, slot: "",
          scope: String(s.scopeText || s.service || "Pin").trim(), price: String(s.priceStr || "").trim(),
          zip: g.zip, district: g.district, lat: g.lat, lon: g.lon
        });
      }
    } catch (_) {}
    return out;
  }
  function getStopsForDate(dateIso, includePins){
    var appts = readAllAppointments(), out = [], seen = {};
    for (var i = 0; i < appts.length; i++) {
      var a = appts[i];
      if (String(a.dateIso || a.date || "").slice(0, 10) !== dateIso) continue;
      var addr = cleanAddr(a.address);
      if (!addr) continue;
      var g = geoFromAddress(addr);
      var sig = (String(a.customer || "") + "|" + addr).toLowerCase();
      if (seen[sig]) continue;
      seen[sig] = true;
      out.push({
        id: String(a.id || ("ap_" + i)), customer: String(a.customer || "Kunde").trim(),
        phone: String(a.phone || a.whatsapp || "").trim(), address: addr, slot: String(a.slot || "").trim(),
        scope: [a.apptType, a.scopeText].filter(Boolean).join(" \u00B7 "), price: String(a.priceStr || "").trim(),
        zip: g.zip, district: g.district, lat: g.lat, lon: g.lon
      });
    }
    if (includePins) {
      readPinDraftStops().forEach(function(p){
        var ps = (p.customer + "|" + p.address).toLowerCase();
        if (!seen[ps]) { seen[ps] = true; out.push(p); }
      });
    }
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

  /* ================= 6) MAPS, WHATSAPP (EINZELN & ALLE) & 1-SEITEN-PDF ================= */
  function formatFullAddr(a){
    var s = cleanAddr(a);
    if (!s) return "";
    return /berlin|luckenwalde|potsdam|teltow|\b\d{5}\b/i.test(s) ? s : (s + ", Berlin");
  }
  function buildMapsUrl(van, state){
    if (!van.stops.length) return "";
    var customStart = formatFullAddr(van.startAddr || state.startAddr);
    var dest = formatFullAddr(van.endAddr || state.endAddr) || DEFAULT_END;
    var origin = customStart || formatFullAddr(van.stops[0].address);
    var wpList = customStart ? van.stops.slice(0, 9) : van.stops.slice(1, 10);
    var wps = wpList.map(function(st){ return formatFullAddr(st.address); }).join("|");
    return "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(origin) +
      "&destination=" + encodeURIComponent(dest) +
      (wps ? ("&waypoints=" + encodeURIComponent(wps)) : "") + "&travelmode=driving";
  }
  function openVanMaps(van, state){
    var url = buildMapsUrl(van, state);
    if (url) try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }
  function openSingleStopMaps(addr){
    var q = formatFullAddr(addr);
    if (!q) return;
    var url = /iPhone|iPad|iPod/i.test(navigator.userAgent || "")
      ? ("https://maps.apple.com/?q=" + encodeURIComponent(q))
      : ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q));
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }
  function sendCustomerOmw(st){
    var num = sanitizeWaNumber(st.phone);
    var msg = T().omwMsg.replace("{name}", st.customer || "");
    var url = "https://wa.me/" + (st.phone ? num : "") + "?text=" + encodeURIComponent(msg);
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }

  function buildVanWaText(van, idx, state){
    var tr = T();
    var sch = computeVanSchedule(van, state);
    var title = van.title || (tr.vanWord + " " + (idx + 1));
    var modeTxt = state.mode === "delivery" ? tr.tabDelivery : tr.tabPickup;
    var lines = [
      "*" + title + (van.driver ? (" (" + van.driver + ")") : "") + " \u2013 " + modeTxt + " (" + fmtDateDe(state.dateIso) + ")*",
      (state.routeName ? (state.routeName + "\n") : "") +
      "\u23F0 " + sch.startTime + " \u2013 " + sch.endTime + " (~" + sch.km + " km \u00B7 " + van.stops.length + " " + tr.stopsUnit + (sch.euro ? (" \u00B7 " + fmtEuro(sch.euro)) : "") + ")",
      tr.startTag + ": " + sch.effectiveStart,
      ""
    ];
    for (var i = 0; i < van.stops.length; i++) {
      var st = van.stops[i], eta = sch.stopEtas[i];
      lines.push((i + 1) + ". [" + eta.arr + "] *" + st.customer + "*" + (st.slot ? (" (" + st.slot + ")") : ""));
      lines.push("   " + st.address + (st.phone ? (" \u00B7 Tel: " + st.phone) : ""));
      if (st.scope || st.price) lines.push("   " + [st.scope, st.price].filter(Boolean).join(" \u00B7 "));
    }
    lines.push("");
    lines.push("\uD83C\uDFC1 " + tr.endTag + ": " + sch.effectiveEnd);
    lines.push("Maps: " + buildMapsUrl(van, state));
    return lines.join("\n");
  }
  function sendVanWhatsApp(van, idx, state){
    if (!van.stops.length) return;
    var phone = sanitizeWaNumber(van.driverPhone || state.waNumber || DEFAULT_WA_NO);
    var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(buildVanWaText(van, idx, state));
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }
  function sendAllVansWhatsApp(state){
    var parts = [];
    for (var i = 0; i < state.vans.length; i++) {
      if (state.vans[i].stops.length) parts.push(buildVanWaText(state.vans[i], i, state));
    }
    if (!parts.length) return;
    var phone = sanitizeWaNumber(state.waNumber || DEFAULT_WA_NO);
    var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(parts.join("\n\n━━━━━━━━━━━━━━━━\n\n"));
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }

  /* BLUETENWEISSES PDF — JEDE TOUR GARANTIERT AUF EXAKT 1 SEITE (AUTO-FIT EGAL WIE VIELE TERMINE!) */
  function openPdfFallbackDialog(htmlDoc){
    var dlg = document.getElementById("cgV472PdfDlg");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "cgV472PdfDlg";
      dlg.style.cssText = "padding:0;border:none;border-radius:12px;width:min(96vw,1240px);height:min(92vh,860px);max-width:none;max-height:none;background:#ffffff;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.45)";
      dlg.innerHTML = '<iframe id="cgV472PdfFrame" style="width:100%;height:100%;border:0;display:block;background:#fff"></iframe>';
      document.body.appendChild(dlg);
      window.addEventListener("message", function(ev){
        if (ev && ev.data === "cg_v472_close_pdf") { try { if (dlg.open) dlg.close(); } catch (_) {} dlg.removeAttribute("open"); }
      });
      dlg.addEventListener("click", function(e){ if (e.target === dlg) { try { dlg.close(); } catch (_) {} } });
    }
    var fr = dlg.querySelector("#cgV472PdfFrame");
    if (fr) fr.srcdoc = htmlDoc;
    try { if (typeof dlg.showModal === "function") { if (dlg.open) dlg.close(); dlg.showModal(); return; } } catch (_) {}
    dlg.setAttribute("open", "");
  }

  function openRoutePdf(state, onlyIdx){
    var tr = T();
    var modeTxt = state.mode === "delivery" ? tr.tabDelivery : tr.tabPickup;
    var list = [];
    for (var i = 0; i < state.vans.length; i++) {
      if ((onlyIdx === null || onlyIdx === i) && state.vans[i].stops.length) {
        list.push({ van: state.vans[i], idx: i });
      }
    }
    if (!list.length) return;

    var sheetsHtml = list.map(function(entry, sIdx){
      var v = entry.van, sch = computeVanSchedule(v, state);
      var title = v.title || (tr.vanWord + " " + (entry.idx + 1));
      var dists = [];
      v.stops.forEach(function(s){ if (s.district && dists.indexOf(s.district) === -1) dists.push(s.district); });
      var denseCls = v.stops.length >= 16 ? " is-xdense" : (v.stops.length >= 10 ? " is-dense" : "");

      var rows = v.stops.map(function(st, i){
        var eta = sch.stopEtas[i];
        return '<tr>' +
          '<td data-mlbl="' + esc(tr.pdfCols.chk) + '"><span class="chk-box"></span></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.no) + '"><b>' + (i + 1) + '</b></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.eta) + '"><b>' + esc(eta.arr) + '</b>' + (st.slot ? ('<br><small>' + esc(st.slot) + '</small>') : '') + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.dist) + '"><span class="dpill">' + esc(st.district + (st.zip ? (' \u00B7 ' + st.zip) : '')) + '</span></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.cust) + '"><b>' + esc(st.customer) + '</b></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.phone) + '">' + esc(st.phone || "\u2014") + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.addr) + '">' + esc(st.address) + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.scope) + '">' + esc([st.scope, st.price].filter(Boolean).join(" \u00B7 ") || "\u2014") + '</td>' +
        '</tr>';
      }).join("");

      return '<section class="paper van-page' + denseCls + (sIdx > 0 ? ' has-break' : '') + '">' +
        '<div class="van-inner">' +
          '<header class="p-head">' +
            '<div class="brand">' +
              '<h1>' + esc(title) + (v.driver ? (' \u00B7 \uD83D\uDC64 ' + esc(v.driver)) : '') + (state.routeName ? (' \u2013 ' + esc(state.routeName)) : '') + '</h1>' +
              '<p>' + esc(tr.pdfSub) + '</p>' +
            '</div>' +
            '<div class="meta">' +
              '<span class="chip is-day">' + esc(modeTxt) + ' \u00B7 ' + esc(fmtDateDe(state.dateIso)) + '</span>' +
              '<span class="chip">\u23F0 ' + esc(sch.startTime) + ' \u2013 ' + esc(sch.endTime) + ' (' + state.stopMin + 'm/Stopp)</span>' +
              '<span class="chip">' + v.stops.length + ' ' + esc(tr.stopsUnit) + ' \u00B7 ~' + sch.km + ' km' + (sch.euro ? (' \u00B7 ' + esc(fmtEuro(sch.euro))) : '') + '</span>' +
            '</div>' +
          '</header>' +
          '<div class="route-info">' +
            '<div><b>' + esc(tr.startTag) + ':</b> ' + esc(sch.effectiveStart) + '</div>' +
            '<div><b>Tour:</b> ' + esc(dists.join(" \u2192 ")) + '</div>' +
          '</div>' +
          '<div class="p-body">' +
            '<table><thead><tr>' +
              '<th>' + esc(tr.pdfCols.chk) + '</th><th>' + esc(tr.pdfCols.no) + '</th><th>' + esc(tr.pdfCols.eta) + '</th>' +
              '<th>' + esc(tr.pdfCols.dist) + '</th><th>' + esc(tr.pdfCols.cust) + '</th><th>' + esc(tr.pdfCols.phone) + '</th>' +
              '<th>' + esc(tr.pdfCols.addr) + '</th><th>' + esc(tr.pdfCols.scope) + '</th>' +
            '</tr></thead><tbody>' + rows + '</tbody></table>' +
          '</div>' +
          '<footer class="p-foot">' +
            '<div>\uD83C\uDFC1 <b>' + esc(tr.endTag) + ':</b> ' + esc(sch.effectiveEnd) + '</div>' +
            '<div class="stand">Seite ' + (sIdx + 1) + ' / ' + list.length + ' \u00B7 Clean&amp;Go Berlin</div>' +
          '</footer>' +
        '</div>' +
      '</section>';
    }).join("");

    var htmlDoc = '<!doctype html><html lang="' + getLang() + '" data-theme="light"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(tr.pdfDocTitle) + '</title><style>' +
      '*{box-sizing:border-box;margin:0;padding:0}' +
      ':root,html,body{background:#e2e8f0;color:#0f172a;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
      '.ctrl-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:8px 12px;background:#fff;border-bottom:1.5px solid #cbd5e1}' +
      '.pv-tag{padding:4px 10px;border-radius:999px;background:#e0f2fe;border:1px solid #2CA4BE;color:#0c4a6e;font-size:.72rem;font-weight:800}' +
      '.ctrl-acts{display:flex;gap:6px;flex-wrap:wrap}' +
      '.btn{height:32px;padding:0 12px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:.76rem;font-weight:800;cursor:pointer}' +
      '.btn.is-pri{background:#0e7490;border-color:#0e7490;color:#fff}.btn.is-tog{background:#e0f2fe;border-color:#2CA4BE;color:#0c4a6e}' +
      '.desk{padding:12px 10px 24px;overflow-x:auto}' +
      '.paper{width:281mm;max-width:100%;margin:0 auto 14px auto;background:#fff;border-radius:10px;border:1px solid #cbd5e1;box-shadow:0 8px 24px rgba(15,23,42,.10);overflow:hidden}' +
      '.p-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:10px 13px;border-bottom:2px solid #2CA4BE}' +
      '.brand h1{font-size:15px;font-weight:900}.brand p{font-size:10px;color:#475569;margin-top:2px}' +
      '.meta{display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end}' +
      '.chip{padding:2.5px 8px;border-radius:999px;background:#f1f5f9;border:1px solid #cbd5e1;font-size:10px;font-weight:800;white-space:nowrap}' +
      '.chip.is-day{background:#0f172a;border-color:#0f172a;color:#fff}' +
      '.route-info{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:6px 13px;background:#f8fafc;border-bottom:1px solid #e2e8f0;font-size:10.6px;color:#334155}' +
      '.p-body{padding:8px 13px}table{width:100%;border-collapse:collapse;font-size:11px}' +
      'th{padding:5px 5px;background:#f1f5f9;color:#0c4a6e;font-size:9.4px;text-transform:uppercase;text-align:left;border-bottom:1.5px solid #2CA4BE}' +
      'td{padding:5.5px 5px;border-bottom:1px solid #e2e8f0;vertical-align:top}' +
      '.paper.is-dense table{font-size:9.8px}.paper.is-dense td{padding:3.5px 4px}' +
      '.paper.is-xdense table{font-size:8.6px}.paper.is-xdense td{padding:2.2px 3.5px}' +
      '.chk-box{display:inline-block;width:13px;height:13px;border:1.5px solid #0e7490;border-radius:3px}' +
      '.dpill{display:inline-block;padding:1.5px 6px;border-radius:999px;background:#e0f2fe;color:#0c4a6e;font-size:9.5px;font-weight:800;white-space:nowrap}' +
      '.p-foot{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:7px 13px;background:#f0fdf4;border-top:1.5px solid #86efac;font-size:10.8px;color:#166534}' +
      '.stand{font-size:9.8px;color:#64748b}' +
      'body.is-mob .paper{width:100%;max-width:720px}body.is-mob .p-head{flex-direction:column}' +
      'body.is-mob table,body.is-mob tbody{display:block;width:100%}body.is-mob thead{display:none}' +
      'body.is-mob tbody tr{display:flex;flex-direction:column;gap:1.5px;padding:7px 9px;margin-bottom:7px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;break-inside:avoid}' +
      'body.is-mob tbody td{display:flex;justify-content:space-between;gap:8px;padding:2.5px 0;border-bottom:1px dashed #e2e8f0;text-align:right;font-size:11px}' +
      'body.is-mob tbody td:last-child{border-bottom:none}body.is-mob tbody td::before{content:attr(data-mlbl);font-weight:800;font-size:9.5px;text-transform:uppercase;color:#0c4a6e;text-align:left;flex:0 0 auto}' +
      '@media print{' +
        ':root,html,body,.desk,.paper{background:#fff!important;box-shadow:none!important}' +
        '.ctrl-bar{display:none!important}.desk{padding:0!important;overflow:visible!important}' +
        '.paper{width:100%!important;max-width:none!important;border:none!important;border-radius:0!important;margin:0!important;break-inside:avoid!important;page-break-inside:avoid!important;break-after:page!important;page-break-after:always!important}' +
        '.paper:last-child{break-after:auto!important;page-break-after:auto!important}' +
      '}' +
      '</style><style id="cgV472PageRule"></style></head><body>' +
      '<div class="ctrl-bar">' +
        '<span class="pv-tag" id="cgV472PvTag"></span>' +
        '<div class="ctrl-acts">' +
          '<button type="button" class="btn is-tog" id="cgV472ModeBtn"></button>' +
          '<button type="button" class="btn is-pri" id="cgV472DoPrint">' + esc(tr.pdfPrint) + '</button>' +
          '<button type="button" class="btn" onclick="try{window.parent.postMessage(\'cg_v472_close_pdf\',\'*\')}catch(_){}try{window.close()}catch(_){}">' + esc(tr.pdfClose) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="desk">' + sheetsHtml + '</div>' +
      '<script>(function(){' +
        'var pr=document.getElementById("cgV472PageRule"),btn=document.getElementById("cgV472ModeBtn"),tag=document.getElementById("cgV472PvTag");' +
        'var lA4=' + JSON.stringify(tr.pdfA4) + ',lMob=' + JSON.stringify(tr.pdfMob) + ';' +
        'function fitPagesToOneSheet(){' +
          'var isMob=document.body.classList.contains("is-mob");' +
          'var maxH=isMob?980:695;' +
          'document.querySelectorAll(".van-page .van-inner").forEach(function(el){' +
            'el.style.zoom=""; el.style.transform="";' +
            'var h=el.scrollHeight;' +
            'if(h>maxH){ var sc=Math.max(0.54, (maxH/h)); el.style.zoom=sc.toFixed(3); }' +
          '});' +
        '}' +
        'function setMode(mob){' +
          'document.body.classList.toggle("is-mob",!!mob);' +
          'pr.textContent=mob?"@page{size:A4 portrait;margin:6mm}":"@page{size:A4 landscape;margin:6mm}";' +
          'btn.textContent=mob?lA4:lMob; tag.textContent=(mob?lMob:lA4)+" \u00B7 1 Tour = 1 Seite";' +
        '}' +
        'btn.addEventListener("click",function(){setMode(!document.body.classList.contains("is-mob"));});' +
        'document.getElementById("cgV472DoPrint").addEventListener("click",function(){fitPagesToOneSheet();setTimeout(function(){window.print();},60);});' +
        'window.addEventListener("beforeprint",fitPagesToOneSheet);' +
        'window.addEventListener("afterprint",function(){document.querySelectorAll(".van-page .van-inner").forEach(function(el){el.style.zoom="";});});' +
        'setMode((window.innerWidth||1024)<=860);' +
      '})();<' + '/script></body></html>';

    var w = null;
    try { w = window.open("", "_blank"); } catch (_) {}
    if (w && w.document) { w.document.open(); w.document.write(htmlDoc); w.document.close(); }
    else openPdfFallbackDialog(htmlDoc);
  }

  /* ================= 7) DESIGNPASSENDER KALENDER & FAHRZEUG-SELECT POPOVERS ================= */
  var activePop = null;
  function closePop(){
    if (activePop) { activePop.remove(); activePop = null; }
  }
  function mountPopNear(anchor, pop, widthPx){
    closePop();
    activePop = pop;
    pop.addEventListener("click", function(e){ e.stopPropagation(); });
    document.body.appendChild(pop);
    var r = anchor.getBoundingClientRect();
    var vw = window.innerWidth || 390, vh = window.innerHeight || 780;
    var w = Math.min(vw - 16, Math.max(widthPx || 236, Math.round(r.width)));
    var left = Math.min(Math.max(8, Math.round(r.left)), vw - w - 8);
    pop.style.width = w + "px";
    pop.style.left = left + "px";
    var ph = pop.scrollHeight || 250;
    var top = (vh - r.bottom - 10 >= ph) ? Math.round(r.bottom + 5) : Math.max(8, Math.round(r.top - ph - 5));
    pop.style.top = top + "px";
  }

  function openDateCalPop(anchor){
    var tr = T();
    var counts = getDateCountMap();
    var p = String(curState.dateIso || todayIso()).split("-");
    var vy = parseInt(p[0], 10) || 2027;
    var vm = (parseInt(p[1], 10) || 1) - 1;
    var tIso = todayIso();

    var pop = document.createElement("div");
    pop.className = "cg-v473-pop is-cal";

    function draw(){
      var firstDow = new Date(vy, vm, 1).getDay();
      var pad = firstDow === 0 ? 6 : firstDow - 1;
      var dim = new Date(vy, vm + 1, 0).getDate();
      var daysHtml = "";
      for (var k = 0; k < pad; k++) daysHtml += "<span></span>";
      for (var d = 1; d <= dim; d++) {
        var iso = vy + "-" + String(vm + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
        var cnt = counts[iso] || 0;
        daysHtml += '<button type="button" class="cg-v473-cd' + (iso === curState.dateIso ? ' is-sel' : '') + (iso === tIso ? ' is-tod' : '') + (cnt ? ' has-ap' : '') + '" data-d="' + iso + '">' + d + (cnt ? '<i>' + cnt + '</i>' : '') + '</button>';
      }
      pop.innerHTML =
        '<div class="cg-v473-chd">' +
          '<button type="button" class="cg-v473-cn" data-dir="-1">\u25C2</button>' +
          '<strong>' + esc(tr.calMonths[vm]) + ' ' + vy + '</strong>' +
          '<button type="button" class="cg-v473-cn" data-dir="1">\u25B8</button>' +
        '</div>' +
        '<div class="cg-v473-cwk">' + tr.calDays.map(function(x){ return '<span>' + esc(x) + '</span>'; }).join("") + '</div>' +
        '<div class="cg-v473-cgd">' + daysHtml + '</div>' +
        '<div class="cg-v473-cft"><button type="button" class="cg-v473-cbtn" data-d="' + tIso + '">' + esc(tr.calToday) + '</button></div>';

      pop.querySelectorAll("[data-dir]").forEach(function(b){
        b.addEventListener("click", function(){
          vm += parseInt(b.getAttribute("data-dir"), 10);
          if (vm < 0) { vm = 11; vy--; }
          if (vm > 11) { vm = 0; vy++; }
          draw();
        });
      });
      pop.querySelectorAll("[data-d]").forEach(function(b){
        b.addEventListener("click", function(){
          curState.dateIso = b.getAttribute("data-d");
          closePop();
          loadSavedOrCalc(false);
          renderRouteModal();
        });
      });
    }
    draw();
    mountPopNear(anchor, pop, 256);
  }

  function openVanSelectPop(anchor){
    var tr = T();
    var pop = document.createElement("div");
    pop.className = "cg-v473-pop";
    pop.innerHTML = tr.vanOpts.map(function(o){
      var cur = String(curState.vanMode) === String(o.v);
      return '<button type="button" class="cg-v473-opt' + (cur ? ' is-cur' : '') + '" data-v="' + esc(o.v) + '"><span>' + esc(o.l) + '</span>' + (cur ? '<b>\u2713</b>' : '') + '</button>';
    }).join("");
    pop.querySelectorAll("[data-v]").forEach(function(b){
      b.addEventListener("click", function(){
        curState.vanMode = b.getAttribute("data-v");
        closePop();
        calculateCurrentRoutes(false);
        renderRouteModal();
      });
    });
    mountPopNear(anchor, pop, 224);
  }

  /* ================= 8) STOPP-EDITOR MODAL (JEDER TERMIN VOLL EDITIERBAR + NEU ANLEGEN) ================= */
  function openStopEditor(vanIdx, stopIdx){
    var tr = T();
    var van = curState.vans[vanIdx];
    if (!van) return;
    var isNew = (stopIdx === null || stopIdx === undefined);
    var st = isNew ? { id: "custom_" + Date.now(), customer: "", phone: "", address: "", slot: "", scope: "", price: "" } : van.stops[stopIdx];

    var ov = document.createElement("div");
    ov.className = "cg-v473-subov";
    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    ov.innerHTML =
      '<div class="cg-v473-subdlg">' +
        '<div class="cg-v473-subhd"><h4>' + esc(tr.editStopTitle) + '</h4><button type="button" class="cg-v471-x">\u2715</button></div>' +
        '<div class="cg-v473-subbd">' +
          '<label class="cg-v471-fld"><span>' + esc(tr.fldCust) + '</span><input id="cgS_c" value="' + esc(st.customer) + '"></label>' +
          '<label class="cg-v471-fld"><span>' + esc(tr.fldAddr) + '</span><input id="cgS_a" value="' + esc(st.address) + '"></label>' +
          '<div class="cg-v471-grid2">' +
            '<label class="cg-v471-fld"><span>' + esc(tr.fldPhone) + '</span><input id="cgS_p" value="' + esc(st.phone) + '"></label>' +
            '<label class="cg-v471-fld"><span>' + esc(tr.fldSlot) + '</span><input id="cgS_t" value="' + esc(st.slot) + '" placeholder="09:00-11:00"></label>' +
          '</div>' +
          '<div class="cg-v471-grid2">' +
            '<label class="cg-v471-fld"><span>' + esc(tr.fldScope) + '</span><input id="cgS_s" value="' + esc(st.scope) + '"></label>' +
            '<label class="cg-v471-fld"><span>' + esc(tr.fldPrice) + '</span><input id="cgS_e" value="' + esc(st.price) + '" placeholder="85,00 \u20AC"></label>' +
          '</div>' +
        '</div>' +
        '<div class="cg-v473-subft">' +
          (!isNew ? ('<button type="button" class="cg-v471-btn is-dan" id="cgS_del">' + esc(tr.delStopBtn) + '</button>') : '') +
          '<button type="button" class="cg-v471-btn" id="cgS_can">' + esc(tr.cancelBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-pri" id="cgS_ok">' + esc(tr.applyBtn) + '</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(ov);
    ov.querySelector(".cg-v473-subdlg").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector(".cg-v471-x").addEventListener("click", function(){ ov.remove(); });
    ov.querySelector("#cgS_can").addEventListener("click", function(){ ov.remove(); });
    var delB = ov.querySelector("#cgS_del");
    if (delB) delB.addEventListener("click", function(){
      van.stops.splice(stopIdx, 1);
      ov.remove();
      renderRouteModal();
    });
    ov.querySelector("#cgS_ok").addEventListener("click", function(){
      var addr = ov.querySelector("#cgS_a").value.trim();
      var g = geoFromAddress(addr);
      var updated = {
        id: st.id || ("st_" + Date.now()),
        customer: ov.querySelector("#cgS_c").value.trim() || "Kunde",
        address: addr || "Berlin",
        phone: ov.querySelector("#cgS_p").value.trim(),
        slot: ov.querySelector("#cgS_t").value.trim(),
        scope: ov.querySelector("#cgS_s").value.trim(),
        price: ov.querySelector("#cgS_e").value.trim(),
        zip: g.zip, district: g.district, lat: g.lat, lon: g.lon
      };
      if (isNew) van.stops.push(updated);
      else van.stops[stopIdx] = updated;
      ov.remove();
      renderRouteModal();
    });
  }

  /* ================= 9) HAUPT-ZUSTAND & ROUTENPLANER-MODAL ================= */
  var curState = null;
  var routeDirty = false;
  function markRouteDirty(vanIdx){
    routeDirty = true;
    var ov = document.getElementById("cgV471RouteModal");
    if (!ov) return;
    var sb = ov.querySelector("#cgV471SaveBtn");
    if (sb) sb.classList.add("is-dirty");
    var db = ov.querySelector("#cgV482DirtyTag");
    if (db) { db.textContent = T().dirtyBadge || "\u25CF Ungespeichert"; db.className = "cg-v482-dtag is-dirty"; }
    if (typeof vanIdx === "number") {
      var vb = ov.querySelector('[data-act="savevan"][data-van="' + vanIdx + '"]');
      if (vb) vb.classList.add("is-dirty");
    }
  }

  function makeVanObj(idx, stops, prevVan, savedDrivers){
    var tr = T();
    return {
      title: (prevVan && prevVan.title) ? prevVan.title : (tr.vanWord + " " + (idx + 1)),
      driver: (prevVan && prevVan.driver !== undefined) ? prevVan.driver : ((savedDrivers && savedDrivers[idx]) || ""),
      driverPhone: (prevVan && prevVan.driverPhone) ? prevVan.driverPhone : "",
      startAddr: (prevVan && prevVan.startAddr) ? prevVan.startAddr : "",
      endAddr: (prevVan && prevVan.endAddr) ? prevVan.endAddr : "",
      timeStart: (prevVan && prevVan.timeStart) ? prevVan.timeStart : "",
      timeEnd: (prevVan && prevVan.timeEnd) ? prevVan.timeEnd : "",
      expanded: false, // Standardmaessig EINGEKLAPPT!
      stops: stops || []
    };
  }

  function decideVanCount(stopCount, vanMode){
    if (vanMode === "auto") {
      if (stopCount <= 1) return 1;
      if (stopCount <= 8) return 2;
      if (stopCount <= 14) return 3;
      return 4; // Auto bis 4 Wagen, manuell bis 6!
    }
    var n = parseInt(vanMode, 10);
    return isNaN(n) ? 2 : Math.max(1, Math.min(6, n));
  }

  function openRouteModal(){ if (window.CG_STAFF_PERMS && !window.CG_STAFF_PERMS.isEnabled("routes")) { toast(window.CG_STAFF_PERMS.lockedMessage()); return; }
    closePop();
    var st = readStore();
    var cmap = getDateCountMap();
    var dates = Object.keys(cmap).sort();
    var initDate = cmap["2027-01-04"] ? "2027-01-04" : (dates.length ? dates[0] : todayIso());

    curState = {
      mode: "pickup",
      dateIso: initDate,
      routeName: "",
      vanMode: st.vanMode || "auto",
      timeStart: st.timeStart || "08:30",
      timeEnd: st.timeEnd || "17:00",
      stopMin: st.stopMin || 8,
      waNumber: st.waNumber || DEFAULT_WA_NO,
      startAddr: st.startAddr || "",
      endAddr: st.endAddr || DEFAULT_END,
      includePins: false,
      vans: []
    };

    loadSavedOrCalc(false);
    renderRouteModal();
  }

  function loadSavedOrCalc(forceCalc){
    var st = readStore();
    if (!forceCalc) {
      for (var i = 0; i < st.routes.length; i++) {
        var r = st.routes[i];
        if (r.dateIso === curState.dateIso && r.mode === curState.mode) {
          curState.routeName = r.routeName || "";
          curState.startAddr = r.startAddr || "";
          curState.endAddr = r.endAddr || DEFAULT_END;
          curState.timeStart = r.timeStart || curState.timeStart;
          curState.timeEnd = r.timeEnd || curState.timeEnd;
          curState.stopMin = r.stopMin || curState.stopMin;
          curState.waNumber = r.waNumber || curState.waNumber;
          if (Array.isArray(r.vans) && r.vans.length) {
            curState.vans = r.vans.map(function(v, idx){
              var cp = JSON.parse(JSON.stringify(v));
              cp.expanded = false;
              if (!cp.title) cp.title = T().vanWord + " " + (idx + 1);
              return cp;
            });
            return;
          } else if (Array.isArray(r.van1)) {
            curState.vans = [makeVanObj(0, r.van1.slice(), null, st.drivers)];
            if (Array.isArray(r.van2) && r.van2.length) curState.vans.push(makeVanObj(1, r.van2.slice(), null, st.drivers));
            return;
          }
        }
      }
    }
    calculateCurrentRoutes(false);
  }

  function calculateCurrentRoutes(showToastMsg){
    var st = readStore();
    var rawStops = getStopsForDate(curState.dateIso, curState.includePins);
    var k = decideVanCount(rawStops.length, curState.vanMode);
    var prevVans = curState.vans || [];

    var sStr = cleanAddr(curState.startAddr);
    var eStr = cleanAddr(curState.endAddr) || DEFAULT_END;
    var sCoord = sStr ? [geoFromAddress(sStr).lat, geoFromAddress(sStr).lon] : null;
    var eCoord = [geoFromAddress(eStr).lat, geoFromAddress(eStr).lon];

    var zones = rawStops.length ? splitIntoKZones(rawStops, k) : [];
    var vans = [];
    for (var i = 0; i < k; i++) {
      var zStops = zones[i] ? optimizeVanStops(zones[i], sCoord, eCoord) : [];
      var v = makeVanObj(i, zStops, prevVans[i], st.drivers);
      v.expanded = false; // Nach Berechnung sauber eingeklappt!
      vans.push(v);
    }
    curState.vans = vans;

    st.startAddr = curState.startAddr;
    st.endAddr = curState.endAddr || DEFAULT_END;
    st.vanMode = curState.vanMode;
    st.timeStart = curState.timeStart;
    st.timeEnd = curState.timeEnd;
    st.stopMin = curState.stopMin;
    st.waNumber = curState.waNumber || DEFAULT_WA_NO;
    writeStore(st);

    if (showToastMsg && rawStops.length) toast(T().calcedToast);
  }

  function saveCurrentRoute(){
    var st = readStore();
    st.startAddr = curState.startAddr;
    st.endAddr = curState.endAddr || DEFAULT_END;
    st.vanMode = curState.vanMode;
    st.timeStart = curState.timeStart;
    st.timeEnd = curState.timeEnd;
    st.stopMin = curState.stopMin;
    st.waNumber = curState.waNumber || DEFAULT_WA_NO;
    st.drivers = curState.vans.map(function(v){ return v.driver || ""; });

    var rec = {
      id: curState.dateIso + "_" + curState.mode,
      dateIso: curState.dateIso,
      mode: curState.mode,
      routeName: curState.routeName || "",
      startAddr: curState.startAddr,
      endAddr: curState.endAddr || DEFAULT_END,
      timeStart: curState.timeStart,
      timeEnd: curState.timeEnd,
      stopMin: curState.stopMin,
      waNumber: curState.waNumber || DEFAULT_WA_NO,
      vans: curState.vans.map(function(v){
        return { title: v.title, driver: v.driver, driverPhone: v.driverPhone, startAddr: v.startAddr, endAddr: v.endAddr, timeStart: v.timeStart || "", timeEnd: v.timeEnd || "", stops: v.stops };
      }),
      savedAt: Date.now()
    };
    var idx = -1;
    for (var i = 0; i < st.routes.length; i++) if (st.routes[i].id === rec.id) { idx = i; break; }
    if (idx >= 0) st.routes[idx] = rec;
    else st.routes.unshift(rec);
    if (st.routes.length > 50) st.routes = st.routes.slice(0, 50);
    writeStore(st);
    toast(T().savedToast);
    renderRouteModal();
  }

  function renderVanCardHtml(v, idx){
    var tr = T();
    var sch = computeVanSchedule(v, curState);
    var dists = [];
    v.stops.forEach(function(s){ if (s.district && dists.indexOf(s.district) === -1) dists.push(s.district); });
    var vanCount = curState.vans.length;

    var stopsHtml = "";
    if (v.expanded) {
      for (var i = 0; i < v.stops.length; i++) {
        var st = v.stops[i], eta = sch.stopEtas[i];
        var moveOpts = "";
        for (var mv = 0; mv < vanCount; mv++) {
          if (mv === idx) continue;
          moveOpts += '<button type="button" class="cg-v471-mini is-sw" data-act="move" data-van="' + idx + '" data-idx="' + i + '" data-to="' + mv + '">\u2192W' + (mv + 1) + '</button>';
        }
        stopsHtml +=
          '<div class="cg-v471-stop">' +
            '<span class="cg-v471-snum">' + (i + 1) + '</span>' +
            '<div class="cg-v471-sinfo">' +
              '<div class="cg-v471-stop-r1">' +
                '<span class="cg-v473-eta">' + esc(eta.arr) + '</span>' +
                '<strong>' + esc(st.customer) + '</strong>' +
                '<span class="cg-v471-dist">' + esc(st.district + (st.zip ? (' \u00B7 ' + st.zip) : '')) + '</span>' +
              '</div>' +
              '<div class="cg-v471-saddr">' + esc(st.address) + (st.phone ? (' \u00B7 ' + esc(st.phone)) : '') + '</div>' +
              ((st.scope || st.price || st.slot) ? ('<div class="cg-v471-smeta">' + esc([st.slot, st.scope, st.price].filter(Boolean).join(" \u00B7 ")) + '</div>') : '') +
              '<div class="cg-v473-strow">' +
                '<button type="button" class="cg-v471-mini" data-act="editstop" data-van="' + idx + '" data-idx="' + i + '">\u270F\uFE0F</button>' +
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

    return '<section class="cg-v471-van is-v' + ((idx % 4) + 1) + (v.expanded ? ' is-open' : ' is-folded') + '">' +
      '<div class="cg-v473-vsum" data-act="toggle" data-van="' + idx + '">' +
        '<div class="cg-v473-vsum-l">' +
          '<div class="cg-v473-vsum-top">' +
            '<span class="cg-v473-vico">\uD83D\uDE90</span>' +
            '<strong>' + esc(v.title || (tr.vanWord + " " + (idx + 1))) + '</strong>' +
            (v.driver ? ('<span class="cg-v473-drv">\uD83D\uDC64 ' + esc(v.driver) + '</span>') : '') +
          '</div>' +
          '<div class="cg-v471-vroute">' + esc(dists.length ? dists.join(" \u2192 ") : "\u2014") + '</div>' +
        '</div>' +
        '<div class="cg-v473-vsum-r">' +
          '<span class="cg-v471-pill">' + v.stops.length + ' ' + esc(tr.stopsUnit) + '</span>' +
          (v.stops.length ? ('<span class="cg-v471-pill is-tm">\u23F0 ' + esc(sch.startTime) + '\u2013' + esc(sch.endTime) + '</span>') : '') +
          (sch.km ? ('<span class="cg-v471-pill">~' + sch.km + ' km</span>') : '') +
          (sch.euro > 0 ? ('<span class="cg-v471-pill is-eur">' + esc(fmtEuro(sch.euro)) + '</span>') : '') +
          '<span class="cg-v473-chev">' + (v.expanded ? '\u25B2' : '\u25BC') + '</span>' +
        '</div>' +
      '</div>' +
      (sch.overLimit ? ('<div class="cg-v473-warn">' + esc(tr.etaWarn) + '</div>') : '') +
      '<div class="cg-v473-vquick">' +
        '<button type="button" class="cg-v471-btn is-sm is-pri" data-act="maps" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>' + esc(tr.mapsBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-sm is-wamsg" data-act="wa" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>' + esc(tr.waBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-sm is-pdf" data-act="pdf1" data-van="' + idx + '"' + (!v.stops.length ? ' disabled' : '') + '>' + esc(tr.pdfVanBtn) + '</button>' +
        '<button type="button" class="cg-v471-btn is-sm" data-act="addstop" data-van="' + idx + '">' + esc(tr.addStopBtn) + '</button>' +
      '</div>' +
      (v.expanded ? (
        '<div class="cg-v473-vbody">' +
          '<div class="cg-v473-vedit">' +
            '<input type="text" class="cg-v473-minp" data-vfld="title" data-van="' + idx + '" placeholder="' + esc(tr.vanTitlePh) + '" value="' + esc(v.title) + '">' +
            '<input type="text" class="cg-v473-minp" data-vfld="driver" data-van="' + idx + '" placeholder="' + esc(tr.driverPh) + '" value="' + esc(v.driver) + '">' +
            '<input type="tel" class="cg-v473-minp" data-vfld="driverPhone" data-van="' + idx + '" placeholder="' + esc(tr.driverWaPh) + '" value="' + esc(v.driverPhone) + '">' +
          '</div>' +
          '<div class="cg-v471-ep"><b>' + esc(tr.startTag) + ':</b> ' + esc(sch.effectiveStart) + '</div>' +
          '<div class="cg-v471-slist">' + (stopsHtml || '<div class="cg-v471-empty">\u2014</div>') + '</div>' +
          '<div class="cg-v471-ep is-end">\uD83C\uDFC1 <b>' + esc(tr.endTag) + ':</b> ' + esc(sch.effectiveEnd) + '</div>' +
        '</div>'
      ) : '') +
    '</section>';
  }

  function renderRouteModal(){
    var tr = T();
    var st = readStore();
    var demoActive = hasDemoAppointments();

    var ov = document.getElementById("cgV471RouteModal");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "cgV471RouteModal";
      ov.className = "cg-v471-ov is-open";
      document.documentElement.classList.add("cg-v481-modal-open"); ov.addEventListener("click", function(e){ if (e.target === ov) { closePop(); ov.remove(); document.documentElement.classList.remove("cg-v481-modal-open"); } });
      document.body.appendChild(ov);
    }
    var prevScroll = 0;
    var oldBd = ov.querySelector(".cg-v471-bd");
    if (oldBd) prevScroll = oldBd.scrollTop;

    var curVanLbl = tr.vanOpts[0].l;
    for (var vo = 0; vo < tr.vanOpts.length; vo++) if (String(tr.vanOpts[vo].v) === String(curState.vanMode)) curVanLbl = tr.vanOpts[vo].l;

    var totalStops = curState.vans.reduce(function(s, v){ return s + v.stops.length; }, 0);
    var anyExpanded = curState.vans.some(function(v){ return v.expanded; });

    var presetChips = tr.startPresets.map(function(pr){
      var isOn = cleanAddr(curState.startAddr) === cleanAddr(pr.addr);
      return '<button type="button" class="cg-v471-pchip' + (isOn ? ' is-cur' : '') + '" data-preset="' + esc(pr.addr) + '">' + esc(pr.lbl) + '</button>';
    }).join("");

    var savedHtml = !st.routes.length ? ('<div class="cg-v471-empty">' + esc(tr.savedNone) + '</div>') : st.routes.map(function(r){
      var vansArr = Array.isArray(r.vans) ? r.vans : [];
      var cnt = vansArr.reduce(function(s, v){ return s + (v.stops ? v.stops.length : 0); }, 0);
      var mLbl = r.mode === "delivery" ? tr.tabDelivery : tr.tabPickup;
      return '<div class="cg-v471-srow">' +
        '<div class="cg-v471-srow-l"><strong>' + esc(fmtDateDe(r.dateIso)) + ' \u00B7 ' + esc(mLbl) + (r.routeName ? (' \u00B7 ' + esc(r.routeName)) : '') + '</strong><span>' + vansArr.length + ' ' + esc(tr.vanWord) + ' \u00B7 ' + cnt + ' ' + esc(tr.stopsUnit) + '</span></div>' +
        '<div class="cg-v471-srow-r">' +
          '<button type="button" class="cg-v471-btn is-sm" data-sload="' + esc(r.id) + '">' + esc(tr.loadBtn) + '</button>' +
          (r.mode === "pickup" ? ('<button type="button" class="cg-v471-btn is-sm is-pri" data-scopyrev="' + esc(r.id) + '">' + esc(tr.copyDelivBtn) + '</button><button type="button" class="cg-v471-btn is-sm" data-scopy="' + esc(r.id) + '">' + esc(tr.copySameBtn) + '</button>') : '') +
          '<button type="button" class="cg-v471-btn is-sm is-dan" data-sdel="' + esc(r.id) + '">\u2715</button>' +
        '</div>' +
      '</div>';
    }).join("");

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

          '<div class="cg-v471-cfg">' +
            '<div class="cg-v473-row3">' +
              '<label class="cg-v471-fld"><span>' + esc(tr.routeNameLbl) + '</span><input type="text" id="cgV473RName" placeholder="' + esc(tr.routeNamePh) + '" value="' + esc(curState.routeName) + '"></label>' +
              '<div class="cg-v471-fld"><span>' + esc(tr.dayLbl) + '</span><button type="button" class="cg-v473-cbtn" id="cgV473DateBtn"><span>\uD83D\uDCC5 ' + esc(fmtDateDe(curState.dateIso)) + '</span><i>\u25BE</i></button></div>' +
              '<div class="cg-v471-fld"><span>' + esc(tr.vansLbl) + '</span><button type="button" class="cg-v473-cbtn" id="cgV473VanBtn"><span>\uD83D\uDE90 ' + esc(curVanLbl) + '</span><i>\u25BE</i></button></div>' +
            '</div>' +

            '<div class="cg-v473-row4">' +
              '<label class="cg-v471-fld"><span>' + esc(tr.timeStartLbl) + '</span><input type="time" id="cgV473TStart" value="' + esc(curState.timeStart) + '"></label>' +
              '<label class="cg-v471-fld"><span>' + esc(tr.timeEndLbl) + '</span><input type="time" id="cgV473TEnd" value="' + esc(curState.timeEnd) + '"></label>' +
              '<label class="cg-v471-fld"><span>' + esc(tr.stopMinLbl) + '</span><div class="cg-v473-smin"><input type="number" min="1" max="90" id="cgV473StopMin" value="' + esc(curState.stopMin) + '">' +
                '<button type="button" data-smin="5">5</button><button type="button" data-smin="8">8</button><button type="button" data-smin="10">10</button></div></label>' +
              '<label class="cg-v471-fld"><span>' + esc(tr.waGlobalLbl) + '</span><input type="tel" id="cgV473WaNo" value="' + esc(curState.waNumber) + '" placeholder="' + esc(DEFAULT_WA_NO) + '"></label>' +
            '</div>' +

            '<div class="cg-v473-segrid">' +
              '<label class="cg-v471-fld"><span>' + esc(tr.startLbl) + '</span><input type="text" id="cgV473Start" placeholder="' + esc(tr.startPh) + '" value="' + esc(curState.startAddr) + '"></label>' +
              '<label class="cg-v471-fld"><span>' + esc(tr.endLbl) + '</span><input type="text" id="cgV473End" placeholder="' + esc(tr.endPh) + '" value="' + esc(curState.endAddr) + '"></label>' +
            '</div>' +
            '<div class="cg-v471-chips">' +
              presetChips +
              '<button type="button" class="cg-v471-pchip is-swap" id="cgV473SwapSE">' + esc(tr.swapSeBtn) + '</button>' +
              '<button type="button" class="cg-v471-dchip is-demo" id="cgV472DemoBtn">' + esc(demoActive ? tr.demoClearBtn : tr.demoLoadBtn) + '</button>' +
            '</div>' +
            '<label class="cg-v471-chk"><input type="checkbox" id="cgV471IncPins"' + (curState.includePins ? ' checked' : '') + '><span>' + esc(tr.incPinsLbl) + '</span></label>' +

            '<div class="cg-v471-actbar">' +
              '<button type="button" class="cg-v471-btn is-pri" id="cgV471CalcBtn">' + esc(tr.calcBtn) + '</button>' +
              '<button type="button" class="cg-v471-btn is-ok" id="cgV471SaveBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.saveBtn) + '</button>' +
              '<button type="button" class="cg-v471-btn is-pdf" id="cgV471PrintBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.pdfAllBtn) + '</button>' +
              '<button type="button" class="cg-v471-btn is-wamsg" id="cgV473WaAllBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.waAllBtn) + '</button>' +
              (curState.vans.length ? ('<button type="button" class="cg-v471-btn" id="cgV473TogAllBtn">' + esc(anyExpanded ? tr.togAllClose : tr.togAllOpen) + '</button>') : '') +
            '</div>' +
          '</div>' +

          (curState.vans.length ? (
            '<div class="cg-v473-vangrid">' + curState.vans.map(function(v, i){ return renderVanCardHtml(v, i); }).join("") + '</div>'
          ) : ('<div class="cg-v471-empty">' + esc(tr.emptyDay) + '</div>')) +

          '<div class="cg-v471-saved"><h4>\uD83D\uDCC2 ' + esc(tr.savedListTitle) + '</h4>' + savedHtml + '</div>' +
        '</div>' +
      '</div>';

    var newBd = ov.querySelector(".cg-v471-bd");
    if (newBd && prevScroll) newBd.scrollTop = prevScroll;

    ov.querySelector(".cg-v471-dlg").addEventListener("click", function(e){ e.stopPropagation(); closePop(); });
    ov.querySelector(".cg-v471-x").addEventListener("click", function(){ closePop(); ov.remove(); document.documentElement.classList.remove("cg-v481-modal-open"); });

    function syncInputs(){
      curState.routeName = ov.querySelector("#cgV473RName").value.trim();
      curState.timeStart = ov.querySelector("#cgV473TStart").value || "08:30";
      curState.timeEnd   = ov.querySelector("#cgV473TEnd").value || "17:00";
      curState.stopMin   = Math.max(1, parseInt(ov.querySelector("#cgV473StopMin").value, 10) || 8);
      curState.waNumber  = ov.querySelector("#cgV473WaNo").value.trim() || DEFAULT_WA_NO;
      curState.startAddr = ov.querySelector("#cgV473Start").value.trim();
      curState.endAddr   = ov.querySelector("#cgV473End").value.trim() || DEFAULT_END;
      curState.includePins = !!ov.querySelector("#cgV471IncPins").checked;
    }

    ov.querySelector("#cgV473DateBtn").addEventListener("click", function(e){ e.stopPropagation(); syncInputs(); openDateCalPop(this); });
    ov.querySelector("#cgV473VanBtn").addEventListener("click", function(e){ e.stopPropagation(); syncInputs(); openVanSelectPop(this); });

    ["#cgV473TStart", "#cgV473TEnd", "#cgV473StopMin"].forEach(function(sel){
      ov.querySelector(sel).addEventListener("change", function(){ syncInputs(); renderRouteModal(); });
    });
    ov.querySelectorAll("[data-smin]").forEach(function(b){
      b.addEventListener("click", function(){ syncInputs(); curState.stopMin = parseInt(b.getAttribute("data-smin"), 10) || 8; renderRouteModal(); });
    });
    ov.querySelector("#cgV473SwapSE").addEventListener("click", function(){
      syncInputs();
      var tmp = curState.startAddr;
      curState.startAddr = curState.endAddr || DEFAULT_END;
      curState.endAddr = tmp || DEFAULT_END;
      curState.vans.forEach(function(v){ v.stops.reverse(); });
      renderRouteModal();
    });

    ov.querySelectorAll("[data-mode]").forEach(function(b){
      b.addEventListener("click", function(){ syncInputs(); curState.mode = b.getAttribute("data-mode"); loadSavedOrCalc(false); renderRouteModal(); });
    });
    ov.querySelector("#cgV471IncPins").addEventListener("change", function(){ syncInputs(); calculateCurrentRoutes(false); renderRouteModal(); });
    ov.querySelectorAll("[data-preset]").forEach(function(b){
      b.addEventListener("click", function(){ syncInputs(); curState.startAddr = b.getAttribute("data-preset") || ""; calculateCurrentRoutes(false); renderRouteModal(); });
    });
    ov.querySelector("#cgV472DemoBtn").addEventListener("click", function(){
      syncInputs();
      if (hasDemoAppointments()) clearDemoAppointments(true);
      else { seedDemoAppointments(true); curState.dateIso = "2027-01-04"; }
      calculateCurrentRoutes(false);
      renderRouteModal();
    });

    ov.querySelector("#cgV471CalcBtn").addEventListener("click", function(){ syncInputs(); calculateCurrentRoutes(true); renderRouteModal(); });
    ov.querySelector("#cgV471SaveBtn").addEventListener("click", function(){ syncInputs(); saveCurrentRoute(); });
    ov.querySelector("#cgV471PrintBtn").addEventListener("click", function(){ syncInputs(); openRoutePdf(curState, null); });
    ov.querySelector("#cgV473WaAllBtn").addEventListener("click", function(){ syncInputs(); sendAllVansWhatsApp(curState); });

    var togBtn = ov.querySelector("#cgV473TogAllBtn");
    if (togBtn) togBtn.addEventListener("click", function(){
      syncInputs();
      var open = !curState.vans.some(function(v){ return v.expanded; });
      curState.vans.forEach(function(v){ v.expanded = open; });
      renderRouteModal();
    });

    // Inline Fahrername / Routenname / Fahrer-Telefon je Wagen live speichern
    ov.querySelectorAll("[data-vfld]").forEach(function(inp){
      inp.addEventListener("input", function(){
        var vi = parseInt(inp.getAttribute("data-van"), 10);
        var f  = inp.getAttribute("data-vfld");
        if (curState.vans[vi]) curState.vans[vi][f] = inp.value;
      });
      inp.addEventListener("change", function(){ if (inp.type === "time") renderRouteModal(); });
      inp.addEventListener("blur", function(){ renderRouteModal(); });
    });

    ov.querySelectorAll("[data-act]").forEach(function(b){
      b.addEventListener("click", function(e){
        e.stopPropagation();
        syncInputs();
        var act = b.getAttribute("data-act");
        var vi  = parseInt(b.getAttribute("data-van"), 10);
        var si  = parseInt(b.getAttribute("data-idx"), 10);
        var v   = curState.vans[vi];
        if (!v) return;

        if (act === "savevan")  { saveCurrentRoute(); return; }
        if (act === "toggle")   { v.expanded = !v.expanded; renderRouteModal(); return; }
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
          curState.vans = (r.vans || []).map(function(x){ var cp = JSON.parse(JSON.stringify(x)); cp.expanded = false; return cp; });
          renderRouteModal(); break;
        }
      });
    });
    ov.querySelectorAll("[data-scopy], [data-scopyrev]").forEach(function(b){
      b.addEventListener("click", function(){
        var isRev = b.hasAttribute("data-scopyrev");
        var id = b.getAttribute(isRev ? "data-scopyrev" : "data-scopy");
        var store = readStore();
        for (var i = 0; i < store.routes.length; i++) if (store.routes[i].id === id) {
          var r = store.routes[i];
          curState.mode = "delivery";
          curState.dateIso = plusDaysIso(r.dateIso, 2);
          curState.routeName = r.routeName ? (r.routeName + " (Lieferung)") : "";
          curState.startAddr = isRev ? (r.endAddr || DEFAULT_END) : (r.startAddr || "");
          curState.endAddr   = isRev ? (r.startAddr || DEFAULT_END) : (r.endAddr || DEFAULT_END);
          curState.vans = (r.vans || []).map(function(x){
            var cp = JSON.parse(JSON.stringify(x));
            if (isRev && Array.isArray(cp.stops)) cp.stops.reverse();
            cp.expanded = false;
            return cp;
          });
          saveCurrentRoute();
          toast(tr.copiedToast);
          break;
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

  /* ================= 10) CRASH-FREIE BUTTON-INJEKTION (TAKE-RECORDS + DEBOUNCE) ================= */
  var rObs = null, rTmr = 0, mutating = false;

  function injectButtonsNow(){
    if (mutating) return;
    mutating = true;
    try {
      var tr = T();
      var apptModal = document.getElementById("cgV323ApptModal");
      if (apptModal && apptModal.classList.contains("is-open")) {
        var existing = apptModal.querySelector("#cgV471ApptRouteBtn");
        var topbar = apptModal.querySelector(".cg-v477-topbar");
        if (topbar) {
          if (!existing) {
            var btn = document.createElement("button");
            btn.type = "button"; btn.id = "cgV471ApptRouteBtn"; btn.className = "cg-v471-launch";
            btn.textContent = tr.openBtn;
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
            var bt = String(btns[i].textContent || "").trim();
            if (/Angebot\s+an\s+Kunden\s+senden|M\u00FC\u015Fteriye\s+Teklif|Send\s+Offer\s+to\s+Customer/i.test(bt)) { offerBtn = btns[i]; break; }
          }
          if (offerBtn && offerBtn.parentElement) {
            wpBtn = document.createElement("button");
            wpBtn.type = "button"; wpBtn.id = "cgV473WpRouteBtn"; wpBtn.className = "cg-v471-launch is-wpfull";
            wpBtn.textContent = tr.openBtn;
            wpBtn.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openRouteModal(); });
            offerBtn.parentElement.insertBefore(wpBtn, offerBtn.nextSibling);
          }
        } else if (wpBtn.textContent !== tr.openBtn) {
          wpBtn.textContent = tr.openBtn;
        }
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

  function schedRoutes(){
    if (mutating) return;
    clearTimeout(rTmr);
    rTmr = setTimeout(injectButtonsNow, 65);
  }

  try {
    rObs = new MutationObserver(function(muts){
      if (mutating) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (!t || (t.closest && t.closest("#cgV471RouteModal, .cg-v473-pop, .cg-v473-subov"))) continue;
        if (t.id === "cgV323ApptModal" || t.id === "cgWorkerProModal" || t.id === "cgFlowStackMenu" ||
            (t.closest && t.closest("#cgV323ApptModal, #cgWorkerProModal, #cgFlowStackMenu"))) {
          schedRoutes();
          break;
        }
      }
    });
    rObs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  } catch (_) {}

  document.addEventListener("click", function(e){
    if (e.target && e.target.closest && e.target.closest("#cgV323ApptModal, #cgWorkerProModal, #cgWpMultiDock, #cgV250MiniPinOrb, button")) schedRoutes();
  }, { passive: true, capture: true });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") closePop(); });

  function boot(){
    schedRoutes();
    setTimeout(schedRoutes, 400);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();