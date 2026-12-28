// Offline support. App files are kept per version; pictures you saved stay until you clear the site's data.
const V='app-74bbcbed84',D='59c82ef906',CORE=['./','manifest.webmanifest','icons/icon-192.png','data/idx.json',...['zones','blm','fs','no','ex','loc','city','st','sea','hwy','water','layers','x'].map(n=>`data/${n}.json?v=${D}`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('app-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
let n=0;const trim=async()=>{const c=await caches.open('seen-tiles'),k=await c.keys();await Promise.all(k.slice(0,Math.max(0,k.length-2500)).map(q=>c.delete(q)))};
const slow=(p,ms)=>new Promise((r,j)=>{setTimeout(()=>j(new Error('slow')),ms);p.then(r,j)});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.host==='basemap.nationalmap.gov'){e.respondWith((async()=>{const h=await caches.match(r.url);if(h)return h;const q=await fetch(r);if(q.ok&&q.type!=='opaque'){const c=q.clone();e.waitUntil(caches.open('seen-tiles').then(k=>k.put(r.url,c)).then(()=>++n%200===0?trim():0).catch(()=>{}))}return q})());return}
 if(u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com'){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(q=>{const c=q.clone();e.waitUntil(caches.open('fonts').then(k=>k.put(r,c)).catch(()=>{}));return q})));return}
 if(u.origin!==location.origin)return;
 // the page and the data index: newest when there is signal, saved copy when there isn't
 if(r.mode==='navigate'||u.pathname.endsWith('/data/idx.json')){const key=r.mode==='navigate'?'./':'data/idx.json';e.respondWith((async()=>{const c=await caches.open(V);try{const q=await slow(fetch(r),5000);if(!q.ok)throw 0;return q}catch(x){return await c.match(key)||fetch(r)}})());return}
 e.respondWith((async()=>{const h=await caches.match(r);if(h)return h;const q=await fetch(r);if(q.ok){const c=q.clone();e.waitUntil(caches.open(V).then(k=>k.put(r,c)).catch(()=>{}))}return q})())});
