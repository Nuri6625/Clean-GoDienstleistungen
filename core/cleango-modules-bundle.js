/* Clean&Go Berlin - v404 Modules Bundle (mod-01 bis mod-06 | 1 HTTP-Request statt 6) */

;/* === MODULE: cleango-mod-01.js === */
(function(){
  try {
    /* =====================================================================
       A) SOFORT-THEME-WECHSEL OHNE NACHZIEHEN (0 ms VERSATZ)
       ===================================================================== */
    var snapTimer = 0;
    function triggerInstantThemeSnap(){
      var root = document.documentElement;
      root.classList.add('cg-theme-snap');
      void root.offsetWidth;
      if (snapTimer) clearTimeout(snapTimer);
      snapTimer = setTimeout(function(){
        snapTimer = 0;
        root.classList.remove('cg-theme-snap');
      }, 60);
    }

    document.addEventListener('click', function(e){
      var t = e.target;
      if (t && t.closest && t.closest('.theme-toggle, [id*="Theme" i], [data-theme-toggle]')) {
        triggerInstantThemeSnap();
      }
    }, true);

    /* =====================================================================
       B) RANDLOSES FAVICON IM BROWSER-TAB
       ===================================================================== */
    function initTransparentFavicon(){
      if (location.protocol === 'file:') return;
      var candidates = ['./assets/logo.png?v=427', './cleanandgo-icon-512.png?v=190', './cleanandgo-icon-192.png?v=190'];
      var idx = 0;
      function tryNext(){
        if (idx >= candidates.length) return;
        var img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = function(){
          try {
            var w = img.naturalWidth || 512, h = img.naturalHeight || 512;
            var c = document.createElement('canvas'); c.width = w; c.height = h;
            var ctx = c.getContext('2d', { willReadFrequently: true });
            ctx.drawImage(img, 0, 0, w, h);
            var id = ctx.getImageData(0, 0, w, h), d = id.data;
            var darkCnt = 0;
            var pts = [[w*0.12,h*0.12],[w*0.88,h*0.12],[w*0.12,h*0.88],[w*0.88,h*0.88]];
            for (var p = 0; p < pts.length; p++) {
              var k = (Math.floor(pts[p][1]) * w + Math.floor(pts[p][0])) * 4;
              if (d[k+3] > 180 && Math.max(d[k], d[k+1], d[k+2]) < 56) darkCnt++;
            }
            if (darkCnt > 0) {
              var total = w * h, vis = new Uint8Array(total), bg = new Uint8Array(total), q = new Int32Array(total);
              var qh = 0, qt = 0;
              function isBg(pos){
                var i = pos * 4;
                if (d[i+3] < 18) return true;
                var r = d[i], g = d[i+1], b = d[i+2];
                var mx = r > g ? (r > b ? r : b) : (g > b ? g : b);
                var mn = r < g ? (r < b ? r : b) : (g < b ? g : b);
                return mx < 64 && (mx - mn) < 36;
              }
              function seed(x, y){ var pos = y * w + x; if (!vis[pos] && isBg(pos)) { vis[pos] = 1; bg[pos] = 1; q[qt++] = pos; } }
              for (var x = 0; x < w; x++) { seed(x, 0); seed(x, h - 1); }
              for (var y = 0; y < h; y++) { seed(0, y); seed(w - 1, y); }
              while (qh < qt) {
                var cur = q[qh++], cx = cur % w, cy = (cur - cx) / w;
                if (cx > 0) { var n1 = cur - 1; if (!vis[n1] && isBg(n1)) { vis[n1] = 1; bg[n1] = 1; q[qt++] = n1; } }
                if (cx < w - 1) { var n2 = cur + 1; if (!vis[n2] && isBg(n2)) { vis[n2] = 1; bg[n2] = 1; q[qt++] = n2; } }
                if (cy > 0) { var n3 = cur - w; if (!vis[n3] && isBg(n3)) { vis[n3] = 1; bg[n3] = 1; q[qt++] = n3; } }
                if (cy < h - 1) { var n4 = cur + w; if (!vis[n4] && isBg(n4)) { vis[n4] = 1; bg[n4] = 1; q[qt++] = n4; } }
              }
              for (var pos = 0; pos < total; pos++) {
                var i4 = pos * 4;
                if (bg[pos]) { d[i4+3] = 0; continue; }
                if (d[i4+3] === 0) continue;
                var r2 = d[i4], g2 = d[i4+1], b2 = d[i4+2];
                var mx2 = r2 > g2 ? (r2 > b2 ? r2 : b2) : (g2 > b2 ? g2 : b2);
                var mn2 = r2 < g2 ? (r2 < b2 ? r2 : b2) : (g2 < b2 ? g2 : b2);
                var sig = mx2 + (mx2 - mn2) * 0.28;
                if (sig <= 30) d[i4+3] = 0;
                else if (sig < 82) {
                  var t = (sig - 30) / 52, sm = t * t * (3 - 2 * t);
                  d[i4+3] = Math.round(d[i4+3] * sm);
                }
              }
              ctx.putImageData(id, 0, 0);
            }
            var minX = w, minY = h, maxX = 0, maxY = 0;
            for (var yy = 0; yy < h; yy++) {
              for (var xx = 0; xx < w; xx++) {
                if (d[(yy * w + xx) * 4 + 3] > 24) {
                  if (xx < minX) minX = xx; if (xx > maxX) maxX = xx;
                  if (yy < minY) minY = yy; if (yy > maxY) maxY = yy;
                }
              }
            }
            if (maxX <= minX || maxY <= minY) return;
            var cw = maxX - minX + 1, ch = maxY - minY + 1, side = Math.max(cw, ch);
            var fc = document.createElement('canvas'); fc.width = 128; fc.height = 128;
            var fctx = fc.getContext('2d');
            var sc = 120 / side, fw = Math.round(cw * sc), fh = Math.round(ch * sc);
            fctx.drawImage(c, minX, minY, cw, ch, Math.round((128 - fw) / 2), Math.round((128 - fh) / 2), fw, fh);
            var favEl = document.getElementById('cgFavicon') || document.querySelector('link[rel*="icon"]');
            if (favEl) favEl.href = fc.toDataURL('image/png');
          } catch (e) {}
        };
        img.onerror = tryNext;
        img.src = candidates[idx++];
      }
      tryNext();
    }

    /* =====================================================================
       C) FOOTER-ZEITEN + COOKIE-BANNER + VIDEO-PAUSE
       ===================================================================== */
    var hoursEl = document.querySelector('[data-edit-id="footer-hours-val"]');
    function fixFooterHoursNbsp(){
      if (!hoursEl || !hoursEl.textContent) return;
      var cur = hoursEl.textContent;
      var fixed = cur
        .replace(/\b(Mo|Fr|Sa|Mon|Fri|Sat|Pzt|Cum|Cmt)\s+/g, "$1\u00A0")
        .replace(/\s+Uhr\b/g, "\u00A0Uhr");
      if (cur !== fixed) hoursEl.textContent = fixed;
    }

    var bar = document.getElementById('cgCookieBarV101');
    if (bar) {
      var KEY = 'cg_cookie_consent_v102';
      var prefsBox = document.getElementById('cgV101Prefs');
      var btnSettings = document.getElementById('cgV101BtnSettings');
      var btnNecessary = document.getElementById('cgV101BtnNecessary');
      var btnAcceptAll = document.getElementById('cgV101BtnAcceptAll');
      var chkComfort = document.getElementById('cgV101Comfort');
      var chkStats = document.getElementById('cgV101Stats');
      var copyEl = bar.querySelector('.cg-flow-ck-copy');
      var rTitles = bar.querySelectorAll('.cg-flow-ck-rtitle');
      var rDescs = bar.querySelectorAll('.cg-flow-ck-rdesc');
      var prefsOpen = false;
      var lastCkLang = '';
      var ckSwapTimer = 0;
      var ckGlowTimer = 0;

      var COOKIE_I18N = {
        de: {
          aria: 'Cookie-Einstellungen',
          footerBtn: 'Cookie-Einstellungen',
          copyStrong: 'Cookies:',
          copyRest: 'F\u00fcr beste Funktion & Komfort \u2013 frei w\u00e4hlbar.',
          btnOptions: 'Optionen',
          btnSave: 'Speichern',
          btnNecessary: 'Notwendig',
          btnAcceptAll: 'Alle akzeptieren',
          rows: [
            ['Technisch notwendig', 'Grundfunktionen, Sprache & Hell-/Dunkel-Modus.'],
            ['Komfort & Medien', 'Preisrechner-Auswahl & externe Inhalte.'],
            ['Statistik & Angebote', 'Hilft uns, unseren Service zu verbessern.']
          ]
        },
        tr: {
          aria: '\u00c7erez Ayarlar\u0131',
          footerBtn: '\u00c7erez Ayarlar\u0131',
          copyStrong: '\u00c7erezler:',
          copyRest: 'En iyi i\u015flev ve konfor i\u00e7in \u2013 \u00f6zg\u00fcrce se\u00e7ilebilir.',
          btnOptions: 'Se\u00e7enekler',
          btnSave: 'Kaydet',
          btnNecessary: 'Gerekli',
          btnAcceptAll: 'T\u00fcm\u00fcn\u00fc kabul et',
          rows: [
            ['Teknik olarak gerekli', 'Temel i\u015flevler, dil ve a\u00e7\u0131k/koyu mod.'],
            ['Konfor ve Medya', 'Fiyat hesaplay\u0131c\u0131 se\u00e7imi ve harici i\u00e7erikler.'],
            ['\u0130statistik ve Teklifler', 'Hizmetimizi geli\u015ftirmemize yard\u0131mc\u0131 olur.']
          ]
        },
        en: {
          aria: 'Cookie Settings',
          footerBtn: 'Cookie Settings',
          copyStrong: 'Cookies:',
          copyRest: 'For best functionality & comfort \u2013 freely selectable.',
          btnOptions: 'Options',
          btnSave: 'Save',
          btnNecessary: 'Necessary',
          btnAcceptAll: 'Accept all',
          rows: [
            ['Strictly necessary', 'Core functions, language & light/dark mode.'],
            ['Comfort & Media', 'Price calculator preferences & external media.'],
            ['Analytics & Offers', 'Helps us improve our service.']
          ]
        }
      };

      function getCookieLang(override){
        var raw = override || window.__cgCurrentLang || document.documentElement.getAttribute('lang') || 'de';
        var l = String(raw).toLowerCase().slice(0, 2);
        return COOKIE_I18N[l] ? l : 'de';
      }

      function applyCookieTextsNow(lang){
        var d = COOKIE_I18N[lang] || COOKIE_I18N.de;
        bar.setAttribute('aria-label', d.aria);
        if (copyEl) {
          copyEl.innerHTML = '<strong>' + d.copyStrong + '</strong> ' + d.copyRest;
        }
        if (btnSettings) btnSettings.textContent = prefsOpen ? d.btnSave : d.btnOptions;
        if (btnNecessary) btnNecessary.textContent = d.btnNecessary;
        if (btnAcceptAll) btnAcceptAll.textContent = d.btnAcceptAll;
        for (var i = 0; i < d.rows.length; i++) {
          if (rTitles[i]) rTitles[i].textContent = d.rows[i][0];
          if (rDescs[i])  rDescs[i].textContent  = d.rows[i][1];
        }
        var fBtn = document.getElementById('cgFooterCookieBtn');
        if (fBtn) fBtn.textContent = d.footerBtn;
      }

      function syncCookieLang(langOverride, animate){
        var lang = getCookieLang(langOverride);
        if (lang === lastCkLang && !animate) {
          applyCookieTextsNow(lang);
          return;
        }
        var changed = (lastCkLang !== '' && lastCkLang !== lang);
        lastCkLang = lang;
        if (ckSwapTimer) { clearTimeout(ckSwapTimer); ckSwapTimer = 0; }
        if (ckGlowTimer) { clearTimeout(ckGlowTimer); ckGlowTimer = 0; }

        if (animate && changed && bar.classList.contains('is-open')) {
          bar.classList.remove('is-lang-in');
          bar.classList.add('is-lang-swap');
          ckSwapTimer = setTimeout(function(){
            ckSwapTimer = 0;
            applyCookieTextsNow(lang);
            bar.classList.remove('is-lang-swap');
            bar.classList.add('is-lang-in');
            ckGlowTimer = setTimeout(function(){
              ckGlowTimer = 0;
              bar.classList.remove('is-lang-in');
            }, 440);
          }, 150);
        } else {
          bar.classList.remove('is-lang-swap', 'is-lang-in');
          applyCookieTextsNow(lang);
        }
      }

      function setPrefsState(open){
        prefsOpen = !!open;
        prefsBox.classList.toggle('is-open', prefsOpen);
        var d = COOKIE_I18N[getCookieLang()] || COOKIE_I18N.de;
        btnSettings.textContent = prefsOpen ? d.btnSave : d.btnOptions;
      }
      function saveConsent(comfort, stats){
        var payload = { necessary: true, comfort: !!comfort, analytics: !!stats, ts: new Date().toISOString() };
        try { localStorage.setItem(KEY, JSON.stringify(payload)); } catch (e) {}
        bar.classList.remove('is-open');
        setPrefsState(false);
        window.dispatchEvent(new CustomEvent('cgCookieConsentUpdated', { detail: payload }));
      }
      function openBar(expand){
        try {
          var raw = localStorage.getItem(KEY);
          if (raw) {
            var d = JSON.parse(raw);
            chkComfort.checked = !!d.comfort;
            chkStats.checked = !!d.analytics;
          }
        } catch (e) {}
        syncCookieLang(null, false);
        setPrefsState(!!expand);
        bar.classList.add('is-open');
      }

      syncCookieLang(null, false);
      var hasSaved = false;
      try { hasSaved = !!localStorage.getItem(KEY); } catch (e) {}
      if (!hasSaved) setTimeout(function(){ openBar(false); }, 350);

      btnSettings.addEventListener('click', function(){
        if (!prefsOpen) setPrefsState(true);
        else saveConsent(chkComfort.checked, chkStats.checked);
      });
      btnNecessary.addEventListener('click', function(){ saveConsent(false, false); });
      btnAcceptAll.addEventListener('click', function(){ saveConsent(true, true); });
      window.openCgCookieSettings = function(){ openBar(true); };
      window.__cgSyncCookieLang = syncCookieLang;
    }

    var observedVideos = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
    var vidObserver = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(function(entries){
          for (var i = 0; i < entries.length; i++) {
            var v = entries[i].target;
            if (!entries[i].isIntersecting && v && !v.paused) {
              try { v.pause(); } catch (e) {}
            }
          }
        }, { threshold: 0.05 })
      : null;

    function watchVideos(){
      if (!vidObserver) return;
      var vids = document.querySelectorAll('video');
      for (var i = 0; i < vids.length; i++) {
        if (observedVideos && observedVideos.has(vids[i])) continue;
        if (observedVideos) observedVideos.add(vids[i]);
        vidObserver.observe(vids[i]);
      }
    }

    /* =====================================================================
       D) 6 EINHEITLICHE BEWERTUNGEN (VORNAME + INITIAL, STANDARDFONT, 3x2)
       ===================================================================== */
    var REVIEWS_V138 = {
      de: [
        { name: 'Mehmet Y.',  district: 'Neuk\u00f6lln',               service: 'Perserteppich \u00b7 Bio-W\u00e4sche', text: '\u201eKaffeeflecken und Grauschleier sind komplett weg \u2013 nach 2 Tagen kam unser Perser strahlend sauber zur\u00fcck.\u201c' },
        { name: 'Sabine S.',  district: 'Charlottenburg & Spandau',    service: 'Hochflor-Teppich',                     text: '\u201eUnkomplizierte Abholung zum besprochenen Festpreis \u2013 unser Shaggy f\u00fchlt sich wieder weich und frisch an.\u201c' },
        { name: 'Emre K.',    district: 'Mitte & Kreuzberg',           service: 'B\u00fcro- & Geb\u00e4udereinigung',   text: '\u201eImmer p\u00fcnktlich, gr\u00fcndlich und per WhatsApp sofort erreichbar \u2013 endlich ein Team, auf das Verlass ist.\u201c' },
        { name: 'Aylin D.',   district: 'Tempelhof',                   service: 'Designer-Teppich \u00b7 Spezial',      text: '\u201eIch hatte gro\u00dfe Sorge wegen eines Flecks auf dem hellen Teppich \u2013 er kam r\u00fcckstandslos sauber zur\u00fcck.\u201c' },
        { name: 'Thomas R.',  district: 'Zehlendorf',                  service: 'Gartenpflege & Entr\u00fcmpelung',     text: '\u201eHecken sauber geschnitten, Keller besenrein ger\u00e4umt und alles an einem Tag zum fairen Preis erledigt.\u201c' },
        { name: 'Kerstin B.', district: 'Wedding & Reinickendorf',     service: 'Teppich- & B\u00fcroreinigung',        text: '\u201eTeppichw\u00e4sche und laufende B\u00fcroreinigung aus einer Hand \u2013 super gr\u00fcndlich, termintreu und sehr freundlich.\u201c' }
      ],
      tr: [
        { name: 'Mehmet Y.',  district: 'Neuk\u00f6lln',               service: '\u0130ran Hal\u0131s\u0131 \u00b7 Bio Y\u0131kama', text: '\u201eKahve lekeleri ve solgunluk tamamen gitti \u2013 2 g\u00fcn sonra \u0130ran hal\u0131m\u0131z tertemiz ve parlak geri geldi.\u201c' },
        { name: 'Sabine S.',  district: 'Charlottenburg & Spandau',    service: 'Shaggy Hal\u0131',                     text: '\u201eKap\u0131dan al\u0131m \u00e7ok pratikti, sabit fiyat ge\u00e7erliydi \u2013 shaggy hal\u0131m\u0131z ilk g\u00fcnk\u00fc gibi yumu\u015fak ve ferah oldu.\u201c' },
        { name: 'Emre K.',    district: 'Mitte & Kreuzberg',           service: 'Ofis & Bina Temizli\u011fi',           text: '\u201eHer zaman dakik, titiz ve WhatsApp \u00fczerinden an\u0131nda ula\u015f\u0131labilir \u2013 sonunda ger\u00e7ekten g\u00fcvenilir bir ekip.\u201c' },
        { name: 'Aylin D.',   district: 'Tempelhof',                   service: 'Tasar\u0131m Hal\u0131 \u00b7 \u00d6zel Bak\u0131m', text: '\u201eA\u00e7\u0131k renkli tasar\u0131m hal\u0131m\u0131zdaki b\u00fcy\u00fck leke i\u00e7in \u00e7ok endi\u015feliydim \u2013 tek bir iz kalmadan tertemiz \u00e7\u0131kt\u0131.\u201c' },
        { name: 'Thomas R.',  district: 'Zehlendorf',                  service: 'Bah\u00e7e Bak\u0131m\u0131 & Bo\u015faltma', text: '\u201e\u00c7itler d\u00fczg\u00fcn budand\u0131, kiler tertemiz bo\u015falt\u0131ld\u0131 ve hepsi tek g\u00fcnde uygun fiyatla sorunsuz tamamland\u0131.\u201c' },
        { name: 'Kerstin B.', district: 'Wedding & Reinickendorf',     service: 'Hal\u0131 & Ofis Temizli\u011fi',      text: '\u201eHal\u0131 y\u0131kama ve d\u00fczenli ofis temizli\u011fi tek elden \u2013 son derece titiz, dakik ve her zaman \u00e7ok g\u00fcler y\u00fczl\u00fc.\u201c' }
      ],
      en: [
        { name: 'Mehmet Y.',  district: 'Neuk\u00f6lln',               service: 'Persian Rug \u00b7 Bio Wash',          text: '\u201cCoffee stains and dullness are completely gone \u2013 after 2 days our Persian rug came back spotless.\u201d' },
        { name: 'Sabine S.',  district: 'Charlottenburg & Spandau',    service: 'Shaggy Carpet',                        text: '\u201cSmooth pickup at the agreed fixed price \u2013 our shaggy carpet feels soft, clean and fresh like day one.\u201d' },
        { name: 'Emre K.',    district: 'Mitte & Kreuzberg',           service: 'Office & Building',                    text: '\u201cAlways punctual, thorough and instantly reachable on WhatsApp \u2013 finally a team we can truly rely on.\u201d' },
        { name: 'Aylin D.',   district: 'Tempelhof',                   service: 'Designer Rug \u00b7 Special',          text: '\u201cI was really worried about a large stain on our light designer rug \u2013 it came back without a single trace.\u201d' },
        { name: 'Thomas R.',  district: 'Zehlendorf',                  service: 'Garden & Clearance',                   text: '\u201cHedges neatly trimmed, basement cleared broom-clean and everything finished in one day at a fair price.\u201d' },
        { name: 'Kerstin B.', district: 'Wedding & Reinickendorf',     service: 'Carpet & Office',                      text: '\u201cCarpet washing and regular office cleaning from one source \u2013 thorough, punctual and always friendly.\u201d' }
      ]
    };

    function getCurrentLang(){
      var l = (window.__cgCurrentLang || document.documentElement.getAttribute('lang') || 'de').toLowerCase().slice(0, 2);
      return REVIEWS_V138[l] ? l : 'de';
    }

    function setServiceInHead(head, serviceText){
      if (!head) return;
      var badge = head.querySelector('[class*="badge" i], [class*="tag" i], [class*="pill" i], [class*="service" i], [class*="chip" i]');
      if (!badge) {
        for (var k = head.children.length - 1; k >= 0; k--) {
          var ch = head.children[k];
          if (!/[\u2605\u2B50]/.test(ch.textContent || '')) { badge = ch; break; }
        }
      }
      if (badge && badge.textContent !== serviceText) badge.textContent = serviceText;
    }

    function setDistrictInFoot(foot, nameEl, district){
      if (!foot) return;
      var walker = document.createTreeWalker(foot, NodeFilter.SHOW_TEXT, null);
      var node, targetNode = null;
      while ((node = walker.nextNode())) {
        if (nameEl && nameEl.contains(node)) continue;
        var v = node.nodeValue || '';
        if (v.trim().length > 0) {
          targetNode = node;
          if (v.replace(/[\uD83D\uDCCD\s]/g, '').length > 1) break;
        }
      }
      if (targetNode) {
        var cur = targetNode.nodeValue || '';
        var hasPin = cur.indexOf('\uD83D\uDCCD') !== -1;
        var nextVal = hasPin ? ('\uD83D\uDCCD ' + district) : ((cur.charAt(0) === ' ' ? ' ' : '') + district);
        if (cur !== nextVal) targetNode.nodeValue = nextVal;
      }
    }

    function syncUniformReviews(){
      var grid = document.querySelector('.reviews-grid');
      if (!grid) return;

      var cards = grid.querySelectorAll('.review-card');
      if (cards.length === 5) {
        var tpl = cards[4].cloneNode(true);
        tpl.setAttribute('data-cg-rev6', '1');
        grid.appendChild(tpl);
        cards = grid.querySelectorAll('.review-card');
      }

      var list = REVIEWS_V138[getCurrentLang()];
      var count = Math.min(cards.length, list.length);

      for (var i = 0; i < count; i++) {
        var card = cards[i];
        var data = list[i];

        var head = card.firstElementChild;
        var foot = card.lastElementChild;
        if (head) head.classList.add('cg-v138-rev-head');
        if (foot && foot !== head) foot.classList.add('cg-v138-rev-foot');

        // Text-Block sicher identifizieren und alle alten Einzel-Groessen entfernen
        var textEl = card.querySelector('.cg-v138-rev-text, p, blockquote, .review-text, .rev-text');
        if (!textEl) {
          for (var c = 0; c < card.children.length; c++) {
            var ch = card.children[c];
            if (ch !== head && ch !== foot) { textEl = ch; break; }
          }
        }
        if (textEl) {
          textEl.classList.add('cg-v138-rev-text');
          textEl.style.removeProperty('font-size');
          textEl.style.removeProperty('letter-spacing');
          textEl.style.removeProperty('word-spacing');
          textEl.style.removeProperty('min-height');
          if (textEl.textContent !== data.text) textEl.textContent = data.text;
        }

        setServiceInHead(head, data.service);

        if (foot) {
          var nameEl = foot.querySelector('strong, b, [class*="name" i], [class*="author" i]') || foot.firstElementChild;
          if (nameEl && nameEl.textContent !== data.name) nameEl.textContent = data.name;
          setDistrictInFoot(foot, nameEl, data.district);
        }
      }
    }

    /* =====================================================================
       E) SERVICE-KARTEN, KURZ-INFOS & HERO
       ===================================================================== */
    var EXCLUDE_SEL = [
      'header', 'nav', 'footer', '#cgCookieBarV101', '.cg-v130-one-line', '.reviews-grid',
      '.cg-modal', '[role="dialog"]', '[id*="modal" i]',
      '[id*="admin" i]', '[id*="super" i]', '[class*="admin" i]',
      '[class*="ticker" i]', '[class*="marquee" i]',
      '[class*="calc" i]', '[id*="calc" i]', '#cgPriceList', '#cgPriceTabs', '#cgTariffBar', '.price-row',
      '[id*="imprint" i]', '[id*="privacy" i]', '[id*="impressum" i]', '[id*="datenschutz" i]',
      'form', 'table', 'script', 'style'
    ].join(', ');

    var BLOCK_CHILD_SEL = 'div, p, ul, ol, h1, h2, h3, h4, h5, h6, table, section, article, button, input, select, textarea, form, img, svg, video';
    var LIST_CLS_HINT   = /kurz|info|bullet|point|feat|svc|service|card|detail|list|highlight|check|spec|scope|tip|benefit|plus/i;
    var LIST_TXT_HINT   = /Tiefenw|Flecken|Abholung|Lieferung|Werktage|Rasen|Hecken|Treppenhaus|B\u00fcro|Winterdienst|Entr\u00fcmpelung|besenrein|hygienisch|Hal\u0131|Bah\u00e7e|Temiz|Y\u0131kama|Al\u0131m|Teslimat|Carpet|Garden|Clearance|Mowing|Hedge|Stairwell|Office|Snow|Pickup|Delivery/i;
    var CARD_BTN_RE     = /Kurz-Info|Weniger|K\u0131sa Bilgi|Daha Az|Kapat|Quick Info|Less/i;
    var BADGE_TXT_RE    = /^(?:0?[1-9]|1[0-9])(?:\s*[·•\-–—|]\s*.+)?$|kernkompetenz|core\s*competenc|ana\s*uzmanl/i;
    var SVC_TEXT_RE     = /Tiefenw\u00e4sche|Rasenm\u00e4hen|Treppenhausreinigung|Unterhaltsreinigung|Schneer\u00e4umung|Haushaltsaufl\u00f6sungen|Hal\u0131|Bah\u00e7e|Carpet|Clearance/i;

    var isBusy = false;

    function countCardBtns(node){
      var bs = node.querySelectorAll('button, a'), c = 0;
      for (var i = 0; i < bs.length; i++) if (CARD_BTN_RE.test((bs[i].textContent || '').trim())) c++;
      return c;
    }

    function findServiceCards(){
      var cards = [];
      var btns = document.querySelectorAll('button, a');
      for (var i = 0; i < btns.length; i++) {
        if (!CARD_BTN_RE.test((btns[i].textContent || '').trim())) continue;
        var cur = btns[i].parentElement, card = null;
        for (var up = 0; up < 7 && cur && cur !== document.body; up++) {
          if (cur.tagName === 'SECTION' || cur.tagName === 'MAIN') break;
          if (countCardBtns(cur) > 1) break;
          if (cur.querySelector('h2, h3, h4, [class*="title" i], [class*="name" i], img')) {
            card = cur;
            if (cur.parentElement && cur.parentElement.tagName !== 'SECTION' && cur.parentElement.tagName !== 'MAIN' && countCardBtns(cur.parentElement) === 1 && cur.parentElement.querySelector('img')) {
              card = cur.parentElement;
            }
            break;
          }
          cur = cur.parentElement;
        }
        if (card && cards.indexOf(card) === -1) cards.push(card);
      }
      return cards;
    }

    function findCardIconBox(card){
      var img = card.querySelector('img');
      var els = card.querySelectorAll('div, span');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (img && (img.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
        if (el.querySelector('svg') && !el.querySelector('img, button, a')) {
          var rect = el.getBoundingClientRect();
          if (rect.width >= 20 && rect.width <= 64 && rect.height >= 20 && rect.height <= 64) return el;
        }
      }
      return null;
    }

    function cleanBadgesAndMarkCards(){
      var cards = findServiceCards();
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        card.classList.add('cg-v135-svc-card');
        card.style.removeProperty('background');
        card.style.removeProperty('background-color');
        card.style.removeProperty('background-image');
        card.style.removeProperty('border-color');
        card.style.removeProperty('box-shadow');

        var ic = findCardIconBox(card);
        if (ic) {
          ic.classList.add('cg-v136-icon-box');
          ic.style.removeProperty('background');
          ic.style.removeProperty('background-color');
          ic.style.removeProperty('border-color');
          ic.style.removeProperty('color');
        }

        var img = card.querySelector('img');
        var nodes = card.querySelectorAll('span, div, p');
        for (var j = 0; j < nodes.length; j++) {
          var el = nodes[j];
          if (el.querySelector('img, button, a, ul, h2, h3, h4')) continue;
          if (img && (img.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
          var txt = (el.textContent || '').trim();
          if (txt.length >= 1 && txt.length <= 36 && BADGE_TXT_RE.test(txt)) {
            el.classList.add('cg-v135-hide-badge');
            if (el.parentElement && el.parentElement !== card) {
              el.parentElement.classList.add('cg-v135-card-top');
            }
          }
        }
      }
      return cards;
    }

    var measureCanvas = document.createElement('canvas');
    var measureCtx = measureCanvas.getContext ? measureCanvas.getContext('2d') : null;

    function isKurzInfoList(ul){
      if (!ul || ul.tagName !== 'UL') return false;
      if (ul.closest && ul.closest('header, nav, footer, #cgCookieBarV101, [id*="admin" i], [id*="super" i], [class*="admin" i], [id*="imprint" i], [id*="privacy" i], [id*="impressum" i], [id*="datenschutz" i]')) return false;
      var lis = [];
      for (var i = 0; i < ul.children.length; i++) if (ul.children[i].tagName === 'LI') lis.push(ul.children[i]);
      if (lis.length < 2 || lis.length > 10) return false;
      for (var j = 0; j < lis.length; j++) {
        var li = lis[j];
        if (li.querySelector('input, button, select, textarea, form')) return false;
        if (li.children.length === 1 && li.children[0].tagName === 'A') return false;
        var txt = (li.textContent || '').trim();
        if (txt.length < 6 || txt.length > 140) return false;
      }
      if (ul.closest && ul.closest('.cg-v135-svc-card')) return true;
      var cls = (ul.className || '') + ' ' + (ul.id || '');
      if (ul.parentElement) cls += ' ' + (ul.parentElement.className || '') + ' ' + (ul.parentElement.id || '');
      return LIST_CLS_HINT.test(cls) || LIST_TXT_HINT.test(ul.textContent || '');
    }

    function preFitKurzInfoList(ul){
      if (!ul || !ul.isConnected) return;
      var lis = [];
      for (var i = 0; i < ul.children.length; i++) if (ul.children[i].tagName === 'LI') lis.push(ul.children[i]);
      if (!lis.length) return;

      var cs = getComputedStyle(ul);
    ul.classList.remove('cg-v130-nolist');

    var isMobile = window.innerWidth <= 640;
    var padL = isMobile ? 26 : 30;
    var padR = isMobile ? 10 : 12;
      var avail = ul.clientWidth > 80 ? (ul.clientWidth - padL - padR) : 0;
      if (avail < 80) {
        var card = ul.closest && ul.closest('.cg-v135-svc-card');
        if (card && card.clientWidth > 120) avail = card.clientWidth - (isMobile ? 48 : 66) - padL - padR;
      }
      if (avail < 80) return;

      var maxFs = isMobile ? 11.2 : 12.2;
      var targetFs = maxFs;

      if (measureCtx) {
        var liCs = getComputedStyle(lis[0]);
        var fontFam = liCs.fontFamily || getComputedStyle(document.body).fontFamily || 'sans-serif';
        var fontWt = liCs.fontWeight || '400';
        measureCtx.font = fontWt + ' 14px ' + fontFam;
        var longestW = 0;
        for (var k = 0; k < lis.length; k++) {
          var t = (lis[k].textContent || '').replace(/\s+/g, ' ').trim();
          var w = measureCtx.measureText(t).width;
          if (w > longestW) longestW = w;
        }
        if (longestW > 0) targetFs = Math.max(7.4, Math.min(maxFs, 14 * ((avail - 4) / longestW)));
      }

      ul.style.setProperty('--cg-v130-fs', targetFs.toFixed(2) + 'px');
      ul.style.setProperty('--cg-v130-ls', targetFs < 10.6 ? '-0.014em' : '-0.005em');

      if (ul.clientWidth > 80) {
        var realAvail = ul.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
        for (var st = 0; st < 5; st++) {
          var over = 0;
          for (var m = 0; m < lis.length; m++) if (lis[m].scrollWidth > over) over = lis[m].scrollWidth;
          if (over <= realAvail) break;
          targetFs = Math.max(7.0, targetFs - 0.3);
          ul.style.setProperty('--cg-v130-fs', targetFs.toFixed(2) + 'px');
        }
      }
    }

    function preFitAllKurzInfo(){
      var uls = document.querySelectorAll('ul');
      for (var u = 0; u < uls.length; u++) {
        var ul = uls[u];
        if (!isKurzInfoList(ul)) continue;
        ul.classList.add('cg-v130-one-line');
        if (ul.parentElement && ul.parentElement !== document.body && !ul.parentElement.classList.contains('cg-v135-svc-card')) {
          ul.parentElement.classList.add('cg-v130-box');
        }
        preFitKurzInfoList(ul);
      }
    }

    function measureTextLines(el){
      var cs = getComputedStyle(el);
      var availW = el.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
      if (availW < 80) return null;
      var lines = [], walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), node, range = document.createRange();
      while ((node = walker.nextNode())) {
        if (!node.nodeValue || !node.nodeValue.trim()) continue;
        range.selectNodeContents(node);
        var rects = range.getClientRects();
        for (var i = 0; i < rects.length; i++) {
          var r = rects[i];
          if (r.width < 0.8 || r.height < 0.8) continue;
          var hit = null;
          for (var j = 0; j < lines.length; j++) {
            var tol = Math.max(3, Math.min(lines[j].h, r.height) * 0.45);
            if (Math.abs(r.top - lines[j].top) <= tol) { hit = lines[j]; break; }
          }
          if (hit) {
            if (r.left < hit.left) hit.left = r.left;
            if (r.right > hit.right) hit.right = r.right;
            if (r.height > hit.h) hit.h = r.height;
          } else {
            lines.push({ top: r.top, left: r.left, right: r.right, h: r.height });
          }
        }
      }
      if (!lines.length) return null;
      lines.sort(function(a, b){ return a.top - b.top; });
      var last = lines[lines.length - 1];
      return { count: lines.length, lastRatio: Math.max(0, last.right - last.left) / availW };
    }

    function resetTypo(el){
      el.style.removeProperty('font-size');
      el.style.removeProperty('letter-spacing');
      el.style.removeProperty('word-spacing');
      el.style.removeProperty('min-height');
    }

    function fitStrictTwoLines(el, maxFs, minFs){
      el.style.removeProperty('letter-spacing');
      el.style.removeProperty('word-spacing');
      el.style.removeProperty('min-height');
      var cs = getComputedStyle(el);
      var availW = el.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
      if (availW < 80) return;

      var startFs = maxFs;
      if (measureCtx) {
        var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
        measureCtx.font = (cs.fontWeight || '400') + ' 14px ' + (cs.fontFamily || 'sans-serif');
        var w14 = measureCtx.measureText(txt).width;
        if (w14 > 0) startFs = Math.max(minFs, Math.min(maxFs, 14 * ((availW * 1.92) / w14) + 0.8));
      }
      el.style.setProperty('font-size', startFs.toFixed(2) + 'px', 'important');
      var m = measureTextLines(el);
      if (!m) return;
      if (m.count <= 2) {
        var curUp = startFs;
        while (curUp + 0.2 <= maxFs + 0.01) {
          var testUp = Math.min(maxFs, curUp + 0.2);
          el.style.setProperty('font-size', testUp.toFixed(2) + 'px', 'important');
          var mu = measureTextLines(el);
          if (!mu || mu.count > 2) { el.style.setProperty('font-size', curUp.toFixed(2) + 'px', 'important'); break; }
          curUp = testUp;
        }
        return;
      }
      var curFs = startFs;
      while (curFs - 0.15 >= minFs - 0.01) {
        curFs = Math.max(minFs, curFs - 0.15);
        el.style.setProperty('font-size', curFs.toFixed(2) + 'px', 'important');
        if (curFs <= 10.6) el.style.setProperty('letter-spacing', '-0.01em', 'important');
        if (curFs <= 9.8)  el.style.setProperty('letter-spacing', '-0.018em', 'important');
        if (curFs <= 9.0) {
          el.style.setProperty('letter-spacing', '-0.024em', 'important');
          el.style.setProperty('word-spacing', '-0.03em', 'important');
        }
        m = measureTextLines(el);
        if (!m || m.count <= 2) return;
      }
      el.style.setProperty('letter-spacing', '-0.03em', 'important');
      el.style.setProperty('word-spacing', '-0.04em', 'important');
    }

    function trimOrphanLine(el, startScale, maxLastRatio, minFs, maxDropRatio, keepStartOnFail){
      resetTypo(el);
      var baseFs = parseFloat(getComputedStyle(el).fontSize);
      if (!baseFs || baseFs < 9.5) return;
      var curFs = Math.max(minFs, baseFs * startScale);
      if (startScale < 0.999) el.style.setProperty('font-size', curFs.toFixed(2) + 'px', 'important');
      var m = measureTextLines(el);
      if (!m || m.count < 2) { if (!keepStartOnFail) resetTypo(el); return; }
      if (m.lastRatio >= maxLastRatio) return;
      var target = m.count - 1, floorFs = Math.max(minFs, baseFs * (1 - maxDropRatio)), ok = false;
      while (curFs - 0.2 >= floorFs - 0.01) {
        curFs = Math.max(floorFs, curFs - 0.2);
        el.style.setProperty('font-size', curFs.toFixed(2) + 'px', 'important');
        if (curFs < baseFs * 0.90) el.style.setProperty('letter-spacing', '-0.012em', 'important');
        m = measureTextLines(el);
        if (!m) break;
        if (m.count <= target) { ok = true; break; }
      }
      if (!ok) {
        resetTypo(el);
        if (keepStartOnFail && startScale < 0.999) {
          el.style.setProperty('font-size', Math.max(minFs, baseFs * startScale).toFixed(2) + 'px', 'important');
        }
      }
    }

    function collectServiceDescriptions(cards){
      var found = [];
      function add(el){
        if (!el || !el.isConnected) return;
        if (el.closest && el.closest(EXCLUDE_SEL)) return;
        if (el.closest('button, a, ul, li, .cg-v130-one-line')) return;
        if (el.matches('.hero-desc, [data-edit-id="hero-desc"]')) return;
        if (found.indexOf(el) === -1) found.push(el);
      }
      for (var i = 0; i < cards.length; i++) {
        var nodes = cards[i].querySelectorAll('p, div');
        for (var n = 0; n < nodes.length; n++) {
          var nd = nodes[n];
          if (nd.closest('button, a, ul, li, .cg-v130-one-line') || nd.querySelector(BLOCK_CHILD_SEL)) continue;
          var t = (nd.textContent || '').trim();
          if (t.length >= 35 && t.length <= 260) add(nd);
        }
      }
      var allLeaf = document.querySelectorAll('p, div');
      for (var k = 0; k < allLeaf.length; k++) {
        var el = allLeaf[k];
        if (el.closest('button, a, ul, li, .cg-v130-one-line, .reviews-grid') || el.querySelector(BLOCK_CHILD_SEL)) continue;
        var tx = (el.textContent || '').trim();
        if (tx.length >= 45 && tx.length <= 220 && SVC_TEXT_RE.test(tx)) add(el);
      }
      return found;
    }

    function runConsolidatedLayout(){
      if (isBusy) return;
      isBusy = true;
      try {
        fixFooterHoursNbsp();
        watchVideos();
        syncUniformReviews();

        var cards = cleanBadgesAndMarkCards();
        preFitAllKurzInfo();

        var isMobile = window.innerWidth <= 640;
        var handled = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
        function mark(el){ if (handled) handled.add(el); }
        function has(el){ return handled ? handled.has(el) : false; }

        // 1. Service-Karten-Beschreibungen -> streng 2-zeilig
        var svcDescs = collectServiceDescriptions(cards);
        var sMax = isMobile ? 12.0 : 11.4, sMin = isMobile ? 8.2 : 7.8;
        for (var s = 0; s < svcDescs.length; s++) {
          mark(svcDescs[s]);
          svcDescs[s].classList.add('cg-v134-svc-desc');
          fitStrictTwoLines(svcDescs[s], sMax, sMin);
        }
        if (!isMobile && svcDescs.length > 1) {
          var maxH = 0;
          for (var a = 0; a < svcDescs.length; a++) {
            var hr = svcDescs[a].getBoundingClientRect().height;
            if (hr > maxH && hr < 80) maxH = hr;
          }
          if (maxH > 0) {
            var ah = Math.ceil(maxH) + 'px';
            for (var b = 0; b < svcDescs.length; b++) svcDescs[b].style.setProperty('min-height', ah, 'important');
          }
        }

        // 2. Hero-Beschreibung
        var heroDescs = document.querySelectorAll('.hero-desc, [data-edit-id="hero-desc"]');
        for (var h = 0; h < heroDescs.length; h++) {
          var hd = heroDescs[h];
          if (has(hd) || (hd.closest && hd.closest(EXCLUDE_SEL))) continue;
          mark(hd);
          hd.classList.add('cg-v134-hero-desc');
          trimOrphanLine(hd, 0.96, 0.56, isMobile ? 11.2 : 12.4, 0.24, true);
        }

        // 3. Uebrige Absaetze (NICHT .reviews-grid -> diese nutzen festen Standardfont!)
        var blocks = document.querySelectorAll('p, blockquote');
        for (var i = 0; i < blocks.length; i++) {
          var el = blocks[i];
          if (has(el) || (el.closest && el.closest(EXCLUDE_SEL))) continue;
          if (el.closest('button, a, ul, li, .cg-v130-one-line, .reviews-grid') || el.querySelector(BLOCK_CHILD_SEL)) continue;
          var txt = (el.textContent || '').trim();
          if (txt.length < 32 || txt.length > 420) continue;
          mark(el);
          el.classList.add('cg-v134-pretty');
          trimOrphanLine(el, 1.0, 0.38, isMobile ? 10.8 : 11.8, 0.16, false);
        }
      } finally {
        isBusy = false;
      }
    }

    var fitTimer = 0;
    var lastWinW = window.innerWidth;
    function scheduleLayout(delay){
      if (fitTimer) clearTimeout(fitTimer);
      fitTimer = setTimeout(function(){
        fitTimer = 0;
        requestAnimationFrame(runConsolidatedLayout);
      }, typeof delay === 'number' ? delay : 80);
    }

    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(function(muts){
        for (var i = 0; i < muts.length; i++) {
          if (muts[i].attributeName === 'data-theme') triggerInstantThemeSnap();
          if (muts[i].attributeName === 'lang') {
            runConsolidatedLayout();
            if (typeof window.__cgSyncCookieLang === 'function') window.__cgSyncCookieLang(document.documentElement.getAttribute('lang'), true);
            Promise.resolve().then(runConsolidatedLayout);
          }
        }
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function(){
        initTransparentFavicon();
        runConsolidatedLayout();
      }, { once: true });
    } else {
      initTransparentFavicon();
      runConsolidatedLayout();
    }

    window.addEventListener('load', function(){ runConsolidatedLayout(); }, { once: true });
    window.addEventListener('resize', function(){
      if (Math.abs(window.innerWidth - lastWinW) >= 2) {
        lastWinW = window.innerWidth;
        scheduleLayout(80);
      }
    }, { passive: true });
    window.addEventListener('orientationchange', function(){ scheduleLayout(120); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function(){ runConsolidatedLayout(); });
    }

    document.addEventListener('click', function(e){
      var btn = e.target && e.target.closest && e.target.closest('button, a');
      if (btn && CARD_BTN_RE.test((btn.textContent || '').trim())) {
        Promise.resolve().then(preFitAllKurzInfo);
      }
    }, { passive: true });

    var mainEl = document.querySelector('main');
    if (mainEl && typeof MutationObserver !== 'undefined') {
      new MutationObserver(function(muts){
        if (isBusy) return;
        for (var i = 0; i < muts.length; i++) {
          var tgt = muts[i].target;
          if (tgt && tgt.closest && tgt.closest('header, .floating-ticker, [class*="ticker" i], [id*="Clock" i]')) continue;
          runConsolidatedLayout();
          return;
        }
      }).observe(mainEl, { childList: true, subtree: true });
    }

    window.cgV138Refresh = runConsolidatedLayout;
  } catch (err) {}
})();

;/* === MODULE: cleango-mod-02.js === */
(function(){
  try {
    var KITA_I18N = {
      de: {
        eyebrow: 'F\u00fcr die n\u00e4chste Generation sind wir immer da',
        badge: '-15 % Kita-Rabatt',
        titleMain: 'F\u00fcr Kitas & Schuleinrichtungen',
        titleSub: 'Hygiene f\u00fcr kleine Entdecker',
        descLead: 'Zum Wohle der Kinder bieten wir Berliner Kitas, Horten und Schulen seit Jahren 15 % Rabatt',
        descSub: 'auf kindgerechte Bio-Tiefenw\u00e4sche f\u00fcr Spiel-, Gruppen- und Lernteppiche sowie hygienische Raumreinigung.',
        pills: ['100 % Bio & ohne Chemie', 'Allergiker- & kindgerecht', 'Abholung auch in Ferien'],
        pillsMobile: ['100% Bio \u00b7 chemiefrei', 'Allergikergerecht', 'Auch in Ferien'],
        btnWa: '15 % Kita-Rabatt anfragen',
        btnCall: 'Kurz beraten lassen',
        btnCalc: '15 % Rechner',
        waMsg: 'Hallo Clean&Go Team, wir sind eine Kita / Schuleinrichtung in Berlin und m\u00f6chten gerne den 15 % Kita-Rabatt f\u00fcr Teppich- oder Raumreinigung anfragen.',
        waCalcMsg: 'Hallo Clean&Go Team, wir haben unseren 15 % Kita-Preis berechnet (Regul\u00e4r {REG} -> Kita-Preis {FINAL}) und m\u00f6chten gerne unverbindlich anfragen.',
        ribbon: '-15 % \u00b7 Kita & Schule',
        capPrefix: 'Bio-gereinigt:',
        slides: [
          'Spiel- & Stra\u00dfenteppich',
          'ABC- & Zahlen-Lernteppich',
          'Regenbogen-Morgenkreis',
          'Wiesen- & Kuschelteppich'
        ],
        calcTitle: 'Kita-Rabatt-Rechner',
        calcLabel: 'Regul\u00e4ren Preis eingeben (z. B. 10,00 \u20ac)',
        calcReg: 'Regul\u00e4rer Preis',
        calcSave: '15 % Kita-Rabatt',
        calcFinal: 'Ihr Kita-Preis',
        calcWa: 'Mit diesem Preis per WhatsApp anfragen'
      },
      tr: {
        eyebrow: 'Gelecek nesiller i\u00e7in her zaman yan\u0131n\u0131zday\u0131z',
        badge: '%15 Kre\u015f \u0130ndirimi',
        titleMain: 'Kre\u015fler & Okullar i\u00e7in',
        titleSub: 'Minik Ka\u015fifler i\u00e7in Hijyen',
        descLead: '\u00c7ocuklar\u0131n sa\u011fl\u0131\u011f\u0131 i\u00e7in Berlin\'deki kre\u015f ve okullara y\u0131llard\u0131r %15 indirim sunuyoruz',
        descSub: 'oyun, grup ve e\u011fitim hal\u0131lar\u0131 i\u00e7in %100 Bio derin y\u0131kama ve hijyenik mekan temizli\u011finde.',
        pills: ['%100 Bio & kimyasals\u0131z', '\u00c7ocuk & alerji dostu', 'Tatilde de al\u0131m'],
        pillsMobile: ['%100 Bio \u00b7 kimyasals\u0131z', 'Alerji dostu', 'Tatilde al\u0131m'],
        btnWa: '%15 Kre\u015f \u0130ndirimi Sor',
        btnCall: 'Hemen Ara',
        btnCalc: '%15 Hesapla',
        waMsg: 'Merhaba Clean&Go ekibi, Berlin\'de bir kre\u015f / okul i\u00e7in %15 indirimli hal\u0131 veya mekan temizli\u011fi hakk\u0131nda bilgi almak istiyoruz.',
        waCalcMsg: 'Merhaba Clean&Go ekibi, %15 kre\u015f fiyat\u0131m\u0131z\u0131 hesaplad\u0131k (Normal {REG} -> Kre\u015f fiyat\u0131 {FINAL}) ve bilgi almak istiyoruz.',
        ribbon: '%15 \u00b7 Kre\u015f & Okul',
        capPrefix: 'Bio temizlik:',
        slides: [
          'Oyun & Yol Hal\u0131s\u0131',
          'ABC & Say\u0131 E\u011fitim Hal\u0131s\u0131',
          'G\u00f6kku\u015fa\u011f\u0131 \u00c7ember Hal\u0131s\u0131',
          'Do\u011fa & Oyun Hal\u0131s\u0131'
        ],
        calcTitle: 'Kre\u015f \u0130ndirim Hesaplay\u0131c\u0131',
        calcLabel: 'Normal fiyat\u0131 girin (\u00f6rn. 10,00 \u20ac)',
        calcReg: 'Normal fiyat',
        calcSave: '%15 Kre\u015f \u0130ndirimi',
        calcFinal: 'Kre\u015f Fiyat\u0131n\u0131z',
        calcWa: 'Bu fiyatla WhatsApp\'tan sor'
      },
      en: {
        eyebrow: 'Always here for the next generation',
        badge: '-15% Kita Discount',
        titleMain: 'For Daycares & Schools',
        titleSub: 'Clean Spaces for Little Explorers',
        descLead: 'For children\'s wellbeing, we have offered Berlin daycares and schools a 15% discount for years',
        descSub: 'on 100% child-safe organic deep carpet washing for play and learning rugs as well as hygienic room care.',
        pills: ['100% Bio & chemical-free', 'Child & allergy friendly', 'Holiday pickup available'],
        pillsMobile: ['100% Bio \u00b7 safe', 'Allergy friendly', 'Holiday pickup'],
        btnWa: 'Claim 15% Kita Discount',
        btnCall: 'Quick Call',
        btnCalc: '15% Calculator',
        waMsg: 'Hello Clean&Go team, we are a daycare / school in Berlin and would like to inquire about the 15% discount for carpet or room cleaning.',
        waCalcMsg: 'Hello Clean&Go team, we calculated our 15% daycare price (Regular {REG} -> Kita price {FINAL}) and would like to request a quote.',
        ribbon: '-15% \u00b7 Kita & School',
        capPrefix: 'Bio-cleaned:',
        slides: [
          'Play & Road Carpet',
          'ABC & Numbers Learning Rug',
          'Rainbow Circle Carpet',
          'Meadow & Cuddle Rug'
        ],
        calcTitle: 'Kita Discount Calculator',
        calcLabel: 'Enter regular price (e.g. 10.00 \u20ac)',
        calcReg: 'Regular price',
        calcSave: '15% Kita Discount',
        calcFinal: 'Your Kita Price',
        calcWa: 'Request this price via WhatsApp'
      }
    };

    var SLIDE_SRCS = [
      './assets/kita/kita-1.webp?v=147',
      './assets/kita/kita-2.webp?v=147',
      './assets/kita/kita-3.webp?v=147',
      './assets/kita/kita-4.webp?v=147'
    ];
    var SLIDE_COUNT = SLIDE_SRCS.length;

    function getLang(){
      var l = (window.__cgCurrentLang || document.documentElement.getAttribute('lang') || 'de').toLowerCase().slice(0, 2);
      return KITA_I18N[l] ? l : 'de';
    }

    function fmtEuro(val){
      var n = isFinite(val) && val > 0 ? val : 0;
      return n.toFixed(2).replace('.', ',') + ' \u20ac';
    }

    function buildKitaSection(){
      var wrap = document.createElement('div');
      wrap.id = 'cgKitaPromoCard';
      wrap.className = 'cg-kita-wrap';

      var slidesHtml = '';
      var dotsHtml = '';
      for (var i = 0; i < SLIDE_COUNT; i++) {
        slidesHtml += '' +
          '<div class="cg-kita-slide' + (i === 0 ? ' is-active' : '') + '">' +
            '<img src="' + SLIDE_SRCS[i] + '" alt="Kita Teppich ' + (i + 1) + '" decoding="async">' +
          '</div>';
        dotsHtml += '<button type="button" class="cg-kita-dot' + (i === 0 ? ' is-active' : '') + '" data-idx="' + i + '" aria-label="Teppich ' + (i + 1) + '"></button>';
      }

      wrap.innerHTML = '' +
        '<div class="cg-kita-card">' +
          '<div class="cg-kita-left">' +
            '<div class="cg-kita-top-row">' +
              '<span class="cg-kita-eyebrow" id="cgKitaEyebrow"></span>' +
              '<span class="cg-kita-discount" id="cgKitaBadge"></span>' +
            '</div>' +
            '<h3 class="cg-kita-title">' +
              '<span class="cg-kita-title-main" id="cgKitaTitleMain"></span>' +
              '<span class="cg-kita-title-sub" id="cgKitaTitleSub"></span>' +
            '</h3>' +
            '<div class="cg-kita-desc">' +
              '<span class="cg-kita-desc-lead" id="cgKitaDescLead"></span>' +
              '<span class="cg-kita-desc-sub" id="cgKitaDescSub"></span>' +
            '</div>' +
            '<div class="cg-kita-pills" id="cgKitaPills">' +
              '<span class="cg-kita-pill">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c-4.5-3.2-8-6.6-8-11a5 5 0 0 1 8-3.8A5 5 0 0 1 20 10c0 4.4-3.5 7.8-8 11z" fill="#22c55e"/></svg>' +
                '<span id="cgKitaPill0"></span>' +
              '</span>' +
              '<span class="cg-kita-pill">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.4 9.2-8 10-4.6-.8-8-5-8-10V6l8-4z" fill="#f59e0b"/><path d="M9 12l2 2 4-4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
                '<span id="cgKitaPill1"></span>' +
              '</span>' +
              '<span class="cg-kita-pill">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" fill="#3b82f6"/><path d="M3 10h18M8 3v4M16 3v4" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>' +
                '<span id="cgKitaPill2"></span>' +
              '</span>' +
            '</div>' +
            '<div class="cg-kita-actions">' +
              '<a id="cgKitaWaBtn" class="cg-kita-btn-wa" href="#" target="_blank" rel="noopener"></a>' +
              '<a id="cgKitaCallBtn" class="cg-kita-btn-call" href="tel:+4917664179293"></a>' +
              '<button type="button" id="cgKitaCalcOpenBtn" class="cg-kita-btn-calc"></button>' +
            '</div>' +
          '</div>' +

          '<div class="cg-kita-stage" id="cgKitaStage">' +
            '<span class="cg-kita-ribbon" id="cgKitaRibbon"></span>' +
            '<div class="cg-kita-viewport">' +
              '<div class="cg-kita-track" id="cgKitaTrack">' + slidesHtml + '</div>' +
              '<button type="button" class="cg-kita-nav prev" id="cgKitaPrev" aria-label="Vorheriger Teppich">&#8249;</button>' +
              '<button type="button" class="cg-kita-nav next" id="cgKitaNext" aria-label="N\u00e4chster Teppich">&#8250;</button>' +
            '</div>' +
            '<div class="cg-kita-caption-bar">' +
              '<span class="cg-kita-cap-txt"><span class="cg-kita-cap-sub" id="cgKitaCapPrefix"></span><span id="cgKitaCapName"></span></span>' +
              '<div class="cg-kita-dots" id="cgKitaDots">' + dotsHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      return wrap;
    }

    function buildCalcModal(){
      var existing = document.getElementById('cgKitaCalcModal');
      if (existing) return existing;

      var ov = document.createElement('div');
      ov.id = 'cgKitaCalcModal';
      ov.className = 'cg-kcalc-overlay';
      ov.setAttribute('role', 'dialog');
      ov.setAttribute('aria-modal', 'true');
      ov.setAttribute('aria-label', 'Kita-Rabatt-Rechner');

      ov.innerHTML = '' +
        '<div class="cg-kcalc-dialog">' +
          '<div class="cg-kcalc-head">' +
            '<h4 class="cg-kcalc-title"><span id="cgKcalcTitle"></span> <span class="cg-kcalc-badge">-15 %</span></h4>' +
            '<button type="button" class="cg-kcalc-close" id="cgKcalcClose" aria-label="Schlie\u00dfen">&times;</button>' +
          '</div>' +
          '<label class="cg-kcalc-label" for="cgKcalcInput" id="cgKcalcLabel"></label>' +
          '<div class="cg-kcalc-input-wrap">' +
            '<input id="cgKcalcInput" class="cg-kcalc-input" type="text" inputmode="decimal" value="10" autocomplete="off" placeholder="10,00">' +
            '<span class="cg-kcalc-euro">\u20ac</span>' +
          '</div>' +
          '<div class="cg-kcalc-presets">' +
            '<button type="button" class="cg-kcalc-preset" data-val="10">10 \u20ac</button>' +
            '<button type="button" class="cg-kcalc-preset" data-val="60">60 \u20ac</button>' +
            '<button type="button" class="cg-kcalc-preset" data-val="120">120 \u20ac</button>' +
            '<button type="button" class="cg-kcalc-preset" data-val="250">250 \u20ac</button>' +
          '</div>' +
          '<div class="cg-kcalc-result">' +
            '<div class="cg-kcalc-row"><span id="cgKcalcRegLbl"></span><strong id="cgKcalcRegVal">10,00 \u20ac</strong></div>' +
            '<div class="cg-kcalc-row save"><span id="cgKcalcSaveLbl"></span><strong id="cgKcalcSaveVal">\u22121,50 \u20ac</strong></div>' +
            '<div class="cg-kcalc-row final"><span id="cgKcalcFinalLbl"></span><span class="cg-kcalc-final-val" id="cgKcalcFinalVal">8,50 \u20ac</span></div>' +
          '</div>' +
          '<a id="cgKcalcWaBtn" class="cg-kcalc-wa" href="#" target="_blank" rel="noopener"></a>' +
        '</div>';

      document.body.appendChild(ov);
      return ov;
    }

    var curSlide = 0;
    var slideDir = 1;
    var slideTimer = null;
    var isHovering = false;

    function recalcKitaDiscount(){
      var inp = document.getElementById('cgKcalcInput');
      if (!inp) return;
      var raw = String(inp.value || '').replace(/[^\d.,]/g, '').replace(',', '.');
      var reg = parseFloat(raw);
      if (!isFinite(reg) || reg < 0) reg = 0;
      var save = reg * 0.15;
      var finalP = reg - save;

      var regStr = fmtEuro(reg);
      var saveStr = '\u2212' + fmtEuro(save);
      var finalStr = fmtEuro(finalP);

      var rEl = document.getElementById('cgKcalcRegVal');
      var sEl = document.getElementById('cgKcalcSaveVal');
      var fEl = document.getElementById('cgKcalcFinalVal');
      if (rEl) rEl.textContent = regStr;
      if (sEl) sEl.textContent = saveStr;
      if (fEl) fEl.textContent = finalStr;

      var t = KITA_I18N[getLang()];
      var waEl = document.getElementById('cgKcalcWaBtn');
      if (waEl) {
        var msg = t.waCalcMsg.replace('{REG}', regStr).replace('{FINAL}', finalStr);
        waEl.textContent = '\uD83D\uDCAC ' + t.calcWa;
        waEl.href = 'https://wa.me/4917687450322?text=' + encodeURIComponent(msg);
      }
    }

    // Haelt alle 3 Vorteile immer EINZEILIG, zentriert im Button & klar lesbar (Desktop & Mobil)
    function fitKitaPillsLayout(){
      var box = document.getElementById('cgKitaPills');
      if (!box || box.clientWidth < 120) return;

      var t = KITA_I18N[getLang()];
      var useCompact = box.clientWidth < 430;
      var labels = useCompact ? t.pillsMobile : t.pills;
      for (var p = 0; p < 3; p++) {
        var pe = document.getElementById('cgKitaPill' + p);
        if (pe && pe.textContent !== labels[p]) pe.textContent = labels[p];
      }

      var isMob = window.innerWidth <= 640;
      var fs = isMob ? 11.2 : 12.0;
      var minFs = isMob ? 8.8 : 10.6;
      var ls = 0;

      box.style.setProperty('--cg-kita-pill-fs', fs.toFixed(2) + 'px');
      box.style.setProperty('--cg-kita-pill-ls', '0em');

      while (box.scrollWidth > box.clientWidth + 1 && fs > minFs) {
        fs = Math.max(minFs, fs - 0.2);
        if (fs <= 9.6) ls = -0.012;
        box.style.setProperty('--cg-kita-pill-fs', fs.toFixed(2) + 'px');
        box.style.setProperty('--cg-kita-pill-ls', ls.toFixed(3) + 'em');
      }

      // Falls auf einem schmalen Zwischengeraet der volle Text bei minFs noch minimal uebersteht -> kompakte Mobil-Labels nutzen
      if (!useCompact && box.scrollWidth > box.clientWidth + 1) {
        for (var k = 0; k < 3; k++) {
          var pk = document.getElementById('cgKitaPill' + k);
          if (pk) pk.textContent = t.pillsMobile[k];
        }
        fs = isMob ? 11.0 : 11.6;
        box.style.setProperty('--cg-kita-pill-fs', fs.toFixed(2) + 'px');
        box.style.setProperty('--cg-kita-pill-ls', '0em');
        while (box.scrollWidth > box.clientWidth + 1 && fs > minFs) {
          fs = Math.max(minFs, fs - 0.2);
          box.style.setProperty('--cg-kita-pill-fs', fs.toFixed(2) + 'px');
        }
      }
    }

    function updateKitaTexts(){
      var t = KITA_I18N[getLang()];
      var el = function(id){ return document.getElementById(id); };
      if (!el('cgKitaPromoCard')) return;

      el('cgKitaEyebrow').textContent = t.eyebrow;
      el('cgKitaBadge').textContent = t.badge;
      el('cgKitaTitleMain').textContent = t.titleMain;
      el('cgKitaTitleSub').textContent = t.titleSub;
      el('cgKitaDescLead').textContent = t.descLead;
      el('cgKitaDescSub').textContent = t.descSub;
      el('cgKitaRibbon').textContent = t.ribbon;
      el('cgKitaCapPrefix').textContent = t.capPrefix + ' ';
      el('cgKitaCapName').textContent = t.slides[curSlide] || t.slides[0];

      var waBtn = el('cgKitaWaBtn');
      waBtn.textContent = '\uD83D\uDCAC ' + t.btnWa;
      waBtn.href = 'https://wa.me/4917687450322?text=' + encodeURIComponent(t.waMsg);

      el('cgKitaCallBtn').textContent = '\uD83D\uDCDE ' + t.btnCall;
      el('cgKitaCalcOpenBtn').textContent = '\uD83E\uDDEE ' + t.btnCalc;

      if (el('cgKcalcTitle')) {
        el('cgKcalcTitle').textContent = t.calcTitle;
        el('cgKcalcLabel').textContent = t.calcLabel;
        el('cgKcalcRegLbl').textContent = t.calcReg;
        el('cgKcalcSaveLbl').textContent = t.calcSave;
        el('cgKcalcFinalLbl').textContent = t.calcFinal;
        recalcKitaDiscount();
      }
      requestAnimationFrame(fitKitaPillsLayout);
    }

    function goToSlide(idx){
      curSlide = Math.max(0, Math.min(SLIDE_COUNT - 1, idx));
      var track = document.getElementById('cgKitaTrack');
      if (track) track.style.transform = 'translate3d(-' + (curSlide * (100 / SLIDE_COUNT)) + '%,0,0)';

      var slides = document.querySelectorAll('#cgKitaTrack .cg-kita-slide');
      for (var s = 0; s < slides.length; s++) slides[s].classList.toggle('is-active', s === curSlide);

      var dots = document.querySelectorAll('#cgKitaDots .cg-kita-dot');
      for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('is-active', i === curSlide);

      var t = KITA_I18N[getLang()];
      var cap = document.getElementById('cgKitaCapName');
      if (cap) cap.textContent = t.slides[curSlide] || t.slides[0];
    }

    function stepPingPong(){
      if (isHovering) return;
      if (curSlide >= SLIDE_COUNT - 1) slideDir = -1;
      else if (curSlide <= 0) slideDir = 1;
      goToSlide(curSlide + slideDir);
    }

    function resetAutoTimer(){
      if (slideTimer) clearInterval(slideTimer);
      slideTimer = setInterval(stepPingPong, 3000);
    }

    window.__cgV193SyncKita = updateKitaTexts;
    function mountKitaCard(){
      if (document.getElementById('cgKitaPromoCard')) {
        updateKitaTexts();
        return;
      }

      var anchor = null;
      var firstCard = document.querySelector('.cg-v135-svc-card');
      if (firstCard && firstCard.parentElement) {
        anchor = firstCard.parentElement;
      } else {
        var sec = document.querySelector('#leistungen, section[id*="leist" i]');
        if (sec) anchor = sec.querySelector('.container, [class*="grid" i]') || sec;
      }

      var cardEl = buildKitaSection();
      if (anchor && anchor.parentElement) {
        anchor.parentElement.insertBefore(cardEl, anchor.nextSibling);
      } else {
        var preise = document.getElementById('preise');
        if (preise && preise.parentElement) preise.parentElement.insertBefore(cardEl, preise);
        else return;
      }

      var modalEl = buildCalcModal();

      var prevBtn = document.getElementById('cgKitaPrev');
      var nextBtn = document.getElementById('cgKitaNext');
      var stage = document.getElementById('cgKitaStage');

      if (prevBtn) prevBtn.addEventListener('click', function(){
        slideDir = -1;
        goToSlide(curSlide > 0 ? curSlide - 1 : SLIDE_COUNT - 1);
        resetAutoTimer();
      });
      if (nextBtn) nextBtn.addEventListener('click', function(){
        slideDir = 1;
        goToSlide(curSlide < SLIDE_COUNT - 1 ? curSlide + 1 : 0);
        resetAutoTimer();
      });

      var dots = document.querySelectorAll('#cgKitaDots .cg-kita-dot');
      for (var d = 0; d < dots.length; d++) {
        (function(index){
          dots[index].addEventListener('click', function(){
            slideDir = index >= curSlide ? 1 : -1;
            goToSlide(index);
            resetAutoTimer();
          });
        })(d);
      }

      if (stage) {
        stage.addEventListener('mouseenter', function(){ isHovering = true; });
        stage.addEventListener('mouseleave', function(){ isHovering = false; });

        var touchX = 0;
        stage.addEventListener('touchstart', function(e){
          if (e.touches && e.touches[0]) touchX = e.touches[0].clientX;
        }, { passive: true });
        stage.addEventListener('touchend', function(e){
          if (!e.changedTouches || !e.changedTouches[0]) return;
          var dx = e.changedTouches[0].clientX - touchX;
          if (Math.abs(dx) > 36) {
            if (dx < 0) { slideDir = 1; goToSlide(curSlide < SLIDE_COUNT - 1 ? curSlide + 1 : 0); }
            else { slideDir = -1; goToSlide(curSlide > 0 ? curSlide - 1 : SLIDE_COUNT - 1); }
            resetAutoTimer();
          }
        }, { passive: true });
      }

      function openCalc(){
        modalEl.classList.add('is-open');
        recalcKitaDiscount();
        var inp = document.getElementById('cgKcalcInput');
        if (inp) setTimeout(function(){ inp.focus(); inp.select(); }, 50);
      }
      function closeCalc(){ modalEl.classList.remove('is-open'); }

      var openBtn = document.getElementById('cgKitaCalcOpenBtn');
      var closeBtn = document.getElementById('cgKcalcClose');
      var calcInput = document.getElementById('cgKcalcInput');
      if (openBtn) openBtn.addEventListener('click', openCalc);
      if (closeBtn) closeBtn.addEventListener('click', closeCalc);
      modalEl.addEventListener('click', function(e){ if (e.target === modalEl) closeCalc(); });
      document.addEventListener('keydown', function(e){
        if (e.key === 'Escape' && modalEl.classList.contains('is-open')) closeCalc();
      });
      if (calcInput) calcInput.addEventListener('input', recalcKitaDiscount);

      var presets = modalEl.querySelectorAll('.cg-kcalc-preset');
      for (var p = 0; p < presets.length; p++) {
        presets[p].addEventListener('click', function(){
          if (calcInput) {
            calcInput.value = this.getAttribute('data-val') || '10';
            recalcKitaDiscount();
          }
        });
      }

      updateKitaTexts();
      goToSlide(0);
      resetAutoTimer();
      window.addEventListener('resize', fitKitaPillsLayout, { passive: true });
    }

    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(function(muts){
        for (var i = 0; i < muts.length; i++) {
          if (muts[i].attributeName === 'lang') updateKitaTexts();
        window.__cgV193SyncKita = updateKitaTexts;
        }
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function(){ setTimeout(mountKitaCard, 60); }, { once: true });
    } else {
      setTimeout(mountKitaCard, 60);
    }
    window.addEventListener('load', function(){ mountKitaCard(); fitKitaPillsLayout(); }, { once: true });
  } catch (err) {}
})();
;
(function(){
  try {
    function releaseSplashNow(){ if (document.getElementById("cgAufbauSplash")) return;
      try {
        var nodes = document.querySelectorAll('#splashOverlay, #cgSplash, #splash, .splash-overlay');
        for (var i = 0; i < nodes.length; i++) {
          var el = nodes[i];
          if (!el || el.nodeType !== 1) continue;
          el.classList.add('splash-done', 'hidden', 'is-hidden');
          el.style.setProperty('opacity', '0', 'important');
          el.style.setProperty('pointer-events', 'none', 'important');
          el.style.setProperty('visibility', 'hidden', 'important');
          el.style.setProperty('display', 'none', 'important');
        }
        if (document.body) {
          document.body.classList.remove('splash-lock', 'no-scroll', 'intro-lock');
          if (getComputedStyle(document.body).overflow === 'hidden') document.body.style.overflow = '';
        }
        if (document.documentElement && getComputedStyle(document.documentElement).overflow === 'hidden') {
          document.documentElement.style.overflow = '';
        }
      } catch (e) {}
    }
    function releaseIfStuck(){
      try {
        if (document.documentElement.classList.contains('cg-v158-no-splash')) { releaseSplashNow(); return; }
        var nodes = document.querySelectorAll('#splashOverlay, #cgSplash, #splash, .splash-overlay');
        for (var i = 0; i < nodes.length; i++) {
          var el = nodes[i];
          if (!el || el.nodeType !== 1) continue;
          var cs = getComputedStyle(el);
          if (cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.05) {
            releaseSplashNow();
            break;
          }
        }
      } catch (e) {}
    }
    if (document.documentElement.classList.contains('cg-v158-no-splash')) {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', releaseSplashNow, { once: true });
      else releaseSplashNow();
      setTimeout(releaseSplashNow, 120);
      setTimeout(releaseSplashNow, 500);
    }
    window.addEventListener('error', function(){ setTimeout(releaseIfStuck, 1200); });
    setTimeout(releaseIfStuck, 6800);
    setTimeout(releaseIfStuck, 9500);
    document.addEventListener('click', function(e){
      var sp = e.target && e.target.closest && e.target.closest('#splashOverlay, #cgSplash, .splash-overlay');
      if (sp) setTimeout(releaseSplashNow, 160);
    }, true);
  } catch (err) {}
})();

;/* === MODULE: cleango-mod-03.js === */
(function(){
  try {
    var PARTNER_I18N = {
      de: {
        eyebrow: 'B2B-Kooperation in Berlin',
        badge: '20 % \u00b7 Staffel \u00b7 20%+',
        titleLine1: 'F\u00fcr W\u00e4schereien, Vollreinigungen,',
        titleLine2: 'Schneidereien & Antik-Teppichhandel',
        titleSub: 'Teppichreinigung im eigenen Namen & gegenseitige Kooperation',
        leadLines: [
          'Wir holen ab, waschen 100\u00a0% Bio und liefern p\u00fcnktlich zur\u00fcck.',
          'Ihre Endkundenpreise & Gewinnspanne bestimmen Sie selbst.'
        ],
        tabExclTitle: 'Direkt-Start 20%',
        tabExclSub: '3-Jahres-Vertrag',
        tabFlexTitle: 'Flex-Staffel 5\u201320%',
        tabFlexSub: 'Alle 6 Mon. +3 %',
        tabAntikTitle: 'Antik & Perser 20%+',
        tabAntikSub: 'Gegenseitige Kooperation',
        exclShort: [
          'Sofort 20\u00a0% ab Tag\u00a01 \u2013 3\u00a0Jahre Exklusiv-Partnerschaft.',
          'Nach 3\u00a0Jahren dauerhaft 20\u00a0% bei aktiver Zusammenarbeit.'
        ],
        exclMoreToggleShow: '\u25B8 Vertragsregeln (\u00a7\u00a7 1\u20136) anzeigen',
        exclMoreToggleHide: '\u25BE Vertragsregeln ausblenden',
        exclMoreLines: [
          'Keine Vergabe an Drittanbieter w\u00e4hrend der 3\u00a0Jahre.',
          'Bei schuldhaftem Versto\u00df gelten Vertragsstrafe & Schadensersatz (dt. Recht, Berlin).',
          'Bei 3\u00a0Monaten ohne Auftrag oder R\u00fcckmeldung nach Ablauf endet der Vertrag (Neuabschluss n\u00f6tig).'
        ],
        flexSteps: [
          { pct: '5 %',  lbl: 'Start' },
          { pct: '8 %',  lbl: '6 Mon.' },
          { pct: '11 %', lbl: '12 Mon.' },
          { pct: '14 %', lbl: '18 Mon.' },
          { pct: '17 %', lbl: '24 Mon.' },
          { pct: '20 %', lbl: '2,5 J. Max', max: true }
        ],
        flexShort: [
          'Start 5\u00a0% \u2013 alle 6\u00a0Monate +3\u00a0% bis max. 20\u00a0% (nach 2,5\u00a0J.).',
          'Bei K\u00fcndigung oder \u00fcber 2\u00a0Mon. Inaktivit\u00e4t zur\u00fcck auf 5\u00a0%.'
        ],
        antikTag: 'Nur f\u00fcr Antik- & Perserteppich-H\u00e4ndler / Reparaturwerkst\u00e4tten',
        antikShort: [
          'Gegenseitige Kooperation: Bio-W\u00e4sche bei uns \u2194 persische Handn\u00e4hte & Reparatur bei Ihnen.',
          'Durch faire Gegenleistung sind exklusiv h\u00f6here Prozente (20\u00a0%+) m\u00f6glich.'
        ],
        antikMoreShow: '\u25B8 Details zur gegenseitigen Kooperation anzeigen',
        antikMoreHide: '\u25BE Details ausblenden',
        antikMoreLines: [
          'Reinigungsauftr\u00e4ge f\u00fcr Clean&Go \u2013 im Gegenzug erhalten Sie unsere Fransen-, Kanten- & Handnaht-Auftr\u00e4ge.',
          'Beiderseitig unterzeichnete Vereinbarung mit striktem gegenseitigem Kundenschutz.',
          'Individuelle Prozente (20\u00a0%+) werden pers\u00f6nlich vor Ort im Vertrag festgehalten.'
        ],
        btnField: '\uD83E\uDD1D Au\u00dfendienst / Interesse',
        btnContract: '\uD83D\uDCC4 Vertrag (PDF)',
        btnWa: '\uD83D\uDCAC WhatsApp B2B',
        waQuick: 'Hallo Clean&Go Team, wir interessieren uns f\u00fcr eine B2B-Teppichreinigungs-Kooperation in Berlin (Standard-Partner oder gegenseitige Kooperation Antik-/Perserteppich-Reparatur).',
        ribbon: 'B2B \u00b7 Berlin Partner',
        capPrefix: 'Partner-Branche:',
        slides: [
          'Vollreinigung in Berlin',
          'Textilpflege & Annahmestelle',
          'W\u00e4scherei & Textilpflege',
          '\u00c4nderungs- & Ma\u00dfschneiderei',
          'Antik- & Perserteppich-Handel \u00b7 Reparatur'
        ],
        leadTitle: 'Au\u00dfendienst-Termin & Interesse',
        leadSub: 'Tragen Sie kurz Ihre Betriebsdaten ein. Unser Au\u00dfendienst besucht Sie in Berlin und bringt die passende Vereinbarung mit.',
        fCompany: 'Firmenname / Laden *',
        fBranch: 'Branche',
        branches: [
          'Vollreinigung',
          'W\u00e4scherei',
          '\u00c4nderungs- / Ma\u00dfschneiderei',
          'Textilpflege / Annahmestelle',
          'Antik- & Perserteppich-Handel / Reparaturwerkstatt'
        ],
        fContact: 'Ansprechpartner *',
        fPhone: 'Telefon / WhatsApp *',
        fAddr: 'Stra\u00dfe & Bezirk in Berlin',
        fModel: 'Gew\u00fcnschtes Modell',
        models: [
          'Direkt-Start 20% (3-Jahres-Vertrag)',
          'Flex-Staffel (Start 5 % bis 20 %)',
          'Gegenseitige Kooperation 20%+ (nur Antik- & Perser-Reparatur)'
        ],
        fDate: 'Wunschtermin Au\u00dfendienst (optional)',
        fNote: 'Kurze Notiz (optional)',
        sendWa: '\uD83D\uDCAC Per WhatsApp anfordern',
        sendMail: '\u2709\uFE0F Per E-Mail senden',
        docTitle: 'Kooperationsvertr\u00e4ge (PDF)',
        docSub: 'Vertrag w\u00e4hlen, ausf\u00fcllen & als PDF speichern.',
docOptStdT: 'Standard (20 %)',
docOptStdS: '3 Jahre \u00b7 Reinigung & W\u00e4scherei',
docOptAntikT: 'Antik & Perser (20%+)',
docOptAntikS: 'Gegenseitige Kooperation',
docStdHead: 'B2B-Kooperationsvertrag (20 %)',
docStdMeta: '3-Jahres-Vertrag',
docStdBullets: [
  '20 % Partner-Rabatt ab Tag 1',
  '3 Jahre Exklusivit\u00e4t (Teppichreinigung)',
  'Dauerhaft 20 % bei aktiver Zusammenarbeit',
  'Deutsches Recht \u00b7 Gerichtsstand Berlin'
],
docAntikHead: 'Kooperation Antik & Perser (20%+)',
docAntikMeta: 'Reinigung \u2194 Reparatur',
docAntikBullets: [
  'F\u00fcr Antik- & Perserteppich-Werkst\u00e4tten',
  'Gegenseitig: Bio-W\u00e4sche \u2194 Handreparatur',
  'Sonderkonditionen (20%+) direkt eintragbar',
  'Kundenschutz \u00b7 Gerichtsstand Berlin'
],
        docOpenPrint: '\uD83D\uDDA8\uFE0F \u00d6ffnen, Ausf\u00fcllen & PDF',
        docDownload: '\u2B07\uFE0F Formular herunterladen',
        closeTxt: 'Fenster schlie\u00dfen'
      },
      tr: {
        eyebrow: 'Berlin B2B \u0130\u015f Ortakl\u0131\u011f\u0131',
        badge: '%20 \u00b7 Kademe \u00b7 %20+',
        titleLine1: 'Kuru Temizleme, \u00c7ama\u015f\u0131rhane,',
        titleLine2: 'Terzi & Antika Hal\u0131 At\u00f6lyeleri',
        titleSub: 'Kendi ad\u0131n\u0131zla hal\u0131 y\u0131kama & kar\u015f\u0131l\u0131kl\u0131 i\u015f birli\u011fi',
        leadLines: [
          'Kap\u0131dan al\u0131r, %100 Bio y\u0131kar ve zaman\u0131nda teslim ederiz.',
          'M\u00fc\u015fteri fiyatlar\u0131n\u0131 ve k\u00e2r marj\u0131n\u0131 siz belirlersiniz.'
        ],
        tabExclTitle: 'Hemen %20',
        tabExclSub: '3 Y\u0131ll\u0131k S\u00f6zle\u015fme',
        tabFlexTitle: 'Esnek %5\u2013%20',
        tabFlexSub: '6 Ayda +%3',
        tabAntikTitle: 'Antika & \u0130ran %20+',
        tabAntikSub: 'Kar\u015f\u0131l\u0131kl\u0131 Ortakl\u0131k',
        exclShort: [
          '\u0130lk g\u00fcnden %20 \u2013 3 y\u0131ll\u0131k \u00f6zel i\u015f ortakl\u0131\u011f\u0131.',
          '3 y\u0131l sonunda aktif \u00e7al\u0131\u015fmada kal\u0131c\u0131 %20.'
        ],
        exclMoreToggleShow: '\u25B8 S\u00f6zle\u015fme detaylar\u0131 (\u00a7\u00a7 1\u20136)',
        exclMoreToggleHide: '\u25BE Detaylar\u0131 gizle',
        exclMoreLines: [
          '3 y\u0131l boyunca \u00fc\u00e7\u00fcnc\u00fc firmalara i\u015f verilmez.',
          '\u0130hlal durumunda Alman hukukuna g\u00f6re cezai \u015fart ve tazminat ge\u00e7erlidir (Berlin).',
          '3 ay sipari\u015f/d\u00f6n\u00fc\u015f olmazsa s\u00f6zle\u015fme sona erer (yeni s\u00f6zle\u015fme gerekir).'
        ],
        flexSteps: [
          { pct: '%5',  lbl: 'Ba\u015fl.' },
          { pct: '%8',  lbl: '6 Ay' },
          { pct: '%11', lbl: '12 Ay' },
          { pct: '%14', lbl: '18 Ay' },
          { pct: '%17', lbl: '24 Ay' },
          { pct: '%20', lbl: '2,5 Y\u0131l Max', max: true }
        ],
        flexShort: [
          '%5 ba\u015flang\u0131\u00e7 \u2013 her 6 ayda +%3, 2,5 y\u0131lda maks. %20.',
          '\u0130ptal veya 2+ ay i\u015fsiz d\u00f6nemde oran %5\'e d\u00f6ner.'
        ],
        antikTag: 'Sadece Antika & \u0130ran Hal\u0131c\u0131lar\u0131 / Tamir At\u00f6lyeleri i\u00e7in',
        antikShort: [
          'Kar\u015f\u0131l\u0131kl\u0131 i\u015f birli\u011fi: Bio y\u0131kama bizde \u2194 \u0130ran/Pers el diki\u015fi & tamir sizde.',
          'Kar\u015f\u0131l\u0131kl\u0131 hizmet sayesinde %20 \u00fczerinde \u00f6zel y\u00fcksek oranlar m\u00fcmk\u00fcnd\u00fcr.'
        ],
        antikMoreShow: '\u25B8 Kar\u015f\u0131l\u0131kl\u0131 ortakl\u0131k detaylar\u0131',
        antikMoreHide: '\u25BE Detaylar\u0131 gizle',
        antikMoreLines: [
          'Y\u0131kama sipari\u015flerini Clean&Go\'ya verirsiniz \u2013 biz de sa\u00e7ak, kenar ve el diki\u015fi i\u015flerini size y\u00f6nlendiririz.',
          '\u0130ki taraf\u0131n kar\u015f\u0131l\u0131kl\u0131 imzalad\u0131\u011f\u0131, m\u00fc\u015fteri korumal\u0131 \u00f6zel s\u00f6zle\u015fme.',
          '%20+ \u00f6zel indirim oran\u0131 yerinde g\u00f6r\u00fc\u015f\u00fclerek s\u00f6zle\u015fmeye yaz\u0131l\u0131r.'
        ],
        btnField: '\uD83E\uDD1D Saha Ekibi / Randevu',
        btnContract: '\uD83D\uDCC4 S\u00f6zle\u015fme (PDF)',
        btnWa: '\uD83D\uDCAC WhatsApp B2B',
        waQuick: 'Merhaba Clean&Go ekibi, Berlin\'deki i\u015fletmemiz i\u00e7in hal\u0131 y\u0131kama i\u015f ortakl\u0131\u011f\u0131 hakk\u0131nda g\u00f6r\u00fc\u015fmek istiyoruz.',
        ribbon: 'B2B \u00b7 Berlin Partner',
        capPrefix: 'Partner Sekt\u00f6r:',
        slides: [
          'Berlin Kuru Temizleme',
          'Tekstil Bak\u0131m & Teslim Noktas\u0131',
          '\u00c7ama\u015f\u0131rhane & Tekstil At\u00f6lyesi',
          'Terzi & Tadilat At\u00f6lyesi',
          'Antika & \u0130ran Hal\u0131s\u0131 \u00b7 Tamir & Onar\u0131m'
        ],
        leadTitle: 'Saha Ziyareti & \u0130\u015f Ortakl\u0131\u011f\u0131 Talebi',
        leadSub: 'Bilgilerinizi girin, saha ekibimiz Berlin\'deki i\u015fletmenizi ziyaret edip uygun s\u00f6zle\u015fmeyi getirsin.',
        fCompany: '\u0130\u015fletme Ad\u0131 *',
        fBranch: 'Sekt\u00f6r',
        branches: [
          'Kuru Temizleme',
          '\u00c7ama\u015f\u0131rhane',
          'Terzi / Tadilat',
          'Tekstil Bak\u0131m',
          'Antika & \u0130ran Hal\u0131s\u0131 / Tamir At\u00f6lyesi'
        ],
        fContact: 'Yetkili Ki\u015fi *',
        fPhone: 'Telefon / WhatsApp *',
        fAddr: 'Berlin Adres & Semt',
        fModel: 'Tercih Edilen Model',
        models: [
          'Hemen %20 (3 Y\u0131ll\u0131k S\u00f6zle\u015fme)',
          'Esnek Kademe (%5 \u2192 %20)',
          'Kar\u015f\u0131l\u0131kl\u0131 Ortakl\u0131k %20+ (Sadece Antika & Tamir)'
        ],
        fDate: 'Uygun g\u00fcn/saat (iste\u011fe ba\u011fl\u0131)',
        fNote: 'K\u0131sa not (iste\u011fe ba\u011fl\u0131)',
        sendWa: '\uD83D\uDCAC WhatsApp ile G\u00f6nder',
        sendMail: '\u2709\uFE0F E-Posta ile G\u00f6nder',
        docTitle: '\u0130\u015f Ortakl\u0131\u011f\u0131 S\u00f6zle\u015fmeleri (PDF)',
        docSub: 'Vertrag w\u00e4hlen, ausf\u00fcllen & als PDF speichern.',
docOptStdT: 'Standard (20 %)',
docOptStdS: '3 Jahre \u00b7 Reinigung & W\u00e4scherei',
docOptAntikT: 'Antik & Perser (20%+)',
docOptAntikS: 'Gegenseitige Kooperation',
docStdHead: 'B2B-Kooperationsvertrag (20 %)',
docStdMeta: '3-Jahres-Vertrag',
docStdBullets: [
  '20 % Partner-Rabatt ab Tag 1',
  '3 Jahre Exklusivit\u00e4t (Teppichreinigung)',
  'Dauerhaft 20 % bei aktiver Zusammenarbeit',
  'Deutsches Recht \u00b7 Gerichtsstand Berlin'
],
docAntikHead: 'Kooperation Antik & Perser (20%+)',
docAntikMeta: 'Reinigung \u2194 Reparatur',
docAntikBullets: [
  'F\u00fcr Antik- & Perserteppich-Werkst\u00e4tten',
  'Gegenseitig: Bio-W\u00e4sche \u2194 Handreparatur',
  'Sonderkonditionen (20%+) direkt eintragbar',
  'Kundenschutz \u00b7 Gerichtsstand Berlin'
],
        docOpenPrint: '\uD83D\uDDA8\uFE0F A\u00e7, Doldur & PDF',
        docDownload: '\u2B07\uFE0F Formu \u0130ndir',
        closeTxt: 'Pencereyi kapat'
      },
      en: {
        eyebrow: 'B2B Partnership in Berlin',
        badge: '20% \u00b7 Tiers \u00b7 20%+',
        titleLine1: 'For Laundries, Dry Cleaners,',
        titleLine2: 'Tailors & Antique Rug Shops',
        titleSub: 'Carpet cleaning under your brand & mutual restoration partnership',
        leadLines: [
          'We pick up, wash 100% organic and deliver back on time.',
          'You set your own retail prices and profit margin.'
        ],
        tabExclTitle: 'Instant 20%',
        tabExclSub: '3-Year Contract',
        tabFlexTitle: 'Flex 5\u201320%',
        tabFlexSub: '+3% / 6 mo.',
        tabAntikTitle: 'Antique & Persian 20%+',
        tabAntikSub: 'Mutual Cooperation',
        exclShort: [
          'Instant 20% from day one \u2013 3-year exclusive partnership.',
          'Permanent 20% rate after 3 years while active.'
        ],
        exclMoreToggleShow: '\u25B8 Show contract terms (\u00a7\u00a7 1\u20136)',
        exclMoreToggleHide: '\u25BE Hide contract terms',
        exclMoreLines: [
          'No outsourcing to third-party carpet cleaners during the 3 years.',
          'Breach triggers contractual penalty & damages under German law (Berlin).',
          'Ends automatically after 3 months without orders/response after year 3.'
        ],
        flexSteps: [
          { pct: '5%',  lbl: 'Start' },
          { pct: '8%',  lbl: '6 mo.' },
          { pct: '11%', lbl: '12 mo.' },
          { pct: '14%', lbl: '18 mo.' },
          { pct: '17%', lbl: '24 mo.' },
          { pct: '20%', lbl: '2.5y Max', max: true }
        ],
        flexShort: [
          'Start at 5% \u2013 +3% every 6 months up to 20% (after 2.5 yrs).',
          'Cancellation or 2+ months inactivity resets to 5%.'
        ],
        antikTag: 'Exclusively for Antique & Persian Rug Dealers / Repair Workshops',
        antikShort: [
          'Mutual cooperation: Bio wash at Clean&Go \u2194 Persian hand-stitching & repair at your workshop.',
          'Reciprocal repair exchange unlocks higher partner discounts above 20% (20%+).'
        ],
        antikMoreShow: '\u25B8 Show mutual cooperation details',
        antikMoreHide: '\u25BE Hide details',
        antikMoreLines: [
          'Wash orders for Clean&Go \u2013 in return we refer fringe, edge & hand-stitching jobs directly to you.',
          'Mutually signed B2B agreement with strict mutual customer protection.',
          'Custom percentages above 20% are agreed personally and entered directly into the contract.'
        ],
        btnField: '\uD83E\uDD1D Book Field Visit',
        btnContract: '\uD83D\uDCC4 Contract (PDF)',
        btnWa: '\uD83D\uDCAC WhatsApp B2B',
        waQuick: 'Hello Clean&Go team, we are interested in a B2B carpet partnership in Berlin (standard partner or mutual antique/Persian rug repair cooperation).',
        ribbon: 'B2B \u00b7 Berlin Partner',
        capPrefix: 'Partner Category:',
        slides: [
          'Berlin Dry Cleaner',
          'Textile Care & Drop-Off',
          'Commercial Laundry',
          'Tailoring & Alterations',
          'Antique & Persian Rug Shop \u00b7 Repair'
        ],
        leadTitle: 'Request Field Visit & Partner Info',
        leadSub: 'Enter your shop details below. Our Berlin representative will visit your shop with the matching agreement.',
        fCompany: 'Business / Shop Name *',
        fBranch: 'Business Type',
        branches: [
          'Dry Cleaner',
          'Laundry',
          'Tailor / Alterations',
          'Textile Care Drop-off',
          'Antique & Persian Rug Shop / Restoration'
        ],
        fContact: 'Contact Person *',
        fPhone: 'Phone / WhatsApp *',
        fAddr: 'Street & Berlin District',
        fModel: 'Preferred Model',
        models: [
          'Instant 20% Start (3-Year Contract)',
          'Flex Tiers (5% up to 20%)',
          'Mutual Cooperation 20%+ (Antique & Persian Repair Only)'
        ],
        fDate: 'Preferred visit date/time (optional)',
        fNote: 'Short note (optional)',
        sendWa: '\uD83D\uDCAC Send via WhatsApp',
        sendMail: '\u2709\uFE0F Send via Email',
        docTitle: 'Partner Agreements (PDF)',
        docSub: 'Vertrag w\u00e4hlen, ausf\u00fcllen & als PDF speichern.',
docOptStdT: 'Standard (20 %)',
docOptStdS: '3 Jahre \u00b7 Reinigung & W\u00e4scherei',
docOptAntikT: 'Antik & Perser (20%+)',
docOptAntikS: 'Gegenseitige Kooperation',
docStdHead: 'B2B-Kooperationsvertrag (20 %)',
docStdMeta: '3-Jahres-Vertrag',
docStdBullets: [
  '20 % Partner-Rabatt ab Tag 1',
  '3 Jahre Exklusivit\u00e4t (Teppichreinigung)',
  'Dauerhaft 20 % bei aktiver Zusammenarbeit',
  'Deutsches Recht \u00b7 Gerichtsstand Berlin'
],
docAntikHead: 'Kooperation Antik & Perser (20%+)',
docAntikMeta: 'Reinigung \u2194 Reparatur',
docAntikBullets: [
  'F\u00fcr Antik- & Perserteppich-Werkst\u00e4tten',
  'Gegenseitig: Bio-W\u00e4sche \u2194 Handreparatur',
  'Sonderkonditionen (20%+) direkt eintragbar',
  'Kundenschutz \u00b7 Gerichtsstand Berlin'
],
        docOpenPrint: '\uD83D\uDDA8\uFE0F Open, Fill & Save PDF',
        docDownload: '\u2B07\uFE0F Download Form',
        closeTxt: 'Close window'
      }
    };

    var PARTNER_SRCS = [
      './assets/partner/partner-1.webp?v=161',
      './assets/partner/partner-2.webp?v=161',
      './assets/partner/partner-3.webp?v=161',
      './assets/partner/partner-4.webp?v=161',
      './assets/partner/partner-5.webp?v=161'
    ];
    var CONTRACT_STD   = './assets/partner/CleanGo_Kooperationsvertrag_20Prozent.html?v=429';
    var CONTRACT_ANTIK = './assets/partner/CleanGo_Gegenseitige_Kooperation_Antik_Perser.html?v=429';
    var P_COUNT = PARTNER_SRCS.length;
    var moreOpen = false;
    var antikMoreOpen = false;
    var activeDocKind = 'std';
    var lastLang = '';

    function getLang(){
      var l = (window.__cgCurrentLang || document.documentElement.getAttribute('lang') || 'de').toLowerCase().slice(0, 2);
      return PARTNER_I18N[l] ? l : 'de';
    }
    function getContractUrlWithBack(kind){
      var base = (kind === 'antik') ? CONTRACT_ANTIK : CONTRACT_STD;
      var baseHref = window.location.href.split('#')[0].replace(/([?&])nosplash=1(&?)/ig, function(m, p1, p2){ return p2 ? p1 : ''; }).replace(/[?&]$/, '');
      var sep = baseHref.indexOf('?') === -1 ? '?' : '&';
      var cur = baseHref + sep + 'nosplash=1#cgPartnerPromoCard';
      return base + '?back=' + encodeURIComponent(cur);
    }

    function buildPartnerCard(){
      var wrap = document.createElement('div');
      wrap.id = 'cgPartnerPromoCard';
      wrap.className = 'cg-pt-wrap';
      var slidesHtml = '';
      var dotsHtml = '';
      for (var i = 0; i < P_COUNT; i++) {
        slidesHtml += '<div class="cg-pt-slide' + (i === 0 ? ' is-active' : '') + '"><img src="' + PARTNER_SRCS[i] + '" alt="Kooperationspartner Berlin ' + (i + 1) + '" decoding="async"></div>';
        dotsHtml += '<button type="button" class="cg-pt-dot' + (i === 0 ? ' is-active' : '') + '" data-idx="' + i + '" aria-label="Partner ' + (i + 1) + '"></button>';
      }
      wrap.innerHTML = '' +
        '<div class="cg-pt-card">' +
          '<div class="cg-pt-left">' +
            '<div class="cg-pt-top-row"><span class="cg-pt-eyebrow" id="cgPtEyebrow"></span><span class="cg-pt-badge" id="cgPtBadge"></span></div>' +
            '<h3 class="cg-pt-title"><span class="cg-pt-title-main" id="cgPtTitleMain"><span class="cg-pt-h-line" id="cgPtTitleL1"></span><span class="cg-pt-h-line" id="cgPtTitleL2"></span></span><span class="cg-pt-title-sub" id="cgPtTitleSub"></span></h3>' +
            '<div class="cg-pt-lines" id="cgPtDescLines"></div>' +
            '<div class="cg-pt-tabs" role="tablist">' +
              '<button type="button" class="cg-pt-tab is-active" id="cgPtTabExcl" data-mode="excl" role="tab" aria-selected="true"><strong id="cgPtTabExclT"></strong><span id="cgPtTabExclS"></span></button>' +
              '<button type="button" class="cg-pt-tab" id="cgPtTabFlex" data-mode="flex" role="tab" aria-selected="false"><strong id="cgPtTabFlexT"></strong><span id="cgPtTabFlexS"></span></button>' +
              '<button type="button" class="cg-pt-tab is-antik" id="cgPtTabAntik" data-mode="antik" role="tab" aria-selected="false"><strong id="cgPtTabAntikT"></strong><span id="cgPtTabAntikS"></span></button>' +
            '</div>' +
            '<div class="cg-pt-panel is-active" id="cgPtPanelExcl">' +
              '<div class="cg-pt-plain-box"><div id="cgPtExclShort"></div><button type="button" class="cg-pt-more-toggle" id="cgPtMoreToggle"></button><div class="cg-pt-more-body" id="cgPtMoreBody"></div></div>' +
            '</div>' +
            '<div class="cg-pt-panel" id="cgPtPanelFlex">' +
              '<div class="cg-pt-steps" id="cgPtSteps"></div><div class="cg-pt-plain-box" id="cgPtFlexLines"></div>' +
            '</div>' +
            '<div class="cg-pt-panel" id="cgPtPanelAntik">' +
              '<div class="cg-pt-plain-box"><span class="cg-pt-antik-tag" id="cgPtAntikTag"></span><div id="cgPtAntikShort"></div><button type="button" class="cg-pt-more-toggle" id="cgPtAntikMoreToggle"></button><div class="cg-pt-more-body" id="cgPtAntikMoreBody"></div></div>' +
            '</div>' +
            '<div class="cg-pt-actions">' +
              '<button type="button" id="cgPtOpenLeadBtn" class="cg-pt-btn-pri"></button>' +
              '<button type="button" id="cgPtOpenDocBtn" class="cg-pt-btn-doc"></button>' +
              '<a id="cgPtWaBtn" class="cg-pt-btn-wa" href="#" target="_blank" rel="noopener"></a>' +
            '</div>' +
          '</div>' +
          '<div class="cg-pt-stage" id="cgPtStage">' +
            '<span class="cg-pt-ribbon" id="cgPtRibbon"></span>' +
            '<div class="cg-pt-viewport">' +
              '<div class="cg-pt-track" id="cgPtTrack">' + slidesHtml + '</div>' +
              '<button type="button" class="cg-pt-nav prev" id="cgPtPrev" aria-label="Vorheriges Bild">&#8249;</button>' +
              '<button type="button" class="cg-pt-nav next" id="cgPtNext" aria-label="N\u00e4chstes Bild">&#8250;</button>' +
            '</div>' +
            '<div class="cg-pt-capbar">' +
              '<span class="cg-pt-cap-txt"><span class="cg-pt-cap-sub" id="cgPtCapPrefix"></span><span id="cgPtCapName"></span></span>' +
              '<div class="cg-pt-dots" id="cgPtDots">' + dotsHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      return wrap;
    }

    function buildModals(){
      if (!document.getElementById('cgPartnerLeadModal')) {
        var m1 = document.createElement('div');
        m1.id = 'cgPartnerLeadModal';
        m1.className = 'cg-pt-overlay';
        m1.setAttribute('role', 'dialog');
        m1.setAttribute('aria-modal', 'true');
        m1.innerHTML = '' +
          '<div class="cg-pt-dialog">' +
            '<div class="cg-pt-dhead"><h4 class="cg-pt-dtitle" id="cgPtLeadTitle"></h4><button type="button" class="cg-pt-dclose" id="cgPtLeadClose" aria-label="Schlie\u00dfen">&times;</button></div>' +
            '<p class="cg-pt-dsub" id="cgPtLeadSub"></p>' +
            '<div class="cg-pt-fgrid">' +
              '<div class="cg-pt-field"><label for="cgPtInCompany" id="cgPtLblCompany"></label><input id="cgPtInCompany" class="cg-pt-input" type="text" required></div>' +
              '<div class="cg-pt-field"><label for="cgPtInBranch" id="cgPtLblBranch"></label><select id="cgPtInBranch" class="cg-pt-input"></select></div>' +
              '<div class="cg-pt-field"><label for="cgPtInContact" id="cgPtLblContact"></label><input id="cgPtInContact" class="cg-pt-input" type="text" required></div>' +
              '<div class="cg-pt-field"><label for="cgPtInPhone" id="cgPtLblPhone"></label><input id="cgPtInPhone" class="cg-pt-input" type="tel" required></div>' +
              '<div class="cg-pt-field full"><label for="cgPtInAddr" id="cgPtLblAddr"></label><input id="cgPtInAddr" class="cg-pt-input" type="text"></div>' +
              '<div class="cg-pt-field full"><label for="cgPtInModel" id="cgPtLblModel"></label><select id="cgPtInModel" class="cg-pt-input"></select></div>' +
              '<div class="cg-pt-field"><label for="cgPtInDate" id="cgPtLblDate"></label><input id="cgPtInDate" class="cg-pt-input" type="text" placeholder="z. B. Di. 10-14 Uhr"></div>' +
              '<div class="cg-pt-field"><label for="cgPtInNote" id="cgPtLblNote"></label><input id="cgPtInNote" class="cg-pt-input" type="text"></div>' +
            '</div>' +
            '<div class="cg-pt-dactions"><button type="button" class="cg-pt-btn-wa" id="cgPtSendWa"></button><button type="button" class="cg-pt-btn-pri" id="cgPtSendMail"></button></div>' +
            '<div class="cg-pt-close-bar"><button type="button" class="cg-pt-close-link" id="cgPtLeadClose2"></button></div>' +
          '</div>';
        document.body.appendChild(m1);
      }
      if (!document.getElementById('cgPartnerContractModal')) {
        var m2 = document.createElement('div');
        m2.id = 'cgPartnerContractModal';
        m2.className = 'cg-pt-overlay';
        m2.setAttribute('role', 'dialog');
        m2.setAttribute('aria-modal', 'true');
        m2.innerHTML = '' +
          '<div class="cg-pt-dialog">' +
            '<div class="cg-pt-dhead"><h4 class="cg-pt-dtitle" id="cgPtDocTitle"></h4><button type="button" class="cg-pt-dclose" id="cgPtDocClose" aria-label="Schlie\u00dfen">&times;</button></div>' +
            '<p class="cg-pt-dsub" id="cgPtDocSub"></p>' +
            '<div class="cg-pt-doc-switch">' +
              '<button type="button" class="cg-pt-doc-opt is-active" id="cgPtDocOptStd" data-doc="std"><strong id="cgPtDocOptStdT"></strong><span id="cgPtDocOptStdS"></span></button>' +
              '<button type="button" class="cg-pt-doc-opt" id="cgPtDocOptAntik" data-doc="antik"><strong id="cgPtDocOptAntikT"></strong><span id="cgPtDocOptAntikS"></span></button>' +
            '</div>' +
            '<div class="cg-pt-doc-preview">' +
              '<div class="cg-pt-doc-head"><img class="cg-logo-img" src="./assets/logo.png?v=427" alt="Clean&Go Logo" onerror="this.style.display=\'none\'"><div><strong id="cgPtDocHeadTxt"></strong><span id="cgPtDocMetaTxt" style="font-size:11px;opacity:0.78"></span></div></div>' +
              '<div class="cg-pt-doc-list" id="cgPtDocBullets"></div>' +
            '</div>' +
            '<div class="cg-pt-dactions"><a id="cgPtDocOpenLink" class="cg-pt-btn-pri" href="' + CONTRACT_STD + '"></a><a id="cgPtDocDlLink" class="cg-pt-btn-doc" href="' + CONTRACT_STD + '" download="CleanGo_Kooperationsvertrag_20Prozent.html?v=429"></a></div>' +
            '<div class="cg-pt-close-bar"><button type="button" class="cg-pt-close-link" id="cgPtDocClose2"></button></div>' +
          '</div>';
        document.body.appendChild(m2);
      }
    }

    var pSlide = 0, pDir = 1, pTimer = null, pHover = false;

    function goPartnerSlide(idx){
      pSlide = Math.max(0, Math.min(P_COUNT - 1, idx));
      var track = document.getElementById('cgPtTrack');
      if (track) track.style.transform = 'translate3d(-' + (pSlide * (100 / P_COUNT)) + '%,0,0)';
      var slides = document.querySelectorAll('#cgPtTrack .cg-pt-slide');
      for (var s = 0; s < slides.length; s++) slides[s].classList.toggle('is-active', s === pSlide);
      var dots = document.querySelectorAll('#cgPtDots .cg-pt-dot');
      for (var d = 0; d < dots.length; d++) dots[d].classList.toggle('is-active', d === pSlide);
      var t = PARTNER_I18N[getLang()];
      var cap = document.getElementById('cgPtCapName');
      if (cap) cap.textContent = t.slides[pSlide] || t.slides[0];
    }

    function stepPartnerPingPong(){
      if (pHover) return;
      if (pSlide >= P_COUNT - 1) pDir = -1;
      else if (pSlide <= 0) pDir = 1;
      goPartnerSlide(pSlide + pDir);
    }

    function resetPartnerTimer(){
      if (pTimer) clearInterval(pTimer);
      pTimer = setInterval(stepPartnerPingPong, 3200);
    }

    function renderDocPreview(){
      var t = PARTNER_I18N[getLang()];
      var el = function(id){ return document.getElementById(id); };
      if (!el('cgPtDocBullets')) return;
      var isAntik = (activeDocKind === 'antik');
      if (el('cgPtDocOptStd')) el('cgPtDocOptStd').classList.toggle('is-active', !isAntik);
      if (el('cgPtDocOptAntik')) el('cgPtDocOptAntik').classList.toggle('is-active', isAntik);
      if (el('cgPtDocHeadTxt')) el('cgPtDocHeadTxt').textContent = isAntik ? t.docAntikHead : t.docStdHead;
      if (el('cgPtDocMetaTxt')) el('cgPtDocMetaTxt').textContent = isAntik ? t.docAntikMeta : t.docStdMeta;

      var bullets = isAntik ? t.docAntikBullets : t.docStdBullets;
      var bHtml = '';
      for (var u = 0; u < bullets.length; u++) bHtml += '<span>\u2022 ' + bullets[u] + '</span>';
      el('cgPtDocBullets').innerHTML = bHtml;

      var openLink = el('cgPtDocOpenLink');
      var dlLink   = el('cgPtDocDlLink');
      if (openLink) {
        openLink.textContent = t.docOpenPrint;
        openLink.href = getContractUrlWithBack(activeDocKind);
      }
      if (dlLink) {
        dlLink.textContent = t.docDownload;
        dlLink.href = isAntik ? CONTRACT_ANTIK : CONTRACT_STD;
        dlLink.setAttribute('download', isAntik ? 'CleanGo_Gegenseitige_Kooperation_Antik_Perser.html?v=429' : 'CleanGo_Kooperationsvertrag_20Prozent.html?v=429');
      }
    }

    function buildLeadMessage(){
      var gv = function(id){ var e = document.getElementById(id); return e ? (e.value || '').trim() : ''; };
      var lines = [
        'Hallo Clean&Go Team, wir interessieren uns f\u00fcr eine B2B-Kooperation (Au\u00dfendienst-Anfrage):',
        '- Firma: ' + (gv('cgPtInCompany') || '(nicht angegeben)'),
        '- Branche: ' + gv('cgPtInBranch'),
        '- Ansprechpartner: ' + (gv('cgPtInContact') || '(nicht angegeben)'),
        '- Telefon: ' + (gv('cgPtInPhone') || '(nicht angegeben)'),
        '- Adresse: ' + (gv('cgPtInAddr') || 'Berlin'),
        '- Wunsch-Modell: ' + gv('cgPtInModel'),
        '- Wunschtermin Au\u00dfendienst: ' + (gv('cgPtInDate') || 'nach Vereinbarung')
      ];
      var note = gv('cgPtInNote');
      if (note) lines.push('- Notiz: ' + note);
      return lines.join('\n');
    }

    window.__cgV193SyncPartner = updatePartnerTexts;
    function updatePartnerTexts(){
      var lang = getLang();
      lastLang = lang;
      var t = PARTNER_I18N[lang];
      var el = function(id){ return document.getElementById(id); };
      if (!el('cgPartnerPromoCard')) return;
      var capNow = el('cgPtCapName');
      if (capNow && t.slides) capNow.textContent = t.slides[pSlide] || t.slides[0];

      el('cgPtEyebrow').textContent = t.eyebrow;
      el('cgPtBadge').textContent = t.badge;
      el('cgPtTitleL1').textContent = t.titleLine1;
      el('cgPtTitleL2').textContent = t.titleLine2;
      el('cgPtTitleSub').textContent = t.titleSub;

      var descHtml = '';
      for (var i = 0; i < t.leadLines.length; i++) descHtml += '<span class="cg-pt-line' + (i === 0 ? ' is-strong' : '') + '">' + t.leadLines[i] + '</span>';
      el('cgPtDescLines').innerHTML = descHtml;

      el('cgPtTabExclT').textContent = t.tabExclTitle;
      el('cgPtTabExclS').textContent = t.tabExclSub;
      el('cgPtTabFlexT').textContent = t.tabFlexTitle;
      el('cgPtTabFlexS').textContent = t.tabFlexSub;
      el('cgPtTabAntikT').textContent = t.tabAntikTitle;
      el('cgPtTabAntikS').textContent = t.tabAntikSub;

      var shortHtml = '';
      for (var e = 0; e < t.exclShort.length; e++) shortHtml += '<span class="cg-pt-rule-line' + (e === 0 ? ' is-first' : '') + '">' + t.exclShort[e] + '</span>';
      el('cgPtExclShort').innerHTML = shortHtml;
      el('cgPtMoreToggle').textContent = moreOpen ? t.exclMoreToggleHide : t.exclMoreToggleShow;

      var moreHtml = '';
      for (var r = 0; r < t.exclMoreLines.length; r++) moreHtml += '<span class="cg-pt-rule-line">' + t.exclMoreLines[r] + '</span>';
      el('cgPtMoreBody').innerHTML = moreHtml;

      var stepsHtml = '';
      for (var k = 0; k < t.flexSteps.length; k++) {
        var st = t.flexSteps[k];
        stepsHtml += '<div class="cg-pt-step' + (st.max ? ' is-max' : '') + '"><span class="cg-pt-step-pct">' + st.pct + '</span><span class="cg-pt-step-lbl">' + st.lbl + '</span></div>';
      }
      el('cgPtSteps').innerHTML = stepsHtml;

      var flexHtml = '';
      for (var f = 0; f < t.flexShort.length; f++) flexHtml += '<span class="cg-pt-rule-line' + (f === 0 ? ' is-first' : '') + '">' + t.flexShort[f] + '</span>';
      el('cgPtFlexLines').innerHTML = flexHtml;

      el('cgPtAntikTag').textContent = t.antikTag;
      var aShortHtml = '';
      for (var a = 0; a < t.antikShort.length; a++) aShortHtml += '<span class="cg-pt-rule-line' + (a === 0 ? ' is-first' : '') + '">' + t.antikShort[a] + '</span>';
      el('cgPtAntikShort').innerHTML = aShortHtml;
      el('cgPtAntikMoreToggle').textContent = antikMoreOpen ? t.antikMoreHide : t.antikMoreShow;
      var aMoreHtml = '';
      for (var am = 0; am < t.antikMoreLines.length; am++) aMoreHtml += '<span class="cg-pt-rule-line">' + t.antikMoreLines[am] + '</span>';
      el('cgPtAntikMoreBody').innerHTML = aMoreHtml;

      el('cgPtOpenLeadBtn').textContent = t.btnField;
      el('cgPtOpenDocBtn').textContent = t.btnContract;
      var wa = el('cgPtWaBtn');
      wa.textContent = t.btnWa;
      wa.href = 'https://wa.me/4917687450322?text=' + encodeURIComponent(t.waQuick);

      el('cgPtRibbon').textContent = t.ribbon;
      el('cgPtCapPrefix').textContent = t.capPrefix + ' ';
      el('cgPtCapName').textContent = t.slides[pSlide] || t.slides[0];

      if (el('cgPtLeadTitle')) {
        el('cgPtLeadTitle').textContent = t.leadTitle;
        el('cgPtLeadSub').textContent = t.leadSub;
        el('cgPtLblCompany').textContent = t.fCompany;
        el('cgPtLblBranch').textContent = t.fBranch;
        el('cgPtLblContact').textContent = t.fContact;
        el('cgPtLblPhone').textContent = t.fPhone;
        el('cgPtLblAddr').textContent = t.fAddr;
        el('cgPtLblModel').textContent = t.fModel;
        el('cgPtLblDate').textContent = t.fDate;
        el('cgPtLblNote').textContent = t.fNote;
        el('cgPtSendWa').textContent = t.sendWa;
        el('cgPtSendMail').textContent = t.sendMail;
        el('cgPtLeadClose2').textContent = t.closeTxt;

        var bSel = el('cgPtInBranch');
        if (bSel) {
          var prevB = bSel.selectedIndex >= 0 ? bSel.selectedIndex : 0;
          bSel.innerHTML = '';
          for (var b = 0; b < t.branches.length; b++) { var opt = document.createElement('option'); opt.value = t.branches[b]; opt.textContent = t.branches[b]; bSel.appendChild(opt); }
          bSel.selectedIndex = Math.min(prevB, t.branches.length - 1);
        }
        var mSel = el('cgPtInModel');
        if (mSel) {
          var prevM = mSel.selectedIndex >= 0 ? mSel.selectedIndex : 0;
          mSel.innerHTML = '';
          for (var m = 0; m < t.models.length; m++) { var mopt = document.createElement('option'); mopt.value = t.models[m]; mopt.textContent = t.models[m]; mSel.appendChild(mopt); }
          mSel.selectedIndex = Math.min(prevM, t.models.length - 1);
        }
      }

      if (el('cgPtDocTitle')) {
        el('cgPtDocTitle').textContent = t.docTitle;
        el('cgPtDocSub').textContent = t.docSub;
        el('cgPtDocOptStdT').textContent = t.docOptStdT;
        el('cgPtDocOptStdS').textContent = t.docOptStdS;
        el('cgPtDocOptAntikT').textContent = t.docOptAntikT;
        el('cgPtDocOptAntikS').textContent = t.docOptAntikS;
        el('cgPtDocClose2').textContent = t.closeTxt;
        renderDocPreview();
      }
    }

    function mountPartnerCard(){
      if (document.getElementById('cgPartnerPromoCard')) { updatePartnerTexts(); return; }
      var kitaEl = document.getElementById('cgKitaPromoCard');
      var cardEl = buildPartnerCard();
      if (kitaEl && kitaEl.parentElement) {
        kitaEl.parentElement.insertBefore(cardEl, kitaEl.nextSibling);
      } else {
        var firstSvc = document.querySelector('.cg-v135-svc-card');
        if (firstSvc && firstSvc.parentElement && firstSvc.parentElement.parentElement) {
          firstSvc.parentElement.parentElement.insertBefore(cardEl, firstSvc.parentElement.nextSibling);
        } else { return; }
      }
      buildModals();

      var tabExcl  = document.getElementById('cgPtTabExcl');
      var tabFlex  = document.getElementById('cgPtTabFlex');
      var tabAntik = document.getElementById('cgPtTabAntik');
      var panExcl  = document.getElementById('cgPtPanelExcl');
      var panFlex  = document.getElementById('cgPtPanelFlex');
      var panAntik = document.getElementById('cgPtPanelAntik');

      function setMode(mode){
        var isExcl  = (mode === 'excl');
        var isFlex  = (mode === 'flex');
        var isAntik = (mode === 'antik');
        if (tabExcl)  { tabExcl.classList.toggle('is-active', isExcl);  tabExcl.setAttribute('aria-selected', isExcl ? 'true' : 'false'); }
        if (tabFlex)  { tabFlex.classList.toggle('is-active', isFlex);  tabFlex.setAttribute('aria-selected', isFlex ? 'true' : 'false'); }
        if (tabAntik) { tabAntik.classList.toggle('is-active', isAntik); tabAntik.setAttribute('aria-selected', isAntik ? 'true' : 'false'); }
        if (panExcl)  panExcl.classList.toggle('is-active', isExcl);
        if (panFlex)  panFlex.classList.toggle('is-active', isFlex);
        if (panAntik) panAntik.classList.toggle('is-active', isAntik);

        var mSel = document.getElementById('cgPtInModel');
        var bSel = document.getElementById('cgPtInBranch');
        if (mSel) mSel.selectedIndex = isAntik ? 2 : (isFlex ? 1 : 0);
        if (isAntik) {
          if (bSel) bSel.selectedIndex = 4;
          activeDocKind = 'antik';
          pDir = -1;
          goPartnerSlide(4);
          resetPartnerTimer();
        } else {
          activeDocKind = 'std';
        }
        renderDocPreview();
      }
      if (tabExcl)  tabExcl.addEventListener('click',  function(){ setMode('excl'); });
      if (tabFlex)  tabFlex.addEventListener('click',  function(){ setMode('flex'); });
      if (tabAntik) tabAntik.addEventListener('click', function(){ setMode('antik'); });

      var moreBtn = document.getElementById('cgPtMoreToggle');
      var moreBody = document.getElementById('cgPtMoreBody');
      if (moreBtn && moreBody) {
        moreBtn.addEventListener('click', function(){
          moreOpen = !moreOpen;
          moreBody.classList.toggle('is-open', moreOpen);
          var t = PARTNER_I18N[getLang()];
          moreBtn.textContent = moreOpen ? t.exclMoreToggleHide : t.exclMoreToggleShow;
        });
      }
      var aMoreBtn = document.getElementById('cgPtAntikMoreToggle');
      var aMoreBody = document.getElementById('cgPtAntikMoreBody');
      if (aMoreBtn && aMoreBody) {
        aMoreBtn.addEventListener('click', function(){
          antikMoreOpen = !antikMoreOpen;
          aMoreBody.classList.toggle('is-open', antikMoreOpen);
          var t = PARTNER_I18N[getLang()];
          aMoreBtn.textContent = antikMoreOpen ? t.antikMoreHide : t.antikMoreShow;
        });
      }

      var prevBtn = document.getElementById('cgPtPrev');
      var nextBtn = document.getElementById('cgPtNext');
      var stage = document.getElementById('cgPtStage');
      if (prevBtn) prevBtn.addEventListener('click', function(){ pDir = -1; goPartnerSlide(pSlide > 0 ? pSlide - 1 : P_COUNT - 1); resetPartnerTimer(); });
      if (nextBtn) nextBtn.addEventListener('click', function(){ pDir = 1; goPartnerSlide(pSlide < P_COUNT - 1 ? pSlide + 1 : 0); resetPartnerTimer(); });

      var dots = document.querySelectorAll('#cgPtDots .cg-pt-dot');
      for (var d = 0; d < dots.length; d++) {
        (function(index){ dots[index].addEventListener('click', function(){ pDir = index >= pSlide ? 1 : -1; goPartnerSlide(index); resetPartnerTimer(); }); })(d);
      }

      if (stage) {
        stage.addEventListener('mouseenter', function(){ pHover = true; });
        stage.addEventListener('mouseleave', function(){ pHover = false; });
        var tx = 0;
        stage.addEventListener('touchstart', function(e){ if (e.touches && e.touches[0]) tx = e.touches[0].clientX; }, { passive: true });
        stage.addEventListener('touchend', function(e){
          if (!e.changedTouches || !e.changedTouches[0]) return;
          var dx = e.changedTouches[0].clientX - tx;
          if (Math.abs(dx) > 36) {
            if (dx < 0) { pDir = 1; goPartnerSlide(pSlide < P_COUNT - 1 ? pSlide + 1 : 0); }
            else { pDir = -1; goPartnerSlide(pSlide > 0 ? pSlide - 1 : P_COUNT - 1); }
            resetPartnerTimer();
          }
        }, { passive: true });
      }

      var leadModal = document.getElementById('cgPartnerLeadModal');
      var docModal  = document.getElementById('cgPartnerContractModal');
      function closeAllPartnerModals(){
        if (leadModal) leadModal.classList.remove('is-open');
        if (docModal)  docModal.classList.remove('is-open');
        if (window.cgV161NavGuard) window.cgV161NavGuard.sync();
      }

      var docOptStd   = document.getElementById('cgPtDocOptStd');
      var docOptAntik = document.getElementById('cgPtDocOptAntik');
      if (docOptStd)   docOptStd.addEventListener('click',   function(){ activeDocKind = 'std'; renderDocPreview(); });
      if (docOptAntik) docOptAntik.addEventListener('click', function(){ activeDocKind = 'antik'; renderDocPreview(); });

      var openLeadBtn = document.getElementById('cgPtOpenLeadBtn');
      var openDocBtn  = document.getElementById('cgPtOpenDocBtn');
      if (openLeadBtn) openLeadBtn.addEventListener('click', function(e){
        e.stopPropagation(); closeAllPartnerModals(); leadModal.classList.add('is-open');
        if (window.cgV161NavGuard) window.cgV161NavGuard.sync();
        var inp = document.getElementById('cgPtInCompany'); if (inp) setTimeout(function(){ inp.focus(); }, 60);
      });
      if (openDocBtn) openDocBtn.addEventListener('click', function(e){
        e.stopPropagation(); closeAllPartnerModals(); renderDocPreview();
        docModal.classList.add('is-open');
        if (window.cgV161NavGuard) window.cgV161NavGuard.sync();
      });

      ['cgPtLeadClose','cgPtLeadClose2','cgPtDocClose','cgPtDocClose2'].forEach(function(cid){
        var cb = document.getElementById(cid);
        if (cb) cb.addEventListener('click', function(e){ e.stopPropagation(); closeAllPartnerModals(); });
      });
      if (leadModal) leadModal.addEventListener('click', function(e){ if (e.target === leadModal) closeAllPartnerModals(); });
      if (docModal)  docModal.addEventListener('click', function(e){ if (e.target === docModal) closeAllPartnerModals(); });
      document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeAllPartnerModals(); });

      var sendWaBtn = document.getElementById('cgPtSendWa');
      var sendMailBtn = document.getElementById('cgPtSendMail');
      if (sendWaBtn) sendWaBtn.addEventListener('click', function(){ window.open('https://wa.me/4917687450322?text=' + encodeURIComponent(buildLeadMessage()), '_blank', 'noopener'); });
      if (sendMailBtn) sendMailBtn.addEventListener('click', function(){
        window.location.href = 'mailto:info@cleanandgo-berlin.de?subject=' + encodeURIComponent('B2B Kooperationsanfrage / Aussendienst-Termin Berlin') + '&body=' + encodeURIComponent(buildLeadMessage());
      });

      updatePartnerTexts();
      goPartnerSlide(0);
      resetPartnerTimer();
      if (typeof window.cgV161SyncAll === 'function') window.cgV161SyncAll();
    }

    document.addEventListener('click', function(){
      setTimeout(function(){
        var cur = getLang();
        if (cur !== lastLang) updatePartnerTexts();
      }, 80);
    }, true);

    window.addEventListener('load', function(){ setTimeout(mountPartnerCard, 220); }, { once: true });
  } catch (err) {}
})();

;/* === MODULE: cleango-mod-04.js === */
(function(){
  try {
    var STORE_KEY  = 'cg_v158_vis';
    var CUSTOM_KEY = 'cg_v158_custom';
    var WIN_PREF   = 'CG_V158_VIS::';
    var KNOWN_ZENTRALE_IDS = ['footer-owner-val','cgSupervisorModal','supGhOwner','supOwner'];

    // OFF_MAP speichert STRIKT NUR vom Supervisor ausgeschaltete Keys ({ key: false }).
    // Beim Start wird NIEMALS ein Standard im Hintergrund gespeichert!
    var OFF_MAP = {};
    var CUSTOM_ITEMS = [];
    var HAS_SAVED = false;
    var SAVE_LABEL = 'Unver\u00e4ndert';
    var protectSup = true;
    var boxCollapsed = false;
    // Akkordeon: nur eine Hauptkategorie gleichzeitig offen -> immer super aufgeraeumt!
    var openGroupId = '';
    var openSubs = {};
    var toastTimer = null;
    var pollTimer = null;
    var pickerActive = false;
    var pickerHoverEl = null;
    var lastGroups = [];

    function parseJson(raw){
      if (!raw || typeof raw !== 'string') return null;
      try {
        var o = JSON.parse(raw);
        if (o && typeof o === 'object') return o;
      } catch (e) {}
      return null;
    }

    function readCookie(name){
      try {
        var m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
        return m ? decodeURIComponent(m[1]) : '';
      } catch (e) { return ''; }
    }

    function readOnlyOnBoot(){
      var data = null, mode = '';
      try { data = parseJson(window.localStorage.getItem(STORE_KEY)); if (data && !Array.isArray(data)) mode = 'Gespeichert'; } catch (e) {}
      if (!data) { try { data = parseJson(window.sessionStorage.getItem(STORE_KEY)); if (data && !Array.isArray(data)) mode = 'Sitzung'; } catch (e) {} }
      if (!data) {
        try {
          if (typeof window.name === 'string' && window.name.indexOf(WIN_PREF) === 0) {
            data = parseJson(window.name.slice(WIN_PREF.length));
            if (data && !Array.isArray(data)) mode = 'Tab';
          }
        } catch (e) {}
      }
      if (!data) { data = parseJson(readCookie(STORE_KEY)); if (data && !Array.isArray(data)) mode = 'Cookie'; }

      if (data && !Array.isArray(data)) {
        var ks = Object.keys(data);
        for (var i = 0; i < ks.length; i++) {
          if (data[ks[i]] === false) OFF_MAP[ks[i]] = false;
        }
        if (Object.keys(OFF_MAP).length > 0) {
          HAS_SAVED = true;
          SAVE_LABEL = mode || 'Gespeichert';
        }
      }

      var cData = null;
      try { cData = parseJson(window.localStorage.getItem(CUSTOM_KEY)); } catch (e) {}
      if (!cData) { try { cData = parseJson(window.sessionStorage.getItem(CUSTOM_KEY)); } catch (e) {} }
      if (Array.isArray(cData)) {
        CUSTOM_ITEMS = cData.filter(function(it){ return it && typeof it.key === 'string' && typeof it.selector === 'string'; });
      }
    }

    function saveChangesOnly(){
      var keys = Object.keys(OFF_MAP);
      if (keys.length === 0) {
        try { window.localStorage.removeItem(STORE_KEY); } catch (e) {}
        try { window.sessionStorage.removeItem(STORE_KEY); } catch (e) {}
        try { if (typeof window.name === 'string' && window.name.indexOf(WIN_PREF) === 0) window.name = ''; } catch (e) {}
        try { document.cookie = STORE_KEY + '=; path=/; max-age=0; SameSite=Lax'; } catch (e) {}
        HAS_SAVED = false;
        SAVE_LABEL = 'Standard (alles an)';
        return;
      }
      var json = JSON.stringify(OFF_MAP);
      var mode = '';
      try { window.localStorage.setItem(STORE_KEY, json); if (window.localStorage.getItem(STORE_KEY) === json) mode = 'Gespeichert'; } catch (e) {}
      try { window.sessionStorage.setItem(STORE_KEY, json); if (!mode && window.sessionStorage.getItem(STORE_KEY) === json) mode = 'Sitzung'; } catch (e) {}
      try { window.name = WIN_PREF + json; if (!mode) mode = 'Tab'; } catch (e) {}
      try { if (json.length < 3400) document.cookie = STORE_KEY + '=' + encodeURIComponent(json) + '; path=/; max-age=31536000; SameSite=Lax'; } catch (e) {}
      HAS_SAVED = true;
      SAVE_LABEL = mode || 'Aktiv';
    }

    function saveCustomItems(){
      if (!CUSTOM_ITEMS.length) {
        try { window.localStorage.removeItem(CUSTOM_KEY); } catch (e) {}
        try { window.sessionStorage.removeItem(CUSTOM_KEY); } catch (e) {}
        return;
      }
      var json = JSON.stringify(CUSTOM_ITEMS);
      try { window.localStorage.setItem(CUSTOM_KEY, json); } catch (e) {}
      try { window.sessionStorage.setItem(CUSTOM_KEY, json); } catch (e) {}
    }

    function isKeyOff(key){ return OFF_MAP[key] === false; }

    function cleanText(str, maxLen){
      var t = (str || '').replace(/\s+/g, ' ').trim();
      var lim = maxLen || 36;
      if (t.length > lim) t = t.slice(0, lim - 1) + '\u2026';
      return t;
    }

    function hashStr(str){
      var h = 2166136261;
      for (var i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = (h * 16777619) >>> 0;
      }
      return h.toString(36);
    }

    function getStableSelector(el){
      if (!el || el.nodeType !== 1) return '';
      if (el.id && /^[A-Za-z_][A-Za-z0-9_-]*$/.test(el.id)) return '#' + el.id;
      var parts = [];
      var cur = el;
      while (cur && cur.nodeType === 1 && cur.tagName.toLowerCase() !== 'html') {
        var tag = cur.tagName.toLowerCase();
        if (cur.id && /^[A-Za-z_][A-Za-z0-9_-]*$/.test(cur.id)) { parts.unshift('#' + cur.id); break; }
        var idx = 1;
        var sib = cur.previousElementSibling;
        while (sib) { if (sib.tagName === cur.tagName) idx++; sib = sib.previousElementSibling; }
        parts.unshift(tag + ':nth-of-type(' + idx + ')');
        if (tag === 'body') break;
        cur = cur.parentElement;
      }
      return parts.join(' > ');
    }

    function isSplashActive(){
      try {
        if (document.documentElement.classList.contains('cg-v158-no-splash')) return false;
        var sp = document.getElementById('splashOverlay') || document.getElementById('cgSplash');
        if (sp) {
          var cs = getComputedStyle(sp);
          if (cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.05) return true;
        }
        if (document.body && document.body.classList.contains('splash-lock')) return true;
      } catch (e) {}
      return false;
    }

    function showToast(msg){
      var t = document.getElementById('cgV158SupToast');
      if (!t) {
        t = document.createElement('div');
        t.id = 'cgV158SupToast';
        t.className = 'cg-s58-toast';
        document.body.appendChild(t);
      }
      t.textContent = msg;
      t.classList.add('is-open');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function(){ t.classList.remove('is-open'); }, 2300);
    }

    function isSystemEl(el){
      if (!el || el.nodeType !== 1) return true;
      var tag = el.tagName.toLowerCase();
      if (tag === 'html' || tag === 'body' || tag === 'head' || tag === 'script' || tag === 'style' || tag === 'link' || tag === 'meta') return true;
      var id = (el.id || '').toLowerCase();
      if (/^(cgv15|cgv16|splashoverlay|cgsplash|cgpartnerleadmodal|cgpartnercontractmodal|cgkitacalcmodal)/.test(id)) return true;
      if (el.closest && el.closest('#cgV158SupDrawer, #cgV158SupToast, #cgV158PickHud, #cgV158PickBox, #cgV158RescueBtn, [data-cg58-widget="1"], [data-cg58-hdrbtn="1"], #splashOverlay, [data-cg58-mounted="1"]')) return true;
      if (el.getAttribute && (el.getAttribute('data-cg58-mounted') === '1' || el.getAttribute('role') === 'dialog')) return true;
      return false;
    }

    function isInsideSupervisor(el){
      if (!el || el.nodeType !== 1) return false;
      if (KNOWN_ZENTRALE_IDS.indexOf(el.id) !== -1) return true;
      var p = el;
      while (p && p.nodeType === 1 && p !== document.body) {
        if (KNOWN_ZENTRALE_IDS.indexOf(p.id) !== -1 || p.getAttribute('data-cg58-mounted') === '1') return true;
        var pid = ((p.id || '') + ' ' + (typeof p.className === 'string' ? p.className : '')).toLowerCase();
        if (/(zentral|supervisor|admin[-_ ]?(panel|modal|dialog|drawer)|cockpit)/i.test(pid)) return true;
        p = p.parentElement;
      }
      return false;
    }

    function isSupTrigger(el){
      if (!el || el.nodeType !== 1) return false;
      var idCls = ((el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '')).toLowerCase();
      var txt = ((el.textContent || '') + ' ' + (el.getAttribute('title') || '') + ' ' + (el.getAttribute('aria-label') || '')).toLowerCase();
      if (KNOWN_ZENTRALE_IDS.indexOf(el.id) !== -1) return true;
      if (/(supervisor|zentral|admin[-_ ]?(btn|open|trigger|login|icon)|editor[-_ ]?(btn|toggle|open)|cockpit|steuerzentrale|edit[-_ ]?mode)/i.test(idCls)) return true;
      if (/(supervisor|zentrale|admin-?panel|stift-?modus|bearbeiten-?modus)/i.test(txt) && txt.length < 40) return true;
      return false;
    }

    function containsSupTrigger(el){
      if (!el || el.nodeType !== 1) return false;
      if (isSupTrigger(el)) return true;
      var btns = el.querySelectorAll('button, a, [role="button"]');
      for (var i = 0; i < btns.length; i++) {
        if (isSupTrigger(btns[i])) return true;
      }
      return false;
    }

    function getShortLabel(el, fallback){
      var txt = cleanText(el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent, 34);
      if (!txt || txt.length < 2) {
        var img = el.querySelector('img');
        if (img && img.alt) txt = cleanText(img.alt, 30);
      }
      return txt || (el.id ? '#' + el.id : fallback);
    }

    function classifySection(el, idx){
      var idCls = ((el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '')).toLowerCase();
      var hdrEl = el.querySelector('h1, h2, h3, .section-title, [class*="sec-title" i], [class*="heading" i]');
      var hTxt = hdrEl ? cleanText(hdrEl.textContent, 32) : '';
      var sample = ((el.textContent || '').slice(0, 360) + ' ' + idCls).toLowerCase();
      var hasFile = !!el.querySelector('input[type="file"]');
      var hasVid = !!el.querySelector('video, iframe[src*="youtube" i], iframe[src*="vimeo" i]');

      if (hasFile && /video|clip|reel|upload|hochlad/i.test(sample)) return { baseKey: 'sec_video_upload', label: '\uD83C\uDFA5 Video-Karte / Upload' };
      if (/(vorher|nachher|before|after|vergleich|compare|ba-grid)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_before_after', label: '\uD83D\uDDBC\uFE0F Vorher-Nachher-Fotos / Videos' };
      if (/(galer|gallery|showcase|media|portfolio)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_gallery', label: '\uD83C\uDFAC Galerie / Fotos & Videos' };
      if (/(video|reel|clip|videokarte)/i.test(idCls + ' ' + hTxt) || (hasVid && /(video|clip|hochlad|upload)/i.test(sample))) return { baseKey: 'sec_video', label: '\uD83C\uDFA5 Video-Bereich / Videokarte' };
      if (/(tarifrechner|preisrechner|kalkul|calculator|rechner|\bcalc\b)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_calc', label: '\uD83E\uDDEE Tarifrechner / Kalkulator' };
      if (/(preisliste|preise|\bprices?\b|tarif|kosten)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_prices', label: '\uD83D\uDCB6 Preisliste / Tarife' };
      if (/(zufrieden|bewert|review|rezens|testimonial|kundenstimm|rating|sterne|trust)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_reviews', label: '\u2B50 Gepr\u00fcfte Zufriedenheit' };
      if (/(ablauf|funktionier|schritt|process|\bsteps\b|so-geht|how-it)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_process', label: '\uD83D\uDD04 Ablauf / Schritte' };
      if (/(plz|postleitzahl|liefergebiet|einsatzgebiet|bezirk|\bzip\b|area-check)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_plz', label: '\uD83D\uDCCD Postleitzahl-Check (PLZ)' };
      if (/(kontrakt|vertrag|contract|agreement)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_contracts', label: '\uD83D\uDCC4 Kontrakte / Vertr\u00e4ge' };
      if (/(kontakt|contact|anfrage|buchen|buchung|termin|booking)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_contact', label: '\uD83D\uDCDE Kontakt / Buchung' };
      if (/(leist|service|angebot)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_services', label: '\uD83D\uDCE6 Leistungen (komplett)' };
      if (/(hero|start|banner|intro|stage)/i.test(idCls) || (idx === 0 && !!el.querySelector('h1'))) return { baseKey: 'sec_hero', label: '\uD83C\uDFE0 Startbereich / Hero' };
      if (/(faq|frage|antwort)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_faq', label: '\u2753 FAQ / H\u00e4ufige Fragen' };
      if (/(ueber|\u00fcber|about|warum|vorteil|benefit|why)/i.test(idCls + ' ' + hTxt)) return { baseKey: 'sec_about', label: '\u2139\uFE0F ' + (hTxt || '\u00dcber uns / Vorteile') };

      var fallbackKey = el.id ? ('sec_id_' + el.id) : ('sec_idx_' + idx);
      var fallbackLbl = hTxt ? ('\uD83E\uDDF1 ' + hTxt) : (el.id ? ('\uD83E\uDDF1 Bereich #' + el.id) : ('\uD83E\uDDF1 Bereich ' + (idx + 1)));
      return { baseKey: fallbackKey, label: fallbackLbl };
    }

    function buildStructuredGroups(){
      var usedEls = [];
      var usedKeys = {};

      function claim(el){
        if (!el || isSystemEl(el) || isInsideSupervisor(el)) return false;
        if (usedEls.indexOf(el) !== -1) return false;
        usedEls.push(el);
        return true;
      }

      function uniqueKey(base){
        if (!usedKeys[base]) { usedKeys[base] = 1; return base; }
        usedKeys[base]++;
        return base + '_' + usedKeys[base];
      }

      var groups = [];

      // ===================================================================
      // 0. SPLASH-INTRO (EIGENE PROMINENTE HAUPTZEILE GANZ OBEN!)
      // ===================================================================
      var splashEl = document.querySelector('#splashOverlay, #cgSplash, #splash, .splash-overlay');
      groups.push({
        id: 'splash',
        title: '\uD83C\uDFAC Splash-Intro (Start-Animation)',
        isSingleToggle: true,
        singleKey: 'splash_intro',
        singleSubOn: '\u25CF Aktiv (l\u00e4uft beim Laden der Seite)',
        singleSubOff: '\u25CB Ausgeschaltet (wird beim Laden \u00fcbersprungen)',
        masterKey: 'splash_intro',
        masterEl: splashEl || null,
        items: [],
        subGroups: []
      });

      // ===================================================================
      // 1. HEADER (KOPFBEREICH) + KLARE UNTER-BEREICHE
      // ===================================================================
      var headerEl = document.querySelector('header');
      if (headerEl && !isSystemEl(headerEl) && !isInsideSupervisor(headerEl)) {
        var hdrItems = [];
        var hdrNavTabs = [];
        var hdrClaimed = [];

        function pushHdrItem(key, label, el){
          if (!el || el === headerEl || isSystemEl(el) || isInsideSupervisor(el)) return;
          if (hdrClaimed.indexOf(el) !== -1) return;
          if (protectSup && containsSupTrigger(el)) return;
          hdrClaimed.push(el);
          usedEls.push(el);
          hdrItems.push({ key: uniqueKey(key), label: label, el: el });
        }

        var logoEl = headerEl.querySelector('.logo, .brand, [class*="logo" i], [class*="brand" i]');
        if (logoEl && logoEl !== headerEl && !logoEl.querySelector('nav')) {
          pushHdrItem('hdr_logo', '\uD83C\uDFF7\uFE0F Logo-Bereich', logoEl);
        }

        var navEl = headerEl.querySelector('nav, [class*="nav-links" i], [class*="nav-menu" i], [class*="header-tabs" i], [class*="main-nav" i]');
        if (navEl && navEl !== headerEl) {
          pushHdrItem('hdr_tabs', '\uD83D\uDCD1 Tabs- & Men\u00fc-Bereich', navEl);
          var navLinks = navEl.querySelectorAll('a, button');
          for (var nl = 0; nl < navLinks.length; nl++) {
            var nlink = navLinks[nl];
            if (isSystemEl(nlink) || isSupTrigger(nlink)) continue;
            var ntxt = getShortLabel(nlink, 'Tab ' + (nl + 1));
            var nkey = nlink.id ? ('hdr_tab_id_' + nlink.id) : ('hdr_tab_' + nl);
            hdrNavTabs.push({ key: uniqueKey(nkey), label: 'Tab: ' + ntxt, el: nlink });
          }
        }

        // Uhr- & Wetter-Bereich
        var scopes = [headerEl];
        if (headerEl.previousElementSibling && !isSystemEl(headerEl.previousElementSibling) && headerEl.previousElementSibling.offsetHeight < 95) scopes.push(headerEl.previousElementSibling);
        if (headerEl.nextElementSibling && !isSystemEl(headerEl.nextElementSibling) && headerEl.nextElementSibling.offsetHeight < 95) scopes.push(headerEl.nextElementSibling);

        var cwEl = null;
        for (var sc = 0; sc < scopes.length && !cwEl; sc++) {
          cwEl = scopes[sc].querySelector('[id*="weather" i], [id*="wetter" i], [id*="clock" i], [id*="uhr" i], [class*="weather" i], [class*="wetter" i], [class*="clock" i], [class*="uhr" i], [class*="time-weather" i]');
          if (cwEl && (cwEl === headerEl || cwEl.contains(navEl || document.head))) cwEl = null;
          if (cwEl && cwEl.parentElement && cwEl.parentElement !== headerEl && cwEl.parentElement.children.length <= 3) {
            var pTxt = (cwEl.parentElement.textContent || '');
            if (/\d{1,2}:\d{2}/.test(pTxt) && /\u00b0|wetter|berlin/i.test(pTxt) && !cwEl.parentElement.contains(navEl || document.head) && !containsSupTrigger(cwEl.parentElement)) {
              cwEl = cwEl.parentElement;
            }
          }
        }
        if (!cwEl) {
          var cands = headerEl.querySelectorAll('div, span, a');
          for (var ci = 0; ci < cands.length; ci++) {
            var ce = cands[ci];
            if (ce === logoEl || ce === navEl || (navEl && navEl.contains(ce))) continue;
            var ct = (ce.textContent || '').trim();
            if (ct.length >= 4 && ct.length <= 65 && (/\b\d{1,2}:\d{2}\b/.test(ct) || /\d+\s*\u00b0\s*c/i.test(ct)) && !containsSupTrigger(ce)) {
              cwEl = ce; break;
            }
          }
        }
        if (cwEl) pushHdrItem('hdr_clock_weather', '\uD83D\uDD52 Uhr- & Wetter-Bereich', cwEl);

        // Dunkelmodus
        var themeEl = headerEl.querySelector('.theme-toggle, [data-theme-toggle], [id*="theme" i], [class*="theme-btn" i], [class*="dark-toggle" i], [class*="mode-toggle" i]');
        if (!themeEl) {
          var hBtns = headerEl.querySelectorAll('button');
          for (var tb = 0; tb < hBtns.length; tb++) {
            var bt = ((hBtns[tb].textContent || '') + ' ' + (hBtns[tb].getAttribute('title') || '') + ' ' + (hBtns[tb].getAttribute('aria-label') || '')).toLowerCase();
            if (/(dunkel|dark|hell|light|theme|design|\uD83C\uDF19|\u2600)/i.test(bt) && !isSupTrigger(hBtns[tb])) { themeEl = hBtns[tb]; break; }
          }
        }
        if (themeEl) pushHdrItem('hdr_theme', '\uD83C\uDF19 Dunkelmodus / Design', themeEl);

        // Sprache
        var langEl = headerEl.querySelector('.lang-switch, .language-switcher, [id*="lang" i], [class*="lang-switch" i], [class*="lang-wrap" i], [class*="lang-group" i], [class*="lang-box" i]');
        if (!langEl) {
          var lBtn = headerEl.querySelector('.lang-btn, [data-lang]');
          if (lBtn && lBtn.parentElement && lBtn.parentElement !== headerEl && lBtn.parentElement.children.length <= 5 && !containsSupTrigger(lBtn.parentElement)) langEl = lBtn.parentElement;
          else if (lBtn) langEl = lBtn;
        }
        if (langEl) pushHdrItem('hdr_lang', '\uD83C\uDF10 Sprache (DE / TR / EN)', langEl);

        // WhatsApp & Telefon im Header
        var waHdr = headerEl.querySelector('a[href*="wa.me"], a[href*="whatsapp"], [class*="whatsapp" i], [id*="whatsapp" i]');
        if (waHdr && (!navEl || !navEl.contains(waHdr))) pushHdrItem('hdr_whatsapp', '\uD83D\uDCAC WhatsApp-Button', waHdr);
        var callHdr = headerEl.querySelector('a[href^="tel:"]');
        if (callHdr && callHdr !== waHdr && (!navEl || !navEl.contains(callHdr))) pushHdrItem('hdr_phone', '\uD83D\uDCDE Telefon-Button', callHdr);

        // Live-Ticker
        var tickerEl = document.querySelector('.floating-ticker, #cgLiveBar, [id*="ticker" i], [class*="ticker" i], [class*="marquee" i], [class*="live-bar" i]');
        if (tickerEl && !isSystemEl(tickerEl) && !isInsideSupervisor(tickerEl)) pushHdrItem('hdr_ticker', '\uD83D\uDCE2 Live-Ticker-Bereich', tickerEl);

        var hdrSubs = [];
        if (hdrNavTabs.length > 0) hdrSubs.push({ id: 'hdr_single_tabs', title: 'Einzelne Header-Tabs (' + hdrNavTabs.length + ')', items: hdrNavTabs });

        groups.push({
          id: 'header',
          title: '\uD83E\uDDED Header (Kopfbereich)',
          masterKey: 'hdr_all',
          masterEl: headerEl,
          items: hdrItems,
          subGroups: hdrSubs
        });
      }

      // ===================================================================
      // 2. KARTEN (KITA, B2B & LEISTUNGSKARTEN)
      // ===================================================================
      var cardItems = [];
      var kitaEl = document.getElementById('cgKitaPromoCard');
      if (kitaEl && claim(kitaEl)) cardItems.push({ key: 'card_kita', label: '\uD83E\uDDF8 Kita- & Schul-Karte (-15 %)', el: kitaEl, special: true });
      var partEl = document.getElementById('cgPartnerPromoCard');
      if (partEl && claim(partEl)) cardItems.push({ key: 'card_b2b', label: '\uD83E\uDD1D B2B Partner-Karte (W\u00e4scherei & Vollreinigung)', el: partEl, special: true });

      var svcNodes = document.querySelectorAll('.cg-v135-svc-card');
      if (!svcNodes.length) {
        var secL = document.querySelector('#leistungen, section[id*="leist" i], #services');
        if (secL) svcNodes = secL.querySelectorAll('.service-card, .svc-card, [class*="service-card" i], article');
      }
      for (var s = 0; s < svcNodes.length; s++) {
        var sv = svcNodes[s];
        if (sv.id === 'cgKitaPromoCard' || sv.id === 'cgPartnerPromoCard') continue;
        if (sv.closest && sv.closest('#cgKitaPromoCard, #cgPartnerPromoCard')) continue;
        if (!claim(sv)) continue;
        var hEl = sv.querySelector('h2, h3, h4, .cg-v135-title, [class*="title" i], strong');
        cardItems.push({ key: 'card_svc_' + s, label: cleanText(hEl ? hEl.textContent : '', 36) || ('Leistungskarte ' + (s + 1)), el: sv });
      }
      if (cardItems.length > 0) {
        groups.push({ id: 'karten', title: '\uD83C\uDCCF Karten (Kita, B2B & Leistungen)', masterKey: null, masterEl: null, items: cardItems, subGroups: [] });
      }

      // ===================================================================
      // 3. SEITEN-BEREICHE & MODULE (STRENG ENTDUPLIZIERT - NUR ECHTE HAUPTBEREICHE!)
      // ===================================================================
      var secItems = [];
      var secElements = [];
      var secTypesFound = {};
      var secIdx = 0;

      // Nur echte <section>-Elemente (oder direkte Haupt-Kinder von <main>, falls keine <section>s vorhanden)
      var primarySecs = document.querySelectorAll('section');
      if (!primarySecs.length) {
        primarySecs = document.querySelectorAll('main > div, main > article');
      }
      for (var t = 0; t < primarySecs.length; t++) {
        var sec = primarySecs[t];
        if (isSystemEl(sec) || isInsideSupervisor(sec)) continue;
        if (sec.closest && sec.closest('header, footer, nav, section, #cgKitaPromoCard, #cgPartnerPromoCard')) continue;
        if (!claim(sec)) continue;
        var clsInfo = classifySection(sec, secIdx);
        secIdx++;
        secTypesFound[clsInfo.baseKey] = true;
        secElements.push(sec);
        secItems.push({ key: uniqueKey(clsInfo.baseKey), label: clsInfo.label, el: sec });
      }

      // Nur fehlende Spezial-Module ergaenzen (jeweils MAXIMAL EIN oberster Container, KEINE 10 Kinder pro Modul!)
      var modDefs = [
        { typeKey: 'sec_video_upload', sel: '[class*="video-upload" i], [id*="videoUpload" i], [class*="video-card" i], [id*="videoCard" i], [class*="hero-video" i]', key: 'mod_video_card', lbl: '\uD83C\uDFA5 Video-Karte / Upload' },
        { typeKey: 'sec_before_after', sel: '[id*="vorher" i], [id*="beforeAfter" i], [class*="before-after" i], [class*="vorher-nachher" i]', key: 'mod_before_after', lbl: '\uD83D\uDDBC\uFE0F Vorher-Nachher-Block' },
        { typeKey: 'sec_calc',         sel: '[id*="tarifrechner" i], [id*="preisrechner" i], [class*="tarifrechner" i], [class*="preisrechner" i], [class*="calculator" i]', key: 'mod_calc', lbl: '\uD83E\uDDEE Tarifrechner / Kalkulator' },
        { typeKey: 'sec_prices',       sel: '[id*="preisliste" i], [class*="preisliste" i], [class*="price-list" i], [class*="price-table" i]', key: 'mod_prices', lbl: '\uD83D\uDCB6 Preisliste' },
        { typeKey: 'sec_plz',          sel: '[id*="plz" i], [id*="postleit" i], [class*="plz-check" i], [class*="zip-check" i]', key: 'mod_plz', lbl: '\uD83D\uDCCD Postleitzahl-Check (PLZ)' },
        { typeKey: 'sec_reviews',      sel: '[id*="zufrieden" i], [id*="bewert" i], [id*="review" i], [class*="trust-badge" i], [class*="rating-box" i]', key: 'mod_reviews', lbl: '\u2B50 Gepr\u00fcfte Zufriedenheit' },
        { typeKey: 'sec_process',      sel: '[id*="ablauf" i], [class*="ablauf" i], [class*="process-steps" i]', key: 'mod_process', lbl: '\uD83D\uDD04 Ablauf-Block' },
        { typeKey: 'sec_contracts',    sel: '[id*="kontrakt" i], [id*="vertrag" i], [id*="contract" i]', key: 'mod_contracts', lbl: '\uD83D\uDCC4 Kontrakte / Vertr\u00e4ge' }
      ];
      for (var m = 0; m < modDefs.length; m++) {
        var md = modDefs[m];
        if (secTypesFound[md.typeKey]) continue; // Schon als Haupt-Section vorhanden -> kein Duplikat!
        var foundM = [];
        try { foundM = document.querySelectorAll(md.sel); } catch (e) {}
        var pickedEl = null;
        for (var fm = 0; fm < foundM.length; fm++) {
          var mel = foundM[fm];
          var tagM = mel.tagName.toLowerCase();
          if (tagM === 'input' || tagM === 'button' || tagM === 'label' || tagM === 'a' || tagM === 'span') continue;
          if (mel.closest && mel.closest('header, footer, #cgKitaPromoCard, #cgPartnerPromoCard')) continue;
          if (isSystemEl(mel) || isInsideSupervisor(mel)) continue;
          if (usedEls.indexOf(mel) !== -1) continue;
          // Wenn dieser Treffer ein Kind eines anderen Treffers in foundM ist -> ueberspringen (nur obersten Container!)
          var isChild = false;
          for (var f2 = 0; f2 < foundM.length; f2++) {
            if (foundM[f2] !== mel && foundM[f2].contains(mel)) { isChild = true; break; }
          }
          if (isChild) continue;
          pickedEl = mel;
          break;
        }
        if (pickedEl && claim(pickedEl)) {
          secTypesFound[md.typeKey] = true;
          secItems.push({ key: md.key, label: md.lbl, el: pickedEl });
        }
      }

      // Falls Video-Upload-Input existiert & noch keine Video-Karte da ist -> genau 1 Upload-Box aufnehmen
      if (!secTypesFound['sec_video_upload']) {
        var fIn = document.querySelector('input[type="file"]');
        if (fIn && !isInsideSupervisor(fIn)) {
          var vBox = fIn.closest('[class*="card" i], [class*="box" i], [class*="upload" i], [class*="video" i], figure, form');
          if (vBox && !vBox.closest('header, footer') && claim(vBox)) {
            secItems.push({ key: 'mod_upload_card', label: '\uD83C\uDFA5 Video- / Upload-Karte', el: vBox });
          }
        }
      }

      // Optionale Seiten-Tabs (sauber zugeklappt unter Seiten-Bereiche)
      var pageTabs = [];
      var rawTabs = document.querySelectorAll('[role="tab"], [data-tab], [data-filter], .tab-btn, .filter-btn, .cg-pt-tab');
      for (var pt = 0; pt < rawTabs.length; pt++) {
        var ptEl = rawTabs[pt];
        if (isSystemEl(ptEl) || isInsideSupervisor(ptEl) || (ptEl.closest && ptEl.closest('header, footer'))) continue;
        var ptLbl = getShortLabel(ptEl, 'Tab ' + (pt + 1));
        var ptKey = ptEl.id ? ('ptab_id_' + ptEl.id) : ('ptab_' + pt);
        pageTabs.push({ key: uniqueKey(ptKey), label: 'Tab: ' + ptLbl, el: ptEl });
      }
      var secSubGroups = [];
      if (pageTabs.length > 0) secSubGroups.push({ id: 'page_single_tabs', title: 'Einzelne Seiten-Tabs & Filter (' + pageTabs.length + ')', items: pageTabs });

      if (secItems.length > 0) {
        groups.push({ id: 'bereiche', title: '\uD83E\uDDF1 Seiten-Bereiche & Module', masterKey: null, masterEl: null, items: secItems, subGroups: secSubGroups });
      }

      // ===================================================================
      // 4. FOOTER (FUSSBEREICH)
      // ===================================================================
      var footerEl = document.querySelector('footer');
      if (footerEl && !isSystemEl(footerEl) && !isInsideSupervisor(footerEl)) {
        var ftrItems = [];
        var ftrLinks = [];
        var ftrCols = footerEl.querySelectorAll('.footer-col, [class*="footer-col" i], [class*="f-col" i], [class*="footer-box" i], [class*="footer-section" i], [class*="footer-bottom" i], [class*="copyright" i]');
        if (!ftrCols.length) {
          var firstWrap = footerEl.firstElementChild;
          if (firstWrap && firstWrap.children.length >= 2 && firstWrap.children.length <= 6) ftrCols = firstWrap.children;
        }
        var fColIdx = 0;
        for (var fc = 0; fc < ftrCols.length; fc++) {
          var fce = ftrCols[fc];
          if (fce === footerEl || isSystemEl(fce) || (fce.textContent || '').trim().length < 4) continue;
          if (protectSup && containsSupTrigger(fce)) continue;
          if (!claim(fce)) continue;
          var fh = fce.querySelector('h2, h3, h4, h5, strong');
          var flbl = fh ? ('\uD83D\uDCC2 ' + cleanText(fh.textContent, 30)) : (/copyright|\u00a9|impressum|datenschutz/i.test(fce.textContent || '') ? '\u2696\uFE0F Rechtliches / Copyright' : ('\uD83D\uDCC2 Footer-Bereich ' + (fColIdx + 1)));
          ftrItems.push({ key: 'ftr_col_' + fColIdx, label: flbl, el: fce });
          fColIdx++;
        }

        var fA = footerEl.querySelectorAll('a, button');
        for (var fl = 0; fl < fA.length; fl++) {
          if (isSystemEl(fA[fl]) || isSupTrigger(fA[fl])) continue;
          var fll = getShortLabel(fA[fl], 'Footer-Link ' + (fl + 1));
          ftrLinks.push({ key: fA[fl].id ? ('ftr_lnk_id_' + fA[fl].id) : ('ftr_lnk_' + fl), label: 'Link: ' + fll, el: fA[fl] });
        }
        var ftrSubs = [];
        if (ftrLinks.length > 0) ftrSubs.push({ id: 'ftr_single_links', title: 'Einzelne Footer-Links (' + ftrLinks.length + ')', items: ftrLinks });

        groups.push({ id: 'footer', title: '\uD83D\uDCCB Footer (Fu\u00dfbereich)', masterKey: 'ftr_all', masterEl: footerEl, items: ftrItems, subGroups: ftrSubs });
      }

      // ===================================================================
      // 5. SCHWEBENDE EXTRAS
      // ===================================================================
      var extItems = [];
      var extDefs = [
        { sel: '.whatsapp-float, [class*="wa-float" i], [id*="waFloat" i]', key: 'ext_whatsapp', lbl: '\uD83D\uDCAC Schwebender WhatsApp-Button' },
        { sel: '#cgCookieBarV101, [id*="cookie" i][class*="bar" i]', key: 'ext_cookie', lbl: '\uD83C\uDF6A Cookie-Hinweis' },
        { sel: '[class*="back-to-top" i], #scrollTop, [id*="scrollTop" i]', key: 'ext_top', lbl: '\u2B06\uFE0F Nach-oben-Button' }
      ];
      for (var ex = 0; ex < extDefs.length; ex++) {
        var ed = extDefs[ex];
        var foundE = [];
        try { foundE = document.querySelectorAll(ed.sel); } catch (e) {}
        for (var fe = 0; fe < foundE.length; fe++) {
          if (protectSup && containsSupTrigger(foundE[fe])) continue;
          if (!claim(foundE[fe])) continue;
          extItems.push({ key: uniqueKey(ed.key), label: ed.lbl, el: foundE[fe] });
        }
      }
      if (extItems.length > 0) {
        groups.push({ id: 'extras', title: '\u2728 Schwebende Extras', masterKey: null, masterEl: null, items: extItems, subGroups: [] });
      }

      // ===================================================================
      // 6. EIGENE AUSWAHL (PER KLICK-PICKER)
      // ===================================================================
      if (CUSTOM_ITEMS.length > 0) {
        var custList = [];
        for (var ci2 = 0; ci2 < CUSTOM_ITEMS.length; ci2++) {
          var cit = CUSTOM_ITEMS[ci2];
          var cel = null;
          try { cel = document.querySelector(cit.selector); } catch (e) {}
          custList.push({ key: cit.key, label: cit.label + (cel ? '' : ' (nicht geladen)'), el: (cel && !isSystemEl(cel)) ? cel : null, isCustom: true });
        }
        groups.push({ id: 'eigene', title: '\uD83C\uDFAF Eigene Auswahl', masterKey: null, masterEl: null, items: custList, subGroups: [] });
      }

      lastGroups = groups;
      return groups;
    }

    function collectAllEntries(groups){
      var out = [];
      for (var g = 0; g < groups.length; g++) {
        var grp = groups[g];
        if (grp.isSingleToggle) continue; // splash_intro wird separat ueber html.cg-v158-no-splash gesteuert
        if (grp.masterKey && grp.masterEl) out.push({ key: grp.masterKey, el: grp.masterEl, locked: false });
        for (var i = 0; i < grp.items.length; i++) out.push(grp.items[i]);
        for (var s = 0; s < grp.subGroups.length; s++) {
          for (var j = 0; j < grp.subGroups[s].items.length; j++) out.push(grp.subGroups[s].items[j]);
        }
      }
      return out;
    }

    function hideDomEl(el){
      if (!el) return;
      if (el.getAttribute('data-cg-v158-off') !== '1') {
        if (el.style.getPropertyPriority('display') === 'important' && el.style.display !== 'none') {
          el.setAttribute('data-cg-v158-orig-disp', el.style.display);
        }
        el.setAttribute('data-cg-v158-off', '1');
        if (el.style.getPropertyPriority('display') === 'important') {
          el.style.setProperty('display', 'none', 'important');
        }
      }
    }

    function showDomEl(el){
      if (!el) return;
      var hadAny = el.hasAttribute('data-cg-v158-off') || el.hasAttribute('data-cg-v157-off') || el.hasAttribute('data-cg-v156-off') || el.hasAttribute('data-cg-v155-off') || el.hasAttribute('data-cg-v154-off') || el.hasAttribute('data-cg-v153-hidden') || el.hasAttribute('data-cg-v152-hidden') || el.classList.contains('cg-v151-card-off') || el.classList.contains('cg-v150-card-off');
      if (!hadAny) return;
      el.removeAttribute('data-cg-v158-off');
      el.removeAttribute('data-cg-v157-off');
      el.removeAttribute('data-cg-v156-off');
      el.removeAttribute('data-cg-v155-off');
      el.removeAttribute('data-cg-v154-off');
      el.removeAttribute('data-cg-v153-hidden');
      el.removeAttribute('data-cg-v152-hidden');
      el.classList.remove('cg-v151-card-off', 'cg-v150-card-off');
      var orig = el.getAttribute('data-cg-v158-orig-disp');
      if (orig) {
        el.style.setProperty('display', orig, 'important');
        el.removeAttribute('data-cg-v158-orig-disp');
      } else if (el.style.display === 'none') {
        el.style.removeProperty('display');
      }
      if (el.getAttribute('aria-hidden') === 'true') el.removeAttribute('aria-hidden');
      if (el.hidden) el.hidden = false;
    }

    function applySplashPreference(){
      var splashOff = isKeyOff('splash_intro');
      document.documentElement.classList.toggle('cg-v158-no-splash', splashOff);
      if (splashOff) {
        var sps = document.querySelectorAll('#splashOverlay, #cgSplash, #splash, .splash-overlay');
        for (var i = 0; i < sps.length; i++) {
          sps[i].classList.add('splash-done');
          sps[i].style.setProperty('display', 'none', 'important');
        }
        if (document.body) document.body.classList.remove('splash-lock', 'no-scroll', 'intro-lock');
      }
    }

    function nudgeLayout(){
      try {
        window.dispatchEvent(new Event('resize'));
        window.dispatchEvent(new Event('scroll'));
      } catch (e) {}
    }

    function applyAllVisibility(groupsOverride){
      applySplashPreference();
      var groups = groupsOverride || buildStructuredGroups();
      var entries = collectAllEntries(groups);
      var keepHidden = [];

      for (var i = 0; i < entries.length; i++) {
        var it = entries[i];
        if (!it.el) continue;
        if (!it.locked && isKeyOff(it.key)) {
          keepHidden.push(it.el);
          hideDomEl(it.el);
        }
      }

      var allMarked = document.querySelectorAll('[data-cg-v158-off], [data-cg-v157-off], [data-cg-v156-off], [data-cg-v155-off], [data-cg-v154-off], [data-cg-v153-hidden], [data-cg-v152-hidden], .cg-v151-card-off, .cg-v150-card-off');
      var unhidAny = false;
      for (var m = 0; m < allMarked.length; m++) {
        if (keepHidden.indexOf(allMarked[m]) === -1) {
          showDomEl(allMarked[m]);
          unhidAny = true;
        }
      }
      if (unhidAny) nudgeLayout();

      var rescue = document.getElementById('cgV158RescueBtn');
      if (rescue) rescue.classList.toggle('is-open', isKeyOff('hdr_all'));
      return groups;
    }

    // ---- SCHALT-AKTIONEN ----
    function toggleSingleKey(key, turnOn, label){
      if (turnOn) delete OFF_MAP[key];
      else OFF_MAP[key] = false;
      saveChangesOnly();
      var groups = applyAllVisibility();
      syncAllWidgets(groups);
      if (key === 'splash_intro') {
        showToast(turnOn ? '\u2714 Splash-Intro aktiviert (l\u00e4uft beim n\u00e4chsten Laden)' : '\u26D4 Splash-Intro ausgeschaltet (wird \u00fcbersprungen)');
      } else {
        showToast((turnOn ? '\u2714 Eingeschaltet: ' : '\u26D4 Ausgeschaltet: ') + cleanText(label || key, 34));
      }
    }

    function toggleGroupMaster(groupId, turnOn){
      var groups = buildStructuredGroups();
      var grp = null;
      for (var i = 0; i < groups.length; i++) { if (groups[i].id === groupId) { grp = groups[i]; break; } }
      if (!grp) return;

      if (grp.isSingleToggle) {
        toggleSingleKey(grp.singleKey, turnOn, grp.title);
        return;
      }

      if (grp.masterKey) {
        if (turnOn) delete OFF_MAP[grp.masterKey];
        else OFF_MAP[grp.masterKey] = false;
      } else {
        for (var j = 0; j < grp.items.length; j++) {
          var it = grp.items[j];
          if (it.locked) continue;
          if (turnOn) delete OFF_MAP[it.key];
          else OFF_MAP[it.key] = false;
        }
      }

      saveChangesOnly();
      applyAllVisibility(groups);
      syncAllWidgets(groups);
      showToast((turnOn ? '\u2714 Eingeschaltet: ' : '\u26D4 Ausgeschaltet: ') + cleanText(grp.title, 34));
    }

    function blankWholePage(){
      if (!window.confirm('Ganze Seite komplett leeren (Splash-Intro, Header, Karten, Bereiche, Footer & Extras ausblenden)?\n\nMit \u201eAlles ein\u201c oder Alt+Shift+R holst du jederzeit sofort alles zur\u00fcck.')) return;
      var groups = buildStructuredGroups();
      for (var g = 0; g < groups.length; g++) {
        var grp = groups[g];
        if (grp.masterKey) OFF_MAP[grp.masterKey] = false;
        else {
          for (var i = 0; i < grp.items.length; i++) {
            if (!grp.items[i].locked) OFF_MAP[grp.items[i].key] = false;
          }
        }
      }
      saveChangesOnly();
      applyAllVisibility(groups);
      syncAllWidgets(groups);
      showToast('\uD83E\uDDFC Seite geleert \u2013 \u201eAlles ein\u201c oder Alt+K bringt alles zur\u00fcck');
    }

    function restoreEverything(){
      OFF_MAP = {};
      saveChangesOnly();
      var groups = applyAllVisibility();
      var rest = document.querySelectorAll('[data-cg-v158-off], [data-cg-v157-off], [data-cg-v156-off], [data-cg-v155-off], [data-cg-v154-off]');
      for (var i = 0; i < rest.length; i++) showDomEl(rest[i]);
      nudgeLayout();
      syncAllWidgets(groups);
      showToast('\u2714 Alles wieder eingeblendet (Standard aktiv)');
    }

    function removeCustomItem(key){
      delete OFF_MAP[key];
      CUSTOM_ITEMS = CUSTOM_ITEMS.filter(function(it){ return it.key !== key; });
      saveCustomItems();
      saveChangesOnly();
      var groups = applyAllVisibility();
      syncAllWidgets(groups);
      showToast('\uD83D\uDDD1\uFE0F Element entfernt & wieder sichtbar');
    }

    // ---- KLICK-PICKER ----
    function ensurePickerUi(){
      var hud = document.getElementById('cgV158PickHud');
      if (!hud) {
        hud = document.createElement('div');
        hud.id = 'cgV158PickHud';
        hud.className = 'cg-s58-pick-hud';
        hud.innerHTML = '<span>\uD83C\uDFAF Element auf der Seite anklicken zum Ausblenden</span><button type="button" class="cg-s58-pick-cancel" id="cgV158PickCancel">Abbrechen (Esc)</button>';
        document.body.appendChild(hud);
        document.getElementById('cgV158PickCancel').addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); stopPicker(); });
      }
      var rect = document.getElementById('cgV158PickBox');
      if (!rect) {
        rect = document.createElement('div');
        rect.id = 'cgV158PickBox';
        rect.className = 'cg-s58-pick-rect';
        rect.innerHTML = '<div class="cg-s58-pick-tag" id="cgV158PickTag"></div>';
        document.body.appendChild(rect);
      }
      return { hud: hud, rect: rect };
    }

    function onPickerMove(e){
      if (!pickerActive) return;
      var el = document.elementFromPoint(e.clientX, e.clientY);
      var rect = document.getElementById('cgV158PickBox');
      var tagEl = document.getElementById('cgV158PickTag');
      if (!el || isSystemEl(el) || isInsideSupervisor(el) || (protectSup && containsSupTrigger(el))) {
        pickerHoverEl = null;
        if (rect) rect.style.display = 'none';
        return;
      }
      pickerHoverEl = el;
      var r = el.getBoundingClientRect();
      if (rect) {
        rect.style.display = 'block';
        rect.style.left = Math.max(0, r.left) + 'px';
        rect.style.top = Math.max(0, r.top) + 'px';
        rect.style.width = Math.max(6, r.width) + 'px';
        rect.style.height = Math.max(6, r.height) + 'px';
      }
      if (tagEl) tagEl.textContent = '<' + el.tagName.toLowerCase() + '> ' + getShortLabel(el, el.tagName.toLowerCase());
    }

    function onPickerClick(e){
      if (!pickerActive) return;
      if (e.target && e.target.closest && e.target.closest('#cgV158PickHud')) return;
      e.preventDefault(); e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();

      var el = pickerHoverEl;
      if (!el || isSystemEl(el) || isInsideSupervisor(el)) return;
      if (protectSup && containsSupTrigger(el)) { showToast('\uD83D\uDD12 Supervisor-Zugang ist gesch\u00fctzt'); return; }

      var sel = getStableSelector(el);
      if (!sel) { stopPicker(); return; }
      var key = 'cust_' + hashStr(sel);
      var lbl = '\uD83C\uDFAF ' + getShortLabel(el, '<' + el.tagName.toLowerCase() + '>');
      if (!CUSTOM_ITEMS.some(function(it){ return it.key === key; })) {
        CUSTOM_ITEMS.push({ key: key, selector: sel, label: lbl });
        saveCustomItems();
      }
      OFF_MAP[key] = false;
      saveChangesOnly();
      stopPicker();
      openGroupId = 'eigene';
      var groups = applyAllVisibility();
      var dr = ensureLiveDrawer();
      dr.classList.add('is-open');
      if (window.cgV161NavGuard) window.cgV161NavGuard.sync();
      syncAllWidgets(groups);
      showToast('\u26D4 Ausgeblendet: ' + cleanText(lbl, 34));
    }

    function startPicker(){
      pickerActive = true;
      var els = ensurePickerUi();
      els.hud.classList.add('is-open');
      if (window.cgV161NavGuard) window.cgV161NavGuard.pushPicker();
      var dr = document.getElementById('cgV158SupDrawer');
      if (dr) dr.classList.add('is-dimmed');
      document.addEventListener('mousemove', onPickerMove, true);
      document.addEventListener('click', onPickerClick, true);
    }

    function stopPicker(){
      pickerActive = false;
      pickerHoverEl = null;
      var hud = document.getElementById('cgV158PickHud');
      var rect = document.getElementById('cgV158PickBox');
      var dr = document.getElementById('cgV158SupDrawer');
      if (hud) hud.classList.remove('is-open');
      if (rect) rect.style.display = 'none';
      if (dr) dr.classList.remove('is-dimmed');
      document.removeEventListener('mousemove', onPickerMove, true);
      document.removeEventListener('click', onPickerClick, true);
    }

    // ---- UI-RENDERING ----
    function computeGroupStatus(grp){
      if (grp.isSingleToggle) {
        var isOn = !isKeyOff(grp.singleKey);
        return { masterOn: isOn, onCount: isOn ? 1 : 0, total: 1, hasOff: !isOn };
      }
      if (grp.masterKey) {
        var masterOn = !isKeyOff(grp.masterKey);
        var subOn = 0;
        for (var i = 0; i < grp.items.length; i++) {
          if (grp.items[i].locked || !isKeyOff(grp.items[i].key)) subOn++;
        }
        return { masterOn: masterOn, onCount: subOn, total: grp.items.length, hasOff: (!masterOn || subOn < grp.items.length) };
      }
      var onC = 0;
      for (var j = 0; j < grp.items.length; j++) {
        if (grp.items[j].locked || !isKeyOff(grp.items[j].key)) onC++;
      }
      return { masterOn: (onC > 0), onCount: onC, total: grp.items.length, hasOff: (onC < grp.items.length) };
    }

    function buildItemRow(item, parentOff){
      var on = item.locked ? true : !isKeyOff(item.key);
      var row = document.createElement('div');
      row.className = 'cg-s58-row' + (item.special ? ' is-special' : '') + (!on ? ' is-off' : '') + (parentOff ? ' is-dim' : '');

      var info = document.createElement('div');
      info.className = 'cg-s58-rinfo';
      var nm = document.createElement('span');
      nm.className = 'cg-s58-rname';
      nm.title = item.label;
      nm.textContent = item.label;
      var st = document.createElement('span');
      if (item.locked) {
        st.className = 'cg-s58-rstate is-lock';
        st.textContent = '\uD83D\uDD12 Gesch\u00fctzt';
      } else {
        st.className = 'cg-s58-rstate ' + (on ? 'is-on' : 'is-off');
        st.textContent = on ? '\u25CF Sichtbar' : '\u25CB Ausgeschaltet';
      }
      info.appendChild(nm);
      info.appendChild(st);

      var acts = document.createElement('div');
      acts.className = 'cg-s58-racts';

      if (item.isCustom) {
        var del = document.createElement('button');
        del.type = 'button';
        del.className = 'cg-s58-mini-btn is-del';
        del.title = 'Entfernen & wieder einblenden';
        del.textContent = '\uD83D\uDDD1';
        del.addEventListener('click', function(ev){ ev.preventDefault(); ev.stopPropagation(); removeCustomItem(item.key); });
        acts.appendChild(del);
      }

      var sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'cg-s58-sw';
      sw.setAttribute('aria-pressed', on ? 'true' : 'false');
      sw.setAttribute('aria-label', item.label + ' umschalten');
      if (item.locked) sw.disabled = true;
      else {
        sw.addEventListener('click', function(ev){
          ev.preventDefault(); ev.stopPropagation();
          toggleSingleKey(item.key, isKeyOff(item.key), item.label);
        });
      }
      acts.appendChild(sw);

      row.appendChild(info);
      row.appendChild(acts);
      return row;
    }

    function syncWidgetUi(box, groupsOverride, allowCollapse){
      var groups = groupsOverride || lastGroups;
      if (!groups.length) groups = buildStructuredGroups();

      if (allowCollapse) {
        box.classList.toggle('is-collapsed', boxCollapsed);
        var fBtn = box.querySelector('[data-action="fold"]');
        if (fBtn) fBtn.textContent = boxCollapsed ? '\u25B8 Aufklappen' : '\u25BE Einklappen';
      }

      var offCount = Object.keys(OFF_MAP).length;
      var cntEl = box.querySelector('[data-cg58-cnt="1"]');
      if (cntEl) {
        cntEl.textContent = offCount === 0 ? 'Alles sichtbar' : (offCount + ' aus');
        cntEl.className = 'cg-s58-badge' + (offCount > 0 ? ' is-dirty' : '');
      }
      var svEl = box.querySelector('[data-cg58-save="1"]');
      if (svEl) {
        svEl.textContent = (HAS_SAVED ? '\u2714 ' : '\u25CB ') + SAVE_LABEL;
        svEl.className = 'cg-s58-badge' + (HAS_SAVED ? ' is-saved' : '');
      }
      var gChk = box.querySelector('input[data-action="protect-sup"]');
      if (gChk) gChk.checked = protectSup;

      var wrap = box.querySelector('[data-cg58-groups="1"]');
      if (!wrap) return;

      var sig = JSON.stringify({
        off: Object.keys(OFF_MAP).sort(),
        og: openGroupId,
        os: openSubs,
        pr: protectSup,
        gr: groups.map(function(g){ return g.id + ':' + g.items.length + ':' + g.subGroups.length; })
      });
      if (wrap.getAttribute('data-cg58-sig') === sig) return;
      wrap.setAttribute('data-cg58-sig', sig);

      wrap.innerHTML = '';

      for (var g = 0; g < groups.length; g++) {
        (function(grp){
          var st = computeGroupStatus(grp);
          var isOpen = (!grp.isSingleToggle && openGroupId === grp.id);

          var grpEl = document.createElement('div');
          grpEl.className = 'cg-s58-grp' + (isOpen ? ' is-open' : '') + (!st.masterOn ? ' is-grp-off' : '');

          var head = document.createElement('div');
          head.className = 'cg-s58-grp-head' + (grp.isSingleToggle ? ' is-static' : '');

          var left = document.createElement('div');
          left.className = 'cg-s58-grp-left';

          if (!grp.isSingleToggle) {
            var arr = document.createElement('span');
            arr.className = 'cg-s58-arrow';
            arr.textContent = '\u25B8';
            left.appendChild(arr);
          }

          var meta = document.createElement('div');
          meta.className = 'cg-s58-grp-meta';

          var tRow = document.createElement('div');
          tRow.className = 'cg-s58-grp-title-row';

          var tit = document.createElement('span');
          tit.className = 'cg-s58-grp-title';
          tit.textContent = grp.title;
          tRow.appendChild(tit);

          if (!grp.isSingleToggle) {
            var cnt = document.createElement('span');
            cnt.className = 'cg-s58-grp-cnt' + (st.hasOff ? ' has-off' : '');
            cnt.textContent = (grp.masterKey && !st.masterOn) ? 'Komplett aus' : (st.onCount + '/' + st.total + ' an');
            tRow.appendChild(cnt);
          }

          meta.appendChild(tRow);

          if (grp.isSingleToggle) {
            var sub = document.createElement('span');
            sub.className = 'cg-s58-grp-sub ' + (st.masterOn ? 'is-on' : 'is-off');
            sub.textContent = st.masterOn ? grp.singleSubOn : grp.singleSubOff;
            meta.appendChild(sub);
          }

          left.appendChild(meta);

          var mSw = document.createElement('button');
          mSw.type = 'button';
          mSw.className = 'cg-s58-sw';
          mSw.setAttribute('aria-pressed', st.masterOn ? 'true' : 'false');
          mSw.title = grp.title + ' ein-/ausschalten';
          mSw.addEventListener('click', function(ev){
            ev.preventDefault(); ev.stopPropagation();
            toggleGroupMaster(grp.id, !st.masterOn);
          });

          if (!grp.isSingleToggle) {
            head.addEventListener('click', function(ev){
              ev.preventDefault(); ev.stopPropagation();
              // Sauberes Akkordeon: Klick oeffnet diese Kategorie und schliesst die vorherige
              openGroupId = (openGroupId === grp.id) ? '' : grp.id;
              syncAllWidgets();
            });
          }

          head.appendChild(left);
          head.appendChild(mSw);
          grpEl.appendChild(head);

          if (!grp.isSingleToggle) {
            var body = document.createElement('div');
            body.className = 'cg-s58-grp-body';

            var parentOff = !!(grp.masterKey && !st.masterOn);
            if (parentOff) {
              var note = document.createElement('div');
              note.className = 'cg-s58-parent-note';
              var nTxt = document.createElement('span');
              nTxt.textContent = 'Kompletter Bereich ist ausgeschaltet.';
              var nBtn = document.createElement('button');
              nBtn.type = 'button';
              nBtn.className = 'cg-s58-mini-btn is-on';
              nBtn.textContent = 'Wieder einschalten';
              nBtn.addEventListener('click', function(ev){
                ev.preventDefault(); ev.stopPropagation();
                toggleGroupMaster(grp.id, true);
              });
              note.appendChild(nTxt);
              note.appendChild(nBtn);
              body.appendChild(note);
            }

            var grid = document.createElement('div');
            grid.className = 'cg-s58-grid';
            for (var i = 0; i < grp.items.length; i++) {
              grid.appendChild(buildItemRow(grp.items[i], parentOff));
            }
            body.appendChild(grid);

            for (var s = 0; s < grp.subGroups.length; s++) {
              (function(sg){
                var subOpen = !!openSubs[sg.id];
                var sgEl = document.createElement('div');
                sgEl.className = 'cg-s58-subgrp' + (subOpen ? ' is-open' : '');

                var sh = document.createElement('button');
                sh.type = 'button';
                sh.className = 'cg-s58-subhead';
                sh.innerHTML = '<span>' + (subOpen ? '\u25BE ' : '\u25B8 ') + sg.title + '</span>';
                sh.addEventListener('click', function(ev){
                  ev.preventDefault(); ev.stopPropagation();
                  openSubs[sg.id] = !openSubs[sg.id];
                  syncAllWidgets();
                });

                var sb = document.createElement('div');
                sb.className = 'cg-s58-subbody';
                var subGrid = document.createElement('div');
                subGrid.className = 'cg-s58-grid';
                for (var k = 0; k < sg.items.length; k++) subGrid.appendChild(buildItemRow(sg.items[k], parentOff));
                sb.appendChild(subGrid);

                sgEl.appendChild(sh);
                sgEl.appendChild(sb);
                body.appendChild(sgEl);
              })(grp.subGroups[s]);
            }

            grpEl.appendChild(body);
          }

          wrap.appendChild(grpEl);
        })(groups[g]);
      }
    }

    function syncAllWidgets(groups){
      var list = groups || lastGroups;
      var ws = document.querySelectorAll('[data-cg58-widget="1"]');
      for (var i = 0; i < ws.length; i++) {
        syncWidgetUi(ws[i], list, ws[i].getAttribute('data-cg58-drawer') !== '1');
      }
    }

    function createControlWidget(inDrawer){
      var box = document.createElement('div');
      box.className = 'cg-s58-box';
      box.setAttribute('data-cg58-widget', '1');
      if (inDrawer) box.setAttribute('data-cg58-drawer', '1');

      var foldHtml = inDrawer ? '' : '<button type="button" class="cg-s58-fold" data-action="fold">\u25BE Einklappen</button>';
      var liveHtml = inDrawer ? '' : '<button type="button" class="cg-s58-btn is-live" data-action="live">\uD83D\uDC41 Live rechts</button>';

      box.innerHTML = '' +
        '<div class="cg-s58-head">' +
          '<span class="cg-s58-title">\uD83C\uDF9B\uFE0F Seiten-Kontrolle</span>' +
          '<div class="cg-s58-badges">' +
            '<span class="cg-s58-badge" data-cg58-cnt="1">Alles sichtbar</span>' +
            '<span class="cg-s58-badge" data-cg58-save="1"></span>' +
            foldHtml +
          '</div>' +
        '</div>' +
        '<div class="cg-s58-body">' +
          '<div class="cg-s58-bar">' +
            '<button type="button" class="cg-s58-btn is-on" data-action="all-on">\u2714 Alles ein</button>' +
            '<button type="button" class="cg-s58-btn is-off" data-action="blank">\uD83E\uDDFC Seite leeren</button>' +
            '<button type="button" class="cg-s58-btn is-pick" data-action="pick">\uD83C\uDFAF Auf Seite w\u00e4hlen</button>' +
            liveHtml +
          '</div>' +
          '<div class="cg-s58-groups" data-cg58-groups="1"></div>' +
          '<div class="cg-s58-foot">' +
            '<label><input type="checkbox" data-action="protect-sup" checked> \uD83D\uDD12 Supervisor sch\u00fctzen</label>' +
            '<span>Alt+K \u00f6ffnen \u00b7 Alt+Shift+R Reset</span>' +
          '</div>' +
        '</div>';

      box.querySelector('[data-action="all-on"]').addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); restoreEverything(); });
      box.querySelector('[data-action="blank"]').addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); blankWholePage(); });
      box.querySelector('[data-action="pick"]').addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); startPicker(); });
      box.querySelector('input[data-action="protect-sup"]').addEventListener('change', function(){
        protectSup = !!this.checked;
        var g = applyAllVisibility();
        syncAllWidgets(g);
      });
      var liveBtn = box.querySelector('[data-action="live"]');
      if (liveBtn) liveBtn.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); openLiveDrawer(); });
      var foldBtn = box.querySelector('[data-action="fold"]');
      if (foldBtn) foldBtn.addEventListener('click', function(e){
        e.preventDefault(); e.stopPropagation();
        boxCollapsed = !boxCollapsed;
        syncAllWidgets();
      });

      syncWidgetUi(box, null, !inDrawer);
      return box;
    }

    function ensureRescueButton(){
      var rb = document.getElementById('cgV158RescueBtn');
      if (rb) return rb;
      rb = document.createElement('button');
      rb.id = 'cgV158RescueBtn';
      rb.type = 'button';
      rb.className = 'cg-s58-rescue';
      rb.title = 'Seiten-Kontrolle oeffnen (Alt+K)';
      rb.textContent = '\uD83C\uDF9B\uFE0F Steuerung';
      rb.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); openLiveDrawer(); });
      document.body.appendChild(rb);
      return rb;
    }

    function ensureLiveDrawer(){
      var dr = document.getElementById('cgV158SupDrawer');
      if (dr) return dr;
      dr = document.createElement('div');
      dr.id = 'cgV158SupDrawer';
      dr.className = 'cg-s58-drawer';
      dr.innerHTML = '' +
        '<div class="cg-s58-dhead">' +
          '<h4>\uD83C\uDF9B\uFE0F Supervisor: Seiten-Kontrolle</h4>' +
          '<button type="button" class="cg-s58-dclose" id="cgV158DrawerClose" aria-label="Schlie\u00dfen">&times;</button>' +
        '</div>' +
        '<p class="cg-s58-dnote">Hauptkategorie anklicken zum Aufklappen. Gespeichert wird nur, was du aktiv \u00e4nderst.</p>' +
        '<div class="cg-s58-dscroll" id="cgV158DScroll"></div>';
      document.body.appendChild(dr);
      document.getElementById('cgV158DScroll').appendChild(createControlWidget(true));
      document.getElementById('cgV158DrawerClose').addEventListener('click', function(e){
        e.preventDefault(); e.stopPropagation();
        dr.classList.remove('is-open');
        if (window.cgV161NavGuard) window.cgV161NavGuard.sync();
      });
      return dr;
    }

    function openLiveDrawer(){
      var dr = ensureLiveDrawer();
      var g = applyAllVisibility();
      syncAllWidgets(g);
      dr.classList.add('is-open');
      if (window.cgV161NavGuard) window.cgV161NavGuard.sync();
    }

    // ---- SUPERVISOR-FENSTER ERKENNEN & DIREKT EINHAENGEN ----
    function isVisitorOrSelf(el){
      if (!el || el.nodeType !== 1) return true;
      var id = (el.id || '').toLowerCase();
      if (/^(cgv15|cgpartnerleadmodal|cgpartnercontractmodal|cgkitacalcmodal|cgcookiebarv101|splashoverlay|cgsplash|cgkitapromocard|cgpartnerpromocard)/.test(id)) return true;
      if (el.closest && el.closest('#cgV158SupDrawer, [data-cg58-widget="1"], #cgPartnerPromoCard, #cgKitaPromoCard, #splashOverlay')) return true;
      return false;
    }

    function isUnlockedSupervisorNode(node, allowHidden){
      if (isVisitorOrSelf(node)) return false;
      var cs = getComputedStyle(node);
      if (!allowHidden) {
        if (cs.display === 'none' || cs.visibility === 'hidden') return false;
        if (node.offsetWidth < 240 || node.offsetHeight < 140) return false;
      }
      var idCls = ((node.id || '') + ' ' + (typeof node.className === 'string' ? node.className : '')).toLowerCase();
      var txt = (node.textContent || '');
      if (txt.length < 25) return false;
      if (/(preisrechner|tarifrechner|kalender|calendar|wetter|weather|uhrzeit|clock|time[-_ ]?modal|pin[-_ ]?modal|logo[-_ ]?modal|spruch|quote)/i.test(idCls)) return false;
      var pw = node.querySelector('input[type="password"]');
      var hasPanelWords = /(speichern|liveticker|preise|leistungen|einstellungen|verwaltung|export|sicherung|backup|freischalt|bearbeit|zur\u00fccksetzen|karten)/i.test(txt);
      if (pw && !hasPanelWords) return false;
      if (KNOWN_ZENTRALE_IDS.indexOf(node.id) !== -1) return true;
      if (/(zentral|supervisor|admin[-_ ]?(?:panel|modal|dialog|drawer|box|wrap|overlay|view)|cockpit|steuerzentrale)/i.test(idCls) && hasPanelWords) return true;
      var hdr = node.querySelector('h1, h2, h3, h4, [class*="title" i], [class*="head" i]');
      var hTxt = hdr ? (hdr.textContent || '') : '';
      if (/(zentrale|supervisor|admin|steuerzentrale|kontrollzentrum|verwaltung)/i.test(hTxt) && hasPanelWords) return true;
      return false;
    }

    function resolveDialogContainer(node){
      var cs = getComputedStyle(node);
      if (cs.position === 'fixed' && node.firstElementChild) {
        var inner = node.querySelector('[class*="dialog" i], [class*="modal-content" i], [class*="panel" i], [class*="sheet" i], [class*="card" i], [class*="box" i]');
        if (inner && !isVisitorOrSelf(inner) && !inner.closest('[role="tabpanel"], [class*="tab-pane" i]')) return inner;
      }
      return node;
    }

    function findBestMountTarget(dialog, allowHidden){
      var kids = dialog.children;
      for (var h = 0; h < kids.length; h++) {
        var ch = kids[h];
        var cls = (typeof ch.className === 'string' ? ch.className : '').toLowerCase();
        var tag = ch.tagName.toLowerCase();
        if (tag === 'header' || /(^|[-_\s])(head|header|topbar|titlebar)([-_\s]|$)/i.test(cls)) {
          if (allowHidden || (getComputedStyle(ch).display !== 'none' && ch.offsetHeight > 0)) {
            return { header: ch, insertAfterHeader: true };
          }
        }
      }
      var bodies = dialog.querySelectorAll('[class*="modal-body" i], [class*="panel-body" i], [class*="dialog-body" i], [class*="admin-body" i], [class*="zentral-body" i], [class*="scroll" i], [class*="content" i]');
      for (var i = 0; i < bodies.length; i++) {
        var b = bodies[i];
        if (b.closest && b.closest('[role="tabpanel"], [class*="tab-pane" i], [data-cg58-widget="1"]')) continue;
        if (b.hidden || b.getAttribute('aria-hidden') === 'true') continue;
        if (!allowHidden && (getComputedStyle(b).display === 'none' || b.offsetHeight < 50)) continue;
        return { header: dialog.querySelector('header, [class*="head" i], [class*="top" i]'), body: b };
      }
      return { header: dialog.querySelector('header, [class*="head" i], [class*="top" i]'), body: dialog };
    }

    function tryAttachToSupervisor(allowHidden){
      var targets = [];
      for (var k = 0; k < KNOWN_ZENTRALE_IDS.length; k++) {
        var el = document.getElementById(KNOWN_ZENTRALE_IDS[k]);
        if (el) targets.push(el);
      }
      var extra = document.querySelectorAll('[id*="zentral" i], [id*="super" i], [id*="admin" i], [class*="supervisor" i], [class*="zentral" i], [class*="admin-panel" i], [class*="admin-modal" i], [class*="admin-dialog" i], [class*="admin-drawer" i], [role="dialog"]');
      for (var j = 0; j < extra.length; j++) {
        if (targets.indexOf(extra[j]) === -1) targets.push(extra[j]);
      }

      var attached = false;
      for (var i = 0; i < targets.length; i++) {
        var node = targets[i];
        if (!isUnlockedSupervisorNode(node, allowHidden)) continue;
        if (node.querySelector('[data-cg58-widget="1"]')) continue;
        if (node.parentElement && node.parentElement.closest && node.parentElement.closest('[data-cg58-mounted="1"]')) continue;

        var dialog = resolveDialogContainer(node);
        if (dialog.querySelector('[data-cg58-widget="1"]')) continue;

        var mount = findBestMountTarget(dialog, allowHidden);
        var hdr = mount.header;
        if (hdr && !hdr.querySelector('[data-cg58-hdrbtn="1"]') && !hdr.closest('[data-cg58-widget="1"]')) {
          var hb = document.createElement('button');
          hb.type = 'button';
          hb.className = 'cg-s58-hdr-btn';
          hb.setAttribute('data-cg58-hdrbtn', '1');
          hb.textContent = '\uD83C\uDF9B\uFE0F Seiten-Kontrolle';
          hb.addEventListener('click', function(ev){ ev.preventDefault(); ev.stopPropagation(); openLiveDrawer(); });
          hdr.appendChild(hb);
        }

        var widget = createControlWidget(false);
        if (mount.insertAfterHeader && mount.header && mount.header.parentNode) {
          mount.header.parentNode.insertBefore(widget, mount.header.nextSibling);
        } else if (mount.body) {
          if (mount.body.firstElementChild) mount.body.insertBefore(widget, mount.body.firstElementChild);
          else mount.body.appendChild(widget);
        }
        dialog.setAttribute('data-cg58-mounted', '1');
        attached = true;
      }

      if (attached) {
        var g = applyAllVisibility();
        syncAllWidgets(g);
      }
      return attached;
    }

    function runChecks(){
      if (isSplashActive()) return;
      var g = applyAllVisibility();
      var attached = tryAttachToSupervisor(false);
      if (attached) syncAllWidgets(g);
    }

    function scheduleBurst(){
      if (isSplashActive()) return;
      setTimeout(runChecks, 70);
      setTimeout(runChecks, 250);
      setTimeout(runChecks, 650);
      setTimeout(runChecks, 1150);
    }

    document.addEventListener('click', function(e){
      if (pickerActive) return;
      if (e.target && e.target.closest && e.target.closest('[data-cg58-widget="1"], #cgV158SupDrawer')) return;
      scheduleBurst();
    }, true);
    document.addEventListener('submit', function(){ scheduleBurst(); }, true);
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape') {
        if (pickerActive) { stopPicker(); return; }
        var dr2 = document.getElementById('cgV158SupDrawer');
        if (dr2 && dr2.classList.contains('is-open')) dr2.classList.remove('is-open');
        return;
      }
      if ((e.ctrlKey && e.shiftKey && (e.key === 'K' || e.key === 'k')) || (e.altKey && (e.key === 'K' || e.key === 'k'))) {
        e.preventDefault();
        var dr = ensureLiveDrawer();
        var g = applyAllVisibility();
        syncAllWidgets(g);
        dr.classList.toggle('is-open');
        if (window.cgV161NavGuard) window.cgV161NavGuard.sync();
        return;
      }
      if (e.altKey && e.shiftKey && (e.key === 'R' || e.key === 'r')) {
        e.preventDefault();
        restoreEverything();
        return;
      }
      if (e.key === 'Enter') {
        var ae = document.activeElement;
        if (!ae || (ae.tagName !== 'INPUT' && ae.tagName !== 'TEXTAREA')) scheduleBurst();
      }
    });
    window.addEventListener('focus', scheduleBurst);
    document.addEventListener('visibilitychange', function(){ if (!document.hidden) scheduleBurst(); });

    window.cgV161SyncAll = function(){
      var g = applyAllVisibility();
      syncAllWidgets(g);
    };
    window.cgV161OpenControl = openLiveDrawer;
    window.cgV161ResetAll = restoreEverything;
    window.__cgV161IsPickerActive = function(){ return !!pickerActive; };
    window.__cgV161StopPicker = stopPicker;

    readOnlyOnBoot();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function(){
        if (Object.keys(OFF_MAP).length > 0) applyAllVisibility();
      }, { once: true });
    } else if (Object.keys(OFF_MAP).length > 0) {
      applyAllVisibility();
    }

    window.addEventListener('load', function(){
      ensureRescueButton();
      setTimeout(function(){
        var g = applyAllVisibility();
        tryAttachToSupervisor(true);
        syncAllWidgets(g);
      }, 260);
      setTimeout(function(){
        if (!isSplashActive()) {
          var g = applyAllVisibility();
          tryAttachToSupervisor(true);
          syncAllWidgets(g);
        }
      }, 1050);
      if (!pollTimer) {
        var lastStructSig = '';
        pollTimer = setInterval(function(){
          if (document.hidden || isSplashActive()) return;
          var g = applyAllVisibility();
          var curSig = g.map(function(x){ return x.id + ':' + x.items.length; }).join('|');
          var attached = tryAttachToSupervisor(false);
          if (attached || curSig !== lastStructSig) {
            lastStructSig = curSig;
            syncAllWidgets(g);
          }
        }, 500);
      }
    }, { once: true });
  } catch (err) {}
})();
;
(function(){
  try {
    // =====================================================================
    // A) IMMER GANZ OBEN STARTEN BEI JEDEM LADEN / AKTUALISIEREN
    // =====================================================================
    var bootStart = Date.now();
    var userScrolled = false;
    var splashWasRunning = false;

    function scrollHardTop(){
      try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
      catch (e) { try { window.scrollTo(0, 0); } catch (e2) {} }
      try {
        if (document.documentElement) document.documentElement.scrollTop = 0;
        if (document.body) document.body.scrollTop = 0;
      } catch (e) {}
    }

    function forceTopIfInitial(){
      if (userScrolled) return;
      scrollHardTop();
    }

    function markUserScroll(){
      if (Date.now() - bootStart > 420) userScrolled = true;
    }
    window.addEventListener('wheel', markUserScroll, { passive: true });
    window.addEventListener('touchmove', markUserScroll, { passive: true });
    window.addEventListener('keydown', function(e){
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'End' || e.key === ' ') markUserScroll();
    });

    if ('scrollRestoration' in window.history) {
      try { window.history.scrollRestoration = 'manual'; } catch (e) {}
    }
    scrollHardTop();

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function(){
        scrollHardTop();
        setTimeout(forceTopIfInitial, 40);
      }, { once: true });
    }
    window.addEventListener('load', function(){
      forceTopIfInitial();
      setTimeout(forceTopIfInitial, 80);
      setTimeout(forceTopIfInitial, 260);
      setTimeout(forceTopIfInitial, 600);
    }, { once: true });

    window.addEventListener('pageshow', function(ev){
      if (ev && ev.persisted) {
        userScrolled = false;
        bootStart = Date.now();
        scrollHardTop();
        setTimeout(forceTopIfInitial, 80);
      }
    });
    window.addEventListener('beforeunload', function(){ scrollHardTop(); });
    window.addEventListener('pagehide', function(){ scrollHardTop(); });

    // =====================================================================
    // B) SICHERER HANDY-ZURUECKWISCH-SCHUTZ (OHNE PROGRAMMATISCHES history.back()!)
    //    -> Verhindert zu 100%, dass Tab-Wechsel (Zeit/Kalender/Wetter/Datum)
    //       oder PIN-Wechsel im Preisrechner jemals rausgeworfen werden!
    // =====================================================================
    var MODAL_SEL = [
      '#cgPartnerLeadModal',
      '#cgPartnerContractModal',
      '#cgKitaCalcModal',
      '#cgV158SupDrawer',
      '[role="dialog"]',
      '[aria-modal="true"]',
      '.cg-pt-overlay',
      '.cg-kcalc-overlay',
      '[class*="modal" i]',
      '[class*="overlay" i]',
      '[class*="lightbox" i]',
      '[class*="drawer" i]',
      '[class*="popup" i]',
      '[class*="mobile-menu" i]',
      '[class*="mobile-nav" i]',
      '[id*="modal" i]',
      '[id*="lightbox" i]',
      '[id*="drawer" i]',
      '[id*="popup" i]',
      '[id*="zentral" i]',
      '[id*="super" i]',
      '[id*="admin" i]'
    ].join(',');

    var lastSyncTs = 0;

    function isSplashRunning(){
      try {
        if (document.documentElement.classList.contains('cg-v158-no-splash')) return false;
        var sp = document.getElementById('splashOverlay') || document.getElementById('cgSplash');
        if (sp) {
          var cs = getComputedStyle(sp);
          if (cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.05) return true;
        }
        if (document.body && document.body.classList.contains('splash-lock')) return true;
      } catch (e) {}
      return false;
    }

    function isIgnoredOverlay(el){
      if (!el || el.nodeType !== 1) return true;
      var tag = el.tagName.toLowerCase();
      if (tag === 'html' || tag === 'body' || tag === 'header' || tag === 'footer' || tag === 'main' || tag === 'section' || tag === 'button' || tag === 'a' || tag === 'input' || tag === 'span') return true;
      if (el.getAttribute('role') === 'tabpanel') return true;
      var id = (el.id || '').toLowerCase();
      if (/^(splashoverlay|cgsplash|splash|cgcookiebar|cgv158suptoast|cgv158pickhud|cgv158pickbox|cgv158rescuebtn|cgkitapromocard|cgpartnerpromocard|cglivebar)/.test(id)) return true;
      var cls = (typeof el.className === 'string' ? el.className : '').toLowerCase();
      if (/(splash|cookie|toast|ticker|marquee|tooltip|badge|ribbon|pick-hud|pick-rect|rescue|tab-pane|tab-content|tabpanel)/.test(cls)) return true;
      return false;
    }

    function isElementVisibleAsOverlay(el){
      if (!el || !el.isConnected || el.hidden) return false;
      if (el.getAttribute('aria-hidden') === 'true') return false;
      var cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      if (parseFloat(cs.opacity) < 0.08) return false;
      if (cs.pointerEvents === 'none') return false;
      var r = el.getBoundingClientRect();
      if (r.width < 150 || r.height < 110) return false;
      var isFloating = (cs.position === 'fixed' || el.getAttribute('role') === 'dialog' || el.getAttribute('aria-modal') === 'true');
      if (!isFloating) return false;
      if (r.right <= 8 || r.left >= window.innerWidth - 8 || r.bottom <= 8 || r.top >= window.innerHeight - 8) return false;
      return true;
    }

    function findCurrentlyOpenModals(){
      var raw = [];
      try { raw = document.querySelectorAll(MODAL_SEL); } catch (e) {}
      var vis = [];
      for (var i = 0; i < raw.length; i++) {
        var el = raw[i];
        if (isIgnoredOverlay(el)) continue;
        if (!isElementVisibleAsOverlay(el)) continue;
        vis.push(el);
      }
      var topLevel = [];
      for (var j = 0; j < vis.length; j++) {
        var cand = vis[j];
        var insideOther = false;
        for (var k = 0; k < vis.length; k++) {
          if (vis[k] !== cand && vis[k].contains(cand)) { insideOther = true; break; }
        }
        if (!insideOther) topLevel.push(cand);
      }
      topLevel.sort(function(a, b){
        var za = parseInt(getComputedStyle(a).zIndex, 10) || 0;
        var zb = parseInt(getComputedStyle(b).zIndex, 10) || 0;
        return za - zb;
      });
      return topLevel;
    }

    function ensureGuardState(){
      try {
        if (!(window.history && window.history.state && window.history.state.cgV161Guard === true)) {
          window.history.pushState({ cgV161Guard: true }, '');
        }
      } catch (e) {}
    }

    function syncModalGuard(){
      if (isSplashRunning()) {
        splashWasRunning = true;
        return;
      }
      if (splashWasRunning) {
        splashWasRunning = false;
        forceTopIfInitial();
      }
      var openNow = findCurrentlyOpenModals();
      var pickerOn = (typeof window.__cgV161IsPickerActive === 'function' && window.__cgV161IsPickerActive());
      // NUR Guard-State setzen, wenn wirklich ein Modal offen ist - NIEMALS history.back() rufen!
      if (openNow.length > 0 || pickerOn) {
        ensureGuardState();
      }
    }

    function smartCloseModal(el){
      if (!el || !el.isConnected) return;
      if (el.id === 'cgV158SupDrawer' || el.id === 'cgPartnerLeadModal' || el.id === 'cgPartnerContractModal' || el.id === 'cgKitaCalcModal') {
        el.classList.remove('is-open', 'open', 'active', 'show');
        return;
      }
      var closeBtn = el.querySelector(
        'button[aria-label*="schlie" i], button[aria-label*="close" i], [data-close], [data-dismiss], ' +
        '.modal-close, .btn-close, .close-btn, [id*="close" i]:not(svg), [class*="close" i]:not(svg):not(path)'
      );
      if (closeBtn && (closeBtn.tagName === 'BUTTON' || closeBtn.tagName === 'A' || closeBtn.getAttribute('role') === 'button')) {
        try { closeBtn.click(); return; } catch (e) {}
      }
      var btns = el.querySelectorAll('button, a, [role="button"]');
      for (var i = 0; i < btns.length; i++) {
        var bt = (btns[i].textContent || '').replace(/\s+/g, ' ').trim();
        if (/^(\u00d7|\u2715|\u2716|x|schlie\u00dfen|close|abbrechen)$/i.test(bt)) {
          try { btns[i].click(); return; } catch (e) {}
        }
      }
      try {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
      } catch (e) {}
      setTimeout(function(){
        if (!el || !el.isConnected || !isElementVisibleAsOverlay(el)) return;
        el.classList.remove('is-open', 'open', 'active', 'show', 'visible');
        if (findCurrentlyOpenModals().length === 0 && document.body && getComputedStyle(document.body).overflow === 'hidden') {
          document.body.style.overflow = '';
        }
      }, 60);
    }

    // ECHTES ZURUECK-WISCHEN / BACK-BUTTON: schliesst NUR das oberste aktuell geoeffnete Fenster!
    window.addEventListener('popstate', function(){
      if (typeof window.__cgV161IsPickerActive === 'function' && window.__cgV161IsPickerActive()) {
        if (typeof window.__cgV161StopPicker === 'function') window.__cgV161StopPicker();
        setTimeout(syncModalGuard, 140);
        return;
      }
      var openNow = findCurrentlyOpenModals();
      if (openNow.length > 0) {
        var topEl = openNow[openNow.length - 1];
        smartCloseModal(topEl);
        // Falls darunter noch ein weiteres Modal offen ist -> Guard fuer den naechsten Wisch wieder scharfstellen
        setTimeout(function(){
          if (findCurrentlyOpenModals().length > 0) ensureGuardState();
        }, 160);
      }
    });

    function scheduleSync(){
      var now = Date.now();
      if (now - lastSyncTs < 50) return;
      lastSyncTs = now;
      setTimeout(syncModalGuard, 90);
      setTimeout(syncModalGuard, 320);
    }

    document.addEventListener('click', scheduleSync, true);
    document.addEventListener('touchend', scheduleSync, { capture: true, passive: true });
    window.cgV161NavGuard = {
      sync: syncModalGuard,
      pushPicker: ensureGuardState,
      scrollTop: scrollHardTop
    };
  } catch (err) {}
})();
;
(function(){
  var CINE_BRAND_INNER =
    '<span class="cg-ch cg-keep cg-c" style="--ci:0" aria-hidden="true">C</span>' +
    '<span class="cg-ch cg-minor cg-l" style="--ci:1" aria-hidden="true">L</span>' +
    '<span class="cg-ch cg-minor cg-e" style="--ci:2" aria-hidden="true">E</span>' +
    '<span class="cg-ch cg-minor cg-a" style="--ci:3" aria-hidden="true">A</span>' +
    '<span class="cg-ch cg-minor cg-n" style="--ci:4" aria-hidden="true">N</span>' +
    '<span class="cg-ch cg-keep cg-amp amp" style="--ci:5" aria-hidden="true">&amp;</span>' +
    '<span class="cg-ch cg-keep cg-g" style="--ci:6" aria-hidden="true">G</span>' +
    '<span class="cg-ch cg-minor cg-o" style="--ci:7" aria-hidden="true">O</span>' +
    '<span class="cg-berlin" aria-hidden="true">Berlin</span>';


  /* -----------------------------------------------------------------------
     SPLASH-INTRO 3D-TEXT-SICHERUNG (CLEAN&GO BUCHSTABEN + SAUBERES REPLAY)
     ----------------------------------------------------------------------- */
  var SPLASH_BRAND_INNER =
    '<span class="sp-ch" style="--si:0" aria-hidden="true">C</span>' +
    '<span class="sp-ch" style="--si:1" aria-hidden="true">L</span>' +
    '<span class="sp-ch" style="--si:2" aria-hidden="true">E</span>' +
    '<span class="sp-ch" style="--si:3" aria-hidden="true">A</span>' +
    '<span class="sp-ch" style="--si:4" aria-hidden="true">N</span>' +
    '<span class="sp-ch amp" style="--si:5" aria-hidden="true">&amp;</span>' +
    '<span class="sp-ch" style="--si:6" aria-hidden="true">G</span>' +
    '<span class="sp-ch" style="--si:7" aria-hidden="true">O</span>';

  function ensureSplashBrandMarkup(){
    var sp = document.getElementById('cgSplash');
    if (!sp) return;
    var sb = sp.querySelector('.splash-brand');
    if (!sb) return;
    if (!sb.classList.contains('cg-sp-brand')) sb.classList.add('cg-sp-brand');
    if (!sb.querySelector('.sp-ch')) {
      sb.setAttribute('aria-label', 'Clean&Go');
      sb.innerHTML = SPLASH_BRAND_INNER;
    }
  }
  ensureSplashBrandMarkup();

  function getHeaderBrandEl(){
    return document.querySelector('header .brand-name, .site-header .brand-name, .brand-text .brand-name');
  }

  function isSupervisorEditing(){
    if (document.body && (document.body.classList.contains('sup-edit-mode') || document.body.classList.contains('edit-mode'))) {
      return true;
    }
    var brand = getHeaderBrandEl();
    if (brand && (brand.isContentEditable || brand.closest('[contenteditable="true"]'))) {
      return true;
    }
    return false;
  }

  function ensureHeaderCineBrand(){
    var brand = getHeaderBrandEl();
    if (!brand) return null;
    if (brand.isContentEditable || brand.closest('[contenteditable="true"]')) return brand;
    if (!brand.classList.contains('cg-cine-brand')) {
      brand.classList.add('cg-cine-brand');
    }
    if (!brand.querySelector('.cg-ch.cg-c') || !brand.querySelector('.cg-ch.cg-minor.cg-l') || !brand.querySelector('.cg-ch.cg-g') || !brand.querySelector('.cg-ch.cg-minor.cg-o')) {
      brand.setAttribute('aria-label', 'Clean&Go Berlin');
      brand.innerHTML = CINE_BRAND_INNER;
    }
    var brandText = brand.closest('.brand-text');
    if (brandText) {
      var sub = brandText.querySelector('.brand-tagline');
      if (sub && !sub.classList.contains('cg-cine-sub')) {
        sub.classList.add('cg-cine-sub');
      }
    }
    return brand;
  }

  function purgeHeaderDuplicates(){
    var hl3 = document.getElementById('cgHeaderLine3');
    if (hl3) { hl3.textContent = ''; hl3.remove(); }
    document.documentElement.classList.remove('has-header-line3');
    var brandText = document.querySelector('header .brand-text, .site-header .brand-text, .brand-text');
    if (!brandText) return;
    var kids = Array.prototype.slice.call(brandText.children);
    var ownerSeen = 0;
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.classList && el.classList.contains('brand-clean-fx')) continue;
      if (el.classList && el.classList.contains('brand-name')) continue;
      if (el.classList && el.classList.contains('brand-tagline')) continue;
      if (el.classList && el.classList.contains('brand-owner-fx')) {
        ownerSeen++;
        if (ownerSeen > 1) el.remove();
        continue;
      }
      var txt = (el.textContent || '').trim();
      if (/nuri\s*ispirli/i.test(txt) || el.id === 'cgHeaderLine3' || (el.classList && el.classList.contains('brand-line3'))) {
        el.remove();
      }
    }
  }

  /* -----------------------------------------------------------------------
     LOGO-SCHATTEN-SCHUTZ (FOOTER & "UNSERE DIENSTLEISTUNGEN")
     Verhindert jedes Abschneiden an Kanten in Hell- & Dunkelmodus und rueckt
     Logo + Text als harmonische Einheit minimal nach rechts ein.
     ----------------------------------------------------------------------- */
  function fixLogoShadowClipping(){
    var targets = document.querySelectorAll('.svc-head-emblem, .footer-brand-row');
    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      el.classList.add('cg-logo-unclip');
      if (el.classList.contains('svc-head-emblem') && el.parentElement) {
        el.parentElement.classList.add('cg-logo-row-shift', 'cg-logo-unclip');
      }
      if (el.classList.contains('footer-brand-row')) {
        el.classList.add('cg-logo-row-shift');
      }
      var cur = el.parentElement;
      var depth = 0;
      while (cur && depth < 4) {
        var tag = cur.tagName;
        if (tag === 'BODY' || tag === 'HTML' || tag === 'MAIN') break;
        var cs = window.getComputedStyle(cur);
        if (cs.overflow === 'hidden' || cs.overflowX === 'hidden' || cs.overflowY === 'hidden' || cs.overflow === 'clip') {
          cur.classList.add('cg-logo-unclip');
        }
        cur = cur.parentElement;
        depth++;
      }
    }
  }

  /* -----------------------------------------------------------------------
     GESTECHEND SCHARFE DUAL-PROFI-ANIMATION FUER "CLEAN&GO" (V190)
       - Effekt 1: L,E,A,N & O drehen sich in 3D und verkleinern sich
         proportional ueber echte font-size -> "Clean&Go" (kein Ueberlappen,
         exakte Abstaende!) -> danach gleitet "Berlin" gestochen scharf (ohne
         Blur/3D-Transform) rechts rein + "Inh. Nuri Ispirli" -> 3,2s halten
         -> erst Berlin aus -> danach 3D-Rueckdrehung zu "CLEAN&GO"
       - Ruhige Pause: 4,5 Sekunden fuer die Augen
       - Effekt 2: Moderne 3D-Kinetic-Welle & Gold-Glanz von C bis O
       - Ruhige Pause: 4,5 Sekunden -> wieder Effekt 1
     ----------------------------------------------------------------------- */
  var cineTimers = [];
  var cineNextEffect = 0;
  var cineRunToken = 0;

  function clearCineTimers(){
    for (var i = 0; i < cineTimers.length; i++) {
      clearTimeout(cineTimers[i]);
    }
    cineTimers = [];
  }

  function scheduleCine(token, fn, ms){
    var id = setTimeout(function(){
      if (token !== cineRunToken) return;
      fn();
    }, ms);
    cineTimers.push(id);
    return id;
  }

  function clearHeaderCineClasses(){
    var brand = getHeaderBrandEl();
    if (!brand) return;
    var wrap = brand.closest('.brand-text');
    var cls = [
      'cg-s0-intro', 'cg-s1-compact', 'cg-s1-spin-in', 'cg-s1-spin-out', 'cg-s1-berlin', 'cg-s2-kinetic',
      'cg-s1-fold', 'cg-phase-intro', 'cg-phase-spin', 'cg-phase-kinetic'
    ];
    for (var i = 0; i < cls.length; i++) {
      brand.classList.remove(cls[i]);
      if (wrap) wrap.classList.remove(cls[i]);
    }
  }

  function runNextHeaderEffect(token){
    if (token !== cineRunToken) return;
    clearCineTimers();

    if (document.hidden || isSupervisorEditing()) {
      clearHeaderCineClasses();
      scheduleCine(token, function(){ runNextHeaderEffect(token); }, 2200);
      return;
    }

    var brand = ensureHeaderCineBrand();
    if (!brand) {
      scheduleCine(token, function(){ runNextHeaderEffect(token); }, 2000);
      return;
    }
    var wrap = brand.closest('.brand-text');
    clearHeaderCineClasses();
    void brand.offsetWidth;

    if (cineNextEffect === 0) {
      /* EFFEKT 1: Proportionale 3D-Drehung -> "Clean&Go Berlin" -> Rueckdrehung */
      cineNextEffect = 1;
      brand.classList.add('cg-s1-compact', 'cg-s1-spin-in');
      if (wrap) wrap.classList.add('cg-s1-compact');

      /* Nach 3D-Drehung Spin-Klasse entfernen (fuer 100% scharfe Vektor-Buchstaben) */
      scheduleCine(token, function(){
        brand.classList.remove('cg-s1-spin-in');
      }, 940);

      /* Erst NACH Abschluss der Skalierung "Berlin" & Inhaber gestochen scharf einblenden */
      scheduleCine(token, function(){
        if (isSupervisorEditing()) { clearHeaderCineClasses(); scheduleCine(token, function(){ runNextHeaderEffect(token); }, 2200); return; }
        brand.classList.add('cg-s1-berlin');
        if (wrap) wrap.classList.add('cg-s1-berlin');
      }, 860);

      /* 3,2s ruhig halten, dann zuerst "Berlin" & Inhaber sauber ausblenden */
      scheduleCine(token, function(){
        brand.classList.remove('cg-s1-berlin');
        if (wrap) wrap.classList.remove('cg-s1-berlin');
      }, 4100);

      /* Erst NACHDEM "Berlin" weg ist, L,E,A,N & O in 3D zurueck auf volle Groesse */
      scheduleCine(token, function(){
        brand.classList.remove('cg-s1-compact');
        if (wrap) wrap.classList.remove('cg-s1-compact');
        brand.classList.add('cg-s1-spin-out');
      }, 4600);

      /* Spin-Out Klasse sauber entfernen -> 100% ruhiges "CLEAN&GO" */
      scheduleCine(token, function(){
        brand.classList.remove('cg-s1-spin-out');
      }, 5550);

      /* Angenehme 4,5 Sekunden Pause vor Effekt 2 */
      scheduleCine(token, function(){ runNextHeaderEffect(token); }, 10050);
    } else {
      /* EFFEKT 2: Moderne 3D-Kinetic-Welle & Gold-Glanz von C bis O */
      cineNextEffect = 0;
      brand.classList.add('cg-s2-kinetic');
      if (wrap) wrap.classList.add('cg-s2-kinetic');

      scheduleCine(token, function(){
        brand.classList.remove('cg-s2-kinetic');
        if (wrap) wrap.classList.remove('cg-s2-kinetic');
      }, 2050);

      /* Angenehme 4,5 Sekunden Pause vor Effekt 1 */
      scheduleCine(token, function(){ runNextHeaderEffect(token); }, 6550);
    }
  }

  function startHeaderCineSequence(withIntro){
    cineRunToken++;
    var myToken = cineRunToken;
    clearCineTimers();
    purgeHeaderDuplicates();
    var brand = ensureHeaderCineBrand();
    if (!brand) return;
    clearHeaderCineClasses();
    cineNextEffect = 0;

    if (withIntro && !isSupervisorEditing()) {
      void brand.offsetWidth;
      brand.classList.add('cg-s0-intro');
      scheduleCine(myToken, function(){
        brand.classList.remove('cg-s0-intro');
      }, 1350);
      /* 4,0s ruhige Pause nach dem Auftakt vor Effekt 1 */
      scheduleCine(myToken, function(){ runNextHeaderEffect(myToken); }, 5350);
    } else {
      scheduleCine(myToken, function(){ runNextHeaderEffect(myToken); }, 3800);
    }
  }

  document.addEventListener('visibilitychange', function(){
    if (!document.hidden) {
      startHeaderCineSequence(false);
    } else {
      cineRunToken++;
      clearCineTimers();
      clearHeaderCineClasses();
    }
  });

  /* -----------------------------------------------------------------------
     ADAPTIVER PREMIUM-FOOTER-POLISHER (SCHUETZT GOOGLE-MAPS-KARTE & LOGO!)
     ----------------------------------------------------------------------- */
  function parseRgbColor(str){
    if (!str || str === 'transparent') return null;
    var m = str.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (!m) return null;
    return {
      r: parseInt(m[1], 10),
      g: parseInt(m[2], 10),
      b: parseInt(m[3], 10),
      a: m[4] !== undefined ? parseFloat(m[4]) : 1
    };
  }
  function colorLuminance(c){ return 0.299 * c.r + 0.587 * c.g + 0.114 * c.b; }
  function isVibrantColor(c){ return (Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b)) > 48; }

  function polishFooterTheme(){
    var footers = document.querySelectorAll('footer, .site-footer');
    if (!footers.length) return;
    var isDark = (document.documentElement.getAttribute('data-theme') === 'dark');

    for (var f = 0; f < footers.length; f++) {
      var ft = footers[f];
      var all = ft.querySelectorAll('*');
      for (var i = 0; i < all.length; i++) {
        var el = all[i];
        el.classList.remove('cg-ft-light-ink', 'cg-ft-light-muted', 'cg-ft-light-gold', 'cg-ft-light-wa', 'cg-ft-light-surface', 'cg-ft-social-btn', 'cg-ft-keep-btn');
      }
      if (isDark) continue;

      var links = ft.querySelectorAll('a, button');
      for (var j = 0; j < links.length; j++) {
        var lk = links[j];
        if (lk.closest('.footer-map-card')) {
          lk.classList.add('cg-ft-keep-btn');
          continue;
        }
        var meta = (
          (lk.getAttribute('href') || '') + ' ' +
          (lk.getAttribute('aria-label') || '') + ' ' +
          (lk.getAttribute('title') || '') + ' ' +
          (lk.className || '')
        ).toLowerCase();
        var hasSvg = !!lk.querySelector('svg');
        var shortTxt = (lk.textContent || '').trim().length <= 2;
        if (hasSvg && shortTxt && (/instagram|facebook|fb\.com|tiktok|whatsapp|wa\.me|social|soc/.test(meta))) {
          lk.classList.add('cg-ft-social-btn', 'cg-ft-keep-btn');
          continue;
        }
        var bgC = parseRgbColor(window.getComputedStyle(lk).backgroundColor);
        if (bgC && bgC.a > 0.4 && isVibrantColor(bgC)) {
          lk.classList.add('cg-ft-keep-btn');
        }
      }

      for (var k = 0; k < all.length; k++) {
        var node = all[k];
        var tag = node.tagName;
        if (tag === 'IMG' || tag === 'SVG' || tag === 'PATH' || tag === 'IFRAME' || tag === 'VIDEO' || tag === 'SCRIPT' || tag === 'STYLE') continue;
        if (node.closest('.footer-map-card, .cg-ft-keep-btn, .cg-ft-social-btn, svg')) continue;

        var cs = window.getComputedStyle(node);
        var bg = parseRgbColor(cs.backgroundColor);
        if (!node.closest('.footer-brand-row') && bg && bg.a > 0.35 && !isVibrantColor(bg) && colorLuminance(bg) < 85) {
          node.classList.add('cg-ft-light-surface');
        }
        var fg = parseRgbColor(cs.color);
        if (fg && fg.a > 0.2) {
          var lum = colorLuminance(fg);
          if (node.classList.contains('cg-wa-link') || (fg.g > 175 && fg.r < 120 && fg.b < 170)) {
            node.classList.add('cg-ft-light-wa');
          } else if (fg.r > 190 && fg.g > 155 && fg.b < 150 && (fg.r - fg.b) > 55) {
            node.classList.add('cg-ft-light-gold');
          } else if (lum > 132 && !isVibrantColor(fg)) {
            if (tag === 'H1' || tag === 'H2' || tag === 'H3' || tag === 'STRONG' || tag === 'B' || tag === 'A' || (parseInt(cs.fontWeight, 10) >= 650)) {
              node.classList.add('cg-ft-light-ink');
            } else {
              node.classList.add('cg-ft-light-muted');
            }
          }
        }
      }
    }
  }

  /* -----------------------------------------------------------------------
     SUPERVISOR PREIS-EDITOR: "AUF ANFRAGE"-ASSISTENT (HELL- & DUNKELMODUS)
     ----------------------------------------------------------------------- */
  function enhanceSupervisorPriceEditor(){
    var container = document.getElementById('supPriceRows');
    if (!container) return;

    var parent = container.parentNode;
    if (parent && !document.getElementById('cgSupAnfrageHint')) {
      var hint = document.createElement('div');
      hint.id = 'cgSupAnfrageHint';
      hint.className = 'cg-sup-anfrage-hint';
      hint.innerHTML = '<strong>Preis-Modus:</strong> Wert <strong>0</strong> zeigt automatisch <strong>\u201eAuf Anfrage\u201c</strong> an (Einheit/Pauschale bleibt erhalten). F\u00fcr einen festen Preis einfach den gew\u00fcnschten Euro-Betrag eintragen &amp; speichern.';
      parent.insertBefore(hint, container);
    }

    var rows = container.querySelectorAll('.sup-row.is-price-row, .sup-row');
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var priceInp = row.querySelector('input[type="number"], input.sr-price');
      if (!priceInp) continue;
      if (!priceInp.getAttribute('placeholder')) {
        priceInp.setAttribute('placeholder', '0 = Auf Anfrage');
      }

      var existingBtn = row.querySelector('.cg-sup-anfrage-btn');
      if (!existingBtn) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cg-sup-anfrage-btn';
        btn.textContent = 'Auf Anfrage';
        btn.title = 'Auf 0 setzen (zeigt "Auf Anfrage" an)';

        (function(inp, toggleBtn){
          function syncBtnState(){
            var v = parseFloat(String(inp.value || '').replace(',', '.'));
            var isZero = isNaN(v) || v <= 0;
            toggleBtn.classList.toggle('is-active', isZero);
          }
          toggleBtn.addEventListener('click', function(){
            inp.value = '0';
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            inp.dispatchEvent(new Event('change', { bubbles: true }));
            syncBtnState();
          });
          inp.addEventListener('input', syncBtnState);
          inp.addEventListener('change', syncBtnState);
          syncBtnState();
        })(priceInp, btn);

        var delBtn = row.querySelector('.sup-del');
        if (delBtn && delBtn.parentNode === row) {
          row.insertBefore(btn, delBtn);
        } else {
          row.appendChild(btn);
        }
      }
    }
  }

  function initSupervisorPriceObserver(){
    enhanceSupervisorPriceEditor();
    var container = document.getElementById('supPriceRows');
    if (container && typeof MutationObserver !== 'undefined') {
      var supObs = new MutationObserver(function(){
        enhanceSupervisorPriceEditor();
      });
      supObs.observe(container, { childList: true });
    }
    var modal = document.getElementById('cgSupervisorModal');
    if (modal && typeof MutationObserver !== 'undefined') {
      var modObs = new MutationObserver(function(){
        setTimeout(enhanceSupervisorPriceEditor, 30);
      });
      modObs.observe(modal, { attributes: true, attributeFilter: ['class', 'style'] });
    }
  }

  /* -----------------------------------------------------------------------
     UEBERSCHRIFTEN-ANIMATIONEN (KEIN SCALE, KEIN ABSCHNEIDEN/UNTERLAPPEN)
     ----------------------------------------------------------------------- */
  function isGradientClipText(el){
    if (!el || el.nodeType !== 1) return false;
    var cs = window.getComputedStyle(el);
    var bgClip = (cs.webkitBackgroundClip || cs.backgroundClip || '').toLowerCase();
    var tFill = (cs.webkitTextFillColor || '').toLowerCase();
    return bgClip === 'text' || tFill === 'rgba(0, 0, 0, 0)' || tFill === 'transparent';
  }

  function wrapHeadingLetters(heading){
    if (!heading || isSupervisorEditing()) return;
    if (heading.isContentEditable || heading.getAttribute('contenteditable') === 'true') return;
    if (heading.closest('[contenteditable="true"]')) return;
    var rawTxt = (heading.textContent || '').replace(/\s+/g, ' ').trim();
    if (!rawTxt) return;
    if ((heading.querySelector('.cg-ltr') || heading.querySelector('.cg-grad-fx') || heading.classList.contains('cg-hfx-grad-anim')) && heading.getAttribute('data-cg-fx-txt') === rawTxt) return;

    var idx = { n: 0 };

    function processNode(node){
      if (node.nodeType === 3) {
        var val = node.nodeValue;
        if (!val || !/\S/.test(val)) return;
        var frag = document.createDocumentFragment();
        var parts = val.split(/(\s+)/);
        for (var p = 0; p < parts.length; p++) {
          var part = parts[p];
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            var wSpan = document.createElement('span');
            wSpan.className = 'cg-w';
            var chars = Array.from(part);
            for (var c = 0; c < chars.length; c++) {
              var chSpan = document.createElement('span');
              chSpan.className = 'cg-ltr';
              chSpan.style.setProperty('--li', String(idx.n % 26));
              chSpan.textContent = chars[c];
              wSpan.appendChild(chSpan);
              idx.n++;
            }
            frag.appendChild(wSpan);
          }
        }
        if (node.parentNode) node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        var tag = node.tagName;
        if (tag === 'BR' || tag === 'IMG' || tag === 'SVG' || tag === 'SCRIPT' || tag === 'STYLE') return;
        if (node.classList && (node.classList.contains('cg-ltr') || node.classList.contains('cg-w') || node.classList.contains('cg-grad-fx'))) return;
        if (isGradientClipText(node)) {
          node.classList.remove('cg-ltr');
          node.classList.add('cg-grad-fx');
          return;
        }
        var children = Array.prototype.slice.call(node.childNodes);
        for (var k = 0; k < children.length; k++) {
          processNode(children[k]);
        }
      }
    }

    if (isGradientClipText(heading)) {
      heading.classList.add('cg-hfx-grad-anim');
      heading.setAttribute('data-cg-fx-txt', rawTxt);
      return;
    }

    var topKids = Array.prototype.slice.call(heading.childNodes);
    for (var j = 0; j < topKids.length; j++) {
      processNode(topKids[j]);
    }
    heading.setAttribute('data-cg-fx-txt', rawTxt);
  }

  function initSectionHeadingFx(){
    if (isSupervisorEditing()) return;
    var headings = document.querySelectorAll('h1, h2, .sec-title, .section-title, .hero-title');
    var fallbackPool = ['cg-hfx-services', 'cg-hfx-beforeafter', 'cg-hfx-prices', 'cg-hfx-reviews', 'cg-hfx-process', 'cg-hfx-contact'];
    var fbIdx = 0;

    for (var i = 0; i < headings.length; i++) {
      var h = headings[i];
      if (h.closest('#cgSplash, #cgBerlinHolidayBanner, #cgBerlinHolidayTopBar, header, nav, footer, .site-footer, .cg-modal, .modal, [role="dialog"], .tip-card, .toast, #cgSupervisorModal, .admin-panel')) continue;
      if (h.isContentEditable || h.getAttribute('contenteditable') === 'true') continue;

      var txt = (h.textContent || '').toLowerCase();
      var sec = h.closest('section');
      var secId = sec && sec.id ? sec.id.toLowerCase() : '';
      var fxClass = '';

      if (h.tagName === 'H1' || /alles aus einer hand|sauber.*edel|termintreu/.test(txt) || /hero/.test(secId)) {
        fxClass = 'cg-hfx-hero';
      } else if (/dienstleistung|service|hizmet/.test(txt) || /service|dienst/.test(secId)) {
        fxClass = 'cg-hfx-services';
      } else if (/vorher|nachher|foto|video|galerie|gallery/.test(txt) || /before|after|ba|media|gallery|video/.test(secId)) {
        fxClass = 'cg-hfx-beforeafter';
      } else if (/preis|tarif|rechner|price|fiyat/.test(txt) || /price|preis|calc|tarif/.test(secId)) {
        fxClass = 'cg-hfx-prices';
      } else if (/kunden|bewertung|review|rezension|yorum/.test(txt) || /review|kunden|testi/.test(secId)) {
        fxClass = 'cg-hfx-reviews';
      } else if (/ablauf|schritt|wie es funktioniert|process|how/.test(txt) || /ablauf|step|process|flow/.test(secId)) {
        fxClass = 'cg-hfx-process';
      } else if (/kontakt|contact|iletisim|anfrage|erreich/.test(txt) || /contact|kontakt/.test(secId)) {
        fxClass = 'cg-hfx-contact';
      } else if (h.tagName === 'H2' || h.classList.contains('sec-title') || h.classList.contains('section-title')) {
        fxClass = fallbackPool[fbIdx % fallbackPool.length];
        fbIdx++;
      }

      if (fxClass) {
        if (!h.classList.contains('cg-hfx-base')) {
          h.classList.add('cg-hfx-base', fxClass);
        }
        wrapHeadingLetters(h);
      }
    }
  }

  /* -----------------------------------------------------------------------
     SOCIAL-ICONS UNTEN (ORIGINALFARBEN IN HELL & DUNKEL FEST GESICHERT)
     ----------------------------------------------------------------------- */
  var socialLinksTracked = [];
  function snapshotSocialColors(){
    for (var i = 0; i < socialLinksTracked.length; i++) {
      var a = socialLinksTracked[i];
      if (a.matches && a.matches(':hover')) continue;
      if (a.classList.contains('cg-ft-social-btn')) {
        a.classList.remove('cg-soc-lock');
        continue;
      }
      a.classList.remove('cg-soc-lock');
      var cs = window.getComputedStyle(a);
      a.style.setProperty('--cg-keep-color', cs.color);
      a.style.setProperty('--cg-keep-bg-color', cs.backgroundColor);
      a.style.setProperty('--cg-keep-bg-img', cs.backgroundImage);
      a.style.setProperty('--cg-keep-border', cs.borderColor);
      a.classList.add('cg-soc-lock');
    }
  }

  function initBottomSocialFx(){
    var allLinks = document.querySelectorAll('footer a, .site-footer a, #kontakt a, [id*="contact"] a, [class*="footer"] a, [class*="social"] a');
    socialLinksTracked = [];

    for (var i = 0; i < allLinks.length; i++) {
      var a = allLinks[i];
      if (a.closest('header, nav, #cgSplash, #cgBerlinHolidayBanner, #cgBerlinHolidayTopBar, .cg-modal, .modal, .footer-map-card')) continue;
      var meta = (
        (a.getAttribute('href') || '') + ' ' +
        (a.getAttribute('aria-label') || '') + ' ' +
        (a.getAttribute('title') || '') + ' ' +
        (a.className || '') + ' ' +
        (a.id || '') + ' ' +
        (a.textContent || '')
      ).toLowerCase();

      var variant = '';
      if (/instagram/.test(meta)) { variant = 'cg-soc-ig'; }
      else if (/facebook|fb\.com/.test(meta)) { variant = 'cg-soc-fb'; }
      else if (/tiktok/.test(meta)) { variant = 'cg-soc-tt'; }
      else if (/whatsapp|wa\.me/.test(meta)) { variant = 'cg-soc-wa'; }
      if (!variant) continue;

      var icon = a.querySelector('svg, img, i, .soc-ico, .icon');
      if (icon) { icon.classList.add('cg-soc-icon-anim', variant); }
      socialLinksTracked.push(a);
    }

    if (socialLinksTracked.length) { snapshotSocialColors(); }
  }

  /* -----------------------------------------------------------------------
     BERLINER FEIERTAGS-SYSTEM (MEHRSPRACHIG DE / TR / EN, LINKER FLOW-TAB)
     ----------------------------------------------------------------------- */
  var CG_HOL_UI = {"de":{"berlin":"Berlin","tagline":"Sauber, edel, termintreu","dockHint":"Dockt automatisch oben an","preview":"Vorschau:","openGreeting":"Feiertagsgru\u00df \u00f6ffnen","clickDetails":"Klicken f\u00fcr Details","collapseBar":"Leiste kurz einklappen","showInfo":"Feiertags-Info einblenden","replayBanner":"5-Sek-Banner erneut testen","closeToBar":"Oben als Info-Leiste anheften","barAria":"Berliner Feiertags-Info-Leiste","bannerAria":"Berliner Feiertagsgru\u00df von Clean&Go","holidayDateSuffix":"Berliner Feiertag","adventLabel":"Adventszeit \u00b7 Berlin"},"tr":{"berlin":"Berlin","tagline":"Temiz, \u015f\u0131k, zaman\u0131nda","dockHint":"Otomatik olarak \u00fcste sabitlenir","preview":"\u00d6nizleme:","openGreeting":"Bayram mesaj\u0131n\u0131 a\u00e7","clickDetails":"Detaylar i\u00e7in t\u0131klay\u0131n","collapseBar":"\u00c7ubu\u011fu gizle","showInfo":"Tatil bilgisini g\u00f6ster","replayBanner":"5 sn. banner\u0131 tekrar oynat","closeToBar":"\u00dcste bilgi \u00e7ubu\u011fu olarak sabitle","barAria":"Berlin Tatil Bilgi \u00c7ubu\u011fu","bannerAria":"Clean&Go Berlin Tatil Mesaj\u0131","holidayDateSuffix":"Berlin Resmi Tatili","adventLabel":"Noel \u00d6ncesi D\u00f6nem \u00b7 Berlin"},"en":{"berlin":"Berlin","tagline":"Clean, refined, on time","dockHint":"Docks automatically at the top","preview":"Preview:","openGreeting":"Open holiday greeting","clickDetails":"Click for details","collapseBar":"Collapse bar","showInfo":"Show holiday info","replayBanner":"Replay 5-sec banner","closeToBar":"Dock to top info bar","barAria":"Berlin Holiday Info Bar","bannerAria":"Clean&Go Berlin Holiday Greeting","holidayDateSuffix":"Berlin Public Holiday","adventLabel":"Advent Season \u00b7 Berlin"}};
  var CG_HOL_TXT = {"neujahr":{"de":{"shortName":"Neujahr","badgePre":"BERLIN \u00b7 NEUJAHR","badgeDay":"BERLIN \u00b7 NEUJAHR","titlePre":"Frohes neues Jahr w\u00fcnscht Clean&Go Berlin!","titleDay":"Frohes neues Jahr w\u00fcnscht Clean&Go Berlin!","msgPre":"Wir w\u00fcnschen Ihnen Gesundheit, Erfolg und einen strahlenden Start ins neue Jahr in Berlin.","msgDay":"Wir w\u00fcnschen Ihnen Gesundheit, Erfolg und einen strahlenden Start ins neue Jahr. Nach den Feierlichkeiten bringen wir Ihr Zuhause, B\u00fcro oder Gewerbe wieder auf Hochglanz.","reminderPre":"<strong>Neujahrs-Tipp:</strong> Sichern Sie sich jetzt Ihren ersten Reinigungstermin im neuen Jahr \u2013 entspannt starten, wir erledigen den Rest.","reminderDay":"<strong>Neujahrs-Tipp:</strong> Sichern Sie sich jetzt Ihren ersten Reinigungstermin im neuen Jahr \u2013 entspannt starten, wir erledigen den Rest.","flowPre":"<strong>Frohes neues Jahr aus Berlin!</strong> Starten Sie gl\u00e4nzend sauber ins neue Jahr \u2013 jetzt ersten Reinigungstermin sichern.","flowDay":"<strong>Frohes neues Jahr aus Berlin!</strong> Nach den Feiertagen bringen wir Wohnung, B\u00fcro & Gewerbe wieder auf Hochglanz \u2013 jetzt Wunschtermin sichern.","ctaPre":"Neujahrs-Termin sichern","ctaDay":"Neujahrs-Termin sichern"},"tr":{"shortName":"Yeni Y\u0131l","badgePre":"BERL\u0130N \u00b7 YEN\u0130 YIL","badgeDay":"BERL\u0130N \u00b7 YEN\u0130 YIL","titlePre":"Clean&Go Berlin mutlu bir yeni y\u0131l diler!","titleDay":"Clean&Go Berlin mutlu ve sa\u011fl\u0131kl\u0131 bir yeni y\u0131l diler!","msgPre":"Berlin'de sa\u011fl\u0131k, ba\u015far\u0131 ve \u0131\u015f\u0131l \u0131\u015f\u0131l bir yeni y\u0131l ba\u015flang\u0131c\u0131 diliyoruz.","msgDay":"Sa\u011fl\u0131k, ba\u015far\u0131 ve \u0131\u015f\u0131l \u0131\u015f\u0131l bir yeni y\u0131l dileriz. Kutlamalar\u0131n ard\u0131ndan evinizi, ofisinizi veya i\u015f yerinizi yeniden tertemiz hale getiriyoruz.","reminderPre":"<strong>Yeni Y\u0131l \u0130pucu:</strong> Yeni y\u0131l\u0131n ilk temizlik randevusunu \u015fimdiden ay\u0131rt\u0131n \u2013 siz dinlenin, gerisini biz halledelim.","reminderDay":"<strong>Yeni Y\u0131l \u0130pucu:</strong> Yeni y\u0131l\u0131n ilk temizlik randevusunu \u015fimdiden ay\u0131rt\u0131n \u2013 siz dinlenin, gerisini biz halledelim.","flowPre":"<strong>Berlin'den Mutlu Y\u0131llar!</strong> Yeni y\u0131la p\u0131r\u0131l p\u0131r\u0131l ba\u015flay\u0131n \u2013 ilk temizlik randevunuzu hemen olu\u015fturun.","flowDay":"<strong>Berlin'den Mutlu Y\u0131llar!</strong> Tatil sonras\u0131 ev, ofis ve i\u015f yerinizi parlat\u0131yoruz \u2013 hemen randevu al\u0131n.","ctaPre":"Yeni Y\u0131l Randevusu","ctaDay":"Yeni Y\u0131l Randevusu"},"en":{"shortName":"New Year","badgePre":"BERLIN \u00b7 NEW YEAR","badgeDay":"BERLIN \u00b7 NEW YEAR","titlePre":"Happy New Year from Clean&Go Berlin!","titleDay":"Happy New Year from Clean&Go Berlin!","msgPre":"We wish you health, success, and a sparkling start to the new year in Berlin.","msgDay":"We wish you health, success, and a bright new year. After the celebrations, we restore your home, office, or commercial space to spotless shine.","reminderPre":"<strong>New Year Tip:</strong> Book your first cleaning appointment of the year now \u2013 start relaxed while we handle the rest.","reminderDay":"<strong>New Year Tip:</strong> Book your first cleaning appointment of the year now \u2013 start relaxed while we handle the rest.","flowPre":"<strong>Happy New Year from Berlin!</strong> Start the year spotless \u2013 book your first cleaning appointment today.","flowDay":"<strong>Happy New Year from Berlin!</strong> Post-holiday shine for your home, office & business \u2013 reserve your slot now.","ctaPre":"Book New Year Slot","ctaDay":"Book New Year Slot"}},"frauentag":{"de":{"shortName":"8. M\u00e4rz","badgePre":"BERLIN \u00b7 VOR DEM FEIERTAG","badgeDay":"BERLIN \u00b7 FEIERTAG","titlePre":"Berliner Feiertag am 8. M\u00e4rz \u2013 entspannt genie\u00dfen!","titleDay":"Alles Gute zum Internationalen Frauentag!","msgPre":"Der 8. M\u00e4rz ist gesetzlicher Feiertag in Berlin. Lehnen Sie sich zur\u00fcck \u2013 wir \u00fcbernehmen vorher die gr\u00fcndliche Reinigung in Wohnung, Praxis oder B\u00fcro.","msgDay":"Clean&Go Berlin w\u00fcnscht Ihnen einen wunderbaren und erholsamen Berliner Feiertag! Ab dem n\u00e4chsten Werktag sind wir wieder wie gewohnt f\u00fcr Sie da.","reminderPre":"<strong>Vorab-Erinnerung:</strong> Sichern Sie sich noch vor dem 8. M\u00e4rz Ihren Wunschtermin \u2013 sauber in den freien Tag!","reminderDay":"<strong>Tipp f\u00fcr danach:</strong> Planen Sie jetzt bequem Ihren n\u00e4chsten Reinigungstermin in Berlin.","flowPre":"<strong>Berliner Feiertag am 8. M\u00e4rz:</strong> G\u00f6nnen Sie sich Ruhe \u2013 sichern Sie sich noch vor dem Feiertag Ihre professionelle Reinigung in Berlin.","flowDay":"<strong>Alles Gute zum 8. M\u00e4rz in Berlin!</strong> Genie\u00dfen Sie Ihren freien Tag \u2013 Ihren n\u00e4chsten Reinigungstermin k\u00f6nnen Sie jetzt bequem vorab anfragen.","ctaPre":"Termin vorab sichern","ctaDay":"Wunschtermin sichern"},"tr":{"shortName":"8 Mart","badgePre":"BERL\u0130N \u00b7 TAT\u0130L \u00d6NCES\u0130","badgeDay":"BERL\u0130N \u00b7 RESM\u0130 TAT\u0130L","titlePre":"8 Mart Berlin Tatili \u2013 huzurla keyfini \u00e7\u0131kar\u0131n!","titleDay":"8 Mart D\u00fcnya Kad\u0131nlar G\u00fcn\u00fc kutlu olsun!","msgPre":"8 Mart Berlin'de resmi tatildir. Siz dinlenin \u2013 ev, muayenehane veya ofisinizin detayl\u0131 temizli\u011fini \u00f6nceden biz \u00fcstlenelim.","msgDay":"Clean&Go Berlin olarak harika ve dinlendirici bir Berlin tatili dileriz! Bir sonraki i\u015f g\u00fcn\u00fcnden itibaren yeniden yan\u0131n\u0131zday\u0131z.","reminderPre":"<strong>\u00d6nceden Hat\u0131rlatma:</strong> 8 Mart \u00f6ncesinde temizlik randevunuzu ay\u0131rt\u0131n \u2013 tatil g\u00fcn\u00fcne tertemiz girin!","reminderDay":"<strong>Tatil Sonras\u0131 \u0130pucu:</strong> Berlin'deki bir sonraki temizlik randevunuzu \u015fimdiden kolayca planlay\u0131n.","flowPre":"<strong>8 Mart Berlin Resmi Tatili:</strong> Tatil \u00f6ncesi profesyonel temizlik randevunuzu hemen ay\u0131rt\u0131n \u2013 temiz, \u015f\u0131k, zaman\u0131nda!","flowDay":"<strong>8 Mart Berlin Tatiliniz Kutlu Olsun!</strong> G\u00fcn\u00fcn tad\u0131n\u0131 \u00e7\u0131kar\u0131n \u2013 sonraki temizlik randevunuzu \u015fimdi planlay\u0131n.","ctaPre":"\u00d6nceden Randevu Al","ctaDay":"Randevu Al"},"en":{"shortName":"Mar 8","badgePre":"BERLIN \u00b7 BEFORE THE HOLIDAY","badgeDay":"BERLIN \u00b7 PUBLIC HOLIDAY","titlePre":"Berlin Holiday on March 8 \u2013 relax and enjoy!","titleDay":"Happy International Women's Day in Berlin!","msgPre":"March 8 is a public holiday in Berlin. Sit back and relax \u2013 let us take care of a thorough cleaning for your home, practice, or office beforehand.","msgDay":"Clean&Go Berlin wishes you a wonderful and relaxing Berlin holiday! We are back at your service on the next business day.","reminderPre":"<strong>Advance Reminder:</strong> Reserve your cleaning slot before March 8 and step into your day off with spotless rooms!","reminderDay":"<strong>After-Holiday Tip:</strong> Conveniently schedule your next cleaning appointment in Berlin today.","flowPre":"<strong>Berlin Public Holiday (March 8):</strong> Book your professional cleaning before the holiday \u2013 clean, refined, on time!","flowDay":"<strong>Happy March 8 Holiday in Berlin!</strong> Enjoy your day off \u2013 book your next cleaning slot in advance today.","ctaPre":"Book Before Holiday","ctaDay":"Book Appointment"}},"ostern":{"de":{"shortName":"Ostern","badgePre":"BERLIN \u00b7 VOR OSTERN","badgeDay":"BERLIN \u00b7 FROHE OSTERN","titlePre":"Fr\u00fchjahrsputz vor den Osterfeiertagen in Berlin!","titleDay":"Frohe Ostern w\u00fcnscht Ihnen Clean&Go Berlin!","msgPre":"Bald stehen Karfreitag und Ostern vor der T\u00fcr. Empfangen Sie Familie und G\u00e4ste in einem gl\u00e4nzend sauberen Zuhause \u2013 ohne eigenen Putzstress.","msgDay":"Wir w\u00fcnschen Ihnen sonnige, erholsame Osterfeiertage im Kreise Ihrer Liebsten in Berlin.","reminderPre":"<strong>Oster-Erinnerung:</strong> Unsere Termine vor den Feiertagen sind schnell ausgebucht \u2013 jetzt noch rechtzeitig Fr\u00fchjahrs- oder Fensterreinigung sichern!","reminderDay":"<strong>Service-Hinweis:</strong> Nach den Feiertagen starten wir direkt wieder durch \u2013 sichern Sie sich jetzt Ihren Wunschtermin im Fr\u00fchling.","flowPre":"<strong>Vor Ostern in Berlin:</strong> Jetzt noch rechtzeitig Fr\u00fchjahrs- & Fensterreinigung vor den Feiertagen sichern \u2013 sauber, edel, termintreu!","flowDay":"<strong>Frohe Ostern w\u00fcnscht Clean&Go Berlin!</strong> Wir w\u00fcnschen sonnige Feiertage \u2013 sichern Sie sich jetzt Ihren Wunschtermin f\u00fcr den Fr\u00fchling.","ctaPre":"Oster-Termin sichern","ctaDay":"Fr\u00fchlings-Termin sichern"},"tr":{"shortName":"Paskalya","badgePre":"BERL\u0130N \u00b7 PASKALYA \u00d6NCES\u0130","badgeDay":"BERL\u0130N \u00b7 MUTLU PASKALYALAR","titlePre":"Berlin'de Paskalya tatili \u00f6ncesi bahar temizli\u011fi!","titleDay":"Clean&Go Berlin mutlu Paskalyalar diler!","msgPre":"Paskalya tatili yakla\u015f\u0131yor. Ailenizi ve misafirlerinizi hi\u00e7 yorulmadan p\u0131r\u0131l p\u0131r\u0131l bir ortamda a\u011f\u0131rlay\u0131n.","msgDay":"Berlin'de sevdiklerinizle g\u00fcne\u015fli ve huzurlu bir Paskalya tatili ge\u00e7irmenizi dileriz.","reminderPre":"<strong>Paskalya Hat\u0131rlatmas\u0131:</strong> Tatil \u00f6ncesi randevular\u0131m\u0131z h\u0131zla doluyor \u2013 bahar ve cam temizli\u011fi i\u00e7in yerinizi \u015fimdiden ay\u0131rt\u0131n!","reminderDay":"<strong>Servis Bilgisi:</strong> Tatil sonras\u0131 hemen yeniden sahaday\u0131z \u2013 bahar d\u00f6nemi i\u00e7in randevunuzu \u015fimdi planlay\u0131n.","flowPre":"<strong>Berlin'de Paskalya \u00d6ncesi:</strong> Tatilden \u00f6nce bahar & cam temizli\u011fi randevunuzu hemen ay\u0131rt\u0131n \u2013 temiz, \u015f\u0131k, zaman\u0131nda!","flowDay":"<strong>Clean&Go Berlin Mutlu Paskalyalar Diler!</strong> Keyifli tatiller \u2013 bahar temizli\u011fi randevunuzu hemen olu\u015fturun.","ctaPre":"Paskalya Randevusu","ctaDay":"Bahar Randevusu"},"en":{"shortName":"Easter","badgePre":"BERLIN \u00b7 BEFORE EASTER","badgeDay":"BERLIN \u00b7 HAPPY EASTER","titlePre":"Spring cleaning before the Easter holidays in Berlin!","titleDay":"Happy Easter from Clean&Go Berlin!","msgPre":"Good Friday and Easter are right around the corner. Welcome family and guests to a gleaming home without the stress of cleaning.","msgDay":"We wish you sunny, relaxing Easter holidays with your loved ones in Berlin.","reminderPre":"<strong>Easter Reminder:</strong> Pre-holiday slots fill up fast \u2013 reserve your spring or window cleaning in time!","reminderDay":"<strong>Service Note:</strong> We are right back in action after the holidays \u2013 book your preferred spring appointment today.","flowPre":"<strong>Before Easter in Berlin:</strong> Book your spring & window cleaning before the holidays \u2013 clean, refined, on time!","flowDay":"<strong>Happy Easter from Clean&Go Berlin!</strong> Wishing you sunny holidays \u2013 reserve your spring cleaning slot now.","ctaPre":"Book Easter Slot","ctaDay":"Book Spring Slot"}},"mai":{"de":{"shortName":"1. Mai","badgePre":"BERLIN \u00b7 VOR DEM 1. MAI","badgeDay":"BERLIN \u00b7 TAG DER ARBEIT","titlePre":"Entspannt in den 1. Mai \u2013 wir erledigen die Arbeit!","titleDay":"Einen erholsamen 1. Mai in Berlin!","msgPre":"Der Tag der Arbeit geh\u00f6rt Ihrer Freizeit. Lassen Sie B\u00fcro, Treppenhaus oder Wohnung noch vorher professionell reinigen.","msgDay":"Clean&Go Berlin w\u00fcnscht Ihnen einen wunderbaren Feiertag. G\u00f6nnen Sie sich eine Pause \u2013 wir k\u00fcmmern uns danach zuverl\u00e4ssig um strahlende Sauberkeit.","reminderPre":"<strong>Feiertags-Erinnerung:</strong> Jetzt noch schnell Ihren Reinigungstermin vor dem 1. Mai reservieren.","reminderDay":"<strong>Tipp:</strong> Direkt Ihren Wunschtermin f\u00fcr den Mai anfragen \u2013 schnell, sauber, termintreu.","flowPre":"<strong>Vor dem 1. Mai in Berlin:</strong> Entspannt in den Feiertag \u2013 jetzt noch rechtzeitig Ihren Reinigungstermin bei Clean&Go reservieren.","flowDay":"<strong>Sch\u00f6nen 1. Mai aus Berlin!</strong> Genie\u00dfen Sie Ihren freien Tag \u2013 wir \u00fcbernehmen ab dem n\u00e4chsten Werktag wieder Ihre Reinigung.","ctaPre":"Vorab-Termin sichern","ctaDay":"Mai-Termin sichern"},"tr":{"shortName":"1 May\u0131s","badgePre":"BERL\u0130N \u00b7 1 MAYIS \u00d6NCES\u0130","badgeDay":"BERL\u0130N \u00b7 1 MAYIS","titlePre":"1 May\u0131s'a huzurla girin \u2013 i\u015fi biz yapal\u0131m!","titleDay":"Berlin'de keyifli bir 1 May\u0131s dileriz!","msgPre":"1 May\u0131s tatili sizin dinlenme g\u00fcn\u00fcn\u00fcz. Ofis, apartman veya dairenizi tatilden \u00f6nce profesyonel ekibimize temizletin.","msgDay":"Clean&Go Berlin harika bir tatil g\u00fcn\u00fc diler. Siz mola verin, tatil sonras\u0131 parlak temizli\u011fi bize b\u0131rak\u0131n.","reminderPre":"<strong>Tatil Hat\u0131rlatmas\u0131:</strong> 1 May\u0131s \u00f6ncesi son uygun temizlik randevunuzu hemen ay\u0131rt\u0131n.","reminderDay":"<strong>\u0130pucu:</strong> May\u0131s ay\u0131 temizlik randevunuzu \u015fimdi h\u0131zl\u0131ca talep edin.","flowPre":"<strong>Berlin'de 1 May\u0131s \u00d6ncesi:</strong> Tatil \u00f6ncesi temizlik randevunuzu Clean&Go ile hemen ay\u0131rt\u0131n \u2013 siz dinlenin, biz temizleyelim.","flowDay":"<strong>Berlin'den G\u00fczel Bir 1 May\u0131s!</strong> Tatilin tad\u0131n\u0131 \u00e7\u0131kar\u0131n \u2013 sonraki i\u015f g\u00fcn\u00fcnde yeniden hizmetinizdeyiz.","ctaPre":"\u00d6nceden Randevu Al","ctaDay":"May\u0131s Randevusu"},"en":{"shortName":"May 1","badgePre":"BERLIN \u00b7 BEFORE MAY 1","badgeDay":"BERLIN \u00b7 LABOUR DAY","titlePre":"Relax into May 1 \u2013 we handle the work!","titleDay":"Have a relaxing May 1 in Berlin!","msgPre":"Labour Day belongs to your free time. Have your office, stairwell, or apartment professionally cleaned beforehand.","msgDay":"Clean&Go Berlin wishes you a wonderful holiday. Take a well-earned break \u2013 we will take care of spotless cleanliness afterwards.","reminderPre":"<strong>Holiday Reminder:</strong> Reserve your cleaning appointment ahead of May 1 today.","reminderDay":"<strong>Tip:</strong> Request your preferred May cleaning date right away \u2013 fast, clean, punctual.","flowPre":"<strong>Before May 1 in Berlin:</strong> Enter the holiday stress-free \u2013 book your Clean&Go cleaning slot in advance today.","flowDay":"<strong>Happy May 1 from Berlin!</strong> Enjoy your day off \u2013 we are back to keep your spaces spotless next business day.","ctaPre":"Book Ahead","ctaDay":"Book May Slot"}},"himmelfahrt":{"de":{"shortName":"Himmelfahrt","badgePre":"BERLIN \u00b7 VOR HIMMELFAHRT","badgeDay":"BERLIN \u00b7 CHRISTI HIMMELFAHRT","titlePre":"Sauber ins lange Himmelfahrts-Wochenende!","titleDay":"Sch\u00f6nen Feiertag zu Christi Himmelfahrt!","msgPre":"Ein verl\u00e4ngertes Wochenende in Berlin steht an. Genie\u00dfen Sie die freien Tage in perfekter Sauberkeit \u2013 wir k\u00fcmmern uns vorab darum.","msgDay":"Clean&Go Berlin w\u00fcnscht Ihnen einen sonnigen und entspannten Feiertag sowie ein erholsames langes Wochenende.","reminderPre":"<strong>Vorlauf-Erinnerung:</strong> Sichern Sie sich rechtzeitig vor Christi Himmelfahrt Ihren Reinigungstermin.","reminderDay":"<strong>Service-Tipp:</strong> Gerne planen wir schon jetzt Ihren n\u00e4chsten Reinigungstermin in Berlin.","flowPre":"<strong>Christi Himmelfahrt in Berlin:</strong> Sauber ins lange Wochenende \u2013 jetzt noch vor dem Feiertag Ihren Wunschtermin sichern.","flowDay":"<strong>Sch\u00f6nen Feiertag zu Christi Himmelfahrt!</strong> Clean&Go Berlin w\u00fcnscht erholsame freie Tage \u2013 jetzt Termin f\u00fcr danach anfragen.","ctaPre":"Termin vorab sichern","ctaDay":"Termin sichern"},"tr":{"shortName":"Tatil G\u00fcn\u00fc","badgePre":"BERL\u0130N \u00b7 TAT\u0130L \u00d6NCES\u0130","badgeDay":"BERL\u0130N \u00b7 RESM\u0130 TAT\u0130L","titlePre":"Uzun tatil hafta sonuna tertemiz girin!","titleDay":"Berlin'de keyifli bir resmi tatil dileriz!","msgPre":"Berlin'de uzun bir hafta sonu yakla\u015f\u0131yor. \u00d6zg\u00fcr g\u00fcnlerin tad\u0131n\u0131 kusursuz temizlikte \u00e7\u0131kar\u0131n \u2013 \u00f6ncesinde biz halledelim.","msgDay":"Clean&Go Berlin olarak g\u00fcne\u015fli, huzurlu bir tatil g\u00fcn\u00fc ve dinlendirici bir hafta sonu dileriz.","reminderPre":"<strong>\u00d6nceden Hat\u0131rlatma:</strong> Uzun hafta sonu ba\u015flamadan temizlik randevunuzu \u015fimdiden ay\u0131rt\u0131n.","reminderDay":"<strong>Servis \u0130pucu:</strong> Berlin'deki bir sonraki temizlik randevunuzu \u015fimdi planlayabilirsiniz.","flowPre":"<strong>Berlin Uzun Hafta Sonu \u00d6ncesi:</strong> Tatilden \u00f6nce ev veya ofis temizli\u011finizi Clean&Go ile hemen ay\u0131rt\u0131n.","flowDay":"<strong>Berlin'den Keyifli Tatiller!</strong> Clean&Go Berlin huzurlu bir tatil diler \u2013 sonraki temizlik randevunuzu hemen al\u0131n.","ctaPre":"\u00d6nceden Randevu Al","ctaDay":"Randevu Al"},"en":{"shortName":"Ascension","badgePre":"BERLIN \u00b7 BEFORE ASCENSION DAY","badgeDay":"BERLIN \u00b7 ASCENSION DAY","titlePre":"Spotless into the long Ascension weekend!","titleDay":"Happy Ascension Day Holiday in Berlin!","msgPre":"A long weekend in Berlin is coming up. Enjoy your days off in spotless surroundings \u2013 let us take care of the cleaning beforehand.","msgDay":"Clean&Go Berlin wishes you a sunny, relaxing holiday and a restful long weekend.","reminderPre":"<strong>Advance Reminder:</strong> Book your cleaning appointment ahead of Ascension Day now.","reminderDay":"<strong>Service Tip:</strong> Schedule your next cleaning slot in Berlin conveniently right now.","flowPre":"<strong>Ascension Day in Berlin:</strong> Spotless into the long weekend \u2013 secure your pre-holiday cleaning slot today.","flowDay":"<strong>Happy Ascension Day in Berlin!</strong> Clean&Go wishes you restful days off \u2013 book your next slot now.","ctaPre":"Book Ahead","ctaDay":"Book Slot"}},"pfingsten":{"de":{"shortName":"Pfingsten","badgePre":"BERLIN \u00b7 VOR PFINGSTEN","badgeDay":"BERLIN \u00b7 FROHE PFINGSTEN","titlePre":"Vor Pfingsten noch gl\u00e4nzend sauber in den Fr\u00fchsommer!","titleDay":"Frohe Pfingsten w\u00fcnscht Clean&Go Berlin!","msgPre":"Die Pfingstfeiertage r\u00fccken n\u00e4her. Ob Fenster-, Wohnungs- oder B\u00fcroreinigung \u2013 wir bringen alles rechtzeitig f\u00fcr Sie auf Hochglanz.","msgDay":"Wir w\u00fcnschen Ihnen erholsame und sonnige Pfingstfeiertage in Berlin!","reminderPre":"<strong>Pfingst-Erinnerung:</strong> Sichern Sie sich noch vor den Feiertagen Ihren freien Wunschtermin.","reminderDay":"<strong>Hinweis:</strong> Ab Dienstag nach Pfingsten sind wir wieder f\u00fcr Sie im Einsatz \u2013 jetzt Termin reservieren.","flowPre":"<strong>Vor Pfingsten in Berlin:</strong> Strahlende Fenster & saubere R\u00e4ume vor den Feiertagen \u2013 jetzt schnell Ihren Wunschtermin sichern.","flowDay":"<strong>Frohe Pfingsten w\u00fcnscht Clean&Go Berlin!</strong> Genie\u00dfen Sie die Feiertage \u2013 ab Dienstag sind wir wieder f\u00fcr Sie da.","ctaPre":"Pfingst-Termin sichern","ctaDay":"Termin reservieren"},"tr":{"shortName":"Pfingsten","badgePre":"BERL\u0130N \u00b7 PF\u0130NGSTEN \u00d6NCES\u0130","badgeDay":"BERL\u0130N \u00b7 MUTLU PF\u0130NGSTEN","titlePre":"Pfingsten tatili \u00f6ncesi yaza p\u0131r\u0131l p\u0131r\u0131l girin!","titleDay":"Clean&Go Berlin iyi Pfingsten tatilleri diler!","msgPre":"Pfingsten tatili yakla\u015f\u0131yor. Cam, ev veya ofis temizli\u011fi \u2013 tatilden \u00f6nce her yeri sizin i\u00e7in parlat\u0131yoruz.","msgDay":"Berlin'de g\u00fcne\u015fli ve dinlendirici Pfingsten tatil g\u00fcnleri dileriz!","reminderPre":"<strong>Tatil Hat\u0131rlatmas\u0131:</strong> Tatil ba\u015flamadan \u00f6nce uygun temizlik randevunuzu hemen ay\u0131rt\u0131n.","reminderDay":"<strong>Bilgi:</strong> Sal\u0131 g\u00fcn\u00fcnden itibaren yeniden hizmetinizdeyiz \u2013 randevunuzu \u015fimdiden olu\u015fturun.","flowPre":"<strong>Berlin'de Pfingsten \u00d6ncesi:</strong> Tatil \u00f6ncesi parlak camlar & tertemiz odalar \u2013 hemen randevunuzu ay\u0131rt\u0131n.","flowDay":"<strong>Clean&Go Berlin \u0130yi Tatiller Diler!</strong> Pfingsten tatilinin tad\u0131n\u0131 \u00e7\u0131kar\u0131n \u2013 Sal\u0131'dan itibaren yeniden yan\u0131n\u0131zday\u0131z.","ctaPre":"Tatil \u00d6ncesi Randevu","ctaDay":"Randevu Ay\u0131rt"},"en":{"shortName":"Pentecost","badgePre":"BERLIN \u00b7 BEFORE PENTECOST","badgeDay":"BERLIN \u00b7 HAPPY PENTECOST","titlePre":"Gleaming clean into early summer before Pentecost!","titleDay":"Happy Pentecost from Clean&Go Berlin!","msgPre":"The Pentecost holidays are approaching. Whether window, home, or office cleaning \u2013 we will make everything shine in time.","msgDay":"We wish you relaxing and sunny Pentecost holidays in Berlin!","reminderPre":"<strong>Pentecost Reminder:</strong> Reserve your preferred cleaning slot before the holiday weekend.","reminderDay":"<strong>Note:</strong> We are back in service from Tuesday after Pentecost \u2013 book your slot now.","flowPre":"<strong>Before Pentecost in Berlin:</strong> Sparkling windows & spotless rooms before the holidays \u2013 book your slot now.","flowDay":"<strong>Happy Pentecost from Clean&Go Berlin!</strong> Enjoy the long weekend \u2013 we are back on Tuesday.","ctaPre":"Book Pre-Holiday","ctaDay":"Reserve Slot"}},"einheit":{"de":{"shortName":"3. Okt.","badgePre":"BERLIN \u00b7 VOR DEM 3. OKTOBER","badgeDay":"BERLIN \u00b7 TAG DER DEUTSCHEN EINHEIT","titlePre":"Herbstglanz vor dem Tag der Deutschen Einheit!","titleDay":"Sch\u00f6nen Tag der Deutschen Einheit in Berlin!","msgPre":"Am 3. Oktober ist Feiertag in Berlin. Starten Sie mit frisch gereinigten R\u00e4umen entspannt in den goldenen Berliner Herbst.","msgDay":"Clean&Go Berlin w\u00fcnscht Ihnen einen angenehmen und erholsamen Feiertag in der Hauptstadt.","reminderPre":"<strong>Herbst-Erinnerung:</strong> Jetzt noch vor dem Feiertag Reinigungstermin f\u00fcr Zuhause, Praxis oder B\u00fcro sichern!","reminderDay":"<strong>Service-Tipp:</strong> Fordern Sie gleich Ihren unverbindlichen Reinigungstermin f\u00fcr den Oktober an.","flowPre":"<strong>Vor dem 3. Oktober in Berlin:</strong> Jetzt noch vor dem Feiertag Herbstglanz f\u00fcr Zuhause, B\u00fcro & Praxis sichern!","flowDay":"<strong>Sch\u00f6nen Tag der Deutschen Einheit in Berlin!</strong> Wir w\u00fcnschen einen erholsamen Feiertag \u2013 jetzt Oktober-Termin anfragen.","ctaPre":"Termin vor 3.10. sichern","ctaDay":"Herbst-Termin sichern"},"tr":{"shortName":"3 Ekim","badgePre":"BERL\u0130N \u00b7 3 EK\u0130M \u00d6NCES\u0130","badgeDay":"BERL\u0130N \u00b7 ALMAN B\u0130RL\u0130K G\u00dcN\u00dc","titlePre":"3 Ekim tatili \u00f6ncesi sonbahar parlakl\u0131\u011f\u0131!","titleDay":"Berlin'de g\u00fczel bir 3 Ekim tatili dileriz!","msgPre":"3 Ekim Berlin'de resmi tatildir. Tertemiz mekanlarla sonbahara huzurla ad\u0131m at\u0131n.","msgDay":"Clean&Go Berlin olarak ba\u015fkentte keyifli ve dinlendirici bir tatil g\u00fcn\u00fc dileriz.","reminderPre":"<strong>Sonbahar Hat\u0131rlatmas\u0131:</strong> Tatilden \u00f6nce ev, muayenehane veya ofis temizli\u011fi i\u00e7in yerinizi \u015fimdiden ay\u0131rt\u0131n!","reminderDay":"<strong>Servis \u0130pucu:</strong> Ekim ay\u0131 i\u00e7in \u00fccretsiz temizlik teklifinizi ve randevunuzu hemen talep edin.","flowPre":"<strong>Berlin'de 3 Ekim \u00d6ncesi:</strong> Tatil \u00f6ncesi ev, ofis ve i\u015f yerinizde sonbahar parlakl\u0131\u011f\u0131 \u2013 hemen randevu al\u0131n!","flowDay":"<strong>Berlin'den Mutlu 3 Ekim Tatili!</strong> Huzurlu bir tatil dileriz \u2013 Ekim randevunuzu \u015fimdiden olu\u015fturun.","ctaPre":"3 Ekim \u00d6ncesi Randevu","ctaDay":"Sonbahar Randevusu"},"en":{"shortName":"Oct 3","badgePre":"BERLIN \u00b7 BEFORE OCT 3","badgeDay":"BERLIN \u00b7 GERMAN UNITY DAY","titlePre":"Autumn shine before German Unity Day in Berlin!","titleDay":"Happy German Unity Day in Berlin!","msgPre":"October 3 is a public holiday in Berlin. Step into golden autumn with freshly cleaned rooms.","msgDay":"Clean&Go Berlin wishes you a pleasant and relaxing public holiday in the capital.","reminderPre":"<strong>Autumn Reminder:</strong> Book your home, practice, or office cleaning before the holiday!","reminderDay":"<strong>Service Tip:</strong> Request your non-binding October cleaning appointment right away.","flowPre":"<strong>Before Oct 3 in Berlin:</strong> Secure autumn shine for your home, office & practice before the holiday!","flowDay":"<strong>Happy German Unity Day in Berlin!</strong> Enjoy a relaxing holiday \u2013 book your October slot now.","ctaPre":"Book Before Oct 3","ctaDay":"Book Autumn Slot"}},"advent":{"de":{"shortName":"Advent","badgePre":"BERLIN \u00b7 VORWEIHNACHTSZEIT","badgeDay":"BERLIN \u00b7 VORWEIHNACHTSZEIT","titlePre":"Besinnliche Adventszeit \u2013 jetzt vor Weihnachten reinigen lassen!","titleDay":"Besinnliche Adventszeit \u2013 jetzt vor Weihnachten reinigen lassen!","msgPre":"Weihnachten steht vor der T\u00fcr! Genie\u00dfen Sie die Festtage mit Familie und G\u00e4sten in einem makellos sauberen Umfeld \u2013 wir \u00fcbernehmen die Arbeit.","msgDay":"Weihnachten steht vor der T\u00fcr! Genie\u00dfen Sie die Festtage mit Familie und G\u00e4sten in einem makellos sauberen Umfeld \u2013 wir \u00fcbernehmen die Arbeit.","reminderPre":"<strong>Wichtige Erinnerung:</strong> Vor den Weihnachtstagen sind unsere Termine besonders begehrt \u2013 sichern Sie sich jetzt rechtzeitig Ihre Reinigung!","reminderDay":"<strong>Wichtige Erinnerung:</strong> Vor den Weihnachtstagen sind unsere Termine besonders begehrt \u2013 sichern Sie sich jetzt rechtzeitig Ihre Reinigung!","flowPre":"<strong>Frohe Vorweihnachtszeit aus Berlin!</strong> Nehmen Sie unsere Reinigung noch rechtzeitig vor den Weihnachtstagen in Anspruch \u2013 entspannt feiern, wir erledigen den Rest.","flowDay":"<strong>Frohe Vorweihnachtszeit aus Berlin!</strong> Nehmen Sie unsere Reinigung noch rechtzeitig vor den Weihnachtstagen in Anspruch \u2013 entspannt feiern, wir erledigen den Rest.","ctaPre":"Vor-Weihnachts-Termin","ctaDay":"Vor-Weihnachts-Termin"},"tr":{"shortName":"Noel \u00d6ncesi","badgePre":"BERL\u0130N \u00b7 NOEL \u00d6NCES\u0130 D\u00d6NEM","badgeDay":"BERL\u0130N \u00b7 NOEL \u00d6NCES\u0130 D\u00d6NEM","titlePre":"Huzurlu Noel \u00f6ncesi \u2013 tatilden \u00f6nce temizlik yapt\u0131r\u0131n!","titleDay":"Huzurlu Noel \u00f6ncesi \u2013 tatilden \u00f6nce temizlik yapt\u0131r\u0131n!","msgPre":"Noel yakla\u015f\u0131yor! Aileniz ve misafirlerinizle bayram g\u00fcnlerinin tad\u0131n\u0131 kusursuz temizlikte \u00e7\u0131kar\u0131n \u2013 i\u015fi bize b\u0131rak\u0131n.","msgDay":"Noel yakla\u015f\u0131yor! Aileniz ve misafirlerinizle bayram g\u00fcnlerinin tad\u0131n\u0131 kusursuz temizlikte \u00e7\u0131kar\u0131n \u2013 i\u015fi bize b\u0131rak\u0131n.","reminderPre":"<strong>\u00d6nemli Hat\u0131rlatma:</strong> Noel \u00f6ncesi randevular\u0131m\u0131z \u00e7ok yo\u011fun \u2013 temizlik randevunuzu ge\u00e7 kalmadan hemen ay\u0131rt\u0131n!","reminderDay":"<strong>\u00d6nemli Hat\u0131rlatma:</strong> Noel \u00f6ncesi randevular\u0131m\u0131z \u00e7ok yo\u011fun \u2013 temizlik randevunuzu ge\u00e7 kalmadan hemen ay\u0131rt\u0131n!","flowPre":"<strong>Berlin'den Huzurlu Noel \u00d6ncesi!</strong> Tatil g\u00fcnleri gelmeden profesyonel temizlik hizmetimizden yararlan\u0131n \u2013 siz keyifle kutlay\u0131n, gerisini biz halledelim.","flowDay":"<strong>Berlin'den Huzurlu Noel \u00d6ncesi!</strong> Tatil g\u00fcnleri gelmeden profesyonel temizlik hizmetimizden yararlan\u0131n \u2013 siz keyifle kutlay\u0131n, gerisini biz halledelim.","ctaPre":"Noel \u00d6ncesi Randevu","ctaDay":"Noel \u00d6ncesi Randevu"},"en":{"shortName":"Advent","badgePre":"BERLIN \u00b7 ADVENT SEASON","badgeDay":"BERLIN \u00b7 ADVENT SEASON","titlePre":"Peaceful Advent \u2013 book your pre-Christmas cleaning now!","titleDay":"Peaceful Advent \u2013 book your pre-Christmas cleaning now!","msgPre":"Christmas is just around the corner! Enjoy the holidays with family and guests in a spotless space while we handle the work.","msgDay":"Christmas is just around the corner! Enjoy the holidays with family and guests in a spotless space while we handle the work.","reminderPre":"<strong>Important Reminder:</strong> Our pre-Christmas slots are in high demand \u2013 reserve your cleaning appointment in good time!","reminderDay":"<strong>Important Reminder:</strong> Our pre-Christmas slots are in high demand \u2013 reserve your cleaning appointment in good time!","flowPre":"<strong>Happy Advent Season from Berlin!</strong> Book your professional cleaning before Christmas arrives \u2013 celebrate relaxed, we do the rest.","flowDay":"<strong>Happy Advent Season from Berlin!</strong> Book your professional cleaning before Christmas arrives \u2013 celebrate relaxed, we do the rest.","ctaPre":"Pre-Christmas Slot","ctaDay":"Pre-Christmas Slot"}},"weihnachten":{"de":{"shortName":"Weihnachten","badgePre":"BERLIN \u00b7 FROHE WEIHNACHTEN","badgeDay":"BERLIN \u00b7 FROHE WEIHNACHTEN","titlePre":"Frohe Weihnachten w\u00fcnscht Ihnen Clean&Go Berlin!","titleDay":"Frohe Weihnachten w\u00fcnscht Ihnen Clean&Go Berlin!","msgPre":"Wir bedanken uns herzlich f\u00fcr Ihr Vertrauen und w\u00fcnschen Ihnen friedliche, gl\u00e4nzende Weihnachtstage im Kreise Ihrer Liebsten.","msgDay":"Wir bedanken uns herzlich f\u00fcr Ihr Vertrauen und w\u00fcnschen Ihnen friedliche, gl\u00e4nzende Weihnachtstage im Kreise Ihrer Liebsten.","reminderPre":"<strong>Service-Erinnerung:</strong> Nach den Feiertagen oder vor Silvester noch einmal gr\u00fcndlich reinigen lassen? Jetzt bequem vorab Termin sichern!","reminderDay":"<strong>Service-Erinnerung:</strong> Nach den Feiertagen oder vor Silvester noch einmal gr\u00fcndlich reinigen lassen? Jetzt bequem vorab Termin sichern!","flowPre":"<strong>Frohe Weihnachten w\u00fcnscht Clean&Go Berlin!</strong> Nach den Festtagen oder vor Silvester gr\u00fcndlich reinigen lassen? Jetzt bequem Ihren Wunschtermin sichern.","flowDay":"<strong>Frohe Weihnachten w\u00fcnscht Clean&Go Berlin!</strong> Nach den Festtagen oder vor Silvester gr\u00fcndlich reinigen lassen? Jetzt bequem Ihren Wunschtermin sichern.","ctaPre":"Termin vorab sichern","ctaDay":"Termin vorab sichern"},"tr":{"shortName":"Noel","badgePre":"BERL\u0130N \u00b7 MUTLU NOELLER","badgeDay":"BERL\u0130N \u00b7 MUTLU NOELLER","titlePre":"Clean&Go Berlin mutlu Noeller diler!","titleDay":"Clean&Go Berlin mutlu Noeller diler!","msgPre":"G\u00fcveniniz i\u00e7in i\u00e7tenlikle te\u015fekk\u00fcr eder, sevdiklerinizle huzurlu ve \u0131\u015f\u0131lt\u0131l\u0131 Noel g\u00fcnleri dileriz.","msgDay":"G\u00fcveniniz i\u00e7in i\u00e7tenlikle te\u015fekk\u00fcr eder, sevdiklerinizle huzurlu ve \u0131\u015f\u0131lt\u0131l\u0131 Noel g\u00fcnleri dileriz.","reminderPre":"<strong>Servis Hat\u0131rlatmas\u0131:</strong> Bayram sonras\u0131 veya y\u0131lba\u015f\u0131 \u00f6ncesi detayl\u0131 temizlik mi gerekiyor? Randevunuzu \u015fimdiden kolayca ay\u0131rt\u0131n!","reminderDay":"<strong>Servis Hat\u0131rlatmas\u0131:</strong> Bayram sonras\u0131 veya y\u0131lba\u015f\u0131 \u00f6ncesi detayl\u0131 temizlik mi gerekiyor? Randevunuzu \u015fimdiden kolayca ay\u0131rt\u0131n!","flowPre":"<strong>Clean&Go Berlin Mutlu Noeller Diler!</strong> Tatil sonras\u0131 veya y\u0131lba\u015f\u0131 \u00f6ncesi detayl\u0131 temizlik i\u00e7in randevunuzu hemen ay\u0131rt\u0131n.","flowDay":"<strong>Clean&Go Berlin Mutlu Noeller Diler!</strong> Tatil sonras\u0131 veya y\u0131lba\u015f\u0131 \u00f6ncesi detayl\u0131 temizlik i\u00e7in randevunuzu hemen ay\u0131rt\u0131n.","ctaPre":"\u00d6nceden Randevu Al","ctaDay":"\u00d6nceden Randevu Al"},"en":{"shortName":"Christmas","badgePre":"BERLIN \u00b7 MERRY CHRISTMAS","badgeDay":"BERLIN \u00b7 MERRY CHRISTMAS","titlePre":"Merry Christmas from Clean&Go Berlin!","titleDay":"Merry Christmas from Clean&Go Berlin!","msgPre":"Thank you sincerely for your trust. We wish you peaceful, sparkling Christmas holidays with your loved ones.","msgDay":"Thank you sincerely for your trust. We wish you peaceful, sparkling Christmas holidays with your loved ones.","reminderPre":"<strong>Service Reminder:</strong> Need a thorough clean after the holidays or before New Year's Eve? Book your slot in advance now!","reminderDay":"<strong>Service Reminder:</strong> Need a thorough clean after the holidays or before New Year's Eve? Book your slot in advance now!","flowPre":"<strong>Merry Christmas from Clean&Go Berlin!</strong> Planning a deep clean after the holidays or before New Year's Eve? Book your slot now.","flowDay":"<strong>Merry Christmas from Clean&Go Berlin!</strong> Planning a deep clean after the holidays or before New Year's Eve? Book your slot now.","ctaPre":"Book in Advance","ctaDay":"Book in Advance"}},"silvester":{"de":{"shortName":"Silvester","badgePre":"BERLIN \u00b7 JAHRESWECHSEL","badgeDay":"BERLIN \u00b7 SILVESTER","titlePre":"Gl\u00e4nzend ins neue Jahr \u2013 vor & nach Silvester!","titleDay":"Guten Rutsch ins neue Jahr aus Berlin!","msgPre":"Zwischen den Jahren sorgen wir f\u00fcr frischen Glanz in Wohnung, Haus oder Gewerbe \u2013 perfekt vorbereitet f\u00fcr Ihre Silvesterfeier und das neue Jahr.","msgDay":"Clean&Go Berlin w\u00fcnscht Ihnen einen unvergesslichen Jahreswechsel und ein gesundes, erfolgreiches neues Jahr!","reminderPre":"<strong>Silvester-Erinnerung:</strong> Sichern Sie sich jetzt Ihren Termin vor der Feier oder die gr\u00fcndliche Reinigung direkt zum Jahresstart.","reminderDay":"<strong>Neujahrs-Tipp:</strong> Nach der Silvesterfeier keine Lust auf Putzen? Jetzt direkt Ihren Wunschtermin f\u00fcr Anfang Januar anfragen!","flowPre":"<strong>Jahreswechsel in Berlin:</strong> Sichern Sie sich jetzt Ihren Reinigungstermin vor Silvester oder direkt zum gl\u00e4nzenden Jahresstart!","flowDay":"<strong>Guten Rutsch ins neue Jahr aus Berlin!</strong> Nach der Silvesterfeier \u00fcbernehmen wir die gr\u00fcndliche Reinigung \u2013 jetzt Januar-Termin anfragen.","ctaPre":"Silvester-Termin sichern","ctaDay":"Januar-Termin sichern"},"tr":{"shortName":"Y\u0131lba\u015f\u0131","badgePre":"BERL\u0130N \u00b7 YILBA\u015eI \u00d6NCES\u0130","badgeDay":"BERL\u0130N \u00b7 YILBA\u015eI","titlePre":"Yeni y\u0131la p\u0131r\u0131l p\u0131r\u0131l girin \u2013 y\u0131lba\u015f\u0131 \u00f6ncesi & sonras\u0131!","titleDay":"Berlin'den mutlu bir y\u0131lba\u015f\u0131 gecesi dileriz!","msgPre":"Y\u0131lba\u015f\u0131 kutlaman\u0131z ve yeni y\u0131l i\u00e7in ev, ofis ve i\u015f yerinizde kusursuz parlakl\u0131k sa\u011fl\u0131yoruz.","msgDay":"Clean&Go Berlin olarak unutulmaz bir y\u0131lba\u015f\u0131 gecesi ve sa\u011fl\u0131kl\u0131, ba\u015far\u0131l\u0131 bir yeni y\u0131l dileriz!","reminderPre":"<strong>Y\u0131lba\u015f\u0131 Hat\u0131rlatmas\u0131:</strong> Kutlama \u00f6ncesi veya yeni y\u0131l\u0131n ilk g\u00fcnleri i\u00e7in temizlik randevunuzu hemen ay\u0131rt\u0131n.","reminderDay":"<strong>Yeni Y\u0131l \u0130pucu:</strong> Y\u0131lba\u015f\u0131 gecesi sonras\u0131 temizlikle u\u011fra\u015fmay\u0131n \u2013 Ocak ba\u015f\u0131 i\u00e7in randevunuzu \u015fimdi al\u0131n!","flowPre":"<strong>Berlin'de Y\u0131lba\u015f\u0131:</strong> Y\u0131lba\u015f\u0131 \u00f6ncesi veya yeni y\u0131l ba\u015flang\u0131c\u0131 i\u00e7in temizlik randevunuzu \u015fimdiden ay\u0131rt\u0131n!","flowDay":"<strong>Berlin'den Mutlu Y\u0131lba\u015f\u0131lar!</strong> Kutlama sonras\u0131 detayl\u0131 temizli\u011fi biz \u00fcstleniyoruz \u2013 Ocak randevunuzu hemen olu\u015fturun.","ctaPre":"Y\u0131lba\u015f\u0131 Randevusu","ctaDay":"Ocak Randevusu"},"en":{"shortName":"New Year's","badgePre":"BERLIN \u00b7 YEAR-END","badgeDay":"BERLIN \u00b7 NEW YEAR'S EVE","titlePre":"Sparkling into the New Year \u2013 before & after NYE!","titleDay":"Happy New Year's Eve from Berlin!","msgPre":"Between the holidays we bring fresh shine to your apartment, home, or business \u2013 perfectly ready for your celebration and the new year.","msgDay":"Clean&Go Berlin wishes you an unforgettable New Year's Eve and a healthy, successful new year!","reminderPre":"<strong>NYE Reminder:</strong> Reserve your pre-party cleaning or a fresh deep clean right at the start of January.","reminderDay":"<strong>New Year Tip:</strong> Don't feel like cleaning after the party? Book your early January slot right now!","flowPre":"<strong>Year-End in Berlin:</strong> Reserve your cleaning before New Year's Eve or right for a gleaming January start!","flowDay":"<strong>Happy New Year's Eve from Berlin!</strong> Let us handle the post-party deep clean \u2013 book your January slot today.","ctaPre":"Book NYE Slot","ctaDay":"Book January Slot"}}};

  function normalizeLangCode(raw){
    if (!raw) return '';
    var s = String(raw).toLowerCase().trim();
    if (s === 'tr' || s.indexOf('tr-') === 0 || s.indexOf('tr_') === 0 || s.indexOf('turk') === 0 || s.indexOf('t\u00fcrk') === 0) return 'tr';
    if (s === 'en' || s.indexOf('en-') === 0 || s.indexOf('en_') === 0 || s.indexOf('engl') === 0) return 'en';
    if (s === 'de' || s.indexOf('de-') === 0 || s.indexOf('de_') === 0 || s.indexOf('deut') === 0) return 'de';
    return '';
  }

  function detectSiteLang(){
    try {
      var qs = new URLSearchParams(window.location.search || '');
      var qLang = normalizeLangCode(qs.get('lang') || qs.get('sprache'));
      if (qLang) return qLang;
    } catch (_) {}

    var activeBtn = document.querySelector(
      '[data-lang].active, [data-lang].is-active, [data-lang][aria-pressed="true"], ' +
      '[data-set-lang].active, [data-set-lang].is-active, ' +
      '.lang-btn.active, .lang-btn.is-active, .cg-lang-btn.active, .cg-lang-btn.is-active'
    );
    if (activeBtn) {
      var bCode = normalizeLangCode(
        activeBtn.getAttribute('data-lang') || activeBtn.getAttribute('data-set-lang') || activeBtn.textContent
      );
      if (bCode) return bCode;
    }

    var ftOwner = document.querySelector('[data-i18n="ftOwner"]');
    if (ftOwner) {
      var ot = (ftOwner.textContent || '').toLowerCase().trim();
      if (/sahib|i\u015fletme|yetkili/.test(ot)) return 'tr';
      if (/owner|prop/.test(ot)) return 'en';
      if (/inh/.test(ot)) return 'de';
    }

    var attrLang = normalizeLangCode(
      document.documentElement.getAttribute('data-lang') ||
      (document.body && document.body.getAttribute('data-lang')) ||
      document.documentElement.lang
    );
    if (attrLang) return attrLang;

    var gLang = normalizeLangCode(window.currentLang || window.cgLang || window.siteLang);
    if (gLang) return gLang;

    try {
      var lsKeys = ['cg_lang', 'cleango_lang', 'lang', 'language', 'cgLanguage'];
      for (var i = 0; i < lsKeys.length; i++) {
        var v = normalizeLangCode(localStorage.getItem(lsKeys[i]));
        if (v) return v;
      }
    } catch (_) {}

    return 'de';
  }

  /* -----------------------------------------------------------------------
     LIVE-PILL MEHRSPRACHIG: DE="LIVE", EN="LIVE", TR="CANLI" (KOMPAKT)
     ----------------------------------------------------------------------- */
  function syncLivePillLabel(){
    var lang = detectSiteLang();
    var targetWord = (lang === 'tr') ? 'CANLI' : 'LIVE';
    var isTr = (lang === 'tr');

    var roots = document.querySelectorAll('.floating-ticker, [class*="ticker" i], [id*="ticker" i]');
    var candidates = [];
    for (var r = 0; r < roots.length; r++) {
      var rt = roots[r];
      if (rt.closest('#cgLiveBar, #cgSupervisorModal, #cgBerlinHolidayTopBar, #cgBerlinHolidayBanner')) continue;
      var nodes = rt.querySelectorAll('span, strong, b, em, div, button');
      for (var n = 0; n < nodes.length; n++) candidates.push(nodes[n]);
    }
    /* Fallback: kompakte Pill-Labels ausserhalb Supervisor-Leiste */
    if (!candidates.length) {
      var allSpans = document.querySelectorAll('span, strong, b');
      for (var s = 0; s < allSpans.length; s++) {
        var sp = allSpans[s];
        if (sp.closest('#cgLiveBar, #cgSupervisorModal, .sim-btn, script, style')) continue;
        if (sp.children.length === 0) candidates.push(sp);
      }
    }

    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (el.closest('#cgLiveBar, #cgSupervisorModal, .sim-btn')) continue;
      if (el.children.length > 0) continue;
      var txt = (el.textContent || '').trim();
      if (txt === 'LIVE' || txt === 'CANLI' || el.getAttribute('data-cg-live-pill') === '1') {
        el.setAttribute('data-cg-live-pill', '1');
        if (el.textContent.trim() !== targetWord) {
          el.textContent = targetWord;
        }
        el.classList.toggle('cg-live-pill-tr', isTr);
      }
    }
  }

  function getBerlinTodayParts(){
    try {
      var fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' });
      var parts = fmt.format(new Date()).split('-');
      return { y: parseInt(parts[0], 10), m: parseInt(parts[1], 10), d: parseInt(parts[2], 10) };
    } catch (_) {
      var now = new Date();
      return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
    }
  }

  function utcDate(y, m, d){ return new Date(Date.UTC(y, m - 1, d)); }
  function addUtcDays(dt, days){ return new Date(dt.getTime() + days * 86400000); }

  function calcEasterSundayUtc(year){
    var a = year % 19, b = Math.floor(year / 100), c = year % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31);
    var day = ((h + l - 7 * m + 114) % 31) + 1;
    return utcDate(year, month, day);
  }

  function calcFirstAdventUtc(year){
    var dec24 = utcDate(year, 12, 24);
    var dow = dec24.getUTCDay();
    var daysBackTo4thAdvent = dow === 0 ? 0 : dow;
    return addUtcDays(dec24, -(daysBackTo4thAdvent + 21));
  }

  function fmtDateDe(dt){
    return String(dt.getUTCDate()).padStart(2, '0') + '.' + String(dt.getUTCMonth() + 1).padStart(2, '0') + '.';
  }

  var HOLIDAY_SVGS = {
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z"/><path d="M19 3v3M20.5 4.5h-3M5 17v2.5M6.25 18.25h-2.5"/></svg>',
    tree: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l4.5 6h-2.2l3.7 5h-2.5l3.5 5H5l3.5-5H6l3.7-5H7.5L12 3z"/><path d="M12 19v3"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="2.2"/></svg>',
    spring: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c4.5 0 7-3.5 7-8.2C19 7.8 15.8 3 12 3S5 7.8 5 12.8C5 17.5 7.5 21 12 21z"/><path d="M5.6 13.5c2.2-1.4 4.2-1.4 6.4 0s4.2 1.4 6.4 0"/><path d="M7.2 9.4c1.6.9 3.2.9 4.8 0s3.2-.9 4.8 0"/></svg>',
    flower: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.6"/><path d="M12 4a2.8 2.8 0 0 1 2.8 2.8c0 1.3-.9 2.3-2.8 2.7-1.9-.4-2.8-1.4-2.8-2.7A2.8 2.8 0 0 1 12 4z"/><path d="M12 20a2.8 2.8 0 0 1-2.8-2.8c0-1.3.9-2.3 2.8-2.7 1.9.4 2.8 1.4 2.8 2.7A2.8 2.8 0 0 1 12 20z"/><path d="M4 12a2.8 2.8 0 0 1 2.8-2.8c1.3 0 2.3.9 2.7 2.8-.4 1.9-1.4 2.8-2.7 2.8A2.8 2.8 0 0 1 4 12z"/><path d="M20 12a2.8 2.8 0 0 1-2.8 2.8c-1.3 0-2.3-.9-2.7-2.8.4-1.9 1.4-2.8 2.7-2.8A2.8 2.8 0 0 1 20 12z"/></svg>',
    berlin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19h18M4.5 10h15M6 10v9M9.5 10v9M14.5 10v9M18 10v9M5.5 7h13l1 3h-15l1-3zM12 3l1.5 4h-3L12 3z"/></svg>'
  };

  function getBerlinHolidaysForYear(year){
    var easter = calcEasterSundayUtc(year);
    var karfreitag = addUtcDays(easter, -2);
    var ostermontag = addUtcDays(easter, 1);
    var himmelfahrt = addUtcDays(easter, 39);
    var pfingstSo = addUtcDays(easter, 49);
    var pfingstMo = addUtcDays(easter, 50);
    var advent1 = calcFirstAdventUtc(year);

    return [
      { id: 'neujahr',     icon: 'spark',  preStart: utcDate(year, 1, 1),       start: utcDate(year, 1, 1),   end: utcDate(year, 1, 1),   dateKey: '01.01.' },
      { id: 'frauentag',   icon: 'flower', preStart: utcDate(year, 3, 4),       start: utcDate(year, 3, 8),   end: utcDate(year, 3, 8),   dateKey: '08.03.', isBerlinOnly: true },
      { id: 'ostern',      icon: 'spring', preStart: addUtcDays(karfreitag,-7), start: karfreitag,            end: ostermontag,           dateKey: fmtDateDe(karfreitag) + '\u2013' + fmtDateDe(ostermontag) },
      { id: 'mai',         icon: 'berlin', preStart: utcDate(year, 4, 26),      start: utcDate(year, 5, 1),   end: utcDate(year, 5, 1),   dateKey: '01.05.' },
      { id: 'himmelfahrt', icon: 'star',   preStart: addUtcDays(himmelfahrt,-5),start: himmelfahrt,           end: himmelfahrt,           dateKey: fmtDateDe(himmelfahrt) },
      { id: 'pfingsten',   icon: 'flower', preStart: addUtcDays(pfingstSo,-6),  start: pfingstSo,             end: pfingstMo,             dateKey: fmtDateDe(pfingstSo) + '\u2013' + fmtDateDe(pfingstMo) },
      { id: 'einheit',     icon: 'berlin', preStart: utcDate(year, 9, 28),      start: utcDate(year, 10, 3),  end: utcDate(year, 10, 3),  dateKey: '03.10.' },
      { id: 'advent',      icon: 'star',   preStart: advent1,                   start: advent1,               end: utcDate(year, 12, 23), dateKey: 'ADVENT' },
      { id: 'weihnachten', icon: 'tree',   preStart: utcDate(year, 12, 24),     start: utcDate(year, 12, 24), end: utcDate(year, 12, 26), dateKey: '24.\u201326.12.' },
      { id: 'silvester',   icon: 'spark',  preStart: utcDate(year, 12, 27),     start: utcDate(year, 12, 31), end: utcDate(year, 12, 31), dateKey: '31.12.' }
    ];
  }

  function getLocalizedHoliday(item, lang){
    var l = CG_HOL_UI[lang] ? lang : 'de';
    var ui = CG_HOL_UI[l];
    var dict = (CG_HOL_TXT[item.id] && (CG_HOL_TXT[item.id][l] || CG_HOL_TXT[item.id].de)) || {};
    var dateLabel = item.dateKey === 'ADVENT'
      ? ui.adventLabel
      : (item.dateKey + ' \u00b7 ' + (item.isBerlinOnly ? ui.holidayDateSuffix : ui.berlin));
    return { ui: ui, dict: dict, dateLabel: dateLabel };
  }

  function resolveActiveBerlinHoliday(){
    var today = getBerlinTodayParts();
    var todayUtc = utcDate(today.y, today.m, today.d);
    var list = getBerlinHolidaysForYear(today.y);

    var forced = '';
    try {
      var qs = new URLSearchParams(window.location.search || '');
      forced = (qs.get('feiertag') || qs.get('holiday') || '').toLowerCase().trim();
    } catch (_) {}

    if (forced) {
      var isDemo = (forced === 'demo' || forced === 'test' || forced === '1');
      var pickId = isDemo ? 'weihnachten' : forced;
      for (var fi = 0; fi < list.length; fi++) {
        if (list[fi].id === pickId) {
          return { item: list[fi], phase: (pickId === 'advent' || pickId === 'ostern') ? 'pre' : 'day', isDemo: isDemo, list: list, year: today.y };
        }
      }
      return { item: list[8], phase: 'day', isDemo: true, list: list, year: today.y };
    }

    var tMs = todayUtc.getTime();
    for (var i = 0; i < list.length; i++) {
      var h = list[i];
      if (tMs >= h.start.getTime() && tMs <= h.end.getTime()) {
        return { item: h, phase: 'day', isDemo: false, list: list, year: today.y };
      }
    }
    for (var j = 0; j < list.length; j++) {
      var hp = list[j];
      if (tMs >= hp.preStart.getTime() && tMs < hp.start.getTime()) {
        return { item: hp, phase: 'pre', isDemo: false, list: list, year: today.y };
      }
    }
    return null;
  }

  function scrollToContactSection(){
    var targets = ['#kontakt', '#contact', '[id*="kontakt"]', '[id*="contact"]', 'form'];
    for (var i = 0; i < targets.length; i++) {
      var el = document.querySelector(targets[i]);
      if (el) {
        try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (_) { el.scrollIntoView(true); }
        return;
      }
    }
  }

  function initBerlinHolidaySystem(){
    var active = resolveActiveBerlinHoliday();
    if (!active) {
      document.documentElement.classList.remove('cg-hol-bar-active', 'cg-hol-bar-open');
      document.documentElement.style.setProperty('--cg-hol-offset', '0px');
      return;
    }

    ['cgBerlinHolidayWrap', 'cgBerlinHolidayTopBar', 'cgBerlinHolidayBanner', 'cgHolMiniTab', 'cgHolTopSpacer'].forEach(function(id){
      var old = document.getElementById(id);
      if (old) old.remove();
    });

    var currentItem = active.item;
    var currentPhase = active.phase;
    var currentLang = detectSiteLang();
    var seenKey = 'cg_hol_v190_seen_' + currentItem.id + '_' + active.year;
    var alreadySeenBanner = false;
    if (!active.isDemo) {
      try { alreadySeenBanner = (sessionStorage.getItem(seenKey) === '1') || !!window.__cgSkipSplashReturn; } catch (_) {}
    }

    var siteHeader = document.querySelector('header.site-header, header, .site-header');
    var hdrPos = siteHeader ? window.getComputedStyle(siteHeader).position : 'fixed';
    if (siteHeader && hdrPos !== 'fixed') {
      var spacer = document.createElement('div');
      spacer.id = 'cgHolTopSpacer';
      if (siteHeader.parentNode) { siteHeader.parentNode.insertBefore(spacer, siteHeader); }
    }
    document.documentElement.classList.add('cg-hol-bar-active');

    var topBar = document.createElement('div');
    topBar.id = 'cgBerlinHolidayTopBar';
    topBar.setAttribute('role', 'region');

    var miniTab = document.createElement('button');
    miniTab.id = 'cgHolMiniTab';
    miniTab.type = 'button';

    var banner = document.createElement('aside');
    banner.id = 'cgBerlinHolidayBanner';
    banner.setAttribute('role', 'dialog');

    if (siteHeader) {
      var hdrZ = parseInt(window.getComputedStyle(siteHeader).zIndex, 10);
      if (!isNaN(hdrZ) && hdrZ > 0) {
        topBar.style.zIndex = String(hdrZ + 2);
        miniTab.style.zIndex = String(hdrZ + 1);
        banner.style.zIndex = String(hdrZ + 4);
      }
    }

    document.body.appendChild(topBar);
    document.body.appendChild(miniTab);
    document.body.appendChild(banner);

    var barDocked = false, barExpanded = false, barHovered = false, userCollapsedAtTop = false, peekActive = false;
    var peekHideTimer = null, periodicTimer = null;
    var bannerOpen = false, bannerPaused = false, bannerRafId = null, bannerElapsed = 0, bannerLastTs = 0;
    var BANNER_DURATION_MS = 5200;

    function getBarHeightPx(){ if (typeof topBar !== "undefined" && topBar) { var r = topBar.getBoundingClientRect().height; if (r > 18) return Math.floor(r); } return window.innerWidth <= 620 ? 32 : 36; }

    var shiftedSubEls = [];
    function collectSubHeaderFixedEls(){
      var found = [];
      var hdrH = siteHeader ? Math.round(siteHeader.getBoundingClientRect().height) : (window.innerWidth <= 620 ? 58 : 64);
      var candidates = document.querySelectorAll('[id*="live" i], [class*="live" i], [id*="ticker" i], [class*="ticker" i], [id*="marquee" i], [class*="marquee" i]');
      for (var i = 0; i < candidates.length; i++) {
        var el = candidates[i];
        if (!el || el.nodeType !== 1) continue;
        if (el.id === 'cgBerlinHolidayTopBar' || el.id === 'cgBerlinHolidayBanner' || el.id === 'cgHolMiniTab') continue;
        if (el.closest('#cgBerlinHolidayTopBar, #cgBerlinHolidayBanner, header, .site-header, #cgSplash, .cg-modal, .modal')) continue;
        var cs = window.getComputedStyle(el);
        if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        var topPx = parseFloat(cs.top);
        if (isNaN(topPx)) continue;
        if (topPx >= (hdrH - 12) && topPx <= (hdrH + 44)) {
          if (found.indexOf(el) === -1) found.push(el);
        }
      }
      return found;
    }

    function syncLiveElementsOffset(expanded){
      var offsetPx = expanded ? getBarHeightPx() : 0;
      if (expanded) {
        var els = collectSubHeaderFixedEls();
        for (var i = 0; i < els.length; i++) {
          var el = els[i];
          if (shiftedSubEls.indexOf(el) === -1) {
            el.setAttribute('data-cg-orig-mt', el.style.marginTop || '');
            el.classList.add('cg-hol-shifted-sub');
            shiftedSubEls.push(el);
          }
          el.style.marginTop = offsetPx + 'px';
        }
      } else {
        for (var j = 0; j < shiftedSubEls.length; j++) {
          var sel = shiftedSubEls[j];
          var orig = sel.getAttribute('data-cg-orig-mt');
          sel.style.marginTop = orig ? orig : '';
        }
      }
    }

    function applyTopBarState(expanded){
      barExpanded = !!expanded;
      var h = barExpanded ? (getBarHeightPx() + 'px') : '0px';
      document.documentElement.style.setProperty('--cg-hol-offset', h);
      document.documentElement.classList.toggle('cg-hol-bar-open', barExpanded);
      topBar.classList.toggle('is-visible', barExpanded);
      miniTab.classList.toggle('is-visible', barDocked && !barExpanded && !bannerOpen);
      syncLiveElementsOffset(barExpanded);
    }

    function stopBannerTimer(){ if (bannerRafId) { cancelAnimationFrame(bannerRafId); bannerRafId = null; } }
    function markBannerSeen(){
      if (!active.isDemo) { try { sessionStorage.setItem(seenKey, '1'); } catch (_) {} }
      alreadySeenBanner = true;
    }

    function startPeriodicPeekCycle(){ if ((window.innerWidth || 1024) <= 900) return;
      if (periodicTimer) clearInterval(periodicTimer);
      periodicTimer = setInterval(function(){
        if (!barDocked || bannerOpen || barHovered) return;
        var y = window.pageYOffset || document.documentElement.scrollTop || 0;
        if (y > 42 && !barExpanded) {
          peekActive = true;
          applyTopBarState(true);
          if (peekHideTimer) clearTimeout(peekHideTimer);
          peekHideTimer = setTimeout(function(){
            peekActive = false;
            if (!barHovered && (window.pageYOffset || document.documentElement.scrollTop || 0) > 42) {
              applyTopBarState(false);
            }
          }, 6000);
        }
      }, 45000);
    }

    function dockToTopBar(saveSeen){
      stopBannerTimer();
      if (saveSeen) markBannerSeen();
      if (bannerOpen) {
        bannerOpen = false;
        banner.classList.remove('is-open');
        banner.classList.add('is-docking');
        setTimeout(function(){ banner.classList.remove('is-docking'); }, 460);
      }
      barDocked = true;
      userCollapsedAtTop = false;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (y <= 32) {
        applyTopBarState(true);
      } else {
        peekActive = true;
        applyTopBarState(true);
        if (peekHideTimer) clearTimeout(peekHideTimer);
        peekHideTimer = setTimeout(function(){
          peekActive = false;
          if (!barHovered && (window.pageYOffset || document.documentElement.scrollTop || 0) > 42) {
            applyTopBarState(false);
          }
        }, 4200);
      }
      startPeriodicPeekCycle();
    }

    function openWelcomeBanner(withAutoClose){
      stopBannerTimer();
      bannerOpen = true; bannerPaused = false; bannerElapsed = 0; bannerLastTs = 0;
      miniTab.classList.remove('is-visible');
      banner.classList.remove('is-docking');
      banner.classList.add('is-open');

      var progFill = banner.querySelector('.cg-hol-progress-fill');
      if (progFill) progFill.style.transform = 'scaleX(1)';

      if (withAutoClose) {
        function tick(ts){
          if (!bannerOpen) return;
          if (!bannerLastTs) bannerLastTs = ts;
          var dt = ts - bannerLastTs;
          bannerLastTs = ts;
          if (!bannerPaused) bannerElapsed += dt;
          var ratio = Math.max(0, 1 - (bannerElapsed / BANNER_DURATION_MS));
          if (progFill) progFill.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
          if (bannerElapsed >= BANNER_DURATION_MS) { dockToTopBar(true); return; }
          bannerRafId = requestAnimationFrame(tick);
        }
        bannerRafId = requestAnimationFrame(tick);
      } else if (progFill) {
        progFill.style.transform = 'scaleX(0)';
      }
    }

    function renderHolidayUI(item, phase, lang){
      currentItem = item; currentPhase = phase; currentLang = CG_HOL_UI[lang] ? lang : 'de';
      var loc = getLocalizedHoliday(item, currentLang);
      var ui = loc.ui, d = loc.dict, isPre = (phase === 'pre');
      var badge = isPre ? d.badgePre : d.badgeDay;
      var title = isPre ? d.titlePre : d.titleDay;
      var msg = isPre ? d.msgPre : d.msgDay;
      var rem = isPre ? d.reminderPre : d.reminderDay;
      var flow = isPre ? d.flowPre : d.flowDay;
      var cta = isPre ? d.ctaPre : d.ctaDay;
      var svg = HOLIDAY_SVGS[item.icon] || HOLIDAY_SVGS.star;

      topBar.setAttribute('aria-label', ui.barAria);
      miniTab.setAttribute('aria-label', ui.showInfo);
      banner.setAttribute('aria-label', ui.bannerAria);

      var singleGroup =
        '<span class="cg-htb-group">' +
          '<span>' + flow + '</span>' +
          '<span class="cg-htb-sep" aria-hidden="true">\u2726</span>' +
          '<span><strong>Clean&amp;Go Berlin</strong> \u00b7 ' + ui.tagline + ' \u00b7 ' + loc.dateLabel + '</span>' +
          '<span class="cg-htb-sep" aria-hidden="true">\u2726</span>' +
        '</span>';

      var demoReplayBtn = active.isDemo
        ? '<button type="button" class="cg-htb-icon-btn cg-htb-replay" title="' + ui.replayBanner + '" aria-label="' + ui.replayBanner + '">' +
            '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>' +
          '</button>'
        : '';

      topBar.innerHTML =
        '<button type="button" class="cg-htb-left" title="' + ui.openGreeting + '">' +
          '<span class="cg-htb-dot" aria-hidden="true"></span>' + svg + '<span>' + d.shortName + '</span>' +
        '</button>' +
        '<div class="cg-htb-viewport" title="' + ui.clickDetails + '">' +
          '<div class="cg-htb-track">' + singleGroup + singleGroup + '</div>' +
        '</div>' +
        '<div class="cg-htb-right">' +
          '<button type="button" class="cg-htb-cta"><span>' + cta + '</span>' +
            '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 5l7 7-7 7"/></svg>' +
          '</button>' + demoReplayBtn +
          '<button type="button" class="cg-htb-icon-btn cg-htb-collapse" title="' + ui.collapseBar + '" aria-label="' + ui.collapseBar + '">' +
            '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>' +
          '</button>' +
        '</div>';

      miniTab.innerHTML =
        '<span class="cg-htb-dot" aria-hidden="true"></span><span>' + d.shortName + '</span>' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

      var demoHtml = '';
      if (active.isDemo) {
        demoHtml = '<div class="cg-hol-demo-bar"><span class="cg-hol-demo-lbl">' + ui.preview + '</span>';
        for (var di = 0; di < active.list.length; di++) {
          var dItem = active.list[di];
          var dLoc = getLocalizedHoliday(dItem, currentLang);
          var cls = dItem.id === item.id ? 'cg-hol-demo-chip is-active' : 'cg-hol-demo-chip';
          demoHtml += '<button type="button" class="' + cls + '" data-hol-id="' + dItem.id + '">' + dLoc.dict.shortName + '</button>';
        }
        demoHtml += '</div>';
      }

      banner.innerHTML =
        '<div class="cg-hol-card">' +
          '<div class="cg-hol-head">' +
            '<div class="cg-hol-emblem" aria-hidden="true">' + svg + '</div>' +
            '<div class="cg-hol-copy">' +
              '<div class="cg-hol-meta"><span class="cg-hol-badge">' + badge + '</span><span class="cg-hol-date">' + loc.dateLabel + '</span></div>' +
              '<h3 class="cg-hol-title">' + title + '</h3>' +
              '<p class="cg-hol-msg">' + msg + '</p>' +
            '</div>' +
            '<button type="button" class="cg-hol-close" aria-label="' + ui.closeToBar + '" title="' + ui.closeToBar + '">\u00d7</button>' +
          '</div>' +
          '<div class="cg-hol-reminder">' + rem + '</div>' +
          '<div class="cg-hol-actions">' +
            '<button type="button" class="cg-hol-cta"><span>' + cta + '</span>' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 5l7 7-7 7"/></svg>' +
            '</button>' +
            '<span class="cg-hol-dock-hint">' +
              '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>' +
              '<span>' + ui.dockHint + '</span>' +
            '</span>' +
          '</div>' + demoHtml +
          '<div class="cg-hol-progress-track" aria-hidden="true"><div class="cg-hol-progress-fill"></div></div>' +
        '</div>';

      function fitHolidayTitleMobile(){
        var tEl = banner.querySelector('.cg-hol-title');
        if (!tEl) return;
        tEl.style.removeProperty('font-size');
        tEl.style.removeProperty('white-space');
        if (window.innerWidth > 620) return;
        var avail = tEl.clientWidth;
        if (!avail || avail < 120) return;
        var sw = tEl.scrollWidth;
        if (sw > avail + 1) {
          var cur = parseFloat(window.getComputedStyle(tEl).fontSize) || 14;
          var next = Math.floor((cur * (avail / sw) - 0.25) * 10) / 10;
          if (next < 10.2) {
            tEl.style.setProperty('font-size', '11.2px', 'important');
            tEl.style.setProperty('white-space', 'normal', 'important');
          } else {
            tEl.style.setProperty('font-size', next + 'px', 'important');
          }
        }
      }
      requestAnimationFrame(fitHolidayTitleMobile);
      setTimeout(fitHolidayTitleMobile, 90);
      if (!window.__cgHolTitleResizeBound) {
        window.__cgHolTitleResizeBound = true;
        window.addEventListener('resize', function(){
          var bEl = document.getElementById('cgBerlinHolidayBanner');
          var tEl = bEl ? bEl.querySelector('.cg-hol-title') : null;
          if (!tEl) return;
          tEl.style.removeProperty('font-size');
          tEl.style.removeProperty('white-space');
          if (window.innerWidth > 620) return;
          var avail = tEl.clientWidth;
          if (!avail || avail < 120) return;
          var sw = tEl.scrollWidth;
          if (sw > avail + 1) {
            var cur = parseFloat(window.getComputedStyle(tEl).fontSize) || 14;
            var next = Math.floor((cur * (avail / sw) - 0.25) * 10) / 10;
            if (next < 10.2) {
              tEl.style.setProperty('font-size', '11.2px', 'important');
              tEl.style.setProperty('white-space', 'normal', 'important');
            } else {
              tEl.style.setProperty('font-size', next + 'px', 'important');
            }
          }
        });
      }

      var btnLeft = topBar.querySelector('.cg-htb-left');
      var viewport = topBar.querySelector('.cg-htb-viewport');
      var btnTopCta = topBar.querySelector('.cg-htb-cta');
      var btnCollapse = topBar.querySelector('.cg-htb-collapse');
      var btnReplay = topBar.querySelector('.cg-htb-replay');
      if (btnLeft) btnLeft.addEventListener('click', function(){ openWelcomeBanner(false); });
      if (viewport) viewport.addEventListener('click', function(){ openWelcomeBanner(false); });
      if (btnTopCta) btnTopCta.addEventListener('click', function(){ scrollToContactSection(); });
      if (btnCollapse) {
        btnCollapse.addEventListener('click', function(){
          userCollapsedAtTop = true; peekActive = false;
          if (peekHideTimer) clearTimeout(peekHideTimer);
          applyTopBarState(false);
        });
      }
      if (btnReplay) {
        btnReplay.addEventListener('click', function(){ applyTopBarState(false); openWelcomeBanner(true); });
      }

      var btnClose = banner.querySelector('.cg-hol-close');
      var btnBannerCta = banner.querySelector('.cg-hol-cta');
      if (btnClose) btnClose.addEventListener('click', function(){ dockToTopBar(true); });
      if (btnBannerCta) btnBannerCta.addEventListener('click', function(){ dockToTopBar(true); scrollToContactSection(); });

      if (active.isDemo) {
        var chips = banner.querySelectorAll('.cg-hol-demo-chip');
        for (var ci = 0; ci < chips.length; ci++) {
          chips[ci].addEventListener('click', function(){
            var targetId = this.getAttribute('data-hol-id');
            for (var li = 0; li < active.list.length; li++) {
              if (active.list[li].id === targetId) {
                renderHolidayUI(active.list[li], (targetId === 'ostern' || targetId === 'advent') ? 'pre' : 'day', currentLang);
                openWelcomeBanner(true);
                break;
              }
            }
          });
        }
      }
    }

    function syncHolidayLanguage(){
      syncLivePillLabel();
      var nextLang = detectSiteLang();
      if (nextLang !== currentLang) {
        var wasOpen = bannerOpen;
        var ratio = BANNER_DURATION_MS > 0 ? Math.max(0, 1 - (bannerElapsed / BANNER_DURATION_MS)) : 0;
        renderHolidayUI(currentItem, currentPhase, nextLang);
        if (wasOpen) {
          var pf = banner.querySelector('.cg-hol-progress-fill');
          if (pf) pf.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        }
      }
    }

    banner.addEventListener('mouseenter', function(){ bannerPaused = true; });
    banner.addEventListener('mouseleave', function(){ bannerPaused = false; });
    banner.addEventListener('touchstart', function(){ bannerPaused = true; }, { passive: true });
    topBar.addEventListener('mouseenter', function(){ barHovered = true; });
    topBar.addEventListener('mouseleave', function(){
      barHovered = false;
      if (peekActive) return;
      if ((window.pageYOffset || document.documentElement.scrollTop || 0) > 42 && barExpanded) applyTopBarState(false);
    });
    miniTab.addEventListener('click', function(){
      userCollapsedAtTop = false; peekActive = true; applyTopBarState(true);
      if (peekHideTimer) clearTimeout(peekHideTimer);
      peekHideTimer = setTimeout(function(){
        peekActive = false;
        if (!barHovered && (window.pageYOffset || document.documentElement.scrollTop || 0) > 42) applyTopBarState(false);
      }, 7500);
    });

    var scrollTicking = false;
    function handleHolidayScroll(){
      if (!barDocked) return;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (y <= 28) {
        peekActive = false;
        if (peekHideTimer) clearTimeout(peekHideTimer);
        if (!userCollapsedAtTop && !barExpanded) applyTopBarState(true);
      } else if (y > 44) {
        userCollapsedAtTop = false;
        if (!peekActive && !barHovered && barExpanded) applyTopBarState(false);
      }
    }
    window.addEventListener('scroll', function(){
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(function(){ scrollTicking = false; handleHolidayScroll(); });
      }
    }, { passive: true });
    window.addEventListener('resize', function(){ if (barExpanded) applyTopBarState(true); });

    document.addEventListener('click', function(ev){
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-lang], [data-set-lang], .lang-btn, .cg-lang-btn, button, a') : null;
      if (!t || t.closest('#cgBerlinHolidayTopBar, #cgBerlinHolidayBanner, #cgHolMiniTab')) return;
      setTimeout(syncHolidayLanguage, 40);
      setTimeout(syncHolidayLanguage, 220);
    }, true);

    if (typeof MutationObserver !== 'undefined') {
      var langObs = new MutationObserver(function(){ setTimeout(syncHolidayLanguage, 30); });
      langObs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-lang', 'class'] });
      var ftOwnerNode = document.querySelector('[data-i18n="ftOwner"]');
      if (ftOwnerNode) langObs.observe(ftOwnerNode, { childList: true, subtree: true, characterData: true });
    }
    setInterval(syncHolidayLanguage, 5000);

    window.__cgV193SyncHoliday = syncHolidayLanguage;
    renderHolidayUI(currentItem, currentPhase, currentLang);

    function startHolidayFlow(){
      syncHolidayLanguage();
      if (alreadySeenBanner && !active.isDemo) {
        barDocked = true;
        applyTopBarState((window.pageYOffset || document.documentElement.scrollTop || 0) <= 32);
        startPeriodicPeekCycle();
      } else {
        openWelcomeBanner(true);
      }
    }

    var sp = document.getElementById('cgSplash');
    var splashActive = sp && !sp.classList.contains('is-hidden') && !sp.classList.contains('is-exiting');
    if (splashActive && typeof MutationObserver !== 'undefined') {
      var launched = false;
      var spObs = new MutationObserver(function(){
        if (!launched && (sp.classList.contains('is-exiting') || sp.classList.contains('is-hidden'))) {
          launched = true; spObs.disconnect();
          setTimeout(startHolidayFlow, 850);
        }
      });
      spObs.observe(sp, { attributes: true, attributeFilter: ['class'] });
      setTimeout(function(){ if (!launched) { launched = true; spObs.disconnect(); startHolidayFlow(); } }, 4600);
    } else {
      setTimeout(startHolidayFlow, 900);
    }
  }

  function initAllV190(){
    ensureSplashBrandMarkup();
    ensureHeaderCineBrand();
    purgeHeaderDuplicates();
    fixLogoShadowClipping();
    polishFooterTheme();
    initSupervisorPriceObserver();
    initSectionHeadingFx();
    initBottomSocialFx();
    initBerlinHolidaySystem();
    syncLivePillLabel();

    setTimeout(function(){
      ensureHeaderCineBrand();
      purgeHeaderDuplicates();
      fixLogoShadowClipping();
      polishFooterTheme();
      enhanceSupervisorPriceEditor();
      initSectionHeadingFx();
      snapshotSocialColors();
      syncLivePillLabel();
    }, 350);
    setTimeout(function(){
      ensureHeaderCineBrand();
      purgeHeaderDuplicates();
      fixLogoShadowClipping();
      polishFooterTheme();
      initSectionHeadingFx();
      snapshotSocialColors();
      syncLivePillLabel();
    }, 1300);
    setTimeout(function(){
      ensureHeaderCineBrand();
      fixLogoShadowClipping();
      polishFooterTheme();
      initSectionHeadingFx();
      snapshotSocialColors();
    }, 2800);

    var brandTextWrap = document.querySelector('header .brand-text, .site-header .brand-text, .brand-text');
    if (brandTextWrap && typeof MutationObserver !== 'undefined') {
      var brandGuard = new MutationObserver(function(){
        if (isSupervisorEditing()) return;
        var b = getHeaderBrandEl();
        if (b && !b.querySelector('.cg-ch.cg-c')) {
          ensureHeaderCineBrand();
        }
      });
      brandGuard.observe(brandTextWrap, { childList: true, subtree: true });
    }


    document.addEventListener('click', function(ev){
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-lang], [data-set-lang], .lang-btn, .cg-lang-btn, button, a') : null;
      if (!t || t.closest('#cgBerlinHolidayTopBar, #cgBerlinHolidayBanner, #cgHolMiniTab')) return;
      setTimeout(syncLivePillLabel, 40);
      setTimeout(syncLivePillLabel, 240);
    }, true);
    setInterval(syncLivePillLabel, 5000);

    if (typeof MutationObserver !== 'undefined') {
      var themeObs = new MutationObserver(function(){
        requestAnimationFrame(function(){
          fixLogoShadowClipping();
          polishFooterTheme();
          setTimeout(function(){
            fixLogoShadowClipping();
            polishFooterTheme();
            snapshotSocialColors();
          }, 70);
        });
      });
      themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

      var recheckTimer = null;
      var bodyObs = new MutationObserver(function(){
        if (recheckTimer) clearTimeout(recheckTimer);
        recheckTimer = setTimeout(function(){
          if (!isSupervisorEditing()) {
            fixLogoShadowClipping();
            initSectionHeadingFx();
          }
        }, 250);
      });
      var mainTarget = document.querySelector('main') || document.body;
      if (mainTarget) {
        bodyObs.observe(mainTarget, { childList: true, subtree: true, characterData: true });
      }
    }

    /* Intro-Replay absichern: falls CG_V161_SPLASH_GUARD Inline-Sperren gesetzt hat, sofort loesen! */
    function prepareSplashForReplay(){
      ensureSplashBrandMarkup();
      document.documentElement.classList.remove('cg-v158-no-splash');
      var spEl = document.getElementById('cgSplash');
      if (spEl) {
        spEl.classList.remove('splash-done', 'hidden', 'is-hidden', 'is-exiting');
        spEl.style.removeProperty('display');
        spEl.style.removeProperty('opacity');
        spEl.style.removeProperty('visibility');
        spEl.style.removeProperty('pointer-events');
      }
    }
    var replayBtn = document.getElementById('cgReplayIntroBtn');
    if (replayBtn) {
      replayBtn.addEventListener('click', prepareSplashForReplay, true);
    }

    /* Professionelles Cookie-Verhalten (Online https:// UND Offline file:// 100% stabil):
       - Speichert die einmalige Wahl 4-fach: localStorage + 180-Tage-Cookie + sessionStorage + window.name
       - Verhindert per MutationObserver JEDES verzoegerte Wiederaufpoppen nach dem Neuladen (auch nach Splash!)
       - Ueber "Cookie-Einstellungen" im Footer oder Datenschutz jederzeit manuell wieder oeffen- & aenderbar! */
    (function initProCookiePersistence(){
      var bar = document.getElementById('cgCookieBarV101');
      if (!bar) return;
      var CK_KEY = 'cg_cookie_consent_v102';
      var WIN_TOKEN = '__cgCkV102=1';

      function readStoredConsent(){
        try {
          var ls = localStorage.getItem(CK_KEY);
          if (ls) return ls;
        } catch (e) {}
        try {
          var ss = sessionStorage.getItem(CK_KEY);
          if (ss) return ss;
        } catch (e) {}
        try {
          if (document.cookie && document.cookie.indexOf('cg_ck_v102=1') !== -1) {
            return '{"necessary":true,"comfort":true,"analytics":true,"saved":1}';
          }
        } catch (e) {}
        try {
          if (typeof window.name === 'string' && window.name.indexOf(WIN_TOKEN) !== -1) {
            return '{"necessary":true,"comfort":true,"analytics":true,"saved":1}';
          }
        } catch (e) {}
        return '';
      }

      function hasSavedConsent(){
        return !!readStoredConsent();
      }

      function persistEverywhere(comfort, analytics){
        var payload = JSON.stringify({
          necessary: true,
          comfort: !!comfort,
          analytics: !!analytics,
          ts: Date.now()
        });
        try { localStorage.setItem(CK_KEY, payload); } catch (e) {}
        try { sessionStorage.setItem(CK_KEY, payload); } catch (e) {}
        try {
          var maxAge = 60 * 60 * 24 * 180;
          var sec = (location && location.protocol === 'https:') ? '; Secure' : '';
          document.cookie = 'cg_ck_v102=1; max-age=' + maxAge + '; path=/; SameSite=Lax' + sec;
        } catch (e) {}
        try {
          var wn = typeof window.name === 'string' ? window.name : '';
          if (wn.indexOf(WIN_TOKEN) === -1) {
            window.name = wn ? (wn + '|' + WIN_TOKEN) : WIN_TOKEN;
          }
        } catch (e) {}
      }

      function showCookieSavedToast(){
        var lang = (document.documentElement.getAttribute('lang') || 'de').toLowerCase().slice(0, 2);
        var msg = lang === 'tr' ? 'Cerez seciminiz kaydedildi' : (lang === 'en' ? 'Cookie preferences saved' : 'Cookie-Einstellungen gespeichert');
        if (typeof window.showToast === 'function') {
          try { window.showToast(msg); return; } catch (e) {}
        }
        var t = document.getElementById('cgCookieToastV190');
        if (!t) {
          t = document.createElement('div');
          t.id = 'cgCookieToastV190';
          t.style.cssText = 'position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(10px);z-index:10050;padding:9px 16px;border-radius:999px;background:#0f172a;color:#f8fafc;border:1px solid rgba(232,196,116,0.55);font-size:0.82rem;font-weight:700;box-shadow:0 12px 30px rgba(0,0,0,0.32);opacity:0;pointer-events:none;transition:opacity 0.25s ease,transform 0.25s ease;';
          document.body.appendChild(t);
        }
        t.textContent = msg;
        requestAnimationFrame(function(){
          t.style.opacity = '1';
          t.style.transform = 'translateX(-50%) translateY(0)';
        });
        clearTimeout(t._tm);
        t._tm = setTimeout(function(){
          t.style.opacity = '0';
          t.style.transform = 'translateX(-50%) translateY(10px)';
        }, 2200);
      }

      /* Falls Consent in einem der Speicher vorhanden ist, sofort auch in localStorage spiegeln & Bar schliessen */
      var existing = readStoredConsent();
      if (existing) {
        try { if (!localStorage.getItem(CK_KEY)) localStorage.setItem(CK_KEY, existing); } catch (e) {}
        try { if (!sessionStorage.getItem(CK_KEY)) sessionStorage.setItem(CK_KEY, existing); } catch (e) {}
        bar.classList.remove('is-open');
      }

      function onUserSaved(comfort, analytics){
        bar.removeAttribute('data-manual-open');
        persistEverywhere(comfort, analytics);
        bar.classList.remove('is-open');
      }

      var bAll = document.getElementById('cgV101BtnAcceptAll');
      var bNec = document.getElementById('cgV101BtnNecessary');
      var bSet = document.getElementById('cgV101BtnSettings');
      var cCom = document.getElementById('cgV101Comfort');
      var cSta = document.getElementById('cgV101Stats');
      if (bAll) bAll.addEventListener('click', function(){ onUserSaved(true, true); }, true);
      if (bNec) bNec.addEventListener('click', function(){ onUserSaved(false, false); }, true);
      if (bSet) {
        bSet.addEventListener('click', function(){
          var prefsBox = document.getElementById('cgV101Prefs');
          if (prefsBox && prefsBox.classList.contains('is-open')) {
            onUserSaved(cCom ? cCom.checked : false, cSta ? cSta.checked : false);
          }
        }, true);
      }

      window.addEventListener('cgCookieConsentUpdated', function(ev){
        var det = (ev && ev.detail) ? ev.detail : {};
        bar.removeAttribute('data-manual-open');
        persistEverywhere(det.comfort !== false, det.analytics !== false);
        showCookieSavedToast();
      });

      /* Schutz gegen spaetes Auto-Oeffnen (z.B. nach Ablauf des Splash-Intros), wenn Wahl bereits gespeichert ist */
      if (typeof MutationObserver !== 'undefined') {
        var ckObs = new MutationObserver(function(){
          if (bar.classList.contains('is-open') && hasSavedConsent() && bar.getAttribute('data-manual-open') !== '1') {
            bar.classList.remove('is-open');
          }
        });
        ckObs.observe(bar, { attributes: true, attributeFilter: ['class'] });
      }
      [250, 1200, 3200, 4800].forEach(function(ms){
        setTimeout(function(){
          if (hasSavedConsent() && bar.getAttribute('data-manual-open') !== '1') {
            bar.classList.remove('is-open');
          }
        }, ms);
      });

      var origOpen = window.openCgCookieSettings;
      if (typeof origOpen === 'function' && !origOpen._v190Wrapped) {
        window.openCgCookieSettings = function(){
          bar.setAttribute('data-manual-open', '1');
          return origOpen.apply(this, arguments);
        };
        window.openCgCookieSettings._v190Wrapped = true;
      }
    })();
    var sp = document.getElementById('cgSplash');
    var splashShowing = sp && !sp.classList.contains('is-hidden') && !sp.classList.contains('is-exiting');
    if (splashShowing && typeof MutationObserver !== 'undefined') {
      var cineStarted = false;
      var obs = new MutationObserver(function(){
        var exiting = sp.classList.contains('is-exiting') || sp.classList.contains('is-hidden');
        if (!cineStarted && exiting) {
          cineStarted = true; obs.disconnect();
          startHeaderCineSequence(true);
        }
      });
      obs.observe(sp, { attributes: true, attributeFilter: ['class'] });
      setTimeout(function(){
        if (!cineStarted) { cineStarted = true; obs.disconnect(); startHeaderCineSequence(true); }
      }, 3900);
    } else {
      startHeaderCineSequence(true);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllV190);
  } else {
    initAllV190();
  }
})();

;/* === MODULE: cleango-mod05-bundle.js === */
/* Clean&Go Berlin - JS Bundle: cleango-mod05-bundle.js (v363) | 3 Module */

/* === MODULE: cleango-v398-offer-assets-loader.js === */
(function(){
  "use strict";
  var loaded = false, loading = false;
  function loadOfferAssets398(){
    if (loaded || loading) return;
    loading = true;
    try {
      var s = document.createElement("script");
      s.src = "./core/cleango-offer-assets-lazy.js?v=416";
      s.async = true;
      s.onload = function(){ loaded = true; loading = false; };
      s.onerror = function(){ loading = false; };
      (document.head || document.documentElement).appendChild(s);
    } catch (_) { loading = false; }
  }
  window.__cgEnsureOfferAssets398 = loadOfferAssets398;

  /* 1) Bei bereits aktivem Mitarbeiter-Login nach kurzem Idle sofort vorladen */
  function checkStaffPreload(){
    try {
      var hasStaff = !!(localStorage.getItem("cg_v242_worker_tok") || localStorage.getItem("cg_v242_sup_tok") || localStorage.getItem("cg_worker_unlocked"));
      if (hasStaff) loadOfferAssets398();
    } catch (_) {}
  }
  if (document.readyState === "complete") setTimeout(checkStaffPreload, 900);
  else window.addEventListener("load", function(){ setTimeout(checkStaffPreload, 900); }, { once: true });

  /* 2) Bei erster Interaktion mit Rechner, Skizze, Mitarbeiter-Pin, Termin-Modal oder Login sofort nachladen */
  function onNeedAssets(ev){
    if (loaded || loading) return;
    var t = ev && ev.target;
    if (!t || !t.closest) return;
    if (t.closest("#cgCarpetCalc, #cgCarpetSketchModal, #cgWorkerProModal, #cgV323ApptModal, #cgWpMultiDock, #cgV242WorkerModal, #cgV242SupModal, [data-open-sketch], [data-open-modal='cgCarpetSketchModal'], .footer-brand-row, #cgSecretTrigger")) {
      loadOfferAssets398();
    }
  }
  document.addEventListener("pointerdown", onNeedAssets, { passive: true, capture: true });
  document.addEventListener("focusin", onNeedAssets, { passive: true, capture: true });
  document.addEventListener("click", onNeedAssets, { passive: true, capture: true });
})();

/* === MODULE: cleango-mod-05.js === */
(function(){
  "use strict";
  var CG_EMBEDDED_LOGO_URL = "./assets/logo.png?v=427";
  var MAX_WORKER_SLOTS = 25, MAX_CUSTOMERS = 150, DOCK_PAGE_SIZE = 15;
  var WORKER_MULTI_KEY = "cg_v208_worker_multi_v1", WORKER_SESSION_KEY = "cg_v208_worker_unlocked";
  var DEFAULT_YAW = -28, DEFAULT_PITCH = 52;
  var SHAPE_KEYS = ["rect", "round", "oval", "octagon", "semi", "hexagon"];
  var SHAPE_ICONS = { rect: "\u25AD", round: "\u25EF", oval: "\u2B2D", octagon: "\u2B23", semi: "\u25D7", hexagon: "\u2B21" };
  var CUSTOMER_COLORS = ["#e8c474", "#ef4444", "#22c55e", "#3b82f6", "#a855f7", "#f97316", "#06b6d4", "#ec4899", "#84cc16", "#f59e0b"];

  /* 0) SCROLL-WAERTER: Nie wieder blockiertes Mobil-Scrollen */
  function anyModalOpen(){
    if (document.getElementById("cgCarpetSketchModal")?.classList.contains("is-open")) return true;
    if (document.getElementById("cgWorkerProModal")?.classList.contains("is-open")) return true;
    if (document.getElementById("cgWpPngModal")?.classList.contains("is-open")) return true;
    return !!document.querySelector(".cg-modal.is-open, #cgSupervisorModal.is-open");
  }
  function unlockPageScroll(){
    if (anyModalOpen()) return;
    [document.documentElement, document.body].forEach(function(el){
      if (!el) return;
      el.style.removeProperty("overflow"); el.style.removeProperty("touch-action");
      el.style.removeProperty("position"); el.style.removeProperty("top"); el.style.removeProperty("width");
      el.classList.remove("modal-open", "no-scroll", "cg-no-scroll");
    });
  }
  window.__cgForceUnlockScroll = unlockPageScroll;

  /* 1) AUTH & FIREBASE-BRIDGE + KUGELSICHERE DAUER-ANMELDUNG (RAM + LOCAL + SESSION) */
  var firebaseVerifier = null;
  var workerUnlockedMem = false;
  try {
    workerUnlockedMem = (localStorage.getItem(WORKER_SESSION_KEY) === "1" || sessionStorage.getItem(WORKER_SESSION_KEY) === "1");
  } catch (_) {}
  window.__cgWorkerUnlockedMem = workerUnlockedMem;
  function isWorkerPersistedUnlocked(){
    if (workerUnlockedMem || window.__cgWorkerUnlockedMem) return true;
    try {
      if (localStorage.getItem(WORKER_SESSION_KEY) === "1" || sessionStorage.getItem(WORKER_SESSION_KEY) === "1") {
        workerUnlockedMem = true; window.__cgWorkerUnlockedMem = true; return true;
      }
    } catch (_) {}
    return false;
  }
  function setWorkerPersistedUnlocked(flag){
    workerUnlockedMem = !!flag;
    window.__cgWorkerUnlockedMem = !!flag;
    try {
      if (flag) { localStorage.setItem(WORKER_SESSION_KEY, "1"); sessionStorage.setItem(WORKER_SESSION_KEY, "1"); }
      else { localStorage.removeItem(WORKER_SESSION_KEY); sessionStorage.removeItem(WORKER_SESSION_KEY); }
    } catch (_) {}
    syncLionUnlockedBadge();
  }
  window.__cgV210SetUnlocked = setWorkerPersistedUnlocked;
  function syncLionUnlockedBadge(){
    var u = isWorkerPersistedUnlocked();
    document.querySelectorAll(".cg-tabs-lion-btn").forEach(function(b){ b.classList.toggle("is-unlocked", u); });
  }
  function getExpectedLocalPin(){
    try { if (typeof window.__cgGetActiveOwnerPin === "function") { var p = String(window.__cgGetActiveOwnerPin() || "").trim(); if (p) return p; } } catch (_) {}
    try { var raw = localStorage.getItem("cleango_berlin_v74_state"); if (raw) { var st = JSON.parse(raw); if (st && st.settings && st.settings.ownerCalcPin) return String(st.settings.ownerCalcPin).trim(); } } catch (_) {}
    return "101296";
  }
  function verifyPinSync(enteredPin){
    var clean = String(enteredPin || "").trim();
    return !!clean && clean === getExpectedLocalPin();
  }
  async function sha256Hex(str){ try { if (window.crypto && window.crypto.subtle && typeof TextEncoder === "function") { var buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(str || ""))); return Array.from(new Uint8Array(buf)).map(function(b){ return b.toString(16).padStart(2, "0"); }).join(""); } } catch (_) {} return ""; }
  window.CG_AUTH_BRIDGE = {
    mode: "local-ready", hash: sha256Hex, isUnlocked: isWorkerPersistedUnlocked,
    setFirebaseVerifier: function(fn){ if (typeof fn === "function") { firebaseVerifier = fn; window.CG_AUTH_BRIDGE.mode = "firebase"; } },
    verifyPin: async function(enteredPin, role){
      var clean = String(enteredPin || "").trim(); if (!clean) return false;
      if (firebaseVerifier) { try { return !!(await firebaseVerifier(clean, role || "worker")); } catch (_) { return false; } }
      return verifyPinSync(clean);
    }
  };

  /* 2) DEUTSCHE TELEFON-FORMATIERUNG + NETZ-ERKENNUNG */
  function analyzeGermanPhone(raw){
    var s = String(raw || "").trim(); if (!s) return { formatted: "", carrier: null };
    var hasPlus = s.startsWith("+"), digits = s.replace(/\D/g, "");
    if (!digits) return { formatted: hasPlus ? "+" : "", carrier: null };
    var nat = digits, intlPrefix = "";
    if (hasPlus && digits.startsWith("49")) { intlPrefix = "+49 "; nat = "0" + digits.slice(2); }
    else if (digits.startsWith("0049"))     { intlPrefix = "+49 "; nat = "0" + digits.slice(4); }
    var carrier = null;
    if (/^0(176|179|159)/.test(nat))                 carrier = { code: "o2",       label: "O\u2082",       bg: "#0019A5", fg: "#ffffff" };
    else if (/^0(157|163|177|178)/.test(nat))        carrier = { code: "eplus",    label: "E-Plus",        bg: "#008B5E", fg: "#ffffff" };
    else if (/^0(151|160|170|171|175)/.test(nat))    carrier = { code: "telekom",  label: "Telekom",       bg: "#E20074", fg: "#ffffff" };
    else if (/^0(152|162|172|173|174)/.test(nat))    carrier = { code: "vodafone", label: "Vodafone",      bg: "#E60000", fg: "#ffffff" };
    else if (/^0155/.test(nat))                      carrier = { code: "1und1",    label: "1&1",           bg: "#003D8F", fg: "#ffffff" };
    else if (/^030/.test(nat))                       carrier = { code: "berlin",   label: "Berlin \u260E", bg: "#0f172a", fg: "#fde68a" };
    else if (/^0[2-9]\d{1,3}/.test(nat) && nat.length >= 4) carrier = { code: "fest", label: "Festnetz",   bg: "#475569", fg: "#ffffff" };
    var formatted = s;
    if (nat.startsWith("0")) {
      var pLen = /^0(30|40|69|89)/.test(nat) ? 3 : (/^03371/.test(nat) ? 5 : 4);
      var body = intlPrefix ? nat.slice(1) : nat, cut = intlPrefix ? (pLen - 1) : pLen;
      formatted = body.length > cut ? (intlPrefix + body.slice(0, cut) + " " + body.slice(cut)) : (intlPrefix + body);
    } else { formatted = (hasPlus ? "+" : "") + digits; }
    return { formatted: formatted, carrier: carrier };
  }
  function normalizeWaPhone(raw){
    var s = String(raw || "").replace(/[^\d+]/g, ""); if (!s) return "";
    if (s.startsWith("+")) s = s.slice(1);
    if (s.startsWith("00")) s = s.slice(2); else if (s.startsWith("0")) s = "49" + s.slice(1);
    return s.length >= 7 ? s : "";
  }

  /* 3) LIZENZFREIE STRASSEN- & PLZ-ERKENNUNG (OSM PHOTON + BERLIN/BRANDENBURG OFFLINE-PLZ) */
  var BERLIN_PLZ_MAP = {"10115":"Berlin-Mitte","10117":"Berlin-Mitte","10119":"Berlin-Mitte","10178":"Berlin-Mitte","10179":"Berlin-Mitte","10243":"Berlin-Friedrichshain","10245":"Berlin-Friedrichshain","10247":"Berlin-Friedrichshain","10249":"Berlin-Friedrichshain","10315":"Berlin-Lichtenberg","10317":"Berlin-Lichtenberg","10318":"Berlin-Karlshorst","10319":"Berlin-Lichtenberg","10365":"Berlin-Lichtenberg","10405":"Berlin-Prenzlauer Berg","10407":"Berlin-Prenzlauer Berg","10409":"Berlin-Prenzlauer Berg","10435":"Berlin-Prenzlauer Berg","10437":"Berlin-Prenzlauer Berg","10439":"Berlin-Prenzlauer Berg","10551":"Berlin-Moabit","10553":"Berlin-Moabit","10555":"Berlin-Moabit","10557":"Berlin-Tiergarten","10559":"Berlin-Moabit","10585":"Berlin-Charlottenburg","10587":"Berlin-Charlottenburg","10589":"Berlin-Charlottenburg","10623":"Berlin-Charlottenburg","10625":"Berlin-Charlottenburg","10627":"Berlin-Charlottenburg","10629":"Berlin-Charlottenburg","10707":"Berlin-Wilmersdorf","10709":"Berlin-Wilmersdorf","10711":"Berlin-Wilmersdorf","10713":"Berlin-Wilmersdorf","10715":"Berlin-Wilmersdorf","10717":"Berlin-Wilmersdorf","10719":"Berlin-Wilmersdorf","10777":"Berlin-Sch\u00F6neberg","10779":"Berlin-Sch\u00F6neberg","10781":"Berlin-Sch\u00F6neberg","10783":"Berlin-Sch\u00F6neberg","10785":"Berlin-Tiergarten","10787":"Berlin-Tiergarten","10789":"Berlin-Sch\u00F6neberg","10823":"Berlin-Sch\u00F6neberg","10825":"Berlin-Sch\u00F6neberg","10827":"Berlin-Sch\u00F6neberg","10829":"Berlin-Sch\u00F6neberg","10961":"Berlin-Kreuzberg","10963":"Berlin-Kreuzberg","10965":"Berlin-Kreuzberg","10967":"Berlin-Kreuzberg","10969":"Berlin-Kreuzberg","10997":"Berlin-Kreuzberg","10999":"Berlin-Kreuzberg","12043":"Berlin-Neuk\u00F6lln","12045":"Berlin-Neuk\u00F6lln","12047":"Berlin-Neuk\u00F6lln","12049":"Berlin-Neuk\u00F6lln","12051":"Berlin-Neuk\u00F6lln","12053":"Berlin-Neuk\u00F6lln","12055":"Berlin-Neuk\u00F6lln","12057":"Berlin-Neuk\u00F6lln","12059":"Berlin-Neuk\u00F6lln","12099":"Berlin-Tempelhof","12101":"Berlin-Tempelhof","12103":"Berlin-Tempelhof","12105":"Berlin-Mariendorf","12107":"Berlin-Mariendorf","12109":"Berlin-Mariendorf","12157":"Berlin-Steglitz","12159":"Berlin-Friedenau","12161":"Berlin-Friedenau","12163":"Berlin-Steglitz","12165":"Berlin-Steglitz","12167":"Berlin-Steglitz","12169":"Berlin-Steglitz","12203":"Berlin-Lichterfelde","12205":"Berlin-Lichterfelde","12207":"Berlin-Lichterfelde","12209":"Berlin-Lichterfelde","12247":"Berlin-Lankwitz","12249":"Berlin-Lankwitz","12277":"Berlin-Marienfelde","12279":"Berlin-Marienfelde","12305":"Berlin-Lichtenrade","12307":"Berlin-Lichtenrade","12309":"Berlin-Lichtenrade","12347":"Berlin-Britz","12349":"Berlin-Buckow","12351":"Berlin-Britz","12353":"Berlin-Buckow","12355":"Berlin-Rudow","12357":"Berlin-Rudow","12359":"Berlin-Britz","12435":"Berlin-Treptow","12437":"Berlin-Baumschulenweg","12439":"Berlin-Niedersch\u00F6neweide","12459":"Berlin-Obersch\u00F6neweide","12487":"Berlin-Johannisthal","12489":"Berlin-Adlershof","12524":"Berlin-Altglienicke","12526":"Berlin-Bohnsdorf","12555":"Berlin-K\u00F6penick","12557":"Berlin-K\u00F6penick","12559":"Berlin-K\u00F6penick","12587":"Berlin-Friedrichshagen","12619":"Berlin-Hellersdorf","12621":"Berlin-Kaulsdorf","12623":"Berlin-Mahlsdorf","12627":"Berlin-Hellersdorf","12629":"Berlin-Hellersdorf","12679":"Berlin-Marzahn","12681":"Berlin-Marzahn","12683":"Berlin-Biesdorf","12685":"Berlin-Marzahn","12687":"Berlin-Marzahn","12689":"Berlin-Marzahn","13051":"Berlin-Hohensch\u00F6nhausen","13053":"Berlin-Hohensch\u00F6nhausen","13055":"Berlin-Hohensch\u00F6nhausen","13086":"Berlin-Wei\u00DFensee","13088":"Berlin-Wei\u00DFensee","13089":"Berlin-Pankow","13125":"Berlin-Buch","13127":"Berlin-Pankow","13156":"Berlin-Pankow","13158":"Berlin-Pankow","13187":"Berlin-Pankow","13189":"Berlin-Pankow","13347":"Berlin-Wedding","13349":"Berlin-Wedding","13351":"Berlin-Wedding","13353":"Berlin-Wedding","13355":"Berlin-Gesundbrunnen","13357":"Berlin-Gesundbrunnen","13359":"Berlin-Gesundbrunnen","13403":"Berlin-Reinickendorf","13405":"Berlin-Reinickendorf","13407":"Berlin-Reinickendorf","13409":"Berlin-Reinickendorf","13435":"Berlin-Wittenau","13437":"Berlin-Wittenau","13439":"Berlin-M\u00E4rkisches Viertel","13465":"Berlin-Frohnau","13467":"Berlin-Hermsdorf","13469":"Berlin-Waidmannslust","13503":"Berlin-Heiligensee","13505":"Berlin-Konradsh\u00F6he","13507":"Berlin-Tegel","13509":"Berlin-Tegel","13581":"Berlin-Spandau","13583":"Berlin-Spandau","13585":"Berlin-Spandau","13587":"Berlin-Spandau","13589":"Berlin-Spandau","13591":"Berlin-Staaken","13593":"Berlin-Spandau","13595":"Berlin-Spandau","13597":"Berlin-Spandau","13599":"Berlin-Haselhorst","14050":"Berlin-Charlottenburg","14052":"Berlin-Westend","14055":"Berlin-Charlottenburg","14057":"Berlin-Charlottenburg","14059":"Berlin-Charlottenburg","14109":"Berlin-Wannsee","14129":"Berlin-Nikolassee","14163":"Berlin-Zehlendorf","14165":"Berlin-Zehlendorf","14167":"Berlin-Zehlendorf","14169":"Berlin-Zehlendorf","14193":"Berlin-Grunewald","14195":"Berlin-Dahlem","14197":"Berlin-Wilmersdorf","14199":"Berlin-Schmargendorf","14467":"Potsdam","14469":"Potsdam","14471":"Potsdam","14473":"Potsdam","14476":"Potsdam","14478":"Potsdam","14480":"Potsdam","14482":"Potsdam","14513":"Teltow","14532":"Kleinmachnow","12529":"Sch\u00F6nefeld","15827":"Blankenfelde-Mahlow","15831":"Blankenfelde-Mahlow","15834":"Rangsdorf"};
  var addrFetchTimer = null;
  function lookupPlzOffline(zip){ var z = String(zip || "").replace(/\D/g, "").slice(0, 5); return BERLIN_PLZ_MAP[z] || ((/^(10|12|13|140|141)/.test(z) && z.length === 5) ? "Berlin" : ""); }
  function fetchOsmAddressSuggestions(query, zipHint, onResults){
    clearTimeout(addrFetchTimer); var q = String(query || "").trim(); if (q.length < 3) { onResults([]); return; }
    addrFetchTimer = setTimeout(async function(){
      try {
        var fullQ = zipHint ? (q + " " + zipHint) : q;
        var resp = await fetch("https://photon.komoot.io/api/?q=" + encodeURIComponent(fullQ) + "&lat=52.52&lon=13.405&lang=de&limit=6");
        if (!resp.ok) { onResults([]); return; }
        var json = await resp.json(), seen = new Set(), out = [];
        (json.features || []).forEach(function(f){
          var p = f.properties || {}, st = p.street || p.name || ""; if (!st) return;
          var hn = p.housenumber ? (" " + p.housenumber) : "", zip = p.postcode || zipHint || "";
          var city = p.city || p.town || p.village || (zip ? lookupPlzOffline(zip) : "") || "Berlin";
          var dist = p.district || p.suburb || "", fullCity = (city === "Berlin" && dist && dist !== "Berlin") ? ("Berlin-" + dist) : city;
          var key = (st + hn + "|" + zip + "|" + fullCity).toLowerCase(); if (seen.has(key)) return; seen.add(key);
          out.push({ street: st + hn, zip: zip, city: fullCity });
        });
        onResults(out);
      } catch (_) { onResults([]); }
    }, 260);
  }

  /* 4) SPRACHDATEN (DE / TR / EN) */
  var CS_I18N = {
    de: {
      kicker: "3D-TEPPICH-SKIZZE & RECHNER", title: "Quadratmeter-Rechner", sub: "Teppichart, Form & Extras w\u00E4hlen \u2013 3D-Teppich drehen.",
      shortTypes: ["Maschinenteppich", "Shaggy", "Wolle", "Perser", "Seide"],
      svcShort: { teppich:"Teppich", garten:"Garten", gebaeude:"Geb\u00E4ude", buero:"B\u00FCro", fenster:"Fenster", entruempelung:"Entr\u00FCmp.", winterdienst:"Winter" },
      shapes: { rect: "Rechteck", round: "Rund", oval: "Oval", octagon: "Achteck", semi: "Halbkreis", hexagon: "Sechseck" },
      lenLbl: "L\u00E4nge m", widLbl: "Breite m", diaLbl: "Durchmesser \u00D8", dia1Lbl: "Durchm. \u00D8\u2081", dia2Lbl: "Durchm. \u00D8\u2082", flatLbl: "Ma\u00DF Kante-Kante d", semiLbl: "Gerade Kante \u00D8",
      gridLbl: "1 m\u00B2-Raster", reset3d: "\u21BA Reset", dragHint: "\uD83D\uDDB1\uFE0F / \uD83D\uDC46 Ziehen zum 3D-Drehen",
      presetsLbl: "Typische Gr\u00F6\u00DFen:", extrasLbl: "Zusatzleistungen:", mathLbl: "Live-Berechnung", estTotal: "Gesch\u00E4tzter Preis", waBtn: "\uD83D\uDCAC Per WhatsApp anfragen",
      tips: { rect: "\uD83D\uDCA1 L \u00D7 B in Metern messen \u00B7 ohne Fransen", rectFringe: "\uD83D\uDCA1 Reine Kn\u00FCpffl\u00E4che ohne Fransen \u00B7 Fransenpflege optional", round: "\uD83D\uDCA1 Mittig messen (\u00D8) \u2192 \u03C0 \u00D7 (\u00D8 \u00F7 2)\u00B2", oval: "\uD83D\uDCA1 \u00D8\u2081 & \u00D8\u2082 mittig messen \u2192 \u03C0 \u00D7 r\u2081 \u00D7 r\u2082", octagon: "\uD83D\uDCA1 Kante zu Kante (d) \u2192 0,8284 \u00D7 d\u00B2", semi: "\uD83D\uDCA1 Gerade Kante (\u00D8) \u2192 \u00BD \u00D7 \u03C0 \u00D7 (\u00D8 \u00F7 2)\u00B2", hexagon: "\uD83D\uDCA1 Kante zu Kante (d) \u2192 0,8660 \u00D7 d\u00B2" },
      discLabels: { stamm: "Stammkunden-Rabatt", langj: "Langj\u00E4hrige Kunden", menge: "Mengenrabatt", sonder: "Sonderrabatt" },
      extras: [ { id: "imp", label: "Fleckenschutz", price: 15 }, { id: "ger", label: "Geruch & Haare", price: 20 }, { id: "mil", label: "Milbenschutz", price: 15 }, { id: "fra", label: "Fransenpflege", price: 18 }, { id: "mot", label: "Mottenschutz", price: 18 }, { id: "des", label: "Desinfektion", price: 15 } ],
      pRect: ["1,8\u00D71,2", "2,3\u00D71,6", "3,0\u00D72,0", "3,5\u00D72,5", "2,5\u00D70,8", "2,4\u00D71,7", "2,5\u00D71,7", "3,3\u00D72,2", "3,4\u00D72,4", "4,0\u00D73,0", "0,8\u00D70,5", "1,5\u00D70,8", "2,0\u00D70,8", "3,0\u00D70,8", "2,2\u00D71,5"], pSingle: ["1,2 m", "1,6 m", "2,0 m", "2,5 m", "3,0 m", "0,8 m", "1,0 m", "1,5 m", "1,8 m", "2,4 m"], pOval: ["1,8\u00D71,2", "2,3\u00D71,6", "3,0\u00D72,0", "3,5\u00D72,5", "2,4\u00D71,7", "2,5\u00D71,7", "3,3\u00D72,2", "3,4\u00D72,4", "2,2\u00D71,5", "4,0\u00D73,0"],
      waTpl: "Hallo Clean&Go Berlin, ich m\u00F6chte eine Teppichreinigung anfragen:\n\uD83E\uDDF6 *Teppichart:* {type}\n\uD83D\uDCD0 *Form & Ma\u00DFe:* {shapeDims} _({area} m\u00B2)_\n\u2B50 *Tarif:* {tariff}{extras}\n\uD83D\uDCB6 *Richtpreis:* *{price}*",
      qTitle: "KOSTENVORANSCHLAG", qSubCarpet: "Unverbindliches Angebot \u00B7 Teppichreinigung", qSubMixed: "Unverbindliches Reinigungs- & Serviceangebot",
      qCust: "Kunde", qCustNo: "Kd.-Nr.", qAddr: "Adresse", qDate: "Datum", qTariff: "Tarif", qValid: "G\u00FCltig: 14 Tage", qPos: "Positionen", qArea: "Teppichfl\u00E4che", qSubSum: "Zwischensumme", qFee: "Anfahrt / Service", qTotal: "GESAMTPREIS", qExtras: "Extras", qNote: "Notiz", qInclFringe: "inkl. Fransen",
      qFoot: "Clean&Go Berlin \u00B7 Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 www.cleanandgo-berlin.de"
    },
    tr: {
      kicker: "3D HALI \u00C7\u0130Z\u0130M\u0130 & HESAPLAYICI", title: "Metrekare Hesaplay\u0131c\u0131", sub: "Hal\u0131 t\u00FCr\u00FC, \u015Fekil & ekler \u2013 3D hal\u0131y\u0131 d\u00F6nd\u00FCr\u00FCn.",
      shortTypes: ["Makine", "Shaggy", "Y\u00FCn", "\u0130ran", "\u0130pek"],
      svcShort: { teppich:"Hal\u0131", garten:"Bah\u00E7e", gebaeude:"Bina", buero:"Ofis", fenster:"Cam", entruempelung:"Tahliye", winterdienst:"K\u0131\u015F" },
      shapes: { rect: "Dikd\u00F6rtgen", round: "Yuvarlak", oval: "Oval", octagon: "Sekizgen", semi: "Yar\u0131m", hexagon: "Alt\u0131gen" },
      lenLbl: "Uzunluk m", widLbl: "Geni\u015Flik m", diaLbl: "\u00C7ap \u00D8", dia1Lbl: "\u00C7ap \u00D8\u2081", dia2Lbl: "\u00C7ap \u00D8\u2082", flatLbl: "Kenar-Kenar d", semiLbl: "D\u00FCz Kenar \u00D8",
      gridLbl: "1 m\u00B2 \u0131zgara", reset3d: "\u21BA S\u0131f\u0131rla", dragHint: "\uD83D\uDDB1\uFE0F / \uD83D\uDC46 3D d\u00F6nd\u00FCrmek i\u00E7in s\u00FCr\u00FCkleyin",
      presetsLbl: "Haz\u0131r \u00F6l\u00E7\u00FCler:", extrasLbl: "Ek Hizmetler:", mathLbl: "Canl\u0131 Hesaplama", estTotal: "Tahmini Fiyat", waBtn: "\uD83D\uDCAC WhatsApp ile Sor",
      tips: { rect: "\uD83D\uDCA1 Uzunluk \u00D7 Geni\u015Flik (m) \u00B7 sa\u00E7ak hari\u00E7", rectFringe: "\uD83D\uDCA1 Sa\u00E7aklar hari\u00E7 \u00F6l\u00E7\u00FCl\u00FCr \u00B7 sa\u00E7ak bak\u0131m\u0131 opsiyonel", round: "\uD83D\uDCA1 Ortadan \u00E7ap (\u00D8) \u2192 \u03C0 \u00D7 (\u00D8 \u00F7 2)\u00B2", oval: "\uD83D\uDCA1 \u00D8\u2081 & \u00D8\u2082 \u00F6l\u00E7\u00FCn \u2192 \u03C0 \u00D7 r\u2081 \u00D7 r\u2082", octagon: "\uD83D\uDCA1 Kenardan kenara (d) \u2192 0,8284 \u00D7 d\u00B2", semi: "\uD83D\uDCA1 D\u00FCz kenar (\u00D8) \u2192 \u00BD \u00D7 \u03C0 \u00D7 (\u00D8 \u00F7 2)\u00B2", hexagon: "\uD83D\uDCA1 Kenardan kenara (d) \u2192 0,8660 \u00D7 d\u00B2" },
      discLabels: { stamm: "Daimi M\u00FC\u015Fteri \u0130ndirimi", langj: "Y\u0131ll\u0131k M\u00FC\u015Fteri \u0130ndirimi", menge: "\u00C7oklu \u0130ndirim", sonder: "\u00D6zel \u0130ndirim" },
      extras: [ { id: "imp", label: "Leke Koruma", price: 15 }, { id: "ger", label: "Koku & T\u00FCy", price: 20 }, { id: "mil", label: "Akar Koruma", price: 15 }, { id: "fra", label: "Sa\u00E7ak Bak\u0131m\u0131", price: 18 }, { id: "mot", label: "G\u00FCve Koruma", price: 18 }, { id: "des", label: "Dezenfeksiyon", price: 15 } ],
      pRect: ["1,8\u00D71,2", "2,3\u00D71,6", "3,0\u00D72,0", "3,5\u00D72,5", "2,5\u00D70,8", "2,4\u00D71,7", "2,5\u00D71,7", "3,3\u00D72,2", "3,4\u00D72,4", "4,0\u00D73,0", "0,8\u00D70,5", "1,5\u00D70,8", "2,0\u00D70,8", "3,0\u00D70,8", "2,2\u00D71,5"], pSingle: ["1,2 m", "1,6 m", "2,0 m", "2,5 m", "3,0 m", "0,8 m", "1,0 m", "1,5 m", "1,8 m", "2,4 m"], pOval: ["1,8\u00D71,2", "2,3\u00D71,6", "3,0\u00D72,0", "3,5\u00D72,5", "2,4\u00D71,7", "2,5\u00D71,7", "3,3\u00D72,2", "3,4\u00D72,4", "2,2\u00D71,5", "4,0\u00D73,0"],
      waTpl: "Merhaba Clean&Go Berlin, hal\u0131 y\u0131kama teklifi almak istiyorum:\n\uD83E\uDDF6 *Hal\u0131 T\u00FCr\u00FC:* {type}\n\uD83D\uDCD0 *\u015Eekil & \u00D6l\u00E7\u00FC:* {shapeDims} _({area} m\u00B2)_\n\u2B50 *Tarife:* {tariff}{extras}\n\uD83D\uDCB6 *Tahmini Fiyat:* *{price}*",
      qTitle: "F\u0130YAT TEKL\u0130F\u0130", qSubCarpet: "Hal\u0131 Y\u0131kama \u00D6n Fiyat Teklifi", qSubMixed: "Temizlik & Hizmet \u00D6n Fiyat Teklifi",
      qCust: "M\u00FC\u015Fteri", qCustNo: "M\u00FC\u015Ft. No", qAddr: "Adres", qDate: "Tarih", qTariff: "Tarife", qValid: "Ge\u00E7erlilik: 14 G\u00FCn", qPos: "Kalemler", qArea: "Hal\u0131 Alan\u0131", qSubSum: "Ara Toplam", qFee: "Servis / Yol", qTotal: "TOPLAM F\u0130YAT", qExtras: "Ekler", qNote: "Not", qInclFringe: "sa\u00E7ak dahil",
      qFoot: "Clean&Go Berlin \u00B7 Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 www.cleanandgo-berlin.de"
    },
    en: {
      kicker: "3D CARPET SKETCH & CALCULATOR", title: "Area & Price Calculator", sub: "Pick type, shape & extras \u2013 drag 3D rug to rotate.",
      shortTypes: ["Machine", "Shaggy", "Wool", "Persian", "Silk"],
      svcShort: { teppich:"Carpet", garten:"Garden", gebaeude:"Building", buero:"Office", fenster:"Window", entruempelung:"Clearance", winterdienst:"Winter" },
      shapes: { rect: "Rect", round: "Round", oval: "Oval", octagon: "Octagon", semi: "Half", hexagon: "Hexagon" },
      lenLbl: "Length m", widLbl: "Width m", diaLbl: "Diameter \u00D8", dia1Lbl: "Diameter \u00D8\u2081", dia2Lbl: "Diameter \u00D8\u2082", flatLbl: "Flat-to-Flat d", semiLbl: "Straight Edge \u00D8",
      gridLbl: "1 m\u00B2 grid", reset3d: "\u21BA Reset", dragHint: "\uD83D\uDDB1\uFE0F / \uD83D\uDC46 Drag to rotate 3D",
      presetsLbl: "Common sizes:", extrasLbl: "Extras:", mathLbl: "Live Calculation", estTotal: "Estimated Price", waBtn: "\uD83D\uDCAC Request via WhatsApp",
      tips: { rect: "\uD83D\uDCA1 Measure L \u00D7 W in meters \u00B7 no fringes", rectFringe: "\uD83D\uDCA1 Measured without fringes \u00B7 fringe care optional", round: "\uD83D\uDCA1 Measure center (\u00D8) \u2192 \u03C0 \u00D7 (\u00D8 \u00F7 2)\u00B2", oval: "\uD83D\uDCA1 Measure \u00D8\u2081 & \u00D8\u2082 \u2192 \u03C0 \u00D7 r\u2081 \u00D7 r\u2082", octagon: "\uD83D\uDCA1 Flat to flat (d) \u2192 0.8284 \u00D7 d\u00B2", semi: "\uD83D\uDCA1 Straight edge (\u00D8) \u2192 \u00BD \u00D7 \u03C0 \u00D7 (\u00D8 \u00F7 2)\u00B2", hexagon: "\uD83D\uDCA1 Flat to flat (d) \u2192 0.8660 \u00D7 d\u00B2" },
      discLabels: { stamm: "Loyal Customer Discount", langj: "Long-Term Customer", menge: "Multi-Item Discount", sonder: "Special Discount" },
      extras: [ { id: "imp", label: "Stain Guard", price: 15 }, { id: "ger", label: "Odor & Hair", price: 20 }, { id: "mil", label: "Mite Guard", price: 15 }, { id: "fra", label: "Fringe Care", price: 18 }, { id: "mot", label: "Moth Protection", price: 18 }, { id: "des", label: "Disinfection", price: 15 } ],
      pRect: ["1.8\u00D71.2", "2.3\u00D71.6", "3.0\u00D72.0", "3.5\u00D72.5", "2.5\u00D70.8", "2.4\u00D71.7", "2.5\u00D71.7", "3.3\u00D72.2", "3.4\u00D72.4", "4.0\u00D73.0", "0.8\u00D70.5", "1.5\u00D70.8", "2.0\u00D70.8", "3.0\u00D70.8", "2.2\u00D71.5"], pSingle: ["1.2 m", "1.6 m", "2.0 m", "2.5 m", "3.0 m", "0.8 m", "1.0 m", "1.5 m", "1.8 m", "2.4 m"], pOval: ["1.8\u00D71.2", "2.3\u00D71.6", "3.0\u00D72.0", "3.5\u00D72.5", "2.4\u00D71.7", "2.5\u00D71.7", "3.3\u00D72.2", "3.4\u00D72.4", "2.2\u00D71.5", "4.0\u00D73.0"],
      waTpl: "Hello Clean&Go Berlin, I would like to request carpet cleaning:\n\uD83E\uDDF6 *Carpet:* {type}\n\uD83D\uDCD0 *Shape & Size:* {shapeDims} _({area} m\u00B2)_\n\u2B50 *Tariff:* {tariff}{extras}\n\uD83D\uDCB6 *Est. Price:* *{price}*",
      qTitle: "PRICE ESTIMATE", qSubCarpet: "Non-Binding Quote \u00B7 Carpet Cleaning", qSubMixed: "Non-Binding Cleaning & Service Quote",
      qCust: "Customer", qCustNo: "Cust. No.", qAddr: "Address", qDate: "Date", qTariff: "Tariff", qValid: "Valid: 14 Days", qPos: "Items", qArea: "Carpet Area", qSubSum: "Subtotal", qFee: "Pickup / Fee", qTotal: "TOTAL PRICE", qExtras: "Extras", qNote: "Note", qInclFringe: "incl. fringes",
      qFoot: "Clean&Go Berlin \u00B7 Owner Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 www.cleanandgo-berlin.de"
    }
  };
  var PRE_RECT = [[1.8,1.2],[2.3,1.6],[3.0,2.0],[3.5,2.5],[2.5,0.8],[2.4,1.7],[2.5,1.7],[3.3,2.2],[3.4,2.4],[4.0,3.0],[0.8,0.5],[1.5,0.8],[2.0,0.8],[3.0,0.8],[2.2,1.5]], PRE_SINGLE = [[1.2,1.2],[1.6,1.6],[2.0,2.0],[2.5,2.5],[3.0,3.0],[0.8,0.8],[1.0,1.0],[1.5,1.5],[1.8,1.8],[2.4,2.4]], PRE_OVAL = [[1.8,1.2],[2.3,1.6],[3.0,2.0],[3.5,2.5],[2.4,1.7],[2.5,1.7],[3.3,2.2],[3.4,2.4],[2.2,1.5],[4.0,3.0]];
  function isSingleDimShape(sh){ return (sh === "round" || sh === "octagon" || sh === "semi" || sh === "hexagon"); }
  function getLang(){ var l = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2); return CS_I18N[l] ? l : "de"; }
  function fmtNum(n, lang){ var s = Number(n || 0).toFixed(2); return lang === "en" ? s : s.replace(".", ","); }
  function fmtMoney(n, lang){ return fmtNum(n, lang) + " \u20AC"; }
  function isDark(){ return document.documentElement.getAttribute("data-theme") === "dark"; }
  function detectKind(rawTitle, idx){ var s = String(rawTitle || "").toLowerCase(); if (/schmutzfang|matte|paspas|entrance|kir/i.test(s)) return "standard"; if (/viskos|viskon|viscose|rayon/i.test(s)) return "seide"; if (/shaggy|hochflor|high.?pile|uzun/i.test(s)) return "shaggy"; if (/woll|wool|berber|y\u00FCn/i.test(s)) return "wolle"; if (/designer|tasar/i.test(s)) return "seide"; if (/perser|orient|iran|dokuma/i.test(s)) return "perser"; if (/seide|silk|ipek/i.test(s)) return "seide"; var map = ["standard","standard","shaggy","seide","wolle","seide","perser","seide"]; return map[idx] || "standard"; }
  function hasFringeKind(k){ return (k === "perser" || k === "wolle"); }
  function shortTypeName(idx, fb, lang){ var lg = String(lang || getLang() || "de").toLowerCase().slice(0,2); var s = String(fb || "").toLowerCase(); var L = { de: ["Maschinenteppich","Schmutzfangmatten","Hochflor","Viskoseteppich","Wollteppich","Designerteppich","Perser & Orient","Seidenteppich"], tr: ["Makine Hal\u0131s\u0131","Paspas & Kir","Shaggy Hal\u0131","Viskon Hal\u0131","Y\u00FCn Hal\u0131","Tasar\u0131m Hal\u0131","\u0130ran & Orient","\u0130pek Hal\u0131"], en: ["Machine Rug","Entrance Mats","Shaggy Rug","Viscose Rug","Wool Rug","Designer Rug","Persian Rug","Silk Rug"] }; var arr = L[lg] || L.de; if (/kunstfaser|maschinenteppich|makine|machine/i.test(s)) return arr[0]; if (/schmutzfang|matte|paspas|entrance/i.test(s)) return arr[1]; if (/hochflor|shaggy|high.?pile/i.test(s)) return arr[2]; if (/viskos|viskon|viscose/i.test(s)) return arr[3]; if (/woll|wool|y\u00FCn/i.test(s)) return arr[4]; if (/designer|tasar/i.test(s)) return arr[5]; if (/perser|orient|iran|persian/i.test(s)) return arr[6]; if (/seide|silk|ipek/i.test(s)) return arr[7]; return arr[idx] || (fb || "Teppich"); }
  function calcArea(sh, a, b){ var L = Math.max(0.3, Number(a) || 1), W = Math.max(0.3, Number(b) || 1); if (sh === "round") return Math.PI * (L / 2) * (L / 2); if (sh === "oval") return Math.PI * (L / 2) * (W / 2); if (sh === "octagon") return 2 * (Math.SQRT2 - 1) * L * L; if (sh === "semi") return 0.5 * Math.PI * (L / 2) * (L / 2); if (sh === "hexagon") return (Math.sqrt(3) / 2) * L * L; return L * W; }
  function formatShapeDims(sh, L, W, lang){ var t = CS_I18N[lang || "de"]; if (sh === "round") return t.shapes.round + " \u00D8 " + fmtNum(L, lang) + " m"; if (sh === "oval") return t.shapes.oval + " " + fmtNum(L, lang) + " \u00D7 " + fmtNum(W, lang) + " m"; if (sh === "octagon") return t.shapes.octagon + " d=" + fmtNum(L, lang) + " m"; if (sh === "semi") return t.shapes.semi + " \u00D8 " + fmtNum(L, lang) + " m"; if (sh === "hexagon") return t.shapes.hexagon + " d=" + fmtNum(L, lang) + " m"; return t.shapes.rect + " " + fmtNum(L, lang) + " \u00D7 " + fmtNum(W, lang) + " m"; }
  function shapePillHtml(sh, active, attrName, lang){ var t = CS_I18N[lang || "de"]; return "<button type=\"button\" class=\"cg-cs-spill " + (active ? "is-active" : "") + "\" " + attrName + "=\"" + sh + "\"><span class=\"sh-ico\" aria-hidden=\"true\">" + (SHAPE_ICONS[sh] || "") + "</span><span class=\"sh-txt\">" + t.shapes[sh] + "</span></button>"; }
  function getAllServicesList(){
    if (window.__cgV198CarpetBridge && typeof window.__cgV198CarpetBridge.getAllServices === "function") { var l = window.__cgV198CarpetBridge.getAllServices(); if (l && l.length) return l; }
    try { var cfg = document.getElementById("cg-config"); if (cfg) { var j = JSON.parse(cfg.textContent || "{}"); if (Array.isArray(j.services) && j.services.length) return j.services; } } catch (_) {}
    return [{ id:"teppich", name:"Teppichreinigung", prices:[{title:"Maschinenteppich",price:10,unit:"pro m\u00B2"},{title:"Shaggy",price:12,unit:"pro m\u00B2"},{title:"Wollteppich",price:20,unit:"pro m\u00B2"},{title:"Perser",price:25,unit:"pro m\u00B2"},{title:"Seide",price:30,unit:"pro m\u00B2"}] },{ id:"garten", name:"Gartenpflege", prices:[{title:"Rasenm\u00E4hen & Kantenpflege",price:45,unit:"pro Std."},{title:"Heckenschnitt",price:50,unit:"pro Std."}] },{ id:"gebaeude", name:"Geb\u00E4udereinigung", prices:[{title:"Treppenhausreinigung",price:42,unit:"pro Std."},{title:"Unterhaltsreinigung",price:38,unit:"pro Std."}] },{ id:"buero", name:"B\u00FCroreinigung", prices:[{title:"B\u00FCro-Unterhaltsreinigung",price:39,unit:"pro Std."}] },{ id:"fenster", name:"Fensterreinigung", prices:[{title:"Fenster & Rahmen",price:6,unit:"pro Stk."}] },{ id:"entruempelung", name:"Entr\u00FCmpelung", prices:[{title:"Wohnungs-/Kellerentr\u00FCmpelung",price:350,unit:"Pauschal"}] }];
  }
  function getServiceShortLabel(svcId, fullName, lang){ var t = CS_I18N[lang || "de"] || CS_I18N.de; var hit = t.svcShort && t.svcShort[String(svcId || "").toLowerCase()]; return hit || String(fullName || svcId || "").split(/[\s&/]+/)[0].slice(0, 10); }
  function getBridge(idx){ var br = window.__cgV198CarpetBridge; var carpets = br ? br.getCarpets() : [{idx:0,rawTitle:"Maschinenteppich",title:"Maschinenteppich",basePrice:10},{idx:1,rawTitle:"Shaggy",title:"Shaggy",basePrice:12},{idx:2,rawTitle:"Wollteppich",title:"Wolle",basePrice:20},{idx:3,rawTitle:"Perser",title:"Perser",basePrice:25},{idx:4,rawTitle:"Seide",title:"Seide",basePrice:30}]; var tariff = br ? br.getTariff() : {id:"basic",name:"Basic",factor:1}, tariffs = br ? br.getTariffs() : [tariff], item = carpets[idx] || carpets[0]; return { carpets: carpets, tariff: tariff, tariffs: tariffs, item: item, unitPrice: Number(item.basePrice || 10) * Number(tariff.factor || 1) }; }
  function getLogoImgUrl(){ return (CG_EMBEDDED_LOGO_URL && CG_EMBEDDED_LOGO_URL.indexOf("data:image/") === 0) ? CG_EMBEDDED_LOGO_URL : "./assets/logo.png?v=427"; }

  /* 5) 360-GRAD DREHBARE 3D-PROJEKTIONS-ENGINE (6 FORMEN) */
  function buildOrbit3DSvg(kind, shape, lenM, widM, showGrid, yawDeg, pitchDeg, uid){
    var lang = getLang(), dark = isDark();
    var L = Math.max(0.4, Math.min(20, Number(lenM) || 2.5)), W = isSingleDimShape(shape) ? (shape === "semi" ? L / 2 : L) : Math.max(0.4, Math.min(20, Number(widM) || 1.8));
    var area = calcArea(shape, L, W), lineCol = dark ? "#e8c474" : "#c81e2b", pillBg = dark ? "#1e293b" : "#0f172a", pillTxt = dark ? "#fde68a" : "#ffffff", shCol = dark ? "rgba(0,0,0,0.52)" : "rgba(15,23,42,0.16)";
    var maxSide = Math.max(L, W, 1), zoomGrow = 0.78 + 0.24 * Math.min(1, Math.sqrt(area) / 3.6), unitPx = (228 * zoomGrow) / maxSide;
    var halfL = Math.max(36, (L * unitPx) / 2), halfW = Math.max(26, (W * unitPx) / 2);
    var palettes = { standard:{g1:"#e8eff7",g2:"#cbd6e4",g3:"#aebfd4",sA:"#64748b",sB:"#475569",stroke:"#334155",thick:9}, shaggy:{g1:"#fefaf2",g2:"#f2e4cc",g3:"#e2cca8",sA:"#bfa37c",sB:"#9d805c",stroke:"#866a48",thick:17}, wolle:{g1:"#f7efe3",g2:"#e7d8bf",g3:"#d4be9d",sA:"#9e825f",sB:"#7d6446",stroke:"#685137",thick:12}, perser:{g1:"#b61d2b",g2:"#8d131f",g3:"#680b15",sA:"#520b13",sB:"#39060c",stroke:"#35060b",thick:10}, seide:{g1:"#263858",g2:"#1d2b45",g3:"#191642",sA:"#b88c32",sB:"#87631d",stroke:"#d4a84e",thick:8} };
    var pal = palettes[kind] || palettes.standard, th = pal.thick;
    var yaw = (Number(yawDeg) || 0) * Math.PI / 180, pitch = Math.max(20, Math.min(74, Number(pitchDeg) || 52)) * Math.PI / 180;
    var cyaw = Math.cos(yaw), syaw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), CX = 240, CY = 158;
    function proj(x, y, z){ var rx = x * cyaw - y * syaw, ry = x * syaw + y * cyaw, sy2 = ry * cp - z * sp, depth = ry * sp + z * cp, persp = 760 / (760 - depth * 0.42); return { x: CX + rx * persp, y: CY + sy2 * persp, d: depth }; }
    function ptsStr(arr){ return arr.map(function(p){ return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" "); }
    function line3(a, b, col, w, dash){ return "<line x1=\"" + a.x.toFixed(1) + "\" y1=\"" + a.y.toFixed(1) + "\" x2=\"" + b.x.toFixed(1) + "\" y2=\"" + b.y.toFixed(1) + "\" stroke=\"" + col + "\" stroke-width=\"" + w + "\"" + (dash ? (" stroke-dasharray=\"" + dash + "\"") : "") + " stroke-linecap=\"round\"/>"; }
    function badge(x, y, txt, bg, fg, brd){ var w = Math.max(76, txt.length * 7.4 + 18), bx = Math.max(8, Math.min(472 - w, x - w / 2)), by = Math.max(8, Math.min(286, y - 12)); return "<rect x=\"" + bx.toFixed(1) + "\" y=\"" + by.toFixed(1) + "\" width=\"" + w.toFixed(1) + "\" height=\"24\" rx=\"12\" fill=\"" + bg + "\" stroke=\"" + brd + "\" stroke-width=\"1.4\"/><text x=\"" + (bx + w / 2).toFixed(1) + "\" y=\"" + (by + 16).toFixed(1) + "\" text-anchor=\"middle\" font-size=\"11.2\" font-weight=\"800\" fill=\"" + fg + "\">" + txt + "</text>"; }
    var localPts = [];
    if (shape === "round" || shape === "oval") { for (var i = 0; i < 48; i++) { var a = (i / 48) * Math.PI * 2; localPts.push({ x: Math.cos(a) * halfL, y: Math.sin(a) * halfW }); } }
    else if (shape === "octagon") { var ro = halfL / Math.cos(Math.PI / 8); for (var io = 0; io < 8; io++) { var ao = Math.PI / 8 + io * (Math.PI / 4); localPts.push({ x: Math.cos(ao) * ro, y: Math.sin(ao) * ro }); } }
    else if (shape === "hexagon") { var rh = halfL / Math.cos(Math.PI / 6); for (var ih = 0; ih < 6; ih++) { var ah = ih * (Math.PI / 3); localPts.push({ x: Math.cos(ah) * rh, y: Math.sin(ah) * rh }); } }
    else if (shape === "semi") { var rs = halfL, yBase = rs / 2; for (var is2 = 0; is2 <= 28; is2++) { var as = Math.PI + (is2 / 28) * Math.PI; localPts.push({ x: Math.cos(as) * rs, y: yBase + Math.sin(as) * rs }); } }
    else { localPts = [{x:-halfL,y:-halfW},{x:halfL,y:-halfW},{x:halfL,y:halfW},{x:-halfL,y:halfW}]; }
    var topPts = localPts.map(function(p){ return proj(p.x, p.y, th); }), botPts = localPts.map(function(p){ return proj(p.x, p.y, 0); }), shPts = localPts.map(function(p){ return proj(p.x + 7, p.y + 10, -2); });
    var gradId = "cgO3G_" + uid, clipId = "cgO3C_" + uid;
    var defs = "<linearGradient id=\"" + gradId + "\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"" + pal.g1 + "\"/><stop offset=\"50%\" stop-color=\"" + pal.g2 + "\"/><stop offset=\"100%\" stop-color=\"" + pal.g3 + "\"/></linearGradient><clipPath id=\"" + clipId + "\"><polygon points=\"" + ptsStr(topPts) + "\"/></clipPath>";
    var shadowSvg = "<polygon points=\"" + ptsStr(shPts) + "\" fill=\"" + shCol + "\"/>", fringeSvg = "";
    if (kind === "perser" || kind === "wolle") {
      var fC = kind === "perser" ? "#f5ebd6" : "#d9c6a5";
      if (shape === "rect") { var fN = kind === "perser" ? 13 : 9; for (var fn = 1; fn < fN; fn++) { var fv = -halfW + (2 * halfW * fn / fN); fringeSvg += line3(proj(-halfL, fv, 2), proj(-halfL - 11, fv, 0), fC, kind === "perser" ? 1.9 : 2.8, "") + line3(proj(halfL, fv, 2), proj(halfL + 11, fv, 0), fC, kind === "perser" ? 1.9 : 2.8, ""); } }
      else { var stepF = localPts.length > 20 ? 2 : 1; for (var fi = 0; fi < localPts.length; fi += stepF) { var p1 = localPts[fi], p2 = localPts[(fi + 1) % localPts.length], mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2, edx = p2.x - p1.x, edy = p2.y - p1.y, elen = Math.hypot(edx, edy) || 1; fringeSvg += line3(proj(mx, my, 2), proj(mx + (edy / elen) * 9, my + (-edx / elen) * 9, 0), fC, 1.9, ""); } }
    }
    var segs = [];
    for (var s = 0; s < localPts.length; s++) {
      var sn = (s + 1) % localPts.length, lp1 = localPts[s], lp2 = localPts[sn], dx = lp2.x - lp1.x, dy = lp2.y - lp1.y, lenE = Math.hypot(dx, dy) || 1, nx = dy / lenE, ny = -dx / lenE;
      if ((nx * syaw + ny * cyaw) > -0.02) { var shade = (nx * cyaw - ny * syaw) > 0 ? pal.sA : pal.sB; segs.push({ d: (botPts[s].d + botPts[sn].d) / 2, svg: "<polygon points=\"" + ptsStr([topPts[s], topPts[sn], botPts[sn], botPts[s]]) + "\" fill=\"" + shade + "\" stroke=\"" + (localPts.length > 16 ? shade : pal.stroke) + "\" stroke-width=\"" + (localPts.length > 16 ? "0.7" : "1.5") + "\" stroke-linejoin=\"round\"/>" }); }
    }
    segs.sort(function(a, b){ return a.d - b.d; });
    var wallsSvg = segs.map(function(x){ return x.svg; }).join(""), topSvg = "<polygon points=\"" + ptsStr(topPts) + "\" fill=\"url(#" + gradId + ")\" stroke=\"" + pal.stroke + "\" stroke-width=\"2.1\" stroke-linejoin=\"round\"/>";
    function scaledPoly(f){ return ptsStr(localPts.map(function(p){ return proj(p.x * f, p.y * f, th); })); }
    function uvP(u, v){ return proj((-1 + 2 * u) * halfL, (-1 + 2 * v) * halfW, th); }
    var patSvg = "";
    if (kind === "perser") {
      patSvg += "<polygon points=\"" + scaledPoly(0.86) + "\" fill=\"none\" stroke=\"#1a2744\" stroke-width=\"5.5\"/><polygon points=\"" + scaledPoly(0.86) + "\" fill=\"none\" stroke=\"#e5be67\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polygon points=\"" + scaledPoly(0.74) + "\" fill=\"none\" stroke=\"#e5be67\" stroke-width=\"1.4\"/>";
      var mcy = shape === "semi" ? halfL * 0.08 : 0;
      patSvg += "<polygon points=\"" + ptsStr([proj(0, mcy - halfW * 0.45, th), proj(halfL * 0.44, mcy, th), proj(0, mcy + halfW * 0.45, th), proj(-halfL * 0.44, mcy, th)]) + "\" fill=\"#1a2744\" stroke=\"#e5be67\" stroke-width=\"1.9\"/><polygon points=\"" + ptsStr([proj(0, mcy - halfW * 0.24, th), proj(halfL * 0.24, mcy, th), proj(0, mcy + halfW * 0.24, th), proj(-halfL * 0.24, mcy, th)]) + "\" fill=\"#e5be67\"/>";
    } else if (kind === "shaggy") {
      for (var sv = 0.12; sv <= 0.88; sv += 0.19) { for (var su = 0.09; su <= 0.91; su += 0.14) { var pT = uvP(su + ((Math.round(sv * 10) % 2) ? 0.04 : 0), sv); patSvg += "<path d=\"M " + (pT.x - 4.5).toFixed(1) + " " + (pT.y + 1.5).toFixed(1) + " Q " + (pT.x - 1).toFixed(1) + " " + (pT.y - 6.5).toFixed(1) + " " + pT.x.toFixed(1) + " " + (pT.y + 0.5).toFixed(1) + " Q " + (pT.x + 3).toFixed(1) + " " + (pT.y - 5.5).toFixed(1) + " " + (pT.x + 5.5).toFixed(1) + " " + (pT.y + 1.5).toFixed(1) + "\" fill=\"none\" stroke=\"#bfa47e\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>"; } }
    } else if (kind === "wolle") {
      patSvg += "<polygon points=\"" + scaledPoly(0.88) + "\" fill=\"none\" stroke=\"#9c8364\" stroke-width=\"1.5\" stroke-dasharray=\"5 3\"/>";
      for (var wr = 0; wr < 2; wr++) { for (var wc = 0; wc < 3; wc++) { var u0 = 0.14 + wc * 0.24, u1 = u0 + 0.22, v0 = 0.16 + wr * 0.34, v1 = v0 + 0.30; patSvg += "<polygon points=\"" + ptsStr([uvP((u0+u1)/2, v0), uvP(u1, (v0+v1)/2), uvP((u0+u1)/2, v1), uvP(u0, (v0+v1)/2)]) + "\" fill=\"none\" stroke=\"#755c42\" stroke-width=\"1.7\" opacity=\"0.80\"/>"; } }
    } else if (kind === "seide") {
      patSvg += "<polygon points=\"" + scaledPoly(0.90) + "\" fill=\"none\" stroke=\"rgba(253,230,138,0.52)\" stroke-width=\"1.3\"/>";
      var sa = uvP(0.02, 0.68), sb = uvP(0.45, 0.20), sc = uvP(0.98, 0.60);
      patSvg += "<path d=\"M " + sa.x.toFixed(1) + " " + sa.y.toFixed(1) + " Q " + sb.x.toFixed(1) + " " + sb.y.toFixed(1) + " " + sc.x.toFixed(1) + " " + sc.y.toFixed(1) + "\" fill=\"none\" stroke=\"#fde68a\" stroke-width=\"2.3\" opacity=\"0.86\"/><polygon points=\"" + ptsStr([uvP(0.18,0.0), uvP(0.36,0.0), uvP(0.16,1.0), uvP(0.0,1.0)]) + "\" fill=\"rgba(255,255,255,0.13)\"/>";
    } else {
      patSvg += "<polygon points=\"" + scaledPoly(0.88) + "\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.4\" opacity=\"0.55\"/><polygon points=\"" + scaledPoly(0.72) + "\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.1\" opacity=\"0.42\"/><polygon points=\"" + scaledPoly(0.42) + "\" fill=\"rgba(255,255,255,0.34)\" stroke=\"#475569\" stroke-width=\"1.2\" opacity=\"0.72\"/>";
    }
    var gridSvg = "";
    if (showGrid) {
      var gCR = (kind === "perser" || kind === "seide") ? "rgba(255,255,255,0.40)" : "rgba(15,23,42,0.20)", spanX = (shape === "hexagon") ? (L / Math.cos(Math.PI / 6)) : L, pxPerM = (halfL * 2) / L;
      for (var gxR = 1; gxR < spanX && gxR < 16; gxR++) { var lx = -halfL + gxR * pxPerM; gridSvg += line3(proj(lx, -halfW * 1.15, th), proj(lx, halfW * 1.15, th), gCR, 1.1, "4 3"); }
      for (var gyR = 1; gyR < W && gyR < 16; gyR++) { var ly = -halfW + gyR * ((halfW * 2) / W); gridSvg += line3(proj(-halfL * 1.2, ly, th), proj(halfL * 1.2, ly, th), gCR, 1.1, "4 3"); }
      if (shape === "rect" && L >= 1 && W >= 1) { gridSvg += "<polygon points=\"" + ptsStr([uvP(0,0), uvP(1/L,0), uvP(1/L,1/W), uvP(0,1/W)]) + "\" fill=\"rgba(232,196,116,0.28)\"/>"; var qC = uvP(0.5 / L, 0.5 / W); gridSvg += "<text x=\"" + qC.x.toFixed(1) + "\" y=\"" + (qC.y + 4).toFixed(1) + "\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"900\" fill=\"" + ((kind === "perser" || kind === "seide") ? "#fde68a" : "#0f172a") + "\">1 m\u00B2</text>"; }
    }
    var dimSvg = "", lenSide = (cyaw >= 0) ? -1 : 1, widSide = (syaw <= 0) ? 1 : -1;
    if (shape === "round" || shape === "octagon" || shape === "hexagon") {
      var dA = proj(-halfL, 0, th), dB = proj(halfL, 0, th), c0 = proj(0, 0, th), mOff = lenSide * (halfW + 24), mA = proj(-halfL, mOff, th), mB = proj(halfL, mOff, th), pfx = shape === "round" ? "\u00D8 " : "d = ";
      dimSvg += line3(dA, dB, lineCol, 1.8, "5 3") + "<circle cx=\"" + c0.x.toFixed(1) + "\" cy=\"" + c0.y.toFixed(1) + "\" r=\"3.2\" fill=\"" + lineCol + "\"/>" + line3(dA, mA, lineCol, 1.2, "3 2") + line3(dB, mB, lineCol, 1.2, "3 2") + line3(mA, mB, lineCol, 2.2, "") + badge((mA.x + mB.x) / 2, (mA.y + mB.y) / 2 - 4, pfx + fmtNum(L, lang) + " m", pillBg, pillTxt, lineCol) + badge(CX, 282, (shape === "round" ? "\u03C0 \u2192 " : "= ") + fmtNum(area, lang) + " m\u00B2", "rgba(232,196,116,0.24)", dark ? "#fde68a" : "#0f172a", "#d4a84e");
    } else if (shape === "semi") {
      var sbY = halfL / 2, sA = proj(-halfL, sbY, th), sB = proj(halfL, sbY, th), sA2 = proj(-halfL, sbY + 22, th), sB2 = proj(halfL, sbY + 22, th), rTop = proj(0, -halfL / 2, th), rCtr = proj(0, sbY, th);
      dimSvg += line3(rCtr, rTop, lineCol, 1.7, "5 3") + "<circle cx=\"" + rCtr.x.toFixed(1) + "\" cy=\"" + rCtr.y.toFixed(1) + "\" r=\"3.2\" fill=\"" + lineCol + "\"/>" + line3(sA, sA2, lineCol, 1.2, "3 2") + line3(sB, sB2, lineCol, 1.2, "3 2") + line3(sA2, sB2, lineCol, 2.2, "") + badge((sA2.x + sB2.x) / 2, (sA2.y + sB2.y) / 2 + 4, "\u00D8 " + fmtNum(L, lang) + " m", pillBg, pillTxt, lineCol) + badge((rCtr.x + rTop.x) / 2 + 28, (rCtr.y + rTop.y) / 2, "r = " + fmtNum(L / 2, lang) + " m", pillBg, pillTxt, lineCol) + badge(CX, 282, "\u00BD\u03C0r\u00B2 = " + fmtNum(area, lang) + " m\u00B2", "rgba(232,196,116,0.24)", dark ? "#fde68a" : "#0f172a", "#d4a84e");
    } else {
      var lY0 = (shape === "oval") ? 0 : (lenSide * halfW), lY1 = lenSide * (halfW + 24), lA = proj(-halfL, lY0, th), lB = proj(halfL, lY0, th), lA2 = proj(-halfL, lY1, th), lB2 = proj(halfL, lY1, th);
      var wX0 = (shape === "oval") ? 0 : (widSide * halfL), wX1 = widSide * (halfL + 26), wA = proj(wX0, -halfW, th), wB = proj(wX0, halfW, th), wA2 = proj(wX1, -halfW, th), wB2 = proj(wX1, halfW, th);
      if (shape === "oval") dimSvg += line3(lA, lB, lineCol, 1.6, "5 3") + line3(wA, wB, lineCol, 1.6, "5 3");
      var lLblTxt = (shape === "oval" ? "\u00D8\u2081 " : "L: ") + fmtNum(L, lang) + " m", wLblTxt = (shape === "oval" ? "\u00D8\u2082 " : "B: ") + fmtNum(W, lang) + " m";
      dimSvg += line3(lA, lA2, lineCol, 1.2, "3 2") + line3(lB, lB2, lineCol, 1.2, "3 2") + line3(lA2, lB2, lineCol, 2.2, "") + "<circle cx=\"" + lA2.x.toFixed(1) + "\" cy=\"" + lA2.y.toFixed(1) + "\" r=\"3\" fill=\"" + lineCol + "\"/><circle cx=\"" + lB2.x.toFixed(1) + "\" cy=\"" + lB2.y.toFixed(1) + "\" r=\"3\" fill=\"" + lineCol + "\"/>" + badge((lA2.x + lB2.x) / 2, (lA2.y + lB2.y) / 2 - 4, lLblTxt, pillBg, pillTxt, lineCol) + line3(wA, wA2, lineCol, 1.2, "3 2") + line3(wB, wB2, lineCol, 1.2, "3 2") + line3(wA2, wB2, lineCol, 2.2, "") + "<circle cx=\"" + wA2.x.toFixed(1) + "\" cy=\"" + wA2.y.toFixed(1) + "\" r=\"3\" fill=\"" + lineCol + "\"/><circle cx=\"" + wB2.x.toFixed(1) + "\" cy=\"" + wB2.y.toFixed(1) + "\" r=\"3\" fill=\"" + lineCol + "\"/>" + badge((wA2.x + wB2.x) / 2 + (widSide > 0 ? 10 : -10), (wA2.y + wB2.y) / 2, wLblTxt, pillBg, pillTxt, lineCol) + badge(CX, 282, (shape === "oval" ? "\u03C0 \u2192 " : "= ") + fmtNum(area, lang) + " m\u00B2", "rgba(232,196,116,0.24)", dark ? "#fde68a" : "#0f172a", "#d4a84e");
    }
    return "<svg viewBox=\"0 0 480 304\" role=\"img\" aria-label=\"3D Teppich\"><defs>" + defs + "</defs>" + shadowSvg + fringeSvg + wallsSvg + topSvg + "<g clip-path=\"url(#" + clipId + ")\">" + patSvg + gridSvg + "</g>" + dimSvg + "</svg>";
  }
  function wireOrbitDrag(stageEl, getAngles, setAngles, redraw){
    if (!stageEl || stageEl.dataset.orbitWired === "1") return;
    stageEl.dataset.orbitWired = "1";
    var dragging = false, sx = 0, sy = 0, sYaw = 0, sPitch = 0;
    stageEl.addEventListener("pointerdown", function(e){ dragging = true; sx = e.clientX; sy = e.clientY; var a = getAngles(); sYaw = a.yaw; sPitch = a.pitch; stageEl.classList.add("is-dragging"); try { stageEl.setPointerCapture(e.pointerId); } catch (_) {} });
    stageEl.addEventListener("pointermove", function(e){ if (!dragging) return; setAngles((sYaw + (e.clientX - sx) * 0.65) % 360, Math.max(22, Math.min(72, sPitch - (e.clientY - sy) * 0.35))); redraw(); });
    var stop = function(){ dragging = false; stageEl.classList.remove("is-dragging"); };
    stageEl.addEventListener("pointerup", stop); stageEl.addEventListener("pointercancel", stop);
    stageEl.addEventListener("dblclick", function(){ setAngles(DEFAULT_YAW, DEFAULT_PITCH); redraw(); });
  }
  function buildFormulaEqHtml(shape, L, W, area, unitPrice, exSum, lang){
    var eq = shape === "round" ? ("<span class=\"cg-cs-pill-val\">\u03C0</span><span>\u00D7</span><span class=\"cg-cs-pill-val\">(" + fmtNum(L/2,lang) + " m)\u00B2</span>") : (shape === "oval" ? ("<span class=\"cg-cs-pill-val\">\u03C0</span><span>\u00D7</span><span class=\"cg-cs-pill-val\">" + fmtNum(L/2,lang) + "</span><span>\u00D7</span><span class=\"cg-cs-pill-val\">" + fmtNum(W/2,lang) + "</span>") : (shape === "octagon" ? ("<span class=\"cg-cs-pill-val\">0,8284</span><span>\u00D7</span><span class=\"cg-cs-pill-val\">(" + fmtNum(L,lang) + " m)\u00B2</span>") : (shape === "semi" ? ("<span class=\"cg-cs-pill-val\">\u00BD \u03C0</span><span>\u00D7</span><span class=\"cg-cs-pill-val\">(" + fmtNum(L/2,lang) + " m)\u00B2</span>") : (shape === "hexagon" ? ("<span class=\"cg-cs-pill-val\">0,8660</span><span>\u00D7</span><span class=\"cg-cs-pill-val\">(" + fmtNum(L,lang) + " m)\u00B2</span>") : ("<span class=\"cg-cs-pill-val\">" + fmtNum(L,lang) + " m</span><span>\u00D7</span><span class=\"cg-cs-pill-val\">" + fmtNum(W,lang) + " m</span>")))));
    eq += "<span>=</span><span class=\"cg-cs-pill-val is-area\">" + fmtNum(area,lang) + " m\u00B2</span><span>\u00D7</span><span class=\"cg-cs-pill-val\">" + fmtMoney(unitPrice, lang) + "/m\u00B2</span>";
    if (exSum > 0) eq += "<span>+</span><span class=\"cg-cs-pill-val\">" + fmtMoney(exSum, lang) + "</span>";
    return eq;
  }

  /* 6) KUNDEN 3D-MODAL */
  var csState = { idx: 0, shape: "rect", len: 2.5, wid: 1.8, showGrid: true, yaw: DEFAULT_YAW, pitch: DEFAULT_PITCH, extras: {} };
  function redrawCustomer3D(){ var st = document.getElementById("cgCsModalStage"); if (!st) return; var data = getBridge(csState.idx), kind = detectKind(data.item.rawTitle || data.item.title, csState.idx); st.innerHTML = buildOrbit3DSvg(kind, csState.shape, csState.len, csState.wid, csState.showGrid, csState.yaw, csState.pitch, "cust"); }
  function ensureCustomerModal(){
    if (document.getElementById("cgCarpetSketchModal")) return;
    var ov = document.createElement("div"); ov.id = "cgCarpetSketchModal"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    ov.innerHTML = "<div class=\"cg-cs-card\"><div class=\"cg-modal-fixed-top\"><div class=\"cg-cs-head\"><div class=\"cg-cs-head-txt\"><div class=\"cg-cs-kicker\" id=\"cgCsKicker\"></div><h3 class=\"cg-cs-title\" id=\"cgCsTitle\"></h3><p class=\"cg-cs-sub\" id=\"cgCsSub\"></p></div><button type=\"button\" class=\"cg-cs-close\" id=\"cgCsClose\" aria-label=\"Schlie\u00DFen\">\u2715</button></div><div class=\"cg-cs-pills-bar is-types\" id=\"cgCsTypePills\"></div><div class=\"cg-cs-pills-bar is-shapes\" id=\"cgCsShapeRow\"></div><div class=\"cg-cs-pills-bar is-tariffs\" id=\"cgCsTariffRow\"></div></div><div class=\"cg-modal-scroll-body\"><div class=\"cg-cs-body\"><div class=\"cg-cs-stage-wrap\"><div class=\"cg-cs-stage-top\"><span class=\"cg-cs-kind-badge\" id=\"cgCsKindBadge\"></span><div class=\"cg-cs-stage-tools\"><label class=\"cg-cs-grid-toggle\"><input type=\"checkbox\" id=\"cgCsGridChk\" checked> <span id=\"cgCsGridLbl\"></span></label><button type=\"button\" class=\"cg-3d-reset-btn\" id=\"cgCsReset3D\"></button></div></div><div class=\"cg-3d-stage\" id=\"cgCsModalStage\"></div><div class=\"cg-3d-drag-hint\" id=\"cgCsDragHint\"></div><div class=\"cg-cs-tip\" id=\"cgCsTip\"></div></div><div class=\"cg-cs-controls\"><div class=\"cg-cs-dim-card\"><div class=\"cg-cs-input-row\" id=\"cgCsInputRow\"><div class=\"cg-cs-f\"><label for=\"cgCsLenNum\" id=\"cgCsLenLbl\"></label><input type=\"number\" id=\"cgCsLenNum\" min=\"0.4\" max=\"15\" step=\"0.1\" value=\"2.5\"><input type=\"range\" id=\"cgCsLenRng\" min=\"0.5\" max=\"8\" step=\"0.1\" value=\"2.5\"></div><div class=\"cg-cs-f\" id=\"cgCsWidCol\"><label for=\"cgCsWidNum\" id=\"cgCsWidLbl\"></label><input type=\"number\" id=\"cgCsWidNum\" min=\"0.4\" max=\"15\" step=\"0.1\" value=\"1.8\"><input type=\"range\" id=\"cgCsWidRng\" min=\"0.5\" max=\"6\" step=\"0.1\" value=\"1.8\"></div></div><div><div style=\"font-size:10.2px;font-weight:800;opacity:0.75;margin-bottom:3px\" id=\"cgCsPresetsLbl\"></div><div class=\"cg-cs-presets\" id=\"cgCsPresets\"></div></div></div><div class=\"cg-cs-dim-card\"><div style=\"font-size:10.4px;font-weight:800\" id=\"cgCsExtrasLbl\"></div><div class=\"cg-cs-extras-grid\" id=\"cgCsExtrasGrid\"></div></div><div class=\"cg-cs-math-box\"><div class=\"cg-cs-math-lbl\" id=\"cgCsMathLbl\"></div><div class=\"cg-cs-math-eq\" id=\"cgCsMathEq\"></div><div class=\"cg-cs-total-row\"><span class=\"cg-cs-total-lbl\" id=\"cgCsEstLbl\"></span><span class=\"cg-cs-total-price\" id=\"cgCsTotalPrice\"></span></div></div><a class=\"cg-cs-act-wa\" id=\"cgCsWaBtn\" target=\"_blank\" rel=\"noopener\"></a></div></div></div></div>";
    document.body.appendChild(ov);
    ov.addEventListener("click", function(e){ if (e.target === ov) closeCustomerModal(); });
    document.getElementById("cgCsClose").addEventListener("click", closeCustomerModal);
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && ov.classList.contains("is-open")) closeCustomerModal(); });
    document.getElementById("cgCsReset3D").addEventListener("click", function(){ csState.yaw = DEFAULT_YAW; csState.pitch = DEFAULT_PITCH; redrawCustomer3D(); });
    wireOrbitDrag(document.getElementById("cgCsModalStage"), function(){ return { yaw: csState.yaw, pitch: csState.pitch }; }, function(y, p){ csState.yaw = y; csState.pitch = p; }, redrawCustomer3D);
    function bindPair(nId, rId, k){ var n = document.getElementById(nId), r = document.getElementById(rId); n.addEventListener("input", function(){ var v = Math.max(0.4, Math.min(20, parseFloat(n.value) || 0.5)); csState[k] = v; r.value = String(Math.min(Number(r.max), Math.max(Number(r.min), v))); renderCustomerModal(); }); r.addEventListener("input", function(){ var v = parseFloat(r.value) || 1; csState[k] = v; n.value = String(v); renderCustomerModal(); }); }
    bindPair("cgCsLenNum", "cgCsLenRng", "len"); bindPair("cgCsWidNum", "cgCsWidRng", "wid");
    document.getElementById("cgCsGridChk").addEventListener("change", function(e){ csState.showGrid = !!e.target.checked; redrawCustomer3D(); });
  }
  function renderCustomerModal(){
    ensureCustomerModal();
    var lang = getLang(), t = CS_I18N[lang], data = getBridge(csState.idx), kind = detectKind(data.item.rawTitle || data.item.title, csState.idx);
    var single = isSingleDimShape(csState.shape), L = csState.len, W = csState.wid, area = calcArea(csState.shape, L, W), exSum = 0, exNames = [];
    t.extras.forEach(function(ex){ if (csState.extras[ex.id]) { exSum += ex.price; exNames.push(ex.label + " +" + ex.price + " \u20AC"); } });
    var total = area * data.unitPrice + exSum;
    document.getElementById("cgCsKicker").textContent = t.kicker; document.getElementById("cgCsTitle").textContent = t.title; document.getElementById("cgCsSub").textContent = t.sub;
    document.getElementById("cgCsGridLbl").textContent = t.gridLbl; document.getElementById("cgCsReset3D").textContent = t.reset3d; document.getElementById("cgCsDragHint").textContent = t.dragHint;
    document.getElementById("cgCsPresetsLbl").textContent = t.presetsLbl; document.getElementById("cgCsExtrasLbl").textContent = t.extrasLbl;
    document.getElementById("cgCsMathLbl").textContent = t.mathLbl + " \u00B7 " + data.tariff.name; document.getElementById("cgCsEstLbl").textContent = t.estTotal; document.getElementById("cgCsWaBtn").textContent = t.waBtn;
    document.getElementById("cgCsKindBadge").textContent = shortTypeName(csState.idx, data.item.title, lang) + " \u00B7 " + fmtMoney(data.unitPrice, lang) + "/m\u00B2";
    document.getElementById("cgCsTip").textContent = t.tips[(csState.shape === "rect" && hasFringeKind(kind)) ? "rectFringe" : csState.shape] || t.tips.rect;
    var rowEl = document.getElementById("cgCsInputRow"), widCol = document.getElementById("cgCsWidCol");
    if (single) { document.getElementById("cgCsLenLbl").textContent = csState.shape === "round" ? t.diaLbl : (csState.shape === "semi" ? t.semiLbl : t.flatLbl); widCol.style.display = "none"; rowEl.classList.add("is-single"); }
    else { document.getElementById("cgCsLenLbl").textContent = csState.shape === "oval" ? t.dia1Lbl : t.lenLbl; document.getElementById("cgCsWidLbl").textContent = csState.shape === "oval" ? t.dia2Lbl : t.widLbl; widCol.style.display = ""; rowEl.classList.remove("is-single"); }
    var tpEl = document.getElementById("cgCsTypePills"); tpEl.innerHTML = data.carpets.map(function(c){ return "<button type=\"button\" class=\"cg-cs-tpill " + (c.idx === csState.idx ? "is-active" : "") + "\" data-csp=\"" + c.idx + "\">" + shortTypeName(c.idx, c.title, lang) + "</button>"; }).join("");
    tpEl.querySelectorAll("[data-csp]").forEach(function(b){ b.addEventListener("click", function(){ csState.idx = Number(b.getAttribute("data-csp") || 0); renderCustomerModal(); }); });
    var shEl = document.getElementById("cgCsShapeRow"); shEl.innerHTML = SHAPE_KEYS.map(function(sh){ return shapePillHtml(sh, csState.shape === sh, "data-cssh", lang); }).join("");
    shEl.querySelectorAll("[data-cssh]").forEach(function(b){ b.addEventListener("click", function(){ csState.shape = b.getAttribute("data-cssh") || "rect"; renderCustomerModal(); }); });
    var trEl = document.getElementById("cgCsTariffRow"); trEl.innerHTML = data.tariffs.map(function(tr){ return "<button type=\"button\" class=\"cg-cs-trpill " + (tr.active ? "is-active" : "") + "\" data-cstr=\"" + tr.id + "\">" + tr.name + "</button>"; }).join("");
    trEl.querySelectorAll("[data-cstr]").forEach(function(b){ b.addEventListener("click", function(){ if (window.__cgV198CarpetBridge) window.__cgV198CarpetBridge.setTariff(b.getAttribute("data-cstr")); renderCustomerModal(); }); });
    var preArr = single ? PRE_SINGLE : (csState.shape === "oval" ? PRE_OVAL : PRE_RECT), preLbls = single ? t.pSingle : (csState.shape === "oval" ? t.pOval : t.pRect);
    var preEl = document.getElementById("cgCsPresets"); preEl.classList.toggle("is-4", preArr.length === 4);
    preEl.innerHTML = preArr.map(function(pr, i){ return "<button type=\"button\" class=\"cg-cs-preset\" data-cspre=\"" + i + "\">" + (preLbls[i] || (pr[0] + "\u00D7" + pr[1])) + "</button>"; }).join("");
    preEl.querySelectorAll("[data-cspre]").forEach(function(b){ b.addEventListener("click", function(){ var pr = preArr[Number(b.getAttribute("data-cspre") || 0)]; if (!pr) return; csState.len = pr[0]; csState.wid = pr[1]; document.getElementById("cgCsLenNum").value = String(pr[0]); document.getElementById("cgCsLenRng").value = String(Math.min(8, pr[0])); document.getElementById("cgCsWidNum").value = String(pr[1]); document.getElementById("cgCsWidRng").value = String(Math.min(6, pr[1])); renderCustomerModal(); }); });
    var exEl = document.getElementById("cgCsExtrasGrid"); exEl.innerHTML = t.extras.map(function(ex){ var ch = !!csState.extras[ex.id]; return "<label class=\"cg-cs-ex-item " + (ch ? "is-checked" : "") + "\"><span class=\"cg-cs-ex-left\"><input type=\"checkbox\" data-csex=\"" + ex.id + "\" " + (ch ? "checked" : "") + "><span>" + ex.label + "</span></span><strong>+" + ex.price + " \u20AC</strong></label>"; }).join("");
    exEl.querySelectorAll("[data-csex]").forEach(function(chk){ chk.addEventListener("change", function(){ csState.extras[chk.getAttribute("data-csex")] = !!chk.checked; renderCustomerModal(); }); });
    redrawCustomer3D();
    document.getElementById("cgCsMathEq").innerHTML = buildFormulaEqHtml(csState.shape, L, W, area, data.unitPrice, exSum, lang);
    document.getElementById("cgCsTotalPrice").textContent = fmtMoney(total, lang);
    var waText = t.waTpl.replace("{type}", shortTypeName(csState.idx, data.item.title, lang)).replace("{shapeDims}", formatShapeDims(csState.shape, L, W, lang)).replace("{area}", fmtNum(area, lang)).replace("{tariff}", data.tariff.name).replace("{extras}", exNames.length ? ("\n\u2795 *Extras:* _" + exNames.join(", ") + "_") : "").replace("{price}", fmtMoney(total, lang));
    document.getElementById("cgCsWaBtn").href = (window.__cgV198CarpetBridge && window.__cgV198CarpetBridge.waHref) ? window.__cgV198CarpetBridge.waHref(waText) : ("https://api.whatsapp.com/send?phone=4917687450322&text=" + encodeURIComponent(waText));
  }
  function closeCustomerModal(){ var ov = document.getElementById("cgCarpetSketchModal"); if (ov) ov.classList.remove("is-open"); unlockPageScroll(); }
  window.cgOpenCarpetSketchModal = function(carpetIdx){ ensureCustomerModal(); csState.idx = (typeof carpetIdx === "number" && !isNaN(carpetIdx)) ? carpetIdx : 0; document.getElementById("cgCsLenNum").value = String(csState.len); document.getElementById("cgCsLenRng").value = String(Math.min(8, Math.max(0.5, csState.len))); document.getElementById("cgCsWidNum").value = String(csState.wid); document.getElementById("cgCsWidRng").value = String(Math.min(6, Math.max(0.5, csState.wid))); renderCustomerModal(); document.getElementById("cgCarpetSketchModal").classList.add("is-open"); document.body.style.overflow = "hidden"; };
  /* 7) MULTI-KUNDEN MITARBEITER-SUITE (BIS 10 FARBIGE KUNDEN + ALLE LEISTUNGEN + OSM + PNG) */
  function makeBlankDraft(svcId){
    var sid = svcId || "teppich", d = { svcId: sid, typeIdx: 0, shape: "rect", len: 2.5, wid: 1.8, qty: 1, customRate: "", inclFringe: false, extras: {}, customExtraEur: 0, note: "", itemTitle: "", unit: "Std.", svcQty: 2, svcPrice: 45 };
    if (sid !== "teppich") {
      var svc = getAllServicesList().find(function(s){ return s.id === sid; });
      if (svc && svc.prices && svc.prices[0]) { var p0 = svc.prices[0]; d.itemTitle = p0.title || svc.name; d.svcPrice = Number(p0.price || 0) > 0 ? Number(p0.price) : 45; d.unit = /m\u00B2/i.test(p0.unit || "") ? "m\u00B2" : (/pauschal/i.test(p0.unit || "") ? "Pauschal" : (/stk|st\u00FCck/i.test(p0.unit || "") ? "Stk." : "Std.")); if (d.unit === "Pauschal") d.svcQty = 1; }
    }
    return d;
  }
  /* === CG_V446_PRO_HELPERS_START === */
  var DAILY_SLOT_TARGET_449 = 15;
  function getDayKey446(offsetDays){
    var d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function shiftDayKey449(isoDay, deltaDays){
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDay || ""));
    var d = m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date();
    d.setDate(d.getDate() + (Number(deltaDays) || 0));
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function formatDayShort449(isoDay, lg){
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDay || ""));
    if (!m) return String(isoDay || "");
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    var wds = lg === "tr" ? ["Paz","Pzt","Sal","\u00C7ar","Per","Cum","Cmt"] : (lg === "en" ? ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] : ["So","Mo","Di","Mi","Do","Fr","Sa"]);
    return wds[d.getDay()] + ", " + m[3] + "." + m[2] + ".";
  }
  function normalizeSession446(s){
    if (!s || typeof s !== "object") return s;
    if (!s.dayKey || !/^\d{4}-\d{2}-\d{2}$/.test(s.dayKey)) s.dayKey = getDayKey446(0);
    if (typeof s.archived !== "boolean") s.archived = false;
    if (typeof s.pinnedFav !== "boolean") s.pinnedFav = false;
    if (!s.status || (s.status !== "open" && s.status !== "sent" && s.status !== "done")) s.status = "open";
    if (typeof s.sentWa !== "boolean") s.sentWa = false;
    if (typeof s.sentPng !== "boolean") s.sentPng = false;
    if (typeof s.hasAppt !== "boolean") s.hasAppt = false;
    if (!s.createdAt) s.createdAt = Date.now();
    return s;
  }
  var dockUi446 = {
    viewMode: "day",
    selectedDate: getDayKey446(0),
    day: "today",
    dept: "all",
    query: "",
    page: 0,
    modalQuery: "",
    modalPage: 0,
    _manualModalBlock: false
  };
  var DOCK_PRO_I18N_446 = {
    de: {
      today: "Heute", tomorrow: "Morgen", yesterday: "Gestern", all: "Alle Tage", allShort: "Alle", archive: "Archiv",
      deptAll: "Alle", deptTeppich: "Teppich", deptPolster: "Polster", deptOther: "Sonst.", deptPin: "Pins",
      searchPh: "Suchen: Name, Tel., PLZ...",
      blockLbl: "Block", emptyDay: "F\u00FCr diesen Tag noch keine Termine \u2013 tippe + Kunde",
      emptyFilter: "Kein Kunde in dieser Auswahl",
      archDoneBtn: "Erledigte archivieren", unarchTip: "Aus Archiv holen",
      stOpen: "Offen / R\u00FCckruf", stSent: "Angebot raus", stDone: "Best\u00E4tigt / Fix",
      pinFavTip: "Block\u00FCbergreifend anpinnen & nach vorn holen",
      sumOffers: "Angebote", sumFix: "fix", sumDoneArch: "archiviert",
      dayPickTip: "Termin-Tag ausw\u00E4hlen (mind. 15 Termine/Tag)",
      moveCustDayTip: "Aktiven Kunden auf anderes Datum verschieben",
      slotsDayLbl: "Termine", dayFullTag: "15+ aktiv"
    },
    tr: {
      today: "Bug\u00FCn", tomorrow: "Yar\u0131n", yesterday: "D\u00FCn", all: "T\u00FCm G\u00FCnler", allShort: "T\u00FCm\u00FC", archive: "Ar\u015Fiv",
      deptAll: "T\u00FCm\u00FC", deptTeppich: "Hal\u0131", deptPolster: "Koltuk", deptOther: "Di\u011Fer", deptPin: "Pin",
      searchPh: "Ara: \u0130sim, Tel, PLZ...",
      blockLbl: "Etap", emptyDay: "Bu g\u00FCn i\u00E7in hen\u00FCz randevu yok \u2013 + M\u00FC\u015Fteri",
      emptyFilter: "Bu filtrede m\u00FC\u015Fteri yok",
      archDoneBtn: "Bitenleri ar\u015Fivle", unarchTip: "Ar\u015Fivden \u00E7\u0131kar",
      stOpen: "A\u00E7\u0131k / Geri ara", stSent: "Teklif gitti", stDone: "Onayland\u0131 / Randevu",
      pinFavTip: "T\u00FCm etaplarda sabitle ve \u00F6ne al",
      sumOffers: "Teklif", sumFix: "onayl\u0131", sumDoneArch: "ar\u015Fivlendi",
      dayPickTip: "Randevu g\u00FCn\u00FCn\u00FC se\u00E7 (g\u00FCnde en az 15 randevu)",
      moveCustDayTip: "Aktif m\u00FC\u015Fteriyi ba\u015Fka g\u00FCne ta\u015F\u0131",
      slotsDayLbl: "Randevu", dayFullTag: "15+ aktif"
    },
    en: {
      today: "Today", tomorrow: "Tomorrow", yesterday: "Yesterday", all: "All Days", allShort: "All", archive: "Archive",
      deptAll: "All", deptTeppich: "Carpet", deptPolster: "Upholstery", deptOther: "Other", deptPin: "Pins",
      searchPh: "Search: name, phone, ZIP...",
      blockLbl: "Block", emptyDay: "No appointments on this day yet \u2013 tap + Customer",
      emptyFilter: "No matching customer",
      archDoneBtn: "Archive done", unarchTip: "Restore from archive",
      stOpen: "Open / Callback", stSent: "Quote sent", stDone: "Confirmed / Fixed",
      pinFavTip: "Pin across all blocks & bring forward",
      sumOffers: "Quotes", sumFix: "fixed", sumDoneArch: "archived",
      dayPickTip: "Pick appointment date (15+ slots/day)",
      moveCustDayTip: "Move active customer to another date",
      slotsDayLbl: "Slots", dayFullTag: "15+ active"
    }
  };
  function d446T(lg){ return DOCK_PRO_I18N_446[lg] || DOCK_PRO_I18N_446.de; }
  function getDeptBucket446(s, lg){
    var info = getSessionServiceInfo(s, lg);
    var id = String((info && info.mainId) || s.activeSvcId || "teppich").toLowerCase();
    if (/teppich|carpet|hali/.test(id)) return "teppich";
    if (/polster|sofa|uphol|koltuk/.test(id)) return "polster";
    return "other";
  }
  function getDeptMeta449(s, lg){
    var b = getDeptBucket446(s, lg);
    var info = getSessionServiceInfo(s, lg);
    if (b === "teppich") return { bucket: "teppich", ico: "\uD83E\uDDF6", cls: "is-dep-teppich", label: (info && info.text) || d446T(lg).deptTeppich };
    if (b === "polster") return { bucket: "polster", ico: "\uD83D\uDECB\uFE0F", cls: "is-dep-polster", label: (info && info.text) || d446T(lg).deptPolster };
    return { bucket: "other", ico: (info && info.svcIcon) || "\u2728", cls: "is-dep-other", label: (info && info.text) || d446T(lg).deptOther };
  }
  function resolveDeptSvcId449(dept){
    var list = (typeof getAllServicesList === "function") ? getAllServicesList() : [];
    if (dept === "polster") {
      for (var i = 0; i < list.length; i++) {
        if (/polster|sofa|koltuk|uphol/i.test(String(list[i].id || "") + " " + String(list[i].name || ""))) return String(list[i].id);
      }
      return "polster";
    }
    if (dept === "other") {
      for (var j = 0; j < list.length; j++) {
        var sid = String(list[j].id || "").toLowerCase();
        if (!/teppich|carpet|hali|polster|sofa|koltuk|uphol/.test(sid)) return String(list[j].id);
      }
      return "garten";
    }
    return "teppich";
  }
  function sessionMatchesQuery446(s, q){
    if (!q) return true;
    var hay = [s.customerName, s.customerPhone, s.customerNo, s.addrStreet, s.addrZip, s.addrCity, s.dayKey].join(" ").toLowerCase();
    return hay.indexOf(q) !== -1;
  }
  function getDayStats449(isoDay, lg){
    var st = { total: 0, teppich: 0, polster: 0, other: 0, pin: 0, offers: 0, fix: 0, allActive: 0, archived: 0, doneActive: 0 };
    for (var i = 0; i < multi.sessions.length; i++) {
      var s = normalizeSession446(multi.sessions[i]);
      if (s.archived) { st.archived++; continue; }
      st.allActive++;
      if (s.status === "done") st.doneActive++;
      if (s.pinnedFav) st.pin++;
      var inScope = (dockUi446.viewMode === "all") ? true : (s.dayKey === isoDay);
      if (inScope) {
        st.total++;
        var b = getDeptBucket446(s, lg);
        if (b === "teppich") st.teppich++;
        else if (b === "polster") st.polster++;
        else st.other++;
        if (s.sentWa || s.sentPng || s.status === "sent" || s.status === "done") st.offers++;
        if (s.status === "done" || s.hasAppt) st.fix++;
      }
    }
    return st;
  }
  function getFilteredSessionIndices446(opts){
    var viewMode = (opts && opts.viewMode) || dockUi446.viewMode || "day";
    var selDate = (opts && opts.selectedDate) || dockUi446.selectedDate || getDayKey446(0);
    var deptMode = (opts && opts.dept) || "all";
    var q = String((opts && opts.query) || "").trim().toLowerCase();
    var lg = (opts && opts.lg) || getWpLang();
    var out = [];
    for (var i = 0; i < multi.sessions.length; i++) {
      var s = normalizeSession446(multi.sessions[i]);
      if (q) {
        if (viewMode === "archive" ? !s.archived : s.archived) continue;
        if (!sessionMatchesQuery446(s, q)) continue;
      } else {
        if (viewMode === "archive") {
          if (!s.archived) continue;
        } else {
          if (s.archived) continue;
          if (deptMode === "pin") {
            if (!s.pinnedFav) continue;
          } else if (viewMode === "day") {
            if (s.dayKey !== selDate) continue;
          }
        }
      }
      if (deptMode && deptMode !== "all" && deptMode !== "pin") {
        if (getDeptBucket446(s, lg) !== deptMode) continue;
      }
      out.push(i);
    }
    out.sort(function(a, b){
      var sa = multi.sessions[a], sb = multi.sessions[b];
      if (!!sa.pinnedFav !== !!sb.pinnedFav) return sa.pinnedFav ? -1 : 1;
      return a - b;
    });
    return out;
  }
  function setActiveViewDay449(mode, isoDate){
    dockUi446.viewMode = mode || "day";
    if (isoDate && /^\d{4}-\d{2}-\d{2}$/.test(isoDate)) dockUi446.selectedDate = isoDate;
    dockUi446.page = 0;
    dockUi446.modalPage = 0;
    dockUi446._manualModalBlock = false;
    if (document.getElementById("cgWorkerProModal")?.classList.contains("is-open")) renderCustTabs();
    renderMultiDock();
  }
  function moveCustomerToDay449(idx, newIsoDate){
    if (idx < 0 || idx >= multi.sessions.length || !/^\d{4}-\d{2}-\d{2}$/.test(String(newIsoDate || ""))) return;
    var s = normalizeSession446(multi.sessions[idx]);
    s.dayKey = newIsoDate;
    s.archived = false;
    dockUi446.viewMode = "day";
    dockUi446.selectedDate = newIsoDate;
    syncDockPageToIdx446(idx);
    persistMulti();
    if (document.getElementById("cgWorkerProModal")?.classList.contains("is-open")) renderCustTabs();
  }
  function cycleSessionStatus446(idx){
    if (idx < 0 || idx >= multi.sessions.length) return;
    var s = normalizeSession446(multi.sessions[idx]);
    s.status = (s.status === "open") ? "sent" : (s.status === "sent" ? "done" : "open");
    persistMulti();
    if (document.getElementById("cgWorkerProModal")?.classList.contains("is-open")) renderCustTabs();
  }
  function toggleSessionPinFav446(idx){
    if (idx < 0 || idx >= multi.sessions.length) return;
    var s = normalizeSession446(multi.sessions[idx]);
    s.pinnedFav = !s.pinnedFav;
    if (s.pinnedFav) {
      s.archived = false;
      multi.activeSessionIdx = idx;
      multi.sessions[idx].minimized = false;
      uiState.editIdx = -1; uiState.previewIdx = -1;
      uiState.draft = restoreSessionDraft(s);
    }
    persistMulti();
    if (document.getElementById("cgWorkerProModal")?.classList.contains("is-open")) renderCustTabs();
  }
  function archiveDoneSessions446(){
    var changed = 0, lg = getWpLang(), t446 = d446T(lg);
    for (var i = 0; i < multi.sessions.length; i++) {
      var s = normalizeSession446(multi.sessions[i]);
      if (!s.archived && s.status === "done") {
        s.archived = true;
        s.pinnedFav = false;
        changed++;
      }
    }
    if (changed > 0) {
      var firstOpen = -1;
      for (var j = 0; j < multi.sessions.length; j++) {
        if (!multi.sessions[j].archived) { firstOpen = j; break; }
      }
      if (firstOpen === -1) {
        var ns = makeNewCustomerSession(multi.sessions.length % CUSTOMER_COLORS.length);
        ns.quoteLang = lg; ns.pinSymbol = "auto";
        multi.sessions.push(ns);
        firstOpen = multi.sessions.length - 1;
      }
      multi.activeSessionIdx = firstOpen;
      uiState.draft = restoreSessionDraft(multi.sessions[firstOpen]);
      dockUi446.page = 0;
      persistMulti();
      if (document.getElementById("cgWorkerProModal")?.classList.contains("is-open")) renderWorkerModal();
      try { if (typeof showToast === "function") showToast("\uD83D\uDCE6 " + changed + " " + t446.sumDoneArch); } catch (_) {}
    }
  }
  function restoreFromArchive446(idx){
    if (idx < 0 || idx >= multi.sessions.length) return;
    var s = normalizeSession446(multi.sessions[idx]);
    s.archived = false;
    s.dayKey = getDayKey446(0);
    if (s.status === "done") s.status = "open";
    dockUi446.viewMode = "day";
    dockUi446.selectedDate = s.dayKey;
    switchToCustomerSession(idx);
  }
  function syncDockPageToIdx446(idx){
    var s = normalizeSession446(multi.sessions[idx]);
    if (s && !s.archived && dockUi446.viewMode === "day") {
      dockUi446.selectedDate = s.dayKey;
    }
    var list = getFilteredSessionIndices446({ viewMode: dockUi446.viewMode, selectedDate: dockUi446.selectedDate, dept: dockUi446.dept, query: dockUi446.query });
    var pos = list.indexOf(idx);
    if (pos >= 0) {
      dockUi446.page = Math.floor(pos / DOCK_PAGE_SIZE);
      dockUi446.modalPage = Math.floor(pos / DOCK_PAGE_SIZE);
    }
  }
  function bindAutoActivityBadges446(){
    if (window.__cgV446ActivityBound) return;
    window.__cgV446ActivityBound = true;
    document.addEventListener("click", function(e){
      var t = e && e.target && e.target.closest;
      if (!t) return;
      var changed = false;
      if (e.target.closest("#cgWpWaBtn")) {
        var s1 = normalizeSession446(curSess());
        s1.sentWa = true;
        if (s1.status === "open") s1.status = "sent";
        changed = true;
      } else if (e.target.closest("#cgWpPngBtn, #cgCalcSendOfferBtn, #cgPngDlBtn, #cgPngShareBtn")) {
        var s2 = normalizeSession446(curSess());
        s2.sentPng = true;
        if (s2.status === "open") s2.status = "sent";
        changed = true;
      } else {
        var apptBtn = e.target.closest("#cgV323ApptModal button, #cgApptModal button");
        if (apptBtn) {
          var bt = String(apptBtn.textContent || "").toLowerCase();
          if (/speichern|save|kaydet|termin.*best|whatsapp|png/.test(bt)) {
            var s3 = normalizeSession446(curSess());
            s3.hasAppt = true;
            s3.status = "done";
            changed = true;
          }
        }
      }
      if (changed) {
        setTimeout(function(){
          persistMulti();
          if (document.getElementById("cgWorkerProModal")?.classList.contains("is-open")) renderCustTabs();
        }, 120);
      }
    }, true);
  }
  function formatDayMini450(isoDay){
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDay || ""));
    return m ? (m[3] + "." + m[2] + ".") : String(isoDay || "");
  }
  function openNativeDateInput450(inp, ev){
    if (!inp) return;
    if (typeof inp.showPicker === "function") {
      try {
        if (ev) ev.preventDefault();
        inp.showPicker();
        return;
      } catch (_) {}
    }
    try { inp.focus({ preventScroll: true }); } catch (_) {}
  }
  function buildPngShareBtnHtml451(label){
    var clean = String(label || "Teilen / WA").replace(/[\uD83D\uDCE4\uD83D\uDCAC\uFE0F]/g, "").replace(/WhatsApp/gi, "WA").replace(/\s+/g, " ").trim();
    return '<svg class="cg-v451-wasvg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.89-9.89 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg><span>' + clean + '</span>';
  }
/* === V452_MOD_HELPERS === */
  var offerShowCustNo = false;
  var CG_CUST_SVG_452 = '<svg class="cg-v452-csvg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>';
  var CG_USERS_SVG_452 = '<svg class="cg-v452-csvg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.5a3 3 0 0 1 0 5.5"/><path d="M18.5 14.5A5.5 5.5 0 0 1 22 20"/></svg>';
  function getCustNoToggleLabel452(lg){
    if (lg === "tr") return "M\u00FC\u015Fteri No g\u00F6ster (iste\u011Fe ba\u011Fl\u0131)";
    if (lg === "en") return "Show Customer No. (optional)";
    return "Kunden-Nr. anzeigen (optional)";
  }
  function getCustNoPlaceholder452(){
    return "CG-B 000-000-001";
  }
/* === /V452_MOD_HELPERS === */
/* === V453_LANG_HELPERS === */
  function getSiteLang454(){
    try {
      if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.getLang === "function") {
        var l0 = String(window.CG_I18N_V190.getLang() || "").toLowerCase().slice(0, 2);
        if (l0 === "de" || l0 === "tr" || l0 === "en") return l0;
      }
    } catch (_) {}
    var h = String(document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0, 2);
    return (h === "tr" || h === "en") ? h : "de";
  }
  function getUiLang453(){
    var s = curSess();
    var q = (s && s.quoteLang) ? String(s.quoteLang).toLowerCase().slice(0, 2) : "";
    if (q === "de" || q === "tr" || q === "en") return q;
    return getSiteLang454();
  }
  function getDockLabels453(lg){
    if (lg === "tr") return {
      dayLbl: "G\u00FCn", deptLbl: "Filtre",
      pickDate: "Tarih se\u00E7...", offersShort: "Tek.", fixShort: "Onay", slotsLbl: "Randevu"
    };
    if (lg === "en") return {
      dayLbl: "Day", deptLbl: "Filter",
      pickDate: "Pick date...", offersShort: "Quotes", fixShort: "Fixed", slotsLbl: "Slots"
    };
    return {
      dayLbl: "Tag", deptLbl: "Filter",
      pickDate: "Datum w\u00E4hlen...", offersShort: "Ang.", fixShort: "Fix", slotsLbl: "Termine"
    };
  }
  function ensureSiteLangSync453(){
    if (window.__cgV453LangObsBound) return;
    window.__cgV453LangObsBound = true;
    var lastLg = getSiteLang454();
    try {
      new MutationObserver(function(){
        var curLg = getSiteLang454();
        if (curLg !== lastLg) {
          lastLg = curLg;
          try {
            var s = curSess();
            if (s) s.quoteLang = curLg;
            persistMulti();
          } catch (_) {}
          setTimeout(function(){
            try { renderMultiDock(); } catch (_) {}
            try { if (document.getElementById("cgWorkerProModal")?.classList.contains("is-open")) renderWorkerModal(); } catch (_) {}
          }, 30);
        }
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    } catch (_) {}
  }
/* === /V453_LANG_HELPERS === */
/* === CG_V446_PRO_HELPERS_END === */
  function makeNewCustomerSession(colorIdx){ return normalizeSession446({ id: "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 5), colorIdx: colorIdx % CUSTOMER_COLORS.length, minimized: false, customerName: "", customerPhone: "", customerNo: "", addrStreet: "", addrZip: "", addrCity: "", quoteLang: "de", discountLabel: "stamm", discountPct: 0, extraFee: 0, activeSvcId: "teppich", items: [], dayKey: getDayKey446(0), archived: false, pinnedFav: false, status: "open", sentWa: false, sentPng: false, hasAppt: false, createdAt: Date.now() }); }
  function loadMultiStore(){
    try {
      var raw = localStorage.getItem(WORKER_MULTI_KEY); if (raw) { var p = JSON.parse(raw); if (p && Array.isArray(p.sessions) && p.sessions.length) return p; }
      var old = localStorage.getItem("cg_v206_worker_order_v1") || localStorage.getItem("cg_v205_worker_order_v1");
      if (old) { var o = JSON.parse(old), s0 = makeNewCustomerSession(0); s0.customerName = o.customerName || ""; s0.customerPhone = o.customerPhone || ""; s0.customerNo = o.customerNo || ""; s0.addrStreet = o.addrStreet || ""; s0.addrZip = o.addrZip || ""; s0.addrCity = o.addrCity || ""; s0.quoteLang = CS_I18N[o.quoteLang] ? o.quoteLang : "de"; s0.discountLabel = o.discountLabel || "stamm"; s0.discountPct = Number(o.discountPct || 0); s0.extraFee = Number(o.extraFee || 0); s0.items = Array.isArray(o.items) ? o.items.map(function(it){ return Object.assign({ svcId: "teppich" }, it); }).slice(0, MAX_WORKER_SLOTS) : []; return { activeSessionIdx: 0, sessions: [s0] }; }
    } catch (_) {}
    return { activeSessionIdx: 0, sessions: [makeNewCustomerSession(0)] };
  }
  var multi = loadMultiStore(); if (multi && Array.isArray(multi.sessions)) multi.sessions.forEach(normalizeSession446); bindAutoActivityBadges446(); var uiState = { draft: makeBlankDraft("teppich"), editIdx: -1, previewIdx: -1, addrOpen: false, yaw: DEFAULT_YAW, pitch: DEFAULT_PITCH }, openGuardUntil = 0;
  function curSess(){ if (!multi.sessions.length) multi.sessions.push(makeNewCustomerSession(0)); if (multi.activeSessionIdx < 0 || multi.activeSessionIdx >= multi.sessions.length) multi.activeSessionIdx = 0; return multi.sessions[multi.activeSessionIdx]; }
  function persistMulti(){ try { localStorage.setItem(WORKER_MULTI_KEY, JSON.stringify(multi)); } catch (_) {} renderMultiDock(); }
  function getFullAddressStr(s){ return [(s.addrStreet || "").trim(), [(s.addrZip || "").trim(), (s.addrCity || "").trim()].filter(Boolean).join(" ")].filter(Boolean).join(", "); }
  function getDiscountTitle(s, lang){ var t = CS_I18N[lang || "de"] || CS_I18N.de; return (t.discLabels && t.discLabels[s.discountLabel]) || t.discLabels.stamm; }

  /* V214 VOLLSTAENDIGE MEHRSPRACHIGKEIT (DE / TR / EN) FUER MITARBEITER-UI, DOCK, PNG & WHATSAPP */
  var WP_UI_I18N = {
    de: {
      kicker: "\uD83E\uDD81 MITARBEITER & TELEFON-AUFTRAGSRECHNER", title: "Multi-Angebots-Rechner",
      phCust: "\uD83D\uDC64 Kunde", phPhone: "\uD83D\uDCDE Tel./WA",
      custNoLbl: "Kunden-Nr.", custNoPh: "CG-B 000-000-001",
      streetLbl: "Stra\u00DFe & Hausnr. (Auto-Suche)", streetPh: "Stra\u00DFe tippen...",
      zipLbl: "PLZ", cityLbl: "Ort / Bezirk",
      edCarpet: "Teppich erfassen", edSvc: "{svc}-Position erfassen", edEdit: "Position #{n} bearbeiten",
      lenLbl: "L\u00E4nge m", widLbl: "Breite m", diaLbl: "\u00D8 m", dia1Lbl: "\u00D8\u2081 m", dia2Lbl: "\u00D8\u2082 m", semiLbl: "Kante \u00D8", flatLbl: "Ma\u00DF d",
      qtyLbl: "St\u00FCck", rateLbl: "\u20AC/m\u00B2", ratePh: "auto",
      fringeChk: "Fransen mitberechnen (+15 cm)", fringeTag: "Perser / Wolle",
      svcTitleLbl: "Leistung / Bezeichnung", svcTitlePh: "z. B. Rasenm\u00E4hen, Treppenhaus, 12 Fenster",
      svcQtyLbl: "Menge / Std.", svcUnitLbl: "Einheit", svcPriceLbl: "Preis \u20AC",
      units: { "Std.": "Std.", "m\u00B2": "m\u00B2", "Stk.": "Stk.", "Pauschal": "Pauschal" },
      extraEurLbl: "Extra \u20AC", noteLbl: "Notiz", notePh: "Raum, Fleck, Etage, Hinweis",
      cancelBtn: "Abbrechen", saveBtn: "+ Speichern", doneBtn: "\u2713 Fertig",
      listTitle: "Auftragsliste", clearBtn: "\uD83D\uDDD1\uFE0F Leeren",
      emptyList: "Noch keine Position \u2013 oben Werte w\u00E4hlen &amp; auf <strong>+ Speichern</strong> klicken.",
      preview3d: "3D Vorschau", reset3d: "\u21BA Reset", svcQuoteTag: "Angebot", editTag: "Bearb. #",
      discTypeLbl: "Rabatt-Art", discPctLbl: "Rabatt %", feeLbl: "Anfahrt \u20AC",
      langRowLbl: "Sprache (Tool, WA & PNG):",
      waBtn: "\uD83D\uDCAC WhatsApp", waCustBtn: "\uD83D\uDCAC An Kunden-WA", pngBtn: "\uD83D\uDDBC\uFE0F Angebot-PNG", pngBusy: "\u23F3 Erstelle...",
      copyBtn: "\uD83D\uDCCB Kopieren", copiedBtn: "\u2713 Kopiert!", lockBtn: "\uD83D\uDD12 Sperren",
      pngHead: "\uD83D\uDDBC\uFE0F Kostenvoranschlag-Karte (PNG)", pngSave: "\u2B07 PNG speichern", pngShare: "Teilen / WA",
      custPrefix: "Kunde", custPlural: "Kunden", addCust: "+ Kunde", addNew: "+ Neu",
      draftLbl: "Entwurf", openLbl: "Offen", selectLbl: "Ausw\u00E4hlen", posShort: "Pos.", pcsShort: "Stk.",
      sumCust: "\uD83D\uDC64 Kunde", sumPhone: "\uD83D\uDCDE Telefon", sumAddr: "\uD83D\uDCCD Adresse",
      sumDraft: "Aktuelle Eingabe", sumPos: "Positionen", sumSub: "Zwischensumme", sumExtras: "Zusatzleistungen", sumFee: "Anfahrt", sumGrand: "GESAMTPREIS", sumPlusDraft: "+ aktuelle Eingabe",
      confirmClear: "Alle gespeicherten Positionen dieses Kunden entfernen?",
      confirmDelCust: "Kunden-Auftrag \u201E{name}\u201C wirklich l\u00F6schen?",
      maxCustAlert: "Maximal 150 Kunden m\u00F6glich.", maxPosAlert: "Maximal 25 Positionen pro Kunde.",
      toastLocked: "\uD83D\uDD12 Gesperrt \u2013 zum \u00D6ffnen wieder 3\u00D7 L\u00F6we + PIN", toastPng: "\u2705 PNG gespeichert: ",
      filePfx: "CleanGo_Angebot_", telPfx: "Tel./WA:", extraTag: "Extra",
      qFoot: "Clean&Go Berlin \u00B7 Inh. Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 www.cleanandgo-berlin.de"
    },
    tr: {
      kicker: "\uD83E\uDD81 PERSONEL & TELEFON TEKL\u0130F HESAPLAYICI", title: "\u00C7oklu Teklif Hesaplay\u0131c\u0131",
      phCust: "\uD83D\uDC64 M\u00FC\u015Fteri", phPhone: "\uD83D\uDCDE Tel./WA",
      custNoLbl: "M\u00FC\u015Fteri No", custNoPh: "CG-B 000-000-001",
      streetLbl: "Cadde & No (Otomatik Arama)", streetPh: "Cadde yaz\u0131n...",
      zipLbl: "Posta Kodu", cityLbl: "\u015Eehir / Semt",
      edCarpet: "Hal\u0131 ekle", edSvc: "{svc} kalemi ekle", edEdit: "#{n} kalemini d\u00FCzenle",
      lenLbl: "Uzunluk m", widLbl: "Geni\u015Flik m", diaLbl: "\u00C7ap \u00D8", dia1Lbl: "\u00C7ap \u00D8\u2081", dia2Lbl: "\u00C7ap \u00D8\u2082", semiLbl: "Kenar \u00D8", flatLbl: "\u00D6l\u00E7\u00FC d",
      qtyLbl: "Adet", rateLbl: "\u20AC/m\u00B2", ratePh: "oto",
      fringeChk: "Sa\u00E7aklar\u0131 dahil et (+15 cm)", fringeTag: "\u0130ran / Y\u00FCn",
      svcTitleLbl: "Hizmet / A\u00E7\u0131klama", svcTitlePh: "\u00F6rn. \u00C7im bi\u00E7me, Merdiven, 12 Cam",
      svcQtyLbl: "Miktar / Saat", svcUnitLbl: "Birim", svcPriceLbl: "Fiyat \u20AC",
      units: { "Std.": "Saat", "m\u00B2": "m\u00B2", "Stk.": "Adet", "Pauschal": "Sabit" },
      extraEurLbl: "Ekstra \u20AC", noteLbl: "Not", notePh: "Oda, leke, kat, not",
      cancelBtn: "\u0130ptal", saveBtn: "+ Kaydet", doneBtn: "\u2713 Tamam",
      listTitle: "Sipari\u015F Listesi", clearBtn: "\uD83D\uDDD1\uFE0F Temizle",
      emptyList: "Hen\u00FCz kalem yok \u2013 yukar\u0131dan se\u00E7ip <strong>+ Kaydet</strong>'e bas\u0131n.",
      preview3d: "3D \u00D6nizleme", reset3d: "\u21BA S\u0131f\u0131rla", svcQuoteTag: "Teklif", editTag: "D\u00FCz. #",
      discTypeLbl: "\u0130ndirim T\u00FCr\u00FC", discPctLbl: "\u0130ndirim %", feeLbl: "Servis \u20AC",
      langRowLbl: "Dil (Aray\u00FCz, WA & PNG):",
      waBtn: "\uD83D\uDCAC WhatsApp", waCustBtn: "\uD83D\uDCAC M\u00FC\u015Fteriye WA", pngBtn: "\uD83D\uDDBC\uFE0F Teklif-PNG", pngBusy: "\u23F3 Haz\u0131rlan\u0131yor...",
      copyBtn: "\uD83D\uDCCB Kopyala", copiedBtn: "\u2713 Kopyaland\u0131!", lockBtn: "\uD83D\uDD12 Kilitle",
      pngHead: "\uD83D\uDDBC\uFE0F Fiyat Teklifi Kart\u0131 (PNG)", pngSave: "\u2B07 PNG \u0130ndir", pngShare: "Payla\u015F / WA",
      custPrefix: "M\u00FC\u015Fteri", custPlural: "M\u00FC\u015Fteri", addCust: "+ M\u00FC\u015Fteri", addNew: "+ Yeni",
      draftLbl: "Taslak", openLbl: "A\u00E7\u0131k", selectLbl: "Se\u00E7", posShort: "Kalem", pcsShort: "Adet",
      sumCust: "\uD83D\uDC64 M\u00FC\u015Fteri", sumPhone: "\uD83D\uDCDE Telefon", sumAddr: "\uD83D\uDCCD Adres",
      sumDraft: "Mevcut Giri\u015F", sumPos: "Kalemler", sumSub: "Ara Toplam", sumExtras: "Ek Hizmetler", sumFee: "Servis / Yol", sumGrand: "TOPLAM F\u0130YAT", sumPlusDraft: "+ mevcut giri\u015F",
      confirmClear: "Bu m\u00FC\u015Fterinin t\u00FCm kay\u0131tl\u0131 kalemleri silinsin mi?",
      confirmDelCust: "\u201E{name}\u201C m\u00FC\u015Fteri teklifi ger\u00E7ekten silinsin mi?",
      maxCustAlert: "En fazla 150 m\u00FC\u015Fteri a\u00E7\u0131labilir.", maxPosAlert: "M\u00FC\u015Fteri ba\u015F\u0131na en fazla 25 kalem eklenebilir.",
      toastLocked: "\uD83D\uDD12 Kilitlendi \u2013 a\u00E7mak i\u00E7in 3\u00D7 Aslan + PIN", toastPng: "\u2705 PNG kaydedildi: ",
      filePfx: "CleanGo_Teklif_", telPfx: "Tel./WA:", extraTag: "Ekstra",
      qFoot: "Clean&Go Berlin \u00B7 Sahibi Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 www.cleanandgo-berlin.de"
    },
    en: {
      kicker: "\uD83E\uDD81 STAFF & PHONE QUOTE CALCULATOR", title: "Multi-Quote Calculator",
      phCust: "\uD83D\uDC64 Customer", phPhone: "\uD83D\uDCDE Phone/WA",
      custNoLbl: "Customer No.", custNoPh: "CG-B 000-000-001",
      streetLbl: "Street & No. (Auto-Search)", streetPh: "Type street...",
      zipLbl: "ZIP", cityLbl: "City / District",
      edCarpet: "Add carpet", edSvc: "Add {svc} item", edEdit: "Edit item #{n}",
      lenLbl: "Length m", widLbl: "Width m", diaLbl: "\u00D8 m", dia1Lbl: "\u00D8\u2081 m", dia2Lbl: "\u00D8\u2082 m", semiLbl: "Edge \u00D8", flatLbl: "Size d",
      qtyLbl: "Qty", rateLbl: "\u20AC/m\u00B2", ratePh: "auto",
      fringeChk: "Include fringes (+15 cm)", fringeTag: "Persian / Wool",
      svcTitleLbl: "Service / Description", svcTitlePh: "e.g. Lawn mowing, Staircase, 12 Windows",
      svcQtyLbl: "Qty / Hrs", svcUnitLbl: "Unit", svcPriceLbl: "Price \u20AC",
      units: { "Std.": "hrs", "m\u00B2": "m\u00B2", "Stk.": "pcs", "Pauschal": "Flat" },
      extraEurLbl: "Extra \u20AC", noteLbl: "Note", notePh: "Room, stain, floor, note",
      cancelBtn: "Cancel", saveBtn: "+ Save", doneBtn: "\u2713 Done",
      listTitle: "Quote List", clearBtn: "\uD83D\uDDD1\uFE0F Clear",
      emptyList: "No items yet \u2013 select values above &amp; click <strong>+ Save</strong>.",
      preview3d: "3D Preview", reset3d: "\u21BA Reset", svcQuoteTag: "Quote", editTag: "Edit #",
      discTypeLbl: "Discount Type", discPctLbl: "Discount %", feeLbl: "Travel \u20AC",
      langRowLbl: "Language (UI, WA & PNG):",
      waBtn: "\uD83D\uDCAC WhatsApp", waCustBtn: "\uD83D\uDCAC Customer WA", pngBtn: "\uD83D\uDDBC\uFE0F Quote PNG", pngBusy: "\u23F3 Creating...",
      copyBtn: "\uD83D\uDCCB Copy", copiedBtn: "\u2713 Copied!", lockBtn: "\uD83D\uDD12 Lock",
      pngHead: "\uD83D\uDDBC\uFE0F Price Quote Card (PNG)", pngSave: "\u2B07 Save PNG", pngShare: "Share / WA",
      custPrefix: "Customer", custPlural: "Customers", addCust: "+ Cust.", addNew: "+ New",
      draftLbl: "Draft", openLbl: "Open", selectLbl: "Select", posShort: "Items", pcsShort: "pcs",
      sumCust: "\uD83D\uDC64 Customer", sumPhone: "\uD83D\uDCDE Phone", sumAddr: "\uD83D\uDCCD Address",
      sumDraft: "Current Input", sumPos: "Items", sumSub: "Subtotal", sumExtras: "Extras", sumFee: "Pickup / Fee", sumGrand: "TOTAL PRICE", sumPlusDraft: "+ current input",
      confirmClear: "Remove all saved items for this customer?",
      confirmDelCust: "Delete customer quote \u201C{name}\u201D?",
      maxCustAlert: "Maximum 150 customers allowed.", maxPosAlert: "Maximum 25 items per customer.",
      toastLocked: "\uD83D\uDD12 Locked \u2013 tap Lion 3\u00D7 + PIN to unlock", toastPng: "\u2705 PNG saved: ",
      filePfx: "CleanGo_Quote_", telPfx: "Tel./WA:", extraTag: "Extra",
      qFoot: "Clean&Go Berlin \u00B7 Owner Nuri Ispirli \u00B7 Tel. 0176 64179293 · WA 0176 87450322 \u00B7 www.cleanandgo-berlin.de"
    }
  };
  function getWpLang(s){ var sess = s || curSess(); var l = (sess && sess.quoteLang && WP_UI_I18N[sess.quoteLang]) ? sess.quoteLang : getLang(); return WP_UI_I18N[l] ? l : "de"; }
  function wpT(lang){ return WP_UI_I18N[lang || getWpLang()] || WP_UI_I18N.de; }
  function locUnit(unitCode, lang){ var u = wpT(lang).units; return (u && u[unitCode]) ? u[unitCode] : unitCode; }

  function calcSingleItem(it, lang){
    var lg = lang || getWpLang(), t = CS_I18N[lg] || CS_I18N.de, wt = wpT(lg), sid = it.svcId || "teppich";
    if (sid !== "teppich") {
      var qty = Math.max(0.5, Number(it.svcQty) || 1), rate = Math.max(0, Number(it.svcPrice) || 0), unit = it.unit || "Std.", unitLoc = locUnit(unit, lg), cEx = Math.max(0, parseFloat(it.customExtraEur) || 0);
      var svcObj = getAllServicesList().find(function(x){ return x.id === sid; }), catLbl = getServiceShortLabel(sid, svcObj ? svcObj.name : sid, lg);
      var dimTxt = unit === "Pauschal" ? unitLoc : (fmtNum(qty, lg).replace(/,00$|\.00$/, "") + " " + unitLoc);
      return { isCarpet: false, svcId: sid, catLbl: catLbl, title: (it.itemTitle || (svcObj ? svcObj.name : "Service")).trim(), rate: rate, unit: unit, unitLoc: unitLoc, area: 0, qty: 1, exSum: cEx, exNames: cEx > 0 ? [wt.extraTag + " +" + fmtMoney(cEx, lg)] : [], total: (unit === "Pauschal" ? rate : (qty * rate)) + cEx, sTxt: dimTxt, tariff: getBridge(0).tariff };
    }
    var data = getBridge(it.typeIdx || 0), kind = detectKind(data.item.rawTitle || data.item.title, it.typeIdx || 0), useFringe = !!(it.inclFringe && hasFringeKind(kind)), effLen = Number(it.len || 1) + (useFringe ? 0.15 : 0);
    var rateC = (it.customRate !== "" && it.customRate !== null && !isNaN(parseFloat(it.customRate))) ? Math.max(0, parseFloat(it.customRate)) : data.unitPrice;
    var a1 = calcArea(it.shape || "rect", effLen, it.wid), qtyC = Math.max(1, parseInt(it.qty, 10) || 1), area = a1 * qtyC, exSum = 0, exNames = [];
    t.extras.forEach(function(ex){ if (it.extras && it.extras[ex.id]) { exSum += ex.price * qtyC; exNames.push(ex.label + " +" + ex.price + " \u20AC"); } });
    var cExC = Math.max(0, parseFloat(it.customExtraEur) || 0); if (cExC > 0) { exSum += cExC; exNames.push(wt.extraTag + " +" + fmtMoney(cExC, lg)); }
    return { isCarpet: true, svcId: "teppich", catLbl: getServiceShortLabel("teppich", "Teppich", lg), title: shortTypeName(it.typeIdx || 0, data.item.title, lg), kind: kind, effLen: effLen, useFringe: useFringe, rate: rateC, unit: "m\u00B2", unitLoc: "m\u00B2", area: area, qty: qtyC, exSum: exSum, exNames: exNames, total: area * rateC + exSum, sTxt: formatShapeDims(it.shape || "rect", effLen, it.wid, lg) + (useFringe ? (" (" + t.qInclFringe + ")") : ""), tariff: data.tariff };
  }
  function computeSessionSummary(s, lang, fallbackDraft){
    var lg = lang || getWpLang(s), list = s.items.length ? s.items : (fallbackDraft ? [fallbackDraft] : []), data = getBridge(0), totCount = 0, totArea = 0, sub = 0, exTot = 0, hasCarpet = false, hasOther = false;
    list.forEach(function(it){ var c = calcSingleItem(it, lg); totCount += c.isCarpet ? c.qty : 1; totArea += c.area; sub += c.total; exTot += c.exSum; if (c.isCarpet) hasCarpet = true; else hasOther = true; });
    var discEur = sub * ((Number(s.discountPct) || 0) / 100), grand = Math.max(0, sub - discEur + (Number(s.extraFee) || 0));
    return { isDraftOnly: s.items.length === 0, tariff: data.tariff, totCount: totCount, totArea: totArea, sub: sub, exTot: exTot, discEur: discEur, grand: grand, hasCarpet: hasCarpet, hasOther: hasOther };
  }

  /* 8) V220 FLOATING PIN (SELECT: PIN-SYMBOL = NUR VORDERGRUND IM PIN / NORMAL-KLICK = GROSSES FENSTER) */
  var dockStackOpen = false;
  var dockSymOpen = false;
  var dockSvcOpen = false;
  var pinClockTimer = null;
  var SVC_ICONS = { teppich: "\uD83E\uDDF6", garten: "\uD83C\uDF3F", gebaeude: "\uD83C\uDFE2", buero: "\uD83D\uDCBC", fenster: "\uD83E\uDE9F", entruempelung: "\uD83D\uDE9A", winterdienst: "\u2744\uFE0F" };
  var PIN_SYM_CATALOG = [
    { id: "auto",   ico: "\u2728",      lbl: { de: "Auto",       tr: "Oto",      en: "Auto" } },
    { id: "call",   ico: "\uD83D\uDCDE", lbl: { de: "Anruf",      tr: "Arama",    en: "Call" } },
    { id: "quote",  ico: "\uD83D\uDCC4", lbl: { de: "Angebot",    tr: "Teklif",   en: "Quote" } },
    { id: "appt",   ico: "\uD83D\uDCC5", lbl: { de: "Termin",     tr: "Randevu",  en: "Appt." } },
    { id: "pickup", ico: "\uD83D\uDE9A", lbl: { de: "Abholung",   tr: "Al\u0131m",en: "Pickup" } },
    { id: "clean",  ico: "\uD83E\uDDFC", lbl: { de: "Reinigung",  tr: "Y\u0131kama", en: "Clean" } },
    { id: "vip",    ico: "\u2B50",      lbl: { de: "Stammk.",    tr: "Daimi",    en: "VIP" } },
    { id: "done",   ico: "\u2705",      lbl: { de: "Fertig",     tr: "Haz\u0131r", en: "Done" } }
  ];
  var SYM_HEAD_LBL = { de: "Symbol f\u00FCr aktuelle Anzeige", tr: "G\u00F6r\u00FCn\u00FCm Sembol\u00FC Se\u00E7", en: "Choose Display Symbol" };
  var SVC_HEAD_LBL = { de: "Dienstleistung w\u00E4hlen", tr: "Hizmet Se\u00E7", en: "Select Service" };
  var PIN_ONLY_LBL = { de: "Nur im Pin anzeigen", tr: "Sadece Pin'de g\u00F6ster", en: "Show in Pin only" };
  var WDAY_SHORT = {
    de: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
    tr: ["Paz", "Pzt", "Sal", "\u00C7ar", "Per", "Cum", "Cmt"],
    en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  };
  function getSessionServiceInfo(s, lang){
    var lg = lang || getWpLang(s), ids = [];
    var prefId = String((s && (s.activeSvcId || (s.savedDraft && s.savedDraft.svcId))) || "").toLowerCase();
    if (prefId) ids.push(prefId);
    if (s && Array.isArray(s.items) && s.items.length) {
      s.items.forEach(function(it){ var id = String(it.svcId || "teppich").toLowerCase(); if (ids.indexOf(id) === -1) ids.push(id); });
    }
    if (!ids.length) ids.push("teppich");
    var mainId = ids[0] || "teppich";
    var labels = ids.slice(0, 2).map(function(id){ return getServiceShortLabel(id, id, lg); });
    var txt = labels.join(" + ") + (ids.length > 2 ? (" +" + (ids.length - 2)) : "");
    return { mainId: mainId, svcIcon: SVC_ICONS[mainId] || "\uD83E\uDDF6", text: txt };
  }
  function getSessionSymbolMeta(s, lang){
    var lg = lang || getWpLang(s), svc = getSessionServiceInfo(s, lg);
    var chosen = (s && s.pinSymbol) ? String(s.pinSymbol) : "auto";
    if (!chosen || chosen === "auto") return { id: "auto", ico: svc.svcIcon, label: svc.text, isCustom: false };
    var hit = PIN_SYM_CATALOG.find(function(x){ return x.id === chosen; });
    if (!hit) return { id: "auto", ico: svc.svcIcon, label: svc.text, isCustom: false };
    return { id: hit.id, ico: hit.ico, label: (hit.lbl[lg] || hit.lbl.de), isCustom: true };
  }
  function formatMiniBerlinDateTime(lang){
    var lg = (WDAY_SHORT[lang] ? lang : "de"), now = new Date();
    try {
      var fmt = new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false });
      var parts = {}; fmt.formatToParts(now).forEach(function(p){ parts[p.type] = p.value; });
      var wdIdx = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Berlin" })).getDay();
      var wd = WDAY_SHORT[lg][wdIdx] || (parts.weekday || "").replace(".", "");
      return wd + ", " + (parts.day || "01") + "." + (parts.month || "01") + ". \u00B7 " + (parts.hour || "00") + ":" + (parts.minute || "00");
    } catch (_) {
      var wd2 = WDAY_SHORT[lg][now.getDay()] || "";
      return wd2 + ", " + String(now.getDate()).padStart(2, "0") + "." + String(now.getMonth() + 1).padStart(2, "0") + ". \u00B7 " + String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    }
  }
  function ensurePinClockTicker(){
    if (pinClockTimer) return;
    pinClockTimer = setInterval(function(){
      var el = document.getElementById("cgFlowMiniClock");
      if (!el) return;
      var txt = formatMiniBerlinDateTime(getWpLang());
      if (el.textContent !== txt) el.textContent = txt;
    }, 15000);
  }
  function saveCurrentDraftIntoSession(){ try { var s = curSess(); if (uiState.editIdx < 0) s.savedDraft = JSON.parse(JSON.stringify(uiState.draft)); } catch (_) {} }
  function restoreSessionDraft(s){ if (s && s.savedDraft && typeof s.savedDraft === "object") return JSON.parse(JSON.stringify(s.savedDraft)); return makeBlankDraft((s && s.activeSvcId) || "teppich"); }
  function pinCustomerToForeground(idx){
    if (idx < 0 || idx >= multi.sessions.length) return;
    saveCurrentDraftIntoSession();
    multi.activeSessionIdx = idx;
    multi.sessions[idx].minimized = true;
    uiState.editIdx = -1; uiState.previewIdx = -1;
    uiState.draft = restoreSessionDraft(multi.sessions[idx]);
    dockStackOpen = false; dockSymOpen = false; dockSvcOpen = false;
    persistMulti();
  }
  function lockWorkerNow(){
    var wt = wpT(); dockStackOpen = false; dockSymOpen = false; dockSvcOpen = false; setWorkerPersistedUnlocked(false);
    multi.sessions.forEach(function(x){ x.minimized = false; }); persistMulti();
    var ov = document.getElementById("cgWorkerProModal"); if (ov) ov.classList.remove("is-open");
    renderMultiDock(); unlockPageScroll();
    var lb = document.getElementById("fcLockBtn"); if (lb) lb.click();
    try { if (typeof showToast === "function") showToast(wt.toastLocked); } catch (_) {}
  }
  function ensureMultiDock(){
    var d = document.getElementById("cgWpMultiDock"); if (d) return d;
    d = document.createElement("div"); d.id = "cgWpMultiDock"; d.setAttribute("aria-label", "Kunden-Auswahl Floating-Men\u00FC");
    document.body.appendChild(d);
    document.addEventListener("click", function(e){
      if ((dockStackOpen || dockSymOpen || dockSvcOpen) && !e.target.closest("#cgWpMultiDock")) {
        dockStackOpen = false; dockSymOpen = false; dockSvcOpen = false;
        d.classList.remove("is-stack-open", "is-sym-open", "is-svc-open");
      }
    });
    return d;
  }
  function renderMultiDock(){
    ensureSiteLangSync453();
    var dock = ensureMultiDock(), modalOpen = !!document.getElementById("cgWorkerProModal")?.classList.contains("is-open");
    if (!isWorkerPersistedUnlocked() || modalOpen) {
      dockStackOpen = false; dockSymOpen = false; dockSvcOpen = false;
      dock.classList.remove("is-show", "is-stack-open", "is-sym-open", "is-svc-open"); dock.innerHTML = ""; return;
    }
    ensurePinClockTicker();
    multi.sessions.forEach(normalizeSession446);
    var cur = curSess(), lg = getUiLang453(), wt = wpT(lg), t446 = d446T(lg), lb453 = getDockLabels453(lg);
    var logoSrc = getLogoImgUrl(), curCol = CUSTOMER_COLORS[cur.colorIdx % CUSTOMER_COLORS.length];
    var curSvc = getSessionServiceInfo(cur, lg), curSym = getSessionSymbolMeta(cur, lg), svcsList = getAllServicesList();
    var todayKey = getDayKey446(0), tomKey = getDayKey446(1), yestKey = getDayKey446(-1);
    if (!dockUi446.selectedDate) dockUi446.selectedDate = todayKey;

    function stripLegacyAndFitStack(){
      var sm = document.getElementById("cgFlowStackMenu");
      if (!sm) return;
      sm.querySelectorAll(".cg-v341-st-dot").forEach(function(n){ n.remove(); });
      sm.querySelectorAll(".cg-v341-dock-row, .cg-v341-row-l, .cg-v341-row-r").forEach(function(n){
        n.classList.remove("cg-v341-dock-row", "cg-v341-row-l", "cg-v341-row-r");
      });
      if (!dockStackOpen) return;
      ["margin-left","width","min-width","max-width","overflow","overflow-y"].forEach(function(p){ sm.style.removeProperty(p); });
      var vw = window.innerWidth || document.documentElement.clientWidth || 390;
      var rect = sm.getBoundingClientRect();
      if (rect && rect.width > 0) {
        if (rect.right > vw - 8) sm.style.marginLeft = (-Math.ceil(rect.right - (vw - 8))) + "px";
        else if (rect.left < 8)  sm.style.marginLeft = Math.ceil(8 - rect.left) + "px";
      }
    }

    function buildStackParts446(){
      var st = getDayStats449(dockUi446.selectedDate, lg);
      var filtered = getFilteredSessionIndices446({ viewMode: dockUi446.viewMode, selectedDate: dockUi446.selectedDate, dept: dockUi446.dept, query: dockUi446.query, lg: lg });
      var totalFiltered = filtered.length;
      var totalPages = Math.max(1, Math.ceil(totalFiltered / DOCK_PAGE_SIZE));
      if (dockUi446.page >= totalPages) dockUi446.page = totalPages - 1;
      if (dockUi446.page < 0) dockUi446.page = 0;
      var startIdx = dockUi446.page * DOCK_PAGE_SIZE;
      var pageIndices = filtered.slice(startIdx, startIdx + DOCK_PAGE_SIZE);

      var dayLbl = dockUi446.viewMode === "all" ? t446.allShort : (dockUi446.viewMode === "archive" ? t446.archive : (dockUi446.selectedDate === todayKey ? t446.today : (dockUi446.selectedDate === tomKey ? t446.tomorrow : (dockUi446.selectedDate === yestKey ? t446.yesterday : formatDayMini450(dockUi446.selectedDate)))));
      var badgeTxt = (totalPages <= 1) ? (totalFiltered + "/" + DAILY_SLOT_TARGET_449) : (totalFiltered + " \u00B7 B" + (dockUi446.page + 1));

      var isDay = (dockUi446.viewMode === "day");
      var selDayVal = isDay
        ? (dockUi446.selectedDate === todayKey ? "today" : (dockUi446.selectedDate === tomKey ? "tomorrow" : (dockUi446.selectedDate === yestKey ? "yesterday" : "custom")))
        : dockUi446.viewMode;

      var dayOptsHtml =
        "<option value=\"today\"" + (selDayVal === "today" ? " selected" : "") + ">" + t446.today + " \u00B7 " + formatDayMini450(todayKey) + "</option>" +
        "<option value=\"tomorrow\"" + (selDayVal === "tomorrow" ? " selected" : "") + ">" + t446.tomorrow + " \u00B7 " + formatDayMini450(tomKey) + "</option>" +
        "<option value=\"yesterday\"" + (selDayVal === "yesterday" ? " selected" : "") + ">" + t446.yesterday + " \u00B7 " + formatDayMini450(yestKey) + "</option>" +
        (selDayVal === "custom" ? ("<option value=\"custom\" selected>" + formatDayShort449(dockUi446.selectedDate, lg) + "</option>") : "") +
        "<option value=\"pick\">" + lb453.pickDate + "</option>" +
        "<option value=\"all\"" + (selDayVal === "all" ? " selected" : "") + ">" + t446.all + " (" + st.allActive + ")</option>" +
        (st.archived > 0 ? ("<option value=\"archive\"" + (selDayVal === "archive" ? " selected" : "") + ">" + t446.archive + " (" + st.archived + ")</option>") : "");

      var deptOptsHtml =
        "<option value=\"all\"" + (dockUi446.dept === "all" ? " selected" : "") + ">" + t446.deptAll + " (" + st.total + ")</option>" +
        "<option value=\"teppich\"" + (dockUi446.dept === "teppich" ? " selected" : "") + ">" + t446.deptTeppich + " (" + st.teppich + ")</option>" +
        "<option value=\"polster\"" + (dockUi446.dept === "polster" ? " selected" : "") + ">" + t446.deptPolster + " (" + st.polster + ")</option>" +
        "<option value=\"other\"" + (dockUi446.dept === "other" ? " selected" : "") + ">" + t446.deptOther + " (" + st.other + ")</option>" +
        "<option value=\"pin\"" + (dockUi446.dept === "pin" ? " selected" : "") + ">" + t446.deptPin + " (" + st.pin + ")</option>";

      var pagerHtml = "";
      if (totalPages > 1) {
        for (var p = 0; p < totalPages; p++) {
          var fromN = p * DOCK_PAGE_SIZE + 1;
          var toN = Math.min((p + 1) * DOCK_PAGE_SIZE, totalFiltered);
          pagerHtml += "<button type=\"button\" class=\"cg-fs450-blk " + (p === dockUi446.page ? "is-on" : "") + "\" data-fs-page=\"" + p + "\">" + fromN + "\u2013" + toN + "</button>";
        }
      }

      var rowsHtml = "";
      if (!pageIndices.length) {
        rowsHtml = "<div class=\"cg-fs450-empty\">" + (dockUi446.viewMode === "day" && !dockUi446.query && dockUi446.dept === "all" ? t446.emptyDay : t446.emptyFilter) + "</div>";
      } else {
        rowsHtml = pageIndices.map(function(idx){
          var s = multi.sessions[idx];
          var col = CUSTOMER_COLORS[s.colorIdx % CUSTOMER_COLORS.length], sum = computeSessionSummary(s, lg, s.items.length ? null : s.savedDraft);
          var dep = getDeptMeta449(s, lg), sSym = getSessionSymbolMeta(s, lg), isCur = (idx === multi.activeSessionIdx);
          var name = (s.customerName || "").trim() || (wt.custPrefix + " #" + (idx + 1));
          var dayTag = (dockUi446.viewMode !== "day" || s.dayKey !== dockUi446.selectedDate) ? (formatDayMini450(s.dayKey) + " \u00B7 ") : "";
          var areaTxt = sum.totArea > 0 ? (" \u00B7 " + fmtNum(sum.totArea, lg) + "m\u00B2") : "";
          var meta = dayTag + (s.items.length ? (s.items.length + " " + wt.posShort + areaTxt) : wt.draftLbl);
          var priceTxt = s.items.length ? fmtMoney(sum.grand, lg) : wt.openLbl;
          var stCls = s.status === "done" ? "is-done" : (s.status === "sent" ? "is-sent" : "is-open");
          var stTip = s.status === "done" ? t446.stDone : (s.status === "sent" ? t446.stSent : t446.stOpen);

          var badges = "";
          if (s.sentPng) badges += "<span class=\"cg-fs450-bdg is-png\">PNG</span>";
          if (s.sentWa)  badges += "<span class=\"cg-fs450-bdg is-wa\">WA</span>";
          if (s.hasAppt) badges += "<span class=\"cg-fs450-bdg is-appt\">\uD83D\uDCC5</span>";

          var rightCtrl = s.archived
            ? ("<button type=\"button\" class=\"cg-fs450-unarch\" data-fs-unarch=\"" + idx + "\" title=\"" + t446.unarchTip + "\">\u21A9</button><button type=\"button\" class=\"cg-fs450-del\" data-fs-del=\"" + idx + "\">\u2715</button>")
            : (badges +
               "<button type=\"button\" class=\"cg-fs450-st " + stCls + "\" data-fs-status=\"" + idx + "\" title=\"" + stTip + "\" aria-label=\"" + stTip + "\"></button>" +
               "<button type=\"button\" class=\"cg-fs450-pin " + (s.pinnedFav ? "is-pinned" : "") + "\" data-fs-pin=\"" + idx + "\" title=\"" + t446.pinFavTip + "\" aria-label=\"" + t446.pinFavTip + "\">\uD83D\uDCCC</button>" +
               "<button type=\"button\" class=\"cg-fs450-del\" data-fs-del=\"" + idx + "\">\u2715</button>");

          return "<div class=\"cg-fs-item cg-fs450-card " + (isCur ? "is-cur" : "") + (s.pinnedFav ? " is-fav" : "") + "\" style=\"--c-col:" + col + "\" data-fs-open=\"" + idx + "\">" +
            "<div class=\"cg-fs450-r1\">" +
              "<div class=\"cg-fs450-r1l\">" +
                "<span class=\"cg-fs450-dot\"></span>" +
                "<span class=\"cg-fs450-sym\">" + sSym.ico + "</span>" +
                "<span class=\"cg-fs450-nm\">" + name.replace(/</g,"&lt;") + "</span>" +
              "</div>" +
              "<span class=\"cg-fs450-price\">" + priceTxt + "</span>" +
            "</div>" +
            "<div class=\"cg-fs450-r2\">" +
              "<div class=\"cg-fs450-r2l\">" +
                "<span class=\"cg-fs450-svc " + dep.cls + "\">" + dep.ico + " " + dep.label.replace(/</g,"&lt;") + "</span>" +
                "<span class=\"cg-fs450-meta\">" + meta.replace(/</g,"&lt;") + "</span>" +
              "</div>" +
              "<div class=\"cg-fs450-acts\">" + rightCtrl + "</div>" +
            "</div>" +
          "</div>";
        }).join("");
      }

      var capPct = Math.min(100, Math.round((st.total / DAILY_SLOT_TARGET_449) * 100));
      var capCls = st.total >= DAILY_SLOT_TARGET_449 ? "is-full" : (st.total >= 11 ? "is-warn" : "");
      var footHtml =
        "<div class=\"cg-fs453-fstats\">" +
          "<span class=\"cg-fs453-fpill is-cap " + capCls + "\">" + st.total + "/" + DAILY_SLOT_TARGET_449 + "</span>" +
          "<span class=\"cg-fs453-fpill is-ang\">" + st.offers + " " + lb453.offersShort + "</span>" +
          "<span class=\"cg-fs453-fpill is-fix\">" + st.fix + " " + lb453.fixShort + "</span>" +
        "</div>" +
        "<div class=\"cg-fs453-fright\">" +
          "<span class=\"cg-fs450-capbar " + capCls + "\"><i style=\"width:" + capPct + "%\"></i></span>" +
          (st.doneActive > 0 && dockUi446.viewMode !== "archive" ? "<button type=\"button\" class=\"cg-fs450-archbtn\" id=\"cgFsArchDoneBtn\" title=\"" + t446.archDoneBtn + "\">\uD83D\uDCE6 " + st.doneActive + "</button>" : "") +
        "</div>";

      return { dayLbl: dayLbl, badgeTxt: badgeTxt, dayOptsHtml: dayOptsHtml, deptOptsHtml: deptOptsHtml, pagerHtml: pagerHtml, rowsHtml: rowsHtml, footHtml: footHtml, cntAll: st.allActive };
    }

    var parts = buildStackParts446();
    var symOptsHtml = PIN_SYM_CATALOG.map(function(opt){
      var isAct = ((cur.pinSymbol || "auto") === opt.id);
      var dispIco = (opt.id === "auto") ? curSvc.svcIcon : opt.ico;
      return "<button type=\"button\" class=\"cg-sym-opt " + (isAct ? "is-active" : "") + "\" data-sym-pick=\"" + opt.id + "\"><span class=\"cg-sym-oico\">" + dispIco + "</span><span class=\"cg-sym-olbl\">" + (opt.lbl[lg] || opt.lbl.de) + "</span></button>";
    }).join("");
    var svcOptsHtml = svcsList.map(function(sv){
      var sid = String(sv.id || "teppich").toLowerCase();
      var isAct = (curSvc.mainId === sid);
      var ico = SVC_ICONS[sid] || "\u2728";
      var lbl = getServiceShortLabel(sid, sv.name, lg);
      return "<button type=\"button\" class=\"cg-svc-opt " + (isAct ? "is-active" : "") + "\" data-pin-svc=\"" + sid + "\"><span>" + ico + "</span><span>" + lbl.replace(/</g,"&lt;") + "</span></button>";
    }).join("");
    var curSum = computeSessionSummary(cur, lg, null), curName = (cur.customerName || "").trim() || (wt.custPrefix + " #" + (multi.activeSessionIdx + 1));
    var subLine = cur.items.length ? (cur.items.length + " " + wt.posShort + " \u00B7 " + fmtMoney(curSum.grand, lg)) : wt.selectLbl;
    var miniSvcTxt = curSym.isCustom ? (curSvc.text + " \u00B7 " + curSym.label) : curSvc.text;
    var clockTxt = formatMiniBerlinDateTime(lg);
    var showSearch = (multi.sessions.length >= 4 || !!dockUi446.query);

    dock.innerHTML =
      "<div class=\"cg-flow-stack cg-fs447-pro cg-fs450-pro cg-fs452-pro cg-fs453-pro\" id=\"cgFlowStackMenu\">" +
        "<input type=\"date\" class=\"cg-fs450-hidden-date\" id=\"cgFsDatePick\" value=\"" + dockUi446.selectedDate + "\" tabindex=\"-1\" aria-hidden=\"true\">" +
        "<div class=\"cg-fs450-head\">" +
          "<div class=\"cg-fs450-title\" id=\"cgFsTitleTxt\">" + CG_USERS_SVG_452 + "<span class=\"cg-fs453-hday\">" + parts.dayLbl + "</span><span class=\"cg-fs453-hcnt\">" + parts.badgeTxt + "</span></div>" +
          "<div class=\"cg-fs450-hacts\">" + (multi.sessions.length < MAX_CUSTOMERS ? "<button type=\"button\" class=\"cg-fs450-add\" id=\"cgFsAddBtn\">" + wt.addNew + "</button>" : "") + "<button type=\"button\" class=\"cg-fs-lock cg-fs450-lock\" id=\"cgFsLockBtn\" title=\"" + wt.lockBtn + "\" aria-label=\"" + wt.lockBtn + "\">\uD83D\uDD12</button></div>" +
        "</div>" +
        "<section class=\"cg-fs450-tools cg-fs453-tools\" id=\"cgFsTools450\">" +
          "<div class=\"cg-fs453-selgrid\">" +
            "<div class=\"cg-fs453-field\">" +
              "<div class=\"cg-fs453-flblrow\">" +
                "<span class=\"cg-fs453-flbl\">" + lb453.dayLbl + "</span>" +
                "<span class=\"cg-fs453-navpair\"><button type=\"button\" class=\"cg-fs453-step\" data-fs-shift=\"-1\" title=\"-1\">\u25C0</button><button type=\"button\" class=\"cg-fs453-step\" data-fs-shift=\"1\" title=\"+1\">\u25B6</button></span>" +
              "</div>" +
              "<select class=\"cg-fs453-sel\" id=\"cgFsDaySel\" data-cg-sel-bound=\"1\" aria-label=\"" + lb453.dayLbl + "\">" + parts.dayOptsHtml + "</select>" +
            "</div>" +
            "<div class=\"cg-fs453-field\">" +
              "<div class=\"cg-fs453-flblrow\"><span class=\"cg-fs453-flbl\">" + lb453.deptLbl + "</span></div>" +
              "<select class=\"cg-fs453-sel\" id=\"cgFsDeptSel\" data-cg-sel-bound=\"1\" aria-label=\"" + lb453.deptLbl + "\">" + parts.deptOptsHtml + "</select>" +
            "</div>" +
          "</div>" +
          (showSearch ? "<div class=\"cg-fs450-searchwrap\"><span class=\"cg-fs450-sico\">\uD83D\uDD0D</span><input type=\"search\" class=\"cg-fs450-search\" id=\"cgFsSearchInp\" placeholder=\"" + t446.searchPh + "\" value=\"" + dockUi446.query.replace(/"/g, "&quot;") + "\" autocomplete=\"off\">" + (dockUi446.query ? "<button type=\"button\" class=\"cg-fs450-sclr\" id=\"cgFsSearchClr\">\u2715</button>" : "") + "</div>" : "") +
          "<nav class=\"cg-fs450-pager" + (parts.pagerHtml ? " is-show" : "") + "\" id=\"cgFsPager\">" + parts.pagerHtml + "</nav>" +
        "</section>" +
        "<div class=\"cg-fs-list cg-fs450-list\" id=\"cgFsListBody\">" + parts.rowsHtml + "</div>" +
        "<footer class=\"cg-fs450-foot cg-fs453-foot\" id=\"cgFsFootBar\">" + parts.footHtml + "</footer>" +
      "</div>" +
      "<div class=\"cg-sym-popover\" id=\"cgFlowSymMenu\"><div class=\"cg-sym-head\"><span>" + (SYM_HEAD_LBL[lg] || SYM_HEAD_LBL.de) + "</span><span>" + curSym.ico + "</span></div><div class=\"cg-sym-grid\">" + symOptsHtml + "</div></div>" +
      "<div class=\"cg-svc-popover\" id=\"cgFlowSvcMenu\"><div class=\"cg-sym-head\"><span>" + (SVC_HEAD_LBL[lg] || SVC_HEAD_LBL.de) + "</span><span>" + curSvc.svcIcon + "</span></div><div class=\"cg-svc-grid\">" + svcOptsHtml + "</div></div>" +
      "<div class=\"cg-flow-trigger is-v218-pin\" style=\"--dock-col:" + curCol + "\">" +
        "<div class=\"cg-flow-row1\">" +
          "<span class=\"cg-flow-grip\" title=\"Frei verschieben\" aria-hidden=\"true\">\u22EE\u22EE</span>" +
          "<span class=\"cg-flow-logo\" id=\"cgFlowLogoOpen\"><img src=\"" + logoSrc + "\" alt=\"Clean&amp;Go\"></span>" +
          "<button type=\"button\" class=\"cg-flow-symbtn\" id=\"cgFlowSymBtn\" title=\"" + (SYM_HEAD_LBL[lg] || SYM_HEAD_LBL.de) + "\">" + curSym.ico + "</button>" +
          "<button type=\"button\" class=\"cg-flow-selbtn\" id=\"cgFlowSelectBtn\"><div class=\"cg-flow-info\"><div class=\"cg-flow-top\"><span class=\"cg-flow-dot\" style=\"background:" + curCol + "\"></span><span class=\"cg-flow-name\">" + curName.replace(/</g,"&lt;") + "</span>" + (parts.cntAll > 1 ? "<span class=\"cg-flow-cnt\">" + parts.cntAll + "</span>" : "") + "</div><div class=\"cg-flow-sub\">" + subLine + "</div></div><span class=\"cg-flow-caret\">\u25B4</span></button>" +
          "<button type=\"button\" class=\"cg-flow-max\" id=\"cgFlowMaxBtn\">\u2922</button>" +
        "</div>" +
        "<div class=\"cg-flow-mini-bar\"><button type=\"button\" class=\"cg-flow-svc-btn\" id=\"cgFlowSvcBtn\" title=\"" + (SVC_HEAD_LBL[lg] || SVC_HEAD_LBL.de) + "\"><span>" + curSvc.svcIcon + "</span><span class=\"cg-svc-lbl\">" + miniSvcTxt.replace(/</g,"&lt;") + "</span><span class=\"cg-svc-arr\">\u25BE</span></button><span class=\"cg-flow-mini-clock\" id=\"cgFlowMiniClock\">" + clockTxt + "</span></div>" +
      "</div>";

    dock.classList.add("is-show");
    dock.classList.toggle("is-stack-open", dockStackOpen);
    dock.classList.toggle("is-sym-open", dockSymOpen);
    dock.classList.toggle("is-svc-open", dockSvcOpen);

    var dpHidden = document.getElementById("cgFsDatePick");
    if (dpHidden) {
      dpHidden.addEventListener("click", function(e){ e.stopPropagation(); });
      dpHidden.addEventListener("change", function(e){
        e.stopPropagation();
        if (e.target.value) {
          dockUi446.viewMode = "day";
          dockUi446.selectedDate = e.target.value;
          dockUi446.page = 0;
          refreshStackOnly446();
        }
      });
    }

    function wireDynamicRows446(){
      dock.querySelectorAll("[data-fs-page]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); dockUi446.page = Number(b.getAttribute("data-fs-page") || 0); refreshStackOnly446(); }); });
      dock.querySelectorAll("[data-fs-status]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); cycleSessionStatus446(Number(b.getAttribute("data-fs-status") || 0)); }); });
      dock.querySelectorAll("[data-fs-pin]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); toggleSessionPinFav446(Number(b.getAttribute("data-fs-pin") || 0)); }); });
      dock.querySelectorAll("[data-fs-unarch]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); restoreFromArchive446(Number(b.getAttribute("data-fs-unarch") || 0)); }); });
      dock.querySelectorAll("[data-fs-open]").forEach(function(row){ row.addEventListener("click", function(e){ if (e.target.closest("[data-fs-del], [data-fs-pin], [data-fs-status], [data-fs-unarch]")) return; dockStackOpen = false; dockSymOpen = false; dockSvcOpen = false; switchToCustomerSession(Number(row.getAttribute("data-fs-open") || 0)); openWorkerSafely(); }); });
      dock.querySelectorAll("[data-fs-del]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); deleteCustomerSession(Number(b.getAttribute("data-fs-del") || 0)); }); });
      document.getElementById("cgFsArchDoneBtn")?.addEventListener("click", function(e){ e.stopPropagation(); archiveDoneSessions446(); });
      stripLegacyAndFitStack();
    }

    function refreshStackOnly446(){
      var p2 = buildStackParts446();
      var elT = document.getElementById("cgFsTitleTxt"); if (elT) elT.innerHTML = CG_USERS_SVG_452 + "<span class=\"cg-fs453-hday\">" + p2.dayLbl + "</span><span class=\"cg-fs453-hcnt\">" + p2.badgeTxt + "</span>";
      var elDS = document.getElementById("cgFsDaySel");  if (elDS) elDS.innerHTML = p2.dayOptsHtml;
      var elDP = document.getElementById("cgFsDeptSel"); if (elDP) elDP.innerHTML = p2.deptOptsHtml;
      var elG = document.getElementById("cgFsPager");    if (elG) { elG.innerHTML = p2.pagerHtml; elG.classList.toggle("is-show", !!p2.pagerHtml); }
      var elL = document.getElementById("cgFsListBody"); if (elL) elL.innerHTML = p2.rowsHtml;
      var elF = document.getElementById("cgFsFootBar");  if (elF) elF.innerHTML = p2.footHtml;
      wireDynamicRows446();
    }

    dock.querySelectorAll("[data-fs-shift]").forEach(function(b){
      b.addEventListener("click", function(e){
        e.stopPropagation();
        dockUi446.viewMode = "day";
        dockUi446.selectedDate = shiftDayKey449(dockUi446.selectedDate, Number(b.getAttribute("data-fs-shift") || 0));
        dockUi446.page = 0;
        if (dpHidden) dpHidden.value = dockUi446.selectedDate;
        refreshStackOnly446();
      });
    });

    var daySel = document.getElementById("cgFsDaySel");
    if (daySel) {
      daySel.addEventListener("click", function(e){ e.stopPropagation(); });
      daySel.addEventListener("change", function(e){
        e.stopPropagation();
        var v = e.target.value;
        if (v === "pick") { openNativeDateInput450(dpHidden, null); refreshStackOnly446(); return; }
        if (v === "today") { dockUi446.viewMode = "day"; dockUi446.selectedDate = getDayKey446(0); }
        else if (v === "tomorrow") { dockUi446.viewMode = "day"; dockUi446.selectedDate = getDayKey446(1); }
        else if (v === "yesterday") { dockUi446.viewMode = "day"; dockUi446.selectedDate = getDayKey446(-1); }
        else if (v === "all" || v === "archive") { dockUi446.viewMode = v; }
        dockUi446.page = 0;
        if (dpHidden) dpHidden.value = dockUi446.selectedDate;
        refreshStackOnly446();
      });
    }

    var deptSel = document.getElementById("cgFsDeptSel");
    if (deptSel) {
      deptSel.addEventListener("click", function(e){ e.stopPropagation(); });
      deptSel.addEventListener("change", function(e){
        e.stopPropagation();
        dockUi446.dept = e.target.value || "all";
        dockUi446.page = 0;
        refreshStackOnly446();
      });
    }

    var sInp = document.getElementById("cgFsSearchInp");
    if (sInp) {
      sInp.addEventListener("click", function(e){ e.stopPropagation(); });
      sInp.addEventListener("input", function(e){ dockUi446.query = e.target.value || ""; dockUi446.page = 0; refreshStackOnly446(); });
    }
    document.getElementById("cgFsSearchClr")?.addEventListener("click", function(e){
      e.stopPropagation(); dockUi446.query = ""; dockUi446.page = 0;
      if (sInp) { sInp.value = ""; sInp.focus(); }
      refreshStackOnly446();
    });

    document.getElementById("cgFlowSelectBtn")?.addEventListener("click", function(e){ e.stopPropagation(); dockSymOpen = false; dockSvcOpen = false; dockStackOpen = !dockStackOpen; dock.classList.remove("is-sym-open", "is-svc-open"); dock.classList.toggle("is-stack-open", dockStackOpen); requestAnimationFrame(stripLegacyAndFitStack); });
    document.getElementById("cgFlowSymBtn")?.addEventListener("click", function(e){ e.stopPropagation(); dockStackOpen = false; dockSvcOpen = false; dockSymOpen = !dockSymOpen; dock.classList.remove("is-stack-open", "is-svc-open"); dock.classList.toggle("is-sym-open", dockSymOpen); });
    document.getElementById("cgFlowSvcBtn")?.addEventListener("click", function(e){ e.stopPropagation(); dockStackOpen = false; dockSymOpen = false; dockSvcOpen = !dockSvcOpen; dock.classList.remove("is-stack-open", "is-sym-open"); dock.classList.toggle("is-svc-open", dockSvcOpen); });
    document.getElementById("cgFlowLogoOpen")?.addEventListener("click", function(e){ e.stopPropagation(); dockStackOpen = false; dockSymOpen = false; dockSvcOpen = false; openWorkerSafely(); });
    document.getElementById("cgFlowMaxBtn")?.addEventListener("click", function(e){ e.stopPropagation(); dockStackOpen = false; dockSymOpen = false; dockSvcOpen = false; openWorkerSafely(); });
    document.getElementById("cgFsAddBtn")?.addEventListener("click", function(e){ e.stopPropagation(); dockStackOpen = false; dockSymOpen = false; dockSvcOpen = false; createAndSwitchCustomerSession(); openWorkerSafely(); });
    document.getElementById("cgFsLockBtn")?.addEventListener("click", function(e){ e.stopPropagation(); lockWorkerNow(); });
    dock.querySelectorAll("[data-sym-pick]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); curSess().pinSymbol = b.getAttribute("data-sym-pick") || "auto"; dockSymOpen = false; persistMulti(); }); });
    dock.querySelectorAll("[data-pin-svc]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); var nextSvc = b.getAttribute("data-pin-svc") || "teppich"; var s = curSess(); s.activeSvcId = nextSvc; uiState.editIdx = -1; uiState.previewIdx = -1; uiState.draft = makeBlankDraft(nextSvc); s.savedDraft = JSON.parse(JSON.stringify(uiState.draft)); dockSvcOpen = false; persistMulti(); }); });
    wireDynamicRows446();
    requestAnimationFrame(stripLegacyAndFitStack);
  }
  function switchToCustomerSession(idx){ if (idx < 0 || idx >= multi.sessions.length) return; saveCurrentDraftIntoSession(); multi.activeSessionIdx = idx; multi.sessions[idx].minimized = false; uiState.editIdx = -1; uiState.previewIdx = -1; uiState.draft = restoreSessionDraft(multi.sessions[idx]); persistMulti(); if (document.getElementById("cgWorkerProModal")?.classList.contains("is-open")) renderWorkerModal(); }
  function createAndSwitchCustomerSession(){
    var wt = wpT();
    if (multi.sessions.length >= MAX_CUSTOMERS) { alert(wt.maxCustAlert); return; }
    saveCurrentDraftIntoSession();
    var curLg = getWpLang(), used = multi.sessions.map(function(s){ return s.colorIdx; }), nextCol = multi.sessions.length % CUSTOMER_COLORS.length;
    for (var c = 0; c < CUSTOMER_COLORS.length; c++) { if (used.indexOf(c) === -1) { nextCol = c; break; } }
    var ns = makeNewCustomerSession(nextCol);
    ns.quoteLang = curLg;
    ns.pinSymbol = "auto";
    if (dockUi446.viewMode === "archive") {
      dockUi446.viewMode = "day";
      dockUi446.selectedDate = getDayKey446(0);
    }
    ns.dayKey = (dockUi446.viewMode === "day" && dockUi446.selectedDate) ? dockUi446.selectedDate : getDayKey446(0);
    if (dockUi446.dept === "teppich" || dockUi446.dept === "polster" || dockUi446.dept === "other") {
      ns.activeSvcId = resolveDeptSvcId449(dockUi446.dept);
      ns.savedDraft = makeBlankDraft(ns.activeSvcId);
    } else if (dockUi446.dept === "pin") {
      ns.pinnedFav = true;
    }
    multi.sessions.push(ns);
    dockUi446.query = "";
    dockUi446.modalQuery = "";
    syncDockPageToIdx446(multi.sessions.length - 1);
    switchToCustomerSession(multi.sessions.length - 1);
  }
  async function deleteCustomerSession(idx){ if (idx < 0 || idx >= multi.sessions.length) return; var wt = wpT(), target = multi.sessions[idx], nm = (target.customerName || "").trim() || (wt.custPrefix + " #" + (idx + 1)); if ((target.items.length || (target.customerName || "").trim()) && !(await window.cgConfirmDialog(wt.confirmDelCust.replace("{name}", nm)))) return; if (multi.sessions.length === 1) { var lg = getWpLang(); multi.sessions[0] = makeNewCustomerSession(0); multi.sessions[0].quoteLang = lg; multi.sessions[0].pinSymbol = "auto"; multi.activeSessionIdx = 0; } else { multi.sessions.splice(idx, 1); if (multi.activeSessionIdx >= multi.sessions.length) multi.activeSessionIdx = multi.sessions.length - 1; } uiState.editIdx = -1; uiState.previewIdx = -1; uiState.draft = restoreSessionDraft(curSess()); persistMulti(); if (document.getElementById("cgWorkerProModal")?.classList.contains("is-open")) renderWorkerModal(); }
  function minimizeCurrentSession(){ setWorkerPersistedUnlocked(true); saveCurrentDraftIntoSession(); curSess().minimized = true; var ov = document.getElementById("cgWorkerProModal"); if (ov) ov.classList.remove("is-open"); dockStackOpen = false; dockSymOpen = false; dockSvcOpen = false; persistMulti(); renderMultiDock(); unlockPageScroll(); }

  /* 9) 3D-VORSCHAU ODER SERVICE-KARTE (MEHRSPRACHIG) */
  function redrawWorkerStage(){
    var st = document.getElementById("cgWp3DStage"); if (!st) return;
    var s = curSess(), lg = getWpLang(s), wt = wpT(lg), src = (uiState.previewIdx >= 0 && s.items[uiState.previewIdx]) ? s.items[uiState.previewIdx] : uiState.draft, c = calcSingleItem(src, lg);
    var lbl = document.getElementById("cgWp3DBadge"), rst = document.getElementById("cgWpReset3D");
    if (rst) rst.textContent = wt.reset3d;
    if (c.isCarpet) {
      st.innerHTML = buildOrbit3DSvg(c.kind, src.shape || "rect", c.effLen, src.wid, true, uiState.yaw, uiState.pitch, "wp");
      if (lbl) lbl.textContent = (uiState.previewIdx >= 0 ? ("#" + (uiState.previewIdx + 1) + " \u00B7 ") : (uiState.editIdx >= 0 ? (wt.editTag + (uiState.editIdx + 1) + " \u00B7 ") : "")) + c.title;
      if (rst) rst.style.display = "";
    } else {
      var dark = isDark();
      st.innerHTML = "<div style=\"padding:18px 12px;text-align:center\"><div style=\"display:inline-flex;padding:4px 12px;border-radius:999px;background:rgba(212,168,78,0.22);color:" + (dark ? "#fde68a" : "#92400e") + ";font-size:11px;font-weight:900;margin-bottom:8px\">" + c.catLbl.toUpperCase() + "</div><div style=\"font-size:15px;font-weight:900;margin-bottom:4px\">" + c.title.replace(/</g,"&lt;") + "</div><div style=\"font-size:12px;opacity:0.78;margin-bottom:10px\">" + c.sTxt + " \u00B7 " + fmtMoney(c.rate, lg) + (c.unit === "Pauschal" ? "" : ("/" + c.unitLoc)) + "</div><div style=\"display:inline-block;padding:6px 16px;border-radius:12px;background:#0f172a;color:#fde68a;font-size:18px;font-weight:900;border:1px solid rgba(232,196,116,0.4)\">" + fmtMoney(c.total, lg) + "</div></div>";
      if (lbl) lbl.textContent = c.catLbl + " \u00B7 " + wt.svcQuoteTag; if (rst) rst.style.display = "none";
    }
  }

  /* 10) WHATSAPP & PNG KOSTENVORANSCHLAG (100% DE / TR / EN + ORIGINAL LOGO + NETZ-BADGE) */
  function buildRichWhatsAppText(){
    var s = curSess(), lg = getWpLang(s), t = CS_I18N[lg] || CS_I18N.de, wt = wpT(lg), list = s.items.length ? s.items : [uiState.draft], sum = computeSessionSummary(s, lg, uiState.draft);
    var cn = (s.customerName || "").trim(), kno = offerShowCustNo ? (s.customerNo || "").trim() : "", adr = getFullAddressStr(s), ph = analyzeGermanPhone(s.customerPhone);
    var d = new Date(), dateStr = String(d.getDate()).padStart(2,"0") + "." + String(d.getMonth()+1).padStart(2,"0") + "." + d.getFullYear();
    var lines = ["\uD83E\uDD81 *CLEAN&GO BERLIN*", "_" + (sum.hasOther ? t.qSubMixed : t.qSubCarpet) + "_", "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501"];
    if (cn || kno) lines.push("\uD83D\uDC64 *" + t.qCust + ":* " + (cn || "\u2014") + (kno ? ("  _(" + t.qCustNo + " " + kno + ")_") : ""));
    if (ph.formatted) lines.push("\uD83D\uDCDE *" + wt.telPfx + "* " + ph.formatted + (ph.carrier ? (" _[" + ph.carrier.label + "]_") : ""));
    if (adr) lines.push("\uD83D\uDCCD *" + t.qAddr + ":* " + adr);
    lines.push("\uD83D\uDCC5 *" + t.qDate + ":* " + dateStr + (sum.hasCarpet ? ("  |  \u2B50 *" + t.qTariff + ":* " + sum.tariff.name) : "")); lines.push("");
    list.forEach(function(it, i){
      var c = calcSingleItem(it, lg);
      if (c.isCarpet) { lines.push("\uD83E\uDDF6 *" + (i + 1) + ". " + c.title + "*" + (c.qty > 1 ? (" *(\u00D7" + c.qty + ")*") : "")); lines.push("   \uD83D\uDCD0 " + c.sTxt + " _(" + fmtNum(c.area, lg) + " m\u00B2)_"); lines.push("   \uD83D\uDCB6 " + fmtMoney(c.rate, lg) + "/m\u00B2  \u279C  *" + fmtMoney(c.total, lg) + "*"); }
      else { lines.push("\u2728 *" + (i + 1) + ". [" + c.catLbl + "] " + c.title + "*"); lines.push("   \uD83D\uDCB6 " + c.sTxt + (c.unit === "Pauschal" ? "" : (" \u00D7 " + fmtMoney(c.rate, lg) + "/" + c.unitLoc)) + "  \u279C  *" + fmtMoney(c.total, lg) + "*"); }
      if (c.exNames.length) lines.push("   \u2795 _" + t.qExtras + ": " + c.exNames.join(", ") + "_");
      if (it.note) lines.push("   \uD83D\uDCDD _" + it.note + "_");
      lines.push("");
    });
    lines.push("\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501");
    if (sum.totArea > 0) lines.push("\uD83D\uDCCA *" + t.qArea + ":* " + fmtNum(sum.totArea, lg) + " m\u00B2 _(" + sum.totCount + " " + wt.posShort + ")_"); else lines.push("\uD83D\uDCCA *" + t.qPos + ":* " + sum.totCount);
    if (Number(s.discountPct) > 0) lines.push("\uD83C\uDFF7\uFE0F *" + getDiscountTitle(s, lg) + " (" + s.discountPct + " %):* -" + fmtMoney(sum.discEur, lg));
    if (Number(s.extraFee) > 0) lines.push("\uD83D\uDE97 *" + t.qFee + ":* +" + fmtMoney(s.extraFee, lg));
    lines.push("\uD83D\uDCB0 *" + t.qTotal + ":* *" + fmtMoney(sum.grand, lg) + "*");
    lines.push("\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501"); lines.push("\uD83D\uDE9A _" + wt.qFoot + "_");
    return lines.join("\n");
  }
  var lastPngDataUrl = "", lastPngBlob = null, lastPngName = "CleanGo_Angebot.png";
  function roundRect(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath(); }
  function loadCleanLogoForCanvas(){ if (window.__CG_CANVAS_LOGO_DATA__) { return new Promise(function(resolve){ var im = new Image(); im.onload = function(){ resolve(im); }; im.onerror = function(){ resolve(null); }; im.src = window.__CG_CANVAS_LOGO_DATA__; }); }  return new Promise(function(resolve){ if (CG_EMBEDDED_LOGO_URL && CG_EMBEDDED_LOGO_URL.indexOf("data:image/") === 0) { var emb = new Image(); emb.onload = function(){ resolve(emb); }; emb.onerror = function(){ resolve(null); }; emb.src = CG_EMBEDDED_LOGO_URL; return; } var srcEl = document.querySelector(".cg-tabs-lion-btn img, header .cg-logo-img, img[src*=\"logo.png\"]"); if (!srcEl || !srcEl.src) { resolve(null); return; } var im = new Image(); im.onload = function(){ try { var t = document.createElement("canvas"); t.width = 4; t.height = 4; t.getContext("2d").drawImage(im, 0, 0, 4, 4); t.toDataURL("image/png"); resolve(im); } catch (_) { resolve(null); } }; im.onerror = function(){ resolve(null); }; im.src = srcEl.src; }); }
    /* V321_CLEANY_STANDING_OFFER */
  var offerShowCleany = true;
  function loadCleanyStandingForCanvas(){
    return new Promise(function(resolve){
      var src = window.__CG_CLEANY_STANDING_DATA__ || "";
      if (src && src.indexOf("data:image/") === 0) {
        var im = new Image(); im.onload = function(){ resolve(im); }; im.onerror = function(){ resolve(null); }; im.src = src; return;
      }
      if (window.location && window.location.protocol !== "file:") {
        var im2 = new Image();
        im2.onload = function(){ try { var t = document.createElement("canvas"); t.width = 4; t.height = 4; t.getContext("2d").drawImage(im2, 0, 0, 4, 4); t.toDataURL("image/png"); resolve(im2); } catch (_) { resolve(null); } };
        im2.onerror = function(){ resolve(null); };
        im2.src = "./assets/cleany_offer_standing.png?v=321";
        return;
      }
      resolve(null);
    });
  }
  function drawCleanyStandingFallback(ctx, cx, bottomY, figH){
    /* Saubere stehende Ganzkoerper-Vektorfigur OHNE Umrandung (Fallback falls PNG fehlt) */
    var s = figH / 120;
    ctx.save();
    ctx.translate(cx, bottomY);
    ctx.scale(s, s);
    /* Schuhe */
    ctx.fillStyle = "#1e293b";
    ctx.beginPath(); ctx.ellipse(-11, -5, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(11, -5, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
    /* Beine / Arbeitshose */
    ctx.fillStyle = "#334155";
    roundRect(ctx, -17, -34, 13, 28, 4); ctx.fill();
    roundRect(ctx, 4, -34, 13, 28, 4); ctx.fill();
    /* Schwanz */
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(16, -34); ctx.quadraticCurveTo(32, -32, 30, -52); ctx.stroke();
    ctx.fillStyle = "#c8321c"; ctx.beginPath(); ctx.arc(30, -55, 5, 0, Math.PI * 2); ctx.fill();
    /* Oberkoerper / Arbeitsjacke */
    ctx.fillStyle = "#1e293b";
    roundRect(ctx, -19, -68, 38, 36, 9); ctx.fill();
    ctx.fillStyle = "#dc2626"; ctx.fillRect(-19, -66, 38, 4);
    ctx.beginPath(); ctx.arc(8, -54, 4.2, 0, Math.PI * 2); ctx.fill();
    /* Arme + blaue Handschuhe (links einladend, rechts Daumen hoch) */
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 9; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-17, -60); ctx.lineTo(-32, -52); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(17, -60); ctx.lineTo(30, -68); ctx.stroke();
    ctx.fillStyle = "#2563eb";
    ctx.beginPath(); ctx.arc(-34, -52, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(31, -70, 6, 0, Math.PI * 2); ctx.fill();
    /* Maehne + Kopf + Cap */
    ctx.fillStyle = "#c8321c";
    var tfs = [[0,-88,18],[-13,-92,7],[13,-92,7],[-14,-82,7],[14,-82,7],[-8,-74,6.5],[8,-74,6.5]];
    for (var i = 0; i < tfs.length; i++) { ctx.beginPath(); ctx.arc(tfs[i][0], tfs[i][1], tfs[i][2], 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.ellipse(0, -87, 13.5, 12.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fef3c7"; ctx.beginPath(); ctx.ellipse(0, -82, 7.8, 5.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1e293b";
    ctx.beginPath(); ctx.arc(-5, -89, 2.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(5, -89, 2.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#78350f"; ctx.beginPath(); ctx.arc(0, -84, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-4.5, -80.5); ctx.quadraticCurveTo(0, -77, 4.5, -80.5); ctx.stroke();
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.moveTo(-13, -97); ctx.quadraticCurveTo(0, -110, 13, -97); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(0, -101, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function drawCleanyStandingOffer(ctx, W, M, sumBottomY, lg, figImg){
    /* Komplett OHNE Umrandung, OHNE Box, OHNE Kreis: freistehende Figur rechts unten + dezenter Text daneben */
    ctx.save();
    var figH = 116;
    var figW = figImg ? Math.round(figH * (figImg.width / Math.max(1, figImg.height))) : 88;
    var figX = W - M - figW - 4;
    var figY = sumBottomY + 12;
    if (figImg) {
      ctx.drawImage(figImg, figX, figY, figW, figH);
    } else {
      drawCleanyStandingFallback(ctx, figX + figW / 2, figY + figH, figH);
    }
    /* Dezenter, serioeser Einzeiler direkt links neben der stehenden Figur (ohne Rahmen!) */
    var kicker = lg === "tr" ? "CLEANY’NİN İPUCU" : (lg === "en" ? "CLEANY’S TIP" : "CLEANYS TIPP");
    var msg1   = lg === "tr" ? "Bu fiyata gerçek kalite –" : (lg === "en" ? "Great price for true quality –" : "Top-Preis für echte Qualität –");
    var msg2   = lg === "tr" ? "hemen randevunuzu ayırtın!" : (lg === "en" ? "best to book your slot right away!" : "am besten gleich Termin sichern!");
    var textRightX = figX - 14;
    ctx.textAlign = "right";
    ctx.fillStyle = "#b91c1c"; ctx.font = "900 12.5px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(kicker, textRightX, figY + 46);
    ctx.fillStyle = "#1e293b"; ctx.font = "700 14.5px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(msg1, textRightX, figY + 67);
    ctx.fillStyle = "#475569"; ctx.font = "600 14px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(msg2, textRightX, figY + 87);
    /* Unverbindlicher Richtpreis-Hinweis links gegenueber */
    var leftNote = lg === "tr" ? "* Ön fiyat teklifidir · Kesin fiyat kontrol sonrası" : (lg === "en" ? "* Non-binding estimate · Final price upon inspection" : "* Unverbindlicher Richtpreis · Endpreis nach Sichtprüfung");
    ctx.textAlign = "left";
    ctx.fillStyle = "#94a3b8"; ctx.font = "600 14.5px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(leftNote, M + 4, figY + 72);
    ctx.restore();
  }
  async function renderQuotePngCard(){
    var s = curSess(), lg = getWpLang(s), t = CS_I18N[lg] || CS_I18N.de, wt = wpT(lg), list = s.items.length ? s.items : [uiState.draft], sum = computeSessionSummary(s, lg, uiState.draft);
    var cn = (s.customerName || "").trim(), kno = offerShowCustNo ? (s.customerNo || "").trim() : "", adr = getFullAddressStr(s), ph = analyzeGermanPhone(s.customerPhone);
    var d = new Date(), dateStr = String(d.getDate()).padStart(2,"0") + "." + String(d.getMonth()+1).padStart(2,"0") + "." + d.getFullYear(), kvNo = "KV-" + d.getFullYear() + String(d.getMonth()+1).padStart(2,"0") + String(d.getDate()).padStart(2,"0") + "-" + String(d.getHours()).padStart(2,"0") + String(d.getMinutes()).padStart(2,"0");
    var logoIm = await loadCleanLogoForCanvas(), cleanyFigIm = offerShowCleany ? (await loadCleanyStandingForCanvas()) : null, W = 1080, M = 52, CW = W - M * 2, custBoxH = 98 + (adr ? 30 : 0) + (ph.formatted ? 32 : 0);
    var rowHeights = list.map(function(it){ var c = calcSingleItem(it, lg), h = 92; if (c.exNames.length) h += 28; if (it.note) h += 26; return h; });
    var rowsTotalH = rowHeights.reduce(function(a, b){ return a + b + 14; }, 0), sumH = 190 + (Number(s.discountPct) > 0 ? 34 : 0) + (Number(s.extraFee) > 0 ? 34 : 0) + (sum.exTot > 0 ? 34 : 0);
    var H = 236 + custBoxH + 22 + rowsTotalH + sumH + (offerShowCleany ? 216 : 115), cv = document.createElement("canvas"); cv.width = W; cv.height = H; var ctx = cv.getContext("2d");
    ctx.clearRect(0, 0, W, H); ctx.save(); ctx.shadowColor = "rgba(15,23,42,0.16)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; roundRect(ctx, 22, 22, W - 44, H - 44, 56); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.restore(); roundRect(ctx, 22, 22, W - 44, H - 44, 56); ctx.strokeStyle = "rgba(203,213,225,0.92)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.save(); roundRect(ctx, 22, 22, W - 44, H - 44, 56); ctx.clip(); var hg = ctx.createLinearGradient(22, 22, W - 22, 218); hg.addColorStop(0, "#0b1122"); hg.addColorStop(0.55, "#131f3a"); hg.addColorStop(1, "#1e293b"); ctx.fillStyle = hg; ctx.fillRect(22, 22, W - 44, 194); ctx.fillStyle = "#2CA4BE"; ctx.fillRect(22, 210, W - 44, 6); ctx.restore();
    roundRect(ctx, M, 52, 128, 128, 32); ctx.fillStyle = "rgba(255,255,255,0.97)"; ctx.fill(); ctx.strokeStyle = "#2CA4BE"; ctx.lineWidth = 3; ctx.stroke();
    if (logoIm) { var maxS = 110, ratio = Math.min(maxS / logoIm.width, maxS / logoIm.height), dw = logoIm.width * ratio, dh = logoIm.height * ratio; ctx.drawImage(logoIm, M + (128 - dw) / 2, 52 + (128 - dh) / 2, dw, dh); } else { ctx.fillStyle = "#0f172a"; ctx.font = "900 38px \"Segoe UI\", Arial, sans-serif"; ctx.textAlign = "center"; ctx.fillText("C&G", M + 64, 130); ctx.textAlign = "left"; }
    var hx = M + 150; ctx.fillStyle = "#5CC8DF"; ctx.font = "800 18px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(t.qTitle + "  \u00B7  " + kvNo, hx, 84); ctx.fillStyle = "#ffffff"; ctx.font = "900 42px \"Segoe UI\", Arial, sans-serif"; ctx.fillText("Clean&Go Berlin", hx, 132); ctx.fillStyle = "#cbd5e1"; ctx.font = "600 20px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(sum.hasOther ? t.qSubMixed : t.qSubCarpet, hx, 166);
    var y = 238; ctx.save(); roundRect(ctx, M, y, CW, custBoxH, 26); ctx.fillStyle = "#f8fafc"; ctx.fill(); ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2; ctx.stroke(); ctx.clip(); ctx.fillStyle = CUSTOMER_COLORS[s.colorIdx % CUSTOMER_COLORS.length] || "#2CA4BE"; ctx.fillRect(M, y, 10, custBoxH); ctx.restore();
    var cy = y + 32; ctx.fillStyle = "#64748b"; ctx.font = "800 16px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(t.qCust.toUpperCase() + (kno ? ("  \u00B7  " + t.qCustNo.toUpperCase() + ": " + kno) : ""), M + 26, cy);
    cy += 36; ctx.fillStyle = "#0f172a"; ctx.font = "900 26px \"Segoe UI\", Arial, sans-serif"; var custTitle = cn || (kno ? (t.qCustNo + " " + kno) : "\u2014"); if (custTitle.length > 32) custTitle = custTitle.slice(0, 31) + "\u2026"; ctx.fillText(custTitle, M + 26, cy);
    if (ph.formatted) { cy += 26; var telTxt = wt.telPfx + " " + ph.formatted; ctx.fillStyle = "#475569"; ctx.font = "700 15.5px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(telTxt, M + 26, cy); if (ph.carrier) { var bx = M + 36 + ctx.measureText(telTxt).width; ctx.font = "900 12.5px \"Segoe UI\", Arial, sans-serif"; var bw = Math.max(48, ctx.measureText(ph.carrier.label).width + 20); roundRect(ctx, bx, cy - 16, bw, 22, 11); ctx.fillStyle = ph.carrier.bg || "#0f172a"; ctx.fill(); ctx.fillStyle = ph.carrier.fg || "#ffffff"; ctx.textAlign = "center"; ctx.fillText(ph.carrier.label, bx + bw / 2, cy - 1); ctx.textAlign = "left"; } }
    if (adr) { cy += 28; ctx.fillStyle = "#334155"; ctx.font = "600 17.5px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(adr.length > 52 ? (adr.slice(0, 51) + "\u2026") : adr, M + 26, cy); }
    ctx.textAlign = "right"; ctx.fillStyle = "#64748b"; ctx.font = "700 17.5px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(t.qDate + ": " + dateStr + "  \u00B7  " + t.qValid, W - M - 24, y + 36); if (sum.hasCarpet) { ctx.fillStyle = "#b45309"; ctx.font = "900 22px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(t.qTariff + ": " + sum.tariff.name, W - M - 24, y + 72); } ctx.textAlign = "left"; y += custBoxH + 22;
    list.forEach(function(it, i){
      var c = calcSingleItem(it, lg), rh = rowHeights[i]; roundRect(ctx, M, y, CW, rh, 24); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.8; ctx.stroke();
      roundRect(ctx, M + 18, y + 18, 48, 34, 10); ctx.fillStyle = "#0f172a"; ctx.fill(); ctx.fillStyle = "#fde68a"; ctx.font = "900 18px \"Segoe UI\", Arial, sans-serif"; ctx.textAlign = "center"; ctx.fillText("#" + (i + 1), M + 42, y + 41); ctx.textAlign = "left";
      var titleTxt = (c.isCarpet ? "" : ("[" + c.catLbl + "] ")) + c.title + (c.isCarpet && c.qty > 1 ? (" (\u00D7" + c.qty + ")") : ""); if (titleTxt.length > 40) titleTxt = titleTxt.slice(0, 39) + "\u2026";
      ctx.fillStyle = "#0f172a"; ctx.font = "900 23.5px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(titleTxt, M + 80, y + 43);
      var subLine = c.isCarpet ? (c.sTxt + "  \u00B7  " + fmtNum(c.area, lg) + " m\u00B2  \u00B7  " + fmtMoney(c.rate, lg) + "/m\u00B2") : (c.sTxt + (c.unit === "Pauschal" ? "" : ("  \u00B7  " + fmtMoney(c.rate, lg) + "/" + c.unitLoc)));
      ctx.fillStyle = "#475569"; ctx.font = "600 18.5px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(subLine, M + 80, y + 74);
      var subY = y + 102; if (c.exNames.length) { ctx.fillStyle = "#92400e"; ctx.font = "700 17px \"Segoe UI\", Arial, sans-serif"; ctx.fillText("+ " + t.qExtras + ": " + c.exNames.join(", "), M + 80, subY); subY += 28; } if (it.note) { ctx.fillStyle = "#64748b"; ctx.font = "italic 600 17px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(t.qNote + ": " + it.note, M + 80, subY); }
      ctx.textAlign = "right"; ctx.fillStyle = "#b91c1c"; ctx.font = "900 28px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(fmtMoney(c.total, lg), W - M - 24, y + 52); ctx.textAlign = "left"; y += rh + 14;
    });
    y += 6; roundRect(ctx, M, y, CW, sumH, 30); var sg = ctx.createLinearGradient(M, y, M + CW, y + sumH); sg.addColorStop(0, "#0f172a"); sg.addColorStop(1, "#1e293b"); ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = "#d4a84e"; ctx.lineWidth = 2.6; ctx.stroke();
    var sy = y + 44; function drawSumRow(k, v, col){ ctx.fillStyle = col || "#cbd5e1"; ctx.font = "700 21px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(k, M + 28, sy); ctx.textAlign = "right"; ctx.fillStyle = col || "#f8fafc"; ctx.fillText(v, W - M - 28, sy); ctx.textAlign = "left"; sy += 34; }
    if (sum.totArea > 0) drawSumRow(t.qArea, sum.totCount + " " + wt.posShort + "  \u00B7  " + fmtNum(sum.totArea, lg) + " m\u00B2", "#e2e8f0"); else drawSumRow(t.qPos, String(sum.totCount), "#e2e8f0");
    drawSumRow(t.qSubSum + (sum.hasCarpet ? (" (" + sum.tariff.name + ")") : ""), fmtMoney(sum.sub, lg), "#cbd5e1");
    if (sum.exTot > 0) drawSumRow(t.qExtras, fmtMoney(sum.exTot, lg), "#cbd5e1");
    if (Number(s.discountPct) > 0) drawSumRow(getDiscountTitle(s, lg) + " (" + s.discountPct + " %)", "-" + fmtMoney(sum.discEur, lg), "#86efac");
    if (Number(s.extraFee) > 0) drawSumRow(t.qFee, "+" + fmtMoney(s.extraFee, lg), "#cbd5e1");
    ctx.strokeStyle = "rgba(232,196,116,0.35)"; ctx.lineWidth = 1.5; ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.moveTo(M + 26, sy - 8); ctx.lineTo(W - M - 26, sy - 8); ctx.stroke(); ctx.setLineDash([]);
    sy += 38; ctx.fillStyle = "#ffffff"; ctx.font = "900 28px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(t.qTotal, M + 28, sy); ctx.textAlign = "right"; ctx.fillStyle = "#fde68a"; ctx.font = "900 44px \"Segoe UI\", Arial, sans-serif"; ctx.fillText(fmtMoney(sum.grand, lg), W - M - 28, sy + 4); ctx.textAlign = "left";
    if (offerShowCleany) drawCleanyStandingOffer(ctx, W, M, y + sumH, lg, cleanyFigIm);
    ctx.fillStyle = "#64748b"; ctx.font = "700 17px \"Segoe UI\", Arial, sans-serif"; ctx.textAlign = "center"; ctx.fillText(wt.qFoot, W / 2, H - (offerShowCleany ? 42 : 56)); ctx.textAlign = "left";
    var safeCust = (cn || kno || wt.custPrefix).replace(/[^a-zA-Z0-9\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC\u00DF_-]+/g, "_").slice(0, 26);
    lastPngName = wt.filePfx + safeCust + "_" + kvNo + ".png"; lastPngDataUrl = cv.toDataURL("image/png");
    lastPngBlob = await new Promise(function(res){ cv.toBlob(function(b){ res(b); }, "image/png"); });
    return { dataUrl: lastPngDataUrl, blob: lastPngBlob, name: lastPngName };
  }
  function syncPngModalLang(){
    var wt = wpT();
    var h = document.getElementById("cgPngHeadTitle"); if (h) h.textContent = wt.pngHead;
    var d = document.getElementById("cgPngDlBtn"); if (d) d.textContent = wt.pngSave;
    var sh = document.getElementById("cgPngShareBtn"); if (sh) sh.innerHTML = buildPngShareBtnHtml451(wt.pngShare);
    var cl = document.getElementById("cgPngCleanyLbl"); if (cl) { var clg = getWpLang(); cl.textContent = clg === "tr" ? "Cleany figürünü ekle (göndermeden önce seç)" : (clg === "en" ? "Include Cleany figure (toggle before sending)" : "Cleany-Figur auf Angebot anzeigen (vor Versand abwählbar)"); }
    var cc = document.getElementById("cgPngCleanyChk"); if (cc) cc.checked = !!offerShowCleany; var cnLbl = document.getElementById("cgPngCustNoLbl"); if (cnLbl) cnLbl.textContent = getCustNoToggleLabel452(getWpLang()); var cnChk = document.getElementById("cgPngCustNoChk"); if (cnChk) cnChk.checked = !!offerShowCustNo;
  }
  window.__cgV323WpBridge = {
    getSession: function(){ return curSess(); },
    getAllSessions: function(){ try { var a = multi.sessions; return Array.isArray(a) ? a : [curSess()]; } catch (_) { return [curSess()]; } },
    getLang: function(s){ return getWpLang(s); },
    getAddress: function(s){ return getFullAddressStr(s || curSess()); },
    analyzePhone: function(p){ return analyzeGermanPhone(p); },
    getSummary: function(s, lg){ return computeSessionSummary(s || curSess(), lg, uiState.draft); },
    fmtMoney: function(n, lg){ return fmtMoney(n, lg); },
    loadLogo: function(){ return loadCleanLogoForCanvas(); },
    loadCleany: function(){ return (typeof loadCleanyStandingForCanvas === "function") ? loadCleanyStandingForCanvas() : Promise.resolve(null); }
  };
  function ensurePngPreviewModal(){
    if (document.getElementById("cgWpPngModal")) { syncPngModalLang(); return; }
    var wt = wpT(), m = document.createElement("div"); m.id = "cgWpPngModal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    m.innerHTML = "<div class=\"cg-png-card\"><div class=\"cg-png-head\"><strong id=\"cgPngHeadTitle\">" + wt.pngHead + "</strong><button type=\"button\" class=\"cg-cs-close\" id=\"cgPngClose\" aria-label=\"Close\">\u2715</button></div><div class=\"cg-png-body\"><img id=\"cgPngPreviewImg\" alt=\"Quote\"></div><div class=\"cg-png-cleany-bar\" style=\"display:flex;align-items:center;justify-content:center;padding:8px 14px;border-top:1px solid rgba(148,163,184,0.22);background:rgba(248,250,252,0.75)\"><label style=\"display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:12.5px;font-weight:800;color:#0f172a;user-select:none\"><input type=\"checkbox\" id=\"cgPngCleanyChk\" checked style=\"width:16px;height:16px;accent-color:#c91926;cursor:pointer\"><span>🦁 <span id=\"cgPngCleanyLbl\">Cleany-Figur auf Angebot anzeigen (vor Versand abwählbar)</span></span></label><label class=\"cg-png-opt-lbl452\"><input type=\"checkbox\" id=\"cgPngCustNoChk\" class=\"cg-png-opt-chk452\"><span>\uD83C\uDD94 <span id=\"cgPngCustNoLbl\">Kunden-Nr. anzeigen (optional)</span></span></label></div><div class=\"cg-png-foot\"><button type=\"button\" class=\"cg-wp-btn is-png\" id=\"cgPngDlBtn\">" + wt.pngSave + "</button><button type=\"button\" class=\"cg-wp-btn is-wa\" id=\"cgPngShareBtn\">" + buildPngShareBtnHtml451(wt.pngShare) + "</button></div></div>";
    document.body.appendChild(m);
    var closeP = function(){ m.classList.remove("is-open"); unlockPageScroll(); };
    m.addEventListener("click", function(e){ if (e.target === m) closeP(); }); document.getElementById("cgPngClose").addEventListener("click", closeP);
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && m.classList.contains("is-open")) { e.stopPropagation(); closeP(); } });
    function dlNow(){ if (!lastPngDataUrl) return; var a = document.createElement("a"); a.href = lastPngDataUrl; a.download = lastPngName; a.style.display = "none"; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); }, 300); try { if (typeof showToast === "function") showToast(wpT().toastPng + lastPngName); } catch (_) {} }
    document.getElementById("cgPngDlBtn").addEventListener("click", dlNow);
    var custNoChkEl = document.getElementById("cgPngCustNoChk");
    if (custNoChkEl) {
      custNoChkEl.checked = !!offerShowCustNo;
      custNoChkEl.addEventListener("change", async function(){
        offerShowCustNo = !!custNoChkEl.checked;
        custNoChkEl.disabled = true;
        try {
          var freshCn = await renderQuotePngCard();
          var prevImgCn = document.getElementById("cgPngPreviewImg");
          if (prevImgCn && freshCn && freshCn.dataUrl) prevImgCn.src = freshCn.dataUrl;
        } finally {
          custNoChkEl.disabled = false;
        }
      });
    }
    var cleanyChkEl = document.getElementById("cgPngCleanyChk");
    if (cleanyChkEl) {
      cleanyChkEl.checked = !!offerShowCleany;
      cleanyChkEl.addEventListener("change", async function(){
        offerShowCleany = !!cleanyChkEl.checked;
        cleanyChkEl.disabled = true;
        try {
          var fresh = await renderQuotePngCard();
          var prevImg = document.getElementById("cgPngPreviewImg");
          if (prevImg && fresh && fresh.dataUrl) prevImg.src = fresh.dataUrl;
        } finally { cleanyChkEl.disabled = false; }
      });
    }
    document.getElementById("cgPngShareBtn").addEventListener("click", async function(){ try { if (lastPngBlob && typeof File === "function" && navigator.share && navigator.canShare) { var f = new File([lastPngBlob], lastPngName, { type: "image/png" }); if (navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: "Clean&Go Berlin " + (CS_I18N[getWpLang()] || CS_I18N.de).qTitle, text: buildRichWhatsAppText() }); return; } } } catch (e) { if (e && e.name === "AbortError") return; } dlNow(); openWorkerWhatsApp(); });
  }
  function openWorkerWhatsApp(){ var s = curSess(), txt = buildRichWhatsAppText(); try { navigator.clipboard.writeText(txt); } catch (_) {} var np = normalizeWaPhone(s.customerPhone), url = np ? ("https://api.whatsapp.com/send?phone=" + np + "&text=" + encodeURIComponent(txt)) : ("https://api.whatsapp.com/send?text=" + encodeURIComponent(txt)); if (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "")) window.location.href = url; else window.open(url, "_blank", "noopener"); }

  /* 11) MITARBEITER-MODAL DOM & LOGIK (100% MEHRSPRACHIG DE / TR / EN) */
  function updatePhoneFieldUI(allowReformat){
    var inp = document.getElementById("cgWpCustPhone"), badge = document.getElementById("cgWpPhoneNetBadge"); if (!inp) return;
    var res = analyzeGermanPhone(inp.value);
    if (allowReformat && res.formatted && res.formatted !== inp.value) { var atEnd = (inp.selectionStart === inp.value.length); inp.value = res.formatted; if (atEnd) { try { inp.setSelectionRange(res.formatted.length, res.formatted.length); } catch (_) {} } }
    curSess().customerPhone = inp.value;
    if (badge) { badge.className = "cg-net-badge"; if (res.carrier) { badge.textContent = res.carrier.label; badge.classList.add("is-show", "is-" + res.carrier.code); } else { badge.textContent = ""; } }
  }
  function ensureWorkerModal(){
    if (document.getElementById("cgWorkerProModal")) return;
    var ov = document.createElement("div"); ov.id = "cgWorkerProModal"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    ov.innerHTML = "<div class=\"cg-wp-card\"><div class=\"cg-modal-fixed-top\"><div class=\"cg-cs-head\"><div class=\"cg-cs-head-txt\"><div class=\"cg-cs-kicker\" id=\"cgWpKicker\"></div><h3 class=\"cg-cs-title\" id=\"cgWpTitle\"></h3></div><div class=\"cg-wp-head-btns\"><button type=\"button\" class=\"cg-wp-lock-ico\" id=\"cgWpHeadLockBtn\" aria-label=\"Lock\">\uD83D\uDD12</button><button type=\"button\" class=\"cg-wp-min-btn\" id=\"cgWpMinBtn\" aria-label=\"Minimize\">\u2500</button><button type=\"button\" class=\"cg-cs-close\" id=\"cgWpClose\" aria-label=\"Close\">\u2715</button></div></div><div class=\"cg-wp-tabs-row\" id=\"cgWpCustTabs\"></div><div class=\"cg-wp-cust-bar\"><input type=\"text\" class=\"cg-wp-cust-in\" id=\"cgWpCustName\"><div class=\"cg-wp-phone-wrap\"><input type=\"tel\" class=\"cg-wp-cust-in\" id=\"cgWpCustPhone\"><span class=\"cg-net-badge\" id=\"cgWpPhoneNetBadge\"></span></div><button type=\"button\" class=\"cg-wp-addr-tog\" id=\"cgWpAddrTog\">\uD83D\uDCCD +</button></div></div><div class=\"cg-modal-scroll-body\"><div class=\"cg-wp-addr-panel\" id=\"cgWpAddrPanel\"><div class=\"cg-wp-addr-grid\"><div class=\"cg-wp-fld\"><label for=\"cgWpCustNo\" id=\"cgWpCustNoLbl\"></label><input type=\"text\" id=\"cgWpCustNo\"></div><div class=\"cg-wp-fld cg-addr-sug-wrap\"><label for=\"cgWpAddrStreet\" id=\"cgWpStreetLbl\"></label><input type=\"text\" id=\"cgWpAddrStreet\" autocomplete=\"off\"><div class=\"cg-addr-suggest\" id=\"cgWpAddrSug\"></div></div><div class=\"cg-wp-fld\"><label for=\"cgWpAddrZip\" id=\"cgWpZipLbl\"></label><input type=\"text\" id=\"cgWpAddrZip\" maxlength=\"5\" inputmode=\"numeric\" placeholder=\"12043\"></div><div class=\"cg-wp-fld\"><label for=\"cgWpAddrCity\" id=\"cgWpCityLbl\"></label><input type=\"text\" id=\"cgWpAddrCity\" placeholder=\"Berlin\"></div></div></div><div class=\"cg-wp-svc-bar\" id=\"cgWpSvcBar\"></div><div class=\"cg-wp-grid\"><div><div class=\"cg-wp-editor\"><div class=\"cg-wp-ed-head\"><span class=\"cg-wp-ed-title\" id=\"cgWpEdTitle\"></span><span class=\"cg-wp-slot-badge\" id=\"cgWpSlotBadge\">0 / 25</span></div><div id=\"cgWpCarpetFields\"><div class=\"cg-cs-pills-bar is-types\" id=\"cgWpTypePills\"></div><div class=\"cg-cs-pills-bar is-shapes\" id=\"cgWpShapePills\"></div><div class=\"cg-wp-num-grid\"><div class=\"cg-wp-fld\"><label for=\"cgWpLen\" id=\"cgWpLenLbl\"></label><input type=\"number\" id=\"cgWpLen\" min=\"0.3\" max=\"20\" step=\"0.1\" value=\"2.5\"><input type=\"range\" id=\"cgWpLenRng\" min=\"0.4\" max=\"10\" step=\"0.1\" value=\"2.5\"></div><div class=\"cg-wp-fld\" id=\"cgWpWidWrap\"><label for=\"cgWpWid\" id=\"cgWpWidLbl\"></label><input type=\"number\" id=\"cgWpWid\" min=\"0.3\" max=\"20\" step=\"0.1\" value=\"1.8\"><input type=\"range\" id=\"cgWpWidRng\" min=\"0.4\" max=\"8\" step=\"0.1\" value=\"1.8\"></div><div class=\"cg-wp-fld\"><label for=\"cgWpQty\" id=\"cgWpQtyLbl\"></label><input type=\"number\" id=\"cgWpQty\" min=\"1\" max=\"25\" step=\"1\" value=\"1\"><input type=\"range\" id=\"cgWpQtyRng\" min=\"1\" max=\"10\" step=\"1\" value=\"1\"></div><div class=\"cg-wp-fld\"><label for=\"cgWpRate\" id=\"cgWpRateLbl\"></label><input type=\"number\" id=\"cgWpRate\" min=\"0\" max=\"200\" step=\"0.5\"></div></div><div class=\"cg-wp-fringe-bar\" id=\"cgWpFringeBar\" style=\"margin-top:6px\"><label><input type=\"checkbox\" id=\"cgWpFringeChk\"> <span id=\"cgWpFringeTxt\"></span></label><span id=\"cgWpFringeTag\"></span></div><div class=\"cg-cs-presets\" id=\"cgWpPresets\" style=\"margin-top:6px\"></div><div class=\"cg-cs-extras-grid\" id=\"cgWpExtrasGrid\" style=\"margin-top:6px\"></div></div><div id=\"cgWpOtherSvcFields\" style=\"display:none\"><div class=\"cg-wp-svc-presets\" id=\"cgWpSvcPresets\" style=\"margin-bottom:6px\"></div><div class=\"cg-wp-fld\" style=\"margin-bottom:6px\"><label for=\"cgWpSvcTitle\" id=\"cgWpSvcTitleLbl\"></label><input type=\"text\" id=\"cgWpSvcTitle\"></div><div class=\"cg-wp-svc-num-grid\"><div class=\"cg-wp-fld\"><label for=\"cgWpSvcQty\" id=\"cgWpSvcQtyLbl\"></label><input type=\"number\" id=\"cgWpSvcQty\" min=\"0.5\" max=\"500\" step=\"0.5\" value=\"2\"></div><div class=\"cg-wp-fld\"><label for=\"cgWpSvcUnit\" id=\"cgWpSvcUnitLbl\"></label><select class=\"cg-wp-sel\" id=\"cgWpSvcUnit\"><option value=\"Std.\">Std.</option><option value=\"m\u00B2\">m\u00B2</option><option value=\"Stk.\">Stk.</option><option value=\"Pauschal\">Pauschal</option></select></div><div class=\"cg-wp-fld\"><label for=\"cgWpSvcPrice\" id=\"cgWpSvcPriceLbl\"></label><input type=\"number\" id=\"cgWpSvcPrice\" min=\"0\" max=\"25000\" step=\"1\" value=\"45\"></div></div></div><div class=\"cg-wp-note-row\"><div class=\"cg-wp-fld\"><label for=\"cgWpCEx\" id=\"cgWpCExLbl\"></label><input type=\"number\" id=\"cgWpCEx\" min=\"0\" max=\"500\" step=\"1\" value=\"0\"></div><div class=\"cg-wp-fld\"><label for=\"cgWpNote\" id=\"cgWpNoteLbl\"></label><input type=\"text\" id=\"cgWpNote\"></div></div><div class=\"cg-wp-ed-foot\"><div class=\"cg-wp-live-pill\" id=\"cgWpDraftLive\"></div><div style=\"display:flex;gap:6px;flex-shrink:0\"><button type=\"button\" class=\"cg-wp-cancel-btn\" id=\"cgWpCancelEdit\" style=\"display:none\"></button><button type=\"button\" class=\"cg-wp-save-btn\" id=\"cgWpSaveBtn\"></button></div></div></div><div class=\"cg-wp-list-card\"><div class=\"cg-wp-list-head\"><strong id=\"cgWpListTitle\"></strong><button type=\"button\" class=\"cg-wp-clear-all\" id=\"cgWpClearAll\"></button></div><div class=\"cg-wp-table-wrap\" id=\"cgWpSavedList\"></div></div></div><div class=\"cg-wp-right\"><div class=\"cg-cs-stage-wrap\" style=\"padding:8px 8px 6px\"><div class=\"cg-cs-stage-top\"><span class=\"cg-cs-kind-badge\" id=\"cgWp3DBadge\"></span><button type=\"button\" class=\"cg-3d-reset-btn\" id=\"cgWpReset3D\"></button></div><div class=\"cg-3d-stage\" id=\"cgWp3DStage\"></div></div><div class=\"cg-wp-global-bar\"><div class=\"cg-cs-pills-bar is-tariffs\" id=\"cgWpTariffPills\" style=\"margin-bottom:0\"></div><div class=\"cg-wp-disc-row\"><div class=\"cg-wp-fld\"><label for=\"cgWpDiscLbl\" id=\"cgWpDiscTypeLbl\"></label><select class=\"cg-wp-sel\" id=\"cgWpDiscLbl\"><option value=\"stamm\"></option><option value=\"langj\"></option><option value=\"menge\"></option><option value=\"sonder\"></option></select></div><div class=\"cg-wp-fld\"><label for=\"cgWpDisc\" id=\"cgWpDiscPctLbl\"></label><input type=\"number\" id=\"cgWpDisc\" min=\"0\" max=\"90\" step=\"1\" value=\"0\"></div><div class=\"cg-wp-fld\"><label for=\"cgWpFee\" id=\"cgWpFeeLbl\"></label><input type=\"number\" id=\"cgWpFee\" min=\"0\" max=\"500\" step=\"1\" value=\"0\"></div></div><div class=\"cg-wp-lang-row\"><span class=\"cg-wp-lang-lbl\" id=\"cgWpLangRowLbl\"></span><div class=\"cg-wp-qlang\" id=\"cgWpQLang\"><button type=\"button\" class=\"cg-wp-qlbtn\" data-ql=\"de\">DE</button><button type=\"button\" class=\"cg-wp-qlbtn\" data-ql=\"tr\">TR</button><button type=\"button\" class=\"cg-wp-qlbtn\" data-ql=\"en\">EN</button></div></div></div><div class=\"cg-wp-sum-box\" id=\"cgWpSumBox\"></div><div class=\"cg-calc-offer-wrap\" id=\"cgCalcSendOfferWrap\"><button type=\"button\" id=\"cgCalcSendOfferBtn\" class=\"cg-calc-offer-btn\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><polyline points=\"14 2 14 8 20 8\"/><line x1=\"16\" y1=\"13\" x2=\"8\" y2=\"13\"/><line x1=\"16\" y1=\"17\" x2=\"8\" y2=\"17\"/></svg><span>Angebot an Kunden senden</span></button></div><div class=\"cg-wp-acts\"><button type=\"button\" class=\"cg-wp-btn is-wa\" id=\"cgWpWaBtn\"></button><button type=\"button\" class=\"cg-wp-btn is-png\" id=\"cgWpPngBtn\"></button><button type=\"button\" class=\"cg-wp-btn is-copy\" id=\"cgWpCopyBtn\"></button><button type=\"button\" class=\"cg-wp-btn is-lock\" id=\"cgWpLockBtn\"></button></div></div></div></div></div>";
    document.body.appendChild(ov);
    ov.addEventListener("click", function(e){ if (e.target === ov && Date.now() >= openGuardUntil) closeWorkerModal(); });
    document.getElementById("cgWpClose").addEventListener("click", closeWorkerModal);
    document.getElementById("cgWpMinBtn").addEventListener("click", minimizeCurrentSession); var _cgOfferBtn440 = document.getElementById("cgCalcSendOfferBtn"); if (_cgOfferBtn440) _cgOfferBtn440.addEventListener("click", function(){ var _b440 = document.getElementById("cgWpPngBtn"); if (_b440) _b440.click(); });
    document.getElementById("cgWpHeadLockBtn")?.addEventListener("click", lockWorkerNow);
    document.addEventListener("click", function(e){ if (modalCustMenuOpen && !e.target.closest(".cg-wp-csel-wrap")) { modalCustMenuOpen = false; document.getElementById("cgWpCselMenu")?.classList.remove("is-open"); } });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && ov.classList.contains("is-open") && !document.getElementById("cgWpPngModal")?.classList.contains("is-open")) closeWorkerModal(); });
    document.getElementById("cgWpReset3D").addEventListener("click", function(){ uiState.yaw = DEFAULT_YAW; uiState.pitch = DEFAULT_PITCH; redrawWorkerStage(); });
    wireOrbitDrag(document.getElementById("cgWp3DStage"), function(){ return { yaw: uiState.yaw, pitch: uiState.pitch }; }, function(y, p){ uiState.yaw = y; uiState.pitch = p; }, redrawWorkerStage);
    document.getElementById("cgWpAddrTog").addEventListener("click", function(){ uiState.addrOpen = !uiState.addrOpen; document.getElementById("cgWpAddrPanel").classList.toggle("is-open", uiState.addrOpen); updateAddrTogBadge(); });
    function bindSessField(id, key){ document.getElementById(id).addEventListener("input", function(e){ curSess()[key] = e.target.value; persistMulti(); renderCustTabs(); updateWorkerListTitle(); updateAddrTogBadge(); renderWorkerTotals(); }); }
    bindSessField("cgWpCustName", "customerName"); bindSessField("cgWpCustNo", "customerNo"); bindSessField("cgWpAddrCity", "addrCity");
    var phInp = document.getElementById("cgWpCustPhone");
    phInp.addEventListener("input", function(){ updatePhoneFieldUI(true); persistMulti(); renderWorkerTotals(); });
    phInp.addEventListener("blur",  function(){ updatePhoneFieldUI(true); persistMulti(); renderWorkerTotals(); });
    var stInp = document.getElementById("cgWpAddrStreet"), zpInp = document.getElementById("cgWpAddrZip"), ctInp = document.getElementById("cgWpAddrCity"), sugBox = document.getElementById("cgWpAddrSug");
    function hideAddrSug(){ sugBox.classList.remove("is-open"); sugBox.innerHTML = ""; }
    function showAddrSug(items){ if (!items || !items.length) { hideAddrSug(); return; } sugBox.innerHTML = items.map(function(it, idx){ return "<button type=\"button\" class=\"cg-addr-sug-item\" data-asug=\"" + idx + "\"><strong>" + it.street.replace(/</g,"&lt;") + "</strong><span>" + [it.zip, it.city].filter(Boolean).join(" ").replace(/</g,"&lt;") + "</span></button>"; }).join(""); sugBox.classList.add("is-open"); sugBox.querySelectorAll("[data-asug]").forEach(function(btn){ btn.addEventListener("click", function(){ var pick = items[Number(btn.getAttribute("data-asug") || 0)]; if (!pick) return; var s = curSess(); s.addrStreet = pick.street; if (pick.zip) s.addrZip = pick.zip; if (pick.city) s.addrCity = pick.city; stInp.value = s.addrStreet; zpInp.value = s.addrZip; ctInp.value = s.addrCity; hideAddrSug(); persistMulti(); updateAddrTogBadge(); renderWorkerTotals(); }); }); }
    stInp.addEventListener("input", function(){ var s = curSess(); s.addrStreet = stInp.value; persistMulti(); updateAddrTogBadge(); renderWorkerTotals(); fetchOsmAddressSuggestions(stInp.value, (s.addrZip || "").trim(), showAddrSug); });
    zpInp.addEventListener("input", function(){ var s = curSess(); s.addrZip = zpInp.value.replace(/\D/g, "").slice(0, 5); zpInp.value = s.addrZip; var autoCity = lookupPlzOffline(s.addrZip); if (autoCity) { s.addrCity = autoCity; ctInp.value = autoCity; } persistMulti(); updateAddrTogBadge(); renderWorkerTotals(); if (s.addrZip.length === 5 && (stInp.value || "").trim().length >= 3) fetchOsmAddressSuggestions(stInp.value, s.addrZip, showAddrSug); });
    document.addEventListener("click", function(e){ if (!e.target.closest(".cg-addr-sug-wrap")) hideAddrSug(); });
    document.getElementById("cgWpQLang").querySelectorAll("[data-ql]").forEach(function(b){ b.addEventListener("click", function(){ var ql = b.getAttribute("data-ql") || "de"; curSess().quoteLang = ql; curSess().manualLangLock = true; persistMulti(); syncPngModalLang(); renderWorkerModal(); }); });
    document.getElementById("cgWpDiscLbl").addEventListener("change", function(e){ curSess().discountLabel = e.target.value || "stamm"; persistMulti(); renderWorkerTotals(); });
    document.getElementById("cgWpDisc").addEventListener("input", function(e){ curSess().discountPct = Math.max(0, Math.min(95, parseFloat(e.target.value) || 0)); persistMulti(); renderWorkerTotals(); });
    document.getElementById("cgWpFee").addEventListener("input", function(e){ curSess().extraFee = Math.max(0, parseFloat(e.target.value) || 0); persistMulti(); renderWorkerTotals(); });
    function commitDraftLive(){ var s = curSess(); uiState.previewIdx = -1; if (uiState.editIdx < 0) { s.savedDraft = JSON.parse(JSON.stringify(uiState.draft)); persistMulti(); } if (uiState.editIdx >= 0 && uiState.editIdx < s.items.length) { s.items[uiState.editIdx] = JSON.parse(JSON.stringify(uiState.draft)); persistMulti(); updateSavedRowInline(uiState.editIdx); } updateWorkerDraftPreview(); renderWorkerTotals(); }
    function bindWorkerSliderPair(numId, rngId, key, minV, maxV, isInt){ var n = document.getElementById(numId), r = document.getElementById(rngId); n.addEventListener("input", function(){ var v = isInt ? Math.max(minV, Math.min(maxV, parseInt(n.value, 10) || minV)) : Math.max(minV, Math.min(maxV, parseFloat(n.value) || minV)); uiState.draft[key] = v; r.value = String(Math.min(Number(r.max), Math.max(Number(r.min), v))); commitDraftLive(); }); r.addEventListener("input", function(){ var v = isInt ? parseInt(r.value, 10) : parseFloat(r.value); uiState.draft[key] = v; n.value = String(v); commitDraftLive(); }); }
    bindWorkerSliderPair("cgWpLen", "cgWpLenRng", "len", 0.3, 20, false); bindWorkerSliderPair("cgWpWid", "cgWpWidRng", "wid", 0.3, 20, false); bindWorkerSliderPair("cgWpQty", "cgWpQtyRng", "qty", 1, 25, true);
    document.getElementById("cgWpFringeChk").addEventListener("change", function(e){ uiState.draft.inclFringe = !!e.target.checked; commitDraftLive(); });
    document.getElementById("cgWpRate").addEventListener("input", function(e){ uiState.draft.customRate = e.target.value.trim(); commitDraftLive(); });
    document.getElementById("cgWpSvcTitle").addEventListener("input", function(e){ uiState.draft.itemTitle = e.target.value; commitDraftLive(); });
    document.getElementById("cgWpSvcQty").addEventListener("input", function(e){ uiState.draft.svcQty = Math.max(0.5, parseFloat(e.target.value) || 1); commitDraftLive(); });
    document.getElementById("cgWpSvcUnit").addEventListener("change", function(e){ uiState.draft.unit = e.target.value || "Std."; document.getElementById("cgWpSvcQty").disabled = (uiState.draft.unit === "Pauschal"); commitDraftLive(); });
    document.getElementById("cgWpSvcPrice").addEventListener("input", function(e){ uiState.draft.svcPrice = Math.max(0, parseFloat(e.target.value) || 0); commitDraftLive(); });
    document.getElementById("cgWpCEx").addEventListener("input", function(e){ uiState.draft.customExtraEur = Math.max(0, parseFloat(e.target.value) || 0); commitDraftLive(); });
    document.getElementById("cgWpNote").addEventListener("input", function(e){ uiState.draft.note = e.target.value.trim(); commitDraftLive(); });
    document.getElementById("cgWpSaveBtn").addEventListener("click", function(){ var s = curSess(), wt = wpT(getWpLang(s)), clone = JSON.parse(JSON.stringify(uiState.draft)); if (uiState.editIdx >= 0 && uiState.editIdx < s.items.length) { s.items[uiState.editIdx] = clone; uiState.previewIdx = uiState.editIdx; uiState.editIdx = -1; } else { if (s.items.length >= MAX_WORKER_SLOTS) { alert(wt.maxPosAlert); return; } s.items.push(clone); uiState.previewIdx = s.items.length - 1; } uiState.draft = makeBlankDraft(s.activeSvcId || "teppich"); persistMulti(); renderWorkerModal(); });
    document.getElementById("cgWpCancelEdit").addEventListener("click", function(){ uiState.editIdx = -1; uiState.draft = makeBlankDraft(curSess().activeSvcId || "teppich"); renderWorkerModal(); });
    document.getElementById("cgWpClearAll").addEventListener("click", async function(){ var s = curSess(), wt = wpT(getWpLang(s)); if (!s.items.length || !(await window.cgConfirmDialog(wt.confirmClear))) return; s.items = []; uiState.editIdx = -1; uiState.previewIdx = -1; s.discountPct = 0; s.extraFee = 0; persistMulti(); renderWorkerModal(); });
    document.getElementById("cgWpLockBtn").addEventListener("click", lockWorkerNow);
    document.getElementById("cgWpWaBtn").addEventListener("click", openWorkerWhatsApp);
    document.getElementById("cgWpPngBtn").addEventListener("click", async function(){ ensurePngPreviewModal(); var wt = wpT(), btn = document.getElementById("cgWpPngBtn"); btn.textContent = wt.pngBusy; try { var res = await renderQuotePngCard(); document.getElementById("cgPngPreviewImg").src = res.dataUrl; syncPngModalLang(); document.getElementById("cgWpPngModal").classList.add("is-open"); } catch (_) {} btn.textContent = wt.pngBtn; });
    document.getElementById("cgWpCopyBtn").addEventListener("click", function(){ var wt = wpT(), txt = buildRichWhatsAppText(); try { navigator.clipboard.writeText(txt); } catch (_) {} var b = document.getElementById("cgWpCopyBtn"); b.textContent = wt.copiedBtn; setTimeout(function(){ b.textContent = wpT().copyBtn; }, 1800); });
  }
  var modalCustMenuOpen = false;
  function renderCustTabs(){
    ensureSiteLangSync453();
    var el = document.getElementById("cgWpCustTabs"); if (!el) return;
    multi.sessions.forEach(normalizeSession446);
    var cur = curSess(), lg = getUiLang453(), wt = wpT(lg), t446 = d446T(lg), lb453 = getDockLabels453(lg);
    var todayKey = getDayKey446(0), tomKey = getDayKey446(1), yestKey = getDayKey446(-1);
    if (!dockUi446.selectedDate) dockUi446.selectedDate = todayKey;

    var st = getDayStats449(dockUi446.selectedDate, lg);
    var filteredIdx = getFilteredSessionIndices446({ viewMode: dockUi446.viewMode, selectedDate: dockUi446.selectedDate, dept: dockUi446.dept, query: "", lg: lg });
    var totalBlocks = Math.max(1, Math.ceil(filteredIdx.length / DOCK_PAGE_SIZE));
    var curPos = filteredIdx.indexOf(multi.activeSessionIdx);
    if (curPos >= 0 && !dockUi446._manualModalBlock) dockUi446.modalPage = Math.floor(curPos / DOCK_PAGE_SIZE);
    dockUi446._manualModalBlock = false;
    if (dockUi446.modalPage >= totalBlocks) dockUi446.modalPage = totalBlocks - 1;
    if (dockUi446.modalPage < 0) dockUi446.modalPage = 0;
    var blockSlice = filteredIdx.slice(dockUi446.modalPage * DOCK_PAGE_SIZE, (dockUi446.modalPage + 1) * DOCK_PAGE_SIZE);

    function buildModalMenuRows(qStr){
      var q = String(qStr || "").trim().toLowerCase();
      var baseList = q
        ? getFilteredSessionIndices446({ viewMode: dockUi446.viewMode, selectedDate: dockUi446.selectedDate, dept: dockUi446.dept, query: q, lg: lg })
        : filteredIdx;
      if (!baseList.length) return "<div class=\"cg-fs450-empty\">" + t446.emptyFilter + "</div>";
      return baseList.map(function(i){
        var s = multi.sessions[i];
        var col = CUSTOMER_COLORS[s.colorIdx % CUSTOMER_COLORS.length], sum = computeSessionSummary(s, lg, null);
        var dep = getDeptMeta449(s, lg);
        var name = (s.customerName || "").trim() || (wt.custPrefix + " #" + (i + 1));
        var dTxt = formatDayMini450(s.dayKey);
        var meta = dTxt + " \u00B7 " + (s.items.length ? (s.items.length + " " + wt.posShort + " \u00B7 " + fmtMoney(sum.grand, lg)) : wt.openLbl);
        var stCls = s.status === "done" ? "is-done" : (s.status === "sent" ? "is-sent" : "is-open");
        var bdgs = (s.sentPng ? " <span class=\"cg-fs450-bdg is-png\">PNG</span>" : "") + (s.sentWa ? " <span class=\"cg-fs450-bdg is-wa\">WA</span>" : "") + (s.hasAppt ? " <span class=\"cg-fs450-bdg is-appt\">\uD83D\uDCC5</span>" : "");
        return "<div class=\"cg-fs-item " + (i === multi.activeSessionIdx ? "is-cur" : "") + (s.pinnedFav ? " is-fav" : "") + "\" style=\"--c-col:" + col + "\" data-csel-pick=\"" + i + "\">" +
          "<div class=\"cg-fs-imain\"><span class=\"cg-fs-idot\"></span><div class=\"cg-fs-itxt\"><span class=\"cg-fs-iname\">" + (s.pinnedFav ? "\uD83D\uDCCC " : "") + dep.ico + " " + name.replace(/</g,"&lt;") + "</span><span class=\"cg-fs-imeta\">" + meta + bdgs + "</span></div></div>" +
          "<div class=\"cg-fs-iright\">" + (s.archived ? ("<button type=\"button\" class=\"cg-fs450-unarch\" data-csel-unarch=\"" + i + "\">\u21A9</button>") : ("<button type=\"button\" class=\"cg-fs450-st " + stCls + "\" data-csel-st=\"" + i + "\"></button><button type=\"button\" class=\"cg-fs450-pin " + (s.pinnedFav ? "is-pinned" : "") + "\" data-csel-pin=\"" + i + "\">\uD83D\uDCCC</button>")) + "<button type=\"button\" class=\"cg-fs450-del\" data-csel-del=\"" + i + "\">\u2715</button></div>" +
        "</div>";
      }).join("");
    }

    var isDay = (dockUi446.viewMode === "day");
    var selDayVal = isDay
      ? (dockUi446.selectedDate === todayKey ? "today" : (dockUi446.selectedDate === tomKey ? "tomorrow" : (dockUi446.selectedDate === yestKey ? "yesterday" : "custom")))
      : dockUi446.viewMode;

    var dayOpts =
      "<option value=\"today\"" + (selDayVal === "today" ? " selected" : "") + ">" + t446.today + " \u00B7 " + formatDayMini450(todayKey) + "</option>" +
      "<option value=\"tomorrow\"" + (selDayVal === "tomorrow" ? " selected" : "") + ">" + t446.tomorrow + " \u00B7 " + formatDayMini450(tomKey) + "</option>" +
      "<option value=\"yesterday\"" + (selDayVal === "yesterday" ? " selected" : "") + ">" + t446.yesterday + " \u00B7 " + formatDayMini450(yestKey) + "</option>" +
      (selDayVal === "custom" ? ("<option value=\"custom\" selected>" + formatDayShort449(dockUi446.selectedDate, lg) + "</option>") : "") +
      "<option value=\"pick\">" + lb453.pickDate + "</option>" +
      "<option value=\"all\"" + (selDayVal === "all" ? " selected" : "") + ">" + t446.all + " (" + st.allActive + ")</option>" +
      (st.archived > 0 ? ("<option value=\"archive\"" + (selDayVal === "archive" ? " selected" : "") + ">" + t446.archive + " (" + st.archived + ")</option>") : "");

    var deptOpts =
      "<option value=\"all\"" + (dockUi446.dept === "all" ? " selected" : "") + ">" + t446.deptAll + " (" + st.total + ")</option>" +
      "<option value=\"teppich\"" + (dockUi446.dept === "teppich" ? " selected" : "") + ">" + t446.deptTeppich + " (" + st.teppich + ")</option>" +
      "<option value=\"polster\"" + (dockUi446.dept === "polster" ? " selected" : "") + ">" + t446.deptPolster + " (" + st.polster + ")</option>" +
      "<option value=\"other\"" + (dockUi446.dept === "other" ? " selected" : "") + ">" + t446.deptOther + " (" + st.other + ")</option>" +
      "<option value=\"pin\"" + (dockUi446.dept === "pin" ? " selected" : "") + ">" + t446.deptPin + " (" + st.pin + ")</option>";

    var capPct = Math.min(100, Math.round((st.total / DAILY_SLOT_TARGET_449) * 100));
    var capCls = st.total >= DAILY_SLOT_TARGET_449 ? "is-full" : (st.total >= 11 ? "is-warn" : "");
    var capText = st.total >= DAILY_SLOT_TARGET_449 ? (st.total + "/" + DAILY_SLOT_TARGET_449 + "+") : (st.total + "/" + DAILY_SLOT_TARGET_449);

    var row1Html =
      "<input type=\"date\" class=\"cg-fs450-hidden-date\" id=\"cgWpViewDatePick\" value=\"" + dockUi446.selectedDate + "\" tabindex=\"-1\" aria-hidden=\"true\">" +
      "<input type=\"date\" class=\"cg-fs450-hidden-date\" id=\"cgWpCustDateMove\" value=\"" + cur.dayKey + "\" tabindex=\"-1\" aria-hidden=\"true\">" +
      "<div class=\"cg-wp453-cmdrow\">" +
        "<div class=\"cg-fs453-selgrid cg-wp453-selgrid\">" +
          "<div class=\"cg-fs453-field\">" +
            "<div class=\"cg-fs453-flblrow\">" +
              "<span class=\"cg-fs453-flbl\">" + lb453.dayLbl + "</span>" +
              "<span class=\"cg-fs453-navpair\"><button type=\"button\" class=\"cg-fs453-step\" data-mday-shift=\"-1\" title=\"-1\">\u25C0</button><button type=\"button\" class=\"cg-fs453-step\" data-mday-shift=\"1\" title=\"+1\">\u25B6</button></span>" +
            "</div>" +
            "<select class=\"cg-fs453-sel\" id=\"cgWpDaySel\" data-cg-sel-bound=\"1\" aria-label=\"" + lb453.dayLbl + "\">" + dayOpts + "</select>" +
          "</div>" +
          "<div class=\"cg-fs453-field\">" +
            "<div class=\"cg-fs453-flblrow\"><span class=\"cg-fs453-flbl\">" + lb453.deptLbl + "</span></div>" +
            "<select class=\"cg-fs453-sel\" id=\"cgWpDeptSel\" data-cg-sel-bound=\"1\" aria-label=\"" + lb453.deptLbl + "\">" + deptOpts + "</select>" +
          "</div>" +
        "</div>" +
        "<div class=\"cg-wp450-capgrp\">" +
          "<span class=\"cg-wp450-capbadge " + capCls + "\" title=\"" + t446.dayPickTip + "\"><span>" + capText + "</span><span class=\"cg-fs450-capbar " + capCls + "\"><i style=\"width:" + capPct + "%\"></i></span></span>" +
          "<label for=\"cgWpCustDateMove\" class=\"cg-wp450-custdate\" id=\"cgWpCustDateLbl\" title=\"" + t446.moveCustDayTip + "\">\u21C4 " + formatDayMini450(cur.dayKey) + "</label>" +
        "</div>" +
      "</div>";

    var blockNavHtml = "";
    if (totalBlocks > 1) {
      blockNavHtml = "<div class=\"cg-wp450-blknav\">";
      for (var bp = 0; bp < totalBlocks; bp++) {
        var bFrom = bp * DOCK_PAGE_SIZE + 1, bTo = Math.min((bp + 1) * DOCK_PAGE_SIZE, filteredIdx.length);
        blockNavHtml += "<button type=\"button\" class=\"cg-wp450-blkbtn " + (bp === dockUi446.modalPage ? "is-on" : "") + "\" data-mblk=\"" + bp + "\">" + bFrom + "\u2013" + bTo + "</button>";
      }
      blockNavHtml += "</div>";
    }

    var tabsHtml = "";
    if (!blockSlice.length) {
      tabsHtml = "<span class=\"cg-wp450-notabs\">" + (dockUi446.viewMode === "day" ? t446.emptyDay : t446.emptyFilter) + "</span>";
    } else {
      tabsHtml = blockSlice.map(function(i){
        var s = multi.sessions[i];
        var col = CUSTOMER_COLORS[s.colorIdx % CUSTOMER_COLORS.length], act = (i === multi.activeSessionIdx);
        var dep = getDeptMeta449(s, lg);
        var name = (s.customerName || "").trim() || (wt.custPrefix + " #" + (i + 1)), cnt = s.items.length ? (" (" + s.items.length + ")") : "";
        var stDot = s.status === "done" ? "#22c55e" : (s.status === "sent" ? "#f59e0b" : col);
        return "<button type=\"button\" class=\"cg-wp-ctab " + (act ? "is-active" : "") + " " + dep.cls + "\" style=\"border-color:" + (act ? col : "") + "\" data-ctab=\"" + i + "\" title=\"" + dep.label.replace(/"/g,"") + " \u00B7 " + formatDayShort449(s.dayKey, lg) + "\">" +
          "<span class=\"cg-wp-cdot\" style=\"background:" + stDot + "\"></span>" +
          "<span class=\"cg-wp450-tico\">" + (s.pinnedFav ? "\uD83D\uDCCC" : dep.ico) + "</span>" +
          "<span>" + name.slice(0, 12).replace(/</g,"&lt;") + cnt + "</span>" +
          (multi.sessions.length > 1 ? "<span class=\"cg-wp-ctab-x\" data-cdel=\"" + i + "\">\u2715</span>" : "") +
        "</button>";
      }).join("");
    }

    var btnLbl = totalBlocks > 1
      ? (CG_USERS_SVG_452 + " " + filteredIdx.length + " \u00B7 B" + (dockUi446.modalPage + 1) + " \u25BE")
      : (CG_USERS_SVG_452 + " " + filteredIdx.length + "/" + DAILY_SLOT_TARGET_449 + " \u25BE");

    var row2Html =
      "<div class=\"cg-wp450-tabsrow\">" +
        "<div class=\"cg-wp-csel-wrap\">" +
          "<button type=\"button\" class=\"cg-wp-csel-btn\" id=\"cgWpCselBtn\">" + btnLbl + "</button>" +
          "<div class=\"cg-wp-csel-menu " + (modalCustMenuOpen ? "is-open" : "") + "\" id=\"cgWpCselMenu\">" +
            (filteredIdx.length >= 4 || dockUi446.modalQuery ? "<div class=\"cg-fs450-searchwrap is-modal\"><span class=\"cg-fs450-sico\">\uD83D\uDD0D</span><input type=\"search\" class=\"cg-fs450-search\" id=\"cgWpCselSearch\" placeholder=\"" + t446.searchPh + "\" value=\"" + dockUi446.modalQuery.replace(/"/g, "&quot;") + "\" autocomplete=\"off\"></div>" : "") +
            "<div id=\"cgWpCselRows\">" + buildModalMenuRows(dockUi446.modalQuery) + "</div>" +
          "</div>" +
        "</div>" +
        blockNavHtml +
        "<div class=\"cg-wp-tabs-scroll\">" + tabsHtml + "</div>" +
        (multi.sessions.length < MAX_CUSTOMERS ? "<button type=\"button\" class=\"cg-wp-ctab-add\" id=\"cgWpAddCustTab\">" + wt.addCust + "</button>" : "") +
      "</div>";

    el.classList.add("cg-wp450-prohead");
    el.innerHTML = row1Html + row2Html;

    function wireModalMenuRows(){
      el.querySelectorAll("[data-csel-pick]").forEach(function(r){ r.addEventListener("click", function(e){ if (e.target.closest("[data-csel-del], [data-csel-st], [data-csel-pin], [data-csel-unarch]")) return; modalCustMenuOpen = false; switchToCustomerSession(Number(r.getAttribute("data-csel-pick") || 0)); }); });
      el.querySelectorAll("[data-csel-st]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); cycleSessionStatus446(Number(b.getAttribute("data-csel-st") || 0)); }); });
      el.querySelectorAll("[data-csel-pin]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); toggleSessionPinFav446(Number(b.getAttribute("data-csel-pin") || 0)); }); });
      el.querySelectorAll("[data-csel-unarch]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); modalCustMenuOpen = false; restoreFromArchive446(Number(b.getAttribute("data-csel-unarch") || 0)); }); });
      el.querySelectorAll("[data-csel-del]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); modalCustMenuOpen = false; deleteCustomerSession(Number(b.getAttribute("data-csel-del") || 0)); }); });
    }

    var vdp = document.getElementById("cgWpViewDatePick");
    if (vdp) vdp.addEventListener("change", function(e){ if (e.target.value) setActiveViewDay449("day", e.target.value); });
    el.querySelectorAll("[data-mday-shift]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); setActiveViewDay449("day", shiftDayKey449(dockUi446.selectedDate, Number(b.getAttribute("data-mday-shift") || 0))); }); });

    var wpDaySel = document.getElementById("cgWpDaySel");
    if (wpDaySel) {
      wpDaySel.addEventListener("change", function(e){
        var v = e.target.value;
        if (v === "pick") { openNativeDateInput450(vdp, null); renderCustTabs(); return; }
        if (v === "today") setActiveViewDay449("day", getDayKey446(0));
        else if (v === "tomorrow") setActiveViewDay449("day", getDayKey446(1));
        else if (v === "yesterday") setActiveViewDay449("day", getDayKey446(-1));
        else if (v === "all" || v === "archive") setActiveViewDay449(v, dockUi446.selectedDate);
      });
    }
    var wpDeptSel = document.getElementById("cgWpDeptSel");
    if (wpDeptSel) {
      wpDeptSel.addEventListener("change", function(e){
        dockUi446.dept = e.target.value || "all";
        dockUi446.modalPage = 0; dockUi446.page = 0;
        renderCustTabs(); renderMultiDock();
      });
    }

    var cmv = document.getElementById("cgWpCustDateMove");
    var cml = document.getElementById("cgWpCustDateLbl");
    if (cmv) cmv.addEventListener("change", function(e){ if (e.target.value) moveCustomerToDay449(multi.activeSessionIdx, e.target.value); });
    if (cml && cmv) cml.addEventListener("click", function(e){ e.stopPropagation(); openNativeDateInput450(cmv, e); });

    document.getElementById("cgWpCselBtn")?.addEventListener("click", function(e){ e.stopPropagation(); modalCustMenuOpen = !modalCustMenuOpen; document.getElementById("cgWpCselMenu")?.classList.toggle("is-open", modalCustMenuOpen); });
    var mSearch = document.getElementById("cgWpCselSearch");
    if (mSearch) {
      mSearch.addEventListener("click", function(e){ e.stopPropagation(); });
      mSearch.addEventListener("input", function(e){
        dockUi446.modalQuery = e.target.value || "";
        var rw = document.getElementById("cgWpCselRows");
        if (rw) { rw.innerHTML = buildModalMenuRows(dockUi446.modalQuery); wireModalMenuRows(); }
      });
    }
    el.querySelectorAll("[data-mblk]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); dockUi446.modalPage = Number(b.getAttribute("data-mblk") || 0); dockUi446._manualModalBlock = true; renderCustTabs(); }); });
    el.querySelectorAll("[data-ctab]").forEach(function(b){ b.addEventListener("click", function(e){ if (e.target.closest("[data-cdel]")) return; modalCustMenuOpen = false; switchToCustomerSession(Number(b.getAttribute("data-ctab") || 0)); }); });
    el.querySelectorAll("[data-cdel]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); modalCustMenuOpen = false; deleteCustomerSession(Number(b.getAttribute("data-cdel") || 0)); }); });
    document.getElementById("cgWpAddCustTab")?.addEventListener("click", function(e){ e.stopPropagation(); modalCustMenuOpen = false; createAndSwitchCustomerSession(); });
    wireModalMenuRows();
  }
  function updateAddrTogBadge(){ var s = curSess(), b = document.getElementById("cgWpAddrTog"); if (!b) return; var has = !!(s.customerNo.trim() || getFullAddressStr(s)); b.classList.toggle("is-active", uiState.addrOpen); b.classList.toggle("has-data", has); b.textContent = has ? "\uD83D\uDCCD \u2713" : (uiState.addrOpen ? "\uD83D\uDCCD \u2212" : "\uD83D\uDCCD +"); }
  function updateWorkerListTitle(){ var s = curSess(), wt = wpT(getWpLang(s)), el = document.getElementById("cgWpListTitle"); if (!el) return; var tag = [(s.customerName || "").trim(), (s.customerNo || "").trim() ? ("#" + s.customerNo.trim()) : ""].filter(Boolean).join(" \u00B7 "); el.textContent = tag ? (wt.listTitle + " \u00B7 " + tag) : wt.listTitle; }
  function buildSavedRowHtml(it, i){ var lg = getWpLang(), c = calcSingleItem(it, lg), topLabel = c.isCarpet ? (c.title + (c.qty > 1 ? (" \u00D7" + c.qty) : "") + " \u00B7 " + fmtNum(c.area, lg) + " m\u00B2") : c.title, metaLabel = c.isCarpet ? (c.sTxt + " \u00B7 " + fmtMoney(c.rate, lg) + "/m\u00B2") : (c.sTxt + (c.unit === "Pauschal" ? "" : (" \u00B7 " + fmtMoney(c.rate, lg) + "/" + c.unitLoc))); if (c.exNames.length) metaLabel += " \u00B7 " + c.exNames.join(", "); if (it.note) metaLabel += " \u00B7 \uD83D\uDCDD " + it.note; return "<div class=\"cg-wp-saved-row " + (i === uiState.editIdx ? "is-editing" : "") + "\" data-wprow=\"" + i + "\"><div class=\"cg-wp-sr-row1\"><div class=\"cg-wp-sr-top\"><span class=\"cg-wp-sr-num\">#" + (i + 1) + "</span>" + (c.isCarpet ? "" : "<span class=\"cg-wp-sr-cat\">" + c.catLbl + "</span>") + "<span class=\"cg-wp-sr-top-txt\">" + topLabel.replace(/</g,"&lt;") + "</span></div><span class=\"cg-wp-sr-price\">" + fmtMoney(c.total, lg) + "</span></div><div class=\"cg-wp-sr-row2\"><div class=\"cg-wp-sr-meta\">" + metaLabel.replace(/</g,"&lt;") + "</div><div class=\"cg-wp-sr-btns\"><button type=\"button\" class=\"cg-wp-icobtn\" data-wpedit=\"" + i + "\">\u270E</button><button type=\"button\" class=\"cg-wp-icobtn\" data-wpdup=\"" + i + "\">\u2750</button><button type=\"button\" class=\"cg-wp-icobtn is-del\" data-wpdel=\"" + i + "\">\u2715</button></div></div></div>"; }
  function updateSavedRowInline(idx){ var s = curSess(), row = document.querySelector("#cgWpSavedList [data-wprow=\"" + idx + "\"]"); if (!row || !s.items[idx]) return; row.outerHTML = buildSavedRowHtml(s.items[idx], idx); wireSavedListEvents(); }
  function updateWorkerDraftPreview(){ var lg = getWpLang(), c = calcSingleItem(uiState.draft, lg), el = document.getElementById("cgWpDraftLive"); if (el) el.innerHTML = c.isCarpet ? (fmtNum(c.area, lg) + " m\u00B2 &middot; " + fmtMoney(c.rate, lg) + "/m\u00B2" + (c.exSum > 0 ? (" +" + fmtMoney(c.exSum, lg)) : "") + " = <strong>" + fmtMoney(c.total, lg) + "</strong>") : (c.sTxt + (c.unit === "Pauschal" ? "" : (" &middot; " + fmtMoney(c.rate, lg) + "/" + c.unitLoc)) + (c.exSum > 0 ? (" +" + fmtMoney(c.exSum, lg)) : "") + " = <strong>" + fmtMoney(c.total, lg) + "</strong>"); redrawWorkerStage(); }
  function renderWorkerTotals(){
    var s = curSess(), lg = getWpLang(s), wt = wpT(lg), sum = computeSessionSummary(s, lg, uiState.draft), cn = (s.customerName || "").trim(), kno = (s.customerNo || "").trim(), adr = getFullAddressStr(s), ph = analyzeGermanPhone(s.customerPhone), draftCalc = calcSingleItem(uiState.draft, lg), showPlusDraft = (!sum.isDraftOnly && uiState.editIdx < 0);
    document.getElementById("cgWpSumBox").innerHTML = ((cn || kno) ? "<div class=\"cg-wp-sum-line\" style=\"color:#fde68a;font-weight:800\"><span>" + wt.sumCust + "</span><span>" + (cn || "\u2014").replace(/</g,"&lt;") + (kno ? (" \u00B7 #" + kno.replace(/</g,"&lt;")) : "") + "</span></div>" : "") + (ph.formatted ? "<div class=\"cg-wp-sum-line\"><span>" + wt.sumPhone + "</span><span>" + ph.formatted.replace(/</g,"&lt;") + (ph.carrier ? ("<span class=\"cg-net-inline-pill\" style=\"background:" + ph.carrier.bg + ";color:" + ph.carrier.fg + "\">" + ph.carrier.label + "</span>") : "") + "</span></div>" : "") + (adr ? "<div class=\"cg-wp-sum-line\"><span>" + wt.sumAddr + "</span><span>" + adr.replace(/</g,"&lt;") + "</span></div>" : "") + "<div class=\"cg-wp-sum-line\"><span>" + (sum.isDraftOnly ? wt.sumDraft : wt.sumPos) + "</span><strong>" + sum.totCount + " " + wt.posShort + (sum.totArea > 0 ? (" \u00B7 " + fmtNum(sum.totArea, lg) + " m\u00B2") : "") + "</strong></div><div class=\"cg-wp-sum-line\"><span>" + wt.sumSub + (sum.hasCarpet ? (" (" + sum.tariff.name + ")") : "") + "</span><span>" + fmtMoney(sum.sub, lg) + "</span></div>" + (sum.exTot > 0 ? "<div class=\"cg-wp-sum-line\"><span>" + wt.sumExtras + "</span><span>" + fmtMoney(sum.exTot, lg) + "</span></div>" : "") + (Number(s.discountPct) > 0 ? "<div class=\"cg-wp-sum-line is-disc\"><span>" + getDiscountTitle(s, lg) + " " + s.discountPct + " %</span><span>-" + fmtMoney(sum.discEur, lg) + "</span></div>" : "") + (Number(s.extraFee) > 0 ? "<div class=\"cg-wp-sum-line\"><span>" + wt.sumFee + "</span><span>+" + fmtMoney(s.extraFee, lg) + "</span></div>" : "") + "<div class=\"cg-wp-sum-grand\"><span>" + wt.sumGrand + "</span><strong>" + fmtMoney(sum.grand, lg) + "</strong></div>" + (showPlusDraft ? "<div class=\"cg-wp-sum-line is-preview\"><span>" + wt.sumPlusDraft + "</span><span>\u2192 " + fmtMoney(sum.grand + draftCalc.total * (1 - (Number(s.discountPct) || 0) / 100), lg) + "</span></div>" : "");
    var waBtn = document.getElementById("cgWpWaBtn"); if (waBtn) waBtn.textContent = normalizeWaPhone(s.customerPhone) ? wt.waCustBtn : wt.waBtn;
  }
  function wireSavedListEvents(){
    var s = curSess(), listEl = document.getElementById("cgWpSavedList"); if (!listEl) return;
    listEl.querySelectorAll("[data-wprow]").forEach(function(row){ row.addEventListener("click", function(){ uiState.previewIdx = Number(row.getAttribute("data-wprow")); redrawWorkerStage(); }); row.addEventListener("dblclick", function(){ var idx = Number(row.getAttribute("data-wprow")); uiState.editIdx = idx; uiState.previewIdx = -1; uiState.draft = JSON.parse(JSON.stringify(s.items[idx])); s.activeSvcId = uiState.draft.svcId || "teppich"; renderWorkerModal(); }); });
    listEl.querySelectorAll("[data-wpedit]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); var idx = Number(b.getAttribute("data-wpedit")); uiState.editIdx = idx; uiState.previewIdx = -1; uiState.draft = JSON.parse(JSON.stringify(s.items[idx])); s.activeSvcId = uiState.draft.svcId || "teppich"; renderWorkerModal(); }); });
    listEl.querySelectorAll("[data-wpdup]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); if (s.items.length >= MAX_WORKER_SLOTS) return; var idx = Number(b.getAttribute("data-wpdup")); s.items.splice(idx + 1, 0, JSON.parse(JSON.stringify(s.items[idx]))); uiState.previewIdx = idx + 1; persistMulti(); renderWorkerModal(); }); });
    listEl.querySelectorAll("[data-wpdel]").forEach(function(b){ b.addEventListener("click", function(e){ e.stopPropagation(); var idx = Number(b.getAttribute("data-wpdel")); s.items.splice(idx, 1); if (uiState.editIdx === idx) { uiState.editIdx = -1; uiState.draft = makeBlankDraft(s.activeSvcId || "teppich"); } else if (uiState.editIdx > idx) uiState.editIdx--; uiState.previewIdx = -1; persistMulti(); renderWorkerModal(); }); });
  }
  function renderWorkerModal(){
    ensureWorkerModal();
    var s = curSess(), lg = getWpLang(s), wt = wpT(lg), t = CS_I18N[lg] || CS_I18N.de, svcs = getAllServicesList(), actSvcId = uiState.draft.svcId || s.activeSvcId || "teppich", isCarpet = (actSvcId === "teppich");
    var data = getBridge(uiState.draft.typeIdx || 0), single = isSingleDimShape(uiState.draft.shape), kind = detectKind(data.item.rawTitle || data.item.title, uiState.draft.typeIdx || 0);
    /* Alle statischen Beschriftungen & Placeholders auf aktuelle Sprache (DE / TR / EN) setzen */
    document.getElementById("cgWpKicker").textContent = wt.kicker; document.getElementById("cgWpTitle").textContent = wt.title;
    document.getElementById("cgWpCustName").placeholder = wt.phCust; document.getElementById("cgWpCustPhone").placeholder = wt.phPhone;
    document.getElementById("cgWpCustNoLbl").textContent = wt.custNoLbl; document.getElementById("cgWpCustNo").placeholder = wt.custNoPh;
    document.getElementById("cgWpStreetLbl").textContent = wt.streetLbl; document.getElementById("cgWpAddrStreet").placeholder = wt.streetPh;
    document.getElementById("cgWpZipLbl").textContent = wt.zipLbl; document.getElementById("cgWpCityLbl").textContent = wt.cityLbl;
    document.getElementById("cgWpQtyLbl").textContent = wt.qtyLbl; document.getElementById("cgWpRateLbl").textContent = wt.rateLbl;
    document.getElementById("cgWpFringeTxt").textContent = wt.fringeChk; document.getElementById("cgWpFringeTag").textContent = wt.fringeTag;
    document.getElementById("cgWpSvcTitleLbl").textContent = wt.svcTitleLbl; document.getElementById("cgWpSvcTitle").placeholder = wt.svcTitlePh;
    document.getElementById("cgWpSvcQtyLbl").textContent = wt.svcQtyLbl; document.getElementById("cgWpSvcUnitLbl").textContent = wt.svcUnitLbl; document.getElementById("cgWpSvcPriceLbl").textContent = wt.svcPriceLbl;
    var uSel = document.getElementById("cgWpSvcUnit"); Array.from(uSel.options).forEach(function(opt){ opt.textContent = locUnit(opt.value, lg); });
    document.getElementById("cgWpCExLbl").textContent = wt.extraEurLbl; document.getElementById("cgWpNoteLbl").textContent = wt.noteLbl; document.getElementById("cgWpNote").placeholder = wt.notePh;
    document.getElementById("cgWpCancelEdit").textContent = wt.cancelBtn; document.getElementById("cgWpClearAll").textContent = wt.clearBtn;
    document.getElementById("cgWpDiscTypeLbl").textContent = wt.discTypeLbl; document.getElementById("cgWpDiscPctLbl").textContent = wt.discPctLbl; document.getElementById("cgWpFeeLbl").textContent = wt.feeLbl;
    var dSel = document.getElementById("cgWpDiscLbl"); Array.from(dSel.options).forEach(function(opt){ if (t.discLabels && t.discLabels[opt.value]) opt.textContent = t.discLabels[opt.value]; });
    document.getElementById("cgWpLangRowLbl").textContent = wt.langRowLbl;
    document.getElementById("cgWpPngBtn").textContent = wt.pngBtn; document.getElementById("cgWpCopyBtn").textContent = wt.copyBtn; document.getElementById("cgWpLockBtn").textContent = wt.lockBtn;
    renderCustTabs(); document.getElementById("cgWpCustName").value = s.customerName || ""; document.getElementById("cgWpCustPhone").value = s.customerPhone || ""; updatePhoneFieldUI(false);
    document.getElementById("cgWpCustNo").value = s.customerNo || ""; document.getElementById("cgWpAddrStreet").value = s.addrStreet || ""; document.getElementById("cgWpAddrZip").value = s.addrZip || ""; document.getElementById("cgWpAddrCity").value = s.addrCity || "";
    document.getElementById("cgWpAddrPanel").classList.toggle("is-open", uiState.addrOpen); updateAddrTogBadge();
    var svcBar = document.getElementById("cgWpSvcBar"); svcBar.innerHTML = svcs.map(function(sv){ return "<button type=\"button\" class=\"cg-wp-svctab " + (sv.id === actSvcId ? "is-active" : "") + "\" data-wpsvc=\"" + sv.id + "\">" + getServiceShortLabel(sv.id, sv.name, lg) + "</button>"; }).join("");
    svcBar.querySelectorAll("[data-wpsvc]").forEach(function(b){ b.addEventListener("click", function(){ var nextId = b.getAttribute("data-wpsvc") || "teppich"; s.activeSvcId = nextId; uiState.editIdx = -1; uiState.previewIdx = -1; uiState.draft = makeBlankDraft(nextId); persistMulti(); renderWorkerModal(); }); });
    document.getElementById("cgWpCarpetFields").style.display = isCarpet ? "" : "none"; document.getElementById("cgWpOtherSvcFields").style.display = isCarpet ? "none" : "";
    document.getElementById("cgWpTariffPills").style.display = (isCarpet || s.items.some(function(x){ return (x.svcId || "teppich") === "teppich"; })) ? "" : "none";
    document.getElementById("cgWpQLang").querySelectorAll("[data-ql]").forEach(function(b){ b.classList.toggle("is-active", b.getAttribute("data-ql") === lg); });
    dSel.value = s.discountLabel || "stamm"; document.getElementById("cgWpDisc").value = String(s.discountPct || 0); document.getElementById("cgWpFee").value = String(s.extraFee || 0);
    document.getElementById("cgWpEdTitle").textContent = uiState.editIdx >= 0 ? wt.edEdit.replace("{n}", String(uiState.editIdx + 1)) : (isCarpet ? wt.edCarpet : wt.edSvc.replace("{svc}", getServiceShortLabel(actSvcId, actSvcId, lg)));
    document.getElementById("cgWpSlotBadge").textContent = s.items.length + " / " + MAX_WORKER_SLOTS; document.getElementById("cgWpSaveBtn").textContent = uiState.editIdx >= 0 ? wt.doneBtn : wt.saveBtn;
    document.getElementById("cgWpCancelEdit").style.display = uiState.editIdx >= 0 ? "" : "none"; document.getElementById("cgWpCEx").value = String(uiState.draft.customExtraEur || 0); document.getElementById("cgWpNote").value = uiState.draft.note || "";
    var trEl = document.getElementById("cgWpTariffPills"); trEl.innerHTML = data.tariffs.map(function(tr){ return "<button type=\"button\" class=\"cg-cs-trpill " + (tr.active ? "is-active" : "") + "\" data-wptr=\"" + tr.id + "\">" + tr.name + "</button>"; }).join("");
    trEl.querySelectorAll("[data-wptr]").forEach(function(b){ b.addEventListener("click", function(){ if (window.__cgV198CarpetBridge) window.__cgV198CarpetBridge.setTariff(b.getAttribute("data-wptr")); renderWorkerModal(); }); });
    if (isCarpet) {
      var tpEl = document.getElementById("cgWpTypePills"); tpEl.innerHTML = data.carpets.map(function(c){ return "<button type=\"button\" class=\"cg-cs-tpill " + (c.idx === uiState.draft.typeIdx ? "is-active" : "") + "\" data-wpt=\"" + c.idx + "\">" + shortTypeName(c.idx, c.title, lg) + "</button>"; }).join("");
      tpEl.querySelectorAll("[data-wpt]").forEach(function(b){ b.addEventListener("click", function(){ uiState.draft.typeIdx = Number(b.getAttribute("data-wpt") || 0); uiState.previewIdx = -1; if (uiState.editIdx >= 0) { s.items[uiState.editIdx] = JSON.parse(JSON.stringify(uiState.draft)); persistMulti(); } renderWorkerModal(); }); });
      var shEl = document.getElementById("cgWpShapePills"); shEl.innerHTML = SHAPE_KEYS.map(function(sh){ return shapePillHtml(sh, uiState.draft.shape === sh, "data-wpsh", lg); }).join("");
      shEl.querySelectorAll("[data-wpsh]").forEach(function(b){ b.addEventListener("click", function(){ uiState.draft.shape = b.getAttribute("data-wpsh") || "rect"; uiState.previewIdx = -1; if (uiState.editIdx >= 0) { s.items[uiState.editIdx] = JSON.parse(JSON.stringify(uiState.draft)); persistMulti(); } renderWorkerModal(); }); });
      document.getElementById("cgWpLenLbl").textContent = single ? (uiState.draft.shape === "round" ? wt.diaLbl : (uiState.draft.shape === "semi" ? wt.semiLbl : wt.flatLbl)) : (uiState.draft.shape === "oval" ? wt.dia1Lbl : wt.lenLbl);
      document.getElementById("cgWpWidLbl").textContent = uiState.draft.shape === "oval" ? wt.dia2Lbl : wt.widLbl;
      document.getElementById("cgWpLen").value = String(uiState.draft.len); document.getElementById("cgWpLenRng").value = String(Math.min(10, Math.max(0.4, uiState.draft.len)));
      var wInp = document.getElementById("cgWpWid"), wRng = document.getElementById("cgWpWidRng"); wInp.value = String(uiState.draft.wid); wRng.value = String(Math.min(8, Math.max(0.4, uiState.draft.wid))); wInp.disabled = single; wRng.disabled = single;
      document.getElementById("cgWpQty").value = String(uiState.draft.qty); document.getElementById("cgWpQtyRng").value = String(Math.min(10, Math.max(1, uiState.draft.qty)));
      var rInp = document.getElementById("cgWpRate"); rInp.value = String(uiState.draft.customRate || ""); rInp.placeholder = fmtNum(data.unitPrice, lg);
      document.getElementById("cgWpFringeBar").classList.toggle("is-show", hasFringeKind(kind)); document.getElementById("cgWpFringeChk").checked = !!(uiState.draft.inclFringe && hasFringeKind(kind));
      var preArr = single ? PRE_SINGLE : (uiState.draft.shape === "oval" ? PRE_OVAL : PRE_RECT), preLbls = single ? t.pSingle : (uiState.draft.shape === "oval" ? t.pOval : t.pRect);
      var preEl = document.getElementById("cgWpPresets"); preEl.classList.toggle("is-4", preArr.length === 4); preEl.innerHTML = preArr.map(function(pr, i){ return "<button type=\"button\" class=\"cg-cs-preset\" data-wppre=\"" + i + "\">" + (preLbls[i] || (pr[0] + "\u00D7" + pr[1])) + "</button>"; }).join("");
      preEl.querySelectorAll("[data-wppre]").forEach(function(b){ b.addEventListener("click", function(){ var pr = preArr[Number(b.getAttribute("data-wppre") || 0)]; if (!pr) return; uiState.draft.len = pr[0]; uiState.draft.wid = pr[1]; uiState.previewIdx = -1; if (uiState.editIdx >= 0) { s.items[uiState.editIdx] = JSON.parse(JSON.stringify(uiState.draft)); persistMulti(); } renderWorkerModal(); }); });
      var exEl = document.getElementById("cgWpExtrasGrid"); exEl.innerHTML = t.extras.map(function(ex){ var ch = !!(uiState.draft.extras && uiState.draft.extras[ex.id]); return "<label class=\"cg-cs-ex-item " + (ch ? "is-checked" : "") + "\"><span class=\"cg-cs-ex-left\"><input type=\"checkbox\" data-wpex=\"" + ex.id + "\" " + (ch ? "checked" : "") + "><span>" + ex.label + "</span></span><strong>+" + ex.price + " \u20AC</strong></label>"; }).join("");
      exEl.querySelectorAll("[data-wpex]").forEach(function(chk){ chk.addEventListener("change", function(){ uiState.draft.extras = uiState.draft.extras || {}; uiState.draft.extras[chk.getAttribute("data-wpex")] = !!chk.checked; chk.closest(".cg-cs-ex-item")?.classList.toggle("is-checked", !!chk.checked); uiState.previewIdx = -1; if (uiState.editIdx >= 0) { s.items[uiState.editIdx] = JSON.parse(JSON.stringify(uiState.draft)); persistMulti(); updateSavedRowInline(uiState.editIdx); } updateWorkerDraftPreview(); renderWorkerTotals(); }); });
    } else {
      var curSvcObj = svcs.find(function(x){ return x.id === actSvcId; }) || { prices: [] }, spEl = document.getElementById("cgWpSvcPresets");
      spEl.innerHTML = (curSvcObj.prices || []).map(function(pr, pi){ return "<button type=\"button\" class=\"cg-wp-spbtn " + (uiState.draft.itemTitle === pr.title ? "is-active" : "") + "\" data-wpsp=\"" + pi + "\">" + (pr.title || "").replace(/</g,"&lt;") + "</button>"; }).join("");
      spEl.querySelectorAll("[data-wpsp]").forEach(function(b){ b.addEventListener("click", function(){ var pr = (curSvcObj.prices || [])[Number(b.getAttribute("data-wpsp") || 0)]; if (!pr) return; uiState.draft.itemTitle = pr.title || ""; if (Number(pr.price || 0) > 0) uiState.draft.svcPrice = Number(pr.price); uiState.draft.unit = /m\u00B2/i.test(pr.unit || "") ? "m\u00B2" : (/pauschal|sabit|flat/i.test(pr.unit || "") ? "Pauschal" : (/stk|st\u00FCck|adet|pcs/i.test(pr.unit || "") ? "Stk." : "Std.")); if (uiState.draft.unit === "Pauschal") uiState.draft.svcQty = 1; renderWorkerModal(); }); });
      document.getElementById("cgWpSvcTitle").value = uiState.draft.itemTitle || ""; var qInp = document.getElementById("cgWpSvcQty"); qInp.value = String(uiState.draft.svcQty || 1); qInp.disabled = (uiState.draft.unit === "Pauschal"); uSel.value = uiState.draft.unit || "Std."; document.getElementById("cgWpSvcPrice").value = String(uiState.draft.svcPrice || 0);
    }
    updateWorkerListTitle();
    var listEl = document.getElementById("cgWpSavedList");
    if (!s.items.length) { listEl.innerHTML = "<div class=\"cg-wp-empty\">" + wt.emptyList + "</div>"; }
    else { listEl.innerHTML = s.items.map(function(it, i){ return buildSavedRowHtml(it, i); }).join(""); wireSavedListEvents(); }
    updateWorkerDraftPreview(); renderWorkerTotals();
  }
  function closeWorkerModal(){
    saveCurrentDraftIntoSession();
    var ov = document.getElementById("cgWorkerProModal"); if (ov) ov.classList.remove("is-open");
    persistMulti(); renderMultiDock(); unlockPageScroll();
  }
  function openWorkerSafely(){
    openGuardUntil = Date.now() + 500;
    setWorkerPersistedUnlocked(true);
    curSess().minimized = false;
    var pinM = document.getElementById("cgCalcPinModal"); if (pinM) { pinM.classList.remove("is-open"); pinM.setAttribute("aria-hidden", "true"); }
    document.getElementById("cgCalcPinInput")?.blur(); document.getElementById("cgFloatCalc")?.classList.remove("is-open");
    if (uiState.editIdx < 0 && curSess().savedDraft) uiState.draft = restoreSessionDraft(curSess());
    var siteLgNow = getLang(); if (!curSess().manualLangLock && curSess().quoteLang !== siteLgNow) { curSess().quoteLang = siteLgNow; persistMulti(); } ensureWorkerModal(); renderWorkerModal();
    document.getElementById("cgWorkerProModal").classList.add("is-open");
    document.body.style.overflow = "hidden";
    renderMultiDock();
    setTimeout(function(){
      var wm = document.getElementById("cgWorkerProModal");
      if (wm && !wm.classList.contains("is-open") && !curSess().minimized && isWorkerPersistedUnlocked()) {
        openGuardUntil = Date.now() + 350; wm.classList.add("is-open"); document.body.style.overflow = "hidden";
      }
    }, 90);
  }
  window.cgOpenWorkerProCalc = openWorkerSafely; window.__cgV207OpenWorker = openWorkerSafely;

  /* 12) 1-KLICK OEFFNEN SOLANGE UNLOCKED + SYNCHRONES PIN-ENTSPERREN + SCROLL-SCHUTZ */
  var lionTapCount = 0, lionTapT = null;
  function handleV208LionClick(){
    if (isWorkerPersistedUnlocked()) { openWorkerSafely(); return; }
    /* V242: Kein 3x-Loewen-Login mehr fuer normale Besucher (Einstieg nur ueber 3s-Footer-Long-Press oder Strg+Alt+M) */
  }
  window.__cgV203LionTap = handleV208LionClick;
  function wireGlobalV208Guards(){
    /* Capture-Klick auf Loewen: Wenn angemeldet -> 1 KLICK oeffnet sofort ohne PIN! */
    document.addEventListener("click", function(e){
      var lion = e.target && e.target.closest("#cgPriceTabsLionBtn, [data-owner-calc-trigger]");
      if (lion) { e.preventDefault(); e.stopImmediatePropagation(); handleV208LionClick(); }
    }, true);

    /* Capture auf document fuer PIN-Input & Submit -> SYNCHRON vor allen anderen Handlern! */
    var pinBusy = false;
    window.__cgV242WorkerBridge = {
      unlock: function(){ completeUnlockNow(); },
      unlockMinimized: function(){
        setWorkerPersistedUnlocked(true);
        try {
          var s = curSess();
          if (s) s.minimized = true;
          if (typeof persistMulti === "function") persistMulti();
        } catch (_) {}
        var wm = document.getElementById("cgWorkerProModal");
        if (wm) { wm.classList.remove("is-open"); wm.setAttribute("aria-hidden", "true"); }
        var pm = document.getElementById("cgCalcPinModal");
        if (pm) { pm.classList.remove("is-open"); pm.setAttribute("aria-hidden", "true"); }
        if (typeof unlockPageScroll === "function") unlockPageScroll();
        if (typeof syncLionUnlockedBadge === "function") syncLionUnlockedBadge();
        if (typeof renderMultiDock === "function") renderMultiDock();
        if (typeof window.__cgV245SyncSessionBar === "function") window.__cgV245SyncSessionBar();
      },
      open: function(){
        try {
          var s = curSess();
          if (s) { s.minimized = false; if (typeof persistMulti === "function") persistMulti(); }
        } catch (_) {}
        openWorkerSafely();
      },
      lock: function(){
        setWorkerPersistedUnlocked(false);
        try {
          var s = curSess();
          if (s) { s.minimized = false; if (typeof persistMulti === "function") persistMulti(); }
        } catch (_) {}
        var wm = document.getElementById("cgWorkerProModal");
        if (wm) { wm.classList.remove("is-open"); wm.setAttribute("aria-hidden", "true"); }
        if (typeof unlockPageScroll === "function") unlockPageScroll();
        if (typeof syncLionUnlockedBadge === "function") syncLionUnlockedBadge();
        if (typeof renderMultiDock === "function") renderMultiDock();
        if (typeof window.__cgV245SyncSessionBar === "function") window.__cgV245SyncSessionBar();
      },
      isUnlocked: function(){ return !!isWorkerPersistedUnlocked(); },
      getActiveMeta: function(){
        try {
          var s = (typeof curSess === "function") ? curSess() : null;
          var idx = (typeof multi === "object" && multi && typeof multi.activeSessionIdx === "number") ? multi.activeSessionIdx : 0;
          var col = "";
          if (s && typeof CUSTOMER_COLORS !== "undefined" && CUSTOMER_COLORS.length) {
            col = CUSTOMER_COLORS[(s.colorIdx || 0) % CUSTOMER_COLORS.length] || "";
          }
          return {
            num: idx + 1,
            name: s ? String(s.customerName || "").trim() : "",
            color: String(col || "").trim()
          };
        } catch (_) { return { num: 1, name: "", color: "" }; }
      }
    };
    function completeUnlockNow(ev){
      pinBusy = true;
      if (ev) { ev.preventDefault(); ev.stopImmediatePropagation(); }
      setWorkerPersistedUnlocked(true);
      var pinInp = document.getElementById("cgCalcPinInput"), pm = document.getElementById("cgCalcPinModal");
      if (pinInp) { pinInp.value = ""; pinInp.blur(); }
      if (pm) { pm.classList.remove("is-open"); pm.setAttribute("aria-hidden", "true"); }
      openWorkerSafely();
      setTimeout(function(){ pinBusy = false; }, 450);
    }
    function checkPinEvent(val, ev){
      if (pinBusy) return;
      if (!firebaseVerifier) {
        if (verifyPinSync(val)) completeUnlockNow(ev);
        return;
      }
      window.CG_AUTH_BRIDGE.verifyPin(val, "worker").then(function(ok){ if (ok && !pinBusy) completeUnlockNow(ev); });
    }
    document.addEventListener("input", function(e){
      if (e.target && e.target.id === "cgCalcPinInput") checkPinEvent(e.target.value, e);
    }, true);
    document.addEventListener("submit", function(e){
      if (e.target && e.target.id === "cgCalcPinForm") {
        var inp = document.getElementById("cgCalcPinInput");
        checkPinEvent(inp ? inp.value : "", e);
      }
    }, true);

    /* Scroll-Waerter + Theme/Tab-Sync */
    if (typeof MutationObserver !== "undefined") {
      var obs = new MutationObserver(function(){ if (!anyModalOpen()) unlockPageScroll(); syncLionUnlockedBadge(); });
      document.querySelectorAll(".cg-modal, #cgCalcPinModal, #cgSupervisorModal").forEach(function(m){ obs.observe(m, { attributes: true, attributeFilter: ["class", "aria-hidden"] }); });
      new MutationObserver(function(){ window.__cgV198RefreshSketch(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      var tabsEl = document.getElementById("cgPriceTabs");
      if (tabsEl) new MutationObserver(function(){ syncLionUnlockedBadge(); }).observe(tabsEl, { childList: true });
    }
    document.addEventListener("click", function(){ setTimeout(function(){ if (!anyModalOpen()) unlockPageScroll(); }, 60); });
    window.addEventListener("touchend", function(){ if (!anyModalOpen()) unlockPageScroll(); }, { passive: true });
    syncLionUnlockedBadge(); renderMultiDock(); unlockPageScroll();
  }
  function syncWorkerWithSiteLang(explicitLang){
    var nl = (explicitLang === "de" || explicitLang === "tr" || explicitLang === "en") ? explicitLang : getLang();
    var changed = false;
    multi.sessions.forEach(function(sess){
      if (!sess.manualLangLock && sess.quoteLang !== nl) { sess.quoteLang = nl; changed = true; }
    });
    if (curSess().quoteLang !== nl && !curSess().manualLangLock) { curSess().quoteLang = nl; changed = true; }
    if (changed) persistMulti();
    syncPngModalLang();
    var m1 = document.getElementById("cgCarpetSketchModal"); if (m1 && m1.classList.contains("is-open")) renderCustomerModal();
    var m2 = document.getElementById("cgWorkerProModal");    if (m2 && m2.classList.contains("is-open")) renderWorkerModal();
    renderMultiDock(); syncLionUnlockedBadge();
  }
  window.__cgV198RefreshSketch = syncWorkerWithSiteLang;
  window.__cgV198SyncLang = syncWorkerWithSiteLang;
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(syncWorkerWithSiteLang).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(wireGlobalV208Guards, 40); }); else setTimeout(wireGlobalV208Guards, 40);
})();
;
(function(){
  "use strict";
  function isElemVisible(el){
    if (!el || el.offsetParent === null && getComputedStyle(el).position !== "fixed") return false;
    var cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity || "1") < 0.05) return false;
    var r = el.getBoundingClientRect();
    return (r.width > 20 && r.height > 18 && r.bottom > 0 && r.top < window.innerHeight);
  }
  function updateDockVerticalClearance(){
    var dock = document.getElementById("cgWpMultiDock");
    if (!dock) return;
    var vw = window.innerWidth, vh = window.innerHeight;
    var minTop = vh;
    var baseGap = (vw <= 900) ? 10 : 14;

    /* 1) Untere Mobile Flow-Tab-Leiste erkennen */
    var flowTab = document.querySelector(".flow-tab");
    if (flowTab) {
      var navBox = flowTab.closest("nav, .flow-nav, .mobile-nav, .bottom-nav, [class*=\"flow\"], [class*=\"dock\"]") || flowTab.parentElement;
      if (navBox && navBox.id !== "cgWpMultiDock" && isElemVisible(navBox)) {
        var nr = navBox.getBoundingClientRect();
        if (nr.top > vh * 0.5 && nr.bottom >= vh - 36 && nr.top < minTop) minTop = nr.top;
      }
    }

    /* 2) Offenen Cookie-Banner erkennen, damit nichts ueberlappt */
    var cookieEls = document.querySelectorAll("[id*=\"cookie\" i], [class*=\"cookie\" i], [id*=\"consent\" i]");
    for (var i = 0; i < cookieEls.length; i++) {
      var cel = cookieEls[i];
      if (cel.id === "cgWpMultiDock" || cel.closest("#cgWpMultiDock")) continue;
      var cs = getComputedStyle(cel);
      if (cs.position !== "fixed" && cs.position !== "sticky") continue;
      if (!isElemVisible(cel)) continue;
      var cr = cel.getBoundingClientRect();
      if (cr.top > vh * 0.35 && cr.left < 340 && cr.top < minTop) minTop = cr.top;
    }

    var offsetPx = (minTop < vh) ? Math.round((vh - minTop) + baseGap) : (vw <= 900 ? 84 : 16);
    /* Obergrenze, damit das Dock immer erreichbar bleibt */
    var maxSafe = Math.max(88, Math.round(vh - 150));
    if (offsetPx > maxSafe) offsetPx = maxSafe;
    dock.style.setProperty("--cg-dock-bottom", offsetPx + "px");
  }

  var rafPending = false;
  function scheduleDockPos(){
    if (rafPending) return; rafPending = true;
    requestAnimationFrame(function(){ rafPending = false; updateDockVerticalClearance(); });
  }
  window.addEventListener("resize", scheduleDockPos, { passive: true });
  window.addEventListener("orientationchange", function(){ setTimeout(scheduleDockPos, 150); }, { passive: true });
  document.addEventListener("click", function(){ setTimeout(scheduleDockPos, 90); setTimeout(scheduleDockPos, 320); }, true);
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(scheduleDockPos).observe(document.body, { childList: true, subtree: false });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(scheduleDockPos, 80); setTimeout(scheduleDockPos, 450); });
  else { setTimeout(scheduleDockPos, 80); setTimeout(scheduleDockPos, 450); }
})();
;
(function(){
  "use strict";
  var POS_KEY = "cg_v212_dock_free_pos_v1";
  var suppressClickUntil = 0;

  function loadSavedPos(){
    try { var raw = localStorage.getItem(POS_KEY); if (raw) { var p = JSON.parse(raw); if (p && typeof p.x === "number" && typeof p.y === "number") return p; } } catch (_) {}
    return null;
  }
  function savePos(x, y){
    try { localStorage.setItem(POS_KEY, JSON.stringify({ x: Math.round(x), y: Math.round(y) })); } catch (_) {}
  }
  function clampDockCoords(dock, x, y){
    var trig = dock.querySelector(".cg-flow-trigger") || dock;
    var w = Math.max(120, trig.offsetWidth || 210);
    var h = Math.max(36, trig.offsetHeight || 44);
    var maxX = Math.max(6, window.innerWidth - w - 6);
    var maxY = Math.max(8, window.innerHeight - h - 8);
    return { x: Math.max(6, Math.min(maxX, x)), y: Math.max(8, Math.min(maxY, y)), w: w, h: h };
  }
  function updateStackDirection(dock, x, y, w){
    var dropDown = y < (window.innerHeight * 0.45);
    var alignRight = (x + (w / 2)) > (window.innerWidth * 0.55);
    dock.classList.toggle("is-drop-down", dropDown);
    dock.classList.toggle("is-align-right", alignRight);
  }
  function applyDockPos(dock, x, y){
    if (!dock) return;
    var c = clampDockCoords(dock, x, y);
    dock.classList.add("is-free-pos");
    dock.style.setProperty("--cg-dock-x", c.x + "px");
    dock.style.setProperty("--cg-dock-y", c.y + "px");
    dock.style.left = c.x + "px";
    dock.style.top = c.y + "px";
    dock.style.bottom = "auto";
    updateStackDirection(dock, c.x, c.y, c.w);
    return c;
  }
  function decorateTriggerGrip(dock){
    var trig = dock && dock.querySelector(".cg-flow-trigger");
    if (!trig || trig.querySelector(".cg-flow-grip")) return;
    var grip = document.createElement("span");
    grip.className = "cg-flow-grip";
    grip.title = "Frei verschieben";
    grip.setAttribute("aria-hidden", "true");
    grip.textContent = "\u22EE\u22EE";
    trig.insertBefore(grip, trig.firstChild);
  }
  function syncDockFromStorage(){
    var dock = document.getElementById("cgWpMultiDock");
    if (!dock || !dock.classList.contains("is-show") || dock.classList.contains("is-dragging") || dock.dataset.v397Syncing === "1") return;
    decorateTriggerGrip(dock);
    var saved = loadSavedPos();
    if (saved) applyDockPos(dock, saved.x, saved.y);
  }

  /* Freies Ziehen fuer Maus & Touch auf #cgWpMultiDock */
  function wireFreeDragOnDock(){
    var dock = document.getElementById("cgWpMultiDock");
    if (!dock || dock.dataset.v212DragWired === "1") return;
    dock.dataset.v212DragWired = "1";
    var active = false, dragged = false, pid = null, sx = 0, sy = 0, ox = 0, oy = 0, lastX = 0, lastY = 0;

    dock.addEventListener("pointerdown", function(e){
      if (!e.isPrimary || (e.button && e.button !== 0)) return;
      var trig = e.target && e.target.closest(".cg-flow-trigger");
      if (!trig) return;
      active = true; dragged = false; pid = e.pointerId;
      sx = e.clientX; sy = e.clientY;
      var r = dock.getBoundingClientRect();
      ox = r.left; oy = r.top; lastX = ox; lastY = oy;
    });
    window.addEventListener("pointermove", function(e){
      if (!active || !e.isPrimary || (pid !== null && e.pointerId !== pid)) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!dragged) {
        if (Math.hypot(dx, dy) < 6) return;
        dragged = true;
        suppressClickUntil = Date.now() + 400;
        dock.classList.add("is-dragging");
        dock.classList.remove("is-stack-open", "is-sym-open", "is-svc-open");
      }
      var c = applyDockPos(dock, ox + dx, oy + dy);
      if (c) { lastX = c.x; lastY = c.y; }
    }, { passive: true });
    function finishDrag(e){
      if (!active || (pid !== null && e && e.pointerId !== undefined && e.pointerId !== pid)) return;
      active = false; pid = null;
      dock.classList.remove("is-dragging");
      if (dragged) {
        dragged = false;
        suppressClickUntil = Date.now() + 360;
        savePos(lastX, lastY);
      }
    }
    window.addEventListener("pointerup", finishDrag, { passive: true });
    window.addEventListener("pointercancel", finishDrag, { passive: true });
window.addEventListener("touchend", function(ev){ if (!ev.touches || ev.touches.length === 0) finishDrag(null); }, { passive: true });
window.addEventListener("blur", function(){ finishDrag(null); }, { passive: true });
    dock.addEventListener("click", function(e){
      if (Date.now() < suppressClickUntil) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);

    /* Nach jedem Re-Render durch V210 Grip & Position sofort beibehalten */
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){ if (dock.classList.contains("is-dragging") || dock.dataset.v397Syncing === "1") return; dock.dataset.v397Syncing = "1"; try { syncDockFromStorage(); } finally { setTimeout(function(){ dock.dataset.v397Syncing = "0"; }, 0); } }).observe(dock, { childList: true });
    }
    syncDockFromStorage();
  }

  /* Video-Button-Container & Unterzeile sauber erkennen und veredeln */
  function enhanceVideoAndSubtitle(){
    /* 1) Video-Buttons auf Mobil 2-spaltig machen */
    document.querySelectorAll("button").forEach(function(btn){
      var txt = (btn.textContent || "").trim();
      if (/C&G\s*Berlin\s*-\s*(Teppichreinigung|Weitere)/i.test(txt) || btn.hasAttribute("data-vid") || btn.hasAttribute("data-video")) {
        var p = btn.parentElement;
        if (p && p.querySelectorAll("button").length >= 2) p.classList.add("cg-v212-vid-grid");
      }
    });
    /* 2) Unterzeile straffen & einzeilig stylen */
    var rxSub = /Teppichreinigung\s+(?:sowie\s+weitere|&)\s+Services\s+.*Berlin\.?/i;
    document.querySelectorAll("p, div, span").forEach(function(el){
      if (el.children.length > 0) return;
      var txt = (el.textContent || "").trim();
      if (txt.length > 30 && txt.length < 110 && rxSub.test(txt)) {
        if (/sowie\s+weitere/i.test(txt)) el.textContent = "Teppichreinigung & Services \u2013 aus einer Hand in Berlin.";
        el.classList.add("cg-v212-one-liner");
      }
    });
  }

  function bootV212(){
    wireFreeDragOnDock();
    enhanceVideoAndSubtitle();
    if (typeof MutationObserver !== "undefined") {
      var _v212T = null; new MutationObserver(function(){ if (_v212T) return; _v212T = requestAnimationFrame(function(){ _v212T = null; wireFreeDragOnDock(); }); }).observe(document.body, { childList: true, subtree: false });
    }
    window.addEventListener("resize", function(){ syncDockFromStorage(); }, { passive: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(bootV212, 80); });
  else setTimeout(bootV212, 80);
})();
;
(function(){
  "use strict";

  /* 1) Multi-Touch / Pinch-to-Zoom Schutz fuer #cgWpMultiDock */
  var activeTouchIds = new Set();
  function abortDockDragIfMulti(){
    var dock = document.getElementById("cgWpMultiDock");
    if (dock && dock.classList.contains("is-dragging")) {
      dock.classList.remove("is-dragging");
      window.dispatchEvent(new PointerEvent("pointercancel", { bubbles: true }));
    }
  }
  window.addEventListener("touchstart", function(e){
    if (e.touches && e.touches.length > 1) abortDockDragIfMulti();
  }, { passive: true, capture: true });
  window.addEventListener("pointerdown", function(e){
    activeTouchIds.add(e.pointerId);
    if (activeTouchIds.size > 1) abortDockDragIfMulti();
  }, { passive: true, capture: true });
  function dropPtr(e){ activeTouchIds.delete(e.pointerId); }
  window.addEventListener("pointerup", dropPtr, { passive: true, capture: true });
  window.addEventListener("pointercancel", dropPtr, { passive: true, capture: true });
window.addEventListener("touchend", function(ev){ if (!ev.touches || ev.touches.length === 0) activeTouchIds.clear(); }, { passive: true, capture: true });
window.addEventListener("touchcancel", function(){ activeTouchIds.clear(); }, { passive: true, capture: true });

  /* 2) Footer-Elemente fuer saubere Mobil-Zentrierung & kompakten Abstand markieren */
  function polishMobileFooter(){
    var foot = document.querySelector("footer");
    if (!foot || foot.dataset.v213Polished === "1") return;
    foot.dataset.v213Polished = "1";
    foot.classList.add("cg-v213-footer-wrap");

    foot.querySelectorAll("p, div").forEach(function(el){
      if (el.children.length > 0) return;
      var t = (el.textContent || "").trim();
      if (/pers\u00F6nlicher\s+Fachbetrieb\s+in\s+Berlin/i.test(t)) {
        el.classList.add("cg-v213-f-desc");
        if (el.parentElement && el.parentElement !== foot) el.parentElement.classList.add("cg-v213-f-brand");
      }
      if (/Clean&Go\s+Berlin.*Nuri\s+Ispirli/i.test(t) || /\u00A9\s*20\d\d\s*Clean&Go/i.test(t)) {
        el.classList.add("cg-v213-f-copy");
        if (el.parentElement && el.parentElement !== foot && el.parentElement.children.length <= 2) {
          el.parentElement.classList.add("cg-v213-f-copy");
        }
      }
    });

    /* Social-Icon-Reihe im Footer erkennen */
    var socLinks = foot.querySelectorAll("a[href*=\"instagram\"], a[href*=\"facebook\"], a[href*=\"tiktok\"], a[href*=\"whatsapp\"]");
    if (socLinks.length >= 2 && socLinks[0].parentElement) {
      socLinks[0].parentElement.classList.add("cg-v213-f-socials");
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(polishMobileFooter, 60); });
  else setTimeout(polishMobileFooter, 60);
})();
;
(function(){
  "use strict";

  /* 1) Social-Media Icon-Buttons sauber erkennen & mit Marken-Klassen versehen (Desktop & Mobil) */
  function enhanceSocialButtons(){
    document.querySelectorAll("footer a, .cg-v213-f-socials a, .socials a, .social-links a, [class*=\"social\" i] a").forEach(function(a){
      if (a.classList.contains("cg-v214-soc-btn")) return;
      if (a.classList.contains("flow-tab") || a.classList.contains("btn-wa") || a.classList.contains("btn")) return;
      var txt = (a.textContent || "").trim();
      if (txt.length > 3) return;
      var href = String(a.getAttribute("href") || "").toLowerCase();
      var aria = String(a.getAttribute("aria-label") || a.getAttribute("title") || "").toLowerCase();
      var brand = "";
      if (/instagram/.test(href) || /instagram/.test(aria)) brand = "is-ig";
      else if (/facebook|fb\.com/.test(href) || /facebook/.test(aria)) brand = "is-fb";
      else if (/tiktok/.test(href) || /tiktok/.test(aria)) brand = "is-tt";
      else if (/whatsapp|wa\.me/.test(href) || /whatsapp/.test(aria)) brand = "is-wa";
      if (!brand) return;
      a.classList.add("cg-v214-soc-btn", brand);
      /* Auf Touch-Geraeten kurzes farbiges Aufleuchten beim Antippen */
      a.addEventListener("touchstart", function(){ a.classList.add("is-pop"); }, { passive: true });
      a.addEventListener("touchend", function(){ setTimeout(function(){ a.classList.remove("is-pop"); }, 260); }, { passive: true });
      a.addEventListener("touchcancel", function(){ a.classList.remove("is-pop"); }, { passive: true });
    });
  }

  /* 2) Mobil-Footer Scroll-Freiraum dynamisch an Flow-Tabs & offenen Cookie-Banner anpassen */
  function isVis(el){
    if (!el) return false;
    var cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity || "1") < 0.05) return false;
    var r = el.getBoundingClientRect();
    return (r.width > 30 && r.height > 20 && r.bottom > 0 && r.top < window.innerHeight);
  }
  function updateFooterMobilePadding(){
    var foot = document.querySelector("footer");
    if (!foot) return;
    if (window.innerWidth > 900) { foot.style.removeProperty("--cg-footer-safe-bottom"); return; }
    var vh = window.innerHeight, needed = 122;
    var flowTab = document.querySelector(".flow-tab");
    if (flowTab) {
      var navBox = flowTab.closest("nav, .flow-nav, .mobile-nav, .bottom-nav, [class*=\"flow\"], [class*=\"dock\"]") || flowTab.parentElement;
      if (navBox && navBox.id !== "cgWpMultiDock" && isVis(navBox)) {
        var nr = navBox.getBoundingClientRect();
        if (nr.top > vh * 0.5) needed = Math.max(needed, Math.round((vh - nr.top) + 34));
      }
    }
    document.querySelectorAll("[id*=\"cookie\" i], [class*=\"cookie\" i], [id*=\"consent\" i]").forEach(function(cel){
      if (cel.id === "cgWpMultiDock" || cel.closest("#cgWpMultiDock")) return;
      var cs = getComputedStyle(cel);
      if (cs.position !== "fixed" && cs.position !== "sticky") return;
      if (!isVis(cel)) return;
      var cr = cel.getBoundingClientRect();
      if (cr.top > vh * 0.3) needed = Math.max(needed, Math.round((vh - cr.top) + 26));
    });
    foot.style.setProperty("--cg-footer-safe-bottom", needed + "px");
  }

  function bootV214(){
    enhanceSocialButtons();
    updateFooterMobilePadding();
    window.addEventListener("resize", updateFooterMobilePadding, { passive: true });
    document.addEventListener("click", function(){ setTimeout(updateFooterMobilePadding, 100); setTimeout(updateFooterMobilePadding, 350); }, true);
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){ enhanceSocialButtons(); updateFooterMobilePadding(); }).observe(document.body, { childList: true, subtree: false });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(bootV214, 70); setTimeout(updateFooterMobilePadding, 400); });
  else { setTimeout(bootV214, 70); setTimeout(updateFooterMobilePadding, 400); }
})();
;
(function(){
  "use strict";

  /* 1) Turbo-Sprachwechsel: Sofort umschalten ohne Traegheits-Delay */
  var switchClearTimer = null;
  function triggerInstantLangSwap(){ /* cg-lang-switching wird exklusiv und flackerfrei von cleango-i18n.js gesteuert */ clearTimeout(switchClearTimer);
    if (typeof window.__cgV198SyncLang === "function") {
      try { window.__cgV198SyncLang(); } catch (_) {}
    }
    syncOneLinerByLang();
  }
  document.addEventListener("click", function(e){
    var t = e.target && e.target.closest("[data-lang], [data-set-lang], .lang-btn, .lang-switch button, [data-ql]");
    if (!t) return;
    triggerInstantLangSwap();
    requestAnimationFrame(triggerInstantLangSwap);
  }, true);
  document.addEventListener("change", function(e){
    var el = e.target;
    if (el && (el.id && /lang/i.test(el.id) || el.matches("select[data-lang], .lang-select"))) {
      triggerInstantLangSwap();
      requestAnimationFrame(triggerInstantLangSwap);
    }
  }, true);

  /* 1-Zeiler-Untertitel sprachgerecht & blitzschnell aktualisieren */
  var SUB_MAP = {
    de: "Teppichreinigung & Services \u2013 aus einer Hand in Berlin.",
    tr: "Hal\u0131 y\u0131kama ve t\u00FCm hizmetler \u2013 Berlin\u2019de tek elden.",
    en: "Carpet cleaning & services \u2013 all from one source in Berlin."
  };
  function syncOneLinerByLang(){
    var lg = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
    var txt = SUB_MAP[lg] || SUB_MAP.de;
    document.querySelectorAll(".cg-v212-one-liner").forEach(function(el){
      if (el.textContent !== txt) el.textContent = txt;
    });
  }
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(function(){ triggerInstantLangSwap(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  /* 2) Header-Zonen (Links / Mitte / Rechts) + Status-Elemente stabil verankern */
  function stabilizeHeaderAndStatus(){
    var hdr = document.querySelector("header");
    if (!hdr) return;
    /* Finde den Haupt-Container im Header mit genau 3 direkten Haupt-Kindern (Brand, Nav, Actions) */
    var bar = null;
    var candidates = [hdr].concat(Array.from(hdr.querySelectorAll(":scope > div, :scope > .wrap, :scope > .container")));
    for (var i = 0; i < candidates.length; i++) {
      var c = candidates[i];
      var kids = Array.from(c.children).filter(function(k){ return k.tagName !== "STYLE" && k.tagName !== "SCRIPT" && getComputedStyle(k).display !== "none"; });
      if (kids.length === 3 && c.querySelector("nav, a[href=\"#preise\"]")) {
        bar = c;
        kids[0].classList.add("cg-v215-hdr-left");
        kids[1].classList.add("cg-v215-hdr-center");
        kids[2].classList.add("cg-v215-hdr-right");
        break;
      }
    }
    if (bar) bar.classList.add("cg-v215-hdr-bar");

    /* Alle Status- / Live- / Saison-Pills gegen Springen absichern */
    document.querySelectorAll("header [class*=\"status\" i], header [class*=\"live\" i], [id*=\"live\" i], [id*=\"season\" i], [class*=\"season\" i]").forEach(function(el){
      if (el.offsetWidth > 0 && el.offsetWidth < 260) el.classList.add("cg-v215-status-stable");
    });
  }

  /* 3) Social-Media-Container gegen Clipping & Links-Ueberlappung absichern */
  function stabilizeSocialRow(){
    var socs = document.querySelectorAll(".cg-v214-soc-btn");
    if (!socs.length) return;
    var row = socs[0].parentElement;
    if (row) {
      row.classList.add("cg-v215-soc-row");
      var p = row.parentElement;
      for (var d = 0; d < 2 && p && p.tagName !== "BODY"; d++) {
        p.classList.add("cg-v215-soc-parent");
        p = p.parentElement;
      }
    }
  }

  function bootV215(){
    stabilizeHeaderAndStatus();
    stabilizeSocialRow();
    syncOneLinerByLang();
    setTimeout(function(){ stabilizeHeaderAndStatus(); stabilizeSocialRow(); }, 180);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV215);
  else bootV215();
})();
;
(function(){
  "use strict";
  var MOB_TAB_I18N = {
    de: { top: "Start",    leistungen: "Service",  preise: "Preise", ergebnisse: "Ergebnis", wa: "WhatsApp" },
    tr: { top: "Ana Sayfa", leistungen: "Hizmet",  preise: "Fiyat",  ergebnisse: "Sonu\u00E7", wa: "WhatsApp" },
    en: { top: "Home",     leistungen: "Services", preise: "Prices", ergebnisse: "Results",  wa: "WhatsApp" }
  };
  function getCurSiteLang(){
    var l = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
    return MOB_TAB_I18N[l] ? l : "de";
  }
  function syncMobileDockTabs(lang){
    var lg = MOB_TAB_I18N[lang] ? lang : getCurSiteLang();
    var map = MOB_TAB_I18N[lg] || MOB_TAB_I18N.de;
    var dock = document.getElementById("cgMobileDock");
    if (!dock) return;
    dock.querySelectorAll(".flow-tab").forEach(function(a){
      var sp = a.querySelector("span"); if (!sp) return;
      var nav = a.getAttribute("data-nav");
      if (nav && map[nav]) { if (sp.textContent !== map[nav]) sp.textContent = map[nav]; }
      else if (a.classList.contains("is-wa")) { if (sp.textContent !== map.wa) sp.textContent = map.wa; }
    });
  }
  window.__cgV216SyncMobileTabs = syncMobileDockTabs;

  /* Bei Klick auf Sprach-Optionen im Header-Dropdown: SOFORT alle Ebenen (inkl. Mitarbeiter-Tool & Flow-Tabs) umschalten! */
  document.addEventListener("click", function(e){
    var opt = e.target && e.target.closest("[data-lang]");
    if (!opt) return;
    var targetLang = String(opt.getAttribute("data-lang") || "").toLowerCase().slice(0, 2);
    if (!MOB_TAB_I18N[targetLang]) return;
    /* Manuelle Session-Sperre im Mitarbeiter-Tool loesen, damit Hauptseiten-Sprache sofort gilt */
    try {
      var raw = localStorage.getItem("cg_v208_worker_multi_v1");
      if (raw) { var m = JSON.parse(raw); if (m && Array.isArray(m.sessions)) { m.sessions.forEach(function(s){ s.manualLangLock = false; s.quoteLang = targetLang; }); localStorage.setItem("cg_v208_worker_multi_v1", JSON.stringify(m)); } }
    } catch (_) {}
    syncMobileDockTabs(targetLang);
    setTimeout(function(){
      syncMobileDockTabs(targetLang);
      if (typeof window.__cgV198SyncLang === "function") window.__cgV198SyncLang(targetLang);
    }, 0);
  }, true);

  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(function(){
      var lg = getCurSiteLang();
      syncMobileDockTabs(lg);
      if (typeof window.__cgV198SyncLang === "function") window.__cgV198SyncLang(lg);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ syncMobileDockTabs(); setTimeout(syncMobileDockTabs, 120); });
  else { syncMobileDockTabs(); setTimeout(syncMobileDockTabs, 120); }
})();
;
(function(){
  "use strict";
  var VISITOR_KEY = "cg_visitor_lang_pref";

  /* 1) SPLASH-INTRO WATCHER: Solange Intro laeuft, Mitarbeiter-Dock & PIN komplett verbergen */
  function isSplashVisibleNow(){
    var sels = ["#cgSplash", ".cg-splash", ".splash-overlay", "#cgIntroOverlay"];
    for (var i = 0; i < sels.length; i++) {
      var el = document.querySelector(sels[i]);
      if (!el) continue;
      if (el.getAttribute("aria-hidden") === "true") continue;
      if (el.classList.contains("is-hidden") || el.classList.contains("hidden") || el.classList.contains("is-done") || el.classList.contains("is-closed") || el.classList.contains("fade-out")) continue;
      var cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity || "1") < 0.08) continue;
      var r = el.getBoundingClientRect();
      if (r.width > 120 && r.height > 120) return true;
    }
    return false;
  }
  var splashPoll = null;
  function syncSplashState(){
    var active = isSplashVisibleNow();
    var root = document.documentElement;
    var wasActive = root.classList.contains("cg-splash-active");
    if (active) {
      if (!wasActive) {
        root.classList.add("cg-splash-active");
        var dock = document.getElementById("cgWpMultiDock");
        if (dock) dock.classList.remove("is-stack-open", "is-sym-open", "is-svc-open");
      }
      if (!splashPoll) {
        splashPoll = setInterval(function(){
          if (!isSplashVisibleNow()) {
            clearInterval(splashPoll); splashPoll = null;
            root.classList.remove("cg-splash-active");
          }
        }, 140);
      }
    } else {
      if (wasActive) root.classList.remove("cg-splash-active");
      if (splashPoll) { clearInterval(splashPoll); splashPoll = null; }
    }
  }
  syncSplashState();
  if (typeof MutationObserver !== "undefined") {
    var spObs = new MutationObserver(function(){ syncSplashState(); });
    function attachSplashObs(){
      var sp = document.getElementById("cgSplash");
      if (sp && sp.dataset.v217Obs !== "1") {
        sp.dataset.v217Obs = "1";
        spObs.observe(sp, { attributes: true, attributeFilter: ["class", "style", "aria-hidden"] });
        sp.addEventListener("transitionend", syncSplashState);
        sp.addEventListener("animationend", syncSplashState);
      }
      syncSplashState();
    }
    spObs.observe(document.body, { childList: true, subtree: false });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", attachSplashObs);
    else attachSplashObs();
  }
  /* Falls Intro ueber einen Button auf der Seite erneut gestartet wird */
  document.addEventListener("click", function(e){
    if (e.target && e.target.closest("[id*=\"splash\" i], [id*=\"intro\" i], [data-replay-splash], [data-action*=\"splash\" i]")) {
      setTimeout(syncSplashState, 30);
      setTimeout(syncSplashState, 220);
    }
  }, true);

  /* 2) BESUCHER-SPRACHE SEPARAT MERKEN (STANDARD IMMER DEUTSCH) */
  function saveVisitorLangPref(lang){
    var l = String(lang || "").toLowerCase().slice(0, 2);
    if (l !== "de" && l !== "tr" && l !== "en") return;
    try { localStorage.setItem(VISITOR_KEY, l); } catch (_) {}
  }
  document.addEventListener("click", function(e){
    var opt = e.target && e.target.closest("[data-lang], [data-set-lang]");
    if (!opt) return;
    /* Nur echte Besucher-Klicks auf das Seiten-Sprachmenue speichern (nicht Mitarbeiter-Angebots-Sprache data-ql) */
    if (opt.hasAttribute("data-ql") || opt.closest("#cgWorkerProModal")) return;
    var chosen = opt.getAttribute("data-lang") || opt.getAttribute("data-set-lang");
    saveVisitorLangPref(chosen);
  }, true);
  document.addEventListener("change", function(e){
    var el = e.target;
    if (!el || el.closest("#cgWorkerProModal")) return;
    if (el.matches("select[data-lang], .lang-select")) saveVisitorLangPref(el.value);
  }, true);

  /* Beim Laden sicherstellen, dass ohne Besucher-Auswahl wirklich Deutsch aktiv ist */
  function enforceDefaultDeIfNoVisitorPref(){
    try {
      var pref = String(localStorage.getItem(VISITOR_KEY) || "").toLowerCase().slice(0, 2);
      if (pref !== "de" && pref !== "tr" && pref !== "en") {
        var cur = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0, 2);
        if (cur !== "de") {
          if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.setLang === "function") window.CG_I18N_V190.setLang("de");
          else if (typeof window.__cgCoreApplyLanguage === "function") window.__cgCoreApplyLanguage("de", true);
          else document.documentElement.setAttribute("lang", "de");
        }
      }
    } catch (_) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(enforceDefaultDeIfNoVisitorPref, 60); });
  else setTimeout(enforceDefaultDeIfNoVisitorPref, 60);
})();
;
(function(){
  "use strict";

  /* 1) Video-Auswahl-Buttons (z. B. C&G Berlin - Teppichreinigung / Weitere Leistungen) immer als 2-Spalten-Raster markieren */
  function enforceTwoColVideoButtons(){
    var vidBtns = [];
    document.querySelectorAll("button, a").forEach(function(el){
      if (el.closest("#cgWorkerProModal, #cgCarpetSketchModal, #cgWpMultiDock, header, nav, footer")) return;
      var txt = (el.textContent || "").trim();
      var isVidBtn = el.hasAttribute("data-vid") || el.hasAttribute("data-video") || el.hasAttribute("data-video-idx") || el.classList.contains("vid-tab") || el.classList.contains("video-tab") || /^[\uD83C\uDFAC\u25B6\uD83D\uDCF9]?\s*C&G\s*Berlin\s*[-–—]/i.test(txt) || (txt.indexOf("\uD83C\uDFAC") !== -1 && txt.length > 6 && txt.length < 65);
      if (isVidBtn) vidBtns.push(el);
    });
    var parents = new Set();
    vidBtns.forEach(function(b){ if (b.parentElement) parents.add(b.parentElement); });
    parents.forEach(function(p){
      var kids = Array.from(p.children).filter(function(k){ return k.tagName === "BUTTON" || k.tagName === "A"; });
      if (kids.length >= 2) p.classList.add("cg-v219-vid-grid");
    });
  }

  /* 2) Sanfte Einblend- & Schweb-Animation fuer obere & untere Ueberschriften */
  function wireSoftHeadingAnimations(){
    var mainHeads = document.querySelectorAll("main h1, main h2, main .section-title, main .sec-title, main .hero-title");
    var subHeads  = document.querySelectorAll("main h3, main .section-sub, main .sec-sub, main .section-kicker, main .sec-kicker, main .kicker, main .eyebrow, .cg-v212-one-liner");
    var targets = [];
    mainHeads.forEach(function(el){
      if (el.closest(".cg-modal, #cgWorkerProModal, #cgCarpetSketchModal, #cgSplash")) return;
      el.classList.add("cg-v219-h-reveal"); targets.push(el);
    });
    subHeads.forEach(function(el){
      if (el.closest(".cg-modal, #cgWorkerProModal, #cgCarpetSketchModal, #cgSplash")) return;
      if (el.classList.contains("cg-v219-h-reveal")) return;
      el.classList.add("cg-v219-sub-reveal"); targets.push(el);
    });
    if (!targets.length) return;
    if (typeof IntersectionObserver === "undefined") {
      targets.forEach(function(el){ el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    targets.forEach(function(el){
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95) el.classList.add("is-in");
      else io.observe(el);
    });
  }

  function bootV219(){
    enforceTwoColVideoButtons();
    wireSoftHeadingAnimations();
    setTimeout(enforceTwoColVideoButtons, 250);
    setTimeout(enforceTwoColVideoButtons, 750);
    setTimeout(enforceTwoColVideoButtons, 1600);
    /* Gezielter Observer nur auf dem Video-/Ergebnis-Bereich (0% Performance-Last fuer Sprachwechsel!) */
    var vidSec = document.getElementById("ergebnisse") || document.querySelector("[id*=\"video\" i], .video-card, .cinema-card");
    if (vidSec && typeof MutationObserver !== "undefined") {
      var tmr = null;
      new MutationObserver(function(){
        if (tmr) return;
        tmr = requestAnimationFrame(function(){ tmr = null; enforceTwoColVideoButtons(); });
      }).observe(vidSec, { childList: true, subtree: true });
    }
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){ setTimeout(enforceTwoColVideoButtons, 60); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV219);
  else bootV219();
})();
;
(function(){
  "use strict";
  var FRAME_STORE_KEY = "cg_v226_frames_v1";
  var HERO_PUB_KEY    = "cg_v225_hero_pub_v1";
  var IDB_NAME        = "cleango_v226_prefs_db";
  var IDB_STORE       = "kv";
  var FRAMES_30 = [
    ["film",         "01 \u00B7 \uD83C\uDF9E\uFE0F Filmstreifen",     "#111827"],
    ["gold",         "02 \u00B7 \u2728 Gold-Rubin",                 "linear-gradient(135deg,#c91926,#e8c474)"],
    ["cinema",       "03 \u00B7 \uD83C\uDFAC Kino-Leinwand",        "#1e293b"],
    ["phone",        "04 \u00B7 \uD83D\uDCF1 Modern Glass",         "#94a3b8"],
    ["polaroid",     "05 \u00B7 \uD83D\uDC8E Galerie-Rahmen",       "#f8fafc"],
    ["obsidian",     "06 \u00B7 \uD83D\uDDA4 Obsidian Gold",        "#171c26"],
    ["marble",       "07 \u00B7 \uD83C\uDFDB\uFE0F Carrara Marmor", "#e2e8f0"],
    ["emerald",      "08 \u00B7 \uD83D\uDC9A Smaragd Luxus",        "#10b981"],
    ["sapphire",     "09 \u00B7 \uD83D\uDC99 Saphir Royal",         "#2563eb"],
    ["rosegold",     "10 \u00B7 \uD83C\uDF38 Ros\u00E9gold",        "#d48c70"],
    ["copper",       "11 \u00B7 \uD83E\uDD49 Kupfer",               "#c2410c"],
    ["champagne",    "12 \u00B7 \uD83E\uDD42 Champagner",           "#fde68a"],
    ["midnight",     "13 \u00B7 \uD83C\uDF0C Mitternacht",          "#0f172a"],
    ["carbon",       "14 \u00B7 \uD83C\uDFCE\uFE0F Carbon Sport",   "#dc2626"],
    ["neonruby",     "15 \u00B7 \u2764\uFE0F Neon Rubin",           "#f43f5e"],
    ["neoncyan",     "16 \u00B7 \uD83E\uDE75 Neon Cyan",            "#06b6d4"],
    ["neongold",     "17 \u00B7 \u26A1 Neon Gold",                  "#f59e0b"],
    ["velvet",       "18 \u00B7 \uD83C\uDF77 Samt Bordeaux",        "#881337"],
    ["walnut",       "19 \u00B7 \uD83E\uDEB5 Nussbaum",             "#78350f"],
    ["oak",          "20 \u00B7 \uD83C\uDF33 Eiche Natur",          "#b68952"],
    ["chrome",       "21 \u00B7 \uD83E\uDE9E Chrom Spiegel",        "#cbd5e1"],
    ["titanium",     "22 \u00B7 \u2699\uFE0F Titan Metall",         "#64748b"],
    ["frostglass",   "23 \u00B7 \u2744\uFE0F Frost-Glas",           "#bae6fd"],
    ["ivoryluxe",    "24 \u00B7 \uD83E\uDD0D Elfenbein",            "#f5efe2"],
    ["berlinnight",  "25 \u00B7 \uD83C\uDF03 Berlin Nacht",         "#312e81"],
    ["sunsetglow",   "26 \u00B7 \uD83C\uDF05 Sunset Warm",          "#ec4899"],
    ["royalnavy",    "27 \u00B7 \uD83D\uDC51 Royal Navy",           "#162e5e"],
    ["pearlwhite",   "28 \u00B7 \uD83D\uDC1A Perlmutt",             "#f5f3ff"],
    ["vintage8mm",   "29 \u00B7 \uD83D\uDCFD\uFE0F Vintage 8mm",    "#b45309"],
    ["minimalclean", "30 \u00B7 \u25FB\uFE0F Minimal Clean",        "#ffffff"]
  ];
  var BY_ID = {}; FRAMES_30.forEach(function(f){ BY_ID[f[0]] = { id: f[0], label: f[1], swatch: f[2] }; });

  /* Kurzer, sicherer Hash-Key pro Video (nie zu lang fuer localStorage oder HTML-Attribute!) */
  function hashStr(str){
    var s = String(str || ""), h = 2166136261;
    var sample = s.length > 600 ? (s.slice(0, 300) + "|" + s.length + "|" + s.slice(-200)) : s;
    for (var i = 0; i < sample.length; i++) { h ^= sample.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  function makeVideoKey(src, fallbackIdx){
    var s = String(src || "").trim();
    if (s) return "v_" + hashStr(s);
    return "idx_" + (typeof fallbackIdx === "number" ? fallbackIdx : 0);
  }

  /* IndexedDB-Hilfsfunktionen als Ausfall-Sicherung falls localStorage voll ist */
  function idbOpen(){
    return new Promise(function(res){
      try {
        if (!window.indexedDB) { res(null); return; }
        var req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function(){ try { req.result.createObjectStore(IDB_STORE); } catch (_) {} };
        req.onsuccess = function(){ res(req.result); };
        req.onerror = function(){ res(null); };
      } catch (_) { res(null); }
    });
  }
  function idbSave(k, val){
    idbOpen().then(function(db){ if (!db) return; try { var tx = db.transaction(IDB_STORE, "readwrite"); tx.objectStore(IDB_STORE).put(val, k); } catch (_) {} });
  }
  function idbLoad(k){
    return idbOpen().then(function(db){
      if (!db) return null;
      return new Promise(function(res){
        try { var req = db.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE).get(k); req.onsuccess = function(){ res(req.result || null); }; req.onerror = function(){ res(null); }; } catch (_) { res(null); }
      });
    });
  }

  /* 1) IN-MEMORY-STORE ALS SOFORTIGE QUELLE (funktioniert immer – selbst wenn localStorage voll ist!) */
  var MEM_FRAMES = (function(){
    try {
      var r = localStorage.getItem(FRAME_STORE_KEY);
      if (r) { var o = JSON.parse(r); if (o && typeof o === "object") { o.byKey = o.byKey || {}; return o; } }
    } catch (_) {}
    var initDef = "film";
    try {
      var rawSt = localStorage.getItem("cleango_berlin_v74_state");
      if (rawSt) { var st = JSON.parse(rawSt); var sf = st && st.brand && st.brand.heroVideo && st.brand.heroVideo.frame; if (BY_ID[sf]) initDef = sf; }
    } catch (_) {}
    return { defaultFrame: initDef, byKey: {} };
  })();
  var MEM_PUB = (function(){
    try { var r = localStorage.getItem(HERO_PUB_KEY); if (r) { var o = JSON.parse(r); if (o && typeof o === "object") return o; } } catch (_) {}
    return {};
  })();

  function persistFrames(){
    try { localStorage.setItem(FRAME_STORE_KEY, JSON.stringify(MEM_FRAMES)); } catch (_) {}
    idbSave(FRAME_STORE_KEY, MEM_FRAMES);
  }
  function persistPub(){
    try { localStorage.setItem(HERO_PUB_KEY, JSON.stringify(MEM_PUB)); } catch (_) {}
    idbSave(HERO_PUB_KEY, MEM_PUB);
  }

  function getDefaultFrame(){ return BY_ID[MEM_FRAMES.defaultFrame] ? MEM_FRAMES.defaultFrame : "film"; }
  function getRawFrameForKey(k){ return (k && MEM_FRAMES.byKey[k] && BY_ID[MEM_FRAMES.byKey[k]]) ? MEM_FRAMES.byKey[k] : ""; }
  function getFrameForKey(k){ var r = getRawFrameForKey(k); return r || getDefaultFrame(); }
  function isVideoPublishedInHero(rawSrc){ if (!rawSrc) return false; if (/teppichreinigung_hero\.mp4|weitere_leistungen_hero\.mp4|polsterreinigung_hero\.mp4/.test(rawSrc) && !localStorage.getItem("cg_v285_vids_sup_override")) return true; return (MEM_PUB[rawSrc] !== false); }

  /* 2) Videobibliothek & aktives Video zuverlaessig ermitteln */
  function getLibraryVideos(){
    var rawList = [];
    if (window.__cgV225Bridge && typeof window.__cgV225Bridge.getLibrary === "function") {
      try { rawList = window.__cgV225Bridge.getLibrary() || []; } catch (_) {}
    }
    if (!rawList.length) {
      var chips = Array.from(document.querySelectorAll("#hvPlaylistRow .hv-pl-chip"));
      rawList = chips.map(function(c, i){
        return { src: String(c.dataset.hvsrc || "").trim(), title: String(c.dataset.hvtitle || c.textContent || ("Video " + (i + 1))).replace(/^\s*\uD83C\uDFAC\s*/, "").trim() };
      });
    }
    if (!rawList.length) {
      var hvEl = document.getElementById("hvVideo");
      var hSrc = (hvEl && (hvEl.getAttribute("src") || hvEl.currentSrc)) ? String(hvEl.getAttribute("src") || hvEl.currentSrc).trim() : "";
      rawList = [{ src: hSrc, title: "Video 1" }];
    }
    return rawList.map(function(v, i){
      var s = String(v.src || "").trim();
      return { idx: i, src: s, key: makeVideoKey(s, i), title: String(v.title || ("Video " + (i + 1))).trim() };
    });
  }

  function getActiveVideoObj(){
    var lib = getLibraryVideos();
    var actSrc = "";
    if (window.__cgV225Bridge && typeof window.__cgV225Bridge.getActiveSrc === "function") {
      try { actSrc = String(window.__cgV225Bridge.getActiveSrc() || "").trim(); } catch (_) {}
    }
    if (!actSrc) {
      var actChip = document.querySelector("#hvPlaylistRow .hv-pl-chip.is-active");
      if (actChip && actChip.dataset.hvsrc) actSrc = String(actChip.dataset.hvsrc).trim();
    }
    if (actSrc) {
      var hit = lib.find(function(v){ return v.src === actSrc; });
      if (hit) return hit;
      return { idx: 0, src: actSrc, key: makeVideoKey(actSrc, 0), title: "Video 1" };
    }
    var pub = lib.find(function(v){ return isVideoPublishedInHero(v.src); });
    return pub || lib[0] || { idx: 0, src: "", key: "idx_0", title: "Video 1" };
  }

  /* 3) Rahmen direkt & unueberschreibbar auf #hvStage setzen */
  function applyFrameToStage(frameId){
    var f = BY_ID[frameId] ? frameId : "film";
    if (typeof window.__cgApplyHvFrame === "function") { try { window.__cgApplyHvFrame(f); } catch (_) {} }
    document.querySelectorAll("#hvStage, .hv-stage").forEach(function(st){
      Array.from(st.classList).forEach(function(cl){ if (cl.indexOf("hv-style-") === 0) st.classList.remove(cl); });
      st.classList.add("hv-style-" + f);
    });
  }

  /* Strikt isolierter Rahmen-Setter fuer GENAU EIN Video */
  function setPerVideoFrame(vKey, frameId, labelForToast){
    if (!vKey) return;
    if (frameId && BY_ID[frameId]) MEM_FRAMES.byKey[vKey] = frameId;
    else delete MEM_FRAMES.byKey[vKey];
    persistFrames();
    var act = getActiveVideoObj();
    if (act.key === vKey) applyFrameToStage(getFrameForKey(vKey));
    updateLiveBarUI();
    updateSupModalPickersUI();
    renderLivePubDrawer();
    try {
      if (typeof showToast === "function") {
        var fl = frameId && BY_ID[frameId] ? BY_ID[frameId].label : ("Standard (" + BY_ID[getDefaultFrame()].label + ")");
        showToast("\uD83C\uDFA8 " + (labelForToast || act.title || "Video") + ": " + fl);
      }
    } catch (_) {}
  }
  function setGlobalDefaultFrame(frameId){
    if (!BY_ID[frameId]) return;
    MEM_FRAMES.defaultFrame = frameId;
    persistFrames();
    var sel = document.getElementById("supHeroVidFrame");
    if (sel) sel.value = frameId;
    var act = getActiveVideoObj();
    applyFrameToStage(getFrameForKey(act.key));
    updateLiveBarUI();
    updateSupModalPickersUI();
    try { if (typeof showToast === "function") showToast("\u2705 Standard-Rahmen: " + BY_ID[frameId].label); } catch (_) {}
  }

  async function toggleHeroPublish(rawSrc){
    if (!rawSrc) return;
    var nextState = (MEM_PUB[rawSrc] === false) ? true : false;
    MEM_PUB[rawSrc] = nextState;
    persistPub();
    if (window.__cgV225Bridge) {
      await window.__cgV225Bridge.refreshHero();
      await window.__cgV225Bridge.refreshGallery();
    }
    var act = getActiveVideoObj();
    applyFrameToStage(getFrameForKey(act.key));
    updateLiveBarUI();
    renderLivePubDrawer();
    ensureSupModalPickers(true);
    try { if (typeof showToast === "function") showToast(nextState ? "\u2705 Im Hero ver\u00F6ffentlicht" : "\uD83D\uDCDA Nur noch im Videospeicher"); } catch (_) {}
  }

  /* Sofort-Sync bei jedem Video-Wechsel */
  var lastTrackedKey = "";
  function syncCurrentVideoFrame(force){
    var act = getActiveVideoObj();
    if (force || act.key !== lastTrackedKey) {
      lastTrackedKey = act.key;
      applyFrameToStage(getFrameForKey(act.key));
      updateLiveBarUI();
      renderLivePubDrawer();
    }
  }
  window.__cgV225OnVideoSwitch = function(){ syncCurrentVideoFrame(true); };

  /* 4) Hilfsfunktionen: 30-Rahmen-Raster, Supervisor-Erkennung, Portal-Schutz */
  function buildGridButtonsHtml(allowDefault){
    return (allowDefault ? "<button type=\"button\" class=\"cg-f223-opt is-span2\" data-f223=\"\"><span class=\"cg-f223-otxt\">\u21B3 Standard-Rahmen nutzen</span></button>" : "") +
      FRAMES_30.map(function(f){
        return "<button type=\"button\" class=\"cg-f223-opt\" data-f223=\"" + f[0] + "\"><span class=\"cg-f223-sw\" style=\"background:" + f[2] + "\"></span><span class=\"cg-f223-otxt\">" + f[1] + "</span></button>";
      }).join("");
  }
  function killForeignPortals(){
    Array.from(document.body.children || []).forEach(function(el){
      if (!el || /^(SCRIPT|STYLE|HEADER|MAIN|FOOTER|NAV)$/.test(el.tagName)) return;
      if (el.id && /^(cgWorkerProModal|cgCarpetSketchModal|cgWpMultiDock|cgWpPngModal|cgSplash)$/i.test(el.id)) return;
      if (el.classList.contains("cg-modal") || el.classList.contains("modal")) return;
      var tx = (el.textContent || "");
      if (tx.indexOf("Obsidian Matt-Gold") !== -1 || tx.indexOf("Carrara Marmor") !== -1 || tx.indexOf("Standard-Rahmen nutzen") !== -1) {
        el.style.setProperty("display", "none", "important");
        el.style.setProperty("visibility", "hidden", "important");
        el.style.setProperty("pointer-events", "none", "important");
      }
    });
  }
  function checkSupVisible(){
    var probes = [document.getElementById("cgQuickAddNavBtn"), document.getElementById("cgOpenNavMgrBtn"), document.querySelector(".sup-logo-quick-up"), document.querySelector(".sup-bar, #cgSupBar, #cgSupExitBtn")];
    var vis = false;
    for (var i = 0; i < probes.length; i++) {
      var p = probes[i]; if (!p) continue;
      var cs = getComputedStyle(p);
      if (cs.display !== "none" && cs.visibility !== "hidden" && p.offsetWidth > 0) { vis = true; break; }
    }
    var root = document.documentElement;
    if (vis !== root.classList.contains("cg-v223-sup-vis")) {
      root.classList.toggle("cg-v223-sup-vis", vis);
      if (!vis) { var bar = document.getElementById("cgSupLiveFrameBar"); if (bar) bar.classList.remove("is-open", "is-pub-open"); }
    }
    return vis;
  }

  /* 5) LIVE-SUPERVISOR-LEISTE UEBER DEM VIDEO */
  function ensureLiveBar(){
    var bar = document.getElementById("cgSupLiveFrameBar");
    if (bar && document.getElementById("cgV225PubBtn")) return bar;
    if (bar) bar.remove();
    var stage = document.querySelector("#hvStage, .hv-stage");
    if (!stage || !stage.parentElement) return null;
    bar = document.createElement("div"); bar.id = "cgSupLiveFrameBar";
    bar.innerHTML =
      "<div class=\"cg-f223-top\">" +
        "<span class=\"cg-f223-badge\" id=\"cgF223LiveBadge\">Video 1</span>" +
        "<button type=\"button\" class=\"cg-f223-step\" id=\"cgF223Prev\" title=\"Vorheriger Rahmen\">\u25C0</button>" +
        "<button type=\"button\" class=\"cg-f223-trig\" id=\"cgF223LiveTrig\"><span class=\"cg-f223-trig-l\"><span class=\"cg-f223-sw\" id=\"cgF223LiveSw\"></span><span class=\"cg-f223-trig-txt\" id=\"cgF223LiveTxt\">Filmstreifen</span></span><span class=\"cg-f223-chev\">\u25BE</span></button>" +
        "<button type=\"button\" class=\"cg-f223-step\" id=\"cgF223Next\" title=\"N\u00E4chster Rahmen\">\u25B6</button>" +
        "<button type=\"button\" class=\"cg-f223-defbtn\" id=\"cgF223MkDef\" title=\"Aktuellen Rahmen als Standard f\u00FCr neue Videos setzen\">\u2605 Standard</button>" +
        "<button type=\"button\" class=\"cg-v225-pub-btn\" id=\"cgV225PubBtn\" title=\"W\u00E4hlen, welche Videos aus dem Speicher im Hero laufen\">\uD83D\uDCFA Hero (0/0)</button>" +
      "</div>" +
      "<div class=\"cg-f223-drawer\"><div class=\"cg-f223-grid\" id=\"cgF223LiveGrid\">" + buildGridButtonsHtml(false) + "</div></div>" +
      "<div class=\"cg-v225-pub-drawer\" id=\"cgV225PubDrawer\"></div>";
    stage.parentElement.insertBefore(bar, stage);
    return bar;
  }
  function renderLivePubDrawer(){
    var dr = document.getElementById("cgV225PubDrawer"); if (!dr) return;
    var lib = getLibraryVideos(), act = getActiveVideoObj();
    var pubCnt = lib.filter(function(v){ return isVideoPublishedInHero(v.src); }).length;
    var rows = lib.length ? lib.map(function(v){
      var isPub = isVideoPublishedInHero(v.src);
      var fMeta = BY_ID[getFrameForKey(v.key)] || BY_ID.film;
      var isCur = (v.key === act.key);
      return "<div class=\"cg-v225-pub-row " + (isPub ? "is-pub" : "") + "\">" +
        "<div class=\"cg-v225-pub-info\"><span class=\"cg-v225-pub-title\">" + (v.idx + 1) + ". " + v.title.replace(/</g,"&lt;") + (isCur ? " \u2022 aktiv" : "") + "</span>" +
        "<span class=\"cg-v225-pub-meta\">Rahmen: " + fMeta.label.replace(/</g,"&lt;") + "</span></div>" +
        "<div class=\"cg-v225-pub-acts\">" +
          "<button type=\"button\" class=\"cg-v225-jump\" data-v226-jidx=\"" + v.idx + "\" title=\"Video jetzt im Player anzeigen\">\u25B6</button>" +
          "<button type=\"button\" class=\"cg-v225-toggle " + (isPub ? "is-on" : "") + "\" data-v226-pidx=\"" + v.idx + "\">" + (isPub ? "\u2713 Im Hero" : "Nur Speicher") + "</button>" +
        "</div></div>";
    }).join("") : "<div class=\"cg-v225-pub-note\">Noch keine Videos im Speicher.</div>";
    dr.innerHTML = "<div class=\"cg-v225-pub-head\"><span>\uD83D\uDCFA Videospeicher \u2194 Hero-Ver\u00F6ffentlichung</span><span>" + pubCnt + " / " + lib.length + " im Hero</span></div>" +
      "<div class=\"cg-v225-pub-note\">Alle Videos bleiben unten in der Videobibliothek (Vorher/Nachher \u2192 Videos). Hier w\u00E4hlst du, welche oben im Hero erscheinen.</div>" +
      "<div class=\"cg-v225-pub-list\">" + rows + "</div>";
  }
  function updateLiveBarUI(){
    var bar = ensureLiveBar(); if (!bar) return;
    var lib = getLibraryVideos(), act = getActiveVideoObj(), eff = getFrameForKey(act.key), meta = BY_ID[eff] || BY_ID.film;
    var pubCnt = lib.filter(function(v){ return isVideoPublishedInHero(v.src); }).length;
    var bdg = document.getElementById("cgF223LiveBadge"); if (bdg) bdg.textContent = "\uD83C\uDFA8 Video " + (act.idx + 1) + "/" + Math.max(1, lib.length);
    var txt = document.getElementById("cgF223LiveTxt");   if (txt) txt.textContent = meta.label;
    var sw  = document.getElementById("cgF223LiveSw");    if (sw)  sw.style.background = meta.swatch;
    var pb  = document.getElementById("cgV225PubBtn");    if (pb)  pb.textContent = "\uD83D\uDCFA Hero (" + pubCnt + "/" + lib.length + ")";
    var grid = document.getElementById("cgF223LiveGrid");
    if (grid) grid.querySelectorAll("[data-f223]").forEach(function(b){ b.classList.toggle("is-active", b.getAttribute("data-f223") === eff); });
  }

  /* 6) ZENTRALES SUPERVISOR-FENSTER: Standard-Rahmen + Pro-Video (mit kurzem Hash-Key!) */
  function createInlinePickerBox(idAttr, allowDefault, mode, vKey, vTitle){
    var box = document.createElement("div"); box.className = "cg-f223-box"; if (idAttr) box.id = idAttr;
    box.setAttribute("data-f223-mode", mode);
    if (vKey) box.setAttribute("data-sup-vkey", vKey);
    if (vTitle) box.setAttribute("data-sup-vtitle", vTitle);
    box.innerHTML =
      "<button type=\"button\" class=\"cg-f223-trig\"><span class=\"cg-f223-trig-l\"><span class=\"cg-f223-sw\"></span><span class=\"cg-f223-trig-txt\"></span></span><span class=\"cg-f223-chev\">\u25BE</span></button>" +
      "<div class=\"cg-f223-drawer\"><div class=\"cg-f223-grid\">" + buildGridButtonsHtml(allowDefault) + "</div></div>";
    return box;
  }
  function setPickerBoxVisual(box, rawVal, effVal, fallbackText){
    if (!box) return;
    var meta = BY_ID[effVal] || BY_ID.film;
    var sw = box.querySelector(".cg-f223-trig .cg-f223-sw"); if (sw) sw.style.background = meta.swatch;
    var tx = box.querySelector(".cg-f223-trig .cg-f223-trig-txt"); if (tx) tx.textContent = rawVal ? (BY_ID[rawVal]?.label || rawVal) : (fallbackText || meta.label);
    box.querySelectorAll("[data-f223]").forEach(function(b){ b.classList.toggle("is-active", b.getAttribute("data-f223") === rawVal); });
  }
  function ensureSupModalPickers(forceRebuild){
    var nativeSel = document.getElementById("supHeroVidFrame");
    if (!nativeSel) return;
    var hostField = nativeSel.closest(".field") || nativeSel.parentElement;
    if (!hostField) return;
    Array.from(hostField.children).forEach(function(ch){
      if (ch === nativeSel || ch.tagName === "LABEL" || ch.id === "cgSupStdFramePicker" || ch.classList.contains("cg-f223-box")) return;
      ch.style.setProperty("display", "none", "important");
    });
    if (!document.getElementById("cgSupStdFramePicker")) {
      hostField.appendChild(createInlinePickerBox("cgSupStdFramePicker", false, "std", "", "Standard"));
    }
    var vmap = document.getElementById("cgSupPerVideoFrames");
    if (!vmap) {
      vmap = document.createElement("div"); vmap.id = "cgSupPerVideoFrames"; vmap.className = "cg-sup-vmap-box cg-v225-pub-box";
      hostField.insertAdjacentElement("afterend", vmap);
    }
    var lib = getLibraryVideos();
    var sig = lib.map(function(v){ return v.key + ":" + (isVideoPublishedInHero(v.src) ? "1" : "0"); }).join("|");
    if (forceRebuild || vmap.dataset.vidSig !== sig) {
      vmap.dataset.vidSig = sig;
      var pubCnt = lib.filter(function(v){ return isVideoPublishedInHero(v.src); }).length;
      vmap.innerHTML = "<div class=\"cg-sup-vmap-head\"><span>\uD83C\uDFA8 Videospeicher: Rahmen &amp; Hero-Sichtbarkeit</span><span>" + pubCnt + "/" + lib.length + " im Hero</span></div>";
      lib.forEach(function(v){
        var isPub = isVideoPublishedInHero(v.src);
        var item = document.createElement("div"); item.className = "cg-sup-vmap-item";
        var top = document.createElement("div"); top.className = "cg-sup-vmap-item-top";
        var lbl = document.createElement("span"); lbl.className = "cg-sup-vmap-lbl"; lbl.textContent = (v.idx + 1) + ". " + v.title;
        var pubBtn = document.createElement("button"); pubBtn.type = "button"; pubBtn.className = "cg-v225-toggle " + (isPub ? "is-on" : "");
        pubBtn.setAttribute("data-v226-pidx", String(v.idx)); pubBtn.textContent = isPub ? "\u2713 Im Hero" : "Nur Speicher";
        top.appendChild(lbl); top.appendChild(pubBtn);
        item.appendChild(top);
        item.appendChild(createInlinePickerBox("cgSupVidPicker_" + v.idx, true, "vid", v.key, v.title));
        vmap.appendChild(item);
      });
    }
    updateSupModalPickersUI();
  }
  function updateSupModalPickersUI(){
    var defF = getDefaultFrame();
    setPickerBoxVisual(document.getElementById("cgSupStdFramePicker"), defF, defF, "");
    document.querySelectorAll("[data-sup-vkey]").forEach(function(pbox){
      var vk = pbox.getAttribute("data-sup-vkey") || "";
      var raw = getRawFrameForKey(vk);
      var eff = raw || defF;
      var fb = "\u21B3 Standard (" + (BY_ID[defF]?.label || "Filmstreifen").replace(/^\d+\s*\u00B7\s*/, "") + ")";
      setPickerBoxVisual(pbox, raw, eff, fb);
    });
  }

  /* 7) WINDOW CAPTURE-PHASE CLICK-HANDLER: Greift GARANTIERT vor jedem anderen Listener! */
  function stepLiveFrame(delta){
    var act = getActiveVideoObj();
    var cur = getFrameForKey(act.key);
    var pos = FRAMES_30.findIndex(function(x){ return x[0] === cur; }); if (pos < 0) pos = 0;
    setPerVideoFrame(act.key, FRAMES_30[(pos + delta + FRAMES_30.length) % FRAMES_30.length][0], act.title);
  }
  window.addEventListener("click", function(e){
    var t = e.target; if (!t || !t.closest) return;

    /* A) Hero-Publish-Toggle (per Index aus der Bibliothek -> 100% stabil) */
    var pubToggle = t.closest("[data-v226-pidx]");
    if (pubToggle) {
      e.preventDefault(); e.stopImmediatePropagation();
      var libP = getLibraryVideos(), idxP = Number(pubToggle.getAttribute("data-v226-pidx"));
      if (libP[idxP]) toggleHeroPublish(libP[idxP].src);
      return;
    }
    /* B) Jump-to-Video */
    var jumpBtn = t.closest("[data-v226-jidx]");
    if (jumpBtn) {
      e.preventDefault(); e.stopImmediatePropagation();
      var libJ = getLibraryVideos(), idxJ = Number(jumpBtn.getAttribute("data-v226-jidx"));
      if (libJ[idxJ] && window.__cgV225Bridge) window.__cgV225Bridge.loadSrc(libJ[idxJ].src, libJ[idxJ].title);
      return;
    }

    /* C) Hauptseiten-Rahmenleiste (#cgSupLiveFrameBar) */
    var liveBar = t.closest("#cgSupLiveFrameBar");
    if (liveBar) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (t.closest("#cgF223LiveTrig")) {
        liveBar.classList.remove("is-pub-open");
        liveBar.classList.toggle("is-open");
        return;
      }
      if (t.closest("#cgV225PubBtn")) {
        liveBar.classList.remove("is-open");
        renderLivePubDrawer();
        liveBar.classList.toggle("is-pub-open");
        return;
      }
      if (t.closest("#cgF223Prev")) { stepLiveFrame(-1); return; }
      if (t.closest("#cgF223Next")) { stepLiveFrame(1); return; }
      if (t.closest("#cgF223MkDef")) {
        var actD = getActiveVideoObj();
        setGlobalDefaultFrame(getFrameForKey(actD.key));
        return;
      }
      var liveOpt = t.closest("[data-f223]");
      if (liveOpt) {
        var actV = getActiveVideoObj();
        setPerVideoFrame(actV.key, liveOpt.getAttribute("data-f223") || "film", actV.title);
        liveBar.classList.remove("is-open");
        return;
      }
      return;
    }

    /* D) Zentrales Supervisor-Fenster (.cg-f223-box) */
    var pbox = t.closest(".cg-f223-box");
    if (pbox) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (t.closest(".cg-f223-trig")) { pbox.classList.toggle("is-open"); return; }
      var modOpt = t.closest("[data-f223]");
      if (modOpt) {
        var fId = modOpt.getAttribute("data-f223") || "";
        var mode = pbox.getAttribute("data-f223-mode");
        pbox.classList.remove("is-open");
        if (mode === "std") setGlobalDefaultFrame(fId || "film");
        else setPerVideoFrame(pbox.getAttribute("data-sup-vkey") || "", fId, pbox.getAttribute("data-sup-vtitle") || "Video");
        return;
      }
      return;
    }

    /* E) Klick ausserhalb schliesst offene Live-Drawer */
    var openBar = document.getElementById("cgSupLiveFrameBar");
    if (openBar && (openBar.classList.contains("is-open") || openBar.classList.contains("is-pub-open"))) {
      openBar.classList.remove("is-open", "is-pub-open");
    }
    /* F) Klick auf einen Video-Chip -> kurz danach eigenen Rahmen des gewaehlten Videos pruefen */
    if (t.closest(".hv-pl-chip")) {
      setTimeout(function(){ syncCurrentVideoFrame(true); }, 60);
      setTimeout(function(){ syncCurrentVideoFrame(true); }, 220);
    }
  }, true);

  /* 8) MODERNES 3D-COPYRIGHT-EMBLEM IM FOOTER (ERSETZT DAS NORMALE ©-ZEICHEN) */
  var COPY_SVG_3D =
    "<svg viewBox=\"0 0 28 28\" aria-hidden=\"true\" focusable=\"false\">" +
      "<defs>" +
        "<linearGradient id=\"cgC3dRing\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">" +
          "<stop offset=\"0%\" stop-color=\"#fff4c2\"/>" +
          "<stop offset=\"45%\" stop-color=\"#d4a84e\"/>" +
          "<stop offset=\"100%\" stop-color=\"#855814\"/>" +
        "</linearGradient>" +
        "<radialGradient id=\"cgC3dFace\" cx=\"34%\" cy=\"26%\" r=\"72%\">" +
          "<stop offset=\"0%\" stop-color=\"#334155\"/>" +
          "<stop offset=\"58%\" stop-color=\"#0f172a\"/>" +
          "<stop offset=\"100%\" stop-color=\"#020617\"/>" +
        "</radialGradient>" +
        "<linearGradient id=\"cgC3dGloss\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">" +
          "<stop offset=\"0%\" stop-color=\"#ffffff\" stop-opacity=\"0.46\"/>" +
          "<stop offset=\"100%\" stop-color=\"#ffffff\" stop-opacity=\"0\"/>" +
        "</linearGradient>" +
      "</defs>" +
      "<circle cx=\"14\" cy=\"14\" r=\"13\" fill=\"url(#cgC3dRing)\"/>" +
      "<circle cx=\"14\" cy=\"14\" r=\"10.8\" fill=\"url(#cgC3dFace)\"/>" +
      "<ellipse cx=\"14\" cy=\"9.2\" rx=\"7.8\" ry=\"4.2\" fill=\"url(#cgC3dGloss)\"/>" +
      "<path d=\"M18.2 10.7a5.6 5.6 0 1 0 0 6.6\" fill=\"none\" stroke=\"#fde68a\" stroke-width=\"2.65\" stroke-linecap=\"round\"/>" +
    "</svg>";

  function upgradeFooterCopyrightIcon(){
    var footer = document.querySelector("footer");
    if (!footer) return;
    var walker = document.createTreeWalker(footer, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || n.nodeValue.indexOf("\u00A9") === -1) continue;
      if (n.parentElement && n.parentElement.closest(".cg-v226-copy-3d, script, style, svg")) continue;
      nodes.push(n);
    }
    nodes.forEach(function(txtNode){
      var val = txtNode.nodeValue;
      var pos = val.indexOf("\u00A9");
      if (pos < 0 || !txtNode.parentNode) return;
      var frag = document.createDocumentFragment();
      var before = val.slice(0, pos);
      var after  = val.slice(pos + 1).replace(/^\s+/, "");
      if (before) frag.appendChild(document.createTextNode(before));
      var badge = document.createElement("span");
      badge.className = "cg-v226-copy-3d";
      badge.setAttribute("role", "img");
      badge.setAttribute("aria-label", "Copyright");
      badge.title = "Copyright";
      badge.innerHTML = COPY_SVG_3D;
      frag.appendChild(badge);
      if (after) frag.appendChild(document.createTextNode(after));
      txtNode.parentNode.replaceChild(frag, txtNode);
    });
  }

  /* 9) Boot + IndexedDB-Sync */
  function bootV226(){
    killForeignPortals();
    ensureLiveBar();
    ensureSupModalPickers(false);
    checkSupVisible();
    syncCurrentVideoFrame(true);
    upgradeFooterCopyrightIcon();
    /* Falls IndexedDB neuere Daten hat (z.B. bei vollem localStorage), automatisch nachladen */
    idbLoad(FRAME_STORE_KEY).then(function(saved){
      if (saved && typeof saved === "object") {
        if (saved.defaultFrame && BY_ID[saved.defaultFrame]) MEM_FRAMES.defaultFrame = saved.defaultFrame;
        if (saved.byKey && typeof saved.byKey === "object") MEM_FRAMES.byKey = Object.assign({}, saved.byKey, MEM_FRAMES.byKey);
        syncCurrentVideoFrame(true);
        updateSupModalPickersUI();
      }
    });
    idbLoad(HERO_PUB_KEY).then(function(savedPub){
      if (savedPub && typeof savedPub === "object" && Object.keys(MEM_PUB).length === 0) {
        MEM_PUB = Object.assign({}, savedPub);
        if (window.__cgV225Bridge) window.__cgV225Bridge.refreshHero();
        renderLivePubDrawer();
      }
    });
    setTimeout(function(){
      killForeignPortals(); ensureSupModalPickers(false); checkSupVisible(); syncCurrentVideoFrame(true); upgradeFooterCopyrightIcon();
      if (window.__cgV225Bridge) window.__cgV225Bridge.refreshGallery();
    }, 420);
    setInterval(function(){
      checkSupVisible();
      killForeignPortals();
      syncCurrentVideoFrame(false);
      upgradeFooterCopyrightIcon();
      if (!document.getElementById("cgSupStdFramePicker")) ensureSupModalPickers(false);
    }, 2800);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV226);
  else bootV226();
})();
;

;/* === MODULE: cleango-mod-06.js === */
(function(){
  "use strict";

  /* =====================================================================
     1) PROFI-TIPP MEDAILLON INTERAKTION & WECHSEL-ANIMATION (I18N UNBERUEHRT!)
     ===================================================================== */
  var TIP_ICON_HINT = {
    de: "Tippen f\u00FCr den n\u00E4chsten Profi-Tipp",
    tr: "Sonraki ipucu i\u00E7in dokunun",
    en: "Tap for next pro tip"
  };
  function getCurLangShort(){
    var l = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
    return (l === "tr" || l === "en") ? l : "de";
  }
  function triggerTipSwitchFx(){
    var modal = document.getElementById("cgLogoTipModal");
    var ico   = document.getElementById("cgTipIcon");
    var wrap  = document.getElementById("cgTipContentWrap");
    var btn   = document.getElementById("cgNextTipBtn");
    if (ico) {
      ico.classList.remove("is-v227-spin");
      void ico.offsetWidth;
      ico.classList.add("is-v227-spin");
    }
    if (modal) {
      modal.classList.remove("is-v227-sweep");
      void modal.offsetWidth;
      modal.classList.add("is-v227-sweep");
    }
    if (btn) {
      btn.classList.add("is-v227-busy");
      setTimeout(function(){ btn.classList.remove("is-v227-busy"); }, 1250);
    }
    if (wrap) {
      wrap.classList.remove("is-v227-reveal");
      setTimeout(function(){
        wrap.classList.add("is-v227-reveal");
      }, 190);
    }
  }
  function wireTipMedallion(){
    var ico = document.getElementById("cgTipIcon");
    var nextBtn = document.getElementById("cgNextTipBtn");
    if (ico && ico.dataset.v227Wired !== "1") {
      ico.dataset.v227Wired = "1";
      ico.setAttribute("role", "button");
      ico.setAttribute("tabindex", "0");
      var syncHint = function(){ var h = TIP_ICON_HINT[getCurLangShort()] || TIP_ICON_HINT.de; ico.title = h; ico.setAttribute("aria-label", h); };
      syncHint();
      ico.addEventListener("click", function(e){
        e.stopPropagation();
        var nb = document.getElementById("cgNextTipBtn");
        if (nb) nb.click();
      });
      ico.addEventListener("keydown", function(e){
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); var nb = document.getElementById("cgNextTipBtn"); if (nb) nb.click(); }
      });
      if (typeof MutationObserver !== "undefined") {
        new MutationObserver(syncHint).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
      }
    }
    if (nextBtn && nextBtn.dataset.v227Wired !== "1") {
      nextBtn.dataset.v227Wired = "1";
      nextBtn.addEventListener("click", function(){ triggerTipSwitchFx(); });
    }
  }

  /* =====================================================================
     2) SAISON- & WETTER-AMBIENT-ENGINE (ALLE 2 MINUTEN, KURZ & SUPER SCHNELL)
     ===================================================================== */
  var INTERVAL_MS = 120000; /* Exakt alle 2 Minuten */
  var BURST_CLEANUP_MS = 11500;
  var cycleStep = 0;
  var ambTimer = null;
  var cleanupTimer = null;

  function getBerlinDateObj(){
    try {
      var now = new Date();
      var p = {};
      new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now).forEach(function(x){ p[x.type] = x.value; });
      return { y: Number(p.year), m: Number(p.month), d: Number(p.day) };
    } catch (_) {
      var dt = new Date();
      return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() };
    }
  }
  /* Ostersonntag (Gauss/Meeus) automatisch fuer jedes Jahr */
  function getEasterUtcMs(year){
    var a = year % 19, b = Math.floor(year / 100), c = year % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var eMonth = Math.floor((h + l - 7 * m + 114) / 31);
    var eDay = ((h + l - 7 * m + 114) % 31) + 1;
    return Date.UTC(year, eMonth - 1, eDay);
  }
  function detectSeasonMode(){
    var bd = getBerlinDateObj();
    var todayMs = Date.UTC(bd.y, bd.m - 1, bd.d);
    var easterMs = getEasterUtcMs(bd.y);
    var diffEasterDays = Math.round((todayMs - easterMs) / 86400000);
    if (diffEasterDays >= -14 && diffEasterDays <= 4) return "easter";
    if (bd.m === 12 && bd.d <= 27) return "xmas_snow";
    if (bd.m === 12 || bd.m === 1 || bd.m === 2) return "winter_snow";
    if (bd.m >= 6 && bd.m <= 8) return "summer_sun";
    if (bd.m >= 9 && bd.m <= 11) return "autumn_leaves";
    return "spring_bloom";
  }
  function detectWeatherMode(fallbackSeason){
    var w = window.__cgLiveWeather;
    if (!w || !w.kind) return fallbackSeason;
    var k = String(w.kind).toLowerCase();
    if (k.indexOf("snow") !== -1 || (typeof w.temp === "number" && w.temp <= 1)) return "winter_snow";
    if (k.indexOf("rain") !== -1 || k.indexOf("drizzle") !== -1 || k.indexOf("storm") !== -1) return "rain";
    if (k.indexOf("sun") !== -1 || k.indexOf("clear") !== -1) return "summer_sun";
    return fallbackSeason;
  }

  /* Edle, leichte Inline-SVGs (angepasst fuer Hellmodus = Eisblau/Kristallblau & Dunkelmodus = Weiss/Eisblau!) */
  function svgCrystal(col){
    return "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"" + col + "\" stroke-width=\"1.7\" stroke-linecap=\"round\"><path d=\"M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1\"/><path d=\"M12 5.2l-1.9-1.9M12 5.2l1.9-1.9M12 18.8l-1.9 1.9M12 18.8l1.9 1.9M5.2 12l-1.9-1.9M5.2 12l-1.9 1.9M18.8 12l1.9-1.9M18.8 12l1.9 1.9\"/></svg>";
  }
  function svgFlakeDot(col){
    return "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"6\" fill=\"" + col + "\" opacity=\"0.85\"/><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"" + col + "\" opacity=\"0.24\"/></svg>";
  }
  function svgStar(col){
    return "<svg viewBox=\"0 0 24 24\"><path d=\"M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z\" fill=\"" + col + "\"/></svg>";
  }
  function svgEasterEgg(bg, stripe){
    return "<svg viewBox=\"0 0 24 28\"><path d=\"M12 2C7.4 2 4 9.5 4 16.2 4 22.3 7.5 26 12 26s8-3.7 8-9.8C20 9.5 16.6 2 12 2z\" fill=\"" + bg + "\"/><path d=\"M5.1 14.5c2.2 1.8 4.6-1.8 6.9 0s4.7-1.8 6.9 0\" fill=\"none\" stroke=\"" + stripe + "\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"12\" cy=\"10\" r=\"1.7\" fill=\"" + stripe + "\"/></svg>";
  }
  function svgBlossom(col, mid){
    return "<svg viewBox=\"0 0 24 24\"><g fill=\"" + col + "\"><ellipse cx=\"12\" cy=\"6.5\" rx=\"3.1\" ry=\"4.5\"/><ellipse cx=\"17.2\" cy=\"10.3\" rx=\"3.1\" ry=\"4.5\" transform=\"rotate(72 17.2 10.3)\"/><ellipse cx=\"15.2\" cy=\"16.4\" rx=\"3.1\" ry=\"4.5\" transform=\"rotate(144 15.2 16.4)\"/><ellipse cx=\"8.8\" cy=\"16.4\" rx=\"3.1\" ry=\"4.5\" transform=\"rotate(216 8.8 16.4)\"/><ellipse cx=\"6.8\" cy=\"10.3\" rx=\"3.1\" ry=\"4.5\" transform=\"rotate(288 6.8 10.3)\"/></g><circle cx=\"12\" cy=\"12\" r=\"2.4\" fill=\"" + mid + "\"/></svg>";
  }
  function svgLeaf(col){
    return "<svg viewBox=\"0 0 24 24\"><path d=\"M19 4C11 4 5 9.5 5 17c0 1.2.2 2.2.6 3C13 20 19 14 19 4z\" fill=\"" + col + "\"/><path d=\"M6 19L16 8\" stroke=\"rgba(255,255,255,0.45)\" stroke-width=\"1.4\" stroke-linecap=\"round\"/></svg>";
  }

  function ensureAmbientLayer(){
    var el = document.getElementById("cgV227AmbientLayer");
    if (el) return el;
    el = document.createElement("div");
    el.id = "cgV227AmbientLayer";
    el.setAttribute("aria-hidden", "true");
    document.body.appendChild(el);
    return el;
  }

  function runAmbientBurst(forcedMode){
    if (document.hidden) return;
    if (document.documentElement.classList.contains("cg-splash-active")) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var layer = ensureAmbientLayer();
    layer.innerHTML = "";
    if (cleanupTimer) { clearTimeout(cleanupTimer); cleanupTimer = null; }

    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    var isMob  = window.innerWidth <= 680;
    var season = detectSeasonMode();
    /* Abwechselnd: 1. Durchgang = Saison/Feiertag, 2. Durchgang = Live-Wetter (kombiniert!) */
    var mode = forcedMode || ((cycleStep % 2 === 0) ? season : detectWeatherMode(season));
    cycleStep++;

    var count = isMob ? 11 : 17;
    var frag = document.createDocumentFragment();

    if (mode === "summer_sun") {
      var beam = document.createElement("div");
      beam.className = "cg-amb-sunbeam";
      frag.appendChild(beam);
      count = isMob ? 9 : 14;
    } else if (mode === "rain") {
      count = isMob ? 14 : 22;
    }

    var snowLightCols = ["#0284c7", "#0ea5e9", "#38bdf8", "#0369a1", "#7dd3fc"];
    var snowDarkCols  = ["#ffffff", "#e0f2fe", "#bae6fd", "#7dd3fc", "#f0f9ff"];
    var eggPalettes   = [["#f472b6","#fde68a"],["#38bdf8","#ffffff"],["#34d399","#fef3c7"],["#fbbf24","#ffffff"],["#a78bfa","#fdf4ff"]];
    var leafCols      = isDark ? ["#f59e0b","#fb923c","#eab308","#ef4444"] : ["#d97706","#ea580c","#b45309","#dc2626"];
    var sunCols       = isDark ? ["#fde047","#fde68a","#f59e0b"] : ["#d97706","#f59e0b","#eab308"];
    var bloomCols     = isDark ? ["#fbcfe8","#fde68a","#f9a8d4"] : ["#ec4899","#f472b6","#d97706"];

    for (var i = 0; i < count; i++) {
      var p = document.createElement("span");
      p.className = "cg-amb-p";
      var x = 4 + ((i * (92 / count)) + (Math.random() * 6 - 3));
      p.style.setProperty("--x", Math.max(2, Math.min(96, x)).toFixed(1) + "%");
      p.style.setProperty("--del", (Math.random() * 2.4).toFixed(2) + "s");
      p.style.setProperty("--sway", ((Math.random() * 38) - 19).toFixed(0) + "px");
      p.style.setProperty("--sway2", ((Math.random() * 44) - 22).toFixed(0) + "px");
      p.style.setProperty("--rot1", ((Math.random() * 140) - 70).toFixed(0) + "deg");
      p.style.setProperty("--rot2", ((Math.random() * 280) - 140).toFixed(0) + "deg");

      if (mode === "rain") {
        p.classList.add("is-rain");
        p.style.setProperty("--sz", (16 + Math.random() * 14).toFixed(0) + "px");
        p.style.setProperty("--dur", (1.35 + Math.random() * 0.75).toFixed(2) + "s");
      } else if (mode === "xmas_snow" || mode === "winter_snow") {
        p.classList.add("is-snow");
        var cols = isDark ? snowDarkCols : snowLightCols;
        var col = cols[i % cols.length];
        var sz = isMob ? (12 + Math.random() * 10) : (14 + Math.random() * 13);
        p.style.setProperty("--sz", sz.toFixed(0) + "px");
        p.style.setProperty("--dur", (6.2 + Math.random() * 2.6).toFixed(2) + "s");
        p.style.setProperty("--op", isDark ? "0.90" : "0.84");
        if (mode === "xmas_snow" && i % 5 === 0) {
          p.innerHTML = svgStar(isDark ? "#fde68a" : "#d97706");
        } else {
          p.innerHTML = (i % 3 === 0) ? svgFlakeDot(col) : svgCrystal(col);
        }
      } else if (mode === "easter") {
        var ep = eggPalettes[i % eggPalettes.length];
        var esz = isMob ? (14 + Math.random() * 7) : (16 + Math.random() * 9);
        p.style.setProperty("--sz", esz.toFixed(0) + "px");
        p.style.setProperty("--dur", (6.4 + Math.random() * 2.4).toFixed(2) + "s");
        p.style.setProperty("--op", "0.88");
        p.innerHTML = (i % 3 === 0) ? svgBlossom(ep[0], "#fde68a") : svgEasterEgg(ep[0], ep[1]);
      } else if (mode === "summer_sun") {
        p.classList.add("is-sun");
        var scol = sunCols[i % sunCols.length];
        p.style.setProperty("--sz", (11 + Math.random() * 10).toFixed(0) + "px");
        p.style.setProperty("--dur", (5.8 + Math.random() * 2.6).toFixed(2) + "s");
        p.style.setProperty("--op", isDark ? "0.86" : "0.78");
        p.innerHTML = svgStar(scol);
      } else if (mode === "autumn_leaves") {
        p.style.setProperty("--sz", (15 + Math.random() * 9).toFixed(0) + "px");
        p.style.setProperty("--dur", (6.5 + Math.random() * 2.5).toFixed(2) + "s");
        p.style.setProperty("--op", "0.86");
        p.innerHTML = svgLeaf(leafCols[i % leafCols.length]);
      } else {
        p.style.setProperty("--sz", (13 + Math.random() * 8).toFixed(0) + "px");
        p.style.setProperty("--dur", (6.4 + Math.random() * 2.5).toFixed(2) + "s");
        p.style.setProperty("--op", "0.85");
        p.innerHTML = svgBlossom(bloomCols[i % bloomCols.length], "#fde68a");
      }
      frag.appendChild(p);
    }
    layer.appendChild(frag);
    cleanupTimer = setTimeout(function(){ layer.innerHTML = ""; cleanupTimer = null; }, BURST_CLEANUP_MS);
  }
  window.__cgTriggerAmbientBurst = runAmbientBurst;

  function startAmbientScheduler(){
    /* Kurzer sanfter Start-Effekt 4.5s nach dem Laden (sobald Splash vorbei ist), danach alle 2 Minuten! */
    setTimeout(function(){
      if (!document.documentElement.classList.contains("cg-splash-active")) runAmbientBurst();
    }, 4500);
    if (!ambTimer) {
      ambTimer = setInterval(function(){ runAmbientBurst(); }, INTERVAL_MS);
    }
  }

  function bootV227(){
    wireTipMedallion();
    startAmbientScheduler();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV227);
  else bootV227();
})();
;
(function(){
  "use strict";

  var THEME_PREF_KEY = "cg_v230_user_theme";
  var LANG_PREF_KEY  = "cg_v230_user_lang";
  var IDB_NAME       = "cleango_v226_prefs_db";
  var IDB_STORE      = "kv";

  function getCurLang(){
    var l = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
    return (l === "tr" || l === "en") ? l : "de";
  }

  /* =====================================================================
     0) KUGELSICHERE 3-FACH-PERSISTENZ (INDEXEDDB + LOCALSTORAGE + SESSION)
     ===================================================================== */
  function idbOpen(){
    return new Promise(function(res){
      try {
        if (!window.indexedDB) { res(null); return; }
        var req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function(){ try { req.result.createObjectStore(IDB_STORE); } catch (_) {} };
        req.onsuccess = function(){ res(req.result); };
        req.onerror = function(){ res(null); };
      } catch (_) { res(null); }
    });
  }
  function idbPut(key, val){
    idbOpen().then(function(db){ if (!db) return; try { db.transaction(IDB_STORE, "readwrite").objectStore(IDB_STORE).put(val, key); } catch (_) {} });
  }
  function idbGet(key){
    return idbOpen().then(function(db){
      if (!db) return null;
      return new Promise(function(res){
        try { var req = db.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE).get(key); req.onsuccess = function(){ res(req.result || null); }; req.onerror = function(){ res(null); }; } catch (_) { res(null); }
      });
    });
  }

  var THEME_LBL_MAP = { de: ["Dunkel", "Hell"], tr: ["Koyu", "A\u00E7\u0131k"], en: ["Dark", "Light"] };
  function applyThemeDomAndLabel(t){
    if (t !== "dark" && t !== "light") return;
    document.documentElement.setAttribute("data-theme", t);
    document.documentElement.style.colorScheme = t;
    var meta = document.getElementById("cgThemeColor");
    if (meta) meta.setAttribute("content", t === "light" ? "#f6f7fb" : "#07090f");
    var lbl = document.getElementById("cgThemeLbl");
    if (lbl) {
      var pair = THEME_LBL_MAP[getCurLang()] || THEME_LBL_MAP.de;
      lbl.textContent = (t === "light") ? pair[0] : pair[1];
    }
    document.querySelectorAll(".theme-toggle, #cgThemeToggle").forEach(function(btn){
      btn.setAttribute("aria-pressed", String(t === "dark"));
      btn.classList.toggle("is-dark", t === "dark");
    });
  }
  function saveUserTheme(t){
    if (t !== "dark" && t !== "light") return;
    window.__cgSavedThemePref = t;
    try { sessionStorage.setItem(THEME_PREF_KEY, t); } catch (_) {}
    try { localStorage.setItem("cleango_v72_theme", t); } catch (_) {}
    try { localStorage.setItem(THEME_PREF_KEY, t); } catch (_) {}
    idbPut(THEME_PREF_KEY, t);
  }
  function saveUserLang(lg){
    if (lg !== "de" && lg !== "tr" && lg !== "en") return;
    window.__cgSavedLangPref = lg;
    try { sessionStorage.setItem(LANG_PREF_KEY, lg); } catch (_) {}
    try { localStorage.setItem(LANG_PREF_KEY, lg); } catch (_) {}
    try { localStorage.setItem("cg_lang", lg); } catch (_) {}
    idbPut(LANG_PREF_KEY, lg);
  }
  function getSyncSavedTheme(){
    if (window.__cgSavedThemePref === "dark" || window.__cgSavedThemePref === "light") return window.__cgSavedThemePref;
    try {
      var t = sessionStorage.getItem(THEME_PREF_KEY) || localStorage.getItem(THEME_PREF_KEY) || localStorage.getItem("cleango_v72_theme");
      if (t === "dark" || t === "light") return t;
    } catch (_) {}
    return null;
  }
  function getSyncSavedLang(){
    if (window.__cgSavedLangPref === "de" || window.__cgSavedLangPref === "tr" || window.__cgSavedLangPref === "en") return window.__cgSavedLangPref;
    try {
      var l = sessionStorage.getItem(LANG_PREF_KEY) || localStorage.getItem(LANG_PREF_KEY) || localStorage.getItem("cg_lang");
      if (l === "de" || l === "tr" || l === "en") return l;
    } catch (_) {}
    return null;
  }
  function restoreThemeIfNeeded(target){
    var t = target || getSyncSavedTheme();
    if (t !== "dark" && t !== "light") return;
    window.__cgSavedThemePref = t;
    applyThemeDomAndLabel(t);
  }
  function restoreLangIfNeeded(target){
    var lg = target || getSyncSavedLang();
    if (lg !== "de" && lg !== "tr" && lg !== "en") return;
    window.__cgSavedLangPref = lg;
    if (getCurLang() !== lg) {
      if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.setLang === "function") {
        try { window.CG_I18N_V190.setLang(lg); } catch (_) {}
      } else {
        var btn = document.querySelector("[data-lang=\"" + lg + "\"], [data-set-lang=\"" + lg + "\"]");
        if (btn) { try { btn.click(); } catch (_) {} }
        else document.documentElement.setAttribute("lang", lg);
      }
    }
  }
  function wireUserPrefsPersistence(){
    var userInteractedTheme = false;
    window.addEventListener("click", function(e){
      var t = e.target; if (!t || !t.closest) return;
      if (t.closest("#cgThemeToggle, .theme-toggle, [data-theme-toggle]")) {
        userInteractedTheme = true;
        var beforeT = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        setTimeout(function(){
          var nowT = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
          if (nowT === beforeT) nowT = (beforeT === "dark" ? "light" : "dark");
          saveUserTheme(nowT);
          applyThemeDomAndLabel(nowT);
        }, 40);
      }
      var langEl = t.closest("[data-lang], [data-set-lang], .cg-lang-opt, .lang-opt, .lang-btn, .cg-lang-btn");
      if (langEl) {
        var direct = (langEl.getAttribute("data-lang") || langEl.getAttribute("data-set-lang") || "").toLowerCase().slice(0, 2);
        setTimeout(function(){
          var nowL = (direct === "de" || direct === "tr" || direct === "en") ? direct : getCurLang();
          saveUserLang(nowL);
          applyThemeDomAndLabel(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
        }, 80);
      }
    }, true);

    /* IndexedDB nachladen (greift auch wenn localStorage 100% voll ist!) */
    idbGet(THEME_PREF_KEY).then(function(savedT){
      if (!userInteractedTheme && (savedT === "dark" || savedT === "light")) {
        saveUserTheme(savedT);
        applyThemeDomAndLabel(savedT);
      }
    });
    idbGet(LANG_PREF_KEY).then(function(savedL){
      if (savedL === "de" || savedL === "tr" || savedL === "en") {
        saveUserLang(savedL);
        restoreLangIfNeeded(savedL);
      }
    });
    /* Schutzwaechter in den ersten 2.5s nach dem Laden gegen spaetes async-Boot-Reset */
    [180, 550, 1200, 2200].forEach(function(ms){
      setTimeout(function(){
        if (!userInteractedTheme) restoreThemeIfNeeded();
        restoreLangIfNeeded();
      }, ms);
    });

    if (window.CG_I18N_V190 && typeof window.CG_I18N_V190.setLang === "function" && !window.CG_I18N_V190.__v231Wrapped) {
      var origSet = window.CG_I18N_V190.setLang.bind(window.CG_I18N_V190);
      window.CG_I18N_V190.__v231Wrapped = true;
      window.CG_I18N_V190.setLang = function(lang){
        var res = origSet(lang);
        var norm = String(lang || "").toLowerCase().slice(0, 2);
        if (norm === "de" || norm === "tr" || norm === "en") saveUserLang(norm);
        return res;
      };
    }
  }

  /* =====================================================================
     1) PROFI-TIPP KATEGORIE-FARBEN (DE / TR / EN)
     ===================================================================== */
  function detectTipCatTone(text){
    var s = String(text || "").toLowerCase();
    if (/garten|bah\u00E7e|bahce|garden|gr\u00FCn|hecke|rasen|au\u00DFen/.test(s)) return "emerald";
    if (/teppich|hal\u0131|hali|carpet|polster|faser|fleck/.test(s)) return "ruby";
    if (/b\u00FCro|buro|ofis|office|praxis|kita|hygiene|arbeit/.test(s)) return "sapphire";
    if (/fenster|glas|cam|window|rahmen|streifen/.test(s)) return "cyan";
    if (/entr\u00FCmpel|entruempel|tahliye|clearance|keller|haushalt|sperrm\u00FCll/.test(s)) return "violet";
    if (/winter|k\u0131\u015F|kis|schnee|streu|eis/.test(s)) return "ice";
    if (/geb\u00E4ude|gebaude|bina|building|treppen|haus|objekt/.test(s)) return "amber";
    return "rose";
  }
  function syncTipCategoryTone(){
    var badge = document.getElementById("cgTipCategory");
    if (!badge) return;
    var tone = detectTipCatTone(badge.textContent);
    if (badge.getAttribute("data-cat-tone") !== tone) badge.setAttribute("data-cat-tone", tone);
  }
  function wireTipCategoryObserver(){
    var badge = document.getElementById("cgTipCategory");
    if (!badge) return;
    syncTipCategoryTone();
    if (typeof MutationObserver !== "undefined" && badge.dataset.v231Obs !== "1") {
      badge.dataset.v231Obs = "1";
      new MutationObserver(syncTipCategoryTone).observe(badge, { childList: true, characterData: true, subtree: true });
    }
  }

  /* =====================================================================
     2) BERLINER FEIERTAGS-ENGINE (ALLE JAHRE AUTOMATISCH, DE / TR / EN)
     ===================================================================== */
  var holCache = {};
  function getBerlinHolidaysMap(year){
    if (holCache[year]) return holCache[year];
    var map = {};
    function put(m, d, id, ico, names){
      map[year + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0")] = { id: id, ico: ico, names: names };
    }
    put(1,  1,  "newyear",  "\uD83C\uDF86", { de: "Neujahr", tr: "Y\u0131lba\u015F\u0131", en: "New Year\u2019s Day" });
    put(3,  8,  "women",    "\uD83C\uDF38", { de: "Internationaler Frauentag", tr: "D\u00FCnya Kad\u0131nlar G\u00FCn\u00FC", en: "International Women\u2019s Day" });
    put(5,  1,  "labour",   "\uD83C\uDF3F", { de: "Tag der Arbeit", tr: "\u0130\u015F\u00E7i Bayram\u0131", en: "Labour Day" });
    put(10, 3,  "unity",    "\uD83C\uDFDB\uFE0F", { de: "Tag der Deutschen Einheit", tr: "Almanya Birlik G\u00FCn\u00FC", en: "German Unity Day" });
    put(12, 25, "xmas",     "\uD83C\uDF84", { de: "1. Weihnachtstag", tr: "1. Noel G\u00FCn\u00FC", en: "Christmas Day" });
    put(12, 26, "xmas",     "\uD83C\uDF84", { de: "2. Weihnachtstag", tr: "2. Noel G\u00FCn\u00FC", en: "Boxing Day" });
    var a = year % 19, b = Math.floor(year / 100), c = year % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var eMonth = Math.floor((h + l - 7 * m + 114) / 31);
    var eDay = ((h + l - 7 * m + 114) % 31) + 1;
    function addOff(off, id, ico, names){
      var dt = new Date(Date.UTC(year, eMonth - 1, eDay + off));
      put(dt.getUTCMonth() + 1, dt.getUTCDate(), id, ico, names);
    }
    addOff(-2, "easter",  "\uD83D\uDC23", { de: "Karfreitag", tr: "Kutsal Cuma", en: "Good Friday" });
    addOff(1,  "easter",  "\uD83E\uDD5A", { de: "Ostermontag", tr: "Paskalya Pazartesi", en: "Easter Monday" });
    addOff(39, "holiday", "\u2728",      { de: "Christi Himmelfahrt", tr: "Y\u00FCkseli\u015F G\u00FCn\u00FC", en: "Ascension Day" });
    addOff(50, "holiday", "\uD83C\uDF3C", { de: "Pfingstmontag", tr: "Pentekost Pazartesi", en: "Whit Monday" });
    holCache[year] = map;
    return map;
  }
  function getBerlinPartsNow(){
    var now = new Date();
    try {
      var p = {};
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).formatToParts(now).forEach(function(x){ p[x.type] = x.value; });
      var y = Number(p.year), mo = Number(p.month), da = Number(p.day);
      var hr = Number(p.hour) % 24, mi = Number(p.minute), se = Number(p.second);
      var dow = new Date(Date.UTC(y, mo - 1, da)).getUTCDay();
      return { y: y, m: mo, d: da, h: hr, min: mi, s: se, dow: dow };
    } catch (_) {
      return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate(), h: now.getHours(), min: now.getMinutes(), s: now.getSeconds(), dow: now.getDay() };
    }
  }
  function dateKeyUtc(dt){
    return dt.getUTCFullYear() + "-" + String(dt.getUTCMonth() + 1).padStart(2, "0") + "-" + String(dt.getUTCDate()).padStart(2, "0");
  }
  function computeOpenStatusFull(){
    var b = getBerlinPartsNow();
    var nowSec = b.h * 3600 + b.min * 60 + b.s;
    var todayUtc = new Date(Date.UTC(b.y, b.m - 1, b.d));
    var holInfo = getBerlinHolidaysMap(b.y)[dateKeyUtc(todayUtc)] || null;
    var isSun = (b.dow === 0), isSat = (b.dow === 6);
    if (!holInfo && !isSun) {
      var openSec  = (isSat ? 10 : 9) * 3600;
      var closeSec = (isSat ? 15 : 18) * 3600;
      if (nowSec >= openSec && nowSec < closeSec) {
        return { isOpen: true, kind: "open", hol: null, remSec: closeSec - nowSec, nextDt: todayUtc, nextHour: isSat ? 15 : 18 };
      }
      if (nowSec < openSec) {
        return { isOpen: false, kind: "before_open", hol: null, remSec: openSec - nowSec, nextDt: todayUtc, nextHour: isSat ? 10 : 9 };
      }
    }
    for (var off = 1; off <= 14; off++) {
      var nextDt = new Date(Date.UTC(b.y, b.m - 1, b.d + off));
      var nDow = nextDt.getUTCDay();
      var nHol = !!getBerlinHolidaysMap(nextDt.getUTCFullYear())[dateKeyUtc(nextDt)];
      if (nDow === 0 || nHol) continue;
      var nextOpenHr = (nDow === 6) ? 10 : 9;
      var rem = (86400 - nowSec) + ((off - 1) * 86400) + (nextOpenHr * 3600);
      return { isOpen: false, kind: holInfo ? "holiday" : (isSun ? "sunday" : "after_hours"), hol: holInfo, remSec: rem, nextDt: nextDt, nextHour: nextOpenHr };
    }
    return { isOpen: false, kind: "after_hours", hol: holInfo, remSec: 3600, nextDt: todayUtc, nextHour: 9 };
  }

  /* 2-Zeilen-Gruss + saubere Zeiten ohne "(generell)" + klarer Feiertags-/Sonntagshinweis fuer Abholung & Lieferung (DE / TR / EN) */
  var CD_I18N = {
    de: {
      open: "Ge\u00F6ffnet", closed: "Geschlossen", closedSm: "Geschlossen", closes: "Schlie\u00DFt", opens: "\u00D6ffnet", dUnit: "T",
      tip: "Status, \u00D6ffnungszeiten & Abhol-/Lieferzeiten anzeigen",
      delivTip: "Abhol- & Lieferzeiten anzeigen",
      wdShort: ["So","Mo","Di","Mi","Do","Fr","Sa"], uClock: "Uhr",
      tOpen: "Jetzt f\u00FCr Sie ge\u00F6ffnet",
      tClosedSoon: "Wir sind bald wieder f\u00FCr Sie da",
      rOpen: "Pers\u00F6nlich in Berlin erreichbar",
      rHol: function(n){ return "Gesetzlicher Feiertag (Berlin): " + n; },
      rSun: "Sonntagsruhe \u00B7 Heute geschlossen",
      rBefore: "Vor \u00D6ffnungsbeginn \u00B7 Gleich f\u00FCr Sie da",
      rAfter: "Feierabend \u00B7 Au\u00DFerhalb der Telefonzeiten",
      cdLblOpen: "Wir schlie\u00DFen heute in",
      cdLblClosed: "Wir \u00F6ffnen wieder in",
      nextOpenPre: "Ab ", nextClosePre: "Heute bis ",
      q: {
        open:        ["Herzlich willkommen!",    "Unser Berliner Team ist jetzt pers\u00F6nlich am Telefon & per WhatsApp f\u00FCr Sie da."],
        xmas:        ["Frohe Weihnachten!",      "Genie\u00DFen Sie besinnliche Tage mit Ihren Liebsten \u2013 wir haben in K\u00FCrze wieder ge\u00F6ffnet."],
        newyear:     ["Frohes neues Jahr!",      "Alles Gute f\u00FCr Sie und Ihre Liebsten \u2013 wir haben in K\u00FCrze wieder ge\u00F6ffnet."],
        easter:      ["Frohe Ostern!",           "Genie\u00DFen Sie sch\u00F6ne Tage mit Ihren Liebsten \u2013 wir haben in K\u00FCrze wieder ge\u00F6ffnet."],
        holiday:     ["Sch\u00F6nen Feiertag!",  "Genie\u00DFen Sie Ihre freie Zeit mit Ihren Liebsten \u2013 wir haben in K\u00FCrze wieder ge\u00F6ffnet."],
        sunday:      ["Sch\u00F6nen Sonntag!",   "Genie\u00DFen Sie den Tag mit Ihren Liebsten \u2013 ab Montag 09:00 Uhr sind wir wieder ge\u00F6ffnet."],
        before_open: ["Guten Morgen!",           "Unser Team startet gleich \u2013 wir haben in K\u00FCrze wieder pers\u00F6nlich f\u00FCr Sie ge\u00F6ffnet."],
        after_hours: ["Sch\u00F6nen Feierabend!","Schreiben Sie uns jederzeit per WhatsApp \u2013 wir haben in K\u00FCrze wieder ge\u00F6ffnet."]
      },
      secReach: "\uD83D\uDCDE Erreichbarkeit & \u00D6ffnungszeiten",
      hMf: "Montag \u2013 Freitag", hSa: "Samstag", hSo: "Sonntag & Feiertage (Berlin)", hWa: "WhatsApp-Service",
      hClosed: "Geschlossen", hWaVal: "24/7 erreichbar",
      secServ: "\uD83D\uDE9A Abhol- & Lieferzeiten \u00B7 Teppichreinigung (Mo\u2013Sa)",
      servOnlyNote: "Gilt nur f\u00FCr Teppichreinigung \u00B7 weitere Leistungen nach Terminvereinbarung.",
      hPick: "Abholung", hDeliv: "Lieferung",
      notePausedHol: "\uD83D\uDD12 Heute (Feiertag) pausieren auch Abholung & Lieferung.",
      notePausedSun: "\uD83D\uDD12 Sonntags pausieren auch Abholung & Lieferung.",
      noteRegServ:   "\u2713 Regul\u00E4r Mo\u2013Sa \u00B7 An Sonn- & Feiertagen pausiert",
      btnCal: "\uD83D\uDCC5 Kalender", btnWa: "\uD83D\uDCAC WhatsApp 24/7 schreiben"
    },
    tr: {
      open: "A\u00E7\u0131k", closed: "Kapal\u0131", closedSm: "Kapal\u0131", closes: "Kapan\u0131\u015F", opens: "A\u00E7\u0131l\u0131\u015F", dUnit: "G",
      tip: "Durum, \u00E7al\u0131\u015Fma saatleri ve al\u0131m/teslimat saatleri",
      delivTip: "Al\u0131m ve teslimat saatlerini g\u00F6ster",
      wdShort: ["Paz","Pzt","Sal","\u00C7ar","Per","Cum","Cmt"], uClock: "",
      tOpen: "\u015Eu an hizmetinizdeyiz",
      tClosedSoon: "\u00C7ok yak\u0131nda tekrar yan\u0131n\u0131zday\u0131z",
      rOpen: "Berlin ekibimiz canl\u0131 ula\u015F\u0131labilir",
      rHol: function(n){ return "Resmi Tatil (Berlin): " + n; },
      rSun: "Pazar Tatili \u00B7 Bug\u00FCn kapal\u0131",
      rBefore: "A\u00E7\u0131l\u0131\u015Fa \u00E7ok az kald\u0131",
      rAfter: "Mesai d\u0131\u015F\u0131 \u00B7 Telefon kapal\u0131",
      cdLblOpen: "Kapan\u0131\u015Fa kalan s\u00FCre",
      cdLblClosed: "Tekrar a\u00E7\u0131l\u0131\u015Fa kalan",
      nextOpenPre: "A\u00E7\u0131l\u0131\u015F: ", nextClosePre: "Bug\u00FCn saat ",
      q: {
        open:        ["Ho\u015F geldiniz!",    "Berlin ekibimiz \u015Fu an telefon ve WhatsApp \u00FCzerinden do\u011Frudan yan\u0131n\u0131zda."],
        xmas:        ["Mutlu Noeller!",       "Sevdiklerinizle huzurlu bir bayram dileriz \u2013 \u00E7ok yak\u0131nda tekrar a\u00E7\u0131\u011F\u0131z."],
        newyear:     ["Mutlu y\u0131llar!",   "Sevdiklerinizle harika bir y\u0131l dileriz \u2013 \u00E7ok yak\u0131nda tekrar a\u00E7\u0131\u011F\u0131z."],
        easter:      ["\u0130yi Paskalyalar!","Sevdiklerinizle keyifli bir tatil dileriz \u2013 \u00E7ok yak\u0131nda tekrar a\u00E7\u0131\u011F\u0131z."],
        holiday:     ["\u0130yi tatiller!",   "Sevdiklerinizle g\u00FCzel bir tatil dileriz \u2013 \u00E7ok yak\u0131nda tekrar a\u00E7\u0131\u011F\u0131z."],
        sunday:      ["Mutlu Pazarlar!",      "Sevdiklerinizle huzurlu bir g\u00FCn dileriz \u2013 Pazartesi 09:00\u2019da tekrar a\u00E7\u0131\u011F\u0131z."],
        before_open: ["G\u00FCnayd\u0131n!",  "Ekibimiz g\u00FCne ba\u015Flamak \u00FCzere \u2013 \u00E7ok yak\u0131nda tekrar a\u00E7\u0131\u011F\u0131z."],
        after_hours: ["\u0130yi ak\u015Famlar!","WhatsApp\u2019tan 7/24 yazabilirsiniz \u2013 \u00E7ok yak\u0131nda tekrar a\u00E7\u0131l\u0131yoruz."]
      },
      secReach: "\uD83D\uDCDE Ula\u015F\u0131labilirlik & \u00C7al\u0131\u015Fma Saatleri",
      hMf: "Pazartesi \u2013 Cuma", hSa: "Cumartesi", hSo: "Pazar & Resmi Tatiller", hWa: "WhatsApp Hatt\u0131",
      hClosed: "Kapal\u0131", hWaVal: "7/24 a\u00E7\u0131k",
      secServ: "\uD83D\uDE9A Al\u0131m & Teslimat \u00B7 Hal\u0131 Y\u0131kama (Pzt\u2013Cmt)", servOnlyNote: "Yaln\u0131zca hal\u0131 y\u0131kama i\u00E7in ge\u00E7erlidir \u00B7 di\u011Fer hizmetler randevu ile planlan\u0131r.",
      hPick: "Al\u0131m", hDeliv: "Teslimat",
      notePausedHol: "\uD83D\uDD12 Bug\u00FCn (Resmi Tatil) al\u0131m ve teslimat da kapal\u0131d\u0131r.",
      notePausedSun: "\uD83D\uDD12 Pazar g\u00FCnleri al\u0131m ve teslimat yap\u0131lmamaktad\u0131r.",
      noteRegServ:   "\u2713 Pzt\u2013Cmt d\u00FCzenli \u00B7 Pazar ve resmi tatillerde kapal\u0131",
      btnCal: "\uD83D\uDCC5 Takvim", btnWa: "\uD83D\uDCAC WhatsApp 7/24 Yaz"
    },
    en: {
      open: "Open", closed: "Closed", closedSm: "Closed", closes: "Closes", opens: "Opens", dUnit: "d",
      tip: "View status, opening hours & pickup/delivery times",
      delivTip: "View pickup & delivery hours",
      wdShort: ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], uClock: "",
      tOpen: "We are open now",
      tClosedSoon: "We\u2019ll be back for you soon",
      rOpen: "Personally available in Berlin",
      rHol: function(n){ return "Public Holiday (Berlin): " + n; },
      rSun: "Sunday Rest \u00B7 Closed today",
      rBefore: "Opening shortly \u00B7 Almost ready",
      rAfter: "After hours \u00B7 Phone closed",
      cdLblOpen: "Closing today in",
      cdLblClosed: "Reopening in",
      nextOpenPre: "From ", nextClosePre: "Today until ",
      q: {
        open:        ["Welcome to Clean&Go!", "Our Berlin team is personally available right now by phone & WhatsApp."],
        xmas:        ["Merry Christmas!",     "Enjoy peaceful days with your loved ones \u2013 we\u2019ll be back open shortly."],
        newyear:     ["Happy New Year!",      "Wishing you and your loved ones the best \u2013 we\u2019ll be back open shortly."],
        easter:      ["Happy Easter!",        "Enjoy lovely days with your loved ones \u2013 we\u2019ll be back open shortly."],
        holiday:     ["Happy Holiday!",       "Enjoy your time off with your loved ones \u2013 we\u2019ll be back open shortly."],
        sunday:      ["Happy Sunday!",        "Enjoy a relaxing day with your loved ones \u2013 we reopen Monday at 09:00."],
        before_open: ["Good Morning!",        "Our team is getting ready \u2013 we will be open for you shortly."],
        after_hours: ["Lovely Evening!",      "Message us on WhatsApp anytime \u2013 we will be back open shortly."]
      },
      secReach: "\uD83D\uDCDE Availability & Opening Hours",
      hMf: "Monday \u2013 Friday", hSa: "Saturday", hSo: "Sunday & Public Holidays", hWa: "WhatsApp Service",
      hClosed: "Closed", hWaVal: "24/7 available",
      secServ: "\uD83D\uDE9A Pickup & Delivery \u00B7 Carpet Cleaning (Mon\u2013Sat)", servOnlyNote: "Carpet cleaning only \u00B7 all other services are scheduled individually.",
      hPick: "Pickup", hDeliv: "Delivery",
      notePausedHol: "\uD83D\uDD12 Today (Public Holiday), pickup & delivery are also paused.",
      notePausedSun: "\uD83D\uDD12 On Sundays, pickup & delivery are also paused.",
      noteRegServ:   "\u2713 Regular Mon\u2013Sat \u00B7 Paused on Sundays & public holidays",
      btnCal: "\uD83D\uDCC5 Calendar", btnWa: "\uD83D\uDCAC Message on WhatsApp 24/7"
    }
  };

  function formatRem(remSec, dUnit, ultraNarrow){
    var s = Math.max(0, Math.floor(remSec));
    var days = Math.floor(s / 86400);
    var hrs  = Math.floor((s % 86400) / 3600);
    var mins = Math.floor((s % 3600) / 60);
    var secs = s % 60;
    var hh = String(hrs).padStart(2, "0"), mm = String(mins).padStart(2, "0"), ss = String(secs).padStart(2, "0");
    if (days > 0) return ultraNarrow ? (days + dUnit + " " + hh + ":" + mm) : (days + dUnit + " " + hh + ":" + mm + ":" + ss);
    return hh + ":" + mm + ":" + ss;
  }

  /* =====================================================================
     3) STATUS-INFO-MODAL (#cgOpenStatusModal)
     ===================================================================== */
  function getWaHref(){
    var a = document.querySelector(".cg-wa-link, .hdr-wa-btn");
    return (a && a.getAttribute("href")) ? a.getAttribute("href") : "https://wa.me/4917687450322";
  }
  function ensureStatusModal(){
    var ov = document.getElementById("cgOpenStatusModal");
    if (ov) return ov;
    ov = document.createElement("div");
    ov.id = "cgOpenStatusModal";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-hidden", "true");
    ov.innerHTML =
      "<div class=\"cg-os-card\" id=\"cgOsCard\">" +
        "<div class=\"cg-os-top\">" +
          "<span class=\"cg-os-pill\"><span class=\"cg-os-pdot\"></span><span id=\"cgOsPillTxt\"></span></span>" +
          "<button type=\"button\" class=\"cg-os-close\" id=\"cgOsCloseBtn\" aria-label=\"Schlie\u00DFen\">\u00D7</button>" +
        "</div>" +
        "<div class=\"cg-os-hero\">" +
          "<div class=\"cg-os-emblem\" id=\"cgOsEmblem\">\u2728</div>" +
          "<h3 class=\"cg-os-title\" id=\"cgOsTitle\"></h3>" +
          "<div class=\"cg-os-reason\" id=\"cgOsReason\"></div>" +
        "</div>" +
        "<div class=\"cg-os-cdbox\">" +
          "<div class=\"cg-os-cd-l\"><span class=\"cg-os-cd-lbl\" id=\"cgOsCdLbl\"></span><span class=\"cg-os-cd-next\" id=\"cgOsCdNext\"></span></div>" +
          "<div class=\"cg-os-cd-val\" id=\"cgOsCdVal\">00:00:00</div>" +
        "</div>" +
        "<div class=\"cg-os-quote\" id=\"cgOsQuote\"><span class=\"cg-os-q1\" id=\"cgOsQ1\"></span><span class=\"cg-os-q2\" id=\"cgOsQ2\"></span></div>" +
        "<div class=\"cg-os-hours\" id=\"cgOsHours\"></div>" +
        "<div class=\"cg-os-acts\">" +
          "<button type=\"button\" class=\"cg-os-calbtn\" id=\"cgOsCalJump\"></button>" +
          "<a class=\"cg-os-wabtn\" id=\"cgOsWaBtn\" href=\"https://wa.me/4917687450322\" target=\"_blank\" rel=\"noopener\"></a>" +
        "</div>" +
      "</div>";
    document.body.appendChild(ov);
    ov.addEventListener("click", function(e){ if (e.target === ov) closeStatusModal(); });
    document.getElementById("cgOsCloseBtn").addEventListener("click", closeStatusModal);
    document.getElementById("cgOsCalJump").addEventListener("click", function(){
      closeStatusModal();
      var calBtn = document.getElementById("cgHdrDateBtn");
      if (calBtn) calBtn.click();
    });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && ov.classList.contains("is-open")) closeStatusModal(); });
    return ov;
  }
  function openStatusModal(highlightHours){
    var ov = ensureStatusModal();
    renderStatusModalContent(computeOpenStatusFull());
    ov.classList.add("is-open");
    ov.setAttribute("aria-hidden", "false");
    if (highlightHours) {
      var hBox = document.getElementById("cgOsHours");
      if (hBox) {
        hBox.classList.remove("is-v231-pulse");
        void hBox.offsetWidth;
        hBox.classList.add("is-v231-pulse");
      }
    }
  }
  function closeStatusModal(){
    var ov = document.getElementById("cgOpenStatusModal");
    if (!ov) return;
    ov.classList.remove("is-open");
    ov.setAttribute("aria-hidden", "true");
  }
  function renderStatusModalContent(st){
    var ov = document.getElementById("cgOpenStatusModal");
    if (!ov) return;
    var lg = getCurLang(), L = CD_I18N[lg] || CD_I18N.de;
    var card = document.getElementById("cgOsCard");
    if (card) { card.classList.toggle("is-open", st.isOpen); card.classList.toggle("is-closed", !st.isOpen); }

    var emblem = "\u2728", reason = L.rOpen, qPair = L.q.open;
    if (!st.isOpen) {
      if (st.kind === "holiday" && st.hol) {
        var hName = st.hol.names[lg] || st.hol.names.de;
        emblem = st.hol.ico || "\uD83C\uDF89";
        reason = L.rHol(hName);
        qPair = L.q[st.hol.id] || L.q.holiday;
      } else if (st.kind === "sunday") {
        emblem = "\uD83C\uDF19"; reason = L.rSun; qPair = L.q.sunday;
      } else if (st.kind === "before_open") {
        emblem = "\u2600\uFE0F"; reason = L.rBefore; qPair = L.q.before_open;
      } else {
        emblem = "\uD83C\uDF03"; reason = L.rAfter; qPair = L.q.after_hours;
      }
    }
    var nd = st.nextDt;
    var wd = L.wdShort[nd.getUTCDay()] || "";
    var dStr = String(nd.getUTCDate()).padStart(2, "0") + "." + String(nd.getUTCMonth() + 1).padStart(2, "0") + ".";
    var hStr = String(st.nextHour).padStart(2, "0") + ":00" + (L.uClock ? (" " + L.uClock) : "");
    var nextLine = st.isOpen ? (L.nextClosePre + hStr) : (L.nextOpenPre + wd + ", " + dStr + " \u00B7 " + hStr);

    var setT = function(id, txt){ var el = document.getElementById(id); if (el && el.textContent !== txt) el.textContent = txt; };
    setT("cgOsPillTxt", st.isOpen ? L.open : L.closed);
    setT("cgOsEmblem", emblem);
    setT("cgOsTitle", st.isOpen ? L.tOpen : L.tClosedSoon);
    setT("cgOsReason", reason);
    setT("cgOsCdLbl", st.isOpen ? L.cdLblOpen : L.cdLblClosed);
    setT("cgOsCdNext", nextLine);
    setT("cgOsCdVal", formatRem(st.remSec, L.dUnit, false));
    setT("cgOsQ1", qPair[0]);
    setT("cgOsQ2", qPair[1]);
    setT("cgOsCalJump", L.btnCal);

    var wa = document.getElementById("cgOsWaBtn");
    if (wa) { wa.textContent = L.btnWa; wa.setAttribute("href", getWaHref()); }

    var isPausedDay = (st.kind === "holiday" || st.kind === "sunday");
    var sig = lg + "|" + (st.kind === "holiday" ? "h" : (st.kind === "sunday" ? "s" : "r"));
    var hrs = document.getElementById("cgOsHours");
    if (hrs && hrs.dataset.v231Sig !== sig) {
      hrs.dataset.v231Sig = sig;
      var uSuffix = L.uClock ? (" " + L.uClock) : "";
      var servNoteTxt = st.kind === "holiday" ? L.notePausedHol : (st.kind === "sunday" ? L.notePausedSun : L.noteRegServ);
      hrs.innerHTML =
        "<span class=\"cg-os-h-sec\">" + L.secReach + "</span>" +
        "<span class=\"cg-os-h-k\">" + L.hMf + "</span><span class=\"cg-os-h-v\">09:00 \u2013 18:00" + uSuffix + "</span>" +
        "<span class=\"cg-os-h-k\">" + L.hSa + "</span><span class=\"cg-os-h-v\">10:00 \u2013 15:00" + uSuffix + "</span>" +
        "<span class=\"cg-os-h-k\">" + L.hSo + "</span><span class=\"cg-os-h-v is-red\">" + L.hClosed + "</span>" +
        "<span class=\"cg-os-h-k\">" + L.hWa + "</span><span class=\"cg-os-h-v is-grn\">" + L.hWaVal + "</span>" +
        "<span class=\"cg-os-h-sep\" aria-hidden=\"true\"></span>" +
        "<span class=\"cg-os-h-sec\">" + L.secServ + "</span>" +
        "<span class=\"cg-os-h-k\">" + L.hPick + "</span><span class=\"cg-os-h-v is-gold\">07:00 \u2013 12:00" + uSuffix + "</span>" +
        "<span class=\"cg-os-h-k\">" + L.hDeliv + "</span><span class=\"cg-os-h-v is-gold\">13:00 \u2013 18:00" + uSuffix + "</span>" +
          "<div class=\"cg-os-h-onlycarpet\">" + (L.servOnlyNote || "Gilt nur f\u00FCr Teppichreinigung \u00B7 weitere Leistungen nach Terminvereinbarung.") + "</div>" +
        "<div class=\"cg-os-h-note " + (isPausedDay ? "is-paused" : "is-reg") + "\">" + servNoteTxt + "</div>";
    }
  }

  /* =====================================================================
     4) "ABHOLUNG & LIEFERUNG: 1-3 WERKTAGE" ANKLICKBAR (HERO & FOOTER)
     ===================================================================== */
  var CLOCK_MINI_SVG = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polyline points=\"12 7 12 12 15.5 14\"/></svg>";
  function isSupActiveNow(){
    return document.documentElement.classList.contains("cg-v223-sup-vis") || document.body.classList.contains("is-supervisor") || document.body.classList.contains("sup-on");
  }
  function wireClickableDeliveryNotes(){
    var L = CD_I18N[getCurLang()] || CD_I18N.de;
    document.querySelectorAll("[data-edit-id=\"trust-1\"], [data-edit-id=\"footer-delivery-val\"]").forEach(function(el){
      el.classList.add("cg-v231-deliv-click");
      el.title = L.delivTip;
      if (!el.querySelector(".cg-v231-deliv-ico")) {
        var sp = document.createElement("span");
        sp.className = "cg-v231-deliv-ico";
        sp.setAttribute("aria-hidden", "true");
        sp.innerHTML = CLOCK_MINI_SVG;
        el.appendChild(sp);
      }
      if (el.dataset.v231DelivWired !== "1") {
        el.dataset.v231DelivWired = "1";
        el.addEventListener("click", function(e){
          if (isSupActiveNow()) return;
          e.preventDefault();
          e.stopPropagation();
          openStatusModal(true);
        });
      }
    });
  }

  /* =====================================================================
     5) MOBIL-FEIERTAGS-TOP-BAR (#cgBerlinHolidayTopBar): NUR SYMBOLE LINKS & RECHTS
     ===================================================================== */
  var CAL_CTA_SVG = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><line x1=\"16\" y1=\"3\" x2=\"16\" y2=\"7\"/><line x1=\"8\" y1=\"3\" x2=\"8\" y2=\"7\"/><line x1=\"3\" y1=\"10\" x2=\"21\" y2=\"10\"/><polyline points=\"9 15 11.2 17.2 15.5 13\"/></svg>";
  var htbMutating = false;
  function enhanceHolidayTopBarMobile(){
    var bar = document.getElementById("cgBerlinHolidayTopBar");
    if (!bar || htbMutating) return;
    htbMutating = true;
    try {
      var left = bar.querySelector(".cg-htb-left");
      if (left) {
        /* Textknoten links in ausblendbaren Span fuer Mobil einwickeln (SVG/Tannenbaum bleibt sichtbar!) */
        Array.from(left.childNodes).forEach(function(n){
          if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim().length > 0) {
            var s = document.createElement("span");
            s.className = "cg-htb-v231-ltxt";
            s.textContent = n.nodeValue;
            left.replaceChild(s, n);
          } else if (n.nodeType === 1 && !n.classList.contains("cg-htb-v231-mob-dot") && !n.classList.contains("cg-htb-v231-ltxt") && n.tagName !== "SVG") {
            var txt = (n.textContent || "").trim();
            if (txt.length > 2 && !n.querySelector("svg")) n.classList.add("cg-htb-v231-ltxt");
          }
        });
        if (!left.querySelector(".cg-htb-v231-mob-dot")) {
          var dot = document.createElement("span");
          dot.className = "cg-htb-v231-mob-dot";
          dot.setAttribute("aria-hidden", "true");
          left.appendChild(dot);
        }
      }
      var cta = bar.querySelector(".cg-htb-cta");
      if (cta) {
        var rawTxt = (cta.textContent || "").trim();
        if (rawTxt && !cta.title) cta.title = rawTxt;
        if (rawTxt && !cta.getAttribute("aria-label")) cta.setAttribute("aria-label", rawTxt);
        if (!cta.querySelector(".cg-htb-v231-cta-ico")) {
          Array.from(cta.childNodes).forEach(function(n){
            if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim().length > 0) {
              var ts = document.createElement("span");
              ts.className = "cg-htb-v231-ctatxt";
              ts.textContent = n.nodeValue;
              cta.replaceChild(ts, n);
            } else if (n.nodeType === 1 && !n.classList.contains("cg-htb-v231-cta-ico")) {
              n.classList.add("cg-htb-v231-ctatxt");
            }
          });
          var ico = document.createElement("span");
          ico.className = "cg-htb-v231-cta-ico";
          ico.setAttribute("aria-hidden", "true");
          ico.innerHTML = CAL_CTA_SVG;
          cta.prepend(ico);
        }
      }
    } finally {
      htbMutating = false;
    }
  }

  /* =====================================================================
     6) HEADER COUNTDOWN-BUTTON (#cgHdrOpenPill)
     ===================================================================== */
  function ensureHeaderCountdownPill(){
    var pill = document.getElementById("cgHdrOpenPill");
    if (pill && pill.dataset.v231Wired === "1") return pill;
    if (pill) pill.remove();
    var hdrInner = document.querySelector("header.site-header .header-inner");
    var brandLink = hdrInner && hdrInner.querySelector(".brand-link");
    if (!hdrInner || !brandLink) return null;
    pill = document.createElement("button");
    pill.type = "button";
    pill.id = "cgHdrOpenPill";
    pill.dataset.v231Wired = "1";
    pill.innerHTML = "<span class=\"cg-op-dot\" aria-hidden=\"true\"></span><span class=\"cg-op-body\"><span class=\"cg-op-top\" id=\"cgOpStatus\"></span><span class=\"cg-op-cd\" id=\"cgOpTimer\"></span></span>";
    brandLink.insertAdjacentElement("afterend", pill);
    pill.addEventListener("click", function(e){
      e.preventDefault();
      e.stopPropagation();
      openStatusModal(false);
    });
    return pill;
  }
  function updateHeaderCountdown(){
    var pill = ensureHeaderCountdownPill();
    if (!pill) return;
    var lg = getCurLang(), L = CD_I18N[lg] || CD_I18N.de;
    var st = computeOpenStatusFull();
    var narrow = window.innerWidth <= 430;
    pill.classList.toggle("is-open", st.isOpen);
    pill.classList.toggle("is-closed", !st.isOpen);
    var topEl = document.getElementById("cgOpStatus");
    var cdEl  = document.getElementById("cgOpTimer");
    var topTxt = st.isOpen ? L.open : (narrow ? L.closedSm : L.closed);
    var pre    = st.isOpen ? L.closes : L.opens;
    var timeStr = formatRem(st.remSec, L.dUnit, narrow);
    var cdTxt  = narrow ? timeStr : (pre + " " + timeStr);
    if (topEl && topEl.textContent !== topTxt) topEl.textContent = topTxt;
    if (cdEl  && cdEl.textContent !== cdTxt)   cdEl.textContent  = cdTxt;
    if (pill.title !== L.tip) { pill.title = L.tip; pill.setAttribute("aria-label", L.tip); }
    var ov = document.getElementById("cgOpenStatusModal");
    if (ov && ov.classList.contains("is-open")) renderStatusModalContent(st);
  }

  function bootV231(){
    wireUserPrefsPersistence();
    wireTipCategoryObserver();
    updateHeaderCountdown();
    wireClickableDeliveryNotes();
    enhanceHolidayTopBarMobile();
    setInterval(updateHeaderCountdown, 1000);
    setInterval(function(){ wireClickableDeliveryNotes(); enhanceHolidayTopBarMobile(); }, 4500);
    window.addEventListener("resize", updateHeaderCountdown, { passive: true });
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){
        syncTipCategoryTone();
        updateHeaderCountdown();
        wireClickableDeliveryNotes();
        setTimeout(enhanceHolidayTopBarMobile, 60);
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV231);
  else bootV231();
})();
;
(function(){
  "use strict";

  var CLOSE_SVG = "<svg class=\"cg-v232-xsvg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"/><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"/></svg>";
  var CLOSE_LBL = { de: "Schlie\u00DFen", tr: "Kapat", en: "Close" };

  function getCurLang(){
    var l = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
    return (l === "tr" || l === "en") ? l : "de";
  }

  /* 1) Alle Schliessen-Buttons mit scharfem Vektor-X & lokalisiertem Tooltip ausstatten */
  function upgradeCloseButtons(){
    var lbl = CLOSE_LBL[getCurLang()] || CLOSE_LBL.de;
    document.querySelectorAll(".cg-close, .cg-os-close, .cg-modal-close, .modal-close").forEach(function(btn){
      if (!btn.querySelector(".cg-v232-xsvg")) {
        var raw = (btn.textContent || "").trim();
        if (raw === "" || raw === "\u00D7" || raw === "\u2715" || raw === "\u2716" || raw === "x" || raw === "X") {
          btn.innerHTML = CLOSE_SVG;
        }
      }
      btn.setAttribute("aria-label", lbl);
      btn.setAttribute("data-cg-tip", lbl);
      if (btn.hasAttribute("title")) btn.removeAttribute("title");
    });
  }

  /* 2) CLEAN&GO DESIGN-TOOLTIP ENGINE (ersetzt graue Standard-Tooltips, Hell & Dunkel) */
  var tipEl = null, tipTxtEl = null, activeTarget = null, showTimer = null;
  function ensureTipEl(){
    if (tipEl) return tipEl;
    tipEl = document.createElement("div");
    tipEl.id = "cgV232Tooltip";
    tipEl.setAttribute("role", "tooltip");
    tipEl.innerHTML = "<span class=\"cg-v232-tip-txt\"></span><span class=\"cg-v232-tip-arr\" aria-hidden=\"true\"></span>";
    document.body.appendChild(tipEl);
    tipTxtEl = tipEl.querySelector(".cg-v232-tip-txt");
    return tipEl;
  }
  function extractTipText(el){
    if (!el || el.nodeType !== 1) return "";
    var rawTitle = el.getAttribute("title");
    if (rawTitle && rawTitle.trim()) {
      el.setAttribute("data-cg-tip", rawTitle.trim());
      el.removeAttribute("title");
      return rawTitle.trim();
    }
    var dt = el.getAttribute("data-cg-tip");
    if (dt && dt.trim()) return dt.trim();
    /* Icon-Buttons ohne title, aber mit klarem aria-label */
    if (el.matches("button, a") && el.getAttribute("aria-label")) {
      var visTxt = (el.textContent || "").trim();
      if (visTxt.length <= 3) return el.getAttribute("aria-label").trim();
    }
    return "";
  }
  function findTipTarget(start){
    var cur = start;
    while (cur && cur.nodeType === 1 && cur !== document.body) {
      if (cur.id === "cgV232Tooltip") return null;
      var txt = extractTipText(cur);
      if (txt) return { el: cur, txt: txt };
      cur = cur.parentElement;
    }
    return null;
  }
  function positionTooltip(target, txt){
    var el = ensureTipEl();
    if (!target || !document.body.contains(target)) { hideTooltip(); return; }
    tipTxtEl.textContent = txt;
    el.classList.remove("is-below");
    el.style.left = "-9999px";
    el.style.top  = "-9999px";
    var r = target.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) { hideTooltip(); return; }
    var tw = el.offsetWidth || 120;
    var th = el.offsetHeight || 30;
    var gap = 9;
    var vw = window.innerWidth, vh = window.innerHeight;
    var cx = r.left + r.width / 2;
    var left = Math.max(10, Math.min(vw - tw - 10, cx - tw / 2));
    var top = r.top - th - gap;
    var below = false;
    if (top < 10) {
      top = r.bottom + gap;
      below = true;
      if (top + th > vh - 8) top = Math.max(10, vh - th - 10);
    }
    var arrX = Math.max(12, Math.min(tw - 12, cx - left));
    el.style.left = Math.round(left) + "px";
    el.style.top  = Math.round(top) + "px";
    el.style.setProperty("--arr-x", Math.round(arrX) + "px");
    el.classList.toggle("is-below", below);
    el.classList.add("is-show");
  }
  function hideTooltip(){
    if (showTimer) { clearTimeout(showTimer); showTimer = null; }
    activeTarget = null;
    if (tipEl) tipEl.classList.remove("is-show");
  }
  function scheduleShow(target, txt, delay){
    if (showTimer) { clearTimeout(showTimer); showTimer = null; }
    activeTarget = target;
    showTimer = setTimeout(function(){
      if (activeTarget !== target) return;
      var latestTxt = extractTipText(target) || txt;
      if (latestTxt) positionTooltip(target, latestTxt);
    }, delay);
  }

  /* Nur bei Maus/Stift (nicht bei Touch-Taps auf dem Handy!) */
  document.addEventListener("pointerover", function(e){
    if (e.pointerType === "touch") return;
    var found = findTipTarget(e.target);
    if (!found) {
      if (activeTarget && !activeTarget.contains(e.target)) hideTooltip();
      return;
    }
    if (found.el === activeTarget && tipEl && tipEl.classList.contains("is-show")) return;
    scheduleShow(found.el, found.txt, 140);
  }, true);
  document.addEventListener("pointerout", function(e){
    if (!activeTarget) return;
    if (!e.relatedTarget || !activeTarget.contains(e.relatedTarget)) hideTooltip();
  }, true);
  document.addEventListener("focusin", function(e){
    var found = findTipTarget(e.target);
    if (found) scheduleShow(found.el, found.txt, 180);
  }, true);
  document.addEventListener("focusout", hideTooltip, true);
  document.addEventListener("pointerdown", hideTooltip, true);
  document.addEventListener("scroll", hideTooltip, { capture: true, passive: true });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") hideTooltip(); }, true);

  function bootV232(){
    upgradeCloseButtons();
    setInterval(upgradeCloseButtons, 4500);
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(upgradeCloseButtons).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV232);
  else bootV232();
})();
;
(function(){
  "use strict";

  function getCurLang(){
    var l = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
    return (l === "tr" || l === "en") ? l : "de";
  }

  var TIPS_I18N = {
    de: {
      htbLeft:  "Berliner Feiertags-Hinweis \u00F6ffnen",
      htbView:  "Aktueller Feiertags- & Servicehinweis",
      htbCta:   "Termin direkt vorab sichern",
      clock:    "Berliner Live-Uhr \u00F6ffnen",
      date:     "Berliner Kalender & Feiertage",
      weather:  "5-Tage-Wetter f\u00FCr Berlin",
      theme:    "Hell- / Dunkelmodus wechseln",
      wa:       "Direkt per WhatsApp schreiben (24/7)",
      lang:     "Sprache wechseln (DE / TR / EN)",
      calc:     "Preisrechner \u00F6ffnen",
      copy:     "Clean&Go Berlin \u00B7 Urheberrecht",
      holDay:   "Gesetzlicher Feiertag (geschlossen)"
    },
    tr: {
      htbLeft:  "Berlin tatil bilgisini a\u00E7",
      htbView:  "G\u00FCncel tatil ve servis bilgisi",
      htbCta:   "Randevunu \u015Fimdikten ay\u0131rt",
      clock:    "Berlin canl\u0131 saatini a\u00E7",
      date:     "Berlin takvimi ve resmi tatiller",
      weather:  "Berlin 5 g\u00FCnl\u00FCk hava durumu",
      theme:    "A\u00E7\u0131k / Koyu tema de\u011Fi\u015Ftir",
      wa:       "WhatsApp ile hemen yaz (7/24)",
      lang:     "Dil de\u011Fi\u015Ftir (DE / TR / EN)",
      calc:     "Fiyat hesaplay\u0131c\u0131y\u0131 a\u00E7",
      copy:     "Clean&Go Berlin \u00B7 Telif Hakk\u0131",
      holDay:   "Resmi tatil (kapal\u0131)"
    },
    en: {
      htbLeft:  "Open Berlin holiday notice",
      htbView:  "Current holiday & service notice",
      htbCta:   "Book your appointment ahead",
      clock:    "Open Berlin live clock",
      date:     "Berlin calendar & public holidays",
      weather:  "Berlin 5-day weather forecast",
      theme:    "Switch light / dark mode",
      wa:       "Message on WhatsApp (24/7)",
      lang:     "Switch language (DE / TR / EN)",
      calc:     "Open price calculator",
      copy:     "Clean&Go Berlin \u00B7 Copyright",
      holDay:   "Public holiday (closed)"
    }
  };

  function setTip(sel, txt){
    if (!txt) return;
    document.querySelectorAll(sel).forEach(function(el){
      el.setAttribute("data-cg-tip", txt);
      if (el.hasAttribute("title")) el.removeAttribute("title");
    });
  }

  function applyAllTooltipCoverage(){
    var T = TIPS_I18N[getCurLang()] || TIPS_I18N.de;
    setTip("#cgBerlinHolidayTopBar .cg-htb-left", T.htbLeft);
    setTip("#cgBerlinHolidayTopBar .cg-htb-viewport", T.htbView);
    setTip("#cgBerlinHolidayTopBar .cg-htb-cta", T.htbCta);
    setTip("#cgHdrClockBtn", T.clock);
    setTip("#cgHdrDateBtn", T.date);
    setTip("#cgHdrWeatherBtn", T.weather);
    setTip("#cgThemeToggle, .theme-toggle", T.theme);
    setTip(".hdr-wa-btn, .cg-wa-fab, .wa-float", T.wa);
    setTip("#cgLangBtn, .cg-lang-toggle, .lang-switch-btn", T.lang);
    setTip("#cgHdrCalcBtn, #cgOpenCustCalcBtn", T.calc);
    setTip(".cg-v226-copy-3d", T.copy);
    /* Kalender-Feiertagszellen mit eigenem Feiertagsnamen als Tooltip */
    document.querySelectorAll("#cgCalGrid .cal-cell.is-holiday").forEach(function(cell){
      var raw = cell.getAttribute("title") || cell.getAttribute("data-cg-tip") || "";
      if (raw && raw.trim()) {
        cell.setAttribute("data-cg-tip", raw.trim());
        if (cell.hasAttribute("title")) cell.removeAttribute("title");
      } else {
        cell.setAttribute("data-cg-tip", T.holDay);
      }
    });
  }

  function bootV233(){
    applyAllTooltipCoverage();
    setInterval(applyAllTooltipCoverage, 5000);
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(applyAllTooltipCoverage).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV233);
  else bootV233();
})();
;
(function(){
  "use strict";

  /* 1) #cgPriceAccBar Oeffnen-Pill zuverlaessig markieren (fuer saubere Einzeilen-Mobil-Darstellung) */
  function markPriceAccPill(){
    var bar = document.getElementById("cgPriceAccBar");
    var lbl = document.getElementById("cgPriceToggleLbl");
    if (!bar || !lbl) return;
    var cur = lbl;
    while (cur && cur.parentElement && cur.parentElement !== bar) { cur = cur.parentElement; }
    var pill = lbl.closest("button, .price-acc-toggle, .price-acc-pill, .ct-acc-pill, .acc-pill") || cur;
    if (pill && pill !== bar) pill.classList.add("cg-v234-price-pill");
  }

  /* 2) UNABHAENGIGER CLEAN&GO CUSTOM-VIDEO-PLAYER FUER DIE UNTERE VIDEOGALERIE */
  var ICO_PLAY  = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><polygon points=\"7,4 20,12 7,20\"/></svg>";
  var ICO_PAUSE = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><rect x=\"6\" y=\"4\" width=\"4.5\" height=\"16\" rx=\"1.2\"/><rect x=\"13.5\" y=\"4\" width=\"4.5\" height=\"16\" rx=\"1.2\"/></svg>";
  var ICO_VOL   = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7\"/><path d=\"M18.8 5.5a9.5 9.5 0 0 1 0 13\"/></svg>";
  var ICO_MUTE  = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><line x1=\"22\" y1=\"9\" x2=\"16\" y2=\"15\"/><line x1=\"16\" y1=\"9\" x2=\"22\" y2=\"15\"/></svg>";
  var ICO_FS    = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/><line x1=\"21\" y1=\"3\" x2=\"14\" y2=\"10\"/><line x1=\"3\" y1=\"21\" x2=\"10\" y2=\"14\"/></svg>";

  function fmtT(s){
    if (!isFinite(s) || s < 0) return "0:00";
    var m = Math.floor(s / 60), sec = String(Math.floor(s % 60)).padStart(2, "0");
    return m + ":" + sec;
  }
  function pauseHeroIfPlaying(){
    var hv = document.getElementById("hvVideo");
    if (hv && !hv.paused) { try { hv.pause(); } catch (_) {} }
  }

  var lbOsdTimer = null;
  window.__cgV234OpenVideoLightbox = function(videoList, startIdx){
    var list = Array.isArray(videoList) ? videoList.filter(function(x){ return x && x.type === "video" && x.url; }) : [];
    if (!list.length) return;
    var curIdx = Math.max(0, Math.min(list.length - 1, Number(startIdx) || 0));
    var titleEl = document.getElementById("cgLightboxTitle");
    var bodyEl  = document.getElementById("cgLightboxBody");
    if (!bodyEl) return;

    pauseHeroIfPlaying();
    var curItem = list[curIdx];
    if (titleEl) titleEl.textContent = curItem.title || "Clean&Go Video";

    var chipsHtml = list.length > 1
      ? ("<div class=\"cg-lbp-chips\" id=\"cgLbChips\">" + list.map(function(v, i){
          var safeT = String(v.title || ("Video " + (i + 1))).replace(/</g, "&lt;");
          return "<button type=\"button\" class=\"cg-lbp-chip " + (i === curIdx ? "is-active" : "") + "\" data-lbidx=\"" + i + "\">\uD83C\uDFAC " + safeT + "</button>";
        }).join("") + "</div>")
      : "";

    bodyEl.innerHTML =
      "<div class=\"cg-lbp-wrap\" id=\"cgLbPlayer\">" +
        "<div class=\"cg-lbp-stage\" id=\"cgLbStage\">" +
          "<video id=\"cgLbVid\" playsinline preload=\"auto\"></video>" +
          "<button type=\"button\" class=\"cg-lbp-cplay\" id=\"cgLbCPlay\" aria-label=\"Play\">" + ICO_PLAY + "</button>" +
          "<div class=\"cg-lbp-osd\" id=\"cgLbOsd\"></div>" +
        "</div>" +
        "<div class=\"cg-lbp-ctrl\">" +
          "<div class=\"cg-lbp-seekrow\">" +
            "<span class=\"cg-lbp-time\" id=\"cgLbCur\">0:00</span>" +
            "<input type=\"range\" class=\"cg-lbp-seek\" id=\"cgLbSeek\" min=\"0\" max=\"100\" step=\"0.1\" value=\"0\" aria-label=\"Position\">" +
            "<span class=\"cg-lbp-time is-r\" id=\"cgLbDur\">0:00</span>" +
          "</div>" +
          "<div class=\"cg-lbp-btnrow\">" +
            "<div class=\"cg-lbp-grp\">" +
              "<button type=\"button\" class=\"cg-lbp-btn\" id=\"cgLbBack\" data-cg-tip=\"\u22125s\">\u23EA</button>" +
              "<button type=\"button\" class=\"cg-lbp-btn is-play\" id=\"cgLbPlay\" data-cg-tip=\"Play / Pause\">" + ICO_PLAY + "</button>" +
              "<button type=\"button\" class=\"cg-lbp-btn\" id=\"cgLbFwd\" data-cg-tip=\"+5s\">\u23E9</button>" +
            "</div>" +
            "<div class=\"cg-lbp-volbox\">" +
              "<button type=\"button\" class=\"cg-lbp-btn\" id=\"cgLbMute\" data-cg-tip=\"Ton an / aus\">" + ICO_VOL + "</button>" +
              "<button type=\"button\" class=\"cg-lbp-btn\" id=\"cgLbVolDn\" data-cg-tip=\"Leiser\">\u2212</button>" +
              "<div class=\"cg-lbp-volstat\"><span class=\"cg-lbp-volpct\" id=\"cgLbVolPct\">80%</span><span class=\"cg-lbp-volbar\"><i id=\"cgLbVolFill\" style=\"width:80%\"></i></span></div>" +
              "<button type=\"button\" class=\"cg-lbp-btn\" id=\"cgLbVolUp\" data-cg-tip=\"Lauter\">+</button>" +
            "</div>" +
            "<div class=\"cg-lbp-grp\">" +
              "<button type=\"button\" class=\"cg-lbp-btn\" id=\"cgLbSpd\" data-cg-tip=\"Tempo\">1.0\u00D7</button>" +
              "<button type=\"button\" class=\"cg-lbp-btn\" id=\"cgLbFs\" data-cg-tip=\"Vollbild\">" + ICO_FS + "</button>" +
            "</div>" +
          "</div>" +
        "</div>" +
        chipsHtml +
      "</div>";

    var stage = document.getElementById("cgLbStage");
    var vid   = document.getElementById("cgLbVid");
    var cplay = document.getElementById("cgLbCPlay");
    var playB = document.getElementById("cgLbPlay");
    var seek  = document.getElementById("cgLbSeek");
    var curEl = document.getElementById("cgLbCur");
    var durEl = document.getElementById("cgLbDur");
    var muteB = document.getElementById("cgLbMute");
    var pctEl = document.getElementById("cgLbVolPct");
    var fillE = document.getElementById("cgLbVolFill");
    var spdB  = document.getElementById("cgLbSpd");
    var osd   = document.getElementById("cgLbOsd");
    var speeds = [1, 1.25, 1.5, 0.75], spdIdx = 0;

    function flashOsd(txt){
      if (!osd) return;
      osd.textContent = txt;
      osd.classList.add("is-show");
      if (lbOsdTimer) clearTimeout(lbOsdTimer);
      lbOsdTimer = setTimeout(function(){ osd.classList.remove("is-show"); }, 850);
    }
    function syncPlay(){
      var playing = vid && !vid.paused && !vid.ended;
      if (stage) stage.classList.toggle("is-playing", playing);
      if (playB) playB.innerHTML = playing ? ICO_PAUSE : ICO_PLAY;
      if (cplay) cplay.innerHTML = playing ? ICO_PAUSE : ICO_PLAY;
    }
    function syncVol(){
      var pct = (!vid || vid.muted) ? 0 : Math.round((vid.volume || 0) * 100);
      if (pctEl) pctEl.textContent = pct + "%";
      if (fillE) fillE.style.width = pct + "%";
      if (muteB) muteB.innerHTML = (pct === 0) ? ICO_MUTE : ICO_VOL;
    }
    function loadIdx(i, autoplay){
      curIdx = i;
      var item = list[curIdx];
      if (!item || !vid) return;
      if (titleEl) titleEl.textContent = item.title || "Clean&Go Video";
      vid.src = item.url;
      vid.volume = (vid.volume > 0 ? vid.volume : 0.8);
      vid.playbackRate = speeds[spdIdx];
      if (seek) { seek.value = "0"; seek.style.setProperty("--p", "0%"); }
      if (curEl) curEl.textContent = "0:00";
      if (durEl) durEl.textContent = "0:00";
      document.querySelectorAll("#cgLbChips .cg-lbp-chip").forEach(function(ch){
        ch.classList.toggle("is-active", Number(ch.dataset.lbidx) === curIdx);
      });
      syncVol(); syncPlay();
      if (autoplay) { pauseHeroIfPlaying(); vid.play().catch(function(){}); }
    }
    function togglePlay(){
      if (!vid) return;
      if (vid.paused || vid.ended) { pauseHeroIfPlaying(); vid.play().catch(function(){}); }
      else vid.pause();
    }

    vid.volume = 0.8;
    vid.addEventListener("play", function(){ pauseHeroIfPlaying(); syncPlay(); });
    vid.addEventListener("pause", syncPlay);
    vid.addEventListener("ended", syncPlay);
    vid.addEventListener("loadedmetadata", function(){ if (durEl) durEl.textContent = fmtT(vid.duration); });
    vid.addEventListener("timeupdate", function(){
      if (!vid.duration) return;
      var p = (vid.currentTime / vid.duration) * 100;
      if (curEl) curEl.textContent = fmtT(vid.currentTime);
      if (seek) { seek.value = String(p); seek.style.setProperty("--p", p.toFixed(1) + "%"); }
    });
    vid.addEventListener("click", togglePlay);
    if (cplay) cplay.addEventListener("click", function(e){ e.stopPropagation(); togglePlay(); });
    if (playB) playB.addEventListener("click", togglePlay);
    if (seek) seek.addEventListener("input", function(){
      if (vid.duration) { vid.currentTime = (Number(seek.value) / 100) * vid.duration; seek.style.setProperty("--p", Number(seek.value).toFixed(1) + "%"); }
    });
    document.getElementById("cgLbBack").addEventListener("click", function(){ vid.currentTime = Math.max(0, (vid.currentTime || 0) - 5); flashOsd("\u23EA \u22125s"); });
    document.getElementById("cgLbFwd").addEventListener("click", function(){ vid.currentTime = Math.min(vid.duration || 9999, (vid.currentTime || 0) + 5); flashOsd("\u23E9 +5s"); });
    muteB.addEventListener("click", function(){ vid.muted = !vid.muted; if (!vid.muted && vid.volume === 0) vid.volume = 0.6; syncVol(); flashOsd(vid.muted ? "\uD83D\uDD07 Stumm" : ("\uD83D\uDD0A " + Math.round(vid.volume * 100) + "%")); });
    document.getElementById("cgLbVolDn").addEventListener("click", function(){ vid.muted = false; vid.volume = Math.max(0, Math.round((vid.volume - 0.1) * 10) / 10); if (vid.volume === 0) vid.muted = true; syncVol(); flashOsd("\uD83D\uDD09 " + Math.round(vid.volume * 100) + "%"); });
    document.getElementById("cgLbVolUp").addEventListener("click", function(){ vid.muted = false; vid.volume = Math.min(1, Math.round((vid.volume + 0.1) * 10) / 10); syncVol(); flashOsd("\uD83D\uDD0A " + Math.round(vid.volume * 100) + "%"); });
    spdB.addEventListener("click", function(){ spdIdx = (spdIdx + 1) % speeds.length; vid.playbackRate = speeds[spdIdx]; spdB.textContent = speeds[spdIdx].toFixed(2).replace(/\.00$/, ".0") + "\u00D7"; flashOsd("\u26A1 " + spdB.textContent); });
    document.getElementById("cgLbFs").addEventListener("click", function(){
      if (document.fullscreenElement) { document.exitFullscreen().catch(function(){}); }
      else if (stage && stage.requestFullscreen) { stage.requestFullscreen().catch(function(){}); }
      else if (vid.webkitEnterFullscreen) { try { vid.webkitEnterFullscreen(); } catch (_) {} }
    });
    document.querySelectorAll("#cgLbChips .cg-lbp-chip").forEach(function(ch){
      ch.addEventListener("click", function(){ loadIdx(Number(ch.dataset.lbidx) || 0, true); });
    });
    loadIdx(curIdx, true);
  };

  /* 3) Unabhaengige Wiedergabe: Schliesst Lightbox -> Video stoppt sofort; startet Hero -> Galerie-Video pausiert */
  function wirePlayerIsolation(){
    var lb = document.getElementById("cgLightboxModal");
    if (lb && typeof MutationObserver !== "undefined" && lb.dataset.v234Obs !== "1") {
      lb.dataset.v234Obs = "1";
      new MutationObserver(function(){
        var closed = lb.getAttribute("aria-hidden") === "true" || !lb.classList.contains("is-open");
        if (closed) { var lv = document.getElementById("cgLbVid"); if (lv && !lv.paused) { try { lv.pause(); } catch (_) {} } }
      }).observe(lb, { attributes: true, attributeFilter: ["aria-hidden", "class"] });
    }
    var hv = document.getElementById("hvVideo");
    if (hv && hv.dataset.v234Iso !== "1") {
      hv.dataset.v234Iso = "1";
      hv.addEventListener("play", function(){
        var lv = document.getElementById("cgLbVid");
        if (lv && !lv.paused) { try { lv.pause(); } catch (_) {} }
      });
    }
  }

  function bootV234(){
    markPriceAccPill();
    wirePlayerIsolation();
    /* Nach asynchronem Video-Vault-Load Galerie sicher noch einmal aktualisieren */
    [600, 1600].forEach(function(ms){
      setTimeout(function(){
        markPriceAccPill();
        if (typeof window.__cgRenderGalleryNow === "function") window.__cgRenderGalleryNow();
      }, ms);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV234);
  else bootV234();
})();
;
(function(){
  "use strict";
  function boostLazyMedia(){
    document.querySelectorAll("img").forEach(function(img){
      if (img.closest("header, #start, .hero, #cgSplash, .splash")) return;
      if (!img.getAttribute("loading")) img.setAttribute("loading", "lazy");
      if (!img.getAttribute("decoding")) img.setAttribute("decoding", "async");
    });
    document.querySelectorAll("iframe").forEach(function(fr){
      if (!fr.getAttribute("loading")) fr.setAttribute("loading", "lazy");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boostLazyMedia);
  else boostLazyMedia();
})();
;
(function(){
  "use strict";

  var MAP_CONSENT_KEY = "cg_v239_maps_consent";

  function getCurLang(){
    var l = (window.CG_I18N_V190 ? window.CG_I18N_V190.getLang() : (document.documentElement.getAttribute("lang") || "de")).toLowerCase().slice(0, 2);
    return (l === "tr" || l === "en") ? l : "de";
  }
  function getWaBaseUrl(){
    var a = document.querySelector(".cg-wa-link, .hdr-wa-btn");
    var href = (a && a.getAttribute("href")) ? a.getAttribute("href") : "https://wa.me/4917687450322";
    return href.split("?")[0];
  }
  function openWaMsg(msg){
    window.open(getWaBaseUrl() + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  }

  /* Berliner Feiertags-Berechnung (Gauss/Meeus - automatisch fuer jedes Jahr!) */
  var holMapCache = {};
  function getBerlinHols(year){
    if (holMapCache[year]) return holMapCache[year];
    var m = {};
    function put(mo, da, names){ m[year + "-" + String(mo).padStart(2,"0") + "-" + String(da).padStart(2,"0")] = names; }
    put(1,  1,  { de: "Neujahr", tr: "Y\u0131lba\u015F\u0131", en: "New Year\u2019s Day" });
    put(3,  8,  { de: "Frauentag (Berlin)", tr: "D\u00FCnya Kad\u0131nlar G\u00FCn\u00FC", en: "Women\u2019s Day (Berlin)" });
    put(5,  1,  { de: "Tag der Arbeit", tr: "\u0130\u015F\u00E7i Bayram\u0131", en: "Labour Day" });
    put(10, 3,  { de: "Tag der Deutschen Einheit", tr: "Almanya Birlik G\u00FCn\u00FC", en: "German Unity Day" });
    put(12, 25, { de: "1. Weihnachtstag", tr: "1. Noel G\u00FCn\u00FC", en: "Christmas Day" });
    put(12, 26, { de: "2. Weihnachtstag", tr: "2. Noel G\u00FCn\u00FC", en: "Boxing Day" });
    var a = year % 19, b = Math.floor(year / 100), c = year % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7;
    var mm = Math.floor((a + 11 * h + 22 * l) / 451);
    var eMonth = Math.floor((h + l - 7 * mm + 114) / 31);
    var eDay = ((h + l - 7 * mm + 114) % 31) + 1;
    function add(off, names){ var dt = new Date(Date.UTC(year, eMonth - 1, eDay + off)); put(dt.getUTCMonth() + 1, dt.getUTCDate(), names); }
    add(-2, { de: "Karfreitag", tr: "Kutsal Cuma", en: "Good Friday" });
    add(1,  { de: "Ostermontag", tr: "Paskalya Pazartesi", en: "Easter Monday" });
    add(39, { de: "Christi Himmelfahrt", tr: "Y\u00FCkseli\u015F G\u00FCn\u00FC", en: "Ascension Day" });
    add(50, { de: "Pfingstmontag", tr: "Pentekost Pazartesi", en: "Whit Monday" });
    holMapCache[year] = m;
    return m;
  }
  function getBerlinTodayStr(){
    try {
      var p = {};
      new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date()).forEach(function(x){ p[x.type] = x.value; });
      return p.year + "-" + p.month + "-" + p.day;
    } catch (_) {
      var d = new Date();
      return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
    }
  }
  function parseIsoUtc(str){
    var parts = String(str || "").split("-").map(Number);
    if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return null;
    return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  }
  function toIsoUtc(dt){
    return dt.getUTCFullYear() + "-" + String(dt.getUTCMonth()+1).padStart(2,"0") + "-" + String(dt.getUTCDate()).padStart(2,"0");
  }
  function checkDateClosed(isoStr){
    var dt = parseIsoUtc(isoStr);
    if (!dt) return null;
    var lg = getCurLang();
    var hol = getBerlinHols(dt.getUTCFullYear())[isoStr];
    if (hol) return { reason: hol[lg] || hol.de, isHol: true };
    if (dt.getUTCDay() === 0) return { reason: lg === "tr" ? "Pazar" : (lg === "en" ? "Sunday" : "Sonntag"), isHol: false };
    return null;
  }
  function findNextOpenDate(fromIso){
    var base = parseIsoUtc(fromIso) || parseIsoUtc(getBerlinTodayStr());
    for (var i = 0; i <= 21; i++) {
      var cand = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate() + i));
      var iso = toIsoUtc(cand);
      if (!checkDateClosed(iso)) return iso;
    }
    return fromIso;
  }
  function fmtDateNice(isoStr, lg){
    var dt = parseIsoUtc(isoStr); if (!dt) return isoStr;
    var wd = ({ de: ["So","Mo","Di","Mi","Do","Fr","Sa"], tr: ["Paz","Pzt","Sal","\u00C7ar","Per","Cum","Cmt"], en: ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] }[lg] || ["So","Mo","Di","Mi","Do","Fr","Sa"])[dt.getUTCDay()];
    return wd + ", " + String(dt.getUTCDate()).padStart(2,"0") + "." + String(dt.getUTCMonth()+1).padStart(2,"0") + "." + dt.getUTCFullYear();
  }

  var I18N = {
    de: {
      calcPhotoBtn: "\uD83D\uDCF8 Foto per WhatsApp \u2192 Festpreis (15 Min.)",
      photoWaMsg: "Hallo Clean&Go Berlin! \uD83D\uDCF8\nIch sende Ihnen gleich ein Foto (Teppich / Fleck / Garten / Objekt) f\u00FCr eine schnelle Festpreis-Einsch\u00E4tzung.",
      pfTitle: "\uD83D\uDCF8 Fleck- oder Teppich-Foto-Schnellanfrage",
      pfSub: "Kurz Foto per WhatsApp senden \u2192 Festpreis in ca. 15 Min.",
      pfBtn: "\uD83D\uDCF8 Foto senden",
      dLbl: "Wunsch-Abholtag (Mo\u2013Sa)", sLbl: "Abhol-Zeitfenster",
      slots: ["Flexibel 07:00\u201312:00 Uhr", "Fr\u00FCh 07:00\u201309:30 Uhr", "Vormittag 09:30\u201312:00 Uhr"],
      dClosed: function(r, next){ return "\uD83D\uDD12 Geschlossen (" + r + ") \u00B7 N\u00E4chster freier Tag: " + next; },
      dUse: "\u00DCbernehmen",
      dOk: function(d){ return "\u2713 Abholung am " + d + " m\u00F6glich (07:00\u201312:00 Uhr)"; },
      dPast: "\u26A0\uFE0F Bitte ein Datum ab heute w\u00E4hlen.",
      qfWa: function(o){
        var lines = ["Hallo Clean&Go Berlin! \uD83D\uDC4B", "Neue Direktanfrage \u00FCber die Website:"];
        if (o.name) lines.push("\u2022 Name: " + o.name);
        if (o.dist) lines.push("\u2022 Bezirk: " + o.dist);
        if (o.svc)  lines.push("\u2022 Leistung: " + o.svc);
        if (o.date) lines.push("\u2022 Wunsch-Abholtag: " + o.date + (o.slot ? (" (" + o.slot + ")") : ""));
        if (o.msg)  lines.push("\u2022 Nachricht: " + o.msg);
        return lines.join("\n");
      },
      mgTitle: "Google Maps (Datenschutz-Hinweis)",
      mgNote: "Erst nach Ihrem Klick wird die Karte von Google geladen (DSGVO\u2011Schutz).",
      mgLoad: "\uD83D\uDDFA\uFE0F Karte laden",
      mgExt: "Route \u2197",
      mgLock: "\uD83D\uDD12 Sperren",
      pwaBtn: "\uD83D\uDCF2 App installieren",
      pwaTitle: "Clean&Go als App installieren",
      pwaSteps: ["Unten im Browser auf das <strong>Teilen-Symbol</strong> (Viereck mit Pfeil) tippen.", "Nach unten scrollen und <strong>\u201EZum Home-Bildschirm\u201C</strong> w\u00E4hlen.", "Oben rechts auf <strong>\u201EHinzuf\u00FCgen\u201C</strong> tippen \u2013 fertig!"]
    },
    tr: {
      calcPhotoBtn: "\uD83D\uDCF8 WhatsApp Foto\u011Fraf \u2192 15 Dk. Sabit Fiyat",
      photoWaMsg: "Merhaba Clean&Go Berlin! \uD83D\uDCF8\nH\u0131zl\u0131 sabit fiyat teklifi i\u00E7in \u015Fimdi foto\u011Fraf g\u00F6nderiyorum.",
      pfTitle: "\uD83D\uDCF8 Leke / Hal\u0131 Foto\u011Fraf\u0131yla H\u0131zl\u0131 Fiyat",
      pfSub: "WhatsApp\u2019tan foto\u011Fraf g\u00F6nderin \u2192 yak. 15 dk. i\u00E7inde sabit fiyat",
      pfBtn: "\uD83D\uDCF8 Foto\u011Fraf G\u00F6nder",
      dLbl: "Tercih Edilen Al\u0131m G\u00FCn\u00FC (Pzt\u2013Cmt)", sLbl: "Al\u0131m Saat Aral\u0131\u011F\u0131",
      slots: ["Esnek 07:00\u201312:00", "Sabah Erken 07:00\u201309:30", "\u00D6\u011Fleden \u00D6nce 09:30\u201312:00"],
      dClosed: function(r, next){ return "\uD83D\uDD12 Kapal\u0131 (" + r + ") \u00B7 En yak\u0131n uygun g\u00FCn: " + next; },
      dUse: "Se\u00E7",
      dOk: function(d){ return "\u2713 " + d + " tarihinde al\u0131m m\u00FCsait (07:00\u201312:00)"; },
      dPast: "\u26A0\uFE0F L\u00FCtfen bug\u00FCnden itibaren bir tarih se\u00E7in.",
      qfWa: function(o){
        var lines = ["Merhaba Clean&Go Berlin! \uD83D\uDC4B", "Web sitesi \u00FCzerinden yeni talep:"];
        if (o.name) lines.push("\u2022 Ad Soyad: " + o.name);
        if (o.dist) lines.push("\u2022 Semt: " + o.dist);
        if (o.svc)  lines.push("\u2022 Hizmet: " + o.svc);
        if (o.date) lines.push("\u2022 Al\u0131m G\u00FCn\u00FC: " + o.date + (o.slot ? (" (" + o.slot + ")") : ""));
        if (o.msg)  lines.push("\u2022 Mesaj: " + o.msg);
        return lines.join("\n");
      },
      mgTitle: "Google Maps (Gizlilik Korumas\u0131)",
      mgNote: "Harita yaln\u0131zca t\u0131klaman\u0131zla Google\u2019dan y\u00FCklenir (DSGVO\u2011Korumas\u0131).",
      mgLoad: "\uD83D\uDDFA\uFE0F Haritay\u0131 Y\u00FCkle",
      mgExt: "Yol Tarifi \u2197",
      mgLock: "\uD83D\uDD12 Kapat",
      pwaBtn: "\uD83D\uDCF2 Uygulamay\u0131 Y\u00FCkle",
      pwaTitle: "Clean&Go Uygulamas\u0131n\u0131 Y\u00FCkle",
      pwaSteps: ["Taray\u0131c\u0131n\u0131n alt\u0131ndaki <strong>Payla\u015F</strong> simgesine dokunun.", "A\u015Fa\u011F\u0131 kayd\u0131r\u0131p <strong>\u201EAna Ekrana Ekle\u201C</strong> se\u00E7ene\u011Fine dokunun.", "Sa\u011F \u00FCstten <strong>\u201EEkle\u201C</strong> tu\u015Funa bas\u0131n \u2013 haz\u0131r!"]
    },
    en: {
      calcPhotoBtn: "\uD83D\uDCF8 Send Photo on WhatsApp \u2192 Fixed Quote (15m)",
      photoWaMsg: "Hello Clean&Go Berlin! \uD83D\uDCF8\nI am about to send a photo (carpet / stain / garden / property) for a quick fixed-price quote.",
      pfTitle: "\uD83D\uDCF8 Quick Photo Quote (Stains / Carpets)",
      pfSub: "Send a photo on WhatsApp \u2192 fixed quote in approx. 15 min.",
      pfBtn: "\uD83D\uDCF8 Send Photo",
      dLbl: "Preferred Pickup Day (Mon\u2013Sat)", sLbl: "Pickup Time Window",
      slots: ["Flexible 07:00\u201312:00", "Early 07:00\u201309:30", "Late Morning 09:30\u201312:00"],
      dClosed: function(r, next){ return "\uD83D\uDD12 Closed (" + r + ") \u00B7 Next available day: " + next; },
      dUse: "Use date",
      dOk: function(d){ return "\u2713 Pickup available on " + d + " (07:00\u201312:00)"; },
      dPast: "\u26A0\uFE0F Please select today or a future date.",
      qfWa: function(o){
        var lines = ["Hello Clean&Go Berlin! \uD83D\uDC4B", "New website inquiry:"];
        if (o.name) lines.push("\u2022 Name: " + o.name);
        if (o.dist) lines.push("\u2022 District: " + o.dist);
        if (o.svc)  lines.push("\u2022 Service: " + o.svc);
        if (o.date) lines.push("\u2022 Preferred Pickup: " + o.date + (o.slot ? (" (" + o.slot + ")") : ""));
        if (o.msg)  lines.push("\u2022 Details: " + o.msg);
        return lines.join("\n");
      },
      mgTitle: "Google Maps (Privacy Notice)",
      mgNote: "Google Maps loads only after your click (GDPR\u2011protected).",
      mgLoad: "\uD83D\uDDFA\uFE0F Load Map",
      mgExt: "Directions \u2197",
      mgLock: "\uD83D\uDD12 Lock",
      pwaBtn: "\uD83D\uDCF2 Install App",
      pwaTitle: "Install Clean&Go App",
      pwaSteps: ["Tap the <strong>Share icon</strong> at the bottom of your browser.", "Scroll down and choose <strong>\u201CAdd to Home Screen\u201D</strong>.", "Tap <strong>\u201CAdd\u201D</strong> in the top right \u2013 done!"]
    }
  };

  /* 1) FOTO-ANFRAGE IM ECHTEN M2-RECHNER (#calcWaBtn / #ccWaBtn) + SCHLANKE LEISTE IN PREISLISTE */
  function mountPhotoButtons(){
    var L = I18N[getCurLang()] || I18N.de;
    var waHref = getWaBaseUrl() + "?text=" + encodeURIComponent(L.photoWaMsg);

    /* Direkt neben dem WhatsApp-Button in deinem echten m2-Rechner (inline & modal) */
    ["calcWaBtn", "ccWaBtn"].forEach(function(id){
      var wb = document.getElementById(id);
      if (!wb || !wb.parentElement) return;
      var pid = id + "PhotoV239";
      var pb = document.getElementById(pid);
      if (!pb) {
        pb = document.createElement("a");
        pb.id = pid;
        pb.className = "cg-v239-calc-photo";
        pb.target = "_blank";
        pb.rel = "noopener";
        wb.insertAdjacentElement("afterend", pb);
      }
      pb.textContent = L.calcPhotoBtn;
      pb.href = waHref;
    });

    /* Schlanke 1-Zeilen Foto-Leiste am Ende der Preisliste (ohne Doppel-Rechner!) */
    var wrap = document.getElementById("cgPriceShellWrap");
    if (wrap) {
      var oldCalc = document.getElementById("cgV238QuickCalc");
      if (oldCalc) oldCalc.remove();
      var bar = document.getElementById("cgV239PricePhotoBar");
      if (!bar) {
        bar = document.createElement("div");
        bar.id = "cgV239PricePhotoBar";
        bar.innerHTML = "<div class=\"cg-pf-info\"><span class=\"cg-pf-t\" id=\"cgPpTitle\"></span><span class=\"cg-pf-s\" id=\"cgPpSub\"></span></div><a class=\"cg-pf-btn\" id=\"cgPpBtn\" href=\"#\" target=\"_blank\" rel=\"noopener\"></a>";
        wrap.appendChild(bar);
      }
      var t = document.getElementById("cgPpTitle"); if (t) t.textContent = L.pfTitle;
      var s = document.getElementById("cgPpSub");   if (s) s.textContent = L.pfSub;
      var b = document.getElementById("cgPpBtn");   if (b) { b.textContent = L.pfBtn; b.href = waHref; }
    }
  }

  /* 2) WUNSCH-ABHOLTERMIN MIT BERLINER FEIERTAGS- & SONNTAGSSPERRE + FOTO-SCHNELLANFRAGE */
  function validatePickupDateUI(showOk){
    var inp = document.getElementById("qfPickupDate");
    var stEl = document.getElementById("cgV238DateStat");
    if (!inp || !stEl) return true;
    var val = String(inp.value || "").trim();
    var lg = getCurLang(), L = I18N[lg] || I18N.de;
    if (!val) { stEl.className = "cg-v238-dstat"; stEl.innerHTML = ""; return true; }
    var todayIso = getBerlinTodayStr();
    if (val < todayIso) {
      var nextOpenP = findNextOpenDate(todayIso);
      stEl.className = "cg-v238-dstat is-err";
      stEl.innerHTML = "<span>" + L.dPast + "</span><button type=\"button\" class=\"cg-v238-usebtn\" data-use-iso=\"" + nextOpenP + "\">" + L.dUse + "</button>";
      return false;
    }
    var closed = checkDateClosed(val);
    if (closed) {
      var nextOpen = findNextOpenDate(val);
      stEl.className = "cg-v238-dstat is-err";
      stEl.innerHTML = "<span>" + L.dClosed(closed.reason, fmtDateNice(nextOpen, lg)) + "</span><button type=\"button\" class=\"cg-v238-usebtn\" data-use-iso=\"" + nextOpen + "\">" + L.dUse + "</button>";
      return false;
    }
    if (showOk) {
      stEl.className = "cg-v238-dstat is-ok";
      stEl.textContent = L.dOk(fmtDateNice(val, lg));
    }
    return true;
  }
  function syncQuickFormI18n(){
    var lg = getCurLang(), L = I18N[lg] || I18N.de;
    var dl = document.getElementById("qfPickupDateLbl"); if (dl) dl.textContent = L.dLbl;
    var sl = document.getElementById("qfPickupSlotLbl"); if (sl) sl.textContent = L.sLbl;
    var sel = document.getElementById("qfPickupSlot");
    if (sel) {
      var curIdx = Math.max(0, sel.selectedIndex);
      sel.innerHTML = L.slots.map(function(s, i){ return "<option value=\"" + s.replace(/"/g,"&quot;") + "\"" + (i === curIdx ? " selected" : "") + ">" + s + "</option>"; }).join("");
    }
    var pt = document.getElementById("cgPfTitle"); if (pt) pt.textContent = L.pfTitle;
    var ps = document.getElementById("cgPfSub");   if (ps) ps.textContent = L.pfSub;
    var pb = document.getElementById("cgPfBtn");   if (pb) { pb.textContent = L.pfBtn; pb.setAttribute("href", getWaBaseUrl() + "?text=" + encodeURIComponent(L.photoWaMsg)); }
    validatePickupDateUI(false);
  }
  function mountQuickFormEnhancements(){
    var form = document.getElementById("cgQuickForm");
    var msgField = document.getElementById("qfMsg") && document.getElementById("qfMsg").closest(".field");
    if (!form || !msgField || document.getElementById("cgV238DateRow")) return;

    var todayIso = getBerlinTodayStr();
    var nextOpen = findNextOpenDate(todayIso);
    var row = document.createElement("div");
    row.id = "cgV238DateRow";
    row.className = "field-row-2";
    row.innerHTML =
      "<div class=\"field\"><label for=\"qfPickupDate\" id=\"qfPickupDateLbl\"></label><input id=\"qfPickupDate\" type=\"date\" min=\"" + todayIso + "\" value=\"" + nextOpen + "\"></div>" +
      "<div class=\"field\"><label for=\"qfPickupSlot\" id=\"qfPickupSlotLbl\"></label><select id=\"qfPickupSlot\"></select></div>";
    msgField.parentElement.insertBefore(row, msgField);

    var stat = document.createElement("div");
    stat.id = "cgV238DateStat";
    stat.className = "cg-v238-dstat";
    row.insertAdjacentElement("afterend", stat);

    var pBox = document.createElement("div");
    pBox.id = "cgV238PhotoFastBox";
    pBox.innerHTML = "<div class=\"cg-pf-info\"><span class=\"cg-pf-t\" id=\"cgPfTitle\"></span><span class=\"cg-pf-s\" id=\"cgPfSub\"></span></div><a class=\"cg-pf-btn\" id=\"cgPfBtn\" href=\"#\" target=\"_blank\" rel=\"noopener\"></a>";
    form.appendChild(pBox);

    var dInp = document.getElementById("qfPickupDate");
    dInp.addEventListener("change", function(){ validatePickupDateUI(true); });
    stat.addEventListener("click", function(e){
      var btn = e.target.closest("[data-use-iso]");
      if (!btn) return;
      dInp.value = btn.getAttribute("data-use-iso");
      validatePickupDateUI(true);
    });

    form.addEventListener("submit", function(e){
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!validatePickupDateUI(true)) { dInp.focus(); return; }
      var lg = getCurLang(), L = I18N[lg] || I18N.de;
      var name = (document.getElementById("qfName")?.value || "").trim();
      var dist = (document.getElementById("qfDistrict")?.value || "").trim();
      var svcEl = document.getElementById("qfService");
      var svc = svcEl ? ((svcEl.options[svcEl.selectedIndex]?.textContent || svcEl.value || "").trim()) : "";
      var dVal = (dInp.value || "").trim();
      var slot = (document.getElementById("qfPickupSlot")?.value || "").trim();
      var msg  = (document.getElementById("qfMsg")?.value || "").trim();
      openWaMsg(L.qfWa({ name: name, dist: dist, svc: svc, date: dVal ? fmtDateNice(dVal, lg) : "", slot: slot, msg: msg }));
    }, true);

    syncQuickFormI18n();
    validatePickupDateUI(true);
  }

  /* 3) ECHTE DSGVO 2-KLICK-LOESUNG FUER GOOGLE MAPS IM FOOTER */
  function hasMapConsent(){
    try { return localStorage.getItem(MAP_CONSENT_KEY) === "1"; } catch (_) { return false; }
  }
  function unlockFooterMap(){
    var fr = document.getElementById("cgFooterMapFrame");
    var gate = document.getElementById("cgV239MapGate");
    var rev = document.getElementById("cgV239MapRevoke");
    try { localStorage.setItem(MAP_CONSENT_KEY, "1"); } catch (_) {}
    if (fr) {
      var target = fr.getAttribute("data-cg-map-src") || "https://maps.google.com/maps?q=Potsdamer+Stra%C3%9Fe+37,+14943+Luckenwalde&t=&z=14&ie=UTF8&iwloc=&output=embed";
      fr.src = target;
    }
    if (gate) gate.classList.add("is-unlocked");
    if (rev)  rev.classList.add("is-show");
  }
  function lockFooterMap(){
    var fr = document.getElementById("cgFooterMapFrame");
    var gate = document.getElementById("cgV239MapGate");
    var rev = document.getElementById("cgV239MapRevoke");
    try { localStorage.removeItem(MAP_CONSENT_KEY); } catch (_) {}
    if (fr) fr.src = "about:blank";
    if (gate) gate.classList.remove("is-unlocked");
    if (rev)  rev.classList.remove("is-show");
  }
  function syncDsgvoMapUI(){
    var L = I18N[getCurLang()] || I18N.de;
    var card = document.querySelector(".footer-map-card");
    if (!card) return;
    var gate = document.getElementById("cgV239MapGate");
    var mapLink = document.getElementById("cgFooterMapLink");
    var extHref = (mapLink && mapLink.getAttribute("href")) ? mapLink.getAttribute("href") : "https://www.google.com/maps/search/?api=1&query=Potsdamer+Stra%C3%9Fe+37,+14943+Luckenwalde";
    if (!gate) {
      gate = document.createElement("div");
      gate.id = "cgV239MapGate";
      gate.innerHTML =
        "<span class=\"cg-mg-ico\" aria-hidden=\"true\">\uD83D\uDCCD</span>" +
        "<div class=\"cg-mg-title\" id=\"cgMgTitle\"></div>" +
        "<div class=\"cg-mg-note\" id=\"cgMgNote\"></div>" +
        "<div class=\"cg-mg-acts\"><button type=\"button\" class=\"cg-mg-load\" id=\"cgMgLoadBtn\"></button><a class=\"cg-mg-ext\" id=\"cgMgExtLink\" target=\"_blank\" rel=\"noopener\"></a></div>";
      card.appendChild(gate);
      document.getElementById("cgMgLoadBtn").addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); unlockFooterMap(); });
    }
    var rev = document.getElementById("cgV239MapRevoke");
    if (!rev) {
      rev = document.createElement("button");
      rev.type = "button";
      rev.id = "cgV239MapRevoke";
      card.appendChild(rev);
      rev.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); lockFooterMap(); });
    }
    document.getElementById("cgMgTitle").textContent = L.mgTitle;
    document.getElementById("cgMgNote").textContent  = L.mgNote;
    document.getElementById("cgMgLoadBtn").textContent = L.mgLoad;
    var ext = document.getElementById("cgMgExtLink");
    if (ext) { ext.textContent = L.mgExt; ext.href = extHref; }
    rev.textContent = L.mgLock;
    if (hasMapConsent()) unlockFooterMap(); else lockFooterMap();
  }

  /* 4) INSTALLIERBARE PWA-WEB-APP */
  var deferredPwaPrompt = null;
  function isStandalonePwa(){
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  }
  function registerCleanGoSw(){
    if (!("serviceWorker" in navigator)) return;
    var okProto = (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1");
    if (!okProto) return;
    window.addEventListener("load", function(){
      (function(){
  var isLocalHost = /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(location.hostname || "");
  if (isLocalHost) {
    try {
      navigator.serviceWorker.getRegistrations().then(function(regs){
        regs.forEach(function(r){ try { r.unregister(); } catch (_) {} });
      }).catch(function(){});
      if (window.caches && caches.keys) {
        caches.keys().then(function(ks){
          ks.forEach(function(k){ try { caches.delete(k); } catch (_) {} });
        }).catch(function(){});
      }
    } catch (_) {}
  } else {
    navigator.serviceWorker.register("./sw.js").catch(function(){});
  }
})();
    });
  }
  function openPwaGuideModal(){
    var ov = document.getElementById("cgPwaGuideModal");
    var L = I18N[getCurLang()] || I18N.de;
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "cgPwaGuideModal";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.innerHTML =
        "<div class=\"cg-pwa-card\">" +
          "<div class=\"cg-pwa-top\"><span class=\"cg-pwa-brand\"><img src=\"./cleanandgo-icon-192.png\" alt=\"Clean&Go\"><span id=\"cgPwaGTitle\"></span></span><button type=\"button\" class=\"cg-close\" id=\"cgPwaGClose\" aria-label=\"Schlie\u00DFen\">\u00D7</button></div>" +
          "<ol class=\"cg-pwa-steps\" id=\"cgPwaGSteps\"></ol>" +
        "</div>";
      document.body.appendChild(ov);
      ov.addEventListener("click", function(e){ if (e.target === ov) ov.classList.remove("is-open"); });
      document.getElementById("cgPwaGClose").addEventListener("click", function(){ ov.classList.remove("is-open"); });
    }
    document.getElementById("cgPwaGTitle").textContent = L.pwaTitle;
    document.getElementById("cgPwaGSteps").innerHTML = L.pwaSteps.map(function(s, i){ return "<li><span class=\"cg-pwa-num\">" + (i + 1) + "</span><span>" + s + "</span></li>"; }).join("");
    ov.classList.add("is-open");
  }
  function mountPwaFooterBtn(){
    var legal = document.querySelector(".site-footer .footer-legal");
    if (!legal) return;
    var btn = document.getElementById("cgPwaInstallFooterBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "cgPwaInstallFooterBtn";
      legal.appendChild(btn);
      btn.addEventListener("click", async function(){
        if (deferredPwaPrompt) {
          try { deferredPwaPrompt.prompt(); await deferredPwaPrompt.userChoice; } catch (_) {}
          deferredPwaPrompt = null;
        } else {
          openPwaGuideModal();
        }
      });
    }
    var L = I18N[getCurLang()] || I18N.de;
    btn.textContent = L.pwaBtn;
    btn.classList.toggle("is-hidden", isStandalonePwa());
  }
  window.addEventListener("beforeinstallprompt", function(e){
    e.preventDefault();
    deferredPwaPrompt = e;
    mountPwaFooterBtn();
  });
  window.addEventListener("appinstalled", function(){
    deferredPwaPrompt = null;
    var b = document.getElementById("cgPwaInstallFooterBtn");
    if (b) b.classList.add("is-hidden");
  });

  function bootV239(){
    registerCleanGoSw();
    mountPhotoButtons();
    mountQuickFormEnhancements();
    syncDsgvoMapUI();
    mountPwaFooterBtn();
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(function(){
        mountPhotoButtons();
        syncQuickFormI18n();
        syncDsgvoMapUI();
        mountPwaFooterBtn();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootV239);
  else bootV239();
})();
