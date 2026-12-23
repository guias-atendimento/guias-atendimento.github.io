// Guarda o que já foi aberto, para o guia funcionar também sem internet.
const C='guias-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    try{const n=await fetch(r,{cache:'no-cache'});if(n.ok)c.put(r.url,n.clone());return n}
    catch(x){const g=await c.match(r.url,{ignoreSearch:true});if(g)return g;throw x}
  })());
});
