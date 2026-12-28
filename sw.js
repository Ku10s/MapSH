// Offline support. The page (work/net.js) downloads each version file by file and marks it complete; this worker only hands out what is saved,
// so its own install can never fail because one file dropped. Saved pictures stay until the site's data is cleared.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
let n=0;const trim=async()=>{const c=await caches.open('seen-tiles'),k=await c.keys();await Promise.all(k.slice(0,Math.max(0,k.length-2500)).map(q=>c.delete(q)))};
const late=ms=>new Promise((r,j)=>setTimeout(()=>j(new Error('slow')),ms));
// The page: the last complete version straight away with no signal or a known slow one. Otherwise ask for a newer one, but wait 2 seconds at most.
// Its data files carry their version in the address, so the page that is shown always gets its own set.
async function page(r){const c=await caches.open('files'),h0=await c.match('meta.json'),m=h0?await h0.json().catch(()=>({})):{},v=m.cur||m.part;let h=v&&await c.match('page?v='+v);
 if(!h)for(const k of await caches.keys())if(k.startsWith('app-')&&!h)h=await(await caches.open(k)).match('./');
 if(!h)return fetch(r);const old=new Response(await h.blob(),{headers:{'content-type':'text/html; charset=utf-8'}});if(navigator.onLine===false||Date.now()-(m.slow||0)<36e5)return old;
 const fresh=(async()=>{const q=await fetch('v.json',{cache:'no-store'});if(!q.ok)throw 0;if((await q.json()).v===v)return old;const p=await fetch('./',{cache:'no-cache'});if(!p.ok)throw 0;return new Response(await p.blob(),{headers:{'content-type':'text/html; charset=utf-8'}})})();
 return Promise.race([fresh,late(2000)]).catch(()=>old)}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'){if(u.origin===location.origin&&/\/(index\.html)?$/.test(u.pathname))e.respondWith(page(r));return}
 if(r.cache==='reload'||r.cache==='no-store')return;
 if(u.host==='basemap.nationalmap.gov'){e.respondWith((async()=>{const h=await caches.match(r.url);if(h)return h;const q=await fetch(r);if(q.ok&&q.type!=='opaque'){const c=q.clone();e.waitUntil(caches.open('seen-tiles').then(k=>k.put(r.url,c)).then(()=>++n%200===0?trim():0).catch(()=>{}))}return q})());return}
 if(u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com'){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(q=>{const c=q.clone();e.waitUntil(caches.open('fonts').then(k=>k.put(r,c)).catch(()=>{}));return q})));return}
 if(u.origin!==location.origin)return;
 e.respondWith(caches.match(r).then(h=>h||fetch(r)))});
