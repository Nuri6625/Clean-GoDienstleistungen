/* Clean&Go Berlin - v461 Isoliertes iPhone-13-Pro-Viewport-System (430px) & Step-Sync
   - Gilt AUSSCHLIESSLICH fuer kompakte iPhones (iPhone/iPod mit screen <= 405px im Hochformat).
   - Samsung S26 Ultra (Android), iPhone Pro Max, iPad & Desktop bleiben 100% unberuehrt! */
(function(){
  "use strict";
  if (window.__cgV461IphonePerfect) return;
  window.__cgV461IphonePerfect = true;
  window.__cgV460IphoneScale = true;
  window.__cgV459IphoneIsolated = true;

  var docEl = document.documentElement;
  var TARGET_W = 430;

  function getCompactIphoneShortSide(){
    try {
      var ua = String(navigator.userAgent || "");
      if (!/iPhone|iPod/i.test(ua)) return 0;
      var sw = window.screen ? Math.min(window.screen.width || 999, window.screen.height || 999) : 999;
      return (sw > 0 && sw <= 405) ? sw : 0;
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

  function syncIphoneViewport(){
    var sw = getCompactIphoneShortSide();
    var active = (sw > 0) && isPortraitNow();
    docEl.classList.toggle("cg-iphone-13-pro", active);
    var vp = document.querySelector('meta[name="viewport"]');
    if (vp && sw > 0) {
      var desired = active
        ? ("width=" + TARGET_W + ", initial-scale=" + (sw / TARGET_W).toFixed(4) + ", viewport-fit=cover")
        : "width=device-width, initial-scale=1.0, viewport-fit=cover";
      if (vp.getAttribute("content") !== desired) vp.setAttribute("content", desired);
    }
    return active;
  }

  /* A) Mobil (S26 Ultra + iPhone): Polsterreinigung Schritt 1-5 & Jalousien Nr. 1-6
        -> Einzeilige Ueberschriften -> linke & rechte Bilder exakt parallel! */
  function tagParallelStepCards(){
    var rxBadge = /^(?:Schritt|Nr\.?|Step|Ad\u0131m|No\.?)\s*\d/i;
    var nodes = document.querySelectorAll("main span, main div, main strong, main b, section span, section div");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || el.children.length > 0) continue;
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

      var hKids = head.children;
      for (var k = 0; k < hKids.length; k++) {
        var hk = hKids[k];
        if (hk === el || hk.contains(el)) continue;
        if (String(hk.textContent || "").trim()) hk.setAttribute("data-cg-step-title", "1");
      }

      var cKids = foundCard.children;
      for (var c = 0; c < cKids.length; c++) {
        var ck = cKids[c];
        if (ck === head || ck.querySelector("img") || ck.tagName === "IMG") continue;
        if (String(ck.textContent || "").trim().length >= 10) ck.setAttribute("data-cg-step-desc", "1");
      }
    }
  }

  /* B) EXKLUSIV fuer iPhone 13 Pro / kompakte iPhones (html.cg-iphone-13-pro):
        Einzeilige Ueberschriften, Tabs, Pills & Footer-WhatsApp exakt markieren */
  function tagCompactIphoneElements(){
    if (!syncIphoneViewport()) return;

    // 1) Video-Auswahl-Tabs in aside.hv-card -> volle Breite einzeilig untereinander
    var hv = document.querySelector("aside.hv-card");
    if (hv) {
      var vBtns = hv.querySelectorAll("button");
      for (var b = 0; b < vBtns.length; b++) {
        var bt = String(vBtns[b].textContent || "");
        if (/Weitere\s+Leist|Polsterreinig|Teppichreinig|Hal\u0131|Koltuk|Carpet/i.test(bt) && vBtns[b].parentElement && vBtns[b].parentElement.querySelectorAll("button").length >= 2) {
          vBtns[b].parentElement.setAttribute("data-cg-ip-vtabs", "1");
          break;
        }
      }
    }

    // 2) Section-Ueberschriften & Eyebrows, die einzeilig bleiben muessen
    var headings = document.querySelectorAll("main h2, main h3, section h2, section h3");
    for (var h = 0; h < headings.length; h++) {
      var hd = headings[h];
      if (!hd || hd.closest("#cgWorkerProModal, #cgV323ApptModal")) continue;
      var ht = String(hd.textContent || "").replace(/\s+/g, " ").trim();
      if (/^(Unsere\s+Dienstleistungen|Hizmetlerimiz|Our\s+Services)$/i.test(ht)) {
        hd.setAttribute("data-cg-ip-h1line", "svc");
      } else if (/Vorher\s*\/\s*Nachher|\u00D6ncesi\s*\/\s*Sonras|Before\s*\/\s*After/i.test(ht) && ht.length < 48) {
        hd.setAttribute("data-cg-ip-h1line", "ba");
      } else if (/Preisliste\s*&\s*Tarif|Fiyat\s+Listesi|Price\s+List/i.test(ht) && ht.length < 44) {
        hd.setAttribute("data-cg-ip-h1line", "price");
      }
    }

    // Eyebrows & Badges (VOLLSERVICE, TRANSPARENT & FAIR, B2B-KOOPERATION, Kita-Pills)
    var smallEls = document.querySelectorAll("main span, main div, main p, section span, section div, section p");
    for (var i = 0; i < smallEls.length; i++) {
      var el = smallEls[i];
      if (!el || el.children.length > 2 || el.closest("#cgHeader, #cgWorkerProModal, #cgV323ApptModal")) continue;
      var tx = String(el.textContent || "").replace(/\s+/g, " ").trim();
      if (!tx || tx.length > 48) continue;

      if (/VOLLSERVICE|TAM\s+H\u0130ZMET|FULL\s+SERVICE|TRANSPARENT\s*&\s*FAIR/i.test(tx)) {
        el.setAttribute("data-cg-ip-eyebrow", "1");
      } else if (/B2B-KOOPERATION|B2B\s+\u0130\u015EB\u0130RL\u0130|B2B\s+PARTNER/i.test(tx) && el.parentElement && el.parentElement.children.length >= 2) {
        el.parentElement.setAttribute("data-cg-ip-b2bbar", "1");
      } else if (/Allergikergerecht|Alerji\s+dostu|Allergy/i.test(tx) && el.parentElement && el.parentElement.children.length >= 2 && el.parentElement.children.length <= 5) {
        el.parentElement.setAttribute("data-cg-ip-kitapills", "1");
      }
    }

    // 3) Vorher/Nachher 4 Tabs & Service-Karten 3 Buttons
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

    // 4) Footer WhatsApp-Zeile -> sauber 1-zeilig
    var ft = document.querySelector("footer.site-footer, footer");
    if (ft) {
      var fNodes = ft.querySelectorAll("p, div, li");
      for (var f = 0; f < fNodes.length; f++) {
        var fn = fNodes[f];
        if (!fn || fn.children.length > 4) continue;
        var ftTxt = String(fn.textContent || "").replace(/\s+/g, " ").trim();
        if (/^WhatsApp\s*:/i.test(ftTxt) && ftTxt.length < 90) {
          fn.setAttribute("data-cg-ip-ftwa", "1");
        }
      }
    }
  }

  var tmr = null;
  function runAll(){
    tmr = null;
    try { syncIphoneViewport(); } catch (_) {}
    try { tagParallelStepCards(); } catch (_) {}
    try { tagCompactIphoneElements(); } catch (_) {}
  }
  function schedule(){
    if (tmr) clearTimeout(tmr);
    tmr = setTimeout(runAll, 90);
  }

  syncIphoneViewport();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function(){ runAll(); setTimeout(runAll, 450); setTimeout(runAll, 1400); });
  } else {
    runAll();
    setTimeout(runAll, 450);
    setTimeout(runAll, 1400);
  }
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("orientationchange", function(){ setTimeout(runAll, 120); }, { passive: true });

  try {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  } catch (_) {}
})();