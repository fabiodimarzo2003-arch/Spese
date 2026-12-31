const C="spese-3",F=["./","index.html","sfondi.css","icon.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.delete("spese-2").then(()=>self.clients.claim())));
// Prima cerca la versione nuova in rete; se non c'è internet (o è lenta) usa quella salvata
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 const net=fetch(e.request.url,{cache:"no-cache"}).then(async r=>{if(r.ok)await(await caches.open(C)).put(e.request,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(async c=>{
  const hit=await c.match(e.request,{ignoreSearch:true});
  if(!hit)return net;
  const slow=new Promise(ok=>setTimeout(()=>ok(hit),3000));
  return Promise.race([net.then(r=>r.ok?r:hit,()=>hit),slow])}))});
