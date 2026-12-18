
const name="shici-pages-906c600b80155a1225"
self.addEventListener("install",event=>event.waitUntil(caches.open(name).then(c=>c.addAll(["index.html","bank.json","manifest.webmanifest","icon.svg","licenses.txt","assets/index-2Rzj4KH-.css","assets/index-BwRuG30h.js","assets/logo-8U8h1PM8.svg","assets/valley-pre9mfr8.svg"].map(path=>new Request(path,{cache:'reload'}))))))
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith("shici-pages-")&&k!==name)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener("fetch",event=>{
 const req=event.request
 if(req.method!=="GET"||!req.url.startsWith(self.registration.scope))return
 event.respondWith((async()=>{
 const cache=await caches.open(name)
 return await cache.match(req.mode==="navigate"?"index.html":req,{ignoreSearch:true})||fetch(req)
 })())
})
