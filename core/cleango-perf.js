/* Clean&Go Berlin - Performance, Observer & Timer-Spacer Engine (v411) */
(function(){
  "use strict";
  if (window.__cgV259PerfActive) return;
  window.__cgV259PerfActive = true;
  window.__cgV404PerfCore = true;
  window.__cgV411TimerSpacer = true;

  var bootTs = Date.now();
  var lastScrollTs = 0;
  var lastHeavyTickTs = 0;
  var origAddEvt = EventTarget.prototype.addEventListener;
  var supportsPassive = false;
  try {
    var opts = Object.defineProperty({}, "passive", { get: function(){ supportsPassive = true; return true; } });
    window.addEventListener("__cg_p_chk", null, opts);
    window.removeEventListener("__cg_p_chk", null, opts);
  } catch (_) {}

  origAddEvt.call(window, "scroll", function(){ lastScrollTs = Date.now(); }, supportsPassive ? { passive: true } : false);

  if (supportsPassive) {
    EventTarget.prototype.addEventListener = function(type, listener, options){
      if (type === "scroll" && (this === window || this === document)) {
        if (options === undefined || options === false) options = { passive: true };
        else if (options === true) options = { capture: true, passive: true };
        else if (options && typeof options === "object" && options.passive === undefined) {
          options = Object.assign({}, options, { passive: true });
        }
      }
      return origAddEvt.call(this, type, listener, options);
    };
  }

  var origSetInterval = window.setInterval;
  window.setInterval = function(fn, delay){
    var ms = Number(delay) || 0;
    if (typeof fn === "function" && ms >= 200) {
      var extraArgs = Array.prototype.slice.call(arguments, 2);
      var wrapped = function(){
        if (document.hidden) return;
        var nowTs = Date.now();
        if (ms >= 1500 && (nowTs - lastScrollTs) < 220) return;
        if (ms >= 1100) {
          if ((nowTs - lastHeavyTickTs) < 42) {
            setTimeout(function(){
              if (document.hidden) return;
              lastHeavyTickTs = Date.now();
              try { fn.apply(null, extraArgs); } catch (e) { if (window.console && console.error) console.error(e); }
            }, 48);
            return;
          }
          lastHeavyTickTs = nowTs;
        }
        return fn.apply(this, extraArgs);
      };
      return origSetInterval.call(window, wrapped, delay);
    }
    return origSetInterval.apply(window, arguments);
  };

  var OrigMO = window.MutationObserver;
  if (typeof OrigMO === "function") {
    var WrappedMO = function(callback){
      var pending = [];
      var rafId = 0;
      var timerId = 0;
      var useBatch = false;
      var selfRef = null;
      var flush = function(){
        rafId = 0; timerId = 0;
        if (!pending.length) return;
        var batch = pending.splice(0, pending.length);
        try { callback(batch, selfRef); } catch (err) { if (window.console && console.error) console.error(err); }
      };
      var inner = new OrigMO(function(records, obs){
        selfRef = obs;
        if (!useBatch || (Date.now() - bootTs) < 2500) { callback(records, obs); return; }
        for (var i = 0; i < records.length; i++) pending.push(records[i]);
        if (pending.length > 160) pending.splice(0, pending.length - 160);
        if (!rafId && !timerId) {
          if (document.hidden) timerId = setTimeout(flush, 250);
          else rafId = window.requestAnimationFrame(flush);
        }
      });
      var origObs = inner.observe.bind(inner);
      var origDisc = inner.disconnect.bind(inner);
      var origTake = inner.takeRecords.bind(inner);
      inner.observe = function(target, cfg){
        if (cfg && cfg.subtree === true && target && target.tagName && /^(BODY|MAIN|SECTION)$/i.test(target.tagName)) {
          useBatch = true;
        }
        return origObs(target, cfg);
      };
      inner.disconnect = function(){
        if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0; }
        if (timerId) { clearTimeout(timerId); timerId = 0; }
        pending.length = 0;
        return origDisc();
      };
      inner.takeRecords = function(){
        var rest = origTake();
        var all = pending.splice(0, pending.length);
        return all.concat(rest);
      };
      return inner;
    };
    WrappedMO.prototype = OrigMO.prototype;
    window.MutationObserver = WrappedMO;
  }
})();