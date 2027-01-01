/* Clean&Go Berlin - v475 Supervisor-Rechte, Test-Kunden+Termine (KD-1001..1014) & Daten-/Loesch-Manager
   - Basis (Preisrechner, Angebot senden, Terminbestaetigung) bleibt IMMER aktiv
   - Defaults: Kunden/Termine/Pins/Loesch-Tools = EIN | Tourenplan, 4-Stufen/Maps, Schadensfotos = AUS
   - 14 Test-Kunden (mit Kundennummer) + 14 verknuepfte Termine (Mo 04.01. & Di 05.01.2027)
   - Sync-sicherer Cloud-Push nach jedem Laden oder Loeschen (Desktop, S26 Ultra & iPhone 13 Pro) */
(function(){
  "use strict";
  if (window.__cgV475PermsDataInit) return;
  window.__cgV475PermsDataInit = true;
  window.__cgV474PermsInit     = true;

  var PERMS_KEY      = "cg_v474_sup_perms_v1";
  var DEMO_STATE_KEY = "cg_v475_demo_state_v1";
  var CUST_KEYS      = ["cg_v337_customers_v1", "cg_v336_local_customers_v1"];
  var APPT_KEYS      = ["cg_v337_appointments_v1", "cg_v336_local_appointments_v1"];
  var ROUTE_KEY      = "cg_v471_routes_v1";
  var SEQ_KEY        = "cg_v452_cust_seq_v1";

  /* ZENTRALER MODUL-KATALOG */
  var CATALOG = [
    { id: "routes",        group: "pro",  def: false, cls: "cg-perm-no-routes",       ico: "\uD83D\uDE90" },
    { id: "orderWorkflow", group: "pro",  def: false, cls: "cg-perm-no-workflow",     ico: "\uD83D\uDDFA\uFE0F" },
    { id: "damagePhotos",  group: "pro",  def: false, cls: "cg-perm-no-damage",       ico: "\uD83D\uDCF8" },
    { id: "customers",     group: "core", def: true,  cls: "cg-perm-no-customers",    ico: "\uD83D\uDC65" },
    { id: "appointments",  group: "core", def: true,  cls: "cg-perm-no-appointments", ico: "\uD83D\uDCC5" },
    { id: "pins",          group: "core", def: true,  cls: "cg-perm-no-pins",         ico: "\uD83D\uDCCC" },
    { id: "deleteTools",   group: "core", def: true,  cls: "cg-perm-no-deltools",     ico: "\uD83E\uDDF9" }
  ];

  /* 14 REALISTISCHE TEST-KUNDEN (KD-1001..KD-1014) + VERKNUEPFTE TERMINE (MO 04.01. & DI 05.01.2027) */
  var DEMO_ITEMS = [
    { no: "KD-1001", day: "2027-01-04", slot: "09:00-11:00", name: "Dr. Thomas Weber (Test)",   phone: "0176 41001122", wa: "0176 41001122", email: "weber@beispiel.de",     addr: "Kantstra\u00DFe 45, 10625 Berlin-Charlottenburg",         scope: "2 Perserteppiche \u00B7 9,50 m\u00B2",  price: "114,00 \u20AC" },
    { no: "KD-1002", day: "2027-01-04", slot: "09:30-11:30", name: "Sabine Richter (Test)",     phone: "0172 32004455", wa: "0172 32004455", email: "richter@beispiel.de",   addr: "Hauptstra\u00DFe 82, 12159 Berlin-Sch\u00F6neberg",       scope: "1 Wollteppich \u00B7 6,00 m\u00B2",     price: "72,00 \u20AC" },
    { no: "KD-1003", day: "2027-01-04", slot: "10:00-12:00", name: "Mehmet Demir (Test)",       phone: "0157 55118899", wa: "0157 55118899", email: "demir@beispiel.de",     addr: "Schlo\u00DFstra\u00DFe 30, 12163 Berlin-Steglitz",        scope: "3 Teppiche \u00B7 11,20 m\u00B2",       price: "123,20 \u20AC" },
    { no: "KD-1004", day: "2027-01-04", slot: "11:00-13:00", name: "Familie Hoffmann (Test)",   phone: "0170 88992233", wa: "0170 88992233", email: "hoffmann@beispiel.de",  addr: "Clayallee 170, 14195 Berlin-Zehlendorf",                  scope: "1 Seidenteppich \u00B7 4,80 m\u00B2",   price: "96,00 \u20AC" },
    { no: "KD-1005", day: "2027-01-04", slot: "09:00-11:00", name: "Ayse Yilmaz (Test)",        phone: "0176 77441100", wa: "0176 77441100", email: "yilmaz@beispiel.de",    addr: "Frankfurter Allee 73, 10247 Berlin-Friedrichshain",       scope: "2 Teppiche \u00B7 8,40 m\u00B2",        price: "84,00 \u20AC" },
    { no: "KD-1006", day: "2027-01-04", slot: "10:00-12:00", name: "Kanzlei Bergmann (Test)",   phone: "030 61204410",  wa: "",              email: "kanzlei@beispiel.de",   addr: "Oranienstra\u00DFe 164, 10969 Berlin-Kreuzberg",          scope: "4 L\u00E4ufer \u00B7 14,00 m\u00B2",    price: "154,00 \u20AC" },
    { no: "KD-1007", day: "2027-01-04", slot: "11:00-13:00", name: "Hakan Kaya (Test)",         phone: "0163 90223344", wa: "0163 90223344", email: "kaya@beispiel.de",      addr: "Karl-Marx-Stra\u00DFe 112, 12043 Berlin-Neuk\u00F6lln",   scope: "2 Shaggy \u00B7 7,50 m\u00B2",          price: "82,50 \u20AC" },
    { no: "KD-1008", day: "2027-01-04", slot: "12:00-14:00", name: "Petra Neumann (Test)",      phone: "0174 22336677", wa: "0174 22336677", email: "neumann@beispiel.de",   addr: "K\u00F6penicker Landstra\u00DFe 186, 12437 Berlin-Treptow", scope: "2 Teppiche \u00B7 6,80 m\u00B2",      price: "68,00 \u20AC" },
    { no: "KD-1009", day: "2027-01-05", slot: "09:00-11:00", name: "Fatma Arslan (Test)",       phone: "0176 50112233", wa: "0176 50112233", email: "arslan@beispiel.de",    addr: "M\u00FCllerstra\u00DFe 62, 13349 Berlin-Wedding",         scope: "2 Teppiche \u00B7 8,00 m\u00B2",        price: "80,00 \u20AC" },
    { no: "KD-1010", day: "2027-01-05", slot: "10:00-12:00", name: "Markus Klein (Test)",       phone: "0171 66778800", wa: "0171 66778800", email: "klein@beispiel.de",     addr: "Turmstra\u00DFe 38, 10551 Berlin-Moabit",                 scope: "1 Berber \u00B7 6,20 m\u00B2",          price: "74,40 \u20AC" },
    { no: "KD-1011", day: "2027-01-05", slot: "11:00-13:00", name: "Atelier Krone (Test)",      phone: "030 88219900",  wa: "",              email: "krone@beispiel.de",     addr: "Kurf\u00FCrstendamm 182, 10707 Berlin-Wilmersdorf",       scope: "3 Orientteppiche \u00B7 12,50 m\u00B2", price: "162,50 \u20AC" },
    { no: "KD-1012", day: "2027-01-05", slot: "09:30-11:30", name: "Julia Schneider (Test)",    phone: "0152 33445566", wa: "0152 33445566", email: "schneider@beispiel.de", addr: "Sch\u00F6nhauser Allee 94, 10439 Berlin-Prenzlauer Berg", scope: "2 Teppiche \u00B7 7,00 m\u00B2",        price: "70,00 \u20AC" },
    { no: "KD-1013", day: "2027-01-05", slot: "10:30-12:30", name: "Kemal \u00D6zt\u00FCrk (Test)", phone: "0176 81223399", wa: "0176 81223399", email: "oeztuerk@beispiel.de", addr: "M\u00F6llendorffstra\u00DFe 48, 10367 Berlin-Lichtenberg", scope: "2 Teppiche \u00B7 9,00 m\u00B2",     price: "90,00 \u20AC" },
    { no: "KD-1014", day: "2027-01-05", slot: "12:00-14:00", name: "Kita Sonnenschein (Test)",  phone: "030 60442211",  wa: "",              email: "kita@beispiel.de",      addr: "Britzer Damm 90, 12347 Berlin-Britz",                     scope: "4 Spielteppiche \u00B7 16,00 m\u00B2",  price: "136,00 \u20AC" }
  ];

  var I18N = {
    de: {
      secTitle: "\uD83D\uDEE1\uFE0F Mitarbeiter-Module & Rechte (Admin)",
      secSub: "Steuert sofort auf allen Ger\u00E4ten, welche Funktionen Mitarbeiter nutzen d\u00FCrfen.",
      baseBadge: "\u2705 Basis immer aktiv: Preisrechner \u00B7 Angebot senden \u00B7 Terminbest\u00E4tigung",
      grpPro: "Neue Funktionen (Standard: AUS)",
      grpCore: "Bestehende Bereiche (Standard: EIN)",
      pMin: "\uD83D\uDD12 Nur Preisrechner",
      pStd: "\u2728 Standard",
      pAll: "\uD83D\uDE80 Alle EIN",
      stateOn: "EIN",
      stateOff: "AUS",
      savedToast: "\uD83D\uDEE1\uFE0F Mitarbeiter-Rechte aktualisiert & synchronisiert",
      lockedMsg: "\uD83D\uDD12 Diese Funktion ist aktuell vom Supervisor deaktiviert.",
      mods: {
        routes:        { n: "Tourenplan & Routen",                 d: "1\u20136 Wagen, ETA, Fahrer-WhatsApp & 1-Seiten-PDF" },
        orderWorkflow: { n: "4-Stufen-Status & 1-Klick-Maps",      d: "Abholung/W\u00E4sche/Bereit/Bezahlt + Routen-Symbol" },
        damagePhotos:  { n: "Schadens-Notiz & Beweisfotos",        d: "Vorher-Dokumentation mit bis zu 3 Fotos pro Auftrag" },
        customers:     { n: "Kundenliste & Kundenaufnahme",        d: "Kundendatenbank, Kunden-PDF/Excel & Kunden-Auswahl" },
        appointments:  { n: "Termine & Terminkalender",            d: "Termin-Verwaltung, Terminplan-PDF & Kalender-Buttons" },
        pins:          { n: "Multi-Pins / Pin-Dock",               d: "Schnell-Pins f\u00FCr parallele Auftr\u00E4ge & Tages-Filter" },
        deleteTools:   { n: "L\u00F6sch- & Daten-Werkzeuge",       d: "Kundenliste, Termine & Testdaten im Mitarbeiter-Bereich l\u00F6schen" }
      },
      dmBtn: "\uD83E\uDDF9 Daten / L\u00F6schen",
      dmTitle: "\uD83E\uDDF9 Daten, Testkunden & L\u00F6sch-Verwaltung",
      dmSub: "Testdaten mit Kundennummer laden oder Kundenliste & Termine gezielt bereinigen (inkl. Cloud-Sync).",
      statCust: "Kunden",
      statAppt: "Termine",
      statDemo: "Testdaten",
      btnSeedDemo: "\uD83E\uDDEA 14 Test-Kunden (KD-1001\u20131014) & Termine Mo/Di laden",
      btnClearDemo: "\uD83E\uDDF9 Nur Test-Kunden & Test-Termine entfernen",
      btnDelDone: "\u2705 Nur erledigte Termine l\u00F6schen",
      btnDelAppts: "\uD83D\uDDD1\uFE0F Alle Termine l\u00F6schen",
      btnDelCusts: "\uD83D\uDDD1\uFE0F Alle Kunden l\u00F6schen",
      btnDelRoutes: "\uD83D\uDDD1\uFE0F Gespeicherte Touren l\u00F6schen",
      confirmTitle: "Sicherheits-Best\u00E4tigung",
      confirmYes: "Ja, jetzt ausf\u00FChren",
      confirmNo: "Abbrechen",
      cClearDemo: "Alle 14 Test-Kunden (KD-1001\u20131014) und ihre Test-Termine entfernen? Echte Kunden & Termine bleiben erhalten.",
      cDelDone: "Alle als erledigt markierten Termine dauerhaft l\u00F6schen?",
      cDelAppts: "ACHTUNG: Wirklich ALLE Termine aus der Terminliste auf allen Ger\u00E4ten l\u00F6schen?",
      cDelCusts: "ACHTUNG: Wirklich ALLE Kunden aus der Kundenliste auf allen Ger\u00E4ten l\u00F6schen?",
      cDelRoutes: "Alle gespeicherten 2-Wagen-Touren l\u00F6schen?",
      msgSeeded: "\u2705 14 Test-Kunden (KD-1001\u20131014) & 14 Termine (Mo/Di) gespeichert!",
      msgClearedDemo: "\uD83E\uDDF9 Alle Test-Kunden & Test-Termine entfernt.",
      msgDelDone: "\u2705 Erledigte Termine gel\u00F6scht.",
      msgDelAppts: "\uD83D\uDDD1\uFE0F Alle Termine gel\u00F6scht & synchronisiert.",
      msgDelCusts: "\uD83D\uDDD1\uFE0F Alle Kunden gel\u00F6scht & synchronisiert.",
      msgDelRoutes: "\uD83D\uDDD1\uFE0F Gespeicherte Touren gel\u00F6scht."
    },
    tr: {
      secTitle: "\uD83D\uDEE1\uFE0F \u00C7al\u0131\u015Fan Mod\u00FClleri & Yetkiler (Admin)",
      secSub: "\u00C7al\u0131\u015Fanlar\u0131n hangi \u00F6zellikleri kullanabilece\u011Fini t\u00FCm cihazlarda an\u0131nda y\u00F6netir.",
      baseBadge: "\u2705 Temel her zaman aktif: Fiyat Hesaplay\u0131c\u0131 \u00B7 Teklif G\u00F6nder \u00B7 Randevu Onay\u0131",
      grpPro: "Yeni \u00D6zellikler (Varsay\u0131lan: KAPALI)",
      grpCore: "Mevcut B\u00F6l\u00FCmler (Varsay\u0131lan: A\u00C7IK)",
      pMin: "\uD83D\uDD12 Sadece Hesaplay\u0131c\u0131",
      pStd: "\u2728 Standart",
      pAll: "\uD83D\uDE80 T\u00FCm\u00FC A\u00C7IK",
      stateOn: "A\u00C7IK",
      stateOff: "KAPALI",
      savedToast: "\uD83D\uDEE1\uFE0F Yetkiler g\u00FCncellendi & senkronize edildi",
      lockedMsg: "\uD83D\uDD12 Bu \u00F6zellik Supervisor taraf\u0131ndan kapal\u0131.",
      mods: {
        routes:        { n: "Rota Plan\u0131 & Turlar",              d: "1\u20136 Ara\u00E7, ETA, \u015Eof\u00F6r WhatsApp & 1 Sayfa PDF" },
        orderWorkflow: { n: "4 A\u015Famal\u0131 Durum & Navigasyon",d: "Al\u0131m/Y\u0131kama/Haz\u0131r/\u00D6dendi + 1-T\u0131k Harita" },
        damagePhotos:  { n: "Hasar Notu & Kan\u0131t Foto\u011Fraflar\u0131", d: "Sipari\u015F ba\u015F\u0131na 3 foto\u011Frafa kadar \u00F6n kay\u0131t" },
        customers:     { n: "M\u00FC\u015Fteri Listesi & Kay\u0131t",d: "M\u00FC\u015Fteri veritaban\u0131, PDF/Excel & se\u00E7im" },
        appointments:  { n: "Randevular & Takvim",                 d: "Randevu y\u00F6netimi, PDF plan & takvim butonlar\u0131" },
        pins:          { n: "Multi-Pin / Pin Men\u00FCs\u00FC",    d: "Paralel sipari\u015Fler i\u00E7in h\u0131zl\u0131 pinler" },
        deleteTools:   { n: "Silme & Veri Ara\u00E7lar\u0131",     d: "\u00C7al\u0131\u015Fan b\u00F6l\u00FCm\u00FCnde m\u00FC\u015Fteri/randevu silme" }
      },
      dmBtn: "\uD83E\uDDF9 Veri / Sil",
      dmTitle: "\uD83E\uDDF9 Veri, Test M\u00FC\u015Fterileri & Silme Y\u00F6netimi",
      dmSub: "M\u00FC\u015Fteri numaral\u0131 test verileri y\u00FCkleyin veya listeleri temizleyin (bulut senkronlu).",
      statCust: "M\u00FC\u015Fteri",
      statAppt: "Randevu",
      statDemo: "Test Verisi",
      btnSeedDemo: "\uD83E\uDDEA 14 Test M\u00FC\u015Fterisi (KD-1001\u20131014) & Pzt/Sal\u0131 Randevu Y\u00FCkle",
      btnClearDemo: "\uD83E\uDDF9 Sadece Test M\u00FC\u015Fterilerini & Randevular\u0131n\u0131 Sil",
      btnDelDone: "\u2705 Tamamlanan Randevular\u0131 Sil",
      btnDelAppts: "\uD83D\uDDD1\uFE0F T\u00FCm Randevular\u0131 Sil",
      btnDelCusts: "\uD83D\uDDD1\uFE0F T\u00FCm M\u00FC\u015Fterileri Sil",
      btnDelRoutes: "\uD83D\uDDD1\uFE0F Kay\u0131tl\u0131 Rotalar\u0131 Sil",
      confirmTitle: "G\u00FCvenlik Onay\u0131",
      confirmYes: "Evet, uygula",
      confirmNo: "\u0130ptal",
      cClearDemo: "T\u00FCm test m\u00FC\u015Fterileri ve test randevular\u0131 silinsin mi? Ger\u00E7ek kay\u0131tlar korunur.",
      cDelDone: "Tamamland\u0131 olarak i\u015Faretlenen t\u00FCm randevular silinsin mi?",
      cDelAppts: "D\u0130KKAT: T\u00FCm cihazlardaki T\u00DCM randevular silinsin mi?",
      cDelCusts: "D\u0130KKAT: T\u00FCm cihazlardaki T\u00DCM m\u00FC\u015Fteriler silinsin mi?",
      cDelRoutes: "Kay\u0131tl\u0131 t\u00FCm rotalar silinsin mi?",
      msgSeeded: "\u2705 14 Test M\u00FC\u015Fterisi (KD-1001\u20131014) & 14 Randevu kaydedildi!",
      msgClearedDemo: "\uD83E\uDDF9 Test verileri silindi.",
      msgDelDone: "\u2705 Tamamlanan randevular silindi.",
      msgDelAppts: "\uD83D\uDDD1\uFE0F T\u00FCm randevular silindi.",
      msgDelCusts: "\uD83D\uDDD1\uFE0F T\u00FCm m\u00FC\u015Fteriler silindi.",
      msgDelRoutes: "\uD83D\uDDD1\uFE0F Rotalar silindi."
    },
    en: {
      secTitle: "\uD83D\uDEE1\uFE0F Staff Modules & Permissions (Admin)",
      secSub: "Instantly controls across all devices which features staff members may use.",
      baseBadge: "\u2705 Always active (Basic): Price Calculator \u00B7 Send Offer \u00B7 Confirm Appointment",
      grpPro: "New Pro Features (Default: OFF)",
      grpCore: "Existing Areas (Default: ON)",
      pMin: "\uD83D\uDD12 Calculator Only",
      pStd: "\u2728 Default",
      pAll: "\uD83D\uDE80 Enable All",
      stateOn: "ON",
      stateOff: "OFF",
      savedToast: "\uD83D\uDEE1\uFE0F Staff permissions updated & synced",
      lockedMsg: "\uD83D\uDD12 This feature is currently disabled by the Supervisor.",
      mods: {
        routes:        { n: "Route Planner & Tours",        d: "1\u20136 vans, live ETA, driver WhatsApp & 1-page PDF" },
        orderWorkflow: { n: "4-Stage Status & 1-Click Maps",d: "Pickup/Washing/Ready/Paid + direct navigation" },
        damagePhotos:  { n: "Damage Note & Evidence Photos",d: "Pre-wash documentation with up to 3 photos" },
        customers:     { n: "Customer List & Intake",       d: "Customer database, PDF/Excel & customer picker" },
        appointments:  { n: "Appointments & Calendar",      d: "Appointment manager, schedule PDF & calendar buttons" },
        pins:          { n: "Multi-Pins / Pin Dock",        d: "Quick pins for parallel orders & daily filter" },
        deleteTools:   { n: "Delete & Data Tools",          d: "Delete customer list, appointments & test data in staff UI" }
      },
      dmBtn: "\uD83E\uDDF9 Data / Delete",
      dmTitle: "\uD83E\uDDF9 Data, Test Customers & Cleanup Manager",
      dmSub: "Load numbered test customers & appointments or clear lists cleanly (cloud-synced).",
      statCust: "Customers",
      statAppt: "Appointments",
      statDemo: "Test Records",
      btnSeedDemo: "\uD83E\uDDEA Load 14 Test Customers (KD-1001\u20131014) & Mon/Tue Appointments",
      btnClearDemo: "\uD83E\uDDF9 Remove Only Test Customers & Test Appointments",
      btnDelDone: "\u2705 Delete Completed Appointments",
      btnDelAppts: "\uD83D\uDDD1\uFE0F Delete ALL Appointments",
      btnDelCusts: "\uD83D\uDDD1\uFE0F Delete ALL Customers",
      btnDelRoutes: "\uD83D\uDDD1\uFE0F Delete Saved Routes",
      confirmTitle: "Confirmation Required",
      confirmYes: "Yes, execute now",
      confirmNo: "Cancel",
      cClearDemo: "Remove all 14 test customers and test appointments? Real records remain untouched.",
      cDelDone: "Delete all appointments marked as completed?",
      cDelAppts: "WARNING: Permanently delete ALL appointments across all devices?",
      cDelCusts: "WARNING: Permanently delete ALL customers across all devices?",
      cDelRoutes: "Delete all saved routes?",
      msgSeeded: "\u2705 14 test customers (KD-1001\u20131014) & 14 appointments saved!",
      msgClearedDemo: "\uD83E\uDDF9 Test customers & appointments removed.",
      msgDelDone: "\u2705 Completed appointments deleted.",
      msgDelAppts: "\uD83D\uDDD1\uFE0F All appointments deleted & synced.",
      msgDelCusts: "\uD83D\uDDD1\uFE0F All customers deleted & synced.",
      msgDelRoutes: "\uD83D\uDDD1\uFE0F Saved routes deleted."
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

  /* ================= 1) TEST-DATEN & LOESCH-ENGINE (KUNDEN + TERMINE + CLOUD-SYNC) ================= */
  function readArr(key){
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }
  function isDemoRec(x){
    if (!x || typeof x !== "object") return false;
    var id = String(x.id || "");
    return !!(x.cgDemo475 || x.cgDemo472 || id.indexOf("demo_v475_") === 0 || id.indexOf("demo_v472_") === 0);
  }
  function getDataStats(){
    var custs = readArr(CUST_KEYS[0]);
    if (!custs.length) custs = readArr(CUST_KEYS[1]);
    var appts = readArr(APPT_KEYS[0]);
    if (!appts.length) appts = readArr(APPT_KEYS[1]);
    var demoC = custs.filter(isDemoRec).length;
    var demoA = appts.filter(isDemoRec).length;
    return { custCount: custs.length, apptCount: appts.length, demoCustCount: demoC, demoApptCount: demoA, hasDemo: (demoC > 0 || demoA > 0) };
  }

  function pushAndReload(shouldReload){
    var p = (typeof window.cgV470PushNow === "function") ? window.cgV470PushNow() : Promise.resolve();
    if (!shouldReload) return;
    var done = false;
    function go(){ if (done) return; done = true; location.reload(); }
    try { p.then(function(){ setTimeout(go, 180); }).catch(function(){ setTimeout(go, 180); }); } catch (_) { setTimeout(go, 250); }
    setTimeout(go, 1400);
  }

  function bumpSeqAbove1014(){
    try {
      var raw = localStorage.getItem(SEQ_KEY);
      if (!raw) { localStorage.setItem(SEQ_KEY, "1014"); return; }
      var parsed = JSON.parse(raw);
      if (typeof parsed === "number") {
        if (parsed < 1014) localStorage.setItem(SEQ_KEY, "1014");
      } else if (parsed && typeof parsed === "object" && typeof parsed.seq === "number") {
        if (parsed.seq < 1014) { parsed.seq = 1014; localStorage.setItem(SEQ_KEY, JSON.stringify(parsed)); }
      }
    } catch (_) {}
  }

  function seedFullDemoData(showFeedback, reloadAfter){
    var now = Date.now();

    // 1) KUNDENLISTE (beide Keys konsistent befuellen, mit Kundennummer KD-1001..KD-1014!)
    CUST_KEYS.forEach(function(k){
      var arr = readArr(k).filter(function(x){ return !isDemoRec(x); });
      var existingNos = {};
      arr.forEach(function(c){ if (c && (c.customerNo || c.custNo)) existingNos[String(c.customerNo || c.custNo)] = true; });
      DEMO_ITEMS.forEach(function(it, idx){
        if (existingNos[it.no]) return;
        arr.push({
          id: "demo_v475_c_" + (idx + 1),
          customerNo: it.no,
          custNo: it.no,
          no: it.no,
          name: it.name,
          customer: it.name,
          phone: it.phone,
          whatsapp: it.wa,
          email: it.email,
          address: it.addr,
          note: "Testkunde (Demo f\u00FCr Kunden-, Termin- & Tourenplan-Test)",
          status: "active",
          createdAt: now - (20 - idx) * 60000,
          updatedAt: now,
          cgDemo475: true
        });
      });
      try { localStorage.setItem(k, JSON.stringify(arr)); } catch (_) {}
    });

    // 2) TERMINLISTE (beide Keys konsistent befuellen, direkt mit Kundennummer & Kunden-ID verknuepft!)
    APPT_KEYS.forEach(function(k){
      var arr = readArr(k).filter(function(x){ return !isDemoRec(x); });
      DEMO_ITEMS.forEach(function(it, idx){
        arr.push({
          id: "demo_v475_a_" + (idx + 1),
          customerId: "demo_v475_c_" + (idx + 1),
          customerNo: it.no,
          dateIso: it.day,
          date: it.day,
          slot: it.slot,
          time: it.slot,
          includeTime: true,
          customer: it.name,
          name: it.name,
          phone: it.phone,
          whatsapp: it.wa,
          address: it.addr,
          apptType: "pickup",
          scopeText: it.scope,
          note: "Testtermin (" + it.no + ")",
          priceStr: it.price,
          done: false,
          createdAt: now - (20 - idx) * 60000,
          cgDemo475: true
        });
      });
      try { localStorage.setItem(k, JSON.stringify(arr)); } catch (_) {}
    });

    bumpSeqAbove1014();
    try { localStorage.setItem(DEMO_STATE_KEY, "seeded"); } catch (_) {}
    if (showFeedback) toast(T().msgSeeded);
    refreshAdminPanels();
    pushAndReload(!!reloadAfter);
  }

  function clearOnlyDemoData(showFeedback, reloadAfter){
    CUST_KEYS.forEach(function(k){
      var arr = readArr(k).filter(function(x){ return !isDemoRec(x); });
      try { localStorage.setItem(k, JSON.stringify(arr)); } catch (_) {}
    });
    APPT_KEYS.forEach(function(k){
      var arr = readArr(k).filter(function(x){ return !isDemoRec(x); });
      try { localStorage.setItem(k, JSON.stringify(arr)); } catch (_) {}
    });
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); } catch (_) {}
    try { localStorage.setItem("cg_v472_demo_seeded_v1", "cleared"); } catch (_) {}
    if (showFeedback) toast(T().msgClearedDemo);
    refreshAdminPanels();
    pushAndReload(!!reloadAfter);
  }

  function deleteDoneAppointments(){
    APPT_KEYS.forEach(function(k){
      var arr = readArr(k).filter(function(x){ return x && !x.done; });
      try { localStorage.setItem(k, JSON.stringify(arr)); } catch (_) {}
    });
    toast(T().msgDelDone);
    refreshAdminPanels();
    pushAndReload(true);
  }

  function deleteAllAppointments(){
    APPT_KEYS.forEach(function(k){
      try { localStorage.setItem(k, "[]"); } catch (_) {}
    });
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); } catch (_) {}
    toast(T().msgDelAppts);
    refreshAdminPanels();
    pushAndReload(true);
  }

  function deleteAllCustomers(){
    CUST_KEYS.forEach(function(k){
      try { localStorage.setItem(k, "[]"); } catch (_) {}
    });
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); } catch (_) {}
    toast(T().msgDelCusts);
    refreshAdminPanels();
    pushAndReload(true);
  }

  function deleteAllSavedRoutes(){
    try {
      var raw = localStorage.getItem(ROUTE_KEY);
      var obj = raw ? JSON.parse(raw) : {};
      if (obj && typeof obj === "object") { obj.routes = []; localStorage.setItem(ROUTE_KEY, JSON.stringify(obj)); }
    } catch (_) {}
    toast(T().msgDelRoutes);
    pushAndReload(false);
  }

  /* Designpassende Sicherheits-Bestaetigung (kein haessliches Browser-confirm!) */
  function askConfirm(message, onConfirm){
    var tr = T();
    var ov = document.createElement("div");
    ov.className = "cg-v474-ov is-top";
    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    ov.innerHTML =
      '<div class="cg-v474-cdlg" role="dialog" aria-modal="true">' +
        '<h4>\u26A0\uFE0F ' + esc(tr.confirmTitle) + '</h4>' +
        '<p>' + esc(message) + '</p>' +
        '<div class="cg-v474-cacts">' +
          '<button type="button" class="cg-v474-cbtn" data-no="1">' + esc(tr.confirmNo) + '</button>' +
          '<button type="button" class="cg-v474-cbtn is-dan" data-yes="1">' + esc(tr.confirmYes) + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);
    ov.querySelector(".cg-v474-cdlg").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector("[data-no]").addEventListener("click", function(){ ov.remove(); });
    ov.querySelector("[data-yes]").addEventListener("click", function(){ ov.remove(); onConfirm(); });
  }

  function buildDataToolsHtml(){
    var tr = T();
    var st = getDataStats();
    return '<div class="cg-v475-dm">' +
      '<div class="cg-v475-dmhd"><strong>' + esc(tr.dmTitle) + '</strong><small>' + esc(tr.dmSub) + '</small></div>' +
      '<div class="cg-v475-stats">' +
        '<span>\uD83D\uDC65 ' + st.custCount + ' ' + esc(tr.statCust) + '</span>' +
        '<span>\uD83D\uDCC5 ' + st.apptCount + ' ' + esc(tr.statAppt) + '</span>' +
        '<span class="' + (st.hasDemo ? 'is-demo' : '') + '">\uD83E\uDDEA ' + Math.max(st.demoCustCount, st.demoApptCount) + ' ' + esc(tr.statDemo) + '</span>' +
      '</div>' +
      '<div class="cg-v475-grid">' +
        '<button type="button" class="cg-v475-btn is-pri" data-dm="seed">' + esc(tr.btnSeedDemo) + '</button>' +
        (st.hasDemo ? ('<button type="button" class="cg-v475-btn is-warn" data-dm="cleardemo">' + esc(tr.btnClearDemo) + '</button>') : '') +
        '<button type="button" class="cg-v475-btn" data-dm="deldone">' + esc(tr.btnDelDone) + '</button>' +
        '<button type="button" class="cg-v475-btn is-dan" data-dm="delappts">' + esc(tr.btnDelAppts) + '</button>' +
        '<button type="button" class="cg-v475-btn is-dan" data-dm="delcusts">' + esc(tr.btnDelCusts) + '</button>' +
        '<button type="button" class="cg-v475-btn is-dan" data-dm="delroutes">' + esc(tr.btnDelRoutes) + '</button>' +
      '</div>' +
    '</div>';
  }

  function wireDataTools(container){
    var tr = T();
    container.querySelectorAll("[data-dm]").forEach(function(btn){
      btn.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        var act = btn.getAttribute("data-dm");
        if (act === "seed")      { seedFullDemoData(true, true); return; }
        if (act === "cleardemo") { askConfirm(tr.cClearDemo, function(){ clearOnlyDemoData(true, true); }); return; }
        if (act === "deldone")   { askConfirm(tr.cDelDone, deleteDoneAppointments); return; }
        if (act === "delappts")  { askConfirm(tr.cDelAppts, deleteAllAppointments); return; }
        if (act === "delcusts")  { askConfirm(tr.cDelCusts, deleteAllCustomers); return; }
        if (act === "delroutes") { askConfirm(tr.cDelRoutes, deleteAllSavedRoutes); return; }
      });
    });
  }

  function openDataManagerModal(){
    if (!isEnabled("deleteTools") && !isSupervisorLoggedIn()) {
      toast(T().lockedMsg);
      return;
    }
    var ov = document.getElementById("cgV475DataModal");
    if (ov) ov.remove();
    ov = document.createElement("div");
    ov.id = "cgV475DataModal";
    ov.className = "cg-v474-ov";
    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    ov.innerHTML = '<div class="cg-v474-mdlg"><button type="button" class="cg-v474-mx" aria-label="Close">\u2715</button><div class="cg-v474-adminbox" style="margin:0">' + buildDataToolsHtml() + '</div></div>';
    document.body.appendChild(ov);
    ov.querySelector(".cg-v474-mdlg").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector(".cg-v474-mx").addEventListener("click", function(){ ov.remove(); });
    wireDataTools(ov);
  }

  /* Globale Daten-API (auch vom Tourenplan direkt nutzbar!) */
  window.CG_DATA_TOOLS = {
    seedDemo: function(showMsg, reload){ seedFullDemoData(showMsg !== false, !!reload); },
    clearDemo: function(showMsg, reload){ clearOnlyDemoData(showMsg !== false, !!reload); },
    hasDemo: function(){ return getDataStats().hasDemo; },
    getStats: getDataStats,
    openManager: openDataManagerModal
  };

  /* ================= 2) RECHTE LESEN / SPEICHERN / ANWENDEN ================= */
  function defaultPerms(){
    var o = {};
    for (var i = 0; i < CATALOG.length; i++) o[CATALOG[i].id] = !!CATALOG[i].def;
    return o;
  }
  function getPerms(){
    var base = defaultPerms();
    try {
      var raw = localStorage.getItem(PERMS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          for (var i = 0; i < CATALOG.length; i++) {
            var id = CATALOG[i].id;
            if (typeof parsed[id] === "boolean") base[id] = parsed[id];
          }
        }
      }
    } catch (_) {}
    return base;
  }
  function isEnabled(id){ return getPerms()[id] !== false; }
  function savePerms(next, showToast){
    var clean = defaultPerms();
    for (var i = 0; i < CATALOG.length; i++) {
      var id = CATALOG[i].id;
      if (next && typeof next[id] === "boolean") clean[id] = next[id];
    }
    clean.updatedAt = Date.now();
    try { localStorage.setItem(PERMS_KEY, JSON.stringify(clean)); } catch (_) {}
    applyPermsToDom();
    if (showToast) toast(T().savedToast);
  }

  function applyPermsToDom(){
    var p = getPerms();
    var cl = document.documentElement.classList;
    for (var i = 0; i < CATALOG.length; i++) cl.toggle(CATALOG[i].cls, !p[CATALOG[i].id]);
    if (!p.routes) { var rm = document.getElementById("cgV471RouteModal"); if (rm) rm.remove(); }
    if (!p.damagePhotos) { var dm = document.getElementById("cgV468DamageModal"); if (dm) dm.remove(); }
    if (!p.orderWorkflow) { var sp = document.getElementById("cgV468StagePop"); if (sp) sp.classList.remove("is-open"); }
    tagStaffActionControls();
    injectStaffDataButtons();
    refreshAdminPanels();
  }

  function tagStaffActionControls(){
    var roots = document.querySelectorAll("#cgWorkerProModal, #cgWpMultiDock");
    for (var r = 0; r < roots.length; r++) {
      var btns = roots[r].querySelectorAll("button, a");
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (!b || b.id === "cgV473WpRouteBtn" || b.id === "cgV471DockRouteBtn" || b.closest(".cg-v468-obar, .cg-v468-wpstrip, #cgV474AdminBox")) continue;
        var txt = String(b.textContent || "").replace(/\s+/g, " ").trim();
        var idc = String((b.id || "") + " " + (b.className || "") + " " + (b.getAttribute("title") || "") + " " + (b.getAttribute("aria-label") || ""));
        if (/Angebot\s+an\s+Kunden|Terminbest\u00E4tig|Randevu\s+Onay|Teklif\s+G\u00F6nder|Send\s+Offer|Confirm\s+Appoint/i.test(txt)) continue;

        if (/(?:cgV323|openAppt|apptBtn|cgFsAppt|data-fs-appt)/i.test(idc) || b.hasAttribute("data-fs-appt") ||
            /^(?:\uD83D\uDCC5|\uD83D\uDDD3\uFE0F?)?\s*(?:Termine|Terminplan|Termin\s+anlegen|Terminkalender|Randevular|Appointments)(?:\s*\(\d+\))?$/i.test(txt)) {
          b.setAttribute("data-cg-perm-grp", "appointments");
          continue;
        }
        if (/(?:cgV327|openCust|custList|custModal|cgWpCustPick|cgWpLoadCust)/i.test(idc) ||
            /^(?:\uD83D\uDC65|\uD83D\uDC64|\uD83D\uDCCB)?\s*(?:Kunden|Kundenliste|Kunde\s+w\u00E4hlen|Kunde\s+laden|Kunde\s+speichern|Neuer\s+Kunde|M\u00FC\u015Fteriler|M\u00FC\u015Fteri\s+Listesi|Customers)(?:\s*\(\d+\))?$/i.test(txt)) {
          b.setAttribute("data-cg-perm-grp", "customers");
        }
      }
    }
  }

  /* Mitarbeiter-Button "Daten / Loeschen" in Termin- & Kunden-Fenster einsetzen (0ms!) */
  function injectStaffDataButtons(){
    var tr = T();
    ["cgV323ApptModal", "cgV327CustModal"].forEach(function(mid){
      var m = document.getElementById(mid);
      if (!m) return;
      var ex = m.querySelector(".cg-v475-dmbtn");
      if (!ex) {
        var host = m.querySelector(".cg-v323-tools, .cg-v323-acts, .cg-v323-bar, .cg-v323-head, .modal-head, header") || m.firstElementChild;
        if (host) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "cg-v475-dmbtn";
          b.textContent = tr.dmBtn;
          b.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openDataManagerModal(); });
          host.appendChild(b);
        }
      } else if (ex.textContent !== tr.dmBtn) {
        ex.textContent = tr.dmBtn;
      }
    });
  }

  /* ================= 3) SUPERVISOR ADMIN-PANEL (SCHALTER + DATEN-MANAGER) ================= */
  function isSupervisorLoggedIn(){
    try {
      return !!(localStorage.getItem("cg_v242_sup_tok") || localStorage.getItem("cg_v242_sup_idtok") ||
                sessionStorage.getItem("cg_v242_sup_tok") || sessionStorage.getItem("cg_v242_sup_idtok"));
    } catch (_) { return false; }
  }

  function buildAdminCardHtml(){
    var tr = T(), p = getPerms();
    function renderGroup(grpId, title){
      var rows = CATALOG.filter(function(m){ return m.group === grpId; }).map(function(m){
        var meta = (tr.mods && tr.mods[m.id]) || { n: m.id, d: "" };
        var on = !!p[m.id];
        return '<label class="cg-v474-row' + (on ? ' is-on' : '') + '">' +
          '<div class="cg-v474-rl"><span class="cg-v474-ico">' + m.ico + '</span>' +
          '<div class="cg-v474-txt"><strong>' + esc(meta.n) + '</strong><small>' + esc(meta.d) + '</small></div></div>' +
          '<div class="cg-v474-rr"><span class="cg-v474-st">' + esc(on ? tr.stateOn : tr.stateOff) + '</span>' +
          '<input type="checkbox" class="cg-v474-chk" data-perm-id="' + esc(m.id) + '"' + (on ? ' checked' : '') + '>' +
          '<span class="cg-v474-sw" aria-hidden="true"><i></i></span></div></label>';
      }).join("");
      return '<div class="cg-v474-grp"><div class="cg-v474-glbl">' + esc(title) + '</div>' + rows + '</div>';
    }

    return '<div class="cg-v474-hd"><div><h4>' + esc(tr.secTitle) + '</h4><p>' + esc(tr.secSub) + '</p></div></div>' +
      '<div class="cg-v474-base">' + esc(tr.baseBadge) + '</div>' +
      '<div class="cg-v474-presets">' +
        '<button type="button" class="cg-v474-pbtn" data-perm-preset="min">' + esc(tr.pMin) + '</button>' +
        '<button type="button" class="cg-v474-pbtn" data-perm-preset="std">' + esc(tr.pStd) + '</button>' +
        '<button type="button" class="cg-v474-pbtn is-all" data-perm-preset="all">' + esc(tr.pAll) + '</button>' +
      '</div>' +
      renderGroup("pro", tr.grpPro) +
      renderGroup("core", tr.grpCore) +
      buildDataToolsHtml();
  }

  function wireAdminCard(card){
    card.querySelectorAll("[data-perm-id]").forEach(function(inp){
      inp.addEventListener("change", function(){
        var p = getPerms();
        p[inp.getAttribute("data-perm-id")] = !!inp.checked;
        savePerms(p, true);
      });
    });
    card.querySelectorAll("[data-perm-preset]").forEach(function(btn){
      btn.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        var pr = btn.getAttribute("data-perm-preset"), next = defaultPerms();
        if (pr === "min") CATALOG.forEach(function(m){ next[m.id] = false; });
        else if (pr === "all") CATALOG.forEach(function(m){ next[m.id] = true; });
        savePerms(next, true);
      });
    });
    wireDataTools(card);
  }

  function refreshAdminPanels(){
    document.querySelectorAll(".cg-v474-adminbox[data-is-sup='1']").forEach(function(card){
      card.innerHTML = buildAdminCardHtml();
      wireAdminCard(card);
    });
  }

  var isInjecting = false;
  function findSupervisorContainers(){
    var out = [], candidates = [document.getElementById("cgSupervisorModal"), document.getElementById("cgV387HubOverlay")];
    document.querySelectorAll('[id*="Sup" i], [id*="Supervisor" i]').forEach(function(el){
      if (el.id === "cgV242SupModal" || el.id === "cgV474AdminModal" || el.id === "cgV475DataModal") return;
      if (candidates.indexOf(el) === -1) candidates.push(el);
    });
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (!el) continue;
      var hasVisiblePwd = false;
      el.querySelectorAll('input[type="password"]').forEach(function(pw){ if (pw.offsetParent !== null) hasVisiblePwd = true; });
      if (hasVisiblePwd && !isSupervisorLoggedIn()) continue;
      var isVis = el.classList.contains("is-open") || el.classList.contains("open") || (el.offsetParent !== null);
      if (!isVis && el.id !== "cgSupervisorModal") continue;
      var body = el.querySelector(".modal-body, .sup-body, .cg-sup-body, .cg-v387-body, .cg-modal-body, .sheet-body") ||
                 el.querySelector(".modal-card, .modal-content, .cg-v387-card, .sup-card") || el;
      if (body && out.indexOf(body) === -1) out.push(body);
    }
    return out;
  }

  function injectIntoSupervisorMenus(){
    if (isInjecting) return;
    isInjecting = true;
    try {
      var hosts = findSupervisorContainers();
      for (var i = 0; i < hosts.length; i++) {
        var host = hosts[i];
        if (!host.querySelector(".cg-v474-adminbox[data-is-sup='1']")) {
          var box = document.createElement("section");
          box.className = "cg-v474-adminbox";
          box.id = "cgV474AdminBox";
          box.setAttribute("data-is-sup", "1");
          box.innerHTML = buildAdminCardHtml();
          wireAdminCard(box);
          var firstSec = host.querySelector("section, .sup-sec, .card, .cg-v387-grid, .sup-grid");
          if (firstSec && firstSec.parentElement === host) host.insertBefore(box, firstSec);
          else host.insertBefore(box, host.firstChild);
        }
      }
    } finally {
      isInjecting = false;
    }
  }

  window.CG_STAFF_PERMS = {
    KEY: PERMS_KEY,
    CATALOG: CATALOG,
    get: getPerms,
    set: savePerms,
    isEnabled: isEnabled,
    apply: applyPermsToDom,
    lockedMessage: function(){ return T().lockedMsg; }
  };

  /* ================= 4) SYNC-SICHERES AUTO-WIEDERHERSTELLEN DER 14 TEST-KUNDEN & TERMINE ================= */
  var autoSeedChecked = false;
  function ensureDemoOnceAfterSync(){
    if (autoSeedChecked) return;
    autoSeedChecked = true;
    try {
      var state = localStorage.getItem(DEMO_STATE_KEY);
      if (state === "cleared") return; // Bewusst entfernt -> bleibt entfernt!
      var st = getDataStats();
      if (state === "seeded" && st.demoCustCount >= 10 && st.demoApptCount >= 10) return;

      // Test-Kunden (KD-1001..1014) + Test-Termine sauber anlegen & direkt in die Cloud pushen!
      var shouldReload = !sessionStorage.getItem("cg_v475_demo_reloaded");
      if (shouldReload) sessionStorage.setItem("cg_v475_demo_reloaded", "1");
      seedFullDemoData(false, shouldReload);
    } catch (_) {}
  }

  window.addEventListener("cg-v470-initial-sync-done", ensureDemoOnceAfterSync);
  setTimeout(ensureDemoOnceAfterSync, 2200); // Offline-Fallback

  /* ================= 5) SYNCHRONER OBSERVER (0ms VERZOEGERUNG) ================= */
  try {
    new MutationObserver(function(muts){
      if (isInjecting) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (!t || (t.closest && t.closest(".cg-v474-adminbox, #cgV475DataModal, .cg-v474-ov"))) continue;
        if (t.id === "cgSupervisorModal" || t.id === "cgV387HubOverlay" || t.id === "cgWorkerProModal" || t.id === "cgWpMultiDock" || t.id === "cgV323ApptModal" || t.id === "cgV327CustModal" ||
            (t.closest && t.closest("#cgSupervisorModal, #cgV387HubOverlay, #cgWorkerProModal, #cgWpMultiDock, #cgV323ApptModal, #cgV327CustModal"))) {
          tagStaffActionControls();
          injectStaffDataButtons();
          injectIntoSupervisorMenus();
          break;
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
  } catch (_) {}

  window.addEventListener("storage", function(ev){
    if (ev && ev.key === PERMS_KEY) applyPermsToDom();
  });

  function boot(){
    applyPermsToDom();
    injectIntoSupervisorMenus();
    if (window.__cgV470FirstSyncDone) ensureDemoOnceAfterSync();
    setTimeout(function(){ tagStaffActionControls(); injectStaffDataButtons(); injectIntoSupervisorMenus(); }, 350);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();