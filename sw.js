// ========================================
// セミナー 物理基礎 SRS - Service Worker
// 作成日時: 2026-03-26T20:30:00+09:00
// ========================================
// ★ CACHE_NAME は config.js の SW_CACHE_NAME と一致させること
// ========================================

var CACHE_NAME = "seminar-phys-srs-v1";  // ★ config.jsのSW_CACHE_NAMEと同一

var ASSETS = [
  "./",
  "./index.html",
  "./config.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function(event) {
  event.waitUntil(
    caches.keys().then(function(names) {
      return Promise.all(
        names.filter(function(name) {
          return name !== CACHE_NAME;
        }).map(function(name) {
          return caches.delete(name);
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function(event) {
  if (!event.request.url.startsWith("http")) return;
  if (event.request.url.includes("script.google.com") ||
      event.request.url.includes("script.googleusercontent.com")) return;
  if (event.request.url.includes("cdnjs.cloudflare.com")) return;

  event.respondWith(
    fetch(event.request).then(function(response) {
      var clone = response.clone();
      caches.open(CACHE_NAME).then(function(cache) {
        cache.put(event.request, clone);
      });
      return response;
    }).catch(function() {
      return caches.match(event.request);
    })
  );
});
