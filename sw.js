const K='karunya-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method!='GET'||!(u.origin==location.origin||u.host=='www.gstatic.com'))return;
e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(K).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))});
