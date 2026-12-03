// Quiet Diary — 인터넷 없이도 열리도록 파일을 기기에 보관
const V='quiet-diary-v2';
const CORE=['./','index.html','manifest.webmanifest','img/snow.jpg','img/snow-wide.jpg','img/seal.png','fonts/PretendardVariable.woff2','fonts/NotoSerifKR-Medium.woff2','icons/apple-touch-icon.png','icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // 페이지는 새 버전 먼저, 안 되면 보관본
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{caches.open(V).then(c=>c.put('index.html',res.clone()));return res}).catch(()=>caches.match('index.html')));return}
  // 글꼴·그림은 보관본 먼저
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
  }
});
