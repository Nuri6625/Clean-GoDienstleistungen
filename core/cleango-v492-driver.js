/* Clean&Go Berlin - v496 Professionelles 6-Fahrer-System + Fahrer-Editor + Live-GPS-Ortung
   - Diskrete Zero-Leak Anmeldung mit "Angemeldet bleiben"-Checkbox
   - Fahrer-Pin unten links, per Maus/Touch frei bewegbar (CG-K01S .. CG-K06S)
   - Fahrer-Bearbeitung: Start/Ziel bearbeiten, Stopp-Adressen aendern, + Stopp, Hoch/Runter, Abhaken mit Uhrzeit
   - Eigene Fahrer-Cloud (/cg_team_sync/driver_live/van_N.json) -> Standard-Route im Buero bleibt 100% unberuehrt!
   - Live-GPS-Ortung mit Zeitstempel (live sichtbar auf Berlin-Karte & im separaten Buero-Ansichtsfenster) */
(function(){
  "use strict";
  if (window.__cgV492DriverInit) return;
  window.__cgV492DriverInit = true;

  var DB_BASE       = "https://cleangoberlin-645e4-default-rtdb.europe-west1.firebasedatabase.app";
  var SYNC_NODE     = "/cg_team_sync/prod_v2.json";
  var ACK_BASE      = "/cg_team_sync/driver_ack";
  var DISPATCH_BASE = "/cg_team_sync/driver_dispatch";
  var LIVE_BASE     = "/cg_team_sync/driver_live";
  var AUTH_URL      = "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=";
  var REFRESH_URL   = "https://securetoken.googleapis.com/v1/token?key=";

  var DRV_TOK_KEY   = "cg_v492_drv_idtok";
  var DRV_REF_KEY   = "cg_v492_drv_reftok";
  var DRV_MAIL_KEY  = "cg_v492_drv_email";
  var DRV_SLOT_KEY  = "cg_v492_drv_slot";
  var DRV_KEEP_KEY  = "cg_v495_drv_keep";
  var DRV_STATE_KEY = "cg_v496_drv_local_v2";
  var DRV_POS_KEY   = "cg_v494_pin_pos_v1";
  var ACK_SEEN_KEY  = "cg_v492_ack_seen_v1";
  var LIVE_SEEN_KEY = "cg_v496_live_seen_v1";
  var ROUTE_STORE   = "cg_v471_routes_v1";

  var DEFAULT_VANS = ["CG-K01S", "CG-K02S", "CG-K03S", "CG-K04S", "CG-K05S", "CG-K06S"];
  var DEFAULT_EMAILS = [
    "cg-driver01@cleanandgo-berlin.de",
    "cg-driver02@cleanandgo-berlin.de",
    "cg-driver03@cleanandgo-berlin.de",
    "cg-driver04@cleanandgo-berlin.de",
    "cg-driver05@cleanandgo-berlin.de",
    "cg-driver06@cleanandgo-berlin.de"
  ];

  var I18N = {
    de: {
      loginTitle: "Clean&Go Portal",
      loginSub: "Gesch\u00FCtzter Fahrer-Zugang",
      emailLbl: "E-Mail-Adresse",
      emailPh: "Zugangs-E-Mail eingeben",
      passLbl: "Passwort",
      passPh: "Passwort eingeben",
      keepLbl: "Auf diesem Ger\u00E4t angemeldet bleiben",
      loginBtn: "Anmelden",
      loginBusy: "Pr\u00FCfe Zugang\u2026",
      loginErr: "Anmeldung fehlgeschlagen. Bitte Zugangsdaten pr\u00FCfen.",
      loginRoleErr: "Dieses Konto ist f\u00FCr diesen Bereich nicht freigegeben.",
      netErr: "Keine Verbindung zum Server. Bitte Internet pr\u00FCfen.",
      acceptBtn: "\u2705 Route \u00FCbernehmen",
      acceptedLbl: "\u2713 \u00DCbernommen",
      mapsRouteBtn: "\uD83D\uDDFA\uFE0F Google Maps (Route)",
      mapShowBtn: "\uD83D\uDDFA\uFE0F Berlin-Karte",
      saveCloudBtn: "\u2601\uFE0F In Fahrer-Cloud speichern",
      saveCloudDirty: "\u2601\uFE0F \u00C4nderungen in Cloud speichern*",
      gpsOffBtn: "\uD83D\uDCE1 Live-Ortung: AUS",
      gpsOnBtn: "\uD83D\uDCE1 Live-Ortung: AN",
      editSeBtn: "\u270F\uFE0F Start / Ziel",
      addStopBtn: "+ Stopp",
      optBtn: "\u26A1 Sortieren",
      refreshBtn: "\uD83D\uDD04 Aktualisieren",
      logoutBtn: "\uD83D\uDEAA Abmelden",
      noRoute: "F\u00FCr deinen Wagen wurde noch keine Tour gesendet. Du kannst bereits per \u201E+ Stopp\u201C eine eigene Tour starten oder auf Aktualisieren tippen.",
      doneLbl: "erledigt",
      omwBtn: "\uD83D\uDCAC Gleich da",
      startLbl: "Startpunkt (leer = 1. Stopp)",
      startPh: "z.B. Kantstra\u00DFe 10, Berlin oder aktueller Standort",
      endLbl: "Endpunkt / Ziel",
      endPh: "z.B. Potsdamer Stra\u00DFe 37, 14943 Luckenwalde",
      useGpsStart: "\uD83D\uDCCD GPS-Standort als Start",
      applySeBtn: "\u2713 \u00DCbernehmen",
      seHint: "\u00C4nderungen beeinflussen nur deine Fahrer-Route (B\u00FCro-Standard bleibt erhalten).",
      stopEditTitle: "\u270F\uFE0F Stopp bearbeiten",
      stopAddTitle: "+ Neuen Stopp hinzuf\u00FCgen",
      custLbl: "Kunde / Bezeichnung",
      custPh: "z.B. Familie M\u00FCller oder Lager-Abholung",
      addrLbl: "Adresse (Stra\u00DFe, Hausnr., PLZ/Ort)",
      addrPh: "z.B. Kurf\u00FCrstendamm 120, 10711 Berlin",
      phoneLbl: "Telefon (optional)",
      slotLbl: "Zeitfenster (optional)",
      scopeLbl: "Hinweis / Umfang (optional)",
      saveBtn: "\uD83D\uDCBE Speichern",
      cancelBtn: "Abbrechen",
      delStopBtn: "\uD83D\uDDD1\uFE0F Entfernen",
      toastAccepted: "\u2705 Route \u00FCbernommen & Zentrale benachrichtigt!",
      toastMapAck: "\uD83D\uDDFA\uFE0F Karte ge\u00F6ffnet \u00B7 Zentrale informiert",
      toastSynced: "\u2705 Aktuelle Route geladen!",
      toastLiveNew: "\uD83C\uDD95 Aktuelle Route vom B\u00FCro aktualisiert!",
      toastCloudOk: "\u2601\uFE0F Fahrer-Route gespeichert \u2013 jetzt f\u00FCr das B\u00FCro sichtbar!",
      toastCloudErr: "\u26A0 Speichern in Fahrer-Cloud fehlgeschlagen. Internet pr\u00FCfen.",
      toastGpsOn: "\uD83D\uDCE1 Live-Ortung aktiviert \u2013 Standort wird mit Zeitstempel \u00FCbertragen.",
      toastGpsOff: "\uD83D\uDCE1 Live-Ortung beendet.",
      toastGpsErr: "\u26A0 Standortfreigabe im Browser nicht erlaubt oder nicht verf\u00FCgbar.",
      toastOptOk: "\u26A1 Stopps optimal sortiert \u2013 jetzt in Fahrer-Cloud speichern!",
      toastSentOne: "\uD83D\uDCE4 Route f\u00FCr {van} live an den Fahrer gesendet!",
      toastSentAll: "\uD83D\uDCE4 Alle {n} aktiven Routen live an die Fahrer gesendet!",
      toastSendErr: "\u26A0 Senden fehlgeschlagen \u2013 bitte pr\u00FCfen, ob Mitarbeiter/Supervisor angemeldet ist.",
      notifyAccepted: "\uD83D\uDE90 {van}{drv} hat seine Route \u00FCbernommen ({time})",
      notifyMap: "\uD83D\uDDFA\uFE0F {van}{drv} hat die Routenkarte ge\u00F6ffnet ({time})",
      notifyProg: "\u2705 {van}{drv}: {done}/{total} Stopps erledigt ({time})",
      notifyLiveRoute: "\uD83D\uDCE1 {van}{drv} hat eine aktualisierte Fahrer-Route gespeichert ({time})",
      viewerTitle: "\uD83D\uDCE1 Aktuelle Fahrer-Route & Live-Ortung",
      viewerSub: "Separate Live-Ansicht vom Fahrer \u2013 deine B\u00FCro-Standardroute bleibt unver\u00E4ndert.",
      viewerNoData: "F\u00FCr dieses Fahrzeug liegt noch keine gespeicherte Fahrer-Route vor.",
      viewerGpsMaps: "\uD83D\uDCCD Live-Standort in Google Maps",
      viewerGpsNone: "Live-Ortung aktuell aus",
      viewerSavedAt: "Stand Fahrer-Cloud",
      viewerTagAdded: "Vom Fahrer erg\u00E4nzt",
      viewerTagEdited: "Bearbeitet",
      supTitle: "\uD83D\uDE90 Fahrer-Zug\u00E4nge & Flotte CG-K01S \u2013 CG-K06S (Nur Supervisor)",
      supHint: "Nur der Supervisor darf Fahrernamen, Fahrzeug-Kennungen & Fahrer-WA \u00E4ndern. Passw\u00F6rter werden direkt in Firebase Authentication verwaltet.",
      supVanPh: "Kennung / Wagenname (z.B. CG-K01S)",
      supDrvPh: "Fahrername (z.B. Murat)",
      supWaPh: "Fahrer-WhatsApp",
      supMailPh: "Firebase Fahrer-E-Mail",
      supSaveBtn: "\uD83D\uDCBE Alle 6 Fahrer speichern & synchronisieren",
      supSavedToast: "\u2705 Fahrer-Einstellungen gespeichert & synchronisiert!",
      supCopyLink: "\uD83D\uDD17 Link",
      supSendWa: "\uD83D\uDCAC Link per WA",
      supCopied: "\uD83D\uDD17 Fahrer-Link kopiert!",
      supWaInvite: "Hallo {drv}, hier ist dein Clean&Go Berlin Fahrer-Zugang f\u00FCr {van}:\n{url}\nAnmelde-E-Mail: {mail}"
    },
    tr: {
      loginTitle: "Clean&Go Portal",
      loginSub: "Korumal\u0131 \u015Eof\u00F6r Eri\u015Fimi",
      emailLbl: "E-Posta Adresi",
      emailPh: "Giri\u015F e-postas\u0131n\u0131 girin",
      passLbl: "\u015Eifre",
      passPh: "\u015Eifrenizi girin",
      keepLbl: "Bu cihazda oturumu a\u00E7\u0131k tut",
      loginBtn: "Giri\u015F Yap",
      loginBusy: "Kontrol ediliyor\u2026",
      loginErr: "Giri\u015F ba\u015Far\u0131s\u0131z. L\u00FCtfen bilgilerinizi kontrol edin.",
      loginRoleErr: "Bu hesap bu alan i\u00E7in yetkilendirilmemi\u015F.",
      netErr: "Sunucu ba\u011Flant\u0131s\u0131 yok. \u0130nterneti kontrol edin.",
      acceptBtn: "\u2705 Rotay\u0131 Teslim Al",
      acceptedLbl: "\u2713 Teslim Al\u0131nd\u0131",
      mapsRouteBtn: "\uD83D\uDDFA\uFE0F Google Maps (Rota)",
      mapShowBtn: "\uD83D\uDDFA\uFE0F Berlin Haritas\u0131",
      saveCloudBtn: "\u2601\uFE0F \u015Eof\u00F6r Buluta Kaydet",
      saveCloudDirty: "\u2601\uFE0F De\u011Fi\u015Fiklikleri Kaydet*",
      gpsOffBtn: "\uD83D\uDCE1 Canl\u0131 Konum: KAPALI",
      gpsOnBtn: "\uD83D\uDCE1 Canl\u0131 Konum: A\u00C7IK",
      editSeBtn: "\u270F\uFE0F Ba\u015Flang\u0131\u00E7 / Biti\u015F",
      addStopBtn: "+ Durak",
      optBtn: "\u26A1 S\u0131rala",
      refreshBtn: "\uD83D\uDD04 Yenile",
      logoutBtn: "\uD83D\uDEAA \u00C7\u0131k\u0131\u015F",
      noRoute: "Arac\u0131n\u0131z i\u00E7in hen\u00FCz rota g\u00F6nderilmedi. '+ Durak' ile kendiniz ekleyebilir veya Yenile'ye basabilirsiniz.",
      doneLbl: "tamam",
      omwBtn: "\uD83D\uDCAC Yolday\u0131z",
      startLbl: "Ba\u015Flang\u0131\u00E7 Noktas\u0131 (bo\u015F = 1. durak)",
      startPh: "\u00F6rn. Kantstr. 10, Berlin",
      endLbl: "Biti\u015F / Hedef Noktas\u0131",
      endPh: "\u00F6rn. Potsdamer Str. 37, 14943 Luckenwalde",
      useGpsStart: "\uD83D\uDCCD GPS Konumunu Ba\u015Flang\u0131\u00E7 Yap",
      applySeBtn: "\u2713 Uygula",
      seHint: "De\u011Fi\u015Fiklikler sadece \u015Fof\u00F6r rotas\u0131n\u0131 g\u00FCnceller (ofis rotas\u0131 korunur).",
      stopEditTitle: "\u270F\uFE0F Dura\u011F\u0131 D\u00FCzenle",
      stopAddTitle: "+ Yeni Durak Ekle",
      custLbl: "M\u00FC\u015Fteri / A\u00E7\u0131klama",
      custPh: "\u00F6rn. M\u00FCller Ailesi",
      addrLbl: "Adres (Sokak, No, PLZ/\u015Eehir)",
      addrPh: "\u00F6rn. Kurf\u00FCrstendamm 120, 10711 Berlin",
      phoneLbl: "Telefon (opsiyonel)",
      slotLbl: "Saat aral\u0131\u011F\u0131 (opsiyonel)",
      scopeLbl: "Not / Kapsam (opsiyonel)",
      saveBtn: "\uD83D\uDCBE Kaydet",
      cancelBtn: "\u0130ptal",
      delStopBtn: "\uD83D\uDDD1\uFE0F Sil",
      toastAccepted: "\u2705 Rota teslim al\u0131nd\u0131 & merkeze bildirildi!",
      toastMapAck: "\uD83D\uDDFA\uFE0F Harita a\u00E7\u0131ld\u0131 \u00B7 Merkez bilgilendirildi",
      toastSynced: "\u2705 G\u00FCncel rota y\u00FCklendi!",
      toastLiveNew: "\uD83C\uDD95 Ofisten yeni/g\u00FCncel rota geldi!",
      toastCloudOk: "\u2601\uFE0F \u015Eof\u00F6r rotas\u0131 buluta kaydedildi \u2013 ofis art\u0131k g\u00F6rebilir!",
      toastCloudErr: "\u26A0 Buluta kay\u0131t ba\u015Far\u0131s\u0131z. \u0130nterneti kontrol edin.",
      toastGpsOn: "\uD83D\uDCE1 Canl\u0131 konum a\u00E7\u0131ld\u0131 \u2013 saat bilgisiyle aktar\u0131l\u0131yor.",
      toastGpsOff: "\uD83D\uDCE1 Canl\u0131 konum kapat\u0131ld\u0131.",
      toastGpsErr: "\u26A0 Taray\u0131c\u0131 konum izni verilmedi veya GPS kullan\u0131lam\u0131yor.",
      toastOptOk: "\u26A1 Duraklar s\u0131raland\u0131 \u2013 \u015Fimdi Buluta Kaydet'e bas\u0131n!",
      toastSentOne: "\uD83D\uDCE4 {van} rotas\u0131 canl\u0131 olarak \u015Fof\u00F6re g\u00F6nderildi!",
      toastSentAll: "\uD83D\uDCE4 {n} aktif rota canl\u0131 olarak \u015Fof\u00F6rlere g\u00F6nderildi!",
      toastSendErr: "\u26A0 G\u00F6nderim ba\u015Far\u0131s\u0131z \u2013 giri\u015F durumunu kontrol edin.",
      notifyAccepted: "\uD83D\uDE90 {van}{drv} rotas\u0131n\u0131 teslim ald\u0131 ({time})",
      notifyMap: "\uD83D\uDDFA\uFE0F {van}{drv} rota haritas\u0131n\u0131 a\u00E7t\u0131 ({time})",
      notifyProg: "\u2705 {van}{drv}: {done}/{total} durak tamam ({time})",
      notifyLiveRoute: "\uD83D\uDCE1 {van}{drv} g\u00FCncellenmi\u015F \u015Fof\u00F6r rotas\u0131n\u0131 kaydetti ({time})",
      viewerTitle: "\uD83D\uDCE1 G\u00FCncel \u015Eof\u00F6r Rotas\u0131 & Canl\u0131 Konum",
      viewerSub: "\u015Eof\u00F6r\u00FCn canl\u0131 g\u00FCncelledi\u011Fi rota \u2013 standart ofis rotas\u0131 de\u011Fi\u015Fmez.",
      viewerNoData: "Bu ara\u00E7 i\u00E7in hen\u00FCz kaydedilmi\u015F bir \u015Fof\u00F6r rotas\u0131 yok.",
      viewerGpsMaps: "\uD83D\uDCCD Canl\u0131 Konumu Google Maps'te A\u00E7",
      viewerGpsNone: "Canl\u0131 konum \u015Fu an kapal\u0131",
      viewerSavedAt: "\u015Eof\u00F6r Bulut Saati",
      viewerTagAdded: "\u015Eof\u00F6r ekledi",
      viewerTagEdited: "D\u00FCzenlendi",
      supTitle: "\uD83D\uDE90 \u015Eof\u00F6r Hesaplar\u0131 & Filo CG-K01S \u2013 CG-K06S (Sadece Supervisor)",
      supHint: "Sadece Supervisor \u015Fof\u00F6r adlar\u0131n\u0131, ara\u00E7 adlar\u0131n\u0131 ve WA numaralar\u0131n\u0131 de\u011Fi\u015Ftirebilir.",
      supVanPh: "Ara\u00E7 kodu (\u00F6rn. CG-K01S)",
      supDrvPh: "\u015Eof\u00F6r ad\u0131",
      supWaPh: "\u015Eof\u00F6r WhatsApp",
      supMailPh: "Firebase \u015Eof\u00F6r E-Posta",
      supSaveBtn: "\uD83D\uDCBE 6 \u015Eof\u00F6r\u00FC Kaydet & Senkronize Et",
      supSavedToast: "\u2705 \u015Eof\u00F6r ayarlar\u0131 kaydedildi & senkronize edildi!",
      supCopyLink: "\uD83D\uDD17 Link",
      supSendWa: "\uD83D\uDCAC WA G\u00F6nder",
      supCopied: "\uD83D\uDD17 \u015Eof\u00F6r linki kopyaland\u0131!",
      supWaInvite: "Merhaba {drv}, {van} i\u00E7in Clean&Go Berlin \u015Fof\u00F6r eri\u015Fimin:\n{url}\nGiri\u015F E-Posta: {mail}"
    },
    en: {
      loginTitle: "Clean&Go Portal",
      loginSub: "Protected Driver Access",
      emailLbl: "Email Address",
      emailPh: "Enter login email",
      passLbl: "Password",
      passPh: "Enter password",
      keepLbl: "Keep me signed in on this device",
      loginBtn: "Sign In",
      loginBusy: "Verifying\u2026",
      loginErr: "Sign-in failed. Please check your credentials.",
      loginRoleErr: "This account is not authorized for this portal.",
      netErr: "No connection to server. Check internet.",
      acceptBtn: "\u2705 Accept Route",
      acceptedLbl: "\u2713 Accepted",
      mapsRouteBtn: "\uD83D\uDDFA\uFE0F Google Maps (Route)",
      mapShowBtn: "\uD83D\uDDFA\uFE0F Berlin Map",
      saveCloudBtn: "\u2601\uFE0F Save to Driver Cloud",
      saveCloudDirty: "\u2601\uFE0F Save Changes to Cloud*",
      gpsOffBtn: "\uD83D\uDCE1 Live GPS: OFF",
      gpsOnBtn: "\uD83D\uDCE1 Live GPS: ON",
      editSeBtn: "\u270F\uFE0F Start / End",
      addStopBtn: "+ Stop",
      optBtn: "\u26A1 Optimize",
      refreshBtn: "\uD83D\uDD04 Refresh",
      logoutBtn: "\uD83D\uDEAA Sign Out",
      noRoute: "No route dispatched yet. Tap '+ Stop' to build your own route or tap Refresh.",
      doneLbl: "done",
      omwBtn: "\uD83D\uDCAC On the way",
      startLbl: "Start Point (empty = 1st stop)",
      startPh: "e.g. Kantstr. 10, Berlin",
      endLbl: "End Point / Destination",
      endPh: "e.g. Potsdamer Str. 37, 14943 Luckenwalde",
      useGpsStart: "\uD83D\uDCCD Use GPS Location as Start",
      applySeBtn: "\u2713 Apply",
      seHint: "Changes only update your live driver route (office standard route stays untouched).",
      stopEditTitle: "\u270F\uFE0F Edit Stop",
      stopAddTitle: "+ Add New Stop",
      custLbl: "Customer / Label",
      custPh: "e.g. Mueller Family",
      addrLbl: "Address (Street, ZIP/City)",
      addrPh: "e.g. Kurf\u00FCrstendamm 120, 10711 Berlin",
      phoneLbl: "Phone (optional)",
      slotLbl: "Time window (optional)",
      scopeLbl: "Note / Scope (optional)",
      saveBtn: "\uD83D\uDCBE Save",
      cancelBtn: "Cancel",
      delStopBtn: "\uD83D\uDDD1\uFE0F Remove",
      toastAccepted: "\u2705 Route accepted & dispatch notified!",
      toastMapAck: "\uD83D\uDDFA\uFE0F Map opened \u00B7 Dispatch notified",
      toastSynced: "\u2705 Latest route loaded!",
      toastLiveNew: "\uD83C\uDD95 Live route update received from dispatch!",
      toastCloudOk: "\u2601\uFE0F Driver route saved \u2013 now visible to dispatch!",
      toastCloudErr: "\u26A0 Cloud save failed. Check internet.",
      toastGpsOn: "\uD83D\uDCE1 Live GPS enabled \u2013 location is shared with timestamp.",
      toastGpsOff: "\uD83D\uDCE1 Live GPS turned off.",
      toastGpsErr: "\u26A0 Location permission denied or GPS unavailable.",
      toastOptOk: "\u26A1 Stops optimized \u2013 tap Save to Driver Cloud!",
      toastSentOne: "\uD83D\uDCE4 Route for {van} sent live to driver!",
      toastSentAll: "\uD83D\uDCE4 All {n} active routes sent live to drivers!",
      toastSendErr: "\u26A0 Dispatch failed \u2013 check staff/supervisor login.",
      notifyAccepted: "\uD83D\uDE90 {van}{drv} accepted the route ({time})",
      notifyMap: "\uD83D\uDDFA\uFE0F {van}{drv} opened the route map ({time})",
      notifyProg: "\u2705 {van}{drv}: {done}/{total} stops done ({time})",
      notifyLiveRoute: "\uD83D\uDCE1 {van}{drv} saved an updated driver route ({time})",
      viewerTitle: "\uD83D\uDCE1 Live Driver Route & GPS",
      viewerSub: "Separate live view from driver \u2013 your standard office route stays unchanged.",
      viewerNoData: "No saved driver route available for this vehicle yet.",
      viewerGpsMaps: "\uD83D\uDCCD Open Live Location in Google Maps",
      viewerGpsNone: "Live GPS currently off",
      viewerSavedAt: "Driver Cloud Sync",
      viewerTagAdded: "Added by driver",
      viewerTagEdited: "Edited",
      supTitle: "\uD83D\uDE90 Driver Accounts & Fleet CG-K01S \u2013 CG-K06S (Supervisor Only)",
      supHint: "Only the Supervisor may change driver names, vehicle codes & driver WhatsApp.",
      supVanPh: "Vehicle code (e.g. CG-K01S)",
      supDrvPh: "Driver name",
      supWaPh: "Driver WhatsApp",
      supMailPh: "Firebase Driver Email",
      supSaveBtn: "\uD83D\uDCBE Save & Sync All 6 Drivers",
      supSavedToast: "\u2705 Driver settings saved & synced!",
      supCopyLink: "\uD83D\uDD17 Link",
      supSendWa: "\uD83D\uDCAC Send WA",
      supCopied: "\uD83D\uDD17 Driver link copied!",
      supWaInvite: "Hi {drv}, here is your Clean&Go Berlin driver portal for {van}:\n{url}\nLogin Email: {mail}"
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
  function fmtHm(ts){
    var d = new Date(ts || Date.now());
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  function fmtHms(ts){
    var d = new Date(ts || Date.now());
    return fmtHm(ts) + ":" + String(d.getSeconds()).padStart(2, "0");
  }
  function todayIsoLocal(){
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function normalizeVanCode(raw, idx){
    var s = String(raw || "").trim();
    if (!s || /^Wagen\s*[1-6]$/i.test(s)) return DEFAULT_VANS[idx] || ("CG-K0" + (idx + 1) + "S");
    return s;
  }
  function sanitizeWa(raw){
    var d = String(raw || "").replace(/[^\d+]/g, "");
    if (!d) return "";
    if (d.indexOf("+") === 0) return d.slice(1);
    if (d.indexOf("00") === 0) return d.slice(2);
    if (d.indexOf("0") === 0) return "49" + d.slice(1);
    return d;
  }
  function distMeters(lat1, lon1, lat2, lon2){
    var dx = (lon2 - lon1) * 67600, dy = (lat2 - lat1) * 111000;
    return Math.hypot(dx, dy);
  }

  function toast(msg){
    var box = document.getElementById("cgV492Toast");
    if (!box) {
      box = document.createElement("div");
      box.id = "cgV492Toast";
      box.className = "cg-v492-toast";
      document.body.appendChild(box);
    }
    box.textContent = msg;
    box.classList.add("is-on");
    clearTimeout(box.__tmr);
    box.__tmr = setTimeout(function(){ box.classList.remove("is-on"); }, 4800);
  }

  function injectDriverCssOnce(){
    if (document.getElementById("cgV492DriverCss")) return;
    var st = document.createElement("style");
    st.id = "cgV492DriverCss";
    st.textContent =
      "html.cg-v492-driver-only #cgWpMultiDock,html.cg-v492-driver-only #cgV250MiniPinOrb,html.cg-v492-driver-only #cgWorkerProModal,html.cg-v492-driver-only #cgV323ApptModal,html.cg-v492-driver-only #cgSupervisorModal,html.cg-v492-driver-only #cgV476AdminLaunchBtn,html.cg-v492-driver-only #cgLiveBar{display:none!important;}" +
      ".cg-v492-toast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%) translateY(18px);z-index:2147483647;padding:10px 16px;border-radius:999px;background:#0f172a;color:#fff;border:1.5px solid #2CA4BE;font-size:12.4px;font-weight:800;box-shadow:0 12px 32px rgba(0,0,0,.38);opacity:0;pointer-events:none;transition:all .22s ease;max-width:92vw;text-align:center;}" +
      ".cg-v492-toast.is-on{opacity:1;transform:translateX(-50%) translateY(0);}" +
      "#cgV492DriverPin{position:fixed;left:16px;bottom:18px;z-index:2147483644;display:inline-flex;align-items:center;gap:7px;height:44px;padding:0 14px 0 11px;border-radius:999px;border:2px solid #2CA4BE;background:linear-gradient(135deg,#0f172a,#0e7490);color:#fff;font-family:inherit;font-size:12.5px;font-weight:900;cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none;box-shadow:0 10px 28px rgba(15,23,42,.42);transition:box-shadow .18s ease,transform .12s ease;}" +
      "#cgV492DriverPin.is-dragging{cursor:grabbing;transform:scale(1.04);box-shadow:0 16px 38px rgba(0,0,0,.55);}" +
      "#cgV492DriverPin.is-fresh{animation:cgV494Pulse 1.1s ease 2;}" +
      "@keyframes cgV494Pulse{0%,100%{box-shadow:0 0 0 0 rgba(34,197,94,.75)}50%{box-shadow:0 0 0 12px rgba(34,197,94,0)}}" +
      "#cgV492DriverPin .cg-pin-grip{opacity:.58;font-size:11px;letter-spacing:-1px;line-height:1;}" +
      "#cgV492DriverPin .cg-pin-gps{width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 0 3px rgba(16,185,129,.35);flex:0 0 8px;}" +
      "#cgV492DriverPin i{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#22c55e;color:#052e16;font-style:normal;font-size:10.5px;font-weight:900;}" +
      ".cg-v492-ov{position:fixed;inset:0;z-index:2147483645;display:flex;align-items:center;justify-content:center;padding:10px;background:rgba(9,15,28,.78);backdrop-filter:blur(10px);box-sizing:border-box;}" +
      ".cg-v492-ov.is-sub{z-index:2147483646;background:rgba(9,15,28,.62);}" +
      ".cg-v492-card{width:100%;max-width:880px;max-height:min(94dvh,900px);display:flex;flex-direction:column;overflow:hidden;border-radius:20px;background:#fff;color:#0f172a;border:1px solid rgba(14,116,144,.32);box-shadow:0 28px 72px rgba(0,0,0,.48);}" +
      ".cg-v492-card.is-login{max-width:392px;border-top:3.5px solid #0e7490;}" +
      ".cg-v492-card.is-sub{max-width:460px;}" +
      "html[data-theme='dark'] .cg-v492-card{background:#0f172a;color:#f1f5f9;border-color:rgba(92,200,223,.34);}" +
      "html[data-theme='dark'] .cg-v492-card.is-login{border-top-color:#2CA4BE;}" +
      ".cg-v492-hd{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 16px;border-bottom:1px solid rgba(148,163,184,.22);background:linear-gradient(135deg,rgba(14,116,144,.08),rgba(44,164,190,.02));}" +
      ".cg-v492-hd-l{display:flex;align-items:center;gap:11px;min-width:0;}" +
      ".cg-v492-shield{width:36px;height:36px;border-radius:11px;display:inline-flex;align-items:center;justify-content:center;flex:0 0 36px;background:linear-gradient(135deg,#0f172a,#0e7490);color:#fff;font-size:16px;box-shadow:0 6px 16px rgba(14,116,144,.28);}" +
      ".cg-v492-shield.is-live{background:linear-gradient(135deg,#047857,#0d9488);}" +
      ".cg-v492-hd h3{margin:0;font-size:15px;font-weight:900;line-height:1.2;}" +
      ".cg-v492-hd p{margin:2px 0 0;font-size:11px;color:#64748b;font-weight:600;}" +
      "html[data-theme='dark'] .cg-v492-hd p{color:#94a3b8;}" +
      ".cg-v492-bd{padding:13px 16px 18px;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:10px;}" +
      ".cg-v492-fld{display:flex;flex-direction:column;gap:4px;font-size:11px;font-weight:800;color:#334155;}" +
      "html[data-theme='dark'] .cg-v492-fld{color:#cbd5e1;}" +
      ".cg-v492-inpw{position:relative;display:flex;align-items:center;}" +
      ".cg-v492-fld input{width:100%;height:39px;padding:0 12px;border-radius:10px;border:1.5px solid rgba(148,163,184,.38);background:#f8fafc;color:#0f172a;font-family:inherit;font-size:12.8px;font-weight:600;box-sizing:border-box;}" +
      ".cg-v492-fld input.has-eye{padding-right:42px;}" +
      ".cg-v492-fld input:focus{outline:none;border-color:#0e7490;background:#fff;box-shadow:0 0 0 3px rgba(14,116,144,.15);}" +
      "html[data-theme='dark'] .cg-v492-fld input{background:#1e293b;color:#f8fafc;border-color:rgba(148,163,184,.30);}" +
      ".cg-v492-eye{position:absolute;right:6px;width:30px;height:30px;border:none;border-radius:8px;background:transparent;color:#64748b;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;font-size:14px;}" +
      ".cg-v492-keep{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:10px;background:rgba(14,116,144,.06);border:1px solid rgba(14,116,144,.16);cursor:pointer;user-select:none;font-size:12px;font-weight:700;color:#1e293b;}" +
      "html[data-theme='dark'] .cg-v492-keep{background:rgba(44,164,190,.10);border-color:rgba(44,164,190,.24);color:#e2e8f0;}" +
      ".cg-v492-keep input{width:17px;height:17px;margin:0;accent-color:#0e7490;cursor:pointer;flex:0 0 17px;}" +
      ".cg-v492-submit{height:43px;border:none;border-radius:11px;background:linear-gradient(135deg,#0f172a,#0e7490);color:#fff;font-family:inherit;font-size:13.4px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(14,116,144,.28);}" +
      ".cg-v492-err{padding:9px 11px;border-radius:10px;background:rgba(239,68,68,.11);border:1px solid rgba(239,68,68,.36);color:#b91c1c;font-size:11.6px;font-weight:800;}" +
      "html[data-theme='dark'] .cg-v492-err{color:#fecaca;}" +
      ".cg-v492-acts{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}" +
      ".cg-v492-acts .cg-v471-btn{flex:1 1 auto;min-height:35px;}" +
      ".cg-v471-btn.is-cloud{background:linear-gradient(135deg,#2563eb,#0e7490);border-color:#1d4ed8;color:#fff;font-weight:900;}" +
      ".cg-v471-btn.is-cloud.is-dirty{background:linear-gradient(135deg,#d97706,#ea580c);border-color:#c2410c;box-shadow:0 0 0 2px rgba(234,88,12,.35);}" +
      ".cg-v471-btn.is-gps{background:rgba(16,185,129,.12);border-color:rgba(16,185,129,.42);color:#047857;font-weight:900;}" +
      ".cg-v471-btn.is-gps.is-on{background:linear-gradient(135deg,#059669,#10b981);border-color:#047857;color:#fff;box-shadow:0 0 0 2px rgba(16,185,129,.35);}" +
      "html[data-theme='dark'] .cg-v471-btn.is-gps{background:rgba(16,185,129,.20);color:#6ee7b7;}" +
      "html[data-theme='dark'] .cg-v471-btn.is-gps.is-on{background:#10b981;color:#022c22;}" +
      ".cg-v492-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}" +
      ".cg-v492-meta span,.cg-v492-meta a{padding:3.5px 9px;border-radius:999px;font-size:11px;font-weight:800;background:rgba(14,116,144,.12);color:#0e7490;text-decoration:none;}" +
      ".cg-v492-meta span.is-ok,.cg-v492-meta a.is-gpslink{background:rgba(16,185,129,.16);color:#065f46;border:1px solid rgba(16,185,129,.35);}" +
      "html[data-theme='dark'] .cg-v492-meta span{background:rgba(44,164,190,.22);color:#7dd3fc;}" +
      "html[data-theme='dark'] .cg-v492-meta span.is-ok,html[data-theme='dark'] .cg-v492-meta a.is-gpslink{background:rgba(16,185,129,.25);color:#a7f3d0;}" +
      /* Start/Ziel Editor Box im Fahrer-Cockpit */
      ".cg-v496-sebox{padding:10px 11px;border-radius:12px;background:#f8fafc;border:1.5px solid rgba(14,116,144,.32);display:flex;flex-direction:column;gap:8px;}" +
      "html[data-theme='dark'] .cg-v496-sebox{background:rgba(30,41,59,.82);border-color:rgba(92,200,223,.34);}" +
      ".cg-v496-serow{display:grid;grid-template-columns:1fr 1fr;gap:8px;}" +
      ".cg-v496-sefoot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:10.4px;color:#64748b;}" +
      ".cg-v496-tag{display:inline-flex;align-items:center;padding:1.5px 6px;border-radius:6px;font-size:9.3px;font-weight:900;background:rgba(37,99,235,.13);color:#1d4ed8;}" +
      ".cg-v496-tag.is-add{background:rgba(16,185,129,.15);color:#047857;}" +
      ".cg-v496-tag.is-dn{background:rgba(22,163,74,.14);color:#166534;}" +
      "html[data-theme='dark'] .cg-v496-tag{background:rgba(59,130,246,.24);color:#bfdbfe;}" +
      "html[data-theme='dark'] .cg-v496-tag.is-add{background:rgba(16,185,129,.24);color:#a7f3d0;}" +
      ".cg-v471-ep.is-clickable{cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;}" +
      ".cg-v471-ep.is-clickable:hover{border-color:#0e7490;}" +
      /* Supervisor Fahrer-Verwaltung */
      ".cg-v492-supgrid{display:flex;flex-direction:column;gap:8px;}" +
      ".cg-v492-suprow{padding:9px 10px;border-radius:12px;border:1px solid rgba(148,163,184,.34);background:#f8fafc;display:flex;flex-direction:column;gap:6px;}" +
      "html[data-theme='dark'] .cg-v492-suprow{background:rgba(30,41,59,.72);border-color:rgba(148,163,184,.28);}" +
      ".cg-v492-suprow-hd{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:11.6px;font-weight:900;}" +
      ".cg-v492-suprow-hd .is-ack{padding:2px 7px;border-radius:999px;background:rgba(22,163,74,.14);color:#166534;font-size:10px;font-weight:800;}" +
      "html[data-theme='dark'] .cg-v492-suprow-hd .is-ack{background:rgba(34,197,94,.22);color:#bbf7d0;}" +
      ".cg-v492-supinps{display:grid;grid-template-columns:1fr 1fr;gap:6px;}" +
      ".cg-v492-supinps input{height:31px;padding:0 8px;border-radius:8px;border:1px solid rgba(148,163,184,.36);background:#fff;color:#0f172a;font-family:inherit;font-size:11.2px;font-weight:700;width:100%;box-sizing:border-box;}" +
      "html[data-theme='dark'] .cg-v492-supinps input{background:#0f172a;color:#f1f5f9;border-color:rgba(148,163,184,.32);}" +
      ".cg-v492-supacts{display:flex;gap:5px;flex-wrap:wrap;}" +
      "@media(max-width:768px){.cg-v492-ov{padding:6px;}.cg-v492-card{max-height:94dvh;border-radius:16px;}.cg-v492-supinps,.cg-v496-serow{grid-template-columns:1fr;}#cgV492DriverPin{bottom:calc(16px + env(safe-area-inset-bottom,0px));left:10px;height:40px;padding:0 12px 0 9px;font-size:11.6px;}}";
    (document.head || document.documentElement).appendChild(st);
  }

  /* ================= 1) KONFIG & SLOT-ERKENNUNG ================= */
  function readRouteStoreSafe(){
    if (window.CG_ROUTES_API && typeof window.CG_ROUTES_API.readStore === "function") return window.CG_ROUTES_API.readStore();
    try {
      var raw = localStorage.getItem(ROUTE_STORE);
      return raw ? JSON.parse(raw) : { vanNames: [], drivers: [], driverPhones: [], driverEmails: [], routes: [] };
    } catch (_) { return { vanNames: [], drivers: [], driverPhones: [], driverEmails: [], routes: [] }; }
  }
  function writeRouteStoreSafe(st){
    try { localStorage.setItem(ROUTE_STORE, JSON.stringify(st)); } catch (_) {}
  }

  function getDriverRoster(){
    var st = readRouteStoreSafe();
    var emails = Array.isArray(st.driverEmails) ? st.driverEmails : [];
    var names  = Array.isArray(st.drivers) ? st.drivers : [];
    var vans   = Array.isArray(st.vanNames) ? st.vanNames : [];
    var phones = Array.isArray(st.driverPhones) ? st.driverPhones : [];
    var out = [];
    for (var i = 0; i < 6; i++) {
      out.push({
        slot: i + 1,
        vanName: normalizeVanCode(vans[i], i),
        driverName: names[i] || "",
        phone: phones[i] || "",
        email: (emails[i] && emails[i].trim()) ? emails[i].trim().toLowerCase() : DEFAULT_EMAILS[i]
      });
    }
    return out;
  }

  function buildDriverUrl(){
    var base = (location.origin && location.origin !== "null") ? (location.origin + location.pathname) : "https://www.cleanandgo-berlin.de/";
    return base + "?driver";
  }

  function detectSlotFromEmail(email, extraEmails){
    var em = String(email || "").trim().toLowerCase();
    if (!em) return 0;
    if (Array.isArray(extraEmails)) {
      for (var k = 0; k < extraEmails.length; k++) {
        if (extraEmails[k] && String(extraEmails[k]).trim().toLowerCase() === em) return k + 1;
      }
    }
    var roster = getDriverRoster();
    for (var i = 0; i < roster.length; i++) if (roster[i].email === em) return i + 1;
    var m = em.match(/driver0?([1-6])\b/);
    return m ? parseInt(m[1], 10) : 0;
  }

  function resolveSlotWithCloud(email, idToken){
    var localSlot = detectSlotFromEmail(email);
    if (localSlot >= 1 && localSlot <= 6) return Promise.resolve(localSlot);
    if (!idToken) return Promise.resolve(0);
    return fetch(DB_BASE + SYNC_NODE + "?auth=" + encodeURIComponent(idToken), { cache: "no-store" })
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(remote){
        if (!remote || !remote.data || !remote.data[ROUTE_STORE]) return 0;
        var rs = JSON.parse(remote.data[ROUTE_STORE]);
        return detectSlotFromEmail(email, rs && rs.driverEmails);
      }).catch(function(){ return 0; });
  }

  function getUrlDriverParam(){
    try {
      var qs = new URLSearchParams(location.search || "");
      if (!qs.has("driver")) return null;
      var v = parseInt(qs.get("driver"), 10);
      return (v >= 1 && v <= 6) ? v : 0;
    } catch (_) { return null; }
  }

  function clearDriverSessionStorage(){
    try {
      sessionStorage.removeItem(DRV_TOK_KEY);
      sessionStorage.removeItem(DRV_MAIL_KEY);
      sessionStorage.removeItem(DRV_SLOT_KEY);
      localStorage.removeItem(DRV_TOK_KEY);
      localStorage.removeItem(DRV_REF_KEY);
      localStorage.removeItem(DRV_MAIL_KEY);
      localStorage.removeItem(DRV_SLOT_KEY);
      localStorage.removeItem(DRV_KEEP_KEY);
    } catch (_) {}
  }

  /* ================= 2) FIREBASE TOKEN HELPER ================= */
  function decodeExpMs(tok){
    try {
      var p = String(tok || "").split(".");
      if (p.length !== 3) return 0;
      var j = JSON.parse(atob(p[1].replace(/-/g, "+").replace(/_/g, "/")));
      return (j && j.exp) ? Number(j.exp) * 1000 : 0;
    } catch (_) { return 0; }
  }

  function refreshTokenGeneric(refTok, onSave){
    var apiKey = (window.CG_FIREBASE_CONFIG && window.CG_FIREBASE_CONFIG.apiKey) || "";
    if (!apiKey || !refTok) return Promise.resolve("");
    return fetch(REFRESH_URL + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(refTok)
    }).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
      if (!d || !d.id_token) return "";
      if (onSave) onSave(d.id_token, d.refresh_token || refTok);
      return String(d.id_token);
    }).catch(function(){ return ""; });
  }

  function getDriverAuthToken(forceRefresh){
    if (!forceRefresh) {
      var cached = "";
      try { cached = sessionStorage.getItem(DRV_TOK_KEY) || localStorage.getItem(DRV_TOK_KEY) || ""; } catch (_) {}
      if (cached && cached.split(".").length === 3) {
        var exp = decodeExpMs(cached);
        if (!exp || exp > Date.now() + 60000) return Promise.resolve(cached);
      }
    }
    var rt = "";
    try { rt = localStorage.getItem(DRV_REF_KEY) || ""; } catch (_) {}
    return refreshTokenGeneric(rt, function(idT, refT){
      try {
        sessionStorage.setItem(DRV_TOK_KEY, idT);
        if (localStorage.getItem(DRV_KEEP_KEY) === "1") {
          localStorage.setItem(DRV_TOK_KEY, idT);
          localStorage.setItem(DRV_REF_KEY, refT);
        }
      } catch (_) {}
    });
  }

  function getStaffOrSupToken(){
    var cands = [];
    try { cands.push(sessionStorage.getItem("cg_v242_sup_idtok"), sessionStorage.getItem("cg_v242_wrk_idtok")); } catch (_) {}
    try { cands.push(localStorage.getItem("cg_v242_sup_idtok"), localStorage.getItem("cg_v242_wrk_idtok")); } catch (_) {}
    for (var i = 0; i < cands.length; i++) {
      var t = String(cands[i] || "").trim();
      if (t && t.split(".").length === 3) {
        var exp = decodeExpMs(t);
        if (!exp || exp > Date.now() + 60000) return Promise.resolve(t);
      }
    }
    var rtSup = "", rtWrk = "";
    try { rtSup = localStorage.getItem("cg_v246_reftok_supervisor") || ""; rtWrk = localStorage.getItem("cg_v246_reftok_worker") || ""; } catch (_) {}
    if (rtSup) return refreshTokenGeneric(rtSup, function(idT, rT){ try { sessionStorage.setItem("cg_v242_sup_idtok", idT); localStorage.setItem("cg_v246_reftok_supervisor", rT); } catch (_) {} });
    if (rtWrk) return refreshTokenGeneric(rtWrk, function(idT, rT){ try { sessionStorage.setItem("cg_v242_wrk_idtok", idT); localStorage.setItem("cg_v246_reftok_worker", rT); } catch (_) {} });
    return Promise.resolve("");
  }

  function driverSignIn(email, password){
    var apiKey = (window.CG_FIREBASE_CONFIG && window.CG_FIREBASE_CONFIG.apiKey) || "";
    if (!apiKey) return Promise.reject(new Error("NO_KEY"));
    return fetch(AUTH_URL + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password, returnSecureToken: true })
    }).then(function(r){ return r.json().then(function(d){ return { ok: r.ok, d: d }; }); }).then(function(res){
      if (!res.ok || !res.d || !res.d.idToken) throw new Error((res.d && res.d.error && res.d.error.message) || "AUTH_ERR");
      return res.d;
    });
  }

  /* ================= 3) 1-KLICK LIVE-VERSAND VOM MITARBEITER AN FAHRER ================= */
  window.CG_DRIVER_SENT = {};
  window.CG_DRIVER_LIVE = {};
  window.CG_DRIVER_ACKS = {};

  function buildDispatchPayload(van, vanIdx, routeState){
    var slot = vanIdx + 1;
    var vTitle = normalizeVanCode(van && van.title, vanIdx);
    var vCopy = {
      title: vTitle,
      driver: (van && van.driver) || "",
      driverPhone: (van && van.driverPhone) || "",
      startAddr: (van && van.startAddr) || "",
      endAddr: (van && van.endAddr) || "",
      timeStart: (van && van.timeStart) || "",
      timeEnd: (van && van.timeEnd) || "",
      stops: JSON.parse(JSON.stringify((van && van.stops) || []))
    };
    return {
      slot: slot,
      vanIdx: vanIdx,
      sentAt: Date.now(),
      routeMeta: {
        id: (routeState.dateIso || "") + "_" + (routeState.mode || "pickup"),
        dateIso: routeState.dateIso || "",
        mode: routeState.mode || "pickup",
        routeName: routeState.routeName || "",
        startAddr: routeState.startAddr || "",
        endAddr: routeState.endAddr || (window.CG_ROUTES_API ? window.CG_ROUTES_API.DEFAULT_END : "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde"),
        timeStart: routeState.timeStart || "08:30",
        timeEnd: routeState.timeEnd || "17:00",
        stopMin: routeState.stopMin || 8
      },
      van: vCopy
    };
  }

  function updateSentBadgeInDom(vanIdx, hmStr){
    window.CG_DRIVER_SENT[vanIdx] = hmStr;
    var rm = document.getElementById("cgV471RouteModal");
    if (!rm) return;
    var el = rm.querySelector('[data-vsent="' + vanIdx + '"]');
    if (el) { el.textContent = "\uD83D\uDCE4 " + hmStr; el.style.display = ""; }
  }

  function pushVanToDriver(van, vanIdx, routeState){
    var tr = T();
    if (!van || !van.stops || !van.stops.length) return Promise.resolve(false);
    var payload = buildDispatchPayload(van, vanIdx, routeState);
    return getStaffOrSupToken().then(function(tok){
      if (!tok) { toast(tr.toastSendErr); return false; }
      var url = DB_BASE + DISPATCH_BASE + "/van_" + payload.slot + ".json?auth=" + encodeURIComponent(tok);
      return fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function(r){
        if (!r.ok) { toast(tr.toastSendErr); return false; }
        updateSentBadgeInDom(vanIdx, fmtHm(payload.sentAt));
        toast(tr.toastSentOne.replace("{van}", payload.van.title));
        return true;
      });
    }).catch(function(){ toast(tr.toastSendErr); return false; });
  }

  function pushAllVansToDrivers(routeState){
    var tr = T();
    if (!routeState || !Array.isArray(routeState.vans)) return Promise.resolve(false);
    var jobs = [];
    for (var i = 0; i < routeState.vans.length; i++) {
      if (routeState.vans[i] && routeState.vans[i].stops && routeState.vans[i].stops.length) {
        jobs.push({ van: routeState.vans[i], idx: i });
      }
    }
    if (!jobs.length) return Promise.resolve(false);
    return getStaffOrSupToken().then(function(tok){
      if (!tok) { toast(tr.toastSendErr); return false; }
      return Promise.all(jobs.map(function(j){
        var payload = buildDispatchPayload(j.van, j.idx, routeState);
        var url = DB_BASE + DISPATCH_BASE + "/van_" + payload.slot + ".json?auth=" + encodeURIComponent(tok);
        return fetch(url, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }).then(function(r){
          if (r.ok) updateSentBadgeInDom(j.idx, fmtHm(payload.sentAt));
          return r.ok;
        }).catch(function(){ return false; });
      })).then(function(res){
        var okCnt = res.filter(Boolean).length;
        if (okCnt) toast(tr.toastSentAll.replace("{n}", String(okCnt)));
        else toast(tr.toastSendErr);
        return okCnt > 0;
      });
    });
  }

  /* ================= 4) FAHRER-PIN DRAG & DROP ================= */
  var pinSuppressClickUntil = 0;

  function clampPinPos(pin, left, top){
    var w = pin.offsetWidth || 140, h = pin.offsetHeight || 44;
    var maxL = Math.max(8, (window.innerWidth || 1024) - w - 8);
    var maxT = Math.max(8, (window.innerHeight || 768) - h - 8);
    return { left: Math.round(Math.max(8, Math.min(maxL, left))), top: Math.round(Math.max(8, Math.min(maxT, top))) };
  }

  function applySavedPinPos(pin){
    if (!pin) return;
    try {
      var raw = localStorage.getItem(DRV_POS_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (typeof p.left === "number" && typeof p.top === "number") {
        var c = clampPinPos(pin, p.left, p.top);
        pin.style.left = c.left + "px"; pin.style.top = c.top + "px";
        pin.style.right = "auto"; pin.style.bottom = "auto";
      }
    } catch (_) {}
  }

  function makePinDraggable(pin){
    if (!pin || pin.dataset.v494Drag === "1") return;
    pin.dataset.v494Drag = "1";
    var dragging = false, moved = false, startX = 0, startY = 0, origL = 0, origT = 0;
    pin.addEventListener("pointerdown", function(e){
      if (e.button && e.button !== 0) return;
      dragging = true; moved = false;
      startX = e.clientX; startY = e.clientY;
      var r = pin.getBoundingClientRect(); origL = r.left; origT = r.top;
      try { pin.setPointerCapture(e.pointerId); } catch (_) {}
    });
    pin.addEventListener("pointermove", function(e){
      if (!dragging) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 6) { moved = true; pin.classList.add("is-dragging"); }
      if (!moved) return;
      var c = clampPinPos(pin, origL + dx, origT + dy);
      pin.style.left = c.left + "px"; pin.style.top = c.top + "px";
      pin.style.right = "auto"; pin.style.bottom = "auto";
    });
    function finishDrag(e){
      if (!dragging) return;
      dragging = false;
      try { pin.releasePointerCapture(e.pointerId); } catch (_) {}
      pin.classList.remove("is-dragging");
      if (moved) {
        pinSuppressClickUntil = Date.now() + 260;
        var r = pin.getBoundingClientRect();
        var c = clampPinPos(pin, r.left, r.top);
        try { localStorage.setItem(DRV_POS_KEY, JSON.stringify(c)); } catch (_) {}
      }
    }
    pin.addEventListener("pointerup", finishDrag);
    pin.addEventListener("pointercancel", finishDrag);
    window.addEventListener("resize", function(){ var p = document.getElementById("cgV492DriverPin"); if (p) applySavedPinPos(p); });
  }

  /* ================= 5) FAHRER-MODUS: EDITOR, FAHRER-CLOUD & LIVE-GPS ================= */
  var drvState = null;
  var drvPollTimer = 0;
  var gpsWatchId = null;
  var gpsLastPushTs = 0;
  var gpsLastLat = 0, gpsLastLon = 0;

  function ensureDriverRouteSkeleton(){
    if (!drvState) return;
    var slot = drvState.slot || 1;
    var defEnd = (window.CG_ROUTES_API && window.CG_ROUTES_API.DEFAULT_END) || "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde";
    if (!drvState.routeMeta) {
      drvState.routeMeta = {
        id: todayIsoLocal() + "_pickup", dateIso: todayIsoLocal(), mode: "pickup",
        routeName: "", startAddr: "", endAddr: defEnd,
        timeStart: "08:30", timeEnd: "17:00", stopMin: 8
      };
    }
    if (!drvState.van) {
      drvState.van = {
        title: normalizeVanCode("", slot - 1), driver: "", driverPhone: "",
        startAddr: "", endAddr: "", timeStart: "", timeEnd: "", stops: []
      };
    }
    if (!Array.isArray(drvState.van.stops)) drvState.van.stops = [];
  }

  function readSavedDrvLocal(){
    try { var r = localStorage.getItem(DRV_STATE_KEY); return r ? JSON.parse(r) : null; } catch (_) { return null; }
  }
  function saveDrvLocal(){
    if (!drvState) return;
    try {
      localStorage.setItem(DRV_STATE_KEY, JSON.stringify({
        slot: drvState.slot,
        routeMeta: drvState.routeMeta,
        van: drvState.van,
        acceptedAt: drvState.acceptedAt || 0,
        lastSentAt: drvState.lastSentAt || 0,
        cloudSavedAt: drvState.cloudSavedAt || 0,
        dirty: !!drvState.dirty
      }));
    } catch (_) {}
  }

  function sendDriverAck(actionName){
    if (!drvState || !drvState.slot || !drvState.van) return Promise.resolve(false);
    var slot = drvState.slot, v = drvState.van;
    var doneCnt = v.stops.filter(function(s){ return !!s.done; }).length;
    var payload = {
      slot: slot, vanIdx: slot - 1,
      vanTitle: normalizeVanCode(v.title, slot - 1),
      driverName: v.driver || "", email: drvState.email || "",
      routeId: drvState.routeMeta ? drvState.routeMeta.id : "",
      dateIso: drvState.routeMeta ? drvState.routeMeta.dateIso : "",
      action: actionName, doneCount: doneCnt, totalStops: v.stops.length, ts: Date.now()
    };
    return getDriverAuthToken(false).then(function(tok){
      if (!tok) return false;
      return fetch(DB_BASE + ACK_BASE + "/van_" + slot + ".json?auth=" + encodeURIComponent(tok), {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      }).then(function(r){ return r.ok; }).catch(function(){ return false; });
    });
  }

  /* Speichert die angepasste Fahrer-Route + optionales Live-GPS in die eigene Fahrer-Cloud (tastet prod_v2 NICHT an!) */
  function saveDriverLiveToCloud(showToastMsg, gpsOnly){
    if (!drvState || !drvState.slot) return Promise.resolve(false);
    ensureDriverRouteSkeleton();
    var slot = drvState.slot, v = drvState.van, nowTs = Date.now();
    var doneCnt = v.stops.filter(function(s){ return !!s.done; }).length;

    return getDriverAuthToken(false).then(function(tok){
      if (!tok) { if (showToastMsg) toast(T().toastCloudErr); return false; }

      if (gpsOnly && drvState.gps) {
        /* Nur GPS-Knoten leichtgewichtig updaten (ueberschreibt keine ungespeicherten Routen-Entwuerfe!) */
        var gpsPatch = {
          slot: slot, vanIdx: slot - 1,
          vanTitle: normalizeVanCode(v.title, slot - 1),
          driverName: v.driver || "",
          gps: drvState.gps,
          gpsOnlyTs: nowTs
        };
        if (!drvState.cloudSavedAt) {
          gpsPatch.routeMeta = drvState.routeMeta;
          gpsPatch.van = v;
          gpsPatch.updatedAt = nowTs;
          gpsPatch.doneCount = doneCnt;
          gpsPatch.totalStops = v.stops.length;
        }
        return fetch(DB_BASE + LIVE_BASE + "/van_" + slot + ".json?auth=" + encodeURIComponent(tok), {
          method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(gpsPatch)
        }).then(function(r){ return r.ok; }).catch(function(){ return false; });
      }

      var payload = {
        slot: slot, vanIdx: slot - 1,
        vanTitle: normalizeVanCode(v.title, slot - 1),
        driverName: v.driver || "",
        email: drvState.email || "",
        updatedAt: nowTs,
        routeSavedAt: nowTs,
        doneCount: doneCnt,
        totalStops: v.stops.length,
        routeMeta: drvState.routeMeta,
        van: v,
        gps: drvState.gps || null
      };
      return fetch(DB_BASE + LIVE_BASE + "/van_" + slot + ".json?auth=" + encodeURIComponent(tok), {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      }).then(function(r){
        if (!r.ok) { if (showToastMsg) toast(T().toastCloudErr); return false; }
        drvState.cloudSavedAt = nowTs;
        drvState.dirty = false;
        saveDrvLocal();
        if (showToastMsg) toast(T().toastCloudOk);
        renderDriverPinAndModal();
        return true;
      });
    }).catch(function(){ if (showToastMsg) toast(T().toastCloudErr); return false; });
  }

  /* Live-GPS-Ortung (ein/aus, sparsam gedrosselt alle 20 Sek. oder >80m Bewegung) */
  function stopDriverGps(silent){
    if (gpsWatchId !== null && navigator.geolocation) {
      try { navigator.geolocation.clearWatch(gpsWatchId); } catch (_) {}
    }
    gpsWatchId = null;
    if (drvState) drvState.gpsOn = false;
    if (!silent) toast(T().toastGpsOff);
    renderDriverPinAndModal();
  }

  function startDriverGps(){
    if (!navigator.geolocation) { toast(T().toastGpsErr); return; }
    if (!drvState) return;
    drvState.gpsOn = true;
    toast(T().toastGpsOn);
    renderDriverPinAndModal();

    gpsWatchId = navigator.geolocation.watchPosition(function(pos){
      if (!drvState || !drvState.gpsOn || !pos || !pos.coords) return;
      var lat = Math.round(pos.coords.latitude * 100000) / 100000;
      var lon = Math.round(pos.coords.longitude * 100000) / 100000;
      var acc = Math.round(pos.coords.accuracy || 0);
      var nowTs = Date.now();
      drvState.gps = { lat: lat, lon: lon, acc: acc, ts: nowTs, timeStr: fmtHm(nowTs), hmsStr: fmtHms(nowTs) };

      var movedM = gpsLastLat ? distMeters(gpsLastLat, gpsLastLon, lat, lon) : 999;
      if ((nowTs - gpsLastPushTs) >= 20000 || movedM >= 80) {
        gpsLastPushTs = nowTs; gpsLastLat = lat; gpsLastLon = lon;
        saveDriverLiveToCloud(false, true);
      }
      renderDriverPinAndModal();
    }, function(){
      stopDriverGps(true);
      toast(T().toastGpsErr);
    }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 });
  }

  function applyIncomingDriverTour(routeMeta, rawVan, sentAt, isAutoPoll, showManualToast){
    var slot = drvState.slot || 1;
    var vCopy = JSON.parse(JSON.stringify(rawVan));
    vCopy.title = normalizeVanCode(vCopy.title, slot - 1);

    var isNewPush = !!(sentAt && drvState.lastSentAt && sentAt > drvState.lastSentAt);

    /* Wenn der Fahrer lokal ungespeicherte Aenderungen hat und KEIN neuer Buero-Push kam -> behalten! */
    if (!isNewPush && drvState.dirty && drvState.van && drvState.van.stops.length) {
      if (!isAutoPoll) renderDriverPinAndModal();
      return;
    }

    var prevDoneById = {};
    if (drvState.van && drvState.routeMeta && drvState.routeMeta.id === routeMeta.id) {
      drvState.van.stops.forEach(function(s){ if (s && s.id && s.done) prevDoneById[s.id] = s.doneAt || true; });
    }
    vCopy.stops.forEach(function(s){
      if (s && s.id && prevDoneById[s.id]) {
        s.done = true;
        if (typeof prevDoneById[s.id] === "number") s.doneAt = prevDoneById[s.id];
      }
    });

    if (sentAt) drvState.lastSentAt = sentAt;
    if (isNewPush) { drvState.acceptedAt = 0; drvState.dirty = false; }

    drvState.routeMeta = routeMeta;
    drvState.van = vCopy;
    saveDrvLocal();
    renderDriverPinAndModal();

    if (isNewPush) {
      toast(T().toastLiveNew);
      var pin = document.getElementById("cgV492DriverPin");
      if (pin) { pin.classList.remove("is-fresh"); void pin.offsetWidth; pin.classList.add("is-fresh"); }
    } else if (!isAutoPoll && showManualToast) {
      toast(T().toastSynced);
    }
  }

  function fetchDriverRouteFromCloud(showMsg, isAutoPoll){
    if (!drvState || !drvState.slot) return Promise.resolve(false);
    var slot = drvState.slot, vanIdx = slot - 1;

    return getDriverAuthToken(false).then(function(tok){
      if (!tok) return false;
      /* 1) Dispatch-Kanal + eigene Fahrer-Cloud vergleichen (neuerer Stand gewinnt!) */
      return Promise.all([
        fetch(DB_BASE + DISPATCH_BASE + "/van_" + slot + ".json?auth=" + encodeURIComponent(tok), { cache: "no-store" }).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; }),
        fetch(DB_BASE + LIVE_BASE + "/van_" + slot + ".json?auth=" + encodeURIComponent(tok), { cache: "no-store" }).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; })
      ]).then(function(pair){
        var disp = pair[0], live = pair[1];
        var dispTs = (disp && disp.sentAt) || 0;
        var liveTs = (live && live.routeSavedAt) || 0;

        /* Falls Fahrer bereits eine eigene Route gespeichert hat, die neuer ist als der letzte Buero-Versand -> laden! */
        if (!isAutoPoll && live && live.van && Array.isArray(live.van.stops) && live.routeMeta && liveTs >= dispTs && !drvState.dirty) {
          drvState.cloudSavedAt = liveTs;
          applyIncomingDriverTour(live.routeMeta, live.van, Math.max(dispTs, liveTs), false, showMsg);
          return true;
        }
        if (disp && disp.van && Array.isArray(disp.van.stops) && disp.van.stops.length && disp.routeMeta) {
          if (isAutoPoll && drvState.lastSentAt && dispTs <= drvState.lastSentAt) return true;
          applyIncomingDriverTour(disp.routeMeta, disp.van, dispTs, isAutoPoll, showMsg);
          return true;
        }
        /* Fallback: prod_v2.json */
        return fetch(DB_BASE + SYNC_NODE + "?auth=" + encodeURIComponent(tok), { cache: "no-store" })
          .then(function(r2){ return r2.ok ? r2.json() : null; })
          .then(function(remote){
            if (!remote || !remote.data || !remote.data[ROUTE_STORE]) {
              if (!isAutoPoll) renderDriverPinAndModal();
              return false;
            }
            var rStore = JSON.parse(remote.data[ROUTE_STORE]);
            var routes = Array.isArray(rStore.routes) ? rStore.routes : [];
            var picked = null, todayStr = todayIsoLocal();
            for (var i = 0; i < routes.length; i++) {
              var rt = routes[i];
              if (rt.dateIso === todayStr && rt.vans && rt.vans[vanIdx] && rt.vans[vanIdx].stops && rt.vans[vanIdx].stops.length) { picked = rt; break; }
            }
            if (!picked) {
              for (var j = 0; j < routes.length; j++) {
                var rt2 = routes[j];
                if (rt2.vans && rt2.vans[vanIdx] && rt2.vans[vanIdx].stops && rt2.vans[vanIdx].stops.length) { picked = rt2; break; }
              }
            }
            if (picked) {
              if (isAutoPoll && drvState.lastSentAt && picked.savedAt && picked.savedAt <= drvState.lastSentAt) return true;
              var vRaw = JSON.parse(JSON.stringify(picked.vans[vanIdx]));
              if (!vRaw.driver && rStore.drivers && rStore.drivers[vanIdx]) vRaw.driver = rStore.drivers[vanIdx];
              if ((!vRaw.title || /^Wagen\s*[1-6]$/i.test(vRaw.title)) && rStore.vanNames && rStore.vanNames[vanIdx]) vRaw.title = rStore.vanNames[vanIdx];
              var meta = {
                id: picked.id, dateIso: picked.dateIso, mode: picked.mode || "pickup",
                routeName: picked.routeName || "", startAddr: picked.startAddr || "",
                endAddr: picked.endAddr || (window.CG_ROUTES_API ? window.CG_ROUTES_API.DEFAULT_END : "Potsdamer Stra\u00DFe 37, 14943 Luckenwalde"),
                timeStart: picked.timeStart || "08:30", timeEnd: picked.timeEnd || "17:00", stopMin: picked.stopMin || 8
              };
              applyIncomingDriverTour(meta, vRaw, picked.savedAt || 0, isAutoPoll, showMsg);
            } else if (!isAutoPoll) {
              renderDriverPinAndModal();
            }
            return true;
          });
      });
    }).catch(function(){ return false; });
  }

  /* Stopp bearbeiten / neuen Stopp hinzufuegen fuer Fahrer */
  function openDriverStopEditor(stopIdx){
    ensureDriverRouteSkeleton();
    var tr = T(), isNew = (stopIdx === null || stopIdx === undefined);
    var cur = (!isNew && drvState.van.stops[stopIdx]) ? drvState.van.stops[stopIdx] : { customer: "", address: "", phone: "", slot: "", scope: "" };
    var old = document.getElementById("cgV496DrvStopEd"); if (old) old.remove();

    var ov = document.createElement("div");
    ov.id = "cgV496DrvStopEd"; ov.className = "cg-v492-ov is-sub";
    ov.innerHTML =
      '<form class="cg-v492-card is-sub" id="cgV496DrvStopForm">' +
        '<div class="cg-v492-hd"><div class="cg-v492-hd-l"><span class="cg-v492-shield">\uD83D\uDCCD</span><div><h3>' + esc(isNew ? tr.stopAddTitle : tr.stopEditTitle) + '</h3></div></div><button type="button" class="cg-v471-x" id="cgSE_x">\u2715</button></div>' +
        '<div class="cg-v492-bd">' +
          '<label class="cg-v492-fld"><span>' + esc(tr.custLbl) + '</span><input type="text" id="cgSE_cust" required placeholder="' + esc(tr.custPh) + '" value="' + esc(cur.customer || "") + '"></label>' +
          '<label class="cg-v492-fld"><span>' + esc(tr.addrLbl) + '</span><input type="text" id="cgSE_addr" required placeholder="' + esc(tr.addrPh) + '" value="' + esc(cur.address || "") + '"></label>' +
          '<div class="cg-v496-serow">' +
            '<label class="cg-v492-fld"><span>' + esc(tr.phoneLbl) + '</span><input type="tel" id="cgSE_ph" value="' + esc(cur.phone || "") + '"></label>' +
            '<label class="cg-v492-fld"><span>' + esc(tr.slotLbl) + '</span><input type="text" id="cgSE_slot" placeholder="09:00-11:00" value="' + esc(cur.slot || "") + '"></label>' +
          '</div>' +
          '<label class="cg-v492-fld"><span>' + esc(tr.scopeLbl) + '</span><input type="text" id="cgSE_sc" value="' + esc(cur.scope || "") + '"></label>' +
          '<div class="cg-v492-acts">' +
            '<button type="submit" class="cg-v471-btn is-pri">' + esc(tr.saveBtn) + '</button>' +
            ((!isNew && cur.addedByDriver) ? ('<button type="button" class="cg-v471-btn is-dan" id="cgSE_del">' + esc(tr.delStopBtn) + '</button>') : '') +
            '<button type="button" class="cg-v471-btn" id="cgSE_can">' + esc(tr.cancelBtn) + '</button>' +
          '</div>' +
        '</div>' +
      '</form>';
    document.body.appendChild(ov);

    ov.addEventListener("click", function(e){ if (e.target === ov) ov.remove(); });
    ov.querySelector(".cg-v492-card").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector("#cgSE_x").addEventListener("click", function(){ ov.remove(); });
    ov.querySelector("#cgSE_can").addEventListener("click", function(){ ov.remove(); });

    var delBtn = ov.querySelector("#cgSE_del");
    if (delBtn) {
      delBtn.addEventListener("click", function(){
        drvState.van.stops.splice(stopIdx, 1);
        drvState.dirty = true;
        saveDrvLocal();
        ov.remove();
        renderDriverPinAndModal();
      });
    }

    ov.querySelector("#cgV496DrvStopForm").addEventListener("submit", function(e){
      e.preventDefault();
      var cust = ov.querySelector("#cgSE_cust").value.trim() || "Stopp";
      var addr = ov.querySelector("#cgSE_addr").value.trim();
      var ph   = ov.querySelector("#cgSE_ph").value.trim();
      var sl   = ov.querySelector("#cgSE_slot").value.trim();
      var sc   = ov.querySelector("#cgSE_sc").value.trim();
      if (!addr) return;

      var api = window.CG_ROUTES_API;
      var geo = (api && api.geoFromAddress) ? api.geoFromAddress(addr) : { lat: 52.52, lon: 13.40, district: "Berlin", zip: "" };

      if (isNew) {
        drvState.van.stops.push({
          id: "drv_" + Date.now() + "_" + Math.floor(Math.random() * 999),
          customer: cust, address: addr, phone: ph, slot: sl, scope: sc, price: "",
          lat: geo.lat, lon: geo.lon, district: geo.district || "Berlin", zip: geo.zip || "",
          done: false, addedByDriver: true
        });
      } else {
        var tgt = drvState.van.stops[stopIdx];
        tgt.customer = cust; tgt.address = addr; tgt.phone = ph; tgt.slot = sl; tgt.scope = sc;
        tgt.lat = geo.lat; tgt.lon = geo.lon; tgt.district = geo.district || tgt.district || "Berlin"; tgt.zip = geo.zip || "";
        if (!tgt.addedByDriver) tgt.editedByDriver = true;
      }
      drvState.dirty = true;
      saveDrvLocal();
      ov.remove();
      renderDriverPinAndModal();
    });
  }

  function renderDriverPinAndModal(){
    injectDriverCssOnce();
    document.documentElement.classList.add("cg-v492-driver-only");
    var tr = T();

    var pin = document.getElementById("cgV492DriverPin");
    if (!pin) {
      pin = document.createElement("button");
      pin.type = "button"; pin.id = "cgV492DriverPin";
      pin.title = "Tippen zum \u00D6ffnen \u00B7 Ziehen zum Verschieben";
      pin.addEventListener("click", function(){
        if (Date.now() < pinSuppressClickUntil) return;
        if (!drvState) return;
        drvState.modalOpen = true;
        renderDriverPinAndModal();
      });
      document.body.appendChild(pin);
      makePinDraggable(pin);
      applySavedPinPos(pin);
    }
    var slotIdx = (drvState ? drvState.slot : 1) - 1;
    var vTitle = normalizeVanCode(drvState && drvState.van && drvState.van.title, slotIdx);
    var stopCnt = (drvState && drvState.van) ? drvState.van.stops.length : 0;
    var doneCnt = (drvState && drvState.van) ? drvState.van.stops.filter(function(s){ return !!s.done; }).length : 0;
    var gpsDot = (drvState && drvState.gpsOn) ? '<span class="cg-pin-gps" title="Live-Ortung aktiv"></span>' : '';
    pin.innerHTML = '<span class="cg-pin-grip" aria-hidden="true">\u22EE\u22EE</span>' + gpsDot + '\uD83D\uDE90 <span>' + esc(vTitle) + '</span><i>' + (stopCnt ? (doneCnt + '/' + stopCnt) : '0') + '</i>';

    var ov = document.getElementById("cgV492DriverModal");
    if (!drvState || !drvState.modalOpen) { if (ov) ov.remove(); return; }
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "cgV492DriverModal"; ov.className = "cg-v492-ov";
      ov.addEventListener("click", function(e){ if (e.target === ov) { drvState.modalOpen = false; renderDriverPinAndModal(); } });
      document.body.appendChild(ov);
    }

    var prevBd = ov.querySelector(".cg-v492-bd"), prevScroll = prevBd ? prevBd.scrollTop : 0;
    var api = window.CG_ROUTES_API;
    var bodyHtml = "";

    var hasStops = !!(drvState.van && drvState.van.stops.length && api);
    var gpsBtnTxt = drvState.gpsOn ? (tr.gpsOnBtn + (drvState.gps && drvState.gps.timeStr ? (" (" + drvState.gps.timeStr + ")") : "")) : tr.gpsOffBtn;

    if (!hasStops) {
      bodyHtml = '<div class="cg-v471-empty">' + esc(tr.noRoute) + '</div>' +
        '<div class="cg-v492-acts">' +
          '<button type="button" class="cg-v471-btn is-pri" id="cgD_addstop">' + esc(tr.addStopBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-gps' + (drvState.gpsOn ? ' is-on' : '') + '" id="cgD_gps">' + esc(gpsBtnTxt) + '</button>' +
          '<button type="button" class="cg-v471-btn" id="cgD_ref">' + esc(tr.refreshBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-dan" id="cgD_out">' + esc(tr.logoutBtn) + '</button>' +
        '</div>';
    } else {
      var v = drvState.van, stMeta = drvState.routeMeta;
      var sch = api.computeVanSchedule(v, stMeta);
      var mapHtml = drvState.showMap ? api.buildRouteSketchBlock(v, drvState.slot - 1, stMeta, false, drvState.mapView || "zoom", drvState.gps || null) : "";

      var curStartVal = v.startAddr || stMeta.startAddr || "";
      var curEndVal   = v.endAddr || stMeta.endAddr || api.DEFAULT_END;

      var seBoxHtml = drvState.editSE ? (
        '<div class="cg-v496-sebox">' +
          '<div class="cg-v496-serow">' +
            '<label class="cg-v492-fld"><span>\uD83D\uDFE2 ' + esc(tr.startLbl) + '</span><input type="text" id="cgD_seStart" placeholder="' + esc(tr.startPh) + '" value="' + esc(curStartVal) + '"></label>' +
            '<label class="cg-v492-fld"><span>\uD83C\uDFC1 ' + esc(tr.endLbl) + '</span><input type="text" id="cgD_seEnd" placeholder="' + esc(tr.endPh) + '" value="' + esc(curEndVal) + '"></label>' +
          '</div>' +
          '<div class="cg-v496-sefoot">' +
            '<span>' + esc(tr.seHint) + '</span>' +
            '<div style="display:flex;gap:5px;flex-wrap:wrap">' +
              (drvState.gps ? ('<button type="button" class="cg-v471-btn is-sm" id="cgD_gpsStart">' + esc(tr.useGpsStart) + '</button>') : '') +
              '<button type="button" class="cg-v471-btn is-sm is-pri" id="cgD_seApply">' + esc(tr.applySeBtn) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      ) : '';

      var stopsHtml = v.stops.map(function(st, i){
        var eta = sch.stopEtas[i], sc = api.checkSlotConflict(eta.arr, st.slot);
        var legBadge = eta.legKm > 0.3 ? ('<span class="cg-v484-legb">+' + api.fmtKm(eta.legKm) + ' km \u00B7 ' + eta.legMin + 'm</span>') : '';
        var telClean = String(st.phone || "").replace(/[^\d+]/g, "");
        var streetTxt = api.extractStreet(st.address), restTxt = api.extractRestAddr(st.address);
        var flagsHtml =
          (st.done && st.doneAt ? ('<span class="cg-v496-tag is-dn">\u2713 ' + esc(fmtHm(st.doneAt)) + '</span>') : '') +
          (st.addedByDriver ? ('<span class="cg-v496-tag is-add">\uD83C\uDD95</span>') : (st.editedByDriver ? '<span class="cg-v496-tag">\u270F\uFE0F</span>' : ''));

        return '<div class="cg-v471-stop' + (st.done ? ' is-done' : '') + (sc.state === "late" ? ' is-late' : '') + '">' +
          '<button type="button" class="cg-v471-snum' + (st.done ? ' is-dn' : '') + '" data-dact="done" data-i="' + i + '">' + (st.done ? '\u2713' : (i + 1)) + '</button>' +
          '<div class="cg-v471-sinfo">' +
            '<div class="cg-v471-stop-r1"><span class="cg-v473-eta">' + esc(eta.arr) + '</span>' + legBadge + flagsHtml + '<strong>' + esc(st.customer) + '</strong><span class="cg-v471-dist">' + esc(st.district + (st.zip ? (' \u00B7 ' + st.zip) : '')) + '</span></div>' +
            '<div class="cg-v471-saddr"><b>' + esc(streetTxt) + '</b>' + (restTxt ? (', ' + esc(restTxt)) : '') + (st.phone ? (' \u00B7 ' + esc(st.phone)) : '') + '</div>' +
            ((st.scope || st.price || st.slot) ? ('<div class="cg-v471-smeta">' + esc([st.slot, st.scope, st.price].filter(Boolean).join(" \u00B7 ")) + '</div>') : '') +
            '<div class="cg-v473-strow">' +
              '<button type="button" class="cg-v471-mini" data-dact="edit" data-i="' + i + '" title="Adresse bearbeiten">\u270F\uFE0F</button>' +
              '<button type="button" class="cg-v471-mini is-sw" data-dact="go1" data-i="' + i + '">\uD83D\uDDFA\uFE0F Maps</button>' +
              (telClean ? ('<a class="cg-v471-mini is-call" href="tel:' + esc(telClean) + '">\uD83D\uDCDE</a>') : '') +
              (st.phone ? ('<button type="button" class="cg-v471-mini is-omw" data-dact="omw" data-i="' + i + '">' + esc(tr.omwBtn) + '</button>') : '') +
              '<button type="button" class="cg-v471-mini" data-dact="up" data-i="' + i + '">\u25B2</button>' +
              '<button type="button" class="cg-v471-mini" data-dact="dn" data-i="' + i + '">\u25BC</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join("");

      bodyHtml =
        '<div class="cg-v492-meta">' +
          '<span>\uD83D\uDCC5 ' + esc(api.fmtDateDe(stMeta.dateIso)) + '</span>' +
          '<span>\u23F0 ' + esc(sch.startTime) + '\u2013' + esc(sch.endTime) + '</span>' +
          '<span>\uD83D\uDCCD ' + doneCnt + '/' + v.stops.length + ' ' + esc(tr.doneLbl) + '</span>' +
          '<span>~' + sch.km + ' km</span>' +
          (drvState.cloudSavedAt ? ('<span class="is-ok">\u2601\uFE0F Cloud ' + esc(fmtHm(drvState.cloudSavedAt)) + '</span>') : '') +
          (drvState.gps && drvState.gpsOn ? ('<span class="is-ok">\uD83D\uDCE1 GPS ' + esc(drvState.gps.timeStr) + (drvState.gps.acc ? (' \u00B1' + drvState.gps.acc + 'm') : '') + '</span>') : '') +
        '</div>' +
        '<div class="cg-v492-acts">' +
          '<button type="button" class="cg-v471-btn is-cloud' + (drvState.dirty ? ' is-dirty' : '') + '" id="cgD_cloud">' + esc(drvState.dirty ? tr.saveCloudDirty : tr.saveCloudBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-gps' + (drvState.gpsOn ? ' is-on' : '') + '" id="cgD_gps">' + esc(gpsBtnTxt) + '</button>' +
          '<button type="button" class="cg-v471-btn is-ok" id="cgD_acc">' + esc(drvState.acceptedAt ? (tr.acceptedLbl + " \u00B7 " + fmtHm(drvState.acceptedAt)) : tr.acceptBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-pri" id="cgD_maps">' + esc(tr.mapsRouteBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-sk' + (drvState.showMap ? ' is-on' : '') + '" id="cgD_map">' + esc(tr.mapShowBtn) + '</button>' +
        '</div>' +
        '<div class="cg-v492-acts">' +
          '<button type="button" class="cg-v471-btn is-sm" id="cgD_editse">' + esc(tr.editSeBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-sm" id="cgD_addstop">' + esc(tr.addStopBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-sm" id="cgD_opt"' + (v.stops.length < 2 ? ' disabled' : '') + '>' + esc(tr.optBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-sm" id="cgD_ref">' + esc(tr.refreshBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn is-sm is-dan" id="cgD_out">' + esc(tr.logoutBtn) + '</button>' +
        '</div>' +
        seBoxHtml +
        mapHtml +
        '<div class="cg-v471-ep is-clickable" id="cgD_epStart"><span><b>Start:</b> ' + esc(sch.effectiveStart) + '</span><span>\u270F\uFE0F</span></div>' +
        '<div class="cg-v471-slist">' + stopsHtml + '</div>' +
        '<div class="cg-v471-ep is-end is-clickable" id="cgD_epEnd"><span>\uD83C\uDFC1 <b>Ziel:</b> ' + esc(sch.effectiveEnd) + '</span><span>\u270F\uFE0F</span></div>';
    }

    ov.innerHTML =
      '<div class="cg-v492-card" role="dialog" aria-modal="true">' +
        '<div class="cg-v492-hd"><div class="cg-v492-hd-l"><span class="cg-v492-shield' + (drvState.gpsOn ? ' is-live' : '') + '">\uD83D\uDE90</span><div><h3>' + esc(vTitle) + (drvState.van && drvState.van.driver ? (' \u00B7 ' + esc(drvState.van.driver)) : '') + '</h3><p>' + esc(drvState.email) + '</p></div></div><button type="button" class="cg-v471-x" id="cgD_min" title="Minimieren (Pin)">\u2014</button></div>' +
        '<div class="cg-v492-bd">' + bodyHtml + '</div>' +
      '</div>';

    var newBd = ov.querySelector(".cg-v492-bd"); if (newBd && prevScroll) newBd.scrollTop = prevScroll;

    ov.querySelector(".cg-v492-card").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector("#cgD_min").addEventListener("click", function(){ drvState.modalOpen = false; renderDriverPinAndModal(); });

    function onD(sel, fn){ var e = ov.querySelector(sel); if (e) e.addEventListener("click", fn); }
    onD("#cgD_ref", function(){ fetchDriverRouteFromCloud(true, false); });
    onD("#cgD_out", function(){ stopDriverGps(true); clearDriverSessionStorage(); location.href = location.pathname; });
    onD("#cgD_cloud", function(){ saveDriverLiveToCloud(true, false); });
    onD("#cgD_gps", function(){ if (drvState.gpsOn) stopDriverGps(false); else startDriverGps(); });
    onD("#cgD_addstop", function(){ openDriverStopEditor(null); });
    onD("#cgD_editse", function(){ drvState.editSE = !drvState.editSE; renderDriverPinAndModal(); });
    onD("#cgD_epStart", function(){ drvState.editSE = !drvState.editSE; renderDriverPinAndModal(); });
    onD("#cgD_epEnd", function(){ drvState.editSE = !drvState.editSE; renderDriverPinAndModal(); });
    onD("#cgD_gpsStart", function(){
      if (!drvState.gps) return;
      var inp = ov.querySelector("#cgD_seStart");
      if (inp) inp.value = drvState.gps.lat.toFixed(5) + ", " + drvState.gps.lon.toFixed(5) + " (GPS)";
    });
    onD("#cgD_seApply", function(){
      var sVal = (ov.querySelector("#cgD_seStart") ? ov.querySelector("#cgD_seStart").value.trim() : "");
      var eVal = (ov.querySelector("#cgD_seEnd") ? ov.querySelector("#cgD_seEnd").value.trim() : "");
      drvState.van.startAddr = sVal;
      drvState.van.endAddr   = eVal || api.DEFAULT_END;
      drvState.routeMeta.startAddr = sVal;
      drvState.routeMeta.endAddr   = eVal || api.DEFAULT_END;
      drvState.editSE = false;
      drvState.dirty = true;
      saveDrvLocal();
      renderDriverPinAndModal();
    });
    onD("#cgD_opt", function(){
      if (!drvState.van || drvState.van.stops.length < 2 || !api || !api.optimizeVanStops) return;
      var sStr = api.cleanAddr(drvState.van.startAddr || drvState.routeMeta.startAddr);
      var eStr = api.cleanAddr(drvState.van.endAddr || drvState.routeMeta.endAddr) || api.DEFAULT_END;
      var sC = sStr ? (function(){ var g = api.geoFromAddress(sStr); return [g.lat, g.lon]; })() : (drvState.gps ? [drvState.gps.lat, drvState.gps.lon] : null);
      var eG = api.geoFromAddress(eStr);
      drvState.van.stops = api.optimizeVanStops(drvState.van.stops, sC, [eG.lat, eG.lon]);
      drvState.dirty = true;
      saveDrvLocal();
      toast(tr.toastOptOk);
      renderDriverPinAndModal();
    });
    onD("#cgD_acc", function(){
      drvState.acceptedAt = Date.now();
      saveDrvLocal();
      sendDriverAck("accepted");
      toast(tr.toastAccepted);
      renderDriverPinAndModal();
    });
    onD("#cgD_maps", function(){
      if (!drvState.acceptedAt) { drvState.acceptedAt = Date.now(); saveDrvLocal(); }
      sendDriverAck("accepted");
      api.openVanMaps(drvState.van, drvState.routeMeta);
      renderDriverPinAndModal();
    });
    onD("#cgD_map", function(){
      drvState.showMap = !drvState.showMap;
      if (drvState.showMap) {
        if (!drvState.acceptedAt) { drvState.acceptedAt = Date.now(); saveDrvLocal(); }
        sendDriverAck("map_opened");
        toast(tr.toastMapAck);
      }
      renderDriverPinAndModal();
    });

    ov.querySelectorAll('[data-act="mapview"]').forEach(function(mvb){
      mvb.addEventListener("click", function(e){
        e.stopPropagation();
        drvState.mapView = (drvState.mapView === "berlin") ? "zoom" : "berlin";
        renderDriverPinAndModal();
      });
    });
    ov.querySelectorAll("[data-dact]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var act = btn.getAttribute("data-dact"), i = parseInt(btn.getAttribute("data-i"), 10), stops = drvState.van.stops;
        if (!stops[i]) return;
        if (act === "edit") { openDriverStopEditor(i); return; }
        if (act === "go1")  { api.openSingleStopMaps(stops[i].address); return; }
        if (act === "omw")  { api.sendCustomerOmw(stops[i]); return; }
        if (act === "done") {
          stops[i].done = !stops[i].done;
          stops[i].doneAt = stops[i].done ? Date.now() : 0;
          drvState.dirty = true;
          saveDrvLocal();
          sendDriverAck("progress");
          saveDriverLiveToCloud(false, false);
          renderDriverPinAndModal();
          return;
        }
        if (act === "up" && i > 0) { var t1 = stops[i - 1]; stops[i - 1] = stops[i]; stops[i] = t1; drvState.dirty = true; saveDrvLocal(); renderDriverPinAndModal(); return; }
        if (act === "dn" && i < stops.length - 1) { var t2 = stops[i + 1]; stops[i + 1] = stops[i]; stops[i] = t2; drvState.dirty = true; saveDrvLocal(); renderDriverPinAndModal(); }
      });
    });
  }

  function startDriverAutoPolling(){
    clearInterval(drvPollTimer);
    drvPollTimer = setInterval(function(){ fetchDriverRouteFromCloud(false, true); }, 15000);
    window.addEventListener("focus", function(){ fetchDriverRouteFromCloud(false, true); });
  }

  /* ================= 6) DISKRETE ZERO-LEAK ANMELDUNG ================= */
  function openDriverLoginModal(){
    injectDriverCssOnce();
    document.documentElement.classList.add("cg-v492-driver-only");
    var tr = T();
    var old = document.getElementById("cgV492DriverLogin"); if (old) old.remove();
    var ov = document.createElement("div");
    ov.id = "cgV492DriverLogin"; ov.className = "cg-v492-ov";

    ov.innerHTML =
      '<form class="cg-v492-card is-login" id="cgV492DrvForm" autocomplete="off">' +
        '<div class="cg-v492-hd">' +
          '<div class="cg-v492-hd-l"><span class="cg-v492-shield" aria-hidden="true">\uD83D\uDD10</span><div><h3>' + esc(tr.loginTitle) + '</h3><p>' + esc(tr.loginSub) + '</p></div></div>' +
          '<button type="button" class="cg-v471-x" id="cgDL_close" aria-label="Close">\u2715</button>' +
        '</div>' +
        '<div class="cg-v492-bd">' +
          '<label class="cg-v492-fld"><span>' + esc(tr.emailLbl) + '</span><input type="email" id="cgDL_mail" required value="" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="' + esc(tr.emailPh) + '"></label>' +
          '<label class="cg-v492-fld"><span>' + esc(tr.passLbl) + '</span><div class="cg-v492-inpw"><input type="password" id="cgDL_pass" class="has-eye" required value="" autocomplete="off" placeholder="' + esc(tr.passPh) + '"><button type="button" class="cg-v492-eye" id="cgDL_eye" aria-label="Passwort anzeigen">\uD83D\uDC41</button></div></label>' +
          '<label class="cg-v492-keep"><input type="checkbox" id="cgDL_keep" checked><span>' + esc(tr.keepLbl) + '</span></label>' +
          '<div class="cg-v492-err" id="cgDL_err" style="display:none"></div>' +
          '<button type="submit" class="cg-v492-submit" id="cgDL_go">' + esc(tr.loginBtn) + '</button>' +
        '</div>' +
      '</form>';
    document.body.appendChild(ov);

    var mailEl = ov.querySelector("#cgDL_mail"), passEl = ov.querySelector("#cgDL_pass"), keepEl = ov.querySelector("#cgDL_keep");
    var errEl = ov.querySelector("#cgDL_err"), eyeBtn = ov.querySelector("#cgDL_eye"), goBtn = ov.querySelector("#cgDL_go");

    if (eyeBtn) eyeBtn.addEventListener("click", function(){ var sh = passEl.type === "password"; passEl.type = sh ? "text" : "password"; eyeBtn.textContent = sh ? "\uD83D\uDE48" : "\uD83D\uDC41"; });
    var closeBtn = ov.querySelector("#cgDL_close");
    if (closeBtn) closeBtn.addEventListener("click", function(){
      ov.remove();
      document.documentElement.classList.remove("cg-v492-driver-only");
      try { if (/[?&]driver(?:=|\b)/i.test(location.search || "")) history.replaceState(null, "", location.pathname); } catch (_) {}
    });

    ov.querySelector("#cgV492DrvForm").addEventListener("submit", function(e){
      e.preventDefault();
      errEl.style.display = "none";
      var mail = mailEl.value.trim().toLowerCase(), pass = passEl.value, keep = !!(keepEl && keepEl.checked);
      if (!mail || !pass) return;
      goBtn.disabled = true; goBtn.textContent = tr.loginBusy;

      driverSignIn(mail, pass).then(function(d){
        return resolveSlotWithCloud(mail, d.idToken).then(function(slot){
          if (!slot || slot < 1 || slot > 6) throw new Error("NOT_DRIVER");
          clearDriverSessionStorage();
          try {
            sessionStorage.setItem(DRV_TOK_KEY, d.idToken);
            sessionStorage.setItem(DRV_MAIL_KEY, mail);
            sessionStorage.setItem(DRV_SLOT_KEY, String(slot));
            if (keep) {
              localStorage.setItem(DRV_KEEP_KEY, "1");
              localStorage.setItem(DRV_TOK_KEY, d.idToken);
              if (d.refreshToken) localStorage.setItem(DRV_REF_KEY, d.refreshToken);
              localStorage.setItem(DRV_MAIL_KEY, mail);
              localStorage.setItem(DRV_SLOT_KEY, String(slot));
            }
          } catch (_) {}
          ov.remove();
          var loc = readSavedDrvLocal();
          var sameLoc = (loc && loc.slot === slot);
          drvState = {
            slot: slot, email: mail,
            routeMeta: sameLoc ? loc.routeMeta : null,
            van: sameLoc ? loc.van : null,
            showMap: false, mapView: "zoom", editSE: false, gpsOn: false, gps: null,
            acceptedAt: (sameLoc && loc.acceptedAt) || 0,
            lastSentAt: (sameLoc && loc.lastSentAt) || 0,
            cloudSavedAt: (sameLoc && loc.cloudSavedAt) || 0,
            dirty: !!(sameLoc && loc.dirty),
            modalOpen: true
          };
          renderDriverPinAndModal();
          fetchDriverRouteFromCloud(false, false);
          startDriverAutoPolling();
        });
      }).catch(function(err){
        goBtn.disabled = false; goBtn.textContent = tr.loginBtn;
        var code = err && err.message ? err.message : "";
        errEl.textContent = (code === "NO_KEY") ? tr.netErr : ((code === "NOT_DRIVER") ? tr.loginRoleErr : tr.loginErr);
        errEl.style.display = "block";
      });
    });
  }

  /* ================= 7) BUERO: SEPARATES LIVE-FENSTER "AKTUELLE FAHRER-ROUTE & LIVE-ORTUNG" ================= */
  var liveViewerVanIdx = -1;
  var liveViewerMapView = "zoom";

  function openLiveRouteViewer(vanIdx){
    injectDriverCssOnce();
    liveViewerVanIdx = vanIdx;
    renderLiveRouteViewer();
    /* Direkt einmal frisch aus Firebase nachziehen */
    pollStaffUpdatesNow();
  }

  function renderLiveRouteViewer(){
    if (liveViewerVanIdx < 0) return;
    var tr = T(), api = window.CG_ROUTES_API;
    var rec = window.CG_DRIVER_LIVE[liveViewerVanIdx];

    var ov = document.getElementById("cgV496LiveViewModal");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "cgV496LiveViewModal"; ov.className = "cg-v492-ov is-sub";
      ov.addEventListener("click", function(e){ if (e.target === ov) { liveViewerVanIdx = -1; ov.remove(); } });
      document.body.appendChild(ov);
    }

    var vTitle = (rec && rec.van && rec.van.title) ? normalizeVanCode(rec.van.title, liveViewerVanIdx) : DEFAULT_VANS[liveViewerVanIdx];
    var drvNm  = (rec && (rec.driverName || (rec.van && rec.van.driver))) || "";
    var bodyHtml = "";

    if (!rec || !rec.van || !rec.van.stops || !api) {
      bodyHtml = '<div class="cg-v471-empty">' + esc(tr.viewerNoData) + '</div>';
    } else {
      var v = rec.van, meta = rec.routeMeta || { dateIso: todayIsoLocal(), endAddr: api.DEFAULT_END, timeStart: "08:30", timeEnd: "17:00", stopMin: 8 };
      var sch = api.computeVanSchedule(v, meta);
      var g = rec.gps && typeof rec.gps.lat === "number" ? rec.gps : null;
      var gpsFresh = !!(g && g.ts && (Date.now() - g.ts) < 600000);
      var doneCnt = v.stops.filter(function(s){ return !!s.done; }).length;
      var mapHtml = v.stops.length ? api.buildRouteSketchBlock(v, liveViewerVanIdx, meta, false, liveViewerMapView, g) : "";

      var stopsHtml = v.stops.map(function(st, i){
        var eta = sch.stopEtas[i] || { arr: "--:--", legKm: 0, legMin: 0 };
        var telClean = String(st.phone || "").replace(/[^\d+]/g, "");
        var streetTxt = api.extractStreet(st.address), restTxt = api.extractRestAddr(st.address);
        var tags =
          (st.done && st.doneAt ? ('<span class="cg-v496-tag is-dn">\u2713 ' + esc(fmtHm(st.doneAt)) + '</span>') : '') +
          (st.addedByDriver ? ('<span class="cg-v496-tag is-add">' + esc(tr.viewerTagAdded) + '</span>') : '') +
          (st.editedByDriver ? ('<span class="cg-v496-tag">' + esc(tr.viewerTagEdited) + '</span>') : '');
        return '<div class="cg-v471-stop' + (st.done ? ' is-done' : '') + '">' +
          '<div class="cg-v471-snum' + (st.done ? ' is-dn' : '') + '">' + (st.done ? '\u2713' : (i + 1)) + '</div>' +
          '<div class="cg-v471-sinfo">' +
            '<div class="cg-v471-stop-r1"><span class="cg-v473-eta">' + esc(eta.arr) + '</span>' + tags + '<strong>' + esc(st.customer) + '</strong><span class="cg-v471-dist">' + esc((st.district || "") + (st.zip ? (' \u00B7 ' + st.zip) : '')) + '</span></div>' +
            '<div class="cg-v471-saddr"><b>' + esc(streetTxt) + '</b>' + (restTxt ? (', ' + esc(restTxt)) : '') + (st.phone ? (' \u00B7 ' + esc(st.phone)) : '') + '</div>' +
            ((st.scope || st.price || st.slot) ? ('<div class="cg-v471-smeta">' + esc([st.slot, st.scope, st.price].filter(Boolean).join(" \u00B7 ")) + '</div>') : '') +
            '<div class="cg-v473-strow">' +
              '<button type="button" class="cg-v471-mini is-sw" data-lvgo="' + i + '">\uD83D\uDDFA\uFE0F Maps</button>' +
              (telClean ? ('<a class="cg-v471-mini is-call" href="tel:' + esc(telClean) + '">\uD83D\uDCDE</a>') : '') +
            '</div>' +
          '</div>' +
        '</div>';
      }).join("");

      bodyHtml =
        '<div class="cg-v492-meta">' +
          '<span class="is-ok">\u2601\uFE0F ' + esc(tr.viewerSavedAt) + ': ' + esc(rec.timeStr || fmtHm(rec.updatedAt)) + '</span>' +
          '<span>\uD83D\uDCCD ' + doneCnt + '/' + v.stops.length + ' ' + esc(tr.doneLbl) + '</span>' +
          '<span>~' + sch.km + ' km</span>' +
          (g ? ('<a class="is-gpslink" href="https://www.google.com/maps?q=' + g.lat + ',' + g.lon + '" target="_blank" rel="noopener">' + (gpsFresh ? '\uD83D\uDFE2 ' : '\uD83D\uDCCD ') + esc(tr.viewerGpsMaps) + ' (' + esc(g.timeStr || fmtHm(g.ts)) + (g.acc ? (' \u00B1' + g.acc + 'm') : '') + ')</a>') : ('<span>\uD83D\uDCE1 ' + esc(tr.viewerGpsNone) + '</span>')) +
        '</div>' +
        '<div class="cg-v492-acts">' +
          '<button type="button" class="cg-v471-btn is-pri" id="cgLV_maps">' + esc(tr.mapsRouteBtn) + '</button>' +
          '<button type="button" class="cg-v471-btn" id="cgLV_ref">' + esc(tr.refreshBtn) + '</button>' +
        '</div>' +
        mapHtml +
        '<div class="cg-v471-ep"><b>Start:</b> ' + esc(sch.effectiveStart) + '</div>' +
        '<div class="cg-v471-slist">' + stopsHtml + '</div>' +
        '<div class="cg-v471-ep is-end">\uD83C\uDFC1 <b>Ziel:</b> ' + esc(sch.effectiveEnd) + '</div>';
    }

    ov.innerHTML =
      '<div class="cg-v492-card" role="dialog" aria-modal="true">' +
        '<div class="cg-v492-hd"><div class="cg-v492-hd-l"><span class="cg-v492-shield is-live">\uD83D\uDCE1</span><div><h3>' + esc(tr.viewerTitle) + ' \u00B7 ' + esc(vTitle) + (drvNm ? (' (' + esc(drvNm) + ')') : '') + '</h3><p>' + esc(tr.viewerSub) + '</p></div></div><button type="button" class="cg-v471-x" id="cgLV_x">\u2715</button></div>' +
        '<div class="cg-v492-bd">' + bodyHtml + '</div>' +
      '</div>';

    ov.querySelector(".cg-v492-card").addEventListener("click", function(e){ e.stopPropagation(); });
    ov.querySelector("#cgLV_x").addEventListener("click", function(){ liveViewerVanIdx = -1; ov.remove(); });
    var bRef = ov.querySelector("#cgLV_ref"); if (bRef) bRef.addEventListener("click", function(){ pollStaffUpdatesNow(); toast(tr.toastSynced); });
    var bMaps = ov.querySelector("#cgLV_maps"); if (bMaps && rec && rec.van) bMaps.addEventListener("click", function(){ api.openVanMaps(rec.van, rec.routeMeta || {}); });
    ov.querySelectorAll("[data-lvgo]").forEach(function(b){
      b.addEventListener("click", function(){
        var idx = parseInt(b.getAttribute("data-lvgo"), 10);
        if (rec && rec.van && rec.van.stops[idx]) api.openSingleStopMaps(rec.van.stops[idx].address);
      });
    });
    ov.querySelectorAll('[data-act="mapview"]').forEach(function(mvb){
      mvb.addEventListener("click", function(e){
        e.stopPropagation();
        liveViewerMapView = (liveViewerMapView === "berlin") ? "zoom" : "berlin";
        renderLiveRouteViewer();
      });
    });
  }

  /* ================= 8) BUERO-POLLING: ACKS + LIVE-FAHRER-ROUTEN + LIVE-GPS ================= */
  var ackPollTimer = 0;

  function pollStaffUpdatesNow(){
    if (document.documentElement.classList.contains("cg-v492-driver-only")) return;
    getStaffOrSupToken().then(function(tok){
      if (!tok) return;
      Promise.all([
        fetch(DB_BASE + ACK_BASE + ".json?auth=" + encodeURIComponent(tok), { cache: "no-store" }).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; }),
        fetch(DB_BASE + LIVE_BASE + ".json?auth=" + encodeURIComponent(tok), { cache: "no-store" }).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; })
      ]).then(function(res){
        var ackData = res[0], liveData = res[1], tr = T();
        var rm = document.getElementById("cgV471RouteModal");

        /* A) Uebernahme-Quittungen */
        if (ackData && typeof ackData === "object") {
          var seenMap = {};
          try { seenMap = JSON.parse(localStorage.getItem(ACK_SEEN_KEY) || "{}") || {}; } catch (_) {}
          for (var i = 1; i <= 6; i++) {
            var rec = ackData["van_" + i];
            if (!rec || !rec.ts) continue;
            var vTitle = normalizeVanCode(rec.vanTitle, i - 1);
            window.CG_DRIVER_ACKS[i - 1] = {
              ts: rec.ts, timeStr: fmtHm(rec.ts), action: rec.action || "accepted",
              doneCount: rec.doneCount || 0, totalStops: rec.totalStops || 0,
              vanTitle: vTitle, driverName: rec.driverName || "",
              detail: (rec.driverName ? (rec.driverName + " \u00B7 ") : "") + fmtHm(rec.ts) + " (" + (rec.doneCount || 0) + "/" + (rec.totalStops || 0) + ")"
            };
            var seenTs = Number(seenMap["van_" + i] || 0);
            if (rec.ts > seenTs && (Date.now() - rec.ts) < 28800000) {
              seenMap["van_" + i] = rec.ts;
              if (seenTs > 0 || (Date.now() - rec.ts) < 120000) {
                var tpl = rec.action === "map_opened" ? tr.notifyMap : (rec.action === "progress" ? tr.notifyProg : tr.notifyAccepted);
                toast(tpl.replace("{van}", vTitle).replace("{drv}", rec.driverName ? (" (" + rec.driverName + ")") : "").replace("{done}", String(rec.doneCount || 0)).replace("{total}", String(rec.totalStops || 0)).replace("{time}", fmtHm(rec.ts)));
              }
            }
            if (rm) {
              var slotEl = rm.querySelector('[data-vack="' + (i - 1) + '"]');
              if (slotEl) { slotEl.textContent = "\u2713 " + fmtHm(rec.ts); slotEl.style.display = ""; slotEl.title = window.CG_DRIVER_ACKS[i - 1].detail; }
            }
          }
          try { localStorage.setItem(ACK_SEEN_KEY, JSON.stringify(seenMap)); } catch (_) {}
        }

        /* B) Gespeicherte Fahrer-Cloud-Routen & Live-GPS */
        if (liveData && typeof liveData === "object") {
          var liveSeen = {};
          try { liveSeen = JSON.parse(localStorage.getItem(LIVE_SEEN_KEY) || "{}") || {}; } catch (_) {}
          var viewerNeedRefresh = false;

          for (var j = 1; j <= 6; j++) {
            var lv = liveData["van_" + j];
            if (!lv || (!lv.van && !lv.gps)) continue;
            var tsRef = lv.routeSavedAt || lv.updatedAt || (lv.gps && lv.gps.ts) || 0;
            var vName = normalizeVanCode((lv.van && lv.van.title) || lv.vanTitle, j - 1);
            var prevLv = window.CG_DRIVER_LIVE[j - 1];
            var prevTs = prevLv ? (prevLv.updatedAt || 0) : 0;
            var prevGpsTs = (prevLv && prevLv.gps && prevLv.gps.ts) || 0;
            var newGpsTs = (lv.gps && lv.gps.ts) || 0;

            if (lv.gps && lv.gps.ts && !lv.gps.timeStr) lv.gps.timeStr = fmtHm(lv.gps.ts);
            window.CG_DRIVER_LIVE[j - 1] = {
              slot: j, vanIdx: j - 1,
              updatedAt: tsRef,
              timeStr: tsRef ? fmtHm(tsRef) : "",
              driverName: lv.driverName || (lv.van && lv.van.driver) || "",
              van: lv.van || null,
              routeMeta: lv.routeMeta || null,
              gps: lv.gps || null
            };
            if (liveViewerVanIdx === (j - 1) && (tsRef !== prevTs || newGpsTs !== prevGpsTs)) viewerNeedRefresh = true;

            /* Live-Button direkt im offenen Tourenplan einblenden & aktualisieren! */
            if (rm) {
              var lbtn = rm.querySelector('[data-vdrvlive="' + (j - 1) + '"]');
              if (lbtn) {
                var hasFreshGps = !!(lv.gps && lv.gps.ts && (Date.now() - lv.gps.ts) < 600000);
                lbtn.textContent = "\uD83D\uDCE1 Fahrer-Route" + (tsRef ? (" \u00B7 " + fmtHm(tsRef)) : "");
                lbtn.classList.toggle("has-gps", hasFreshGps);
                lbtn.style.display = "";
              }
            }

            /* Benachrichtigung an Buero, wenn der Fahrer eine neue Route in die Fahrer-Cloud gespeichert hat */
            var rSaveTs = Number(lv.routeSavedAt || 0);
            var seenLiveTs = Number(liveSeen["van_" + j] || 0);
            if (rSaveTs > seenLiveTs && (Date.now() - rSaveTs) < 28800000) {
              liveSeen["van_" + j] = rSaveTs;
              if (seenLiveTs > 0 || (Date.now() - rSaveTs) < 120000) {
                toast(tr.notifyLiveRoute.replace("{van}", vName).replace("{drv}", lv.driverName ? (" (" + lv.driverName + ")") : "").replace("{time}", fmtHm(rSaveTs)));
              }
            }
          }
          try { localStorage.setItem(LIVE_SEEN_KEY, JSON.stringify(liveSeen)); } catch (_) {}
          if (viewerNeedRefresh) renderLiveRouteViewer();
        }
      });
    });
  }

  /* ================= 9) SUPERVISOR-PANEL: FAHRER 1-6 ================= */
  function buildSupHtml(){
    injectDriverCssOnce();
    var tr = T(), roster = getDriverRoster();
    var rows = roster.map(function(r, idx){
      var ack = window.CG_DRIVER_ACKS[idx], link = buildDriverUrl();
      return '<div class="cg-v492-suprow" data-dslot="' + r.slot + '">' +
        '<div class="cg-v492-suprow-hd">' +
          '<span>\uD83D\uDE90 ' + esc(DEFAULT_VANS[idx]) + ' (Slot ' + r.slot + ')</span>' +
          (ack ? ('<span class="is-ack">\u2713 ' + esc(ack.detail) + '</span>') : '') +
          '<div class="cg-v492-supacts">' +
            '<button type="button" class="cg-v475-btn" style="min-height:26px;padding:2px 8px;font-size:10px" data-drvcopy="' + esc(link) + '">' + esc(tr.supCopyLink) + '</button>' +
            '<button type="button" class="cg-v475-btn" style="min-height:26px;padding:2px 8px;font-size:10px" data-drvwa="' + r.slot + '">' + esc(tr.supSendWa) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="cg-v492-supinps">' +
          '<input type="text" data-dsfld="vanName" value="' + esc(r.vanName) + '" placeholder="' + esc(tr.supVanPh) + '">' +
          '<input type="text" data-dsfld="driverName" value="' + esc(r.driverName) + '" placeholder="' + esc(tr.supDrvPh) + '">' +
          '<input type="tel" data-dsfld="phone" value="' + esc(r.phone) + '" placeholder="' + esc(tr.supWaPh) + '">' +
          '<input type="email" data-dsfld="email" value="' + esc(r.email) + '" placeholder="' + esc(tr.supMailPh) + '">' +
        '</div>' +
      '</div>';
    }).join("");

    return '<div class="cg-v474-glbl">' + esc(tr.supTitle) + '</div>' +
      '<div class="cg-v476-hint">' + esc(tr.supHint) + '</div>' +
      '<div class="cg-v492-supgrid">' + rows + '</div>' +
      '<button type="button" class="cg-v475-btn is-pri" id="cgV492SaveDriversBtn" style="margin-top:4px">' + esc(tr.supSaveBtn) + '</button>';
  }

  function wireSupPanel(root, rerenderFn){
    var tr = T();
    var saveBtn = root.querySelector("#cgV492SaveDriversBtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", function(){
        var st = readRouteStoreSafe();
        st.vanNames = []; st.drivers = []; st.driverPhones = []; st.driverEmails = [];
        root.querySelectorAll(".cg-v492-suprow").forEach(function(row){
          var s = (parseInt(row.getAttribute("data-dslot"), 10) || 1) - 1;
          var vn = normalizeVanCode(row.querySelector('[data-dsfld="vanName"]').value, s);
          var dn = row.querySelector('[data-dsfld="driverName"]').value.trim();
          var ph = row.querySelector('[data-dsfld="phone"]').value.trim();
          var em = row.querySelector('[data-dsfld="email"]').value.trim().toLowerCase() || DEFAULT_EMAILS[s];
          st.vanNames[s] = vn; st.drivers[s] = dn; st.driverPhones[s] = ph; st.driverEmails[s] = em;
          if (Array.isArray(st.routes)) {
            st.routes.forEach(function(rt){
              if (rt && Array.isArray(rt.vans) && rt.vans[s]) {
                rt.vans[s].driver = dn;
                if (ph) rt.vans[s].driverPhone = ph;
                if (!rt.vans[s].title || /^Wagen\s*[1-6]$/i.test(rt.vans[s].title)) rt.vans[s].title = vn;
              }
            });
          }
        });
        writeRouteStoreSafe(st);
        if (typeof window.cgV470PushNow === "function") { try { window.cgV470PushNow(); } catch (_) {} }
        toast(tr.supSavedToast);
        if (rerenderFn) rerenderFn();
      });
    }
    root.querySelectorAll("[data-drvcopy]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var url = btn.getAttribute("data-drvcopy");
        try { navigator.clipboard.writeText(url); } catch (_) { prompt("Fahrer-Link:", url); }
        toast(tr.supCopied);
      });
    });
    root.querySelectorAll("[data-drvwa]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var s = parseInt(btn.getAttribute("data-drvwa"), 10) || 1;
        var row = root.querySelector('.cg-v492-suprow[data-dslot="' + s + '"]');
        var vn = row ? normalizeVanCode(row.querySelector('[data-dsfld="vanName"]').value, s - 1) : DEFAULT_VANS[s - 1];
        var dn = row ? row.querySelector('[data-dsfld="driverName"]').value.trim() : ("Fahrer " + s);
        var ph = row ? row.querySelector('[data-dsfld="phone"]').value.trim() : "";
        var em = row ? row.querySelector('[data-dsfld="email"]').value.trim() : DEFAULT_EMAILS[s - 1];
        var msg = tr.supWaInvite.replace("{drv}", dn || ("Fahrer " + s)).replace("{van}", vn).replace("{url}", buildDriverUrl()).replace("{mail}", em);
        var url = "https://wa.me/" + sanitizeWa(ph) + "?text=" + encodeURIComponent(msg);
        try { window.open(url, "_blank", "noopener"); } catch (_) { location.href = url; }
      });
    });
  }

  window.CG_DRIVER_SYSTEM = {
    DEFAULT_VANS: DEFAULT_VANS,
    normalizeVanCode: normalizeVanCode,
    getRoster: getDriverRoster,
    pushVanToDriver: pushVanToDriver,
    pushAllVansToDrivers: pushAllVansToDrivers,
    openLiveRouteViewer: openLiveRouteViewer,
    buildSupHtml: buildSupHtml,
    wireSupPanel: wireSupPanel,
    pollAcks: pollStaffUpdatesNow,
    openLogin: openDriverLoginModal
  };

  /* ================= 10) BOOT ================= */
  function boot(){
    injectDriverCssOnce();
    var urlDrv = getUrlDriverParam();
    var savedTok = "", savedRef = "", savedMail = "", savedSlot = 0;
    try {
      savedTok  = sessionStorage.getItem(DRV_TOK_KEY) || localStorage.getItem(DRV_TOK_KEY) || "";
      savedRef  = localStorage.getItem(DRV_REF_KEY) || "";
      savedMail = sessionStorage.getItem(DRV_MAIL_KEY) || localStorage.getItem(DRV_MAIL_KEY) || "";
      savedSlot = parseInt(sessionStorage.getItem(DRV_SLOT_KEY) || localStorage.getItem(DRV_SLOT_KEY) || "0", 10) || 0;
    } catch (_) {}

    if (urlDrv !== null || savedTok || savedRef) {
      if ((savedTok || savedRef) && savedSlot >= 1 && (urlDrv === null || urlDrv === 0 || urlDrv === savedSlot)) {
        var loc = readSavedDrvLocal();
        var sameLoc = (loc && loc.slot === savedSlot);
        drvState = {
          slot: savedSlot, email: savedMail || "",
          routeMeta: sameLoc ? loc.routeMeta : null,
          van: sameLoc ? loc.van : null,
          showMap: false, mapView: "zoom", editSE: false, gpsOn: false, gps: null,
          acceptedAt: (sameLoc && loc.acceptedAt) || 0,
          lastSentAt: (sameLoc && loc.lastSentAt) || 0,
          cloudSavedAt: (sameLoc && loc.cloudSavedAt) || 0,
          dirty: !!(sameLoc && loc.dirty),
          modalOpen: true
        };
        renderDriverPinAndModal();
        fetchDriverRouteFromCloud(false, false);
        startDriverAutoPolling();
      } else {
        openDriverLoginModal();
      }
      return;
    }

    pollStaffUpdatesNow();
    clearInterval(ackPollTimer);
    ackPollTimer = setInterval(pollStaffUpdatesNow, 15000);
    window.addEventListener("focus", pollStaffUpdatesNow);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(boot, 180); });
  else setTimeout(boot, 180);
})();