/* Clean&Go Berlin - v459 Isolierte iPhone-13-Pro-Erkennung & Polster-Schritt-Sync
   - html.cg-iphone-13-pro wird AUSSCHLIESSLICH auf kompakten iPhones (iOS, <= 405px) gesetzt!
   - Samsung S26 Ultra (Android), iPad, groessere iPhones & Desktop bleiben 100% unberuehrt.
   - Polsterreinigung (Schritt 1-5) & Jalousien (Nr. 1-6) erhalten auf Mobilgeraeten
     einzeilige Ueberschriften fuer exakt parallel ausgerichtete Bilder. */
(function(){
  "use strict";
  if (window.__cgV459IphoneIsolated) return;
  window.__cgV459IphoneIsolated = true;

  var docEl = document.documentElement;

  function isCompactIphoneDevice(){
    try {
      var ua = String(navigator.userAgent || "");
      var isIPhone = /iPhone|iPod/i.test(ua);
      if (!isIPhone) return false;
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

  /* A) Universell fuer Mobil (S26 Ultra + iPhone): Polsterreinigung Schritt 1-5 & Jalousien Nr. 1-6
        -> Ueberschriften einzeilig + identische Kopfhoehe -> Bilder exakt parallel synchron! */
  function tagParallelStepCards(){
    var rxBadge = /^(?:Schritt|Nr\.?|Step|Ad\u0131m|No\.?)\s*\d/i;
    var nodes = document.querySelectorAll("main span, main div, main strong, main b, section span, section div");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || el.children.length > 0) continue;
      if (el.closest("#cgHeader, #cgWorkerProModal, #cgV323ApptModal, #cgAufbauSplash, #cgMobileDock, aside.hv-card")) continue;
      var txt = String(el.textContent || "").replace(/\s+/g, " ").trim();
      if (!txt || txt.length > 16 || !rxBadge.test(txt)) continue;

      // Karte mit genau 1 Bild suchen (max 4 Ebenen hoch)
      var card = el.parentElement;
      var foundCard = null;
      for (var d = 0; d < 4 && card && card !== document.body; d++) {
        var imgs = card.querySelectorAll("img");
        if (imgs.length === 1) { foundCard = card; break; }
        card = card.parentElement;
      }
      if (!foundCard) continue;

      // Header-Zeile innerhalb der Karte (enthaelt Badge, aber kein Bild)
      var head = el.parentElement;
      while (head && head.parentElement && head.parentElement !== foundCard && !head.parentElement.querySelector("img")) {
        head = head.parentElement;
      }
      if (!head || head === foundCard || head.querySelector("img")) continue;

      foundCard.setAttribute("data-cg-step-card", "1");
      head.setAttribute("data-cg-step-head", "1");
      el.setAttribute("data-cg-step-badge", "1");

      // Titel-Element neben dem Badge markieren
      var hKids = head.children;
      for (var k = 0; k < hKids.length; k++) {
        var hk = hKids[k];
        if (hk === el || hk.contains(el)) continue;
        if (String(hk.textContent || "").trim()) {
          hk.setAttribute("data-cg-step-title", "1");
        }
      }

      // Beschreibungstext unter dem Bild markieren (gegen vertikales Abschneiden)
      var cKids = foundCard.children;
      for (var c = 0; c < cKids.length; c++) {
        var ck = cKids[c];
        if (ck === head || ck.querySelector("img") || ck.tagName === "IMG") continue;
        if (String(ck.textContent || "").trim().length >= 10) {
          ck.setAttribute("data-cg-step-desc", "1");
        }
      }
    }
  }

  /* B) AUSSCHLIESSLICH auf iPhone 13 Pro / kompakten iPhones (html.cg-iphone-13-pro):
        Exakte DOM-Elemente markieren, damit kein einziges Element ueberlappt oder abschneidet! */
  function tagCompactIphoneElements(){
    if (!syncDeviceClass()) return;

    // 1) Header-Status-Pill ("GESCHLOSSEN" / "GEOEFFNET") sicher aus Ueberlappung holen
    var hdr = document.getElementById("cgHeader");
    if (hdr) {
      var inner = hdr.querySelector(".header-inner") || hdr.firstElementChild;
      var brand = hdr.querySelector(".brand-link");
      var acts  = hdr.querySelector(".header-actions");
      var rxStat = /GESCHLOSSEN|GE\u00D6FFNET|GEOFFNET|OPEN|CLOSED|A\u00C7IK|KAPALI/i;
      var hNodes = hdr.querySelectorAll("div, span, button, a");
      for (var i = 0; i < hNodes.length; i++) {
        var n = hNodes[i];
        if (!n || (brand && (n === brand || brand.contains(n))) || (acts && (n === acts || acts.contains(n)))) continue;
        var t = String(n.textContent || "").replace(/\s+/g, " ").trim();
        if (!t || t.length > 42 || !rxStat.test(t) || /CLEAN/i.test(t)) continue;

        // Aeussersten Pill-Wrapper finden (direkt unter inner oder hdr)
        var pill = n;
        while (pill.parentElement && pill.parentElement !== inner && pill.parentElement !== hdr) {
          if (pill.parentElement === brand || pill.parentElement === acts) break;
          pill = pill.parentElement;
        }
        if (pill && pill !== inner && pill !== hdr && pill !== brand && pill !== acts) {
          pill.setAttribute("data-cg-ip-status", "1");
          if (inner && acts && pill.parentElement !== inner) {
            inner.insertBefore(pill, acts);
          }
          break;
        }
      }
    }

    // 2) Video-Auswahl-Tabs in aside.hv-card (CLEAN&GO Teppichreinigung / Weitere Leistungen / Polsterreinigung)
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

    // 4) Vorher/Nachher Tabs ("Vorher/Nachher", "Cleany-Test", "Firmenvideo", "Firmenfotos")
    var allBtns = document.querySelectorAll("section button, main button");
    for (var u = 0; u < allBtns.length; u++) {
      var ut = String(allBtns[u].textContent || "").trim();
      if (/Cleany-Test|Firmenvideo|Firmenfotos/i.test(ut) && allBtns[u].parentElement && allBtns[u].parentElement.querySelectorAll("button").length >= 3) {
        allBtns[u].parentElement.setAttribute("data-cg-ip-batabs", "1");
        break;
      }
    }

    // 5) Service-Karten Button-Reihe ("Kurz-Info" / "Preise" / "Anfragen")
    for (var s = 0; s < allBtns.length; s++) {
      var st = String(allBtns[s].textContent || "").trim();
      if (/Kurz-Info|K\u0131sa\s+Bilgi|Quick\s+Info/i.test(st) && allBtns[s].parentElement) {
        allBtns[s].parentElement.setAttribute("data-cg-ip-svcacts", "1");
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
    document.addEventListener("DOMContentLoaded", function(){ runAll(); setTimeout(runAll, 600); setTimeout(runAll, 1600); });
  } else {
    runAll();
    setTimeout(runAll, 600);
    setTimeout(runAll, 1600);
  }
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("orientationchange", schedule, { passive: true });

  try {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  } catch (_) {}
})();