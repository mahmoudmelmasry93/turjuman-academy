/* v315: the same fresh service worker (clears every old cache on activation)
   plus Web Push handling, so a class reminder reaches the phone with the site
   closed. The notification text comes from the server already in the reader's
   language. */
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
  if(/^\/(?:api|rest|auth|functions)\//.test(u.pathname)) return;
  if(e.request.mode==="navigate" || /\.(?:html|js|css)$/.test(u.pathname)){
    e.respondWith(fetch(e.request,{cache:"no-store"}).catch(()=>caches.match(e.request).then(r=>r||caches.match("/"))));
    return;
  }
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});

self.addEventListener("push",e=>{
  let d={};
  try{ d=e.data?e.data.json():{}; }catch(_){ try{ d={body:e.data?e.data.text():""}; }catch(__){ d={}; } }
  const ar=(d.lang||"ar")!=="en";
  const title=d.title||(ar?"أكاديمية رتل":"Rattil Quran Academy");
  e.waitUntil(self.registration.showNotification(title,{
    body:d.body||"",
    icon:"/assets/logo-app-2.png?v=126",
    badge:"/assets/logo-app-2.png?v=126",
    dir:ar?"rtl":"ltr",
    lang:ar?"ar":"en",
    tag:d.tag||undefined,
    data:{url:d.url||"/"}
  }));
});

self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||"/";
  e.waitUntil((async()=>{
    const list=await self.clients.matchAll({type:"window",includeUncontrolled:true});
    for(const c of list){
      if(c.url.indexOf(location.origin)===0){ try{ await c.focus(); c.navigate(url); return; }catch(_){ } }
    }
    return self.clients.openWindow(url);
  })());
});
