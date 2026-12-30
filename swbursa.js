const C='bursa6';
const THREE_URL='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png',THREE_URL])).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||(new URL(r.url).origin!==location.origin&&r.url!==THREE_URL)) return;
  e.respondWith(fetch(r).then(res=>{ if(res.ok){ const copy=res.clone(); caches.open(C).then(c=>c.put(r,copy)); } return res; }).catch(()=>caches.open(C).then(c=>c.match(r))));
});
