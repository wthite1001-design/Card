// Do not cache Supabase, Google callbacks, the HTML shell or version.json.
// Keep server updates and OAuth on their existing network path.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin ||
      request.mode !== 'navigate' || !url.href.startsWith(self.registration.scope)) return;
  // No cache: avoid stale versions and avoid storing OAuth callback responses.
  event.respondWith(fetch(request));
});
