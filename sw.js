// réseau d'abord, copie locale si hors ligne
const C="csp-1";
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
