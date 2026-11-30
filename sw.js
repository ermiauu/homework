const CACHE='homework-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','data.json','manifest.json','icon.png'].map(u=>new Request(u,{cache:'reload'}))).catch(()=>c.add('./'))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!='GET'||u.origin!=location.origin||u.search.includes('admin')||u.pathname.endsWith('admin.html'))return;
  const key=u.origin+u.pathname.replace(/index\.html$/,'');
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)))}return r})
    .catch(async()=>await caches.match(key)||Response.error()))});
