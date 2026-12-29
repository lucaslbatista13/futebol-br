const V='futbr-v6',BASE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// rede primeiro, para receber atualizações; sem internet, usa a cópia salva
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
