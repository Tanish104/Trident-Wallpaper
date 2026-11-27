const CACHE_NAME = "trident-crm-shell-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Never intercept the CRM, Google Apps Script, Google login, or any cross-origin request.
  if (url.origin !== self.location.origin || request.method !== "GET") return;

  // Only serve the static PWA shell from cache. Dynamic CRM data is never cached here.
  if (url.pathname.endsWith("/service-worker.js")) return;

  event.respondWith(
    fetch(request).then((response) => {
      if (response && response.ok && (request.mode === "navigate" || APP_SHELL.some((path) => url.href.endsWith(path.replace("./", ""))))) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
      }
      return response;
    }).catch(async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (request.mode === "navigate") {
        return (await caches.match("./index.html")) || Response.error();
      }
      return Response.error();
    })
  );
});
