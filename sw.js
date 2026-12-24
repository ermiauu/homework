const C='hw-v3';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const u=new URL(r.url),p=u.pathname.split('/').pop()||'index.html',own=/^(admin|creator|ext)\.html$|^data\.json$/.test(p);
 const net=()=>fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x});
 if(own){e.respondWith(Promise.race([net(),new Promise((_,j)=>setTimeout(j,5000))]).catch(()=>caches.match(r).then(m=>m||net().catch(()=>caches.match('./')))));return}
 e.respondWith(caches.match(r).then(m=>{const f=net().catch(()=>m);return m||f}))});
// Background Sync: وقتی اینترنت برگشت، به صفحه بگو صف ارسال‌های معوق را بفرستد
self.addEventListener('sync',e=>{if(e.tag==='hw-flush')e.waitUntil(self.clients.matchAll({includeUncontrolled:true}).then(L=>L.forEach(c=>c.postMessage({t:'flush'}))))});
// Periodic Sync: به‌روز نگه داشتن نسخهٔ آفلاین داده‌ها
self.addEventListener('periodicsync',e=>{if(e.tag==='hw-refresh')e.waitUntil((async()=>{try{const c=await caches.open(C);for(const u of ['data.json','./']){const r=await fetch(u,{cache:'no-store'});if(r.ok)await c.put(u,r)}}catch(_){}})())});
// Push: نمایش اعلان وقتی یک سرویس Push پیام بفرستد (قالب JSON: {title, body, url})
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data&&e.data.text()}}
 e.waitUntil(self.registration.showNotification(d.title||'تکالیف کلاس',{body:d.body||'پیام تازه',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'./';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c)return c.focus()}return self.clients.openWindow(u)}))});
