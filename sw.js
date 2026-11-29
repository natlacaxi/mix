// TalcoMusimix — 100 % hors-ligne : tout est installé avec l'app, démarrage instantané depuis le cache.
const V='talcomusimix-v6',CORE=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','favicon.ico','favicon-32.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!='GET'||u.origin!=location.origin||u.pathname.includes('/api/')||u.pathname.includes('/music/'))return;
 e.respondWith(caches.open(V).then(async c=>{
  const hit=await c.match(r,{ignoreSearch:true})||(r.mode=='navigate'?await c.match('index.html'):null);
  const net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone()).catch(()=>{});return x}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  return (await net)||new Response('Hors-ligne',{status:503})}))});
