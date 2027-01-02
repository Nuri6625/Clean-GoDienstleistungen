/* Clean&Go Berlin - v481 Komplett-Suite (3-Slot-Switch, Top-Layer Admin-Dialog, KISS Mobil & CG-B)
   - Termin-Formular: 3 einzeilige Pills (Abholung: 07-12 / 08-12 / 09-12 | Lieferung: 11-16 / 12-17 / 13-18)
   - Rechte & Daten: Nativer Top-Layer <dialog>.showModal() -> 0 Ueberlappung durch Seitenkontrolle!
   - 0ms Microtask-Gruppierung fuer Kundenliste (Prioritaet) & Alle Termine (Tage eingeklappt)
   - KISS Mobil-Kopf fuer Mitarbeiterzentrale (#cgWorkerProModal) -> riesige Scroll-Flaeche
   - Oeffentliches Wetter-/Kalender-Popup bleibt zu 100% unberuehrt! */
(function(){
  "use strict";
  if (window.__cgV481CleanInit) return;
  window.__cgV481CleanInit       = true;
  window.__cgV480KissInit        = true;
  window.__cgV479CleanInit       = true;
  window.__cgV478AdminStableInit = true;
  window.__cgV477OverhaulInit    = true;
  window.__cgV476AdminCleanInit  = true;
  window.__cgV475PermsDataInit   = true;
  window.__cgV474PermsInit       = true;

  var PERMS_KEY         = "cg_v474_sup_perms_v1";
  var DEMO_STATE_KEY    = "cg_v475_demo_state_v1";
  var CLEAN_DONE_KEY    = "cg_v477_clean_v1";
  var CUST_CLEAR_TS_KEY = "cg_v476_cust_clear_ts";
  var SEQ_KEY           = "cg_v452_cust_seq_v1";
  var ROUTE_KEY         = "cg_v471_routes_v1";
  var IDB_NAME          = "CleanGo_StaffDb_v338";
  var IDB_STORE         = "kv";

  var ALL_CUST_KEYS = ["cg_v338_customers_v1", "cg_v337_customers_v1", "cg_v336_local_customers_v1", "cg_v335_cust_v1", "cg_v333_local_customers_v1"];
  var ALL_APPT_KEYS = ["cg_v338_appointments_v1", "cg_v337_appointments_v1", "cg_v336_local_appointments_v1", "cg_v335_appt_v1", "cg_v333_local_appointments_v1"];
  var WA_MAP_KEY    = "cg_v346_wa_by_cust_v1";
  var PH_MAP_KEY    = "cg_v347_phones_by_cust_v1";
  var PH2_MAP_KEY   = "cg_v352_phones_v1";

  var PICKUP_SLOTS   = ["07:00 \u2013 12:00", "08:00 \u2013 12:00", "09:00 \u2013 12:00"];
  var DELIVERY_SLOTS = ["11:00 \u2013 16:00", "12:00 \u2013 17:00", "13:00 \u2013 18:00"];

  var CATALOG = [
    { id: "routes",        group: "pro",  def: false, cls: "cg-perm-no-routes",       ico: "\uD83D\uDE90" },
    { id: "orderWorkflow", group: "pro",  def: false, cls: "cg-perm-no-workflow",     ico: "\uD83D\uDDFA\uFE0F" },
    { id: "damagePhotos",  group: "pro",  def: false, cls: "cg-perm-no-damage",       ico: "\uD83D\uDCF8" },
    { id: "customers",     group: "core", def: true,  cls: "cg-perm-no-customers",    ico: "\uD83D\uDC65" },
    { id: "appointments",  group: "core", def: true,  cls: "cg-perm-no-appointments", ico: "\uD83D\uDCC5" },
    { id: "pins",          group: "core", def: true,  cls: "cg-perm-no-pins",         ico: "\uD83D\uDCCC" },
    { id: "deleteTools",   group: "core", def: true,  cls: "cg-perm-no-deltools",     ico: "\uD83E\uDDF9" }
  ];

  var PRIO_ORDER = [
    { id: "vip",       ico: "\uD83D\uDC51", lbl: { de: "VIP",           tr: "VIP",           en: "VIP" } },
    { id: "stamm",     ico: "\u2B50",       lbl: { de: "Stammkunden",   tr: "Daimi M\u00FC\u015Fteriler", en: "Regulars" } },
    { id: "gewerbe",   ico: "\uD83C\uDFE2", lbl: { de: "Gewerbe",       tr: "Kurumsal",      en: "Business" } },
    { id: "kita",      ico: "\uD83E\uDDF8", lbl: { de: "Kita / Schule", tr: "Kre\u015F / Okul", en: "Daycare / School" } },
    { id: "normal",    ico: "\u25CF",       lbl: { de: "Standard",      tr: "Standart",      en: "Standard" } },
    { id: "blacklist", ico: "\u26D4",       lbl: { de: "Blacklist",     tr: "Kara Liste",    en: "Blacklist" } }
  ];

  var DEMO_ITEMS = [
    { key: "mo_1", day: "2027-01-04", slot: "09:00-11:00", status: "vip",     name: "Dr. Thomas Weber (Test)",   phone: "0176 41001122", wa: "0176 41001122", email: "weber@beispiel.de",     addr: "Kantstra\u00DFe 45, 10625 Berlin-Charlottenburg",         scope: "2 Perserteppiche \u00B7 9,50 m\u00B2",  price: "114,00 \u20AC" },
    { key: "mo_2", day: "2027-01-04", slot: "09:30-11:30", status: "stamm",   name: "Sabine Richter (Test)",     phone: "0172 32004455", wa: "0172 32004455", email: "richter@beispiel.de",   addr: "Hauptstra\u00DFe 82, 12159 Berlin-Sch\u00F6neberg",       scope: "1 Wollteppich \u00B7 6,00 m\u00B2",     price: "72,00 \u20AC" },
    { key: "mo_3", day: "2027-01-04", slot: "10:00-12:00", status: "stamm",   name: "Mehmet Demir (Test)",       phone: "0157 55118899", wa: "0157 55118899", email: "demir@beispiel.de",     addr: "Schlo\u00DFstra\u00DFe 30, 12163 Berlin-Steglitz",        scope: "3 Teppiche \u00B7 11,20 m\u00B2",       price: "123,20 \u20AC" },
    { key: "mo_4", day: "2027-01-04", slot: "11:00-13:00", status: "vip",     name: "Familie Hoffmann (Test)",   phone: "0170 88992233", wa: "0170 88992233", email: "hoffmann@beispiel.de",  addr: "Clayallee 170, 14195 Berlin-Zehlendorf",                  scope: "1 Seidenteppich \u00B7 4,80 m\u00B2",   price: "96,00 \u20AC" },
    { key: "mo_5", day: "2027-01-04", slot: "09:00-11:00", status: "normal",  name: "Ayse Yilmaz (Test)",        phone: "0176 77441100", wa: "0176 77441100", email: "yilmaz@beispiel.de",    addr: "Frankfurter Allee 73, 10247 Berlin-Friedrichshain",       scope: "2 Teppiche \u00B7 8,40 m\u00B2",        price: "84,00 \u20AC" },
    { key: "mo_6", day: "2027-01-04", slot: "10:00-12:00", status: "gewerbe", name: "Kanzlei Bergmann (Test)",   phone: "030 61204410",  wa: "",              email: "kanzlei@beispiel.de",   addr: "Oranienstra\u00DFe 164, 10969 Berlin-Kreuzberg",          scope: "4 L\u00E4ufer \u00B7 14,00 m\u00B2",    price: "154,00 \u20AC" },
    { key: "mo_7", day: "2027-01-04", slot: "11:00-13:00", status: "normal",  name: "Hakan Kaya (Test)",         phone: "0163 90223344", wa: "0163 90223344", email: "kaya@beispiel.de",      addr: "Karl-Marx-Stra\u00DFe 112, 12043 Berlin-Neuk\u00F6lln",   scope: "2 Shaggy \u00B7 7,50 m\u00B2",          price: "82,50 \u20AC" },
    { key: "mo_8", day: "2027-01-04", slot: "12:00-14:00", status: "normal",  name: "Petra Neumann (Test)",      phone: "0174 22336677", wa: "0174 22336677", email: "neumann@beispiel.de",   addr: "K\u00F6penicker Landstra\u00DFe 186, 12437 Berlin-Treptow", scope: "2 Teppiche \u00B7 6,80 m\u00B2",      price: "68,00 \u20AC" },
    { key: "di_1", day: "2027-01-05", slot: "09:00-11:00", status: "stamm",   name: "Fatma Arslan (Test)",       phone: "0176 50112233", wa: "0176 50112233", email: "arslan@beispiel.de",    addr: "M\u00FCllerstra\u00DFe 62, 13349 Berlin-Wedding",         scope: "2 Teppiche \u00B7 8,00 m\u00B2",        price: "80,00 \u20AC" },
    { key: "di_2", day: "2027-01-05", slot: "10:00-12:00", status: "normal",  name: "Markus Klein (Test)",       phone: "0171 66778800", wa: "0171 66778800", email: "klein@beispiel.de",     addr: "Turmstra\u00DFe 38, 10551 Berlin-Moabit",                 scope: "1 Berber \u00B7 6,20 m\u00B2",          price: "74,40 \u20AC" },
    { key: "di_3", day: "2027-01-05", slot: "11:00-13:00", status: "gewerbe", name: "Atelier Krone (Test)",      phone: "030 88219900",  wa: "",              email: "krone@beispiel.de",     addr: "Kurf\u00FCrstendamm 182, 10707 Berlin-Wilmersdorf",       scope: "3 Orientteppiche \u00B7 12,50 m\u00B2", price: "162,50 \u20AC" },
    { key: "di_4", day: "2027-01-05", slot: "09:30-11:30", status: "normal",  name: "Julia Schneider (Test)",    phone: "0152 33445566", wa: "0152 33445566", email: "schneider@beispiel.de", addr: "Sch\u00F6nhauser Allee 94, 10439 Berlin-Prenzlauer Berg", scope: "2 Teppiche \u00B7 7,00 m\u00B2",        price: "70,00 \u20AC" },
    { key: "di_5", day: "2027-01-05", slot: "10:30-12:30", status: "stamm",   name: "Kemal \u00D6zt\u00FCrk (Test)", phone: "0176 81223399", wa: "0176 81223399", email: "oeztuerk@beispiel.de", addr: "M\u00F6llendorffstra\u00DFe 48, 10367 Berlin-Lichtenberg", scope: "2 Teppiche \u00B7 9,00 m\u00B2",     price: "90,00 \u20AC" },
    { key: "di_6", day: "2027-01-05", slot: "12:00-14:00", status: "kita",    name: "Kita Sonnenschein (Test)",  phone: "030 60442211",  wa: "",              email: "kita@beispiel.de",      addr: "Britzer Damm 90, 12347 Berlin-Britz",                     scope: "4 Spielteppiche \u00B7 16,00 m\u00B2",  price: "136,00 \u20AC" }
  ];

  var I18N = {
    de: {
      supTab: "\uD83D\uDEE1\uFE0F Mitarbeiter-Rechte",
      launchBtn: "\uD83D\uDEE1\uFE0F Rechte & Daten",
      launchShort: "\uD83D\uDEE1\uFE0F Rechte",
      wpFiltOpen: "\uD83D\uDCC5 Filter \u25BE",
      wpFiltClose: "\uD83D\uDCC5 Kompakt \u25B4",
      modalTitle: "\uD83D\uDEE1\uFE0F Supervisor Mitarbeiter-Zentrale",
      modalSub: "Rechte freischalten & Kunden/Termine sauber getrennt verwalten",
      tabPerms: "\uD83D\uDEE1\uFE0F Mitarbeiter-Rechte",
      tabData: "\uD83E\uDDF9 Daten & L\u00F6schen",
      baseBadge: "\u2705 Basis immer aktiv: Preisrechner \u00B7 Angebot senden \u00B7 Terminbest\u00E4tigung",
      grpPro: "Neue Funktionen (Standard: AUS)",
      grpCore: "Bestehende Bereiche (Standard: EIN)",
      pMin: "\uD83D\uDD12 Nur Preisrechner", pStd: "\u2728 Standard", pAll: "\uD83D\uDE80 Alle EIN",
      stateOn: "EIN", stateOff: "AUS",
      savedToast: "\uD83D\uDEE1\uFE0F Mitarbeiter-Rechte aktualisiert & synchronisiert",
      lockedMsg: "\uD83D\uDD12 Diese Funktion ist aktuell vom Supervisor deaktiviert.",
      mods: {
        routes:        { n: "Tourenplan & Routen",            d: "1\u20136 Wagen, ETA, Fahrer-WhatsApp & 1-Seiten-PDF" },
        orderWorkflow: { n: "4-Stufen-Status & 1-Klick-Maps", d: "Abholung/W\u00E4sche/Bereit/Bezahlt + Routen-Symbol" },
        damagePhotos:  { n: "Schadens-Notiz & Beweisfotos",   d: "Vorher-Dokumentation mit bis zu 3 Fotos pro Auftrag" },
        customers:     { n: "Kundenliste & Kundenaufnahme",   d: "Kundendatenbank, Kunden-PDF/Excel & Kunden-Auswahl" },
        appointments:  { n: "Termine & Terminkalender",       d: "Termin-Verwaltung, Terminplan-PDF & Kalender-Buttons" },
        pins:          { n: "Multi-Pins / Pin-Dock",          d: "Schnell-Pins f\u00FCr parallele Auftr\u00E4ge & Tages-Filter" },
        deleteTools:   { n: "L\u00F6sch- & Daten-Werkzeuge",  d: "Getrenntes L\u00F6schen im Mitarbeiter-Bereich erlauben" }
      },
      dmBtn: "\uD83E\uDDF9 Daten / L\u00F6schen",
      foldOpenAll: "\u25BC Alle auf", foldCloseAll: "\u25B2 Alle zu", doneWord: "erl.",
      dmTitle: "\uD83E\uDDF9 Kunden, Termine & Testdaten (getrennt)",
      dmHint: "Kundenliste und Terminliste werden beim L\u00F6schen strikt GETRENNT behandelt (inkl. Offline-Speicher & Cloud-Sync).",
      statCust: "Kunden", statAppt: "Termine", statDemoC: "Test-Kunden", statDemoA: "Test-Termine",
      grpDemo: "Testdaten & Reparatur (CG-B Format)",
      grpAppts: "Nur Terminliste l\u00F6schen (Kunden bleiben erhalten!)",
      grpCusts: "Nur Kundenliste l\u00F6schen (Termine bleiben erhalten!)",
      btnSeedDemo: "\uD83E\uDDEA 14 Test-Kunden (CG-B) & Termine Mo/Di laden",
      btnDedupeFix: "\u2728 Duplikate & CG-B Nummern jetzt bereinigen",
      btnClearDemoAll: "\uD83E\uDDF9 Alle Test-Kunden & Test-Termine entfernen",
      btnClearDemoAppts: "\uD83D\uDCC5 Nur Test-Termine entfernen",
      btnDelDone: "\u2705 Nur erledigte Termine l\u00F6schen",
      btnDelAppts: "\uD83D\uDDD1\uFE0F Alle Termine l\u00F6schen",
      btnDelRoutes: "\uD83D\uDE90 Gespeicherte Touren l\u00F6schen",
      btnClearDemoCusts: "\uD83D\uDC65 Nur Test-Kunden entfernen",
      btnDelCusts: "\uD83D\uDDD1\uFE0F Alle Kunden l\u00F6schen",
      confirmTitle: "Sicherheits-Best\u00E4tigung", confirmYes: "Ja, jetzt ausf\u00FChren", confirmNo: "Abbrechen",
      cClearDemoAll: "Alle Test-Kunden & Test-Termine entfernen? Echte Kunden & Termine bleiben erhalten.",
      cClearDemoAppts: "Nur die Test-Termine entfernen? Alle Kunden bleiben in der Kundenliste stehen.",
      cClearDemoCusts: "Nur die Test-Kunden aus der Kundenliste entfernen? Alle Termine bleiben erhalten.",
      cDelDone: "Nur erledigte Termine l\u00F6schen? Alle Kunden bleiben erhalten.",
      cDelAppts: "Wirklich ALLE Termine l\u00F6schen? Die Kundenliste bleibt zu 100 % unber\u00FChrt.",
      cDelCusts: "Wirklich ALLE Kunden aus der Kundenliste l\u00F6schen? Alle Termine bleiben zu 100 % unber\u00FChrt.",
      cDelRoutes: "Alle gespeicherten Touren l\u00F6schen?",
      msgSeeded: "\u2705 14 Test-Kunden (CG-B) & 14 Termine sauber gespeichert!",
      msgCleaned: "\u2705 Duplikate entfernt & alle CG-B Nummern bereinigt!",
      msgClearedDemoAll: "\uD83E\uDDF9 Test-Kunden & Test-Termine entfernt.",
      msgClearedDemoA: "\uD83D\uDCC5 Nur Test-Termine entfernt (Kunden erhalten).",
      msgClearedDemoC: "\uD83D\uDC65 Nur Test-Kunden entfernt (Termine erhalten).",
      msgDelDone: "\u2705 Erledigte Termine gel\u00F6scht.",
      msgDelAppts: "\uD83D\uDDD1\uFE0F Alle Termine gel\u00F6scht (Kunden unver\u00E4ndert).",
      msgDelCusts: "\uD83D\uDDD1\uFE0F Alle Kunden gel\u00F6scht (Termine unver\u00E4ndert).",
      msgDelRoutes: "\uD83D\uDE90 Gespeicherte Touren gel\u00F6scht."
    },
    tr: {
      supTab: "\uD83D\uDEE1\uFE0F \u00C7al\u0131\u015Fan Yetkileri",
      launchBtn: "\uD83D\uDEE1\uFE0F Yetki & Veri",
      launchShort: "\uD83D\uDEE1\uFE0F Yetki",
      wpFiltOpen: "\uD83D\uDCC5 Filtre \u25BE",
      wpFiltClose: "\uD83D\uDCC5 Kompakt \u25B4",
      modalTitle: "\uD83D\uDEE1\uFE0F Supervisor \u00C7al\u0131\u015Fan Merkezi",
      modalSub: "Yetkileri y\u00F6netin & m\u00FC\u015Fteri/randevular\u0131 ayr\u0131 temizleyin",
      tabPerms: "\uD83D\uDEE1\uFE0F \u00C7al\u0131\u015Fan Yetkileri",
      tabData: "\uD83E\uDDF9 Veri & Silme",
      baseBadge: "\u2705 Temel her zaman aktif: Fiyat Hesaplay\u0131c\u0131 \u00B7 Teklif G\u00F6nder \u00B7 Randevu Onay\u0131",
      grpPro: "Yeni \u00D6zellikler (Varsay\u0131lan: KAPALI)",
      grpCore: "Mevcut B\u00F6l\u00FCmler (Varsay\u0131lan: A\u00C7IK)",
      pMin: "\uD83D\uDD12 Sadece Hesaplay\u0131c\u0131", pStd: "\u2728 Standart", pAll: "\uD83D\uDE80 T\u00FCm\u00FC A\u00C7IK",
      stateOn: "A\u00C7IK", stateOff: "KAPALI",
      savedToast: "\uD83D\uDEE1\uFE0F Yetkiler g\u00FCncellendi & senkronize edildi",
      lockedMsg: "\uD83D\uDD12 Bu \u00F6zellik Supervisor taraf\u0131ndan kapal\u0131.",
      mods: {
        routes:        { n: "Rota Plan\u0131 & Turlar",              d: "1\u20136 Ara\u00E7, ETA, \u015Eof\u00F6r WhatsApp & 1 Sayfa PDF" },
        orderWorkflow: { n: "4 A\u015Famal\u0131 Durum & Harita",   d: "Al\u0131m/Y\u0131kama/Haz\u0131r/\u00D6dendi + 1-T\u0131k Rota" },
        damagePhotos:  { n: "Hasar Notu & Foto\u011Fraflar",        d: "Sipari\u015F ba\u015F\u0131na 3 kan\u0131t foto\u011Fraf\u0131" },
        customers:     { n: "M\u00FC\u015Fteri Listesi & Kay\u0131t",d: "M\u00FC\u015Fteri veritaban\u0131, PDF/Excel & se\u00E7im" },
        appointments:  { n: "Randevular & Takvim",                  d: "Randevu y\u00F6netimi & takvim butonlar\u0131" },
        pins:          { n: "Multi-Pin / Pin Men\u00FCs\u00FC",     d: "Paralel sipari\u015Fler i\u00E7in h\u0131zl\u0131 pinler" },
        deleteTools:   { n: "Silme & Veri Ara\u00E7lar\u0131",      d: "\u00C7al\u0131\u015Fan b\u00F6l\u00FCm\u00FCnde ayr\u0131 silme izni" }
      },
      dmBtn: "\uD83E\uDDF9 Veri / Sil",
      foldOpenAll: "\u25BC T\u00FCm\u00FCn\u00FC A\u00E7", foldCloseAll: "\u25B2 T\u00FCm\u00FCn\u00FC Kapat", doneWord: "tam.",
      dmTitle: "\uD83E\uDDF9 M\u00FC\u015Fteri, Randevu & Test Verileri (Ayr\u0131)",
      dmHint: "Randevu silmek m\u00FC\u015Fterileri silmez; m\u00FC\u015Fteri silmek randevular\u0131 silmez.",
      statCust: "M\u00FC\u015Fteri", statAppt: "Randevu", statDemoC: "Test M\u00FC\u015Fteri", statDemoA: "Test Randevu",
      grpDemo: "Test Verileri & Onar\u0131m (CG-B)",
      grpAppts: "Sadece Randevular\u0131 Sil (M\u00FC\u015Fteriler korunur!)",
      grpCusts: "Sadece M\u00FC\u015Fterileri Sil (Randevular korunur!)",
      btnSeedDemo: "\uD83E\uDDEA 14 Test M\u00FC\u015Fterisi (CG-B) & Pzt/Sal\u0131 Y\u00FCkle",
      btnDedupeFix: "\u2728 \u00C7ift Kay\u0131tlar\u0131 & CG-B Numaralar\u0131 D\u00FCzelt",
      btnClearDemoAll: "\uD83E\uDDF9 T\u00FCm Test Verilerini Sil",
      btnClearDemoAppts: "\uD83D\uDCC5 Sadece Test Randevular\u0131n\u0131 Sil",
      btnDelDone: "\u2705 Tamamlanan Randevular\u0131 Sil",
      btnDelAppts: "\uD83D\uDDD1\uFE0F T\u00FCm Randevular\u0131 Sil",
      btnDelRoutes: "\uD83D\uDE90 Kay\u0131tl\u0131 Rotalar\u0131 Sil",
      btnClearDemoCusts: "\uD83D\uDC65 Sadece Test M\u00FC\u015Fterilerini Sil",
      btnDelCusts: "\uD83D\uDDD1\uFE0F T\u00FCm M\u00FC\u015Fterileri Sil",
      confirmTitle: "G\u00FCvenlik Onay\u0131", confirmYes: "Evet, uygula", confirmNo: "\u0130ptal",
      cClearDemoAll: "T\u00FCm test m\u00FC\u015Fterileri & randevular\u0131 silinsin mi?",
      cClearDemoAppts: "Sadece test randevular\u0131 silinsin mi?",
      cClearDemoCusts: "Sadece test m\u00FC\u015Fterileri silinsin mi?",
      cDelDone: "Tamamlanan randevular silinsin mi?",
      cDelAppts: "T\u00DCM randevular silinsin mi? M\u00FC\u015Fteri listesi korunur.",
      cDelCusts: "T\u00DCM m\u00FC\u015Fteriler silinsin mi? Randevu listesi korunur.",
      cDelRoutes: "Kay\u0131tl\u0131 rotalar silinsin mi?",
      msgSeeded: "\u2705 14 Test M\u00FC\u015Fterisi (CG-B) & 14 Randevu kaydedildi!",
      msgCleaned: "\u2705 \u00C7ift kay\u0131tlar temizlendi & CG-B numaralar d\u00FCzeltildi!",
      msgClearedDemoAll: "\uD83E\uDDF9 Test verileri silindi.",
      msgClearedDemoA: "\uD83D\uDCC5 Sadece test randevular\u0131 silindi.",
      msgClearedDemoC: "\uD83D\uDC65 Sadece test m\u00FC\u015Fterileri silindi.",
      msgDelDone: "\u2705 Tamamlanan randevular silindi.",
      msgDelAppts: "\uD83D\uDDD1\uFE0F T\u00FCm randevular silindi.",
      msgDelCusts: "\uD83D\uDDD1\uFE0F T\u00FCm m\u00FC\u015Fteriler silindi.",
      msgDelRoutes: "\uD83D\uDE90 Rotalar silindi."
    },
    en: {
      supTab: "\uD83D\uDEE1\uFE0F Staff Rights",
      launchBtn: "\uD83D\uDEE1\uFE0F Rights & Data",
      launchShort: "\uD83D\uDEE1\uFE0F Rights",
      wpFiltOpen: "\uD83D\uDCC5 Filter \u25BE",
      wpFiltClose: "\uD83D\uDCC5 Compact \u25B4",
      modalTitle: "\uD83D\uDEE1\uFE0F Supervisor Staff Center",
      modalSub: "Toggle staff permissions & manage customers/appointments separately",
      tabPerms: "\uD83D\uDEE1\uFE0F Staff Permissions",
      tabData: "\uD83E\uDDF9 Data & Delete",
      baseBadge: "\u2705 Always active (Basic): Price Calculator \u00B7 Send Offer \u00B7 Confirm Appointment",
      grpPro: "New Pro Features (Default: OFF)",
      grpCore: "Existing Areas (Default: ON)",
      pMin: "\uD83D\uDD12 Calculator Only", pStd: "\u2728 Default", pAll: "\uD83D\uDE80 Enable All",
      stateOn: "ON", stateOff: "OFF",
      savedToast: "\uD83D\uDEE1\uFE0F Staff permissions updated & synced",
      lockedMsg: "\uD83D\uDD12 This feature is currently disabled by the Supervisor.",
      mods: {
        routes:        { n: "Route Planner & Tours",        d: "1\u20136 vans, live ETA, driver WhatsApp & 1-page PDF" },
        orderWorkflow: { n: "4-Stage Status & 1-Click Maps",d: "Pickup/Washing/Ready/Paid + direct navigation" },
        damagePhotos:  { n: "Damage Note & Evidence Photos",d: "Pre-wash documentation with up to 3 photos" },
        customers:     { n: "Customer List & Intake",       d: "Customer database, PDF/Excel & customer picker" },
        appointments:  { n: "Appointments & Calendar",      d: "Appointment manager, schedule PDF & calendar buttons" },
        pins:          { n: "Multi-Pins / Pin Dock",        d: "Quick pins for parallel orders & daily filter" },
        deleteTools:   { n: "Delete & Data Tools",          d: "Allow separate customer/appointment deletion in staff UI" }
      },
      dmBtn: "\uD83E\uDDF9 Data / Delete",
      foldOpenAll: "\u25BC Expand all", foldCloseAll: "\u25B2 Collapse all", doneWord: "done",
      dmTitle: "\uD83E\uDDF9 Customers, Appointments & Test Data (Separate)",
      dmHint: "Deleting appointments never touches customers, and deleting customers never touches appointments.",
      statCust: "Customers", statAppt: "Appointments", statDemoC: "Test Cust.", statDemoA: "Test Appts.",
      grpDemo: "Test Data & Repair (CG-B Format)",
      grpAppts: "Delete Appointments Only (Customers stay safe!)",
      grpCusts: "Delete Customers Only (Appointments stay safe!)",
      btnSeedDemo: "\uD83E\uDDEA Load 14 Test Customers (CG-B) & Mon/Tue Appts",
      btnDedupeFix: "\u2728 Remove Duplicates & Fix CG-B Numbers",
      btnClearDemoAll: "\uD83E\uDDF9 Remove All Test Customers & Appts",
      btnClearDemoAppts: "\uD83D\uDCC5 Remove Test Appointments Only",
      btnDelDone: "\u2705 Delete Completed Appointments",
      btnDelAppts: "\uD83D\uDDD1\uFE0F Delete ALL Appointments",
      btnDelRoutes: "\uD83D\uDE90 Delete Saved Routes",
      btnClearDemoCusts: "\uD83D\uDC65 Remove Test Customers Only",
      btnDelCusts: "\uD83D\uDDD1\uFE0F Delete ALL Customers",
      confirmTitle: "Confirmation Required", confirmYes: "Yes, execute", confirmNo: "Cancel",
      cClearDemoAll: "Remove all test customers & appointments?",
      cClearDemoAppts: "Remove test appointments only?",
      cClearDemoCusts: "Remove test customers only?",
      cDelDone: "Delete completed appointments only?",
      cDelAppts: "Delete ALL appointments? Customers remain untouched.",
      cDelCusts: "Delete ALL customers? Appointments remain untouched.",
      cDelRoutes: "Delete all saved routes?",
      msgSeeded: "\u2705 14 test customers (CG-B) & 14 appointments saved!",
      msgCleaned: "\u2705 Duplicates removed & CG-B numbers repaired!",
      msgClearedDemoAll: "\uD83E\uDDF9 Test customers & appointments removed.",
      msgClearedDemoA: "\uD83D\uDCC5 Test appointments removed.",
      msgClearedDemoC: "\uD83D\uDC65 Test customers removed.",
      msgDelDone: "\u2705 Completed appointments deleted.",
      msgDelAppts: "\uD83D\uDDD1\uFE0F All appointments deleted.",
      msgDelCusts: "\uD83D\uDDD1\uFE0F All customers deleted.",
      msgDelRoutes: "\uD83D\uDE90 Saved routes deleted."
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
  function isVis(el){ return !!(el && el.offsetParent !== null); }
  function setCls(el, cls, want){ if (el && el.classList.contains(cls) !== !!want) el.classList.toggle(cls, !!want); }
  function setTxt(el, val){ if (el && el.textContent !== val) el.textContent = val; }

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
    box.__tmr = setTimeout(function(){ box.classList.remove("is-on"); }, 3200);
  }

  /* ================= 1) CG-B FORMAT, ALLE 5 KEYS & SICHERE INDEXEDDB ================= */
  function parseCgbSeq(cno){
    var m = /CG-B\s*(\d{3})-(\d{3})-(\d{3})/i.exec(String(cno || ""));
    return m ? (parseInt(m[1] + m[2] + m[3], 10) || 0) : 0;
  }
  function formatCgbNo(n){
    var s = String(Math.max(1, parseInt(n, 10) || 1)).padStart(9, "0");
    return "CG-B " + s.slice(0, 3) + "-" + s.slice(3, 6) + "-" + s.slice(6, 9);
  }
  function normName(s){ return String(s || "").toLowerCase().replace(/\s+/g, " ").trim(); }
  function parseEuroVal(s){
    var x = String(s || "").replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3})/g, "").replace(",", ".");
    var n = parseFloat(x);
    return isNaN(n) ? 0 : n;
  }
  function fmtEuroVal(n){ return n.toFixed(2).replace(".", ",") + " \u20AC"; }
  function isDemoRec(x){
    if (!x || typeof x !== "object") return false;
    var id = String(x.id || ""), nm = String(x.customer || x.name || "");
    return !!(x.cgDemo477 || x.cgDemo476 || x.cgDemo475 || x.cgDemo472 ||
              id.indexOf("demo_v477_") === 0 || id.indexOf("demo_v475_") === 0 || id.indexOf("demo_v472_") === 0 ||
              /\(Test\)\s*$/i.test(nm));
  }

  function readAllMerged(keys){
    var list = [];
    keys.forEach(function(k){
      try {
        var raw = localStorage.getItem(k);
        if (!raw) return;
        var parsed = JSON.parse(raw);
        var arr = Array.isArray(parsed) ? parsed : (parsed && (parsed.customers || parsed.appointments || parsed.items || parsed.list));
        if (Array.isArray(arr)) {
          for (var i = 0; i < arr.length; i++) if (arr[i] && typeof arr[i] === "object") list.push(arr[i]);
        }
      } catch (_) {}
    });
    return list;
  }

  function writeIndexedDbKv(custList, apptList){
    return new Promise(function(resolve){
      var done = false;
      function fin(){ if (done) return; done = true; resolve(); }
      setTimeout(fin, 600);
      try {
        if (!window.indexedDB) { fin(); return; }
        var req = indexedDB.open(IDB_NAME);
        req.onerror = fin; req.onblocked = fin;
        req.onsuccess = function(){
          try {
            var db = req.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) { db.close(); fin(); return; }
            var tx = db.transaction(IDB_STORE, "readwrite");
            var st = tx.objectStore(IDB_STORE);
            if (custList !== null) st.put(custList, "customers");
            if (apptList !== null) st.put(apptList, "appointments");
            tx.oncomplete = function(){ try { db.close(); } catch (_) {} fin(); };
            tx.onerror    = function(){ try { db.close(); } catch (_) {} fin(); };
          } catch (_) { fin(); }
        };
      } catch (_) { fin(); }
    });
  }

  function syncPhoneWaMaps(custList){
    [WA_MAP_KEY, PH_MAP_KEY, PH2_MAP_KEY].forEach(function(mKey){
      try {
        var raw = localStorage.getItem(mKey), obj = raw ? JSON.parse(raw) : {};
        if (!obj || typeof obj !== "object" || Array.isArray(obj)) return;
        custList.forEach(function(c){
          if (!c) return;
          var nm = String(c.name || c.customer || "").trim();
          var val = (mKey === WA_MAP_KEY) ? String(c.whatsapp || c.wa || c.phone || "").trim() : String(c.phone || c.tel || "").trim();
          if (nm && val) { obj[nm] = val; if (c.id) obj[c.id] = val; }
        });
        localStorage.setItem(mKey, JSON.stringify(obj));
      } catch (_) {}
    });
  }

  var cachedStats = null, cachedStatsAt = 0;
  function invalidateCache(){ cachedStats = null; cachedStatsAt = 0; }

  function writeAllCustomers(list){
    var json = JSON.stringify(list);
    try { localStorage.setItem("cg_v338_customers_v1", json); } catch (_) {} ALL_CUST_KEYS.slice(1).forEach(function(k){ try { localStorage.removeItem(k); } catch (_) {} });
    syncPhoneWaMaps(list);
    invalidateCache();
    return writeIndexedDbKv(list, null);
  }
  function writeAllAppointments(list){
    var json = JSON.stringify(list);
    try { localStorage.setItem("cg_v338_appointments_v1", json); } catch (_) {} ALL_APPT_KEYS.slice(1).forEach(function(k){ try { localStorage.removeItem(k); } catch (_) {} });
    invalidateCache();
    return writeIndexedDbKv(null, list);
  }

  function normalizeAndDedupeCustomers(rawList){
    var byKey = {}, out = [];
    var sorted = rawList.slice().sort(function(a, b){
      var da = isDemoRec(a) ? 1 : 0, db = isDemoRec(b) ? 1 : 0;
      if (da !== db) return da - db;
      var sa = parseCgbSeq(a.customerNo), sb = parseCgbSeq(b.customerNo);
      if (sa && sb) return sa - sb;
      if (sa) return -1;
      if (sb) return 1;
      return Number(a.createdAt || 0) - Number(b.createdAt || 0);
    });
    for (var i = 0; i < sorted.length; i++) {
      var c = sorted[i], nm = String(c.name || c.customer || c.fullName || "").trim();
      if (!nm || nm === "\u2014") continue;
      var k = normName(nm);
      if (byKey[k]) {
        var ex = byKey[k];
        if (!ex.phone && c.phone) ex.phone = c.phone;
        if (!ex.whatsapp && c.whatsapp) ex.whatsapp = c.whatsapp;
        if (!ex.address && c.address) ex.address = c.address;
        if (!parseCgbSeq(ex.customerNo) && parseCgbSeq(c.customerNo)) ex.customerNo = c.customerNo;
        continue;
      }
      var copy = Object.assign({}, c);
      copy.name = nm; copy.customer = nm;
      copy.status = (copy.status && /^(normal|stamm|vip|gewerbe|kita|blacklist)$/i.test(copy.status)) ? String(copy.status).toLowerCase() : "normal";
      byKey[k] = copy; out.push(copy);
    }
    var usedSeq = {}, maxSeq = 0;
    out.forEach(function(c){
      var s = parseCgbSeq(c.customerNo);
      if (s > 0 && !usedSeq[s]) { usedSeq[s] = true; c.customerNo = formatCgbNo(s); if (s > maxSeq) maxSeq = s; }
      else c.customerNo = "";
    });
    var nextSeq = 1;
    out.forEach(function(c){
      if (c.customerNo) return;
      while (usedSeq[nextSeq]) nextSeq++;
      usedSeq[nextSeq] = true;
      c.customerNo = formatCgbNo(nextSeq); c.custNo = c.customerNo;
      if (nextSeq > maxSeq) maxSeq = nextSeq;
      nextSeq++;
    });
    try { localStorage.setItem(SEQ_KEY, String(maxSeq)); } catch (_) {}
    return out;
  }

  function normalizeAndDedupeAppointments(rawList, custList){
    var custByName = {};
    (custList || []).forEach(function(c){ custByName[normName(c.name || c.customer)] = c; });
    var byDayCust = {}, out = [];
    for (var i = 0; i < rawList.length; i++) {
      var a = rawList[i];
      if (!a || typeof a !== "object") continue;
      var nm = String(a.customer || a.name || "").trim();
      var dk = String(a.dateIso || a.date || "").slice(0, 10);
      if (!nm || !dk) continue;
      var dedupKey = dk + "|" + normName(nm);
      var prev = byDayCust[dedupKey];
      if (prev) {
        if (Number(a.updatedAt || a.createdAt || 0) > Number(prev.updatedAt || prev.createdAt || 0)) {
          var idxPrev = out.indexOf(prev);
          if (idxPrev >= 0) out[idxPrev] = a;
          byDayCust[dedupKey] = a;
        }
        continue;
      }
      var copy = Object.assign({}, a);
      copy.customer = nm; copy.dateIso = dk;
      var matchedC = custByName[normName(nm)];
      if (matchedC) { copy.customerNo = matchedC.customerNo; copy.customerId = matchedC.id; }
      else if (copy.customerNo && !parseCgbSeq(copy.customerNo)) copy.customerNo = "";
      byDayCust[dedupKey] = copy; out.push(copy);
    }
    return out;
  }

  function pushAndReload(shouldReload, idbPromise){
    var p1 = idbPromise || Promise.resolve();
    var p2 = p1.then(function(){
      return (typeof window.cgV470PushNow === "function") ? window.cgV470PushNow() : Promise.resolve();
    });
    if (!shouldReload) return p2;
    try { sessionStorage.setItem("cg_v478_skip_splash", String(Date.now())); } catch (_) {}
    var done = false;
    function go(){ if (done) return; done = true; location.reload(); }
    try { p2.then(function(){ setTimeout(go, 150); }).catch(function(){ setTimeout(go, 150); }); } catch (_) { setTimeout(go, 200); }
    setTimeout(go, 1200);
    return p2;
  }

  function repairAndDedupeAll(showMsg, reloadAfter){
    var custClearedTs = parseInt(localStorage.getItem(CUST_CLEAR_TS_KEY) || "0", 10) || 0;
    var custs = normalizeAndDedupeCustomers(readAllMerged(ALL_CUST_KEYS));
    var appts = normalizeAndDedupeAppointments(readAllMerged(ALL_APPT_KEYS), custs);
    if (!custClearedTs && appts.length) {
      var hasName = {}; custs.forEach(function(c){ hasName[normName(c.name)] = true; });
      var added = false;
      appts.forEach(function(ap, idx){
        var k = normName(ap.customer);
        if (!k || hasName[k]) return;
        hasName[k] = true;
        custs.push({
          id: ap.customerId || ("cg_c_" + Date.now() + "_" + idx), customerNo: "", name: ap.customer, customer: ap.customer,
          phone: ap.phone || "", whatsapp: ap.whatsapp || ap.phone || "", address: ap.address || "", note: ap.note || "",
          status: "normal", createdAt: Date.now(), updatedAt: Date.now(), cgDemo477: isDemoRec(ap)
        });
        added = true;
      });
      if (added) { custs = normalizeAndDedupeCustomers(custs); appts = normalizeAndDedupeAppointments(appts, custs); }
    }
    var pIdb = Promise.all([writeAllCustomers(custs), writeAllAppointments(appts)]);
    try { localStorage.setItem(CLEAN_DONE_KEY, "1"); } catch (_) {}
    if (showMsg) toast(T().msgCleaned);
    return pushAndReload(!!reloadAfter, pIdb);
  }

  function seedFullDemoData(showFeedback, reloadAfter){
    var now = Date.now();
    var realCusts = normalizeAndDedupeCustomers(readAllMerged(ALL_CUST_KEYS).filter(function(x){ return !isDemoRec(x); }));
    var realAppts = readAllMerged(ALL_APPT_KEYS).filter(function(x){ return !isDemoRec(x); });

    var realNames = {}; realCusts.forEach(function(c){ realNames[normName(c.name)] = true; });
    realAppts.forEach(function(ap, i){
      var k = normName(ap.customer || ap.name);
      if (!k || realNames[k]) return;
      realNames[k] = true;
      realCusts.push({
        id: ap.customerId || ("cg_real_c_" + i), customerNo: "", name: ap.customer || ap.name, customer: ap.customer || ap.name,
        phone: ap.phone || "", whatsapp: ap.whatsapp || ap.phone || "", address: ap.address || "", status: "normal",
        createdAt: now - 86400000, updatedAt: now
      });
    });

    DEMO_ITEMS.forEach(function(it, idx){
      realCusts.push({
        id: "demo_v477_c_" + it.key, customerNo: "", name: it.name, customer: it.name,
        phone: it.phone, whatsapp: it.wa || it.phone, email: it.email, address: it.addr,
        note: "Testkunde (Demo)", status: it.status || "normal",
        createdAt: now - (20 - idx) * 60000, updatedAt: now, cgDemo477: true
      });
    });
    var finalCusts = normalizeAndDedupeCustomers(realCusts);
    var custById = {}; finalCusts.forEach(function(c){ custById[c.id] = c; });

    DEMO_ITEMS.forEach(function(it, idx){
      var cObj = custById["demo_v477_c_" + it.key];
      realAppts.push({
        id: "demo_v477_a_" + it.key, customerId: cObj ? cObj.id : ("demo_v477_c_" + it.key),
        customerNo: cObj ? cObj.customerNo : "", dateIso: it.day, date: it.day, slot: it.slot, time: it.slot,
        includeTime: true, customer: it.name, name: it.name, phone: it.phone, whatsapp: it.wa, address: it.addr,
        apptType: "pickup", scopeText: it.scope, note: cObj ? cObj.customerNo : "", priceStr: it.price,
        done: false, createdAt: now - (20 - idx) * 60000, updatedAt: now, cgDemo477: true
      });
    });
    var finalAppts = normalizeAndDedupeAppointments(realAppts, finalCusts);
    var pIdb = Promise.all([writeAllCustomers(finalCusts), writeAllAppointments(finalAppts)]);
    try { localStorage.setItem(DEMO_STATE_KEY, "seeded"); localStorage.setItem(CLEAN_DONE_KEY, "1"); localStorage.removeItem(CUST_CLEAR_TS_KEY); } catch (_) {}
    if (showFeedback) toast(T().msgSeeded);
    return pushAndReload(!!reloadAfter, pIdb);
  }

  function clearDemoBoth(showMsg, reloadAfter){
    var c = normalizeAndDedupeCustomers(readAllMerged(ALL_CUST_KEYS).filter(function(x){ return !isDemoRec(x); }));
    var a = normalizeAndDedupeAppointments(readAllMerged(ALL_APPT_KEYS).filter(function(x){ return !isDemoRec(x); }), c);
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); localStorage.setItem("cg_v472_demo_seeded_v1", "cleared"); } catch (_) {}
    if (showMsg) toast(T().msgClearedDemoAll);
    return pushAndReload(!!reloadAfter, Promise.all([writeAllCustomers(c), writeAllAppointments(a)]));
  }
  function clearDemoApptsOnly(showMsg, reloadAfter){
    var c = normalizeAndDedupeCustomers(readAllMerged(ALL_CUST_KEYS));
    var a = normalizeAndDedupeAppointments(readAllMerged(ALL_APPT_KEYS).filter(function(x){ return !isDemoRec(x); }), c);
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); } catch (_) {}
    if (showMsg) toast(T().msgClearedDemoA);
    return pushAndReload(!!reloadAfter, writeAllAppointments(a));
  }
  function clearDemoCustsOnly(showMsg, reloadAfter){
    var c = normalizeAndDedupeCustomers(readAllMerged(ALL_CUST_KEYS).filter(function(x){ return !isDemoRec(x); }));
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); localStorage.setItem(CUST_CLEAR_TS_KEY, String(Date.now())); } catch (_) {}
    if (showMsg) toast(T().msgClearedDemoC);
    return pushAndReload(!!reloadAfter, writeAllCustomers(c));
  }
  function deleteDoneApptsOnly(){
    var c = normalizeAndDedupeCustomers(readAllMerged(ALL_CUST_KEYS));
    var a = normalizeAndDedupeAppointments(readAllMerged(ALL_APPT_KEYS).filter(function(x){ return x && !x.done; }), c);
    toast(T().msgDelDone);
    return pushAndReload(true, writeAllAppointments(a));
  }
  function deleteAllApptsOnly(){
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); } catch (_) {}
    toast(T().msgDelAppts);
    return pushAndReload(true, writeAllAppointments([]));
  }
  function deleteAllCustsOnly(){
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); localStorage.setItem(CUST_CLEAR_TS_KEY, String(Date.now())); localStorage.setItem(SEQ_KEY, "0"); } catch (_) {}
    toast(T().msgDelCusts);
    return pushAndReload(true, writeAllCustomers([]));
  }
  function deleteAllSavedRoutesOnly(){
    try {
      var raw = localStorage.getItem(ROUTE_KEY), obj = raw ? JSON.parse(raw) : {};
      if (obj && typeof obj === "object") { obj.routes = []; localStorage.setItem(ROUTE_KEY, JSON.stringify(obj)); }
    } catch (_) {}
    toast(T().msgDelRoutes);
    pushAndReload(false, Promise.resolve());
  }

  function getDataStats(){
    var now = Date.now();
    if (cachedStats && (now - cachedStatsAt) < 2500) return cachedStats;
    var c = normalizeAndDedupeCustomers(readAllMerged(ALL_CUST_KEYS));
    var a = normalizeAndDedupeAppointments(readAllMerged(ALL_APPT_KEYS), c);
    var demoC = c.filter(isDemoRec).length, demoA = a.filter(isDemoRec).length;
    cachedStats = { custCount: c.length, apptCount: a.length, demoCustCount: demoC, demoApptCount: demoA, hasDemo: (demoC > 0 || demoA > 0), custs: c, appts: a };
    cachedStatsAt = now;
    return cachedStats;
  }

  window.CG_DATA_TOOLS = {
    seedDemo: function(showMsg, reload){ seedFullDemoData(showMsg !== false, !!reload); },
    clearDemo: function(showMsg, reload){ clearDemoBoth(showMsg !== false, !!reload); },
    repairAll: function(showMsg, reload){ repairAndDedupeAll(showMsg !== false, !!reload); },
    hasDemo: function(){ return getDataStats().hasDemo; },
    getStats: getDataStats,
    openManager: function(){ openUnifiedAdminModal("data", isSupervisorActive()); }
  };

  /* ================= 2) STRIKTES RECHTE- & SUPERVISOR-SYSTEM ================= */
  function defaultPerms(){ var o = {}; for (var i = 0; i < CATALOG.length; i++) o[CATALOG[i].id] = !!CATALOG[i].def; return o; }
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
    runApplyNow();
    if (showToast) toast(T().savedToast);
  }

  function isSupervisorActive(){
    try {
      if (localStorage.getItem("cg_v242_sup_tok") || localStorage.getItem("cg_v242_sup_idtok") ||
          sessionStorage.getItem("cg_v242_sup_tok") || sessionStorage.getItem("cg_v242_sup_idtok")) return true;
    } catch (_) {}
    var hdr = document.getElementById("cgHeader") || document.querySelector("header.site-header");
    return !!(hdr && /\bAdmin\b[\s\S]{0,20}\bLogout\b/i.test(String(hdr.textContent || "")));
  }
  function isStaffActive(){
    try {
      if (localStorage.getItem("cg_v208_worker_unlocked") === "1" || localStorage.getItem("cg_worker_unlocked") === "1") return true;
    } catch (_) {}
    var hdr = document.getElementById("cgHeader") || document.querySelector("header.site-header");
    return !!(hdr && /Mitarbeiter[\s\S]{0,20}Logout/i.test(String(hdr.textContent || "")));
  }

  /* ================= 3) KISS MOBIL-KOPF FUER MITARBEITERZENTRALE (#cgWorkerProModal) ================= */
  var wpFiltersExpanded = false;

  function enhanceWorkerModalKiss(wpM){
    if (!wpM || !wpM.classList.contains("is-open")) return;
    var isMob = (window.innerWidth || 1024) <= 768 || document.documentElement.classList.contains("cg-iphone-13-pro");

    var topBox = wpM.querySelector(".cg-modal-fixed-top") || wpM.firstElementChild;
    if (!topBox) return;
    if (topBox.getAttribute("data-cg-v485-top") !== "1") topBox.setAttribute("data-cg-v485-top", "1");

    // 1) Kopfzeile + rote Ueberzeile markieren
    var hdr = topBox.querySelector(".cg-cs-head, .cg-wp-head, .modal-head, .wp-head") || topBox.firstElementChild;
    if (hdr && hdr.getAttribute("data-cg-v485-head") !== "1") hdr.setAttribute("data-cg-v485-head", "1");
    if (hdr) {
      hdr.querySelectorAll("div, span, p").forEach(function(el){
        if (el.children.length > 1) return;
        var t = String(el.textContent || "").trim();
        if (/MITARBEITER\s*&\s*TELEFON-AUFTRAGSRECHNER|\u00C7ALI\u015EAN\s*&\s*TELEFON|STAFF\s*&\s*PHONE/i.test(t) && t.length < 70) {
          if (el.getAttribute("data-cg-v485-eyebrow") !== "1") el.setAttribute("data-cg-v485-eyebrow", "1");
        }
      });
    }

    // 2) Kundenname + Telefon-Zeile markieren
    var custPanel = topBox.querySelector("#cgWpAddrPanel");
    if (!custPanel) {
      var nmInp = topBox.querySelector('#cgWpCustName, input[placeholder*="Name" i], input[type="tel"]');
      if (nmInp) {
        custPanel = nmInp.parentElement;
        while (custPanel && custPanel.parentElement && custPanel.parentElement !== topBox) custPanel = custPanel.parentElement;
      }
    }
    if (custPanel && custPanel.getAttribute("data-cg-v485-custrow") !== "1") custPanel.setAttribute("data-cg-v485-custrow", "1");

    // 3) Mobil-Filter-Block (data-cg-v480-wpfold) fuer Handy-Kompaktmodus erhalten
    var selTools = topBox.querySelector(".cg-wp450-tools, .cg-wp450-selgrid");
    if (!selTools) {
      var anySel = topBox.querySelector("select");
      if (anySel) {
        selTools = anySel.parentElement;
        while (selTools && selTools.parentElement && selTools.parentElement !== topBox) selTools = selTools.parentElement;
      }
    }
    if (selTools && selTools !== hdr && selTools !== custPanel) {
      if (selTools.getAttribute("data-cg-v485-filterbar") !== "1") selTools.setAttribute("data-cg-v485-filterbar", "1");
      if (selTools.getAttribute("data-cg-v480-wpfold") !== "1") selTools.setAttribute("data-cg-v480-wpfold", "1");
    }

    // 4) ALLE mittleren Zonen zwischen Kopf (hdr) und Kunden-Zeile (custPanel) tief fuer Desktop-Einzeiler markieren
    var midZones = [];
    for (var ch = 0; ch < topBox.children.length; ch++) {
      var cEl = topBox.children[ch];
      if (!cEl || cEl === hdr || cEl === custPanel || cEl.classList.contains("cg-v468-wpstrip") || cEl.id === "cgV480WpFiltBtn") continue;
      if (cEl.getAttribute("data-cg-v488-mid") !== "1") cEl.setAttribute("data-cg-v488-mid", "1");
      midZones.push(cEl);
    }

    var hasCustTabs = false;
    midZones.forEach(function(zone){
      // a) Redundante TAG/FILTER-Labels & Leer-Hinweis ("Fuer diesen Tag noch keine Termine...") in beliebiger Tiefe finden
      zone.querySelectorAll("label, span, div, p, small").forEach(function(el){
        if (el.children.length > 1) return;
        var t = String(el.textContent || "").replace(/\s+/g, " ").trim();
        if (!t) return;
        if (el.children.length === 0 && /^(?:TAG|FILTER|G\u00DCN|F\u0130LTRE|DAY)$/i.test(t)) {
          if (el.getAttribute("data-cg-v485-flbl") !== "1") el.setAttribute("data-cg-v485-flbl", "1");
          return;
        }
        if (/noch\s+keine\s+Termine|tippe\s*\+\s*Kunde|hen\u00FCz\s+randevu\s+yok|no\s+appointments\s+for\s+this\s+day/i.test(t) && t.length < 130) {
          if (el.getAttribute("data-cg-v485-emptymsg") !== "1") el.setAttribute("data-cg-v485-emptymsg", "1");
        }
      });

      // b) Alle sichtbaren Steuer-Container (div/section/nav mit select oder button, KEINE Popups/Dropdowns/Balken) markieren
      var containers = [zone].concat(Array.prototype.slice.call(zone.querySelectorAll("div, section, nav")));
      for (var ci = 0; ci < containers.length; ci++) {
        var box = containers[ci];
        if (!box || !isVis(box)) continue;
        var idCls = String((box.id || "") + " " + (box.className || ""));
        if (/(?:menu|drop|pop|modal|overlay|progress|track|fill|toast)/i.test(idCls)) continue;
        var pos = "";
        try { pos = window.getComputedStyle(box).position || ""; } catch (_) {}
        if (pos === "absolute" || pos === "fixed") continue;
        if (!box.querySelector("select, button")) continue;
        if (box.getAttribute("data-cg-v488-row") !== "1") box.setAttribute("data-cg-v488-row", "1");
      }

      // c) "+ Kunde"-Gruppe markieren, damit sie auf Desktop sauber rechts in derselben Zeile andockt
      var plusBtn = null;
      var btns = zone.querySelectorAll("button");
      for (var bi = 0; bi < btns.length; bi++) {
        var bt = String(btns[bi].textContent || "").replace(/\s+/g, " ").trim();
        if (/\+\s*(?:Kunde|M\u00FC\u015Fteri|Customer)/i.test(bt)) { plusBtn = btns[bi]; continue; }
        if (bt.length >= 3 && !/^(?:\u25C0|\u25B6|\u25C2|\u25B8|<|>)$/.test(bt) && !/\/15|\u21C4/i.test(bt) && isVis(btns[bi])) {
          hasCustTabs = true;
        }
      }
      if (plusBtn) {
        var pRow = plusBtn.parentElement;
        if (pRow && pRow !== topBox && pRow.getAttribute("data-cg-v488-plusrow") !== "1") {
          pRow.setAttribute("data-cg-v488-plusrow", "1");
        }
      }
    });

    var wantTabs = hasCustTabs ? "1" : "0";
    if (topBox.getAttribute("data-cg-v488-hastabs") !== wantTabs) topBox.setAttribute("data-cg-v488-hastabs", wantTabs);

    // 5) Auf Mobil 1-Klick-Schalter "Filter v / Kompakt ^" unveraendert erhalten
    var togBtn = wpM.querySelector("#cgV480WpFiltBtn");
    if (hdr && selTools) {
      if (!togBtn) {
        togBtn = document.createElement("button");
        togBtn.type = "button"; togBtn.id = "cgV480WpFiltBtn"; togBtn.className = "cg-v480-wpfilt-btn";
        togBtn.addEventListener("click", function(e){
          e.preventDefault(); e.stopPropagation();
          wpFiltersExpanded = !wpFiltersExpanded;
          syncWpCompactState(wpM);
        });
        var closeOrAct = hdr.querySelector("button");
        if (closeOrAct && closeOrAct.parentElement) closeOrAct.parentElement.insertBefore(togBtn, closeOrAct);
        else hdr.appendChild(togBtn);
      }
      setTxt(togBtn, wpFiltersExpanded ? T().wpFiltClose : T().wpFiltOpen);
    }
    syncWpCompactState(wpM, isMob);
  }

  function syncWpCompactState(wpM, forceIsMob){
    var isMob = (forceIsMob !== undefined) ? forceIsMob : ((window.innerWidth || 1024) <= 768 || document.documentElement.classList.contains("cg-iphone-13-pro"));
    var compactOn = isMob && !wpFiltersExpanded;
    setCls(wpM, "cg-v480-wp-compact", compactOn);
    wpM.querySelectorAll('[data-cg-v480-wpfold="1"]').forEach(function(el){
      if (compactOn) el.style.setProperty("display", "none", "important");
      else el.style.removeProperty("display");
    });
    var btn = wpM.querySelector("#cgV480WpFiltBtn");
    if (btn) setTxt(btn, wpFiltersExpanded ? T().wpFiltClose : T().wpFiltOpen);
  }

  /* ================= 4) TERMIN-FORMULAR: 3 EINZEILIGE ZEIT-PILLS (ABHOLUNG vs. LIEFERUNG) ================= */
  function enhanceApptFormTimeSlots(modal){
    if (!modal || !modal.classList.contains("is-open")) return;
    var slotBtns = modal.querySelectorAll('button[data-slot], button[data-v323-slot]');
    if (!slotBtns.length) {
      var cands = modal.querySelectorAll("button"), found = [];
      for (var i = 0; i < cands.length; i++) {
        var b = cands[i];
        if (!isVis(b) || b.closest(".cg-v477-topbar")) continue;
        if (/^\d{2}:\d{2}\s*[\u2013\-]\s*\d{2}:\d{2}$/.test(String(b.textContent || "").trim())) found.push(b);
      }
      slotBtns = found;
    }
    if (!slotBtns.length) return;

    var isDelivery = false;
    var typeBtns = modal.querySelectorAll("button");
    for (var t = 0; t < typeBtns.length; t++) {
      var tb = typeBtns[t], txt = String(tb.textContent || "");
      if (/Lieferung|Teslimat|Delivery/i.test(txt) && /\b(?:is-on|is-active|active|is-sel|selected)\b/.test(tb.className || "")) {
        isDelivery = true;
        break;
      }
    }

    var targetSlots = isDelivery ? DELIVERY_SLOTS : PICKUP_SLOTS;
    var wrap = slotBtns[0].parentElement;
    if (wrap) setCls(wrap, "cg-v481-slotrow", true);

    var timeInp = modal.querySelector('#cgV323SlotIn, input[id*="Slot" i], input[placeholder*="08:00"]');
    if (!timeInp && wrap && wrap.parentElement) {
      timeInp = wrap.parentElement.querySelector('input[type="text"], input:not([type="checkbox"]):not([type="date"])');
    }

    var lastMode = modal.getAttribute("data-cg-v481-tmode") || "";
    var curMode  = isDelivery ? "deliv" : "pick";
    if (lastMode && lastMode !== curMode && timeInp) {
      var curV = String(timeInp.value || "").trim();
      var oldList = (curMode === "deliv") ? PICKUP_SLOTS : DELIVERY_SLOTS;
      if (!curV || oldList.indexOf(curV) !== -1) {
        var nextDef = isDelivery ? DELIVERY_SLOTS[1] : PICKUP_SLOTS[1];
        timeInp.value = nextDef;
        timeInp.dispatchEvent(new Event("input", { bubbles: true }));
        timeInp.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    if (lastMode !== curMode) modal.setAttribute("data-cg-v481-tmode", curMode);

    var curVal = timeInp ? String(timeInp.value || "").trim() : "";

    for (var s = 0; s < slotBtns.length; s++) {
      var sb = slotBtns[s];
      if (s >= 3) {
        sb.style.setProperty("display", "none", "important");
        continue;
      }
      sb.style.removeProperty("display");
      var slotVal = targetSlots[s];
      setTxt(sb, slotVal);
      if (sb.getAttribute("data-slot") !== slotVal) sb.setAttribute("data-slot", slotVal);
      if (sb.hasAttribute("data-v323-slot") && sb.getAttribute("data-v323-slot") !== slotVal) sb.setAttribute("data-v323-slot", slotVal);

      var isOn = (curVal === slotVal);
      if (sb.classList.contains("is-on") !== isOn) sb.classList.toggle("is-on", isOn);
      if (sb.classList.contains("is-active") !== isOn) sb.classList.toggle("is-active", isOn);

      if (!sb.__cgV481SlotBound) {
        sb.__cgV481SlotBound = true;
        sb.addEventListener("click", function(ev){
          var val = this.getAttribute("data-slot") || String(this.textContent || "").trim();
          if (timeInp && val) {
            ev.stopImmediatePropagation();
            ev.preventDefault();
            timeInp.value = val;
            timeInp.dispatchEvent(new Event("input", { bubbles: true }));
            timeInp.dispatchEvent(new Event("change", { bubbles: true }));
            enhanceApptFormTimeSlots(modal);
          }
        }, true);
      }
    }
  }

  /* ================= 5) TERMIN & KUNDENDATENBANK: EINGEKLAPPTE TAGE & PRIORITAETEN ================= */
  var openDayKeys = {}, openPrioKeys = {};
  var allDaysExpanded = false, allPriosExpanded = false;
  var RX_DAY = /(?:Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag|Pazartesi|Sal\u0131|\u00C7ar\u015Famba|Per\u015Fembe|Cuma|Cumartesi|Pazar|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),\s*\d{2}\.\d{2}\.\d{4}/i;

  function isCustTabVisible(modal){ return isVis(modal.querySelector("#cgV327CustSearch")); }

  function setNodeFolded(el, shouldHide){
    if (!el) return;
    var cur = el.getAttribute("data-cg-folded") === "1";
    if (cur === !!shouldHide) {
      if (shouldHide && el.style.getPropertyValue("display") !== "none") el.style.setProperty("display", "none", "important");
      return;
    }
    if (shouldHide) {
      el.setAttribute("data-cg-folded", "1");
      el.classList.add("cg-v477-hidden");
      el.style.setProperty("display", "none", "important");
    } else {
      el.removeAttribute("data-cg-folded");
      el.classList.remove("cg-v477-hidden");
      el.style.removeProperty("display");
    }
  }

  function setDayHeaderOpen(hd, isOpen){
    if (!hd) return;
    setCls(hd, "is-open", isOpen);
    setTxt(hd.querySelector(".cg-v477-chev"), isOpen ? "\u25BC" : "\u25B6");
    var mode = hd.getAttribute("data-cg-dmode") || "flat";
    if (mode === "wrap" && hd.parentElement) {
      var kids = hd.parentElement.children;
      for (var c = 0; c < kids.length; c++) if (kids[c] !== hd) setNodeFolded(kids[c], !isOpen);
    } else {
      var sib = hd.nextElementSibling;
      while (sib) {
        if (sib.classList.contains("cg-v477-dayhd") || sib.querySelector(".cg-v477-dayhd")) break;
        var sTxt = String(sib.textContent || "").replace(/\s+/g, " ").trim();
        if (sTxt.length < 115 && RX_DAY.test(sTxt)) break;
        setNodeFolded(sib, !isOpen);
        sib = sib.nextElementSibling;
      }
    }
  }

  function ensureApptModalTopbar(modal){
    if (!modal || !modal.classList.contains("is-open")) return;
    var bar = modal.querySelector(".cg-v477-topbar"), tr = T();
    if (!bar) {
      var tabsEl = modal.querySelector(".cg-v323-tabs, [role='tablist']") || (function(){
        var bs = modal.querySelectorAll("button");
        for (var i = 0; i < bs.length; i++) if (/Alle\s+Termine|T\u00FCm\s+Randevular|All\s+Appoint/i.test(bs[i].textContent || "")) return bs[i].parentElement;
        return null;
      })();
      if (tabsEl && tabsEl.parentElement) {
        bar = document.createElement("div"); bar.className = "cg-v477-topbar";
        tabsEl.parentElement.insertBefore(bar, tabsEl.nextSibling);
      }
    }
    if (!bar) return;

    var dmB = bar.querySelector(".cg-v475-dmbtn");
    if (!dmB) {
      dmB = document.createElement("button"); dmB.type = "button"; dmB.className = "cg-v475-dmbtn";
      dmB.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openUnifiedAdminModal("data", isSupervisorActive()); });
      bar.appendChild(dmB);
    }
    setTxt(dmB, tr.dmBtn);

    var foldB = bar.querySelector("#cgV477FoldAllBtn");
    if (!foldB) {
      foldB = document.createElement("button"); foldB.type = "button"; foldB.id = "cgV477FoldAllBtn"; foldB.className = "cg-v477-foldbtn";
      foldB.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        if (isCustTabVisible(modal)) {
          allPriosExpanded = !allPriosExpanded;
          PRIO_ORDER.forEach(function(p){ openPrioKeys[p.id] = allPriosExpanded; });
          toggleAllPriorityGroups(modal, allPriosExpanded);
        } else {
          allDaysExpanded = !allDaysExpanded;
          modal.querySelectorAll(".cg-v477-dayhd").forEach(function(h){
            var dk = h.getAttribute("data-cg-dayk");
            openDayKeys[dk] = allDaysExpanded;
            setDayHeaderOpen(h, allDaysExpanded);
          });
        }
        updateFoldBtnLabel(modal, foldB);
      });
      bar.appendChild(foldB);
    }
    updateFoldBtnLabel(modal, foldB);
  }

  function updateFoldBtnLabel(modal, btn){
    if (!btn) return;
    var tr = T(), inCust = isCustTabVisible(modal);
    setTxt(btn, (inCust ? allPriosExpanded : allDaysExpanded) ? tr.foldCloseAll : tr.foldOpenAll);
  }

  function applyDayAccordions(modal){
    if (!modal || !modal.classList.contains("is-open") || isCustTabVisible(modal)) return;
    var searchInp = null;
    modal.querySelectorAll('input[type="search"]').forEach(function(inp){ if (inp.id !== "cgV327CustSearch" && isVis(inp)) searchInp = inp; });
    var isSearching = !!(searchInp && String(searchInp.value || "").trim().length > 0);

    var rawHits = [], all = modal.querySelectorAll("div, span, strong, b, h3, h4, header");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (!isVis(el) || el.closest(".cg-v477-topbar, .cg-v477-pwrap")) continue;
      var txt = String(el.textContent || "").replace(/\s+/g, " ").trim();
      if (txt.length > 115 || !RX_DAY.test(txt)) continue;
      var childMatches = false;
      for (var k = 0; k < el.children.length; k++) if (RX_DAY.test(String(el.children[k].textContent || ""))) { childMatches = true; break; }
      if (childMatches) continue;
      var bar = el;
      while (bar.parentElement && bar.parentElement !== modal) {
        var pTxt = String(bar.parentElement.textContent || "").replace(/\s+/g, " ").trim();
        if (pTxt.length > 115 || /\d{2}:\d{2}/.test(pTxt) || bar.parentElement.querySelector("input, button.cg-v326-mini")) break;
        bar = bar.parentElement;
      }
      if (rawHits.indexOf(bar) === -1) rawHits.push(bar);
    }
    if (!rawHits.length) return;

    var dayMeta = {};
    getDataStats().appts.forEach(function(it){
      var p = String(it.dateIso || "").split("-");
      if (p.length !== 3) return;
      var de = p[2] + "." + p[1] + "." + p[0];
      if (!dayMeta[de]) dayMeta[de] = { euro: 0, done: 0, total: 0 };
      dayMeta[de].total++; if (it.done) dayMeta[de].done++; dayMeta[de].euro += parseEuroVal(it.priceStr);
    });

    for (var h = 0; h < rawHits.length; h++) {
      var hd = rawHits[h], mDate = String(hd.textContent || "").match(/\d{2}\.\d{2}\.\d{4}/);
      var dayKey = mDate ? mDate[0] : ("d_" + h);
      var sameParentCount = 0;
      for (var q = 0; q < rawHits.length; q++) if (rawHits[q].parentElement === hd.parentElement) sameParentCount++;
      var isOwnWrap = (sameParentCount === 1 && hd.parentElement && hd.parentElement.children[0] === hd &&
                       hd.parentElement.children.length >= 2 && !hd.parentElement.querySelector("input, #cgV327CustSearch, .cg-v477-topbar"));
      var mode = isOwnWrap ? "wrap" : "flat";

      setCls(hd, "cg-v477-dayhd", true);
      if (hd.getAttribute("data-cg-dayk") !== dayKey) hd.setAttribute("data-cg-dayk", dayKey);
      if (hd.getAttribute("data-cg-dmode") !== mode) hd.setAttribute("data-cg-dmode", mode);

      if (!hd.querySelector(".cg-v477-daymeta")) {
        var dm = dayMeta[dayKey], metaSpan = document.createElement("span");
        metaSpan.className = "cg-v477-daymeta";
        var extra = [];
        if (dm && dm.euro > 0) extra.push(fmtEuroVal(dm.euro));
        if (dm && dm.total > 0) extra.push(dm.done + "/" + dm.total + " " + T().doneWord);
        metaSpan.innerHTML = (extra.length ? ("<em>" + esc(extra.join(" \u00B7 ")) + "</em>") : "") + '<i class="cg-v477-chev">\u25B6</i>';
        hd.appendChild(metaSpan);
      }

      if (!hd.__cgV480Bound) {
        hd.__cgV480Bound = true;
        hd.addEventListener("click", function(e){
          if (e.target && e.target.closest && e.target.closest("button, a, input")) return;
          e.stopPropagation();
          var dk = this.getAttribute("data-cg-dayk");
          openDayKeys[dk] = !openDayKeys[dk];
          setDayHeaderOpen(this, !!openDayKeys[dk]);
        });
      }
      setDayHeaderOpen(hd, isSearching || !!openDayKeys[dayKey]);
    }
  }

  function toggleAllPriorityGroups(modal, openState){
    var wrap = modal.querySelector(".cg-v477-pwrap");
    if (!wrap) return;
    wrap.querySelectorAll(".cg-v477-pgrp").forEach(function(grp){
      setCls(grp, "is-open", !!openState);
      setTxt(grp.querySelector(".cg-v477-chev"), openState ? "\u25BC" : "\u25B6");
    });
  }

  function detectCardPriority(cardEl, custBySeq, custByName){
    var seq = parseCgbSeq(cardEl.textContent || "");
    if (seq && custBySeq[seq]) return custBySeq[seq].status || "normal";
    var cls = String(cardEl.className || "") + " " + String(cardEl.innerHTML || "").slice(0, 700);
    if (/st-vip/i.test(cls)) return "vip";
    if (/st-stamm/i.test(cls)) return "stamm";
    if (/st-gewerbe/i.test(cls)) return "gewerbe";
    if (/st-kita/i.test(cls)) return "kita";
    if (/st-blacklist/i.test(cls)) return "blacklist";
    var txt = normName(cardEl.textContent || "");
    for (var nm in custByName) if (nm.length >= 4 && txt.indexOf(nm) !== -1) return custByName[nm].status || "normal";
    return "normal";
  }

  function applyCustomerPriorityAccordions(modal){
    if (!modal || !modal.classList.contains("is-open") || !isCustTabVisible(modal)) return;
    var searchEl = modal.querySelector("#cgV327CustSearch"), filterSel = modal.querySelector("#cgV327CustStatusFilter");
    var isSearching = !!(searchEl && String(searchEl.value || "").trim().length > 0) || !!(filterSel && filterSel.value && filterSel.value !== "all");

    var existingWrap = modal.querySelector(".cg-v477-pwrap");
    if (existingWrap && isVis(existingWrap)) {
      existingWrap.querySelectorAll(".cg-v477-pgrp").forEach(function(grp){
        var pid = grp.getAttribute("data-prio"), isOpen = isSearching || !!openPrioKeys[pid];
        setCls(grp, "is-open", isOpen);
        setTxt(grp.querySelector(".cg-v477-chev"), isOpen ? "\u25BC" : "\u25B6");
      });
      return;
    }

    var rxCgb = /CG-B\s*\d{3}-\d{3}-\d{3}/i, leaves = [], allNodes = modal.querySelectorAll("span, div, small, strong, b, code, p");
    for (var i = 0; i < allNodes.length; i++) {
      var el = allNodes[i];
      if (!isVis(el) || el.closest(".cg-v477-topbar, .cg-v336-nc-card, .cg-v477-pwrap")) continue;
      var t = String(el.textContent || "");
      if (t.length > 60 || !rxCgb.test(t)) continue;
      var hasChildHit = false;
      for (var c = 0; c < el.children.length; c++) if (rxCgb.test(String(el.children[c].textContent || ""))) { hasChildHit = true; break; }
      if (!hasChildHit) leaves.push(el);
    }
    if (leaves.length < 2) return;

    var listHost = leaves[0].parentElement;
    while (listHost && listHost !== modal && !listHost.contains(leaves[1])) listHost = listHost.parentElement;
    if (!listHost || listHost === modal || listHost.querySelector("#cgV327CustSearch")) return;

    var cards = [];
    for (var l = 0; l < leaves.length; l++) {
      var cur = leaves[l];
      while (cur && cur.parentElement && cur.parentElement !== listHost) cur = cur.parentElement;
      if (cur && cur.parentElement === listHost && cards.indexOf(cur) === -1) cards.push(cur);
    }
    if (cards.length < 2) return;

    var lg = getLang(), custBySeq = {}, custByName = {};
    getDataStats().custs.forEach(function(c){
      var s = parseCgbSeq(c.customerNo); if (s) custBySeq[s] = c;
      custByName[normName(c.name)] = c;
    });

    var buckets = {}; PRIO_ORDER.forEach(function(p){ buckets[p.id] = []; });
    cards.sort(function(a, b){ return (parseCgbSeq(a.textContent) || 999999999) - (parseCgbSeq(b.textContent) || 999999999); });
    cards.forEach(function(card){ (buckets[detectCardPriority(card, custBySeq, custByName)] || buckets.normal).push(card); });

    var wrap = document.createElement("div"); wrap.className = "cg-v477-pwrap";
    listHost.insertBefore(wrap, cards[0]);

    PRIO_ORDER.forEach(function(p){
      var items = buckets[p.id];
      if (!items.length) return;
      var grp = document.createElement("div");
      grp.className = "cg-v477-pgrp is-p-" + p.id; grp.setAttribute("data-prio", p.id);
      var isOpen = isSearching || !!openPrioKeys[p.id];
      if (isOpen) grp.classList.add("is-open");

      var hd = document.createElement("button");
      hd.type = "button"; hd.className = "cg-v477-phd";
      hd.innerHTML = '<span class="cg-v477-pl">' + p.ico + " <strong>" + esc(p.lbl[lg] || p.lbl.de) + '</strong></span><span class="cg-v477-pr"><b>' + items.length + '</b><i class="cg-v477-chev">' + (isOpen ? "\u25BC" : "\u25B6") + "</i></span>";
      hd.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        openPrioKeys[p.id] = !openPrioKeys[p.id];
        var nowOpen = !!openPrioKeys[p.id];
        setCls(grp, "is-open", nowOpen);
        setTxt(hd.querySelector(".cg-v477-chev"), nowOpen ? "\u25BC" : "\u25B6");
      });

      var body = document.createElement("div"); body.className = "cg-v477-pbody";
      items.forEach(function(cEl){ body.appendChild(cEl); });
      grp.appendChild(hd); grp.appendChild(body); wrap.appendChild(grp);
    });
  }

  /* ================= 6) SUPERVISOR TOP-LAYER ADMIN-DIALOG & TAB ================= */
  function buildPermsInnerHtml(){
    var tr = T(), p = getPerms();
    function renderGrp(grpId, title){
      var rows = CATALOG.filter(function(m){ return m.group === grpId; }).map(function(m){
        var meta = (tr.mods && tr.mods[m.id]) || { n: m.id, d: "" }, on = !!p[m.id];
        return '<label class="cg-v474-row' + (on ? " is-on" : "") + '">' +
          '<div class="cg-v474-rl"><span class="cg-v474-ico">' + m.ico + "</span>" +
          '<div class="cg-v474-txt"><strong>' + esc(meta.n) + "</strong><small>" + esc(meta.d) + "</small></div></div>" +
          '<div class="cg-v474-rr"><span class="cg-v474-st">' + esc(on ? tr.stateOn : tr.stateOff) + "</span>" +
          '<input type="checkbox" class="cg-v474-chk" data-perm-id="' + esc(m.id) + '"' + (on ? " checked" : "") + ">" +
          '<span class="cg-v474-sw" aria-hidden="true"><i></i></span></div></label>';
      }).join("");
      return '<div class="cg-v474-grp"><div class="cg-v474-glbl">' + esc(title) + "</div>" + rows + "</div>";
    }
    return '<div class="cg-v474-base">' + esc(tr.baseBadge) + "</div>" +
      '<div class="cg-v474-presets">' +
        '<button type="button" class="cg-v474-pbtn" data-perm-preset="min">' + esc(tr.pMin) + "</button>" +
        '<button type="button" class="cg-v474-pbtn" data-perm-preset="std">' + esc(tr.pStd) + "</button>" +
        '<button type="button" class="cg-v474-pbtn is-all" data-perm-preset="all">' + esc(tr.pAll) + "</button>" +
      "</div>" + renderGrp("pro", tr.grpPro) + renderGrp("core", tr.grpCore);
  }

  function buildDataInnerHtml(){
    var tr = T(), st = getDataStats();
    return '<div class="cg-v475-stats">' +
        "<span>\uD83D\uDC65 " + st.custCount + " " + esc(tr.statCust) + "</span>" +
        "<span>\uD83D\uDCC5 " + st.apptCount + " " + esc(tr.statAppt) + "</span>" +
        '<span class="' + (st.demoCustCount ? "is-demo" : "") + '">\uD83E\uDDEA ' + st.demoCustCount + " " + esc(tr.statDemoC) + "</span>" +
        '<span class="' + (st.demoApptCount ? "is-demo" : "") + '">\uD83E\uDDEA ' + st.demoApptCount + " " + esc(tr.statDemoA) + "</span>" +
      "</div>" +
      '<div class="cg-v476-hint">' + esc(tr.dmHint) + "</div>" +
      '<div class="cg-v474-grp"><div class="cg-v474-glbl">' + esc(tr.grpDemo) + '</div><div class="cg-v475-grid">' +
        '<button type="button" class="cg-v475-btn is-pri" data-dm="seed">' + esc(tr.btnSeedDemo) + "</button>" +
        '<button type="button" class="cg-v475-btn is-sec" data-dm="dedupe">' + esc(tr.btnDedupeFix) + "</button>" +
        (st.hasDemo ? ('<button type="button" class="cg-v475-btn is-warn" data-dm="cleardemoall">' + esc(tr.btnClearDemoAll) + "</button>") : "") +
      "</div></div>" +
      '<div class="cg-v474-grp"><div class="cg-v474-glbl">' + esc(tr.grpAppts) + '</div><div class="cg-v475-grid">' +
        (st.demoApptCount ? ('<button type="button" class="cg-v475-btn" data-dm="cleardemoa">' + esc(tr.btnClearDemoAppts) + "</button>") : "") +
        '<button type="button" class="cg-v475-btn" data-dm="deldone">' + esc(tr.btnDelDone) + "</button>" +
        '<button type="button" class="cg-v475-btn is-dan" data-dm="delappts">' + esc(tr.btnDelAppts) + "</button>" +
        '<button type="button" class="cg-v475-btn" data-dm="delroutes">' + esc(tr.btnDelRoutes) + "</button>" +
      "</div></div>" +
      '<div class="cg-v474-grp"><div class="cg-v474-glbl">' + esc(tr.grpCusts) + '</div><div class="cg-v475-grid">' +
        (st.demoCustCount ? ('<button type="button" class="cg-v475-btn" data-dm="cleardemoc">' + esc(tr.btnClearDemoCusts) + "</button>") : "") +
        '<button type="button" class="cg-v475-btn is-dan" data-dm="delcusts">' + esc(tr.btnDelCusts) + "</button>" +
      "</div></div>";
  }

  function wirePanelEvents(root, rerenderFn){
    var tr = T();
    root.querySelectorAll("[data-perm-id]").forEach(function(inp){
      inp.addEventListener("change", function(){
        if (!isSupervisorActive()) return;
        var np = getPerms(); np[inp.getAttribute("data-perm-id")] = !!inp.checked;
        savePerms(np, true); if (rerenderFn) rerenderFn();
      });
    });
    root.querySelectorAll("[data-perm-preset]").forEach(function(btn){
      btn.addEventListener("click", function(){
        if (!isSupervisorActive()) return;
        var pr = btn.getAttribute("data-perm-preset"), np = defaultPerms();
        if (pr === "min") CATALOG.forEach(function(m){ np[m.id] = false; });
        else if (pr === "all") CATALOG.forEach(function(m){ np[m.id] = true; });
        savePerms(np, true); if (rerenderFn) rerenderFn();
      });
    });
    root.querySelectorAll("[data-dm]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var act = btn.getAttribute("data-dm");
        if (act === "seed")         { seedFullDemoData(true, true); return; }
        if (act === "dedupe")       { repairAndDedupeAll(true, true); return; }
        if (act === "cleardemoall") { askConfirm(tr.cClearDemoAll, function(){ clearDemoBoth(true, true); }); return; }
        if (act === "cleardemoa")   { askConfirm(tr.cClearDemoAppts, function(){ clearDemoApptsOnly(true, true); }); return; }
        if (act === "cleardemoc")   { askConfirm(tr.cClearDemoCusts, function(){ clearDemoCustsOnly(true, true); }); return; }
        if (act === "deldone")      { askConfirm(tr.cDelDone, deleteDoneApptsOnly); return; }
        if (act === "delappts")     { askConfirm(tr.cDelAppts, deleteAllApptsOnly); return; }
        if (act === "delcusts")     { askConfirm(tr.cDelCusts, deleteAllCustsOnly); return; }
        if (act === "delroutes")    { askConfirm(tr.cDelRoutes, deleteAllSavedRoutesOnly); return; }
      });
    });
  }

  function injectRealSupervisorTab(){
    document.querySelectorAll("#cgV477SupTabBtn, #cgV477SupTabPane").forEach(function(n){
      if (!n.closest("#cgSupervisorModal") || !isSupervisorActive()) n.remove();
    });
    if (!isSupervisorActive()) return;
    var hub = document.getElementById("cgSupervisorModal");
    if (!hub) return;

    // Seiten-Kontrolle (.cg-s58-box) im Modal beim ersten Oeffnen kompakt einklappen, damit die Tabs sofort sichtbar sind
    if (isVis(hub)) {
      var s58 = hub.querySelector('.cg-s58-box[data-cg58-widget="1"]:not([data-cg58-drawer="1"])');
      if (s58 && !s58.getAttribute("data-cg-v482-autofold")) {
        s58.setAttribute("data-cg-v482-autofold", "1");
        var foldB = s58.querySelector('.cg-s58-fold[data-action="fold"]');
        if (foldB && !s58.classList.contains("is-folded")) {
          try { foldB.click(); } catch (_) {}
        }
      }
    }

    var tabBar = hub.querySelector(".sup-tabs");
    var bodyHost = hub.querySelector(".cg-modal-body");
    if (!tabBar || !bodyHost) return;

    var tabBtn = tabBar.querySelector("#cgV477SupTabBtn");
    var pane   = bodyHost.querySelector("#cgV477SupTabPane");

    if (!tabBtn) {
      tabBtn = document.createElement("button");
      tabBtn.type = "button";
      tabBtn.id = "cgV477SupTabBtn";
      tabBtn.className = "cat-tab cg-v477-suptab";
      tabBtn.setAttribute("data-suptab", "staffrights");
      tabBar.appendChild(tabBtn);
    }
    setTxt(tabBtn, T().supTab);

    if (!pane) {
      pane = document.createElement("div");
      pane.id = "cgV477SupTabPane";
      pane.className = "sup-pane cg-v477-hubpane";
      pane.setAttribute("data-suppane", "staffrights");
      bodyHost.appendChild(pane);
    }

    function fillPane(){
      pane.innerHTML = '<div class="cg-v477-hubgrid"><div>' + buildPermsInnerHtml() + "</div><div>" + buildDataInnerHtml() + "</div></div>";
      wirePanelEvents(pane, fillPane);
    }

    if (!tabBtn.__cgV482Bound) {
      tabBtn.__cgV482Bound = true;
      tabBtn.addEventListener("click", function(e){
        e.preventDefault();
        e.stopPropagation();
        tabBar.querySelectorAll(".cat-tab, [data-suptab]").forEach(function(b){ b.classList.remove("is-active"); });
        bodyHost.querySelectorAll(".sup-pane, [data-suppane]").forEach(function(p){ p.classList.remove("is-active"); p.style.display = "none"; });
        tabBtn.classList.add("is-active");
        pane.classList.add("is-active");
        pane.style.display = "block";
        fillPane();
      });

      // Bei Klick auf jeden anderen Original-Tab -> unser Pane sauber schliessen und Original zeigen!
      tabBar.addEventListener("click", function(ev){
        var other = ev.target && ev.target.closest && ev.target.closest(".cat-tab, [data-suptab]");
        if (!other || other === tabBtn) return;
        tabBtn.classList.remove("is-active");
        pane.classList.remove("is-active");
        pane.style.display = "none";
        var targetName = other.getAttribute("data-suptab");
        bodyHost.querySelectorAll(".sup-pane, [data-suppane]").forEach(function(p){
          if (p === pane) return;
          if (targetName && p.getAttribute("data-suppane") === targetName) p.style.display = "";
          else p.style.display = "";
        });
      }, true);

      fillPane();
    }
  }

  function askConfirm(message, onConfirm){
    var tr = T(), isDlg = typeof HTMLDialogElement !== "undefined";
    var ov = document.createElement(isDlg ? "dialog" : "div");
    ov.className = "cg-v474-ov is-top cg-v481-topdlg";
    function closeC(){ try { if (ov.open) ov.close(); } catch (_) {} ov.remove(); }
    ov.addEventListener("cancel", function(e){ e.preventDefault(); closeC(); });
    ov.addEventListener("click", function(e){ if (e.target === ov) closeC(); });
    ov.innerHTML =
      '<div class="cg-v474-cdlg" role="document">' +
        "<h4>\u26A0\uFE0F " + esc(tr.confirmTitle) + "</h4><p>" + esc(message) + "</p>" +
        '<div class="cg-v474-cacts"><button type="button" class="cg-v474-cbtn" data-no="1">' + esc(tr.confirmNo) + '</button><button type="button" class="cg-v474-cbtn is-dan" data-yes="1">' + esc(tr.confirmYes) + "</button></div>" +
      "</div>";
    document.body.appendChild(ov);
    if (isDlg && typeof ov.showModal === "function") { try { ov.showModal(); } catch (_) {} }
    ov.querySelector(".cg-v474-cdlg").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector("[data-no]").addEventListener("click", closeC);
    ov.querySelector("[data-yes]").addEventListener("click", function(){ closeC(); onConfirm(); });
  }

  var s58DockedEl = null, s58OriginParent = null, s58OriginNext = null;

  function restoreDockedS58(){
    if (!s58DockedEl) return;
    try {
      s58DockedEl.classList.remove("cg-v483-s58-docked");
      if (s58OriginParent) {
        if (s58OriginNext && s58OriginNext.parentNode === s58OriginParent) {
          s58OriginParent.insertBefore(s58DockedEl, s58OriginNext);
        } else {
          s58OriginParent.appendChild(s58DockedEl);
        }
      }
    } catch (_) {}
    s58DockedEl = null; s58OriginParent = null; s58OriginNext = null;
  }

  function findLiveS58Widget(){
    return document.querySelector('.cg-s58-box[data-cg58-widget="1"]:not([data-cg58-drawer="1"])') ||
           document.querySelector('.cg-s58-box[data-cg58-widget="1"]');
  }

  function openUnifiedAdminModal(startTab, allowPermsTab){
    var canPerms = isSupervisorActive() && !!allowPermsTab;
    if (!canPerms && !isEnabled("deleteTools")) { toast(T().lockedMsg); return; }

    var old = document.getElementById("cgV476AdminModal");
    if (old) { restoreDockedS58(); try { if (old.open) old.close(); } catch (_) {} old.remove(); }

    var s58Widget = canPerms ? findLiveS58Widget() : null;
    var hasSplit = !!(canPerms && s58Widget);
    var activeRightTab = (startTab === "data") ? "data" : "perms";
    var activeMobTab   = (startTab === "site" && hasSplit) ? "site" : (startTab === "data" ? "data" : (canPerms ? "perms" : "data"));

    var useDialog = typeof HTMLDialogElement !== "undefined";
    var ov = document.createElement(useDialog ? "dialog" : "div");
    ov.id = "cgV476AdminModal";
    ov.className = "cg-v474-ov cg-v481-topdlg" + (hasSplit ? " is-split" : "");

    function closeAdm(){
      restoreDockedS58();
      document.documentElement.classList.remove("cg-v481-modal-open");
      try { if (ov.open) ov.close(); } catch (_) {}
      ov.remove();
    }
    ov.addEventListener("cancel", function(e){ e.preventDefault(); closeAdm(); });
    ov.addEventListener("click", function(e){ if (e.target === ov) closeAdm(); });
    document.body.appendChild(ov);
    document.documentElement.classList.add("cg-v481-modal-open");
    if (useDialog && typeof ov.showModal === "function") { try { ov.showModal(); } catch (_) {} }

    function dockS58Into(slotEl){
      if (!slotEl || !s58Widget) return;
      if (s58DockedEl !== s58Widget) {
        s58OriginParent = s58Widget.parentNode;
        s58OriginNext   = s58Widget.nextSibling;
        s58DockedEl     = s58Widget;
      }
      s58Widget.classList.add("cg-v483-s58-docked");
      // Sicherstellen, dass Seiten-Kontrolle im linken Panel sauber aufgeklappt ist
      if (s58Widget.classList.contains("is-folded")) {
        var fb = s58Widget.querySelector('.cg-s58-fold[data-action="fold"]');
        if (fb) { try { fb.click(); } catch (_) {} }
        s58Widget.classList.remove("is-folded");
      }
      slotEl.innerHTML = "";
      slotEl.appendChild(s58Widget);

      if (!s58Widget.__cgV483PickHook) {
        s58Widget.__cgV483PickHook = true;
        s58Widget.addEventListener("click", function(ev){
          if (ev.target && ev.target.closest && ev.target.closest('[data-action="pick"], [data-action="live"]')) {
            // Cockpit sanft schliessen, damit "Auf Seite waehlen" & "Live rechts" direkt auf der Seite wirken!
            setTimeout(closeAdm, 40);
          }
        }, true);
      }
    }

    function render(){
      var tr = T();
      var lg = getLang();
      var siteLbl = lg === "tr" ? "\uD83C\uDF9B\uFE0F Sayfa Kontrol" : (lg === "en" ? "\uD83C\uDF9B\uFE0F Page Control" : "\uD83C\uDF9B\uFE0F Seiten-Kontrolle");

      // Wichtig: vor innerHTML das gedockte Live-Widget kurz sichern, damit es nicht verloren geht!
      if (s58DockedEl && s58DockedEl.parentNode && s58DockedEl.parentNode.closest("#cgV476AdminModal")) {
        s58DockedEl.parentNode.removeChild(s58DockedEl);
      }

      if (hasSplit) {
        ov.innerHTML =
          '<div class="cg-v476-dlg is-cockpit" role="document">' +
            '<div class="cg-v476-hd">' +
              '<div><h3>' + esc(tr.modalTitle) + '</h3><p>' + esc(siteLbl + " \u00B7 " + tr.tabPerms + " \u00B7 " + tr.tabData) + '</p></div>' +
              '<button type="button" class="cg-v476-x" aria-label="Close">\u2715</button>' +
            '</div>' +
            '<div class="cg-v483-mobtabs">' +
              '<button type="button" class="cg-v476-tab' + (activeMobTab === "perms" ? " is-on" : "") + '" data-mtab="perms">' + esc(tr.tabPerms) + "</button>" +
              '<button type="button" class="cg-v476-tab' + (activeMobTab === "site" ? " is-on" : "") + '" data-mtab="site">' + esc(siteLbl) + "</button>" +
              '<button type="button" class="cg-v476-tab' + (activeMobTab === "drivers" ? " is-on" : "") + '" data-mtab="drivers">\uD83D\uDE90 Fahrer</button>' + '<button type="button" class="cg-v476-tab' + (activeMobTab === "promo" ? " is-on" : "") + '" data-mtab="promo">\uD83C\uDF81 Aktionen</button>' + '<button type="button" class="cg-v476-tab' + (activeMobTab === "data" ? " is-on" : "") + '" data-mtab="data">' + esc(tr.tabData) + "</button>" +
            '</div>' +
            '<div class="cg-v483-split" data-mob="' + esc(activeMobTab) + '">' +
              '<div class="cg-v483-col is-left" id="cgV483CockpitLeft"></div>' +
              '<div class="cg-v483-col is-right">' +
                '<div class="cg-v476-tabs is-inline is-4col">' +
                  '<button type="button" class="cg-v476-tab' + (activeRightTab === "perms" ? " is-on" : "") + '" data-rtab="perms">' + esc(tr.tabPerms) + "</button>" +
                  '<button type="button" class="cg-v476-tab' + (activeRightTab === "drivers" ? " is-on" : "") + '" data-rtab="drivers">\uD83D\uDE90 Fahrer</button>' +
                  '<button type="button" class="cg-v476-tab' + (activeRightTab === "promo" ? " is-on" : "") + '" data-rtab="promo">\uD83C\uDF81 Aktionen</button>' +
                  '<button type="button" class="cg-v476-tab' + (activeRightTab === "data" ? " is-on" : "") + '" data-rtab="data">' + esc(tr.tabData) + "</button>" +
                "</div>" +
                '<div class="cg-v483-rbody">' + (activeRightTab === "perms" ? buildPermsInnerHtml() : (activeRightTab === "drivers" ? (window.CG_DRIVER_SYSTEM ? window.CG_DRIVER_SYSTEM.buildSupHtml() : "") : (activeRightTab === "promo" ? (window.CG_CLEANY_PROMO ? window.CG_CLEANY_PROMO.buildSupHtml() : "") : buildDataInnerHtml()))) + "</div>" +
              "</div>" +
            "</div>" +
          "</div>";

        dockS58Into(ov.querySelector("#cgV483CockpitLeft"));
        ov.querySelectorAll("[data-rtab]").forEach(function(tb){
          tb.addEventListener("click", function(){ activeRightTab = tb.getAttribute("data-rtab"); activeMobTab = activeRightTab; render(); });
        });
        ov.querySelectorAll("[data-mtab]").forEach(function(tb){
          tb.addEventListener("click", function(){
            activeMobTab = tb.getAttribute("data-mtab");
            if (activeMobTab === "perms" || activeMobTab === "data" || activeMobTab === "drivers" || activeMobTab === "promo") activeRightTab = activeMobTab;
            render();
          });
        });
      } else {
        ov.innerHTML =
          '<div class="cg-v476-dlg" role="document">' +
            '<div class="cg-v476-hd"><div><h3>' + esc(canPerms ? tr.modalTitle : tr.dmTitle) + "</h3><p>" + esc(tr.modalSub) + '</p></div><button type="button" class="cg-v476-x" aria-label="Close">\u2715</button></div>' +
            (canPerms ? ('<div class="cg-v476-tabs is-4col"><button type="button" class="cg-v476-tab' + (activeRightTab === "perms" ? " is-on" : "") + '" data-rtab="perms">' + esc(tr.tabPerms) + '</button><button type="button" class="cg-v476-tab' + (activeRightTab === "drivers" ? " is-on" : "") + '" data-rtab="drivers">\uD83D\uDE90 Fahrer</button><button type="button" class="cg-v476-tab' + (activeRightTab === "promo" ? " is-on" : "") + '" data-rtab="promo">\uD83C\uDF81 Aktionen</button><button type="button" class="cg-v476-tab' + (activeRightTab === "data" ? " is-on" : "") + '" data-rtab="data">' + esc(tr.tabData) + "</button></div>") : "") +
            '<div class="cg-v476-bd">' + (activeRightTab === "perms" ? buildPermsInnerHtml() : (activeRightTab === "drivers" ? (window.CG_DRIVER_SYSTEM ? window.CG_DRIVER_SYSTEM.buildSupHtml() : "") : (activeRightTab === "promo" ? (window.CG_CLEANY_PROMO ? window.CG_CLEANY_PROMO.buildSupHtml() : "") : buildDataInnerHtml()))) + "</div>" +
          "</div>";
        ov.querySelectorAll("[data-rtab]").forEach(function(tb){
          tb.addEventListener("click", function(){ activeRightTab = tb.getAttribute("data-rtab"); render(); });
        });
      }

      ov.querySelector(".cg-v476-dlg").addEventListener("click", function(e){ e.stopPropagation(); });
      ov.querySelector(".cg-v476-x").addEventListener("click", closeAdm);
      wirePanelEvents(ov, render); if (activeRightTab === "drivers" && window.CG_DRIVER_SYSTEM) window.CG_DRIVER_SYSTEM.wireSupPanel(ov, render); if (activeRightTab === "promo" && window.CG_CLEANY_PROMO) window.CG_CLEANY_PROMO.wireSupPanel(ov, render);
    }
    render();
  }

  /* Klick auf "Seiten-Kontrolle"-Button in der Supervisor-Kopfzeile -> oeffnet direkt das Dual-Cockpit (Links Seite | Rechts Rechte)! */
  document.addEventListener("click", function(e){
    var trg = e.target && e.target.closest && e.target.closest("button");
    if (!trg || !isSupervisorActive()) return;
    if (trg.closest("#cgV476AdminModal, .cg-s58-box")) return;
    var txt = String(trg.textContent || "").trim();
    if (/Seiten-?Kontrolle/i.test(txt) && trg.closest("#cgSupervisorModal, .sup-modal-head, #cgLiveBar")) {
      e.preventDefault();
      e.stopImmediatePropagation();
      openUnifiedAdminModal("site", true);
    }
  }, true);

  /* ================= 7) 0ms MICROTASK-CONTROLLER MIT CIRCUIT-BREAKER ================= */
  var pObs = null, pTmr = 0, isMutating = false;
  var runWindowTs = 0, runWindowCnt = 0;

  function applyPermsToDom(){
    if (isMutating) return;
    isMutating = true;
    try {
      var p = getPerms(), docEl = document.documentElement;
      for (var i = 0; i < CATALOG.length; i++) setCls(docEl, CATALOG[i].cls, !p[CATALOG[i].id]);
      var supOn = isSupervisorActive(), stfOn = isStaffActive();
      setCls(docEl, "cg-v476-sup-on", supOn);
      setCls(docEl, "cg-v476-both-on", supOn && stfOn);

      if (!p.routes) { var rm = document.getElementById("cgV471RouteModal"); if (rm) rm.remove(); }
      if (!p.damagePhotos) { var dm = document.getElementById("cgV468DamageModal"); if (dm) dm.remove(); }
      if (!p.orderWorkflow) { var sp = document.getElementById("cgV468StagePop"); if (sp) sp.classList.remove("is-open"); }

      var fab = document.getElementById("cgV476AdminLaunchBtn");
      if (!supOn) {
        if (fab) fab.remove();
        var admM = document.getElementById("cgV476AdminModal");
        if (admM && admM.querySelector('[data-tab="perms"]')) { try { if (admM.open) admM.close(); } catch (_) {} admM.remove(); }
      } else {
        if (!fab) {
          fab = document.createElement("button");
          fab.type = "button"; fab.id = "cgV476AdminLaunchBtn"; fab.className = "cg-v476-adminfab";
          fab.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openUnifiedAdminModal("perms", true); });
          document.body.appendChild(fab);
        }
        setTxt(fab, (window.innerWidth || 1024) <= 768 ? T().launchShort : T().launchBtn);
      }

      var wpM = document.getElementById("cgWorkerProModal"), dockM = document.getElementById("cgWpMultiDock");
      [wpM, dockM].forEach(function(root){
        if (!root) return;
        var btns = root.querySelectorAll("button, a");
        for (var b = 0; b < btns.length; b++) {
          var el = btns[b];
          if (!el || el.hasAttribute("data-cg-perm-grp") || el.id === "cgV473WpRouteBtn" || el.id === "cgV471DockRouteBtn" || el.id === "cgV480WpFiltBtn" || el.closest(".cg-v468-obar, .cg-v468-wpstrip")) continue;
          var txt = String(el.textContent || "").replace(/\s+/g, " ").trim();
          var idc = String((el.id || "") + " " + (el.className || "") + " " + (el.getAttribute("title") || ""));
          if (/Angebot\s+an\s+Kunden|Terminbest\u00E4tig|Randevu\s+Onay|Teklif\s+G\u00F6nder|Send\s+Offer|Confirm\s+Appoint/i.test(txt)) continue;
          if (/(?:cgV323|openAppt|apptBtn|cgFsAppt|data-fs-appt)/i.test(idc) || el.hasAttribute("data-fs-appt") ||
              /^(?:\uD83D\uDCC5|\uD83D\uDDD3\uFE0F?)?\s*(?:Termine|Terminplan|Termin\s+anlegen|Terminkalender|Randevular|Appointments)(?:\s*\(\d+\))?$/i.test(txt)) {
            el.setAttribute("data-cg-perm-grp", "appointments"); continue;
          }
          if (/(?:cgV327|openCust|custList|custModal|cgWpCustPick|cgWpLoadCust)/i.test(idc) ||
              /^(?:\uD83D\uDC65|\uD83D\uDC64|\uD83D\uDCCB)?\s*(?:Kunden|Kundenliste|Kunde\s+w\u00E4hlen|Kunde\s+laden|Kunde\s+speichern|Neuer\s+Kunde|M\u00FC\u015Fteriler|Customers)(?:\s*\(\d+\))?$/i.test(txt)) {
            el.setAttribute("data-cg-perm-grp", "customers");
          }
        }
      });

      if (wpM && wpM.classList.contains("is-open")) enhanceWorkerModalKiss(wpM);

      var apptM = document.getElementById("cgV323ApptModal");
      if (apptM && apptM.classList.contains("is-open")) {
        ensureApptModalTopbar(apptM);
        enhanceApptFormTimeSlots(apptM);
        applyDayAccordions(apptM);
        applyCustomerPriorityAccordions(apptM);
      }

      injectRealSupervisorTab();
    } catch (_) {}
    try { if (pObs) pObs.takeRecords(); } catch (_) {}
    isMutating = false;
  }

  function runApplyNow(){
    var now = Date.now();
    if (now - runWindowTs > 1000) { runWindowTs = now; runWindowCnt = 0; }
    runWindowCnt++;
    if (runWindowCnt > 18) { clearTimeout(pTmr); pTmr = setTimeout(applyPermsToDom, 90); return; }
    applyPermsToDom();
  }
  function schedApply(){ if (isMutating) return; clearTimeout(pTmr); pTmr = setTimeout(runApplyNow, 40); }

  window.CG_STAFF_PERMS = {
    KEY: PERMS_KEY, CATALOG: CATALOG, get: getPerms, set: savePerms,
    isEnabled: isEnabled, apply: runApplyNow,
    lockedMessage: function(){ return T().lockedMsg; },
    openAdminPanel: function(){ if (isSupervisorActive()) openUnifiedAdminModal("perms", true); }
  };

  var autoRan = false;
  function runSilentRepairOnce(){
    if (autoRan) return;
    autoRan = true;
    try {
      var rawC = readAllMerged(ALL_CUST_KEYS), rawA = readAllMerged(ALL_APPT_KEYS);
      var hasBadKd = rawC.some(function(c){ return c && /^KD-\d+/i.test(String(c.customerNo || "")); });
      var hasOldV472 = rawA.some(function(a){ return a && String(a.id || "").indexOf("demo_v472_") === 0; });
      var needsRepair = hasBadKd || hasOldV472 || !localStorage.getItem(CLEAN_DONE_KEY) || (rawA.length > 18 && rawA.some(isDemoRec));
      var state = localStorage.getItem(DEMO_STATE_KEY);
      if (state !== "cleared" && (needsRepair || rawC.filter(isDemoRec).length === 0)) seedFullDemoData(false, false);
      else if (needsRepair) repairAndDedupeAll(false, false);
    } catch (_) {}
  }

  window.addEventListener("cg-v470-initial-sync-done", runSilentRepairOnce);
  setTimeout(runSilentRepairOnce, 1800);

  document.addEventListener("input", function(e){
    if (e.target && e.target.closest && e.target.closest("#cgV323ApptModal")) runApplyNow();
  }, true);
  document.addEventListener("click", function(e){
    var trg = e.target;
    if (trg && trg.closest && trg.closest("#cgV476AdminModal, #cgV476AdminLaunchBtn, .cg-v477-hubpane, .cg-v477-phd, .cg-v477-dayhd, #cgV480WpFiltBtn")) return;
    if (trg && trg.closest && trg.closest("#cgV323ApptModal, #cgWorkerProModal, #cgSupervisorModal, button")) schedApply();
  }, { passive: true, capture: true });

  try {
    pObs = new MutationObserver(function(muts){
      if (isMutating) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (!t || (t.closest && t.closest("#cgHeader, #cgV476AdminModal, #cgV476AdminLaunchBtn, .cg-v474-ov, .cg-v477-hubpane, .cg-v477-topbar, .cg-v477-pwrap"))) continue;
        if (t.id === "cgV323ApptModal" || t.id === "cgWorkerProModal" || t.id === "cgSupervisorModal" ||
            (t.closest && t.closest("#cgV323ApptModal, #cgWorkerProModal, #cgSupervisorModal"))) {
          runApplyNow();
          break;
        }
      }
    });
    pObs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  } catch (_) {}

  window.addEventListener("storage", function(ev){ if (ev && ev.key === PERMS_KEY) runApplyNow(); });
  window.addEventListener("resize", schedApply, { passive: true });
  setInterval(function(){
    var sOn = isSupervisorActive();
    if (document.documentElement.classList.contains("cg-v476-sup-on") !== sOn) runApplyNow();
  }, 1500);

  function boot(){
    if (document.documentElement.classList.contains("cg-v478-no-splash")) {
      var sp = document.getElementById("cgAufbauSplash");
      if (sp) { sp.classList.add("is-hidden", "is-gone"); sp.style.display = "none"; }
      document.body.classList.remove("splash-lock", "is-splash-open");
    }
    runApplyNow();
    if (window.__cgV470FirstSyncDone) runSilentRepairOnce();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();