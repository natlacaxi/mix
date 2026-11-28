const C='talcomusimix-v2',A=['./','index.html','icon.svg','icon-192.png','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{const r=e.request,u=r.url;if(r.method!='GET'||u.includes('/api/')||u.includes('/music/'))return;
 e.respondWith(caches.match(r).then(h=>{const n=fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>h);return h||n}))});
