/* Clean&Go Berlin - Pro Offline-First PWA Service Worker (v434 - Etappe 2) */
const SHELL_CACHE   = "cleanandgo-shell-v434";
const RUNTIME_CACHE = "cleanandgo-runtime-v434";
const SHELL_ASSETS  = [
  "./",
  "./index.html",
  "./manifest.json",
  "./firebase-config.js",
  "./cleanandgo-icon-192.png",
  "./cleanandgo-icon-512.png",
  "./assets/logo.png?v=427",
  "./assets/posters/teppichreinigung_poster.webp?v=405",
  "./core/cleango-perf.js?v=405",
  "./core/cleango-base-bundle.css?v=405",
  "./core/cleango-features-master.css?v=405",
  "./core/cleango-i18n.js?v=405",
  "./core/cleango-v336-splash.js?v=405",
  "./core/cleango-core-bundle.js?v=405",
  "./core/cleango-modules-bundle.js?v=405",
  "./core/cleango-runtime-bundle.js?v=405",
  "./core/cleango-v365-features.js?v=405"
];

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
        keys.filter((k) => k !== SHELL_CACHE && k !== RUNTIME_CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\.(mp4|webm|mov)$/i.test(url.pathname)) return;

  if (req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/") || url.pathname.endsWith("firebase-config.js")) {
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

  if (url.pathname.includes("/core/")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || new Response("", { status: 503, statusText: "Offline" })))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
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