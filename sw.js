
const PREFIX = 'firepass-'+self.registration.scope+'-';
const CACHE = PREFIX+"v3q929a";
const SHELL = new URL('./index.html',self.registration.scope).href;
self.addEventListener('install', event => { event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(["./","./index.html","./manifest.webmanifest","./firepass.svg","./icon-192.png","./icon-512.png","./data/qbank_v2_1.js","./data/qbank_adapter.js","./fonts/PretendardVariable.woff2","./assets/index-Cc2MBixB.css","./assets/index-D8XXKb8a.js"]);
  await self.skipWaiting();
})()); });
self.addEventListener('activate', event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith(PREFIX)&&key!==CACHE) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event=>{
  if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(event.request.url.endsWith('/data/qbank_v2_1.js')) {
      try {const fresh=await fetch(event.request);if(fresh.ok){await cache.put(event.request,fresh.clone());return fresh;}} catch {}
    }
    if(event.request.mode==='navigate') return (await cache.match(SHELL))||fetch(event.request);
    return (await cache.match(event.request))||fetch(event.request);
  })());
});