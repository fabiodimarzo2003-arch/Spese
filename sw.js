const C="spese-2",F=["./","index.html","icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("fetch",e=>new URL(e.request.url).origin===location.origin&&e.respondWith(caches.open(C).then(async c=>{
 const hit=await c.match(e.request,{ignoreSearch:true});
 const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
 if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net})));
