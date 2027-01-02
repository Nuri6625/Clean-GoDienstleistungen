/* Clean&Go Berlin - v489 Automatisches 3-Stufen Jahres-, Ferien- & Saison-System
   - Stufe 1: Wichtige Kultur- & Familientage (Ramazan/Kurban Bayram, Muttertag, Einschulung Berlin)
   - Stufe 2: Berliner Schulferien & Kita-Schliesszeiten (inkl. 10 Tage Vorlauf)
   - Stufe 3: Ruhige saisonale Praxis-Infos an normalen Tagen (Winter / Fruehling / Sommer / Herbst)
   - Pausiert automatisch, sobald ein offizieller Berliner Feiertag aktiv ist (0 Ueberlappung!)
   - DE / TR / EN · Hell & Dunkel · Desktop, S26 Ultra & iPhone 13 Pro */
(function(){
  "use strict";
  if (window.__cgV489SeasonsInit) return;
  window.__cgV489SeasonsInit = true;

  var WA_NUMBER   = "4917687450322";
  var DISMISS_KEY = "cg_v489_season_dismissed_v1";
  var STYLE_ID    = "cgV489SeasonStyle";
  var BAR_ID      = "cgV489SeasonBar";

  function getBerlinToday(){
    try {
      var p = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit"
      }).format(new Date()).split("-");
      return { y: parseInt(p[0], 10), m: parseInt(p[1], 10), d: parseInt(p[2], 10) };
    } catch (_) {
      var n = new Date();
      return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() };
    }
  }
  function uDate(y, m, d){ return Date.UTC(y, m - 1, d); }
  function addDays(ms, days){ return ms + days * 86400000; }

  function detectLang(){
    try {
      if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") {
        var l0 = String(window.CG_I18N_V190.getLang() || "").slice(0, 2).toLowerCase();
        if (l0 === "tr" || l0 === "en" || l0 === "de") return l0;
      }
    } catch (_) {}
    var l = String(document.documentElement.getAttribute("lang") || "de").slice(0, 2).toLowerCase();
    return (l === "tr" || l === "en") ? l : "de";
  }

  function esc(s){
    return String(s || "").replace(/[&<>"']/g, function(c){
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;" }[c];
    });
  }

  /* Dynamischer Muttertag (2. Sonntag im Mai) */
  function getMothersDayUtc(year){
    var may1 = new Date(Date.UTC(year, 4, 1));
    var dow = may1.getUTCDay();
    var firstSun = (dow === 0) ? 1 : (8 - dow);
    return uDate(year, 5, firstSun + 7);
  }

  /* Katalog aller Anlaesse (DE / TR / EN) */
  var ITEMS = {
    ramazan_pre: {
      theme: "fest", ico: "\uD83C\uDF19",
      de: { badge: "VOR DEM RAMAZAN BAYRAMI", text: "Vor dem Fest Teppiche & Polster hygienisch tiefenreinigen lassen \u2013 jetzt noch rechtzeitig Abholtermin in Berlin sichern!", cta: "Termin sichern", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte noch vor dem Ramazan Bayram\u0131 einen Termin f\u00FCr Teppich-/Polsterreinigung anfragen." },
      tr: { badge: "RAMAZAN BAYRAMI \u00D6NCES\u0130", text: "Bayrama tertemiz hal\u0131 ve koltuklarla girin \u2013 Berlin genelinde al\u0131m & teslimat randevunuzu \u015F\u0131mdiden ay\u0131rt\u0131n!", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, Ramazan Bayram\u0131 \u00F6ncesi hal\u0131/koltuk y\u0131kama randevusu almak istiyorum." },
      en: { badge: "BEFORE EID AL-FITR", text: "Get carpets & upholstery deep-cleaned before the holiday \u2013 book your Berlin pickup slot in time!", cta: "Book pickup", wa: "Hello Clean&Go Berlin, I would like to book carpet/upholstery cleaning before Eid." }
    },
    ramazan_day: {
      theme: "fest", ico: "\u2728",
      de: { badge: "RAMAZAN BAYRAMI \u00B7 BERLIN", text: "Clean&Go Berlin w\u00FCnscht Ihnen und Ihrer Familie ein frohes, gesegnetes Ramazan Bayram\u0131 (Zuckerfest) voller Gesundheit und Freude!", cta: "Wunschtermin", wa: "Hallo Clean&Go Berlin, frohes Fest! Ich m\u00F6chte einen Reinigungstermin nach den Feiertagen anfragen." },
      tr: { badge: "RAMAZAN BAYRAMINIZ M\u00DCBAREK OLSUN", text: "Clean&Go Berlin olarak size ve ailenize sa\u011Fl\u0131k, huzur ve bereket dolu mutlu bayramlar dileriz!", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, iyi bayramlar! Bayram sonras\u0131 i\u00E7in temizlik randevusu almak istiyorum." },
      en: { badge: "EID MUBARAK \u00B7 BERLIN", text: "Clean&Go Berlin wishes you and your family a joyful, peaceful Eid al-Fitr filled with health and happiness!", cta: "Book service", wa: "Hello Clean&Go Berlin, Eid Mubarak! I would like to book a cleaning appointment." }
    },
    kurban_pre: {
      theme: "fest", ico: "\uD83C\uDF19",
      de: { badge: "VOR DEM KURBAN BAYRAMI", text: "Rechtzeitig vor dem Opferfest: Teppiche, Polster & Wohnung frisch reinigen lassen \u2013 Abholung & Lieferung in ganz Berlin.", cta: "Termin sichern", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte noch vor dem Kurban Bayram\u0131 einen Reinigungstermin vereinbaren." },
      tr: { badge: "KURBAN BAYRAMI \u00D6NCES\u0130", text: "Bayram \u00F6ncesi hal\u0131, koltuk ve ev temizli\u011Fi i\u00E7in yo\u011Funluk ba\u015Flamadan Berlin randevunuzu ay\u0131rt\u0131n!", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, Kurban Bayram\u0131 \u00F6ncesi temizlik randevusu almak istiyorum." },
      en: { badge: "BEFORE EID AL-ADHA", text: "Fresh carpets, sofas & home before Eid al-Adha \u2013 reserve your Berlin pickup & delivery slot now.", cta: "Book pickup", wa: "Hello Clean&Go Berlin, I would like to book a cleaning slot before Eid al-Adha." }
    },
    kurban_day: {
      theme: "fest", ico: "\u2728",
      de: { badge: "KURBAN BAYRAMI \u00B7 BERLIN", text: "Clean&Go Berlin w\u00FCnscht Ihnen und Ihren Liebsten ein gesegnetes, friedvolles Kurban Bayram\u0131 (Opferfest)!", cta: "Termin anfragen", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte einen Reinigungstermin anfragen." },
      tr: { badge: "KURBAN BAYRAMINIZ M\u00DCBAREK OLSUN", text: "Clean&Go Berlin ailesi olarak sevdiklerinizle sa\u011Fl\u0131kl\u0131, huzurlu ve mutlu bir Kurban Bayram\u0131 dileriz!", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, iyi bayramlar! Temizlik randevusu almak istiyorum." },
      en: { badge: "EID AL-ADHA MUBARAK", text: "Clean&Go Berlin wishes you and your loved ones a blessed, joyful Eid al-Adha!", cta: "Book service", wa: "Hello Clean&Go Berlin, Eid Mubarak! I would like to schedule a cleaning." }
    },
    muttertag: {
      theme: "fest", ico: "\uD83D\uDC90",
      de: { badge: "MUTTERTAG IN BERLIN", text: "Zeit statt Putzstress schenken: Professionelle Teppich-, Polster- oder Wohnungsreinigung in ganz Berlin.", cta: "Jetzt anfragen", wa: "Hallo Clean&Go Berlin, ich interessiere mich f\u00FCr eine Reinigung zum Muttertag." },
      tr: { badge: "ANNELER G\u00DCN\u00DC \u00B7 BERL\u0130N", text: "Annenize temizlik yorgunlu\u011Fu yerine rahat bir g\u00FCn hediye edin: Berlin genelinde hal\u0131 ve koltuk temizli\u011Fi.", cta: "Teklif al", wa: "Merhaba Clean&Go Berlin, Anneler G\u00FCn\u00FC i\u00E7in temizlik hizmeti hakk\u0131nda bilgi almak istiyorum." },
      en: { badge: "MOTHER\u2019S DAY IN BERLIN", text: "Gift relaxation instead of chores: Professional carpet, upholstery & home cleaning across Berlin.", cta: "Request quote", wa: "Hello Clean&Go Berlin, I would like to inquire about a Mother's Day cleaning service." }
    },
    einschulung: {
      theme: "ferien", ico: "\uD83C\uDF92",
      de: { badge: "SCHULSTART IN BERLIN", text: "Frisch ins neue Schuljahr: Kinderzimmer-Teppiche, Spielteppiche, Kitas & Klassenr\u00E4ume hygienisch sauber reinigen lassen.", cta: "Termin sichern", wa: "Hallo Clean&Go Berlin, wir m\u00F6chten zum Schulstart Teppiche / R\u00E4ume reinigen lassen." },
      tr: { badge: "BERL\u0130N OKUL D\u00D6NEM\u0130", text: "Yeni e\u011Fitim y\u0131l\u0131na hijyenik ba\u015Flang\u0131\u00E7: \u00C7ocuk odas\u0131 hal\u0131lar\u0131, kre\u015Fler ve okullar i\u00E7in derin temizlik.", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, okul d\u00F6nemi ba\u015Flang\u0131c\u0131 i\u00E7in temizlik randevusu almak istiyorum." },
      en: { badge: "BACK TO SCHOOL BERLIN", text: "Start the school year hygienically clean: Kids\u2019 rugs, daycares & classrooms deep-cleaned across Berlin.", cta: "Book now", wa: "Hello Clean&Go Berlin, we would like to book a back-to-school cleaning in Berlin." }
    },
    ferien_pre: {
      theme: "ferien", ico: "\uD83E\uDDF8",
      de: { badge: "SCHULFERIEN & KITA-SCHLIESSZEIT", text: "Ferien in Berlin stehen an: Jetzt f\u00FCr Kitas & Schulen Spielteppiche & R\u00E4ume ohne laufenden Betrieb planen \u2013 und f\u00FCr Familien bequeme Urlaubs-Abholung!", cta: "Ferien-Termin", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte f\u00FCr die Berliner Schulferien / Kita-Schlie\u00DFzeit einen Reinigungstermin anfragen." },
      tr: { badge: "BERL\u0130N OKUL TAT\u0130L\u0130 & KRE\u015ELER", text: "Tatil yakla\u015F\u0131yor: Kre\u015F ve okullar i\u00E7in kapal\u0131 d\u00F6nem derin temizli\u011Fi, aileler i\u00E7in tatil \u00F6ncesi hal\u0131 al\u0131m\u0131n\u0131 \u015Fimdiden planlay\u0131n!", cta: "Tatil randevusu", wa: "Merhaba Clean&Go Berlin, Berlin okul tatili / kre\u015F kapan\u0131\u015F d\u00F6nemi i\u00E7in temizlik randevusu almak istiyorum." },
      en: { badge: "BERLIN SCHOOL HOLIDAYS & DAYCARES", text: "School holidays coming up: Ideal time for daycare & school deep-cleaning while closed \u2013 plus convenient vacation rug pickup for families!", cta: "Book holiday slot", wa: "Hello Clean&Go Berlin, I would like to book a cleaning slot during the Berlin school holidays." }
    },
    ferien_now: {
      theme: "ferien", ico: "\uD83C\uDFEB",
      de: { badge: "BERLINER FERIENZEIT \u00B7 KITAS & FAMILIEN", text: "Kitas & Schulen nutzen die Schlie\u00DFzeit f\u00FCr hygienische Spielteppich- & Grundreinigung \u2013 Familien lassen Teppiche bequem w\u00E4hrend der Ferien waschen.", cta: "Jetzt anfragen", wa: "Hallo Clean&Go Berlin, wir m\u00F6chten w\u00E4hrend der Berliner Ferien eine Teppich-/Kita-Reinigung buchen." },
      tr: { badge: "BERL\u0130N TAT\u0130L D\u00D6NEM\u0130 \u00B7 KRE\u015E & A\u0130LE", text: "Kre\u015F ve okullar i\u00E7in bo\u015F d\u00F6nemde derin temizlik, tatildeki aileler i\u00E7in kap\u0131dan al\u0131m & teslimat hal\u0131 y\u0131kama!", cta: "Hemen sor", wa: "Merhaba Clean&Go Berlin, tatil d\u00F6neminde hal\u0131 veya kre\u015F temizli\u011Fi i\u00E7in bilgi almak istiyorum." },
      en: { badge: "BERLIN HOLIDAYS \u00B7 DAYCARES & FAMILIES", text: "Quiet closed days are ideal for hygienic daycare & school rug cleaning \u2013 families enjoy stress-free pickup while away.", cta: "Inquire now", wa: "Hello Clean&Go Berlin, we would like to schedule a holiday carpet or daycare cleaning." }
    },
    winter: {
      theme: "season", ico: "\u2744\uFE0F",
      de: { badge: "TEPPICHREINIGUNG BERLIN", text: "Auch im Winter holen wir Ihre Teppiche in ganz Berlin genauso schnell & zuverl\u00E4ssig ab und liefern sie dank Profi-Trocknung strahlend sauber zur\u00FCck \u2013 genau wie im Sommer!", cta: "Abholung anfragen", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte eine Teppichreinigung mit Abholung & Lieferung in Berlin anfragen." },
      tr: { badge: "HALI YIKAMA \u00B7 BERL\u0130N", text: "K\u0131\u015F aylar\u0131nda da hal\u0131lar\u0131n\u0131z\u0131 Berlin genelinde yaz\u0131n oldu\u011Fu gibi ayn\u0131 h\u0131z ve g\u00FCvenle kap\u0131n\u0131zdan al\u0131yor, profesyonel kurutma ile tertemiz teslim ediyoruz!", cta: "Al\u0131m talep et", wa: "Merhaba Clean&Go Berlin, Berlin'de hal\u0131 y\u0131kama al\u0131m ve teslimat randevusu almak istiyorum." },
      en: { badge: "CARPET CLEANING \u00B7 BERLIN", text: "Even in winter, we pick up your carpets across Berlin just as fast and reliably and return them hygienically clean & dry \u2013 just like in summer!", cta: "Book pickup", wa: "Hello Clean&Go Berlin, I would like to book carpet cleaning with pickup & delivery in Berlin." }
    },
    fruehling: {
      theme: "season", ico: "\uD83C\uDF38",
      de: { badge: "FR\u00DCHJAHRSPUTZ BERLIN", text: "Pollen, Hausstaub & Wintergrau raus: Teppich- & Polster-Tiefenw\u00E4sche, streifenfreie Fenster & Gartenpflege aus einer Hand.", cta: "Termin sichern", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte einen Fr\u00FChjahrsputz / eine Teppich- & Polsterreinigung anfragen." },
      tr: { badge: "BAHAR TEM\u0130ZL\u0130\u011E\u0130 \u00B7 BERL\u0130N", text: "Polen ve k\u0131\u015F tozuna son: Hal\u0131 ve koltuk derin y\u0131kama, cam temizli\u011Fi ve bah\u00E7e bak\u0131m\u0131 tek elden.", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, bahar temizli\u011Fi / hal\u0131 ve koltuk y\u0131kama i\u00E7in randevu almak istiyorum." },
      en: { badge: "SPRING REFRESH \u00B7 BERLIN", text: "Clear out pollen & winter dust: Deep carpet & upholstery washing, window cleaning & garden care from one team.", cta: "Book now", wa: "Hello Clean&Go Berlin, I would like to book a spring carpet/upholstery cleaning." }
    },
    sommer: {
      theme: "season", ico: "\u2600\uFE0F",
      de: { badge: "SOMMER-FRISCHE BERLIN", text: "Schnelle Trocknung & frischer Duft: Teppiche, Polster & Zebra-Rollos bequem vor oder w\u00E4hrend Ihres Urlaubs reinigen lassen.", cta: "Abholung planen", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte eine Sommer-Reinigung f\u00FCr Teppiche/Polster/Rollos anfragen." },
      tr: { badge: "YAZ FERAHLI\u011EI \u00B7 BERL\u0130N", text: "H\u0131zl\u0131 kurutma ve taze ferahl\u0131k: Hal\u0131lar\u0131n\u0131z\u0131, koltuklar\u0131n\u0131z\u0131 ve zebra perdelerinizi tatil \u00F6ncesi veya s\u0131ras\u0131nda y\u0131kat\u0131n.", cta: "Al\u0131m planla", wa: "Merhaba Clean&Go Berlin, yaz d\u00F6nemi hal\u0131/koltuk/zebra perde temizli\u011Fi i\u00E7in bilgi almak istiyorum." },
      en: { badge: "SUMMER FRESH \u00B7 BERLIN", text: "Fast drying & crisp freshness: Have rugs, sofas & zebra blinds deep-cleaned before or during your summer trip.", cta: "Plan pickup", wa: "Hello Clean&Go Berlin, I would like to plan a summer cleaning pickup." }
    },
    herbst: {
      theme: "season", ico: "\uD83C\uDF42",
      de: { badge: "HERBST & HEIZSAISON BERLIN", text: "Vor dem Heizen Hausstaub & Milben aus Teppichen und Polstern entfernen \u2013 f\u00FCr Allergiker, Familien, Kitas & B\u00FCros.", cta: "Termin sichern", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte vor der Heizsaison Teppiche/Polster reinigen lassen." },
      tr: { badge: "SONBAHAR BAKIMI \u00B7 BERL\u0130N", text: "Kalorifer sezonu \u00F6ncesi hal\u0131 ve koltuklardaki toz ve akarlar\u0131 derinlemesine temizletin \u2013 evler, kre\u015Fler ve ofisler i\u00E7in.", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, sonbahar / k\u0131\u015F \u00F6ncesi hal\u0131 ve koltuk temizli\u011Fi i\u00E7in randevu almak istiyorum." },
      en: { badge: "AUTUMN CARE \u00B7 BERLIN", text: "Remove dust & allergens from rugs and sofas before heating season starts \u2013 ideal for homes, daycares & offices.", cta: "Book now", wa: "Hello Clean&Go Berlin, I would like to schedule an autumn carpet/upholstery cleaning." }
    }
  };

  /* Kalender fuer Kultur-Tage (2027-2029) & Berliner Schulferien (2027 + Automatik 2028+) */
  function resolveActiveBanner(){
    var qs = "";
    try { qs = String(location.search || ""); } catch (_) {}
    var forcedM = qs.match(/[?&](?:saison|season)=([a-z_]+)/i);
    if (forcedM) {
      var f = forcedM[1].toLowerCase();
      if (f === "ferien") return { id: "ferien_now", item: ITEMS.ferien_now };
      if (f === "ramazan") return { id: "ramazan_day", item: ITEMS.ramazan_day };
      if (f === "kurban") return { id: "kurban_day", item: ITEMS.kurban_day };
      if (ITEMS[f]) return { id: f, item: ITEMS[f] };
    }

    var td = getBerlinToday();
    var now = uDate(td.y, td.m, td.d);
    var y = td.y;

    /* STUFE 1: Kultur- & Familientage (Ramazan/Kurban Bayram, Muttertag, Einschulung) */
    var BAYRAM = {
      2027: { rS: [3, 9],  rE: [3, 11], kS: [5, 16], kE: [5, 19], schS: [8, 21], schE: [8, 30] },
      2028: { rS: [2, 26], rE: [2, 28], kS: [5, 5],  kE: [5, 8],  schS: [8, 19], schE: [8, 28] },
      2029: { rS: [2, 14], rE: [2, 16], kS: [4, 24], kE: [4, 27], schS: [8, 25], schE: [9, 3] }
    };
    var b = BAYRAM[y];
    if (b) {
      var rStart = uDate(y, b.rS[0], b.rS[1]), rEnd = uDate(y, b.rE[0], b.rE[1]);
      var kStart = uDate(y, b.kS[0], b.kS[1]), kEnd = uDate(y, b.kE[0], b.kE[1]);
      if (now >= rStart && now <= rEnd) return { id: "ramazan_day", item: ITEMS.ramazan_day };
      if (now >= addDays(rStart, -12) && now < rStart) return { id: "ramazan_pre", item: ITEMS.ramazan_pre };
      if (now >= kStart && now <= kEnd) return { id: "kurban_day", item: ITEMS.kurban_day };
      if (now >= addDays(kStart, -11) && now < kStart) return { id: "kurban_pre", item: ITEMS.kurban_pre };
      var sStart = uDate(y, b.schS[0], b.schS[1]), sEnd = uDate(y, b.schE[0], b.schE[1]);
      if (now >= sStart && now <= sEnd) return { id: "einschulung", item: ITEMS.einschulung };
    }

    var mDay = getMothersDayUtc(y);
    if (now >= addDays(mDay, -4) && now <= mDay) return { id: "muttertag", item: ITEMS.muttertag };

    /* STUFE 2: Berliner Schulferien & Kita-Schliesszeiten (+10 Tage Vorlauf) */
    var FERIEN_BY_YEAR = {
      2027: [
        [uDate(2027, 2, 1),  uDate(2027, 2, 6)],   /* Winterferien Berlin 2027 */
        [uDate(2027, 3, 22), uDate(2027, 4, 2)],   /* Osterferien Berlin 2027 */
        [uDate(2027, 7, 1),  uDate(2027, 8, 14)],  /* Sommerferien Berlin 2027 */
        [uDate(2027, 10, 11),uDate(2027, 10, 23)]  /* Herbstferien Berlin 2027 */
      ],
      2028: [
        [uDate(2028, 1, 31), uDate(2028, 2, 5)],
        [uDate(2028, 4, 10), uDate(2028, 4, 22)],
        [uDate(2028, 7, 6),  uDate(2028, 8, 19)],
        [uDate(2028, 10, 2), uDate(2028, 10, 14)]
      ]
    };
    var ferienList = FERIEN_BY_YEAR[y] || [
      [uDate(y, 2, 1),  uDate(y, 2, 6)],
      [uDate(y, 4, 1),  uDate(y, 4, 14)],
      [uDate(y, 7, 5),  uDate(y, 8, 18)],
      [uDate(y, 10, 12),uDate(y, 10, 24)]
    ];
    for (var i = 0; i < ferienList.length; i++) {
      var fs = ferienList[i][0], fe = ferienList[i][1];
      if (now >= fs && now <= fe) return { id: "ferien_now", item: ITEMS.ferien_now };
      if (now >= addDays(fs, -10) && now < fs) return { id: "ferien_pre", item: ITEMS.ferien_pre };
    }

    /* STUFE 3: Ruhige saisonale Praxis-Info fuer alle normalen Tage dazwischen */
    if (td.m <= 2 || td.m === 12) return { id: "winter", item: ITEMS.winter };
    if (td.m >= 3 && td.m <= 5)   return { id: "fruehling", item: ITEMS.fruehling };
    if (td.m >= 6 && td.m <= 8)   return { id: "sommer", item: ITEMS.sommer };
    return { id: "herbst", item: ITEMS.herbst };
  }

  /* Prueft, ob einer der 10 offiziellen Berliner Feiertage aus modules-bundle aktiv sichtbar ist */
  function isOfficialHolidayActive(){
    var ids = ["cgBerlinHolidayTopBar", "cgBerlinHolidayBanner", "cgHolMiniTab"];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (!el) continue;
      var cs = window.getComputedStyle(el);
      if (cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity || 1) > 0.05) return true;
    }
    return false;
  }

  function injectStyleOnce(){
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent =
      "#" + BAR_ID + "{position:relative;z-index:20;width:min(1180px,calc(100% - 24px));margin:10px auto 2px;padding:7px 11px;border-radius:13px;" +
      "display:flex;align-items:center;justify-content:space-between;gap:10px;box-sizing:border-box;font-family:inherit;" +
      "background:linear-gradient(135deg,rgba(240,249,255,.96),rgba(248,250,252,.96));border:1px solid rgba(14,116,144,.28);color:#0f172a;" +
      "box-shadow:0 4px 14px rgba(15,23,42,.06);}" +
      "#" + BAR_ID + ".is-fest{background:linear-gradient(135deg,rgba(255,251,235,.98),rgba(254,243,199,.78));border-color:rgba(217,119,6,.42);}" +
      "#" + BAR_ID + ".is-ferien{background:linear-gradient(135deg,rgba(236,253,245,.97),rgba(224,242,254,.92));border-color:rgba(13,148,136,.36);}" +
      "html[data-theme='dark'] #" + BAR_ID + "{background:linear-gradient(135deg,rgba(15,23,42,.92),rgba(14,116,144,.20));border-color:rgba(92,200,223,.34);color:#f1f5f9;box-shadow:0 6px 18px rgba(0,0,0,.35);}" +
      "html[data-theme='dark'] #" + BAR_ID + ".is-fest{background:linear-gradient(135deg,rgba(30,27,18,.94),rgba(180,83,9,.22));border-color:rgba(245,158,11,.46);}" +
      "html[data-theme='dark'] #" + BAR_ID + ".is-ferien{background:linear-gradient(135deg,rgba(15,23,42,.94),rgba(13,148,136,.22));border-color:rgba(45,212,191,.38);}" +
      ".cg-v489-l{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto;}" +
      ".cg-v489-ico{font-size:15px;line-height:1;flex:0 0 auto;}" +
      ".cg-v489-badge{display:inline-flex;align-items:center;padding:2.5px 8px;border-radius:999px;font-size:10px;font-weight:900;letter-spacing:.03em;white-space:nowrap;flex:0 0 auto;background:#0e7490;color:#fff;}" +
      "#" + BAR_ID + ".is-fest .cg-v489-badge{background:#b45309;}" +
      "#" + BAR_ID + ".is-ferien .cg-v489-badge{background:#0f766e;}" +
      "html[data-theme='dark'] .cg-v489-badge{background:#2CA4BE;color:#0b1122;}" +
      "html[data-theme='dark'] #" + BAR_ID + ".is-fest .cg-v489-badge{background:#f59e0b;color:#1c1917;}" +
      "html[data-theme='dark'] #" + BAR_ID + ".is-ferien .cg-v489-badge{background:#2dd4bf;color:#042f2e;}" +
      ".cg-v489-txt{font-size:12px;font-weight:600;line-height:1.3;min-width:0;}" +
      ".cg-v489-r{display:flex;align-items:center;gap:6px;flex:0 0 auto;}" +
      ".cg-v489-cta{display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 11px;border-radius:999px;text-decoration:none;font-size:11.2px;font-weight:800;white-space:nowrap;background:#16a34a;color:#fff;box-shadow:0 2px 8px rgba(22,163,74,.25);}" +
      ".cg-v489-cta:hover{filter:brightness(1.06);}" +
      ".cg-v489-x{width:26px;height:26px;border-radius:999px;border:1px solid rgba(148,163,184,.38);background:transparent;color:inherit;font-size:12px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;opacity:.75;}" +
      ".cg-v489-x:hover{opacity:1;}" +
      "@media (max-width:768px){" +
        "#" + BAR_ID + "{width:calc(100% - 16px);margin:6px auto 2px;padding:7px 9px;flex-direction:column;align-items:stretch;gap:6px;border-radius:11px;}" +
        ".cg-v489-l{flex-wrap:wrap;gap:5px 7px;}" +
        ".cg-v489-txt{font-size:11.4px;flex:1 0 100%;}" +
        ".cg-v489-r{justify-content:space-between;}" +
        ".cg-v489-cta{flex:1 1 auto;justify-content:center;height:29px;}" +
      "}" +
      "html.cg-iphone-13-pro #" + BAR_ID + "{width:calc(100% - 14px);padding:6px 8px;}" +
      "html.cg-iphone-13-pro .cg-v489-txt{font-size:10.8px;}";
    (document.head || document.documentElement).appendChild(st);
  }

  function renderSeasonBar(){
    var existing = document.getElementById(BAR_ID);
    var forceParam = false;
    try { forceParam = /[?&](?:saison|season)=/i.test(location.search || ""); } catch (_) {}

    /* Falls offizieller Berliner Feiertag aktiv (und kein manueller Saison-Test) -> sauber ausblenden */
    if (!forceParam && isOfficialHolidayActive()) {
      if (existing) existing.remove();
      return;
    }

    var active = resolveActiveBanner();
    if (!active || !active.item) { if (existing) existing.remove(); return; }

    var td = getBerlinToday();
    var dayStamp = td.y + "-" + td.m + "-" + td.d + ":" + active.id;
    try {
      if (!forceParam && sessionStorage.getItem(DISMISS_KEY) === dayStamp) {
        if (existing) existing.remove();
        return;
      }
    } catch (_) {}

    var lang = detectLang();
    var dict = active.item[lang] || active.item.de;
    injectStyleOnce();

    var bar = existing;
    if (!bar) {
      bar = document.createElement("aside");
      bar.id = BAR_ID;
      bar.setAttribute("aria-label", "Clean&Go Berlin Saison- & Ferien-Info");
      var hdr = document.getElementById("cgHeader") || document.querySelector("header.site-header");
      if (hdr && hdr.parentNode) hdr.insertAdjacentElement("afterend", bar);
      else if (document.body) document.body.insertBefore(bar, document.body.firstChild);
    }

    var sig = lang + "|" + active.id;
    if (bar.getAttribute("data-sig") === sig) return;
    bar.setAttribute("data-sig", sig);
    bar.className = "is-" + (active.item.theme || "season");

    var waHref = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(dict.wa || dict.text);
    bar.innerHTML =
      '<div class="cg-v489-l">' +
        '<span class="cg-v489-ico" aria-hidden="true">' + active.item.ico + '</span>' +
        '<span class="cg-v489-badge">' + esc(dict.badge) + '</span>' +
        '<span class="cg-v489-txt">' + esc(dict.text) + '</span>' +
      '</div>' +
      '<div class="cg-v489-r">' +
        '<a class="cg-v489-cta" href="' + esc(waHref) + '" target="_blank" rel="noopener">\uD83D\uDCAC ' + esc(dict.cta) + '</a>' +
        '<button type="button" class="cg-v489-x" aria-label="Schlie\u00DFen">\u2715</button>' +
      '</div>';

    var xBtn = bar.querySelector(".cg-v489-x");
    if (xBtn) {
      xBtn.addEventListener("click", function(){
        try { sessionStorage.setItem(DISMISS_KEY, dayStamp); } catch (_) {}
        bar.remove();
      });
    }
  }

  function boot(){
    renderSeasonBar();
    /* Nach dem Laden des Feiertags-Moduls nochmal kurz pruefen (0 Ueberlappung!) */
    setTimeout(renderSeasonBar, 650);
    setTimeout(renderSeasonBar, 1800);
  }

  /* Sprachwechsel sofort uebernehmen */
  try {
    new MutationObserver(function(){ renderSeasonBar(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-lang"] });
  } catch (_) {}
  document.addEventListener("click", function(e){
    if (e.target && e.target.closest && e.target.closest("[data-lang], [data-set-lang], .lang-btn, .cg-lang-btn")) {
      setTimeout(renderSeasonBar, 80);
    }
  }, { passive: true });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();