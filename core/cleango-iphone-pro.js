/* Clean&Go Berlin - v464 Stabiles Kompakt-Smartphone-Modul (iPhone 13 Pro & kleine Displays)
   - Kein resize-Trigger beim iOS-Scrollen, kein Animations-Observer-Spam -> 100% ruhiges Layout!
   - Greift fuer kompakte iPhones (iOS <= 405px) & kompakte Android-Displays (<= 380px).
   - Samsung S26 Ultra (~412px), iPhone Pro Max, Tablets & Desktop bleiben 100% unberuehrt! */
(function(){
  "use strict";
  if (window.__cgV464IphoneStable) return;
  window.__cgV464IphoneStable = true;
  window.__cgV463IphoneComplete = true;
  window.__cgV462IphoneFinal = true;
  window.__cgV461IphonePerfect = true;

  var docEl = document.documentElement;
  var TARGET_W = 430;
  var lastOrientation = null;

  function getCompactPhoneShortSide(){
    try {
      var ua = String(navigator.userAgent || "");
      var isIPhone  = /iPhone|iPod/i.test(ua);
      var isAndroid = /Android/i.test(ua) && /Mobile/i.test(ua);
      if (!isIPhone && !isAndroid) return 0;
      var sw = window.screen ? Math.min(window.screen.width || 999, window.screen.height || 999) : 999;
      if (sw <= 0) return 0;
      if (isIPhone && sw <= 405) return sw;
      if (isAndroid && sw <= 380) return sw;
      return 0;
    } catch (_) {
      return 0;
    }
  }

  function isPortraitNow(){
    try {
      if (window.matchMedia) return !window.matchMedia("(orientation: landscape)").matches;
    } catch (_) {}
    return (window.innerHeight || 800) >= (window.innerWidth || 390);
  }

  function syncCompactViewport(force){
    var sw = getCompactPhoneShortSide();
    if (sw <= 0) {
      docEl.classList.remove("cg-iphone-13-pro");
      return false;
    }
    var port = isPortraitNow();
    if (!force && lastOrientation === port) return port;
    lastOrientation = port;

    docEl.classList.toggle("cg-iphone-13-pro", port);
    var vp = document.querySelector('meta[name="viewport"]');
    if (vp) {
      var desired = port
        ? ("width=" + TARGET_W + ", initial-scale=" + (sw / TARGET_W).toFixed(4) + ", viewport-fit=cover")
        : "width=device-width, initial-scale=1.0, viewport-fit=cover";
      if (vp.getAttribute("content") !== desired) vp.setAttribute("content", desired);
    }
    return port;
  }

  /* A) Mobil (S26 Ultra + iPhone): Polsterreinigung Schritt 1-5 & Jalousien Nr. 1-6 */
  function tagParallelStepCards(){
    var rxBadge = /^(?:Schritt|Nr\.?|Step|Ad\u0131m|No\.?)\s*\d/i;
    var nodes = document.querySelectorAll("main span, main div, main strong, main b, section span, section div");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || el.children.length > 0 || el.getAttribute("data-cg-step-badge")) continue;
      if (el.closest("#cgHeader, #cgWorkerProModal, #cgV323ApptModal, #cgAufbauSplash, #cgMobileDock, aside.hv-card")) continue;
      var txt = String(el.textContent || "").replace(/\s+/g, " ").trim();
      if (!txt || txt.length > 16 || !rxBadge.test(txt)) continue;

      var card = el.parentElement;
      var foundCard = null;
      for (var d = 0; d < 4 && card && card !== document.body; d++) {
        if (card.querySelectorAll("img").length === 1) { foundCard = card; break; }
        card = card.parentElement;
      }
      if (!foundCard) continue;

      var head = el.parentElement;
      while (head && head.parentElement && head.parentElement !== foundCard && !head.parentElement.querySelector("img")) {
        head = head.parentElement;
      }
      if (!head || head === foundCard || head.querySelector("img")) continue;

      foundCard.setAttribute("data-cg-step-card", "1");
      head.setAttribute("data-cg-step-head", "1");
      el.setAttribute("data-cg-step-badge", "1");

      for (var k = 0; k < head.children.length; k++) {
        var hk = head.children[k];
        if (hk === el || hk.contains(el)) continue;
        if (String(hk.textContent || "").trim()) hk.setAttribute("data-cg-step-title", "1");
      }
      for (var c = 0; c < foundCard.children.length; c++) {
        var ck = foundCard.children[c];
        if (ck === head || ck.querySelector("img") || ck.tagName === "IMG") continue;
        if (String(ck.textContent || "").trim().length >= 10) ck.setAttribute("data-cg-step-desc", "1");
      }
    }
  }

  /* B) EXKLUSIV fuer kompakte Smartphones (html.cg-iphone-13-pro @ 430px Viewport) */
  function tagCompactElements(){
    if (!docEl.classList.contains("cg-iphone-13-pro")) return;

    // 1) Header-Status-Pill ("GESCHLOSSEN") markieren
    var hdr = document.getElementById("cgHeader");
    if (hdr && !hdr.querySelector('[data-cg-ip-hdrstat="1"]')) {
      var brand = hdr.querySelector(".brand-link");
      var acts  = hdr.querySelector(".header-actions");
      var rxSt  = /GESCHLOSSEN|GE\u00D6FFNET|GEOFFNET|OPEN|CLOSED|A\u00C7IK|KAPALI/i;
      var hNodes = hdr.querySelectorAll("div, span, button, a");
      for (var hi = 0; hi < hNodes.length; hi++) {
        var hn = hNodes[hi];
        if (!hn || hn === hdr || (brand && (hn === brand || brand.contains(hn) || hn.contains(brand))) || (acts && (hn === acts || acts.contains(hn) || hn.contains(acts)))) continue;
        if (hn.querySelector("img, .brand-name, .brand-text, .header-actions")) continue;
        var ht0 = String(hn.textContent || "").replace(/\s+/g, " ").trim();
        if (!ht0 || ht0.length > 36 || !rxSt.test(ht0) || /CLEAN/i.test(ht0)) continue;
        var cand = hn;
        while (cand.parentElement && cand.parentElement !== hdr && !cand.parentElement.classList.contains("header-inner")) {
          if (cand.parentElement.querySelector("img, .brand-name, .header-actions")) break;
          cand = cand.parentElement;
        }
        cand.setAttribute("data-cg-ip-hdrstat", "1");
        break;
      }
    }

    // 2) Video-Auswahl-Tabs: 3 Spalten, CLEAN&GO Zeile 1 + Thema Zeile 2
    var hv = document.querySelector("aside.hv-card");
    if (hv && !hv.querySelector('[data-cg-ip-vtabs="1"]')) {
      var vBtns = hv.querySelectorAll("button");
      for (var b = 0; b < vBtns.length; b++) {
        var bt = String(vBtns[b].textContent || "");
        if (/Weitere\s+Leist|Polsterreinig|Teppichreinig|Hal\u0131|Koltuk|Carpet/i.test(bt) && vBtns[b].parentElement && vBtns[b].parentElement.querySelectorAll("button").length >= 2) {
          var vWrap = vBtns[b].parentElement;
          vWrap.setAttribute("data-cg-ip-vtabs", "1");
          var tabs = vWrap.querySelectorAll("button");
          for (var ti = 0; ti < tabs.length; ti++) {
            var tb = tabs[ti];
            tb.setAttribute("data-cg-ip-vtab", "1");
            if (!tb.getAttribute("data-cg-vt-split") && tb.children.length <= 2) {
              var rawT = String(tb.textContent || "").replace(/\s+/g, " ").trim();
              if (rawT.indexOf("\u00B7") !== -1) {
                var pts = rawT.split("\u00B7");
                var p1 = String(pts[0] || "").trim();
                var p2 = String(pts.slice(1).join(" \u00B7 ") || "").trim();
                if (p1 && p2) {
                  tb.setAttribute("data-cg-vt-split", "1");
                  tb.innerHTML = '<span class="cg-ip-vt-l1">' + p1.replace(/</g, "&lt;") + '</span><span class="cg-ip-vt-l2">' + p2.replace(/</g, "&lt;") + '</span>';
                }
              }
            }
          }
          break;
        }
      }
    }

    // 3) Ueberschriften + Untertitel unter "Unsere Dienstleistungen" + B2B-Kopf
    var headings = document.querySelectorAll("main h2, main h3, main h4, main p, main div, section h2, section h3, section h4, section p, section div");
    for (var h = 0; h < headings.length; h++) {
      var hd = headings[h];
      if (!hd || hd.closest("#cgHeader, #cgWorkerProModal, #cgV323ApptModal, footer")) continue;
      if (hd.tagName === "DIV" && hd.children.length > 2) continue;
      var ht = String(hd.textContent || "").replace(/\s+/g, " ").trim();
      if (!ht || ht.length > 140) continue;

      if (/^(Unsere\s+Dienstleistungen|Hizmetlerimiz|Our\s+Services)$/i.test(ht)) {
        hd.setAttribute("data-cg-ip-h1line", "svc");
      } else if (/Teppichreinigung\s*&\s*Services|aus\s+einer\s+Hand\s+in\s+Berlin/i.test(ht) && ht.length < 75) {
        hd.setAttribute("data-cg-ip-svcsub", "1");
      } else if (/Vorher\s*\/\s*Nachher|\u00D6ncesi\s*\/\s*Sonras|Before\s*\/\s*After/i.test(ht) && ht.length < 48) {
        hd.setAttribute("data-cg-ip-h1line", "ba");
      } else if (/Preisliste\s*&\s*Tarif|Fiyat\s+Listesi|Price\s+List/i.test(ht) && ht.length < 44) {
        hd.setAttribute("data-cg-ip-h1line", "price");
      } else if (/W\u00E4schereien|Vollreinigungen|Antik-Teppichhandel|Kuru\s+Temizleme|Laundries/i.test(ht)) {
        hd.setAttribute("data-cg-ip-b2bh", "1");
        if (hd.parentElement) hd.parentElement.setAttribute("data-cg-ip-b2bwrap", "1");
      } else if (/Teppichreinigung\s+im\s+eigenen\s+Namen|gegenseitige\s+Kooperation|Kendi\s+ad\u0131n\u0131za|own\s+name\s*&\s*mutual/i.test(ht)) {
        hd.setAttribute("data-cg-ip-b2bsub", "1");
        if (hd.parentElement) hd.parentElement.setAttribute("data-cg-ip-b2bwrap", "1");
      }
    }

    // 4) Eyebrows, B2B-Leiste, Kita-Leiste, Kita-3er-Pills & B2B-3er-Kacheln
    var smallEls = document.querySelectorAll("main span, main div, main p, section span, section div, section p");
    for (var i = 0; i < smallEls.length; i++) {
      var el = smallEls[i];
      if (!el || el.closest("#cgHeader, #cgWorkerProModal, #cgV323ApptModal, footer")) continue;
      var tx = String(el.textContent || "").replace(/\s+/g, " ").trim();
      if (!tx || tx.length > 90) continue;

      if (el.children.length <= 2 && /VOLLSERVICE|TAM\s+H\u0130ZMET|FULL\s+SERVICE|TRANSPARENT\s*&\s*FAIR/i.test(tx)) {
        el.setAttribute("data-cg-ip-eyebrow", "1");
      } else if (el.children.length <= 2 && /B2B-KOOPERATION|B2B\s+\u0130\u015EB\u0130RL\u0130|B2B\s+PARTNER/i.test(tx) && el.parentElement && el.parentElement.children.length >= 2 && el.parentElement.children.length <= 4) {
        el.parentElement.setAttribute("data-cg-ip-b2bbar", "1");
      } else if (el.children.length <= 2 && /N\u00C4CHSTE\s+GENERATION|GELECEK\s+NES|NEXT\s+GENERATION/i.test(tx) && el.parentElement && el.parentElement.children.length >= 2 && el.parentElement.children.length <= 4) {
        el.parentElement.setAttribute("data-cg-ip-kitabar", "1");
      }

      if (/Allergikergerecht|Alerji\s+dostu|Allergy/i.test(tx) && tx.length < 36) {
        var kp = el.parentElement;
        for (var up = 0; up < 4 && kp && kp !== document.body; up++) {
          var kpTxt = String(kp.textContent || "");
          if (kp.children.length === 3 && /Bio|chemiefrei|Organik/i.test(kpTxt) && /Ferien|Tatil|Holiday/i.test(kpTxt) && !kp.querySelector("h2, h3, button")) {
            kp.setAttribute("data-cg-ip-kitapills", "1");
            break;
          }
          kp = kp.parentElement;
        }
      }

      if (/Antik\s*&\s*Perser|Antika|Antique/i.test(tx) && tx.length < 40) {
        var bc = el.parentElement;
        for (var bu = 0; bu < 5 && bc && bc !== document.body; bu++) {
          var bcTxt = String(bc.textContent || "");
          if (bc.children.length === 3 && /Direkt-Start|Flex-Staffel|Staffel|Kademeli|Direct/i.test(bcTxt) && !bc.querySelector("h2, img")) {
            bc.setAttribute("data-cg-ip-b2bcards", "1");
            for (var ci = 0; ci < bc.children.length; ci++) {
              var box = bc.children[ci];
              box.setAttribute("data-cg-ip-b2bbox", "1");
              if (box.children.length >= 2) {
                box.children[0].setAttribute("data-cg-ip-b2bt", "1");
                box.children[box.children.length - 1].setAttribute("data-cg-ip-b2bs", "1");
              }
            }
            break;
          }
          bc = bc.parentElement;
        }
      }
    }

    // 5) Vorher/Nachher 4 Tabs & Service-Karten 3 Buttons
    var allBtns = document.querySelectorAll("main button, section button");
    for (var u = 0; u < allBtns.length; u++) {
      var ut = String(allBtns[u].textContent || "").trim();
      if (/Cleany-Test|Firmenvideo|Firmenfotos/i.test(ut) && allBtns[u].parentElement && allBtns[u].parentElement.querySelectorAll("button").length >= 3) {
        allBtns[u].parentElement.setAttribute("data-cg-ip-batabs", "1");
      }
      if (/Kurz-Info|K\u0131sa\s+Bilgi|Quick\s+Info/i.test(ut) && allBtns[u].parentElement) {
        allBtns[u].parentElement.setAttribute("data-cg-ip-svcacts", "1");
      }
    }

    // 6) Polster-Art Select + Stk. Reihe
    var sels = document.querySelectorAll("main select, section select");
    for (var si = 0; si < sels.length; si++) {
      var sl = sels[si];
      if (!sl || sl.closest("#cgWorkerProModal, #cgV323ApptModal, aside.hv-card, #cgHeader")) continue;
      var cur = sl.parentElement;
      for (var su = 0; su < 4 && cur && cur !== document.body; su++) {
        if (cur.children.length === 2) {
          var other = cur.children[0].contains(sl) ? cur.children[1] : cur.children[0];
          if (other && other.querySelector("input:not([type='hidden']):not([type='checkbox']):not([type='radio'])") && !other.querySelector("select")) {
            cur.setAttribute("data-cg-ip-selrow", "1");
            break;
          }
        }
        cur = cur.parentElement;
      }
    }

    // 7) Footer WhatsApp-Zeile
    var ft = document.querySelector("footer.site-footer, footer");
    if (ft) {
      var fNodes = ft.querySelectorAll("p, div, li");
      for (var f = 0; f < fNodes.length; f++) {
        var fn = fNodes[f];
        if (!fn || fn.children.length > 4) continue;
        var ftTxt = String(fn.textContent || "").replace(/\s+/g, " ").trim();
        if (/^WhatsApp\s*:/i.test(ftTxt) && ftTxt.length < 90) fn.setAttribute("data-cg-ip-ftwa", "1");
      }
    }

    // 8) Kalender-, Uhr- & Wetter-Modal ("01.01.2027 · Geschlossen" + "Heute" + "18 km/h")
    tagCalendarModal();
  }

  function tagCalendarModal(){
    if (!docEl.classList.contains("cg-iphone-13-pro")) return;
    var modalRoots = document.querySelectorAll("body > div, body > dialog, body > aside, body > section");
    for (var mi = 0; mi < modalRoots.length; mi++) {
      var mr = modalRoots[mi];
      if (!mr || mr.id === "cgHeader" || mr.id === "cgWorkerProModal" || mr.id === "cgV323ApptModal" || mr.id === "cgWpMultiDock" || mr.id === "cgAufbauSplash" || mr.id === "cgMobileDock" || mr.id === "cgLiveBar") continue;
      var mt = String(mr.textContent || "");
      if (!/(?:Uhr,\s*Kalender|Kalender\s*&\s*Wetter|Saat,\s*Takvim|Clock,\s*Calendar)/i.test(mt)) continue;

      mr.setAttribute("data-cg-ip-calmodal", "1");

      var mBtns = mr.querySelectorAll("button");
      for (var mb = 0; mb < mBtns.length; mb++) {
        var bTxt = String(mBtns[mb].textContent || "").replace(/\s+/g, " ").trim();
        if (/^(Heute|Bug\u00FCn|Today)$/i.test(bTxt)) {
          mBtns[mb].setAttribute("data-cg-ip-caltoday", "1");
          var sRow = mBtns[mb].parentElement;
          if (sRow && sRow.children.length >= 2) {
            sRow.setAttribute("data-cg-ip-calstatrow", "1");
            for (var sc = 0; sc < sRow.children.length; sc++) {
              if (sRow.children[sc] !== mBtns[mb]) sRow.children[sc].setAttribute("data-cg-ip-calstatbox", "1");
            }
          }
          break;
        }
      }

      var mDivs = mr.querySelectorAll("div");
      for (var md = 0; md < mDivs.length; md++) {
        var dEl = mDivs[md];
        if (dEl.children.length === 2) {
          var t0 = String(dEl.children[0].textContent || "");
          var t1 = String(dEl.children[1].textContent || "");
          if (/\d{2}:\d{2}/.test(t0) && /\bMo\b.*\bDi\b|\bPt\b.*\bSa\b|\bMo\b.*\bTu\b/.test(t1)) {
            dEl.setAttribute("data-cg-ip-calgrid", "1");
            break;
          }
        }
      }

      for (var mf = 0; mf < mDivs.length; mf++) {
        var fEl = mDivs[mf];
        if (fEl.children.length >= 2 && fEl.children.length <= 4) {
          var fTxt = String(fEl.textContent || "").replace(/\s+/g, " ").trim();
          if (fTxt.length < 110 && /km\/h|Abholservice|Teslimat|Pickup/i.test(fTxt) && /%/.test(fTxt)) {
            fEl.setAttribute("data-cg-ip-calfoot", "1");
          }
        }
      }
      break;
    }
  }

  function runInit(){
    try { syncCompactViewport(true); } catch (_) {}
    try { tagParallelStepCards(); } catch (_) {}
    try { tagCompactElements(); } catch (_) {}
  }

  syncCompactViewport(true);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function(){
      runInit();
      setTimeout(runInit, 600);
      setTimeout(runInit, 1600);
    });
  } else {
    runInit();
    setTimeout(runInit, 600);
    setTimeout(runInit, 1600);
  }

  // NUR bei echtem Drehen (Hoch- <-> Querformat), NICHT bei iOS-Scroll-Resize!
  window.addEventListener("orientationchange", function(){
    setTimeout(function(){ syncCompactViewport(true); }, 150);
  }, { passive: true });

  // Beim Oeffnen von Wetter/Kalender/Tabs nur gezielt das Modal nachmarkieren
  document.addEventListener("click", function(){
    setTimeout(tagCalendarModal, 120);
  }, { passive: true, capture: true });

