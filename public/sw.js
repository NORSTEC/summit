// Kill switch for the service worker from the previous summit.norstec.no (a Vite/Workbox PWA).
// Browsers that still have it installed fetch this file on their next visit, replace the old
// worker with this one, which clears the old caches, unregisters itself and reloads open tabs
// so visitors get the current site. Keep this file for a while (at least until summer 2027).
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const windows = await self.clients.matchAll({ type: "window" });
      windows.forEach((client) => client.navigate(client.url));
    })()
  );
});
