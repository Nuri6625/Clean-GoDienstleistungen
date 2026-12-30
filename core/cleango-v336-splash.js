window.__cgV390SplashSrc = true;
/* Clean&Go Berlin - v345 Single Clean Splash Transition:
   - Ein einziger ruhiger Opacity-Fade (0.46s), danach is-gone.
   - Haelt waehrend des Ladens html.cg-boot-no-trans aktiv, damit keine zweiten Transitions nachblenden. */
(function(){
  "use strict";
  if (window.__cgV345SplashInit) return;
  window.__cgV345SplashInit = true;
  window.__cgV344SplashInit = true;
  window.__cgV342SplashInit = true;
  window.__cgV340SplashInit = true;
  window.__cgV339SplashInit = true;
  window.__cgV336SplashInit = true;

  var SP_I18N = {
    de: { sub: "DIENSTLEISTUNGEN", spOwner: "Inh. Nuri Ispirli \u00B7 Berlin", spKicker: "\u2605 ALLE SERVICES \u00B7 BERLIN", spSkip: "\u00DCberspringen \u203A",
      svcs: { s1: "Teppich & Flicken", s2: "Polsterreinigung", s3: "Zebra-Rollos", s4: "Gartenpflege", s5: "Geb\u00E4udereinigung", s6: "B\u00FCroreinigung", s7: "Winterdienst", s8: "Entr\u00FCmpelung" } },
    tr: { sub: "H\u0130ZMETLER", spOwner: "Sahibi Nuri Ispirli \u00B7 Berlin", spKicker: "\u2605 T\u00DCM H\u0130ZMETLER \u00B7 BERL\u0130N", spSkip: "Ge\u00E7 \u203A",
      svcs: { s1: "Hal\u0131 & Tamir", s2: "Koltuk Y\u0131kama", s3: "Zebra Perde", s4: "Bah\u00E7e Bak\u0131m\u0131", s5: "Bina Temizli\u011Fi", s6: "Ofis Temizli\u011Fi", s7: "K\u0131\u015F Hizmeti", s8: "Tahliye" } },
    en: { sub: "CLEANING & SERVICES", spOwner: "Owner Nuri Ispirli \u00B7 Berlin", spKicker: "\u2605 ALL SERVICES \u00B7 BERLIN", spSkip: "Skip \u203A",
      svcs: { s1: "Carpets & Repair", s2: "Upholstery Care", s3: "Zebra Blinds", s4: "Garden Care", s5: "Building Care", s6: "Office Cleaning", s7: "Winter Service", s8: "Clearance" } }
  };

  function detectLang(){
    try {
      var ls = sessionStorage.getItem("cg_v230_user_lang") || localStorage.getItem("cg_v230_user_lang") || localStorage.getItem("cleango_v91_lang") || localStorage.getItem("cg_lang") || "";
      if (ls === "de" || ls === "tr" || ls === "en") return ls;
    } catch (_) {}
    var h = (document.documentElement.getAttribute("lang") || "de").toLowerCase().slice(0,2);
    return (h === "tr" || h === "en") ? h : "de";
  }

  function applyLang(sp){
    var tr = SP_I18N[detectLang()] || SP_I18N.de;
    sp.querySelectorAll("[data-cg-i18n]").forEach(function(el){ var k = el.getAttribute("data-cg-i18n"); if (tr[k]) el.textContent = tr[k]; });
    sp.querySelectorAll("[data-sp-svc]").forEach(function(el){ var k = el.getAttribute("data-sp-svc"); if (tr.svcs[k]) el.textContent = tr.svcs[k]; });
  }

  var minTimer = 0, maxTimer = 0, cleanTimer = 0, finished = false, minDone = false, pageReady = (document.readyState === "complete");

  function releaseBootLock(){
    setTimeout(function(){
      document.documentElement.classList.remove("cg-boot-no-trans");
    }, 350);
  }

  function finalizeGone(sp){
    if (cleanTimer) { clearTimeout(cleanTimer); cleanTimer = 0; }
    if (sp && !sp.classList.contains("is-gone")) {
      sp.classList.add("is-gone");
      sp.classList.remove("is-playing");
    }
    document.documentElement.classList.remove("cg-v346-splash-lock", "cg-splash-active");
    releaseBootLock();
  }

  function hideSplash(){
    if (finished) return;
    finished = true;
    if (minTimer) { clearTimeout(minTimer); minTimer = 0; }
    if (maxTimer) { clearTimeout(maxTimer); maxTimer = 0; }
    document.documentElement.classList.remove("cg-splash-active");
    if (document.body) document.body.classList.remove("splash-lock", "no-scroll", "intro-lock");
    var sp = document.getElementById("cgAufbauSplash");
    window.__cgV336SplashDone = true;
    if (!sp) { releaseBootLock(); return; }
    sp.style.pointerEvents = "none";

    var onEnd = function(ev){
      if (ev && ev.target !== sp) return;
      sp.removeEventListener("transitionend", onEnd);
      finalizeGone(sp);
    };
    sp.addEventListener("transitionend", onEnd);

    sp.classList.add("is-hidden");
    cleanTimer = setTimeout(function(){
      sp.removeEventListener("transitionend", onEnd);
      finalizeGone(sp);
    }, 580);
  }

  function tryFinish(){
    if (!minDone || !pageReady || finished) return;
    hideSplash();
  }

  window.addEventListener("load", function(){
    var markReady = function(){ pageReady = true; tryFinish(); };
    try {
      if (document.fonts && document.fonts.ready) {
        var settled = false;
        document.fonts.ready.then(function(){ if (!settled) { settled = true; markReady(); } });
        setTimeout(function(){ if (!settled) { settled = true; markReady(); } }, 180);
        return;
      }
    } catch (_) {}
    markReady();
  }, { once: true });

  window.cgReplayAufbauSplash = function(){
    var sp = document.getElementById("cgAufbauSplash");
    if (!sp) return;
    finished = false; minDone = false; pageReady = true;
    if (minTimer) clearTimeout(minTimer);
    if (maxTimer) clearTimeout(maxTimer);
    if (cleanTimer) clearTimeout(cleanTimer);
    applyLang(sp);
    sp.classList.remove("is-gone", "is-hidden", "is-playing");
    sp.style.pointerEvents = "";
    void sp.offsetWidth;
    sp.classList.add("is-playing");
    window.__cgV336SplashDone = false;
    minTimer = setTimeout(hideSplash, 1750);
  };

  var sp = document.getElementById("cgAufbauSplash");
  if (!sp) { window.__cgV336SplashDone = true; releaseBootLock(); return; }
  var sk = document.getElementById("cgSplashSkipBtn");
  if (sk) sk.addEventListener("click", hideSplash);

  if (document.documentElement.classList.contains("cg-v158-no-splash") || window.__cgSkipSplashReturn) {
    sp.classList.add("is-hidden", "is-gone");
    sp.classList.remove("is-playing");
    document.documentElement.classList.remove("cg-splash-active");
    window.__cgV336SplashDone = true;
    releaseBootLock();
    return;
  }

  applyLang(sp);
  if (!sp.classList.contains("is-playing")) sp.classList.add("is-playing");
  window.__cgV336SplashDone = false;
  minTimer = setTimeout(function(){ minDone = true; tryFinish(); }, 1700);
  maxTimer = setTimeout(hideSplash, 2700);
})();