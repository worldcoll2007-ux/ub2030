// Апп интернэтгүй нээгдвэл цагаан хуудас биш offline.html гарна. Тоглоомын файлыг хадгалдаггүй: үргэлж шинэ хувилбар ачаална.
const C="off1",U="offline.html";
self.addEventListener("install",e=>{e.waitUntil(fetch(U,{cache:"reload"}).then(r=>r.ok?r.blob():Promise.reject()).then(b=>caches.open(C).then(c=>c.put(U,new Response(b,{headers:{"content-type":"text/html; charset=utf-8"}})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&/^off/.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.mode!=="navigate")return;e.respondWith(fetch(e.request).then(r=>r.status===404||r.status>499?caches.match(U).then(o=>o||r):r).catch(()=>caches.match(U).then(o=>o||Response.error())))});
