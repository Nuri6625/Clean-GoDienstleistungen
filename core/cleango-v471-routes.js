/* Clean&Go Berlin - v472 Eigenstaendiger 2-Wagen-Tourenplaner (Abholung & Lieferung)
   - Endpunkt IMMER fest: Potsdamer Straße 37, 14943 Luckenwalde (nie Standard-Startpunkt!)
   - Startpunkt standardmaessig automatisch in Berlin (noerdlichster/aeusserster Kunde -> Richtung Firma 37)
   - 14 Test-Termine fuer Montag 04.01.2027 & Dienstag 05.01.2027 (mit 1-Klick-Entfernen)
   - Bluetenweisses PDF fuer alle Wagen & einzeln pro Wagen (A4 Querformat <-> Mobil Hochformat)
   - DE / TR / EN · Hell & Dunkel · Desktop, S26 Ultra & iPhone 13 Pro */
(function(){
  "use strict";
  if (window.__cgV472RoutesInit) return;
  window.__cgV472RoutesInit = true;
  window.__cgV471RoutesInit = true;

  var STORE_KEY     = "cg_v471_routes_v1";
  var DEMO_FLAG_KEY = "cg_v472_demo_seeded_v1";
  var FIXED_DEST    = "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde";
  var FIXED_DEST_COORD = [52.0886, 13.1645];

  /* ================= 1) MEHRSPRACHIGKEIT (DE / TR / EN) ================= */
  var I18N = {
    de: {
      openBtn: "\uD83D\uDE90 Tourenplan (2 Wagen)",
      title: "\uD83D\uDE90 2-Wagen-Tourenplaner (Abholung & Lieferung)",
      sub: "Automatische 2-Bereiche-Aufteilung \u00B7 Endpunkt immer Firma Luckenwalde (37)",
      tabPickup: "\uD83D\uDE90 Abholung",
      tabDelivery: "\uD83D\uDCE6 Lieferung",
      dayLbl: "Tour-Datum",
      vansLbl: "Fahrzeuge",
      vansAuto: "Auto (ab 2 Stopps: 2 Wagen)",
      vans2: "Immer 2 Wagen",
      vans1: "1 Wagen",
      incPinsLbl: "Auch offene Pin-Entw\u00FCrfe mit Adresse einbeziehen",
      start1Lbl: "Startpunkt Wagen 1 (leer = Auto: 1. Kunde in Berlin)",
      start2Lbl: "Startpunkt Wagen 2 (leer = Auto: 1. Kunde in Berlin)",
      startPh: "Automatisch: Start am 1. Kunden in Berlin (oder Adresse eingeben)",
      autoStartLbl: "Automatisch (1. Kunde im Gebiet \u2192 Richtung Firma)",
      sameStart: "Gleicher Startpunkt f\u00FCr beide Wagen",
      endLbl: "Fester Endpunkt (Firma \u00B7 immer gespeichert)",
      calcBtn: "\u26A1 Route berechnen",
      saveBtn: "\uD83D\uDCBE Route speichern",
      pdfAllBtn: "\uD83D\uDCC4 Als PDF / Drucken",
      pdfVanBtn: "\uD83D\uDCC4 PDF",
      van1: "Wagen 1",
      van2: "Wagen 2",
      stopsUnit: "Stopps",
      mapsBtn: "\uD83D\uDDFA\uFE0F Route (Maps)",
      waBtn: "\uD83D\uDCF2 Fahrer (WA)",
      moveTo2: "\u21C4 W2",
      moveTo1: "\u21C4 W1",
      emptyDay: "F\u00FCr dieses Datum wurden keine Termine mit Adresse gefunden. W\u00E4hle oben einen Tag mit Terminen (z.B. Mo 04.01. / Di 05.01.).",
      savedListTitle: "Gespeicherte Touren",
      savedNone: "Noch keine Tour gespeichert.",
      loadBtn: "\u00D6ffnen",
      copyDelivBtn: "\uD83D\uDD01 Als Lieferung \u00FCbernehmen",
      delivBanner: "W\u00E4hle unten eine gespeicherte Abhol-Tour und klicke auf \u201EAls Lieferung \u00FCbernehmen\u201C \u2013 beide Wagen liefern exakt dieselben Kunden aus.",
      savedToast: "\u2705 2-Wagen-Tour gespeichert & synchronisiert!",
      copiedToast: "\uD83D\uDCE6 Abhol-Tour 1:1 als Liefer-Tour \u00FCbernommen!",
      calcedToast: "\u26A1 Route bis Endpunkt Firma (37) berechnet!",
      demoLoadBtn: "\uD83E\uDDEA Test-Termine Mo & Di laden",
      demoClearBtn: "\uD83D\uDDD1\uFE0F Test-Termine entfernen",
      demoLoadedMsg: "\u2705 14 Test-Termine f\u00FCr Montag (04.01.) & Dienstag (05.01.) geladen!",
      demoClearedMsg: "\uD83D\uDDD1\uFE0F Alle Test-Termine entfernt (echte Termine bleiben erhalten).",
      startPresets: [
        { lbl: "\u2728 Auto (1. Kunde Berlin)", addr: "" },
        { lbl: "Berlin-Mitte", addr: "Alexanderplatz 1, 10178 Berlin" },
        { lbl: "Berlin-Neuk\u00F6lln", addr: "Karl-Marx-Stra\u00DFe 100, 12043 Berlin" },
        { lbl: "Berlin-Charlottenburg", addr: "Kurf\u00FCrstendamm 100, 10709 Berlin" },
        { lbl: "Berlin-Pankow", addr: "Breite Stra\u00DFe 20, 13187 Berlin" }
      ],
      startTag: "Start",
      endTag: "Endpunkt (Firma)",
      daysWithAppts: "Tage mit Terminen:",
      pdfDocTitle: "Clean&Go Berlin \u2013 2-Wagen-Tourenplan",
      pdfSub: "Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 \u00B7 WA 0176 87450322 \u00B7 Endpunkt: Potsdamer Str. 37, 14943 Luckenwalde",
      pdfCols: { chk: "OK", no: "#", dist: "Bezirk / PLZ", time: "Zeit", cust: "Kunde", addr: "Adresse", phone: "Telefon", scope: "Auftrag / Preis" },
      pdfPrint: "\uD83D\uDDA8\uFE0F Drucken / PDF speichern",
      pdfClose: "\u2715 Schlie\u00DFen",
      pdfA4: "\uD83D\uDCC4 A4 Querformat",
      pdfMob: "\uD83D\uDCF1 Mobil Hochformat"
    },
    tr: {
      openBtn: "\uD83D\uDE90 Rota Plan\u0131 (2 Ara\u00E7)",
      title: "\uD83D\uDE90 2 Ara\u00E7l\u0131 Rota Planlay\u0131c\u0131 (Al\u0131m & Teslimat)",
      sub: "Otomatik 2 b\u00F6lge da\u011F\u0131t\u0131m\u0131 \u00B7 Biti\u015F her zaman Firma Luckenwalde (37)",
      tabPickup: "\uD83D\uDE90 Al\u0131m",
      tabDelivery: "\uD83D\uDCE6 Teslimat",
      dayLbl: "Tur Tarihi",
      vansLbl: "Ara\u00E7 Say\u0131s\u0131",
      vansAuto: "Otomatik (2+ durak: 2 Ara\u00E7)",
      vans2: "Her zaman 2 Ara\u00E7",
      vans1: "1 Ara\u00E7",
      incPinsLbl: "Adresli a\u00E7\u0131k Pin taslaklar\u0131n\u0131 da dahil et",
      start1Lbl: "Ba\u015Flang\u0131\u00E7 Ara\u00E7 1 (bo\u015F = Oto: Berlin 1. m\u00FC\u015Fteri)",
      start2Lbl: "Ba\u015Flang\u0131\u00E7 Ara\u00E7 2 (bo\u015F = Oto: Berlin 1. m\u00FC\u015Fteri)",
      startPh: "Otomatik: Berlin'de 1. m\u00FC\u015Fteriden ba\u015Fla (veya adres gir)",
      autoStartLbl: "Otomatik (B\u00F6lgedeki 1. m\u00FC\u015Fteri \u2192 Firmaya do\u011Fru)",
      sameStart: "\u0130ki ara\u00E7 i\u00E7in ayn\u0131 ba\u015Flang\u0131\u00E7",
      endLbl: "Sabit Biti\u015F Noktas\u0131 (Firma \u00B7 daima kay\u0131tl\u0131)",
      calcBtn: "\u26A1 Rotay\u0131 Hesapla",
      saveBtn: "\uD83D\uDCBE Rotay\u0131 Kaydet",
      pdfAllBtn: "\uD83D\uDCC4 PDF / Yazd\u0131r",
      pdfVanBtn: "\uD83D\uDCC4 PDF",
      van1: "Ara\u00E7 1",
      van2: "Ara\u00E7 2",
      stopsUnit: "Durak",
      mapsBtn: "\uD83D\uDDFA\uFE0F Rota (Maps)",
      waBtn: "\uD83D\uDCF2 \u015Eof\u00F6r (WA)",
      moveTo2: "\u21C4 A2",
      moveTo1: "\u21C4 A1",
      emptyDay: "Bu tarih i\u00E7in adresli randevu bulunamad\u0131. Yukar\u0131dan randevulu bir g\u00FCn se\u00E7in.",
      savedListTitle: "Kay\u0131tl\u0131 Rotalar",
      savedNone: "Hen\u00FCz kay\u0131tl\u0131 rota yok.",
      loadBtn: "A\u00E7",
      copyDelivBtn: "\uD83D\uDD01 Teslimat Olarak Al",
      delivBanner: "A\u015Fa\u011F\u0131dan kay\u0131tl\u0131 bir al\u0131m rotas\u0131 se\u00E7ip \u201ETeslimat Olarak Al\u201C butonuna bas\u0131n.",
      savedToast: "\u2705 2 ara\u00E7l\u0131 rota kaydedildi!",
      copiedToast: "\uD83D\uDCE6 Al\u0131m rotas\u0131 teslimata aktar\u0131ld\u0131!",
      calcedToast: "\u26A1 Biti\u015F Firma (37) olacak \u015Fekilde rota hesapland\u0131!",
      demoLoadBtn: "\uD83E\uDDEA Pzt & Sal\u0131 Test Randevular\u0131 Y\u00FCkle",
      demoClearBtn: "\uD83D\uDDD1\uFE0F Test Randevular\u0131n\u0131 Sil",
      demoLoadedMsg: "\u2705 Pazartesi (04.01.) & Sal\u0131 (05.01.) i\u00E7in 14 test randevusu y\u00FCklendi!",
      demoClearedMsg: "\uD83D\uDDD1\uFE0F T\u00FCm test randevular\u0131 silindi.",
      startPresets: [
        { lbl: "\u2728 Oto (Berlin 1. M\u00FC\u015Fteri)", addr: "" },
        { lbl: "Berlin-Mitte", addr: "Alexanderplatz 1, 10178 Berlin" },
        { lbl: "Berlin-Neuk\u00F6lln", addr: "Karl-Marx-Stra\u00DFe 100, 12043 Berlin" },
        { lbl: "Berlin-Charlottenburg", addr: "Kurf\u00FCrstendamm 100, 10709 Berlin" },
        { lbl: "Berlin-Pankow", addr: "Breite Stra\u00DFe 20, 13187 Berlin" }
      ],
      startTag: "Ba\u015Flang\u0131\u00E7",
      endTag: "Biti\u015F (Firma)",
      daysWithAppts: "Randevulu g\u00FCnler:",
      pdfDocTitle: "Clean&Go Berlin \u2013 2 Ara\u00E7l\u0131 Rota Plan\u0131",
      pdfSub: "Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 \u00B7 WA 0176 87450322 \u00B7 Biti\u015F: Potsdamer Str. 37, 14943 Luckenwalde",
      pdfCols: { chk: "OK", no: "#", dist: "B\u00F6lge / PLZ", time: "Saat", cust: "M\u00FC\u015Fteri", addr: "Adres", phone: "Telefon", scope: "Sipari\u015F / Fiyat" },
      pdfPrint: "\uD83D\uDDA8\uFE0F Yazd\u0131r / PDF Kaydet",
      pdfClose: "\u2715 Kapat",
      pdfA4: "\uD83D\uDCC4 A4 Yatay",
      pdfMob: "\uD83D\uDCF1 Mobil Dikey"
    },
    en: {
      openBtn: "\uD83D\uDE90 Route Plan (2 Vans)",
      title: "\uD83D\uDE90 2-Van Route Planner (Pickup & Delivery)",
      sub: "Automatic 2-zone routing \u00B7 End point always Company Luckenwalde (37)",
      tabPickup: "\uD83D\uDE90 Pickup",
      tabDelivery: "\uD83D\uDCE6 Delivery",
      dayLbl: "Tour Date",
      vansLbl: "Vehicles",
      vansAuto: "Auto (2+ stops: 2 Vans)",
      vans2: "Always 2 Vans",
      vans1: "1 Van",
      incPinsLbl: "Include open Pin drafts with address",
      start1Lbl: "Start Point Van 1 (empty = Auto: 1st customer in Berlin)",
      start2Lbl: "Start Point Van 2 (empty = Auto: 1st customer in Berlin)",
      startPh: "Auto: start at 1st Berlin customer (or enter address)",
      autoStartLbl: "Auto (1st customer in zone \u2192 towards Company)",
      sameStart: "Same start point for both vans",
      endLbl: "Fixed End Point (Company \u00B7 always saved)",
      calcBtn: "\u26A1 Calculate Route",
      saveBtn: "\uD83D\uDCBE Save Route",
      pdfAllBtn: "\uD83D\uDCC4 PDF / Print",
      pdfVanBtn: "\uD83D\uDCC4 PDF",
      van1: "Van 1",
      van2: "Van 2",
      stopsUnit: "Stops",
      mapsBtn: "\uD83D\uDDFA\uFE0F Route (Maps)",
      waBtn: "\uD83D\uDCF2 Driver (WA)",
      moveTo2: "\u21C4 V2",
      moveTo1: "\u21C4 V1",
      emptyDay: "No appointments with address found for this date. Pick a date with appointments above.",
      savedListTitle: "Saved Routes",
      savedNone: "No saved routes yet.",
      loadBtn: "Open",
      copyDelivBtn: "\uD83D\uDD01 Copy to Delivery",
      delivBanner: "Select a saved pickup tour below and tap \u201CCopy to Delivery\u201D.",
      savedToast: "\u2705 2-van route saved!",
      copiedToast: "\uD83D\uDCE6 Pickup route copied 1:1 to Delivery!",
      calcedToast: "\u26A1 Route calculated ending at Company (37)!",
      demoLoadBtn: "\uD83E\uDDEA Load Mon & Tue Test Appointments",
      demoClearBtn: "\uD83D\uDDD1\uFE0F Remove Test Appointments",
      demoLoadedMsg: "\u2705 Loaded 14 test appointments for Monday (04.01.) & Tuesday (05.01.)!",
      demoClearedMsg: "\uD83D\uDDD1\uFE0F All test appointments removed.",
      startPresets: [
        { lbl: "\u2728 Auto (1st Berlin Stop)", addr: "" },
        { lbl: "Berlin-Mitte", addr: "Alexanderplatz 1, 10178 Berlin" },
        { lbl: "Berlin-Neuk\u00F6lln", addr: "Karl-Marx-Stra\u00DFe 100, 12043 Berlin" },
        { lbl: "Berlin-Charlottenburg", addr: "Kurf\u00FCrstendamm 100, 10709 Berlin" },
        { lbl: "Berlin-Pankow", addr: "Breite Stra\u00DFe 20, 13187 Berlin" }
      ],
      startTag: "Start",
      endTag: "End Point (Company)",
      daysWithAppts: "Dates with appointments:",
      pdfDocTitle: "Clean&Go Berlin \u2013 2-Van Route Plan",
      pdfSub: "Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 \u00B7 WA 0176 87450322 \u00B7 End: Potsdamer Str. 37, 14943 Luckenwalde",
      pdfCols: { chk: "OK", no: "#", dist: "District / ZIP", time: "Time", cust: "Customer", addr: "Address", phone: "Phone", scope: "Order / Price" },
      pdfPrint: "\uD83D\uDDA8\uFE0F Print / Save PDF",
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
    box.__tmr = setTimeout(function(){ box.classList.remove("is-on"); }, 3200);
  }

  /* ================= 2) TEST-TERMINE FUER MONTAG 04.01.2027 & DIENSTAG 05.01.2027 ================= */
  var DEMO_APPTS_V472 = [
    // MONTAG 04.01.2027 (8 Termine -> 4 West/Suedwest + 4 Ost/Suedost fuer perfekten 2-Wagen-Test!)
    { id: "demo_v472_mo_1", dateIso: "2027-01-04", slot: "09:00-11:00", includeTime: true, customer: "Dr. Thomas Weber (Test)",   phone: "0176 41001122", whatsapp: "0176 41001122", address: "Kantstra\u00DFe 45, 10625 Berlin-Charlottenburg",       apptType: "pickup", scopeText: "2 Perserteppiche \u00B7 9,50 m\u00B2", priceStr: "114,00 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_mo_2", dateIso: "2027-01-04", slot: "09:30-11:30", includeTime: true, customer: "Sabine Richter (Test)",     phone: "0172 32004455", whatsapp: "0172 32004455", address: "Hauptstra\u00DFe 82, 12159 Berlin-Sch\u00F6neberg",    apptType: "pickup", scopeText: "1 Wollteppich \u00B7 6,00 m\u00B2",    priceStr: "72,00 \u20AC",  done: false, cgDemo472: true },
    { id: "demo_v472_mo_3", dateIso: "2027-01-04", slot: "10:00-12:00", includeTime: true, customer: "Mehmet Demir (Test)",       phone: "0157 55118899", whatsapp: "0157 55118899", address: "Schlo\u00DFstra\u00DFe 30, 12163 Berlin-Steglitz",     apptType: "pickup", scopeText: "3 Teppiche \u00B7 11,20 m\u00B2",      priceStr: "123,20 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_mo_4", dateIso: "2027-01-04", slot: "11:00-13:00", includeTime: true, customer: "Familie Hoffmann (Test)",   phone: "0170 88992233", whatsapp: "0170 88992233", address: "Clayallee 170, 14195 Berlin-Zehlendorf",               apptType: "pickup", scopeText: "1 Seidenteppich \u00B7 4,80 m\u00B2",  priceStr: "96,00 \u20AC",  done: false, cgDemo472: true },
    { id: "demo_v472_mo_5", dateIso: "2027-01-04", slot: "09:00-11:00", includeTime: true, customer: "Ayse Yilmaz (Test)",        phone: "0176 77441100", whatsapp: "0176 77441100", address: "Frankfurter Allee 73, 10247 Berlin-Friedrichshain",    apptType: "pickup", scopeText: "2 Teppiche \u00B7 8,40 m\u00B2",       priceStr: "84,00 \u20AC",  done: false, cgDemo472: true },
    { id: "demo_v472_mo_6", dateIso: "2027-01-04", slot: "10:00-12:00", includeTime: true, customer: "Kanzlei Bergmann (Test)",   phone: "030 61204410",  whatsapp: "",              address: "Oranienstra\u00DFe 164, 10969 Berlin-Kreuzberg",       apptType: "pickup", scopeText: "4 L\u00E4ufer \u00B7 14,00 m\u00B2",   priceStr: "154,00 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_mo_7", dateIso: "2027-01-04", slot: "11:00-13:00", includeTime: true, customer: "Hakan Kaya (Test)",         phone: "0163 90223344", whatsapp: "0163 90223344", address: "Karl-Marx-Stra\u00DFe 112, 12043 Berlin-Neuk\u00F6lln",apptType: "pickup", scopeText: "2 Shaggy \u00B7 7,50 m\u00B2",         priceStr: "82,50 \u20AC",  done: false, cgDemo472: true },
    { id: "demo_v472_mo_8", dateIso: "2027-01-04", slot: "12:00-14:00", includeTime: true, customer: "Petra Neumann (Test)",      phone: "0174 22336677", whatsapp: "0174 22336677", address: "K\u00F6penicker Landstra\u00DFe 186, 12437 Berlin-Treptow", apptType: "pickup", scopeText: "2 Teppiche \u00B7 6,80 m\u00B2",  priceStr: "68,00 \u20AC",  done: false, cgDemo472: true },

    // DIENSTAG 05.01.2027 (6 Termine -> 3 Nordwest/West + 3 Nordost/Suedost)
    { id: "demo_v472_di_1", dateIso: "2027-01-05", slot: "09:00-11:00", includeTime: true, customer: "Fatma Arslan (Test)",       phone: "0176 50112233", whatsapp: "0176 50112233", address: "M\u00FCllerstra\u00DFe 62, 13349 Berlin-Wedding",      apptType: "pickup", scopeText: "2 Teppiche \u00B7 8,00 m\u00B2",       priceStr: "80,00 \u20AC",  done: false, cgDemo472: true },
    { id: "demo_v472_di_2", dateIso: "2027-01-05", slot: "10:00-12:00", includeTime: true, customer: "Markus Klein (Test)",       phone: "0171 66778800", whatsapp: "0171 66778800", address: "Turmstra\u00DFe 38, 10551 Berlin-Moabit",              apptType: "pickup", scopeText: "1 Berber \u00B7 6,20 m\u00B2",         priceStr: "74,40 \u20AC",  done: false, cgDemo472: true },
    { id: "demo_v472_di_3", dateIso: "2027-01-05", slot: "11:00-13:00", includeTime: true, customer: "Atelier Krone (Test)",      phone: "030 88219900",  whatsapp: "",              address: "Kurf\u00FCrstendamm 182, 10707 Berlin-Wilmersdorf",    apptType: "pickup", scopeText: "3 Orientteppiche \u00B7 12,50 m\u00B2",priceStr: "162,50 \u20AC", done: false, cgDemo472: true },
    { id: "demo_v472_di_4", dateIso: "2027-01-05", slot: "09:30-11:30", includeTime: true, customer: "Julia Schneider (Test)",    phone: "0152 33445566", whatsapp: "0152 33445566", address: "Sch\u00F6nhauser Allee 94, 10439 Berlin-Prenzlauer Berg", apptType: "pickup", scopeText: "2 Teppiche \u00B7 7,00 m\u00B2",    priceStr: "70,00 \u20AC",  done: false, cgDemo472: true },
    { id: "demo_v472_di_5", dateIso: "2027-01-05", slot: "10:30-12:30", includeTime: true, customer: "Kemal \u00D6zt\u00FCrk (Test)", phone: "0176 81223399", whatsapp: "0176 81223399", address: "M\u00F6llendorffstra\u00DFe 48, 10367 Berlin-Lichtenberg", apptType: "pickup", scopeText: "2 Teppiche \u00B7 9,00 m\u00B2",  priceStr: "90,00 \u20AC",  done: false, cgDemo472: true },
    { id: "demo_v472_di_6", dateIso: "2027-01-05", slot: "12:00-14:00", includeTime: true, customer: "Kita Sonnenschein (Test)",  phone: "030 60442211",  whatsapp: "",              address: "Britzer Damm 90, 12347 Berlin-Britz",                  apptType: "pickup", scopeText: "4 Spielteppiche \u00B7 16,00 m\u00B2", priceStr: "136,00 \u20AC", done: false, cgDemo472: true }
  ];

  function hasDemoAppointments(){
    var all = readAllAppointments();
    for (var i = 0; i < all.length; i++) {
      if (all[i].cgDemo472 || String(all[i].id || "").indexOf("demo_v472_") === 0) return true;
    }
    return false;
  }

  function seedDemoAppointments(showFeedback){
    ["cg_v337_appointments_v1", "cg_v336_local_appointments_v1"].forEach(function(k){
      try {
        var raw = localStorage.getItem(k);
        var arr = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(arr)) arr = [];
        var existingIds = {};
        for (var i = 0; i < arr.length; i++) {
          if (arr[i] && arr[i].id) existingIds[arr[i].id] = true;
        }
        var added = false;
        for (var d = 0; d < DEMO_APPTS_V472.length; d++) {
          if (!existingIds[DEMO_APPTS_V472[d].id]) {
            arr.push(JSON.parse(JSON.stringify(DEMO_APPTS_V472[d])));
            added = true;
          }
        }
        if (added || !raw) localStorage.setItem(k, JSON.stringify(arr));
      } catch (_) {}
    });
    try { localStorage.setItem(DEMO_FLAG_KEY, "1"); } catch (_) {}
    if (showFeedback) toast(T().demoLoadedMsg);
  }

  function clearDemoAppointments(showFeedback){
    ["cg_v337_appointments_v1", "cg_v336_local_appointments_v1"].forEach(function(k){
      try {
        var raw = localStorage.getItem(k);
        if (!raw) return;
        var arr = JSON.parse(raw);
        if (!Array.isArray(arr)) return;
        var filtered = arr.filter(function(x){
          return x && !x.cgDemo472 && String(x.id || "").indexOf("demo_v472_") !== 0;
        });
        localStorage.setItem(k, JSON.stringify(filtered));
      } catch (_) {}
    });
    try { localStorage.setItem(DEMO_FLAG_KEY, "cleared"); } catch (_) {}
    if (showFeedback) toast(T().demoClearedMsg);
  }

  /* ================= 3) BERLIN PLZ- & BEZIRKS-KOORDINATEN ================= */
  var ZIP3_GEO = {
    "101": { n: "Mitte",                    lat: 52.5200, lon: 13.4050 },
    "102": { n: "Friedrichshain",           lat: 52.5158, lon: 13.4543 },
    "103": { n: "Lichtenberg",              lat: 52.5130, lon: 13.4995 },
    "104": { n: "Prenzlauer Berg",          lat: 52.5388, lon: 13.4244 },
    "105": { n: "Moabit / Tiergarten",      lat: 52.5260, lon: 13.3440 },
    "106": { n: "Charlottenburg",           lat: 52.5070, lon: 13.3140 },
    "107": { n: "Wilmersdorf / Sch\u00F6neberg", lat: 52.4950, lon: 13.3400 },
    "108": { n: "Sch\u00F6neberg",          lat: 52.4840, lon: 13.3560 },
    "109": { n: "Kreuzberg",                lat: 52.4986, lon: 13.4090 },
    "120": { n: "Neuk\u00F6lln",            lat: 52.4780, lon: 13.4380 },
    "121": { n: "Steglitz / Tempelhof",     lat: 52.4620, lon: 13.3560 },
    "122": { n: "Lichterfelde / Marienf.",  lat: 52.4260, lon: 13.3380 },
    "123": { n: "Britz / Rudow",            lat: 52.4320, lon: 13.4560 },
    "124": { n: "Treptow / Adlershof",      lat: 52.4580, lon: 13.5050 },
    "125": { n: "K\u00F6penick / Gr\u00FCnau", lat: 52.4420, lon: 13.5750 },
    "126": { n: "Marzahn / Hellersdorf",    lat: 52.5350, lon: 13.5680 },
    "130": { n: "Hohensch\u00F6nhausen",    lat: 52.5560, lon: 13.4950 },
    "131": { n: "Pankow",                   lat: 52.5820, lon: 13.4180 },
    "133": { n: "Wedding",                  lat: 52.5480, lon: 13.3660 },
    "134": { n: "Reinickendorf",            lat: 52.5740, lon: 13.3360 },
    "135": { n: "Spandau / Tegel",          lat: 52.5480, lon: 13.2180 },
    "136": { n: "Siemensstadt",             lat: 52.5380, lon: 13.2680 },
    "140": { n: "Westend / Grunewald",      lat: 52.5120, lon: 13.2650 },
    "141": { n: "Zehlendorf / Dahlem",      lat: 52.4420, lon: 13.2580 },
    "144": { n: "Potsdam",                  lat: 52.3906, lon: 13.0645 },
    "145": { n: "Teltow / Kleinmachnow",    lat: 52.3980, lon: 13.2620 },
    "149": { n: "Luckenwalde / Umland",     lat: 52.0886, lon: 13.1645 },
    "158": { n: "Blankenfelde / Zossen",    lat: 52.3320, lon: 13.4120 }
  };

  var NAME_GEO = [
    [/luckenwalde/i,           "Luckenwalde",      52.0886, 13.1645],
    [/neuk\u00F6lln|neukoelln|britz|buckow|rudow/i, "Neuk\u00F6lln", 52.466, 13.445],
    [/kreuzberg/i,             "Kreuzberg",        52.4986, 13.4090],
    [/wedding/i,               "Wedding",          52.5480, 13.3660],
    [/moabit|tiergarten/i,     "Moabit",           52.5260, 13.3440],
    [/mitte/i,                 "Mitte",            52.5200, 13.4050],
    [/friedrichshain/i,        "Friedrichshain",   52.5158, 13.4543],
    [/prenzlauer/i,            "Prenzlauer Berg",  52.5388, 13.4244],
    [/pankow|wei\u00DFensee/i, "Pankow",           52.5720, 13.4180],
    [/charlottenburg/i,        "Charlottenburg",   52.5070, 13.3140],
    [/wilmersdorf/i,           "Wilmersdorf",      52.4940, 13.3180],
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
        var sub = parseInt(zip5.slice(3), 10) || 0;
        return {
          zip: zip5,
          district: hit.n,
          lat: hit.lat + ((sub % 10) - 4.5) * 0.0020,
          lon: hit.lon + (Math.floor(sub / 10) - 4.5) * 0.0028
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
    var dLon = (a[1] - b[1]) * 67.6;
    return Math.sqrt(dLat * dLat + dLon * dLon);
  }

  /* Optimale Route mit festem Endpunkt Firma Luckenwalde (37):
     - Wenn startCoord == null (Auto-Start): Startet am entferntesten Punkt von Luckenwalde (Nord-Berlin)
       und arbeitet sich geordnet nach Sueden Richtung Firma Potsdamer Str. 37 durch!
     - Wenn startCoord gesetzt: Startet exakt am gewaehlten Startpunkt -> Stopps -> Firma (37)! */
  function optimizeVanStops(stops, startCoord, endCoord){
    if (stops.length <= 1) return stops.slice();
    var pool = stops.slice();
    var ord = [];
    var cur = startCoord;

    if (!cur) {
      // Auto-Start: am weitesten von der Firma Luckenwalde (37) entfernten Stopp zuerst anfahren!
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
        if (pool.length > 1) sc -= distKm(c, endCoord) * 0.14; // naeher an Firma gelegene Stopps ans Ende legen!
        if (sc < bestScore) { bestScore = sc; bestIdx = i; }
      }
      var picked = pool.splice(bestIdx, 1)[0];
      ord.push(picked);
      cur = [picked.lat, picked.lon];
    }

    function totalLen(arr){
      var sum = startCoord ? distKm(startCoord, [arr[0].lat, arr[0].lon]) : 0;
      for (var k = 0; k < arr.length - 1; k++) {
        sum += distKm([arr[k].lat, arr[k].lon], [arr[k + 1].lat, arr[k + 1].lon]);
      }
      sum += distKm([arr[arr.length - 1].lat, arr[arr.length - 1].lon], endCoord);
      return sum;
    }

    // 2-Opt Verfeinerung (beseitigt alle Umwege & Ueberkreuzungen)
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

  /* 2 zusammenhaengende Berliner Gebiete berechnen (West-Zone & Ost-Zone) */
  function splitIntoTwoZones(stops, start1Coord, start2Coord){
    if (stops.length <= 1) return [stops.slice(), []];
    if (stops.length === 2) {
      if (start1Coord && start2Coord) {
        var dA = distKm(start1Coord, [stops[0].lat, stops[0].lon]) + distKm(start2Coord, [stops[1].lat, stops[1].lon]);
        var dB = distKm(start1Coord, [stops[1].lat, stops[1].lon]) + distKm(start2Coord, [stops[0].lat, stops[0].lon]);
        return dA <= dB ? [[stops[0]], [stops[1]]] : [[stops[1]], [stops[0]]];
      }
      var byLon = stops.slice().sort(function(a, b){ return a.lon - b.lon; });
      return [[byLon[0]], [byLon[1]]];
    }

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
      if (spanLonKm >= spanLatKm * 0.85) return (a.lon - b.lon) || (b.lat - a.lat); // West vs. Ost bevorzugen!
      return (b.lat - a.lat) || (a.lon - b.lon);
    });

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

    var cg1 = centroid(g1), cg2 = centroid(g2);
    if (start1Coord && start2Coord) {
      var costDirect = distKm(start1Coord, cg1) + distKm(start2Coord, cg2);
      var costSwap   = distKm(start1Coord, cg2) + distKm(start2Coord, cg1);
      return costDirect <= costSwap ? [g1, g2] : [g2, g1];
    }
    // Ohne eigenen Startpunkt: Wagen 1 = West-Gebiet, Wagen 2 = Ost-Gebiet
    return cg1[1] <= cg2[1] ? [g1, g2] : [g2, g1];
  }

  function estimateKm(stops, startCoord, endCoord){
    if (!stops.length) return 0;
    var km = startCoord ? distKm(startCoord, [stops[0].lat, stops[0].lon]) : 0;
    for (var i = 0; i < stops.length - 1; i++) {
      km += distKm([stops[i].lat, stops[i].lon], [stops[i + 1].lat, stops[i + 1].lon]);
    }
    km += distKm([stops[stops.length - 1].lat, stops[stops.length - 1].lon], endCoord);
    return Math.round(km * 1.26);
  }

  /* ================= 4) SPEICHER (STARTPUNKT NIE STANDARDMAESSIG LUCKENWALDE!) ================= */
  function sanitizeStartAddr(a){
    var s = String(a || "").trim();
    // Migration aus v471: Firma Luckenwalde 37 war Endpunkt, niemals Standard-Startpunkt!
    if (/potsdamer\s+stra(?:ss|\u00DF)e\s+37.*14943\s+luckenwalde/i.test(s)) return "";
    return s;
  }
  function readStore(){
    var def = { start1: "", start2: "", sameStart: true, endAddr: FIXED_DEST, vanMode: "auto", routes: [] };
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return def;
      var o = JSON.parse(raw);
      if (!o || typeof o !== "object") return def;
      return {
        start1: sanitizeStartAddr(o.start1),
        start2: sanitizeStartAddr(o.start2),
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

  /* ================= 5) TERMINE & PINS EINLESEN ================= */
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

  function getStopsForDate(dateIso, includePins){
    var appts = readAllAppointments();
    var out = [], seenAddr = {};
    for (var i = 0; i < appts.length; i++) {
      var a = appts[i];
      var dk = String(a.dateIso || a.date || "").slice(0, 10);
      if (dk !== dateIso) continue;
      var addr = cleanAddr(a.address);
      if (!addr) continue;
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

  /* ================= 6) MAPS, WHATSAPP & BLUETENWEISSES PDF (MIT FALLBACK-DIALOG!) ================= */
  function formatFullAddr(a){
    var s = cleanAddr(a);
    if (!s) return "";
    return /berlin|luckenwalde|potsdam|teltow|\b\d{5}\b/i.test(s) ? s : (s + ", Berlin");
  }
  function buildMapsUrl(startAddr, stops){
    if (!stops.length) return "";
    var customStart = formatFullAddr(startAddr);
    var origin = customStart || formatFullAddr(stops[0].address);
    var wpList = customStart ? stops.slice(0, 9) : stops.slice(1, 10);
    var wps = wpList.map(function(st){ return formatFullAddr(st.address); }).join("|");
    return "https://www.google.com/maps/dir/?api=1" +
      "&origin=" + encodeURIComponent(origin) +
      "&destination=" + encodeURIComponent(FIXED_DEST) +
      (wps ? ("&waypoints=" + encodeURIComponent(wps)) : "") +
      "&travelmode=driving";
  }
  function openVanGoogleMaps(startAddr, stops){
    var url = buildMapsUrl(startAddr, stops);
    if (!url) return;
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }
  function openSingleStopMaps(addr){
    var q = formatFullAddr(addr);
    if (!q) return;
    var isApple = /iPhone|iPad|iPod/i.test(navigator.userAgent || "");
    var url = isApple
      ? ("https://maps.apple.com/?q=" + encodeURIComponent(q))
      : ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q));
    try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
  }
  function sendVanWhatsApp(vanTitle, dateIso, mode, startAddr, stops){
    if (!stops.length) return;
    var tr = T();
    var modeTxt = mode === "delivery" ? tr.tabDelivery : tr.tabPickup;
    var startShow = cleanAddr(startAddr) || (stops[0].address + " (1. Stopp)");
    var lines = [
      "*" + vanTitle + " \u2013 " + modeTxt + " (" + fmtDateDe(dateIso) + ")*",
      tr.startTag + ": " + startShow,
      ""
    ];
    for (var i = 0; i < stops.length; i++) {
      var st = stops[i];
      lines.push((i + 1) + ". *" + st.customer + "*" + (st.slot ? (" (" + st.slot + ")") : ""));
      lines.push("   " + st.address + (st.phone ? (" \u00B7 Tel: " + st.phone) : ""));
      if (st.scope || st.price) lines.push("   " + [st.scope, st.price].filter(Boolean).join(" \u00B7 "));
    }
    lines.push("");
    lines.push(tr.endTag + ": " + FIXED_DEST);
    lines.push("Maps: " + buildMapsUrl(startAddr, stops));
    var waUrl = "https://wa.me/?text=" + encodeURIComponent(lines.join("\n"));
    try { window.open(waUrl, "_blank", "noopener"); } catch (_) { location.href = waUrl; }
  }

  function openPdfFallbackDialog(htmlDoc){
    var dlg = document.getElementById("cgV472PdfDlg");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "cgV472PdfDlg";
      dlg.style.cssText = "padding:0;border:none;border-radius:12px;width:min(96vw,1220px);height:min(92vh,860px);max-width:none;max-height:none;background:#ffffff;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.45)";
      dlg.innerHTML = '<iframe id="cgV472PdfFrame" style="width:100%;height:100%;border:0;display:block;background:#fff"></iframe>';
      document.body.appendChild(dlg);
      window.addEventListener("message", function(ev){
        if (ev && ev.data === "cg_v472_close_pdf") {
          try { if (dlg.open) dlg.close(); } catch (_) {}
          dlg.removeAttribute("open");
        }
      });
      dlg.addEventListener("click", function(e){ if (e.target === dlg) { try { dlg.close(); } catch (_) {} } });
    }
    var fr = dlg.querySelector("#cgV472PdfFrame");
    if (fr) fr.srcdoc = htmlDoc;
    try { if (typeof dlg.showModal === "function") { if (dlg.open) dlg.close(); dlg.showModal(); return; } } catch (_) {}
    dlg.setAttribute("open", "");
  }

  function openRoutePdf(plan, onlyVanNo){
    var tr = T();
    var modeTxt = plan.mode === "delivery" ? tr.tabDelivery : tr.tabPickup;
    var vansToPrint = [];
    if ((!onlyVanNo || onlyVanNo === 1) && plan.van1.length) {
      vansToPrint.push({ no: 1, title: tr.van1, start: plan.start1, stops: plan.van1 });
    }
    if ((!onlyVanNo || onlyVanNo === 2) && plan.van2.length) {
      vansToPrint.push({ no: 2, title: tr.van2, start: plan.sameStart ? plan.start1 : plan.start2, stops: plan.van2 });
    }
    if (!vansToPrint.length) return;

    var sheetsHtml = vansToPrint.map(function(v, idx){
      var dists = [];
      v.stops.forEach(function(s){ if (s.district && dists.indexOf(s.district) === -1) dists.push(s.district); });
      var startShow = cleanAddr(v.start) || (v.stops[0].address + " (1. Stopp)");
      var startCoord = cleanAddr(v.start) ? [geoFromAddress(v.start).lat, geoFromAddress(v.start).lon] : null;
      var km = estimateKm(v.stops, startCoord, FIXED_DEST_COORD);

      var rows = v.stops.map(function(st, i){
        return '<tr>' +
          '<td data-mlbl="' + esc(tr.pdfCols.chk) + '" class="c-chk"><span class="chk-box"></span></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.no) + '" class="c-no"><b>' + (i + 1) + '</b></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.dist) + '" class="c-dist"><span class="dpill">' + esc(st.district + (st.zip ? (' \u00B7 ' + st.zip) : '')) + '</span></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.time) + '" class="c-tm">' + esc(st.slot || "\u2014") + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.cust) + '" class="c-nm"><b>' + esc(st.customer) + '</b></td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.phone) + '" class="c-ph">' + esc(st.phone || "\u2014") + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.addr) + '" class="c-ad">' + esc(st.address) + '</td>' +
          '<td data-mlbl="' + esc(tr.pdfCols.scope) + '" class="c-sc">' + esc([st.scope, st.price].filter(Boolean).join(" \u00B7 ") || "\u2014") + '</td>' +
        '</tr>';
      }).join("");

      return '<section class="paper' + (idx > 0 ? ' has-break' : '') + '">' +
        '<header class="p-head">' +
          '<div class="brand"><h1>' + esc(tr.pdfDocTitle) + ' \u2013 ' + esc(v.title) + '</h1><p>' + esc(tr.pdfSub) + '</p></div>' +
          '<div class="meta">' +
            '<span class="chip is-day">' + esc(modeTxt) + ' \u00B7 ' + esc(fmtDateDe(plan.dateIso)) + '</span>' +
            '<span class="chip">' + v.stops.length + ' ' + esc(tr.stopsUnit) + ' \u00B7 ~' + km + ' km</span>' +
          '</div>' +
        '</header>' +
        '<div class="route-info">' +
          '<div><b>' + esc(tr.startTag) + ':</b> ' + esc(startShow) + '</div>' +
          '<div><b>Tour:</b> ' + esc(dists.join(" \u2192 ")) + '</div>' +
        '</div>' +
        '<div class="p-body">' +
          '<table><thead><tr>' +
            '<th>' + esc(tr.pdfCols.chk) + '</th>' +
            '<th>' + esc(tr.pdfCols.no) + '</th>' +
            '<th>' + esc(tr.pdfCols.dist) + '</th>' +
            '<th>' + esc(tr.pdfCols.time) + '</th>' +
            '<th>' + esc(tr.pdfCols.cust) + '</th>' +
            '<th>' + esc(tr.pdfCols.phone) + '</th>' +
            '<th>' + esc(tr.pdfCols.addr) + '</th>' +
            '<th>' + esc(tr.pdfCols.scope) + '</th>' +
          '</tr></thead><tbody>' + rows + '</tbody></table>' +
        '</div>' +
        '<footer class="p-foot">' +
          '<div class="end-box">\uD83C\uDFC1 <b>' + esc(tr.endTag) + ':</b> ' + esc(FIXED_DEST) + '</div>' +
          '<div class="stand">Clean&amp;Go Berlin \u00B7 ' + esc(new Date().toLocaleDateString("de-DE")) + '</div>' +
        '</footer>' +
      '</section>';
    }).join("");

    var htmlDoc = '<!doctype html><html lang="' + getLang() + '" data-theme="light"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + esc(tr.pdfDocTitle) + '</title><style>' +
      '*{box-sizing:border-box;margin:0;padding:0}' +
      ':root,html,body{background:#e2e8f0;color:#0f172a;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
      '.ctrl-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:9px 12px;background:#ffffff;border-bottom:1.5px solid #cbd5e1}' +
      '.pv-tag{padding:4px 10px;border-radius:999px;background:#e0f2fe;border:1px solid #2CA4BE;color:#0c4a6e;font-size:.72rem;font-weight:800}' +
      '.ctrl-acts{display:flex;gap:6px;flex-wrap:wrap}' +
      '.btn{height:32px;padding:0 12px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:.76rem;font-weight:800;cursor:pointer}' +
      '.btn.is-pri{background:#0e7490;border-color:#0e7490;color:#ffffff}' +
      '.btn.is-tog{background:#e0f2fe;border-color:#2CA4BE;color:#0c4a6e}' +
      '.desk{padding:14px 10px 26px;overflow-x:auto}' +
      '.paper{width:277mm;max-width:100%;margin:0 auto 14px auto;background:#ffffff;border-radius:10px;border:1px solid #cbd5e1;box-shadow:0 8px 24px rgba(15,23,42,.10);overflow:hidden}' +
      '.p-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:12px 14px;border-bottom:2px solid #2CA4BE}' +
      '.brand h1{font-size:15.5px;font-weight:900;color:#0f172a}.brand p{font-size:10.5px;color:#475569;margin-top:2px}' +
      '.meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}' +
      '.chip{padding:3px 9px;border-radius:999px;background:#f1f5f9;border:1px solid #cbd5e1;font-size:10.5px;font-weight:800;white-space:nowrap}' +
      '.chip.is-day{background:#0f172a;border-color:#0f172a;color:#ffffff}' +
      '.route-info{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:7px 14px;background:#f8fafc;border-bottom:1px solid #e2e8f0;font-size:11px;color:#334155}' +
      '.p-body{padding:10px 14px}' +
      'table{width:100%;border-collapse:collapse;font-size:11.2px}' +
      'th{padding:6px 6px;background:#f1f5f9;color:#0c4a6e;font-size:9.8px;text-transform:uppercase;text-align:left;border-bottom:1.5px solid #2CA4BE}' +
      'td{padding:6.5px 6px;border-bottom:1px solid #e2e8f0;vertical-align:top}' +
      '.chk-box{display:inline-block;width:14px;height:14px;border:1.6px solid #0e7490;border-radius:3px}' +
      '.dpill{display:inline-block;padding:2px 6px;border-radius:999px;background:#e0f2fe;color:#0c4a6e;font-size:10px;font-weight:800;white-space:nowrap}' +
      '.p-foot{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:9px 14px;background:#f0fdf4;border-top:1.5px solid #86efac;font-size:11.2px;color:#166534}' +
      '.stand{font-size:10px;color:#64748b}' +
      /* MOBIL / HOCHFORMAT-LAYOUT (BILDSCHIRM + DRUCK!) */
      'body.is-mob .paper{width:100%;max-width:720px}' +
      'body.is-mob .p-head{flex-direction:column}' +
      'body.is-mob table,body.is-mob tbody{display:block;width:100%}' +
      'body.is-mob thead{display:none}' +
      'body.is-mob tbody tr{display:flex;flex-direction:column;gap:2px;padding:8px 10px;margin-bottom:8px;border:1px solid #cbd5e1;border-radius:9px;background:#fff;break-inside:avoid}' +
      'body.is-mob tbody td{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:3.5px 0;border-bottom:1px dashed #e2e8f0;text-align:right;font-size:11.8px}' +
      'body.is-mob tbody td:last-child{border-bottom:none}' +
      'body.is-mob tbody td::before{content:attr(data-mlbl);font-weight:800;font-size:10px;text-transform:uppercase;color:#0c4a6e;text-align:left;flex:0 0 auto}' +
      /* BLUETENWEISSER DRUCK (0 GRAUE FLAECHE!) */
      '@media print{' +
        ':root,html,body,.desk,.paper{background:#ffffff!important;background-color:#ffffff!important;box-shadow:none!important}' +
        '.ctrl-bar{display:none!important}' +
        '.desk{padding:0!important;overflow:visible!important}' +
        '.paper{width:100%!important;max-width:none!important;border:none!important;border-radius:0!important;margin:0!important}' +
        '.paper.has-break{break-before:page!important;page-break-before:always!important}' +
      '}' +
      '</style><style id="cgV472PageRule"></style></head><body>' +
      '<div class="ctrl-bar">' +
        '<span class="pv-tag" id="cgV472PvTag">A4 Querformat</span>' +
        '<div class="ctrl-acts">' +
          '<button type="button" class="btn is-tog" id="cgV472ModeBtn"></button>' +
          '<button type="button" class="btn is-pri" onclick="window.print()">' + esc(tr.pdfPrint) + '</button>' +
          '<button type="button" class="btn" onclick="try{window.parent.postMessage(\'cg_v472_close_pdf\',\'*\')}catch(_){}try{window.close()}catch(_){}">' + esc(tr.pdfClose) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="desk">' + sheetsHtml + '</div>' +
      '<script>(function(){' +
        'var pr=document.getElementById("cgV472PageRule"),btn=document.getElementById("cgV472ModeBtn"),tag=document.getElementById("cgV472PvTag");' +
        'var lA4=' + JSON.stringify(tr.pdfA4) + ',lMob=' + JSON.stringify(tr.pdfMob) + ';' +
        'function setMode(mob){' +
          'document.body.classList.toggle("is-mob",!!mob);' +
          'pr.textContent=mob?"@page{size:A4 portrait;margin:7mm}":"@page{size:A4 landscape;margin:8mm}";' +
          'btn.textContent=mob?lA4:lMob;' +
          'tag.textContent=mob?lMob:lA4;' +
        '}' +
        'btn.addEventListener("click",function(){setMode(!document.body.classList.contains("is-mob"));});' +
        'setMode((window.innerWidth||1024)<=860);' +
      '})();<' + '/script></body></html>';

    var w = null;
    try { w = window.open("", "_blank"); } catch (_) {}
    if (w && w.document) {
      w.document.open(); w.document.write(htmlDoc); w.document.close();
    } else {
      openPdfFallbackDialog(htmlDoc);
    }
  }

  /* ================= 7) EIGENSTAENDIGES 2-WAGEN-TOURENPLANER-FENSTER ================= */
  var curState = null;

  function openRouteModal(){
    var st = readStore();
    var dates = getAvailableDates();
    var initDate = "2027-01-04";
    if (!dates.some(function(d){ return d.iso === initDate; })) {
      initDate = dates.length ? dates[0].iso : todayIso();
    }

    curState = {
      mode: "pickup",
      dateIso: initDate,
      vanMode: st.vanMode || "auto",
      includePins: false,
      start1: st.start1 || "",
      start2: st.start2 || "",
      sameStart: st.sameStart !== false,
      van1: [],
      van2: []
    };

    loadSavedForCurrentOrCalc(false);
    renderRouteModal();
  }

  function loadSavedForCurrentOrCalc(forceCalc){
    var st = readStore();
    if (!forceCalc) {
      for (var i = 0; i < st.routes.length; i++) {
        var r = st.routes[i];
        if (r.dateIso === curState.dateIso && r.mode === curState.mode) {
          curState.start1 = sanitizeStartAddr(r.start1);
          curState.start2 = sanitizeStartAddr(r.start2);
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
    var rawStops = getStopsForDate(curState.dateIso, curState.includePins);
    var s1Str = cleanAddr(curState.start1);
    var s2Str = cleanAddr(curState.sameStart ? curState.start1 : curState.start2);
    var s1Coord = s1Str ? [geoFromAddress(s1Str).lat, geoFromAddress(s1Str).lon] : null;
    var s2Coord = s2Str ? [geoFromAddress(s2Str).lat, geoFromAddress(s2Str).lon] : null;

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
    var sStr = cleanAddr(startAddr);
    var sCoord = sStr ? [geoFromAddress(sStr).lat, geoFromAddress(sStr).lon] : null;
    var km = estimateKm(stops, sCoord, FIXED_DEST_COORD);
    var districts = [];
    stops.forEach(function(s){ if (s.district && districts.indexOf(s.district) === -1) districts.push(s.district); });
    var startDisplay = sStr || (stops.length ? (stops[0].address + " (Auto 1. Stopp)") : tr.autoStartLbl);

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
      '<div class="cg-v471-ep"><b>' + esc(tr.startTag) + ':</b> ' + esc(startDisplay) + '</div>' +
      '<div class="cg-v471-slist">' + (listHtml || '<div class="cg-v471-vempty">\u2014</div>') + '</div>' +
      '<div class="cg-v471-ep is-end">\uD83C\uDFC1 <b>' + esc(tr.endTag) + ':</b> ' + esc(FIXED_DEST) + '</div>' +
      (stops.length ? (
        '<div class="cg-v471-vbtns">' +
          '<button type="button" class="cg-v471-btn is-pri" data-act="maps" data-van="' + vanNo + '">' + esc(tr.mapsBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-wa" data-act="wa" data-van="' + vanNo + '">' + esc(tr.waBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn" data-act="pdf1" data-van="' + vanNo + '">' + esc(tr.pdfVanBtn) + '</button>' +
        '</div>'
      ) : '') +
    '</section>';
  }

  function renderRouteModal(){
    var tr = T();
    var st = readStore();
    var dates = getAvailableDates();
    var demoActive = hasDemoAppointments();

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
      var isOn = cleanAddr(curState.start1) === cleanAddr(pr.addr);
      return '<button type="button" class="cg-v471-pchip' + (isOn ? ' is-cur' : '') + '" data-preset="' + esc(pr.addr) + '">' + esc(pr.lbl) + '</button>';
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
            '<div class="cg-v471-chips">' +
              (dateChips ? ('<em>' + esc(tr.daysWithAppts) + '</em>' + dateChips) : '') +
              '<button type="button" class="cg-v471-dchip is-demo" id="cgV472DemoBtn">' + esc(demoActive ? tr.demoClearBtn : tr.demoLoadBtn) + '</button>' +
            '</div>' +

            '<div class="cg-v471-starts">' +
              '<label class="cg-v471-fld"><span>' + esc(tr.start1Lbl) + '</span><input type="text" id="cgV471Start1" placeholder="' + esc(tr.startPh) + '" value="' + esc(curState.start1) + '"></label>' +
              '<div class="cg-v471-chips">' + presetChips + '</div>' +
              '<label class="cg-v471-chk"><input type="checkbox" id="cgV471SameStart"' + (curState.sameStart ? ' checked' : '') + '><span>' + esc(tr.sameStart) + '</span></label>' +
              (!curState.sameStart ? ('<label class="cg-v471-fld"><span>' + esc(tr.start2Lbl) + '</span><input type="text" id="cgV471Start2" placeholder="' + esc(tr.startPh) + '" value="' + esc(curState.start2) + '"></label>') : '') +
              '<div class="cg-v471-fixed-end"><span>\uD83C\uDFC1 ' + esc(tr.endLbl) + ':</span> <strong>' + esc(FIXED_DEST) + '</strong></div>' +
              '<label class="cg-v471-chk"><input type="checkbox" id="cgV471IncPins"' + (curState.includePins ? ' checked' : '') + '><span>' + esc(tr.incPinsLbl) + '</span></label>' +
            '</div>' +

            '<div class="cg-v471-actbar">' +
              '<button type="button" class="cg-v471-btn is-pri" id="cgV471CalcBtn">' + esc(tr.calcBtn) + '</button>' +
              '<button type="button" class="cg-v471-btn is-ok" id="cgV471SaveBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.saveBtn) + '</button>' +
              '<button type="button" class="cg-v471-btn is-pdf" id="cgV471PrintBtn"' + (!totalStops ? ' disabled' : '') + '>' + esc(tr.pdfAllBtn) + '</button>' +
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
      if (s1) curState.start1 = s1.value.trim();
      if (ss) curState.sameStart = !!ss.checked;
      if (s2) curState.start2 = s2.value.trim();
      else if (curState.sameStart) curState.start2 = curState.start1;
      if (ip) curState.includePins = !!ip.checked;
    }

    ov.querySelector("#cgV472DemoBtn").addEventListener("click", function(){
      readInputsIntoState();
      if (hasDemoAppointments()) {
        clearDemoAppointments(true);
      } else {
        seedDemoAppointments(true);
        curState.dateIso = "2027-01-04";
      }
      calculateCurrentRoutes(false);
      renderRouteModal();
    });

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
        curState.start1 = b.getAttribute("data-preset") || "";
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
      openRoutePdf(curState, 0);
    });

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
        if (act === "pdf1") { openRoutePdf(curState, van); return; }
        if (act === "go1" && arr[idx]) { openSingleStopMaps(arr[idx].address); return; }
        if (act === "up" && idx > 0) { var t1 = arr[idx - 1]; arr[idx - 1] = arr[idx]; arr[idx] = t1; renderRouteModal(); return; }
        if (act === "dn" && idx < arr.length - 1) { var t2 = arr[idx + 1]; arr[idx + 1] = arr[idx]; arr[idx] = t2; renderRouteModal(); return; }
        if (act === "swap" && arr[idx]) { oth.push(arr.splice(idx, 1)[0]); renderRouteModal(); return; }
      });
    });

    ov.querySelectorAll("[data-sload]").forEach(function(b){
      b.addEventListener("click", function(){
        var id = b.getAttribute("data-sload");
        var store = readStore();
        for (var i = 0; i < store.routes.length; i++) {
          if (store.routes[i].id === id) {
            var r = store.routes[i];
            curState.mode = r.mode || "pickup";
            curState.dateIso = r.dateIso;
            curState.start1 = sanitizeStartAddr(r.start1);
            curState.start2 = sanitizeStartAddr(r.start2);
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
            curState.start1 = sanitizeStartAddr(r.start1);
            curState.start2 = sanitizeStartAddr(r.start2);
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

  /* ================= 8) BUTTON-INJEKTION & EINMALIGES SEEDEN DER MO/DI TEST-TERMINE ================= */
  var mutating = false;
  function injectButtons(){
    if (mutating) return;
    mutating = true;
    try {
      var tr = T();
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

  function boot(){
    // Einmalig die 14 Test-Termine fuer Mo 04.01.2027 & Di 05.01.2027 zum sofortigen Testen anlegen
    // (koennen im Tourenplaner mit 1 Klick jederzeit wieder spurlos entfernt werden!)
    try {
      if (!localStorage.getItem(DEMO_FLAG_KEY)) {
        seedDemoAppointments(false);
      }
    } catch (_) {}
    injectButtons();
    setTimeout(injectButtons, 800);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();