const C="turjuman-v206";
const ASSETS=["/","/assets/styles.css?v=195","/assets/brand-200.css?v=207","/assets/app-210.js?v=207","/assets/name-dot.js?v=195","/assets/logo-app-2.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS).catch(()=>{})).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin) return;
  if(/^\/(?:api|rest|auth)\//.test(u.pathname)) return;
  /* v207: the page and its code always come from the network when it is there,
     bypassing the HTTP cache, so a new release is picked up on the next open */
  if(e.request.mode==="navigate"){
    e.respondWith(fetch(e.request,{cache:"no-store"}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put("/",cp));return res;})
      .catch(()=>caches.match(e.request).then(r=>r||caches.match("/"))));
    return;
  }
  if(/\.(?:html|js|css)$/.test(u.pathname)){
    e.respondWith(fetch(e.request,{cache:"no-store"}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res;})
      .catch(()=>caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res;}).catch(()=>caches.match("/"))));
});
