const CACHE = 'fluffy-offline-v01811-r1';
const OFFLINE = new URL('offline.html', self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE);
      await cache.add(new Request(OFFLINE, { cache: 'reload' }));
    } catch (error) { console.warn('Offline page unavailable', error); }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    try {
      for (const key of await caches.keys()) {
        if (key.startsWith('fluffy-offline-') && key !== CACHE) await caches.delete(key);
      }
    } finally { await self.clients.claim(); }
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope) || request.mode !== 'navigate') return;
  event.respondWith((async () => {
    try { return await fetch(request, { cache: 'no-store' }); }
    catch (error) {
      const offline = await caches.match(OFFLINE);
      if (offline) return offline;
      return new Response('目前無法連線，請確認網路後重新開啟遊戲。', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
