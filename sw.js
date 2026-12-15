// Service Worker (Network-First) כדי לאפשר התקנה כאפליקציה בטלפון ותמיד לטעון את הגרסה החדשה ביותר
const CACHE_NAME = "beeri-math-pwa-v11";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css?v=11",
  "./data.js?v=11",
  "./sound.js?v=11",
  "./game.js?v=11",
  "./manifest.json?v=11",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// תמיד מנסה להביא קודם מהרשת (כך עדכונים מופיעים מיד), ורק כשאין אינטרנט משתמש במטמון
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
