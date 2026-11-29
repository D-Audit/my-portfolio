// The previous version of this site (Gatsby) installed an offline service worker
// at /sw.js that keeps serving old pages from the browser's cache. This file
// replaces it: it clears those caches, unregisters itself, and reloads open tabs
// so visitors get the current site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map(key => caches.delete(key)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach(client => client.navigate(client.url));
    })()
  );
});