/* === CG_V466_B2B_FIX === */
  function tagB2bCardsV466(){
    if (!document.documentElement.classList.contains("cg-iphone-13-pro")) return;
    var containers = document.querySelectorAll("main div, section div, main ul, section ul");
    for (var i = 0; i < containers.length; i++) {
      var bc = containers[i];
      if (!bc || bc.children.length !== 3) continue;
      if (bc.closest("#cgHeader, #cgWorkerProModal, #cgV323ApptModal, footer")) continue;
      if (bc.querySelector("h2, img, table")) continue;
      var txt = String(bc.textContent || "");
      if (txt.length > 260) continue;
      if (/(?:Direkt-Start|Direct-Start|Direkt\s+Ba\u015Flang)/i.test(txt) &&
          /(?:Flex-Staffel|Staffel|Kademeli|Flex-Tier)/i.test(txt) &&
          /(?:Antik|Perser|Antika|Antique)/i.test(txt)) {
        bc.setAttribute("data-cg-ip-b2bcards", "1");
        for (var c = 0; c < 3; c++) {
          var box = bc.children[c];
          box.setAttribute("data-cg-ip-b2bbox", String(c + 1));
          if (box.children.length === 2) {
            box.setAttribute("data-cg-ip-b2blayout", "2");
            box.children[0].setAttribute("data-cg-ip-b2bt", "1");
            box.children[1].setAttribute("data-cg-ip-b2bs", "1");
          } else if (box.children.length >= 3) {
            box.setAttribute("data-cg-ip-b2blayout", "3");
            box.children[0].setAttribute("data-cg-ip-b2bt", "1");
            box.children[1].setAttribute("data-cg-ip-b2bp", "1");
            box.children[box.children.length - 1].setAttribute("data-cg-ip-b2bs", "1");
          }
        }
        break;
      }
    }
  }
  try {
    setTimeout(tagB2bCardsV466, 120);
    setTimeout(tagB2bCardsV466, 750);
    setTimeout(tagB2bCardsV466, 1800);
    document.addEventListener("DOMContentLoaded", function(){ setTimeout(tagB2bCardsV466, 200); });
  } catch (_) {}
/* === /CG_V466_B2B_FIX === */
})();