// Guerra pelo Trono: funciona como app instalado e abre mesmo com internet ruim
const C='trono-v1',CORE=['./','./index.html','./three.module.min.js','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.protocol.startsWith('ws'))return;
  if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('index.html'))){   // página: rede primeiro (atualizações chegam), cache se cair
    e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(C).then(c=>c.put(r,cp));return x;}).catch(()=>caches.match(r).then(x=>x||caches.match('./index.html'))));return;}
  if(u.origin===location.origin||/jsdelivr|unpkg|storage\.googleapis/.test(u.host)){   // motor 3D, ícones, filtros da câmera: cache primeiro
    e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok||y.type==='opaque'){const cp=y.clone();caches.open(C).then(c=>c.put(r,cp));}return y;})));}
});
