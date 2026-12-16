const CACHE_NAME = "tep-cache-v3";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./community.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./splash.png",
  "./upi_qr.png",
  "./notes.js",
  "./pyq_bpsc.js",
  "./pyq_dsssb.js",
  "./pyq_kvs.js",
  "./pyq_nvs.js",
  "./cs_pool_1.js",
  "./cs_pool_2.js",
  "./cs_pool_3.js",
  "./cs_pool_4.js",
  "./gen_pool.js"
];

/* Install: pre-cache assets safely (one missing optional file won't break install) */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

/* Activate: clean up old cache versions */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

/* Fetch: Network-First (bypassing browser HTTP cache) with instant offline fallback */
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request, { cache: "no-store" })
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200) {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return networkRes;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
        })
      )
  );
});
