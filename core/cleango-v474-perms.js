/* Clean&Go Berlin - v476 Sauberes Supervisor Admin-Fenster, Kunden<->Termin-Sync & Getrenntes Loeschen
   - Behebt das Top-Bar-Durcheinander: 0 Boxen in Toolbars, genau 1 edler Button -> 2-Tab Admin-Modal!
   - Alle 14 Test-Personen (KD-1001..KD-1014) & Termin-Personen stehen mit Kundennummer in der Kundenliste
   - 100% GETRENNTES LOESCHEN: Termine loeschen rührt Kunden nicht an & Kunden loeschen rührt Termine nicht an!
   - DE / TR / EN · Hell & Dunkel · Desktop/Laptop, S26 Ultra/neue iPhones & iPhone 13 Pro */
(function(){
  "use strict";
  if (window.__cgV476AdminCleanInit) return;
  window.__cgV476AdminCleanInit = true;
  window.__cgV475PermsDataInit  = true;
  window.__cgV474PermsInit      = true;

  var PERMS_KEY         = "cg_v474_sup_perms_v1";
  var DEMO_STATE_KEY    = "cg_v475_demo_state_v1";
  var CUST_CLEAR_TS_KEY = "cg_v476_cust_clear_ts";
  var CUST_KEYS         = ["cg_v337_customers_v1", "cg_v336_local_customers_v1"];
  var APPT_KEYS         = ["cg_v337_appointments_v1", "cg_v336_local_appointments_v1"];
  var WA_MAP_KEY        = "cg_v346_wa_by_cust_v1";
  var PH_MAP_KEY        = "cg_v347_phones_by_cust_v1";
  var PH2_MAP_KEY       = "cg_v352_phones_v1";
  var ROUTE_KEY         = "cg_v471_routes_v1";
  var SEQ_KEY           = "cg_v452_cust_seq_v1";

  var CATALOG = [
    { id: "routes",        group: "pro",  def: false, cls: "cg-perm-no-routes",       ico: "\uD83D\uDE90" },
    { id: "orderWorkflow", group: "pro",  def: false, cls: "cg-perm-no-workflow",     ico: "\uD83D\uDDFA\uFE0F" },
    { id: "damagePhotos",  group: "pro",  def: false, cls: "cg-perm-no-damage",       ico: "\uD83D\uDCF8" },
    { id: "customers",     group: "core", def: true,  cls: "cg-perm-no-customers",    ico: "\uD83D\uDC65" },
    { id: "appointments",  group: "core", def: true,  cls: "cg-perm-no-appointments", ico: "\uD83D\uDCC5" },
    { id: "pins",          group: "core", def: true,  cls: "cg-perm-no-pins",         ico: "\uD83D\uDCCC" },
    { id: "deleteTools",   group: "core", def: true,  cls: "cg-perm-no-deltools",     ico: "\uD83E\uDDF9" }
  ];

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
      launchBtn: "\uD83D\uDEE1\uFE0F Rechte & Daten",
      launchShort: "\uD83D\uDEE1\uFE0F Rechte",
      modalTitle: "\uD83D\uDEE1\uFE0F Supervisor Admin-Zentrale",
      modalSub: "Mitarbeiter-Rechte steuern & Kunden/Termine sauber getrennt verwalten",
      tabPerms: "\uD83D\uDEE1\uFE0F Mitarbeiter-Rechte",
      tabData: "\uD83E\uDDF9 Daten & L\u00F6schen",
      baseBadge: "\u2705 Basis immer aktiv: Preisrechner \u00B7 Angebot senden \u00B7 Terminbest\u00E4tigung",
      grpPro: "Neue Funktionen (Standard: AUS)",
      grpCore: "Bestehende Bereiche (Standard: EIN)",
      pMin: "\uD83D\uDD12 Nur Preisrechner",
      pStd: "\u2728 Standard",
      pAll: "\uD83D\uDE80 Alle EIN",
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
      dmTitle: "\uD83E\uDDF9 Kunden, Termine & Testdaten (getrennt verwaltbar)",
      dmHint: "Hinweis: Kundenliste und Terminliste werden beim L\u00F6schen strikt GETRENNT behandelt \u2013 Termine l\u00F6schen l\u00E4sst Kunden stehen und umgekehrt.",
      statCust: "Kunden", statAppt: "Termine", statDemoC: "Test-Kunden", statDemoA: "Test-Termine",
      grpDemo: "Testdaten & Abgleich",
      grpAppts: "Nur Terminliste l\u00F6schen (Kunden bleiben erhalten!)",
      grpCusts: "Nur Kundenliste l\u00F6schen (Termine bleiben erhalten!)",
      btnSeedDemo: "\uD83E\uDDEA 14 Test-Kunden (KD-1001\u20131014) & Termine Mo/Di laden",
      btnSyncApptCust: "\uD83D\uDD17 Termin-Personen in Kundenliste \u00FCbernehmen",
      btnClearDemoAll: "\uD83E\uDDF9 Alle Test-Kunden & Test-Termine entfernen",
      btnClearDemoAppts: "\uD83D\uDCC5 Nur Test-Termine entfernen",
      btnDelDone: "\u2705 Nur erledigte Termine l\u00F6schen",
      btnDelAppts: "\uD83D\uDDD1\uFE0F Alle Termine l\u00F6schen",
      btnDelRoutes: "\uD83D\uDE90 Gespeicherte Touren l\u00F6schen",
      btnClearDemoCusts: "\uD83D\uDC65 Nur Test-Kunden entfernen",
      btnDelCusts: "\uD83D\uDDD1\uFE0F Alle Kunden l\u00F6schen",
      confirmTitle: "Sicherheits-Best\u00E4tigung",
      confirmYes: "Ja, jetzt ausf\u00FChren",
      confirmNo: "Abbrechen",
      cClearDemoAll: "Alle Test-Kunden & Test-Termine entfernen? Echte Kunden und Termine bleiben erhalten.",
      cClearDemoAppts: "Nur die Test-Termine entfernen? Die Test-Kunden bleiben in der Kundenliste stehen.",
      cClearDemoCusts: "Nur die Test-Kunden aus der Kundenliste entfernen? Alle Termine bleiben erhalten.",
      cDelDone: "Nur erledigte Termine l\u00F6schen? Alle Kunden bleiben erhalten.",
      cDelAppts: "Wirklich ALLE Termine l\u00F6schen? Die Kundenliste bleibt komplett unber\u00FChrt.",
      cDelCusts: "Wirklich ALLE Kunden aus der Kundenliste l\u00F6schen? Alle Termine bleiben komplett unber\u00FChrt.",
      cDelRoutes: "Alle gespeicherten Touren l\u00F6schen?",
      msgSeeded: "\u2705 14 Test-Kunden (KD-1001\u20131014) & 14 Termine gespeichert!",
      msgSyncedCusts: "\u2705 {n} fehlende Termin-Personen mit Kundennummer in Kundenliste gespeichert!",
      msgSyncedNone: "\u2705 Alle Termin-Personen stehen bereits in der Kundenliste.",
      msgClearedDemoAll: "\uD83E\uDDF9 Test-Kunden & Test-Termine entfernt.",
      msgClearedDemoA: "\uD83D\uDCC5 Nur Test-Termine entfernt (Kunden bleiben erhalten).",
      msgClearedDemoC: "\uD83D\uDC65 Nur Test-Kunden entfernt (Termine bleiben erhalten).",
      msgDelDone: "\u2705 Erledigte Termine gel\u00F6scht.",
      msgDelAppts: "\uD83D\uDDD1\uFE0F Alle Termine gel\u00F6scht (Kundenliste unver\u00E4ndert).",
      msgDelCusts: "\uD83D\uDDD1\uFE0F Alle Kunden gel\u00F6scht (Terminliste unver\u00E4ndert).",
      msgDelRoutes: "\uD83D\uDE90 Gespeicherte Touren gel\u00F6scht."
    },
    tr: {
      launchBtn: "\uD83D\uDEE1\uFE0F Yetki & Veri",
      launchShort: "\uD83D\uDEE1\uFE0F Yetki",
      modalTitle: "\uD83D\uDEE1\uFE0F Supervisor Admin Merkezi",
      modalSub: "\u00C7al\u0131\u015Fan yetkilerini ve m\u00FC\u015Fteri/randevu verilerini ayr\u0131 y\u00F6netin",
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
        routes:        { n: "Rota Plan\u0131 & Turlar",             d: "1\u20136 Ara\u00E7, ETA, \u015Eof\u00F6r WhatsApp & 1 Sayfa PDF" },
        orderWorkflow: { n: "4 A\u015Famal\u0131 Durum & Harita",  d: "Al\u0131m/Y\u0131kama/Haz\u0131r/\u00D6dendi + 1-T\u0131k Rota" },
        damagePhotos:  { n: "Hasar Notu & Foto\u011Fraflar",       d: "Sipari\u015F ba\u015F\u0131na 3 kan\u0131t foto\u011Fraf\u0131" },
        customers:     { n: "M\u00FC\u015Fteri Listesi & Kay\u0131t", d: "M\u00FC\u015Fteri veritaban\u0131, PDF/Excel & se\u00E7im" },
        appointments:  { n: "Randevular & Takvim",                 d: "Randevu y\u00F6netimi & takvim butonlar\u0131" },
        pins:          { n: "Multi-Pin / Pin Men\u00FCs\u00FC",    d: "Paralel sipari\u015Fler i\u00E7in h\u0131zl\u0131 pinler" },
        deleteTools:   { n: "Silme & Veri Ara\u00E7lar\u0131",     d: "\u00C7al\u0131\u015Fan b\u00F6l\u00FCm\u00FCnde ayr\u0131 silme izni" }
      },
      dmBtn: "\uD83E\uDDF9 Veri / Sil",
      dmTitle: "\uD83E\uDDF9 M\u00FC\u015Fteri, Randevu & Test Verileri (Ayr\u0131 Silme)",
      dmHint: "Not: Randevu silmek m\u00FC\u015Fterileri silmez; m\u00FC\u015Fteri silmek randevular\u0131 silmez.",
      statCust: "M\u00FC\u015Fteri", statAppt: "Randevu", statDemoC: "Test M\u00FC\u015Fteri", statDemoA: "Test Randevu",
      grpDemo: "Test Verileri & E\u015Fitleme",
      grpAppts: "Sadece Randevular\u0131 Sil (M\u00FC\u015Fteriler korunur!)",
      grpCusts: "Sadece M\u00FC\u015Fterileri Sil (Randevular korunur!)",
      btnSeedDemo: "\uD83E\uDDEA 14 Test M\u00FC\u015Fterisi (KD-1001\u20131014) & Randevu Y\u00FCkle",
      btnSyncApptCust: "\uD83D\uDD17 Randevu Ki\u015Filerini M\u00FC\u015Fteri Listesine Aktar",
      btnClearDemoAll: "\uD83E\uDDF9 T\u00FCm Test Verilerini Sil",
      btnClearDemoAppts: "\uD83D\uDCC5 Sadece Test Randevular\u0131n\u0131 Sil",
      btnDelDone: "\u2705 Tamamlanan Randevular\u0131 Sil",
      btnDelAppts: "\uD83D\uDDD1\uFE0F T\u00FCm Randevular\u0131 Sil",
      btnDelRoutes: "\uD83D\uDE90 Kay\u0131tl\u0131 Rotalar\u0131 Sil",
      btnClearDemoCusts: "\uD83D\uDC65 Sadece Test M\u00FC\u015Fterilerini Sil",
      btnDelCusts: "\uD83D\uDDD1\uFE0F T\u00FCm M\u00FC\u015Fterileri Sil",
      confirmTitle: "G\u00FCvenlik Onay\u0131", confirmYes: "Evet, uygula", confirmNo: "\u0130ptal",
      cClearDemoAll: "T\u00FCm test m\u00FC\u015Fterileri ve randevular\u0131 silinsin mi?",
      cClearDemoAppts: "Sadece test randevular\u0131 silinsin mi? M\u00FC\u015Fteriler korunur.",
      cClearDemoCusts: "Sadece test m\u00FC\u015Fterileri silinsin mi? Randevular korunur.",
      cDelDone: "Tamamlanan randevular silinsin mi?",
      cDelAppts: "T\u00DCM randevular silinsin mi? M\u00FC\u015Fteri listesi korunur.",
      cDelCusts: "T\u00DCM m\u00FC\u015Fteriler silinsin mi? Randevu listesi korunur.",
      cDelRoutes: "Kay\u0131tl\u0131 rotalar silinsin mi?",
      msgSeeded: "\u2705 14 Test M\u00FC\u015Fterisi & 14 Randevu kaydedildi!",
      msgSyncedCusts: "\u2705 {n} ki\u015Fi m\u00FC\u015Fteri numaras\u0131yla eklendi!",
      msgSyncedNone: "\u2705 T\u00FCm randevu ki\u015Fileri zaten m\u00FC\u015Fteri listesinde.",
      msgClearedDemoAll: "\uD83E\uDDF9 Test verileri silindi.",
      msgClearedDemoA: "\uD83D\uDCC5 Sadece test randevular\u0131 silindi.",
      msgClearedDemoC: "\uD83D\uDC65 Sadece test m\u00FC\u015Fterileri silindi.",
      msgDelDone: "\u2705 Tamamlanan randevular silindi.",
      msgDelAppts: "\uD83D\uDDD1\uFE0F T\u00FCm randevular silindi (M\u00FC\u015Fteriler korundu).",
      msgDelCusts: "\uD83D\uDDD1\uFE0F T\u00FCm m\u00FC\u015Fteriler silindi (Randevular korundu).",
      msgDelRoutes: "\uD83D\uDE90 Rotalar silindi."
    },
    en: {
      launchBtn: "\uD83D\uDEE1\uFE0F Perms & Data",
      launchShort: "\uD83D\uDEE1\uFE0F Admin",
      modalTitle: "\uD83D\uDEE1\uFE0F Supervisor Admin Center",
      modalSub: "Manage staff permissions & clean customers/appointments separately",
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
      dmTitle: "\uD83E\uDDF9 Customers, Appointments & Test Data (Separate Cleanup)",
      dmHint: "Note: Deleting appointments never removes customers, and deleting customers never removes appointments.",
      statCust: "Customers", statAppt: "Appointments", statDemoC: "Test Cust.", statDemoA: "Test Appts.",
      grpDemo: "Test Data & Sync",
      grpAppts: "Delete Appointments Only (Customers stay safe!)",
      grpCusts: "Delete Customers Only (Appointments stay safe!)",
      btnSeedDemo: "\uD83E\uDDEA Load 14 Test Customers (KD-1001\u20131014) & Mon/Tue Appointments",
      btnSyncApptCust: "\uD83D\uDD17 Copy Appointment Contacts to Customer List",
      btnClearDemoAll: "\uD83E\uDDF9 Remove All Test Customers & Test Appointments",
      btnClearDemoAppts: "\uD83D\uDCC5 Remove Test Appointments Only",
      btnDelDone: "\u2705 Delete Completed Appointments",
      btnDelAppts: "\uD83D\uDDD1\uFE0F Delete ALL Appointments",
      btnDelRoutes: "\uD83D\uDE90 Delete Saved Routes",
      btnClearDemoCusts: "\uD83D\uDC65 Remove Test Customers Only",
      btnDelCusts: "\uD83D\uDDD1\uFE0F Delete ALL Customers",
      confirmTitle: "Confirmation Required", confirmYes: "Yes, execute", confirmNo: "Cancel",
      cClearDemoAll: "Remove all test customers & test appointments? Real records remain untouched.",
      cClearDemoAppts: "Remove test appointments only? Customers stay in the customer list.",
      cClearDemoCusts: "Remove test customers only? Appointments stay intact.",
      cDelDone: "Delete completed appointments only?",
      cDelAppts: "Delete ALL appointments? The customer list remains completely untouched.",
      cDelCusts: "Delete ALL customers? All appointments remain completely untouched.",
      cDelRoutes: "Delete all saved routes?",
      msgSeeded: "\u2705 14 test customers (KD-1001\u20131014) & 14 appointments saved!",
      msgSyncedCusts: "\u2705 Added {n} missing appointment contacts with customer numbers!",
      msgSyncedNone: "\u2705 All appointment contacts are already in the customer list.",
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

  /* ================= 1) FORMAT-KOMPATIBLER SPEICHER (ARRAY ODER WRAPPER-OBJEKT) ================= */
  function readEnv(key){
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return { kind: "array", prop: "", list: [], rawObj: null };
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return { kind: "array", prop: "", list: parsed, rawObj: null };
      if (parsed && typeof parsed === "object") {
        var prop = Array.isArray(parsed.customers) ? "customers"
                 : (Array.isArray(parsed.appointments) ? "appointments"
                 : (Array.isArray(parsed.items) ? "items"
                 : (Array.isArray(parsed.list) ? "list" : "")));
        if (prop) return { kind: "obj", prop: prop, list: parsed[prop], rawObj: parsed };
      }
    } catch (_) {}
    return { kind: "array", prop: "", list: [], rawObj: null };
  }
  function writeEnv(key, env, list){
    try {
      if (env && env.kind === "obj" && env.rawObj && env.prop) {
        env.rawObj[env.prop] = list;
        localStorage.setItem(key, JSON.stringify(env.rawObj));
      } else {
        localStorage.setItem(key, JSON.stringify(list));
      }
    } catch (_) {}
  }

  function isDemoRec(x){
    if (!x || typeof x !== "object") return false;
    var id = String(x.id || "");
    return !!(x.cgDemo476 || x.cgDemo475 || x.cgDemo472 || id.indexOf("demo_v475_") === 0 || id.indexOf("demo_v472_") === 0);
  }

  function normName(s){ return String(s || "").toLowerCase().replace(/\s+/g, " ").trim(); }
  function normDigits(s){ return String(s || "").replace(/\D+/g, ""); }

  function getNextCustNo(existingList){
    var maxN = 1000;
    try {
      var rawSeq = localStorage.getItem(SEQ_KEY);
      if (rawSeq) {
        var ps = JSON.parse(rawSeq);
        var sn = typeof ps === "number" ? ps : (ps && typeof ps.seq === "number" ? ps.seq : parseInt(String(rawSeq).replace(/\D+/g, ""), 10));
        if (!isNaN(sn) && sn > maxN) maxN = sn;
      }
    } catch (_) {}
    (existingList || []).forEach(function(c){
      if (!c) return;
      var s = String(c.customerNo || c.custNo || c.kdnr || c.nr || c.code || "");
      var m = s.match(/(\d+)/);
      if (m) { var n = parseInt(m[1], 10); if (!isNaN(n) && n > maxN) maxN = n; }
    });
    var next = maxN + 1;
    try { localStorage.setItem(SEQ_KEY, String(next)); } catch (_) {}
    return "KD-" + next;
  }

  function saveSeqAtLeast(num){
    try {
      var raw = localStorage.getItem(SEQ_KEY);
      var cur = raw ? parseInt(String(raw).replace(/\D+/g, ""), 10) : 0;
      if (isNaN(cur) || cur < num) localStorage.setItem(SEQ_KEY, String(num));
    } catch (_) {}
  }

  function makeFullCustomerObj(id, no, name, phone, wa, email, addr, note, isDemo){
    var now = Date.now();
    return {
      id: id,
      customerNo: no,
      custNo: no,
      kdnr: no,
      nr: no,
      code: no,
      name: name,
      customer: name,
      fullName: name,
      phone: phone || "",
      tel: phone || "",
      whatsapp: wa || phone || "",
      wa: wa || phone || "",
      email: email || "",
      address: addr || "",
      addr: addr || "",
      note: note || "",
      notes: note || "",
      status: "active",
      active: true,
      blacklisted: false,
      deleted: false,
      createdAt: now,
      updatedAt: now,
      cgDemo475: !!isDemo,
      cgDemo476: !!isDemo
    };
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
          if (nm && val) {
            obj[nm] = val;
            if (c.id) obj[c.id] = val;
          }
        });
        localStorage.setItem(mKey, JSON.stringify(obj));
      } catch (_) {}
    });
  }

  function getDataStats(){
    var c0 = readEnv(CUST_KEYS[0]).list, c1 = readEnv(CUST_KEYS[1]).list;
    var custs = c0.length >= c1.length ? c0 : c1;
    var a0 = readEnv(APPT_KEYS[0]).list, a1 = readEnv(APPT_KEYS[1]).list;
    var appts = a0.length >= a1.length ? a0 : a1;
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

  /* Alle Personen aus Terminen (inkl. bestehender echter Termine!) mit Kundennummer in Kundenliste uebernehmen */
  function syncApptContactsToCustomers(showToastMsg, reloadAfter){
    var aEnv0 = readEnv(APPT_KEYS[0]), aEnv1 = readEnv(APPT_KEYS[1]);
    var appts = aEnv0.list.length >= aEnv1.list.length ? aEnv0.list : aEnv1.list;
    if (!appts.length) { if (showToastMsg) toast(T().msgSyncedNone); return 0; }

    var addedCount = 0;
    var cEnv0 = readEnv(CUST_KEYS[0]), cEnv1 = readEnv(CUST_KEYS[1]);
    var custs = (cEnv0.list.length >= cEnv1.list.length ? cEnv0.list : cEnv1.list).slice();

    function findCustMatch(ap){
      var an = normName(ap.customer || ap.name);
      var apPh = normDigits(ap.phone || ap.whatsapp);
      var apNo = String(ap.customerNo || ap.custNo || "").trim();
      for (var i = 0; i < custs.length; i++) {
        var c = custs[i];
        if (!c) continue;
        if (apNo && String(c.customerNo || c.custNo || c.kdnr || "").trim() === apNo) return c;
        if (an && normName(c.name || c.customer || c.fullName) === an) return c;
        if (apPh.length >= 6 && (normDigits(c.phone || c.tel) === apPh || normDigits(c.whatsapp || c.wa) === apPh)) return c;
      }
      return null;
    }

    var apptChanged = false;
    appts.forEach(function(ap){
      if (!ap || typeof ap !== "object") return;
      var nm = String(ap.customer || ap.name || "").trim();
      if (!nm || nm === "\u2014") return;
      var hit = findCustMatch(ap);
      if (hit) {
        var hNo = String(hit.customerNo || hit.custNo || hit.kdnr || "").trim();
        if (hNo && !ap.customerNo) { ap.customerNo = hNo; apptChanged = true; }
        return;
      }
      var newNo = String(ap.customerNo || ap.custNo || "").trim() || getNextCustNo(custs);
      var newId = ap.customerId || ("cg_c_" + Date.now() + "_" + addedCount);
      custs.push(makeFullCustomerObj(newId, newNo, nm, ap.phone || "", ap.whatsapp || "", ap.email || "", ap.address || "", ap.note || "", isDemoRec(ap)));
      ap.customerNo = newNo;
      ap.customerId = newId;
      apptChanged = true;
      addedCount++;
    });

    if (addedCount > 0) {
      CUST_KEYS.forEach(function(k){ writeEnv(k, readEnv(k), custs); });
      syncPhoneWaMaps(custs);
    }
    if (apptChanged) {
      APPT_KEYS.forEach(function(k){ writeEnv(k, readEnv(k), appts); });
    }
    if (showToastMsg) {
      toast(addedCount > 0 ? T().msgSyncedCusts.replace("{n}", String(addedCount)) : T().msgSyncedNone);
    }
    if (addedCount > 0) pushAndReload(!!reloadAfter);
    return addedCount;
  }

  /* 14 Test-Kunden (KD-1001..KD-1014) + 14 verknuepfte Termine (Mo 04.01. & Di 05.01.2027) laden */
  function seedFullDemoData(showFeedback, reloadAfter){
    var now = Date.now();

    // 1) Kundenliste befuellen (exakt gleiche Personen mit KD-1001..KD-1014!)
    var cEnvBase = readEnv(CUST_KEYS[0]);
    var cList = (cEnvBase.list.length ? cEnvBase.list : readEnv(CUST_KEYS[1]).list).filter(function(x){ return !isDemoRec(x); });
    var existingNames = {};
    cList.forEach(function(c){ if (c) existingNames[normName(c.name || c.customer)] = true; });
    DEMO_ITEMS.forEach(function(it, idx){
      if (existingNames[normName(it.name)]) return;
      cList.push(makeFullCustomerObj("demo_v475_c_" + (idx + 1), it.no, it.name, it.phone, it.wa, it.email, it.addr, "Testkunde (" + it.no + ")", true));
    });
    CUST_KEYS.forEach(function(k){ writeEnv(k, readEnv(k), cList); });
    syncPhoneWaMaps(cList);

    // 2) Terminliste befuellen (exakt mit derselben Kundennummer & Kunden-ID verknuepft!)
    var aEnvBase = readEnv(APPT_KEYS[0]);
    var aList = (aEnvBase.list.length ? aEnvBase.list : readEnv(APPT_KEYS[1]).list).filter(function(x){ return !isDemoRec(x); });
    DEMO_ITEMS.forEach(function(it, idx){
      aList.push({
        id: "demo_v475_a_" + (idx + 1),
        customerId: "demo_v475_c_" + (idx + 1),
        customerNo: it.no,
        custNo: it.no,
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
        cgDemo475: true,
        cgDemo476: true
      });
    });
    APPT_KEYS.forEach(function(k){ writeEnv(k, readEnv(k), aList); });

    // Auch fehlende echte Termin-Personen (z.B. Sema Yagci / Buegelperle) direkt abgleichen
    syncApptContactsToCustomers(false, false);

    saveSeqAtLeast(1014);
    try { localStorage.setItem(DEMO_STATE_KEY, "seeded"); localStorage.removeItem(CUST_CLEAR_TS_KEY); } catch (_) {}
    if (showFeedback) toast(T().msgSeeded);
    pushAndReload(!!reloadAfter);
  }

  /* GETRENNTES LOESCHEN: Jeder Knopf loescht NUR seinen Bereich! */
  function clearDemoBoth(showFeedback, reloadAfter){
    CUST_KEYS.forEach(function(k){ var e = readEnv(k); writeEnv(k, e, e.list.filter(function(x){ return !isDemoRec(x); })); });
    APPT_KEYS.forEach(function(k){ var e = readEnv(k); writeEnv(k, e, e.list.filter(function(x){ return !isDemoRec(x); })); });
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); localStorage.setItem("cg_v472_demo_seeded_v1", "cleared"); } catch (_) {}
    if (showFeedback) toast(T().msgClearedDemoAll);
    pushAndReload(!!reloadAfter);
  }
  function clearDemoApptsOnly(showFeedback, reloadAfter){
    APPT_KEYS.forEach(function(k){ var e = readEnv(k); writeEnv(k, e, e.list.filter(function(x){ return !isDemoRec(x); })); });
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); } catch (_) {}
    if (showFeedback) toast(T().msgClearedDemoA);
    pushAndReload(!!reloadAfter);
  }
  function clearDemoCustsOnly(showFeedback, reloadAfter){
    CUST_KEYS.forEach(function(k){ var e = readEnv(k); writeEnv(k, e, e.list.filter(function(x){ return !isDemoRec(x); })); });
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); localStorage.setItem(CUST_CLEAR_TS_KEY, String(Date.now())); } catch (_) {}
    if (showFeedback) toast(T().msgClearedDemoC);
    pushAndReload(!!reloadAfter);
  }
  function deleteDoneApptsOnly(){
    APPT_KEYS.forEach(function(k){ var e = readEnv(k); writeEnv(k, e, e.list.filter(function(x){ return x && !x.done; })); });
    toast(T().msgDelDone);
    pushAndReload(true);
  }
  function deleteAllApptsOnly(){
    APPT_KEYS.forEach(function(k){ var e = readEnv(k); writeEnv(k, e, []); });
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); } catch (_) {}
    toast(T().msgDelAppts);
    pushAndReload(true);
  }
  function deleteAllCustsOnly(){
    CUST_KEYS.forEach(function(k){ var e = readEnv(k); writeEnv(k, e, []); });
    try { localStorage.setItem(DEMO_STATE_KEY, "cleared"); localStorage.setItem(CUST_CLEAR_TS_KEY, String(Date.now())); } catch (_) {}
    toast(T().msgDelCusts);
    pushAndReload(true);
  }
  function deleteAllSavedRoutesOnly(){
    try {
      var raw = localStorage.getItem(ROUTE_KEY);
      var obj = raw ? JSON.parse(raw) : {};
      if (obj && typeof obj === "object") { obj.routes = []; localStorage.setItem(ROUTE_KEY, JSON.stringify(obj)); }
    } catch (_) {}
    toast(T().msgDelRoutes);
    pushAndReload(false);
  }

  window.CG_DATA_TOOLS = {
    seedDemo: function(showMsg, reload){ seedFullDemoData(showMsg !== false, !!reload); },
    clearDemo: function(showMsg, reload){ clearDemoBoth(showMsg !== false, !!reload); },
    syncApptCustomers: function(showMsg, reload){ return syncApptContactsToCustomers(showMsg !== false, !!reload); },
    hasDemo: function(){ return getDataStats().hasDemo; },
    getStats: getDataStats,
    openManager: function(){ openUnifiedAdminModal("data", false); }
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

  function isSupervisorActive(){
    try {
      if (localStorage.getItem("cg_v242_sup_tok") || localStorage.getItem("cg_v242_sup_idtok") ||
          sessionStorage.getItem("cg_v242_sup_tok") || sessionStorage.getItem("cg_v242_sup_idtok")) return true;
    } catch (_) {}
    // Zusaetzlich am sichtbaren Admin-Logout-Pill im Header erkennen!
    var hdr = document.getElementById("cgHeader") || document.querySelector("header.site-header");
    if (hdr && /\bAdmin\b[\s\S]{0,20}\bLogout\b/i.test(String(hdr.textContent || ""))) return true;
    return false;
  }

  function isStaffActive(){
    try {
      if (localStorage.getItem("cg_v208_worker_unlocked") === "1" || localStorage.getItem("cg_worker_unlocked") === "1") return true;
    } catch (_) {}
    var hdr = document.getElementById("cgHeader") || document.querySelector("header.site-header");
    if (hdr && /Mitarbeiter[\s\S]{0,20}Logout/i.test(String(hdr.textContent || ""))) return true;
    return false;
  }

  function applyPermsToDom(){
    var p = getPerms();
    var cl = document.documentElement.classList;
    for (var i = 0; i < CATALOG.length; i++) cl.toggle(CATALOG[i].cls, !p[CATALOG[i].id]);
    var supOn = isSupervisorActive();
    var stfOn = isStaffActive();
    cl.toggle("cg-v476-sup-on", supOn);
    cl.toggle("cg-v476-both-on", supOn && stfOn);

    if (!p.routes) { var rm = document.getElementById("cgV471RouteModal"); if (rm) rm.remove(); }
    if (!p.damagePhotos) { var dm = document.getElementById("cgV468DamageModal"); if (dm) dm.remove(); }
    if (!p.orderWorkflow) { var sp = document.getElementById("cgV468StagePop"); if (sp) sp.classList.remove("is-open"); }

    // Alte falsch injizierte Boxen aus v474/v475 sofort spurlos entfernen!
    document.querySelectorAll(".cg-v474-adminbox").forEach(function(n){
      if (!n.closest("#cgV476AdminModal")) n.remove();
    });

    tagStaffActionControls();
    injectSupervisorLaunchButton();
    injectStaffDataButtons();
  }

  function tagStaffActionControls(){
    var roots = document.querySelectorAll("#cgWorkerProModal, #cgWpMultiDock");
    for (var r = 0; r < roots.length; r++) {
      var btns = roots[r].querySelectorAll("button, a");
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (!b || b.id === "cgV473WpRouteBtn" || b.id === "cgV471DockRouteBtn" || b.closest(".cg-v468-obar, .cg-v468-wpstrip")) continue;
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

  /* ================= 3) GENAU 1 SAUBERER SUPERVISOR-BUTTON (0 TOOLBAR-CHAOS!) ================= */
  var isInjecting = false;

  function injectSupervisorLaunchButton(){
    if (isInjecting) return;
    isInjecting = true;
    try {
      var supOn = isSupervisorActive();
      var existing = document.getElementById("cgV476AdminLaunchBtn");
      if (!supOn) {
        if (existing) existing.remove();
        return;
      }
      var tr = T();
      if (!existing) {
        existing = document.createElement("button");
        existing.type = "button";
        existing.id = "cgV476AdminLaunchBtn";
        existing.className = "cg-v476-adminfab";
        existing.addEventListener("click", function(e){
          e.preventDefault(); e.stopPropagation();
          openUnifiedAdminModal("perms", true);
        });
        document.body.appendChild(existing);
      }
      var lbl = (window.innerWidth || 1024) <= 768 ? tr.launchShort : tr.launchBtn;
      if (existing.textContent !== lbl) existing.textContent = lbl;
    } finally {
      isInjecting = false;
    }
  }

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
          b.addEventListener("click", function(e){
            e.preventDefault(); e.stopPropagation();
            openUnifiedAdminModal("data", isSupervisorActive());
          });
          host.appendChild(b);
        }
      } else if (ex.textContent !== tr.dmBtn) {
        ex.textContent = tr.dmBtn;
      }
    });
  }

  /* ================= 4) AUFGERAEUMTES 2-TAB ADMIN- & DATEN-FENSTER (#cgV476AdminModal) ================= */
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

  function openUnifiedAdminModal(startTab, allowPermsTab){
    var canPerms = !!allowPermsTab || isSupervisorActive();
    if (!canPerms && !isEnabled("deleteTools")) {
      toast(T().lockedMsg);
      return;
    }
    var activeTab = (startTab === "perms" && canPerms) ? "perms" : "data";

    var ov = document.getElementById("cgV476AdminModal");
    if (ov) ov.remove();
    ov = document.createElement("div");
    ov.id = "cgV476AdminModal";
    ov.className = "cg-v474-ov";
    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    document.body.appendChild(ov);

    function render(){
      var tr = T(), p = getPerms(), st = getDataStats();

      function renderPermGroup(grpId, title){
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

      var permsBody =
        '<div class="cg-v474-base">' + esc(tr.baseBadge) + '</div>' +
        '<div class="cg-v474-presets">' +
          '<button type="button" class="cg-v474-pbtn" data-perm-preset="min">' + esc(tr.pMin) + '</button>' +
          '<button type="button" class="cg-v474-pbtn" data-perm-preset="std">' + esc(tr.pStd) + '</button>' +
          '<button type="button" class="cg-v474-pbtn is-all" data-perm-preset="all">' + esc(tr.pAll) + '</button>' +
        '</div>' +
        renderPermGroup("pro", tr.grpPro) +
        renderPermGroup("core", tr.grpCore);

      var dataBody =
        '<div class="cg-v475-stats">' +
          '<span>\uD83D\uDC65 ' + st.custCount + ' ' + esc(tr.statCust) + '</span>' +
          '<span>\uD83D\uDCC5 ' + st.apptCount + ' ' + esc(tr.statAppt) + '</span>' +
          '<span class="' + (st.demoCustCount ? 'is-demo' : '') + '">\uD83E\uDDEA ' + st.demoCustCount + ' ' + esc(tr.statDemoC) + '</span>' +
          '<span class="' + (st.demoApptCount ? 'is-demo' : '') + '">\uD83E\uDDEA ' + st.demoApptCount + ' ' + esc(tr.statDemoA) + '</span>' +
        '</div>' +
        '<div class="cg-v476-hint">' + esc(tr.dmHint) + '</div>' +

        '<div class="cg-v474-grp"><div class="cg-v474-glbl">' + esc(tr.grpDemo) + '</div><div class="cg-v475-grid">' +
          '<button type="button" class="cg-v475-btn is-pri" data-dm="seed">' + esc(tr.btnSeedDemo) + '</button>' +
          '<button type="button" class="cg-v475-btn is-sec" data-dm="synccust">' + esc(tr.btnSyncApptCust) + '</button>' +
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
          '<div class="cg-v476-bd">' + (activeTab === "perms" ? permsBody : dataBody) + '</div>' +
        '</div>';

      ov.querySelector(".cg-v476-dlg").addEventListener("click", function(e){ e.stopPropagation(); });
      ov.querySelector(".cg-v476-x").addEventListener("click", function(){ ov.remove(); });
      ov.querySelectorAll("[data-tab]").forEach(function(tb){
        tb.addEventListener("click", function(){ activeTab = tb.getAttribute("data-tab"); render(); });
      });

      ov.querySelectorAll("[data-perm-id]").forEach(function(inp){
        inp.addEventListener("change", function(){
          var np = getPerms();
          np[inp.getAttribute("data-perm-id")] = !!inp.checked;
          savePerms(np, true);
          render();
        });
      });
      ov.querySelectorAll("[data-perm-preset]").forEach(function(btn){
        btn.addEventListener("click", function(){
          var pr = btn.getAttribute("data-perm-preset"), np = defaultPerms();
          if (pr === "min") CATALOG.forEach(function(m){ np[m.id] = false; });
          else if (pr === "all") CATALOG.forEach(function(m){ np[m.id] = true; });
          savePerms(np, true);
          render();
        });
      });

      ov.querySelectorAll("[data-dm]").forEach(function(btn){
        btn.addEventListener("click", function(){
          var act = btn.getAttribute("data-dm");
          if (act === "seed")        { seedFullDemoData(true, true); return; }
          if (act === "synccust")    { syncApptContactsToCustomers(true, true); return; }
          if (act === "cleardemoall"){ askConfirm(tr.cClearDemoAll, function(){ clearDemoBoth(true, true); }); return; }
          if (act === "cleardemoa")  { askConfirm(tr.cClearDemoAppts, function(){ clearDemoApptsOnly(true, true); }); return; }
          if (act === "cleardemoc")  { askConfirm(tr.cClearDemoCusts, function(){ clearDemoCustsOnly(true, true); }); return; }
          if (act === "deldone")     { askConfirm(tr.cDelDone, deleteDoneApptsOnly); return; }
          if (act === "delappts")    { askConfirm(tr.cDelAppts, deleteAllApptsOnly); return; }
          if (act === "delcusts")    { askConfirm(tr.cDelCusts, deleteAllCustsOnly); return; }
          if (act === "delroutes")   { askConfirm(tr.cDelRoutes, deleteAllSavedRoutesOnly); return; }
        });
      });
    }
    render();
  }

  window.CG_STAFF_PERMS = {
    KEY: PERMS_KEY,
    CATALOG: CATALOG,
    get: getPerms,
    set: savePerms,
    isEnabled: isEnabled,
    apply: applyPermsToDom,
    lockedMessage: function(){ return T().lockedMsg; },
    openAdminPanel: function(){ openUnifiedAdminModal("perms", true); }
  };

  /* ================= 5) SYNC-SICHERES AUTO-ABGLEICHEN NACH CLOUD-PULL ================= */
  var autoChecked = false;
  function ensureDemoAndCustomersAfterSync(){
    if (autoChecked) return;
    autoChecked = true;
    try {
      var st = getDataStats();
      var state = localStorage.getItem(DEMO_STATE_KEY);
      var custClearedTs = parseInt(localStorage.getItem(CUST_CLEAR_TS_KEY) || "0", 10) || 0;

      // Fall A: Testdaten noch nie geladen (oder Kunden aus v472/v475 fehlen trotz Test-Terminen!)
      if (state !== "cleared" && (st.demoApptCount === 0 || st.demoCustCount === 0)) {
        var doReload = !sessionStorage.getItem("cg_v476_demo_reloaded");
        if (doReload) sessionStorage.setItem("cg_v476_demo_reloaded", "1");
        seedFullDemoData(false, doReload);
        return;
      }

      // Fall B: Wenn Kunden NICHT manuell geloescht wurden, fehlende Termin-Personen ergaenzen
      if (!custClearedTs && st.apptCount > 0) {
        var added = syncApptContactsToCustomers(false, false);
        if (added > 0 && !sessionStorage.getItem("cg_v476_sync_reloaded")) {
          sessionStorage.setItem("cg_v476_sync_reloaded", "1");
          pushAndReload(true);
        }
      }
    } catch (_) {}
  }

  window.addEventListener("cg-v470-initial-sync-done", ensureDemoAndCustomersAfterSync);
  setTimeout(ensureDemoAndCustomersAfterSync, 2000);

  /* ================= 6) SYNCHRONER OBSERVER (0ms) ================= */
  try {
    new MutationObserver(function(muts){
      if (isInjecting) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (!t || (t.closest && t.closest("#cgV476AdminModal, #cgV476AdminLaunchBtn, .cg-v474-ov"))) continue;
        if (t.id === "cgHeader" || t.id === "cgWorkerProModal" || t.id === "cgWpMultiDock" || t.id === "cgV323ApptModal" || t.id === "cgV327CustModal" ||
            (t.closest && t.closest("#cgHeader, #cgWorkerProModal, #cgWpMultiDock, #cgV323ApptModal, #cgV327CustModal"))) {
          applyPermsToDom();
          break;
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
  } catch (_) {}

  window.addEventListener("storage", function(ev){
    if (ev && ev.key === PERMS_KEY) applyPermsToDom();
  });
  window.addEventListener("resize", function(){ injectSupervisorLaunchButton(); }, { passive: true });

  function boot(){
    applyPermsToDom();
    if (window.__cgV470FirstSyncDone) ensureDemoAndCustomersAfterSync();
    setTimeout(applyPermsToDom, 450);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();