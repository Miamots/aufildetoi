const CACHE='au-fil-de-toi-shell-v2';
const SHELL=['./','./index.html','./style.css','./db.js','./app.js','./manifest.webmanifest','./assets/icon.svg','./assets/actions.png','./assets/livres.png','./assets/catalogue.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('au-fil-de-toi-shell-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;const known=SHELL.some(s=>new URL(s,self.registration.scope).pathname===u.pathname);if(!known)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok)caches.open(CACHE).then(c=>c.put(e.request,r.clone()));return r}).catch(()=>caches.match(e.request).then(r=>r|| (e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));});
