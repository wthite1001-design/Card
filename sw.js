// Only cache the offline notice; login, version checks and game data always use network.
const CACHE='fluffy-offline-v0159';
const OFFLINE=new URL('offline.html',self.registration.scope).href;
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.add(new Request(OFFLINE,{cache:'reload'}))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys())if(key.startsWith('fluffy-offline-')&&key!==CACHE)await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope)||request.mode!=='navigate')return;
  // Do not cache the response or store authentication parameters.
  event.respondWith(fetch(request).catch(async()=>await caches.match(OFFLINE)||new Response('目前無法連線，請稍後再試。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})));
});
