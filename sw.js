/* Clean&Go Berlin - Stabiler PWA Service Worker (v442 - Persistenter Bild-Cache + Retry) */
const SHELL_CACHE   = "cleanandgo-shell-v497";
const IMAGE_CACHE   = "cleanandgo-images-v1";
const RUNTIME_CACHE = "cleanandgo-runtime-v497";
const SHELL_ASSETS  = [
  "./",
  "./index.html",
  "./manifest.json",
  "./firebase-config.js",
  "./cleanandgo-icon-192.png",
  "./cleanandgo-icon-512.png",
  "./core/cleango-perf.js?v=416",
  "./core/cleango-base-bundle.css?v=453",
  "./core/cleango-features-master.css?v=467", "./core/cleango-iphone-pro.css?v=467", "./core/cleango-v468-pro.css?v=487", "./core/cleango-v487-staff-loader.js?v=497", "./core/cleango-v497-cleany-promo.js?v=497", "./core/cleango-v492-driver.js?v=496", "./core/cleango-v468-pro.js?v=487", "./core/cleango-v471-routes.css?v=496", "./core/cleango-v471-routes.js?v=496", "./core/cleango-v474-perms.css?v=497", "./core/cleango-v474-perms.js?v=497", "./core/cleango-iphone-pro.js?v=466",
  "./core/cleango-i18n.js?v=443",
  "./core/cleango-launch-gate.js?v=440",
  "./core/cleango-v336-splash.js?v=416",
  "./core/cleango-core-bundle.js?v=440",
  "./core/cleango-modules-bundle.js?v=489", "./core/cleango-v489-seasons.js?v=496",
  "./core/cleango-runtime-bundle.js?v=481",
  "./core/cleango-v365-features.js?v=416",
  "./assets/logo.png?v=431"
];

const IMG_EXT_RE = /\.(webp|png|jpe?g|gif|svg|avif|ico)$/i;
const VID_EXT_RE = /\.(mp4|webm|mov|m4v|mp3|ogg|wav)$/i;

function isValidImageResponse(res) {
  if (!res || !res.ok || res.status !== 200) return false;
  const ct = (res.headers.get("content-type") || "").toLowerCase();
  return ct.startsWith("image/");
}

function fetchWithRetry(req, retries, delayMs) {
  return fetch(req).then((res) => {
    if (res && res.status >= 500 && retries > 0) {
      return new Promise((r) => setTimeout(r, delayMs)).then(() => fetchWithRetry(req, retries - 1, delayMs));
    }
    return res;
  }).catch((err) => {
    if (retries > 0) {
      return new Promise((r) => setTimeout(r, delayMs)).then(() => fetchWithRetry(req, retries - 1, delayMs));
    }
    throw err;
  });
}

function pruneOldImageVersions(cache, newUrl) {
  return cache.keys().then((keys) => {
    const cleanPath = newUrl.pathname;
    const deletions = [];
    for (let i = 0; i < keys.length; i++) {
      try {
        const kUrl = new URL(keys[i].url);
        if (kUrl.pathname === cleanPath && kUrl.href !== newUrl.href) {
          deletions.push(cache.delete(keys[i]));
        }
      } catch (_) {}
    }
    return Promise.all(deletions);
  }).catch(() => {});
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      Promise.allSettled(SHELL_ASSETS.map((url) => cache.add(url)))
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== RUNTIME_CACHE && k !== IMAGE_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (VID_EXT_RE.test(url.pathname)) return;

  // 1) Navigation / HTML / Config -> Network-First mit sauberem Cache-Fallback
  if (req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/") || url.pathname.endsWith("firebase-config.js") || url.pathname.endsWith("manifest.json")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
    );
    return;
  }

  // 2) Core JS/CSS -> Network-First fuer sofortige Updates
  if (url.pathname.includes("/core/")) {
    event.respondWith(
      fetchWithRetry(req, 1, 450)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match(req, { ignoreSearch: true })))
    );
    return;
  }

  // 3) BILDER -> Stabiler Bild-Cache + Retry bei kurzem Netzaussetzer + Fallback ohne dunkle Flaechen
  if (req.destination === "image" || IMG_EXT_RE.test(url.pathname)) {
    const isManualRetry = url.searchParams.has("_r");
    event.respondWith(
      caches.open(IMAGE_CACHE).then((cache) => {
        const lookup = isManualRetry ? Promise.resolve(null) : cache.match(req);
        return lookup.then((cached) => {
          if (cached && isValidImageResponse(cached)) return cached;

          return fetchWithRetry(req, 1, 600)
            .then((res) => {
              if (isValidImageResponse(res)) {
                const clone = res.clone();
                if (!isManualRetry) {
                  cache.put(req, clone).then(() => pruneOldImageVersions(cache, url)).catch(() => {});
                } else {
                  const cleanUrl = new URL(url.href);
                  cleanUrl.searchParams.delete("_r");
                  cache.put(cleanUrl.href, clone).catch(() => {});
                }
                return res;
              }
              return cache.match(req, { ignoreSearch: true }).then((fb) => fb || res);
            })
            .catch(() =>
              cache.match(req, { ignoreSearch: true }).then((fb) => fb || new Response("", { status: 503, statusText: "Offline" }))
            );
        });
      })
    );
    return;
  }

  // 4) Sonstige statische Dateien
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetchWithRetry(req, 1, 500)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(RUNTIME_CACHE).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => new Response("", { status: 503, statusText: "Offline" }));
    })
  );
});