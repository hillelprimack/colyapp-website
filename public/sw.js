// Kill switch: the old Emergent-hosted site registered a service worker at
// /sw.js that keeps serving stale pages. This replacement clears its caches,
// unregisters itself and reloads open tabs so visitors get the live site.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: "window" });
      clients.forEach((c) => c.navigate(c.url));
    })()
  );
});
