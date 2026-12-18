const key='tcm-study-29d9b90318c659',files=["./", "site.webmanifest", "assets/app-192.png", "assets/app-512.png", "assets/stills/flora_forsythia.webp", "question-bank/content.js", "question-bank/lessons.js", "assets/leaf.svg", "assets/art.js", "assets/channels.js", "assets/clinical.js", "assets/exhibit.js", "assets/knowledge.js", "assets/lab.js", "assets/main.js", "assets/memory.js", "assets/methods.js", "assets/pocket.js", "assets/recall.js", "assets/packs.js", "assets/style.css", "assets/museum.css", "assets/knowledge.css", "assets/pocket.css"];
const root=self.registration.scope;
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tcm-study-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const r=event.request;
 if(r.method!=='GET'||!r.url.startsWith(root)||r.headers.has('range'))return;
 const address=r.mode==='navigate'&&['','index.html'].includes(r.url.slice(root.length).split('?')[0])?root:r.url;
 event.respondWith(caches.open(key).then(async c=>{
  const hit=await c.match(address);
  if(hit)return hit;
  const response=await fetch(r);
  if(response.ok&&response.type==='basic'&&!response.redirected)await c.put(address,response.clone()).catch(()=>{});
  return response;
 }));
});
