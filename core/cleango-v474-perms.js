/* Clean&Go Berlin - v477 BIG Overhaul:
   1) Echtes CG-B 000-000-001 Kundennummern-Format & 0 Duplikate (alle 5 Keys + IndexedDB + Firebase)
   2) "Alle Termine": Tag fuer Tag standardmaessig eingeklappt + Live-Tagesumsatz (€) & Erledigt-Fortschritt
   3) "Kundenliste": Nach Prioritaet (VIP/Stamm/Gewerbe/Kita/Standard/Blacklist) standardmaessig eingeklappt
   4) Saubere obere Aktionsleiste in Termin & Kundendatenbank (kein Einklemmen unten, fluessiges Scrollen)
   5) Echter Tab "Mitarbeiter-Rechte" direkt in der Supervisor-Zentrale + 100% getrenntes Loeschen
   6) DE / TR / EN · Hell & Dunkel · Desktop/Laptop, S26 Ultra/neue iPhones & iPhone 13 Pro */
(function(){
  "use strict";
  if (window.__cgV477OverhaulInit) return;
  window.__cgV477OverhaulInit   = true;
  window.__cgV476AdminCleanInit = true;
  window.__cgV475PermsDataInit  = true;
  window.__cgV474PermsInit      = true;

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

  /* 14 REALISTISCHE TEST-PERSONEN MIT ECHTER PRIORITAET (BEKOMMEN FORTLAUFENDE CG-B 000-000-XXX NUMMERN!) */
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
      foldOpenAll: "\u25BC Alle auf",
      foldCloseAll: "\u25B2 Alle zu",
      doneWord: "erl.",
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
      foldOpenAll: "\u25BC T\u00FCm\u00FCn\u00FC A\u00E7",
      foldCloseAll: "\u25B2 T\u00FCm\u00FCn\u00FC Kapat",
      doneWord: "tam.",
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
      cClearDemoAppts: "Sadece test randevular\u0131 silinsin mi? M\u00FC\u015Fteriler korunur.",
      cClearDemoCusts: "Sadece test m\u00FC\u015Fterileri silinsin mi? Randevular korunur.",
      cDelDone: "Tamamlanan randevular silinsin mi?",
      cDelAppts: "T\u00DCM randevular silinsin mi? M\u00FC\u015Fteriler korunur.",
      cDelCusts: "T\u00DCM m\u00FC\u015Fteriler silinsin mi? Randevular korunur.",
      cDelRoutes: "Kay\u0131tl\u0131 rotalar silinsin mi?",
      msgSeeded: "\u2705 14 Test M\u00FC\u015Fterisi (CG-B) & 14 Randevu kaydedildi!",
      msgCleaned: "\u2705 \u00C7ift kay\u0131tlar temizlendi & CG-B numaralar d\u00FCzeltildi!",
      msgClearedDemoAll: "\uD83E\uDDF9 Test verileri silindi.",
      msgClearedDemoA: "\uD83D\uDCC5 Sadece test randevular\u0131 silindi.",
      msgClearedDemoC: "\uD83D\uDC65 Sadece test m\u00FC\u015Fterileri silindi.",
      msgDelDone: "\u2705 Tamamlanan randevular silindi.",
      msgDelAppts: "\uD83D\uDDD1\uFE0F T\u00FCm randevular silindi (M\u00FC\u015Fteriler korundu).",
      msgDelCusts: "\uD83D\uDDD1\uFE0F T\u00FCm m\u00FC\u015Fteriler silindi (Randevular korundu).",
      msgDelRoutes: "\uD83D\uDE90 Rotalar silindi."
    },
    en: {
      supTab: "\uD83D\uDEE1\uFE0F Staff Rights",
      launchBtn: "\uD83D\uDEE1\uFE0F Rights & Data",
      launchShort: "\uD83D\uDEE1\uFE0F Rights",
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
      foldOpenAll: "\u25BC Expand all",
      foldCloseAll: "\u25B2 Collapse all",
      doneWord: "done",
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
      cClearDemoAll: "Remove all test customers & appointments? Real records stay untouched.",
      cClearDemoAppts: "Remove test appointments only? Customers stay safe.",
      cClearDemoCusts: "Remove test customers only? Appointments stay safe.",
      cDelDone: "Delete completed appointments only?",
      cDelAppts: "Delete ALL appointments? Customers remain 100% untouched.",
      cDelCusts: "Delete ALL customers? Appointments remain 100% untouched.",
      cDelRoutes: "Delete all saved routes?",
      msgSeeded: "\u2705 14 test customers (CG-B) & 14 appointments saved!",
      msgCleaned: "\u2705 Duplicates removed & CG-B numbers repaired!",
      msgClearedDemoAll: "\uD83E\uDDF9 Test customers & appointments removed.",
      msgClearedDemoA: "\uD83D\uDCC5 Test appointments removed (customers kept).",
      msgClearedDemoC: "\uD83D\uDC65 Test customers removed (appointments kept).",
      msgDelDone: "\u2705 Completed appointments deleted.",
      msgDelAppts: "\uD83D\uDDD1\uFE0F All appointments deleted (customers untouched).",
      msgDelCusts: "\uD83D\uDDD1\uFE0F All customers deleted (appointments untouched).",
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

  /* ================= 1) ECHTES CG-B FORMAT + ALLE 5 SPEICHER + INDEXEDDB ================= */
  function parseCgbSeq(cno){
    var m = /CG-B\s*(\d{3})-(\d{3})-(\d{3})/i.exec(String(cno || ""));
    if (!m) return 0;
    return parseInt(m[1] + m[2] + m[3], 10) || 0;
  }
  function formatCgbNo(n){
    var s = String(Math.max(1, parseInt(n, 10) || 1)).padStart(9, "0");
    return "CG-B " + s.slice(0, 3) + "-" + s.slice(3, 6) + "-" + s.slice(6, 9);
  }
  function normName(s){ return String(s || "").toLowerCase().replace(/\s+/g, " ").trim(); }
  function normDigits(s){ return String(s || "").replace(/\D+/g, ""); }
  function parseEuroVal(s){
    var x = String(s || "").replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3})/g, "").replace(",", ".");
    var n = parseFloat(x);
    return isNaN(n) ? 0 : n;
  }
  function fmtEuroVal(n){ return n.toFixed(2).replace(".", ",") + " \u20AC"; }

  function isDemoRec(x){
    if (!x || typeof x !== "object") return false;
    var id = String(x.id || "");
    var nm = String(x.customer || x.name || "");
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

  /* IndexedDB (CleanGo_StaffDb_v338) synchron mitbereinigen, damit geloeschte/doppelte Daten nie zurueckkommen! */
  function writeIndexedDbKv(custList, apptList){
    return new Promise(function(resolve){
      try {
        if (!window.indexedDB) { resolve(); return; }
        var req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function(){
          try { if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE); } catch (_) {}
        };
        req.onerror = function(){ resolve(); };
        req.onsuccess = function(){
          try {
            var db = req.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) { db.close(); resolve(); return; }
            var tx = db.transaction(IDB_STORE, "readwrite");
            var st = tx.objectStore(IDB_STORE);
            if (custList !== null) st.put(custList, "customers");
            if (apptList !== null) st.put(apptList, "appointments");
            tx.oncomplete = function(){ try { db.close(); } catch (_) {} resolve(); };
            tx.onerror    = function(){ try { db.close(); } catch (_) {} resolve(); };
          } catch (_) { resolve(); }
        };
      } catch (_) { resolve(); }
    });
  }

  function writeAllCustomers(list){
    var json = JSON.stringify(list);
    ALL_CUST_KEYS.forEach(function(k){ try { localStorage.setItem(k, json); } catch (_) {} });
    syncPhoneWaMaps(list);
    return writeIndexedDbKv(list, null);
  }
  function writeAllAppointments(list){
    var json = JSON.stringify(list);
    ALL_APPT_KEYS.forEach(function(k){ try { localStorage.setItem(k, json); } catch (_) {} });
    return writeIndexedDbKv(null, list);
  }

  function syncPhoneWaMaps(custList){
    [WA_MAP_KEY, PH_MAP_KEY, PH2_MAP_KEY].forEach(function(mKey){
      try {
        var raw = localStorage.getItem(mKey);
        var obj = raw ? JSON.parse(raw) : {};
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

  /* Dedupliziert Kunden (nach Name/ID) + vergibt saubere CG-B 000-000-XXX Nummern! */
  function normalizeAndDedupeCustomers(rawList){
    var byKey = {}, out = [];
    // Zuerst echte Kunden, dann Testkunden -> echte Kunden behalten immer die niedrigsten Nummern (z.B. 001, 002)!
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
      var c = sorted[i];
      var nm = String(c.name || c.customer || c.fullName || "").trim();
      if (!nm || nm === "\u2014") continue;
      var k = normName(nm);
      if (byKey[k]) {
        // Neueste/vollstaendigste Felder zusammenfuehren
        var ex = byKey[k];
        if (!ex.phone && c.phone) ex.phone = c.phone;
        if (!ex.whatsapp && c.whatsapp) ex.whatsapp = c.whatsapp;
        if (!ex.address && c.address) ex.address = c.address;
        if (!parseCgbSeq(ex.customerNo) && parseCgbSeq(c.customerNo)) ex.customerNo = c.customerNo;
        continue;
      }
      var copy = Object.assign({}, c);
      copy.name = nm;
      copy.customer = nm;
      if (!copy.status || !/^(normal|stamm|vip|gewerbe|kita|blacklist)$/i.test(copy.status)) copy.status = "normal";
      else copy.status = String(copy.status).toLowerCase();
      byKey[k] = copy;
      out.push(copy);
    }

    // Alle Nummern pruefen: echte CG-B Nummern behalten, fehlende oder KD-10xx sauber als CG-B fortfuehren!
    var usedSeq = {};
    var maxSeq = 0;
    out.forEach(function(c){
      var s = parseCgbSeq(c.customerNo);
      if (s > 0 && !usedSeq[s]) {
        usedSeq[s] = true;
        c.customerNo = formatCgbNo(s);
        if (s > maxSeq) maxSeq = s;
      } else {
        c.customerNo = "";
      }
    });
    var nextSeq = 1;
    out.forEach(function(c){
      if (c.customerNo) return;
      while (usedSeq[nextSeq]) nextSeq++;
      usedSeq[nextSeq] = true;
      c.customerNo = formatCgbNo(nextSeq);
      c.custNo = c.customerNo;
      if (nextSeq > maxSeq) maxSeq = nextSeq;
      nextSeq++;
    });

    // cg_v452_cust_seq_v1 exakt auf den realen Hoechstwert setzen (repariert das alte 1014!)
    try { localStorage.setItem(SEQ_KEY, String(maxSeq)); } catch (_) {}
    return out;
  }

  /* Dedupliziert Termine: Pro Datum + Kunde maximal 1 Termin (loescht alle doppelten v472/v475 Eintraege!) */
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
        // Bevorzuge neueren/v477 Eintrag
        if (Number(a.updatedAt || a.createdAt || 0) > Number(prev.updatedAt || prev.createdAt || 0)) {
          var idxPrev = out.indexOf(prev);
          if (idxPrev >= 0) out[idxPrev] = a;
          byDayCust[dedupKey] = a;
        }
        continue;
      }
      var copy = Object.assign({}, a);
      copy.customer = nm;
      copy.dateIso = dk;
      var matchedC = custByName[normName(nm)];
      if (matchedC) {
        copy.customerNo = matchedC.customerNo;
        copy.customerId = matchedC.id;
      } else if (copy.customerNo && !parseCgbSeq(copy.customerNo)) {
        copy.customerNo = "";
      }
      byDayCust[dedupKey] = copy;
      out.push(copy);
    }
    return out;
  }

  function pushAndReload(shouldReload, idbPromise){
    var p1 = idbPromise || Promise.resolve();
    var p2 = p1.then(function(){
      return (typeof window.cgV470PushNow === "function") ? window.cgV470PushNow() : Promise.resolve();
    });
    if (!shouldReload) return p2;
    var done = false;
    function go(){ if (done) return; done = true; location.reload(); }
    try { p2.then(function(){ setTimeout(go, 180); }).catch(function(){ setTimeout(go, 180); }); } catch (_) { setTimeout(go, 250); }
    setTimeout(go, 1500);
    return p2;
  }

  function repairAndDedupeAll(showMsg, reloadAfter){
    var custClearedTs = parseInt(localStorage.getItem(CUST_CLEAR_TS_KEY) || "0", 10) || 0;
    var custs = normalizeAndDedupeCustomers(readAllMerged(ALL_CUST_KEYS));
    var appts = normalizeAndDedupeAppointments(readAllMerged(ALL_APPT_KEYS), custs);

    // Falls Kunden NICHT manuell geleert wurden, fehlende Termin-Personen mit CG-B Nummer in Kundenliste uebernehmen!
    if (!custClearedTs && appts.length) {
      var hasName = {};
      custs.forEach(function(c){ hasName[normName(c.name)] = true; });
      var added = false;
      appts.forEach(function(ap, idx){
        var k = normName(ap.customer);
        if (!k || hasName[k]) return;
        hasName[k] = true;
        custs.push({
          id: ap.customerId || ("cg_c_" + Date.now() + "_" + idx),
          customerNo: "",
          name: ap.customer,
          customer: ap.customer,
          phone: ap.phone || "",
          whatsapp: ap.whatsapp || ap.phone || "",
          address: ap.address || "",
          note: ap.note || "",
          status: "normal",
          createdAt: Date.now(),
          updatedAt: Date.now(),
          cgDemo477: isDemoRec(ap)
        });
        added = true;
      });
      if (added) {
        custs = normalizeAndDedupeCustomers(custs);
        appts = normalizeAndDedupeAppointments(appts, custs);
      }
    }

    var pIdb = Promise.all([writeAllCustomers(custs), writeAllAppointments(appts)]);
    try { localStorage.setItem(CLEAN_DONE_KEY, "1"); } catch (_) {}
    if (showMsg) toast(T().msgCleaned);
    return pushAndReload(!!reloadAfter, pIdb);
  }

  function seedFullDemoData(showFeedback, reloadAfter){
    var now = Date.now();
    // Echte (nicht-Demo) Eintraege bewahren, alte Demo-Duplikate komplett rauswerfen
    var realCusts = normalizeAndDedupeCustomers(readAllMerged(ALL_CUST_KEYS).filter(function(x){ return !isDemoRec(x); }));
    var realAppts = readAllMerged(ALL_APPT_KEYS).filter(function(x){ return !isDemoRec(x); });

    // Auch fehlende echte Termin-Personen (z.B. Sema Yagci, Buegelperle) zuerst als echte Kunden sichern
    var realNames = {};
    realCusts.forEach(function(c){ realNames[normName(c.name)] = true; });
    realAppts.forEach(function(ap, i){
      var k = normName(ap.customer || ap.name);
      if (!k || realNames[k]) return;
      realNames[k] = true;
      realCusts.push({
        id: ap.customerId || ("cg_real_c_" + i),
        customerNo: "",
        name: ap.customer || ap.name,
        customer: ap.customer || ap.name,
        phone: ap.phone || "",
        whatsapp: ap.whatsapp || ap.phone || "",
        address: ap.address || "",
        status: "normal",
        createdAt: now - 86400000,
        updatedAt: now
      });
    });

    // 14 Testkunden mit sauberen Prioritaeten anhaengen (bekommen fortlaufende CG-B 000-000-XXX Nummern!)
    DEMO_ITEMS.forEach(function(it, idx){
      realCusts.push({
        id: "demo_v477_c_" + it.key,
        customerNo: "",
        name: it.name,
        customer: it.name,
        phone: it.phone,
        whatsapp: it.wa || it.phone,
        email: it.email,
        address: it.addr,
        note: "Testkunde (Demo)",
        status: it.status || "normal",
        createdAt: now - (20 - idx) * 60000,
        updatedAt: now,
        cgDemo477: true
      });
    });
    var finalCusts = normalizeAndDedupeCustomers(realCusts);

    var custById = {};
    finalCusts.forEach(function(c){ custById[c.id] = c; });

    DEMO_ITEMS.forEach(function(it, idx){
      var cObj = custById["demo_v477_c_" + it.key];
      realAppts.push({
        id: "demo_v477_a_" + it.key,
        customerId: cObj ? cObj.id : ("demo_v477_c_" + it.key),
        customerNo: cObj ? cObj.customerNo : "",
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
        note: cObj ? cObj.customerNo : "",
        priceStr: it.price,
        done: false,
        createdAt: now - (20 - idx) * 60000,
        updatedAt: now,
        cgDemo477: true
      });
    });
    var finalAppts = normalizeAndDedupeAppointments(realAppts, finalCusts);

    var pIdb = Promise.all([writeAllCustomers(finalCusts), writeAllAppointments(finalAppts)]);
    try {
      localStorage.setItem(DEMO_STATE_KEY, "seeded");
      localStorage.setItem(CLEAN_DONE_KEY, "1");
      localStorage.removeItem(CUST_CLEAR_TS_KEY);
    } catch (_) {}
    if (showFeedback) toast(T().msgSeeded);
    return pushAndReload(!!reloadAfter, pIdb);
  }

  /* 100 % GETRENNTES LOESCHEN (INKL. ALLER 5 KEYS + INDEXEDDB + CLOUD-SYNC!) */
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
      var raw = localStorage.getItem(ROUTE_KEY);
      var obj = raw ? JSON.parse(raw) : {};
      if (obj && typeof obj === "object") { obj.routes = []; localStorage.setItem(ROUTE_KEY, JSON.stringify(obj)); }
    } catch (_) {}
    toast(T().msgDelRoutes);
    pushAndReload(false, Promise.resolve());
  }

  function getDataStats(){
    var c = normalizeAndDedupeCustomers(readAllMerged(ALL_CUST_KEYS));
    var a = normalizeAndDedupeAppointments(readAllMerged(ALL_APPT_KEYS), c);
    var demoC = c.filter(isDemoRec).length;
    var demoA = a.filter(isDemoRec).length;
    return { custCount: c.length, apptCount: a.length, demoCustCount: demoC, demoApptCount: demoA, hasDemo: (demoC > 0 || demoA > 0), custs: c, appts: a };
  }

  window.CG_DATA_TOOLS = {
    seedDemo: function(showMsg, reload){ seedFullDemoData(showMsg !== false, !!reload); },
    clearDemo: function(showMsg, reload){ clearDemoBoth(showMsg !== false, !!reload); },
    repairAll: function(showMsg, reload){ repairAndDedupeAll(showMsg !== false, !!reload); },
    hasDemo: function(){ return getDataStats().hasDemo; },
    getStats: getDataStats,
    openManager: function(){ openUnifiedAdminModal("data", isSupervisorActive()); }
  };

  /* ================= 2) RECHTE-SYSTEM ================= */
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

  /* ================= 3) TERMIN & KUNDENDATENBANK: OBERE LEISTE + EINGEKLAPPTE TAGE & PRIORITAETEN ================= */
  var openDayKeys = {};
  var openPrioKeys = {};
  var allDaysExpanded = false;
  var allPriosExpanded = false;

  function ensureApptModalTopbar(modal){
    if (!modal || !modal.classList.contains("is-open")) return;
    // Alte fehlplatzierte Buttons vom Boden entfernen
    modal.querySelectorAll(":scope > .cg-v475-dmbtn, :scope > #cgV471ApptRouteBtn, .cg-v323-card > .cg-v475-dmbtn, .cg-v323-card > #cgV471ApptRouteBtn").forEach(function(n){ n.remove(); });

    var bar = modal.querySelector(".cg-v477-topbar");
    var tr = T();
    if (!bar) {
      var tabsEl = modal.querySelector(".cg-v323-tabs, [role='tablist']") ||
                   (function(){
                     var bs = modal.querySelectorAll("button");
                     for (var i = 0; i < bs.length; i++) {
                       if (/Alle\s+Termine|T\u00FCm\s+Randevular|All\s+Appoint/i.test(bs[i].textContent || "")) return bs[i].parentElement;
                     }
                     return null;
                   })();
      if (tabsEl && tabsEl.parentElement) {
        bar = document.createElement("div");
        bar.className = "cg-v477-topbar";
        tabsEl.parentElement.insertBefore(bar, tabsEl.nextSibling);
      }
    }
    if (!bar) return;

    // 1) Daten / Loeschen Button
    var dmB = bar.querySelector(".cg-v475-dmbtn");
    if (!dmB) {
      dmB = document.createElement("button");
      dmB.type = "button";
      dmB.className = "cg-v475-dmbtn";
      dmB.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        openUnifiedAdminModal("data", isSupervisorActive());
      });
      bar.appendChild(dmB);
    }
    if (dmB.textContent !== tr.dmBtn) dmB.textContent = tr.dmBtn;

    // 2) Alle auf / Alle zu Button (fuer eingeklappte Tage & Prioritaeten)
    var foldB = bar.querySelector("#cgV477FoldAllBtn");
    if (!foldB) {
      foldB = document.createElement("button");
      foldB.type = "button";
      foldB.id = "cgV477FoldAllBtn";
      foldB.className = "cg-v477-foldbtn";
      foldB.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        var inCust = !!modal.querySelector("#cgV327CustSearch");
        if (inCust) {
          allPriosExpanded = !allPriosExpanded;
          PRIO_ORDER.forEach(function(p){ openPrioKeys[p.id] = allPriosExpanded; });
          applyCustomerPriorityAccordions(modal);
        } else {
          allDaysExpanded = !allDaysExpanded;
          modal.querySelectorAll(".cg-v477-dayhd").forEach(function(h){
            openDayKeys[h.getAttribute("data-cg-dayk")] = allDaysExpanded;
          });
          applyDayAccordions(modal);
        }
        updateFoldBtnLabel(modal, foldB);
      });
      bar.appendChild(foldB);
    }
    updateFoldBtnLabel(modal, foldB);
  }

  function updateFoldBtnLabel(modal, btn){
    if (!btn) return;
    var tr = T();
    var inCust = !!modal.querySelector("#cgV327CustSearch");
    var isExp = inCust ? allPriosExpanded : allDaysExpanded;
    var lbl = isExp ? tr.foldCloseAll : tr.foldOpenAll;
    if (btn.textContent !== lbl) btn.textContent = lbl;
  }

  /* A) ALLE TERMINE: Tag fuer Tag standardmaessig eingeklappt + Live-Tagesumsatz (€) & Erledigt-Stand */
  function applyDayAccordions(modal){
    if (!modal || !modal.classList.contains("is-open")) return;
    var rxDay = /(?:Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag|Pazartesi|Sal\u0131|\u00C7ar\u015Famba|Per\u015Fembe|Cuma|Cumartesi|Pazar|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),\s*\d{2}\.\d{2}\.\d{4}/i;

    var searchInp = modal.querySelector('input[type="search"]:not(#cgV327CustSearch)');
    var isSearching = !!(searchInp && String(searchInp.value || "").trim().length > 0);
    var allAppts = normalizeAndDedupeAppointments(readAllMerged(ALL_APPT_KEYS), []);

    // Berechne Tages-Umsatz & Erledigt-Stand pro Datum (DD.MM.YYYY -> stats)
    var dayMeta = {};
    allAppts.forEach(function(a){
      var p = String(a.dateIso || "").split("-");
      if (p.length !== 3) return;
      var de = p[2] + "." + p[1] + "." + p[0];
      if (!dayMeta[de]) dayMeta[de] = { euro: 0, done: 0, total: 0 };
      dayMeta[de].total++;
      if (a.done) dayMeta[de].done++;
      dayMeta[de].euro += parseEuroVal(a.priceStr);
    });

    // Finde alle Tages-Header in der Terminliste
    var cands = modal.querySelectorAll("div, header, h4");
    var headers = [];
    for (var i = 0; i < cands.length; i++) {
      var el = cands[i];
      if (!el || el.closest(".cg-v477-topbar, #cgV476AdminModal")) continue;
      if (el.children.length > 6) continue;
      var txt = String(el.textContent || "").replace(/\s+/g, " ").trim();
      if (txt.length > 110 || !rxDay.test(txt)) continue;
      // Nur den direktesten Header nehmen (nicht das aeusserste Scroll-Container-Elternteil)
      if (el.querySelector("input, textarea, select, table")) continue;
      headers.push(el);
    }

    for (var h = 0; h < headers.length; h++) {
      var hd = headers[h];
      var mDate = String(hd.textContent || "").match(/\d{2}\.\d{2}\.\d{4}/);
      var dayKey = mDate ? mDate[0] : ("d_" + h);
      hd.classList.add("cg-v477-dayhd");
      hd.setAttribute("data-cg-dayk", dayKey);

      // Live-Tagesumsatz & Chevron genau 1x anhaengen
      if (!hd.querySelector(".cg-v477-daymeta")) {
        var dm = dayMeta[dayKey];
        var metaSpan = document.createElement("span");
        metaSpan.className = "cg-v477-daymeta";
        var extra = [];
        if (dm && dm.euro > 0) extra.push(fmtEuroVal(dm.euro));
        if (dm && dm.total > 0) extra.push(dm.done + "/" + dm.total + " " + T().doneWord);
        metaSpan.innerHTML = (extra.length ? ('<em>' + esc(extra.join(" \u00B7 ")) + '</em>') : '') + '<i class="cg-v477-chev">\u25B6</i>';
        hd.appendChild(metaSpan);
      }

      if (!hd.__cgV477Bound) {
        hd.__cgV477Bound = true;
        hd.addEventListener("click", function(e){
          if (e.target && e.target.closest && e.target.closest("button, a, input")) return;
          var dk = this.getAttribute("data-cg-dayk");
          openDayKeys[dk] = !openDayKeys[dk];
          applyDayAccordions(modal);
        });
      }

      var isOpen = isSearching || !!openDayKeys[dayKey];
      hd.classList.toggle("is-open", isOpen);
      var chev = hd.querySelector(".cg-v477-chev");
      if (chev) chev.textContent = isOpen ? "\u25BC" : "\u25B6";

      // Alle Geschwister bis zum naechsten Tages-Header ein- oder ausblenden
      var sib = hd.nextElementSibling;
      while (sib && !sib.classList.contains("cg-v477-dayhd") && !rxDay.test(String(sib.textContent || "").slice(0, 80))) {
        sib.classList.toggle("cg-v477-hidden", !isOpen);
        sib = sib.nextElementSibling;
      }
      // Falls die Tages-Items in einem eigenen Wrapper direkt unter hd liegen (Parent-Wrapper-Struktur):
      if (!hd.nextElementSibling && hd.parentElement && hd.parentElement.children.length === 2) {
        var siblingWrap = hd.parentElement.children[1];
        if (siblingWrap && siblingWrap !== hd) siblingWrap.classList.toggle("cg-v477-hidden", !isOpen);
      }
    }
  }

  /* B) KUNDENLISTE: Nach Prioritaet eingeklappt (VIP -> Stamm -> Gewerbe -> Kita -> Standard -> Blacklist) */
  function detectCardPriority(cardEl, custByName){
    var cls = String(cardEl.className || "") + " " + String(cardEl.innerHTML || "").slice(0, 600);
    if (/st-vip|\bVIP\b/i.test(cls)) return "vip";
    if (/st-stamm|Stammkunde|Daimi/i.test(cls)) return "stamm";
    if (/st-gewerbe|Gewerbe|Kurumsal/i.test(cls)) return "gewerbe";
    if (/st-kita|\bKita\b|Kre\u015F/i.test(cls)) return "kita";
    if (/st-blacklist|Blacklist|Kara\s+Liste/i.test(cls)) return "blacklist";
    // Fallback ueber gespeicherten Kunden-Status
    var txt = normName(cardEl.textContent || "");
    for (var nm in custByName) {
      if (nm.length >= 4 && txt.indexOf(nm) !== -1) return custByName[nm].status || "normal";
    }
    return "normal";
  }

  function applyCustomerPriorityAccordions(modal){
    if (!modal || !modal.classList.contains("is-open")) return;
    var searchEl = modal.querySelector("#cgV327CustSearch");
    if (!searchEl) return; // Nicht im Kundenliste-Tab!

    var filterSel = modal.querySelector("#cgV327CustStatusFilter");
    var isSearching = !!(String(searchEl.value || "").trim().length > 0) || !!(filterSel && filterSel.value && filterSel.value !== "all");

    // Finde die Kundenkarten-Liste (Container mit den einzelnen Kunden-Karten)
    var cards = [];
    var allEls = modal.querySelectorAll("div, article, li");
    var listHost = null;
    for (var i = 0; i < allEls.length; i++) {
      var el = allEls[i];
      if (!el || el.closest(".cg-v477-topbar, .cg-v336-nc-card, .cg-v477-pwrap")) continue;
      if (el.querySelector("#cgV327CustSearch, #cgV327CustStatusFilter")) continue;
      var txt = String(el.textContent || "");
      if (/CG-B\s*\d{3}-\d{3}-\d{3}/i.test(txt) && txt.length < 700 && el.parentElement) {
        // Nur direkte Karten-Elemente (keine inneren Spans)
        var card = el;
        while (card.parentElement && card.parentElement !== modal && !card.parentElement.querySelector("#cgV327CustSearch") &&
               card.parentElement.querySelectorAll("button").length <= card.querySelectorAll("button").length + 2) {
          card = card.parentElement;
        }
        if (cards.indexOf(card) === -1) {
          cards.push(card);
          if (!listHost) listHost = card.parentElement;
        }
      }
    }

    // Falls unsere Prioritaets-Container schon gerendert sind, nur Open/Close-Zustand aktualisieren
    var existingWrap = modal.querySelector(".cg-v477-pwrap");
    if (existingWrap && cards.length === 0) {
      existingWrap.querySelectorAll(".cg-v477-pgrp").forEach(function(grp){
        var pid = grp.getAttribute("data-prio");
        var isOpen = isSearching || !!openPrioKeys[pid];
        grp.classList.toggle("is-open", isOpen);
        var chev = grp.querySelector(".cg-v477-chev");
        if (chev) chev.textContent = isOpen ? "\u25BC" : "\u25B6";
      });
      return;
    }

    if (!listHost || cards.length < 2) return;

    var lg = getLang();
    var custs = normalizeAndDedupeCustomers(readAllMerged(ALL_CUST_KEYS));
    var custByName = {};
    custs.forEach(function(c){ custByName[normName(c.name)] = c; });

    // Karten nach CG-B-Nummer aufsteigend sortieren & nach Prioritaet gruppieren
    var buckets = {};
    PRIO_ORDER.forEach(function(p){ buckets[p.id] = []; });

    cards.sort(function(a, b){
      var sa = parseCgbSeq(a.textContent), sb = parseCgbSeq(b.textContent);
      return (sa || 999999999) - (sb || 999999999);
    });
    cards.forEach(function(card){
      var pid = detectCardPriority(card, custByName);
      if (!buckets[pid]) buckets.normal.push(card);
      else buckets[pid].push(card);
    });

    var wrap = document.createElement("div");
    wrap.className = "cg-v477-pwrap";
    var firstCard = cards[0];
    listHost.insertBefore(wrap, firstCard);

    PRIO_ORDER.forEach(function(p){
      var items = buckets[p.id];
      if (!items.length) return;
      var grp = document.createElement("div");
      grp.className = "cg-v477-pgrp is-p-" + p.id;
      grp.setAttribute("data-prio", p.id);
      var isOpen = isSearching || !!openPrioKeys[p.id];
      if (isOpen) grp.classList.add("is-open");

      var hd = document.createElement("button");
      hd.type = "button";
      hd.className = "cg-v477-phd";
      hd.innerHTML =
        '<span class="cg-v477-pl">' + p.ico + ' <strong>' + esc(p.lbl[lg] || p.lbl.de) + '</strong></span>' +
        '<span class="cg-v477-pr"><b>' + items.length + '</b><i class="cg-v477-chev">' + (isOpen ? '\u25BC' : '\u25B6') + '</i></span>';
      hd.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        openPrioKeys[p.id] = !openPrioKeys[p.id];
        applyCustomerPriorityAccordions(modal);
      });

      var body = document.createElement("div");
      body.className = "cg-v477-pbody";
      items.forEach(function(cEl){ body.appendChild(cEl); });

      grp.appendChild(hd);
      grp.appendChild(body);
      wrap.appendChild(grp);
    });
  }

  /* ================= 4) ECHTER TAB "MITARBEITER-RECHTE" IN SUPERVISOR-ZENTRALE ================= */
  function buildPermsInnerHtml(){
    var tr = T(), p = getPerms();
    function renderGrp(grpId, title){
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
    return '<div class="cg-v474-base">' + esc(tr.baseBadge) + '</div>' +
      '<div class="cg-v474-presets">' +
        '<button type="button" class="cg-v474-pbtn" data-perm-preset="min">' + esc(tr.pMin) + '</button>' +
        '<button type="button" class="cg-v474-pbtn" data-perm-preset="std">' + esc(tr.pStd) + '</button>' +
        '<button type="button" class="cg-v474-pbtn is-all" data-perm-preset="all">' + esc(tr.pAll) + '</button>' +
      '</div>' +
      renderGrp("pro", tr.grpPro) +
      renderGrp("core", tr.grpCore);
  }

  function buildDataInnerHtml(){
    var tr = T(), st = getDataStats();
    return '<div class="cg-v475-stats">' +
        '<span>\uD83D\uDC65 ' + st.custCount + ' ' + esc(tr.statCust) + '</span>' +
        '<span>\uD83D\uDCC5 ' + st.apptCount + ' ' + esc(tr.statAppt) + '</span>' +
        '<span class="' + (st.demoCustCount ? 'is-demo' : '') + '">\uD83E\uDDEA ' + st.demoCustCount + ' ' + esc(tr.statDemoC) + '</span>' +
        '<span class="' + (st.demoApptCount ? 'is-demo' : '') + '">\uD83E\uDDEA ' + st.demoApptCount + ' ' + esc(tr.statDemoA) + '</span>' +
      '</div>' +
      '<div class="cg-v476-hint">' + esc(tr.dmHint) + '</div>' +
      '<div class="cg-v474-grp"><div class="cg-v474-glbl">' + esc(tr.grpDemo) + '</div><div class="cg-v475-grid">' +
        '<button type="button" class="cg-v475-btn is-pri" data-dm="seed">' + esc(tr.btnSeedDemo) + '</button>' +
        '<button type="button" class="cg-v475-btn is-sec" data-dm="dedupe">' + esc(tr.btnDedupeFix) + '</button>' +
        (st.hasDemo ? ('<button type="button" class="cg-v475-btn is-warn" data-dm="cleardemoall">' + esc(tr.btnClearDemoAll) + '</button>') : '') +
      '</div></div>' +
      '<div class="cg-v474-grp"><div class="cg-v474-glbl">' + esc(tr.grpAppts) + '</div><div class="cg-v475-grid">' +
        (st.demoApptCount ? ('<button type="button" class="cg-v475-btn" data-dm="cleardemoa">' + esc(tr.btnClearDemoAppts) + '</button>') : '') +
        '<button type="button" class="cg-v475-btn" data-dm="deldone">' + esc(tr.btnDelDone) + '</button>' +
        '<button type="button" class="cg-v475-btn is-dan" data-dm="delappts">' + esc(tr.btnDelAppts) + '</button>' +
        '<button type="button" class="cg-v475-btn" data-dm="delroutes">' + esc(tr.btnDelRoutes) + '</button>' +
      '</div></div>' +
      '<div class="cg-v474-grp"><div class="cg-v474-glbl">' + esc(tr.grpCusts) + '</div><div class="cg-v475-grid">' +
        (st.demoCustCount ? ('<button type="button" class="cg-v475-btn" data-dm="cleardemoc">' + esc(tr.btnClearDemoCusts) + '</button>') : '') +
        '<button type="button" class="cg-v475-btn is-dan" data-dm="delcusts">' + esc(tr.btnDelCusts) + '</button>' +
      '</div></div>';
  }

  function wirePanelEvents(root, rerenderFn){
    var tr = T();
    root.querySelectorAll("[data-perm-id]").forEach(function(inp){
      inp.addEventListener("change", function(){
        var np = getPerms();
        np[inp.getAttribute("data-perm-id")] = !!inp.checked;
        savePerms(np, true);
        if (rerenderFn) rerenderFn();
      });
    });
    root.querySelectorAll("[data-perm-preset]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var pr = btn.getAttribute("data-perm-preset"), np = defaultPerms();
        if (pr === "min") CATALOG.forEach(function(m){ np[m.id] = false; });
        else if (pr === "all") CATALOG.forEach(function(m){ np[m.id] = true; });
        savePerms(np, true);
        if (rerenderFn) rerenderFn();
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

  /* Echten Tab "Mitarbeiter-Rechte" direkt in die Supervisor-Zentrale (#cgV387HubOverlay / #cgSupervisorModal) einbauen! */
  function injectSupervisorHubTab(){
    var hubs = [document.getElementById("cgV387HubOverlay"), document.getElementById("cgSupervisorModal")];
    for (var i = 0; i < hubs.length; i++) {
      var hub = hubs[i];
      if (!hub) continue;
      var isVis = hub.classList.contains("is-open") || hub.classList.contains("open") || hub.offsetParent !== null;
      if (!isVis) continue;
      // Finde die Tab-Leiste innerhalb der Supervisor-Zentrale
      var tabBar = hub.querySelector('[role="tablist"], .cg-v387-tabs, .sup-tabs, .cg-sup-tabs');
      if (!tabBar) {
        var divs = hub.querySelectorAll("div, nav");
        for (var d = 0; d < divs.length; d++) {
          var directBtns = Array.prototype.filter.call(divs[d].children, function(ch){ return ch.tagName === "BUTTON"; });
          if (directBtns.length >= 2 && directBtns.length <= 10 && !divs[d].closest(".cg-v477-hubpane")) {
            tabBar = divs[d];
            break;
          }
        }
      }
      if (!tabBar || tabBar.querySelector("#cgV477SupTabBtn")) continue;

      var sampleBtn = tabBar.querySelector("button");
      var tabBtn = document.createElement("button");
      tabBtn.type = "button";
      tabBtn.id = "cgV477SupTabBtn";
      tabBtn.className = (sampleBtn ? sampleBtn.className.replace(/\b(?:is-active|active|is-on|current)\b/g, "").trim() : "") + " cg-v477-suptab";
      tabBtn.textContent = T().supTab;

      var paneHost = tabBar.parentElement;
      var pane = document.createElement("div");
      pane.id = "cgV477SupTabPane";
      pane.className = "cg-v477-hubpane";
      pane.style.display = "none";

      function fillPane(){
        pane.innerHTML = '<div class="cg-v477-hubgrid"><div>' + buildPermsInnerHtml() + '</div><div>' + buildDataInnerHtml() + '</div></div>';
        wirePanelEvents(pane, fillPane);
      }
      fillPane();

      tabBtn.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        Array.prototype.forEach.call(tabBar.children, function(ch){
          ch.classList.remove("is-active", "active", "is-on", "current");
        });
        tabBtn.classList.add("is-active", "active", "is-on");
        Array.prototype.forEach.call(paneHost.children, function(ch){
          if (ch === tabBar || ch === pane || ch.classList.contains("cg-v387-head") || ch.classList.contains("modal-head") || ch.tagName === "HEADER") return;
          ch.setAttribute("data-cg-v477-was", ch.style.display || "");
          ch.style.display = "none";
        });
        pane.style.display = "block";
        fillPane();
      });

      // Wenn ein anderer Supervisor-Tab geklickt wird -> unseren Tab sauber ausblenden & Original zeigen
      Array.prototype.forEach.call(tabBar.children, function(origBtn){
        origBtn.addEventListener("click", function(){
          tabBtn.classList.remove("is-active", "active", "is-on");
          pane.style.display = "none";
          Array.prototype.forEach.call(paneHost.children, function(ch){
            if (ch.hasAttribute("data-cg-v477-was")) {
              ch.style.display = ch.getAttribute("data-cg-v477-was");
              ch.removeAttribute("data-cg-v477-was");
            }
          });
        });
      });

      tabBar.appendChild(tabBtn);
      paneHost.appendChild(pane);
    }
  }

  /* ================= 5) EIGENSTAENDIGES 2-TAB ADMIN- & DATEN-MODAL ================= */
  function askConfirm(message, onConfirm){
    var tr = T();
    var ov = document.createElement("div");
    ov.className = "cg-v474-ov is-top";
    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    ov.innerHTML =
      '<div class="cg-v474-cdlg" role="dialog" aria-modal="true">' +
        '<h4>\u26A0\uFE0F ' + esc(tr.confirmTitle) + '</h4><p>' + esc(message) + '</p>' +
        '<div class="cg-v474-cacts">' +
          '<button type="button" class="cg-v474-cbtn" data-no="1">' + esc(tr.confirmNo) + '</button>' +
          '<button type="button" class="cg-v474-cbtn is-dan" data-yes="1">' + esc(tr.confirmYes) + '</button>' +
        '</div></div>';
    document.body.appendChild(ov);
    ov.querySelector(".cg-v474-cdlg").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector("[data-no]").addEventListener("click", function(){ ov.remove(); });
    ov.querySelector("[data-yes]").addEventListener("click", function(){ ov.remove(); onConfirm(); });
  }

  function openUnifiedAdminModal(startTab, allowPermsTab){
    var canPerms = !!allowPermsTab || isSupervisorActive();
    if (!canPerms && !isEnabled("deleteTools")) { toast(T().lockedMsg); return; }
    var activeTab = (startTab === "perms" && canPerms) ? "perms" : "data";

    var ov = document.getElementById("cgV476AdminModal");
    if (ov) ov.remove();
    ov = document.createElement("div");
    ov.id = "cgV476AdminModal";
    ov.className = "cg-v474-ov";
    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    document.body.appendChild(ov);

    function render(){
      var tr = T();
      ov.innerHTML =
        '<div class="cg-v476-dlg" role="dialog" aria-modal="true">' +
          '<div class="cg-v476-hd">' +
            '<div><h3>' + esc(canPerms ? tr.modalTitle : tr.dmTitle) + '</h3><p>' + esc(tr.modalSub) + '</p></div>' +
            '<button type="button" class="cg-v476-x" aria-label="Close">\u2715</button>' +
          '</div>' +
          (canPerms ? (
            '<div class="cg-v476-tabs">' +
              '<button type="button" class="cg-v476-tab' + (activeTab === "perms" ? ' is-on' : '') + '" data-tab="perms">' + esc(tr.tabPerms) + '</button>' +
              '<button type="button" class="cg-v476-tab' + (activeTab === "data" ? ' is-on' : '') + '" data-tab="data">' + esc(tr.tabData) + '</button>' +
            '</div>'
          ) : '') +
          '<div class="cg-v476-bd">' + (activeTab === "perms" ? buildPermsInnerHtml() : buildDataInnerHtml()) + '</div>' +
        '</div>';
      ov.querySelector(".cg-v476-dlg").addEventListener("click", function(e){ e.stopPropagation(); });
      ov.querySelector(".cg-v476-x").addEventListener("click", function(){ ov.remove(); });
      ov.querySelectorAll("[data-tab]").forEach(function(tb){
        tb.addEventListener("click", function(){ activeTab = tb.getAttribute("data-tab"); render(); });
      });
      wirePanelEvents(ov, render);
    }
    render();
  }

  /* ================= 6) DOM-STEUERUNG & AUTO-REPARATUR ================= */
  var isMutating = false;

  function applyPermsToDom(){
    if (isMutating) return;
    isMutating = true;
    try {
      var p = getPerms(), cl = document.documentElement.classList;
      for (var i = 0; i < CATALOG.length; i++) cl.toggle(CATALOG[i].cls, !p[CATALOG[i].id]);
      var supOn = isSupervisorActive(), stfOn = isStaffActive();
      cl.toggle("cg-v476-sup-on", supOn);
      cl.toggle("cg-v476-both-on", supOn && stfOn);

      if (!p.routes) { var rm = document.getElementById("cgV471RouteModal"); if (rm) rm.remove(); }
      if (!p.damagePhotos) { var dm = document.getElementById("cgV468DamageModal"); if (dm) dm.remove(); }
      if (!p.orderWorkflow) { var sp = document.getElementById("cgV468StagePop"); if (sp) sp.classList.remove("is-open"); }

      // Supervisor Schnell-Button (unten links)
      var fab = document.getElementById("cgV476AdminLaunchBtn");
      if (!supOn) { if (fab) fab.remove(); }
      else {
        if (!fab) {
          fab = document.createElement("button");
          fab.type = "button"; fab.id = "cgV476AdminLaunchBtn"; fab.className = "cg-v476-adminfab";
          fab.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); openUnifiedAdminModal("perms", true); });
          document.body.appendChild(fab);
        }
        var lbl = (window.innerWidth || 1024) <= 768 ? T().launchShort : T().launchBtn;
        if (fab.textContent !== lbl) fab.textContent = lbl;
      }

      // Rechte-Tags im Mitarbeiter-Bereich
      var roots = document.querySelectorAll("#cgWorkerProModal, #cgWpMultiDock");
      for (var r = 0; r < roots.length; r++) {
        var btns = roots[r].querySelectorAll("button, a");
        for (var b = 0; b < btns.length; b++) {
          var el = btns[b];
          if (!el || el.id === "cgV473WpRouteBtn" || el.id === "cgV471DockRouteBtn" || el.closest(".cg-v468-obar, .cg-v468-wpstrip")) continue;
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
      }

      // Termin & Kundendatenbank: obere Leiste + eingeklappte Tage & Prioritaeten!
      var apptM = document.getElementById("cgV323ApptModal");
      if (apptM && apptM.classList.contains("is-open")) {
        ensureApptModalTopbar(apptM);
        applyDayAccordions(apptM);
        applyCustomerPriorityAccordions(apptM);
      }

      // Supervisor-Zentrale: echter Mitarbeiter-Rechte Tab!
      injectSupervisorHubTab();
    } finally {
      isMutating = false;
    }
  }

  window.CG_STAFF_PERMS = {
    KEY: PERMS_KEY, CATALOG: CATALOG, get: getPerms, set: savePerms,
    isEnabled: isEnabled, apply: applyPermsToDom,
    lockedMessage: function(){ return T().lockedMsg; },
    openAdminPanel: function(){ openUnifiedAdminModal("perms", true); }
  };

  /* Einmalige automatische Bereinigung nach erstem Cloud-Sync (loescht KD-10xx & 30->16 Duplikate!) */
  var autoRan = false;
  function runAutoRepairOnce(){
    if (autoRan) return;
    autoRan = true;
    try {
      var rawC = readAllMerged(ALL_CUST_KEYS);
      var rawA = readAllMerged(ALL_APPT_KEYS);
      var hasBadKd = rawC.some(function(c){ return c && /^KD-\d+/i.test(String(c.customerNo || "")); });
      var hasOldV472 = rawA.some(function(a){ return a && String(a.id || "").indexOf("demo_v472_") === 0; });
      var needsRepair = hasBadKd || hasOldV472 || !localStorage.getItem(CLEAN_DONE_KEY) || (rawA.length > 18 && rawA.some(isDemoRec));

      var state = localStorage.getItem(DEMO_STATE_KEY);
      if (state !== "cleared" && (needsRepair || rawC.filter(isDemoRec).length === 0)) {
        var doReload = !sessionStorage.getItem("cg_v477_repaired_once");
        if (doReload) sessionStorage.setItem("cg_v477_repaired_once", "1");
        seedFullDemoData(false, doReload);
      } else if (needsRepair) {
        var doReload2 = !sessionStorage.getItem("cg_v477_repaired_once");
        if (doReload2) sessionStorage.setItem("cg_v477_repaired_once", "1");
        repairAndDedupeAll(false, doReload2);
      }
    } catch (_) {}
  }

  window.addEventListener("cg-v470-initial-sync-done", runAutoRepairOnce);
  setTimeout(runAutoRepairOnce, 1800);

  // Live-Suche im Termin-/Kundenfenster klappt passende Gruppen sofort auf!
  document.addEventListener("input", function(e){
    if (e.target && e.target.closest && e.target.closest("#cgV323ApptModal")) {
      applyPermsToDom();
    }
  }, true);

  try {
    new MutationObserver(function(muts){
      if (isMutating) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (!t || (t.closest && t.closest("#cgV476AdminModal, #cgV476AdminLaunchBtn, .cg-v474-ov, .cg-v477-hubpane"))) continue;
        if (t.id === "cgHeader" || t.id === "cgV323ApptModal" || t.id === "cgWorkerProModal" || t.id === "cgV387HubOverlay" || t.id === "cgSupervisorModal" ||
            (t.closest && t.closest("#cgV323ApptModal, #cgWorkerProModal, #cgV387HubOverlay, #cgSupervisorModal"))) {
          applyPermsToDom();
          break;
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
  } catch (_) {}

  window.addEventListener("storage", function(ev){ if (ev && ev.key === PERMS_KEY) applyPermsToDom(); });
  window.addEventListener("resize", function(){ applyPermsToDom(); }, { passive: true });

  function boot(){
    applyPermsToDom();
    if (window.__cgV470FirstSyncDone) runAutoRepairOnce();
    setTimeout(applyPermsToDom, 400);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();