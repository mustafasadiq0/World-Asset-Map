// Change VERSION whenever a file changes, so installed copies update.
const VERSION='world-asset-map-1.0.0';
const FILES=['./','index.html','style.css','assets.js','icons.js','app.js','borders-world.json','borders-detail.json','lines.json','manifest.webmanifest','fonts/overpass.woff2','fonts/overpass-ext.woff2','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('world-asset-map-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
