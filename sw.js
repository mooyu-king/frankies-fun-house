const CACHE_NAME = "frankies-fun-house-shell-v1-footer-746e12ffbc-footer-41df5a5680-footer-f73bbdfdb2-footer-5f18baa366c9-footer-1d7baa7c8d31";
const CORE_ASSETS = ["/footer-games-scroll-1d7baa7c8d31.css","/footer-games-scroll-1d7baa7c8d31.js","/footer-games-scroll-5f18baa366c9.css","/footer-games-scroll-5f18baa366c9.js","/footer-games-scroll-f73bbdfdb2.css","/footer-games-scroll-f73bbdfdb2.js","/footer-games-scroll-41df5a5680.css","/footer-games-scroll-41df5a5680.js","/footer-games-scroll-746e12ffbc.css","/footer-games-scroll-746e12ffbc.js",
  "/",
  "/manifest.webmanifest",
  "/frankies-fun-house-logo.webp",
  "/pwa-icon-192.png",
  "/pwa-icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then((response) => {
        const copy = response.clone();
        void caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        return response;
      }).catch(async () => (await caches.match(request)) || caches.match("/")),
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/") || /\.(?:png|webp|jpg|avif|woff2)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request).then((response) => {
        const copy = response.clone();
        void caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        return response;
      })),
    );
  }
});
