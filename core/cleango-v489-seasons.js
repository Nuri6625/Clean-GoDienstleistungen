/* Clean&Go Berlin - v496 Jahres-/Ferien-Leiste (Desktop-Einzeiler + Mobil-Ticker-Abstand) & Globaler WhatsApp-SVG-Fix
   - Desktop (>= 769px): garantiert einzeilig, kompakt & edel
   - Mobil (<= 768px): prueft Position des schwebenden LIVE+-Tickers -> 0 Ueberlappung beim Erststart!
   - Globaler WhatsApp-Symbol-Fix: ersetzt das Wolkensymbol (💬) selbstheilend durch echtes WhatsApp-SVG */
(function(){
  "use strict";
  if (window.__cgV489SeasonsInit) return;
  window.__cgV489SeasonsInit = true;

  var WA_NUMBER   = "4917687450322";
  var DISMISS_KEY = "cg_v489_season_dismissed_v1";
  var STYLE_ID    = "cgV489SeasonStyle";
  var BAR_ID      = "cgV489SeasonBar";

  var WA_SVG = '<svg class="cg-wa-svg-v496" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.83-.12-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.2-4.96-4.39-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.45.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.56.34.07.12.07.7-.17 1.38z"/></svg>';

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

  function getMothersDayUtc(year){
    var may1 = new Date(Date.UTC(year, 4, 1));
    var dow = may1.getUTCDay();
    var firstSun = (dow === 0) ? 1 : (8 - dow);
    return uDate(year, 5, firstSun + 7);
  }

  /* Kompakte, praegnante Texte (passen auf Desktop sauber auf 1 Zeile!) */
  var ITEMS = {
    ramazan_pre: {
      theme: "fest", ico: "\uD83C\uDF19",
      de: { badge: "VOR DEM RAMAZAN BAYRAMI", text: "Vor dem Fest Teppiche & Polster hygienisch tiefenreinigen lassen \u2013 jetzt Abholtermin sichern!", cta: "Termin sichern", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte noch vor dem Ramazan Bayram\u0131 einen Termin f\u00FCr Teppich-/Polsterreinigung anfragen." },
      tr: { badge: "RAMAZAN BAYRAMI \u00D6NCES\u0130", text: "Bayrama tertemiz hal\u0131 ve koltuklarla girin \u2013 Berlin al\u0131m & teslimat randevunuzu \u015Fimdiden ay\u0131rt\u0131n!", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, Ramazan Bayram\u0131 \u00F6ncesi hal\u0131/koltuk y\u0131kama randevusu almak istiyorum." },
      en: { badge: "BEFORE EID AL-FITR", text: "Get carpets & upholstery deep-cleaned before Eid \u2013 reserve your Berlin pickup slot in time!", cta: "Book pickup", wa: "Hello Clean&Go Berlin, I would like to book carpet/upholstery cleaning before Eid." }
    },
    ramazan_day: {
      theme: "fest", ico: "\u2728",
      de: { badge: "RAMAZAN BAYRAMI \u00B7 BERLIN", text: "Clean&Go Berlin w\u00FCnscht Ihnen und Ihrer Familie ein frohes, gesegnetes Ramazan Bayram\u0131 voller Gesundheit!", cta: "Wunschtermin", wa: "Hallo Clean&Go Berlin, frohes Fest! Ich m\u00F6chte einen Reinigungstermin nach den Feiertagen anfragen." },
      tr: { badge: "RAMAZAN BAYRAMINIZ M\u00DCBAREK OLSUN", text: "Clean&Go Berlin olarak size ve ailenize sa\u011Fl\u0131k, huzur ve bereket dolu mutlu bayramlar dileriz!", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, iyi bayramlar! Bayram sonras\u0131 i\u00E7in temizlik randevusu almak istiyorum." },
      en: { badge: "EID MUBARAK \u00B7 BERLIN", text: "Clean&Go Berlin wishes you and your family a joyful, peaceful Eid al-Fitr filled with health!", cta: "Book service", wa: "Hello Clean&Go Berlin, Eid Mubarak! I would like to book a cleaning appointment." }
    },
    kurban_pre: {
      theme: "fest", ico: "\uD83C\uDF19",
      de: { badge: "VOR DEM KURBAN BAYRAMI", text: "Rechtzeitig vor dem Opferfest: Teppiche & Polster frisch reinigen lassen \u2013 Abholung & Lieferung in Berlin.", cta: "Termin sichern", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte noch vor dem Kurban Bayram\u0131 einen Reinigungstermin vereinbaren." },
      tr: { badge: "KURBAN BAYRAMI \u00D6NCES\u0130", text: "Bayram \u00F6ncesi hal\u0131 ve koltuk temizli\u011Fi i\u00E7in yo\u011Funluk ba\u015Flamadan Berlin randevunuzu ay\u0131rt\u0131n!", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, Kurban Bayram\u0131 \u00F6ncesi temizlik randevusu almak istiyorum." },
      en: { badge: "BEFORE EID AL-ADHA", text: "Fresh carpets & sofas before Eid al-Adha \u2013 reserve your Berlin pickup & delivery slot now.", cta: "Book pickup", wa: "Hello Clean&Go Berlin, I would like to book a cleaning slot before Eid al-Adha." }
    },
    kurban_day: {
      theme: "fest", ico: "\u2728",
      de: { badge: "KURBAN BAYRAMI \u00B7 BERLIN", text: "Clean&Go Berlin w\u00FCnscht Ihnen und Ihren Liebsten ein gesegnetes, friedvolles Kurban Bayram\u0131!", cta: "Termin anfragen", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte einen Reinigungstermin anfragen." },
      tr: { badge: "KURBAN BAYRAMINIZ M\u00DCBAREK OLSUN", text: "Clean&Go Berlin ailesi olarak sevdiklerinizle sa\u011Fl\u0131kl\u0131, huzurlu ve mutlu bir Kurban Bayram\u0131 dileriz!", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, iyi bayramlar! Temizlik randevusu almak istiyorum." },
      en: { badge: "EID AL-ADHA MUBARAK", text: "Clean&Go Berlin wishes you and your loved ones a blessed, joyful Eid al-Adha!", cta: "Book service", wa: "Hello Clean&Go Berlin, Eid Mubarak! I would like to schedule a cleaning." }
    },
    muttertag: {
      theme: "fest", ico: "\uD83D\uDC90",
      de: { badge: "MUTTERTAG IN BERLIN", text: "Zeit statt Putzstress schenken: Professionelle Teppich-, Polster- & Wohnungsreinigung in ganz Berlin.", cta: "Jetzt anfragen", wa: "Hallo Clean&Go Berlin, ich interessiere mich f\u00FCr eine Reinigung zum Muttertag." },
      tr: { badge: "ANNELER G\u00DCN\u00DC \u00B7 BERL\u0130N", text: "Annenize temizlik yorgunlu\u011Fu yerine rahat bir g\u00FCn hediye edin: Berlin genelinde hal\u0131 ve koltuk temizli\u011Fi.", cta: "Teklif al", wa: "Merhaba Clean&Go Berlin, Anneler G\u00FCn\u00FC i\u00E7in temizlik hizmeti hakk\u0131nda bilgi almak istiyorum." },
      en: { badge: "MOTHER\u2019S DAY IN BERLIN", text: "Gift relaxation instead of chores: Professional carpet, upholstery & home cleaning across Berlin.", cta: "Request quote", wa: "Hello Clean&Go Berlin, I would like to inquire about a Mother's Day cleaning service." }
    },
    einschulung: {
      theme: "ferien", ico: "\uD83C\uDF92",
      de: { badge: "SCHULSTART IN BERLIN", text: "Frisch ins neue Schuljahr: Kinderzimmer-Teppiche, Kitas & Klassenr\u00E4ume hygienisch tiefenreinigen lassen.", cta: "Termin sichern", wa: "Hallo Clean&Go Berlin, wir m\u00F6chten zum Schulstart Teppiche / R\u00E4ume reinigen lassen." },
      tr: { badge: "BERL\u0130N OKUL D\u00D6NEM\u0130", text: "Yeni e\u011Fitim y\u0131l\u0131na hijyenik ba\u015Flang\u0131\u00E7: \u00C7ocuk odas\u0131 hal\u0131lar\u0131, kre\u015Fler ve okullar i\u00E7in derin temizlik.", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, okul d\u00F6nemi ba\u015Flang\u0131c\u0131 i\u00E7in temizlik randevusu almak istiyorum." },
      en: { badge: "BACK TO SCHOOL BERLIN", text: "Start the school year hygienically clean: Kids\u2019 rugs, daycares & classrooms deep-cleaned across Berlin.", cta: "Book now", wa: "Hello Clean&Go Berlin, we would like to book a back-to-school cleaning in Berlin." }
    },
    ferien_pre: {
      theme: "ferien", ico: "\uD83E\uDDF8",
      de: { badge: "SCHULFERIEN & KITAS", text: "Ferien stehen an: Spielteppiche & Kita-R\u00E4ume in der Schlie\u00DFzeit reinigen \u2013 f\u00FCr Familien bequeme Urlaubs-Abholung!", cta: "Ferien-Termin", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte f\u00FCr die Berliner Schulferien / Kita-Schlie\u00DFzeit einen Reinigungstermin anfragen." },
      tr: { badge: "OKUL TAT\u0130L\u0130 & KRE\u015ELER", text: "Tatil yakla\u015F\u0131yor: Kre\u015F ve okullar i\u00E7in kapal\u0131 d\u00F6nem temizli\u011Fi, aileler i\u00E7in tatil \u00F6ncesi hal\u0131 al\u0131m\u0131!", cta: "Tatil randevusu", wa: "Merhaba Clean&Go Berlin, Berlin okul tatili / kre\u015F kapan\u0131\u015F d\u00F6nemi i\u00E7in temizlik randevusu almak istiyorum." },
      en: { badge: "SCHOOL HOLIDAYS & DAYCARES", text: "School holidays ahead: Ideal for daycare & school deep-cleaning while closed \u2013 plus vacation rug pickup!", cta: "Book slot", wa: "Hello Clean&Go Berlin, I would like to book a cleaning slot during the Berlin school holidays." }
    },
    ferien_now: {
      theme: "ferien", ico: "\uD83C\uDFEB",
      de: { badge: "FERIENZEIT \u00B7 KITAS & FAMILIEN", text: "Kitas nutzen die Schlie\u00DFzeit f\u00FCr Spielteppich- & Grundreinigung \u2013 Familien lassen Teppiche im Urlaub waschen!", cta: "Jetzt anfragen", wa: "Hallo Clean&Go Berlin, wir m\u00F6chten w\u00E4hrend der Berliner Ferien eine Teppich-/Kita-Reinigung buchen." },
      tr: { badge: "TAT\u0130L D\u00D6NEM\u0130 \u00B7 KRE\u015E & A\u0130LE", text: "Kre\u015Fler i\u00E7in bo\u015F d\u00F6nemde derin temizlik, tatildeki aileler i\u00E7in kap\u0131dan al\u0131m & teslimat hal\u0131 y\u0131kama!", cta: "Hemen sor", wa: "Merhaba Clean&Go Berlin, tatil d\u00F6neminde hal\u0131 veya kre\u015F temizli\u011Fi i\u00E7in bilgi almak istiyorum." },
      en: { badge: "HOLIDAYS \u00B7 DAYCARES & FAMILIES", text: "Closed days are ideal for hygienic daycare rug cleaning \u2013 families enjoy stress-free pickup while away!", cta: "Inquire now", wa: "Hello Clean&Go Berlin, we would like to schedule a holiday carpet or daycare cleaning." }
    },
    winter: {
      theme: "season", ico: "\u2744\uFE0F",
      de: { badge: "TEPPICHREINIGUNG BERLIN", text: "Auch im Winter holen & liefern wir Ihre Teppiche so schnell wie im Sommer \u2013 dank Profi-Trocknung strahlend sauber!", cta: "Abholung anfragen", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte eine Teppichreinigung mit Abholung & Lieferung in Berlin anfragen." },
      tr: { badge: "HALI YIKAMA \u00B7 BERL\u0130N", text: "K\u0131\u015F\u0131n da hal\u0131lar\u0131n\u0131z\u0131 yaz\u0131n oldu\u011Fu gibi h\u0131zla al\u0131yor, profesyonel kurutma ile tertemiz teslim ediyoruz!", cta: "Al\u0131m talep et", wa: "Merhaba Clean&Go Berlin, Berlin'de hal\u0131 y\u0131kama al\u0131m ve teslimat randevusu almak istiyorum." },
      en: { badge: "CARPET CLEANING \u00B7 BERLIN", text: "Even in winter, we pick up & return your carpets across Berlin just as fast and spotless as in summer!", cta: "Book pickup", wa: "Hello Clean&Go Berlin, I would like to book carpet cleaning with pickup & delivery in Berlin." }
    },
    fruehling: {
      theme: "season", ico: "\uD83C\uDF38",
      de: { badge: "FR\u00DCHJAHRSPUTZ BERLIN", text: "Pollen & Hausstaub raus: Teppich- & Polster-Tiefenw\u00E4sche, Fenster & Gartenpflege aus einer Hand.", cta: "Termin sichern", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte einen Fr\u00FChjahrsputz / eine Teppich- & Polsterreinigung anfragen." },
      tr: { badge: "BAHAR TEM\u0130ZL\u0130\u011E\u0130 \u00B7 BERL\u0130N", text: "Polen ve k\u0131\u015F tozuna son: Hal\u0131 & koltuk derin y\u0131kama, cam temizli\u011Fi ve bah\u00E7e bak\u0131m\u0131 tek elden.", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, bahar temizli\u011Fi / hal\u0131 ve koltuk y\u0131kama i\u00E7in randevu almak istiyorum." },
      en: { badge: "SPRING REFRESH \u00B7 BERLIN", text: "Clear out pollen & winter dust: Deep carpet & upholstery washing, windows & garden care in Berlin.", cta: "Book now", wa: "Hello Clean&Go Berlin, I would like to book a spring carpet/upholstery cleaning." }
    },
    sommer: {
      theme: "season", ico: "\u2600\uFE0F",
      de: { badge: "SOMMER-FRISCHE BERLIN", text: "Schnelle Trocknung & frischer Duft: Teppiche, Polster & Zebra-Rollos bequem vor oder im Urlaub reinigen.", cta: "Abholung planen", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte eine Sommer-Reinigung f\u00FCr Teppiche/Polster/Rollos anfragen." },
      tr: { badge: "YAZ FERAHLI\u011EI \u00B7 BERL\u0130N", text: "H\u0131zl\u0131 kurutma ve ferahl\u0131k: Hal\u0131, koltuk ve zebra perdelerinizi tatil \u00F6ncesi veya s\u0131ras\u0131nda y\u0131kat\u0131n.", cta: "Al\u0131m planla", wa: "Merhaba Clean&Go Berlin, yaz d\u00F6nemi hal\u0131/koltuk/zebra perde temizli\u011Fi i\u00E7in bilgi almak istiyorum." },
      en: { badge: "SUMMER FRESH \u00B7 BERLIN", text: "Fast drying & crisp freshness: Have rugs, sofas & zebra blinds deep-cleaned before or during your trip.", cta: "Plan pickup", wa: "Hello Clean&Go Berlin, I would like to plan a summer cleaning pickup." }
    },
    herbst: {
      theme: "season", ico: "\uD83C\uDF42",
      de: { badge: "HERBST & HEIZSAISON", text: "Vor dem Heizen Hausstaub & Milben aus Teppichen und Polstern entfernen \u2013 f\u00FCr Familien, Kitas & B\u00FCros.", cta: "Termin sichern", wa: "Hallo Clean&Go Berlin, ich m\u00F6chte vor der Heizsaison Teppiche/Polster reinigen lassen." },
      tr: { badge: "SONBAHAR BAKIMI \u00B7 BERL\u0130N", text: "Kalorifer sezonu \u00F6ncesi hal\u0131 ve koltuklardaki toz ve akarlar\u0131 temizletin \u2013 ev, kre\u015F ve ofisler i\u00E7in.", cta: "Randevu al", wa: "Merhaba Clean&Go Berlin, sonbahar / k\u0131\u015F \u00F6ncesi hal\u0131 ve koltuk temizli\u011Fi i\u00E7in randevu almak istiyorum." },
      en: { badge: "AUTUMN CARE \u00B7 BERLIN", text: "Remove dust & allergens from rugs and sofas before heating season \u2013 ideal for homes, daycares & offices.", cta: "Book now", wa: "Hello Clean&Go Berlin, I would like to schedule an autumn carpet/upholstery cleaning." }
    }
  };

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

    var FERIEN_BY_YEAR = {
      2027: [[uDate(2027,2,1),uDate(2027,2,6)],[uDate(2027,3,22),uDate(2027,4,2)],[uDate(2027,7,1),uDate(2027,8,14)],[uDate(2027,10,11),uDate(2027,10,23)]],
      2028: [[uDate(2028,1,31),uDate(2028,2,5)],[uDate(2028,4,10),uDate(2028,4,22)],[uDate(2028,7,6),uDate(2028,8,19)],[uDate(2028,10,2),uDate(2028,10,14)]]
    };
    var ferienList = FERIEN_BY_YEAR[y] || [[uDate(y,2,1),uDate(y,2,6)],[uDate(y,4,1),uDate(y,4,14)],[uDate(y,7,5),uDate(y,8,18)],[uDate(y,10,12),uDate(y,10,24)]];
    for (var i = 0; i < ferienList.length; i++) {
      var fs = ferienList[i][0], fe = ferienList[i][1];
      if (now >= fs && now <= fe) return { id: "ferien_now", item: ITEMS.ferien_now };
      if (now >= addDays(fs, -10) && now < fs) return { id: "ferien_pre", item: ITEMS.ferien_pre };
    }

    if (td.m <= 2 || td.m === 12) return { id: "winter", item: ITEMS.winter };
    if (td.m >= 3 && td.m <= 5)   return { id: "fruehling", item: ITEMS.fruehling };
    if (td.m >= 6 && td.m <= 8)   return { id: "sommer", item: ITEMS.sommer };
    return { id: "herbst", item: ITEMS.herbst };
  }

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
      ".cg-wa-svg-v496{display:inline-block!important;width:15px!important;height:15px!important;vertical-align:-2.5px!important;flex:0 0 15px!important;margin-right:5px!important;}" +
      "#" + BAR_ID + "{position:relative;z-index:18;width:min(1260px,calc(100% - 28px));margin:8px auto 2px;padding:6px 12px;border-radius:13px;" +
      "display:flex;align-items:center;justify-content:space-between;flex-wrap:nowrap;gap:10px;box-sizing:border-box;font-family:inherit;" +
      "background:linear-gradient(135deg,rgba(240,249,255,.96),rgba(248,250,252,.96));border:1px solid rgba(14,116,144,.28);color:#0f172a;" +
      "box-shadow:0 4px 14px rgba(15,23,42,.06);}" +
      "#" + BAR_ID + ".is-fest{background:linear-gradient(135deg,rgba(255,251,235,.98),rgba(254,243,199,.78));border-color:rgba(217,119,6,.42);}" +
      "#" + BAR_ID + ".is-ferien{background:linear-gradient(135deg,rgba(236,253,245,.97),rgba(224,242,254,.92));border-color:rgba(13,148,136,.36);}" +
      "html[data-theme='dark'] #" + BAR_ID + "{background:linear-gradient(135deg,rgba(15,23,42,.92),rgba(14,116,144,.20));border-color:rgba(92,200,223,.34);color:#f1f5f9;box-shadow:0 6px 18px rgba(0,0,0,.35);}" +
      "html[data-theme='dark'] #" + BAR_ID + ".is-fest{background:linear-gradient(135deg,rgba(30,27,18,.94),rgba(180,83,9,.22));border-color:rgba(245,158,11,.46);}" +
      "html[data-theme='dark'] #" + BAR_ID + ".is-ferien{background:linear-gradient(135deg,rgba(15,23,42,.94),rgba(13,148,136,.22));border-color:rgba(45,212,191,.38);}" +
      ".cg-v489-l{display:flex;align-items:center;flex-wrap:nowrap;gap:8px;min-width:0;flex:1 1 auto;overflow:hidden;}" +
      ".cg-v489-ico{font-size:15px;line-height:1;flex:0 0 auto;}" +
      ".cg-v489-badge{display:inline-flex;align-items:center;padding:2.5px 8px;border-radius:999px;font-size:9.8px;font-weight:900;letter-spacing:.03em;white-space:nowrap;flex:0 0 auto;background:#0e7490;color:#fff;}" +
      "#" + BAR_ID + ".is-fest .cg-v489-badge{background:#b45309;}" +
      "#" + BAR_ID + ".is-ferien .cg-v489-badge{background:#0f766e;}" +
      "html[data-theme='dark'] .cg-v489-badge{background:#2CA4BE;color:#0b1122;}" +
      "html[data-theme='dark'] #" + BAR_ID + ".is-fest .cg-v489-badge{background:#f59e0b;color:#1c1917;}" +
      "html[data-theme='dark'] #" + BAR_ID + ".is-ferien .cg-v489-badge{background:#2dd4bf;color:#042f2e;}" +
      ".cg-v489-txt{font-size:11.6px;font-weight:600;line-height:1.25;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}" +
      ".cg-v489-r{display:flex;align-items:center;gap:6px;flex:0 0 auto;}" +
      ".cg-v489-cta{display:inline-flex;align-items:center;justify-content:center;gap:0;height:28px;padding:0 11px;border-radius:999px;text-decoration:none;font-size:11.1px;font-weight:800;white-space:nowrap;background:#16a34a;color:#fff;box-shadow:0 2px 8px rgba(22,163,74,.25);}" +
      ".cg-v489-cta:hover{filter:brightness(1.06);}" +
      ".cg-v489-x{width:26px;height:26px;border-radius:999px;border:1px solid rgba(148,163,184,.38);background:transparent;color:inherit;font-size:12px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;opacity:.75;}" +
      ".cg-v489-x:hover{opacity:1;}" +
      "@media (min-width:769px) and (max-width:1380px){#" + BAR_ID + "{width:min(1120px,calc(100% - 140px));margin-left:auto;margin-right:auto;}}" +
      "@media (max-width:768px){" +
        "#" + BAR_ID + "{width:calc(100% - 16px);margin:46px auto 4px;padding:7px 9px;flex-direction:column;align-items:stretch;flex-wrap:wrap;gap:6px;border-radius:11px;}" +
        ".cg-v489-l{flex-wrap:wrap;gap:5px 7px;overflow:visible;}" +
        ".cg-v489-txt{font-size:11.3px;flex:1 0 100%;white-space:normal;overflow:visible;text-overflow:clip;line-height:1.32;}" +
        ".cg-v489-r{justify-content:space-between;}" +
        ".cg-v489-cta{flex:1 1 auto;justify-content:center;height:30px;}" +
      "}" +
      "html.cg-iphone-13-pro #" + BAR_ID + "{width:calc(100% - 14px);padding:6px 8px;}" +
      "html.cg-iphone-13-pro .cg-v489-txt{font-size:10.8px;}";
    (document.head || document.documentElement).appendChild(st);
  }

  /* Mobil: Dynamisch pruefen, ob #cgFloatingTicker / LIVE+-Tab oben schwebt -> nie ueberlappen! */
  function syncSeasonTickerClearance(){
    var bar = document.getElementById(BAR_ID);
    if (!bar) return;
    var isMob = (window.innerWidth || 1024) <= 768 || document.documentElement.classList.contains("cg-iphone-13-pro");
    if (!isMob) { bar.style.marginTop = ""; return; }

    var ft = document.getElementById("cgFloatingTicker") || document.getElementById("cgTickerBadge");
    if (!ft) { bar.style.marginTop = "8px"; return; }
    var cs = window.getComputedStyle(ft);
    if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity || 1) < 0.05) {
      bar.style.marginTop = "8px";
      return;
    }
    var fr = ft.getBoundingClientRect();
    var hdr = document.getElementById("cgHeader") || document.querySelector("header.site-header");
    var hr = hdr ? hdr.getBoundingClientRect() : { bottom: 0 };

    /* Wenn der LIVE+-Ticker im oberen Bereich (unter dem Header) sitzt, genuegend Platz lassen */
    if (fr.height > 4 && fr.top < (window.innerHeight || 800) * 0.45 && fr.bottom > hr.bottom - 6) {
      var need = Math.max(8, Math.ceil(fr.bottom - hr.bottom + 8));
      bar.style.marginTop = Math.min(86, need) + "px";
    } else {
      bar.style.marginTop = "8px";
    }
  }

  function renderSeasonBar(){
    var existing = document.getElementById(BAR_ID);
    var forceParam = false;
    try { forceParam = /[?&](?:saison|season)=/i.test(location.search || ""); } catch (_) {}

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
    if (bar.getAttribute("data-sig") !== sig) {
      bar.setAttribute("data-sig", sig);
      bar.className = "is-" + (active.item.theme || "season");

      var waHref = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(dict.wa || dict.text);
      bar.innerHTML =
        '<div class="cg-v489-l">' +
          '<span class="cg-v489-ico" aria-hidden="true">' + active.item.ico + '</span>' +
          '<span class="cg-v489-badge">' + esc(dict.badge) + '</span>' +
          '<span class="cg-v489-txt" title="' + esc(dict.text) + '">' + esc(dict.text) + '</span>' +
        '</div>' +
        '<div class="cg-v489-r">' +
          '<a class="cg-v489-cta" href="' + esc(waHref) + '" target="_blank" rel="noopener">' + WA_SVG + '<span>' + esc(dict.cta) + '</span></a>' +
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
    syncSeasonTickerClearance();
  }

  /* =========================================================================
     GLOBALER, SELBSTHEILENDER WHATSAPP-LOGO-FIX (ersetzt 💬 dauerhaft durch echtes WA-SVG!)
     ========================================================================= */
  var waFixScheduled = false;
  var BUBBLE_RX = /(?:\uD83D\uDCAC|\uD83D\uDDE8|\uD83D\uDD14?\uD83D\uDCAC)\uFE0F?\s*/g;

  function makeWaSvgNode(){
    var tpl = document.createElement("span");
    tpl.innerHTML = WA_SVG;
    return tpl.firstChild;
  }

  function fixWhatsAppEl(el){
    if (!el || el.nodeType !== 1) return;
    var txt = el.textContent || "";
    if (txt.indexOf("\uD83D\uDCAC") === -1 && txt.indexOf("\uD83D\uDDE8") === -1) return;

    var href = String(el.getAttribute("href") || "").toLowerCase();
    var cls  = String(el.className || "").toLowerCase();
    var id   = String(el.id || "").toLowerCase();
    var isWa = href.indexOf("wa.me") !== -1 || href.indexOf("whatsapp") !== -1 ||
               /whatsapp|wa\b|wamsg|omw/i.test(txt + " " + cls + " " + id);
    if (!isWa) return;

    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [], n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && (n.nodeValue.indexOf("\uD83D\uDCAC") !== -1 || n.nodeValue.indexOf("\uD83D\uDDE8") !== -1)) {
        nodes.push(n);
      }
    }
    if (!nodes.length) return;

    var hasSvgAlready = !!el.querySelector(".cg-wa-svg-v496, svg[data-wa-icon]");
    nodes.forEach(function(tn, idx){
      var val = tn.nodeValue;
      var cleaned = val.replace(BUBBLE_RX, "");
      if (idx === 0 && !hasSvgAlready && tn.parentNode) {
        tn.parentNode.insertBefore(makeWaSvgNode(), tn);
        hasSvgAlready = true;
      }
      tn.nodeValue = cleaned;
    });
  }

  function runWhatsAppSvgSweep(){
    waFixScheduled = false;
    injectStyleOnce();
    var list = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"], button, a');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.children.length > 4) continue;
      if ((el.textContent || "").indexOf("\uD83D\uDCAC") !== -1 || (el.textContent || "").indexOf("\uD83D\uDDE8") !== -1) {
        fixWhatsAppEl(el);
      }
    }
  }

  function scheduleWaSweep(){
    if (waFixScheduled) return;
    waFixScheduled = true;
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(runWhatsAppSvgSweep);
    else setTimeout(runWhatsAppSvgSweep, 20);
  }

  function boot(){
    renderSeasonBar();
    runWhatsAppSvgSweep();

    setTimeout(function(){ renderSeasonBar(); syncSeasonTickerClearance(); runWhatsAppSvgSweep(); }, 250);
    setTimeout(function(){ renderSeasonBar(); syncSeasonTickerClearance(); runWhatsAppSvgSweep(); }, 900);
    setTimeout(function(){ renderSeasonBar(); syncSeasonTickerClearance(); runWhatsAppSvgSweep(); }, 2000);

    var ft = document.getElementById("cgFloatingTicker");
    if (ft && typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){ setTimeout(syncSeasonTickerClearance, 40); }).observe(ft, { attributes: true, attributeFilter: ["class", "style"] });
    }
    window.addEventListener("resize", syncSeasonTickerClearance);

    /* Selbstheilender Observer: sobald irgendein Timer/Modal wieder 💬 schreibt -> sofort wieder WhatsApp-SVG! */
    if (typeof MutationObserver !== "undefined" && document.body) {
      new MutationObserver(function(muts){
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type === "characterData") {
            if (m.target && m.target.nodeValue && m.target.nodeValue.indexOf("\uD83D\uDCAC") !== -1) { scheduleWaSweep(); return; }
          } else if (m.addedNodes && m.addedNodes.length) {
            for (var j = 0; j < m.addedNodes.length; j++) {
              var nd = m.addedNodes[j];
              if (nd && nd.textContent && nd.textContent.indexOf("\uD83D\uDCAC") !== -1) { scheduleWaSweep(); return; }
            }
          }
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  try {
    new MutationObserver(function(){ renderSeasonBar(); scheduleWaSweep(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-lang"] });
  } catch (_) {}
  document.addEventListener("click", function(e){
    if (e.target && e.target.closest && e.target.closest("[data-lang], [data-set-lang], .lang-btn, .cg-lang-btn, #cgTickerMinBtn, #cgTickerBadge, [data-open-live], .status-pill")) {
      setTimeout(function(){ renderSeasonBar(); syncSeasonTickerClearance(); runWhatsAppSvgSweep(); }, 90);
    }
  }, { passive: true });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();