const V='ashen-v1';
const APP=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const LIBS=["https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js", "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/shaders/CopyShader.js", "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/shaders/LuminosityHighPassShader.js", "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/EffectComposer.js", "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/RenderPass.js", "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/ShaderPass.js", "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/UnrealBloomPass.js", "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/objects/Reflector.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(async c=>{await c.addAll(APP);await Promise.all(LIBS.map(u=>c.add(u).catch(()=>{})))}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ashen-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const own=new URL(r.url).origin===location.origin;
e.respondWith((async()=>{const c=await caches.open(V);
// game files: newest from the web first, saved copy when offline
if(own){try{const n=await fetch(r.url,{cache:'no-cache'});if(n.ok)c.put(r.url,n.clone());return n}catch(x){return(await c.match(r.url,{ignoreSearch:true,ignoreVary:true}))||c.match('index.html')}}
// graphics libraries: saved copy first
const hit=await c.match(r.url,{ignoreVary:true});if(hit)return hit;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r.url,n.clone());return n})())});
