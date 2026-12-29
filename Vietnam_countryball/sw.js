// Lấy bản trên mạng trước, mất mạng mới dùng bản đã lưu
const KHO='be-cute-1',FILE=['index1.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(KHO).then(c=>c.addAll(FILE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
const khoa=u.origin+u.pathname;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const b=r.clone();caches.open(KHO).then(c=>c.put(khoa,b))}return r}).catch(()=>caches.match(khoa).then(r=>r||Response.error())))});
