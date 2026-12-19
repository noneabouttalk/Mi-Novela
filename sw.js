// Guarda la app en el iPhone para que funcione sin conexión.
// Si cambias index.html, sube también este archivo con otro número de versión.
const V='mi-novela-v1';
const FILES=[
"./",
"index.html",
"manifest.webmanifest",
"icon-180.png",
"icon-192.png",
"icon-512.png",
"fonts/atkinson-hyperlegible-latin-400-italic.woff2",
"fonts/atkinson-hyperlegible-latin-400-normal.woff2",
"fonts/atkinson-hyperlegible-latin-700-italic.woff2",
"fonts/atkinson-hyperlegible-latin-700-normal.woff2",
"fonts/courier-prime-latin-400-italic.woff2",
"fonts/courier-prime-latin-400-normal.woff2",
"fonts/courier-prime-latin-700-italic.woff2",
"fonts/courier-prime-latin-700-normal.woff2",
"fonts/crimson-pro-latin-400-italic.woff2",
"fonts/crimson-pro-latin-400-normal.woff2",
"fonts/crimson-pro-latin-600-italic.woff2",
"fonts/crimson-pro-latin-600-normal.woff2",
"fonts/eb-garamond-latin-400-italic.woff2",
"fonts/eb-garamond-latin-400-normal.woff2",
"fonts/eb-garamond-latin-600-italic.woff2",
"fonts/eb-garamond-latin-600-normal.woff2",
"fonts/figtree-latin-400-normal.woff2",
"fonts/figtree-latin-600-normal.woff2",
"fonts/figtree-latin-700-normal.woff2",
"fonts/literata-latin-400-italic.woff2",
"fonts/literata-latin-400-normal.woff2",
"fonts/literata-latin-600-italic.woff2",
"fonts/literata-latin-600-normal.woff2",
"fonts/lora-latin-400-italic.woff2",
"fonts/lora-latin-400-normal.woff2",
"fonts/lora-latin-600-italic.woff2",
"fonts/lora-latin-600-normal.woff2",
"fonts/merriweather-latin-400-italic.woff2",
"fonts/merriweather-latin-400-normal.woff2",
"fonts/merriweather-latin-700-italic.woff2",
"fonts/merriweather-latin-700-normal.woff2"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const same=new URL(r.url).origin===location.origin;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(same&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})
      .catch(()=>hit||(r.mode==='navigate'?caches.match('index.html'):Response.error()));
    return hit||net;
  }));
});
