const cacheName='sg-ro-open-2.0.0';
const home=new URL('./',self.location.href).href;
const assets=['./','./index.html','./ro.js','./manifest.webmanifest','./icon.svg'].map(p=>new URL(p,home).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('sg-ro-open-')&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||!url.href.startsWith(home))return;
 url.search='';
 if(!assets.includes(url.href))return;
 event.respondWith((async()=>{
  const cached=await (await caches.open(cacheName)).match(url.href);
  return cached||fetch(event.request);
 })());
});
