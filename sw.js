const VERSION="c636cb803a586383", ASSETS=["index.html","planer.js","style.css","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","THREE-LICENSE.txt"];
// VERSION and ASSETS are supplied by build.js.
const base=self.registration.scope
const prefix='raumwerk:'+base+':'
const cacheName=prefix+VERSION
const shell=new Set(ASSETS.map(path=>new URL(path,base).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll([...shell].map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=new URL(event.request.url)
 if(url.pathname===new URL(base).pathname)url.pathname+='index.html'
 url.search=''
 if(!shell.has(url.href))return
 event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(url.href))||fetch(event.request)))
})
