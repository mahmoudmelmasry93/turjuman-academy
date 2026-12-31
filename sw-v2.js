/* v220: a fresh service worker that replaces any older one and clears every
   old cache, so a device can never keep running an old copy of the site. */
self.addEventListener("install",e=>{ self.skipWaiting(); });
self.addEventListener("activate",e=>{
  e.waitUntil((async()=>{
    try{ const ks=await caches.keys(); await Promise.all(ks.map(k=>caches.delete(k))); }catch(_){}
    try{ await self.clients.claim(); }catch(_){}
  })());
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin) return;
  if(/^\/(?:api|rest|auth)\//.test(u.pathname)) return;
  if(e.request.mode==="navigate" || /\.(?:html|js|css)$/.test(u.pathname)){
    e.respondWith(fetch(e.request,{cache:"no-store"}).catch(()=>caches.match(e.request).then(r=>r||caches.match("/"))));
    return;
  }
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
