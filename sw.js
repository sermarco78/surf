const V="surf-v3",D="surf-data",SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==D).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.hostname.endsWith("open-meteo.com")||u.origin===location.origin){
  const store=u.origin===location.origin?V:D;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(store).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:u.origin===location.origin})));
 }
});
