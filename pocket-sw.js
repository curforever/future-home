// Activated only when the owner selects "离线保存两套 3D". Only public static
// files in this app are read from the named cache. Navigation stays network-first.
const base=new URL(self.registration.scope);
const box='qi-models:'+base.href;
const page=new URL('index.html',base).href;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function home(request){
  const cached=await caches.match(page,{cacheName:box});
  if(!cached)return fetch(request);
  if(self.navigator.onLine===false)return cached;
  const abort=new AbortController();
  const timer=setTimeout(()=>abort.abort(),7800);
  try{
    const res=await fetch(request,{signal:abort.signal,cache:'no-cache'});
    return res.status>=500?cached:res;
  }catch{return cached}
  finally{clearTimeout(timer)}
}
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||req.headers.has('range'))return;
 const url=new URL(req.url);
 if(url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
 const file=url.pathname.slice(base.pathname.length);
 if((!file||file==='index.html')&&req.mode==='navigate'){
   event.respondWith(home(req));return;
 }
 if(/^assets\/(?:practical\/)?(?:mobile|viewer|light|fiber)-[a-f0-9]{12}\.(?:js|webp|bin)$/.test(file)||/^(?:qi-\d+\.png|app\.webmanifest)$/.test(file)){
    event.respondWith(caches.match(req,{cacheName:box}).then(saved=>saved||fetch(req)));
 }
});
