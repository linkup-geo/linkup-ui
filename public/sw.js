// The app used to install a service worker here that served the whole app from
// its cache. Browsers that still have it fetch this file as its update: it
// removes the old cache and itself. Keep it until those visits have died out.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister()),
  );
});
