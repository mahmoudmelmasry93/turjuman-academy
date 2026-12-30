const C="turjuman-v181";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["/","/assets/styles.css?v=157","/assets/app.js?v=157","/assets/logo-app-2.png","/assets/brand.css?v=157"])));self.skipWaiting();});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;
  const u=new URL(e.request.url);
  // Never intercept cross-origin requests (Supabase REST/Auth, CDNs, APIs):
  // caching them serves stale data (e.g. new trial requests not appearing).
  if(u.origin!==location.origin) return;
  // Same-origin API-like paths are never cached either.
  if(/^\/(?:api|rest|auth)\//.test(u.pathname)) return;
  const fresh=e.request.mode==="navigate"||/\.(?:html|js|css)$/.test(u.pathname);
  if(fresh){e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res;}).catch(()=>caches.match(e.request).then(r=>r||caches.match("/"))));return;}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res;}).catch(()=>caches.match("/"))));
});
