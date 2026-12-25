const VERSION=57;
const CACHE='alramed-shell-v'+VERSION;
const ROOT=new URL('./',self.location.href);
const HOME=new URL('index.html',ROOT).href;
const ASSETS=['manifest.webmanifest','icon.svg','icon-180.png','icon-192.png','icon-512.png','workspace/anamnese.css','workspace/anamnese.mjs','workspace/simulador.html','workspace/index.html','workspace/workspace.css','workspace/workspace.mjs','workspace/session.mjs']
 .map(path=>new URL(path,ROOT).href);

async function prepare(){
 const cache=await caches.open(CACHE);
 const page=await fetch(HOME,{cache:'no-store'});
 if(!page.ok || page.redirected || !(await page.clone().text()).includes('<meta name="alramed-version" content="'+VERSION+'">')){
  throw Error('Versão do catálogo indisponível');
 }
 await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
 await cache.put(HOME,page);
}
self.addEventListener('install',event=>{
 event.waitUntil(prepare().then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>/^alramed-shell-v\d+$/.test(key)&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});

self.addEventListener('message',event=>{
 if(!['offline-status','offline-repair'].includes(event.data)||!event.ports[0])return;
 if(!event.source?.url.startsWith(ROOT.href))return;
 event.waitUntil((async()=>{
  let ready=false;
  try{
   if(event.data==='offline-repair')await prepare();
   const entries=await Promise.all([HOME,...ASSETS].map(url=>caches.match(url,{cacheName:CACHE})));
   ready=entries.every(response=>response?.ok);
  }catch{}
  event.ports[0].postMessage({version:VERSION,ready});
 })());
});

async function navigate(file=HOME){
 const saved=await caches.match(file,{cacheName:CACHE}).catch(()=>null);
 if(saved && self.navigator.onLine===false)return saved;
 const controller=new AbortController();
 const timer=saved?setTimeout(()=>controller.abort(),6000):null;
 try{
  const response=await fetch(file,{cache:'no-store',signal:controller.signal});
  if(!response.ok||response.redirected)throw Error('Catálogo indisponível');
  return response;
 }catch{
  return saved||new Response('ALRAMED indisponível offline. Abra online primeiro.',{
   status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}
  });
 }finally{clearTimeout(timer)}
}
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(ROOT.href))return;
 const resource=new URL(req.url);
 resource.hash='';
 const path=resource.pathname;
 if(req.mode==='navigate'&&(path===ROOT.pathname||path===new URL(HOME).pathname)){
  event.respondWith(navigate());
 }else if(req.mode==='navigate'&&['workspace/','workspace/index.html'].some(name=>path===new URL(name,ROOT).pathname)){
  event.respondWith(navigate(new URL('workspace/index.html',ROOT).href));
 }else if(resource.search==='?v='+VERSION&&['workspace/anamnese.css','workspace/anamnese.mjs'].some(name=>path===new URL(name,ROOT).pathname)){
  resource.search='';
  event.respondWith(caches.match(resource.href,{cacheName:CACHE}).catch(()=>null).then(saved=>saved||fetch(req)));
 }else if(ASSETS.includes(resource.href)){
  event.respondWith(caches.match(resource.href,{cacheName:CACHE}).catch(()=>null).then(saved=>saved||fetch(req)));
 }
});
