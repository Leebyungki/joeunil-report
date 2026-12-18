// 인터넷이 되면 최신 파일, 안 되면 저장해 둔 파일
const C='report-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.url.includes('access.json')) return;   // 권한 확인은 항상 인터넷으로
  if(e.request.method!=='GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{ const c=r.clone(); caches.open(C).then(x=>x.put(e.request,c)); return r; }).catch(()=>caches.match(e.request)));
});
