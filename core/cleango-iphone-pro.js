/* Clean&Go Berlin - v460 Isolierte iPhone-13-Pro-Skalierung & Polster-Schritt-Sync
   - html.cg-iphone-13-pro gilt AUSSCHLIESSLICH fuer kompakte iPhones (iOS <= 405px).
   - Samsung S26 Ultra (Android), groessere iPhones, iPad & Desktop bleiben 100% unberuehrt! */
(function(){
  "use strict";
  if (window.__cgV460IphoneScale) return;
  window.__cgV460IphoneScale = true;
  window.__cgV459IphoneIsolated = true;

  var docEl = document.documentElement;

  function isCompactIphoneDevice(){
    try {
      var ua = String(navigator.userAgent || "");
      if (!/iPhone|iPod/i.test(ua)) return false;
      var w = Math.min(window.innerWidth || 999, (window.screen && window.screen.width) || 999);
      return w <= 405;
    } catch (_) {
      return false;
    }
  }

  function syncDeviceClass(){
    var active = isCompactIphoneDevice();
    docEl.classList.toggle("cg-iphone-13-pro", active);
    return active;
  }

  /* A) Mobil (S26 Ultra + iPhone): Polsterreinigung Schritt 1-5 & Jalousien Nr. 1-6
        -> Einzeilige Ueberschriften -> Bilder exakt parallel synchron! */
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

  /* B) AUSSCHLIESSLICH auf iPhone 13 Pro / kompakten iPhones (html.cg-iphone-13-pro) */
  function tagCompactIphoneElements(){
    if (!syncDeviceClass()) return;

    // 1) Header-Status-Pill ("GESCHLOSSEN" / "GEOEFFNET") sicher erkennen — NIEMALS Brand-Elemente anfassen!
    var hdr = document.getElementById("cgHeader");
    if (hdr) {
      var inner = hdr.querySelector(".header-inner") || hdr.firstElementChild;
      var brand = hdr.querySelector(".brand-link");
      var acts  = hdr.querySelector(".header-actions");
      var rxStat = /GESCHLOSSEN|GE\u00D6FFNET|GEOFFNET|OPEN|CLOSED|A\u00C7IK|KAPALI/i;

      // Vorherige Fehl-Markierung sicher loeschen
      hdr.querySelectorAll('[data-cg-ip-status="1"]').forEach(function(old){
        if (old.querySelector("img, .brand-name, .brand-text") || /CLEAN/i.test(old.textContent || "")) {
          old.removeAttribute("data-cg-ip-status");
        }
      });

      var hNodes = hdr.querySelectorAll("div, span, button, a");
      var bestPill = null;
      for (var i = 0; i < hNodes.length; i++) {
        var n = hNodes[i];
        if (!n || n === hdr || n === inner || n === brand || n === acts) continue;
        if (brand && (n.contains(brand) || brand.contains(n))) continue;
        if (acts && (n.contains(acts) || acts.contains(n))) continue;
        if (n.querySelector("img, .brand-name, .brand-text, .header-actions")) continue;

        var t = String(n.textContent || "").replace(/\s+/g, " ").trim();
        if (!t || t.length > 36 || !rxStat.test(t) || /CLEAN/i.test(t)) continue;

        // Genau die aeusserste Pill finden, die NUR den Status enthaelt (kein Brand, kein Acts!)
        var cand = n;
        while (cand.parentElement && cand.parentElement !== inner && cand.parentElement !== hdr) {
          var p = cand.parentElement;
          if (p === brand || p === acts || p.querySelector("img, .brand-name, .brand-text, .header-actions")) break;
          if (/CLEAN/i.test(p.textContent || "")) break;
          cand = p;
        }
        if (cand && !cand.querySelector("img, .brand-name, .brand-text") && !/CLEAN/i.test(cand.textContent || "")) {
          bestPill = cand;
          break;
        }
      }

      if (bestPill) {
        bestPill.setAttribute("data-cg-ip-status", "1");
        if (inner && acts && acts.parentElement === inner && bestPill.parentElement !== inner) {
          inner.insertBefore(bestPill, acts);
        }
      }
    }

    // 2) Video-Auswahl-Tabs in aside.hv-card
    var hv = document.querySelector("aside.hv-card");
    if (hv) {
      var btns = hv.querySelectorAll("button");
      for (var b = 0; b < btns.length; b++) {
        var bt = String(btns[b].textContent || "");
        if (/Weitere\s+Leist|Polsterreinig|Teppichreinig/i.test(bt) && btns[b].parentElement && btns[b].parentElement.querySelectorAll("button").length >= 2) {
          btns[b].parentElement.setAttribute("data-cg-ip-vtabs", "1");
          break;
        }
      }
    }

    // 3) Kita-Pills ("Allergikergerecht", "100% Bio", "Auch in Ferien")
    var allEls = document.querySelectorAll("section span, section div, main span, main div");
    for (var j = 0; j < allEls.length; j++) {
      var ke = allEls[j];
      if (!ke || ke.children.length > 2) continue;
      var kt = String(ke.textContent || "").trim();
      if (/Allergikergerecht|Alerji\s+dostu|Allergy/i.test(kt) && kt.length < 36) {
        var kp = ke.parentElement;
        if (kp && kp.children.length >= 2 && kp.children.length <= 5) {
          kp.setAttribute("data-cg-ip-kitapills", "1");
          break;
        }
      }
    }

    // 4) Vorher/Nachher Tabs & Service-Buttons
    var allBtns = document.querySelectorAll("section button, main button");
    for (var u = 0; u < allBtns.length; u++) {
      var ut = String(allBtns[u].textContent || "").trim();
      if (/Cleany-Test|Firmenvideo|Firmenfotos/i.test(ut) && allBtns[u].parentElement && allBtns[u].parentElement.querySelectorAll("button").length >= 3) {
        allBtns[u].parentElement.setAttribute("data-cg-ip-batabs", "1");
      }
      if (/Kurz-Info|K\u0131sa\s+Bilgi|Quick\s+Info/i.test(ut) && allBtns[u].parentElement) {
        allBtns[u].parentElement.setAttribute("data-cg-ip-svcacts", "1");
      }
    }

    // 5) Footer WhatsApp-Zeile (damit Nummer + "Chat direkt oeffnen" sauber in 1 Zeile bleiben)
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
    try { syncDeviceClass(); } catch (_) {}
    try { tagParallelStepCards(); } catch (_) {}
    try { tagCompactIphoneElements(); } catch (_) {}
  }
  function schedule(){
    if (tmr) clearTimeout(tmr);
    tmr = setTimeout(runAll, 90);
  }

  syncDeviceClass();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function(){ runAll(); setTimeout(runAll, 500); setTimeout(runAll, 1500); });
  } else {
    runAll();
    setTimeout(runAll, 500);
    setTimeout(runAll, 1500);
  }
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("orientationchange", schedule, { passive: true });

  try {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  } catch (_) {}
})();