// O guia mudou de endereço: apaga a cópia guardada no aparelho e se desliga.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const c of await caches.keys())await caches.delete(c);await self.registration.unregister()})()));
