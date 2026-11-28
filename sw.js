const C='talcomusimix-v1',A=['./','index.html','icon.svg','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!='GET'||u.includes('/api/')||u.includes('/music/'))return;
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
