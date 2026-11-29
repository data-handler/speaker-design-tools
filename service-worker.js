// The design tools have moved to https://www.audiomission.co.uk/tools/.
// This replaces the old offline service worker: once a returning visitor's
// browser picks it up, it clears the old cached copy of the app and removes
// itself, so the old address stops serving stale pages from the cache and
// redirects like every other page here.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const windows = await self.clients.matchAll({ type: 'window' });
      // Reload open tabs so they fetch the redirect instead of the cached app.
      windows.forEach((client) => client.navigate(client.url).catch(() => {}));
    })()
  );
});
